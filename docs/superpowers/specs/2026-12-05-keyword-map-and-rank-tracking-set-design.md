# keyword-map and rank-tracking-set: keyword per URL and a budgeted tracking list

**Status:** Draft for approval
**Date:** 2026-12-05
**Source:** [Issue #10](https://github.com/clever-cc-plugins/cc-concept/issues/10), parts A and B (order agreed: C → A+B → D; C is merged)
**Builds on:** `docs/superpowers/specs/2026-12-04-seo-research-tool-neutral-design.md` and `plugins/cc-concept/skills/_shared/seo-tooling.md`

---

## 1. Intent and why

`seo-research` plans content. Most SEO work on a real website is about the site's architecture instead: which page targets which keyword, which pages compete for the same term, which rankings a relaunch puts at stake, and which keywords to watch with a limited tracker budget. In the relaunch that triggered issue #10, this was done by hand, spread across Excel, CSV and Markdown files, and is still incomplete. That is no blueprint; the skills define a clean process instead.

The plugin must serve any SEO project, not that one: any tool or none, any language and market setup, commercial or non-profit goals. Rank tracking is optional throughout, because many users have no (usually paid) tracker.

## 2. Goals, non-goals, anti-goals

**Goals**

1. Map every page per market to exactly one primary keyword, with secondary terms, a title/H1 suggestion, a status and provenance.
2. Take in scattered existing data (page lists, keyword lists, ranking exports in Excel, CSV or Markdown) and consolidate it, flagging conflicts.
3. Flag competing pages (cannibalization) and pages whose primary keyword doesn't match their navigation label.
4. For relaunches, plan redirects with the rankings at stake, and make giving up a ranking an explicit decision.
5. Let a team review hundreds of rows in a spreadsheet, and make re-runs respect their decisions.
6. Optionally select a rank-tracking set within a slot budget, with a reason per keyword, export it, and optionally add it to a connected tracker.
7. Work without paid tools: Search Console exports as a first-class ranking source; every paid-data step has a free or manual path.

**Non-goals**

- cc-content reading the map (part D). This design only makes the map discoverable for it (Context-files Summary).
- Writing page copy, meta descriptions or alt texts.
- Running a technical SEO audit (crawl errors, speed, indexing).
- Removing keywords from a tracker.
- Changing `seo-research` beyond what's needed (it isn't touched).

**Anti-goals** (failure even if it technically works)

- Any step that requires a paid tool, or one specific tool.
- Overwriting a row a person approved or edited.
- A ranking given up silently: an existing page without a redirect target, kept status or explicit removal reason.
- Two sources of truth for the same fact (e.g. "tracked" stored in two files).
- Missing data shown as 0; numbers without source and date.
- Burning a tool's paid credits on hundreds of lookups without the user knowing first.

## 3. Constraints

- Both skills follow `_shared/skill-contract.md` (8 steps), `_shared/learnings-protocol.md` (untouched) and `_shared/seo-tooling.md` (capabilities, detection, calibration, markets, conversion goal, provenance). Their Markdown files opt into the contract's **Living context files** section.
- Skill names: `keyword-map`, `rank-tracking-set` (kebab-case, directory = `name`). Invocation in docs: `/cc-concept:keyword-map`, `/cc-concept:rank-tracking-set`.
- Version bump by the release workflow; Key Config Files rows added by the pre-commit hook (descriptions then hand-edited).
- No hard-wrapped paragraphs in new text.
- Skills can't assume Python packages in consumer projects (e.g. `openpyxl`) or web access.

## 4. Approaches

1. **One skill `keyword-map` with tracking selection as a mode.** One entry point, shared steps. But tracking is optional, recurring and also works without a map; as a mode it hides from people who only want a tracking list and sits in the way of those without a tracker. ~300+ lines.
2. **Two skills plus a shared "Data imports" section.** `keyword-map` builds and checks the map; `rank-tracking-set` selects, exports and optionally applies. Import and CSV rules live in `seo-tooling.md`. Clear triggers; costs two registrations.
3. _(Dropped)_ **Map and tracking modes inside `seo-research`.** Mixes content planning with site architecture; ~500 lines; part C just made that skill leaner.

**Picked: 2** (user decision). Data format picked by the user: **CSV for the data plus a Markdown file for decisions and summaries**. Review workflow picked by the user: **in the spreadsheet, via a `decision` column; approved or hand-edited rows are locked**.

## 5. Design

### 5.1 Additions to `_shared/seo-tooling.md`

**New section `## Data imports`** (used by both skills; `seo-research` may use it later):

- **Accepted inputs.** Page inventories: sitemap XML (file, or URL when a web-fetch tool is available), crawler exports (any CSV with a URL column), a local folder of scraped pages, a pasted list, a planned sitemap in any readable form. Keyword and ranking data: CSV, Markdown tables, Excel.
- **Excel.** Read `.xlsx` with Python and `openpyxl` if available; otherwise ask the user to save the sheet as CSV. Never guess a sheet's content.
- **CSV conventions.** One fixed, locale-independent format, never asked about: UTF-8 with BOM (so Excel shows umlauts correctly), comma-separated, a header row, one record per line, fields quoted per RFC 4180 when they contain a comma, a quote or a line break, no line breaks inside a cell, multi-value cells separated by `|`, dates as YYYY-MM-DD, and **no decimal values** (volumes and difficulty are whole numbers; average positions are rounded to whole numbers), so no locale can misread a number as a date. No `sep=` line: it makes Excel ignore the BOM and shows up as a stray row in other tools. Opens directly in comma-locale Excel and Google Sheets; in decimal-comma locales (e.g. German, French Excel) via _Data → From Text/CSV_, which detects delimiter and encoding. The skill's Markdown file says so in its review section. Read back comma- or semicolon-separated files (a user may re-save with semicolons) in UTF-8 (with or without BOM) or Windows-1252; detect, don't ask; keep writing commas.
- **Excel round-trips.** Spreadsheets reformat values on save: ISO dates become `05.12.2026`, numbers get thousands separators (`1.000`) or decimal commas. When reading a file back, normalize dates to YYYY-MM-DD and numbers to plain digits before comparing with earlier values, so reformatting never counts as an edit.
- **Column mapping.** Map source columns to the target fields by meaning (e.g. `Keyword`, `Suchbegriff`, `Query` → keyword) and show the mapping once before importing. Unmapped columns are reported, not dropped silently.
- **Conflicts.** When sources disagree on a value for the same keyword, market and metric, keep the most recent dated value, list the conflict in the skill's Markdown file, and mark the value `conflict` in its source field. Never average.
- **Search Console and Bing Webmaster Tools.** First-class source for current rankings of the own site: clicks, impressions, average position, real traffic rather than estimates. Where both exist, these win over tool estimates for clicks and position; tools still supply volume and difficulty. Know the export shapes: the Search Console UI exports queries and pages as **separate** tables (CSV files such as `Queries.csv` and `Pages.csv`, or sheets in one Excel workbook; names vary with the interface language, so recognize each table by its columns); query-per-page pairs need a per-page filtered export, an API-based export (add-on, BigQuery bulk export) or a connected Search Console tool. With only the pages table, pages still get clicks and position but no per-query rankings; say so.

**Addition to `## Capabilities`:** a Search Console tool connected via MCP counts as a Domain metrics provider for the own site (rankings per URL from real data).

**New rule under `## Detection`: bulk lookups.** Before a run needs more than 50 tool lookups, estimate the number, check the provider's remaining quota if it exposes one (e.g. a limits function), and ask before proceeding. Use list/batch functions where the provider has them. Cache: a keyword already looked up in this run for the same market isn't looked up again.

### 5.2 New skill: `keyword-map`

**Frontmatter.** Triggers: "keyword map", "which page targets which keyword", "keyword per URL", "cannibalization check", "redirect plan for the relaunch", "map keywords to pages". Declares capabilities: Keyword data, SERP analysis, Domain metrics. `argument-hint`: page list, sitemap, or site URL.

**Files.**

- `context/seo-keyword-map.csv` — the data. One row per page and market. Columns, in this order:

  | Column               | Content                                                                                                                                                  |
  | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `url`                | Absolute URL; planned pages use their planned URL                                                                                                        |
  | `market`             | Per `seo-tooling.md` → Markets (e.g. `de-DE`)                                                                                                            |
  | `status`             | `existing`, `planned`, `redirect`, `removed`                                                                                                             |
  | `redirect_to`        | Target URL when `status` = `redirect`, else empty                                                                                                        |
  | `nav_label`          | Navigation label if known, else empty                                                                                                                    |
  | `key_page`           | `yes`, `no`, or empty (empty = default rule in §5.3)                                                                                                     |
  | `primary_keyword`    | Exactly one, or `none` for pages that shouldn't target search (imprint, privacy, thank-you, login, cart, `noindex` pages); `none` requires a `note`      |
  | `secondary_keywords` | `\|`-separated                                                                                                                                           |
  | `title_h1`           | Suggestion                                                                                                                                               |
  | `volume`             | Per Provenance (`0`, `no data`, `not checked`, `estimate`)                                                                                               |
  | `volume_scope`       | `country` or `global`                                                                                                                                    |
  | `difficulty`         | On the Keyword data tool's scale                                                                                                                         |
  | `realism`            | `realistic`, `long-term`, `not realistic`; written as e.g. `realistic (estimate)` when calibrated by the fallback; `not checked` without difficulty data |
  | `intent`             | Search intent of the primary keyword: `informational`, `commercial`, `transactional`, `navigational`, or `not checked`                                   |
  | `intent_verdict`     | For conversion targets only: `matches`, `ambiguous`, `mismatch`, `unverified` per `seo-tooling.md`; else empty                                           |
  | `conversion_goal`    | The goal the page serves, if any                                                                                                                         |
  | `current_position`   | Best current position of the page for its primary keyword, or `no data` / `not checked`                                                                  |
  | `current_clicks`     | Clicks over the source's period, or `no data` / `not checked`                                                                                            |
  | `source`             | Tools/files per value group, e.g. `kw: Ubersuggest; rank: GSC export 2026-11`                                                                            |
  | `retrieved`          | YYYY-MM-DD of the newest value in the row                                                                                                                |
  | `decision`           | `proposed`, `approved`, `changed`                                                                                                                        |
  | `note`               | Free text; required for `removed` (why the ranking is given up)                                                                                          |

  There is deliberately no `tracked` column: the tracking set (§5.3) is the only source of truth for what's tracked.

- `context/seo-keyword-map.md` — living context file (front matter `updated:`), registered in Context files. Sections: sources and calibration baseline per host; markets and their acquisition-channel status; rules applied; open flags (competing pages, label mismatches, conflicts, missing data); redirect plan with rankings at stake; a pointer to the CSV and how to review it (`decision` column); `## Change log`.

**Steps** (contract sequence):

0. Recall learnings.
1. Load context: organization background (conversion goals), `seo-research.md` (clusters, term decisions, markets), an existing map (CSV + MD), registered SEO data files. Detect capabilities per `seo-tooling.md`.
2. Gating: one required need, a **page inventory** (existing or planned). If none is registered or supplied, ask once for it; without one, stop with a short explanation (a keyword map without pages isn't possible).
3. Calibrate: project type (new site / existing site / relaunch), markets with host or path and acquisition status (reuse from `seo-research.md` or learnings), conversion goals, which existing data files to import. Ask only what context doesn't answer, in one message.
4. Generate:
   1. **Import** pages and existing data per Data imports; show the column mapping once.
   2. **Calibrate** per host (Domain calibration).
   3. **Current rankings** per existing page: Search Console/Webmaster export first, Domain metrics second, else `not checked`.
   4. **Assign** per page and acquisition-channel market: one primary keyword (from existing rankings, `seo-research` clusters, Keyword data, or page content), secondary terms, title/H1 suggestion, metrics, realism, intent check for conversion targets. Markets that aren't acquisition channels get brand-rule names and no volume research. Term decisions from `seo-research.md` decide spelling. Locked rows (`approved`, `changed`) are never modified, only checked.
   5. **Competing pages.** Within a market, flag pairs whose primary keywords are identical after normalization (case, singular/plural, hyphen/space/compound variants) or, when SERP analysis is available, whose top-10 results overlap by 4 or more URLs. A flagged row stays `proposed` with a note naming the competing URL. Rows with `primary_keyword` = `none` are skipped.
   6. **Label mismatches.** Where `nav_label` is known, flag rows whose label doesn't contain the primary keyword or its decided variant. Skipped for markets that aren't acquisition channels.
   7. **Relaunch.** Every `existing` page that won't stay gets `redirect` + `redirect_to` or `removed` + `note`. The MD's redirect plan lists per old URL: target, current position, clicks, top queries where per-query data exists. Pages with clicks but no decision are listed at the top as open.
5. Quality check. Non-negotiables: exactly one primary keyword per row, or `none` with a note; no locked row changed; every `existing` page of a relaunch has a keep/redirect/removed decision or is listed as open; every `removed` row has a note; provenance per row; missing values never 0; CSV parses with the defined columns in order. Quality review: assignments fit page purpose; secondary terms don't collide with other pages' primaries.
6. Delimited output: a summary in chat (counts per status and decision, flags, open redirect decisions, top opportunities), not the full table. The CSV is the deliverable.
7. Write the CSV and the MD (living file: change summary first; on re-runs only `proposed` rows and new pages change). Register the MD in Context files if absent:

   ```markdown
   | Keyword map | `context/seo-keyword-map.md` | Keyword map: primary keyword per URL and market, secondary keywords, title/H1, status and redirects, cannibalization flags; data in `context/seo-keyword-map.csv` |
   ```

   The Summary must name "keyword map", "URL", "primary keyword" and "redirects" (discovery for part D and `rank-tracking-set`). Learnings tagged `[cc-concept:keyword-map]`.

**Re-runs.** Read the CSV back first (either delimiter). Rows with `decision` = `approved` or `changed` are locked: never modified, only checked and flagged. Users set `changed` when they edit a row; the MD's review section says so. Rows still `proposed` may be updated, but every cell that would change in a `proposed` row appears in the change summary the contract requires before writing, so a hand edit someone forgot to mark is seen, not silently overwritten. New pages are appended as `proposed`; pages missing from a new inventory are listed, never deleted.

### 5.3 New skill: `rank-tracking-set`

**Frontmatter.** Triggers: "rank tracking", "which keywords should we track", "tracking keywords budget", "set up rank tracker keywords", "review tracked keywords". Declares capabilities: Rank tracking (optional), Domain metrics, Keyword data. Without any of them it still produces the list.

**Files.**

- `context/seo-tracking-set.csv` — columns: `keyword`, `market`, `target_url`, `group` (`brand`, `key-page`, `protective`, `opportunity`), `reason`, `volume`, `current_position`, `source`, `retrieved`, `decision` (`proposed`, `approved`, `changed`). Same locking rule as the map.
- `context/seo-tracking-set.md` — living context file: budget per market, selection rules, what was cut at the budget edge, review cadence and next review date, a paste-ready block (one keyword per line per market), `## Change log`. Registered in Context files:

  ```markdown
  | Rank tracking set | `context/seo-tracking-set.md` | Rank tracking set: tracked keywords per market within the slot budget, selection reasons, review cadence; data in `context/seo-tracking-set.csv` |
  ```

**Steps** (where they differ from the contract defaults):

1. Load context: keyword map (preferred) or `seo-research.md`; organization background (brand names); existing tracking set; current rankings (Search Console export, Domain metrics). Detect capabilities.
2. Gating: needs either a keyword map or `seo-research.md`. Without both, offer to run `/cc-concept:keyword-map` or `/cc-concept:seo-research` first and stop.
3. Calibrate: slot budget per market (ask; no default), which tracker if any, brand terms (from context, confirm once).
4. Generate, per market, filling slots in this order and stopping at the budget:
   1. **Brand:** organization and product names, common spellings and decided variants. Cap at 10 % of the budget.
   2. **Key pages:** primary keyword of each page with `key_page` = `yes`; if the column is empty, pages that serve a conversion goal plus the top 10 % of pages by clicks.
   3. **Protective:** keywords where the site currently ranks in positions 1–20 with clicks, prioritizing those on pages being redirected; by clicks, descending.
   4. **Opportunity:** primary and secondary keywords marked `realistic`, then `long-term`; by volume, descending. Pages with `primary_keyword` = `none` contribute nothing.

   Duplicates count once, in the earliest group. Each row gets a one-line reason. Locked rows stay; on a review run, propose swaps (keyword not ranking after two review cycles, page removed, better opportunity) as `proposed` rows and list them.

5. Quality check. Non-negotiables: per-market count ≤ budget; every row has group and reason; no duplicates per market; locked rows unchanged; cuts at the budget edge listed.
6. Output: summary per market (slots used per group, cuts, swaps) plus the paste block.
7. Write CSV and MD; register. **Apply (optional):** if a Rank tracking provider is connected, offer to add the `approved` keywords not yet tracked there. Show the full list and the slot count first; act only on an explicit yes; **add only, never remove** (removal usually deletes ranking history); list removals for the user to do by hand. Review cadence: monthly for three months after a relaunch, otherwise quarterly; write the next review date into the MD. Learnings tagged `[cc-concept:rank-tracking-set]`.

### 5.4 Other files

- `README.md`: two rows in At a Glance.
- `CLAUDE.md`: hand-written descriptions for the two Key Config rows the hook adds; two rows in the plugin's `## Context files` table (keyword map, rank tracking set).
- `strategy-orchestrator/SKILL.md`: Step 2 recognizes keyword-map and tracking-set files; Step 4 table gets a **Site keyword architecture** row (`/cc-concept:keyword-map`, optional; required for relaunches and new sites) and a **Rank tracking** row (`/cc-concept:rank-tracking-set`, optional); Step 5 skip conditions for both. The keyword-map and tracking-set rows must not satisfy the existing **SEO/keyword research** stage (its label match on `keywords` would otherwise skip `seo-research`).

### 5.5 Calls made while writing (open to correction)

- No `tracked` column in the map: the tracking set is the single source of truth.
- Conflicting values from imported files: the most recent dated value wins, the conflict is listed, nothing is averaged.
- Bulk lookups: confirmation before more than 50 tool lookups.
- Competing pages via SERP: 4 or more shared URLs in the top 10.
- Tracking set: brand terms capped at 10 % of the budget; key pages default to conversion pages plus the top 10 % by clicks; protective terms are positions 1–20 with clicks; review monthly for three months after a relaunch, otherwise quarterly.
- CSV format: one fixed format (comma, UTF-8 BOM, ISO dates, whole numbers only) instead of locale-dependent delimiters; decimal-comma Excel opens it via Data → From Text/CSV.
- Utility pages get `primary_keyword` = `none` with a note.

## 6. Left to the builder

- Exact wording, step headings and table layouts inside the SKILL.md files.
- How to present the column mapping and the change summary compactly.
- Normalization details for competing-page detection beyond the listed variants.
- Which example phrasings to use in learnings examples (one from a non-profit site each).
