# Gli animali dell'era glaciale: the new lesson format

Lesson 1 lives in [`lessons/animali-era-glaciale/index.html`](../lessons/animali-era-glaciale/index.html). It is a single self-contained page. The main app links to it from the Nature topic (course id `animali-glaciali`, field `externalHref`).

## Course

"Gli animali dell'era glaciale" (Nature), 4 lessons of 5–6 minutes:

1. **Il mammut lanoso** – built
2. **La tigre dai denti a sciabola** – teaser written: "Aveva denti lunghi come coltelli… ma era davvero una tigre?" Facts to use: not closely related to tigers; jaws opened about 120° (a lion's about 60–65°); hundreds of Smilodon at the La Brea Tar Pits, Los Angeles.
3. **L'orso delle caverne** – Italian hook: Grotta della Bàsura, Toirano (Liguria), thousands of cave bear bones; isotope studies show cave bears ate plants; up to 3.5 m long; gone about 24,000 years ago.
4. **Il cervo gigante** – antlers up to about 3.6 m wide and 40 kg; not Irish and not an elk; survived in Siberia until about 7,700 years ago.

## Design rules

- Mobile-first, one column, vertical scroll. A sticky **Continua** button reveals the next part and scrolls to it.
- Thin rounded progress bar at the top, ✕ back to the course page, sound toggle. (Readle's exact bar was not verified; adjust if it differs.)
- **First 30 seconds:** full-screen scene (night sky, aurora, falling snow, the animal walking in), title, one hook line, "5 min".
- **One interaction per lesson:** a prediction at the start, the answer held back until the end.
- Tap any word for its meaning and pronunciation; "Ascolta" and "EN" per paragraph.
- One **Nota bene** per lesson. Lesson 1 uses *era · aveva*, which every lesson in this course reuses.
- End of lesson: answer reveal → collectible find → recap of 5 words → teaser for the next lesson → "Fine per oggi".
- Accomplishment sounds from Web Audio (pick, reveal, find, lesson done) plus confetti. Everything respects reduced motion.
- Progress is stored in `localStorage` under `lingualecta:iceage:v1`.

## Lesson 1 facts (checked)

- The last woolly mammoths lived on Wrangel Island until about 4,000 years ago, after the Giza pyramids were built (National Geographic).
- Small fur-lined ears, a dense undercoat, about 8 cm of fat (Australian Museum).
- Lyuba: found in 2007 on the Yamal Peninsula by a Nenets reindeer herder; about 42,000 years old; about one month old; 85 cm tall; her mother's milk still in her stomach (Natural History Museum, London).

The Italian should be checked by a native speaker before wider release. Photos come from the repo's `images/` folder with their Wikimedia Commons credits shown in the lesson.
