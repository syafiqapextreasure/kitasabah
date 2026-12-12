import { DurableObject } from "cloudflare:workers";
import { plan2027 } from "./plan-2027.mjs";

export class CommunityOffice extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.db = ctx.storage.sql;
    this.db.exec(
      "CREATE TABLE IF NOT EXISTS documents (id TEXT PRIMARY KEY, draft TEXT NOT NULL, published TEXT, version INTEGER NOT NULL)",
    );
    this.db.exec(
      "CREATE TABLE IF NOT EXISTS enquiries (id TEXT PRIMARY KEY, payload TEXT NOT NULL, received INTEGER NOT NULL, expires INTEGER NOT NULL)",
    );
    this.db.exec(
      "CREATE TABLE IF NOT EXISTS applied_plans (name TEXT PRIMARY KEY)",
    );
    if (
      !this.db
        .exec("SELECT name FROM applied_plans WHERE name='2027-v1'")
        .toArray().length
    ) {
      ctx.storage.transactionSync(() => {
        for (const record of plan2027) {
          const value = JSON.stringify(record);
          this.db.exec(
            "INSERT OR IGNORE INTO documents(id,draft,published,version) VALUES(?,?,?,1)",
            record.id,
            value,
            value,
          );
        }
        this.db.exec("INSERT INTO applied_plans VALUES('2027-v1')");
      });
    }
  }
  live() {
    return this.db
      .exec("SELECT published FROM documents WHERE published IS NOT NULL")
      .toArray()
      .map((row) => JSON.parse(row.published));
  }
  drafts() {
    return this.db
      .exec(
        "SELECT id,draft,version,published IS NOT NULL AS visible FROM documents ORDER BY id",
      )
      .toArray()
      .map((row) => ({ ...row, draft: JSON.parse(row.draft) }));
  }
  save(record, expected, action) {
    const old = this.db
      .exec("SELECT version,published FROM documents WHERE id=?", record.id)
      .toArray()[0];
    if ((old?.version ?? 0) !== expected) return false;
    const draft = JSON.stringify(record);
    const pub =
      action === "publish"
        ? draft
        : action === "withdraw"
          ? null
          : (old?.published ?? null);
    this.db.exec(
      "INSERT OR REPLACE INTO documents(id,draft,published,version) VALUES(?,?,?,?)",
      record.id,
      draft,
      pub,
      expected + 1,
    );
    return true;
  }
  async receive(id, payload, days) {
    const now = Date.now();
    const expires = now + days * 86400000;
    const old = this.db
      .exec("SELECT payload FROM enquiries WHERE id=?", id)
      .toArray()[0];
    if (old) return old.payload === JSON.stringify(payload);
    // Schedule cleanup before accepting a message so acceptance always has an expiry mechanism.
    const alarm = await this.ctx.storage.getAlarm();
    if (!alarm || alarm > expires) await this.ctx.storage.setAlarm(expires);
    this.db.exec(
      "INSERT OR IGNORE INTO enquiries VALUES(?,?,?,?)",
      id,
      JSON.stringify(payload),
      now,
      expires,
    );
    return (
      this.db.exec("SELECT payload FROM enquiries WHERE id=?", id).one()
        .payload === JSON.stringify(payload)
    );
  }
  inbox() {
    return this.db
      .exec(
        "SELECT payload,received FROM enquiries WHERE expires>? ORDER BY received DESC LIMIT 500",
        Date.now(),
      )
      .toArray();
  }
  async alarm() {
    this.db.exec("DELETE FROM enquiries WHERE expires<=?", Date.now());
    const next = this.db
      .exec("SELECT MIN(expires) AS deadline FROM enquiries")
      .one();
    if (next.deadline) await this.ctx.storage.setAlarm(next.deadline);
  }
}
