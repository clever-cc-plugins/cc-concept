# Research Prompt: ai-search-visibility

**For:** the SEO skills of both plugins: `seo-research`, `keyword-map`, `rank-tracking-set`, `seo-opportunities`, `competitive-research` and `editorial-strategy` in cc-concept; `blog-article`, `landing-page`, `press-release` and `content-refresh` in cc-content.
**Current knowledge base:** A short section on LLMs and AI answer engines in `docs/research/seo-research.md`. `_shared/seo-tooling.md` has no AI visibility rules yet.
**Relationship to other prompts:** The other prompts in this folder each strengthen one existing skill. This one covers a topic that cuts across skills and plugins, and its last section asks which skills should change and whether new ones are needed.

Paste the prompt below into a deep-research AI tool (Claude, ChatGPT, Gemini, Perplexity, or similar). Save the response as Markdown, e.g. to `docs/research/ai-search-visibility.md`, then use it to plan the AI visibility extension of both plugins.

---

```
─────────────────────────────────────────────
Research prompt: Generative Engine Optimization (GEO) / AI search visibility
─────────────────────────────────────────────
You are a research analyst investigating how organizations become visible in AI-generated answers. This field is known as Generative Engine Optimization (GEO), AI Optimization (AIO), Answer Engine Optimization (AEO) or LLM Optimization (LLMO). Your report will be used to extend an existing SEO toolkit with AI visibility capabilities, so it must separate what is proven from what is merely repeated.

## Context

The toolkit consists of AI-assisted workflows for marketing teams. It has two parts:

- Strategy: keyword research and topic clusters, keyword-to-URL mapping, rank-tracking selection, prioritizing SEO fixes from search performance data, competitive research, editorial strategy.
- Content: writing blog articles, landing pages and press releases, and refreshing existing pages against the current top search results.

Typical users are small to mid-sized organizations (B2B, B2C and non-profit) with limited budgets and sometimes without paid SEO tools. The toolkit is language-independent: it must work for any language and country, including organizations that serve several markets at once. Classic SEO fundamentals are already covered. Explain them only where AI search changes, confirms or contradicts them.

## Scope

- Platforms: Google AI Overviews and AI Mode, ChatGPT, Gemini, Microsoft Copilot, Perplexity and Claude, plus any other platform with relevant usage at the time of your research. Include platforms that lead in individual regions or language areas, such as the AI search products of Baidu, Naver and Yandex, in less depth.
- Markets: worldwide. Do not treat English-language or US findings as the default.
- Recency: platform behavior changes quickly. For platform-specific claims, prioritize sources from the last 12 months, check whether older findings still hold, and give the date of the underlying data.
- Exclude: paid advertising in AI answers, AI-assisted content production as such, and in-app or agent shopping integrations beyond a short outlook.

## Questions to cover

Use a header for each area.

1. **Terminology and fundamentals.** Define GEO, AIO, AEO and LLMO, how they overlap, and which terms are becoming established. Note that "AIO" is also used for "AI Overviews". Explain how AI answers are produced: model knowledge from training data versus live retrieval, query fan-out, passage selection, source citation. Distinguish being mentioned, being cited with a link, and being recommended.

2. **Platform differences.** For each platform: which search index or data source it relies on, which crawlers and user agents it uses, how it selects and displays sources, and what is officially documented versus inferred. Summarize this in a comparison table.

3. **Relationship to classic SEO.** How strongly do organic rankings correlate with AI citations, per platform? Which SEO practices carry over, which matter less, and what is genuinely new? Include the official position of Google and other platform operators, and the strongest arguments of those who consider GEO just SEO under a new name.

4. **On-page content factors.** What evidence exists for the effect of answer-first passages, self-contained sections, question headings, lists and tables, statistics, quotations, cited sources, original data, named authors, freshness, content length and writing style? Where possible, differentiate by page type: blog article, landing or product page, comparison page, FAQ, press release. State for each factor whether it was tested in more than one language, and flag any guidance that depends on language or script, such as word-count targets.

5. **Technical factors.** Cover crawler access and robots.txt (separating training, search-index and user-triggered bots, and the consequences of blocking each), JavaScript rendering, structured data, indexing in Google, Bing and other relevant indexes, page speed, and llms.txt. For llms.txt and structured data in particular, state whether any platform has confirmed using them for AI answers and what independent tests show.

6. **Off-page and entity factors.** What role do brand mentions, backlinks, digital PR, reviews, directories, Wikipedia/Wikidata, forums and communities, video platforms and professional networks play? Which of these effects depend on platforms that are strong only in certain markets (for example Reddit), and how can a team identify the equivalent sources in any given market? How do consistent entity information and third-party sources influence how a brand is described? What can a small organization with little brand awareness realistically do?

7. **Prompt and topic research.** How can teams find out which questions people ask AI tools, given that platforms publish little or no prompt volume data? How reliable are the prompt volumes offered by tool vendors? How can existing keywords, topic clusters, customer questions and funnel stages be turned into a representative prompt set, and how large should that set be?

8. **Measurement.** Cover metrics (mention rate, citation rate, share of voice, sentiment, accuracy of brand statements, referral traffic, conversions), how to handle answers that vary between runs, users, locations and languages, and how many repetitions a meaningful measurement needs. Compare approaches: manual prompt testing, API-based testing (including how API answers differ from the consumer apps), tracking tools and their language and country coverage, web analytics referrals, server logs, and whatever AI-related data Google Search Console and Bing Webmaster Tools currently offer. Describe a low-budget setup.

9. **Business impact.** What does independent data say about click-through losses from AI Overviews, zero-click behavior, and the volume and conversion quality of AI referral traffic? When is GEO worth a dedicated effort, and when is it not?

10. **Language and market differences.** How does AI visibility vary across languages and countries? Cover:
    - feature availability and platform usage by market
    - how prompt language, user location and interface language each affect the answer and its sources
    - when platforms use English or other foreign-language sources for prompts in another language, and whether queries are translated in the background
    - differences between languages with large and small amounts of online content, and between writing systems
    - what this means for multilingual sites: translated versus locally created content, hreflang, and consistent brand and entity names across languages
    - a repeatable method for checking how AI search behaves in a market for which no research exists

    Use examples from several language families and regions. State clearly which findings were tested only in English.

11. **Risks and short-lived tactics.** Identify tactics that are ineffective, manipulative or likely to be penalized, such as hidden instructions to AI models, mass-produced pages, fake freshness dates, self-serving "best of" lists and planted forum posts. Include platform policies and documented countermeasures. Also cover how to respond to false statements about a brand in AI answers.

12. **Implications for the toolkit.** Based on the evidence, recommend:
    - which existing strategy and content workflows should gain AI visibility checks, and which ones specifically
    - which tasks justify a separate workflow, such as an AI visibility audit, prompt set selection or citation gap analysis
    - a compact checklist per page type, limited to well-supported practices
    - a prioritization by expected impact, effort and evidence strength
    - which rules apply in every language and market, and which must be checked or adapted per market
    - which rules are stable enough to build in permanently, and which need regular review

## Claims to verify

These figures circulate widely. Trace each one to its original source, state the method, sample, language, market and date, and judge whether it still holds and can be generalized:

- Adding statistics, quotations or source citations increases visibility in AI answers by 30–40% (attributed to the original GEO paper by Princeton, IIT Delhi and others).
- ChatGPT takes about 48% of its citations from Wikipedia, and Perplexity about 47% from Reddit.
- Product-related content accounts for 46–70% of all sources cited by AI platforms.

## Evidence requirements

- Use credible, verifiable sources throughout, with in-text citations. Prefer peer-reviewed or preprint research, official platform documentation and large studies with a disclosed method over marketing blogs.
- Search for and use sources in multiple languages, not only English.
- Flag studies by vendors that sell SEO or GEO tools as potentially biased. Trace secondary claims to their primary source.
- Label every major recommendation with an evidence level: **confirmed** (official documentation or replicated research), **supported** (at least one solid study), **plausible** (expert consensus or correlation only), or **speculative**. Add the languages or markets the evidence covers.
- Do not present correlation as causation. Where sources disagree, present both sides. Where no reliable evidence exists, say so instead of filling the gap.
- Never invent sources, figures or URLs.

## Output format

Write a comprehensive, well-structured report in English, in Markdown. Start with an executive summary of no more than 10 key findings, each with its evidence level. Then cover the areas above under their own headers, using tables where they make comparison easier. Close with open questions, limitations and the date of your research, followed by a complete source list in APA style with URLs.
─────────────────────────────────────────────
```
