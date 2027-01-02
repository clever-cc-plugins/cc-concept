# Directory diagnosis for `seo-opportunities`: design

Date: 2027-01-02. Status: approved in advance; the owner asked for planning and implementation without further questions.

## Why

`seo-opportunities` looks at single pages. When a whole section such as `/glossary/` loses its visibility while the product pages hold, the skill shows a few weak pages and may even suggest new titles for them. After the core updates of November and December 2026, trade coverage reported such losses for directories full of pages built from one template. The team needs to see the section, not the pages.

## Goals

- Compare two periods per directory and name the directories that lost as a group.
- Tell apart: a loss of visibility, less search demand, fewer clicks at the same position, a few single pages, a site-wide loss.
- Say whether a Google update falls into the compared time, without calling it the cause.
- Look at sample pages before suggesting what to do, and leave the decision to the team.

## Not goals

- No verdict that Google "penalized" a directory. Google says core updates don't target specific pages or sites.
- No rule that a format such as a glossary is dead.
- No new CSV type and no place in the top 5: this is a diagnosis that needs a decision, not a single fix.

## Approaches

1. **Companion file, loaded on demand (chosen).** The rules live in `seo-opportunities/directory-diagnosis.md`. The main skill, already long, gets a few pointers.
2. **New type `directory` in the CSV.** One list for everything, but most columns don't fit, and before/after judging would need a second set of rules.
3. **A skill of its own.** Clear trigger, but the same imports, periods and market rules twice.

## Decisions

- **Periods:** equal length, whole weeks, no overlap. Default: the last 28 days against the 28 days before. For a Google update: the week before its start against the week that begins on the 8th day after its end (Google's advice: wait at least a full week, compare with the week before the start).
- **Directory:** first path segment after the market prefix, one level deeper where one directory holds more than half of the clicks and has real subdirectories.
- **Lost as a group:** four conditions together: the drop, the distance to the rest of the site, most pages losing without a single page behind it, and worse or vanished rankings. The thresholds are working values of this skill, not Google's, and the output says so.
- **Cut exports:** Search Console exports at most 1,000 rows. A page that is missing from a cut table is not a page with 0 clicks. Filtered exports per directory fix this.
- **Top 5:** a row from a directory that lost visibility carries a hint to decide on the directory first.

## Sources

Google's advice on waiting and comparing, and the reports on template directories, were read through search result summaries only; the pages themselves were not reachable from the build environment. Glenn Gabe's analyses could not be read at all.
