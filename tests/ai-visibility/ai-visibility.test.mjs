import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const skills = new URL("../../plugins/cc-concept/skills/", import.meta.url);
const read = (path) => readFileSync(new URL(path, skills), "utf8");
const section = (text, name) =>
  text.split(`\n## ${name}\n`)[1].split("\n## ")[0];

test("platform facts carry a source, a date and a review date", () => {
  const text = read("_shared/ai-visibility.md");
  assert.match(text, /^review_by: \d{4}-\d{2}-\d{2}$/m);
  for (const name of ["Platform facts", "Bots by purpose"]) {
    const rows = section(text, name)
      .split("\n")
      .filter((line) => line.startsWith("|"))
      .slice(2);
    assert.ok(rows.length > 0, name);
    for (const row of rows)
      assert.match(row, /unverified|https:\/\/.*\d{4}-\d{2}-\d{2}/, row);
  }
});

test("seo-tooling knows the capability and protects replaced lists", () => {
  const text = read("_shared/seo-tooling.md");
  assert.match(text, /^Six capabilities/m);
  assert.match(text, /^\| AI visibility +\|/m);
  assert.match(text, /replaces a whole list/);
});
