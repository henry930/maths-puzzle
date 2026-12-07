# 🧠 Maths Puzzle Arcade

Fun, visual maths games for GCSE students — 19 games, 100+ separate questions in each GCSE game (being rolled out game by game), player profiles with points, and a class board for teachers. Works on phones and desktops; no installation, no server.

**Play:** open `index.html` (or the GitHub Pages link once enabled).

Games: Make 24 · Number Grid · Digit Detective · KenKen · Sudoku · River Crossing · Klotski · One-Stroke · Nim & Chomp · Chance Lab · Angle Hunter · Transform Quest · Balance Scale · Line Hunter · Number Match · Power Merge · Fraction Factory · Percent Shop · Trig Trail (GCSE trigonometry, all 9 knowledge points) · Measure Master (area, perimeter, volume and surface area) · Data Detective (GCSE statistics) · Ratio Rally (GCSE ratio and proportion) · Number Ninja (GCSE number skills) · Sequence Sprint (GCSE sequences and nth term) · Algebra Arena (GCSE algebra skills) · Equation Engine (equations, functions and graphs) · Shape Sleuth (Pythagoras, shapes, similarity, vectors, circle theorems) · Gap Closer (mixed skills that fill the last GCSE gaps) · Why Wizard (reasons, constructions, circle proofs).

Progress is stored in each browser (localStorage). Students can tap *Share my progress* to copy a code; teachers paste codes into the *Class board*.

## Words we use
- **Question** = one entry in a game's list (“Question 17/126”). Each question has its own URL (`/chance/#17`), is cleared once, and **a question link always opens the same question** (same numbers and answer on every visit and for every player; the first variants of a question are fixed in `pickJ`/`seedBlock`, and the setup randomness is seeded from the game and number in `openGame`). Pressing “New equation/…” or failing a try gives fresh variants. Never call a question a “level”.
- **Level** = how hard it is for the student: Easy / Medium / Hard (difficulty 1–10 in the tags; the profile shows the level a student has reached for each knowledge point).
- Question names are written “skill · easy|medium|hard”; the profile groups questions with the same skill. In the code a game's list of questions is still called `levels` (and `lv` is the question number): internal names stay so saved progress and links keep working.
- Every GCSE game needs **at least 100 questions**. Done so far: Break Bracket, Balance Scale, Ball Factory, Power Balance, Chance Lab (126), Fraction Factory (127), Percent Shop (130), Factorise It! (105), Transform Quest (111). Not part of the rollout: Angle Hunter, Line Hunter, Quadratic Factoriser. A template that can ask several kinds of question is split so each kind is its own question (see `ENT` in `src/chance.js`, `makeEntries` in `src/quiz.js`).

## Rebuild
`index.html` is generated from `src/` (JS modules + `style.css`):

```
python3 build.py
```

## Game URLs
Each game has its own address, e.g. `/balance/`, `/sudoku/`, `/g24/`, `/p2048/`. `build.py` generates these folders.

## Accounts & online database (Supabase, free)
1. Create a free project at https://supabase.com (Project → New).
2. Open `supabase.sql`, change `CHANGE_ME_teacher_key` to your own teacher key, then run the whole file in **SQL Editor**.
3. In **Project Settings → API** copy the **Project URL** and the **anon public** key.
4. Paste them into `src/config.js` (`window.PZ_CFG={url:'…',key:'…'}`), run `python3 build.py`, commit and push.

Without these settings the arcade still works, but accounts are stored only in each device's browser.
Stored online: players (name + hashed PIN), progress, and an event log (`pz_events`) of every wrong answer with the question, typed answer, expected answer and error type, for later strength/weakness analysis.

## Question tags (for recommending questions by student level)
Every generated question can carry tags, so later we can match questions to what each student has mastered.
- `src/tags.js` holds the shared vocabulary (`TAXO`, English + Chinese labels). Tag ids are stored in the online event log, so **never rename an id** – only its label.
- A game opts in with `qmeta(lv)` (question-level tags, shown as chips under the question name) and sets `ctx.q = {tags, ops, steps, diff, score, eq}` for each question it generates. `ctx.q` is attached to every `wrong` and `complete` event; `ctx.perf` (moves vs best, undos, hints, restarts) is attached to `complete`.
- All 12 GCSE Maths games are tagged: Balance Scale, Break Bracket, Factorise It!, Quadratic Factoriser, Line Hunter, Ball Factory, Fraction Factory, Percent Shop, Chance Lab, Angle Hunter, Transform Quest. Balance tags itself (`src/balance.js`); the others are in `src/qtags.js` (loaded last), with one `ctx.q = tagX(...)` line in each game where the question is created.
- Quiz-style games (fraction, percent, chance, angles) now also log a `right` / `wrong` event for every question (with `typed`, `expect`, `err`), and a `fail` event when a question is not passed, so per-tag success rates can be worked out later.
- Question tags: `tags` = true every time the question is asked, `sometimes` = only for some of its random versions (shown as grey dashed chips when there is no common tag).
- Balance Scale is tagged in detail: operations needed (`op-add/sub/mul/div`, `only-*`), length (`steps-1/2/3`), `x-one-side` / `x-both-sides`, `neg-const`, `neg-answer`, `fractions` (+ `frac-unit`, `frac-nonunit`, `frac-both`), `big-numbers`; difficulty 1–10 (`score` = same on a finer scale).
- `node tools/export-tags.js` first checks that the "shortest solution" of thousands of generated questions really solves them, then writes `data/question-tags.json` and `data/question-tags-<game>.csv` (one row per question). Add a game id to `games` in that script once it has `qmeta`.

## My level (profile setting)
- In the profile (👤 button, on every page) a student picks **Auto / Easy / Medium / Hard**. Auto = no limit (the old behaviour). With a level chosen, every suggested question (after a question, and the question a game card opens) is of that level only; the level pills still let a student open any question by hand.
- When every question of the level in a game is cleared, that game moves the student up to the next level that has questions (a level a game has no questions in is skipped), shows "🎉 Level up", and remembers it. The upgrade is per game; the profile setting is the starting level for every game.
- Data: `u.pl = {b, t}` (profile choice, b = 0/1/2 or null) and `u.st[game].up = {b, t}` (automatic upgrade). The newest of the two wins, so choosing a level again in the profile overrides an earlier upgrade. Both sync with the rest of the progress (`mergeData`, newest wins).
- Logic: `nqEffBand` / `nqPick` in `src/nextq.js` (pure, tested by `node tools/test-nextq.js`), `levelOf` / `setMyLevel` / `startLv` in `src/core.js`. Games without level tags (no `qmeta`) are unchanged.

## Trig Trail (GCSE trigonometry)
- Question bank: `data/trig-questions.json` (174 questions, 9 knowledge points). Build with `node tools/build-trig-bank.js`, check every answer independently with `python3 -I tools/verify_trig_bank.py data/trig-questions.json`.
- Only knowledge points listed in `RELEASED` in `tools/make-trig-src.js` are in the game; run `node tools/make-trig-src.js` to regenerate `src/trigdata.js` (do not edit by hand). All 9 knowledge points are released (174 questions); 65 numeric questions also give fresh numbers on "Try another" (solvers in `src/trig.js`, checked by a coordinate-based second method in `tools/test-trig.js`).
- `node tools/test-trig.js` re-derives answers for every level and 11,200 replay variants.
- Intro clips: `audio/trig/<n>.mp3` (Kokoro af_heart).

## Shared calculator pad (`src/calc.js`)
- One library for every game that needs a calculator-style number pad: `Calc.evaluate` (safe expression evaluator: + − × ÷ ^ x² √ ( ) π Ans sin cos tan sin⁻¹ cos⁻¹ tan⁻¹, degrees), `Calc.key` (the key logic, a small state machine), `Calc.pad` (the keypad).
- Turn it on with `calc:true` in `mountQuiz(...)` (the answer box becomes the calculator line; ✓ submits a plain number, = works out a sum) or `numpad(onKey,{calc:true})`. Games without the option are unchanged.
- `node tools/test-calc.js` checks the evaluator against an independent reference on ~3,900 random expressions plus the key logic.

## Measure Master (area, perimeter, volume, surface area)
- Source: `src/measure.js` (generated questions: each variant of each question type is its own entry, 111 entries, easy/medium/hard). Pictures are drawn in the same file.
- `node tools/test-measure.js [samples] [--show]` stress-tests every entry (finite answers, decimals, valid tags, no NaN in text or pictures); `--show` prints worked samples.
- Linked to the GCSE map as game id `measure` in `tools/gcse-map-src.txt` (perimeter, area, compound, circles, arcs and sectors, prisms, cylinders, pyramids, cones, spheres, composite solids, frustums).
## Data Detective (GCSE statistics)
- Source: `src/stats.js` (generated questions: each variant of each question type is its own entry, 102 entries, easy/medium/hard). Charts (bar, pictogram, pie, line, stem-and-leaf, scatter, polygon, histogram, cumulative frequency, box plot) are drawn from the question's own data in the same file, and every plotted value sits on a gridline so it can be read exactly.
- `node tools/test-stats.js [samples] [--show]` stress-tests every entry (finite positive answers, at most 2 decimals, valid tags, no NaN in text or pictures).
- Linked to the GCSE map as game id `stats` in `tools/gcse-map-src.txt` (tally, pictograms, bar/pie/line graphs, stem-and-leaf, averages, frequency tables, grouped data, quartiles, box plots, scatter graphs, histograms, cumulative frequency, sampling).

## Ratio Rally (ratio, proportion and rates of change)
- Source: `src/ratio.js` (107 entries, easy/medium/hard). Every question is built backwards from whole numbers so answers are exact; "which is better" questions ask for 1 or 2.
- `node tools/test-ratio.js [samples] [--show]` stress-tests every entry. Linked to the GCSE map as game id `ratio` (covers all 26 ratio, proportion and rates points with Measure Master's unit-conversion questions).

## Number Ninja (number skills)
- Source: `src/numbers.js` (117 entries, easy/medium/hard). Place value, decimals, negatives, BIDMAS, rounding, estimating, bounds, multiples, divisibility, prime factors, HCF/LCM, reciprocals and surds (answers are the number the question asks for, e.g. the coefficient of the root). Negative answers use the − key.
- `node tools/test-numbers.js [samples] [--show]` stress-tests every entry. Linked to the GCSE map as game id `numbers` (covers most of the Number area: 70/79 points).

## Sequence Sprint (sequences and nth term)
- Source: `src/sequences.js` (103 entries, easy/medium/hard). Continuing and describing sequences, term-to-term rules, special and geometric sequences, nth term of linear and quadratic sequences, testing whether a number is in a sequence. Yes/no questions are answered 1 or 0.
- `node tools/test-sequences.js [samples] [--show]` stress-tests every entry. Linked to the GCSE map as game id `sequences` (covers all 7 sequence points).

## Algebra Arena (substitution, formulae, inequalities, equations)
- Source: `src/algebra.js` (106 entries, easy/medium/hard). Substitution (including negatives), collecting like terms, using and writing formulae, rearranging, identities and proof, inequalities with integer solutions, equations with brackets and unknown on both sides, forming equations.
- `node tools/test-algebra.js [samples] [--show]` stress-tests every entry. Linked to the GCSE map as game id `algebra`.

## Equation Engine (simultaneous and quadratic equations, functions, graphs)
- Source: `src/solving.js` (102 entries, easy/medium/hard). Simultaneous equations, quadratics by factorising, formula and completing the square, quadratic graphs, function notation, composite and inverse functions, lines (midpoint, length, gradient), real-life graphs, circle equations, transforming graphs.
- `node tools/test-solving.js [samples] [--show]` stress-tests every entry. Linked to the GCSE map as game id `solving`.

## Shape Sleuth (Pythagoras, shapes, 3D, similarity, vectors, circle theorems)
- Source: `src/shapes.js` (100 entries, easy/medium/hard). Pythagoras (hypotenuse, shorter side, coordinates, triples, rhombus and isosceles problems), properties and symmetry of shapes, 3D solids and nets, congruence, similar shapes (length, area and volume scale factors), vectors, circle theorems, fractional and negative enlargements, loci, scale drawings.
- `node tools/test-shapes.js [samples] [--show]` stress-tests every entry. Linked to the GCSE map as game id `shapes`. Constructions with ruler and compasses are not covered (they need drawing tools).

## Gap Closer (the last GCSE gaps)
- Source: `src/gaps.js` (114 entries, easy/medium/hard). Calculator use, HCF/LCM from prime factors, comparing fractions, mixed numbers, fractions of quantities, percentage multipliers, answers in terms of π, expanding two and three brackets, algebraic fractions, trial and improvement, iteration, graph skills (simultaneous, quadratic, cubic/exponential, regions, tangents), protractor, combining transformations, relative frequency, set notation, conditional probability, types of data and misleading graphs.
- `node tools/test-gaps.js [samples] [--show]` stress-tests every entry. Linked to the GCSE map as game id `gaps`. The remaining map gaps need drawing tools or written reasoning (constructions, proofs, giving reasons, questionnaires).

## Why Wizard (reasons, constructions, circle proofs, questionnaires)
- Source: `src/reasons.js` (102 entries, easy/medium/hard). Name the angle fact behind a calculation (the options are numbered in the question), angles with algebra, parallel lines and polygons, circle theorem reasons and proofs, facts about constructions (bisectors, perpendiculars, triangles, loci) and questionnaires. Yes/no and true/false questions use 1 and 0.
- `node tools/test-reasons.js [samples] [--show]` stress-tests every entry. Linked to the GCSE map as game id `reasons`. It tests the reasoning and facts behind constructions; it does not provide a drawing canvas for compasses and ruler.

## Figures in questions
Geometry, graph and coordinate questions now show a drawn figure instead of only words. The shared helpers live in `src/figs.js` (`FG`): coordinate planes with lines, curves, regions, vectors and circles; angle diagrams (straight lines, parallel lines, triangles, quadrilaterals); circle-theorem diagrams; right triangles with squares on the sides; cuboids and other solids; protractor; number lines for inequalities; and pattern pictures. `node tools/show-figs.js <game>` writes a page with one sample of every question so the pictures can be checked by eye.

## Quadratic Quest (`quadratics`)
101 questions, easy to hard, all about GCSE quadratics: expanding, factorising, solving by factorising, roots and graphs, turning points (max/min), completing the square, the formula and discriminant, sum/product of roots, word problems, inequalities, transformations and lines meeting parabolas. Most graph questions show the parabola. Test: `node tools/test-quadratics.js`.

## Simultaneous Showdown (`simult`)
102 questions on simultaneous equations: solving from graphs, checking solutions, elimination, substitution, forming from words, unknown coefficients, symmetric tricks, number of solutions, lines and shapes on a graph, parallel/identical lines, and a line meeting a curve. Tags `si-*`; test with `node tools/test-simult.js 300`.

## Power Balance split: Power Balance, Log Lab, Standard Form Sprint
Power Balance (`indices`, src/indices.js) now keeps powers, roots, indices and index equations. Its log levels became **Log Lab** (`logs`, same file, picked by level name via `IS_LOG`), extended to 109 levels with per-base generators `LB*`. Its standard-form levels became **Standard Form Sprint** (`standform`, src/standform.js, 106 questions, tags `sf-*`, test with `node tools/test-standform.js 300`). Growth and decay levels were removed because Percent Shop already has compound growth and depreciation. Level numbers changed, so saved progress for Power Balance restarts at the matching levels.

## “Show me how” lessons (shared engine)
The animated, voiced lesson engine now lives in `src/tutor.js` (`openTut(lesson)`, helpers `tb tt tbar tbox TF ctr`). A game registers a lesson with `TUTREG[id]={name,tags,gen(),frames(params)}` and adds `tutBtn(id)` to a question's `vis`; one global click handler opens it (random worked example each time, “Another example” gives a new one). Done so far: Power Balance (own list), **Standard Form Sprint** (`sf-move, sf-small, sf-expand, sf-expand-small, sf-rule, sf-cmp, sf-mul, sf-div, sf-add, sf-pow`). Next: Simultaneous Showdown, Log Lab (new questions), Quadratic Quest, then the older games.
## Vector Voyage (`vectors`)
119 questions on vectors: reading column vectors from a grid, vectors from coordinates, adding/subtracting, scalar multiples, magnitude, parallel vectors, midpoints and ratio points, translations, vector geometry in a triangle (OA = a, OB = b) and parallelograms, vector equations, collinear points and vectors in context (velocity, journeys). Column vectors are shown with the `.cvx` style. Tags `vc-*`; test with `node tools/test-vectors.js 300`.

## Fraction Fusion (algebraic fractions)
`src/algfrac.js`, id `algfrac`, 102 questions: simplifying (factorise and cancel), adding and subtracting, multiplying and dividing, equations with fractions, values that are not allowed, substitution and word problems. Test with `node tools/test-algfrac.js`. The old "how to play" text box under each game was removed.

## Function Factory (functions)
`src/funcs.js`, id `funcs`, 106 questions: function values, solving f(x) = k, composite and inverse functions, graphs of f(x), transformations, domain and range, function machines and context. Test with `node tools/test-funcs.js`.

## Size It Up (`sizeup`, Basic Skills Practice)
Unit conversion (l/ml, kg/g, tonnes, m/cm/mm, km/m, cm³ and ml), map scales and plans, number comparison (whole numbers, decimals, negatives, fractions, ordering, number lines) and naming number types (even/odd, prime, composite, square, cube, triangular, factors, multiples, integer/decimal, positive/negative, rational/irrational). 201 entries (easy/medium/hard) in `src/sizeup.js`; "tap the answer" questions use the Trig Trail multiple-choice mechanism, numeric ones the calculator pad. Check with `node tools/test-sizeup.js`.

## Maths Word Bank (`glossary`)
Every GCSE maths word with its meaning: 375 words in `src/glossdata.js` (topic id | word | tier | meaning | example), grouped by the topics in `data/gcse-spec.json`. Three tap-the-answer question kinds (find the word from its meaning, what does it mean, word from an example), 125 entries: area x kind x easy/medium/hard, one per topic, and boss mixes. Words that could both fit a meaning (nested shapes, near-synonyms) never appear as options together: see `GROUPS` in `src/glossary.js`. To add a word, add one line to `glossdata.js`, then run `node tools/test-glossary.js`.

## Next question (adaptive rule, `src/nextq.js`)
After every cleared question the game picks the next one from the player's record (`u.st[game]`: `h` = last 40 attempts, `mode` = training setting) and `done`. Only games with `qmeta` use it; a game can override with `nextRule`, or tune `G.nq={struggle,secure,prior}`.
- **Skill** = question name without ` · easy|medium|hard`. **Level** = difficulty band (Easy / Medium / Hard).
- **Struggling** (on this skill): recent accuracy < 50% over 3+ tries, or the last 3 tries failed, or this clear took many fails/hints (unless the skill is already secure).
- **Rules:** struggling -> stay on the same skill and level (fresh numbers, then another question of the same skill and level) · not struggling, normal -> same level, different skill (the one needing work most / seen longest ago; when that level is finished everywhere, *Next level*) · not struggling, intensive -> same skill, one level up (at the top of the skill, start the neediest other skill at its easiest unfinished question).
- **Stuck too long:** after 6 "stay on this" in a row (same skill and level; `G.nq.stuckAfter`) the win screen does not auto-advance but asks *Do you want to play other games for a bit?* with three buttons: ✏️ Basic skills practice (opens that menu category), 🎮 Other games, Keep going ▶. The counter then restarts.
- **Setting:** each player has *Normal / Intensive training* per game, in the 👤 profile inside the game (`u.st[game].mode`, synced).
- `node tools/test-nextq.js [students] [--show]` simulates strong / weak-at-one-skill / weak-overall / middling students in both modes and checks every recommendation against the rules above.

## Surd Squad (surds)
`src/surds.js`, id `surds`, 102 questions: square roots, simplifying, adding, multiplying, dividing, expanding brackets, rationalising, exact lengths and areas, solving, and rational versus irrational. Test with `node tools/test-surds.js`.

## Locus Lab (loci)
`src/loci.js`, id `loci`, 102 questions: construction facts, perpendicular and angle bisectors, circles and arcs, loci, goat-on-a-rope areas, scale drawings, points equidistant from lines, and loci on a coordinate grid. Many questions show a diagram. Test: `node tools/test-loci.js`.

## Set Sorter (sets)
`src/sets.js`, id `sets`, 102 questions: set notation on two- and three-set Venn diagrams, union and intersection counting, listing sets, subsets and set-builder, membership, worded and algebra problems, probability from a Venn diagram. Test: `node tools/test-sets.js`.

## Histogram Hunt (hist)
`src/hist.js`, id `hist`, 103 questions: frequency polygons, reading histograms, frequency density, unequal class widths, cumulative frequency graphs, estimates from grouped data. Almost every question shows a graph. Test: `node tools/test-hist.js`.

## Precision Workshop (precision)
`src/precision.js`, id `precision`, 143 questions: reading and using a protractor (both scales), combining transformations (reflections, rotations, translations, enlargements, parallel and intersecting mirrors), and exact answers in terms of π (circles, sectors, arcs, cylinders, cones, spheres). Test: `node tools/test-precision.js 300`.

## Data Doubts (datadoubts)
`src/datadoubts.js`, id `datadoubts`, 129 questions: types of data and frequency tables, misleading graphs and averages (bar charts with cut axes), conditional probability from two-way tables, bags and Venn tables, fair or biased dice, spinners and coins (with dice-roll bar charts). Test: `node tools/test-datadoubts.js 300`.

## Iteration Station (iterate)
`src/iterate.js`, id `iterate`, 105 questions: trial and improvement (1 and 2 d.p.), iteration formulas, calculator skills (brackets, powers, roots, fractions, compound interest), expanding three brackets. Test: `node tools/test-iterate.js 300`.

## Graph Gallery (graphgal)
`src/graphgal.js`, id `graphgal`, 101 questions, every one with a figure: cubic, reciprocal and exponential graphs, coordinates in four quadrants, inequality regions, quadratics read from a graph, tangents to a circle. Test: `node tools/test-graphgal.js 300`.

## Fraction Workout (fracwork)
`src/fracwork.js`, id `fracwork`, 100 questions: comparing and ordering fractions, adding/subtracting and multiplying/dividing mixed numbers, one quantity as a fraction of another, worded fraction problems, percentage multipliers. Test: `node tools/test-fracwork.js`.

## Show-me-how lessons: Fraction Workout
`src/tutfw.js` holds six animated lessons (compare fractions, add mixed numbers, multiply mixed numbers, one quantity as a fraction, worded problems, percentage multipliers). `TM_FW` maps the groups CO, MA, MM, QF, WP, PM onto them via `att()` in `fracwork.js`.

## Show-me-how lessons: Simultaneous Showdown
`src/tutsim.js` holds four animated lessons (add, subtract, match a letter first, substitution). `TM_SI` maps question variants to them; `simult.js` appends the button through `att()`. Same pattern as `src/standform.js`.

## Show-me-how lessons: Quadratic Quest
`src/tutquad.js` holds five animated lessons (expanding double brackets, factorising, solving by factorising, completing the square, the quadratic formula). `TM_QQ` maps the question groups EX, FC, SV, CS and QF onto them; `quadratics.js` appends the button through `att()`.

## Show-me-how lessons: Surd Squad
`src/tutsurd.js` holds five animated lessons (simplifying, adding, multiplying, rationalising, expanding with surds). `TM_SD` maps groups SM, AD, MU, RT and EB onto them; `surds.js` appends the button through `att()`.

## Show-me-how lessons: Function Factory and Fraction Fusion
`src/tutfunc.js` (function values, composite functions, inverse functions; `TM_FN` maps groups FV, CP, IN) and `src/tutaf.js` (simplifying, adding, multiplying algebraic fractions and solving equations with fractions; `TM_AF` maps SM, AS, MD, EQ). `funcs.js` and `algfrac.js` append the button through `att()`.


### Lessons: src/lesy.js
Second batch of figure lessons (box plots, 3D shapes, vector geometry, choosing the angle rule, tangents). They replace the older text-only lessons for those points in KPL.


### Per-question lessons
The 🎓 Learn the maths button follows the current question in boss/mix levels. Games built on the defV scaffold stamp each boss question with its source skill (`r.sk`, see `kpSet` in `src/kp.js`). Other tagged games use `data/tag-points.json` (made by `python3 tools/build-tag-points.py`), which votes question tags to knowledge points (`kpTags`). Ordinary levels keep their level-to-point link from `data/skill-points.json` and `tools/skill-overrides.json`.


### Just-the-part-you-need lessons (`src/lessec.js`)
`KSL.<game>` holds rules `[regex on skill name, label, [[lessonId,[step numbers]],...]]`. The 🎓 button for a level opens only those steps of the full lesson (`kpSecId` in `src/kp.js` builds a lesson `sec:<game>:<label>`), with the whole topic's lessons under a "The whole topic" fold. Currently written for `indices`; add rules for other games once their lessons are the full worked-example kind.

## Teacher dashboard

`dashboard/index.html` shows playing time, questions, points, levels and recent activity for every player (class overview, then a page per student). It reads the same Supabase data as the Teacher board and asks for the same teacher key. Open it at `/dashboard/` or from **Teacher board → Full dashboard**.

It is generated, not hand-edited: edit `tools/dashboard-template.html`, then run `python3 build.py && python3 tools/build-dashboard.py` (the second step stamps in the Supabase details from `src/config.js` and the current game names).

### Fixed question IDs
Questions are generated from a seed derived from (game, question type, number), so ID `indices-R2-7` is the same question and answer for every player. Which number a player gets next favours the ones they have seen least. The log stores `qk` (type) and `no` (number); the dashboard's "Open this exact question in the game" link uses `?r=<type>.<number>`. Games not yet covered (Times Tables, 24, Euler, Grid, Digits and the other puzzles) open at the level only.
Seeded IDs now also cover Sudoku, Grid, Digits, Euler, Balance and Match (`game-L<level>-<number>`). Times Tables, Factors and Euler save the question with each answer. Games with one fixed puzzle per level (Klotski, River, Water Sort, Nim, 24, 2048) are identified by game and level.
Multiple-choice questions save the option text (what the student chose, the correct option, and all options in order). Options are part of the seeded question, so the same ID always shows the same options in the same order.

### Exercises (class sets)
Dashboard → **Exercises**: pick a game and level, tick numbered questions, create the Exercise. You get a link (`/exercise/?c=<code>`) and a QR code. Students (logged in as arcade players; the page offers a login form) answer in order with no feedback, then see their score; one attempt each. Results: per student, per question (% correct, common wrong answers), not-finished list, CSV. Supabase tables `pz_exercises`, `pz_ex_attempts`; functions `pz_ex_save/list/close/results` (teacher key) and `pz_ex_get/submit` (player login). Questions come from the games' `?bank=1` listing and play in `?ex=1` mode; supported games are detected when the dashboard is built (34 quiz-style games). Regenerate with `python3 build.py && python3 tools/build-dashboard.py` (also writes `exercise/index.html`).

Every question has one unique ID per game, `<game>-<number>` (for example `indices-1303`): type position ×100 + question number for typed games, level ×1000 + number for one-task-per-level games. The same question is always the same ID, and different questions never share one. Older history (before this change) shows the earlier `game-type-number` form.

## Daily Five (`daily5`, Basic Skills Practice)
Five minutes a day of fluency training, modelled on Times Tables Rock Stars and Numbots. It is the **main-line progression game**, separate from the GCSE map: it starts at basic arithmetic and is meant to lead the player step by step towards GCSE and later university-level maths. It is deliberately NOT linked to the GCSE knowledge-point map. **Steps** are tiny sets of facts. Stage 1 (built so far, "Foundations") has 130 steps and 994 facts: number bonds, times tables 2–12 and the division facts, mental add/subtract, ×/÷ 10 and 100, doubles, squares, cubes, negatives, fractions and percentages of amounts.
- `src/daily5eng.js` is the pure engine (no DOM, tested in Node); `src/daily5.js` is only the screen. Every fact has a fixed ID (`stepId.n`, e.g. `t3a.2`) and every answer is logged.
- **Never stuck:** new facts are shown first, then typed, then asked with three choices, then asked freely. Two wrong answers in a row trigger two certain wins. If recent accuracy drops, the game eases off and can step back to the previous step. A wrong answer is always followed by copying the right one.
- **Spaced review:** each fact sits in a Leitner box 0–5 (review after 0/1/2/4/8/16 days); “fluent” means right *and* within the target time. “Normal level” = fluent core facts (bonds, tables, add/subtract, ×10); ranks Starter → GCSE Ready use those thresholds (my proposal, not an official standard).
- **Variety:** one fact can be asked in several forms (`3 × 7`, `7 × 3`, `21 ÷ 3`, `3 × ? = 21`, `? × 7 = 21`), 4,260 forms for 994 facts. Swapped order is shown early; inverse and missing-number forms only appear once the player has the fact (box 2 / 3), so difficulty rises inside a type as well as along the step ladder. Topics rotate (not the same strand twice in a row) and new topics unlock as the basics are passed (powers after 2 add steps, fractions of amounts after 3 table steps, negatives after 6 add steps).
- **New numbers, same type:** 60 steps have a number generator. Once a fact has been seen, many questions are fresh numbers of that type instead (instance 11–310 of a step is always the same question, fixed id `stepId.n`; each player moves on a counter). They count towards the fact's box as a proxy for the type. A missed question is asked again exactly as it was. The first 3 questions of a session are ones the player already knows (warm-up), so nobody starts on something hard.
- **Progress that always shows:** the home screen shows `⭐ N facts learned` (facts answered correctly on their own at least once; the running maximum, so it never drops) with `+k in the last 7 days` and days played in the last 30. Each finished session appends one record to `stOf('daily5').m.hist` (`d` day number, `k` facts learned, `f` fluent facts, `c` fluent core facts, `n` questions, `r` right, `m` steps mastered) — the data for a monthly parent report (not built yet).
- **Taking a type back:** if a type the player really had (most facts at box 2+) goes wrong 3 times in the last 6 answers, it is un-passed: its facts return to box 1 and must be recalled alone again, and the strand returns to that step. If the same step is taken back twice, the step before it is reopened too. Then the normal path builds it up again. Easy wins after two misses are always the plain question with three choices.
- Player state is `stOf('daily5').m` (merged across devices, newest session wins).
- `node tools/test-daily5.js 90` re-checks every answer with an independent evaluator and simulates four virtual learners for 90 days. The learner model is an assumption, so the simulation shows the engine does not get stuck, **not** how fast real students will progress.
- Number pad: the plain compact pad (speed drills), not the calculator pad.

**Operations ladder and column method (added 2026-12-04).** Two new strands sit after the one-digit basics: *Multiply and divide bigger numbers* (11 steps: multiples of ten, 2-digit × 1-digit with and without carrying, 2-digit ÷ 1-digit, remainders, × 20/30, × 11, 3-digit ÷ 1-digit, teens × teens) and *Column method 直式* (13 steps: add, subtract, multiply, divide, from 2-digit without carrying up to 3-digit with carrying/borrowing). A column question is shown vertically and the player types the answer one digit per column (right to left; ÷ left to right), each column being a single one-digit sum with a hint. The first wrong digit counts once as a miss, then the player still finishes the sum. Column steps only open once the one-digit facts they use are passed (`colReady`). **Fast advance:** 6 fast correct answers in a row, or 150 s of work with ≥86% correct, passes a step without finishing its list (not in ease mode). Last simulation: no failures; weak learner facts learned day 30 = 63, day 90 = 106.

**Updates after every answer (2026-12-04).** Each answer immediately updates the fact's box, the step (fast advance, take-back, mastery) and the saved state. Review timing and box promotion use a *practice day* that advances with every new sitting (`S.vd = max(S.vd+1, calendar day)`), so several 5-minute sittings in one calendar day keep progressing; streak and history still use the real calendar day. Repetition within a sitting scales with mistakes and speed (`se.rep`).

**Column input everywhere (2026-12-04).** Any plain `a op b = ?` with a 2-digit-or-longer operand and answer (+, −, ×/÷ by one digit; not × 10/100) is answered in the column screen, one digit per column, in every step (not only the column steps). The time on those questions is divided by `0.5 + 0.75 × columns` so being 'fast' stays fair. One-digit facts, ×10/100, missing-number forms and remainders stay typed answers. **Cap per type:** one step may fill at most 4 (quick player) / 6 / 9 (shaky player) questions of a sitting, then other types are drawn.

**One ask per new fact, 90/10 mix (2026-12-04).** A new fact is asked once, with three choices; a correct answer settles it for now (box 2) and review tests it on its own later. No show → choice → free cycle. About 90% of questions are new material, about 10% revisit earlier types (warm-up of 3 known questions at the start of a sitting stays). A miss on new material is followed by a certain win; ease mode starts below 80% of the last 8. Simulation (assumed learner): weak learner facts learned day 30 about 280 (was ~50), accuracy about 72–78%, worst run of wrong answers ≤5. The accuracy bar in `tools/test-daily5.js` is now 72%.

**Stages (2026-12-04).** The game is a ladder of six stages; a stage opens only when 85% of the steps of the stage before are passed: 1 Four operations (bonds, tables, mental add/subtract incl. doubles and halves, bigger multiply/divide, column method) → 2 Place value and decimals (tenths and hundredths, × ÷ 10/100, decimal add/subtract, decimal × whole number) → 3 Negative numbers → 4 Powers, indices and roots (meaning of a power, powers of 2/10/3, ⁰ and ¹, index laws, roots) → 5 Percentages (fractions/decimals as %, % of an amount, increase/decrease, one number as a %) and ratio (equivalent, simplify, share) → 6 Fractions (of amounts, equivalent, simplify, add/subtract, improper, multiply, divide). 32 steps were added at the END of the list (186 steps, 1503 facts, every answer checked by an independent evaluator); old steps only changed strand, never index. Old types are asked about 30% of the time; if one goes wrong the game keeps asking that type until three in a row are right (`se.fix`, question kind `X`). Fraction/ratio answers are whole numbers (the top, the bottom or the result) because the keypad has no fraction entry yet.

**One simple ladder (2026-12-04, replaces the six-stage layout).** 12 stages, one strand each, one step at a time, a stage opens when every step of the stage before is passed: 1 Addition (1+1 … 9+9 in order, then 2-digit + 1-digit without/with carrying, + multiples of ten, 2-digit + 2-digit) → 2 Subtraction (2−1 … 18−9 by subtrahend, 2-digit − 1-digit, 2-digit − 2-digit, then negative answers, −3 + 5, −3 − 5, 4 − (−3)) → 3 Multiplication (tables, then 2-digit × 1-digit …) → 4 Division (table division, flipped and mixed, 2-/3-digit ÷ 1-digit, remainders, negative × and ÷) → 5 Order of operations → 6 Brackets → 7 Decimals (place value, × ÷ 10/100, add/subtract, × and ÷ by a whole number, decimal × decimal) → 8 Fractions (of amounts, equivalent, simplify, common denominator, add/subtract incl. unlike bottoms, improper ↔ mixed, mixed numbers add/subtract, multiply, divide) → 9 Powers and roots → 10 Percentages → 11 Ratio → 12 Extra practice (number bonds, 11 and 12 tables, other drills). 220 steps, 1825 facts, each answer independently verified. Old steps keep their index; only the strand and order changed (`LIST` in `daily5eng.js`). Multi-digit +, −, ×, ÷ questions use the column screen wherever they appear.

**Division in columns and carry support (2026-12-04).** Every division with a 2-digit-or-longer dividend (any divisor except 10/100, which stay place value) and every "remainder when …" question is now worked as short division, digit by digit; the leftover is carried to the next digit as a small number, and remainder questions end with a remainder box. Carry and borrow cells are bigger and highlighted, and the line under the sum reminds the player when a carry (or a borrow, or a carried remainder) is coming into the column they are on.

**Progress report (2026-12-04).** Profile → "📨 Progress report" builds a plain-text report for the last 30 days (Daily Five: days and minutes played, streak, new facts learned, accuracy, steps mastered, current stage and step, level; plus total points and questions cleared in all games) and lets the player send it: Share… (phone share sheet), E-mail (opens their mail app with the text and an optional address, remembered), or Copy. Nothing is sent from our servers.

### Seeing the student's work (Exercises and review links)
- Review links carry `&a=<answer>&ok=1|0&e=<correct answer>`: the game highlights the option the student chose (green if right, red if wrong) and shows their answer and the correct one at the top.
- Balance Scale records the student's steps (e.g. `−8 → x = 3`) with the result; they appear on the answer page and in the activity detail.

### Exercise progress is saved after every question
The student page saves the attempt after each answered question (`pz_ex_progress`, unfinished) and finalises it at the end (`pz_ex_submit`). Leaving halfway keeps what was done and offers "Continue" next time; the teacher sees the student as "in progress".

### Exercise timer, skipping and changing answers
- The teacher can set a time limit (minutes) when creating an Exercise (`pz_exercises.mins`). The timer is kept on the server (`pz_ex_start` sets `started_at`), so reloading does not reset it. At zero the student's work is submitted automatically; the server accepts a late submit only as the last saved progress.
- Students can skip questions, go back, and change an answer until they press Submit. After submitting they see only what they answered ("Completed" for puzzles): no marks, no correct answers. The student API strips `ok`, `expect`, steps and events from what it returns.

### One answer pattern
Typed answers use the tap-to-answer calculator pad (`popup` + `calc` in `mountQuiz`; Angles has the same pad). Percent, Fraction and Indices were moved onto it; Fraction keeps the fraction pad (no calculator) so "simplest form" can still be tested. Balance Scale has a "type a move" pad (tap the scale or ⌨️): `−8`, `+2x`, `−3x/5`, `×3`, `÷2` do the same as dragging a tile or swinging the dial, and are recorded as steps.

## ID audit
`?bank=1&audit=1` makes each game report a fingerprint of every numbered question (text, options, answer, explanation, figure). `tools/audit-ids.py` runs all 35 games twice with different random state and `tools/audit-ids-compare.py` checks that one ID is always exactly one question. Last run: 16,641 questions, 0 violations. Run it after changing any generator.

## Exercise owners and Delete
Each Exercise belongs to the teacher key that created it (`pz_exercises.owner`; existing ones belong to the main key). Other teachers' keys cannot list, open, close, re-time or delete it. The main key adds teachers in Dashboard → Exercises → *Other teachers* (`pz_teachers`, `pz_tk_add`, `pz_tk_list`; keys are stored hashed, `pz_tk_id` finds who a key belongs to). The **Delete** button (confirm first) removes the Exercise and all its student results (`pz_ex_delete`). Players and the rest of the class data are still shared by all teacher keys.
