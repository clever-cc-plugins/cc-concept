# keyword-map and rank-tracking-set Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the `keyword-map` and `rank-tracking-set` skills (issue #10 parts A and B) plus the shared data-import rules they rely on.

**Architecture:** `_shared/seo-tooling.md` gains a `## Data imports` section, a Search Console capability note and a bulk-lookup rule. Two new skills reference it: `keyword-map` writes `context/seo-keyword-map.csv` + `.md`; `rank-tracking-set` writes `context/seo-tracking-set.csv` + `.md`. Registration in README, CLAUDE.md and `strategy-orchestrator`. No test runner: "tests" are structural `grep` checks written before each change, plus a scenario walkthrough.

**Tech Stack:** Markdown skill files, `prettier` (PostToolUse hook), `gitleaks` + `sync-config-table.sh` (pre-commit).

**Spec:** `docs/superpowers/specs/2026-12-05-keyword-map-and-rank-tracking-set-design.md` — read it before any task; this plan doesn't repeat its rule texts.

## Global Constraints

- Branch `feat/keyword-map-rank-tracking-set` (exists; spec committed). `$SCRATCH` = session scratchpad; check scripts live there, never committed; run from repo root.
- No hard-wrapped paragraphs in new text. No edit to `_shared/learnings-protocol.md` or `plugin.json`.
- Commits: Conventional Commits with gitmoji, ending `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Skill names and paths exactly: `plugins/cc-concept/skills/keyword-map/SKILL.md`, `plugins/cc-concept/skills/rank-tracking-set/SKILL.md`.
- Keyword-map CSV header, exactly and in this order: `url,market,status,redirect_to,nav_label,key_page,primary_keyword,secondary_keywords,title_h1,volume,volume_scope,difficulty,realism,intent,intent_verdict,conversion_goal,current_position,current_clicks,source,retrieved,decision,note`
- Tracking-set CSV header, exactly: `keyword,market,target_url,group,reason,volume,current_position,source,retrieved,decision`
- Vocabulary, verbatim: status `existing`/`planned`/`redirect`/`removed`; decision `proposed`/`approved`/`changed`; groups `brand`/`key-page`/`protective`/`opportunity`; plus all part-C vocabulary from `seo-tooling.md`.
- CSV format (spec §5.1): UTF-8 with BOM, comma, RFC 4180 quoting, no line breaks in cells, `|` for multi-values, YYYY-MM-DD dates, whole numbers only, no `sep=` line; read back comma or semicolon, UTF-8 or Windows-1252.
- Spec §5.5 values: no `tracked` column; most recent value wins on conflict; confirm before >50 lookups; SERP overlap ≥4 of top 10; brand ≤10 % of budget; key pages default = conversion pages + top 10 % by clicks; protective = positions 1–20 with clicks; review monthly ×3 after relaunch, else quarterly; utility pages `primary_keyword` = `none` + note.
- Goal-neutral wording: never "commercial target", "buyer keyword", "sales page".

## Review Focus

1. **Excel round-trip in a German locale:** user opens the CSV via Data → From Text/CSV, edits, re-saves with semicolons, dates as `05.12.2026`, numbers as `1.000` → next run reads it, reports no false changes, keeps writing commas. → Task 1 assertions + Task 4 scenario S1.
2. **Hand edit without `changed`:** a `proposed` row edited but not marked → shown in the change summary, not silently overwritten; `approved` rows untouched. → Task 2 assertion + scenario S2.
3. **Relaunch with an unhandled page that has clicks, plus imprint/thank-you pages:** the page is listed at the top of the redirect plan as open; utility pages get `none` + note and are skipped by competing-pages checks and opportunity selection. → Task 2/3 assertions + scenario S3.
4. **No paid tools, only a German Search Console UI export** (separate query and page tables, localized names): tables recognized by columns; pages get clicks/position, the run states there are no per-query rankings; tracking still produces the list with a gentle no-tracker message. → Task 1/3 assertions + scenario S4.
5. **Budget smaller than brand + key pages:** brand capped at 10 %, cuts listed; tracker apply shows the list, waits for an explicit yes, adds only. → Task 3 assertions + scenario S5.

---

## File Structure

| Path                                                       | Change | Responsibility                                                           |
| ---------------------------------------------------------- | ------ | ------------------------------------------------------------------------ |
| `plugins/cc-concept/skills/_shared/seo-tooling.md`         | Modify | `## Data imports`, Search Console capability note, bulk-lookup rule      |
| `plugins/cc-concept/skills/keyword-map/SKILL.md`           | Create | Page inventory → keyword map CSV + MD, checks, redirect plan             |
| `plugins/cc-concept/skills/rank-tracking-set/SKILL.md`     | Create | Budgeted tracking list CSV + MD, optional tracker apply                  |
| `plugins/cc-concept/skills/strategy-orchestrator/SKILL.md` | Modify | Steps 2, 4, 5 know both skills; no collision with the SEO research stage |
| `README.md`, `CLAUDE.md`                                   | Modify | At-a-glance rows; Key Config descriptions; Context-files rows            |

---

### Task 1: Data imports in the shared SEO reference

**Files:** Modify `plugins/cc-concept/skills/_shared/seo-tooling.md`

**Interfaces:**

- Produces: heading `## Data imports` (Tasks 2–3 cite "`../_shared/seo-tooling.md` → Data imports"); bulk-lookup rule inside `## Detection`.

- [ ] **Step 1: Write the failing check** `$SCRATCH/check-ab1.sh`:

```bash
f=plugins/cc-concept/skills/_shared/seo-tooling.md
set -e
grep -q "^## Data imports$" "$f"
for w in "BOM" "RFC 4180" "From Text/CSV" "sep=" "whole numbers" "Windows-1252" "semicolon" "05.12.2026" "openpyxl" "Never average" "recognize each table by its columns" "Queries.csv" "quota" "more than 50"; do grep -qi -- "$w" "$f" || { echo "missing: $w"; exit 1; }; done
grep -i "search console" "$f" | grep -qi "domain metrics"   # capability note
bash $SCRATCH/check-t1.sh >/dev/null                        # part C regression
echo "AB1 OK"
```

- [ ] **Step 2: Run, expect failure** — `bash $SCRATCH/check-ab1.sh` → non-zero, no `AB1 OK`.
- [ ] **Step 3: Add the three pieces from spec §5.1** (Data imports section after `## Provenance`; Search Console line under the Capabilities table; bulk-lookup rule as a final Detection step). Update the file's opening paragraph to name all three SEO skills.
- [ ] **Step 4: Run, expect pass** — `AB1 OK`.
- [ ] **Step 5: Commit** — `git add` the file; `✨ feat(seo-tooling): add data imports and bulk-lookup rules`.

---

### Task 2: `keyword-map` skill

**Files:** Create `plugins/cc-concept/skills/keyword-map/SKILL.md` (shape reference: `seo-research/SKILL.md`)

**Interfaces:**

- Consumes: Task 1 `## Data imports`; part-C sections of `seo-tooling.md`; contract `Living context files`.
- Produces: files `context/seo-keyword-map.csv` (header per Global Constraints) and `context/seo-keyword-map.md`; Context-files label `Keyword map`. Task 3 reads `key_page`, `primary_keyword`, `secondary_keywords`, `realism`, `volume`, `current_position`, `current_clicks`, `conversion_goal`, `status`.

- [ ] **Step 1: Write the failing check** `$SCRATCH/check-ab2.sh`:

```bash
f=plugins/cc-concept/skills/keyword-map/SKILL.md
set -e
no() { if grep -qiE -- "$1" "$f"; then echo "FAIL: '$1'"; exit 1; fi; }
head -1 "$f" | grep -qx -- "---"
awk 'NR==1{next} /^---$/{exit} {print}' "$f" | grep -qx "name: keyword-map"
grep -qF "url,market,status,redirect_to,nav_label,key_page,primary_keyword,secondary_keywords,title_h1,volume,volume_scope,difficulty,realism,intent,intent_verdict,conversion_goal,current_position,current_clicks,source,retrieved,decision,note" "$f"
grep -q "_shared/seo-tooling.md" "$f"; grep -q "Data imports" "$f"; grep -q "Living context files" "$f"
grep -qE "Keyword data.*SERP analysis.*Domain metrics" "$f"
for w in '`existing`' '`planned`' '`redirect`' '`removed`' '`proposed`' '`approved`' '`changed`' '`none`'; do grep -qF -- "$w" "$f" || { echo "missing $w"; exit 1; }; done
grep -qi "4 or more" "$f"                         # SERP overlap rule
grep -qi "change summary" "$f"                    # RF2: unmarked edits shown
grep -qi "open" "$f"
grep -qi "top of the redirect plan" "$f"    # RF3
grep -qi "From Text/CSV" "$f"                     # review section tells decimal-comma users
grep -qi "never deleted\|never delete" "$f"       # pages missing from new inventory
grep -i "context/seo-keyword-map.md" "$f" | grep "^|" | grep -i "keyword map" | grep -i "URL" | grep -i "primary keyword" | grep -qi "redirects"
grep -q "\[cc-concept:keyword-map\]" "$f"
no "commercial target|buyer keyword|sales page"
echo "AB2 OK"
```

- [ ] **Step 2: Run, expect failure** — file missing.
- [ ] **Step 3: Write the skill from spec §5.2** (Context-files row unindented in a fenced block, so the check's `^|` match works) (frontmatter triggers, two files with the column table, Steps 0–7, Re-runs). Fixed points: gating on a page inventory only; locked rows never modified; `none` rows excluded from the one-keyword rule and competing-pages check; relaunch rule (keep/redirect/removed or listed as open, open pages with clicks at the top of the redirect plan); chat output is a summary, not the table; MD review section explains the `decision` column and opening via Data → From Text/CSV; two learning examples, one from a non-profit.
- [ ] **Step 4: Run, expect pass** — `AB2 OK`.
- [ ] **Step 5: Commit** — `✨ feat(keyword-map): add keyword-per-URL map skill`. The pre-commit hook adds a Key Config row with a TODO description; Task 4 fills it.

---

### Task 3: `rank-tracking-set` skill

**Files:** Create `plugins/cc-concept/skills/rank-tracking-set/SKILL.md`

**Interfaces:**

- Consumes: Task 2's CSV columns (listed above); Task 1 `## Data imports`; `seo-research.md` as fallback source.
- Produces: `context/seo-tracking-set.csv` (header per Global Constraints) and `context/seo-tracking-set.md`; Context-files label `Rank tracking set`.

- [ ] **Step 1: Write the failing check** `$SCRATCH/check-ab3.sh`:

```bash
f=plugins/cc-concept/skills/rank-tracking-set/SKILL.md
set -e
no() { if grep -qiE -- "$1" "$f"; then echo "FAIL: '$1'"; exit 1; fi; }
awk 'NR==1{next} /^---$/{exit} {print}' "$f" | grep -qx "name: rank-tracking-set"
grep -qF "keyword,market,target_url,group,reason,volume,current_position,source,retrieved,decision" "$f"
for w in '`brand`' '`key-page`' '`protective`' '`opportunity`' "10 %" "top 10 %" "1–20" "monthly for three months" "quarterly" "explicit yes" "never remove" "paste" "/cc-concept:keyword-map" "/cc-concept:seo-research" "Data imports" "Living context files" "budget"; do grep -qiF -- "$w" "$f" || { echo "missing $w"; exit 1; }; done
grep -qi "Rank tracking.*optional\|optional.*Rank tracking" "$f"
grep -qi "cut" "$f"                               # RF5: cuts at the budget edge listed
grep -qF '`none`' "$f"                            # RF3: utility pages contribute nothing
grep -i "context/seo-tracking-set.md" "$f" | grep "^|" | grep -qi "rank tracking set"
grep -q "\[cc-concept:rank-tracking-set\]" "$f"
no "commercial target|buyer keyword|sales page"
echo "AB3 OK"
```

- [ ] **Step 2: Run, expect failure** — file missing.
- [ ] **Step 3: Write the skill from spec §5.3.** Fixed points: gating needs keyword map or `seo-research.md`, else offer the two skills and stop; budget per market asked, no default; selection order and values from Global Constraints; duplicates count once in the earliest group; review runs propose swaps as `proposed` rows; without a Rank tracking provider the list is still produced and the gap message says it's exported for manual use; apply = full list + slot count, explicit yes, add only, removals listed for manual action.
- [ ] **Step 4: Run, expect pass** — `AB3 OK`.
- [ ] **Step 5: Commit** — `✨ feat(rank-tracking-set): add budgeted rank-tracking selection skill`.

---

### Task 4: Registration and scenario walkthrough

**Files:** Modify `plugins/cc-concept/skills/strategy-orchestrator/SKILL.md` (Steps 2, 4, 5), `README.md` (At a Glance), `CLAUDE.md` (Key Config descriptions, Context files table)

- [ ] **Step 1: Write the failing check** `$SCRATCH/check-ab4.sh`:

```bash
set -e
o=plugins/cc-concept/skills/strategy-orchestrator/SKILL.md
grep -q "/cc-concept:keyword-map" "$o"; grep -q "/cc-concept:rank-tracking-set" "$o"
grep -qi "must not satisfy" "$o"                  # no collision with SEO research stage
grep -q "/cc-concept:keyword-map" README.md; grep -q "/cc-concept:rank-tracking-set" README.md
grep -q "context/seo-keyword-map.md" CLAUDE.md; grep -q "context/seo-tracking-set.md" CLAUDE.md
grep "skills/keyword-map/SKILL.md" CLAUDE.md | grep -vq "TODO"
grep "skills/rank-tracking-set/SKILL.md" CLAUDE.md | grep -vq "TODO"
for i in 1 2 3; do bash $SCRATCH/check-ab$i.sh >/dev/null; done
echo "AB4 OK"
```

- [ ] **Step 2: Run, expect failure.**
- [ ] **Step 3: Edit** per spec §5.4: orchestrator Step 2 recognition lines plus the "must not satisfy the SEO/keyword research stage" sentence, Step 4 rows **Site keyword architecture** and **Rank tracking**, Step 5 skip conditions; README rows; CLAUDE.md descriptions (replace hook TODOs) and two Context-files rows. Run `bash scripts/sync-config-table.sh` → "no changes".
- [ ] **Step 4: Run, expect pass** — `AB4 OK`.
- [ ] **Step 5: Scenario walkthrough.** Trace each against the skill texts; where the text leaves the agent guessing, add a failing assertion to the owning check, fix, re-run all checks.
  - **S1** German Excel round-trip (Review Focus 1).
  - **S2** Re-run with one unmarked hand edit and ten `approved` rows (RF 2).
  - **S3** Relaunch: 3 existing pages without decision (one with 40 clicks), imprint and thank-you page (RF 3).
  - **S4** No tools; German Search Console Excel export with query and page sheets; then a tracking run with no tracker (RF 4).
  - **S5** Budget 20 for `de-DE`, 4 brand names, 25 key pages, tracker connected (RF 5).
  - **S6** New site: planned sitemap only, no rankings anywhere → no redirect section noise, `current_*` = `not checked`.
- [ ] **Step 6: Commit** — `📝 docs: register keyword-map and rank-tracking-set` (any walkthrough fix to a skill goes first, as its own `🐛 fix(...)` commit).
