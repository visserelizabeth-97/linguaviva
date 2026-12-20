# I segreti della pasta: module 1 in the new lesson format (20 Dec 2026)

The old module 1 of "I segreti della pasta e della pizza" ("Chi ha inventato la pasta? E perché tante forme?") is now four short lessons on one page, built on the Ice Age lesson engine:
[`lessons/pasta/index.html`](../lessons/pasta/index.html) `?l=marcopolo | napoli | forme | carbonara`. The course card `pasta-pizza` in index.html opens it (`externalHref`, `lessonCount:4`); the old A1/A2 module stays in the code but is no longer reachable from the card.

| Lesson | Questions (* = grammar slot, with its fallback) | Find in the chest |
|---|---|---|
| 1 Chi ha inventato la pasta? (Venice 1295, Marco Polo, the 1929 legend, Sicily 1154, 4,000-year-old noodles, timeline) | 1 Scegli · slot* (3 Completa) · A Numero · 6 Ascolta | La ciotola di noodles → Museum |
| 2 I mangiamaccheroni (Naples: leaf-eaters, the press, pasta drying in the street, eating with fingers, a king at the theatre) | 2 Vero o falso · slot* (4 Abbina) · 3 Completa · C Chi sono? | Il torchio → Museum |
| 3 Perché tante forme? (300+ shapes, funny names, shape and sauce, paccheri and stelline, orecchiette by hand) | I Quale foto · slot* (7 Tocca) · D Stima (23 kg a year) · 4 Abbina | La farfalla → Museum |
| 4 La carbonara (simplified: 5 ingredients, no cream, water + salt, crisp guanciale, eggs + pecorino + pepper, heat off) | 2 Vero o falso · slot* (6 Ascolta) · E fox chat (what next? why heat off?) · A Numero | The carbonara recipe → Cookbook; then Course complete + the **Chef** fox look |

- Photos: all from the repo's `images/` (Marco Polo mosaic, Faella spaghetti, Sommer's Naples macaroni factory, the Mangiamaccheroni postcard, fresh pasta board, fusilli, orecchiette, paccheri, carbonara, Colosseum). Drawings made for the course: bowl of noodles, pasta press, farfalla, plate of carbonara, ingredients, pot and pan, bowl with eggs.
- Opening screen: the lesson photo slowly zooms out, with soft steam.
- Storage: `lingualecta:pasta:<lesson>:v1`; summary `lingualecta:pasta:course` = `{lessons, cur, done, t}` (Ice Age now writes `t` too, so Home shows the course used last). The app reads it with `llPastaSum()` (progress, started, finished, Home card, Museum, Chef look).
- Grammar slots pass `own` examples in pasta words to `lessons/shared/ll-grammar.js` (steps g01.1, g41.1, g41.2, g02.2, g42.1, g03.1, g42.4, g42.7 had Ice Age sentences).
- Facts and sources: see the notes at the end of the page. The Italian should be checked by a native speaker.
