# seo-opportunities Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the `seo-opportunities` skill, the shared-reference changes it relies on, the review-window rule in `strategy-performance-review`, and its registration.

**Architecture:** `_shared/seo-tooling.md` gains a Site audit capability, a "Changing and paid actions" section and a CTR-parsing note. A new skill `seo-opportunities` writes `context/seo-opportunities.csv` + `.md` (living file). `strategy-performance-review` gets a review-window paragraph. Registration in `marketing-advisor`, `strategy-orchestrator`, README and CLAUDE.md; the marketplace README follows in its own repo. No test runner: "tests" are structural `grep` checks written before each change, plus a scenario walkthrough.

**Tech Stack:** Markdown skill files, `prettier` (PostToolUse hook), `gitleaks` + `sync-config-table.sh` (pre-commit).

**Spec:** `docs/superpowers/specs/2026-12-14-seo-opportunities-design.md` — read it before any task; this plan doesn't repeat its rule texts.

## Global Constraints

- Branch `feat/seo-opportunities` (exists; spec committed). `$SCRATCH` = session scratchpad; check scripts live there, never committed; run from the repo root.
- No hard-wrapped paragraphs in new text. No edit to `_shared/learnings-protocol.md` or `plugin.json`. Don't hand-write Key Config Files rows; the hook adds them, then replace the hook's TODO description.
- Commits: Conventional Commits with gitmoji, ending `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Skill path exactly: `plugins/cc-concept/skills/seo-opportunities/SKILL.md`; invocation `/cc-concept:seo-opportunities`.
- CSV header, exactly: `url,market,type,query,position,impressions,clicks,expected_clicks,potential_clicks,cause,issue,impact,effort,action,primary_keyword,current_title,suggested_title,current_meta,suggested_meta,source,period,retrieved,decision,done_on,baseline,note`
- Vocabulary, verbatim: type `striking-distance`/`ctr-gap`/`audit`/`indexing`/`content-gap`; cause `title-meta`/`serp-feature`; decision `proposed`/`approved`/`changed`/`done`/`skipped`; verdict `improved`/`no change`/`worse`/`too early`.
- Spec values: _I_ = 500 when total impressions ≥ 50,000, else 1 % of total, at least 50; buckets 1, 2, 3, 4, 5, 6–10, merged 1–2 / 3–5, 10-row minimum, rows with impressions ≥ _I_/5; CTR gap < 60 % of bucket median at positions 1–5; striking distance 4–15; default period last 3 full months ending 3 days before today; minimum wait 28 days plus 3 days lag; lookups capped at ctr-gap rows plus top 20 by priority; title ≤ 60 characters where possible, meta 150–160.
- No CTR column in the CSV (whole numbers only); CTR appears only in the Markdown file and chat.

## Review Focus

1. **Small site, pages-only export in German** (`Seiten.csv`, CTR `1,8 %`, positions `4,5`): CTR recomputed from clicks/impressions, position not misread as 45, thin buckets merged or the CTR gap skipped with a reason, no top query invented. → Task 1 + Task 2 assertions, scenario S1.
2. **Re-run after the team marked two rows `done`** (one 10 days ago, one 40 days ago) and hand-edited a `proposed` title without marking it: baseline filled once, the 10-day row is `too early` with a date, the 40-day row is judged relative to the site trend, the hand edit shows in the change summary. → Task 2 assertions, scenario S2.
3. **Title suggestion for a page with `primary_keyword` = `none`, or with no map row and no query data**: no suggestion, reason stated; otherwise the keyword survives in the title. → Task 2 assertions, scenario S3.
4. **Ubersuggest connected, no Search Console data**: estimate path, `site_audit` would start a crawl → asks before spending credits, never deletes an audit project; CTR gap and indexing skipped with reasons. → Task 1 + Task 2 assertions, scenario S4.
5. **Brand-heavy site**: brand queries excluded from the CTR curve when query data exists; with pages-only data the output says the curve includes brand traffic. → Task 2 assertion, scenario S1/S5.

---

## File Structure

| Path                                                             | Change | Responsibility                                                      |
| ---------------------------------------------------------------- | ------ | ------------------------------------------------------------------- |
| `plugins/cc-concept/skills/_shared/seo-tooling.md`               | Modify | Site audit capability, changing/paid actions, CTR note, skill lists |
| `plugins/cc-concept/skills/seo-opportunities/SKILL.md`           | Create | Search data → ranked findings, CSV + living MD, before/after        |
| `plugins/cc-concept/skills/strategy-performance-review/SKILL.md` | Modify | Review-window paragraph in Step 4                                   |
| `plugins/cc-concept/skills/marketing-advisor/SKILL.md`           | Modify | Deferral list entry                                                 |
| `plugins/cc-concept/skills/strategy-orchestrator/SKILL.md`       | Modify | Recognition line, stage row, placement sentence, skip condition     |
| `README.md`, `CLAUDE.md`                                         | Modify | Skill row; Key Config description; Context-files row                |

---

### Task 1: Shared SEO reference

**Files:** Modify `plugins/cc-concept/skills/_shared/seo-tooling.md`

**Interfaces:**

- Produces: capability name `Site audit` (table row); heading `## Changing and paid actions` (Task 2 cites "`../_shared/seo-tooling.md` → Changing and paid actions"); CTR note inside `## Data imports` → Search Console bullet.

- [ ] **Step 1: Write the failing check** `$SCRATCH/check-o1.sh`:

```bash
f=plugins/cc-concept/skills/_shared/seo-tooling.md
set -e
grep -q "^| Site audit" "$f"
grep -q "^## Changing and paid actions$" "$f"
grep -q "seo-opportunities" "$f"
grep "seo-opportunities" "$f" | grep -q "Site audit"           # Detection names its capabilities
for w in "explicit yes\|said yes" "credits" "never offered as a cleanup" "recompute" "percent"; do grep -qi -- "$w" "$f" || { echo "missing: $w"; exit 1; }; done
echo "O1 OK"
```

- [ ] **Step 2: Run, expect failure** — `bash $SCRATCH/check-o1.sh` → non-zero.
- [ ] **Step 3: Edit per spec §5.1.** Opening paragraph names four SEO skills; Capabilities table gets the Site audit row; Detection's first paragraph adds `seo-opportunities` uses Domain metrics, Site audit and SERP analysis (optional); new `## Changing and paid actions` section after `## Provenance`; the Search Console bullet in Data imports gets the CTR sentence. Mention that `rank-tracking-set`'s add-only rule stays the stricter case.
- [ ] **Step 4: Run, expect pass** — `O1 OK`.
- [ ] **Step 5: Commit** — `✨ feat(seo-tooling): add site audit capability and a rule for changing or paid tool actions`.

---

### Task 2: `seo-opportunities` skill

**Files:** Create `plugins/cc-concept/skills/seo-opportunities/SKILL.md` (shape reference: `keyword-map/SKILL.md`)

**Interfaces:**

- Consumes: Task 1 headings; `seo-tooling.md` → Detection, Markets, Provenance, Data imports; contract → Living context files; keyword map columns `url`, `market`, `key_page`, `primary_keyword`, `conversion_goal`; tracking set group `brand`; `seo-research.md` clusters with realism.
- Produces: `context/seo-opportunities.csv` (header per Global Constraints) and `context/seo-opportunities.md`; Context-files label `SEO opportunities` whose Summary names "striking-distance", "CTR", "audit", "top 5", "title/meta".

- [ ] **Step 1: Write the failing check** `$SCRATCH/check-o2.sh`:

```bash
f=plugins/cc-concept/skills/seo-opportunities/SKILL.md
set -e
no() { if grep -qiE -- "$1" "$f"; then echo "FAIL: '$1'"; exit 1; fi; }
awk 'NR==1{next} /^---$/{exit} {print}' "$f" | grep -qx "name: seo-opportunities"
awk 'NR==1{next} /^---$/{exit} {print}' "$f" | grep -qi "do not use"
grep -qF "url,market,type,query,position,impressions,clicks,expected_clicks,potential_clicks,cause,issue,impact,effort,action,primary_keyword,current_title,suggested_title,current_meta,suggested_meta,source,period,retrieved,decision,done_on,baseline,note" "$f"
for w in '`striking-distance`' '`ctr-gap`' '`audit`' '`indexing`' '`content-gap`' '`title-meta`' '`serp-feature`' '`done`' '`skipped`' '`too early`' '`improved`' '`no change`' '`worse`'; do grep -qF -- "$w" "$f" || { echo "missing $w"; exit 1; }; done
for w in "50,000" "1 %" "60 %" "4–15" "6–10" "28 days" "3 days" "top 20" "Last 3 months" "60 characters" "150–160" "10 rows"; do grep -qF -- "$w" "$f" || { echo "missing $w"; exit 1; }; done
for w in "Changing and paid actions" "Living context files" "Data imports" "Detection" "Provenance"; do grep -qF -- "$w" "$f" || { echo "missing ref $w"; exit 1; }; done
grep -qi "brand quer" "$f"                       # RF5
grep -qi "includes brand traffic" "$f"           # RF5 pages-only caveat
grep -qi "skip list" "$f"; grep -qi "top 5" "$f"
grep -qi "change summary" "$f"                   # RF2
grep -qi "relative to the site" "$f"             # RF2 trend
grep -qi "never deleted" "$f"
grep -qi "top quer" "$f" && grep -qi "filtered export\|connector" "$f"   # RF1 no invented top query
grep -qi "estimate" "$f"                         # RF4
grep -i "context/seo-opportunities.md" "$f" | grep "^|" | grep -i "striking-distance" | grep -i "CTR" | grep -qi "title/meta"
grep -q "\[cc-concept:seo-opportunities\]" "$f"
no "commercial target|buyer keyword|sales page"
echo "O2 OK"
```

- [ ] **Step 2: Run, expect failure** — file missing.
- [ ] **Step 3: Write the skill from spec §5.2–5.7.** Structure: frontmatter (`allowed-tools: Read, Write, Edit, Bash, WebFetch`; triggers and "Do NOT use" per spec §7); intro paragraph; `## Files` (CSV header block, column notes, row key, locked vs. metric columns; MD sections incl. how to review with `done`/`done_on`); Steps 0–7 per the contract (Step 1 context needs + tooling; Step 2 gate with the export instructions; Step 3 calibrate: period, markets, brand terms, conversion goals — only what context doesn't answer; Step 4 generate: thresholds, CTR curve, five types, overlap, estimate path, lookups, scoring, top 5 and skip list, title/meta suggestions, re-runs and before/after; Step 5 non-negotiables: header, BOM, every number has source and period, no CTR column, locked columns unchanged, every suggested title contains the primary keyword, no suggestion without a keyword source, every skip-list group has a reason; Step 6 delimited summary like `keyword-map`'s, CTR shown in percent there; Step 7 living file, change summary, Context-files row unindented in a fenced block, two learning examples, one from a non-profit).
- [ ] **Step 4: Run, expect pass** — `O2 OK`.
- [ ] **Step 5: Commit** — `✨ feat(seo-opportunities): add ranked SEO fix list from search data`. The pre-commit hook adds a Key Config row with a TODO description; Task 4 fills it.

---

### Task 3: Review window in `strategy-performance-review`

**Files:** Modify `plugins/cc-concept/skills/strategy-performance-review/SKILL.md` (Step 4)

- [ ] **Step 1: Write the failing check** `$SCRATCH/check-o3.sh`:

```bash
f=plugins/cc-concept/skills/strategy-performance-review/SKILL.md
set -e
for w in "time to signal" "28 days" "3 days" "Inconclusive (too early)" "quarter" "/cc-concept:seo-opportunities"; do grep -qF -- "$w" "$f" || { echo "missing $w"; exit 1; }; done
! grep -qE "\*\*Too early\*\*" "$f"                          # no new verdict category added
echo "O3 OK"
```

- [ ] **Step 2: Run, expect failure.**
- [ ] **Step 3: Add the paragraph from spec §5.9** as the first paragraph of Step 4, before verdict assignment; mention the date from which the bet can be judged.
- [ ] **Step 4: Run, expect pass** — `O3 OK`.
- [ ] **Step 5: Commit** — `✨ feat(strategy-performance-review): check the review window before a verdict`.

---

### Task 4: Registration and scenario walkthrough

**Files:** Modify `plugins/cc-concept/skills/marketing-advisor/SKILL.md` (deferral list, after `rank-tracking-set`), `plugins/cc-concept/skills/strategy-orchestrator/SKILL.md` (Step 2 recognition list around line 62, placement paragraph around line 77, Step 4 table, Step 5 skip conditions), `README.md` (skill table after `rank-tracking-set`), `CLAUDE.md` (Key Config description, Context files row)

- [ ] **Step 1: Write the failing check** `$SCRATCH/check-o4.sh`:

```bash
set -e
grep -q "^- \`seo-opportunities\`" plugins/cc-concept/skills/marketing-advisor/SKILL.md
o=plugins/cc-concept/skills/strategy-orchestrator/SKILL.md
[ "$(grep -c "/cc-concept:seo-opportunities" "$o")" -ge 2 ]
grep -q "SEO quick wins" "$o"; grep -q "seo-opportunities.md" "$o"
grep -q "/cc-concept:seo-opportunities" README.md
grep -q "context/seo-opportunities.md" CLAUDE.md
grep "skills/seo-opportunities/SKILL.md" CLAUDE.md | grep -vq "TODO"
for i in 1 2 3; do bash $SCRATCH/check-o$i.sh >/dev/null; done
echo "O4 OK"
```

- [ ] **Step 2: Run, expect failure.**
- [ ] **Step 3: Edit** per spec §5.8. Orchestrator: recognition line "**SEO quick wins** — an opportunities list (`seo-opportunities.md`)" plus the sentence that it must not satisfy the SEO/keyword research stage; placement: add **SEO quick wins** for existing sites with search data, after the keyword map when both are in the plan; table row; skip condition (file exists and its next run date hasn't passed). CLAUDE.md: replace the hook's TODO; add the Context-files row. Run `bash scripts/sync-config-table.sh` → "no changes".
- [ ] **Step 4: Run, expect pass** — `O4 OK`.
- [ ] **Step 5: Scenario walkthrough.** Trace each against the skill text; where it leaves the agent guessing, add a failing assertion to the owning check, fix, re-run all checks.
  - **S1** German pages-only export, 60 pages, 12,000 total impressions (RF 1, 5): _I_ = 120; buckets thin → merged or skipped; no top query.
  - **S2** Re-run: two `done` rows (10 and 40 days), one unmarked hand edit, export period 3 months (RF 2).
  - **S3** CTR-gap rows: one with map row, one `none`, one without map and without query data (RF 3).
  - **S4** Ubersuggest only (RF 4).
  - **S5** Connector with query-per-page data, brand queries present, `seo-research.md` with two realistic clusters lacking pages.
- [ ] **Step 6: Commit** — `📝 docs: register seo-opportunities in advisor, orchestrator, README and CLAUDE.md`.

---

### Task 5: Marketplace listing (separate repo)

**Files:** `../marketplace/README.md` (cc-concept skill list, after `/cc-concept:rank-tracking-set`)

- [ ] **Step 1:** In `../marketplace`, switch to `main`, fast-forward from `origin/main`, create branch `docs/seo-opportunities`.
- [ ] **Step 2:** Insert `` `/cc-concept:seo-opportunities`, `` after `` `/cc-concept:rank-tracking-set`, `` in the cc-concept row; `grep -c "/cc-concept:seo-opportunities" README.md` → 1.
- [ ] **Step 3: Commit** — `📝 docs: list seo-opportunities in the cc-concept row`.
