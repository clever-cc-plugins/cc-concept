# seo-research: tool-neutral, domain-calibrated, living document

**Status:** Draft for approval
**Date:** 2026-12-04
**Source:** [Issue #10](https://github.com/clever-cc-plugins/cc-concept/issues/10), part C of four (order agreed: C → A+B → D)
**Scope:** `seo-research` improvements plus the shared groundwork that the later `keyword-map` skill (A+B) will reuse

---

## 1. Intent and why

Issue #10 came out of a real two-language website relaunch, but its lessons apply to most SEO projects. The plugin must work for any project, not that one. So every requirement here is written tool-neutral and goal-neutral:

- Ubersuggest is one possible SEO tool. Any connected tool with keyword data, SERP analysis, domain metrics or rank tracking must work just as well.
- Not every site sells something. Donations, sign-ups, volunteering or contact requests are conversion goals too.
- Project-specific details from the issue (two languages, 150 tracking slots, the German `stand:` field) are examples, not requirements.

Part C makes the existing skill more realistic (calibrated against the site's own authority), more trustworthy (every number has a source, "no data" is never 0) and cumulative (re-runs update one living file instead of creating `seo-research-2.md`).

## 2. Goals, non-goals, anti-goals

**Goals**

1. Detect SEO tooling by capability, not by tool name.
2. Calibrate keyword difficulty against the site's own domain metrics when available.
3. Check search intent via SERP for every conversion target, whatever the site's goal action is.
4. Make markets (language + country) explicit per row, including the decision that a market is not an acquisition channel.
5. Require provenance (tool, market, retrieval date) for every data table and keep "no data" distinct from 0.
6. Add a term-variant comparison mode (e.g. "which spelling do people search for?").
7. Replace the `-N` sibling-file rule with an update mode: current state plus change log.

**Non-goals**

- Keyword-per-URL mapping, cannibalization checks, redirect helper (part A).
- Rank-tracking selection (part B).
- Any cc-content change (part D).
- Moving other cc-concept skills to update mode. They keep the `-N` rule until they opt in.
- Rewriting the no-tool fallback tracks (A/B/C in Step 4b). They stay as they are.

**Anti-goals** (would count as failure even if it technically works)

- Any step that requires or assumes one specific tool.
- Wording or logic that assumes a commercial goal ("buyer intent", "sales pages") where a non-profit would not fit.
- A number in output without a source, or a missing value shown as 0.
- `editorial-strategy` no longer finding or understanding `seo-research.md`.
- Overwriting an existing `seo-research.md` without the user seeing what changes.

## 3. Constraints

- Skills follow `_shared/skill-contract.md`'s 8-step sequence and `_shared/learnings-protocol.md` (byte-identical across plugins: do not edit it here).
- The skill must never block on missing tools. Each missing capability degrades on its own; the interview-based fallback stays the path when nothing is connected.
- The Context-files row Summary for `seo-research.md` must keep the words "keyword", "SEO", "topic cluster" and "search volume", so `editorial-strategy` finds it without being edited.
- Key Config Files table in `CLAUDE.md` is synced by the pre-commit hook; only hand-written descriptions may be edited.
- Version bumps are done by the release workflow on merge; no manual `plugin.json` edit.
- Markdown: no hard-wrapped paragraphs in new or rewritten text.

## 4. Approaches

1. **Everything inside `seo-research/SKILL.md`.** Smallest change now, but A+B would need the same detection, calibration, provenance and update rules and would copy or later extract them. The skill would grow from ~256 to ~350 lines.
2. **Shared SEO reference plus a leaner skill.** Tool-neutral rules go into a new `_shared/seo-tooling.md`; the update-mode rule goes into `_shared/skill-contract.md`; `seo-research` keeps only its own steps. Follows the existing `positioning-frameworks.md` / `campaign-frameworks.md` pattern, and `keyword-map` reuses it unchanged. Costs one more file and makes C slightly larger.
3. _(Dropped)_ Term-variant comparison as a separate skill: too small to stand alone, and it uses the same tooling and provenance rules.

**Picked: 2** (user decision), because A+B is next and needs the same rules on day one.

## 5. Design

### 5.1 New file: `plugins/cc-concept/skills/_shared/seo-tooling.md`

A reference that SEO skills read instead of restating rules. Sections:

**Capabilities.** Four capabilities, each defined by what it delivers, with tool names only as illustrative examples (explicitly "not a whitelist"):

| Capability     | Delivers                                                                          | Example tools/functions                                                                             |
| -------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Keyword data   | Search volume, difficulty, related keywords, question variants, ideas from a seed | Ubersuggest `keyword_suggestions`, `keyword_overview`; Seobility `keyword_check`, `keyword_related` |
| SERP analysis  | Top-ranking results and SERP features for a keyword in a market                   | Ubersuggest `serp_analysis`                                                                         |
| Domain metrics | Authority score, organic traffic estimate, ranking keywords, rankings per URL     | Ubersuggest `domain_overview`, `domain_keywords`, `domain_top_pages`; Seobility rankings            |
| Rank tracking  | Tracked keyword list, positions over time, adding/removing tracked keywords       | Seobility `add_keywords`                                                                            |

**Detection.** Each SEO skill declares which capabilities it uses (`seo-research`: keyword data, SERP analysis, domain metrics; not rank tracking). Inspect the tools available in the session, including deferred ones: match candidates by name, then load a candidate's schema to confirm what it returns before relying on it. Build a capability map (capability → tool). If two tools serve the same capability, ask once which to use and store the answer as a learning. Announce once which of the skill's declared capabilities are missing and what that means for the output (e.g. "No SERP tool connected: intent of conversion targets will be marked unverified"). Never mention capabilities the skill doesn't use, and never announce or ask when everything needed is present.

**Domain calibration.** With domain metrics available, fetch per site (see Markets) the authority, organic traffic, ranking-keyword count and the keywords it already ranks in the top 10 for. Sort candidate keywords into three realism tiers relative to that baseline: **realistic**, **long-term**, **not realistic**. Difficulty scales differ by tool, so baseline and candidates must be on the same scale: run the baseline's top-10 keywords through the keyword-data tool to get their difficulty there. If that isn't possible (e.g. the keyword-data tool can't look up given keywords), mark the tiers `estimate`. Never compare difficulty values from different tools. Without domain data, ask for a rough self-assessment (new / established / strong domain) and fall back to the current generic thresholds (KD <30 new, <60 established), labeled `estimate`.

**Markets.** A market is language + country (e.g. `de-DE`, `de-AT`, `en` global), and each market maps to the site that serves it: a host (ccTLD or subdomain) or a path prefix (e.g. `example.org/en/`). Domain calibration runs per host; markets that share a host share its baseline, with rankings filtered to the market's path where the tool allows it. Every data row names its market, and every volume says whether it is a country or a global figure. Per market, record whether it is an acquisition channel. If not, page and term naming in that market follows brand rules, and no volume research is run for it.

**Conversion goal and intent check.** The conversion goal is the action the site wants (purchase, donation, sign-up, application, contact request, ...), taken from organization background or asked once. A conversion target is a term meant to lead to that action. Each conversion target gets an intent verdict from its SERP: **matches** (results serve the goal action), **ambiguous** (the term has several meanings or mixed result types), **mismatch** (results serve a different intent), or **unverified** (no SERP capability; tell the user how to check manually).

**Provenance.** Every data table states tool, market and retrieval date, in its header when uniform or per row when mixed. Three distinct values for missing data: `0` (the tool returned zero), `no data` (the tool returned nothing), `not checked`. Values from the no-tool fallback are marked `estimate`.

### 5.2 Change to `_shared/skill-contract.md`: "Living context files" section

A short section that skills opt into by naming it in their Step 7:

- The file carries front matter `updated: YYYY-MM-DD`.
- On a re-run, if the file exists: read it first, then rewrite the body as the current state and append one entry to a `## Change log` section at the end (date, what changed, why).
- Before writing, show the user a short summary of what changes and get a yes.
- Ask before creating a sibling file. A sibling is only for a genuinely separate scope (e.g. a different site or project), never for a refresh.
- If the file has no `updated:` field (written before this change), add it on the first update. If old `-N` siblings exist, list them and ask which one is current; do not merge them automatically.

Skills that don't name this section keep the existing `-N` rule.

### 5.3 Changes to `seo-research/SKILL.md`

- **Frontmatter description:** tool-neutral ("uses any connected SEO tool with keyword data"), adds the term-variant trigger ("which spelling/term do people search for", "compare keyword variants"), drops Ubersuggest by name.
- **Step 1:** load context as now, plus the conversion goal from organization background, plus the existing `seo-research.md` if registered. Detect capabilities per `seo-tooling.md` instead of the Ubersuggest name pattern.
- **Step 2:** unchanged (zero required needs).
- **Step 3 Calibrate:** pick the mode (topic clusters by default, term-variant comparison when the request is about variants); establish markets, their acquisition-channel status and the host or path that serves each (for calibration); seeds/core topics; the conversion goal if Step 1 didn't find it. Ask only what context doesn't answer.
- **New calibration step before generating:** domain calibration per `seo-tooling.md`.
- **Step 4a (tool-assisted):** runs per market; prioritization uses realism tiers instead of fixed KD thresholds; SERP intent check for conversion targets; provenance on all data.
- **Step 4b (fallback):** tracks unchanged; output values marked `estimate`; conversion targets marked `unverified` with the manual check from Track B.
- **New Step 4c (term-variant comparison):** two or more variants per market. Evidence table per market: variant | volume | volume scope | difficulty | SERP note (do results mean the same thing?) | tool | retrieval date. A recommendation with its reasoning and confidence; the decision stays with the user. Without tools: autocomplete, PAA and competitor usage as qualitative evidence, labeled as such. Once the user decides, the decision is recorded in `seo-research.md` under `## Term decisions`.
- **Step 5 non-negotiables (added):** provenance on every data table; no missing value shown as 0; market on every row; intent verdict on every conversion target; realism tier on every keyword when domain data exists.
- **Step 6 output:** a sources header (capability → tool, retrieval date, domain baseline); cluster table gains Market and Realism columns; a separate conversion-target table (market | keyword | goal action | intent verdict | note); `## Term decisions` when present. The existing columns (Pillar Topic, Seed Keywords, Estimated Demand Signal, Rationale) keep their names; Market and Realism are added. No skill parses these columns today (checked: `editorial-strategy`, `strategy-performance-review`, cc-content `blog-article`, `landing-page`, `content-ideation` match the file only by its Context-files Summary), so the change is safe as long as the Summary wording holds.
- **Step 7:** writes `context/seo-research.md` per the contract's living-file section instead of the `-N` rule. Adds the Context-files row only if it doesn't exist yet; Summary keeps the four required words and may add "term decisions". Learning examples rewritten tool-neutral.

### 5.4 Other files

- `README.md`: the `seo-research` row drops "Ubersuggest MCP tools" for tool-neutral wording and mentions term-variant comparison.
- `CLAUDE.md`: hand-written description of the `seo-research` row in Key Config Files updated the same way. `_shared/` files are not in that table, so nothing to add for `seo-tooling.md`.
- `strategy-orchestrator`: no change needed (its wording stays accurate).

### 5.5 Calls made while writing (open to correction)

- A site may have more than one conversion goal (e.g. donation and newsletter sign-up); each conversion target names the goal it serves.
- If term-variant comparison runs and no `seo-research.md` exists yet, the skill creates it with only the `## Term decisions` section and registers it as usual.
- Seobility function names come from the issue and are unverified; they appear only as examples.
- The update summary shown before writing lists added, changed and removed clusters, conversion targets and term decisions; nothing else.

## 6. Left to the builder

- Exact wording, step numbering and table layout in both files.
- How far above the domain's top-10 difficulty range "long-term" reaches. Pick a defensible rule and state it in `seo-tooling.md`.
- Which example tools to list beyond those named here, as long as the list stays illustrative.
- Trimming `seo-research/SKILL.md` where the shared reference now covers the same ground.
