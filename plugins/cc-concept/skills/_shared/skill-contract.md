# cc-concept Skill Contract — Shared Reference

Every cc-concept skill follows the same step sequence. A SKILL.md **references this
file** rather than restating the sequence — this is the single source of truth, so
the steps cannot drift skill to skill. A skill documents only its own specifics:
what it gates on, what it generates, and where it writes.

## The sequence

0. **Recall learnings** (silent) — read `learnings-protocol.md` in this `_shared/` folder and follow its **Recall** section.
1. **Load context** — read the `## Context files` table in `CLAUDE.md`. Match needs
   against the **Summary** column semantically — never against a label or filename.
2. **Briefing check** — confirm the skill has the context it needs. Warn only on the
   _semantic absence_ of a required content-need, never on a missing label.
3. **Calibrate** — set depth and scope from the request and the context available.
4. **Generate** — produce the artifact against the relevant `_shared/` reference.
5. **Internal quality check** — self-review before showing anything, in two passes:
   1. **Non-negotiables** — the skill's fixed, binary requirements (completeness of
      required elements, required format shapes such as the Success Metrics bet
      line, minimum counts). All must pass; fix violations and re-check before
      moving on.
   2. **Quality review** — softer judgment calls (framework alignment, consistency,
      defensibility, clarity). Improve where reasonable, but these never block on
      their own the way a non-negotiable does.
6. **Delimited output** — return the artifact inside clear delimiters.
7. **Two-phase feedback** — read `learnings-protocol.md` in this `_shared/` folder and follow its **Writing** section: auto-store qualifying observations tagged `[cc-concept:<skill-name>]` (source `inferred` unless the user said it), then ask for feedback and record any correction with source `corrected`. Finish with the protocol's **Confirming** section. Ask before promoting anything heavier.

## Living context files

Some context files are refreshed over time instead of being written once. A skill can opt in by naming this section in the step that writes the file; skills that don't name it keep the default rule of never overwriting and writing to a `-N` sibling (`-2`, `-3`, ...) instead.

- **Front matter.** The file starts with front matter carrying `updated: YYYY-MM-DD`, set to the date of the latest write.
- **Update in place.** If the file already exists, read it first. Rewrite the body as the current state, so the top of the file is always the current truth; parts this run didn't touch carry over unchanged. Then append one entry to a `## Change log` section at the end: the date, what changed, and why.
- **Show before writing.** Before writing, show the user a short summary of what changes (added, changed and removed items, as the skill defines them) and get a yes.
- **Siblings only for a separate scope.** Ask before creating a sibling file. A sibling is only for a genuinely separate scope, such as a different site or project, never for a refresh of the same one.
- **Files written before this rule.** If the file has no `updated:` field, add it on the first update. If old `-N` siblings exist, list them and ask which one is current; update that one and don't merge the others automatically.
