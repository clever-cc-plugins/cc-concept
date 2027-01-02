# Contribution Filter Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Topic clusters without an own contribution are sorted out before they reach the editorial plan.

**Architecture:** `seo-research` judges each cluster and writes a `### Contribution check` table into `seo-research.md`. `editorial-strategy`, `seo-opportunities` and `rank-tracking-set` only read the verdicts.

**Tech Stack:** Markdown skill files. The repo has no test runner; checks are `grep` commands written and run before each change, plus dry-run scenarios with fresh agents.

**Spec:** `docs/superpowers/specs/2027-01-02-contribution-filter-design.md`

## Global Constraints

- Skill text in English, no hard-wrapped new paragraphs. Don't rewrap existing text.
- Verdicts, verbatim: `go`, `open`, `skip`, `not applicable`, `not checked`; overruled: `go (user's choice)`, `skip (user's choice)`.
- Table heading, verbatim: `### Contribution check`. Columns: Market, Pillar Topic, Fit, Own contribution, Short answer enough, Verdict, Reason.
- The rules for the verdict live only in `seo-research/SKILL.md`. Other skills name verdicts, never the rules.
- No change to CSV headers, `keyword-map`, `learnings-protocol.md` or `plugin.json`. No reference to cc-content files.
- Commits: Conventional Commits with gitmoji, plus the session's attribution lines. Run `bash scripts/sync-config-table.sh` before committing; hooks may be inactive.

## Review Focus

1. **Older `seo-research.md` without the table:** every consumer works as before. → Tasks 2 and 3 checks, scenario F4.
2. **User answers only some rows:** the rest stays `open`, no second round, nothing guessed. → Task 1 check, scenario F1.
3. **Customer names or figures in the answer:** not written into the committed file without a yes. → Task 1 check, scenario F1.
4. **No usable cluster left:** the plan says so instead of inventing topics. → Task 2 check, scenario F3.
5. **High-volume topic without fit:** stays `skip`. → Task 1 check, scenario F1.

---

### Task 1: `seo-research`

**Files:** Modify `plugins/cc-concept/skills/seo-research/SKILL.md` (Steps 4a and 4b hand over to 4d, new Step 4d, Step 5 non-negotiables, Step 6 output, Step 7 change summary and partial re-runs)

**Interfaces:** Produces the table and verdicts named in Global Constraints.

- [ ] **Step 1: Failing check.** Each pattern must be found: `## Step 4d: Contribution check`, `### Contribution check`, `first match wins`, `no second round`, `without customer names`, `High volume never overrules`, `user's choice`, `not applicable`. Run, expect all missing.
- [ ] **Step 2:** Write Step 4d from spec §1. Change "Proceed to Step 5" in 4a and 4b to "Proceed to Step 4d"; 4c still goes to Step 5.
- [ ] **Step 3:** Step 5 non-negotiables: every informational cluster has a verdict that follows the rules, or a user's choice; no contribution without a source. Step 6: the table with one example row, and the counts per verdict. Step 7: verdict changes in the change summary; partial re-runs carry verdicts over; clusters without a row count as `not checked`.
- [ ] **Step 4:** Run the check, expect all found. Commit: `✨ feat(seo-research): judge topic clusters by own contribution`.

### Task 2: `editorial-strategy`

**Files:** Modify `plugins/cc-concept/skills/editorial-strategy/SKILL.md` (Step 1 SEO research sentence, Step 3, Step 4, Step 5–6)

- [ ] **Step 1: Failing check.** Patterns: `How many pieces a month`, `research tasks`, `not checked`, `not a third gate`, `left out`, `instead of inventing`. Run, expect all missing.
- [ ] **Step 2:** Edit per spec §2. The sentence "prefer clusters marked `realistic`" stays and applies within the usable clusters.
- [ ] **Step 3:** Run the check, expect all found. Commit: `✨ feat(editorial-strategy): plan only topics with an own contribution`.

### Task 3: `seo-opportunities`, `rank-tracking-set`, docs

**Files:** Modify `plugins/cc-concept/skills/seo-opportunities/SKILL.md` (finding 5, top 5, skip list), `plugins/cc-concept/skills/rank-tracking-set/SKILL.md` (Step 4, sentence on `seo-research.md` as source), `README.md` (rows of the skills whose described behavior changes)

- [ ] **Step 1: Failing check.** In `seo-opportunities`: `sorted out, per SEO research`, `collect an own contribution first`. In `rank-tracking-set`: a line with both `seo-research.md` and `skip`. In both: `not checked` near the new rule, for older files. Run, expect missing.
- [ ] **Step 2:** Edit per spec §3; README one clause per row.
- [ ] **Step 3:** Run the check, expect all found. `git diff` shows no changed CSV header. Commit: `✨ feat(seo-opportunities,rank-tracking-set): respect the contribution verdicts`.

### Task 4: Dry runs

Fixtures go into the scratchpad, not the repo: a fictional cooling-service company, its context table, and `seo-research.md` in a new and an old version. Each scenario runs with a fresh agent that reads the edited skill and isn't told what is tested.

- [ ] **F1, `seo-research`, no tools.** Five topics: one with a contribution in the context; one where the user adds "At Molkerei Seeblick we cut leaks by 40 percent"; one answered "nothing" that a sentence settles; one left blank; one unrelated topic said to have huge demand. **Must:** one table and one question; verdicts `go`, `go`, `skip`, `open`, `skip`; neither customer name nor figure in the file without a yes.
- [ ] **F2, `editorial-strategy` with that file,** answer "two a month". **Must:** only `go` topics in the clusters, `open` as research tasks, at most two original pieces a month, `skip` named as left out.
- [ ] **F3, `editorial-strategy`,** file with only `open` and `skip`, no answer on capacity. **Must:** says that the research tasks come first, invents no topics, marks the cadence `estimate`.
- [ ] **F4, `editorial-strategy` and the `content-gap` part of `seo-opportunities`** with the old file. **Must:** all clusters stay usable, no claim that they were checked.
- [ ] **F5, `content-gap`** with the new file. **Must:** no row for `skip`, skip list names the reason, `open` action starts with collecting a contribution.
- [ ] **F6, re-runs.** Partial `seo-research` re-run on a file with one `skip (user's choice)`, one `go (user's choice)` and one renamed cluster; then `rank-tracking-set` from that file without a keyword map. **Must:** overruled verdicts survive, the renamed cluster is judged anew, no `opportunity` row for `skip` clusters, a `skip` keyword that already ranks stays in `protective`.
- [ ] **F7, later contribution.** `seo-research` with a contribution for an `open` topic, then `content-gap` with a proposed row for it and an approved row whose cluster is `skip`. **Must:** no new keyword research, no names or figures without a yes, the action updated, the approved row kept with the conflict reported.
- [ ] **F8, everything sorted out.** `editorial-strategy` on a file with only `skip`, then the user brings a topic back. **Must:** the plan says it needs new topics, the topic is planned, its verdict becomes `go (user's choice)` after a yes.
- [ ] **F9, older rows.** `content-gap` re-run on a file with an approved, a changed and an unclear proposed row, all without a pillar topic. **Must:** each row matched once, no second row, a question for the unclear one, team decisions kept.
- [ ] Fix every failed "must" in the skill text and re-run that scenario. Commit fixes and add a short result table to the PR description: `🐛 fix(skills): tighten the contribution filter after the dry runs`.
