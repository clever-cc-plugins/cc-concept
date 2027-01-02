---
name: strategy-orchestrator
description: >
  Use this skill when the user states a broad marketing goal without naming a
  specific skill — "help us launch this product", "we need to grow our LinkedIn
  presence", "reposition us against this new competitor" — and needs to know which
  order of cc-concept and cc-content skills to run, not a single deliverable.
  Recommends and sequences skills; never invokes them automatically. Can save the
  plan and resume it later ("where were we?", "what's the next step?"). Defers to
  marketing-advisor for open-ended questions that aren't goal-shaped.
allowed-tools: Read, Write, Edit, Glob
argument-hint: "[the business goal, in the user's own words]"
---

# Engagement-Type Orchestrator Skill

This skill matches a stated business goal to one of six engagement types, audits which parts of the marketing value chain are already covered, and produces a numbered sequencing plan — recommending the specific `cc-concept` and `cc-content` skills to run, in order, to reach that goal without redundant re-work.

**Key principle:** Different engagement types need different subsets of the value chain. A product launch requires all stages; an always-on content program skips formal GTM planning; a crisis response trades depth for speed. This skill's job is to map the goal to its required stages, then recommend only the skills that close the gaps.

**Critical distinction:** This skill _recommends_ skills by their namespaced invocation (e.g. `/cc-concept:audience-personas`, `/cc-content:linkedin-post`); it never invokes them directly. The user runs each named skill themselves, one at a time, in the suggested sequence.

---

## Step 0: Recall learnings

Read `../_shared/learnings-protocol.md` and follow its **Recall** section. Pay particular attention to prior engagement-type preferences, market-specific overrides, or goal clarifications.

---

## Step 1: Look for a saved plan

Look for `context/strategy-plan-*.md`, both in the `## Context files` table and on disk (a plan may be unregistered). Compare the stated goal with each plan's `# Strategy plan:` title by meaning, not wording; if unsure whether it's the same goal, ask before starting a second plan.

- **A saved plan matches the goal**, or no goal was given and there is exactly one plan: resume it. Take the goal, engagement type, steps and declined steps from the file, don't ask for them again, and continue with **Resuming a saved plan** below.
- **No goal was given and there are several plans:** list their goals and ask which one to resume, or whether this is a new goal.
- **No plan matches:** this is a new goal. Continue with Step 2.

### Resuming a saved plan

1. Run Step 3 to see which artifacts exist now.
2. Recheck each `covered` step against the skip test in Step 6, and set it back to `pending` if its artifact is gone or no longer passes. Then update each `pending` step:
   - Mark it `done` if its output exists (registered, or at the skill's default path, such as `brief.md` in the project root). Don't apply the Step 6 skip test here: it decides whether earlier work covers a stage, not whether a step was run. If the output already existed when the plan was saved (its Note says `redo of`), mark it `done` only if the artifact's front-matter `updated` date is later than the one in the Note, otherwise ask.
   - Steps that register no file (drafting, `atomize`, reviews) can't be checked this way. Ask once, in a single question, which of them are done.
   - Never mark a step `done` without a matching artifact or the user's word.
3. If the goal or circumstances have changed, rerun Step 2 (the engagement type may have changed too) and Steps 4 to 6, and keep the `done` and `declined` statuses of steps that stay in the plan. Recheck each retained `covered` step against the skip test for the changed goal, and set it to `pending` if it fails.
4. Show the plan in the Step 7 format with a status per step, and name the next `pending` step.
5. If anything changed, show what changed and, after a yes, update the file per `../_shared/skill-contract.md` → Living context files.
6. If the plan has no row in the `## Context files` table, offer to add it as in Step 8. Then go to Step 9.

---

## Step 2: Classify the goal

Ask once to name the stated business goal. If `$ARGUMENTS` contains a goal, use it directly; otherwise ask:

> "What's your marketing goal? (E.g. 'launch a new product', 'grow our LinkedIn presence', 'reposition against a new competitor', or a goal you describe in your own words.)"

Parse the goal against the six engagement types defined in `docs/research/strategy-orchestrator.md` § _Taxonomy of Engagement Types_:

1. **Product launch (go-to-market)** — introducing a new product or feature to a market; the offer is new or new to this market
2. **Brand repositioning** — deliberately changing how the brand is perceived; usually triggered by strategy shift, merger, or brand outgrowth
3. **Always-on content / growth program** — continuous, open-ended content program with no fixed end date; systematic throughput
4. **Campaign-specific push** — single, high-intensity, time-bound burst around one idea or offer
5. **Market expansion** — taking an existing product into a new segment, geography, or vertical
6. **Crisis / reactive response** — rapid response to an unplanned external event; dominant constraint is time

If the goal maps to exactly one type, use it. If it reasonably maps to two or more equally, ask once to disambiguate:

> "Your goal could fit [Type A] or [Type B]. Which is closer: [brief description of Type A] or [brief description of Type B]?"

---

## Step 3: Load and audit the context table

Read the `## Context files` table in `CLAUDE.md` (if it exists). Match each row against the registered artifacts — look for:

- **Audience/personas** — context files labeled `audience`, `persona`, `ICP`, or `buyer profile`
- **Competitive landscape** — context files labeled `competitive`, `market audit`, `competitor`, or `SWOT`
- **Positioning** — context files labeled `positioning`, `brand positioning`, or `messaging`
- **Campaign/GTM planning** — context files labeled `campaign concept`, `brief.md`, `campaign plan`, `GTM plan`, or `go-to-market`
- **Content strategy** — context files labeled `content strategy`, `editorial plan`, `content pillars`, or `topic clusters`
- **SEO/keyword research** — context files labeled `SEO`, `keywords`, `topic clusters`, or `keyword research`
- **Site keyword architecture** — a keyword map (`seo-keyword-map.md`: primary keyword per URL, redirects)
- **Rank tracking** — a rank tracking set (`seo-tracking-set.md`)
- **SEO quick wins** — an opportunities list (`seo-opportunities.md`: striking-distance pages, CTR gaps, ranked top 5)
- **AI visibility** — findings on how AI answers name the organization (`ai-visibility.md`: questions, causes, offsite plan)
- **Brand voice** — context files whose Summary describes how texts sound (brand voice guide, tone of voice, writing style); judge by the Summary, since labels vary

A saved strategy plan (`strategy-plan-*.md`) satisfies **no** stage: it names every stage but contains none of their results.

The keyword-map, tracking-set, opportunities and AI visibility rows must not satisfy the **SEO/keyword research** stage, even though their labels mention keywords: they don't contain topic clusters.

For each artifact you find, note its Summary column (the one-line description) — that's what you'll cite in Step 7 when marking it "skip".

---

## Step 4: Determine required value-chain stages

Using the engagement type from Step 2, consult `docs/research/strategy-orchestrator.md` § _Stage-by-Stage Necessity Matrix_ (the table listing engagement types and which stages are Y/O/N). Identify which stages are **Y** (required) and **O** (optional but often valuable).

When the plan includes both, SEO research comes before the editorial strategy, because the strategy builds on its topics and verdicts.

Brand voice is not a stage in that matrix. Add it yourself: it is **required** whenever content production is required, and it comes after positioning, after editorial strategy and SEO research when the plan includes them, and before the first `cc-content` drafting skill, because every drafting skill loads the voice guide.

Site keyword architecture and Rank tracking are not stages in that matrix either. Add **Site keyword architecture** (`/cc-concept:keyword-map`) when the goal involves a new website, a relaunch or a site restructure, after SEO research when both are in the plan. Add **Rank tracking** (`/cc-concept:rank-tracking-set`) only when the user wants positions watched, after the keyword map. Add **SEO quick wins** (`/cc-concept:seo-opportunities`) when the goal is more organic traffic from an existing site that has search data, after the keyword map when both are in the plan. Add **AI visibility** (`/cc-concept:ai-visibility`) when the goal is to be named or recommended in AI answers, or when a reputation or awareness goal depends on what others write, after SEO research and the keyword map when they are in the plan, and before campaign or GTM planning that should use its offsite plan.

---

## Step 5: Map required stages to specific skills

For each **required** or **optional** stage, map it to the skill(s) that produce it:

| Value-chain stage             | Required skill(s)                                                                                                                     | Notes                                                                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Audience/insight research** | `/cc-concept:audience-personas`                                                                                                       | Produces `context/audience-personas.md`; gates many downstream skills                                                                                   |
| **Competitive research**      | `/cc-concept:competitive-research`                                                                                                    | Produces `context/competitive-landscape.md`; required for positioning and GTM                                                                           |
| **Positioning**               | `/cc-concept:positioning`                                                                                                             | Produces positioning statement and brand narrative; gates content strategy and campaign concept                                                         |
| **Campaign/GTM planning**     | `/cc-concept:gtm-plan` (for product launch, market expansion, brand reposition) or `/cc-concept:campaign-concept` (for campaign push) | GTM produces a phased launch plan; campaign-concept produces a brief for cc-content                                                                     |
| **SEO/keyword research**      | `/cc-concept:seo-research`                                                                                                            | Optional but often feeds content strategy; produces validated topic clusters                                                                            |
| **Content strategy**          | `/cc-concept:editorial-strategy`                                                                                                      | Produces editorial framework (pillars, topics, cadence); gates all cc-content creation skills                                                           |
| **Site keyword architecture** | `/cc-concept:keyword-map`                                                                                                             | Optional; required for relaunches and new sites. Maps one primary keyword per URL, plans redirects; runs after SEO research                             |
| **Rank tracking**             | `/cc-concept:rank-tracking-set`                                                                                                       | Optional; only when positions will be watched. Selects a budgeted tracking list; runs after the keyword map                                             |
| **SEO quick wins**            | `/cc-concept:seo-opportunities`                                                                                                       | Optional; existing sites with search data. Ranks fixes into a top 5 with a skip list; runs after the keyword map                                        |
| **AI visibility**             | `/cc-concept:ai-visibility`                                                                                                           | Optional; checks how AI answers name the organization and plans own-page fixes and real mentions elsewhere; runs after SEO research and the keyword map |
| **Brand voice**               | `/cc-content:brand-voice`                                                                                                             | Builds or refines the voice guide every drafting skill loads; reuses positioning and personas                                                           |
| **Content production**        | `/cc-content:linkedin-post`, `/cc-content:blog-article`, `/cc-content:long-tail-copy`, etc.                                           | Format-specific drafting skills; routed through `/cc-content:atomize` if multiple formats                                                               |
| **Distribution**              | `/cc-content:atomize` (if multiple formats) or format-specific skills                                                                 | Multi-format repurposing; keeps claims consistent across channels                                                                                       |
| **Measurement**               | `/cc-concept:strategy-performance-review` or `/cc-content:content-performance-review`                                                 | Strategic review (concept bets) vs. content-piece review (structural variants)                                                                          |

---

## Step 6: Check skip conditions

For each required stage, check whether an artifact from Step 3 passes the skip test. Per `docs/research/strategy-orchestrator.md` § _Skip-Signals_:

- **Audience research:** Skip if personas/ICPs exist, are <6–12 months old, built from primary research (not assumption), and sales/support describe the same customer.
- **Competitive research:** Skip if a teardown exists, is <6 months old, covers the _same_ market you're addressing, and the category is stable.
- **Positioning:** Skip if a positioning statement exists, was validated with customers (not just approved internally), and sales actually use its language.
- **Content strategy:** Skip if a documented content plan exists and the content needs still fit it; redo if the plan is outdated or pillar mix has drifted.
- **SEO/keyword research:** Skip if keyword-validated topic clusters already exist and are recent; consider a refresh if the market is shifting.
- **Site keyword architecture:** Skip if a keyword map exists, covers the current page structure, and most rows are `approved`; redo before a relaunch or a large structure change.
- **Rank tracking:** Skip if a tracking set exists and its next review date hasn't passed.
- **SEO quick wins:** Skip if `seo-opportunities.md` exists with a top 5 (a file with only a directory diagnosis doesn't count) and its next run date hasn't passed.
- **AI visibility:** Skip if `ai-visibility.md` holds findings (a question set alone doesn't count) and its next check date hasn't passed.
- **Brand voice:** Skip if a voice guide is registered for the language and text types the plan needs. For a brand repositioning, or when the positioning was just changed, recommend refining the existing guide instead of skipping it.

---

## Step 7: Generate the numbered execution plan

Output a delimited block (using triple backticks or a clear visual boundary) containing a numbered sequence. For each skill, include:

1. **Skill name** (namespaced invocation, e.g. `/cc-concept:audience-personas`)
2. **Why** (one-line rationale tied to the engagement type)
3. **Skip marker if applicable** (e.g., "SKIP — audience-personas.md already registered and <6 months old; sales confirms current usage")

If a required stage is missing and no skip test passed, name the skill unconditionally. `/cc-content:` skills need the `cc-content` plugin: if it is not installed (no `cc-content:` skills are available to you), keep them in the plan and add one line after it saying they require `cc-content`, installed with `/plugin install cc-content@clever-cc-plugins`.

Example:

```
Engagement type: Product launch
Goal: Launch a new software product to SMBs

1. /cc-concept:audience-personas — Required for new product: need to understand target SMB buyers, their pain points, and buying process. (Not skipped: no personas on file.)

2. /cc-concept:competitive-research — Required for new product: must know who SMBs see as alternatives and how to differentiate. (Not skipped: no competitive landscape on file.)

3. /cc-concept:positioning — Required for new product: new offer requires new or validated positioning. (Not skipped: no positioning document on file.)

4. /cc-concept:gtm-plan — Required for new product: structure launch phases, milestones, and go/no-go criteria. (Not skipped: no GTM plan on file.)

5. /cc-concept:seo-research — Optional for launch: validated topics for the editorial strategy, sorted by what the team can add itself; better organic discoverability after launch. (Recommended but not required.)

6. /cc-concept:editorial-strategy — Required for new product: define content pillars and cadence that support launch messaging. (Not skipped: no content strategy on file.)

7. /cc-content:brand-voice — Required before drafting: build the voice guide from the new positioning and personas, so every launch piece sounds the same. (Not skipped: no voice guide on file.)

8. /cc-content:linkedin-post — Required for new product: create launch-announcement posts for SMB audience and early adopters on LinkedIn.

9. /cc-content:blog-article — Required for new product: write thought leadership pieces explaining the product category and why SMBs should care.

10. /cc-content:atomize — Recommended: if you want to repurpose launch messaging across multiple channels (LinkedIn, email, blog) while keeping claims identical.

11. /cc-concept:strategy-performance-review — Recommended post-launch: once launch is live and first results are in, review whether GTM milestones held and positioning messaging resonated.
```

---

## Step 8: Offer to save the plan

Ask once:

> "Should I save this plan, so a later session can pick up where you left off? If so, are there optional steps you want to drop?"

If no, write nothing. If yes, write `context/strategy-plan-<slug>.md` (slug from the goal, e.g. `strategy-plan-smb-launch.md`) as a living context file per `../_shared/skill-contract.md` → Living context files. A different goal is a separate scope and gets its own slug (lowercase kebab-case: letters, digits and hyphens only). If that file already exists for a different goal, append `-2`, `-3` and so on. For a `pending` step whose output file already exists, write `redo of <file> dated YYYY-MM-DD` in its Note (`undated` if it has no date).

```markdown
---
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# Strategy plan: <goal in the user's words>

Engagement type: <type>

| #   | Step                          | Required | Status   | Note                          |
| --- | ----------------------------- | -------- | -------- | ----------------------------- |
| 1   | /cc-concept:audience-personas | yes      | covered  | audience-personas.md, current |
| 2   | /cc-concept:positioning       | yes      | pending  |                               |
| 3   | /cc-concept:gtm-plan          | yes      | done     |                               |
| 4   | /cc-concept:seo-research      | optional | declined | no organic goal               |

## Change log
```

Status is one of `pending`, `done`, `covered` (skipped because an existing artifact passed the skip test) or `declined` (the user dropped it).

If the `## Context files` table in `CLAUDE.md` has no row for this file, add one (create `CLAUDE.md` or the table if missing); never a second row for the same file:

```
| Strategy plan: <short goal> | `context/strategy-plan-<slug>.md` | Saved step sequence and progress for this goal; resume with `strategy-orchestrator`. Contains no research or strategy results |
```

---

## Step 9: Offer to save learnings

At the end, ask once:

> "Should I save any learnings from this sequence (e.g., 'we always need SEO research for SMB campaigns' or 'we already validate positioning with customers') to `.claude/learnings.md`?"

Record each learning per the protocol's **Writing** section, tagged `[cc-concept:strategy-orchestrator]`, then follow its **Confirming** section. Use source `stated` when the user names the learning in their own words, and `inferred` when they only accept one of the examples above or another suggestion you offered.

---

## Step 10: Close

Summarize the engagement type, required count, and next step:

> "Plan complete. You have [N] required steps and [M] optional/recommended steps still open; next is [skill]. Run them in order; each skill will ask for context if it's missing and offer to register outputs so downstream skills can discover them."

If no step is open any more, say that the plan is complete instead.

If the plan was saved, add that running `/cc-concept:strategy-orchestrator` again shows the progress and the next step.
