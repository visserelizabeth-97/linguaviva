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
- **One "Ascolta" and one "EN" button per page** (a page = what shows before the next Continua). Ascolta reads the whole page; EN shows the translation of every sentence on it.
- Tap any word: a bottom sheet with its meaning and pronunciation, **All tenses** for verbs (Presente, Passato prossimo, Imperfetto, Futuro, Condizionale, Congiuntivo, with the form from the text highlighted) and **+ Add to My Words**, which saves the word into the main app's My Words.
- A real photo with three pulsing dots (staggered); each tap pins a label next to its dot in Italian and English (lesson 1: le zanne, la proboscide, il pelo lungo). Photo credit: name only, linked to its source page.
- An animated map where it helps (lesson 1: a photo of real mammoth tusks on "Le zanne"; a normal flat world map with the woolly mammoth's approximate range from Spain to Alaska and the ice sheets; later a close-up map of Wrangel Island next to a simple three-point timeline: the pyramids, the last mammoth, today; the mammoth sits close to the pyramids, today far away).
- The fox (no name label) appears once during the lesson with a short, tappable Italian fact (lesson 1: "Lo sai? Il mammut cambiava i denti sei volte nella vita!").
- One **Grammar Spotlight** per lesson. Lesson 1 uses *era · aveva*, which every lesson in this course reuses.
- Photo tiles (lesson 1: "Scopri come il mammut sopravviveva al freddo!"): four Wikimedia Commons photos; tapping one reveals a short Italian title and sentence (what it is and how it helped the mammoth), read aloud; the words open the word sheet; the page EN button shows the English. The next tile to tap wiggles.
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
- Progress is stored in `localStorage` under `lingualecta:iceage:v3` (older v2/v1 progress is carried over).

## Lesson 1 facts (checked)

- The last woolly mammoths lived on Wrangel Island until about 4,000 years ago, after the Giza pyramids were built (National Geographic).
- Small fur-lined ears, a dense undercoat, about 8 cm of fat (Australian Museum).
- Lyuba: found in 2007 on the Yamal Peninsula by a Nenets reindeer herder; about 42,000 years old; about one month old; 85 cm tall; her mother's milk still in her stomach (Natural History Museum, London).

The Italian should be checked by a native speaker before wider release. Photos come from the repo's `images/` folder with their Wikimedia Commons credits shown in the lesson.

## 13 Dec 2026: the tusk stays on the chest
- Opening the chest raises a big, curved ivory tusk (tapered, growth rings, highlight, glow) out of the chest; it floats gently and stays there.
- "+ Add to Discoveries" saves it (confetti, sparkles, "✓ In your Discoveries"), then the next-lesson card appears. No Discoveries badge and no flying tusk any more.
