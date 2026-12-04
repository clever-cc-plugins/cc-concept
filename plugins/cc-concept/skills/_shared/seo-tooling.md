# SEO Tooling — Shared Reference

Shared reference for cc-concept's SEO skills (`seo-research` today). It defines how a skill finds and uses SEO tools, how it judges what's realistic for the site, and how it labels the data it reports. Skills reference these sections instead of restating them. Every tool and function name below is an illustrative example: any connected tool that delivers a capability qualifies.

## Capabilities

Four capabilities, each defined by what it delivers. The examples are not a whitelist: Semrush, Ahrefs, Sistrix, DataForSEO or any other tool qualifies when it delivers the same data. The Seobility function names come from a user report and are unverified.

| Capability     | Delivers                                                                                  | Example tools and functions                                                                         |
| -------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Keyword data   | Search volume, keyword difficulty, related keywords, question variants, ideas from a seed | Ubersuggest `keyword_suggestions`, `keyword_overview`; Seobility `keyword_check`, `keyword_related` |
| SERP analysis  | Top-ranking results and SERP features for a keyword in a given market                     | Ubersuggest `serp_analysis`                                                                         |
| Domain metrics | Authority score, organic traffic estimate, ranking keywords, rankings per URL             | Ubersuggest `domain_overview`, `domain_keywords`, `domain_top_pages`; Seobility rankings            |
| Rank tracking  | Tracked keyword list, positions over time, adding and removing tracked keywords           | Seobility `add_keywords`                                                                            |

## Detection

Each SEO skill declares which capabilities it uses. `seo-research` uses Keyword data, SERP analysis and Domain metrics; it does not use Rank tracking.

1. **Find candidates.** Look through the tools available in the session, including deferred tools that show only a name. Match candidates by name (e.g. `keyword`, `serp`, `domain`, `rank`).
2. **Confirm.** Load a candidate's schema (for deferred tools, via the tool-search mechanism) and confirm from its description and parameters that it delivers the capability. A name alone is not enough.
3. **Build the capability map** (capability → provider) for the declared capabilities only. A provider is one MCP server or product; it may serve a capability through several functions (e.g. one for ideas from a seed, one for looking up a given keyword list). In this file, "tool" means a provider.
4. **Resolve overlaps.** If two providers deliver the same capability, ask once which one to use for it (skip the question when a recalled learning already records the choice), and store the answer as a learning. Several functions of one provider are never an overlap.
5. **Announce gaps once.** If any declared capability is missing, say so in one message that names each gap and what it means for the output, e.g. "No SERP tool connected: the intent of conversion targets will be marked `unverified`." Never mention capabilities the skill doesn't declare. When every declared capability is present, say nothing about tooling.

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
