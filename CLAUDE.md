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
Run the Playwright crawl before every commit. It visits every route, scrolls to mount widgets, clicks through movies and checks, and must report `NO ERRORS`:
```bash
python3 tests/crawl.py
```

## Next big task: make content topic-aware
`MODS`, `CM`, `KEY`, `VIZ`, `GEN`, `DL` and the knowledge base hold Circles only. Key them by topic id (see `TOPICS` in topics.js), load each topic's files from `topics/<id>/`, and make routes topic-prefixed (`#circles/m5-c1` style is not allowed by the host; use `#circles-m5-c1`). Keep old Circles links working.
