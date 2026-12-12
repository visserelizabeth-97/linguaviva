# LinguaLecta: how to make learners come back every day

Dec 12, 2026 · @Elizabeth Visser

## Start here: quick wins you can ship now

These 11 changes need no backend: everything lives in the browser storage the app already uses. Together they give learners a reason to return tomorrow, a visible sense of progress, and no dead ends. Ship them in this order. Paste the **shared context** first, then one prompt at a time, and test each change before starting the next.

| # | Change | Why it matters | Effort | Idea from |
| --- | --- | --- | --- | --- |
| 1 | Honest scoring | Skipped exercises currently save as 100% | Small | Site audit |
| 2 | Progress that moves | Home still shows “A1 · 0%” after a full module | Small | Both |
| 3 | Today card + one-tap Continue | Answers “what do I do now?” on arrival | Small–medium | Both |
| 4 | Forgiving streak + separate daily goal | The strongest single return mechanic | Medium | Both |
| 5 | “7 days of discovery” first-week challenge | Retention is most fragile in week 1 | Small (after 4) | Both |
| 6 | End-of-lesson recap + teaser | Turns each finish into a reason to come back | Small | Both |
| 7 | Gallery cleanup + Follow/Vote | First tile is currently a dead end | Small | Both |
| 8 | Learner-friendly Sign in + progress backup | Removes the developer note; protects progress | Small | Site audit |
| 9 | Installable web app | People forget websites; a home-screen icon fixes that | Medium | Both |
| 10 | Privacy-friendly analytics | You can't see who comes back yet | Small | Both |
| 11 | Today's Discovery | A fresh 2-minute reason to open the app each day | Medium + writing | Second report |

### Shared context (paste this before each prompt)

```text
You're editing LinguaLecta (formerly LinguaViva), an Italian-learning web app for curious adults. It's a static site on GitHub Pages at /linguaviva/ with no backend yet (Supabase accounts are planned but not switched on). All learner progress is saved in browser localStorage under the key "linguaviva:v1" (fields include profile, grammar, results, mistakes, notes, cards [spaced-repetition cards with due, intervalDays, ease, reps], journeys [where the learner is in each module], atlas, enrollments).

Pages: Courses (topic gallery > topic > course > modules), My Atlas, Pattern (49 A1 grammar steps), My Words, Sign in. A module is a 7-step journey: intro (prediction question + vocabulary warm-up) > story parts > exercises > "Make it yours" > finish screen with a collectible specimen. The home page also shows "L'insulto del giorno" with audio.

Rules: keep the current visual style (warm paper background, serif headings, terracotta accent, fox mascot). Never wipe or break existing saved progress; migrate old data safely. Everything must work at phone width (390px) and respect prefers-reduced-motion. When you're done, list exactly what you changed and how I can test it.
```

### Prompt 1: Honest scoring

```text
Fix lesson scoring so it reflects what the learner actually did. Today a learner can click Continue past the matching, fill-in and guess exercises without answering, and the lesson is still saved with comprehension 100 and grammar 100 and no mistakes.

Change it so that:
- Each exercise item ends up answered (right or wrong), revealed with "Show answer", or skipped.
- Score = correct / answered. Revealed items count as not correct but are never shown as failures. Skipped items are left out of the score, and the result records how many were skipped.
- Every wrong or revealed item is added to "mistakes", and its word or phrase gets a spaced-repetition card due today (or its existing card's interval is shortened).
- Learners can still move on without finishing (don't block navigation). Continue shows a gentle note, e.g. "2 exercises left. Finish them?" with "Finish" and "Skip for now".
- The finish screen shows the real result in friendly words ("7 of 9 right, nice!"), never a red failure state.
- Leave previously saved results as they are.
```

### Prompt 2: Progress that moves

```text
Replace the home page progress card ("Your progress · A1 · 0%", "My Words 0 Mastered", "Pattern 0 of 49") with progress that visibly changes after every session. Use the data already in linguaviva:v1:
- Modules finished (results/journeys with completedAt).
- Story parts read.
- Words in three states: Met (seen in a lesson or warm-up), Learning (has a card with reps >= 1), Known (recalled correctly at least twice and interval >= 7 days). Lead with Met until Known is above 0.
- Patterns practised vs mastered.
- Minutes learned this week: count active time on lesson and review screens, pausing after 60 seconds without interaction.

Add a "next milestone" line (e.g. "12 words to 50 known"), with milestones at 25, 50, 100, 250, 500 and 1000 words. Remove the overall "0%" level bar, or calculate it from modules finished at the current level so it never shows 0% after real work. After finishing the first module the card must clearly change.
```

### Prompt 3: Today card and one-tap Continue

```text
Add a "Today" card at the very top of the home page for returning learners (anyone with at least one started module). First-time visitors keep the current hero and gallery.

The card greets by time of day in Italian (Buongiorno / Buon pomeriggio / Buonasera, plus the name if set) and shows up to three tasks:
1. Continue reading: the large primary button. Shows course, module title and e.g. "Part 3 of 7 · about 5 min". Opens exactly where the learner left off (step and part from journeys). If that module is finished, point to the next module; if the course is finished, suggest the next playable course in the same topic.
2. Daily review: "N words ready · about 2 min" from cards that are due (max 10 per session). Hide when nothing is due.
3. Insult of the day: the existing insult with its audio button; counts as done once played or tapped.

Tick each task when it's done today (store per local date). When all visible tasks are done, show a small celebration (the fox + "Fatto! A domani"), once per day only. Move the topic gallery below the card under an "Explore" heading.
```

### Prompt 4: Forgiving streak and a separate daily goal

```text
Add a forgiving daily streak and a separate daily goal. Store them in linguaviva:v1 under habit: { streak, best, lastActiveDay, freezes, goalMinutes, goalHistory }, using the learner's local calendar date.

Streak:
- A day counts when the learner does at least ONE of: finishes a story part, finishes an exercise set, finishes a review of 5+ cards, or reads Today's Discovery (if it exists). Just opening the site does not count.
- Show a small flame and number in the header on every page. Tapping it opens a panel with current streak, best streak, this week as 7 dots, and freezes held.
- Freezes: start with 1, earn 1 for every 7 streak days, hold max 2. If a day is missed and a freeze is available, use it automatically and say kindly on the next visit: "Your fox kept your streak warm yesterday (1 freeze used)."
- If the streak breaks, never shame: "New streak, day 1. Your words and Atlas are all still here." Keep best.
- Celebrate days 3, 7, 14, 30, 50, 100 and 365 once each, with a short fox animation and an Italian line.

Daily goal (never affects the streak): learners choose 5, 10 or 15 minutes (default 10) on the Sign in / Your level page. Show it as a ring in the Today card that fills with active learning minutes. Reaching it gives a small check mark, nothing more.
```

### Prompt 5: “7 days of discovery” first-week challenge

```text
The streak from the previous change already exists. Now add a "7 giorni di scoperte" (7 days of discovery) welcome challenge for new learners.

- Show it in the Today card as 7 dots (Day 1 to Day 7). A dot fills on each day that counts for the streak.
- Days don't have to be consecutive, but all 7 must happen within 14 days of the first visit.
- On day 7, award a special Atlas item "Il primo tesoro dell'esploratore" with a short reveal animation, and give the learner the title "Esploratore / Esploratrice".
- If 14 days pass without finishing, quietly hide the challenge. No failure message.
```

### Prompt 6: End-of-lesson recap and next-chapter teaser

```text
Improve each module's finish screen (currently "Ottima lezione!" and "Next lesson"). Show, in order:
1. A short celebration: fox + confetti, under 1.5 seconds.
2. Recap: the module's 5 core words/phrases with audio buttons, the grammar pattern practised, the real score, and the specimen collected.
3. Streak and goal update (e.g. "Day 4" with the flame, and the goal ring).
4. A teaser for the next module: one intriguing A1/A2-level line in Italian with English underneath, ending on a question, e.g. "Ma il drago europeo nasconde un segreto... Chi e San Giorgio?". Add a teaser field (it + en) to every module and write teasers for all existing modules, based on the next module's title and content.
5. Buttons: "Continue: <next module title>" (primary) and "Done for today" (back to home).

At the end, list every teaser you wrote so a native speaker can check them.
```

### Prompt 7: Gallery cleanup with Follow and Vote

```text
Clean up the topic gallery so learners never land on an empty page.
- On the home gallery, order topics by their number of playable courses, most first. Topics with no playable course (currently Places & Travel, Philosophy & Psychology, Sports, Geopolitics) go last, show a "Coming soon" tag, and open a small panel instead of an empty topic page.
- On each topic page, show playable courses first. Replace the long "Coming soon" grid with one compact row, "Coming to LinguaLecta", showing at most 6 upcoming courses, each with a "Follow" button (save in linguaviva:v1 under follows), plus a "See all upcoming" link.
- Add a "Vote for the next course" link that opens MY_FORM_URL in a new tab. Put MY_FORM_URL as a clearly marked constant at the top of the code; I'll create a free form.
- When a followed course becomes playable, show a "New!" badge on it and a one-time note in the Today card.
```

### Prompt 8: Learner-friendly Sign in and progress backup

```text
On the Sign in page, remove the developer message ("Accounts aren't switched on for this copy... add the Supabase keys described in the deploy guide"). Replace it with: "Accounts are coming soon. For now, your progress is saved in this browser." Keep the developer instructions only in the README / deploy guide.

Then add:
- "Download my progress": downloads lingualecta-progress-YYYY-MM-DD.json with everything in linguaviva:v1 plus a format version.
- "Restore from a file": validates the file, shows what it contains (modules, words, streak), asks for confirmation, then replaces local data. Save the previous data under linguaviva:v1:backup so the restore can be undone.
- A one-time, dismissible reminder to download a backup after the first finished module, then again every 30 days.
```

### Prompt 9: Installable web app

```text
Make LinguaLecta installable and fast to reopen, keeping the same hosting (static GitHub Pages under /linguaviva/).
- Add manifest.webmanifest: name and short_name "LinguaLecta", start_url and scope "/linguaviva/", display "standalone", an id, theme and background colours from the current palette, and icons made from the fox logo at 192 and 512 px plus a 512 px maskable version. Add a 180 px apple-touch-icon.
- Add a service worker that caches the app for offline use: stale-while-revalidate for the HTML, cache-first for images and audio, versioned caches with old ones deleted on activate.
- Show an install prompt only after the learner finishes their first module. On Android and desktop Chrome, use the beforeinstallprompt event with an "Install LinguaLecta" button. On iPhone/iPad Safari, show short instructions (Share > Add to Home Screen). Dismissible; after dismissal, wait 14 days before showing it again.
- Do not add push notifications yet.

Tell me how to verify it in Chrome DevTools (Application tab) and on an iPhone.
```

### Prompt 10: Privacy-friendly analytics

```text
Add cookie-free analytics with GoatCounter. I'll create the account; put the site code in a clearly marked constant. Track page views plus these custom events, with no personal data: first_visit, module_started, module_finished, story_part_finished, exercise_answered (correct true/false), review_session_finished, streak_extended (streak length bucket 1 / 2-6 / 7-13 / 14+), freeze_used, today_all_done, install_prompt_shown, app_installed, backup_downloaded.

Also store the date of first visit locally and send "days since first visit" as a bucket (0, 1, 2-6, 7-13, 14-29, 30+) once per session, so I can estimate Day-1, Day-7 and Day-30 return rates. Add a footer line: "We count visits anonymously, without cookies."
```

### Prompt 11: Today's Discovery

```text
Add "La scoperta del giorno" (Today's discovery): a 2-3 minute mini-story that changes every day, using the same daily rotation as the insult of the day.

Each discovery has: a curiosity question as its title (Italian + English), a prediction with 3-4 options, a short A1 text of 4-6 sentences plus an A2 version (with tap-to-translate and audio like normal stories), the surprising answer, 3 key words that are added to the learner's review deck, and one comprehension question.

Show it as the second task in the Today card ("2 min"). Finishing it counts for the streak.

Create the data structure and write the first 14 discoveries, spread across the existing topics (e.g. "Quanti cuori ha un polpo?", "Perche i Romani lavavano i vestiti con l'urina?"). Rotate by day; when the list runs out, show the oldest one this learner hasn't seen yet. At the end, list all 14 so a native speaker can check the Italian.
```

## The combined plan

Both reports point the same way: make LinguaLecta a daily ritual for curious people, not a beautiful library they visit now and then. The plan: build the habit loop first, prove that people come back, and only then add more courses. That means **pausing new courses** until you have Day-7 data. You already have about a dozen playable courses, which is weeks of content for a new learner.

| Phase | When | What to build | Move on when |
| --- | --- | --- | --- |
| 0. Quick wins | Weeks 1–2 | Prompts 1–10 above | All 10 are live and analytics shows real visits |
| 1. The daily ritual | Weeks 3–6 | Today's Discovery (prompt 11) with 30 discoveries; polish daily review; choose a session length (2 / 5 / 15 min) and resume any segment; give the fox a personality on return and at milestones; split the 4.3 MB page so it loads fast on phones; a short onboarding: level → interests → first discovery → “save your progress” | A 4-week beta with 30–50 real Italian learners has started |
| 2. Accounts and reminders | Weeks 6–10 | Supabase accounts and cloud sync (offered after the first module); one opt-in daily reminder with curious copy (“Why did Romans write graffiti? 2 minutes”), sent by a scheduled function; weekly email summary; icon badge | Beta Day-7 return rate is known and improving |
| 3. Emotional investment | Months 3–4 | Atlas sets per course with tappable artifacts (Italian name, picture, words); explorer ranks; chapter titles as questions plus cliffhangers in every course; a Sunday quiz from the week's stories; a recommended learning path alongside free choice; a strong opening interaction in each chapter | Learners active on 3+ days a week is rising |
| 4. Scale | After retention is proven | New courses on a fixed rhythm (e.g. one module every Friday), led by Follow/Vote data; friend streak; native app wrapper; more languages; paid plan | — |

**How you'll know it works.** Track one main number: learners who do real learning on at least 3 different days a week. Behind it, watch Day-1, Day-7 and Day-30 return rates and modules finished per active day. After the beta, ask testers one question: “What would you miss if LinguaLecta disappeared tomorrow?” If they name their Atlas, the morning discovery or the stories, it's working. If they say “it looked nice”, it isn't yet.

**What not to build yet:** hearts or lives, gems and shops, competitive leaderboards, locking the next chapter until tomorrow, and guilt-tripping reminders. Both reports agree on all of these.

## How the two reports compare

The two reports agree on almost every big idea; they differ mainly in what each could see. The second report (“How to make users want to come back every day”) couldn't open the live site, so it worked from earlier descriptions. This audit tested the site but did less competitor and product thinking. Several of the second report's suggestions already exist on the site: prediction openers (“Dove ci sono draghi?”), My Atlas, the Pattern track and the A1/A2 switch. Its real value is in the ideas below that are new.

### Where they overlap

| Idea | This audit | Second report |
| --- | --- | --- |
| Home = what to do today, not a library | “Today” card | Today dashboard + big Continue button |
| Forgiving streak, separate from daily goal | Streak, freezes, separate goal | Flexible streak, rest days, separate goal |
| Win the first week | Guided first-week plan | “7 Days of Discovery” challenge |
| Visible language progress | Progress that moves after each session | “My Italian journey”: words, phrases, patterns |
| Daily spaced review | Build on the existing review cards | Daily review from words met in stories |
| Collections | Atlas sets with empty slots | Themed Atlas collections + explorer ranks |
| Cliffhangers between chapters | One-line teaser at the end of each module | Chapter titles as questions + teasers |
| Anticipation for new content | Vote for the next course; Friday releases | Follow upcoming courses; vote |
| Installable web app + gentle reminders | Manifest, service worker, 1 opt-in reminder | PWA, curiosity-based reminders |
| Sign up after first value | Offer accounts after the first module | Save progress after the first discovery |
| Measure behaviour | Day-1/7/30, streak share, analytics | Same, plus a beta and a main metric |
| What to avoid | Hearts, guilt, default leaderboards | Hearts, currencies, leaderboards, forced limits |

### What the second report adds

- **Today's Discovery**: a fresh 2-minute mini-story every day. The strongest new idea; it can reuse the insult-of-the-day rotation. Added as prompt 11.
- **Three loops, not one**: curiosity, mastery and collection, so someone who stops caring about the streak still has a reason to return.
- **Choose a session length** (2 / 5 / 15 min) and resume any segment.
- **A recommended path** alongside free choice, and a **Sunday quiz** to give the week a rhythm.
- **Show what people can now do** (“You can now ask questions with chi, che cosa, dove”), and separate words met from words truly recalled.
- **A fox with a personality**: witty and well-read, never guilt-tripping.
- **A beta plan**: 30–50 real learners for 4 weeks; main metric is people learning on 3+ days a week.
- **Pause new courses** until retention is proven.

### What only the site audit caught

- Skipped exercises are saved as 100% scores.
- Home progress stays at 0% after a full module.
- Places & Travel, the first tile, has no playable course; about 60 “Coming soon” cards versus about a dozen playable courses.
- A developer note about Supabase keys shows on the Sign in page.
- The site is one 4.3 MB file, which slows the first load on phones.
- On iPhone, web push only works once the site is added to the Home Screen, and sending push needs a small server.

### Numbers from the second report, checked

| Claim | Status |
| --- | --- |
| +14% Day-7 retention from a 7-day streak challenge | Confirmed. It was the opt-in “Streak Wager” test ([Duolingo blog](https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals/)). The same post reports a “Weekend Amulet” made learners 4% more likely to return a week later, which supports a weekend/holiday mode. |
| +3.3% Day-14 retention from separating streak and goal | Confirmed ([Duolingo blog](https://blog.duolingo.com/improving-the-streak)). |
| 7-day streak users 2.4× likelier to return next day | Confirmed, and correctly described as a correlation. |
| 43M Duolingo users on 7+ day streaks at end of 2025 | Not found in the Q4 2025 shareholder letter, which reports 52.7M daily users and no streak figures ([letter](https://investors.duolingo.com/static-files/961ce633-3cee-49d0-bd7a-2c63731d45fb)). Don't quote it until you find the original source. |
| Gamification effect size 0.49 (Sailer & Homner) | Plausible: that meta-analysis reports a larger effect on learning outcomes than on motivation. Its exact figure wasn't rechecked here. |
| Beta targets (Day-1 30–50%, Day-7 15–30%, Day-30 8–20%) | Their own goals, not benchmarks; the report says so. Reasonable stretch targets for a small, motivated beta. |

## Site audit summary

LinguaLecta already has the hardest part: stories people actually want to read. What it lacks is any reason to come back tomorrow. There is no streak, no daily goal, no reminder, and after finishing a full module the home page still shows **A1 · 0%**.

The five changes with the biggest expected effect, in order:

1. **Add a daily loop.** A streak where one short activity counts, a separate optional daily goal, and streak freezes so one missed day doesn't wipe it out.
2. **Make progress visible and honest.** Count modules finished, stories read and words learned, so the bar moves after every session. Fix scoring that records 100% when exercises are skipped.
3. **Give people a way to be reminded.** Make the site installable (manifest + service worker), then add one opt-in daily reminder by push or email once accounts are on.
4. **Put “Today” on the home page.** One 5-minute card: due word reviews, the next chapter, and the insult of the day.
5. **Remove dead ends.** Places & Travel, the first tile on the home page, has no playable course. Lead with what's playable and turn “Coming soon” into “Vote for the next course”.

Aim for a habit, not compulsion. The research shows the same mechanics that lift retention can make learning worse when they reward clicks instead of learning (see Guardrails).

## What LinguaLecta does well today

The product's core is strong. Most retention work at Duolingo went into making drills feel fun; LinguaLecta starts with content that is already interesting. Keep all of this:

- **A clear identity.** “Italian for curious minds” plus topics like dragons, Theranos, Casanova and CRISPR. Choosing what to learn feeds autonomy, one of the three needs self-determination theory links to intrinsic motivation.
- **A well-built lesson loop.** Each module opens with a prediction (“Where are there dragons?”), a vocab warm-up, then pays off the question mid-story (“You found the answer!”). That is a built-in curiosity gap.
- **Rich reading tools.** Tap-to-translate, audio with speed control, per-sentence English, and an A1/A2 switch on the same story.
- **Grammar tied to the story.** The Pattern track (49 A1 patterns) is practised inside modules, not in isolation.
- **Creative output.** “Make it yours” lets learners build and name their own dragon, which becomes a collectible in My Atlas. This is the investment step habit-forming products rely on.
- **No sign-up wall.** You can start learning instantly as a guest. Duolingo's own tests found delaying sign-up raised daily users.
- **Spaced repetition is already in the data model.** Words get review cards with ease and interval fields, and the home page offers “Practise 5 words”.
- **A daily hook exists.** “L'insulto del giorno” with audio is exactly the kind of small, varied daily reward that works. It just isn't connected to anything yet.

## Where users will drop off

I went through the live site as a new guest: home, every topic, a full Dragons module (A1), Pattern, My Words, My Atlas and Sign in, on desktop and at phone width. The biggest problem is not the lessons; it's everything around them. Ordered by expected impact:

| # | Finding | What I saw | Fix |
| --- | --- | --- | --- |
| 1 | No reason to return tomorrow | No streak, daily goal, calendar, reminder, web app manifest or service worker anywhere in the site | Daily loop + reminders (roadmap phase 1–2) |
| 2 | Progress looks like zero after real work | After completing a full module, home still shows “A1 · 0%”, “My Words 0 Mastered”, “Pattern 0 of 49” | Show modules finished, stories read, words seen; let words count as learned after first correct review |
| 3 | Scores don't reflect effort | I clicked through the matching and fill-in exercises without answering; the lesson was saved as 100% comprehension and 100% grammar, with no mistakes logged | Require an answer (or “Show answer”) per exercise; score what was answered; log misses to review |
| 4 | First tile is a dead end | Places & Travel (first tile, and the top reason people learn Italian) has 0 playable courses; Philosophy & Psychology also has 0; Sports and Geopolitics are locked | Lead with playable courses; collapse “Coming soon” into one “Vote for the next course” row |
| 5 | “Coming soon” outnumbers what's playable | About a dozen playable courses versus roughly 60 “Coming soon” cards across the gallery | Same as above, plus a visible release rhythm (“new module every Friday”) |
| 6 | Weak end-of-lesson moment | Finishing shows “Ottima lezione!” and a “Next lesson” button; no recap of words learned, no celebration, no teaser | Recap card, small celebration, a one-line cliffhanger for the next module |
| 7 | Progress can vanish | Sign-in page shows a developer note (“add the Supabase keys described in the deploy guide”); progress lives only in this browser's storage | Turn on accounts; until then hide the note and offer “Export/backup my progress” |
| 8 | No “what should I do now?” | Home opens with a hero and a topic gallery; the next step sits inside a collapsed progress card | A “Today” card at the top (roadmap phase 1) |
| 9 | Grammar track feels long | Pattern shows all 49 A1 steps at 0% in one list | Show the next 3 and a path; reveal the rest as you go |
| 10 | Heavy first load | The whole site is one HTML file of about 4.3 MB with images inlined | Split images out and lazy-load; cache with a service worker so day-2 opens are instant |

Nothing tells you whether users are dropping off, either: there's no analytics, and all progress is stored only in each visitor's browser.

## What the research says keeps language learners coming back

Retention is decided in the first week, and small daily mechanics beat big features. Most apps keep only a few percent of new users for a month: one 2026 benchmark puts average Day-30 retention at 4% ([Userpilot, citing UXCam](https://userpilot.com/blog/mobile-app-retention/)). Duolingo's retention team says the first seven days are the most fragile ([Lenny's Podcast](https://www.lennysnewsletter.com/p/behind-the-product-duolingo-streaks)). Duolingo reported 64.9M daily users in Q3 2026, up 29% a year, while prioritising better teaching over monetisation ([shareholder letter](https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm)).

### Measured effects of specific mechanics

| Mechanic | Measured effect | Source |
| --- | --- | --- |
| Streak | Learners on a 7-day streak are 2.4× more likely to come back the next day | [Duolingo blog](https://blog.duolingo.com/improving-the-streak) |
| Streak decoupled from daily goal (one lesson extends it) | +3.3% Day-14 retention, +1% daily learners; 7+ day streaks up over 40% | [Duolingo blog](https://blog.duolingo.com/improving-the-streak) |
| Streak milestone animation | +1.7% of new learners still active 7 days later | [Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit) |
| Delayed sign-up (learn first) | About +20% daily users | [First Round Review](https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker) |
| Red badge dot on the app icon | +6% daily users, then +1.6% more for v2 | [First Round Review](https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker) |
| Leaderboards | About +20% time spent, driven by the half of users who like competition | [TechCrunch](https://techcrunch.com/?p=2145036) |
| Friend Streak (shared streak) | +22% likelier to complete the daily lesson | [Duolingo blog](https://blog.duolingo.com/product-lessons-friend-streak/) |
| Reminder copy chosen by a learning algorithm | +0.5% daily users, +2% new-user retention | [Yancey & Settles, KDD 2020](https://research.Duolingo.com/papers/yancey.kdd20.pdf) |
| Home-screen widget | Clearly better retention, even after controlling for more committed users | [Duolingo blog](https://blog.duolingo.com/widget-feature) |
| Pre-filled progress (2 of 10 stamps given) | 34% finished vs 19% with an empty 8-stamp card | [Nunes & Drèze 2006](https://msbfile03.usc.edu/digitalmeasures/jnunes/intellcont/Endowed%20Progress%20Effect-1.pdf) |

### Principles behind those numbers

- **Lower the bar to keep the habit.** When Duolingo required the full daily goal to extend a streak, learners with “intense” goals were the least likely to have streaks. One lesson now counts, and the goal is tracked separately.
- **Forgive misses.** Streak freezes keep people going after a missed day instead of quitting once the number resets.
- **Vary the trigger.** Reminders lose power when the same message repeats; Duolingo's algorithm rotates templates to avoid that novelty decay.
- **Reward forward progress, not activity.** Duolingo moved to “Time Spent Learning Well” because counting sessions rewarded short, low-value visits. Daily quests that reward finishing the next unit or story raised real learning time; shorter lessons lowered it ([Duolingo blog](https://blog.duolingo.com/time-spent-learning-well)).
- **Stories correlate with commitment.** Duolingo users who read Stories have streaks about seven days longer on average (correlation, not proof) ([Duolingo blog](https://blog.duolingo.com/how-cohorts-and-correlations-help-us-better-understand-our-learners)). This is LinguaLecta's home ground.
- **Space the reviews.** Spaced retrieval beats massed retrieval with a large effect (g = 0.74) in a meta-analysis of 29 studies ([Educational Psychology Review, 2021](https://link.springer.com/10.1007/s10648-020-09572-8)).
- **Game elements help a little, if they meet real needs.** A meta-analysis of 35 interventions found a small positive effect of gamification on intrinsic motivation (g = 0.257), working through competence, autonomy and relatedness ([ETR&D, 2023](https://link.springer.com/article/10.1007/s11423-023-10337-7)).
- **Close the loop: trigger, action, reward, investment.** Nir Eyal's Hook model describes habit products as a repeating cycle; the investment step (something the user builds) makes the next visit more likely ([Fortune](https://fortune.com/2017/01/11/nir-eyal-hook-model/)). LinguaLecta has the action, reward and investment; it is missing the trigger.

## Roadmap of changes

Phase 1 needs no backend: everything can live in the existing `linguaviva:v1` browser storage. Phases 2 and 3 need accounts (the Supabase setup you've already planned).

### Phase 1: the daily loop (no backend, about 1–2 weeks)

1. **Streak.** Count consecutive local calendar days with at least one *qualifying* activity: one story part, one exercise set, or a 5-card word review. Show a small flame and number in the header on every page. Store `{count, lastDay, best, freezes}`.
2. **Streak freezes.** Start everyone with 1 freeze; earn another for each 7-day stretch, hold max 2. Spend one automatically on a missed day and say so kindly next visit (“Your fox kept your streak warm”).
3. **Daily goal, separate from the streak.** Let users pick 5, 10 or 15 minutes in Sign in / Your level. Fill a ring as they go; never let missing the goal break the streak.
4. **A “Today” card at the top of the home page.** Three items: review due words (from the existing cards), continue the next chapter, and the insult of the day. Tick them off as done; a finished card gives a small celebration.
5. **Progress that moves.** Replace “A1 · 0%” with numbers that change every session: modules finished, stories read, words met, minutes this week. Give a head start: count the warm-up words as “met” immediately (endowed progress).
6. **Honest scoring.** Each exercise needs an answer or an explicit “Show answer”. Score only answered items, save misses into “My mistakes” and the review deck.
7. **A real end-of-lesson moment.** Recap card: words learned (with audio), the pattern practised, the specimen collected, streak +1. End with a one-line Italian teaser for the next module, e.g. “Ma il drago europeo nasconde un segreto…”. An open question pulls people back.
8. **Front-load what's playable.** Order tiles by number of playable courses. Hide topics with none, or show one “Coming soon” row with a “Vote for the next course” button. Vote counts are a cheap commitment that brings people back for the release.
9. **Milestones.** Small celebrations at streak days 3, 7, 14, 30, 50, 100 and at the first finished course.
10. **Hide the developer note** on Sign in, and add “Download a backup of my progress” until accounts exist.

### Phase 2: reminders and the first week (about 2–4 weeks)

1. **Make it installable.** Add a web app manifest and a service worker. Cache the app so day-2 opens are instant and work offline. On iPhone, web push only works for sites added to the Home Screen (iOS 16.4+), and permission can only be asked after a tap, so add a gentle “Add LinguaLecta to your home screen” prompt after the first finished module ([WebKit](https://webkit.org/?p=13878)).
2. **One opt-in reminder a day.** Ask for permission only after the first module, never on page load. Let users choose the time. Rotate the message from a pool (the insult of the day, a story cliffhanger, “your streak is at 6”) so it doesn't go stale. Sending push needs a small server, e.g. a scheduled Supabase function; GitHub Pages alone can't send it.
3. **Accounts with “save your progress”.** Keep guest mode, but after the first module offer to save progress across devices. That's the moment Duolingo found works best.
4. **Email as a second channel.** A short weekly email: what you learned, your streak, the new module of the week. Users choose daily, weekly or never.
5. **A first-week plan.** Days 1–7 get a guided path (e.g. Dragons modules 1–5, one per day) with a visible 7-day track and a reward at day 7.
6. **Badge the icon.** Use the Badging API to show a dot when today's activity isn't done yet; it's supported for installed web apps.
7. **Add privacy-friendly analytics** so you can measure Day-1, Day-7 and Day-30 retention (see How to measure it).

### Phase 3: depth and social (after the basics prove out)

1. **A release rhythm.** “New module every Friday”, announced on the home page and in the weekly email. Make Adventures multi-day, one chapter per day.
2. **Collections that pull you forward.** Turn My Atlas into sets: “The 5 dragons”, “The ricettario”. Show empty slots for the ones still to collect.
3. **Shareable creations.** Let people share their dragon (or fantasy world) as an image card with its Italian description.
4. **Friend streak.** Two people share one streak; both have to show up. Simpler than leagues and fits a “curious minds” audience better.
5. **Optional weekly league.** Only if analytics show users want competition, and only on points for real learning (finished stories, correct reviews).
6. **Monthly challenge.** Based on finishing things (e.g. “read 10 stories in December”), not raw points, with a collectible for completing it.

## Guardrails: sticky without being toxic

Use these mechanics to build a learning habit, not a compulsion. Researchers analysing nine years of Duolingo forum posts plus 15 interviews documented gamification misuse: learners gaming the system, “dark nudges”, compulsion and herding ([Hadi Mogavi et al., L@S 2022](https://arxiv.org/pdf/2203.16175.pdf)). A 2026 PCWorld column describes farming easy XP to protect a streak and league rank while making no progress ([PCWorld](https://www.pcworld.com/article/2924235/duolingo-got-easier-when-i-paid-for-it-that-was-the-problem.html)). LinguaLecta's brand is curiosity, so these rules protect it:

- **Only real learning counts.** The streak, goal and any points come from reading, answering and reviewing, never from opening the page or tapping through.
- **Forgiving by default.** Freezes, a “holiday mode” that pauses the streak, and kind copy when a streak ends, with a clear way to start again.
- **One reminder a day at most**, at a time the user picks, off by default until they opt in. Stop after a week of ignored reminders and send one “we'll be here” note instead.
- **No guilt-tripping or fake urgency.** The fox can tease (that's on-brand with the insult of the day), but never shames.
- **No hearts or lives** that block learning after mistakes. Mistakes go to review.
- **Competition is opt-in.** Leagues, if you add them, are a choice, not the default home.
- **Reward finishing, not bingeing.** Duolingo found learners who binge are more likely to quit than those who pace themselves ([Duolingo engineering blog](https://making.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals)). Cap daily rewards after the goal is met.

## How to measure it

You can't improve retention you can't see, so add measurement before or alongside phase 1. A cookie-free tool such as Plausible or GoatCounter works on GitHub Pages; once Supabase accounts are on, log events there too.

| Metric | What it tells you | Benchmark to beat |
| --- | --- | --- |
| Day-1 retention | Did the first visit land? | 25% average across apps ([Userpilot](https://userpilot.com/blog/mobile-app-retention/)) |
| Day-7 retention | Is a habit forming? | 8% average |
| Day-30 retention | Has it become part of their life? | 4% average |
| Share of active users on a 7+ day streak | Strength of the daily loop | Over half of Duolingo's daily learners ([Duolingo blog](https://blog.duolingo.com/improving-the-streak)) |
| Modules finished per active day | Real learning, not just visits | Set your own baseline in week 1 |
| Reminder opt-in rate and opens | Is the trigger working? | Set your own baseline |

Events to log: first visit, module started, module finished, exercise answered (right or wrong), review done, streak extended, freeze used, reminder sent and opened, install. Change one thing at a time and compare a week before and after, or split visitors in two once traffic allows.

## Sources

Site audit: [LinguaLecta](https://visserelizabeth-97.github.io/linguaviva/), walked through on 12 December 2026 as a new guest.

- [Duolingo: Improving the streak](https://blog.duolingo.com/improving-the-streak)
- [Duolingo: How the streak builds habit](https://blog.duolingo.com/how-duolingo-streak-builds-habit)
- [Duolingo: Product lessons from Friend Streak](https://blog.duolingo.com/product-lessons-friend-streak/)
- [Duolingo: Time Spent Learning Well](https://blog.duolingo.com/time-spent-learning-well)
- [Duolingo: The widget](https://blog.duolingo.com/widget-feature)
- [Duolingo: Cohorts and correlations (Stories)](https://blog.duolingo.com/how-cohorts-and-correlations-help-us-better-understand-our-learners)
- [Duolingo engineering: How streaks keep learners committed](https://making.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals)
- [Yancey & Settles (2020), A Sleeping, Recovering Bandit Algorithm for Optimizing Recurring Notifications](https://research.Duolingo.com/papers/yancey.kdd20.pdf)
- [First Round Review: The tenets of A/B testing from Duolingo's growth lead](https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker)
- [TechCrunch: Duolingo leaderboards](https://techcrunch.com/?p=2145036)
- [Lenny's Podcast: Behind the product, Duolingo streaks](https://www.lennysnewsletter.com/p/behind-the-product-duolingo-streaks)
- [Duolingo Q3 2026 shareholder letter](https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm)
- [Userpilot: Mobile app retention benchmarks 2026](https://userpilot.com/blog/mobile-app-retention/)
- [Nunes & Drèze (2006), The Endowed Progress Effect](https://msbfile03.usc.edu/digitalmeasures/jnunes/intellcont/Endowed%20Progress%20Effect-1.pdf)
- [Meta-analysis: spacing out retrieval practice (Educational Psychology Review)](https://link.springer.com/10.1007/s10648-020-09572-8)
- [Meta-analysis: gamification and intrinsic motivation (Educational Technology Research and Development, 2023)](https://link.springer.com/article/10.1007/s11423-023-10337-7)
- [Hadi Mogavi et al. (2022), When Gamification Spoils Your Learning](https://arxiv.org/pdf/2203.16175.pdf)
- [PCWorld: Duolingo got easier when I paid for it](https://www.pcworld.com/article/2924235/duolingo-got-easier-when-i-paid-for-it-that-was-the-problem.html)
- [WebKit: Web Push for Web Apps on iOS and iPadOS](https://webkit.org/?p=13878)
- [Fortune: Nir Eyal's Hook Model](https://fortune.com/2017/01/11/nir-eyal-hook-model/)
