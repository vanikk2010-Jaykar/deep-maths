# Deep Maths: learn with Asha Ma’am

An interactive geometry course that builds real understanding, not rote rules. Children discover each rule before they are told it, see it in animations, drag figures to test it, and get help from an AI tutor, Asha Ma’am.

**Live site:** https://vanikk2010-jaykar.github.io/deep-maths/

## What is ready

- **Circles, Grades 7–10:** 7 modules and 41 lessons, complete.
- The other 27 geometry chapters for Grades 6–10 are on the chapter map, marked as planned.

## How a child learns here

Each module follows the same path:

1. **Readiness check:** a few questions on what the child needs to know first, with a quick fix for any gap.
2. **Lessons** (41 in all). Every lesson has six stages, concrete → pictorial → abstract, discover first and rule next:
   1. *Wonder*: a puzzle before the rule is known.
   2. *Hands-on*: try it with a roti, a bangle or a thread.
   3. *Notice*: drag the figure and spot the pattern.
   4. *The rule and why*: the rule is named only now, with the reason.
   5. *Use it*: traps to avoid, and the rule in disguise.
   6. *Check*: three questions; two right first time and the lesson is done. A child who already knows it can skip ahead.
3. **Practise:** fresh questions every time, Today’s 5, mock tests and the Coach.
4. **Stuck? Ask Asha Ma’am.** She explains, gives hints and can read a photo of the child’s working.
5. **Find my hidden mistakes:** a check that spots the wrong idea behind a wrong answer, not just the wrong answer.

**Thinking picks.** When a child picks a wrong option, the site does not just show the right one. It asks short multiple-choice questions about the child’s thinking first (for example, “What does the question give you: the radius or the diameter?”), then fixes that idea.

**S·C·A·N·C** is the problem-solving routine used everywhere: **S**ketch and label, **C**lue-hunt, **A**im, **N**ame the tool and work, **C**heck.

All the rules of the chapter are on one **Remember** page.

## For parents and teachers

- **My report:** what the child has finished and which mistakes keep coming back.
- **Lesson plans** for all 7 modules (objectives, timing, hands-on activity, exit ticket) and the textbook’s **question sets**, split into Teacher Task and Student Task. Both can be printed or saved as PDF.
- **Learn by doing:** classroom activities for each module.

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
```

It visits every page, opens every lesson stage, clicks through the animations and checks, and must report `NO ERRORS`.

## Project structure

| Files | What they do |
| --- | --- |
| `index.html` | Page shell and the order the scripts load in |
| `shell.js`, `shell.css` | Menu, search (Ctrl K), Today page, All lessons page, mobile layout |
| `welcome.js` | Welcome page, live demo, first-visit tour |
| `topics.js` | Chapter map (Grades 6–10) and chapter colours |
| `app.js` | Module pages and routing |
| `lesson.js` | The six-stage lesson for each of the 41 lessons |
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

## Adding the next chapter

Every chapter is already on the map in `topics.js`. Before the second chapter, the content (`MODS`, `CM`, `KEY`, `VIZ`, `GEN`, `DL` and Asha’s notes) needs to be keyed by chapter and loaded from `topics/<id>/`. `CLAUDE.md` describes this task and the project’s rules.
