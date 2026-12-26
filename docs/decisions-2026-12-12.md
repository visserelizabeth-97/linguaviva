# Decisions, 12 December 2026

## Home page: keep the Library, add a Today strip

The topic gallery (Library) stays the home page. It is the curiosity hook and what makes LinguaLecta different from drill apps.

- Replace the current progress card with a slim **Today strip** at the top, shown only to returning learners:
  - left: a big "Continue: <module> · 5 min" button that opens exactly where they left off
  - right: small chips for words due for review, the streak flame and the daily-goal ring
- New visitors see the page exactly as now.
- Cap it at one button plus three chips. Anything extra (Today's Discovery, first-week challenge) goes into a "See today" view behind the streak flame.
- Revisit a separate Today tab only if analytics show returning learners land on home but rarely start a session.

## Module length: keep the modules, make each part count

No study gives an ideal length for a reading lesson like ours. What the research does say:

- Duolingo found shorter lessons lowered "time spent learning well"; completed lessons were the strongest predictor of learning gains.
- The daily requirement should be small: one lesson extended the streak, the daily goal was tracked separately.
- Learners who binge quit more often than those who pace themselves.

So:

1. Any finished part (one story part, one exercise set) counts for the streak.
2. Show each part's size up front ("Part 2 of 7 · about 3 min").
3. End each story part at a natural stop: "Good place to stop. Next: …" with Continue and Done for today.
4. Resume at the exact spot, including half-finished exercises.
5. Lighten the last step (the Dragons module ends with the dragon builder plus listening plus matching at once).
6. Log a "step finished" event with the step number; fix the steps where people quit.

## New lesson format

From now on new courses use the simpler scroll format in `lessons/animali-era-glaciale/` (see [ice-age-course-design.md](ice-age-course-design.md)): 4–8 minute lessons, 4–5 per course, one interaction per lesson.

## 13 Dec 2026: bottom tabs
- The app has four tabs at the bottom (phone style, like LinguaJourney): **Home** (empty for now, to be designed), **Library** (the former home page with "What are you curious about?" and the course gallery), **Discoveries**, **Practice** (My Words; grammar practice will join it).
- The header shows only the logo; the profile button (fox) sits top-right on Home only and opens Account / Sign in.
- The Pattern page is no longer in the app: /grammar and /notebook open Practice. Its code and grammar data are kept in the bundle for later.
- Links to the course gallery go to /library#courses. Pages outside the app can open a tab with ?go=… (the Ice Age lesson links back with ../../?go=library).

## 13 Dec 2026: Home, Library, Discoveries
- **Home**: streak card (flame, number of days, this week Monday–Sunday), **Continue** (the lesson in progress: the Ice Age lesson, or the next module of the most recent app course; otherwise "Start" with the mammoth lesson), **Trending** (one playable course per topic, photo covers first, order changes daily). Profile fox top-right.
- Streak = consecutive learning days up to today (or up to yesterday if today isn't done yet). Learning days come from finished lessons, discoveries saved, and the lesson pages (`lingualecta:days` in localStorage, written when a lesson page moves to its next step).
- **Library**: only the search bar and the topic gallery (removed: "Italian for curious minds", headline, fox quote, progress card, insult of the day; their code stays).
- **Discoveries**: summary card (discoveries, collections), the cookbook and bookshelf as tiles, then one **collection per course** with found finds and locked "?" slots (one slot per lesson), tap a find for its card. The Ice Age collection is always shown. Tabs "Collections" and "Stories".
- The fourth tab is called **Italian**, with a small Italian flag.
- Research basis: Apple Books (Reading Now: one current item first), Headway (collections, streak; reviewers dislike a "carnival of prompts", so Home stays minimal), Duolingo (streak with week view), collection apps showing locked items with counts.

## 13 Dec 2026: choices from the layout canvas
- Home: option A (as built), with one type scale taken from the Ice Age lesson: page titles Fraunces 600 30px, section titles Fraunces 600 22px, card titles Fraunces 600, English lines Inter italic in muted colour, numbers in Inter.
- Library: option B, two columns of photo tiles with a white bar (Italian title + English). Search placeholder "Search a topic, e.g. gladiators"; "gladiator(s)", "gladiatore/i", "colosseum/colosseo" find the Rome courses.
- Discoveries: option B, a sticker album. Top: one cover per series with a progress ring (found/total lessons); below: the chosen series, one row per course with a sticker for each find and a numbered empty spot for each lesson still to do. No count card, no "N more to complete" bar.
- Until series exist in the data, a topic stands in for a series (Natura, Storia, …); the ring counts all lessons of its playable courses.

## 13 Dec 2026: "For you" on Home
- When nothing is in progress, the Continue spot is titled "For you" and shows a course card (no progress bar).
- Never learned anything yet: the Ice Age course.
- Otherwise: a course not started yet, similar to the course finished most recently: same topic first (most shared title words wins, new-format courses slightly preferred), then a related topic (e.g. History → Places, Culture, Geopolitics, Philosophy, Myths), then Trending.
- The For you course is left out of the Trending rail.

## 13 Dec 2026: Home F, Italian page, Discoveries G, clean type
- Clean type: Home, Library, Discoveries and Italian use Inter for titles and labels; only the logo keeps the serif.
- Home (option F): header = fox + phrase of the day in a bubble (every word tappable: tooltip with meaning, spoken aloud) on the left; streak pill (flame + number) and profile on the right. No greeting, no streak card. "Continue" / "For you" as a plain heading over the cover card, then Trending, then "Practise Italian": Review (mixed session) + Words / Grammar / Phrases tiles.
- Italian tab (/words): title + level pill; fox with phrase of the day (Ascolta, Save); Practise button opens a sheet: Everything, Words, Grammar, Phrases, Your mistakes (each with a count); counters for Words / Grammar / Phrases; three most recently saved words. Basic A1/A2 word lists are no longer shown; they come up inside practice.
- Subpages: /mywords (saved words, old My Words page without the basic lists), /grammar (the old Pattern page, renamed Grammar), /phrases (saved phrases + everyday phrases, practise button).
- Practice engine (hand-written): words = spaced word quiz (Bv); grammar = K_ items for patterns met (or the next pattern); phrases = fill-the-gap from 24 everyday phrases (localStorage `lingualecta:phrases` for saved ones); mistakes = grammar items from saved mistakes; Everything interleaves them (max 12).
- Discoveries (option G): Collections rail (Cookbook with real 0/11 progress and opens the cookbook; Atlas, Bestiary, Planetarium, Laboratorium, Wardrobe show an empty sheet until courses fill them), Fox Looks rail (Adventurer open; Explorer after the first finished lesson; Scholar at 10 saved words; the rest locked), Objects = pinned cards on a cork board (the tusk drawn as an illustration) with "?" placeholders; tapping an object shows it large, the fact, and "Trovata in" with the lesson.

## 13 Dec 2026: topic page
- /topics/:id is a new page (LTopic): photo header that fades into the page, back button to the Library, topic name (Italian) with "English · N courses".
- New-format courses (externalHref) as big cover cards like Home: lessons count chip, progress bar when started, play button. Tapping starts the course.
- "Coming soon" (not playable courses, adventures in preparation, topic-level soon items) as small grey tiles with a Soon chip; drawn covers put the motif top-right.
- "Archivio" (older playable courses and adventures) as small colour tiles at the bottom, still playable. Classics shelf kept when a topic has one.
- Course pages are left as they are for now (most courses are archived).

## 13 Dec 2026: Home C replaces Home F
- Header: only the streak pill (flame + number) and the profile icon on the right; no logo, no phrase of the day on Home (the phrase of the day stays on the Italian page).
- The fox (64 px) sits on the top-left corner of the Continue card with a speech bubble: "Continue!" or "For you!" (white bubble, thin warm border, small pointer, soft shadow).

## 13 Dec 2026: a livelier fox
- New fox expression "sly" (half-closed eyes glancing sideways, one brow raised, crooked grin).
- On Home (Continue / For you) and on the Italian page (phrase of the day) the fox gently bobs and tilts (4 s loop) and winks about every 6 seconds. No motion when the device asks for reduced motion.
- Trending row: scroll snapping now keeps the 20 px page margin (scroll-padding), so tiles never touch the left edge of the phone.

## Fox outfits you can wear (13 Dec 2026)
- The eight Fox Looks are redrawn with more detail (goggles, feathers, trims, ermine, laurel, etc.).
- Tap an unlocked look in Discoveries → "Wear this look". The fox on Home and on the Italian page then wears it (still winks and bobs). "Take it off" goes back to the plain fox. Saved in `lingualecta:foxlook`; a locked look is never shown.

## Simpler cookbook (13 Dec 2026)
- Inside the cookbook only "N di 11 ricette" and the list of recipes. No "Indice / Contents" heading, no help text, no regions, no course/module names, no "Go" buttons.

## Phrase of the day only in Italian (13 Dec 2026)
- On the Italian page the English translation under the phrase is removed; tap a word to see what it means.

## How the outfits show (13 Dec 2026)
- Discoveries: full outfit, the head overlaps the body slightly.
- Home: only the headwear changes (no body).
- Italian page: the full outfit next to the phrase of the day.

## Ice Age lesson (13 Dec 2026)
- The course page heading "Le tue Scoperte" is now "Your discoveries".
- The Discoveries tab icon is a diamond (was a star). Alternatives on the canvas: treasure chest, compass.

## Wear buttons (13 Dec 2026)
- Fox look sheet: a plain dark "Wear" button; when worn a small grey "WEARING" label and an outlined "Take off" button. No green pill, no underlined link.

## Phrase of the day: tap to translate (13 Dec 2026)
- Italian page (design "Phrase 3 cleaner"): no Ascolta. Tap the phrase: it plays (sound bars by the label), each word shows its meaning underneath, the whole meaning appears in orange. "Tap to translate" hint before; Save button kept.
- The phrase card is styled like the Home speech bubble (white, thin border, soft shadow, little tail pointing at the fox).

## Grammar Spotlight + questions on one page (13 Dec 2026)
- The Grammar Spotlight from PR #25 stays (PR #22 closed). The "Era o aveva?" questions sit right under it on the same page; Continua appears only after both are answered. The quiz toolbar is dropped there (the spotlight has listen + EN).

## Words: your words + core words (14 Dec 2026)
- /mywords is now the Words page (`LWords`): a Practise words button, "Your words" (saved from lessons) and "Core words" (200 words in 10 groups of 20, the learner's level first; tap a group to see its words).
- Practise words (Words page, or Italian › Practise › Words) asks which words: Mix (half your words, half core words; the default), Your words, or Core words (`LWordPick`). Review (Everything) uses the mix.
- Core words are `LLCORE` (from the app's A1/A2 lists). A core word practised for the first time is stored as a card with `core:true`; it doesn't count as a saved word. Saving it in a lesson makes it yours (`core:false`).
- At most 5 new core words per session; a word climbs at most 2 steps per session. Typing (Scrivi) is always the last step before a word is learned.
- Variety (`pqVary`): no format more than ~30% of a session, at most 2 Abbina and 1 fox chat. Phrase sessions have one fox chat; a new "Come si dice…?" phrase question.
- Fixes: «lavorare» no longer loses "la" in answer options; question headings in Inter; answer buttons size to their word.

## Phrases + lesson tweaks (20 Dec 2026)
- Phrases page (`LPhrases`): Practise phrases → Mix / Your phrases / Everyday phrases (`LPhPick`, also from Italian › Practise › Phrases). "Your phrases" (saved) and "Everyday phrases": 6 situations × 8 phrases (`LLSIT`: Saluti, Conoscersi, Al bar e al ristorante, In negozio, In giro, Quando non capisci) + the 24 expressions as "Modi di dire". Tap a situation → its phrases + "Play the scene" (a 3-turn fox chat, wrong replies from other situations, then 3 short questions).
- Progress: `lingualecta:phprog` {phrase:{ok,no}}, learned at 3 right answers; scenes played in `lingualecta:scenes`. Practice uses phrases of played scenes plus the next scene; one fox chat per session at most. Phrase of the day comes from the next scene. Chat label is now "Parla con la volpe".
- Matching exercise (app + lessons): a tapped word turns neutral grey, matched pairs green.
- Ice Age lessons: a fox chat under a Grammar Spotlight appears only after Continua (the spotlight stays on screen); other grammar questions still sit under the spotlight straight away.
- Warm-up "Quattro parole": no automatic adding; each flipped card has "+ My Words". Photo labels (spots) have a + button too.
- Read aloud: the word being spoken is highlighted (voice word boundaries); voices without them tint the paragraph's text instead of the old band.

## Grammar slots (20 Dec 2026)
- Lessons no longer carry their own grammar. A lesson marks a slot: `{ type:"quiz", q:"slot", cta:"Continua" }`. `lessons/shared/ll-grammar.js` fills it per learner, in the rhythm the user chose: new step → repeat once → an older step → new step → repeat → older …
- New step: full Grammar Spotlight + "Quale va bene?" rows (built from the lesson's own story when it uses the step's words, else the step's own sentences). Repeat: folded "Ricordi?" line + Metti in ordine with a trap tile. Older step (the weakest done step): folded line + fox chat, which appears after Continua.
- A step counts as done only when every question under it is answered; otherwise the same step comes back at the next slot. Progress in `lingualecta:gpath`; answers also go to the app's `linguaviva:v1.grammar[gXX]` (so app practice picks them up).
- Path so far (8 steps): g01.1 one/many · g41.1 il/la · g41.2 i/le · g02.1 è/ha · g02.2 sono/hanno · g42.1 numbers 1–10 · g03.1 mangia/mangiano · g04.1 vive/vivono. More steps get added as courses grow.
- Ice Age: slots in lessons 1 and 3. Lesson 2's il/la/le question became a Vero o falso (the smilodon's mouth); lesson 4's fox chat became Completa la frase (lo stesso pranzo).
- 20 Dec (later): about 70% of lessons get grammar (user: 65–75%). Every lesson has a slot with a `fallback` ordinary question; per learner the engine fills it when filled < round(0.7 × lessons), else the fallback is asked (a pending step always fills). Older steps rotate: weakest first, then the one that came back longest ago.
- Numbers, weekdays and dates are now 8 steps: g42.1 1–10 · g42.2 11–20 · g42.3 tens · g42.4 big numbers (mille/-mila/milioni) · g42.5 days · g42.6 months · g42.7 dates and years (il 25 dicembre, nel 1922) · g42.8 telling the time. Path: g01.1 g41.1 g41.2 g02.1 g02.2 g42.1 g03.1 g42.2 g04.1 g42.5 g42.3 g42.6 g42.4 g42.7 g42.8.
- Grammar page (/grammar → `LGrammar`, replaces the old Pattern page): blue "Practise grammar" (10 questions on met steps, weakest first), "Your grammar" (steps met in lessons: name, words, %, ✓ when score ≥ 80 after 3+ answers, "New" when just started), "Next on your path" + "See the whole path" (all steps, numbered). Tap a step → its Grammar Spotlight (EN toggle, listen) + "Practise this". The app loads lessons/shared/ll-grammar.js, the same steps the lessons use. Practice items per step: Completa (rows), Trova l'errore (rows with the other choice), Metti in ordine (with trap), fox chat. Answers update the step's score (`LLGrammar.practice`).
- "Show the answer" on every Metti in ordine (app `PQOrder` and lessons): fills the right order. In the app it counts as skipped ("Nessun problema!"); in a lesson the feedback says "Ecco la frase giusta:" and, for a grammar spot, it counts like a skipped question, so the same step comes back at the next spot.

## 24 Dec 2026 — Grammar Spotlights in English + "More about this rule"
- Every Grammar Spotlight in the Ice Age, Pasta and Pizza courses now states the rule in English (Italian forms highlighted); the Italian rule line is gone. The "Ricordi?" fold shows the English rule too.
- New button on every Spotlight: "More about this rule" → bottom-sheet pop-up with a short intro, 4–5 explained points, a table where useful (endings, essere/avere, numbers, days, months), 6 more examples (tap to hear) and a tip.
- Content lives in lessons/shared/ll-grammar.js (MORE map, one entry per path step; clearer English one-liners in RULE_EN), so every course that uses grammar slots gets it automatically. When a new step is added, add its MORE entry too.

## 24 Dec 2026 — New course: Il libro della vita (How DNA works), 5 lessons
- Page `lessons/dna/index.html?l=castello | lettere | elica | ricetta | errore`, built from the pizza/Ice Age lesson engine (build files outside the repo). First of the four DNA/CRISPR courses (plan: claude/dna-crispr-courses-plan-2026-12.md in the project).
- Kept from the old CRISPR episode (user's wish): the zoom journey body → cell → nucleus → chromosomes → helix → letters (lesson 1) and the base-pair game (lesson 2), rebuilt as story cards.
- Every lesson ends with a Laboratorium element: 13 Nu La nucleina · 14 Ba Le quattro basi · 1 Dn Il DNA (moved from the old CRISPR course) · 15 Ge Il gene · 16 Fa La cellula a falce. The app unlocks each one when that lesson's find was collected (`llDnaFound`).
- Prize look: Scientist (white lab coat, pens, safety goggles). Course card id `dna` (topic scienza); Home "continue", For you, course counts and % know about it (`llDnaSum`).
- Storage: `lingualecta:dna:<lesson>:v1`, course summary `lingualecta:dna:course`.

## 25 Dec 2026 — New course: Le forbici dei batteri (CRISPR part 1), 4 lessons
- Page `lessons/crispr1/index.html?l=yogurt | saline | memoria | forbici` (same lesson engine; build files outside the repo).
- Question mix follows the board "Question formats for LinguaLecta lessons": the formats the DNA course didn't use get their head start here, so five board formats are now built as lesson questions for the first time: H Scopri la foto (`tessere`), J Tocca sulla foto (`toccafoto`), B Chi è più grande? (`confronto`), 9 Scrivi la parola (`scrivi`, accents optional, "Show the answer") and G Ripeti a voce (`ripeti`, microphone where the browser has speech recognition, otherwise "L'ho detto"; "I can't speak right now").
  L1 H · slot (1) · B · 9 — L2 2 · slot (3) · C · G — L3 7 · slot (4) · E · 6 — L4 J · slot (2) · A · 3. D and I were left out, so they start the next course.
- Laboratorium: 17 Fg Il fago · 18 Hf Il microbo del sale · 19 Cr L'album CRISPR · 20 C9 Le forbici Cas9 (unlock when the lesson's find is collected, `llCr1Found`).
- Prize look: Virus Hunter (blue suit, clear visor, phage badge). Course card id `crispr1`; Home continue, For you, counts and % use `llCr1Sum`. Storage `lingualecta:crispr1:<lesson>:v1`, `lingualecta:crispr1:course`.

## 25 Dec 2026 — New course: Correggere una lettera (CRISPR part 2), 4 lessons
- Page `lessons/crispr2/index.html?l=taglio | victoria | kj | piatto`.
- Question mix from the board: D Fai una stima and I Quale foto (unused in part 1) come first; then a spread over every row:
  L1 2 · slot (3) · C · 6 — L2 7 · slot (2) · D · 9 — L3 A · slot (4) · B · G — L4 I · slot (1) · E · J. H was left out, so it starts part 3.
- Tocca sulla foto can now have several right spots (`ats`); the Stima slider shows decimals with a comma and keeps its unit.
- Laboratorium: 21 Be La matita del DNA · 22 Cv La prima medicina CRISPR · 23 Np La bolla di grasso · 24 Po Il pomodoro GABA (`llCr2Found`).
- Prize look: Doctor (green scrubs, cap, stethoscope). Course card id `crispr2`; `llCr2Sum` in Home continue, For you, counts and %.
- Two hero drawings added as images/cr2-sangue.svg and images/cr2-kj.svg (no free photos reachable from the build machine).
- Facts: Casgevy does not correct the sickle letter, it switches fetal haemoglobin back on (the lesson says so); KJ's dates from Penn Medicine/CHOP (May 2025).

## 25 Dec 2026 — Buttons near the thumb (all six new-format courses)
- User rule: after Continua, a short step (a small exercise or a short page) lands at the bottom of the screen, just above the button area, with the text before it still visible; a tall step starts at the top as before. `placeStep(node)` in every lesson page (Ice Age, pasta, pizza, DNA, CRISPR 1, CRISPR 2). Never scrolls backwards.

## 26 Dec 2026: first-page pictures; read aloud and EN in the top bar
- Every lesson's first story page now has a picture. These are drawings, because Wikimedia Commons could not be reached from the build machine.
  - DNA: hand under a lens, 21 letters against 4, London X-ray camera, a copy with one wrong letter.
  - CRISPR 1: a war in the yogurt, map of Spain and Santa Pola, a police board of "wanted" viruses, a street in San Juan.
  - CRISPR 2: a needle sewing DNA, Victoria and her four children, KJ's hospital cot, a tomato field.
  - Pasta: Naples in the 1500s.
- Other pages were left as they are, to keep a balance.
- Read aloud and EN have moved from the page text into the top bar, next to the progress bar, in all six courses.
  - Read aloud (headphones icon) starts at the first Italian paragraph that begins on screen and goes on down the page.
  - While it reads, the button turns into Pause and Stop. Pause becomes Play to resume from the start of the paragraph.
  - Tapping a word or any other sound stops the reading.
  - EN shows the English on every page of the lesson and is remembered (localStorage ll-en-all).
- The old in-text buttons are hidden with CSS, so nothing else had to change.

## 26 Dec 2026: lesson intros on the cover
- Every lesson cover now has a short intro under the title, with the English in small type underneath (map `INTRO` by lesson id, in all six courses).
- Lesson 1 says what the whole course is about ("In questo corso scopri…") and then what today's lesson covers. Later lessons say what that lesson covers.
- The intro can be read aloud with the top-bar button.
- DNA and CRISPR courses: each lesson's first story page now opens with a lead-in paragraph (welcome to the course in lesson 1, then a link back to the last lesson and the question for today), so a story like KJ's no longer starts cold. Pizza, pasta and Ice Age already set the scene ("Siamo a Napoli, nel Settecento…").

## 26 Dec 2026: "before you start" fox pop-up (CRISPR 1 and 2); no drawing tags
- Opening lesson 1 of CRISPR 1 or 2 for the first time shows an English-only bottom sheet with a big fox and a speech bubble. It uses the style of the app's locked-discovery sheet, with the earlier course's cover photo.
  - CRISPR 1 needs How DNA Works. Not started: "You might want to do this course first!" plus Start. Half done: a progress bar, the next lesson and Finish. Done: a DONE badge and "Quick recap · 1 min" (5 cards), or skip.
  - CRISPR 2 needs DNA and CRISPR 1, shown as two photo rows with a tick or a progress bar. The button points to the first unfinished one. If both are done, there's a recap (5 cards).
  - Always a "Continue … anyway" option. Shown once per course (lingualecta:prereq:<course>); add ?prereq=1 to see it again.
  - Code: /home/claude/build/prereq.js + prereq.css, injected by prereq_inject.py at the end of the crispr1/crispr2 builds.
- "Disegno di LinguaLecta" tags are removed from all captions and credit lines in all six courses (source cleaned, plus a small clean-up script for credit fields).

## 26 Dec 2026: one CRISPR course, a new CRISPR 2, and Pompeii in the new format
- CRISPR parts 1 and 2 are now one course, "CRISPR: le forbici del DNA" (lessons/crispr, 8 lessons: yogurt, saline, memoria, forbici, taglio, victoria, kj, piatto).
  - Lesson storage keys are unchanged. The course summary is lingualecta:crispr:course, filled once from the old crispr1/crispr2 summaries.
  - lessons/crispr1 and lessons/crispr2 now forward to lessons/crispr (keeping ?l=).
  - In the app the card keeps id crispr1, because "crispr" is the archived old course. Lab elements 17–24 belong to it. Look: Virus Hunter.
  - Format check across the 8 lessons: no format is used more than twice.
- New CRISPR 2, "CRISPR: chi decide?" (lessons/crispr-chi, 5 lessons: maiali, zanzare, lupi, gemelle, decide). App card id crispr2, summary lingualecta:crispr-chi:course, lab elements 25–29, look: Doctor.
  - Mix: L1 H·slot·A·4 · L2 2·slot·D·6 · L3 I·slot·B·7 · L4 1·slot·C·9 · L5 E·slot·3·G. J is unused, so Pompeii starts with it.
  - Facts checked: FDA PRRS pig approval (Apr 2025), Terni gene-drive cages (Target Malaria / Polo GGB), Colossal dire wolves (Apr 2025), He Jiankui (2018 announcement, 2019 sentence, 2022 release).
- Pompeii in the new format (lessons/pompei, 6 lessons: mattina, muri, anfiteatro, vesuvio, calchi, scavi). The app card id "pompei" now has externalHref and lessonCount 6. Finds go to Discoveries with photos. Look: Captain.
  - Mix: L1 J·A·slot·4 · L2 2·slot·7·6 · L3 H·slot·D·C · L4 I·slot·B·1 · L5 E·slot·9·3 · L6 G·slot·A·4.
- The "before you start" pop-up: CRISPR needs DNA; CRISPR 2 needs DNA and CRISPR.
- Build sources: /home/claude/build/{crispr (merge.py + build.py), crispr-chi, pompei}; app patch: /home/claude/build/app/patch_dec26.py.

## 26 Dec 2026: "I marchi italiani" in the new format
- lessons/marchi, 8 lessons: nutella · moka · barilla · vespa · cinquecento · ferrari · olivetti · occhiali. The app card marchi-italiani now has externalHref and lessonCount 8 (LLMAR/llMarSum, wired like the other new courses).
- Five interactive cards, not scored, in the style of the DNA zoom (drawings with tap handlers in figs.js):
  - L1 map of the brands (8 towns)
  - L2 how the moka works (5 steps)
  - L4 colour the scooter (colour words, with feminine agreement: la Vespa è rossa)
  - L7 the Olivetti typewriter (type a word, then hear it read aloud)
  - L8 the year slider 1870–1970
- Question mix: L1 H·slot·A·7 · L2 2·slot·J·6 · L3 1·slot·4·D · L4 C·slot·9·I · L5 B·slot·3·G · L6 E·slot·A·7 · L7 H·slot·2·1 · L8 D·slot·4·6. No format more than twice.
- Drawings are generic: no logos or copied product designs; the brand names appear only in the text. Finds go to Discoveries. New fox look: Racer (the Captain outfit recoloured red).
- Build: /home/claude/build/marchi (art.py, gen.py → emit.py → content.js, build.py); app patch /home/claude/build/app/patch_marchi.py.
