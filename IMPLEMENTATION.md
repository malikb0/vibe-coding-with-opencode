# IMPLEMENTATION.md — Build Contracts (READ THIS AFTER ANY CONTEXT COMPACTION)

> Canonical "how" for the Vibe Coder Academy build. PLAN.md = what/why. PROGRESS.md = state.
> This file = contracts needed to continue seamlessly. Updated 2026-12-11.

## File Inventory & Status

| File | Status | Notes |
|------|--------|-------|
| PLAN.md | ✅ complete, reviewed | gap-free; §6.1 content template, §6.2 progression, §9 style bible |
| PROGRESS.md | ✅ tracking | update after every phase |
| assets/js/content.js | ✅ done, node-checked | `window.SITE`: 13 levels (id l01–l13, file, title, emoji, xp, minutes, blurb), pages[2], ranks[7], totalXp 2000 |
| assets/css/style.css | ✅ done (23.8KB, braces 246/246) | chunks 1,2,4,5 + late-added components-A (level-head/quest/callouts/cards/code-blocks/figures/steps/chips/divider/kbd) |
| assets/js/app.js | ✅ done, 3/3 chunks (20.3KB, node --check OK) | chrome/theme/XP/toasts/confetti + quiz engine + checks + copy + reveal + pagenav + boot; `window.VCA` API |
| assets/js/terminal.js | ✅ done (10KB, node --check OK) | `window.TerminalDemo.initAll()` demo player |
| assets/js/demos.js | ✅ 14.5KB | sample-hello + ch01–ch10 demos (ch11/ch12 pending 3d) |
| assets/js/quizzes.js | ✅ 25KB | l01–l10 banks, 5q each = 50 questions (l11/l12 pending 3d; l13 = rubric manual-complete, NO bank) |
| index.html | ✅ done (12.6KB) | hero, quest-map slot, 13 cards, grown-ups corner, 2 fig slots |
| chapters/01–10 | ✅ done | 8 quest sections each; quizzes l01–l10; demos ch01–ch10 |
| chapters/11–13, cheatsheet.html, certificate.html | ⏳ in flight (3d + Phase 4) | page template below |
| assets/css/print.css | ☐ Phase 6 | link in pages is harmless 404 until then |
| assets/img/* | ☐ Phase 5 | visual style bible in PLAN.md §9 |

## app.js — what exists & chunk 3 spec

**Chunk 1 (exists):** IIFE open; storage helpers `lsGet/lsSet/lsDel` (JSON); keys
`vca-theme`(JSON "dark"/"light"), `vca-xp`(**raw string int** — awardXp uses raw
`localStorage.setItem(String(n))`, getXp raw parseInt), `vca-done`(JSON map),
`vca-checks`(JSON map). `PREFIX` = `"../"` when path contains `/chapters/`. `reduced`
from prefers-reduced-motion. Functions: findLevel, getXp, getDone, rankFor, currentTheme,
applyTheme, initTheme, toast(ico,title,sub), confetti(n), flash(), updateHud, awardXp(levelId)
→ bool, buildHud (#burger,#themeToggle,#printBtn,.xp-fill,.xp-label,.hud-rank),
buildSidebar (.side-item[data-level], .side-foot extras + #resetProgress → confirm →
clears LS_XP/LS_DONE/LS_CHECKS → calls `window.VCA_REINIT_QUIZZES` if set), wireChrome,
initPixels (fills `.pixels` with 14 `<i>`), `window.VCA = {toast, confetti, flash, getXp,
getDone, rankFor, updateHud, awardXp, findLevel, lsGet, lsSet, PREFIX, reduced}`.

**Chunk 2 (exists):** `KEYS=["A".."F"]`; initQuizzes (mounts `.quiz[data-quiz]`, bank from
`window.QUIZZES[id]`, empty→renderManualComplete, else `root.quizState={qi,score,wrong,locked}`
+ renderQuestion); renderQuestion (options buttons `.quiz-opt[data-i]`, wrong→disable+retry
msg, 3 wrongs→reveal correct+explain, correct→score++ + explain + Next button; Next→
showResult); showResult (pct≥70 pass → awardXp + toast-if-already; fail → #quizRetry resets
state; both call renderQuizKey → `.quiz-key` answer-key div); renderManualComplete
(#manualDone → awardXp → re-render); initChecks (`.check-row input[data-check]` persisted);
initCopy (auto-adds `.copy-btn` to `.code-block`, clipboard API + execCommand fallback).

**Chunk 3 (TO WRITE — append via `cat >> assets/js/app.js <<'JSEOF'`, still INSIDE the IIFE):**
1. `initReveal()` — IntersectionObserver (threshold .12) on `.reveal` → add `.in`, unobserve;
   if `reduced || !("IntersectionObserver" in window)` → add `.in` to all immediately.
2. `initPagenav()` — host `#pagenav`; read `document.body.getAttribute("data-level")` matching
   `/^l(\d+)$/`; find level by num in SITE.levels; prev link `<a href="PREFIX+file"><span
   class="dir">← Previous</span><span class="ttl">emoji title</span></a>`; next link same with
   `class="next"`, `Next →`.
3. `boot()` — call in order: initTheme, buildHud, buildSidebar, wireChrome, updateHud,
   initPixels, initQuizzes, initChecks, initCopy, initReveal, initPagenav, then
   `if (window.TerminalDemo) window.TerminalDemo.initAll();`
4. `window.VCA.initQuizzes = initQuizzes; window.VCA_REINIT_QUIZZES = initQuizzes;`
5. Boot via `DOMContentLoaded` if `document.readyState === "loading"` else call `boot()`.
6. **Close the IIFE: `})();`** then verify `node --check assets/js/app.js`.

## Page Template (every HTML page)

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>LEVEL TITLE · Vibe Coder Academy</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800;900&family=Press+Start+2P&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">          <!-- chapters/: ../assets/... -->
<link rel="stylesheet" href="assets/css/print.css" media="print">
<script>try{var t=JSON.parse(localStorage.getItem("vca-theme")||"null");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.setAttribute("data-theme",t)}catch(e){document.documentElement.setAttribute("data-theme","dark")}</script>
</head>
<body data-level="lNN">            <!-- data-level ONLY on chapter pages -->
<main class="main"><div class="wrap chapter">
  <!-- content -->
  <nav class="pagenav" id="pagenav"></nav>
</div></main>
<footer class="site-foot">⚡ Vibe Coder Academy — built with OpenCode energy · <a href="https://opencode.ai/docs">official docs</a></footer>
<script src="assets/js/content.js"></script>   <!-- order MATTERS; chapters/: ../ -->
<script src="assets/js/quizzes.js"></script>
<script src="assets/js/demos.js"></script>
<script src="assets/js/terminal.js"></script>
<script src="assets/js/app.js"></script>
</body>
</html>
```

Mounts used inside content:
- Quiz: `<div class="quiz" data-quiz="lNN"></div>` (ch13: empty bank → manual-complete button)
- Terminal: `<div class="terminal" data-demo="demo-id"></div>`
- Challenge: `<div class="challenge"><h4>🎯 Challenge: …</h4><p>…</p><label class="check-row"><input type="checkbox" data-check="chNN-a"> I tried it!</label></div>`
- Code: `<div class="code-block"><div class="code-head"><span class="dots"><i></i><i></i><i></i></span><span class="fname">file.py</span></div><pre><code>…</code></pre></div>` (copy btn auto-injected)
- Callout: `<div class="callout tip|joke|warn|boss"><span class="co-ico">💡</span><div class="co-body"><p class="co-title">Title</p><p>Body</p></div></div>`
- Figure placeholder: `<figure class="dgm" data-fig="name"><div class="dgm-slot">🎨 name</div><figcaption>caption</figcaption></figure>`
- Level head: `<div class="level-head"><div class="lv-num">01</div><div class="lv-main"><h1>…</h1><p class="lv-sub">…</p><div class="lv-meta"><span class="chip xp">⭐ 100 XP</span><span class="chip time">⏱️ 8 min</span></div></div></div>`
- Section: `<section class="quest" id="…">`

## CSS Class Inventory (style.css chunks 1–4 — use these, don't invent new ones)

hud: `.hud .hud-burger .hud-logo .bolt .hud-name .hud-xp .xp-track .xp-fill .xp-label .hud-rank .hud-theme`
nav: `.sidebar .side-title .side-list .side-item(.active/.done) .num .emoji .stitle .star .side-foot .backdrop(.show)`
layout: `.main .chapter .wrap .pagenav(.next) .dir .ttl .site-foot`
page: `.level-head .lv-num .lv-main .lv-sub .lv-meta .chip(.xp/.time) .quest .divider`
content: `.callout(.tip/.joke/.warn/.boss) .co-ico .co-body .co-title .card-grid .card .code-block .code-head .dots .fname .copy-btn kbd figure.dgm figcaption .dgm-slot .steps`
widgets: `.btn(.btn-primary/.btn-ghost) .terminal .term-bar .term-title .term-body .term-line .ps1 .t-user .t-out .t-think .t-tool .t-ok .t-err .t-add .t-del .term-cursor .think-dots .term-controls .challenge .check-row .quiz .quiz-head .quiz-progress .quiz-q .quiz-opts .quiz-opt(.correct/.wrong) .key .quiz-explain(.show) .quiz-foot .quiz-result(.show) .big`
fx: `.toast(.show) .t-ico .t-main .t-sub .confetti .levelup-flash(.show) .pop .hero .hero-inner .hero-title .hero-sub .hero-cta .hero-art .hero-bot .pixels .reveal(.in)`
utils: `.small .muted .center .mt0 .mb0 .gradient-text .pixel .sr-only`
tokens: `--bg --bg2 --panel --panel2 --ink --muted --line --cyan --magenta --lime --amber --coral --violet --grad --disp --body --mono --hud-h --side-w --r-sm --r-md --r-lg --shadow --shadow-sm --glow-a/b/c --dot --hud-bg --side-bg`

## Data Schemas

```js
// quizzes.js → window.QUIZZES
{ "l01": [ { "q": "Question?", "options": ["a","b","c","d"], "answer": 0, "explain": "Why." } ] }
// answer = index. 4–6 questions/chapter. Pass ≥70%. explanations always shown.

// demos.js → window.DEMOS
{ "demo-id": { "title": "terminal — what it shows",
  "script": [
    { "t": "user",  "s": "prompt typed at ❯" },
    { "t": "think", "s": "reading the room…" },
    { "t": "tool",  "s": "read snake.py" },
    { "t": "out",   "s": "output text" },
    { "t": "ok",    "s": "✓ done" },  { "t": "err", "s": "✗ oops" },
    { "t": "add",   "s": "+ new line" }, { "t": "del", "s": "- old line" },
    { "t": "wait",  "ms": 400 }
  ] } }
```

## terminal.js Spec

`window.TerminalDemo = { initAll }` — idempotent; for each `.terminal[data-demo]`:
build `.term-bar` (3 `.dots` `<i>` + `.term-title`) + `.term-body` + `.term-controls`
(▶ Play / ⏭ Step / ⏮ Back / 🔁 Replay). Playback: `user` lines typewrite (~16–40ms/char)
with trailing `.term-cursor` span; `think` lines append `.think-dots` (●●●); per-type delays
after line completes: think 700ms, tool 450, out 260, ok/err 350, add/del 200, user 380.
Step = pause + advance one line. Back = re-render prior state instantly. Replay = restart.
`reduced` motion → render all instantly (controls still work). Missing demo → `.t-err` line
"demo script … not found", controls disabled. Auto-scroll `.term-body` to bottom.
Line classes: user→`.t-user` with `<span class="ps1">❯ </span>`; think→`.t-think`;
tool→`.t-tool` textContent "● "+s; add/del→`.t-add`/`.t-del`; ok/err→`.t-ok`/`.t-err`;
default→`.t-out`.

## Working Rules (owner directives)

1. **Chunked writes only** — every file in 2–4 appended chunks (write tool first chunk,
   `cat >> file <<'EOF'` heredocs after; NEVER one giant write).
2. **Sub-agents for heavy file writes** — main thread owns contracts/verification only
   (context-size management). Dispatch via task tool with prompts referencing this file.
3. **Verify after every file** — `node --check` for JS; brace-count for CSS
   (`tr -cd '{' | wc -c` vs `}`); `grep` sanity for HTML.
4. **Update PROGRESS.md** after each phase/file batch.
5. Content phase = text/code/quizzes with `data-fig` placeholders; visuals ONLY in Phase 5.
6. Tone: funny, energetic, emoji-friendly, gaming metaphors; no ASCII art; original mascot
   "VOLT" only (no Minecraft assets).
7. Opencode facts: trust PLAN.md §4 (verified 2026-12-11, v2 docs).

## Post-design update (2026-12-11)

**Canonical state:** `HANDOFF.md`. This section supersedes the inventory above where it
disagrees.

- **Levels:** 16 (added `l14` Code Confidence, `l15` Mission Control, `l16` AI on a
  Budget). `totalXp: 2650`. Ranks extended (Code Sage 2300, Academy Legend 2650).
  `SITE.pages` = `[cheatsheet]` only — **certificate removed**.
- **Chapters:** 14–16 added; `ch06` expanded to a full Git/GitHub path; `ch02` now has
  the real OpenCode screenshots + interface tour + Windows note; `ch07` corrected to
  2 primary agents (Build, Plan) + 2 subagents (General, Explore); `ch08` permissions
  corrected; `ch01`/`ch12`/`index`/`content.js` aligned to 16 levels.
- **Data:** `quizzes.js` has l01–l12 + l14–l16 (5 each, l13 manual); `demos.js` has 16
  demos incl. `ch14-debug`/`ch15-plan`/`ch16-models`. `quizzes.l06`, `l07` updated.
- **CSS additions:** animated aurora background (no grids); `.wrap.wide` (1560) and
  `.wrap.tool` (1140); hook tones 14–16; chapter right rail; Blender hero classes.
- **JS addition:** `initRail()` in `app.js` builds the on-this-page rail (≥1400px).
- **Assets:** `assets/img/vca-hero.png`, `opencode-tui.png`, `opencode-agents.png`
  (real 1.18.35 captures, public model, no private config).
- **Repo files:** `LICENSE`, `README.md`, `.nojekyll`, `404.html`, `.gitignore`,
  `scripts/leak-check.sh`, `docs/{GAPS,CONTENT-AUDIT,ROADMAP,GIT-PLAN,PUBLISHING,
  AI-COST-PLAYBOOK,README}.md`, `HANDOFF.md`. `internal/` is gitignored (never publish).
- **Privacy rule:** no maintainer model/provider names, endpoints, or keys in publishable
  files. Run `bash scripts/leak-check.sh` before committing.
- **Pending:** QA all pages, visual review, mobile HUD fix, verify L16 commands, git init
  and GitHub Pages publish.
