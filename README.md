# Deep Maths: learn with Asha Ma’am

An interactive geometry course for Grades 6 to 10, built to make the foundation and thinking strong. Every rule has an animation, a figure the child can drag, fresh practice questions, and an AI tutor, Asha Ma'am, who explains, tests and remembers each child's misconceptions.

The first chapter, **Circles** (Grades 7–10), is complete. All 28 geometry chapters from Grade 6 to 10 are on the chapter map, marked "Coming soon" until they are built.

The first visit opens a **welcome page** (why this site, a live demo of how Asha teaches four different mistakes, and the 5-step learning path), then the **chapter map**, then the chosen chapter's learning journey, with a short first-visit tour.

## Run it on your computer

The site is plain HTML, CSS and JavaScript, with no build step.

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Put it on GitHub Pages

1. Create a repository on GitHub and push these files to the `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` publishes the site on every push to `main`. The address is `https://<your-name>.github.io/<repository>/`.

## Asha Ma'am outside Claude

Inside Claude, Asha works with no setup. On GitHub Pages:

| Feature | On GitHub Pages |
| --- | --- |
| Lessons, figures, games, videos, mock tests, Coach, Today's 5, mistakes check | Works |
| Progress | Saved in the child's browser only (no sync between devices) |
| Reading aloud and "Say it" | Uses the browser's own voices (best in Chrome and Edge) |
| Asha's answers, Check my working, parent note, smart search | Needs the Asha proxy below |
| Asha's agent mode (tools: draw figures, give questions, save notes) | Not yet: Asha answers from the notes instead |

### Set up the Asha proxy

The Claude API key must never be put in the website, because anyone could read it. A small server holds it instead.

1. Get an API key at platform.claude.com.
2. Create a Cloudflare Worker and paste in `worker/asha-proxy.js`.
3. In the Worker settings, add the secret `ANTHROPIC_API_KEY` and the variable `ALLOWED_ORIGIN` (for example `https://yourname.github.io`).
4. Put the Worker's address in `config.js` as `ashaEndpoint`, and push.

API use is paid per request, so set a monthly spending limit in the Claude Console.

## Project structure

| Files | What they do |
| --- | --- |
| `index.html` | The page shell: sidebar, top bar, the order the scripts load in |
| `shell.js`, `shell.css` | Navigation, search (Ctrl K), Today page, mobile layout |
| `topics.js` | The chapter map (Grades 6–10), chapter families and colours, the chapters page |
| `welcome.js` | The welcome page and its live demo, the first-visit tour, the Ask Asha button |
| `plus.js` | Mistakes check, Today's 5, report, Check my working, talk mode, languages |
| `core.js`, `geo.js`, `kit.js`, `movie.js` | Shared maths helpers, figure drawing, interactive widgets, animations |
| `m1.js` … `m7.js` | The seven Circles modules |
| `gen*.js` | Question generators (fresh numbers every time) |
| `deep*.js`, `dl*.js` | Full lessons for each rule |
| `tutor.js`, `coach.js`, `mock.js`, `asha.js` | Progress, the Coach, mock tests, Asha Ma'am |
| `kb.js`, `kb2.js`, `figlib.js`, `draw.js`, `upload.js` | Asha's notes (RAG), misconception bank, picture library, figure drawing, file uploads |
| `platform.js`, `config.js` | Make the site work outside Claude |
| `worker/` | The Asha proxy |

## Adding a topic

1. **It is already on the map** in `topics.js` (`CHAPTERS`), with its family colour. Set `status:'live'` and `home` when its content is ready; the sidebar, chapter map and colours follow automatically.
2. **Make the content topic-aware.** Today the content globals (`MODS`, `CM`, `KEY`, `VIZ`, `GEN`, `DL`, `KB` passages) hold Circles only. Before the second topic, key them by topic (for example `MODS.circles`, `MODS.coord`) and load each topic's files from its own folder (`topics/coord/…`). This is the main refactor, and a good first task for Claude Code (see `CLAUDE.md`).
3. **Write the topic** in the same pattern: modules with Why → Watch → Read → Try → Check, a generator per rule, misconceptions in the bank, and lessons.

## Working on it with Claude Code

Claude Code works directly on this repository: it reads the code, makes changes across files, runs the tests, commits and opens pull requests. It runs in the terminal, VS Code, JetBrains, the Claude desktop app, and in the browser at claude.ai/code. `CLAUDE.md` gives it the project's rules.
