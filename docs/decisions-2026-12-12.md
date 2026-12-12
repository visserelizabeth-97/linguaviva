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
