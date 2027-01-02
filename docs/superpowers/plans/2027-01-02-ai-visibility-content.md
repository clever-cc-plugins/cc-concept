# AI Visibility in cc-content: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Blog articles, landing pages and refreshes answer the questions their page is meant to answer, and press releases stop promising AI effects nobody has shown.

**Architecture:** One new shared reference, `_shared/page-questions.md`, loaded by three skills. `press-release` gets corrected guidance and can read occasions from an offsite plan. Everything works without cc-concept.

**Tech Stack:** Markdown skill files, Node's built-in test runner (18+), prettier. Repository: `/home/user/cc-content`.

**Spec:** `clever-cc-plugins/cc-concept`, `docs/superpowers/specs/2027-01-02-ai-visibility-design.md`, section 4.

## Global Constraints

- Any language and market; no word count for answers.
- No GEO mode, no score, no FAQ block just for AI systems, no promised effect.
- The page's keyword rules in `_shared/keyword-targets.md` stay unchanged.
- No links to files of another plugin; rules needed from there are restated.
- `_Last updated_` stamps are set by the pre-commit hook.
- No hard line breaks in new Markdown paragraphs; existing wrapped files keep their style.
- Commits: Conventional Commits with gitmoji. Branch: `claude/hopeful-cannon-ncyx9g`.

## Review Focus

1. The question set lists the page with `www` or a trailing slash: it still matches. → Task 1
2. All rows of the page are only `proposed`: they are used, and the output says they aren't approved. → Task 1
3. The owner can't answer a question and no source does: it stays open and is reported, never filled with an invented answer. → Task 1
4. A short registration page gets eight questions: only those that help the decision are answered. → Task 2
5. A page with the keyword `none` and only proposed questions: the refresh adds no content. → Task 3

---

### Task 1: Shared reference

**Files:** Create `plugins/cc-content/skills/_shared/page-questions.md`, `tests/page-questions/page-questions.test.mjs`. Modify `_shared/context-categories.md`, `.github/workflows/tests.yml`.

**Produces:** Sections `## Finding the questions`, `## Using them`, `## Limits`, `## Reporting`. Report line `Page questions: <answered n of m; which are open and why>`.

- [ ] **Step 1: Write the failing test.**

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const skills = new URL("../../plugins/cc-content/skills/", import.meta.url);
const read = (p) => readFileSync(new URL(p, skills), "utf8");

test("shared reference covers sources, limits and open questions", () => {
  const text = read("_shared/page-questions.md");
  for (const h of [
    "Finding the questions",
    "Using them",
    "Limits",
    "Reporting",
  ])
    assert.match(text, new RegExp(`^## ${h}$`, "m"));
  for (const c of ["question", "target_url", "market", "kind", "decision"])
    assert.ok(text.includes(`\`${c}\``), c);
  assert.match(text, /trailing slash/);
  assert.match(text, /`dropped`/);
  assert.match(text, /never invent/i);
  assert.doesNotMatch(text, /\d+\s*[–-]\s*\d+[ -]words?/);
});
```

- [ ] **Step 2: Run** `node --test tests/page-questions/*.test.mjs` → fails.
- [ ] **Step 3: Write `page-questions.md`** per the spec. Matching ignores protocol, `www`, trailing slash and letter case of the host. Rows with `dropped` are left out. CSV reading refers to `keyword-targets.md` → Reading the CSV. Branded questions are answered only where the page is the right place for the fact. An unanswerable question is reported as open.
- [ ] **Step 4: Add the category** "Page questions and offsite plan" to `context-categories.md` after the keyword map, in the same format (typical file: `ai-visibility.md` with two CSVs).
- [ ] **Step 5: Add the test folder** to the command and the step name in `tests.yml`.
- [ ] **Step 6: Run the new and all existing tests** → pass. **Commit** `✨ feat: add shared reference for page questions`

### Task 2: blog-article and landing-page

**Files:** Modify both SKILL.md files, `blog-article/format-guidelines.md`, `landing-page/format-guidelines.md`, the test file.

- [ ] **Step 1: Write the failing test.**

```js
test("writing skills use and report the page questions", () => {
  for (const s of ["blog-article", "landing-page"]) {
    const text = read(`${s}/SKILL.md`);
    assert.match(text, /page-questions\.md/, s);
    assert.match(text, /^(- )?\**Page questions:/m, s);
    assert.match(
      read(`${s}/format-guidelines.md`),
      /- \[ \] .*page questions/i,
      s,
    );
  }
});

test("the unsupported word count is gone", () => {
  assert.doesNotMatch(read("blog-article/format-guidelines.md"), /40[–-]60/);
});
```

- [ ] **Step 2: Run** → fails.
- [ ] **Step 3: `blog-article`:** load the file in the header list and add the need to the context table. Collect the questions in Step 4 in the same message as the keyword. Use them in Step 7 and report them. In the guidelines, replace both 40–60-word passages with: the main question gets a direct, complete answer in one passage that stands on its own, early enough for a reader who came with this question.
- [ ] **Step 4: `landing-page`:** the same, without stretching the page. New gate: the page says in plain text what the offer is, for whom, where it is available, and what it costs or how the price is formed, as far as the context allows; a missing fact becomes `[TODO: …]` only if the decision needs it.
- [ ] **Step 5: Run all tests** → pass. **Commit** `✨ feat: answer page questions in blog articles and landing pages`

### Task 3: content-refresh

**Files:** Modify `content-refresh/SKILL.md`, the test file.

- [ ] **Step 1: Write the failing test.**

```js
test("refresh audits page questions, also without a keyword", () => {
  const text = read("content-refresh/SKILL.md");
  const step3 = text.slice(
    text.indexOf("## Step 3"),
    text.indexOf("## Step 4"),
  );
  const step5 = text.slice(
    text.indexOf("## Step 5"),
    text.indexOf("## Step 6"),
  );
  assert.match(step3, /page-questions\.md/);
  assert.match(step3, /`none` row.*`approved` or `changed`/);
  assert.match(step5, /unanswered question/);
  assert.match(text, /^Page questions: /m);
});
```

- [ ] **Step 2: Run** → fails.
- [ ] **Step 3: Change Step 3 of the skill.** Separate two cases. No keyword known: title tag, H1 and meta description stay, Step 4 is skipped, and `expand` or `new section` are allowed only for page questions. Keyword deliberately `none`: the same, but only for questions whose row is `approved` or `changed`.
- [ ] **Step 4: Change Step 5:** an unanswered question leads to `expand` or `new section`, with the question as its source. "Nothing to refresh" also requires that no page question is open that the owner or a source can answer. Questions never make a page `distinct` on their own.
- [ ] **Step 5: Run all tests**, above all `own-contribution` → pass. **Commit** `✨ feat(content-refresh): check page questions`

### Task 4: press-release

**Files:** Modify `press-release/SKILL.md`, `press-release/format-guidelines.md`, the test file.

- [ ] **Step 1: Write the failing test.**

```js
test("press release aims at coverage, not at signals", () => {
  const text = read("press-release/format-guidelines.md");
  assert.doesNotMatch(text, /AI systems\s+reward/);
  assert.doesNotMatch(text, /AI-system pickup/);
  assert.match(text, /coverage is the goal/);
  assert.match(read("press-release/SKILL.md"), /offsite plan/i);
});
```

- [ ] **Step 2: Run** → fails.
- [ ] **Step 3: Correct the guidelines.** Function 2 becomes "Distribution via a wire service": reach and a findable record; links are `nofollow`; no promise for search or AI visibility; costs stay. The introduction to the three functions says: the release is the trigger, coverage is the goal. Remove the unsupported "brand-entity signals" claim under function 3 and adjust the goal names in Step 3 of the skill.
- [ ] **Step 4: Offsite plan in Step 4 of the skill:** if a registered plan has occasions, show up to three that suit press work and ask which one applies, together with the announcement question. Without a plan, nothing changes.
- [ ] **Step 5: Run all tests** → pass. **Commit** `🐛 fix(press-release): drop unsupported AI visibility claims`

### Task 5: Onboarding, dry runs, docs, pull request

**Files:** Modify `content-onboarding/SKILL.md` if it lists categories itself, `README.md`, `CLAUDE.md` (Tests section). Create `tests/page-questions/README.md` and `fixtures/`.

- [ ] **Step 1: Fixtures:** a question set for an invented company with a Spanish and a Japanese market, and one existing page per language.
- [ ] **Step 2: Scenarios:** (a) article with a question set; (b) article without one and without cc-concept; (c) keyword and question pull in different directions; (d) short registration page with eight questions; (e) refresh of a `none` page with only proposed questions; (f) press release with and without an offsite plan.
- [ ] **Step 3: Run each scenario** with a fresh subagent and record date and result. Fix what fails and run it again.
- [ ] **Step 4: Docs:** one sentence per changed skill in the README, test command and dry-run rule in CLAUDE.md.
- [ ] **Step 5: Run all tests and prettier. Commit** `📝 docs: document page questions`, push, and open the pull request.
