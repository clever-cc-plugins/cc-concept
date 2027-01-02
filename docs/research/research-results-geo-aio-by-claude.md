# AI Visibility (GEO/AEO/LLMO): What Is Proven, What Is Repeated, and What to Build Into an SEO Toolkit

Being retrieved by each engine's own search is what mainly decides AI visibility: pages get cited when they answer the question a user or the engine's sub-queries ask, and brands also get named when the model already "knows" them.\[1\] Most popular GEO page tweaks (FAQ blocks, schema, summary boxes, author boxes, llms.txt) show no effect once pages are compared within the same website,\[1\] so crawlability, question-matching pages, earned third-party mentions and repeated per-market measurement do most of the work.

## TL;DR

- **What works:** retrievability plus question-matching content plus third-party evidence. The strongest 2026 study (Chen & Koudas, University of Toronto, October 2026, US English) finds retrieval explains 32% of the within-site variation in ChatGPT citations, against 2.8% for all page features. Title and paragraph match to real questions is the only page property that passed every robustness test. Google's May 2026 guide says optimizing for its AI features "is still SEO" and that Search ignores llms.txt.
- **The three viral figures are real but widely misquoted.** The "30–40%" GEO uplift is a relative gain in word share inside answers from a GPT-3.5 lab setup. "48% Wikipedia / 47% Reddit" is a share of each engine's top-10 domains (7.8% and 6.6% of all citations). "46–70% product content" is a single-vendor, funnel-stage-dependent figure. None should be used as a planning benchmark.
- **For the toolkit:** add AI checks to keyword/topic research, content briefs, refresh and technical audits, and build three new workflows: a market-specific prompt set, repeated visibility measurement, and a citation-gap/third-party-source analysis. Treat language and market as first-class variables: non-English prompts often pull English sources, at rates that vary strongly by engine and language.

## Executive summary: key findings with evidence levels

1. **Retrieval is the main lever, and it is not the same as Google ranking.** In API replays, every page ChatGPT cited had first been returned by its own search, and 97% of the pages it retrieved were absent from Google's top 50 for the same sub-queries (Chen & Koudas, 2026).\[1\] — **Supported** (one large academic study, US English, consumer and B2B niche markets).
2. **Google AI Overviews and AI Mode run on Google's core ranking systems, but citations are spreading beyond the top 10.** Google states this officially; Ahrefs (vendor) measured 38% of AI Overview citations from top-10 pages in March 2026, though its method changed from the earlier 76% figure.\[2\]\[3\] — **Confirmed** (Google documentation) for eligibility; **supported** for the overlap figure (vendor, mainly English).
3. **Question-matching content is the only page property robustly linked to more citations:** +15.5% citations per SD of best-paragraph match and +14.1% for title match, within the same site.\[1\] — **Supported** (English, US).
4. **FAQ blocks, schema.org markup, summary boxes, author boxes and page speed look effective only across websites, not within them (Simpson's paradox).**\[1\] — **Supported** (English, US; replicated in a second niche B2B market).
5. **llms.txt has no demonstrated effect.** Google says Search ignores it; vendor log studies show 97% of files get no requests and no citation correlation.\[4\]\[5\] — **Confirmed** for Google; **supported** for others (vendor studies, language-independent).
6. **Content-rewriting "GEO tricks" do not reliably work in realistic settings.** C-SEO Bench (NeurIPS 2025) found most methods ineffective or harmful, while ranking position in the context mattered far more.\[6\]\[7\]\[8\] — **Supported** (English).
7. **Brand familiarity in the model's "memory" shapes answers.** 46% of ChatGPT's unprompted brand mentions had no supporting cited page; for niche vendors, a cited third-party page naming the vendor raised the odds the answer named it ×39.7.\[1\] — **Supported** (English, US).
8. **AI answers are unstable.** Same-day ChatGPT fan-out queries overlapped 2.7% between runs, and after ten weeks only 14% (ChatGPT), 29% (Gemini) and 0% (Perplexity) of within-site citation variation was still shared.\[1\] — **Supported**; single measurements are unreliable (**confirmed** across several studies).
9. **AI Overviews reduce clicks; AI referrals are small but high-intent.** Pew Research Center (Chapekis & Lieb, 22 July 2025; 900 US adults, 68,879 searches in March 2025) found users clicked a traditional result on 8% of visits with an AI summary versus 15% without; AI platforms sent roughly 0.3–1.2% of site visits in 2026 depending on panel and month. — **Supported** (mostly US/English; vendor panels for traffic).
10. **Language changes sources.** Native-language prompts pull far more local sources (Korean health queries in AI Overviews: 2.7% → 36.4% local), yet ChatGPT and Grok cite English pages for 24–40% of non-English commercial prompts, and low-resource languages get fewer, worse citations.\[9\]\[10\]\[11\]\[12\]\[13\] — **Supported** (multiple studies, several languages; partly vendor).

---

## 1. Terminology and fundamentals

**Definitions.** **GEO (Generative Engine Optimization)** was coined by Aggarwal et al. (Princeton/IIT Delhi; arXiv November 2023, KDD 2024) for rewriting content to increase its visibility in answers generated from a set of sources.\[1\]\[14\]\[15\] **AEO (Answer Engine Optimization)** is older, from the featured-snippet and voice era, and now used synonymously. **LLMO** is a practitioner term focused on the model. **AIO** means both "AI Optimization" and Google's "AI Overviews", so the toolkit should avoid it.

**Established terms.** Google's 2026 guide calls "AEO" and "GEO" terms "you may see used" but says "optimizing for generative AI search is optimizing for the search experience, and thus still SEO."\[5\]\[15\] Bing's rewritten Webmaster Guidelines (February 2026) name GEO explicitly, defined around "content eligibility for grounding and reference in AI responses."\[16\] **Recommendation:** use "AI visibility" as the umbrella label and "GEO" as the technical term.

**How answers are produced.** Answers draw on **parametric (model) knowledge** from training data, which shapes which brands are "remembered", and on **live retrieval (grounding)**: the engine rewrites the prompt into sub-queries ("query fan-out"), retrieves and ranks pages, selects passages and writes an answer with citations.\[17\] In Chen & Koudas's API replays, ChatGPT split a question into about 4 keyword-style queries, added the current year to 23% and an unrequested brand to 28%, and rewrote them anew on every run. It consulted about 26 pages per question, cited about 3, and cited 43.8% of pages it ranked first versus 3.5% at ranks 11–20. Gemini writes about 3 natural-language sub-questions closer to the original.\[1\]

**Mentioned, cited and recommended are distinct.** Mentioned means the brand name appears; cited means a link is attached; recommended means the brand is ranked or endorsed. They come apart: ChatGPT named brands without any supporting cited page in 46% of its mentions of brands the question did not name.\[1\] Metrics must track all three.

## 2. Platform differences

| Platform | Index / data source (status) | Crawlers and user agents (documented) | How sources are shown | Official vs inferred |
|---|---|---|---|---|
| Google AI Overviews and AI Mode | Google Search index and core ranking systems; query fan-out (official) | Googlebot; Google-Extended controls training and grounding in other Google AI products, **not** Search AI features; Search Console "Search generative AI control" opts a site out\[18\] | Inline links and source cards; "Favorite" badge for users who favorited a site (Dec 2026)\[19\] | Official (Search Central guide, May 2026, refreshed Dec 2026) |
| Gemini app | Google Search grounding (official for API) | Googlebot; Google-Extended governs use in Gemini | About 10 pages per answer in API tests\[1\] | Grounding documented; behavior inferred |
| ChatGPT (search) | OpenAI's own search stack plus third-party providers (mix not fully documented); retrieved pages rarely match Google or Bing top results | GPTBot (training), OAI-SearchBot (search), ChatGPT-User (user-triggered; "robots.txt rules may not apply"), OAI-AdsBot; about 24-hour lag after robots.txt changes\[20\]\[21\]\[22\] | About 2 pages per answer in API tests\[1\] | Crawlers official; index inferred |
| Microsoft Copilot / Bing | Bing index (official); grounding queries in Bing Webmaster Tools | Bingbot; meta directives such as nosnippet govern AI use\[23\] | Citations with links | Official (Bing guidelines, Feb 2026) |
| Perplexity | Own index plus live fetch | PerplexityBot (respects robots.txt); Perplexity-User ("generally ignores robots.txt"); Cloudflare's 4 August 2025 blog post alleged Perplexity was "repeatedly modifying their user agent and changing their source ASNs to hide their crawling activity", estimating 3–6 million undeclared requests a day; Perplexity called the post a "sales pitch" and attributed the traffic to the third-party service BrowserBase | Numbered citations; Sonar API cited nothing in 96% of answers in one 2026 study, so API ≠ app | Crawlers official; dispute unresolved |
| Claude | Brave Search on Anthropic's web-search subprocessor list since March 2025; docs name no provider\[17\]\[24\]\[25\] | ClaudeBot (training), Claude-SearchBot (search), Claude-User (user fetch), all documented as respecting robots.txt\[26\] | Citations on every web-search answer\[27\] | Crawlers official; Brave dependency inferred |
| Naver (Korea) | Own index; AI Briefing on HyperCLOVA X; AI Tab (beta 2026)\[28\]\[29\] | Yeti; IndexNow participant | Favors Naver Blog and Cafe content (secondary)\[28\] | Partly documented |
| Baidu (China) | Own index; ERNIE-based AI answers | Baiduspider | Favors Baidu ecosystem per academic tests | Partly inferred |
| Yandex (Russia) | Own index; Alice AI Search in Yandex Search since July 2026\[30\] | YandexBot; IndexNow participant | Generative answers with sources | Documented by Yandex |

**Key points.** At OpenAI and Anthropic, blocking training bots (GPTBot, ClaudeBot) does not remove a site from ChatGPT or Claude search, whereas blocking OAI-SearchBot, Claude-SearchBot or PerplexityBot reduces eligibility.\[31\]\[32\]\[33\] Google's Search AI features cannot be blocked separately via robots.txt, only via the Search Console control or nosnippet/max-snippet, which also restrict normal snippets.\[18\]\[34\] Copilot depends on Bing indexing; Claude's reach likely depends on Brave's index (inferred). Meta documents Meta-ExternalAgent and Meta-WebIndexer.\[35\]

## 3. Relationship to classic SEO

**Ranking–citation correlation varies by platform.**
- **Google AI Overviews:** Ahrefs (vendor) found 38% of cited pages also ranked in the top 10 (March 2026; 863,000 keyword SERPs, 4 million URLs), down from 76% in July 2025;\[3\] the earlier study counted only the top three citations and parsed differently, so the decline is overstated.\[36\]\[37\]
- **Google AI Mode:** Moz (vendor) reported 88% of citations outside the organic top 10 (40,000 queries, 2026; second-hand).\[36\]
- **ChatGPT and Gemini (API):** Chen & Koudas found only 0.1–0.6% of cited pages in Google's top 10 for the question as asked, and 97% of ChatGPT's retrieved pages absent from Google's top 50 (99% from Bing's top 30) for its own sub-queries. Yet 51% of those pages' sites appeared in Google's top 50: engines pick different pages, often from the same domains.\[1\]

**Interpretation.** Domain-level SEO strength carries over; page rank for a head keyword is a weak proxy because engines answer many rewritten sub-questions.

**Official positions.** Google (May 2026 guide, updated through December 2026) says its generative features are built on core ranking and quality systems, with no requirements beyond Search eligibility and the Search Console AI control; unique, "non-commodity" content matters; llms.txt, chunking, AI rewriting, special schema and inauthentic mentions are unnecessary.\[5\]\[38\]\[39\] Bing's February 2026 guidelines recommend single-topic URLs, essential information near the top and directly stated facts, and add AI-manipulation abuse categories.\[23\]

**What carries over:** crawlability and indexing, topical relevance, quality, links (within sites, pages with more referring domains got +22.7% citations per SD, mostly for Gemini, causal direction unknown) and domain authority (more cited pages per site, not more citations per page).\[1\] **What matters less:** exact-match head-term ranking, keyword density (stuffing lowered visibility in Aggarwal et al.)\[40\] and on-page "packaging" such as FAQ or schema markup. **What is new:** invisible fan-out sub-queries, model priors about brands, run-to-run randomness and drift, heavy weight of third-party pages for unknown brands, and new referrers to track.

**The "GEO is just SEO" case** rests on Google's statement, C-SEO Bench (ranking position beats rewriting; gains shrink as more actors adopt GEO)\[7\] and the within-site nulls. **The counter-case:** for non-Google engines, classic rankings do not predict citations; model memory and off-site mentions act independently; measurement differs fundamentally. **Verdict:** GEO is mostly SEO discipline with new measurement and off-page emphasis, not a separate content style. — **Plausible** (synthesis).

## 4. On-page content factors

**The evidence base is thin and mostly English:** lab rewrites on fixed source sets (Aggarwal et al. 2024; C-SEO Bench 2025), observational studies (Chen & Koudas 2026; vendor correlations) and vendor tallies. Only the within-site design controls for website popularity; vendor "X% of cited pages have feature Y" statistics suffer the across-site confound (FAQ blocks appeared on 43% of pages of the most-cited quarter of sites versus 23% of the least-cited quarter).\[1\]

| Factor | Best evidence | Finding | Languages tested | Level |
|---|---|---|---|---|
| Answer matches the question (title/paragraph semantic match) | Chen & Koudas 2026 | +14–16% citations per SD within site; decides *which* queries a page is cited for; best-matching paragraph at median 45% of page depth, so it need not be at the top\[1\] | English (US) | Supported |
| Answer-first passage / summary box | Chen & Koudas; Bing guidelines | Summary box +6.9% within site, not significant;\[1\] Bing recommends essential information near the top | English | Plausible |
| Self-contained sections / "chunking" | Google guide | Google says unnecessary;\[38\] no independent positive evidence | — | Speculative (contradicted by Google) |
| Question headings | Chen & Koudas | No within-site effect (consumer); +7.7% in niche B2B; at equal rank ChatGPT cited pages with more headings more (×1.28)\[1\] | English | Plausible |
| Lists and tables | Chen & Koudas | No within-site effect; list/comparison pages often retrieved but rarely cited by ChatGPT at equal rank (×0.54, ×0.34)\[1\] | English | Supported (null) |
| Statistics, quotations, cited sources | Aggarwal et al.; C-SEO Bench; VoteGEO-Bench | Lab gains of 30–41% in word share (GPT-3.5); C-SEO Bench found "statistics" transformations hurt; VoteGEO-Bench (US and Japanese elections) found evidence strategies weaker than structure and argumentation\[40\]\[41\]\[42\] | English; Japanese (VoteGEO only) | Plausible for real, sourced data; not supported as a "trick" |
| Original data | Google guide ("non-commodity content") | Official emphasis;\[39\] no controlled citation test | — | Plausible |
| Named authors / author boxes | Chen & Koudas | −4.6% within site (n.s.); ×0.77 at equal rank\[1\] | English | Supported (null) |
| Freshness | Chen & Koudas | Older pages slightly fewer citations (−5.1% per SD), not robust; ChatGPT adds the current year to 23% of sub-queries\[1\] | English | Plausible |
| Content length | Chen & Koudas | No within-site effect; shorter pages cited more at equal rank (×0.59 per SD)\[1\] | English | Supported (null for "longer is better") |
| Writing style (fluency, tone) | Aggarwal et al. | Fluency +~28% in lab; tone weaker\[40\] | English | Plausible (lab only) |
| Entity coverage (naming relevant brands/products) | Chen & Koudas | +11.8% per SD within site\[1\] | English | Supported |

**By page type.** Within sites, forum pages received 78% more citations than articles and list pages 13% more; comparison, how-to, pricing, product and support pages did not differ significantly (Chen & Koudas).\[1\] For transactional queries, AI engines' brand citations reach 52–68% (Chen et al., arXiv 2601.16858).\[43\] "Best X" listicles were 35.7% of content citations in one large 2026 study (arXiv 2606.20065).\[44\] No study isolates press releases or FAQ pages with adequate controls.

**Language and script dependence.** Word-count targets ("1,500 words", "40–60-word answers") are not evidence-based in any language and do not transfer across scripts (Chinese, Japanese) or agglutinative languages (Finnish, Turkish, Korean). Use semantic completeness instead. Apart from VoteGEO-Bench (Japanese), no content-factor experiment I found ran outside English.\[41\]

## 5. Technical factors

**Crawler access.** Three bot classes need separate decisions: **training bots** (GPTBot, ClaudeBot, Google-Extended token, Meta-ExternalAgent), **search-index bots** (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot) and **user-triggered fetchers** (ChatGPT-User, Claude-User, Perplexity-User). Blocking training bots may reduce future model familiarity with a brand, with no measured citation effect, and is a legitimate IP choice. Blocking search bots reduces eligibility; Anthropic warns that blocking Claude-SearchBot "may reduce your site's visibility and accuracy in user search results."\[45\] User fetchers are often not controllable by robots.txt, as OpenAI and Perplexity state.\[46\]\[47\]\[48\] Robots.txt is not airtight: 7.1% of pages ChatGPT cited disallowed OAI-SearchBot at download time, and 19.9% of pages Gemini cited disallowed Googlebot (Chen & Koudas).\[1\] **Default for most SMBs:** allow all search and user bots; decide training bots on business grounds. — **Confirmed** (official documentation) for the mechanics.

**CDN and firewall defaults.** Cloudflare's managed AI-bot rules can silently block search bots; audits should check HTTP status codes per user agent, not just robots.txt.\[49\] — **Plausible**.

**JavaScript rendering.** For 11.5% of analyzed pages the main text required JavaScript; within sites they received fewer Gemini citations (−10.6%, significant) and fewer from ChatGPT and Perplexity (not significant).\[1\] Server-side rendering of core content is a safe rule. — **Supported** (English).

**Structured data.** No platform has confirmed that schema increases AI citations; Google says special schema is not needed; within-site tests show no effect (−5.3%, n.s.; ×0.92 at equal rank).\[1\]\[38\] Keep schema for classic rich results and entity clarity (Organization, Product, LocalBusiness). — **Supported** (null, English).

**Indexing.** Google indexing determines AI Overviews and AI Mode eligibility; Bing indexing, often neglected by SMBs, determines Copilot eligibility; Brave indexing likely matters for Claude. IndexNow shares submissions among Bing, Naver, Seznam.cz, Yandex, Yep and Amazon. Google uses sitemap lastmod only if "consistently and verifiably accurate."\[35\]

**Page speed.** Faster sites appear more cited across sites (+11.7% per SD), but not within sites (−1.1%).\[1\] — **Supported** (null).

**llms.txt.** Google says Search "ignores" llms.txt and it "will neither harm nor help."\[5\]\[50\] SE Ranking (vendor; study by Yulia Deda, 7 November 2025, nearly 300,000 domains) found "just 10.13% had an LLMs.txt file", and removing llms.txt from its XGBoost model made the model more accurate; it concluded the file "doesn't seem to directly impact AI citation frequency." Ahrefs (vendor, 137,210 domains, May 2026) found 28% had a file and 97% of those received no requests that month.\[51\] Limy (vendor) counted 408 requests to /llms.txt among about 515 million AI-bot events.\[52\] No platform has confirmed using it for answers. **Do not prioritize.** — **Confirmed** (Google) / **supported** (others).

## 6. Off-page and entity factors

- **Third-party pages dominate most engines' citations.** Gemini cited 83% third-party pages in the US broadband study, Reddit alone 13%. ChatGPT sent 64% of its citations to provider sites there,\[1\] but vendor sites got about half in a niche B2B market.\[1\]
- **Third-party naming is the key mechanism for small brands.** A cited third-party page naming a niche vendor raised the odds ChatGPT named it ×39.7, against ×4.2 for big consumer brands (Chen & Koudas).\[1\] This is the most actionable finding for SMBs. — **Supported** (English, US B2B niche).
- **Brand names carry the model's beliefs.** Revealing brand names reordered rankings of identical product profiles; one profile reached ChatGPT's top three 80% of the time under one name and 39% under another.\[1\] — **Supported**.
- **Backlinks and mentions.** Pages with more referring domains get more citations, direction unknown.\[1\] Ahrefs' (vendor) claim that brand mentions correlate about 3× more than backlinks (0.664 vs 0.218) is an across-site correlation.\[53\] — **Plausible**.

**The platform mix shifts and differs by market.** Profound's 2024–25 data showed Wikipedia leading ChatGPT and Reddit leading Perplexity; a July 2026 Ahrefs Brand Radar snapshot (vendor, second-hand) showed Reddit ahead of Wikipedia on ChatGPT (16.7% vs 8.9%) and YouTube leading Perplexity (31.2%).\[54\] Reddit's weight is a US/English phenomenon. For Chinese AI search, an October 2026 study (arXiv 2610.11932) found preferred sources included Baijiahao, WeChat Official Accounts, CSDN, SMZDM, Zhihu, Sohu and Douyin;\[55\] in Korea, Naver's AI Briefing favors Naver Blog and Cafe content (secondary).\[28\] Review platforms (G2, Gartner, TripAdvisor, Yelp, NerdWallet) appear among Perplexity's top sources in Profound data;\[56\] causal effects are untested. — **Plausible**.

**Method to identify equivalent sources in any market.** (1) Run 30–50 category prompts in the local language from a local location on each relevant engine, five or more times. (2) Classify cited domains: forum, review site, directory, media, video, Wikipedia, marketplace, competitor. (3) Rank by citation frequency; the top 20 form the local "citation ecosystem". (4) Flag those naming competitors but not you. (5) Repeat quarterly. — **Plausible**.

**Wikipedia and Wikidata.** English Wikipedia is the single most cited domain even for non-English news queries (Suzgun et al., Stanford, 2026),\[57\] but notability rules put it out of reach for most SMBs and self-editing violates its policies.\[57\] Ensure existing entries and Wikidata are accurate with consistent names across languages. — **Plausible**.

**What a small, little-known organization can do:** get listed and accurately described on the 10–20 third-party sites engines cite for its category in each market; pitch inclusion on existing comparison pages with real differentiators; publish original data others cite; keep names identical everywhere; and create question-matching pages for long-tail needs where big brands have no page. — **Supported** for the mechanism; returns unquantified.

## 7. Prompt and topic research

**No platform publishes prompt volumes.** The only first-party signals are Bing Webmaster Tools' sampled grounding queries and Google Search Console's generative AI reporting, which added AI query groups to the Insights report for a subset of properties from December 2026.\[19\]\[58\]\[59\]

**Vendor "prompt volumes" are modeled estimates,** typically from clickstream panels or heuristically converted keyword volumes. I found no independent validation of any vendor's accuracy; treat them as **speculative** and use them only for relative prioritization.

**Building a representative prompt set.**
1. **Start from existing assets:** topic clusters, the keyword-to-URL map, long question-form Search Console queries, site search, sales and support tickets, reviews, People Also Ask.
2. **Convert to natural prompts across funnel stages:** learning ("how does X work"), comparing ("best X for [constraint]"), deciding ("price of X in [country]"), and brand-accuracy prompts ("what is [brand]").
3. **Add real-user constraints:** budget, location, size, language.
4. **Add Bing grounding queries and Google AI query groups** where available.

**Size.** No rigorous guidance exists; the strongest academic panels used 651 and 55 fixed prompts queried daily for 90 days, and the 55-prompt set still gave replicable results.\[1\] **Recommendation:** 30–50 prompts per market and language for an SMB, 100–200 for multi-product organizations, stratified by funnel stage; keep them fixed and rotate 10–20% for discovery. — **Plausible**.

## 8. Measurement

**Metrics, per engine, market and language:** mention rate, citation rate, recommendation/rank position, share of voice against named competitors, sentiment, accuracy of brand statements, and AI referral sessions and conversions.

**Variance.** ChatGPT's same-day repeated runs shared 15% of cited pages (Chen & Koudas), and Schulte et al. (arXiv April 2026, "Don't Measure Once") argue visibility is a distribution.\[1\]\[60\] Aggregation helps: over 90 days, page citation counts had a reliability of 0.90.\[1\] **Recommendation:** at least 5 runs per prompt per wave, or daily runs aggregated weekly or monthly; report proportions with confidence intervals; compare waves no more than 2–4 weeks apart for diagnosis. — **Supported** (need for repetition); **plausible** (specific counts).

| Approach | Strengths | Weaknesses | Cost |
|---|---|---|---|
| Manual prompt testing (logged out, VPN per country) | Matches the consumer app | Slow, small samples, personalization noise | Free |
| API testing (web search enabled) | Scalable; exposes fan-out queries (OpenAI) and grounding metadata (Gemini)\[1\] | API models differ from apps; Perplexity Sonar API cited nothing in 96% of answers in one study\[1\] | Low |
| Commercial trackers | Automation, competitor share of voice | Vendor-defined prompts and volumes; language/country coverage varies; potential bias | Medium to high |
| Web analytics referrals | Real traffic and conversions | Undercounts referrer-less AI visits; ChatGPT changed linking in May 2026 (homepage share of referrals jumped to about 60%, per Similarweb, second-hand)\[61\] | Free |
| Server logs | Which bots fetch which URLs; user-fetcher hits proxy live answer usage | No answer content | Free or low |
| Google Search Console | Generative AI performance report (impressions, clicks, CTR for AI Overviews, AI Mode, Discover); Insights AI impressions and impression share (Dec 2026)\[19\]\[58\] | No prompts; partial rollout of query groups\[58\] | Free |
| Bing Webmaster Tools AI Performance | Citations, cited pages, sampled grounding queries (Feb 2026); query-page mapping (Mar 2026); intents, topics, Citation Share (Jun 2026)\[62\]\[63\]\[64\] | Citations only, not clicks; no API\[65\]\[66\] | Free |

**Low-budget setup:** (1) verify Google Search Console and Bing Webmaster Tools and review AI reports monthly; (2) create an analytics channel group for AI referrers (chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai, regional equivalents) with conversions; (3) filter server or CDN logs monthly for the search and user bots, with status codes; (4) keep a 30–50-prompt spreadsheet per market, run each prompt 5 times a month per key engine, and log mention, citation, rank, cited domains and factual errors; (5) report quarterly with proportions, trends and a citation-gap list.

## 9. Business impact

| Study | Data | Finding | Notes |
|---|---|---|---|
| Pew Research Center (Chapekis & Lieb, 22 Jul 2025) | 900 US adults, 68,879 searches, Mar 2025 | Clicked a traditional result on 8% of visits with AI summary vs 15% without; 1% clicked a link inside the summary; summaries on 18% of searches | Independent; US only |
| Ahrefs (Apr 2025; Feb 2026 update) | 300,000 keywords, desktop, aggregated GSC data\[67\] | Position-1 CTR 34.5% lower (Mar 2025), then 58% lower (Dec 2025) vs modelled baseline\[67\]\[68\]\[69\] | Vendor; correlation |
| Seer Interactive (Nov 2025; Apr 2026) | 3,119 queries/42 brands; then 53 brands, 5.47M queries\[70\]\[71\] | Organic CTR on AIO queries 1.76% → 0.61% (Jun 2024–Sep 2025); 1.3% in Dec 2025 rebounding to about 2.4% in Feb 2026; cited brands get more clicks\[69\]\[72\] | Agency; AIO queries already had lower CTR before AIO\[72\] |

AI Overviews consistently reduce organic clicks, most on informational queries, by roughly 35–60% for top positions;\[73\] being cited recovers part of the loss.\[71\] — **Supported** (US/English-dominant).

**AI referral volume and quality.** SE Ranking (vendor, 101,574 sites) found AI platforms sent 0.32% of visits in January–April 2026 (ChatGPT 74.78%, Gemini 11.56%, Perplexity 7.23%, Copilot 3.51%, Claude 2.62% of AI referrals);\[74\]\[75\] its December 2026 update reported 1.18% in November 2026 with ChatGPT at 95.66%,\[76\]\[77\] a jump coinciding with ChatGPT's May 2026 link changes. Conductor (vendor, enterprise) measured 1.08% of sessions (May–September 2025).\[78\] Several vendor and agency datasets show AI visitors converting better than organic, and Adobe Digital Insights reported that in September 2026 AI-referred visits to US retail sites generated 83% higher revenue per visit than non-AI traffic ("the largest gap observed this year") and converted 90% better. In absolute terms Google still dwarfs AI: one practitioner example showed Google driving 96.5% of combined conversions despite ChatGPT's 4.5× conversion rate.\[61\] The bigger effect is indirect: inclusion in answers shapes shortlists with or without clicks. — **Supported** (vendor panels).

**GEO deserves dedicated effort** for considered purchases (B2B software, services, finance, health, travel, education), categories with comparison or recommendation questions, markets where competitors are named and you are not, and brands with accuracy problems in AI answers. **It does not** for purely local transactional businesses reliant on maps, organizations with unresolved technical SEO problems, or tiny sites with no third-party footprint, where PR and listings come first.

## 10. Language and market differences

**Availability and usage.** Google announced at I/O on 20 May 2025 that AI Overviews "are now available in over 200 countries and territories and more than 40 different languages", adding Arabic, Chinese, Malay and Urdu, with 1.5 billion monthly users; AI Mode reached 200+ countries after the October 2025 expansion by 35+ languages, with some EU markets lagging (France reportedly excluded over neighbouring rights, secondary). Naver (Korea) had 64.28% in the first half of 2026 per InternetTrend, but StatCounter shows Google ahead at 47.97% vs 43.06% (September 2026), so sources conflict; Baidu has about 47% in China per StatCounter; in Russia, StatCounter (November 2026) puts Yandex at 69.58% and Google at 29.05%. Each has generative answers: Naver AI Briefing (planned for about 40% of queries by end-2026) and AI Tab, Baidu's ERNIE-based AI search, and Yandex's Alice AI Search since July 2026.\[29\]\[30\]

**Prompt language, location and interface language.** Prompt language is the strongest lever. Zha & Chang (Dartmouth, arXiv September 2026; 1,920 health queries on Google AI Overviews and Baidu across 12 countries) found switching from English to the native language raised local-source shares (identified by country domain suffix, a proxy):\[9\]\[13\]\[79\]\[80\]

| Country | English query | Native-language query |
|---|---|---|
| Japan | 16.6% | 57.5% |
| Singapore | 11.5% | 40.2% |
| Malaysia | 4.6% | 42.1% |
| South Korea | 2.7% | 36.4% |

Location has a smaller effect: in Terra & Cortiz (PUC-SP, arXiv December 2026; API tests, Brazilian Portuguese vs English), English prompts on OpenAI produced 37% Portuguese sub-queries from a Brazil origin versus 12% from a US origin, though the authors judged this inconclusive.\[17\] No independent study of interface language was found. — **Not established**.

**English sources and background translation.** Temso AI (vendor, April 2026; 7.06 million citations; Spanish, Dutch, German, Swedish, Italian and French prompts in 12 countries) measured the share of cited pages in the prompt's own language:\[10\]\[12\]

| Engine | Own language | English |
|---|---|---|
| AI Overviews | 85.4% | 8.7% |
| Copilot | 76.7% | 15.4% |
| ChatGPT | 70.2% | 23.7% |
| Grok | 51.7% | 39.6% |

Grok cited more English (53.5%) than Dutch (38.3%) for Dutch prompts.\[10\]\[12\] Peec AI (vendor) reported in February 2026 that 43% of ChatGPT's fan-out queries for non-English prompts were in English;\[81\]\[82\] its December 2026 revision, with different detection, found 26% in November 2026, but 19% of answers had every sub-query in English (up from under 1% in January).\[82\] Terra & Cortiz found 30% of OpenAI's sub-queries in a different language from the prompt, against 8% for Google and Anthropic.\[17\] For news, Suzgun et al. (Stanford; six models, February 2026; BBC services in English, Arabic, French, Hindi, Russian, Turkish) found 9 of the 10 most-cited domains English-language and Hindi accuracy at 79.3% versus about 89–91% elsewhere, an "Anglophone retrieval pivot" (queries from US servers).\[12\]\[57\] **Implication:** local brands are partly judged through English pages, so an accurate English presence matters even in single-market settings. — **Supported** (several languages; partly vendor).

**Resource levels and scripts.** A multilingual mental-health audit (arXiv September 2026) found non-English queries returned fewer citations (mean 9.2 vs 12.3); ChatGPT averaged 17.5 sources in English but 4.3 in Twi. National-domain citations were 38.0% for high-resource languages (Japanese, Spanish), 20.8% for medium (Ukrainian, Hindi) and 3.3% for low-resource ones (Twi, Nepali).\[11\]\[83\] "Linguistic Nepotism" (arXiv 2509.13930, eight languages, open-weight models) shows models can prefer English documents over more relevant non-English ones.\[84\]\[85\] Script effects are not isolated in any study found. — **Not established**.

**Multilingual sites.** Prefer locally created or substantially localized content over thin machine translation (indirect evidence). Keep hreflang and separate indexable language URLs: no study shows AI engines use hreflang, but it gets the right version indexed in Google and Bing. Use identical brand, product and entity names across languages, consistent on local third-party sites and Wikidata. Maintain an English reference page set (about, products, pricing principles). — **Plausible**.

**Method for an unstudied market.** (1) Identify the engines used (StatCounter, app-store ranks, local surveys). (2) Build 30–50 local-language prompts plus 10 English ones with the same intents. (3) Run each 5+ times from a local IP, logged out, in the local interface language, plus via API to capture sub-query language. (4) Classify cited sources by language, country domain, type and platform ownership. (5) Compute mention and citation rates and competitor gaps. (6) Repeat after 4–6 weeks before drawing conclusions.

**Tested only in English:** all within-site content findings (Chen & Koudas), GEO-bench, C-SEO Bench, the llms.txt and schema nulls, and all CTR studies.

## 11. Risks and short-lived tactics

| Tactic | Status | Evidence / policy |
|---|---|---|
| Hidden instructions / prompt injection | Manipulative; penalizable | Bing Webmaster Guidelines (Feb 2026) add "Prompt Injection and AI Manipulation", "artificially engineered language" and generative cloaking as abuse; lab attacks (Kumar & Lakkaraju 2024; Pfrommer et al. 2024) show why engines defend against it\[1\]\[6\]\[86\] |
| Mass-produced pages | Penalizable | Google spam policy on scaled content abuse\[87\] |
| Fake freshness dates | Ineffective and risky | Google uses lastmod only when consistently accurate; freshness effects weak within sites\[1\]\[35\] |
| Self-serving "best of" lists | Short-lived; reputational risk | Listicles are heavily cited (35.7% of content citations in one study);\[44\] Google's reviews system targets thin self-promotional reviews; no engine documents a specific countermeasure |
| Planted forum posts and fake reviews | Manipulative; violates platform rules | Google lists "seeking inauthentic mentions" as unnecessary; an October 2026 study (arXiv 2610.11932) showed fabricated posts on citation-preferred platforms appeared on 8 of 10 AI search platforms within a week, evidence of fragility, not a recommendation\[38\]\[55\] |
| llms.txt, "AI-only" Markdown copies, chunking | Ineffective | Google: ignored or unnecessary\[5\]\[38\] |
| Keyword stuffing | Counter-productive | −8.3% in Aggarwal et al.\[40\] |

About 16% of cited sources in one audit (arXiv 2605.23684) were likely AI-generated, 27.8% for Copilot;\[88\] thin-content tactics are likely short-lived as filters tighten. — **Plausible**.

**Responding to false statements.** (1) Document prompt, engine, date, location and screenshots, and test 5+ runs. (2) Check cited pages and correct the originating source first (outdated directory, competitor comparison, old article). (3) State correct facts plainly on an indexable page matching the question. (4) Use engine feedback mechanisms. (5) Escalate legal issues through platform channels. (6) Re-measure after 4–8 weeks. Because 46% of ChatGPT brand mentions lacked a supporting page, some errors live in the model's prior and persist until model updates;\[1\] consistent third-party corrections are the only lever there. — **Plausible**.

## 12. Implications for the toolkit

**Existing workflows that should gain AI-visibility checks.**
- **Keyword research and topic clusters:** add question variants and constraints per cluster, flag AI Overview-triggering queries from Search Console, tag funnel stage.
- **Keyword-to-URL mapping:** check each priority question has one page whose title and a paragraph directly answer it.
- **Rank-tracking selection:** add AI Overview presence and whether the site is cited.
- **Prioritizing SEO fixes:** add Bing indexing, bot access per user agent (including CDN status codes), JavaScript-dependent main content and accurate lastmod.
- **Competitive research:** add competitor mention and citation share plus the third-party domains citing competitors.
- **Editorial strategy:** prioritize original data, comparison content with real criteria and long-tail need pages; deprioritize generic "what is" articles.
- **Writing blogs, landing pages and press releases:** brief-level check for a question-matching title, a direct-answer paragraph, named entities, sourced facts and no word-count target; for press releases, aim for third-party pickup.
- **Refreshing pages:** compare against the top search results and the pages cited in AI answers; update facts substantively before dates.

**New workflows justified:** (1) prompt set selection per market and language; (2) AI visibility audit (repeated runs, mention/citation/recommendation rates, brand-fact accuracy, bot access); (3) citation gap analysis (cited third-party domains naming competitors but not you, outreach targets); (4) brand-fact accuracy monitor with a correction playbook.

**Compact checklists (well-supported practices only).**
- *Blog article:* title states the question in users' words; one paragraph answers it directly; related sub-questions covered; named entities; sourced facts; server-rendered; indexable in Google and Bing.
- *Landing or product page:* plain statements of what it is, who it is for, pricing model, markets served, differentiators; consistent product names; crawlable without JavaScript; schema for classic rich results only.
- *Comparison page:* explicit criteria; fair, current competitor facts; a "best for" statement per option; disclosure of own products.
- *FAQ:* only real customer questions with self-standing answers; no expectation that FAQ markup adds citations.
- *Press release:* quotable data or facts; consistent entity names; distribution to outlets engines cite in that market.

**Prioritization.**

| Action | Impact | Effort | Evidence |
|---|---|---|---|
| Allow search and user AI bots; fix CDN blocks; verify Google and Bing indexing | High (eligibility) | Low | Confirmed |
| Question-matching titles and paragraphs on priority pages | High | Medium | Supported (English) |
| Third-party presence on locally cited domains | High for small brands | Medium to high | Supported (English); plausible elsewhere |
| Repeated prompt-panel measurement plus GSC/Bing AI reports plus analytics channel | Medium (enables decisions) | Low to medium | Supported |
| Native-language content, consistent entity names, English reference pages | Medium to high in multi-market settings | Medium | Supported / plausible |
| Server-side rendering of main content | Medium | Medium | Supported (English) |
| Original data and research | Medium | High | Plausible |
| Schema, FAQ blocks, author boxes, summary boxes for GEO | Low | Low | Supported null |
| llms.txt | None shown | Low | Confirmed null (Google) |

**Universal vs per-market rules.** Universal: bot-access mechanics, indexing in the engines' underlying indexes, question-matching content, no manipulation, repeated measurement, consistent entity names. Check per market: which engines matter (Naver, Baidu, Yandex, Seznam; Copilot in Microsoft-heavy B2B), which third-party platforms get cited, English-source rates for the local language, AI Overview and AI Mode availability, and tool coverage of the language. Adapt per language: anything counted in words or characters, prompt phrasing, and translation versus local creation.

**Stability.** Build in permanently: crawler separation, "AI features run on core search" for Google, question-matching content, third-party evidence for unknown brands, repeated measurement, anti-manipulation rules. Review quarterly: citation source mixes per engine, English-pivot rates, Search Console and Bing report features, referral benchmarks, crawler user-agent lists, the providers behind Claude and ChatGPT search, and AI Mode availability.

## Claims to verify

**1. "Adding statistics, quotations or source citations increases AI visibility by 30–40%."** Origin: Aggarwal, Murahari, Rajpurohit, Kalyan, Narasimhan & Deshpande, "GEO: Generative Engine Optimization" (Princeton, IIT Delhi and others; arXiv November 2023; KDD August 2024).\[15\]\[89\] Method: GEO-bench, 10,000 English queries; GPT-3.5 rewrote one of five Google-retrieved sources, and the study measured that source's share of a GPT-3.5 answer (Position-Adjusted Word Count and subjective impression), with a smaller Perplexity check.\[14\]\[40\]\[90\]\[91\] The top methods gave 30–40% relative improvement on word count and 15–30% on impression; secondary readings report quotations +40.9%, statistics +30.6%, cited sources +27.5%, keyword stuffing −8.3%.\[40\]\[92\] Limits: English only, fixed source set, no test of retrieval, rankings, traffic or truth, 2023-era models.\[91\] C-SEO Bench (NeurIPS 2025) later found most such rewrites ineffective or harmful;\[6\] VoteGEO-Bench found evidence strategies weaker than structural ones; Chen & Koudas show retrieval, which these experiments exclude, explains most real-world variation.\[1\]\[8\]\[41\] **Verdict:** accurate in the original but routinely misquoted as "40% more citations or traffic"; not a general production effect. — **Not generalizable.**

**2. "ChatGPT takes about 48% of its citations from Wikipedia, and Perplexity about 47% from Reddit."** Origin: Profound (GEO vendor, potentially biased), "AI Platform Citation Patterns": 680 million citations, August 2024 to June 2025, ChatGPT, Google AI Overviews and Perplexity;\[93\] language and market not clearly disclosed, likely US/English-dominant. The 47.9% is Wikipedia's share among ChatGPT's *top-10 cited domains*; Wikipedia was 7.8% of all ChatGPT citations. Reddit's 46.7% is its share of Perplexity's top-10 and 6.6% of all its citations.\[54\] Later: Similarweb (January–February 2026) found Wikipedia 13.15% and Reddit 11.97% of all ChatGPT citations (second-hand);\[94\] Ahrefs Brand Radar (July 2026, vendor) showed Reddit ahead of Wikipedia on ChatGPT;\[54\] Chen & Koudas (US, 2026) found Reddit at 2.2% of ChatGPT and 13.1% of Gemini citations.\[1\] **Verdict:** wrong denominator, outdated and market-specific. — **Does not hold as stated.**

**3. "Product-related content accounts for 46–70% of all sources cited by AI platforms."** Origin: XFunnel (GEO vendor), about 768,000 citations over 12 weeks across ChatGPT, Google AI Overviews and Perplexity, reported by Search Engine Journal in 2025;\[95\] language and market not disclosed. The range is *by funnel stage*: about 56% top, 46% middle, over 70% bottom.\[95\] Blog content was 3–6%, PR under 2%, news and research 5–16%; B2B and B2C differed, with product content about 35% in one segment;\[95\]\[96\] classification was the vendor's own. Directional support: brand sources reach 52–68% for transactional queries (Chen et al., arXiv 2601.16858).\[43\] **Verdict:** plausible for commercial prompts (driven by query mix), not a universal share, unreplicated with disclosed method. — **Plausible, not generalizable.**

## Open questions, limitations and research date

**Open questions:** causal experiments on page changes in production engines; how consumer apps differ from APIs; effects of interface language and writing system; validity of vendor prompt volumes; AI Mode citation logic outside English; source selection in Naver's, Baidu's and Yandex's generative answers; and whether small organizations can change a model's prior about their brand, which Chen & Koudas frame as an untested hypothesis.\[1\]

**Limitations:** the strongest evidence comes from one academic team (Chen & Koudas), whose data came from a monitoring platform they operate and whose paper thanks a commercial partner,\[1\] so replication is needed. Many figures come from vendors selling SEO or GEO tools (Ahrefs, SE Ranking, Semrush, Profound, XFunnel, Seer, Conductor, Temso, Peec, Moz), flagged where used. Several numbers come from secondary summaries and are labelled as such. Non-English evidence remains thinner and partly vendor-sourced. Sources are named in-text; a formatted reference list accompanies this report separately.

**Research date:** sources reviewed up to 2 January 2027; platform documentation reflects late-2026 versions (Google's guide updated December 2026, Bing guidelines February 2026 with later report updates, OpenAI, Anthropic and Perplexity crawler pages as of late 2026).

## Quellen

1. [What Drives AI Citations? Content, Retrieval and Model Knowledge in Generative Engine Optimization (GEO)](https://arxiv.org/pdf/2610.15033)
2. [Google AI Overviews Citation Changes: Top-10 Citation Share Fell from 76% to 38% (2026)](https://aivelocity.dev/news-insights/google-ai-overviews-citations-fell-76-to-38-percent)
3. [Commodity Content in AI Search: What Gets Cited](https://www.tryvizup.com/blog/commodity-content-in-ai-search-what-gets-cited)
4. [llms.txt, one year on: what the server logs say — AEO Site Checker](https://aeositechecker.com/blog/llms-txt-one-year-on)
5. [Google's Guide to Optimizing for Generative AI Features on Google Search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
6. [How Generative AI Disrupts Search: An Empirical Study of Google Search, Gemini, and AI Overviews](https://arxiv.org/pdf/2604.27790)
7. [NeurIPS Poster C-SEO Bench: Does Conversational SEO Work?](https://neurips.cc/virtual/2025/poster/121465)
8. [C-SEO Bench: Does Conversational SEO Work?](https://arxiv.org/pdf/2506.11097)
9. [Who Anchors AI Overviews in Health? Baidu, Google, and the Geography of Authority](https://arxiv.org/html/2609.06798)
10. [7 million AEO source citations analyzed: how AI Models Differ on Local-Language Sources | Temso AI](https://www.temso.ai/data/-Lost-in-Translation-How-AI-Models-Handle-Local-Language-Sources)
11. [Sources of Truth: A Multi-Platform, Multilingual Audit of Citations in AI Mental Health Information Queries](https://arxiv.org/pdf/2609.00319)
12. [Multilingual GEO: How AI Citations Change With the Language You Ask In](https://upgradepro.eu/blog/multilingual-ai-visibility)
13. [Does Language Change What AI Search Considers Authoritative? Lessons From 1,920 AI Overview Queries (Hamsterdam Research) - Ethan Lazuk](https://ethanlazuk.com/blog/does-language-change-what-ai-search-considers-authoritative-lessons-from-1920-ai-overview-queries-hamsterdam-research/)
14. [Generative Engine Optimization: What the Research Found · AEO Action](https://www.aeoaction.com/learn/generative-engine-optimization)
15. [Generative engine optimization](https://en.wikipedia.org/wiki/Generative_engine_optimization)
16. [Bing Webmaster Tools skill — Agent Skill for AI Coding Assistants](https://www.skills.ws/skills/bing-webmaster)
17. [An Approach to the External Auditing of Query Fan-Out: Derived Queries, Sources, and Observability in Web-Search-Enabled LLM APIs](https://arxiv.org/pdf/2612.03698)
18. [Control How Your Content Is Used for Generative AI at Google](https://developers.google.com/search/docs/fundamentals/gen-ai-controls)
19. [How to be heard within the AI search conversation | Google Search Central Blog | Google for Developers](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)
20. [Cloudflare Built Secret Sites to Catch Perplexity. What It Found](https://bisibility.com/blog/cloudflare-perplexity-crawler-test)
21. [Overview of OpenAI Crawlers](https://developers.openai.com/api/docs/bots.md)
22. [OpenAI Crawlers: GPTBot, OAI-SearchBot, robots.txt and IP Verification](https://searchos.io/hub/openai-crawlers-gptbot-oai-searchbot)
23. [Bing Adds GEO To Official Guidelines, Expands AI Abuse Definitions](https://skyweb3agency.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/)
24. [How to Get Your Brand Recommended by Claude](https://blog.trendlyai.com/how-to-get-recommended-by-claude)
25. [How Claude Web Search Works: What Is Confirmed](https://noetio.com/blog/how-claude-web-search-works)
26. [How to Rank in Claude: Brave, Crawlers and a 4-Week Plan](https://arobis.ai/blog/how-to-rank-in-claude)
27. [How Claude chooses its web sources (2027)](https://rektic.ai/engines/claude)
28. [Search Engines List: Top 50 Best Search Engines in 2026](https://mangools.com/blog/search-engines/)
29. [Naver's search market share tops 80% after AI search boost - First-Class Business Newspaper Financial News](https://en.fnnews.com/news/202606211356097894)
30. [Alice AI (AI model family)](<https://en.wikipedia.org/wiki/Alice_AI_(AI_model_family)>)
31. [PerplexityBot: Should You Allow or Block It?](https://mentionsapi.com/blog/perplexitybot)
32. [OAI-SearchBot, GPTBot and AI crawler robots.txt rules (2026)](https://imvasa.dev/guides/ai-crawler-robots-txt-guide)
33. [Can Claude Search the Web? How to Enable It (2026)](https://fixaeo.com/blogs/can-claude-search-the-web/)
34. [What Google's Own AI Search Guidance Actually Says (Plain-English Summary)](https://designify.design/blog/google-ai-features-guidance)
35. [Refetch times of AI crawlers: a paired comparison with Googlebot](https://arxiv.org/pdf/2612.02670)
36. [Fewer Than Half of AI Overview Citations Now Come](https://authoritytech.io/curated/ranking-citation-gap-ai-search-2026)
37. [SEO Rankings No Longer Predict AI Citations: What the Ahrefs Data Shows](https://aivisibilitystrategies.com/blog/seo-rankings-no-longer-predict-ai-citations)
38. [Google's New AI Search Guide Calls AEO And GEO 'Still SEO'](https://www.searchenginejournal.com/googles-new-ai-search-guide-calls-aeo-and-geo-still-seo/575026/)
39. [A new resource for optimizing for generative AI in Google Search | Google Search Central Blog | Google for Developers](https://developers.google.com/search/blog/2026/05/a-new-resource-for-optimizing)
40. [Generative Engine Optimization Statistics: Who Gets Clicked?](https://www.cognerd.ai/blogs/generative-engine-optimization-statistics)
41. [VoteGEO-Bench: Measuring the Impact of Generative Engine Optimization on Electoral Visibility](https://arxiv.org/pdf/2610.21330)
42. [C-SEO Bench: Does Conversational SEO Work? (NeurIPS 2025): key results, setup and limitations · scime atlas](https://atlas.scime.ai/paper/79354/c-seo-bench-does-conversational-seo-work)
43. [Navigating the Shift: A Comparative Analysis of Web Search and Generative AI Response Generation](https://arxiv.org/pdf/2601.16858)
44. [Generative Engine Optimization at Scale: Measuring Brand Visibility Across AI Search Engines](https://arxiv.org/pdf/2606.20065)
45. [How to Get Recommended by Claude (2026): Claude-SearchBot, Brave and Citations](https://howtogetcitedbychatgpt.com/claude/)
46. [PerplexityBot vs Perplexity-User: Perplexity's Crawlers Explained](https://canaispotyou.com/blogs/news/perplexitybot)
47. [Perplexity's crawlers: PerplexityBot and Perplexity-User explained](https://mbsearch.co/blog/perplexity-crawlers/)
48. [OpenAI Crawlers Documentation: GPTBot, OAI-SearchBot](https://aivisibilitytrackingtool.com/research/openai-crawler-documentation)
49. [What is PerplexityBot? Perplexity's search crawler, its IP addresses and robots.txt rules](https://airanked.ai/guides/perplexitybot)
50. [What Google and Bing Officially Say and Report About AI Answers — EGGKNITE](https://www.eggknite.com/blog/google-bing-official-guidance-ai-answers)
51. [llms.txt Has No Measurable Effect on AI Citations · LLMagnet](https://llmagnet.com/blog/llms-txt-ai-citations)
52. [Do You Need llms.txt for Your Small Business Blog? - DraftDash](https://draftdash.ai/blog/llms-txt-for-small-business-blog)
53. [How to Rank in Google AI Overviews: What Works Now](https://www.onely.com/blog/how-to-rank-in-google-ai-overviews/)
54. [AI Citation Patterns: Why Different Engines Cite Completely Different Sources · SignalScaler](https://signalscaler.com/blog/ai-citation-patterns-by-platform)
55. [From Public Posts to AI-Search Citations: Measuring the Fragility of AI Search](https://arxiv.org/pdf/2610.11932)
56. [Where AI answers get their sources: what 680 million citations show — AEO Site Checker](https://aeositechecker.com/blog/where-ai-answers-get-their-sources)
57. [Evaluating Commercial AI Chatbots as News Intermediaries](https://arxiv.org/pdf/2605.22785)
58. [Deeper insights into your Search generative AI and property group performance in Search Console | Google Search Central Blog | Google for Developers](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)
59. [Bing Webmaster Tools Adds AI Citation Performance Data](https://www.searchenginejournal.com/bing-webmaster-tools-adds-ai-citation-performance-data/566874/)
60. [Don't Measure Once: Measuring Visibility in AI Search (GEO)](https://arxiv.org/abs/2604.07585)
61. [ChatGPT Referral Traffic: The 2026 Stats and How to Track It](https://brandping.ai/articles/chatgpt-referral-traffic/)
62. [Bing AI Performance Report: Track Copilot Citations](https://www.braindonors.agency/blog/bing-webmaster-tools-ai-performance)
63. [Bing AI Performance Report: See When Copilot Cites You](https://skroll.net/blog/bing-webmaster-tools-ai-performance-copilot-citations-ontario-2026/)
64. [Bing AI Performance report: Copilot citations](https://www.kuraibseo.site/guides/bing-ai-performance-report-copilot-citations)
65. [Bing Webmaster Tools AI Performance report, explained](https://wrengeo.com/bing-webmaster-tools-ai-performance)
66. [How to Read the Bing Webmaster Tools AI Performance Report](https://digitalvikingz.com/blog/bing-webmaster-tools-ai-performance-report)
67. [AI Overviews CTR statistics: what the data says (2026)](https://flux.la/ai-overviews-ctr-statistics-2026/)
68. [AI Overviews cut 58% of clicks (Ahrefs)](https://citationlab.ai/insights/ai-and-search/ahrefs-ai-search-report-2026)
69. [How much do AI Overviews reduce clicks?](https://roundvalleymarketing.com/research/how-much-do-ai-overviews-reduce-clicks)
70. [Do AI Overviews cut clicks? What the major studies found](https://biostack.ca/blog/ai-overviews-click-studies/)
71. [AI Overviews and CTR: Ahrefs, Seer, and Pew Reconciled](https://seoryon.com/observatoire-recherche-ia/ai-overviews-ctr)
72. [Do AI Overviews reduce clicks? The studies compared](https://hodoshia.com/blog/ai-overviews-clicks-evidence/)
73. [Do AI Overviews Reduce Blog Traffic? 2026 Data](https://roadtoblogging.com/ai-overviews-traffic/)
74. [AI Referral Traffic: ChatGPT vs Gemini, Perplexity & Claude](https://digitalageco.com/blog/ai-referral-traffic-comparison/)
75. [AI Search Referral Traffic Statistics by Engine](https://searchenginesai.com/blog/engines/statistics/referral-traffic/)
76. [AI Referral Traffic Up 263% Study](https://evaoo.com/en/geo/ai-referral-traffic-263pct-surge-study)
77. [AI referral traffic benchmarks for 2026](https://getclerion.com/resources/ai-referral-traffic-benchmarks)
78. [AI Referral Traffic Statistics 2026: 1.08% Share, 23x Conversions](https://tools8020.com/blog/ai-referral-traffic-statistics/)
79. [\[2609.06798\] Who Anchors AI Overviews in Health? Baidu, Google, and the Geography of Authority](https://arxiv.org/abs/2609.06798)
80. [Who Anchors AI Overviews in Health? Baidu, Google, and the Geography of Authority · Pith](https://pith.science/paper/2609.06798)
81. [ChatGPT Search Often Switches To English In Fan-Out Queries: Report](https://www.searchenginejournal.com/chatgpt-search-often-switches-to-english-in-fan-out-queries-report/567811/)
82. [ChatGPT searches in English, even when you don't - Peec AI](https://peec.ai/blog/chatgpt-searches-in-english-even-when-you-don-t)
83. [Sources of Truth: A Multi-Platform, Multilingual Audit ofCitations in AI Mental Health Information Queries](https://arxiv.org/html/2609.00319v1)
84. [Linguistic Nepotism: Trading-off Quality for Language Preference in Multilingual RAG](https://arxiv.org/pdf/2509.13930)
85. [Linguistic Nepotism: Trading-off Quality for Language Preference in Multilingual RAG](https://arxiv.org/html/2509.13930)
86. [Bing Adds GEO to Official Webmaster Guidelines: What It Means for Your Strategy](https://geoclarity.io/blog/bing-adds-geo-official-guidelines/)
87. [Google Search's Guidance on Generative AI Content on Your Website](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
88. [Synthetic Sources?: Auditing Generative Search Engine Citations for Evidence of AI-Generated Sources](https://arxiv.org/pdf/2605.23684)
89. [GEO: Generative Engine Optimization](https://arxiv.org/pdf/2311.09735v2)
90. [GEO: Generative Engine Optimization Pranjal Aggarwal∗](https://arxiv.org/pdf/2311.09735v3)
91. [The GEO paper (Aggarwal et al., KDD 2024): what it found and what it did not test — WP Shelf](https://wp-shelf.com/crawlune/guides/what-the-geo-research-found)
92. [GEO: Generative Engine Optimization](https://arxiv.org/html/2311.09735)
93. [How AI answer engines cite sources: what the studies show](https://citedindex.com/blog/how-ai-answer-engines-cite-sources/)
94. [ChatGPT sources: most-cited domains, by the numbers](https://snoika.com/reports/chatgpt-sources)
95. [AI Search Study: Product Content Makes Up 70% Of Citations](https://www.searchenginejournal.com/ai-search-study-product-content-makes-up-70-of-citations/544390/)
96. [AI Search Engines Favor Product Content, Dismissing Blogs and PR Materials, New Study Reveals](https://www.blogger.com/feeds/5050352549609773373/posts/default/8331552007818238214)
