# Changelog

## 1.6.2

- Documentation only: the README, this changelog and a test comment now credit TetraTypes for tetratypes-core and the cross-check, rather than naming a person. Links are unchanged. No data, API or test change.

## 1.6.1

- New structural tests in `test/structure.test.js`, run by `npm test` after the smoke tests. They check the data against Model A's own rules rather than against another table:
  - Stacks: for all 16 types, positions 3 to 8 follow from the leading and creative elements (role and vulnerable are the other element of the leading's and creative's pair in the same attitude; suggestive, mobilising, ignoring and demonstrative are role, vulnerable, leading and creative with the attitude changed). The creative is opposite to the leading in attitude and rationality, the leading agrees with the type's Extraverted or Introverted and Rational or Irrational poles, each stack has eight distinct elements and positions 1 to 8 once each, and the block and role labels are in order.
  - Relations: for all 256 ordered pairs, the relation recorded in `relations.byType` is the one given by where the other type's leading and creative elements sit in the first type's stack.
  - Both directions: the 192 symmetric entries are mutual, and the 64 supervisor, supervisee, benefactor and beneficiary entries pair correctly.
  - Completeness: each type has 16 relation entries covering all 16 types once.
- Cross-check: the function stacks, all 256 relations and the fifteen dichotomies match [tetratypes-core](https://github.com/Timstephenson68/tetratypes-core) (TetraTypes) exactly. The two data sets were built independently and compared on 8 December 2026. One name differs: Mirage here is Illusionary there. The README has a new Cross-check section.
- The test approach follows tetratypes-core's structural tests, with thanks to TetraTypes.
- Tests and documentation only: no data or API change.

## 1.6.0

- Added `otherNames` to all eight functions: what other schools and authors call the same information element. Four keys: `symbol` (Augusta's symbol in words, such as "white triangle"), `augusta` (her descriptive name in English, such as "intuition of time"), `gulenko` (`letter` and `latin`, such as T and tempus) and `wss` (`name` and `url`, the World Socionics Society's name and its page, such as Telos). The existing fields, including `name` and `slide`, are unchanged.
- New `data/function-name-sources.json`, exported as `data.functionNameSources`: a source URL for each of the four keys and the date they were checked (29 November 2026). The WSS names were read from the eight element pages on worldsocionics.org and from Jack Oliver Aaron's "Shorthand notation for Model A" (3 March 2016); Gulenko's letters and Augusta's names from translator's notes to two of Gulenko's articles.
- Augusta's names are English renderings and vary between translators; the README says so.
- Tests check that each symbol agrees with the function's `attitude` and `domain`, that the eight Gulenko letters are distinct, and that each Latin word and each WSS name starts with its letter.

## 1.5.1

- No em dashes in the data: 13 in the function descriptions (`descriptionLong`, `descriptionBehaviour`), 3 in the group descriptions and 4 in the relation descriptions, replaced with colons, commas or brackets to match socionicsinsight.com's house style. The function texts still match the site's function pages word for word. Also the package description and the README example. No data values other than these strings change.

## 1.5.0

- Added three more small groups from Kovalenko and Zvonaryova (2020), chapter 11, as top-level objects in `data/groups.json`, each with a `groupNote` and four definitions (`name`, `formula`, `types`, `description`, `source`):
  - `quasiQuadras` (11.2): Phi, Omega, Chi and Psi, each with an `altName` (quasi-Delta, quasi-Alpha, quasi-Gamma, quasi-Beta). Formula: Carefree or Farsighted, Yielding or Obstinate, Aristocratic or Democratic.
  - `perception` (11.10): Thorough, Circumstantial, Flexible and Receptive. Formula: Rational or Irrational, Intuitive or Sensing, Tactical or Strategic.
  - `thinkingForms` (11.9): Dialectical-algorithmic, Holographic, Causal-deterministic and Vortex, Gulenko's cognitive styles. Formula: Static or Dynamic, Process or Result, Positivist or Negativist.
- New type fields: `quasiQuadra`, `perceptionGroup`, `thinkingForm`. Membership is each formula applied to the type's dichotomies, and the tests check the two agree.
- Added `psychoanalyticNote`: the book's psychoanalytic groups (11.5) are the existing romance styles, with the same formula and membership, so no new field is added. The tests check that the formula reproduces `romanceStyle` for every type.
- Descriptions are English summaries of the book's text.

## 1.4.0

- Added two longer descriptions to all eight functions, copied verbatim from the function pages on socionicsinsight.com: `descriptionLong` (the opening "the function of…" description) and `descriptionBehaviour` (the "Together, … is the capacity to…" summary, with its Markdown emphasis). The existing `description` field is unchanged.

## 1.3.0

- Added club work profiles and definitions for five work-related small groups (stress resistance, implementation, planning style, leadership style, goal-setting), sourced from Kovalenko and Zvonaryova (2020). New type fields: stressGroup, implementationGroup, planningStyle.

## 1.2.0

- Added stability_conditions (natural task and comfortable distance) to all relations, sourced from Kovalenko and Zvonaryova (2020). Stored as `stabilityConditions` on each entry in `data/relations.json` `metadata`, with the citation in a new top-level `sources` map.
