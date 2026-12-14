# seo-opportunities: a short, ranked fix list from the site's own search data

**Status:** Draft for approval
**Date:** 2026-12-14
**Source:** Analysis of the article "How to Automate SEO with Claude: Analysis, Planning and Execution" (Snehasish Konger, 2026-11-27) against the existing SEO skills
**Builds on:** `plugins/cc-concept/skills/_shared/seo-tooling.md`, `docs/superpowers/specs/2026-12-05-keyword-map-and-rank-tracking-set-design.md`
**Sibling project:** cc-content `content-refresh` and a SERP brief step in `blog-article` (separate design, after this one)

---

## 1. Intent and why

`seo-research`, `keyword-map` and `rank-tracking-set` plan what a site should rank for. None of them looks at how the existing site performs and says what to fix first. That recurring job is done by hand today: open Search Console, scan for pages close to page one, spot pages that rank but don't get clicked, wade through a noisy audit, and end up with thirty things and no order.

`seo-opportunities` turns the site's own search data into a short, ranked list: a top 5 with a reason each, and an explicit list of what to skip and why. For pages that rank but don't get clicked, it drafts a new title and meta description that keeps the page's primary keyword. Run again later, it shows what changed for the fixes marked as done, but only once enough time has passed to judge them.

## 2. Goals, non-goals, anti-goals

**Goals**

1. Find **striking-distance** pages: average position 4–15 with real impressions, ranked by the clicks a move to the top 3 could bring.
2. Find a **CTR gap**: pages in positions 1–5 whose CTR is well below the site's own median CTR at that position.
3. Triage **site audit** issues by traffic: issues on pages without traffic go to the skip list, issues on pages with traffic are grouped by type, severity, pages affected and clicks affected.
4. Flag **key pages without impressions** (an indexing check), and take open **content gaps** from `seo-research.md` (clusters without a page in the keyword map) as candidates.
5. Score every candidate by impact and effort, show a **top 5** and a **skip list with reasons**.
6. Draft **title and meta suggestions** for CTR-gap rows, in a CSV the team reviews in a spreadsheet.
7. On re-runs, compare **before and after** for rows marked `done`, relative to the site's overall trend, only after a minimum wait.
8. Work from **Search Console or Bing Webmaster Tools exports** as the baseline; a connected Search Console tool is an upgrade (query-per-page data, custom date windows).

**Non-goals**

- Changing the site (CMS edits, code fixes, sitemap submission, IndexNow).
- Running keyword-gap research against competitors (that is `seo-research`'s job; this skill only reads its result).
- Detecting cannibalization from query data (`keyword-map` flags competing pages).
- Rewriting page body copy (cc-content's `content-refresh`, sibling project).
- A weekly scheduled report (the user re-runs the skill; the living file holds the history).

**Anti-goals** (failure even if it technically works)

- A number without source and period, or a missing value shown as 0.
- A suggested title that drops the page's primary keyword.
- Judging a change before the data can show it, or crediting a change with a sitewide trend.
- Overwriting a row a person approved, skipped, edited or marked done.
- Calling a tool function that deletes or changes data, or spends paid credits, without an explicit yes.
- A finding the data can't support (e.g. a "top query" from a pages-only export).

## 3. Constraints

- Follows `_shared/skill-contract.md` (8 steps) and `_shared/learnings-protocol.md` (untouched, byte-identical across plugins). The Markdown file opts into **Living context files**.
- Tool detection, markets, provenance, CSV format, imports and quotas come from `_shared/seo-tooling.md`; the skill restates none of it.
- The CSV format allows only whole numbers. CTR therefore never appears in the CSV as a column: the CSV stores clicks and impressions, and derived values (`expected_clicks`, `potential_clicks`) as whole numbers. CTR percentages appear only in the Markdown file and the chat summary.
- Skill name `seo-opportunities` (directory = `name`); invocation in docs `/cc-concept:seo-opportunities`.
- Versions are bumped by the release workflow; Key Config Files rows are added by the pre-commit hook.
- No hard-wrapped paragraphs in new text.

## 4. Approaches

1. **One skill: analysis plus title and meta suggestions.** Imports, finds four kinds of opportunity, scores, writes a CSV with a `decision` column and a living Markdown file; title/meta suggestions live in the same CSV, checked against the keyword map. Precedent: `keyword-map` already writes title/H1 suggestions in cc-concept. Trade-off: copy is written in the strategy plugin.
2. **Analysis in cc-concept, rewrites in cc-content.** Keeps writing in the writing plugin, but the fastest win needs both plugins and two runs, and adds a batch mode to `content-refresh`.
3. _(Dropped)_ **Three small skills** (striking distance, CTR, audit). Triplicates import logic and loses the combined top 5.

**Picked: 1** (user decision). **Data source picked by the user:** exports as the baseline, a connector as an upgrade.

## 5. Design

### 5.1 Shared reference changes (`_shared/seo-tooling.md`)

- **Intro and Detection** name `seo-opportunities` among the SEO skills. Detection: `seo-opportunities` uses Domain metrics, Site audit and SERP analysis (optional).
- **New capability row: Site audit** — delivers crawl issues per URL with a severity (e.g. Ubersuggest `site_audit`, `site_audit_results`, `site_audit_pages`). Starting a new crawl can spend credits: it needs a yes (see below).
- **New section: Changing and paid actions.** Read functions are used freely within the quota rule. A function that deletes, removes or overwrites data in a connected tool (sitemaps, properties, tracked keywords, audit projects, lists) is called only after the user said yes to that specific call, with what it will change named first; removing is never offered as a cleanup step. A function that spends paid credits or starts a crawl also needs a yes. `rank-tracking-set`'s add-only rule stays as the stricter case.
- **Data imports → Search Console and Bing Webmaster Tools**, one addition: CTR columns are text with a percent sign in locale format (`1.8%`, `1,8 %`); never parse them, recompute CTR from clicks and impressions.

### 5.2 Inputs and gating

Context needs (Step 1, matched semantically): organization background (brand names, conversion goals), keyword map (primary keyword per URL, key pages), `seo-research.md` (clusters for content gaps), brand voice (for title/meta wording, if registered), an existing `seo-opportunities.md` and CSV, rank tracking set (brand terms).

**Search performance data** (the gate), in this order of preference:

1. A connected Search Console or Bing Webmaster Tools tool: query-per-page rows for the period.
2. Exports: the pages table (required), the queries table (optional, for brand exclusion and query medians), or a per-page filtered or API-based export with query-per-page pairs.
3. Without either: Domain metrics rankings per URL from another tool, labeled `estimate`; the CTR gap is skipped (estimated clicks can't show a CTR gap) and the output says so.

If none exists, the skill asks once for a Search Console export and tells the user how to get one (Performance → Search results → date range "Last 3 months" → Export → CSV or Excel; the export holds the queries and pages tables), then stops if there is none.

**Period.** Default: the last 3 full months, ending 3 days before today (Search Console data lags). An export's own stated date range wins. The period is written into every table header.

**Markets.** Per `seo-tooling.md` → Markets: rows are assigned a market by host or path prefix. When several markets share host and paths, the analysis runs site-wide and the output says so.

### 5.3 Findings

**Thresholds** scale with the site. Let _T_ be the site's total impressions in the period. The impression threshold _I_ is 500 when _T_ ≥ 50,000; otherwise 1 % of _T_, at least 50. Every output states the _I_ used.

**Site CTR curve.** Median CTR per rounded position bucket (1, 2, 3, 4, 5, 6–10), from rows with impressions ≥ _I_/5. With query-level data, brand queries (from organization background, the tracking set's `brand` group, or the user) are left out, since they inflate CTR; with page-level data only, they can't be, and the output says the curve includes brand traffic. A bucket needs at least 10 rows; otherwise merge with its neighbour (1–2, 3–5); if a merged bucket still has fewer than 10, the CTR gap for those positions is skipped with the reason.

1. **`striking-distance`** — rows with average position 4–15 and impressions ≥ _I_. `expected_clicks` = impressions × the median CTR of the best bucket that has a median (position 1–3, merged if needed); `potential_clicks` = `expected_clicks` − clicks, never below 0. With query-per-page data, a row is a page plus its top query by impressions; with pages-only data, a row is a page, `query` is empty, and the output says top queries need a filtered export or a connector.
2. **`ctr-gap`** — rows at positions 1–5 with impressions ≥ _I_ whose CTR is below 60 % of their bucket's median. `expected_clicks` = impressions × the bucket median; `potential_clicks` = the difference. With SERP analysis connected, the top query's SERP is checked for features that take clicks (AI answer, featured snippet held by another site, ads, local pack, video); when present, `cause` = `serp-feature` and the title rewrite is still offered but its impact drops one level. Otherwise `cause` = `title-meta`.
3. **`audit`** — with Site audit connected or a crawler export with issue columns: one row per issue type and affected page with clicks > 0. Site-wide issues (robots.txt, sitemap, HTTPS, canonical setup) are one row with `url` = the site. Issues on pages without clicks are counted per issue type and go to the skip list, except where the page is a key page or conversion page.
4. **`indexing`** — key pages from the keyword map (`key_page` = `yes`, or conversion pages) with no impressions in the period. Checking them by hand (URL Inspection) is the action.
5. **`content-gap`** — clusters in `seo-research.md` whose pillar keyword has no page in the keyword map (normalized match). Only `realistic` and `long-term` clusters. Without either file, this type is left out and the output says why.

**Overlap.** A row at positions 4–5 that meets the ctr-gap rule is listed as `ctr-gap` only; otherwise it is `striking-distance`. A page appears at most once per type.

**Estimate path** (no Search Console or Webmaster Tools data, only Domain metrics): the keyword's search volume stands in for impressions and the tool's traffic estimate for clicks, both marked `estimate` in `source`; _I_ becomes a search volume of at least 50 per month, `expected_clicks` and `potential_clicks` are `not checked`, and impact ranks rows by volume instead; only `striking-distance`, `audit`, `indexing` (skipped: estimates can't show a missing impression) and `content-gap` run.

**Lookups.** SERP checks and live-page fetches are limited to ctr-gap rows and the top 20 rows by priority, and follow `seo-tooling.md` → Detection, step 6 (estimate, check quota, ask above 50).

### 5.4 Scoring

- **Impact** 1–3: by `potential_clicks` for striking-distance and ctr-gap (top third of the run's rows = 3, middle = 2, bottom = 1; with fewer than 3 such rows, each gets 2); by clicks affected for audit; 3 for indexing rows on conversion pages, else 2; content-gap by cluster volume and realism (realistic with the highest volumes = 3). A page serving a conversion goal gets +1, capped at 3. `serp-feature` rows get −1, at least 1.
- **Effort** 1–3: title/meta = 1; on-page content work for striking distance = 2; audit by issue type (metadata, alt text = 1; content or template fixes = 2; redirects, rendering, speed, structured data = 3); indexing = 1 (to check); content-gap = 3 (a new page).
- **Priority** = impact − effort, higher first; ties by `potential_clicks`, then clicks. Rows marked `skipped` or `done` take no place.
- **Top 5** across all types and markets; the CSV holds all candidates.
- **Skip list**, grouped by reason: no traffic (audit issues on pages without clicks, with counts), low impact for the effort, not realistic (content gaps), too little data (thin CTR buckets), waiting (a `done` change still in its wait period), and anything the user skipped before. Each group names its count and up to 5 examples.

### 5.5 Title and meta suggestions

For `ctr-gap` rows, and on request for `striking-distance` rows:

- Current title and meta come from a crawler export if it has them, otherwise from the live page via web fetch, otherwise `not checked` (and no suggestion).
- The primary keyword comes from the page's keyword map row; without a map row, from the top query (query-level data) and the output says so; without either, no suggestion and the output says why. Rows with `primary_keyword` = `none` get no suggestion.
- One suggested title (at most 60 characters where possible) and one meta description (about 150–160 characters) per row, in the brand voice when one is registered. The primary keyword appears in the title in its decided spelling (normalized match: case, singular/plural, hyphen/space/compound variants), and in the meta description where it reads naturally. The suggestion serves the page's conversion goal where it has one, and promises only what the page delivers.

### 5.6 Files

**`context/seo-opportunities.csv`**, CSV format per `seo-tooling.md` → Data imports, header exactly:

```
url,market,type,query,position,impressions,clicks,expected_clicks,potential_clicks,cause,issue,impact,effort,action,primary_keyword,current_title,suggested_title,current_meta,suggested_meta,source,period,retrieved,decision,done_on,baseline,note
```

- `type`: `striking-distance`, `ctr-gap`, `audit`, `indexing`, `content-gap`. `cause`: `title-meta` or `serp-feature` for ctr-gap rows, else empty. `issue`: the audit issue type or empty.
- `period`: `YYYY-MM-DD..YYYY-MM-DD`. `position` is rounded.
- `decision`: `proposed`, `approved`, `changed`, `done`, `skipped`. `done_on`: the date the change went live, filled by the user.
- `baseline`: filled by the skill once, on the first run after `done_on` is set: `position|clicks|impressions|period` from the row's values before the change.
- **Row key:** `url` + `market` + `type` + `issue`; `query` is a metric column, since the top query changes between runs (changed after the branch review).
- **Locked** in rows not `proposed`: `action`, `primary_keyword`, `suggested_title`, `suggested_meta`, `note`, `decision`, `done_on`, `baseline`. Metric columns (`position`, `impressions`, `clicks`, `expected_clicks`, `potential_clicks`, `cause`, `current_title`, `current_meta`, `source`, `period`, `retrieved`) refresh. `impact` and `effort` refresh only in `proposed` rows.
- Rows no longer found in new data stay in the file and are listed; they are never deleted.

**`context/seo-opportunities.md`**, a living context file: sources and period; thresholds used (_I_, CTR curve per bucket, brand exclusion yes/no); top 5 with action and reason; skip list; caveats; how to review (as in `keyword-map`, plus: set `done` and `done_on` once a change is live); `## Results` (before/after for done rows); `## Run history` (per run: date, period, total clicks and impressions, number of candidates per type); `## Change log`.

### 5.7 Re-runs and before/after

- Read the CSV back first (either delimiter, normalized per Data imports); locked columns are never changed, and the change summary before writing lists every changed cell with old and new value.
- **Minimum wait.** A `done` row is judged only when the run's data period starts after `done_on` + 3 days and covers at least 28 days. With a connector, the skill queries those windows directly: the 28 days ending on `done_on` against the 28 days starting at `done_on` + 3 days. With exports, the before side is `baseline` and the after side is the current period; if the period still includes days before the change, the verdict is `too early` with the date from which it can be judged, and the run history suggests a date range for the next export.
- **Verdict** per done row: `improved`, `no change`, `worse` or `too early`, on CTR and position (rates, not totals) and clicks per day, each relative to the site's own change between the same two windows. The output never claims a cause; it says what moved alongside the change.
- **Cadence.** Monthly is enough for most sites; the Markdown file names the date from which the oldest waiting `done` row can be judged.

### 5.8 Wiring

- cc-concept `CLAUDE.md` → Context files table: a row for `seo-opportunities.md` + `.csv`.
- `marketing-advisor` deferral list: `seo-opportunities` — what to fix first on an existing site from its search data, pages close to page one, low CTR, audit triage.
- `strategy-orchestrator`: a stage "SEO quick wins" with `/cc-concept:seo-opportunities` (optional; existing sites with Search Console data), plus a skip condition (the file exists and its next run date hasn't passed).
- `README.md` skill table; `marketplace/README.md` skill list (separate repo, separate PR).
- The skill writes the Context-files row in consumer projects in Step 7 (as `keyword-map` does): `| SEO opportunities | context/seo-opportunities.md | SEO opportunities: striking-distance pages, CTR gaps, audit issues by traffic, ranked top 5 and skip list, title/meta suggestions, before/after results; data in context/seo-opportunities.csv |`.

### 5.9 `strategy-performance-review`: review window

New paragraph in Step 4, before verdicts: every bet has a time to signal. Check the gap between the change or launch and the end of the data. For organic search bets (rankings, organic traffic, CTR), less than 28 days after the change, or data that ends within 3 days of today, is `Inconclusive (too early)` with the date it can be judged; positioning and brand bets need at least a quarter. Page-level SEO changes are `seo-opportunities`' job: refer there. No new verdict category.

## 6. Calls made by the designer (not user decisions)

Impression threshold _I_ (500 / 1 % / min. 50); CTR-gap cut-off at 60 % of the bucket median; position buckets and the 10-row minimum; 28-day minimum wait plus 3 days of data lag; impact/effort scales; top 20 limit for lookups; one title/meta suggestion per row (alternatives on request); verdicts on rates relative to the site trend.

## 7. Left to the builder

- Wording of the skill's description and trigger phrases (must include "SEO quick wins", "striking distance", "low CTR pages", "what should we fix first", "prioritize the site audit", and a "Do NOT use" line pointing to `seo-research` and `keyword-map`).
- The exact delimited chat summary, following `keyword-map`'s shape.
- Learning examples in Step 7.
