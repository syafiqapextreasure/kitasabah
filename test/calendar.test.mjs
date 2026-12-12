import test from "node:test";
import assert from "node:assert/strict";
import { plan2027 } from "../plan-2027.mjs";
import { pillars, audiences } from "../common.mjs";
import { calendar } from "../calendar.mjs";

test("annual plan covers every month, pillar and audience with unique programme links", () => {
  assert.equal(plan2027.length, 30);
  assert.equal(new Set(plan2027.map((p) => p.slug)).size, 30);
  assert.equal(
    new Set(plan2027.map((p) => p.calendarDate.slice(0, 7))).size,
    12,
  );
  for (const pillar of Object.keys(pillars))
    assert.equal(plan2027.filter((p) => p.pillar === pillar).length, 6);
  for (const audience of audiences)
    assert.ok(plan2027.some((p) => p.audience === audience));
  for (const p of plan2027) {
    assert.equal(
      new Date(p.calendarDate).toISOString().slice(0, 10),
      p.calendarDate,
    );
    assert.equal(p.status, "Proposed");
    assert.equal(p.registration, "");
  }
});
test("calendar uses Sabah time and matches both selected filters", () => {
  const q = new URLSearchParams({
    "cal-pillar": "women-empowerment",
    "cal-audience": "Single mothers and women",
  });
  const page = calendar(plan2027, q, new Date("2026-12-31T16:01Z"));
  assert.ok(page.includes("From skills to a first sale"));
  assert.ok(!page.includes("Village listening circles"));
  assert.ok(!page.includes("Product photos with a phone"));
  const march = calendar(
    plan2027,
    new URLSearchParams(),
    new Date("2027-02-28T16:01Z"),
  );
  assert.ok(march.includes("Pricing for a small business"));
});
test("a changed, unpublished or undated record does not appear on its old day", () => {
  const [first] = plan2027;
  const q = new URLSearchParams({ month: "1" });
  for (const records of [
    [],
    [{ ...first, calendarDate: "2027-02-13" }],
    [{ ...first, calendarDate: "" }],
  ]) {
    assert.ok(!calendar(records, q).includes(first.title));
  }
});

test("calendar stays on directory and preserves listing state for links and form", () => {
  const q = new URLSearchParams({preview:"1",example:"1",pillar:"women-empowerment",audience:"Adult learners",month:"4","cal-pillar":"women-empowerment"});
  const page = calendar(plan2027, q, new Date("2026-01-01"), {path:"/programmes/"});
  assert.match(page, /action="\/programmes\/#programme-calendar"/);
  assert.match(page, /name="preview" value="1"/);
  assert.match(page, /name="example" value="1"/);
  assert.match(page, /name="pillar" value="women-empowerment"/);
  assert.match(page, /href="\/programmes\/\?preview=1&amp;example=1&amp;pillar=women-empowerment&amp;audience=Adult\+learners&amp;month=5&amp;cal-pillar=women-empowerment#programme-calendar"/);
});

test("dated detail starts in its programme month and explicit month wins", () => {
  const opts = {path:"/programmes/example/",programmeDate:"2027-09-25"};
  const page = calendar(plan2027, new URLSearchParams(), new Date("2026-01-01"), opts);
  assert.match(page, /September <span>2027/);
  assert.match(page, /href="\/programmes\/example\/\?month=10#programme-calendar"/);
  const changed = calendar(plan2027, new URLSearchParams({month:"2"}), new Date("2026-01-01"), opts);
  assert.match(changed, /February <span>2027/);
});
