import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { DatabaseSync } from "node:sqlite";
import { originalPlan2027, plan2027 } from "../plan-2027.mjs";

// Run the production constructor against SQLite in memory. Only the Workers
// base class and its storage result/transaction interfaces need adapters.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier !== "cloudflare:workers") return next(specifier, context);
    return {
      shortCircuit: true,
      url: "data:text/javascript,export class DurableObject {constructor(ctx){this.ctx=ctx}}",
    };
  },
});
const { CommunityOffice } = await import("../office-store.mjs");

function fixture(t) {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  const ctx = {
    storage: {
      sql: {
        exec(statement, ...args) {
          const rows = db.prepare(statement).all(...args);
          return { toArray: () => rows, one: () => rows[0] };
        },
      },
      transactionSync(action) {
        db.exec("BEGIN");
        try {
          action();
          db.exec("COMMIT");
        } catch (error) {
          db.exec("ROLLBACK");
          throw error;
        }
      },
    },
  };
  return { db, open: () => new CommunityOffice(ctx, {}) };
}

test("new offices receive all curricula once", (t) => {
  const { open } = fixture(t);
  const office = open();
  const live = office.live();
  assert.equal(live.length, 30);
  assert.equal(new Set(live.map((p) => p.description)).size, 30);
  for (const [key, count] of [["activities", 3], ["takeaways", 2]]) {
    assert(live.every((p) => p[key].split("\n").length === count));
    assert.equal(new Set(live.flatMap((p) => p[key].split("\n"))).size, live.length * count);
  }
  assert.deepEqual(open().drafts(), office.drafts());
  assert(office.drafts().every((row) => row.version === 1));
});

test("curriculum upgrade retries atomically and preserves independent editorial changes", (t) => {
  const { db, open } = fixture(t);
  db.exec("CREATE TABLE documents (id TEXT PRIMARY KEY, draft TEXT NOT NULL, published TEXT, version INTEGER NOT NULL)");
  db.exec("CREATE TABLE applied_plans (name TEXT PRIMARY KEY)");
  db.exec("INSERT INTO applied_plans VALUES ('2027-v1')");
  const insert = db.prepare("INSERT INTO documents VALUES (?,?,?,?)");
  for (const record of originalPlan2027) {
    const value = JSON.stringify(record);
    insert.run(record.id, value, value, 1);
  }

  const [untouched, draftEdit, liveEdit, withdrawn, removed, extension] = originalPlan2027;
  const lookup = (record) => db.prepare("SELECT * FROM documents WHERE id=?").get(record.id);
  const editedDraft = JSON.stringify({ ...draftEdit, description: "Editor’s revised activity." });
  const editedLive = JSON.stringify({ ...liveEdit, location: "Confirmed local venue" });
  db.prepare("UPDATE documents SET draft=?,version=2 WHERE id=?").run(editedDraft, draftEdit.id);
  db.prepare("UPDATE documents SET published=?,version=2 WHERE id=?").run(editedLive, liveEdit.id);
  db.prepare("UPDATE documents SET published=NULL,version=2 WHERE id=?").run(withdrawn.id);
  db.prepare("DELETE FROM documents WHERE id=?").run(removed.id);
  db.prepare("UPDATE documents SET draft=? WHERE id=?").run(
    JSON.stringify({ ...extension, internalNote: "Keep this extension field" }), extension.id,
  );
  const custom = JSON.stringify({ id: "programme:custom", type: "programme", title: "Staff-created record" });
  insert.run("programme:custom", custom, custom, 3);

  db.exec("CREATE TRIGGER interrupt_upgrade BEFORE UPDATE ON documents WHEN OLD.id='" +
    withdrawn.id + "' BEGIN SELECT RAISE(ABORT,'simulated interruption'); END");
  assert.throws(open, /simulated interruption/);
  assert.equal(lookup(untouched).version, 1);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM applied_plans").get().n, 1);
  db.exec("DROP TRIGGER interrupt_upgrade");

  const office = open();
  assert.deepEqual(JSON.parse(lookup(untouched).draft), plan2027[0]);
  assert.deepEqual(JSON.parse(lookup(untouched).published), plan2027[0]);
  assert.equal(lookup(untouched).version, 2);
  assert.equal(lookup(draftEdit).draft, editedDraft);
  assert.deepEqual(JSON.parse(lookup(draftEdit).published), plan2027[1]);
  assert.equal(lookup(liveEdit).published, editedLive);
  assert.deepEqual(JSON.parse(lookup(liveEdit).draft), plan2027[2]);
  assert.equal(lookup(withdrawn).published, null);
  assert.deepEqual(JSON.parse(lookup(withdrawn).draft), plan2027[3]);
  assert.equal(lookup(removed), undefined);
  assert.deepEqual(JSON.parse(lookup(extension).draft), {
    ...plan2027[5], internalNote: "Keep this extension field",
  });
  assert.equal(lookup({ id: "programme:custom" }).draft, custom);
  assert.equal(office.save(untouched, 1, "publish"), false);
  const firstPass = office.drafts();
  assert.deepEqual(open().drafts(), firstPass);
});

test("Malay editorial overrides respect roles, form validation, versioning and English filtering keys", async (t) => {
  const { manage } = await import("../staff.mjs");
  const { localizedProgramme } = await import("../programme-locales.mjs");
  const { timingSafeEqual } = await import("node:crypto");
  if (!crypto.subtle.timingSafeEqual) {
    Object.defineProperty(crypto.subtle, "timingSafeEqual", { configurable: true, value: timingSafeEqual });
    t.after(() => delete crypto.subtle.timingSafeEqual);
  }
  const office = fixture(t).open();
  const initial = plan2027[0];
  const env = { EDITOR_PASSWORD: "editor-fixture", PUBLISHER_PASSWORD: "publisher-fixture" };
  const root = "https://example.test/manage/";
  const request = (role, fields, path = "") => {
    const headers = { Authorization: "Basic " + btoa(role + ":" + role + "-fixture") };
    const options = fields
      ? { method: "POST", headers: { ...headers, Origin: "https://example.test" }, body: new URLSearchParams(fields) }
      : { headers };
    return manage(new Request(root + path, options), env, office);
  };
  const edit = "?edit=" + encodeURIComponent(initial.id);
  const form = await (await request("editor", null, edit)).text();
  assert.match(form, /name="ms.title" lang="ms-MY"/);
  assert.doesNotMatch(form, /name="ms.title"[^>]*required/);
  const record = { ...initial, version: "1", action: "draft", "ms.title": "Jualan <pertama>", "ms.summary": "Ringkasan baharu." };
  assert.equal((await request("editor", { ...record, "ms.title": "x".repeat(501) })).status, 422);
  assert.equal((await request("editor", { ...record, action: "publish" })).status, 403);
  assert.equal((await request("editor", record)).status, 303);
  const published = () => office.live().find((p) => p.id === initial.id);
  assert.equal(published().ms, undefined);
  const preview = await (await request("editor", null, edit + "&preview=ms")).text();
  assert.match(preview, /Jualan &lt;pertama&gt;/);
  assert.match(preview, /Senaraikan tiga kemahiran/);
  assert.equal((await request("publisher", { ...record, action: "publish" })).status, 409);
  assert.equal((await request("publisher", { ...initial, version: "2", action: "publish" })).status, 303);
  const visible = localizedProgramme(published());
  assert.equal(visible.title, "Jualan <pertama>");
  assert.equal(published().title, initial.title);
  for (const key of ["audience", "status", "pillar", "id", "slug", "calendarDate", "description"])
    assert.equal(visible[key], initial[key]);
  const tampered = localizedProgramme({ ...published(), ms: { ...visible.ms, slug: "changed", pillar: "unknown", status: "Closed" } });
  for (const key of ["slug", "pillar", "status"]) assert.equal(tampered[key], initial[key]);
  assert.equal((await request("publisher", { ...initial, version: "3", action: "publish", "ms.title": "" })).status, 303);
  assert.equal(localizedProgramme(published()).title, initial.title);
  assert.equal(localizedProgramme(published()).summary, "Ringkasan baharu.");

  const pillar = { type: "pillar", slug: initial.pillar, intro: "A pillar introduction.", introMs: "Pengenalan teras.", version: "0", action: "publish" };
  assert.equal((await request("publisher", { ...pillar, introMs: "x".repeat(701) })).status, 422);
  assert.equal((await request("publisher", pillar)).status, 303);
  const savedPillar = () => office.live().find((p) => p.id === "pillar:" + initial.pillar);
  const { introMs, ...olderForm } = pillar;
  assert.equal((await request("publisher", { ...olderForm, version: "1" })).status, 303);
  assert.equal(savedPillar().introMs, introMs);
  assert.equal((await request("publisher", { ...olderForm, version: "2", introMs: "" })).status, 303);
  assert.equal(savedPillar().introMs, "");
});
