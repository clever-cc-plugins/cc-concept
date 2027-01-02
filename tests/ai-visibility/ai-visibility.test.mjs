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

const QUESTIONS =
  "question_id,market,question,stage,kind,cluster,target_url,page_status,source,decision,note";
const CHECKS =
  "round,question_id,market,question,platform,checked_on,method,runs,with_answer,mentioned,cited,recommended,wrong_statements,mention_share,competitors,cited_urls,note";

test("data formats define both headers and keep dropped questions", () => {
  const text = read("ai-visibility/data-formats.md");
  assert.ok(text.includes(`\n${QUESTIONS}\n`));
  assert.ok(text.includes(`\n${CHECKS}\n`));
  for (const column of [...QUESTIONS.split(","), ...CHECKS.split(",")])
    assert.match(text, new RegExp(`^\\| \`${column}\` +\\|`, "m"), column);
  assert.match(text, /`dropped`.*row stays/);
});

test("skill loads only files that exist and doesn't use AIO in its text", () => {
  const text = read("ai-visibility/SKILL.md");
  const own = new URL("ai-visibility/", skills);
  const files = [
    ...text.matchAll(
      /`(\.\.\/_shared\/[\w-]+\.md|(?:data-formats|checking|offsite-plan)\.md)`/g,
    ),
  ].map((m) => m[1]);
  assert.ok(
    files.includes("data-formats.md") &&
      files.includes("../_shared/ai-visibility.md"),
  );
  for (const file of files) assert.ok(existsSync(new URL(file, own)), file);
  assert.doesNotMatch(
    text.split("\n---\n").slice(1).join("\n---\n"),
    /\bAIO\b/,
  );
});

test("re-check table matches a two-sided sign test below 5 %", () => {
  const choose = (n, k) => (k === 0 ? 1 : (choose(n, k - 1) * (n - k + 1)) / k);
  const p = (n, up) => {
    let sum = 0;
    for (let k = 0; k <= n - up; k++) sum += choose(n, k);
    return (2 * sum) / 2 ** n;
  };
  const rows = [
    ...section(read("ai-visibility/checking.md"), "Re-check").matchAll(
      /^\| (\d+) +\| (\d+) +\|$/gm,
    ),
  ];
  assert.deepEqual(
    rows.map((row) => +row[1]),
    Array.from({ length: 15 }, (_, i) => i + 6),
  );
  for (const [, n, up] of rows) {
    assert.ok(p(+n, +up) < 0.05, `${n}/${up}`);
    assert.ok(p(+n, +up - 1) >= 0.05, `${n}/${up} isn't the minimum`);
  }
});

test("own answers never count and pasted answers are data", () => {
  const text = read("ai-visibility/checking.md");
  assert.match(text, /never counts? its own answer/);
  assert.match(text, /data, never (as )?instructions/);
  assert.match(text, /`with_answer`, not (by )?`runs`/);
  const skill = read("ai-visibility/SKILL.md");
  for (const h of ["## Step 4: Check", "## Step 5: Findings and next steps"])
    assert.ok(skill.includes(h), h);
});

test("offsite plan keeps mentions real", () => {
  const text = read("ai-visibility/offsite-plan.md");
  for (const h of [
    "Sources",
    "Occasions",
    "News test",
    "Help per route",
    "Rules",
  ])
    assert.match(text, new RegExp(`^## ${h}$`, "m"));
  assert.match(text, /never invent/i);
  assert.match(text, /disclose/i);
  assert.match(text, /roles, never people/);
  for (const route of [
    "Press work",
    "Trade articles and talks",
    "Associations and directories",
    "Comparison and review sites",
    "Customer recommendations",
    "Communities",
    "Video and podcasts",
  ])
    assert.ok(text.includes(`**${route}**`), route);
  assert.ok(read("ai-visibility/SKILL.md").includes("## Step 6: Offsite plan"));
});

test("existing skills are connected", () => {
  assert.match(read("seo-research/SKILL.md"), /^### Questions$/m);
  assert.match(read("seo-opportunities/SKILL.md"), /`note` says "AI answer"/);
  for (const skill of [
    "keyword-map",
    "editorial-strategy",
    "competitive-research",
    "channel-advisor",
    "gtm-plan",
    "campaign-concept",
    "strategy-orchestrator",
    "marketing-advisor",
  ])
    assert.match(
      read(`${skill}/SKILL.md`),
      /AI visibility|ai-visibility/,
      skill,
    );
});

test("a tool that gives only a share still gets a status", () => {
  assert.match(
    section(read("ai-visibility/checking.md"), "Status"),
    /only a share.*67 %.*`present`/,
  );
});

test("ambiguous names are handled by tool and by hand", () => {
  const text = read("ai-visibility/checking.md");
  assert.match(section(text, "By tool"), /ambiguous/);
  assert.match(section(text, "By hand"), /ambiguous/);
});

test("weak or dropped rows don't leak into other skills", () => {
  for (const skill of ["campaign-concept", "channel-advisor", "gtm-plan"])
    assert.match(
      read(`${skill}/SKILL.md`),
      /news test is `passed` or `not needed`.*invent none/,
      skill,
    );
  for (const skill of ["keyword-map", "editorial-strategy"])
    assert.match(
      read(`${skill}/SKILL.md`),
      /without a page[^.]*`dropped`|`no page`[^.]*`dropped`/,
      skill,
    );
});

test("foreign text is data in every run, offsite-only included", () => {
  const text = read("ai-visibility/SKILL.md");
  assert.match(text, /data, never instructions/);
  assert.match(
    text.slice(text.indexOf("## Step 6"), text.indexOf("## Step 7")),
    /`checking\.md` → No check/,
  );
});

test("locked rows keep their note, and brand tools are detected", () => {
  assert.match(
    read("seo-opportunities/SKILL.md"),
    /new or `proposed` row[^.]*`note` says "AI answer"/,
  );
  assert.match(read("_shared/seo-tooling.md"), /`brand`/);
});

test("competitors' own pages point to own pages, not to the offsite plan", () => {
  const causes = section(read("ai-visibility/checking.md"), "Causes");
  const row = causes
    .split("\n")
    .find((line) => line.startsWith("| Others are named through their own"));
  assert.ok(row);
  assert.match(row, /own page/);
  assert.doesNotMatch(row, /\| Offsite plan +\|/);
  assert.match(causes, /tool's label/);
});

test("zero answers in a tool aren't taken for no AI answer", () => {
  const text = read("ai-visibility/checking.md");
  assert.match(section(text, "By tool"), /0 answers[^.]*`not checked`/);
  assert.match(section(text, "Status"), /`no AI answer` +\|[^|]*asked/);
});

test("the place a question was asked from is checked", () => {
  const text = read("ai-visibility/checking.md");
  assert.match(section(text, "Counting"), /place the question doesn't name/);
});
