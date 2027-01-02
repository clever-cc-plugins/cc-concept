# SEO Tooling — Shared Reference

Shared reference for cc-concept's SEO skills: `seo-research`, `keyword-map`, `rank-tracking-set`, `seo-opportunities` and `ai-visibility`. It defines how a skill finds and uses SEO tools, how it judges what's realistic for the site, and how it labels the data it reports. Skills reference these sections instead of restating them. Every tool and function name below is an illustrative example: any connected tool that delivers a capability qualifies.

## Capabilities

Six capabilities, each defined by what it delivers. The examples are not a whitelist: Semrush, Ahrefs, Sistrix, DataForSEO or any other tool qualifies when it delivers the same data. The Seobility function names come from a user report and are unverified.

| Capability     | Delivers                                                                                  | Example tools and functions                                                                         |
| -------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Keyword data   | Search volume, keyword difficulty, related keywords, question variants, ideas from a seed | Ubersuggest `keyword_suggestions`, `keyword_overview`; Seobility `keyword_check`, `keyword_related` |
| SERP analysis  | Top-ranking results and SERP features for a keyword in a given market                     | Ubersuggest `serp_analysis`                                                                         |
| Domain metrics | Authority score, organic traffic estimate, ranking keywords, rankings per URL             | Ubersuggest `domain_overview`, `domain_keywords`, `domain_top_pages`; Seobility rankings            |
| Rank tracking  | Tracked keyword list, positions over time, adding and removing tracked keywords           | Seobility `add_keywords`                                                                            |
| Site audit     | Crawl issues per URL with a severity (technical, on-page, content)                        | Ubersuggest `site_audit`, `site_audit_results`, `site_audit_pages`                                  |
| AI visibility  | Mentions, citations or competitors per question on AI platforms                           | Ubersuggest `brand_visibility_overview`, `brand_prompts`, `brand_citations`, `brand_citation_gaps`  |

A Search Console or Bing Webmaster Tools connection (via MCP) counts as a Domain metrics provider for the own site: rankings per URL from real traffic data rather than estimates. Their file exports are covered under Data imports.

## Detection

Each SEO skill declares which capabilities it uses. `seo-research` uses Keyword data, SERP analysis and Domain metrics; it does not use Rank tracking. `keyword-map` uses Keyword data, SERP analysis and Domain metrics. `rank-tracking-set` uses Rank tracking (optional), Domain metrics and Keyword data. `seo-opportunities` uses Domain metrics, Site audit and SERP analysis (optional). `ai-visibility` uses AI visibility, Domain metrics and SERP analysis (all optional).

1. **Find candidates.** Look through the tools available in the session, including deferred tools that show only a name. Match candidates by name (e.g. `keyword`, `serp`, `domain`, `rank`, `audit`, `brand`, `visibility`, `citation`, `search_console`).
2. **Confirm.** Load a candidate's schema (for deferred tools, via the tool-search mechanism) and confirm from its description and parameters that it delivers the capability. A name alone is not enough.
3. **Build the capability map** (capability → provider) for the declared capabilities only. A provider is one MCP server or product; it may serve a capability through several functions (e.g. one for ideas from a seed, one for looking up a given keyword list). In this file, "tool" means a provider.
4. **Resolve overlaps.** If two providers deliver the same capability, ask once which one to use for it (skip the question when a recalled learning already records the choice), and store the answer as a learning. Several functions of one provider are never an overlap.
5. **Announce gaps once.** If any declared capability is missing, say so in one message that names each gap and what it means for the output, e.g. "No SERP tool connected: the intent of conversion targets will be marked `unverified`." Never mention capabilities the skill doesn't declare. When every declared capability is present, say nothing about tooling.
6. **Bulk lookups.** Before a run needs more than 50 tool lookups, estimate the number, check the provider's remaining quota if it exposes one (e.g. a limits function), and ask before proceeding. Use list or batch functions where the provider has them. A keyword already looked up in this run for the same market isn't looked up again.

If no tool delivers any declared capability, the skill runs its interview-based fallback; this is a designed path, not a failure.

## Domain calibration

Difficulty only means something relative to the site that wants to rank. With Domain metrics available, fetch per site (see Markets): authority score, organic traffic estimate, number of ranking keywords, and the keywords the site already ranks in the top 10 for.

**Same scale.** Difficulty scales differ by tool, so the baseline and the candidate keywords must come from the same tool. When the same provider delivers Keyword data and Domain metrics, its difficulty values already share one scale: no re-scoring needed. Otherwise, re-score the baseline with the Keyword data tool: take the site's top-10 keywords, exclude brand terms, keep the 30 with the most estimated traffic, and look up their difficulty in the candidates' market. If re-scoring isn't possible (e.g. the tool can't look up a given list of keywords), don't compute _B_: use the fallback below, and use the authority score to choose new, established or strong instead of asking when the domain tool provides one. Never compare difficulty values from different tools.

**Realism tiers.** Let _B_ be the highest difficulty among the (re-scored) baseline keywords on the Keyword data tool's scale (0–100):

- `realistic` — difficulty ≤ _B_
- `long-term` — difficulty > _B_ and ≤ _B_ + 15
- `not realistic` — difficulty > _B_ + 15

If the site has fewer than five top-10 keywords, the baseline is too thin: use the fallback below and say why.

**Fallback without domain data.** Ask once for a rough self-assessment: new, established or strong domain. Then use generic thresholds, labeled `estimate`: new — `realistic` below 30, `long-term` 30–45; established — `realistic` below 60, `long-term` 60–75; strong — `realistic` below 75, `long-term` 75–90. Anything above is `not realistic`.

## Markets

A market is language plus country, e.g. `de-DE`, `de-AT`, or `en` for a global English audience.

- **Market → site.** Each market maps to the site that serves it: a host (ccTLD or subdomain) or a path prefix (e.g. `example.org/en/`). Domain calibration runs per host. Markets that share a host share its baseline, with rankings filtered to the market's path prefix where the tool allows it.
- **Market on every row.** Every data row names its market, and every volume says whether it is a country figure or a global one.
- **Acquisition channel.** Per market, record whether it is meant to win visitors through search. If it isn't, page and term naming in that market follows the brand's own rules, and no volume research runs for it. Record the decision so later runs don't re-ask.

## Conversion goal and intent check

**Conversion goal.** The action the site wants visitors to take: a purchase, a donation, a sign-up, an application, a membership, a volunteer registration, a contact request, and so on. Take it from organization background, or ask once. A site can have several conversion goals; record each.

**Conversion target.** A keyword meant to bring visitors who take a conversion goal's action. Each conversion target names the goal it serves.

**Intent check.** Every conversion target gets a verdict from its SERP in its market:

- `matches` — the top results serve the goal action (e.g. donation pages for a donation goal).
- `ambiguous` — the term has several meanings, or the results mix intents. Say which meanings compete.
- `mismatch` — the results serve a different intent (e.g. encyclopedia articles for a term meant to bring sign-ups).
- `unverified` — no SERP analysis available. Tell the user how to check by hand: search the term in a private window set to the market's language and country, and look at what the top results offer.

## Provenance

Every number must show where it came from.

- **Source per table.** Every data table states the tool, the market and the retrieval date (YYYY-MM-DD) in its header when they're uniform, or per row when they're mixed.
- **Missing is not zero.** Use exactly one of: `0` (the tool returned zero), `no data` (the tool returned nothing for this keyword), `not checked` (no query was made).
- **Estimates are labeled.** Values from the interview-based fallback or from generic thresholds are marked `estimate`.

## Changing and paid actions

Read functions are used freely, within the quota rule in Detection.

- **Changing data.** A function that deletes, removes or overwrites data in a connected tool (sitemaps, site properties, tracked keywords, audit projects, keyword lists) is called only after the user said yes to that specific call. Before asking, name what it will change and whether it can be undone. Removing is never offered as a cleanup step.
- **Spending credits.** A function that spends paid credits or starts a crawl (e.g. a new site audit) also needs a yes, with the expected cost or quota use named first where the tool exposes it. A function that returns cached results and can also start a crawl or a paid lookup counts as starting one, unless a separate status function shows the results already exist.
- **Replacing a list.** A function may look like adding but replaces a whole list (e.g. Ubersuggest `configure_brand` with its topics). Read the current list first, show what would be added and what would disappear, get a yes, then send the complete list.
- **Stricter rules win.** A skill may be stricter: `rank-tracking-set` only ever adds keywords and never removes any.

## Data imports

How SEO skills take in files the user already has. Show the user which files were read and how their columns were mapped, once, before importing.

- **Accepted inputs.** Page inventories: sitemap XML (a file, or a URL when a web-fetch tool is available), crawler exports (any CSV with a URL column), a local folder of scraped pages, a pasted list, or a planned sitemap in any readable form. Keyword and ranking data: CSV, Markdown tables, Excel.
- **Excel.** Read `.xlsx` with Python and `openpyxl` if available; otherwise ask the user to save the sheet as CSV. Never guess a sheet's content.
- **Column mapping.** Map source columns to the target fields by meaning, not by name (e.g. `Keyword`, `Suchbegriff`, `Query`, `Suchanfrage` → keyword). Report unmapped columns instead of dropping them silently.
- **Conflicts.** When sources disagree on a value for the same keyword, market and metric, keep the most recent dated value, list the conflict in the skill's Markdown file, and mark the value's source as `conflict`. Never average. The date of an imported value is the period end date of the export when the file states one (e.g. a Search Console date range), otherwise the file's modification date; the source says which.
- **Numbers in imported files.** Detect each source file's decimal and thousands separators from its values (e.g. `4,5` and `1.234` in a German export, `4.5` and `1,234` in an English one) before reading numbers; never strip separators blindly, or a position of `4,5` becomes 45.
- **Search Console and Bing Webmaster Tools.** The first-class source for the own site's current rankings: clicks, impressions and average position from real traffic rather than estimates. Where they exist, they win over tool estimates for clicks and position; tools still supply volume and difficulty. Export shapes: the Search Console interface exports queries and pages as **separate** tables (CSV files such as `Queries.csv` and `Pages.csv`, or sheets in one Excel workbook; names vary with the interface language, so recognize each table by its columns). Query-per-page pairs need a per-page filtered export, an API-based export (an add-on or the BigQuery bulk export) or a connected Search Console tool. With only the pages table, pages still get clicks and position but no per-query rankings; say so in the output. CTR columns are text with a percent sign in the export's locale format (`1.8%`, `1,8 %`): never parse them, recompute CTR from clicks and impressions.
- **AI reports.** Search Console's generative AI performance report and Bing Webmaster Tools' AI Performance report show how often own pages appear or are cited in AI answers (scope and limits: `ai-visibility.md` → Platform facts). Use them as evidence for own pages. Never add their numbers to each other, to normal search figures, or to checks of AI answers.
- **CSV format.** One fixed, locale-independent format, never asked about: UTF-8 with BOM (so Excel shows umlauts correctly), comma-separated, a header row, one record per line, fields quoted per RFC 4180 when they contain a comma, a quote or a line break, no line breaks inside a cell, multi-value cells separated by `|`, dates as YYYY-MM-DD, and whole numbers only: volumes and difficulty are whole numbers, and average positions are rounded, so no locale misreads a number as a date. No `sep=` line: it makes Excel ignore the BOM and shows up as a stray row in other tools. The file opens directly in comma-locale Excel and Google Sheets; in decimal-comma locales (e.g. German or French Excel) it opens via _Data → From Text/CSV_, which detects delimiter and encoding. Skills say so where they explain how to review the file. Write it with Python's standard library (the `csv` module with `encoding="utf-8-sig"` and `newline=""`), which adds the BOM and handles the quoting; no extra package is needed. After writing, verify that the file's first three bytes are EF BB BF (e.g. `head -c 3 <file> | od -An -tx1`).
- **Reading CSV back.** Accept comma- or semicolon-separated files (a user may re-save with semicolons) in UTF-8, with or without BOM, or Windows-1252; detect, don't ask; keep writing the fixed format. If a file read back isn't UTF-8, warn the user, check for replacement characters (`?`, `�`) in keywords and labels, and for markets outside Western European scripts ask the user to save again as CSV UTF-8 instead of guessing the code page. Map columns by header name, so reordered columns still read correctly. Normalize `decision` values case-insensitively (`Approved` → `approved`); treat unknown or empty values as `proposed` and list them in the change summary. Keep rows the user added in the spreadsheet: mark them `changed` (they are the user's decision) and list them.
- **Opening and saving in Excel.** Tell users how to round-trip safely: open via _Data → From Text/CSV_ and choose "Do not detect data types", so dates, `not checked` and other text stay exactly as written; save back under the same name with the file type "CSV UTF-8 (comma delimited)", not plain "CSV" and not `.xlsx`. In Excel versions without _From Text/CSV_ (2013 and older), use the legacy Text Import Wizard: file origin 65001 (UTF-8), delimiter comma, column format Text.
- **Excel round-trips.** Spreadsheets reformat values on save: ISO dates become `05.12.2026` or `12/5/2026`, numbers get thousands separators (`1.000`, `1,000`). When reading a file back, normalize dates to YYYY-MM-DD and numbers to plain digits before comparing with earlier values, so reformatting never counts as an edit.
