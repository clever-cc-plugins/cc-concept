---
name: ai-visibility
description: >
  Use this skill to find out whether AI assistants and AI search name, cite and recommend an organization, why not, and what to do about it: it builds a question set per market, checks AI answers by tool or by hand, finds causes, and plans next steps for own pages and for real mentions elsewhere (trade media, associations, reviews, press work). Invoke when the user asks for "AI visibility", "GEO", "AEO", "LLMO" or "AIO", "does ChatGPT recommend us", "are we in AI Overviews", "why do AI answers only name our competitors", "which questions should our pages answer", "what ChatGPT says about us is wrong", or "how do we get mentioned in AI answers". Works in any language and market, with any connected AI visibility tool or none. Do NOT use it for keyword research (seo-research), for rankings and clicks in normal search results (seo-opportunities), or to write the texts themselves (cc-content).
allowed-tools: Read, Write, Edit, Bash(python3:*), WebFetch, WebSearch
argument-hint: "[optional: market, or one part: questions, check, offsite plan, re-check]"
---

# AI Visibility Skill

This skill shows where an organization is missing from AI answers and turns every gap into a next step: on an own page, or with a third party. It is a diagnosis that can be repeated, not monitoring.

Adapts `../_shared/skill-contract.md`'s 8-step sequence. What is proven, what isn't, and what must never be suggested is in `../_shared/ai-visibility.md`: read it before Step 3. Markets, tools, provenance, paid actions and CSV rules follow `../_shared/seo-tooling.md`.

## Files

- **`context/ai-visibility.md`** — the findings, next steps and offsite plan; a living context file per `../_shared/skill-contract.md` → Living context files.
- **`context/ai-visibility-questions.csv`** and **`context/ai-visibility-checks.csv`** — the data. Columns, allowed values and locking: `data-formats.md`.

Answers the user pastes or saves stay out of these files, apart from the values in the checks file. Names of customers and private persons go into none of them.

## Parts

The user can ask for one part; the rest is skipped and older results carry over:

- **Questions only:** Steps 0–3, 7–9.
- **Offsite plan only:** Steps 0–2, the markets from Step 3, then 6–9.
- **Re-check or import of results:** Steps 0–2, then 4–9 with the existing question set.

## Step 0: Recall learnings

Read `../_shared/learnings-protocol.md` and follow its **Recall** section. Pay particular attention to markets, platforms, name spellings, the way of checking, and sources or occasions the user ruled out.

## Step 1: Load context and detect tooling

Read the `## Context files` table in `CLAUDE.md`. Match these needs against the **Summary** column semantically, and note silently what's present:

- **Organization background** — what it offers, for whom, where, facts that can be checked
- **Earlier AI visibility results** — `ai-visibility.md` and its CSVs
- **SEO research** — topic clusters with verdicts, collected questions, own contributions
- **Keyword map** — pages, primary keywords, planned pages
- **Audience, competitive landscape, positioning** — who asks, who else is named
- **Search Console or Bing Webmaster Tools exports**, AI reports included

**Tooling.** This skill uses these capabilities, all optional: AI visibility, Domain metrics, SERP analysis. Detect them per `../_shared/seo-tooling.md` → Detection. Without an AI visibility tool, say once that answers can be checked by hand.

## Step 2: Briefing check — gated needs

This skill gates on **one** need: **organization background**. If it's missing, ask once: "What does your organization offer, for whom, and where? A few sentences or your website are enough." Without an answer, stop with one sentence: without it, nobody can tell right from wrong statements.

## Step 3: Calibrate and build the question set

**Calibrate.** Ask only what Steps 0–2 don't answer, in one message, with a proposal for each:

- **Markets.** Reuse them from `seo-research.md` or the keyword map.
- **Platforms.** Two per market, the ones the audience most likely uses, with a short reason. Consider regional platforms where they matter (e.g. Naver in South Korea, Baidu in China, Yandex in Russia). Leave out platforms that aren't available in the market.
- **Names.** Organization and product names with their spellings, former names, and other companies with the same name.
- **Competitors.** Up to five per market.
- **Way of checking.** By tool, by hand, or not now (see Step 4).

**Collect questions.** Real wording first: the `### Questions` list in `seo-research.md`, People Also Ask, support and sales questions, Search Console's search groups, Bing's grounding queries. Then derive the rest from clusters, personas and the offer, and mark them as derived. Prompt volumes from tools only help with the order and are marked `estimate`.

**Choose.** 12 questions per market, unless the user wants more: 9 unbranded, spread over `learn`, `compare` and `decide`, and 3 branded about facts people ask for (price, availability, suitability). Branded questions only test whether statements are right.

- Write each question in the market's own language, the way people there ask. Never translate another market's set.
- Clusters with the verdict `skip` get no question.
- Each question has one page that should answer it, if there is one. Judge `page_status` from the page's text; without access it is `not checked`.

**Questions add to the keyword rules; they don't replace them.** A page keeps its one primary keyword and may answer several questions. For a question without a page, check in this order: can an existing page cover it, is it a topic for `/cc-concept:seo-research` with its contribution check, or does it need a planned row in `/cc-concept:keyword-map`? Never create one page per question.

Show the set as a table per market and get a yes before anything is checked. Rows the user confirms become `approved`, edited ones `changed`.

## Step 4: Check

Follow `checking.md` → By tool, By hand or No check, as agreed in Step 3. For a check by hand, name the number of answers before the user starts, and stop after handing over the rows and the instructions; the run continues when the results come back. Save the question set first, so the user can return in another session.

Count per `checking.md` → Counting, and add the results as a new round to the checks file. Import Search Console's and Bing's AI reports as evidence for own pages only, per `../_shared/seo-tooling.md` → Data imports.

## Step 5: Findings and next steps

1. **Status** per question and platform, per `checking.md` → Status.
2. **Causes**, per `checking.md` → Causes. Without checked answers, name the possible obstacles on own pages instead.
3. **Comparison** with an earlier round, if there is one, per `checking.md` → Re-check.
4. **Top 5 next steps** across own pages and offsite, at most five, each with who does it and why. Access problems come first, then wrong statements, then questions close to a purchase or another conversion goal. Don't fill the list up.

## Step 6: Offsite plan

Build or update the plan per `offsite-plan.md`: first the sources that count in this market, then the occasions, then the match between them. Put what the user has to supply or decide into one message: market knowledge, missing occasions, clearance of confidential details.

The first step of the plan is one source with one occasion that is ready, or nearly ready. Without an occasion, it is the work that creates one.

## Step 7: Internal quality check

**Non-negotiables** (all must pass; fix and re-check):

- Both CSVs have the headers from `data-formats.md`; locked columns are unchanged; no older check row was changed.
- Every question is in its market's language, and every ID is unique.
- Nothing missing is shown as 0, and every check row names its round, platform, date and method.
- Shares are shown with their counts, and nothing is called a rank or a score.
- Nothing from `../_shared/ai-visibility.md` → Not recommended is recommended, and no effect is promised.
- No names of customers or private persons appear in the files.

**Quality review** (improve where reasonable):

- The questions sound like real people, and they fit what the organization offers.
- Every next step says who does what, and why it comes first.

## Step 8: Delimited output

Show a summary in chat; the files are the deliverable. Leave out what this run didn't produce:

```
─────────────────────────────────────────────────────────────────
## AI Visibility — Summary
─────────────────────────────────────────────────────────────────

**Basis:** [markets] · [platforms] · [by tool / by hand / not checked] · round [n], [dates]
**Questions:** [n] per market, [n] without a page

| Market | Platform | Present | Unstable | Absent | No AI answer | Not checked |
| --- | --- | --- | --- | --- | --- | --- |

**What stands out:** [two or three sentences, with counts, e.g. "named in 2 of 6 answers about pricing"]
**Wrong statements:** [statement → what is right → where it seems to come from]

**Top 5 next steps**
1. [step] — [who] — [reason]
...

**Offsite plan:** [n] sources, [n] occasions; first: [source + occasion]
**Since the last round:** [clearly up / clearly down / no clear change / no verdict possible, per market and platform]
**Caveats:** [small sample, English-only evidence, pages that couldn't be read, ...]
**Next check:** [YYYY-MM-DD]

─────────────────────────────────────────────────────────────────
```

Add once: the labels describe these answers; they aren't a statistical statement.

## Step 9: Register output and log learnings

Write the files. `context/ai-visibility.md` has these sections: `## Setup`, `## Findings`, `## Next steps`, `## Offsite plan`, `## Caveats`, `## Next check`, `## Change log`. The change summary shown before writing lists new and changed questions, the new round, changed findings, and changed sources and occasions.

Suggest the next check in three months, or eight weeks after a larger change.

If the `## Context files` table in `CLAUDE.md` has no row for it yet, add one; never a second row:

```markdown
| AI visibility | `context/ai-visibility.md` | AI visibility: questions per page and market, how AI answers name and cite the organization, causes, next steps, offsite plan with sources and occasions for real mentions; data in `context/ai-visibility-questions.csv` and `context/ai-visibility-checks.csv` |
```

Do **not** hand-edit the **Key Config Files** table — the pre-commit hook owns that sync.

Store learnings per the contract's Step 7, tagged `[cc-concept:ai-visibility]`. Examples:

```
[cc-concept:ai-visibility] South Korean market: check Naver and ChatGPT, not Perplexity (stated) — 2027-01-02
[cc-concept:ai-visibility] brand name is also an ordinary word; count only hits with the product category next to it (stated) — 2027-01-02
```
