# seo-research Tool-Neutral Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make `seo-research` tool-neutral, domain-calibrated, goal-neutral and cumulative (issue #10 part C), with the shared groundwork the later `keyword-map` skill will reuse.

**Architecture:** A new `_shared/seo-tooling.md` holds the tool-neutral rules (capabilities, detection, domain calibration, markets, conversion goal, provenance). `_shared/skill-contract.md` gains an opt-in "Living context files" section. `seo-research/SKILL.md` is reworked to reference both and keeps only its own steps. No compiled code and no test runner: "tests" are structural `grep`/`python3` assertions written before each change, plus a scenario walkthrough at the end.

**Tech Stack:** Markdown skill files, `prettier` (PostToolUse formatter), `gitleaks` + `sync-config-table.sh` (pre-commit).

**Spec:** `docs/superpowers/specs/2026-12-04-seo-research-tool-neutral-design.md` — read it before starting any task; this plan does not repeat its rule texts.

## Global Constraints

- Branch: `feat/seo-research-tool-neutral` (exists; spec already committed).
- `$SCRATCH` in check scripts = the session scratchpad directory; check scripts are never committed. Run them from the repo root.
- No hard-wrapped paragraphs in new or rewritten Markdown text; one paragraph = one line.
- Do not edit `_shared/learnings-protocol.md` (byte-identical across plugins).
- Do not edit `plugin.json` version — the release workflow bumps it on merge.
- Do not hand-add rows to the Key Config Files table; only hand-written descriptions may change.
- Commits: Conventional Commits with gitmoji, ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Tool names appear only as illustrative examples, explicitly marked "not a whitelist"; Seobility function names are marked unverified.
- Fixed vocabulary (use verbatim, both files): realism tiers `realistic` / `long-term` / `not realistic`; intent verdicts `matches` / `ambiguous` / `mismatch` / `unverified`; missing-data values `0` / `no data` / `not checked`, fallback values `estimate`; front matter `updated: YYYY-MM-DD`; sections `## Change log`, `## Term decisions`.
- Goal-neutral wording: say "conversion goal" / "conversion target", never "commercial target", "buyer keyword" or "sales page". The standard SEO intent class "commercial" (informational / commercial / transactional) may stay.
- The `seo-research.md` Context-files Summary keeps the words "keyword", "SEO", "topic cluster", "search volume".

## Review Focus

1. **Only deferred tools visible** (names, no schemas): the skill must match by name, load the schema to confirm, and not report "SEO tooling isn't connected". → Task 1 assertion + Task 4 scenario S1.
2. **Two tools offer keyword data, a third offers domain metrics:** ask once per capability, re-score the baseline's top-10 keywords with the keyword-data tool, or mark tiers `estimate`; never compare difficulty across tools. → Task 1 assertion + Task 4 scenario S2.
3. **Pre-existing `seo-research.md` without front matter, plus `seo-research-2.md`:** list both, ask which is current, add `updated:`, show change summary before writing, no auto-merge, no new sibling. → Task 2 assertion + Task 4 scenario S3.
4. **Non-profit with a donation goal and a newsletter goal:** no sales wording; each conversion target names the goal it serves. → Task 3 assertion + Task 4 scenario S4.
5. **Two markets on one host via path prefixes, one market marked "not an acquisition channel", no tools connected for SERP:** shared baseline, no volume research for the non-acquisition market, verdicts `unverified`, announcement mentions SERP only (never rank tracking). → Task 1/3 assertions + Task 4 scenario S5.

---

## File Structure

| Path                                                  | Change | Responsibility                                                                                              |
| ----------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------- |
| `plugins/cc-concept/skills/_shared/seo-tooling.md`    | Create | Tool-neutral SEO rules reused by `seo-research` now and `keyword-map` later                                 |
| `plugins/cc-concept/skills/_shared/skill-contract.md` | Modify | Adds opt-in `## Living context files` section                                                               |
| `plugins/cc-concept/skills/seo-research/SKILL.md`     | Modify | Reworked steps: capability detection, calibration, conversion targets, term-variant mode, living-file write |
| `README.md`                                           | Modify | Tool-neutral `seo-research` row                                                                             |
| `CLAUDE.md`                                           | Modify | Tool-neutral hand-written description of the `seo-research` row in Key Config Files                         |

---

### Task 1: Shared SEO reference

**Files:**

- Create: `plugins/cc-concept/skills/_shared/seo-tooling.md`
- Reference (shape only): `plugins/cc-concept/skills/_shared/positioning-frameworks.md`

**Interfaces:**

- Produces: a file whose `##` headings are exactly `Capabilities`, `Detection`, `Domain calibration`, `Markets`, `Conversion goal and intent check`, `Provenance` (Task 3 links to them by name). Detection states that each skill declares the capabilities it uses; capability names are exactly `Keyword data`, `SERP analysis`, `Domain metrics`, `Rank tracking`.

- [ ] **Step 1: Write the failing check** — save as `$SCRATCH/check-t1.sh` (scratchpad, not committed):

```bash
f=plugins/cc-concept/skills/_shared/seo-tooling.md
set -e
for h in "Capabilities" "Detection" "Domain calibration" "Markets" "Conversion goal and intent check" "Provenance"; do grep -q "^## $h\$" "$f"; done
for c in "Keyword data" "SERP analysis" "Domain metrics" "Rank tracking"; do grep -q "$c" "$f"; done
grep -qi "not a whitelist" "$f"
grep -qi "unverified" "$f"                        # Seobility names flagged + intent verdict
grep -qi "load.*schema" "$f"                      # Review Focus 1
grep -qi "declare" "$f"                           # skills declare used capabilities (RF 5)
grep -qi "same scale" "$f"                        # Review Focus 2
grep -q "\`realistic\`" "$f"; grep -q "\`long-term\`" "$f"; grep -q "\`not realistic\`" "$f"
grep -q "\`matches\`" "$f"; grep -q "\`ambiguous\`" "$f"; grep -q "\`mismatch\`" "$f"
grep -q "\`no data\`" "$f"; grep -q "\`not checked\`" "$f"; grep -q "\`estimate\`" "$f"
grep -qi "path prefix" "$f"; grep -qi "acquisition channel" "$f"     # Review Focus 5
grep -qi "donation" "$f"                          # goal-neutral examples (RF 4)
grep -qiE "commercial target|buyer keyword|sales page" "$f" && { echo "FAIL: unexpected match"; exit 1; }
echo "T1 OK"
```

- [ ] **Step 2: Run it, expect failure**

Run: `bash $SCRATCH/check-t1.sh`
Expected: non-zero exit (file missing), no `T1 OK`.

- [ ] **Step 3: Write `seo-tooling.md`** from spec §5.1, plus the first and third bullets of §5.5 (several conversion goals; Seobility names unverified). Open with one paragraph saying which skills read it and that tool names are examples. State the `long-term` boundary as a concrete rule (builder's call per spec §6, e.g. "up to N points above the highest difficulty the site already ranks top 10 for, on the same tool's scale").

- [ ] **Step 4: Run the check, expect pass**

Run: `bash $SCRATCH/check-t1.sh`
Expected: `T1 OK`.

- [ ] **Step 5: Commit**

```bash
git add plugins/cc-concept/skills/_shared/seo-tooling.md
git commit -m "✨ feat(seo-research): add tool-neutral shared SEO reference"
```

---

### Task 2: Living context files in the skill contract

**Files:**

- Modify: `plugins/cc-concept/skills/_shared/skill-contract.md` (append after `## The sequence`)

**Interfaces:**

- Produces: heading `## Living context files`; skills opt in by citing "`../_shared/skill-contract.md` → Living context files" in their Step 7.

- [ ] **Step 1: Write the failing check** — `$SCRATCH/check-t2.sh`:

```bash
f=plugins/cc-concept/skills/_shared/skill-contract.md
set -e
grep -q "^## Living context files$" "$f"
grep -q "updated: YYYY-MM-DD" "$f"
grep -q "## Change log" "$f"
grep -qi "opt in\|opt-in\|name this section" "$f"
grep -qi "sibling" "$f"
grep -qF -- "-N" "$f"                               # non-opted skills keep -N rule
grep -qi "which one is current" "$f"              # Review Focus 3
grep -qi "summary of what changes\|change summary" "$f"
grep -q "^0\. \*\*Recall learnings\*\*" "$f"      # existing sequence untouched
echo "T2 OK"
```

- [ ] **Step 2: Run it, expect failure** — Run: `bash $SCRATCH/check-t2.sh`; Expected: non-zero exit.

- [ ] **Step 3: Add the section** with the six bullets of spec §5.2, plus the §5.5 bullet on what the change summary lists (generic form: "added, changed and removed items, as the skill defines them").

- [ ] **Step 4: Run the check, expect pass** — Expected: `T2 OK`.

- [ ] **Step 5: Commit**

```bash
git add plugins/cc-concept/skills/_shared/skill-contract.md
git commit -m "✨ feat(contract): add opt-in living context files section"
```

---

### Task 3: Rework `seo-research/SKILL.md`

**Files:**

- Modify: `plugins/cc-concept/skills/seo-research/SKILL.md` (whole file; keep Step 4b Tracks A–C text as is apart from the `estimate`/`unverified` additions)

**Interfaces:**

- Consumes: Task 1 headings and vocabulary; Task 2 heading `## Living context files`.
- Produces: steps `Step 0`–`Step 7` with a calibration step between Calibrate and Generate and a `Step 4c` term-variant comparison (exact numbering of the calibration step is the implementer's call, e.g. `Step 3b`).

- [ ] **Step 1: Write the failing check** — `$SCRATCH/check-t3.sh`:

```bash
f=plugins/cc-concept/skills/seo-research/SKILL.md
set -e
head -1 "$f" | grep -qx -- "---"
fm=$(awk 'NR==1{next} /^---$/{exit} {print}' "$f")
echo "$fm" | grep -qx "name: seo-research"
echo "$fm" | grep -qi "variant"                    # new trigger in description
grep -qi "ubersuggest" "$f" && { echo "FAIL: unexpected match"; exit 1; }
grep -q "_shared/seo-tooling.md" "$f"
grep -q "Living context files" "$f"
grep -q -- "-N\` suffix" "$f" && { echo "FAIL: unexpected match"; exit 1; }
grep -q "Step 4c" "$f"
grep -q "## Term decisions" "$f"
grep -qi "conversion target" "$f"; grep -qi "conversion goal" "$f"
grep -qiE "commercial target|buyer keyword|sales page" "$f" && { echo "FAIL: unexpected match"; exit 1; }
grep -qi "the goal it serves\|goal action" "$f"   # Review Focus 4
grep -qiE "Keyword data.*SERP analysis.*Domain metrics" "$f"   # declared capabilities
grep -qi "rank tracking" "$f" && { echo "FAIL: unexpected match"; exit 1; }   # Review Focus 5: never announces it
grep -q "| Market |" "$f"; grep -qi "Realism" "$f"
grep -q "Pillar Topic" "$f"; grep -q "Seed Keywords" "$f"; grep -q "Estimated Demand Signal" "$f"
grep -q "\`not checked\`\|not checked" "$f"
row=$(grep "context/seo-research.md" "$f" | grep "^|")
for w in keyword SEO "topic cluster" "search volume"; do echo "$row" | grep -qi "$w"; done
grep -q "\[cc-concept:seo-research\]" "$f"
echo "T3 OK"
```

- [ ] **Step 2: Run it, expect failure** — Run: `bash $SCRATCH/check-t3.sh`; Expected: non-zero exit (Ubersuggest still present).

- [ ] **Step 3: Rewrite the file per spec §5.3**, step by step. Points the spec fixes that are easy to miss:
  - Frontmatter `description` adds triggers "which spelling or term do people search for" and "compare keyword variants"; `allowed-tools` unchanged.
  - Step 1 declares the capabilities this skill uses on one line (`Keyword data`, `SERP analysis`, `Domain metrics`) and defers detection to `seo-tooling.md` → Detection; the no-tool announcement wording is tool-neutral.
  - Step 3 asks only what context doesn't answer: mode, markets + acquisition-channel status + host/path per market, seeds, conversion goal(s).
  - Step 4a runs per acquisition-channel market only; prioritization uses the realism tiers.
  - Step 4c evidence-table columns exactly: `Variant | Volume | Volume scope | Difficulty | SERP note | Tool | Retrieved`; decision stays with the user; decided terms go to `## Term decisions`; if no `seo-research.md` exists, create it with only that section (spec §5.5).
  - Step 5 non-negotiables: the five added in spec §5.3, kept separate from the existing quality-review items.
  - Step 6 template: sources header, cluster table `| Market | Pillar Topic | Seed Keywords | Estimated Demand Signal | Realism | Rationale |`, conversion-target table `| Market | Keyword | Goal action | Intent verdict | Note |`.
  - Step 7 cites the contract's Living context files section; change summary lists added/changed/removed clusters, conversion targets and term decisions; adds the Context-files row only if absent (Summary may add "term decisions"); three tool-neutral learning examples, one of them from a non-commercial site.

- [ ] **Step 4: Run the check, expect pass** — Expected: `T3 OK`. Also run `wc -l` on the file: expect fewer lines than 256 + 60 (shared rules live in Task 1's file, not here).

- [ ] **Step 5: Commit**

```bash
git add plugins/cc-concept/skills/seo-research/SKILL.md
git commit -m "✨ feat(seo-research): detect tools by capability, calibrate by domain, update in place"
```

---

### Task 4: Docs rows and scenario walkthrough

**Files:**

- Modify: `README.md` (`seo-research` row, line ~26)
- Modify: `CLAUDE.md` (`seo-research` row in Key Config Files)

- [ ] **Step 1: Write the failing check** — `$SCRATCH/check-t4.sh`:

```bash
set -e
for f in README.md CLAUDE.md; do
  row=$(grep "seo-research" "$f" | grep "^|" | head -1)
  echo "$row" | grep -qi "ubersuggest" && { echo "FAIL: unexpected match"; exit 1; }
  echo "$row" | grep -qi "variant"
done
echo "T4 OK"
```

- [ ] **Step 2: Run it, expect failure** — Expected: non-zero exit.

- [ ] **Step 3: Update both descriptions** to tool-neutral wording that mentions any connected SEO tool, the interview fallback and term-variant comparison. Keep each table's column alignment (prettier hook reformats).

- [ ] **Step 4: Run the check, expect pass** — Expected: `T4 OK`. Then run `bash scripts/sync-config-table.sh` and expect "no changes" (no rows added or lost).

- [ ] **Step 5: Scenario walkthrough.** Read `seo-research/SKILL.md` with `seo-tooling.md` and `skill-contract.md` open and trace each scenario step by step. Each must reach the expected behavior without guessing; fix the skill text where it doesn't, then re-run Tasks 1–3 checks.
  - **S1** Ubersuggest connected, tools deferred (names only) → matched by name, schema loaded, tool-assisted path, no "not connected" message.
  - **S2** Ubersuggest and Seobility both offer keyword data → one question for that capability; baseline top-10 re-scored on the chosen keyword tool, or tiers `estimate`.
  - **S3** `context/seo-research.md` without front matter plus `context/seo-research-2.md` → both listed, user asked which is current, change summary shown, `updated:` added, `## Change log` entry appended, no merge, no `-3` file.
  - **S4** Charity, goals "donation" and "newsletter sign-up" → no sales wording in questions or output; every conversion target names its goal.
  - **S5** `example.org/de/` and `example.org/en/`, `en` not an acquisition channel, no SERP tool → one shared baseline, no volume research for `en`, verdicts `unverified` with manual-check hint, announcement mentions SERP only.
  - **S6** No tools at all → interview fallback, values `estimate`, verdicts `unverified`, exactly one degrade announcement.

- [ ] **Step 6: Commit**

```bash
git add README.md CLAUDE.md plugins/cc-concept/skills/seo-research/SKILL.md
git commit -m "📝 docs(seo-research): tool-neutral descriptions in README and CLAUDE.md"
```

(Include `SKILL.md` only if Step 5 changed it; if so, use a separate `🐛 fix(seo-research): …` commit for that change first.)
