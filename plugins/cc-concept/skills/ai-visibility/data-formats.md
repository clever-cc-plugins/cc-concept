# AI Visibility — Data Formats

Both files follow the CSV format in `../_shared/seo-tooling.md` → Data imports, for writing and for reading back. Headers stay exactly as shown, in this order.

## Question set

`context/ai-visibility-questions.csv`, one row per question and market:

```
question_id,market,question,stage,kind,cluster,target_url,page_status,source,decision,note
```

| Column        | Content                                                                                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `question_id` | Market plus a running number, e.g. `pt-BR-07`. Never changed, never reused                                                                                                            |
| `market`      | Per `../_shared/seo-tooling.md` → Markets. Each language of a country is its own market: `de-CH`, `fr-CH`                                                                             |
| `question`    | The wording as a person would type or say it, in the market's language                                                                                                                |
| `stage`       | `learn`, `compare` or `decide`                                                                                                                                                        |
| `kind`        | `unbranded`, or `branded` when the question names the organization or its products                                                                                                    |
| `cluster`     | Pillar topic from `seo-research.md`, else empty                                                                                                                                       |
| `target_url`  | The one page that should answer the question; several questions may share a page. Empty if there is none or it isn't known; `page_status` says which                                  |
| `page_status` | `answers`, `partial`, `no page` or `not checked`                                                                                                                                      |
| `source`      | Where the question comes from, e.g. `People Also Ask`, `support`, `sales`, `Search Console Insights`, `Bing grounding query`, `derived from cluster`. No names of people or customers |
| `decision`    | `proposed`, `approved`, `changed` or `dropped`                                                                                                                                        |
| `note`        | Free text                                                                                                                                                                             |

**Decisions.** In rows marked `approved` or `changed`, later runs never touch `question`, `stage`, `kind`, `target_url` or `note`; they may refresh `cluster`, `page_status` and `source`. With `dropped`, the row stays in the file so its ID can't be reused; it is no longer checked and no longer counts as a question of its page. Rows a user added without an ID get the next free one.

## Checks

`context/ai-visibility-checks.csv`, one row per round, question and platform. A new round adds rows; older rows are never overwritten. Rows prepared for a check by hand hold `not checked` until the results are filled in.

```
round,question_id,market,question,platform,checked_on,method,runs,with_answer,mentioned,cited,recommended,wrong_statements,mention_share,competitors,cited_urls,note
```

| Column             | Content                                                                                              |
| ------------------ | ---------------------------------------------------------------------------------------------------- |
| `round`            | Running number of the round: 1, 2, 3. A round checked by hand may take several days                  |
| `question_id`      | From the question set                                                                                |
| `market`           | As in the question set                                                                               |
| `question`         | The wording as it was asked in this round                                                            |
| `platform`         | Platform and surface, e.g. `ChatGPT app`, `Google AI Mode`, `Perplexity web`                         |
| `checked_on`       | YYYY-MM-DD; for a period, its last day                                                               |
| `method`           | `by hand`, or the tool's name. An API is noted as such: its answers can differ from the app          |
| `runs`             | How often the question was asked                                                                     |
| `with_answer`      | In how many runs the platform gave an AI answer                                                      |
| `mentioned`        | In how many answers the organization is named                                                        |
| `cited`            | In how many answers a page of the organization is linked: its domain or a subdomain, after redirects |
| `recommended`      | In how many answers it is suggested as an option, not just named                                     |
| `wrong_statements` | Number of different wrong statements about the organization; each is described in `note`             |
| `mention_share`    | `mentioned` ÷ `with_answer` in whole percent, or the share a tool delivers                           |
| `competitors`      | Names found in the answers, separated by `\|`                                                        |
| `cited_urls`       | Cited pages of others, competitors' own included, separated by `\|`, at most 10                      |
| `note`             | Doubtful hits, wrong statements, answers in another language                                         |

Missing values follow `../_shared/seo-tooling.md` → Provenance: `no data` when the tool or the answer gave nothing, `not checked` when nobody looked. With `with_answer` = 0, `mention_share` is `no data`. When a tool delivers only a share, the counts are `no data`.
