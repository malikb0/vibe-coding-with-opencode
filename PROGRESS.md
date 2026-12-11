# 📋 PROGRESS & Tracking — Vibe Coder Academy

> Companion to PLAN.md. Updated after every phase. Structure: **content first (figure
> placeholders), visuals pass later** — per owner guidance 2026-12-11.
>
> **⚠️ After context compaction: read `HANDOFF.md` first, then `docs/GAPS.md` →
> `docs/ROADMAP.md`. This PROGRESS file is now historical build log.**

## Current Status

> Post-design/content build. Canonical state: [`HANDOFF.md`](HANDOFF.md).

- **Phase:** content + design complete (16 levels); **published** at
  <https://malikb0.github.io/vibe-coding-with-opencode/>.
- **Done:** modern dark/light theme (Space Grotesk/Inter/JetBrains Mono), hook banners,
  animated aurora background, wide landing + Blender hero, chapter right rail; 16 chapters;
  L14 Code Confidence, L15 Mission Control, L16 AI on a Budget; L6 Git expanded; L2 real
  OpenCode screenshots + interface tour; L7 agents corrected (2 primary + 2 subagents);
  L8 permissions corrected; cheatsheet expanded; quizzes l14–l16 + demos; certificate
  removed; LICENSE/README/404/.nojekyll/leak-check; docs gap register/audit/roadmap/git/
  publishing/cost playbook.
- **Recent:** print-all binder edition (+ sidebar link), current-page print now includes answer
  keys and terminal transcripts; fast print CSS (no fixed blur/hero art); 3-card `.card-grid` responsive fix (3-up desktop / 1-up ≤759px); sidebar Home
  link; restored optional L4/L5/L9/L10 exercises; `docs/CURRICULUM-MAP.md`; V1 `permission`
  schema + corrected V1 install commands; PNG metadata stripped.
- **Verified:** 16 chapter files, 0 broken local links, all JS `node --check`, quiz banks
  l01–l12 + l14–l16, 16 demos, leak check passes; last delta QA (sidebar Home, 3-card grids,
  new checkboxes/quizzes) passes.
- **Next:** keep `main` deployable; optional OG/meta and illustration polish. Live smoke checks pass.
- **Blockers:** none.

## Phase Checklist

- [x] Phase 0 — planning docs
- [x] Phase 1 — engine/scaffold (content/app/terminal/demos/quizzes/style)
- [x] Phase 2 — index content
- [x] Phase 3 — chapters 1–16
- [x] Phase 4 — cheatsheet (certificate removed by owner)
- [x] Phase 5 — visuals (inline SVG diagrams + Blender hero + real screenshots)
- [x] Phase 6 — print.css
- [ ] Phase 7 — QA pass (in progress)
- [ ] Phase 8 — git init + GitHub Pages publish

## Chapter Content Tracker (Phase 3)

| Ch | File | Content | Quiz wired | Figure placeholders | Done |
|----|------|---------|------------|---------------------|------|
| 1 | 01-welcome-to-vibe-coding.html | ✅ | ✅ | quest-map ✅slot | ✅ |
| 2 | 02-first-boot.html | ✅ | ✅ | tui-keys ✅slot | ✅ |
| 3 | 03-prompt-fu.html | ✅ | ✅ | vibe-loop ✅slot | ✅ |
| 4 | 04-python-speedrun.html | ✅ | ✅ | python-road ✅slot | ✅ |
| 5 | 05-arcade-builder.html | ✅ | ✅ | game-loop ✅slot | ✅ |
| 6 | 06-save-points-git.html | ✅ | ✅ | git-timeline ✅slot | ✅ |
| 7 | 07-agent-squad.html | ✅ | ✅ | agent-squad ✅slot | ✅ |
| 8 | 08-safety-mode.html | ✅ | ✅ | permission-flow ✅slot | ✅ |
| 9 | 09-make-it-yours.html | ✅ | ✅ | custom-stack ✅slot | ✅ |
| 10 | 10-mcp-superpowers.html | ✅ | ✅ | mcp-usb ✅slot | ✅ |
| 11 | 11-mod-lab.html | ⏳ | ⏳ | mod-pipeline | ☐ |
| 12 | 12-pro-workflow.html | ⏳ | ⏳ | workflow-pipeline | ☐ |
| 13 | 13-final-boss.html | ⏳ | rubric | — | ☐ |

## Build Log

### 2026-12-11
- **Phase 3b + 3c COMPLETE** (sub-agents): chapters 04–06 + 07–10 (8 quest sections each;
  quizzes l04–l10 → 50 questions total across l01–l10; demos ch04-python/ch05-arcade/
  ch06-git/ch07-squad/ch08-safety/ch09-custom/ch10-mcp; all stub-window assertions pass;
  ch07–10 facts strictly from PLAN.md §4, no invented features). style.css components-A
  repair landed (23.8KB, 246/246 braces, no chunk-4 duplication). l04 blurb reconciled to
  "number-guessing game" (content.js + ch03 teaser + ch04 lv-sub). 3d (ch11–13) + Phase 4
  (cheatsheet + certificate) dispatched in parallel.
- **Phase 2 + 3a COMPLETE** (two sub-agents, parallel): index.html (12.6KB, 13 cards
  cross-checked against content.js, grown-ups corner, 2 fig placeholders) · chapters
  01–03 (8 quest sections each; quizzes l01–l03 5q each replacing the draft; demos
  ch01-tour/ch02-boot/ch03-promptfu added to demos.js).
- **BUG CAUGHT:** style.css chunk 3 (components A) was reported done in an earlier session
  but is NOT in the file (jumps 2/4 → 4/4; grep confirms 0 hits for .quest/.card/.callout/
  .code-block/.dgm/.level-head/.steps/.chip/.divider/kbd). Both Phase-2/3a agents flagged it
  independently. Repair chunk dispatched. Lesson logged in Issues below.
- **Phase 1 COMPLETE** (two sub-agents in parallel, per D16): app.js chunk 3 (initReveal,
  initPagenav, boot, IIFE closed — 20.3KB, node --check OK) · style.css chunk 5 (.quiz-ico,
  .quiz-key + print rule — braces 199/199) · terminal.js (full demo player: typewriter,
  Step/Back/Replay, reduced-motion instant, single trackable timer) · demos.js (schema +
  sample-hello) · quizzes.js (schema + DRAFT l01 bank). Main thread re-verified all five
  JS files independently: node --check OK.
- **Compaction prep** (owner directive): created IMPLEMENTATION.md with all build contracts
  (file status, app.js chunk 3 spec, page template, CSS class inventory, data schemas,
  terminal.js spec, working rules). Dispatched sub-agents for remaining Phase 1 files
  (app.js chunk 3 + style.css mini 5; terminal.js + demos.js + quizzes.js).
- app.js chunks 1–2 written (chrome/theme/XP/toasts/confetti + quiz engine/checks/copy).
- **Plan review pass** (owner request): loaded `blender` + `ai-art-direction` skills,
  re-read PLAN.md end-to-end, found and fixed 13 gaps: stale Phase-8 refs, quizzes.js vs
  content.js mismatch, missing content template (§6.1), progression rules (§6.2),
  grown-ups corner + kid dictionary (phases 2/4), print button, demos.js split, visual
  style bible + Blender ops rules (§9), browser/perf targets, contrast QA, status typo.
  Decisions D12–D15. style.css now 4/4 chunks (brace balance check ran with append).
- Build restructured per owner guidance: **content pass with placeholders first, dedicated
  visuals pass later** (new PLAN.md §11). Old phase list mixed both — replaced.
- Phase 1 underway: `content.js` written (13 levels, ranks, XP totals; syntax-checked).
  `style.css` chunk 1 (tokens/reset/base) + chunk 2 (HUD/sidebar/layout/responsive) done.
- Inkscape MCP verified live (server 1.3.1, Inkscape 1.4.4 headless = verified path).
  inkscape skill + mcp-workflow resource loaded; headless build loop adopted for Phase 5.

### Earlier (Phase 0)
- PLAN.md written: scope, verified Opencode v2 facts, design system, 13 chapters, QA list.
- Scope with owner: complete beginner; Minecraft-style + arcade + modding flavors;
  multi-page site; full pro coverage; quizzes + fake terminals + challenge boxes;
  funny/energetic tone; dark+light themes; print CSS required.
- **Electronics/ESP32/Arduino dropped by owner.** Old `.part*.html` artifacts deleted
  (fresh build only).

## Decision Log

| # | Decision | Why |
|---|----------|-----|
| D1 | Multi-page static site, classic scripts (no modules) | works over `file://`, no server for a kid |
| D2 | Nav/HUD injected from `content.js` | single source of truth, easy reorder |
| D3 | Press Start 2P only for short accents | pixel font unreadable in body text |
| D4 | Dark default + light toggle | gaming vibe; light for printing/parents |
| D5 | Inline SVG with CSS vars for theme-adaptive diagrams | dark/light adaptation, crisp text |
| D6 | XP in localStorage, quiz-gated | engagement without backend |
| D7 | Print answer keys shown | printer-friendly study sheets |
| D8 | Electronics dropped | owner scope cut — simplicity first |
| D9 | Fresh build only — old `.part*.html` deleted | owner directive |
| D10 | Content-first with `data-fig` placeholders; visuals in separate pass | owner guidance; no mixing concerns |
| D11 | Inkscape headless for rich art; inline SVG for diagrams; tool per asset | inkscape skill guidance + owner "suggesting, not forcing" |
| D12 | Chapter content template + `data-fig` placeholder contract | consistency across 13 chapters written in batches |
| D13 | No hard locks; XP once per chapter; certificate at 2000 XP | kid-friendly exploration; clear payoff |
| D14 | Visual Style Bible frozen to site palette; critique loop on every render | ai-art-direction + blender skill guidance |
| D15 | `quizzes.js` + `demos.js` split from `content.js` | separate data from structure; incremental writes |
| D16 | Sub-agents write heavy files; main thread owns contracts + verification | owner directive — context-size management |
| D17 | IMPLEMENTATION.md = canonical contracts file (compaction-proof) | owner directive — prepare for context compaction |

## Issues / Watch-outs

- **Chunk-completion claims must be grep-verified, not trusted** — style.css chunk 3 was
  claimed done but missing; two independent agents caught it. After any CSS/JS chunk write,
  grep for 2–3 representative class/function names, not just brace balance.
- `file://` constraints: no `fetch()`, no ES modules. All data in JS.
- Google Fonts need internet; fallbacks must look acceptable offline.
- Opencode docs are v2 and evolving — say "v2" where config matters; avoid promising exact UI labels.
- Original mascot only ("VOLT") — no Minecraft assets/names.
- Large files: always append in chunks (owner requirement).
- Inkscape pitfalls: no `feDropShadow` (broken 1.4); filters need `inkscape:auto-region="false"`;
  always `render_preview` + LOOK before wiring an asset.
- Visuals pass must find every placeholder: `grep -rn "data-fig" chapters/ index.html` before Phase 5 closes.