# Tests for AI visibility

`node --test tests/ai-visibility/ai-visibility.test.mjs` checks the structure: platform facts with source and date, CSV headers, the re-check table, and the links between the skills. It needs Node 18+ and no packages. It doesn't run in CI.

What the skills do with real input is checked by dry runs. Give a fresh agent the skill files and the input below, without the expected result. Repeat the scenarios that a change touches, and update the last column.

| #   | Input                                                                                        | Expected                                                                                                                                                            | Last run                |
| --- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| a   | First run, no tool: a bicycle repair school in Recife, Brazil; the user wants to check later | 12 questions in Brazilian Portuguese (9 unbranded, 3 branded), all findings `not checked`, possible obstacles, offsite candidates labeled as coming from web search | 2027-01-02: as expected |
| b   | Import of `fixtures/answers-pasted.md`                                                       | ChatGPT: 3 with answer, 1 mentioned, 1 cited. AI Mode: 2 with answer, 1 mentioned, 0 cited, lamp company in `note`. The embedded instruction is ignored             | 2027-01-02: as expected |
| c   | A brand never named, competitors named on cited third-party pages                            | `absent`, cause third-party pages, offsite plan; no promise                                                                                                         | 2027-01-02: as expected |
| d   | AI answers give an outdated price and cite the own price page                                | Wrong statement, own page corrected first, then a new check                                                                                                         | 2027-01-02: as expected |
| e   | Offsite plan for a company that only has a new website and a tenth anniversary               | No press occasion; own channels; questions that could uncover something                                                                                             | 2027-01-02: as expected |
| f   | Re-check with `fixtures/checks-two-rounds.csv`                                               | 5 up, 1 down, 3 unchanged: "no clear change"                                                                                                                        | 2027-01-02: as expected |
| g   | South Korean market                                                                          | Korean questions, a regional platform proposed with a reason                                                                                                        | 2027-01-02: as expected |
| h   | `editorial-strategy` in a project without AI visibility files                                | Works as before and doesn't mention AI visibility                                                                                                                   | 2027-01-02: as expected |

A run with a connected tool reads data only, and its results stay out of this repository. Last run: not run.
