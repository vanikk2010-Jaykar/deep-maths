# Deep Maths: IIT Foundation from the school level

**Strong basics. Deep thinking.** Grade 7 IIT Foundation Mathematics.

An interactive geometry course for Grade 7 that builds real understanding, not rote rules. Children discover each idea before they are told it, see it in animations, drag figures to test it, and get help from an AI tutor, Asha Ma’am.

To understand a concept fully, a child needs all four: **what it is, what is always true, how it is related, and when to use it.** Every page of the site is built around these four.

**Live site:** https://vanikk2010-jaykar.github.io/deep-maths/

## What is ready

- **Chapter 1: Circles, Grade 7.** 7 modules and 41 lessons: 9 concepts, 24 properties and 8 skills.
- **An essential journey of 32 lessons**, plus **9 to explore further** (crossing chords, the common chord, circles inside polygons, the alternate segment theorem, tangent–secant, parallel tangents, touching circles, common tangents, and area = r × s). The chapter is complete without the 9; they are optional challenges for children who are ready.
- Each lesson is tagged with the grade where most school books teach it (Grade 6–7, Grade 9–10) or as an Extension. Grade 9–10 ideas are built here step by step. Any tool they need (Pythagoras, congruent triangles, isosceles triangles, angle sum, similar triangles) is refreshed first in the Tools section, so no Grade 9 knowledge is assumed.
- The same framework is designed to extend to every chapter and class. The other geometry chapters are on the chapter map, marked as planned.

## How a child learns here

Each module follows the same path:

1. **Readiness check:** 6 quick questions (about 5 minutes) on what the child needs from earlier grades, with a short refresher for any gap. An optional full check has 12.
2. **Lessons** (41 in all). Each lesson teaches one **concept** (what something is: its name and its definition), **property** (what is always true about it, and why) or **skill** (how to use it in problems). Every lesson has eight stages, concrete → pictorial → abstract, real life first, discover next, name it last:
   1. *Connect*: where the idea lives in real life (a 3D picture with “Spot the shape”), a question to wonder about, and why it is worth learning.
   2. *Explore*: a puzzle before the idea is known, then try it with a roti, a bangle or a thread.
   3. *Discover*: drag the figure. What changes? What stays the same? Make a guess, then test it.
   4. *Understand*: the concept, property or skill is named only now, in one sentence, with the reason it is true and the concepts it is built on.
   5. *Reason*: where it stops working (traps), a **What if…?** question, “think, don’t calculate” and a pause-and-think check.
   6. *Apply*: **when to use it**, the idea in disguise, then three questions. Two right first time and the lesson is **understood** ✓.
   7. *Challenge*: three IIT Foundation questions the child has not seen, unlocked once the lesson is understood. Two right first time and the lesson is **mastered** ★.
   8. *Reflect*: say the rule in your own words and compare, say how sure you are, and name what is still unclear (with links to fix it).
   A child who already knows a lesson can skip it with a quick check.
3. **Practise:** fresh questions every time, Today’s 5, mock tests and the Coach.
4. **Stuck? Ask Asha Ma’am.** She explains, gives hints and can read a photo of the child’s working.
5. **Find my hidden mistakes:** a check that spots the wrong idea behind a wrong answer, not just the wrong answer.

**Thinking picks.** When a child picks a wrong option, the site does not just show the right one. It asks short multiple-choice questions about the child’s thinking first (for example, “What does the question give you: the radius or the diameter?”), then fixes that idea.

**S·C·A·N·C** is the problem-solving routine used everywhere: **S**ketch and label, **C**lue-hunt, **A**im, **N**ame the tool and work, **C**heck.

**Pages that show the whole chapter:**
- **The big picture:** the chapter in five steps: see it → name its parts (concepts) → find what is always true (properties) → see how the parts are related → use it to solve and design (skills).
- **How the parts are related:** 11 relations (for example, double the radius and the area becomes four times as big). The child predicts first, then tests the guess with a slider.
- **Which formula do I need?:** organised by what the question asks for (a length, an angle, an area, or yes/no/how many). Each row says what to look for and which tool to use. This is the N step of S·C·A·N·C.
- **Remember:** every rule in one place, one sentence per line, with its memory trick and when to use it.

Question levels: **Level I Understand · Level II Apply · Level III IIT Challenge.**

## For parents and teachers

- **My report:** what the child has finished and which mistakes keep coming back.
- **Lesson plans** for all 7 modules (objectives, an IIT Foundation design box with prerequisites, the reasoning built and the Foundation extension, timing, hands-on activity, exit ticket) and the textbook’s **question sets**, split into Teacher Task and Student Task. Both can be printed or saved as PDF.
- **Learn by doing:** classroom activities for each module.
- **Realistic timings:** each module's plan gives periods for the essential lessons, for practice and challenges, and (optionally) for Explore further.
- **Try it with children:** a small pilot kit for 6–10 children: a check before, an observation sheet for one session, a check straight after (concept, application, unfamiliar problem), a check one week later, and a table for five measures (independence, understanding, application, transfer, retention).

## How the maths is checked

- Practice questions and answer keys are worked out by the site’s own code (`gen*.js`), not written by AI, so every answer is exact.
- Every figure is drawn from real geometry by `fig()` in `geo.js`. No figure is a picture with numbers typed on it.
- Asha Ma’am uses AI and can make mistakes. When she and the answer key disagree, the answer key is right.

## Asha Ma’am on the public site

Asha Ma’am works on the public site for free. Her questions go to a small Cloudflare Worker (`worker/asha-proxy.js`) that uses Cloudflare’s free Workers AI. There is no API key in the website, and each visitor can ask 40 questions a day. Setup steps are in [`worker/README.md`](worker/README.md). The same Worker can switch to the Claude API later with one setting.

Asha answers in English.

| Feature | On the public site |
| --- | --- |
| Lessons, figures, animations, games, videos, practice, mock tests, Coach | Works |
| Asha Ma’am’s answers, Check my working, parent note | Works through the Cloudflare Worker (free, daily limit) |
| Reading aloud | Uses the browser’s own voices (best in Chrome and Edge) |
| Progress | Saved in the child’s browser only, not shared between devices |

## Run it on your computer

Plain HTML, CSS and JavaScript. No build step.

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Publish on GitHub Pages

In the repository, open **Settings → Pages**, set **Source** to **Deploy from a branch**, and choose `main` and `/ (root)`. Every push to `main` updates the site.

## Test before every commit

```bash
pip install playwright && playwright install chromium
python3 tests/crawl.py
python3 tests/topics.py
python3 tests/chapter.py sav7
```

The first visits every page, opens every lesson stage, clicks through the animations and checks, and must report `NO ERRORS`. The second checks that a second chapter works next to Circles and must report `ALL TOPIC CHECKS PASSED`.

## Project structure

| Files | What they do |
| --- | --- |
| `index.html` | Page shell and the order the scripts load in |
| `shell.js`, `shell.css` | Menu, search (Ctrl K), Today page, All lessons page, mobile layout |
| `welcome.js` | Welcome page, live demo, first-visit tour |
| `topics.js` | Chapter map (Grades 6–10) and chapter colours |
| `topic.js` | Switches the open chapter: its content, links and progress |
| `solid.js` | 3D solids drawn from their measurements: turn, unfold into a net, fill with unit cubes |
| `topics/sav7/` | Surface area and volume – 1: lessons, movies, questions, videos |
| `app.js` | Module pages and routing |
| `lesson.js` | The six-stage lesson for each of the 41 lessons, and the IIT Foundation challenge |
| `curric.js` | Curriculum map: grade tags, concept / property / skill, one-sentence statements, “What if?” questions, module design notes |
| `relate.js` | The big picture page and “How the parts are related” (predict, then test with a slider) |
| `when.js` | “When to use it” cards and the “Which formula do I need?” page |
| `ready.js` | Readiness checks |
| `think.js`, `think-data.js` | Thinking picks for wrong answers |
| `build.js` | Build tasks (for example, fit a circle inside a quadrilateral) |
| `m1.js` … `m7.js` | The seven Circles modules |
| `deep*.js`, `dl*.js` | Rule explanations and “why” pages |
| `gen*.js` | Question generators (fresh numbers, exact answers) |
| `bank*.js` | The textbook’s questions |
| `core.js`, `geo.js`, `kit.js`, `movie.js`, `figanim.js` | Maths helpers, figure drawing, interactive widgets, animations |
| `tutor.js`, `asha.js`, `coach.js`, `mock.js`, `plus.js` | Asha Ma’am, the Coach, mock tests, Today’s 5, report, Check my working |
| `voice.js` | Reading pages aloud |
| `teach.js`, `teacher.js` | Lesson plans, activities, question sets |
| `kb.js`, `kb2.js` | Asha’s notes and the misconception bank |
| `platform.js`, `config.js` | Make the site work outside Claude |
| `worker/` | The Cloudflare Worker for Asha Ma’am |
| `tests/crawl.py` | The full-site test |
| `tests/topics.py` | The two-chapter test |
| `tests/chapter.py` | Crawls every page of one chapter (default sav7) and checks Circles is left untouched |

## Adding the next chapter

The site now holds more than one chapter. Circles is built in; every other chapter lives in `topics/<id>/`.

1. **Put the chapter on the map.** In `topics.js`, give its `CHAPTERS` entry `files` (its scripts, in load order, for example `['topics/sav7/meta.js','topics/sav7/m1.js']`) and `status:'live'` when it is finished (`'soon'` while it is being built).
2. **Fill the shared tables.** Each file calls `topicPack('<id>', () => { … })` and fills the same tables Circles uses: `MODS`, `CM`, `KEY`, `VIZ`, `CHKAT`, `GEN`, `Q`, `LAY`, `TXT` and so on. `topic.js` swaps them when a child changes chapter, so every page works without changes. Tables the chapter leaves out get plain defaults (`tpDerive()` in `topic.js`).
3. **Its own words.** `TXT` holds the chapter's words on shared pages (the Today headline, the journey intro, Asha Ma'am's rules). See the Circles values in `meta.js`.
4. **Its own pages.** Pages made from chapter content (Start here, the big picture, Which formula, lesson plans, activities and so on) show "This part is being made" until the chapter lists them in `pages` in its `CHAPTERS` entry.
5. **Videos** go in `topics/<id>/videos/m1c1.mp4` and are found automatically.

**Links.** Circles keeps its old links (`#m5-c1`). Other chapters use `#<id>-<page>`, for example `#sav7-m1-c2`. Inside a chapter, links written as `#m1-c2` are rewritten to the open chapter.

**Progress.** Lesson progress is kept for each chapter separately. XP, streak and level are shared.

**Test.** `python3 tests/topics.py` opens a made-up chapter (`tests/fixtures/stub-topic.js`) next to Circles, visits every page and checks links, progress and that no Circles words appear in it. It must print `ALL TOPIC CHECKS PASSED`.
