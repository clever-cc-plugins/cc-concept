# Contribution filter for topic clusters: design

_Approved 2027-01-02. Follows the own-contribution check in cc-content (clever-cc-plugins/cc-content#33)._

## Why

`seo-research` ranks clusters by volume, realism and strategic relevance. It never asks whether the organization has anything of its own to say. `editorial-strategy` then plans those topics at a cadence nobody checked against the available material. The result is a plan full of interchangeable articles, which cost effort and lose search visibility. The filter keeps such topics out of the plan before anyone writes them.

## Goals

- Every informational cluster gets a verdict: `go`, `open` or `skip`, with a reason.
- Topics marked `skip` stay visible in the research but don't enter the plan, the opportunities list or the tracking set. One word from the user brings them back.
- The cadence follows the amount of real material, not a habit.

## Non-goals and anti-goals

- Keywords for product, service and contact pages: there the offer is the contribution.
- No new CSV columns, no new context file, no change to `keyword-map`. `editorial-strategy` doesn't judge topics itself when no SEO research exists.
- Never guess a contribution. Never let high volume overrule `skip`.
- No question per cluster: one table, one question.

## Approaches considered

- **Judge in `seo-research`, read elsewhere (chosen):** one place for the rules; the other skills only read the verdict. One exception: when the user brings a `skip` topic back in `editorial-strategy`, that skill writes their decision into the research file (section 2).
- **Shared reference used by all skills:** every skill could judge, so verdicts could differ between files.
- **Judge in `editorial-strategy`:** too late; the opportunities list would still recommend the topics.

On topics that fail: **sort out with a reason (chosen)** over **only rank lower**, where high volume would pull them back in.

## Design

### 1. `seo-research`: contribution check

A new Step 4d runs after 4a or 4b and before Step 5, not in a run that only compares term variants. It covers clusters whose intent is mainly informational; the others get the verdict `not applicable`.

| Column              | Values                                                                                                                                                     |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fit                 | `core`: the offer helps with the problem behind the question. `adjacent`: same audience, but the offer doesn't address it. `none`: neither                 |
| Own contribution    | One line with its source, `open`, or `nothing` (the user said so)                                                                                          |
| Short answer enough | `yes` or `no`. With SERP analysis: whether an AI answer or featured snippet settles the question. Otherwise judged from the question and marked `estimate` |
| Verdict             | see below                                                                                                                                                  |

A contribution is own data, first-hand experience, a position with a reason, an own tool or method, or a named expert's statement. General claims such as "years of experience" don't count.

**Asking.** Fill in what the loaded context supports, with its source. Show the whole table in one message, and ask the user to correct it and to add in a few words what only they can say per topic. Blank rows stay `open`. There is no second round.

**Verdict, first match wins:**

1. Fit `none` → `skip`
2. A contribution is named → `go`
3. `nothing`, and a short answer is enough → `skip`
4. Everything else → `open`

The verdict carries its reason in a column of its own. A `skip` that rests on an estimate says so. If the user names a contribution for a topic with fit `none`, it stays `skip`, and the skill says so and that the user can overrule it. An `open` topic the user has nothing for is recorded as such, and the user isn't asked again. What the user says counts as a source ("the user, YYYY-MM-DD").

The user can overrule any verdict; it is then written as `go (user's choice)` or `skip (user's choice)`, and later runs keep it.

**Confidential material.** `seo-research.md` is usually committed. Write contributions without customer names, personal names or internal figures ("leak searches logged in 2026", not the numbers), unless the user clears them. The user sees this version before the file is written, and withheld details are stored nowhere else.

**Tool instead of text.** If searchers want to calculate, compare or look something up, add a format hint: a calculator, a comparison tool or a searchable list.

**Output.** A table `### Contribution check` after the cluster table, keyed by market and pillar topic. Clusters are listed by verdict (`go`, `open`, `not applicable`, `skip`, `not checked`), within a verdict by fit (`core`, `adjacent`, `none`), then by the existing score. Summary line: how many per verdict.

**Older files** without the table count as `not checked` for every cluster, and so does any cluster without a row, and the other skills treat them as before. Partial re-runs carry verdicts over unchanged. A cluster that was renamed, merged or split so that it answers a different question is judged anew; the verdict of a removed cluster goes with it.

### 2. `editorial-strategy`

- Builds topic clusters only from `go`, `not applicable` and `not checked` clusters. Names `skip` clusters in one line as left out, with the way to bring them back. When the user names one, it plans the topic and, after a yes, sets the verdict to `go (user's choice)` in the SEO research file, by the rules for living context files.
- Lists `open` clusters that fit a pillar as research tasks: the topic, what is missing, and who could know.
- If a pillar has no usable cluster, it says so and shows its `open` topics instead of inventing some. If no cluster is usable at all, it says that the plan needs the research tasks first, and still delivers pillars, mix and cadence.
- Step 3 asks once, in the same message as the calibration: "How many pieces a month can you back with something of your own, such as a case, data or an expert's time?" The cadence for original pieces stays at or below that number. Posts derived from an original piece don't count. Without an answer the cadence is marked `estimate`. This is not a third gate.
- Format hints from the research enter the content type mix.

### 3. `seo-opportunities` and `rank-tracking-set`

- `content-gap`: `skip` clusters produce no row; they appear in the skip list under "sorted out, per SEO research" with count and examples. For `open` clusters the action starts with "collect an own contribution first".
- On re-runs, an existing `proposed` content-gap row whose cluster is now `skip` stays in the file per the re-run rules, but takes no place in the top 5. A row the team already decided on (`approved` or `changed`) keeps its place, and the conflict is reported.
- `rank-tracking-set`, when it draws on `seo-research.md` instead of a map, leaves `skip` clusters out of the `opportunity` group. Keywords the site already ranks for stay in `protective`.

### User's choice and later contributions

All consumers treat `go (user's choice)` as `go` and `skip (user's choice)` as `skip`. A contribution that turns up later goes in through a verdict update in `seo-research`, without new keyword research. `content-gap` rows are keyed by market, type and pillar topic, because they have no URL. Rows from older files are matched to their cluster once and get the pillar topic, so nothing is added twice.

### Connection to cc-content

None is coded. `blog-article` reads registered context files before it asks for a contribution, so it finds the line in `seo-research.md` by itself.
