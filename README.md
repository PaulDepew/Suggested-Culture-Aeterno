# Suggested Culture of Aeterno

A character quiz for players in the world of Aeterno. Thirteen questions suggest which of the 21 playable cultures a character belongs to, then teach the player what they need to know to play one: history, beliefs, looks, names, languages, class hints and questions to build on.

It is the companion to [Aether Affinity](https://pauldepew.github.io/Aether-Affinity/). Players who know their Aether affinity can enter it, and it gives a small push toward cultures that share the element.

## Files
- `index.html`: page layout and styling
- `lore.js`: everything about each culture, the name lists and the Aether affinity ties
- `questions.js`: the story questions and the narrowing rounds
- `quiz.js`: scoring, the result page and the shareable image
- `images/`: the artwork (`name.webp`) and portraits (`name-face.webp`)
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## The journey through all three quizzes
[Aether Affinity](https://pauldepew.github.io/Aether-Affinity/), [Suggested Culture](https://pauldepew.github.io/Suggested-Culture-Aeterno/) and [Faiths of Aeterno](https://pauldepew.github.io/Faiths-of-Aeterno/) build one character together, in any order.
- The bar at the top shows what the player has so far. The character is saved in their browser and shared by all three sites.
- Each result nudges the next quiz: 3 points for a strong tie, 1.5 for a lighter one, in every direction.
- When all three are known, from the quizzes or chosen from a list, **Character** opens one combined report: how the three fit together, everything for the character sheet, lore, questions and notes. It can be copied as an image, as text or as a link.
- `journey.js` does all of this and is the same file in every site. It is generated, so do not edit it. After changing lore, gifts or emblems in any site, run `node tools/build-journey.mjs` in the Faiths-of-Aeterno repository, with the three repositories side by side in folders named `aether-affinity`, `suggested-culture-aeterno` and `faiths-of-aeterno`. Then upload all three.

### The encyclopedia

Every affinity, people, faith and patron has its own entry. Each part stays locked until its quiz has given a suggestion, so the suggestion always comes first. Runner-up suggestions, match rows and patrons link straight to their entries.

Any entry can be chosen for the character, whatever the quiz suggested. A link such as `#read=people.salt` or `#read=faith.wave.wave1` opens one entry, if its part is unlocked. "Start a new character" locks everything again.

## Hosting on GitHub Pages
Open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.

## How scoring works
- A quiz uses nine story questions (three groups of three, from a pool of 18) and four narrowing rounds.
- For a story answer, cultures it fits best get 3 points and cultures it also fits get 1.5. Narrowing rounds are worth 3, 3, 3 and 4. The last choice decides the winner.
- An affinity gives 3 points to its strongest cultures and 1.5 to its lighter ones, about as much as one story answer.

## Background gifts
`GIFT` in `lore.js` holds what each culture grants. Every culture gets the same three things, so they stay balanced:
- **Languages:** three in total, the same number every 5.5e character starts with. Each Aeterno tongue is matched to a 5.5e language.
- **One tool proficiency**, different for every culture.
- **One small gift, once per Long Rest**, usually Advantage on a single narrow roll. None repeats an Aether Affinity perk.

They add to the normal 5.5e background and do not replace it.

## Editing safely
- Every story question must use all 21 cultures exactly once across its answers.
- In each group of three questions, every culture must be a best fit exactly once. That keeps the quiz fair.
- Every narrowing question needs one line for each culture.
- Leave GM-only secrets out of `lore.js`. Anyone can read it.
