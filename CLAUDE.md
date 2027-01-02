# cc-concept

Marketing-strategy skills for Claude Code — positioning, competitive analysis, SEO and keyword planning, go-to-market planning, and campaign concepting. Distributed as a plugin via the clever-cc-plugins marketplace. Sits upstream of `cc-content`: cc-concept sets the strategic frame, cc-content produces the pieces that execute it.

## Key Config Files

| File                                                             | Purpose                                                                                                                                              |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.claude/format-markdown.sh`                                     | PostToolUse hook: formats Markdown files with prettier after edits                                                                                   |
| `.claude/guard-secret-files.sh`                                  | PreToolUse hook: blocks reads/edits/writes of secret .env files                                                                                      |
| `.claude/learnings.md`                                           | Logged corrections and stated preferences, reviewed by learnings-promotion and config audits                                                         |
| `.claude/settings.json`                                          | Permissions, hooks, environment variables                                                                                                            |
| `.githooks/pre-commit`                                           | CLAUDE.md table sync, then secret scanning (gitleaks)                                                                                                |
| `.github/workflows/claude-code-review.yml`                       | Reviews PRs from trusted authors: Claude reads files only, a separate job posts the comment                                                          |
| `.github/workflows/claude.yml`                                   | Responds to `@claude` mentions in issues and PRs                                                                                                     |
| `.github/workflows/release.yml`                                  | Calls the shared plugin-release workflow on push to main                                                                                             |
| `.gitignore`                                                     | Git ignore patterns                                                                                                                                  |
| `CLAUDE.md`                                                      | Project instructions, loaded every message                                                                                                           |
| `plugins/cc-concept/.claude-plugin/plugin.json`                  | Plugin manifest                                                                                                                                      |
| `plugins/cc-concept/skills/ai-visibility/SKILL.md`               | Skill: Check whether AI answers name and cite the organization, find causes, plan own-page fixes and real mentions elsewhere                         |
| `plugins/cc-concept/skills/audience-personas/SKILL.md`           | Skill: Develop audience personas or ICPs via interview or synthesis from customer data                                                               |
| `plugins/cc-concept/skills/campaign-concept/SKILL.md`            | Skill: Build a campaign concept with upfront success metrics and hand it off to cc-content as brief.md                                               |
| `plugins/cc-concept/skills/channel-advisor/SKILL.md`             | Skill: Recommend a RACE-sequenced channel mix for a goal, audience, and budget                                                                       |
| `plugins/cc-concept/skills/competitive-research/SKILL.md`        | Skill: Run a standalone competitive audit covering messaging, positioning, SWOT, and market gaps                                                     |
| `plugins/cc-concept/skills/editorial-strategy/SKILL.md`          | Skill: Produce a content strategy (pillars, topic clusters, mix, cadence) and register it as context                                                 |
| `plugins/cc-concept/skills/gtm-plan/SKILL.md`                    | Skill: Structure a go-to-market launch plan with upfront success metrics and an optional brief.md by-product                                         |
| `plugins/cc-concept/skills/keyword-map/SKILL.md`                 | Skill: Map one primary keyword per URL and market into a reviewable CSV, flag cannibalization, plan relaunch redirects                               |
| `plugins/cc-concept/skills/learnings-promotion/SKILL.md`         | Skill: Review .claude/learnings.md, promote, keep or retire cc-concept entries by source and relevance                                               |
| `plugins/cc-concept/skills/marketing-advisor/SKILL.md`           | Skill: Open-ended strategic advisor with cross-skill deferral and per-turn save-prompt                                                               |
| `plugins/cc-concept/skills/positioning/SKILL.md`                 | Positioning skill: generates brand positioning from a selected framework; delegates to competitive-research if needed                                |
| `plugins/cc-concept/skills/rank-tracking-set/SKILL.md`           | Skill: Select a budgeted rank-tracking keyword set with reasons; export it and optionally add it to a connected tracker                              |
| `plugins/cc-concept/skills/seo-opportunities/SKILL.md`           | Skill: Rank SEO fixes from Search Console data into a top 5 and skip list; title/meta suggestions; before/after                                      |
| `plugins/cc-concept/skills/seo-research/SKILL.md`                | Skill: Build keyword-validated topic clusters with any connected SEO tool or interview fallback; compare keyword variants                            |
| `plugins/cc-concept/skills/strategy-onboarding/SKILL.md`         | Onboarding skill: registers context files and collects gated needs                                                                                   |
| `plugins/cc-concept/skills/strategy-orchestrator/SKILL.md`       | Skill: Match a business goal to an engagement type and sequence the right subset/order of cc-concept and cc-content skills; save and resume the plan |
| `plugins/cc-concept/skills/strategy-performance-review/SKILL.md` | Skill: Extract concept bets, verdict them against performance data, recommend re-runs                                                                |
| `scripts/sync-config-table.sh`                                   | Keeps the Key Config Files table in sync on each commit                                                                                              |

## Context files

<!-- cc-config: context-toc-registered -->

Files the cc-concept and cc-content skills create in consumer projects (this plugin repo has no `context/` directory of its own). Register new context files by running `/register-context` or by adding them manually to this table.

| Label                     | Path                                    | Summary                                                                                                                        |
| ------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Organization background   | `context/organization-background.md`    | Mission, market position, business model, constraints — gates all downstream skill work                                        |
| Audience personas         | `context/audience-personas.md`          | Buyer personas or ICPs from `audience-personas`; gates positioning, campaign, content                                          |
| Competitive landscape     | `context/competitive-landscape.md`      | Competitor audit and market gaps from `competitive-research`; gates positioning                                                |
| Brand positioning         | `context/positioning.md`                | Positioning statement and narrative from `positioning`; gates all downstream                                                   |
| SEO & topic research      | `context/seo-research.md`               | Keyword-validated topic clusters from `seo-research`; feeds content strategy                                                   |
| Keyword map               | `context/seo-keyword-map.md` + `.csv`   | Primary keyword per URL and market, redirects, cannibalization flags from `keyword-map`                                        |
| Rank tracking set         | `context/seo-tracking-set.md` + `.csv`  | Budgeted tracked keywords with reasons and review cadence from `rank-tracking-set`                                             |
| SEO opportunities         | `context/seo-opportunities.md` + `.csv` | Ranked fix list (striking distance, CTR gaps, audit by traffic), title/meta suggestions, before/after from `seo-opportunities` |
| AI visibility             | `context/ai-visibility.md` + 2 `.csv`   | Questions per page, how AI answers name the organization, causes, offsite plan for real mentions from `ai-visibility`          |
| Content strategy          | `context/content-strategy.md`           | Editorial framework, pillars, cadence from `editorial-strategy`; gates cc-content                                              |
| Strategy plan             | `context/strategy-plan-<slug>.md`       | Saved step sequence and progress per goal from `strategy-orchestrator`; holds no strategy results                              |
| Campaign brief / GTM plan | `context/brief.md` / `context/gtm.md`   | Campaign concept or launch plan from `campaign-concept` or `gtm-plan`                                                          |

## Tests

Run `node --test tests/ai-visibility/ai-visibility.test.mjs` from the repo root (Node 18+, no dependencies) after editing `ai-visibility`, `_shared/ai-visibility.md`, `_shared/seo-tooling.md`, or the lines about AI visibility in other skills. When the behavior changes, re-run the affected dry-run scenarios in `tests/ai-visibility/README.md`.

## Don't

- Don't commit secrets or credentials to git
- Don't use `--force` flags — fix the underlying issue instead

## Learnings

When the user corrects a mistake or points out a recurring issue, record a one-line summary in `.claude/learnings.md` by `plugins/cc-concept/skills/_shared/learnings-protocol.md`: add a source marker, and replace a contradicted entry instead of appending a second one.

## Compaction

When compacting, preserve the list of modified files, test status, and open TODOs.

<!-- cc-config: last-optimize-run: 2026-12-05 06d6783e4c2bfaf9ac8bcf6a16705273d4b05cb3 -->
