# Gli animali dell'era glaciale: the new lesson format

Lesson 1 lives in [`lessons/animali-era-glaciale/index.html`](../lessons/animali-era-glaciale/index.html). It is a single self-contained page. The main app links to it from the Nature topic (course id `animali-glaciali`, field `externalHref`).

## Course

"Gli animali dell'era glaciale" (Nature), 4 lessons of about 6 minutes:

1. **Il mammut lanoso** – built
2. **La tigre dai denti a sciabola** – teaser written: "Aveva denti lunghi come coltelli… ma era davvero una tigre?" Facts to use: not closely related to tigers; jaws opened about 120° (a lion's about 60–65°); hundreds of Smilodon at the La Brea Tar Pits, Los Angeles.
3. **L'orso delle caverne** – Italian hook: Grotta della Bàsura, Toirano (Liguria), thousands of cave bear bones; isotope studies show cave bears ate plants; up to 3.5 m long; gone about 24,000 years ago.
4. **Il cervo gigante** – antlers up to about 3.6 m wide and 40 kg; not Irish and not an elk; survived in Siberia until about 7,700 years ago.

## Design rules

- Mobile-first, one column, vertical scroll. A sticky **Continua** button reveals the next part and scrolls to it.
- Thin rounded progress bar at the top, ✕ back to the course page, sound toggle. (Readle's exact bar was not verified; adjust if it differs.)
- **First 30 seconds:** full-screen scene (night sky, aurora, falling snow, the animal walking in), title and its English translation. No minutes, no subtitle.
- **Warm-up:** four colourful word cards; the next card to tap wiggles; tapping flips it to the English and plays the Italian.
- **One listen button (sound icon only, no word "Ascolta") and one "EN" button per page** (a page = what shows before the next Continua). Ascolta reads the whole page; EN shows the translation of every sentence on it.
- Tap any word: a bottom sheet with its meaning and pronunciation, **All tenses** for verbs (Presente, Passato prossimo, Imperfetto, Futuro, Condizionale, Congiuntivo, with the form from the text highlighted) and **+ Add to My Words**, which saves the word into the main app's My Words.
- A real photo with three pulsing dots (staggered); each tap pins a label next to its dot in Italian and English (lesson 1: le zanne, la proboscide, il pelo lungo). Photo credit: name only, linked to its source page.
- An animated map where it helps (lesson 1: a photo of real mammoth tusks on "Le zanne"; a normal flat world map with the woolly mammoth's approximate range from Spain to Alaska and the ice sheets; later a close-up map of Wrangel Island next to a simple three-point timeline: the pyramids, the last mammoth, today; the mammoth sits close to the pyramids, today far away).
- The fox (no name label) appears once during the lesson with a short, tappable Italian fact (lesson 1: "Lo sai? Il mammut cambiava i denti sei volte nella vita!").
- One **Grammar Spotlight** per lesson. Lesson 1 uses *era · aveva*, which every lesson in this course reuses.
- The photo tiles page ("Il cappotto del mammut", four tap-to-reveal photos) was removed on 13 Dec 2026. Its photos stay in `PHOTOS` for later use.
- Some photos are shown without a credit line at the user's request; their credits are stored in `PHOTOS` in the lesson (and as `data-credit` on the image):
  - Tusks: "Mammoth tusks - Rybinsk museum-reserve" by Лапоть, CC0 (cropped).
  - Fur: "Mammuthus primigenius mammoth hair … (15460859952)" by James St. John, CC BY 2.0.
  - Head (small ears): crop of "Woolly mammoth model Royal BC Museum in Victoria" by Thomas Quine, CC BY 2.0.
  - Skin: "Мамонтёнок Юка" (Yuka) by Cyclonaut, CC BY-SA 4.0.
  - Fat: "Baby Mammoth Lyuba" by Thomas Quine, CC BY-SA 2.0.
- End of lesson: "Lezione completata!" (no stats) → the fox introduces a wiggling **treasure chest** → tap the chest to open it → tap "+ Add to Discoveries" (the find flies into a Discoveries badge) (saved into the app's Discoveries page) → the large next-lesson card. Nothing after that.
- The chest is one reusable drawing (`chestSVG(theme)`, a domed wooden chest with gold bands, rivets and a shield lock) with course-specific details; the course sets `COURSE.chest`. Ice Age (`"ice"`): a snow cap on the lid, icicles, snowflakes and a snowy base.
- Ending in three taps: tap the chest (it opens, light shines out, the find rises out of it and its card appears), tap "+ Add to Discoveries": the tusk flies into a Discoveries badge (count +1), then the page moves on by itself to a large next-lesson card: photo, title, English title, and one teaser question in English (A2 learners): "Why did so many sabre-toothed cats end up in a lake of tar?"
- No lesson lengths in minutes anywhere.
- The app's "My Atlas" is now called **Discoveries** (Italian: "Le mie scoperte").
- Accomplishment sounds from Web Audio (warm-up card, pick, reveal, find, lesson done) plus confetti. Everything respects reduced motion.
- Progress is stored in `localStorage` under `lingualecta:iceage:v4` (v4 came with the question steps; older v3/v2/v1 progress keeps done, finds and sound). Answers are stored in `S.qa` by step number. The app reads v4 (then v3) for the Home card.

## Lesson 1 facts (checked)

- The last woolly mammoths lived on Wrangel Island until about 4,000 years ago, after the Giza pyramids were built (National Geographic).
- Small fur-lined ears, a dense undercoat, about 8 cm of fat (Australian Museum).
- Lyuba: found in 2007 on the Yamal Peninsula by a Nenets reindeer herder; about 42,000 years old; about one month old; 85 cm tall; her mother's milk still in her stomach (Natural History Museum, London).

The Italian should be checked by a native speaker before wider release. Photos come from the repo's `images/` folder with their Wikimedia Commons credits shown in the lesson.

## 13 Dec 2026: the tusk stays on the chest
- Opening the chest raises a big, curved ivory tusk (tapered, growth rings, highlight, glow) out of the chest; it floats gently and stays there.
- "+ Add to Discoveries" saves it (confetti, sparkles, "✓ In your Discoveries"), then the next-lesson card appears. No Discoveries badge and no flying tusk any more.


## 13 Dec 2026: questions in every lesson
Formats come from the board "Question formats for LinguaLecta lessons" (https://claude.ai/artifact/EXrptsmoTGMR1BY1TCENua), which also holds the rules.

Rules:
- After the warm-up (not counted), every lesson has exactly 4 questions, each between story pages.
- With a Grammar Spotlight: 1 grammar question directly under it (from the Grammar row) + 3 mix questions. Without one: 4 mix questions.
- Mix questions come from the "mix pool" rows. Every format has weight 1, except 3 Completa la frase and 4 Abbina le coppie, which have 1.5. A lesson's mix questions come from at least 2 rows, with at most 1 listening/speaking question and no format twice.
- Across a course: chance = weight ÷ (1 + times used in the course). Any format at most 2× per course (3 and 4: 3×). A format is not used in the same place in two lessons in a row. Unused formats get priority in the next course.

The lesson engine has a `quiz` step type (`{ type:"quiz", q:… }`); Continua stays hidden until the question is answered:
- `completa`: sentence with a blank + 3 options (format 3).
- `grammar`: rows with a blank and two choices, e.g. era / aveva (format F).
- `numero`: guess a number; the answer is a new fact (format A).
- `ascolta`: big play and "piano" buttons, sentence with a blank, 3 options, "I can't listen right now" skips and shows the answer (format 6).

Lesson 1 (Il mammut lanoso):
1. After "Un gigante": 3 · Completa: "Il mammut era grande come ___." (un gatto · un elefante · un cavallo)
2. After the Grammar Spotlight: F · Era o aveva?: "Il mammut ___ alto tre metri." / "Il mammut ___ due zanne lunghe."
3. After "Le zanne": A · Indovina il numero: "Quanta erba mangiava in un giorno?" 2 / 20 / 180 chili → about 180 kg a day (new fact).
4. After Lyuba: 6 · Ascolta e scegli: "Lyuba aveva solo ___." (un mare · un paese · un mese)

Plan for lessons 2–4 (follows the rules; * = grammar question after the Spotlight):
- L2 La tigre dai denti a sciabola: 4 Abbina · 1 Scegli la risposta · K Il, la o le?* · I Quale foto
- L3 L'orso delle caverne: 2 Vero o falso · C Chi sono? · N Metti in ordine* · 3 Completa
- L4 Il cervo gigante: 7 Tocca la parola · D Fai una stima · O La volpe chiede* · 4 Abbina
- Not used in this course, so first in line for the next one: 9, B, E, G, H, J.

The Grammar Spotlight example changed from "Il mammut aveva le orecchie piccole." to "Il mammut aveva il pelo lungo.", because the ears came from the removed page.

## 13 Dec 2026: the Home card
For now the Home "Continue!" / "For you!" card always opens this course (`llContinue` in index.html), not older courses such as "The Ice Age" (`era-glaciale`). Later it will depend on what the learner uses.

## 13 Dec 2026: polish and My Words
- Listening question: no "Cosa hai sentito?" line; the play and slow buttons use the accent colour (brown/orange) like the other speak buttons; "piano" is now "slow".
- End of lesson: the "Scoperta · Discovery" and "Prossima lezione" labels are gone.
- Next-lesson card: photo of the sabre-toothed cat model at the Natural History Museum, London ("Saber-toothed cat (Smilodon fatalis) reconstruction, Natural History Museum, London, Mammals Gallery" by John Cummings, CC BY-SA 3.0, cropped), credit linked on the card. File: `images/ig-smilo-model-nhm.jpg`.
- Grammar Spotlight: a soft card in the lesson's colours with clean type (Inter, bold title), a small "Grammar Spotlight" pill, the rule with era/aveva highlighted, two tiles (era · was, aveva · had) with an example each, and one listen + one EN button. The English is hidden until EN.
- My Words: every word can be added except articles (il, lo, la, i, gli, le, l', un, uno, una, un') and names (`FUNC`). Small words whose meaning depends on the sentence (come, per, che, di, ma, più…, `CTX`) are saved with `ctx:true` and their sentence. The sentence now comes from any element with `data-say`, so it also works in questions and the Spotlight.
- In the app's Words practice (`Z_` in index.html), context words are only asked inside their sentence. The steps are: meaning in this sentence → complete the sentence → complete the sentence with its English → type the missing word. Words like come/per are recognised by name too, because `ctx` is not synced to the cloud.

## 13 Dec 2026: Continua after reading
- Continua appears only once the end of the current page has been scrolled into view (an IntersectionObserver on a 1px marker right above the button, 96px margin for the button itself). On questions it also waits for the answer, as before. The opening scene is not affected.

## 13 Dec 2026: doing a lesson again
- A finished lesson opens fresh: when the page is opened after the end was reached (or "Ricomincia" is tapped on the course page), the step, the answers (`S.qa`) and the old guess are reset. Done, finds and sound settings are kept, so Discoveries and the Home card stay as they were.
- The course page button for a finished lesson says "Ricomincia" (was "Rileggi").
- A lesson in progress can also be restarted any time: the course page shows "↺ Ricomincia da capo · Start again" under the lesson row (it calls `restartLesson()`).

## Lessons 2–4 (14 Dec 2026)

One page serves all four lessons: `lessons/animali-era-glaciale/?l=mammut | smilodonte | bradipo | metalupo`.
Without `?l` the page opens the lesson the course summary points to (the next unfinished one).

| Lesson | Questions (* = under the Grammar Spotlight) | Reward |
|---|---|---|
| 2 La tigre dai denti a sciabola | 1 Scegli · K Il, la o le?* · 4 Abbina · I Quale foto | Smilodon drawing → Bestiary |
| 3 Il bradipo gigante | 2 Vero o falso · N Metti in ordine (c'era/c'erano)* · C Chi sono? · 3 Completa | Sloth claw → Objects |
| 4 Il metalupo | 7 Tocca · D Stima · O La volpe chiede (più … di)* · 4 Abbina | Dire wolf → Bestiary, then Course complete + Ice Explorer look |

Links between lessons: the sabre-toothed cat lesson answers lesson 1's teaser (the tar lake);
the sloth lived with the mammoth (and the fox mentions Sid and Manny from the film *L'era glaciale*, text only);
the dire wolf and the sabre-toothed cat were rivals at the same tar lake (they wanted the trapped animals; a study suggests
they did not hunt the same prey elsewhere, so the text keeps to the tar lake).

Storage: each lesson has its own key (`lingualecta:iceage:v4` for lesson 1, `lingualecta:iceage:<id>:v1` for the others).
Every save also writes `lingualecta:iceage:course` = `{ lessons:{id:{done,step,total,found}}, cur, done }`.
The app reads it for the Home card, the course progress bar and the Ice Explorer look (unlocked when `done` is true).
Bestiary entries are saved to `linguaviva:v1` atlas with `collectible:"bestiary"` and `beast:"smilodonte" | "metalupo"`.

Facts: Smilodon fatalis 160–280 kg, canines ~18 cm, gape ~120° vs ~65° for a lion, state fossil of California
(San Diego Zoo fact sheet; Wikipedia). Dire wolves: more than 3,600 found at La Brea, wall of 400 skulls (NHM Los Angeles);
DNA study 2021 (Nature): split from wolves ~5.7 million years ago. Megatherium ~6 m, ~4 t; Megalonyx jeffersonii, Jefferson 1797.
