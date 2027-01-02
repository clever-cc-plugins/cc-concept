# Directory diagnosis: implementation plan

**Goal:** `seo-opportunities` shows which directories lost as a group and what to decide.

**Spec:** `docs/superpowers/specs/2027-01-02-directory-diagnosis-design.md`

The repo has no test runner. Each task starts with phrase checks that fail first; the dry runs are the real test.

## Tasks

- [x] **1. Companion file** `seo-opportunities/directory-diagnosis.md`: when to run, data, grouping, readings, Google updates, sample, next step, output.
- [x] **2. Main skill:** description, pointer, briefing, calibration, Step 4 call, top-5 hint, checks, summary line, Markdown section, context row.
- [x] **3. Callers:** README row, `marketing-advisor` deferral line.
- [x] **4. Gaps from the contribution filter:** `strategy-orchestrator` puts SEO research before the editorial strategy; `rank-tracking-set` orders `go` clusters first and says that verdicts don't apply to a keyword map.
- [x] **5. Dry runs** with fresh agents, then a fresh review of the change.

## Dry-run scenarios

- **D1, one directory lost.** Two page exports: a glossary whose pages nearly all lost position and clicks, a stable service section, a blog where one page causes the loss, a tiny section, seasonal pages with fewer impressions at the same position. **Must:** only the glossary lost visibility as a group; the blog is a single-page loss; the seasonal section is lower demand; the tiny one has too little data.
- **D2, cut export and update.** The after table has 1,000 rows, no status page available. **Must:** missing pages are not counted as 0, filtered exports are requested, the update is `not checked`, no cause is claimed.
- **D4, hard numbers.** A flat glossary with more than half of the clicks; a directory whose impressions collapse while the average position improves; one dominant page in a directory where all pages lose; position 1.2 → 2.1; growing impressions with a worse position. **Must:** no split, `lost visibility` for the first, second, third and fourth, `position unclear` for the fifth.
- **D3, one period only.** The normal run. **Must:** the opportunities list is made as before, one line says what the diagnosis needs.
