import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { malay } from "../language.mjs";
import { plan2027 } from "../plan-2027.mjs";
import { pagePhotos, sharingPhoto } from "../sharing.mjs";

test("Malay catalogue covers the published curriculum, including individual list items", () => {
  for (const record of plan2027) {
    for (const source of [record.title, record.summary, record.description, record.eligibility,
      ...record.activities.split("\n"), ...record.takeaways.split("\n")]) {
      assert.notEqual(malay(source), source);
    }
  }
  assert.equal(malay("In March"), "Pada bulan Mac");
});

test("public pages and all 30 seeded programmes have deployable JPEG previews", async () => {
  const photos = plan2027.map(p => sharingPhoto("/programmes/" + p.slug + "/", p));
  assert.equal(new Set(photos).size, 30);
  for (const photo of [...photos, ...Object.values(pagePhotos)]) {
    const bytes = await readFile(new URL("../public/share/" + photo + ".jpg", import.meta.url));
    assert.equal(bytes.readUInt16BE(0), 0xffd8);
    assert.ok(bytes.length < 300000);
  }
});
