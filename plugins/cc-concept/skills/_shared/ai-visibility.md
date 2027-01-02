---
checked: 2027-01-02
review_by: 2027-07-02
---

# AI Visibility — Shared Reference

What is known about being named, cited and recommended in AI answers, and what isn't. Skills refer to this file instead of restating it. If today is later than `review_by`, say once, in one line, that the platform facts below may be outdated.

**Terms.** "AI visibility" is the term for users. GEO, AEO, LLMO and sometimes AIO mean the same field; "AIO" is also short for AI Overviews, so don't use it.

**Basis.** AI visibility builds on search visibility. A page that can't be crawled and indexed can't be cited, and every rule in `seo-tooling.md` and the keyword map stays valid.

## What the evidence supports

"Reports" names the files `docs/research/research-results-geo-aio-by-<name>.md` in the cc-concept repository. Nearly all studies cover English-language answers; say so when a market uses another language.

| Topic                      | Rule                                                                                                                                                                   | Strength                                                                        | Reports                   |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------- |
| Access                     | The page is reachable for the platform's search bot and indexed. Core facts are in the HTML, not only in JavaScript                                                    | Confirmed by platform documentation for eligibility                             | claude, copilot, deepseek |
| Matching the question      | The title fits a real question, and a passage answers it directly and completely. Its place on the page matters little                                                 | Supported by one large study (English)                                          | claude, elicit            |
| Third-party sources        | AI answers draw heavily on pages that aren't the brand's own. For little-known brands, a cited third-party page that names the brand goes along with far more mentions | Supported, mostly English. That earning such a page causes mentions is untested | claude, elicit, gemini    |
| Backlinks                  | Weaker link to AI mentions than being named. Welcome by-product, never the goal                                                                                        | Plausible (correlation)                                                         | claude, deepseek, gemini  |
| Own data, figures, sources | Use them where they are true and useful. No promised uplift: "30–40 %" comes from a lab test with an old model                                                         | Plausible                                                                       | claude, elicit            |
| Press releases             | Rarely cited themselves. Their value is the coverage they lead to                                                                                                      | Plausible                                                                       | claude, copilot           |
| Well-known brands          | Models name them without any source. Small brands can't catch up through page changes alone                                                                            | Supported                                                                       | claude, elicit            |
| One single check           | Says little: answers to the same question differ from run to run                                                                                                       | Confirmed across studies                                                        | claude, copilot, deepseek |
| Correlation                | Well-known brands have more of everything. Never present a correlation as a lever                                                                                      | —                                                                               | all                       |

## Platform facts

| Fact                                                                                                                                                                                                                                                            | Source                                                                       | Checked    |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------- |
| Search Console's generative AI performance report covers AI Overviews and AI Mode: clicks, impressions and CTR by page, country, device and date, with an export. It has no queries and leaves out the Gemini app                                               | https://support.google.com/webmasters/answer/16984139                        | 2027-01-02 |
| Search Console's Insights report shows groups of searches that led to appearances in AI Overviews and AI Mode, and an impression share per group                                                                                                                | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide | 2027-01-02 |
| Google: no special files, markup or writing style are needed for its AI features; Search ignores `llms.txt`; content needn't be split into small pieces; seeking inauthentic mentions doesn't help as much as it seems                                          | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide | 2027-01-02 |
| Google: a page must be indexed and eligible for a snippet to appear in its AI features. Content in JavaScript can be processed if it isn't blocked                                                                                                              | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide | 2027-01-02 |
| Bing's AI Performance report covers Copilot, AI summaries in Bing and some partners: citations per page and grounding queries, as a sample, exportable as CSV or Excel. Grounding queries are grouped phrases, not what users typed. It doesn't explain changes | https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c                 | 2027-01-02 |
| Bing suggests clear headings, tables and FAQ-style content for AI answers. Independent studies found no effect for FAQ blocks                                                                                                                                   | https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c                 | 2027-01-02 |

## Bots by purpose

Blocking a search bot can cost visibility. Blocking a training bot is a business decision with no documented effect on search answers. Explain the difference and let the user decide; never recommend "allow all AI bots" or "block all AI bots".

| Bot or setting                                            | Operator   | Purpose        | Effect of blocking                                                                                            | Source                                                                                                                          | Checked    |
| --------------------------------------------------------- | ---------- | -------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `Googlebot`                                               | Google     | `search`       | The site can't appear in Google Search or its AI features                                                     | https://developers.google.com/search/docs/fundamentals/gen-ai-controls                                                          | 2027-01-02 |
| Search generative AI control (Search Console setting)     | Google     | `search`       | The site's links and content are left out of AI Overviews and AI Mode; normal search stays                    | https://developers.google.com/search/docs/fundamentals/gen-ai-controls                                                          | 2027-01-02 |
| `nosnippet`, `max-snippet`, `data-nosnippet`              | Google     | `search`       | Less or no text is used for snippets and AI features. Check for them when a page is never cited               | https://developers.google.com/search/docs/fundamentals/gen-ai-controls                                                          | 2027-01-02 |
| `Google-Extended`                                         | Google     | `training`     | No training of, and no sources for, products such as the Gemini app. AI Overviews and AI Mode aren't affected | https://developers.google.com/search/docs/fundamentals/gen-ai-controls                                                          | 2027-01-02 |
| `bingbot`                                                 | Microsoft  | `search`       | The site can't be indexed by Bing, which AI Performance requires                                              | https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0                                                      | 2027-01-02 |
| `OAI-SearchBot`                                           | OpenAI     | `search`       | Not shown in ChatGPT search answers, except as a plain link                                                   | https://developers.openai.com/api/docs/bots                                                                                     | 2027-01-02 |
| `GPTBot`                                                  | OpenAI     | `training`     | Content shouldn't be used for training; independent of `OAI-SearchBot`                                        | https://developers.openai.com/api/docs/bots                                                                                     | 2027-01-02 |
| `ChatGPT-User`                                            | OpenAI     | `user request` | robots.txt may not apply; not relevant for appearing in search                                                | https://developers.openai.com/api/docs/bots                                                                                     | 2027-01-02 |
| `Claude-SearchBot`                                        | Anthropic  | `search`       | Not indexed for Claude's search; may reduce visibility                                                        | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler | 2027-01-02 |
| `ClaudeBot`                                               | Anthropic  | `training`     | Future content is left out of training data                                                                   | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler | 2027-01-02 |
| `Claude-User`                                             | Anthropic  | `user request` | Pages can't be opened when a user asks about them; may reduce visibility                                      | https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler | 2027-01-02 |
| `PerplexityBot`                                           | Perplexity | `search`       | May be missing from Perplexity's results; isn't used for training                                             | https://docs.perplexity.ai/docs/resources/perplexity-crawlers                                                                   | 2027-01-02 |
| `Perplexity-User`                                         | Perplexity | `user request` | Pages may not be opened for a user's question                                                                 | https://docs.perplexity.ai/docs/resources/perplexity-crawlers                                                                   | 2027-01-02 |
| Regional bots (e.g. Naver's Yeti, Baiduspider, YandexBot) | various    | `search`       | Names and effects are `unverified`: look them up on the operator's own site before advising                   | unverified                                                                                                                      | —          |

A firewall or content delivery network can block bots that robots.txt allows. That can't be seen from outside; ask the web team for the settings or logs.

## Not recommended

For AI visibility, don't recommend these. They may have other good uses.

- **FAQ blocks and summary boxes only for AI systems:** no effect found in the largest study. An FAQ that answers real questions is fine.
- **Special schema markup:** Google says none is needed, and a test on 1,885 pages found next to nothing. Keep schema for rich results.
- **Author boxes for AI systems:** the reports disagree. Name authors because readers want to know who is speaking.
- **`llms.txt`:** ignored by Google Search, and hardly requested elsewhere.
- **Fixed word counts for answers:** no evidence, and word counts don't carry over between languages.
- **An "AI rank" or a visibility score:** lists in answers change from run to run.

Never suggest these, even on request; say why they backfire: bought or planted mentions, undisclosed promotion in communities, fake or steered reviews, self-written "best of" lists posing as independent, mass-produced pages per question, hidden instructions to AI models. Platforms treat them as manipulation, and they cost trust when they come out.
