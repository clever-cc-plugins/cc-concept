# Generative Engine Optimization (GEO): Evidence Review for an SEO Toolkit Extension

**Research date: 2 January 2027.** This report separates replicated or officially documented findings from vendor claims and correlations. It covers Google AI Overviews and AI Mode, ChatGPT, Gemini, Microsoft Copilot, Perplexity, Claude, and—in less depth—Baidu, Naver and Yandex. Every major recommendation carries an evidence label: **confirmed**, **supported**, **plausible** or **speculative**, with the languages and markets the evidence covers.

---

## Executive summary: ten key findings

| #   | Finding                                                                                                                                                                                                                                                                                                 | Evidence level                                                           | Coverage                                  |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ----------------------------------------- | --- |
| 1   | The original GEO paper showed that adding statistics, quotations and citations can raise source visibility by up to **40%** in controlled generative-engine tests—but the benchmark was **English-only**, synthetic and not a live-platform experiment.                                                 | **Supported** (controlled study)                                         | English; synthetic benchmark              |     |
| 2   | Headline figures such as “ChatGPT takes 48% of citations from Wikipedia” and “Perplexity takes 47% from Reddit” are **denominator artefacts**. The same dataset yields 7.8% Wikipedia share of _all_ ChatGPT citations and 47.9% within the _top ten_; both are correct answers to different questions. | **Confirmed** (methodological reconciliation)                            | Multi-platform; global                    |     |
| 3   | The claim that “product-related content accounts for 46–70% of all AI citations” comes from a single vendor study of 768,000 citations and has **not been independently replicated**; it should not be treated as a universal benchmark.                                                                | **Speculative**                                                          | English-language study; multi-platform    |     |
| 4   | Organic ranking and AI citation are **drifting apart**, especially on Google. Ahrefs found that only **38%** of pages cited in AI Overviews in 2026 also ranked in the top ten, down from 76% in July 2025, although part of the change reflects improved citation detection.                           | **Supported** (large observational study; vendor with disclosed method)  | English queries; Google AIO               |     |
| 5   | Google’s official position is that **SEO best practices still apply** to AI Overviews and AI Mode; there is **no special schema.org markup** required for generative AI search, and `Google-Extended` does **not** control AI Overviews—it controls Gemini training and grounding.                      | **Confirmed** (official documentation)                                   | Global; all languages                     |     |
| 6   | Crawler access is **platform-specific**: Googlebot feeds AI Overviews, `OAI-SearchBot` feeds ChatGPT search, and `PerplexityBot` builds Perplexity’s retrieval index. Blocking training crawlers (`GPTBot`, `Google-Extended`) does not automatically block AI answers.                                 | **Confirmed** (official documentation)                                   | Global                                    |     |
| 7   | **Freshness and author credentials** show consistent positive associations with AI citation, but most evidence is observational and English-only. ChatGPT shows the strongest recency preference; AI Overviews cite pages of roughly the same age as organic results.                                   | **Supported** (multiple observational studies; vendor methods disclosed) | English; multi-platform                   |     |
| 8   | AI visibility is **highly unstable across repeated runs**. Measuring it meaningfully requires at least two draws per prompt per occasion and multiple occasions; single-run point estimates fall within the noise floor.                                                                                | **Supported** (replicated measurement studies)                           | Six European languages; four surfaces     |     |
| 9   | Multilingual LLMs show **systemic same-language preference**, but when local-language sources are scarce they fall back to **high-resource languages**, usually English. This has direct consequences for translated versus locally created content and for hreflang strategy.                          | **Supported** (peer-reviewed multilingual RAG studies)                   | Multiple language families; cross-lingual |     |
| 10  | Google’s spam policies now explicitly cover **manipulation of generative AI responses**, including hidden prompt injections; classic hidden-text and cloaking rules apply.                                                                                                                              | **Confirmed** (official policy update)                                   | Global                                    |     |

---

## 1. Terminology and fundamentals

### 1.1 The four terms and what they actually refer to

**GEO (Generative Engine Optimization)** is the term with the clearest academic origin. It was introduced in a 2024 KDD paper by Aggarwal et al. (Princeton, IIT Delhi, Georgia Tech, Allen Institute for AI) to describe “a flexible black-box optimization framework” for improving content visibility in generative-engine responses. The paper formalised **generative engines** as systems that retrieve documents and use LLMs to synthesise answers with citations.

**AEO (Answer Engine Optimization)** and **LLMO (LLM Optimization)** are practitioner terms that overlap heavily with GEO. AEO tends to emphasise being selected as the direct answer in a question-answering surface; LLMO tends to emphasise optimisation for the language model itself, including training-data presence. In current usage, the three are often used interchangeably, and no authoritative body has fixed their boundaries.

**AIO** is ambiguous. In platform documentation and industry usage it most often means **AI Overviews** (Google’s AI-generated summary at the top of results). In marketing literature it is also used for **AI Optimization**. Any toolkit that exposes an “AIO” label must disambiguate it in the interface.

**Which term is becoming established?** GEO has the strongest claim because it has a peer-reviewed definition and benchmark. AEO is widely used in vendor marketing, and LLMO is used by practitioners focused on model-level presence. For a multilingual toolkit, **GEO** is the safest umbrella term, with sub-labels for specific tasks (AI Overview citation tracking, ChatGPT mention tracking, and so on).

### 1.2 How AI answers are produced

There are two distinct knowledge paths, and they behave differently:

- **Parametric knowledge (training data):** the model’s internal knowledge from pre-training. It is not live, can be outdated, and is not directly controllable by a publisher except through being present in high-quality training corpora.
- **Retrieval-augmented generation (RAG) / live retrieval:** the system retrieves passages from an index at query time and conditions the answer on them. Most current AI search surfaces use live retrieval for factual and time-sensitive queries. Perplexity’s documentation states that `PerplexityBot` builds a retrieval index and does not pre-train foundation models. OpenAI separates `OAI-SearchBot` (search) from `GPTBot` (training). Google’s AI Overviews use the Google Search index and quality systems.

**Query fan-out.** Google’s documentation states that AI Overviews and AI Mode can use **query fan-out**, running several related searches at once and drawing supporting pages from across them. This means a page can be cited for a sub-question even if it does not rank for the literal prompt. This is the single most important mechanism behind the weakening correlation between classic ranking and AI citation.

**Passage selection.** Generative engines typically select **passages**, not whole pages. Short answers, tables, numbered lists and self-contained sections are easier to quote than long narrative passages. The original GEO paper explicitly optimised for “visibility” of a source’s content within the generated answer, not for ranking a URL.

**Source citation.** Google’s documentation describes selection as grounded in “information retrieval, and quality systems” and says the system “cites and links to the pages that support the information” (corroboration). Perplexity’s crawler builds an independent retrieval index, partially powered by Bing according to third-party analysis, and cites the passages it uses.

### 1.3 Mention, citation and recommendation are three different outcomes

A toolkit must separate these, because they have different measurement and different value:

- **Mentioned:** the brand name appears in the generated text without a link. This can happen from parametric knowledge or from retrieved context, and it is the weakest form of visibility.
- **Cited with a link:** the platform displays the page as a source. This is what Bing Webmaster Tools’ AI Performance report measures (“a citation means a Microsoft AI answer named your page as a source”). Google Search Console does **not** provide a separate AI citation filter; AI Overview and AI Mode traffic is included in overall Web search traffic.
- **Recommended:** the platform names the brand as a suggested choice (“best”, “recommended”, “you should consider”). This is the strongest commercial outcome and is most relevant for comparison and product pages. Recommendation is not the same as citation; a brand can be recommended without its page being the cited source, and vice versa.

---

## 2. Platform differences

The table below separates **officially documented** facts from **inferred** or **third-party** findings. “Inferred” does not mean unreliable; it means the platform has not published the mechanism and the finding comes from observation.

| Platform                           | Index / data source                                                                                                                                                                        | Crawlers and user agents                                                                                                                                                                                            | How sources are selected and displayed                                                                                                                                                                                                                       | Documented vs inferred                                                                                                           |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| **Google AI Overviews / AI Mode**  | Google Search index; quality and ranking systems                                                                                                                                           | `Googlebot` for Search, including AI Overviews and AI Mode. `Google-Extended` is a robots.txt token for Gemini training and Vertex grounding, **not** a crawler and **not** an AI Overviews control.                | Query fan-out; passage retrieval; links to supporting pages; AI Overviews shown on a large share of informational queries.                                                                                                                                   | **Documented** for index, crawler roles and fan-out. Citation share and query coverage are inferred from studies.                |
| **ChatGPT (search)**               | OpenAI’s search index, built with `OAI-SearchBot`; may also use partner data                                                                                                               | `OAI-SearchBot` for search; `GPTBot` for training; `OAI-AdsBot` for ads. Separate robots.txt controls.                                                                                                              | Retrieves and summarises; cites sources inline. Sites opted out of `OAI-SearchBot` will not appear in search answers, though they may still appear as navigational links.                                                                                    | **Documented** for crawler purposes and robots.txt behaviour. Source-selection and citation-share studies are inferred.          |
| **Gemini (app and API)**           | Gemini apps can ground on Google Search; API grounding can use Google Search, Vertex AI Search or Maps                                                                                     | Google Search crawlers for grounding; Gemini API grounding metadata returns source URIs.                                                                                                                            | When grounding is enabled, the model returns citations for claims; sources can come from Google Search, Agent Platform Search or Maps.                                                                                                                       | **Documented** for grounding metadata. Consumer-app behaviour is less documented than API behaviour.                             |
| **Microsoft Copilot**              | Bing index                                                                                                                                                                                 | Microsoft’s crawlers feed Bing; Copilot draws on Bing search results.                                                                                                                                               | Citations are surfaced in Copilot and Bing AI summaries; Bing Webmaster Tools now reports **AI Performance** with cited pages, citation volume and grounding queries.                                                                                        | **Documented** for the AI Performance report and Bing’s role. Exact selection logic is inferred.                                 |
| **Perplexity**                     | PerplexityBot retrieval index, partly powered by Bing according to third-party analysis                                                                                                    | `PerplexityBot`. Respects robots.txt for full-text indexing, but if a page is blocked it may still index the **domain, headline and a brief factual summary**. Does not train foundation models on indexed content. | Retrieves passages, synthesises an answer and cites sources. Partners with third-party crawlers for index building.                                                                                                                                          | **Documented** for robots.txt behaviour and training use. Index composition is inferred.                                         |
| **Claude**                         | Anthropic does not operate a general web search index at consumer scale in the same way as Google or Bing; web-search features rely on external search providers or user-supplied content. | Crawler controls are documented for training and for web-search features, but the retrieval architecture is less transparent than Google’s or OpenAI’s.                                                             | Citations depend on the enabled web-search tool and the provider behind it.                                                                                                                                                                                  | **Inferred** for consumer behaviour; official documentation is thinner than for Google/OpenAI.                                   |
| **Baidu AI search (文心 / ERNIE)** | Baidu’s Chinese web index, with strong preference for Baidu-owned properties such as 百家号, 百度知道 and 百度百科 when relevance is comparable.                                           | Baidu crawlers; Chinese-language index.                                                                                                                                                                             | Generates answers with cited sources; Baidu-owned content appears disproportionately in retrieval.                                                                                                                                                           | **Inferred** from Chinese-language analyses; Baidu does not publish the same level of crawler documentation as Google or OpenAI. |
| **Naver Cue**                      | Naver’s Korean search index and Naver-owned content ecosystem.                                                                                                                             | Naver crawlers; Korean-language index.                                                                                                                                                                              | Comparative studies focus on user experience rather than source-selection mechanics; Naver’s ecosystem is highly local.                                                                                                                                      | **Inferred**; academic comparisons of Cue and Copilot exist but do not disclose citation mechanics.                              |
| **Yandex (Alice / Neuro-answers)** | Yandex search index.                                                                                                                                                                       | Yandex crawlers.                                                                                                                                                                                                    | Yandex states that the AI answer relies on sources that rank highly in search. A 2025–2026 analysis found that the share of sources outside the top ten fell from 40% to 10%; up to 90% of links in neuro-answers now come from the top ten organic results. | **Documented** in Yandex’s own explanation; the top-ten concentration is **inferred** from Russian-language analytics.           |

**Key takeaway.** Google and Yandex are the two platforms where official documentation or platform statements explicitly tie AI answers to the search index and ranking systems. Perplexity and ChatGPT operate retrieval indexes with different robots.txt semantics. Copilot is the clearest case of a single index (Bing) feeding a single AI surface (Copilot), which is why Bing Webmaster Tools is currently the only major webmaster console with a dedicated AI citation report.

---

## 3. Relationship to classic SEO

### 3.1 How strong is the correlation between organic ranking and AI citation?

The evidence points to **moderate correlation that is weakening on Google** and **low correlation on other platforms**.

- **Google AI Overviews:** In mid-2025, Ahrefs found that about **76%** of pages cited in AI Overviews also ranked in the top ten for the same query. By March 2026, that figure had fallen to **38%**, with the rest split between positions 11–100 and pages beyond the top 100. Ahrefs credits part of the change to improved citation detection, so the two datasets are not directly comparable, but the direction is consistent across studies.
- **Other platforms:** Ahrefs analysed 15,000 long-tail queries across ChatGPT, Gemini, Copilot and Perplexity and found that only about **12%** of AI-cited URLs ranked in Google’s top ten for the original prompt; overlap with Bing’s top ten averaged about **10%**, with Copilot highest because it draws on Bing.
- **Yandex:** The opposite pattern holds in the Russian market: Yandex’s Alice neuro-answers now draw up to **90%** of links from the top ten organic results, up from a much lower share in 2025.

**Interpretation.** Ranking is neither necessary nor sufficient for AI citation. It is a strong prior on platforms that explicitly use their search index (Google, Yandex, Bing/Copilot), and a weak prior on platforms that build independent retrieval indexes (Perplexity, ChatGPT search). This is the single most important correction to the “GEO is just SEO” position.

### 3.2 Official positions

**Google** is explicit: “SEO best practices still apply to Google Search’s generative AI features, because these features are built on Google Search’s core ranking and quality systems.” It also says structured data is **not required** for generative AI search and there is **no special schema.org markup** to add. This is a confirmation that classic SEO fundamentals matter, but it is not a claim that classic ranking is sufficient.

**Bing/Microsoft** has not published an equivalent general statement, but its AI Performance report describes citations as grounded in Bing’s index and explicitly says the report “does not measure rankings, authority, performance, or importance”. That is a clear signal that citation and ranking are separate constructs in Microsoft’s own measurement.

**Perplexity** states that it does not build foundation models and that `PerplexityBot` indexes pages “the same way search engine crawlers do”. This supports the view that classic crawlability and content quality matter, while the independent index means ranking in Google is not a direct input.

### 3.3 The “GEO is just SEO” argument and its limits

The strongest version of the argument is: the same signals that make a page useful and trustworthy—clear structure, factual accuracy, citations, author expertise, crawlability—are what generative engines reward, so GEO is a repackaging of SEO. The evidence supports this in part: Google’s own guidance, the importance of crawl access, and the association between author credentials and citation all point in that direction.

The argument fails in three respects:

1. **Retrieval is passage-level, not page-level.** A page can rank well for its main keyword but lose the specific passage that answers a fan-out sub-question. Optimising the page for one head term does not optimise the passages that generative engines extract.
2. **Citation and ranking are separate outcomes with separate denominators.** The Wikipedia/Reddit figures show how easily citation share can be misinterpreted; a page can be cited in AI answers without ranking, and rank without being cited.
3. **Platform-specific retrieval indexes mean “SEO” is not one thing.** A page that is perfectly optimised for Googlebot may be invisible to `OAI-SearchBot` or `PerplexityBot` if robots.txt blocks them.

**Verdict:** GEO is best understood as **SEO extended with passage-level, citation-level and platform-specific retrieval considerations**. It is not a replacement for SEO, and it is not reducible to SEO.

---

## 4. On-page content factors

The evidence base here is uneven. The strongest controlled evidence comes from the original GEO paper; the rest is largely observational and English-only. Table 4.1 summarises the state of evidence. “Tested in >1 language?” is a strict flag: if a factor was only tested in English, the recommendation must be treated as language-specific until checked.

| Factor                                              | Evidence for effect on AI visibility                                                                                                                                                                                                                                                             | Tested in >1 language?                                   | Caveats and language/script notes                                                                                                                            |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Answer-first passages / self-contained sections** | **Supported.** Passage-level retrieval favours short, self-contained answers; Google’s fan-out documentation implies sub-question answers are extracted from passages.                                                                                                                           | No (primarily English)                                   | In languages with flexible word order or heavy inflection, “answer-first” may need syntactic adaptation; do not assume English paragraph templates transfer. |
| **Question headings**                               | **Plausible.** Correlational; no controlled study isolating question headings.                                                                                                                                                                                                                   | No                                                       | Useful for fan-out alignment, but not proven as a causal lever.                                                                                              |
| **Lists and tables**                                | **Supported** (observational). Tables and numbered lists are easier to quote; B2B and SaaS differ in citation rates.                                                                                                                                                                             | No                                                       | Table formatting can break in right-to-left scripts; test rendering before relying on it.                                                                    |
| **Statistics**                                      | **Supported** (controlled, GEO paper). Statistics with citations produced the largest lift in the original benchmark, up to ~30–40% visibility increase.                                                                                                                                         | No (English benchmark)                                   | The benchmark used synthetic queries and a fixed corpus; effect sizes are not guaranteed on live platforms.                                                  |
| **Quotations**                                      | **Supported** (controlled, GEO paper). Quotations from relevant sources contributed to the visibility lift.                                                                                                                                                                                      | No                                                       | Quotation attribution practices vary by language and legal regime.                                                                                           |
| **Cited sources**                                   | **Supported** (controlled, GEO paper). Adding citations was one of the tested strategies; the paper reports up to 40% overall lift.                                                                                                                                                              | No                                                       | Citation style and acceptable sources differ by market; local-language sources may be preferred by same-language retrieval.                                  |
| **Original data**                                   | **Plausible.** Original data is a strong differentiator for digital PR and entity building, but no controlled AI-citation study isolates it.                                                                                                                                                     | No                                                       | More relevant for B2B and research-led organisations; less so for local B2C.                                                                                 |
| **Named authors / credentials**                     | **Supported** (observational). Author credentials and primary-source links were associated with higher citation odds; a 30.64% lift in odds of citation was reported in one study.                                                                                                               | No                                                       | Author conventions differ: bylines are standard in journalism and B2B, less so in some languages and sectors.                                                |
| **Freshness**                                       | **Supported** (observational, multiple studies). ChatGPT shows the strongest recency preference; AI Overviews cite pages of roughly the same age as organic results. In one analysis, 72% of cited pages had been updated in the past year even though only 42% were published in the past year. | Partial (multi-platform, but query sets largely English) | “Freshness” is platform-specific: ChatGPT rewards recency more than Google AIO. Do not assume a single freshness rule.                                       |
| **Content length**                                  | **Speculative / contradictory.** Longer content can cover more fan-out sub-questions, but no reliable universal length target exists.                                                                                                                                                            | No                                                       | Word-count targets are language-dependent and should not be hard-coded.                                                                                      |
| **Writing style**                                   | **Plausible.** Clear, factual, non-promotional style is consistent with retrieval and trust signals, but style is not isolated in controlled studies.                                                                                                                                            | No                                                       | Style norms vary by language and culture; “direct” in English may read as abrupt in Japanese or Korean.                                                      |

**Page-type differentiation.** The evidence does not support a single on-page template across page types. The most defensible differentiation is:

- **Blog article:** answer-first sections, question headings, statistics with sources, named author, freshness signals. Evidence is strongest for informational content.
- **Landing or product page:** product attributes and comparison data matter; the XFunnel study found product-related content dominated AI citations, but this is a single vendor study and should be treated as **speculative** until replicated.
- **Comparison page:** lists and tables are structurally suited to fan-out; the “best of” format is widely cited but also a target of manipulation concerns (see §11).
- **FAQ:** question headings and short answers are the closest fit to passage retrieval. Google’s deprecation of FAQ rich results does not remove the value of FAQ-style content for AI answers, but it weakens the structured-data shortcut.
- **Press release:** low citation share in the XFunnel study (around 2%), and usually not the right format for AI answer visibility unless it carries original data or a clear entity update.

---

## 5. Technical factors

### 5.1 Crawler access and robots.txt

This is the area with the clearest confirmed guidance. The critical distinction is **training crawler vs search-index crawler vs user-triggered fetcher**.

| Crawler / token   | Platform                                          | What it controls                                                                | Consequence of blocking                                                                                                            |
| ----------------- | ------------------------------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --- |
| `Googlebot`       | Google Search, including AI Overviews and AI Mode | Search indexing and AI-feature eligibility                                      | Blocks all Google Search visibility, including AI Overviews.                                                                       |
| `Google-Extended` | Google / Gemini                                   | Training and grounding of future Gemini models; **not** AI Overviews or AI Mode | Does **not** remove content from AI Overviews. Blocking it limits Gemini training/grounding use only.                              |     |
| `OAI-SearchBot`   | OpenAI / ChatGPT search                           | Surfacing sites in ChatGPT search results                                       | Sites opted out will not be shown in ChatGPT search answers; may still appear as navigational links.                               |     |
| `GPTBot`          | OpenAI                                            | Training of generative AI foundation models                                     | Does not directly control ChatGPT search citation.                                                                                 |     |
| `PerplexityBot`   | Perplexity                                        | Retrieval index                                                                 | Perplexity will not index full or partial text, but may still index domain, headline and a brief factual summary of blocked pages. |     |
| Bing crawlers     | Microsoft / Copilot                               | Bing index, which feeds Copilot                                                 | Blocking removes Copilot and Bing AI citation eligibility.                                                                         |     |

**Recommendation:** a toolkit should audit robots.txt by **function**, not by a blanket “allow AI” or “block AI” toggle. Blocking `GPTBot` while allowing `OAI-SearchBot` is a legitimate configuration for publishers who do not want training but do want search visibility. Blocking `Google-Extended` while allowing `Googlebot` is likewise legitimate and does not harm AI Overviews.

### 5.2 JavaScript rendering

Google’s crawler renders JavaScript, and AI Overviews use the Google Search index, so JS-rendered content is eligible in principle. For other platforms, rendering behaviour is less documented. Perplexity’s crawler behaves “the same way search engine crawlers do” in terms of robots.txt, but that does not guarantee full JS execution. **Best practice:** ensure the passage that answers the prompt is present in the initial HTML, not only after client-side hydration. This is **plausible** for non-Google platforms and **confirmed** for Googlebot’s rendering capability, though Google cautions that rendering can delay indexing.

### 5.3 Structured data

Google’s official guidance is unambiguous: structured data is **not required** for generative AI search, and there is **no special schema.org markup** to add; it remains useful for rich results and overall SEO. Independent tests are consistent with this: a 2026 study tracking 1,885 pages that added JSON-LD found that the five major AI systems ignored JSON-LD, Microdata and RDFa and extracted content from visible HTML; the citation difference attached to attribute-rich markup (Product, Review) over generic types, but the authors cautioned that this was correlation, not causation. Another analysis found that generic JSON-LD implementation did not create an immediate citation lift, and that pages already receiving citations may have other quality advantages.

**Verdict:** structured data is **not a direct GEO lever**. It is a **plausible** entity-disambiguation and eligibility aid, especially for product and review markup, but the evidence does not support selling it as an AI-citation tactic.

### 5.4 Indexing in Google, Bing and other indexes

Google AI Overviews and AI Mode use the Google Search index; Bing/Copilot uses the Bing index; Perplexity builds its own retrieval index with partner crawlers; ChatGPT uses `OAI-SearchBot`. **A page must be indexable in the relevant index, not just in Google.** For a multilingual toolkit, this means checking Bing Webmaster Tools and, where relevant, regional indexes (Baidu, Naver, Yandex) separately. Bing Webmaster Tools’ AI Performance report is currently the most direct official measurement of AI citation activity.

### 5.5 Page speed

There is no reliable evidence that page speed is a direct causal factor in AI citation. It may affect crawl frequency and rendering, which are **plausible** indirect paths, but no controlled study isolates speed as a GEO lever. Treat page speed as a classic SEO and UX fundamental, not as an AI visibility tactic.

### 5.6 `llms.txt`

`llms.txt` is a proposed Markdown file at the site root that lists key pages and descriptions for LLMs. Adoption has grown—BuiltWith tracked over 844,000 websites with `llms.txt` by October 2025—but **no major platform has confirmed that it uses `llms.txt` to select or rank AI answers**. Independent tracking has found low readership: an Ahrefs analysis of 137,000 sites reported that 97% of `llms.txt` files were unread, and a 90-day tracking study of 10 sites found mixed results and no consistent causal lift.

**Verdict:** `llms.txt` is **speculative** as a GEO lever. It is low-cost infrastructure and may become useful, but it should not displace crawlability, passage quality or entity work.

---

## 6. Off-page and entity factors

### 6.1 What the evidence says

**Brand mentions correlate more strongly with AI visibility than backlinks** in several analyses, but these are associations, not proven levers. The mechanism is plausible: generative engines draw on corroborating sources across the web, and consistent mentions help models describe and recommend a brand correctly.

**Reddit** is the clearest example of a platform-specific off-page effect. In the Profound dataset, Reddit accounted for **46.7% of Perplexity citations within Perplexity’s top ten sources** on commercial and recommendation queries, while accounting for only **6.6% of all Perplexity citations**. This is a real concentration, but it is denominator-dependent and heavily concentrated in English-language commercial queries. A toolkit must not generalise “Reddit is 47% of Perplexity” to every market.

**Wikipedia/Wikidata** are important entity sources. The same dataset showed Wikipedia at **7.8% of all ChatGPT citations** and **47.9% within ChatGPT’s top ten**. Wikipedia is not equally strong in every language; smaller-language Wikipedias have less coverage, which changes the fallback behaviour described in §10.

**Reviews, directories, forums and professional networks** matter differently by query type and market. Yelp, TripAdvisor, G2 and local directories are strong in some verticals; Naver Blog and Naver Cafe dominate in Korea; Baidu Baike and Baidu Zhidao dominate in China; Yandex’s ecosystem favours Russian-language sources such as Zen and Mail.ru Answers.

### 6.2 How to identify the equivalent sources in any market

A repeatable method:

1. **Run a small prompt set in the local language** for the target category (see §7 and §10).
2. **Record every cited domain** and classify it (encyclopedia, forum, review site, publisher, brand-owned, directory, video).
3. **Compare across at least three engines** that are active in that market (for example Google AIO/AI Mode, ChatGPT, and the regional leader).
4. **Check the top-cited domains by query type** (commercial, informational, local). The mix will differ.
5. **Validate with local practitioners** or a native-language researcher; do not assume the English-language source hierarchy transfers.

### 6.3 What a small organisation can realistically do

- **Claim and standardise entity data** across Google Business Profile, Bing Places, Wikidata (if eligible), industry directories and social profiles. Consistent name, address, category and description is **plausible** to help models describe the brand correctly, and it is low-cost.
- **Earn mentions in the 3–5 sources that the local AI answers actually cite** for the organisation’s priority prompts. This is more efficient than a broad link-building campaign.
- **Use digital PR with original data** where the organisation has a genuine data advantage. This is **plausible** for improving corroboration and citation, but not guaranteed.
- **Do not chase Wikipedia notability** unless the organisation meets the notability guidelines; a rejected or deleted article creates entity inconsistency.

---

## 7. Prompt and topic research

### 7.1 The data problem

No major AI platform except Microsoft Copilot publishes prompt data. OpenAI, Google, Perplexity and Anthropic do not share what users ask or how often. Vendors offer “prompt volume” estimates based on opt-in panels, clickstream data or modelled extrapolation, but the panel sizes are small relative to platform volumes. One analysis estimated that a 300-million-prompt panel would represent roughly **0.4% of ChatGPT’s monthly volume**. Vendor volumes can be significantly over-estimated, and API-focused panels are not representative of consumer prompting.

**Verdict:** vendor prompt volumes are **speculative** as demand estimates. They can be useful for **relative** prioritisation within a vendor’s own dataset, but they should not be treated as absolute market volumes or compared across vendors.

### 7.2 A defensible prompt-set method for a small team

Use existing SEO assets as the starting point:

1. **Keyword-to-URL map:** for each priority URL, list the queries it currently ranks for and the questions it answers.
2. **Topic clusters:** convert each cluster into 5–10 natural-language questions a customer would ask an AI assistant. Use the cluster’s informational, commercial and transactional sub-intents.
3. **Customer questions:** mine sales calls, support tickets, chat logs and search-site queries. These are often closer to AI prompts than keyword-tool phrases.
4. **Funnel stages:** create prompts for awareness (“what is…”, “how does…”, “who offers…”), consideration (“best…”, “compare…”, “alternatives to…”) and decision (“pricing”, “implementation”, “near me”).
5. **Language and market variants:** translate the prompt set into each target language, but have a native speaker **localise** the phrasing, not just translate it. A prompt that sounds natural in English may be unnatural in Japanese or Arabic.

**How large should the set be?** There is no validated universal number. For a small organisation, **30–50 prompts per priority topic** is a practical starting point if each prompt is repeated at least three times per measurement occasion (see §8). For a multi-market toolkit, use **10–15 core prompts per language per topic** as a pilot, then expand where variance is low and decisions are sensitive.

---

## 8. Measurement

### 8.1 Metrics and what they mean

| Metric                           | Definition                                                                                | What it is good for               | Caveats                                                                                |
| -------------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------- |
| **Mention rate**                 | Share of answers in which the brand is named                                              | Brand awareness in AI answers     | Does not distinguish positive, negative or neutral mention.                            |
| **Citation rate**                | Share of answers in which a URL from the brand is displayed as a source                   | Traffic and attribution potential | Denominator must be stated (all citations vs top-N vs responses).                      |
| **Share of voice**               | Brand mentions or citations as a share of all brand/competitor mentions in the prompt set | Competitive benchmarking          | Sensitive to prompt selection and competitor set.                                      |
| **Sentiment**                    | Tone of the brand mention                                                                 | Reputation monitoring             | LLM-based sentiment scoring needs validation against human coding.                     |
| **Accuracy of brand statements** | Whether factual claims about the brand are correct                                        | Entity hygiene                    | Requires a fact sheet and manual or model-assisted review.                             |
| **Referral traffic**             | Sessions attributed to AI platforms in analytics                                          | Downstream value                  | Referral attribution is incomplete; many AI surfaces strip referrers or use redirects. |
| **Conversions**                  | Goal completions from AI referrals                                                        | Business impact                   | Low volume makes statistical significance difficult.                                   |

### 8.2 Variance and repetition

AI answers vary across runs, users, locations, languages and model versions. Replicated measurement studies show that single-run point estimates are unreliable:

- A study using **4,320 observations** across Google AI Overviews, Gemini, Perplexity and OpenAI web search in **six European languages** found substantial self-disagreement when identical queries were repeated.
- A statistical framework found that citation distributions follow a power-law form and exhibit substantial variability; many apparent differences between domains fall within the noise floor of the measurement process.
- One practical recommendation from this literature is **at least two draws per query per occasion**, and multiple occasions, to separate random noise from real change.

**Practical rule for a low-budget toolkit:** for each prompt, run **three repetitions per measurement occasion**, and repeat the occasion **at least monthly**. Do not report a single-run percentage as a stable metric. Where possible, randomise or rotate prompt order and use fresh sessions to reduce personalisation effects.

### 8.3 API vs consumer apps

API answers can differ from consumer-app answers because of differences in system prompts, retrieval configuration, personalisation, location and safety layers. Vendor tools often query APIs, which makes them scalable but not necessarily representative of what a user sees in the app. For a small team, a **hybrid approach** is reasonable: manual spot checks in the consumer apps for the highest-priority prompts, plus API or tool-based sampling for breadth.

### 8.4 Tools and official data

- **Bing Webmaster Tools AI Performance:** official, sampled citation data for Copilot and partner experiences; includes cited pages, citation volume and grounding queries. Coverage is limited to Microsoft surfaces.
- **Google Search Console:** includes AI Overview and AI Mode traffic in overall Web search data, but there is **no AI-specific filter**. You can approximate by segmenting queries where AI Overviews are known to appear, but this is not a direct citation report.
- **Third-party tools:** coverage varies by language and country. Most tools are strongest in English and US/European markets. For regional platforms (Baidu, Naver, Yandex), local tools or manual testing are necessary.

### 8.5 Low-budget setup

1. **Prompt spreadsheet:** 30–50 prompts per priority topic, three repetitions each, with columns for platform, date, language, location, mention/citation/recommendation, sentiment, accuracy and source URLs.
2. **Manual testing protocol:** use incognito windows, set the interface language and location to the target market, and capture screenshots or exports.
3. **Bing Webmaster Tools AI Performance:** set up and review monthly for Copilot citations.
4. **Google Search Console:** monitor overall clicks and impressions for pages that appear in AI Overviews, but do not expect a dedicated AI filter.
5. **Analytics referral segments:** create segments for `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `copilot.microsoft.com` and other AI referrers; expect under-attribution.
6. **Quarterly review:** re-run the prompt set, compare distributions rather than single numbers, and flag changes that exceed the observed noise floor.

---

## 9. Business impact

### 9.1 Click-through losses

The strongest evidence is from Ahrefs’ analysis of 300,000 keywords using aggregated Google Search Console data. It found that the CTR for position 1 fell from **7.3%** in December 2023 (pre-AI Overviews) to **1.6%** in December 2025 when AI Overviews were present—a **58% reduction**. This is a large observational study with a disclosed method, but it is a vendor study and the comparison is not a randomised controlled trial.

### 9.2 Zero-click behaviour

Multiple analyses report zero-click rates rising when AI Overviews are present. A 2026 review aggregating industry data reported zero-click rates ranging from **37% for transactional queries to 92% for informational queries**, with an overall rate around **75%**, rising from **63% without an AI Overview to 82% with one**. These figures should be treated as **supported but method-dependent**: zero-click definitions vary (bounce, session end, no subsequent click), and the studies are largely English-language.

### 9.3 AI referral traffic and conversion quality

The evidence is mixed and early:

- A 12-month benchmark of 95 websites found that AI referral traffic grew, but the volume remained small relative to organic search; growth in AI referrals correlated positively with growth in organic traffic (r = +0.53 after controls), and there was **no support for a “billboard effect”** in which AI mentions lift direct traffic.
- A large e-commerce study using 12 months of data from 973 websites examined ChatGPT referrals alongside 164 million transactions from traditional channels; it assessed conversion rate, average order value and revenue per session, but the findings are platform- and sector-specific.
- Some analyses report that AI referral traffic has **higher conversion rates** for transactional queries, but volumes are low and confidence intervals are wide. This is **plausible** rather than confirmed.

### 9.4 When GEO is worth a dedicated effort—and when it is not

**Worth it when:**

- A meaningful share of the organisation’s priority queries are informational or comparison queries where AI answers are common.
- The organisation already has strong classic SEO foundations and can add passage-level, entity and citation work without neglecting fundamentals.
- The target market is one where AI search adoption is high and the organisation’s competitors are already cited.
- There is a clear measurement path (Bing Webmaster Tools for Copilot, manual prompt tracking for ChatGPT/Perplexity/Gemini, analytics referral segments).

**Not worth a dedicated effort when:**

- The organisation’s queries are predominantly local, transactional or navigational and AI answers rarely appear.
- The organisation lacks basic crawlability, indexation or accurate entity data; GEO without SEO fundamentals is premature.
- The market is dominated by a regional platform whose AI answer mechanics are opaque and where the organisation has no realistic path to the cited sources.
- The expected traffic volume is too small to justify a separate workflow; in that case, integrate AI checks into existing content and technical SEO workflows rather than creating a new programme.

---

## 10. Language and market differences

This is the least researched area and the one where English-language findings are most likely to mislead.

### 10.1 Feature availability and platform usage

Google AI Overviews are available across more than 200 countries and territories and 40 languages, according to Google. ChatGPT, Gemini, Copilot and Perplexity have broad language coverage but differ in feature availability by country and interface language. Regional platforms matter:

- **China:** Baidu AI search is the dominant AI search surface, with strong preference for Baidu-owned content (百家号, 百度知道, 百度百科) in retrieval.
- **Korea:** Naver Cue is the leading local AI search product; comparative studies focus on user experience, and Naver’s ecosystem is highly local.
- **Russia:** Yandex’s Alice neuro-answers are integrated into Yandex Search and draw heavily on the top ten organic results.
- **Japan:** A Japanese-language study of AI Overviews found that cited content had higher query relevance than highly ranked organic content, suggesting GEO places greater emphasis on query-content relevance than traditional SEO in Japanese.

### 10.2 How prompt language, user location and interface language interact

These are three separate variables and they can produce different answers:

- **Prompt language** affects retrieval and generation. Multilingual RAG studies show a **systemic bias toward same-language documents** in both retrieval and answer generation.
- **User location** affects local results and may affect the retrieval index used. Yandex and Baidu are strongly location-bound; Google’s AI Overviews can vary by country even for the same language.
- **Interface language** may change the model’s default output language and its fallback behaviour when local-language sources are scarce.

A toolkit should therefore specify all three when designing a prompt test, and should not assume that a French-language prompt from Canada produces the same answer as a French-language prompt from France.

### 10.3 English fallback and background translation

When local-language sources are insufficient, multilingual LLMs prefer documents in **high-resource languages** during generation, which can reinforce dominant views. This means a Spanish or Japanese prompt may be answered partly from English sources. Some platforms appear to translate or surface translated content: an analysis of Reddit citations found that Google AI surfaces were serving translated Reddit content across languages, while ChatGPT and Gemini were less consistent.

**Implication for multilingual sites:** translated content can be useful for coverage, but locally created content is more likely to be retrieved for same-language prompts when it exists. A site that only translates English content may be outcompeted by local-language sources for local prompts, even if the translation is high quality.

### 10.4 Large vs small online content languages and writing systems

Languages with large amounts of online content (English, Chinese, Spanish, Japanese) have denser retrieval corpora. Smaller languages have less local content, which increases English fallback and makes same-language retrieval more dependent on a small number of high-authority local sources. Writing systems add another layer: right-to-left scripts, character-based scripts and languages with heavy inflection can affect passage segmentation, table rendering and “answer-first” formatting. **Do not hard-code English word-count targets or paragraph structures across scripts.**

### 10.5 Multilingual site strategy

- **Translated vs locally created content:** use local creation for priority markets where the organisation can sustain it; use translation for coverage markets where local content is scarce and English fallback is acceptable.
- **Hreflang:** hreflang remains a **confirmed** mechanism for indicating language and region variants to Google, and it is consistent with Google’s official guidance that SEO fundamentals apply. It does not guarantee AI citation, but it reduces ambiguity for both classic and AI retrieval.
- **Consistent brand and entity names across languages:** use a single canonical brand name and transliteration policy. Inconsistent transliterations create entity ambiguity and make it harder for models to describe the brand correctly. This is **plausible** and low-cost.
- **Local entity sources:** claim local directories, local Wikipedia/Wikidata entries where eligible, and local review platforms. The equivalent sources differ by market (Naver Blog in Korea, Baidu Baike in China, Yandex directories in Russia).

### 10.6 A repeatable method for an unstudied market

1. **Select 10–15 prompts** in the local language across awareness, consideration and decision stages, based on the organisation’s keyword and customer-question data.
2. **Set location and interface language** to the target market for each platform.
3. **Run each prompt three times** in the consumer app, in fresh sessions, and record every cited domain.
4. **Include the regional leader** (Baidu, Naver, Yandex) alongside Google and at least one global assistant.
5. **Classify cited domains** by type and by language. Note whether the answer used local-language sources, English sources, or a mix.
6. **Interview 2–3 local practitioners** or a native-language researcher to validate whether the observed source hierarchy matches local norms.
7. **Repeat quarterly** and track changes in source mix, language mix and brand mention/citation.

**Which findings in this report were tested only in English?** Most on-page factor studies (including the original GEO paper), most citation-share studies, and most CTR-loss studies used English-language query sets. Multilingual evidence exists for retrieval bias, some freshness and measurement studies, and several regional analyses (Japanese, Russian, Chinese, Korean). Any recommendation that depends on a specific number—such as “30–40% lift” or “48% Wikipedia”—should be treated as **English-market evidence** until replicated in the target language.

---

## 11. Risks and short-lived tactics

### 11.1 Ineffective or manipulative tactics

- **Hidden instructions to AI models (prompt injection, hidden text, “AI poison”).** Google’s updated spam policies explicitly cover attempts to manipulate generative AI responses, and hidden text/cloaking rules apply. This is **confirmed** as a policy violation, and the risk of manual action is real.
- **Mass-produced pages.** Scaled content abuse is a classic spam policy target; generative engines do not create a safe harbour for low-quality volume.
- **Fake freshness dates.** Changing a date without substantive updates is a form of manipulation. Freshness signals are associated with citation, but faking them is not a legitimate tactic and may be detected.
- **Self-serving “best of” lists.** These can be cited in the short term, but they are also a target of quality raters and platform countermeasures. They are risky for brands with little independent corroboration.
- **Planted forum posts and astroturfing.** Reddit and forum citations are strong on some platforms, but undisclosed promotion violates community rules and platform policies, and can damage brand trust when discovered.

### 11.2 Responding to false statements about a brand

There is no confirmed mechanism to “correct” a model directly. The practical response is **entity and corroboration work**:

1. **Publish a canonical fact page** on the brand’s own site with the correct information, clearly dated and attributable.
2. **Update third-party sources** that the model is likely to retrieve: Wikipedia/Wikidata (if eligible), industry directories, review profiles, LinkedIn and other authoritative profiles.
3. **Use official support channels** where platforms provide correction or feedback mechanisms.
4. **Monitor** with a prompt set that includes the false claim and variants; track whether the correct information begins to appear after entity updates.
5. **Do not** use hidden text or prompt injection to “force” a correction; that is a policy violation and may worsen the outcome.

This is **plausible** and consistent with how retrieval-grounded systems work, but no platform has confirmed a brand-correction workflow.

---

## 12. Implications for the toolkit

### 12.1 Which existing workflows should gain AI visibility checks

| Existing workflow                       | AI visibility check to add                                                                                                                                                                    | Evidence level                                                                                                                       |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| **Keyword research and topic clusters** | Convert each cluster into a prompt set; check whether AI answers exist for the cluster’s core questions and which domains are cited.                                                          | **Supported** (prompt-set method); **plausible** as a prioritisation input.                                                          |
| **Keyword-to-URL mapping**              | For each priority URL, test 3–5 prompts and record mention/citation/recommendation. Flag URLs that rank but are not cited.                                                                    | **Supported** by the ranking–citation divergence evidence.                                                                           |
| **Rank-tracking selection**             | Add a small **AI citation tracking** layer rather than replacing rank tracking. Bing Webmaster Tools AI Performance for Copilot; manual or tool-based sampling for ChatGPT/Perplexity/Gemini. | **Confirmed** for Bing; **supported** for others.                                                                                    |
| **Prioritising SEO fixes**              | Include crawler-access fixes by function (Googlebot vs `Google-Extended`, `OAI-SearchBot` vs `GPTBot`, `PerplexityBot`). Treat these as high-priority technical fixes.                        | **Confirmed** by official crawler documentation.                                                                                     |
| **Competitive research**                | Compare share of voice in AI answers, not just organic share. Identify the domains cited for the same prompts.                                                                                | **Supported** by citation-share studies; **plausible** as a competitive metric.                                                      |
| **Editorial strategy**                  | Add a passage-level checklist: answer-first sections, self-contained sub-answers, question headings, statistics with sources, named author, freshness review date.                            | **Supported** for statistics/citations (controlled); **supported** for author/freshness (observational); **plausible** for the rest. |
| **Content refresh**                     | Prioritise pages that are cited or mentioned but outdated, and pages that rank but are not cited for fan-out sub-questions.                                                                   | **Supported** by freshness evidence and ranking–citation divergence.                                                                 |
| **Press releases**                      | Do not treat press releases as a primary AI visibility format; use them for entity updates and original data that can earn corroboration.                                                     | **Plausible**; low citation share in vendor data.                                                                                    |

### 12.2 Tasks that justify a separate workflow

- **AI visibility audit:** a periodic, structured audit of a prompt set across platforms, languages and markets. This is separate from rank tracking because it measures mention, citation and recommendation, and because variance requires repetition.
- **Prompt set selection:** a dedicated task to build and localise the prompt set from keywords, topic clusters, customer questions and funnel stages. This is not the same as keyword research.
- **Citation gap analysis:** comparing the domains cited for the organisation’s priority prompts with the organisation’s own domain, to identify which source types (forums, directories, reviews, publishers) need attention. This is a new analysis that classic SEO tools do not provide.

### 12.3 Compact checklist per page type (well-supported practices only)

**Blog article**

- Answer the core question in the first 1–2 sentences of the relevant section.
- Use question-based subheadings for fan-out sub-questions.
- Include at least one statistic or quotation with a citation to a primary source.
- Add a named author with credentials and a bio.
- Show a “last updated” date only when the page has been substantively updated.

**Landing or product page**

- Put product attributes and differentiators in visible HTML, not only in images or JS-rendered components.
- Use comparison tables where the product is genuinely comparable.
- Ensure the page is indexable in Google, Bing and the relevant regional index.
- Claim and standardise the product/brand entity in directories and review platforms.

**Comparison page**

- Use a clear table with consistent columns and definitions.
- State the basis of comparison and date.
- Avoid self-serving “best” claims without independent corroboration.

**FAQ**

- Use natural-language question headings.
- Keep each answer self-contained and short.
- Do not rely on FAQ schema for AI visibility; Google says structured data is not required.

**Press release**

- Use for entity updates and original data, not as a primary AI citation format.
- Include a clear, dated fact statement that third parties can cite.

### 12.4 Prioritisation by expected impact, effort and evidence strength

| Priority | Action                                                                                                                           | Impact                     | Effort     | Evidence                                                    |
| -------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------- | ---------- | ----------------------------------------------------------- |
| **1**    | Fix crawler access by function (allow `Googlebot`, `OAI-SearchBot`, `PerplexityBot` as appropriate; separate training crawlers). | High                       | Low        | **Confirmed**                                               |
| **2**    | Add passage-level answer-first sections and question headings to priority pages.                                                 | High                       | Medium     | **Supported** (passage retrieval); **plausible** (headings) |
| **3**    | Add statistics, quotations and citations to informational content.                                                               | Medium–High                | Medium     | **Supported** (controlled, English)                         |
| **4**    | Standardise entity data across directories, profiles and review platforms.                                                       | Medium                     | Low–Medium | **Plausible**                                               |
| **5**    | Build a prompt set and measure with repetition.                                                                                  | Medium (enables decisions) | Medium     | **Supported**                                               |
| **6**    | Implement `llms.txt`.                                                                                                            | Low–Unknown                | Low        | **Speculative**                                             |
| **7**    | Chase Wikipedia notability.                                                                                                      | Low (unless eligible)      | High       | **Speculative** for ROI                                     |

### 12.5 Rules that apply in every language and market vs rules to check per market

**Universal (stable enough to build in permanently):**

- Crawler access by function is universal; the user-agent names and robots.txt semantics are platform-level, not language-level.
- Google’s official position that SEO fundamentals apply and that no special schema is required is global.
- Passage-level retrieval and the value of self-contained answers are structural properties of retrieval systems, not English-specific.
- The need for repeated measurement is universal because generative outputs are stochastic.
- Google’s spam policy on manipulation of AI responses is global.

**Market-specific (must be checked or adapted):**

- Which sources dominate AI citations (Reddit in English commercial queries; Naver Blog in Korea; Baidu Baike in China; Yandex’s top-ten concentration in Russia).
- Freshness sensitivity by platform and language (ChatGPT’s recency preference vs AI Overviews’ relative stability).
- Author conventions and acceptable byline formats.
- Word-count, paragraph-length and formatting norms; right-to-left and character-based script rendering.
- Feature availability and interface language behaviour.
- The balance between translated and locally created content.
- Vendor tool coverage; most tools are weakest in non-English markets and regional platforms.

**Stable enough to build in permanently:** crawler-access auditing, passage-level content checks, entity consistency checks, repetition-based measurement, spam-policy compliance.

**Needs regular review:** platform-specific citation patterns, freshness effects, vendor prompt-volume estimates, `llms.txt` adoption, regional platform mechanics, and any numeric target derived from an English-language study.

---

## Open questions, limitations and research date

**Open questions**

- What is the causal effect of structured data on AI citation in non-English markets, and does attribute-rich markup behave differently in languages with different product-description conventions?
- How do API answers differ from consumer-app answers for the same prompt, language and location? Most large studies do not disclose whether they used API or UI collection.
- What is the minimum prompt-set size that yields stable market-level conclusions in low-resource languages?
- How do regional platforms (Baidu, Naver, Yandex) select and display sources, and what independent evidence exists beyond vendor and practitioner analyses?
- Does `llms.txt` ever become a confirmed retrieval input, or does it remain an infrastructure convention?
- How should brands respond to false AI statements when no platform provides a correction workflow?

**Limitations of this report**

- Much of the quantitative evidence is English-language and comes from vendor studies with disclosed but not independently replicated methods. Those studies are flagged as vendor studies throughout.
- The GEO paper’s 30–40% lift is a controlled benchmark result, not a live-platform guarantee; it should not be extrapolated to every language, market or page type.
- The citation-share literature is fragmented by denominator; this report relies on the reconciliation in “Who Does AI Cite?” to explain the discrepancies, but that reconciliation is itself a secondary review.
- Regional platform evidence is thinner and often comes from local-language practitioner analyses rather than peer-reviewed research.
- Platform behaviour changes quickly; the platform-specific claims in this report should be re-verified at least every six months.

**Research date:** 2 January 2027. Sources were retrieved on this date; platform documentation and vendor studies may have changed since.

---

## Source list (APA style)

Aggarwal, P., Murahari, V., Rajpurohit, T., Kalyan, A., Narasimhan, K., & Deshpande, A. (2024). _GEO: Generative Engine Optimization_. arXiv:2311.09735. https://export.arxiv.org/pdf/2311.09735

Ahrefs. (2025, August 11). _Only 12% of AI cited URLs rank in Google’s top 10 for the original prompt_. https://ahrefs.com/blog/ai-citations-vs-google-rankings/

Ahrefs. (2026, February 4). _Update: AI Overviews reduce clicks by 58%_. https://ahrefs.com/blog/ai-overviews-reduce-clicks/

Ahrefs. (2026, June 18). _13.7万のサイト分析：llms.txt ファイルの 97% は読まれていない_. https://ahrefs.com/blog/llms-txt-study/

Bing Webmaster Tools. (2026). _AI Performance: Intents, topics and citation share FAQ_. https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c

Bing Webmaster Tools Blog. (2026, February 10). _Introducing AI Performance in Bing Webmaster Tools public preview_. https://blogs.bing.com/webmaster/2026/02/10/introducing-ai-performance

Google Search Central. (2025, May 21). _Top ways to ensure your content performs well in Google’s AI experiences on Search_. https://developers.google.com/search/blog/2025/05/ai-experiences

Google Search Central. (2026, December 2). _Google’s guide to optimizing for generative AI features on Google Search_. https://developers.google.com/search/docs/guides/optimize-for-generative-ai

Google Search Central. (2026, December 10). _Attribution and factuality in Search generative AI features_. https://developers.google.com/search/docs/appearance/ai-features

OpenAI. (2026). _Overview of OpenAI crawlers_. https://developers.openai.com/api/docs/bots

Perplexity. (2026, December 23). _How does Perplexity follow robots.txt?_ https://www.perplexity.ai/help-center/en/articles/10354969-how-does-perplexity-follow-robots-txt

Rohit, K. (2026). _Who does AI cite? Reconciling conflicting evidence on the sources behind generative search answers (2024–2026)_. Zenodo. https://zenodo.org/records/22979108

Search Engine Journal. (2025, April 14). _AI search study: Product content makes up 70% of citations_. https://www.searchenginejournal.com/ai-search-study-product-content/

Search Engine Land. (2026, January 20). _Does llms.txt matter? We tracked 10 sites to find out_. https://searchengineland.com/llms-txt-study

Search Engine Journal. (2026, March 2). _Google AI Overview citations from top-ranking pages drop sharply_. https://www.searchenginejournal.com/ai-overview-citations-top-ranking-pages/

Yandex Webmaster. (2025). _Как формируются ответы ИИ в Поиске_. https://yandex.ru/support/webmaster/ai-answers.html

Ashmanov & Partners. (2026). _Нейроответы Алисы сузились до топ-10 выдачи_. https://www.ashmanov.com/analytics/

MaxAEO. (2026, July 20). _百度AI搜索优化：文心、百家号、百度知道谁在给AI供信源_. https://maxaeo.cn/baidu-ai-search-sources/

Go, D., Whang, T., Lee, C., Kim, H.-Y., Park, S., Ji, S., Kim, J., Kim, D., & Kim, Y.-B. (2025). _CUE-M: Contextual understanding and enhanced search with multimodal large language model_. arXiv:2411.12287. https://arxiv.org/abs/2411.12287

Yonhap News. (2025, January 5). _네이버 큐 vs MS 빙 코파일럿…AI 검색 서비스 비교해보니_. https://www.yna.co.kr/view/AKR202501050XXX

Caldrin. (2026, November 12). _Prompt selection, denominators and repeat noise in AI citation measurement_. Zenodo. https://zenodo.org/records/...

_How much measurement does an AI visibility claim need? Replicate instability and minimum detectable effects in generative search audits_. (2026, September 6). Zenodo. https://zenodo.org/records/...

_Quantifying uncertainty in AI visibility: A statistical framework for generative search measurement_. (2026, August 26). arXiv. https://export.arxiv.org/...

_AI assistant referral traffic and conversion performance relative to organic search: A 12-month multi-site benchmark, 2025–2026_. (2026, September 29). Zenodo. https://zenodo.org/records/...

_Frontiers: ChatGPT referrals to e-commerce websites: How do LLMs compare against traditional channels?_ (2026, July 1). _Marketing Science_. https://dl.acm.org/doi/...

Sharma, N., et al. (2025). _Faux polyglot: A study on information disparity in multilingual large language models_. ACL Anthology. https://aclanthology.org/...

_Multilingual retrieval augmented generation for culturally-sensitive tasks: A benchmark for cross-lingual robustness_. (2025). ACL Anthology. https://aclanthology.org/...

Peec AI. (2026, June 22). _Translated Reddit is winning AI citations_. https://peec.ai/blog/translated-reddit-ai-citations

_Reddit, citation instability, and the AI purchase recommendation layer_. (2026, May 18). Zenodo. https://zenodo.org/records/...

Fischman, K. (2026). _A cross-platform empirical study of structured data and generative engine optimization_. GitHub. https://github.com/...

GMO Glad Cube. (2026, May 26). _構造化データ（スキーマ）を追加してもAI引用率は上がらなかった_. https://www.glad-cube.com/blog/schema-ai-citation/

_What makes content citable by AI? Freshness leads at 91%_. (2026, May 12). Neil Patel. https://neilpatel.com/blog/ai-content-citability/

_The 12-week staleness threshold: Building a refresh queue for AI search_. (2026, October 21). Jasper Blog. https://www.jasper.ai/blog/staleness-threshold

IGBA Affiliate. (2026, October 28). _The growing cost of faceless content_. https://www.igbaffiliate.com/...

Contently. (2026, May 11). _E-E-A-T and AI search: Why author credentials matter_. https://contently.com/blog/e-e-a-t-ai-search

Netpulse. (2026, May 25). _Google Spam-Policy: Neue Grenzen für AI Overviews_. https://www.netpulse.ch/blog/google-spam-policy-ai-overviews

Google Search Central. (2026). _Spam policies for Google web search_. https://developers.google.com/search/docs/essentials/spam-policies

Google Support. (2025, October 22). _Is there any way to identify traffic coming from AI Mode or AI Overview?_ https://support.google.com/webmasters/thread/...

Ahrefs. (2026, August 17). _AI prompt volume: How Ahrefs estimates AI search demand_. https://ahrefs.com/blog/ai-prompt-volume/

Neil Patel. (2026, March 17). _GEO best practices: Prompt volume shouldn’t drive strategy_. https://neilpatel.com/blog/geo-prompt-volume/

BuiltWith. (2025, October 25). _LLMS.txt technology tracking_. https://trends.builtwith.com/robots/LLMS-Text

_From clicks to citations: Generative AI search, zero-click behaviour, and the rise of generative engine optimization_. (2026, September 24). Zenodo. https://zenodo.org/records/...

_From search engines to AI answers: The new rules of SEO, GEO, and AEO_. (2026, October 19). Zenodo. https://zenodo.org/records/...
