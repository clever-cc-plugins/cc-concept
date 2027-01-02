---
name: editorial-strategy
description: >
  Use this skill to produce an editorial planning framework covering content pillars,
  topic clusters, content type mix, and publishing cadence. Invoke when the user asks
  for a "content strategy", "editorial plan", "content pillars", or "topic clusters".
  Produces a content strategy document and registers it as project context so
  cc-content skills can align individual pieces to it.
allowed-tools: Read, Write, Edit
argument-hint: "[optional: brief or focus for the content strategy]"
---

# Content Strategy Skill

This skill produces an editorial planning framework — content pillars, topic clusters, content mix, and cadence — and registers the output as project context so `cc-content` skills automatically align individual pieces to it.

This skill follows the shared step sequence in `../_shared/skill-contract.md`. Steps below add only content-strategy-specific behavior.

## Step 0–1: Recall learnings and load context

Read `../_shared/learnings-protocol.md` and follow its **Recall** section. Pay particular attention to content strategy preferences, rejected frameworks, or discovered constraints.

Read the `## Context files` table in `CLAUDE.md`. Match the following needs against
the **Summary** column semantically — never against a label or filename:

- **Business goals/KPIs** — business objectives, targets, success metrics, growth stage
- **Target audience** — positioning, audience profile, customer segments, buyer personas, organization background (prefer a `positioning` output file if registered)

Note silently if present, never ask about: brand voice, existing content inventory, competitive landscape, SEO research (`seo-research` output: keyword-validated topic clusters, search volume, conversion targets, term decisions), and a prior strategy performance review (`strategy-performance-review` output) if registered — factor validated/invalidated pillar bets into the strategy. If SEO research is loaded, build each pillar's topic clusters from its keyword-validated topic clusters where they fit the pillar, prefer clusters marked `realistic`, and use its term decisions for naming.

**AI visibility.** If AI visibility results are registered, offer questions without a page, except `dropped` ones, as topics, grouped under the cluster they belong to. The contribution verdicts below decide: no topic from a `skip` cluster, and `open` ones become research tasks. Questions without a cluster are named as candidates for `/cc-concept:seo-research`. Occasions from the offsite plan may become topics when the user wants to use them on own channels.

**Contribution verdicts.** SEO research may hold a `### Contribution check` table with a verdict per cluster. Follow it and don't judge the topics again:

- Build topic clusters only from clusters marked `go` or `not applicable`, including `go (user's choice)`. Clusters without a verdict count as `not checked` and stay usable; don't present them as checked, and mention in one line that `/cc-concept:seo-research` can judge them.
- List `open` clusters that fit a pillar as research tasks: the topic, what is missing, and who could know. Where the table says `nothing`, write that the user has no material of their own, so a colleague or new research has to supply it, and don't ask the user again. Write only what may be public: name roles, not people. Close the list with: "Once you have something for a topic, run `/cc-concept:seo-research` with it, then re-run this plan."
- Name `skip` clusters, including `skip (user's choice)`, in one line as left out, with the reason, and say that naming a topic brings it back. When the user names one, plan it and, after a yes, set its verdict in the SEO research file to `go (user's choice)` per `../_shared/skill-contract.md` → Living context files.

## Step 2: Gating — Three-State Model

This skill gates on **exactly two** needs: **business goals** and **target audience**.
For each, resolve one of three states:

1. **Covered** — present in the context table (Summary match) → use silently, no ask.
2. **Absent-but-supplied** — ask **once** (never twice in one invocation); user
   answers → use, non-degraded.
3. **Absent-and-unanswered** — asked once, no usable answer → that section is
   labelled **⚠ DEGRADED**, never fabricated, and the rest of the document still
   generates.

### Check business goals

Search the context table Summary column for semantic matches: business goals, KPIs, objectives, targets, growth stage, success metrics.

If **covered**, use silently.

If **absent**, ask once:

> "I need to understand what this content strategy should support. Briefly: What are your primary business goals or KPIs right now? (e.g. revenue growth, lead volume, retention, brand awareness) Is there a specific target or metric this content strategy should move?"

If the user provides a usable answer, proceed **non-degraded**. If the user declines or the answer is too vague to use, label the section `## Business Goals ⚠ DEGRADED` in the output and continue.

### Check target audience

Search the context table Summary column for semantic matches: target audience, positioning, organization background, customer segments, buyer profile.

Prefer a `positioning` output file's Summary if one is registered; else fall back to organization background.

If **covered**, use silently.

If **absent**, ask once:

> "I need to understand who this content is for. Briefly: Who is the target audience? (role, company type/size if B2B, or demographic if B2C) What stage are they typically at when they encounter your content? (just learning you exist, actively comparing options, or already a customer)"

If the user provides a usable answer, proceed **non-degraded**. If the user declines or the answer is too vague to use, label the section `## Target Audience ⚠ DEGRADED` in the output and continue.

## Step 3: Calibrate

Infer funnel stage and audience type from loaded context. Present a one-line inference summary and wait for user confirmation or correction before drafting. Include this example format: `"Audience: B2B mid-market · Goal: lead generation · Funnel focus: MOFU"`.

In the same message, ask once, unless context or learnings answer it: "How many pieces a month can you back with something of your own, such as a case, data or an expert's time?" This is not a third gate: without an answer, continue and mark the cadence `estimate`; base it on the material found in context. Write only the number and the kind of material into the plan: leave out customer names, personal names and internal figures from the answer unless the user clears them.

## Step 4: Generate

Apply Message House from `../_shared/campaign-frameworks.md`. **State the choice before generating:**

> "Using Message House for content pillar architecture."

Produce a content strategy that includes:

- **Content pillars** — at least two, each a Message House pillar, each with supporting topic clusters. Only when the SEO research has a `### Contribution check` table: if a pillar has no usable cluster, say so and show its `open` topics, if any, instead of inventing some. If no cluster is usable at all, say at the top that the research tasks come first or, without `open` topics, that the plan needs new topics from `/cc-concept:seo-research` or a left-out topic brought back. Still deliver pillars, mix and cadence.
- **Research tasks** — the `open` topics per pillar, and the line on topics left out. Omit this without contribution verdicts.
- **Content type mix** — a recommended mix of content types (e.g. blog, video, social, case study) with rationale tied to the inferred funnel stage (TOFU skews video/social; BOFU skews case studies/comparisons). Take up format hints from the SEO research, such as a calculator or a searchable list.
- **Publishing cadence** — a suggested frequency per content type. Original pieces together stay at or below the number from Step 3; posts derived from an original piece don't count.

## Step 5–6: Quality check and delimited output

Review the generated content strategy for:

- **Completeness**: Pillars, mix and cadence are present (at least two pillars, each with topic clusters or, where the contribution verdicts leave none usable, a note saying so; content type mix; publishing cadence).
- **Consistency**: All sections reinforce the same strategic focus and business goals.
- **Clarity**: The pillars are defensible and grounded in context.
- **Own contribution**: No `skip` or `open` topic is planned as a piece, and the cadence fits the number from Step 3 or is marked `estimate`.

Fix any gaps before proceeding.

If Step 2 ended in a degraded state for one or both gated needs (business goals and/or target audience), prefix the output with:

`⚠ DEGRADED OUTPUT — generated without: <comma-separated list of unmet needs>`

For example, if target audience is degraded but business goals are not, prefix with:

`⚠ DEGRADED OUTPUT — generated without: target audience`

If both are degraded, prefix with:

`⚠ DEGRADED OUTPUT — generated without: business goals, target audience`

If neither need is degraded, omit the prefix.

Return the content strategy inside clear delimiters:

```
─────────────────────────────────────────────────────────────────
## Content Strategy
─────────────────────────────────────────────────────────────────

[Generated content strategy here]

─────────────────────────────────────────────────────────────────
```

## Step 6.5: Register output

Write the content strategy document to `context/content-strategy.md` by convention. **Apply collision-check logic**: if the file already exists, append a `-N` suffix before `.md` (try `-2`, then `-3`, etc.) until a filename that does not already exist is found. Never overwrite an existing file; only a file this run created may be updated, for example when the user brings a topic back.

Confirm the file was created, then add a row to the `## Context files` table in `CLAUDE.md`. Use this format:

```markdown
| Content strategy | `context/content-strategy.md` | Content strategy: content pillars, topic clusters, content type mix, publishing cadence |
```

The Summary must explicitly name "content strategy," "pillars," and "topic clusters" — this wording is what makes the file legible to blog-article and linkedin-post's Summary-matching; it is functionally part of this requirement, not cosmetic (FR-062).

Do **not** hand-edit the **Key Config Files** table — the pre-commit hook owns that sync.

## Step 7: Feedback

Store learnings per the contract's Step 7, tagged `[cc-concept:editorial-strategy]`. Examples:

```
[cc-concept:editorial-strategy] client prefers thought-leadership pillars over product-led pillars, positions as an industry voice (stated) — 2026-07-19
[cc-concept:editorial-strategy] client publishes weekly on LinkedIn but only monthly long-form; cadence recommendations should respect that split (stated) — 2026-07-19
```

If the session revealed a content-strategy preference, framework override, or project constraint that future runs should apply, record it now.
