import { DurableObject } from "cloudflare:workers";
import { malayProgrammeFields } from "./programme-locales.mjs";
import { originalPlan2027, plan2027 } from "./plan-2027.mjs";

// Drafts and published snapshots can differ. Upgrade only a snapshot that
// still matches the original plan and keep any additional application fields.
function upgradeSnapshot(value, original, expanded) {
  if (value === null) return null;
  const record = JSON.parse(value);
  if (
    Object.entries(original).some(([key, expected]) => record[key] !== expected) ||
    record.activities || record.takeaways
  ) return value;
  return JSON.stringify({
    ...record,
    description: expanded.description,
    activities: expanded.activities,
    takeaways: expanded.takeaways,
  });
}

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
    const applied = new Set(
      this.db.exec("SELECT name FROM applied_plans").toArray().map((row) => row.name),
    );
    if (!applied.has("2027-curriculum-v2")) {
      ctx.storage.transactionSync(() => {
        if (!applied.has("2027-v1")) {
          for (const record of plan2027) {
            const value = JSON.stringify(record);
            this.db.exec(
              "INSERT OR IGNORE INTO documents(id,draft,published,version) VALUES(?,?,?,1)",
              record.id, value, value,
            );
          }
          this.db.exec("INSERT INTO applied_plans VALUES('2027-v1')");
        } else {
          const originals = new Map(originalPlan2027.map((record) => [record.id, record]));
          for (const expanded of plan2027) {
            const row = this.db.exec(
              "SELECT draft,published FROM documents WHERE id=?", expanded.id,
            ).toArray()[0];
            if (!row) continue;
            const original = originals.get(expanded.id);
            const draft = upgradeSnapshot(row.draft, original, expanded);
            const published = upgradeSnapshot(row.published, original, expanded);
            if (draft !== row.draft || published !== row.published) {
              this.db.exec(
                "UPDATE documents SET draft=?,published=?,version=version+1 WHERE id=?",
                draft, published, expanded.id,
              );
            }
          }
        }
        this.db.exec("INSERT INTO applied_plans VALUES('2027-curriculum-v2')");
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
      .exec("SELECT version,published,draft FROM documents WHERE id=?", record.id)
      .toArray()[0];
    if ((old?.version ?? 0) !== expected) return false;
    // Older forms may omit the Malay inputs. A submitted blank explicitly clears
    // that field; an omitted input leaves its previously saved value intact.
    const previous = old && JSON.parse(old.draft);
    const next = { ...record };
    if (record.type === "programme") {
      const ms = { ...previous?.ms };
      for (const field of malayProgrammeFields) {
        if (!Object.hasOwn(record.ms || {}, field)) continue;
        if (record.ms[field]) ms[field] = record.ms[field];
        else delete ms[field];
      }
      if (Object.keys(ms).length) next.ms = ms;
      else delete next.ms;
    } else if (!Object.hasOwn(record, "introMs") && previous?.introMs) {
      next.introMs = previous.introMs;
    }
    const draft = JSON.stringify(next);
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
