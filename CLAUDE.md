# Notes for Claude Code

## What this is
A static teaching site (no build step, no framework) for geometry, Grades 6 to 10. The first chapter is Circles; the chapter map in topics.js lists all 28. Every figure is computed from real geometry, so numbers shown are always exact.

## Rules
- Plain JavaScript in classic `<script>` files, loaded in the order set in `index.html`. Files share globals; keep new code in its own file and add it to `index.html` in the right place.
- `app.js` is wrapped in a block `{ … }`. Anything another file needs from it must be exported on `window` at its end.
- Every figure is drawn by `fig()` (geo.js) from a spec of points and constraints. Never hard-code pixel positions for maths content.
- Question generators (`GEN.<key>`) take `(level, rng)` and must be deterministic for a given seed. Wrong options carry a trap type: `idea`, `read` or `calc`.
- Asha's prompts start with `RULES` (tutor.js). Never put an API key in the site; outside Claude, requests go through `worker/asha-proxy.js`.
- Colours come from CSS variables. Brand: plum ink `--ink`, kumkum `--kumkum`, marigold `--marigold`, peacock `--peacock`. Each chapter family has its own colour (`FAM` in topics.js), applied as `--tp` / `--tp-tint` / `--tp-deep` by `applyTopic()`. Right and wrong use `--ok` and `--no`. Don't add hex colours in components.
- Headings use Baloo 2 (it covers Indian scripts); body text uses Lexend (plain zero, easy to read). Avoid fonts with a slashed zero: children read it as Ø.
- Write for 12-year-olds: short sentences, plain words, sentence case. Indian context (₹, roti, bangle, cricket).
- Accessibility: every interactive figure works with the keyboard (Enter picks a point, arrows move it), and focus is always visible.

## Testing
Run the Playwright crawl and the two-chapter test before every commit. The crawl visits every route, scrolls to mount widgets, clicks through movies and checks, and must report `NO ERRORS`:
```bash
python3 tests/crawl.py
python3 tests/topics.py
python3 tests/chapter.py sav7
```

## Chapters
Content is keyed by chapter through `topic.js`: a chapter's files in `topics/<id>/` call `topicPack(id, fn)` to fill the shared tables, and `topicSwitch()` swaps them. Routes are `#<id>-<page>` (`#sav7-m1-c2`); Circles keeps bare links. Chapter words on shared pages go in `TXT`, never hard-coded. Everything a chapter file puts into a shared table (MV, GEN, DL, LAY…) must be assigned inside its `topicPack()` function, never at load time, or it overwrites Circles. Solids are drawn with `solid.js` from their measurements. See README, "Adding the next chapter". Run `python3 tests/topics.py` as well as the crawl; it must print `ALL TOPIC CHECKS PASSED`.
