# HANDOFF — Vibe Coder Academy

> **Compaction-proof state file. Read this first after any context reset.**
> Then: [`docs/GAPS.md`](docs/GAPS.md) → [`docs/ROADMAP.md`](docs/ROADMAP.md) →
> [`docs/CONTENT-AUDIT.md`](docs/CONTENT-AUDIT.md) → [`IMPLEMENTATION.md`](IMPLEMENTATION.md).
>
> Last verified: 2026-12-11.

**Plan traceability:** original design in [`PLAN.md`](PLAN.md) §6; what actually shipped,
and where, in [`docs/CURRICULUM-MAP.md`](docs/CURRICULUM-MAP.md).

## What this is

A static, no-build tutorial site teaching kids (~10–14) to build with the **OpenCode**
AI coding agent. Proprietary educational license; created for **Haris Awais Awan**, shared so
other kids can learn. Dark-first modern web-product design with a full light theme.
Runs from `file://` and GitHub Pages; classic scripts only (no modules/fetch).

## Verified current state

- **16 chapters** exist (`chapters/01`…`16`); every `content.js` file exists; **0 broken
  local links** across all HTML.
- **JS**: all `assets/js/*.js` pass `node --check`.
- **Quizzes**: `l01–l12`, `l14–l16` (5 each); `l13` is manual-complete (no bank).
- **Demos**: 16 total, including `ch14-debug`, `ch15-plan`, `ch16-models`.
- **Levels**: 16, total **2,650 XP**; ranks extended to Code Sage (2300) / Academy
  Legend (2650).
- **Theme**: Space Grotesk / Inter / JetBrains Mono; dark + light; animated aurora
  background (no grid lines); hook banner on every chapter + cheatsheet; home Blender
  hero (`assets/img/vca-hero.png`); chapter right rail (≥1400px); wide landing.
- **Real OpenCode 1.18.35 screenshots** (public model, no private config):
  `assets/img/opencode-tui.png`, `assets/img/opencode-agents.png`. Integrated in L2.
- **Agents corrected**: OpenCode has **2 primary agents** (Build, Plan — the only ones in
  the `/agents` picker) and **2 built-in subagents** (General, Explore) that primaries
  summon. L7 and index/content blurbs state this explicitly.
- **Certificate removed** everywhere (file deleted, no links, no quiz mention).
- **Print**: 🖨️ prints the current page (answer keys + terminal transcripts now included);
  `print-all.html` is a generated binder edition of all 16 levels; `scripts/build-print-all.py`
  regenerates it after chapter/quiz/demo edits.
- **Live**: <https://malikb0.github.io/vibe-coding-with-opencode/> — GitHub Pages,
  `main` / root, returns 200; index/chapter/asset smoke checks pass.
- **Foundation**: `LICENSE`, `README.md`, `.nojekyll`, `404.html`, `.gitignore`,
  `scripts/leak-check.sh`, `docs/` (gap analysis, audit, roadmap, git plan, publishing,
  cost playbook).
- **Layout/UX fixes**: 3-card `.card-grid` rows render 3-up on desktop and collapse to
  1-up at ≤759px (4- and 13-card grids unchanged); sidebar now has a **Home** link
  (`.side-home`). Credit name note present in index/README/LICENSE; PNG metadata stripped.
- **Curriculum**: optional exercises restored — L4 "Text Mining Adventure" side quest
  (`#quest-mining`), L5 "Snake, then reskin" stretch (`#quest-snake`) + Game Build Path,
  L9 challenge extended to command + skill, L10 optional Context7 example. Traced in
  [`docs/CURRICULUM-MAP.md`](docs/CURRICULUM-MAP.md).
- **Config accuracy**: V1 `permission` object schema used throughout (not the old V2 rule
  array); install commands corrected to V1 (`https://opencode.ai/install`, `opencode-ai`,
  `anomalyco/tap/opencode`).
- **Git**: repo is **NOT initialized** yet; content of L6 is expanded (see below).

## What was just completed (content wave)

- L14 Code Confidence, L15 Mission Control, L16 AI on a Budget (8 quests + wrap, hook,
  diagram, challenge, quiz mount).
- L6 Git expanded to a full beginner path: config, init, status, add/commit, log/diff,
  branches/merge, undo (restore/revert), remote/push/pull, `.gitignore`, conflicts,
  GitHub/PR/Pages preview.
- L2: real screenshots + "know the screen" tour + corrected permissions + Windows note.
- L7: agents clarified (2 primary + 2 subagents, modes, picker, token cost).
- L8: permissions corrected (permissive default except sensitive `.env`; tighten with
  last-match-wins rules).
- L1: removed the unsupported "your own website" promise; accurate outcomes incl. bonus
  levels.
- L12: next-up points to bonus levels 14–16.
- Index/content: L7 blurb fixed; 16 levels / 2,650 XP consistent; footer credit de-identified.
- Cheatsheet: agents, providers/models/cost, Git in 60s, Windows note.
- quizzes/demos: l14–l16 banks + 3 demos; l06 and l07 banks updated.
- **Curriculum restoration:** re-added the optional L4/L5/L9/L10 exercises and the L9
  command + skill challenge; added `docs/CURRICULUM-MAP.md` mapping each PLAN.md §6
  project to its current implementation and status.

## Rules (do not break)

1. **No internal model/provider config in the tutorial.** Never write the maintainer's local model/provider
   names, endpoints, or keys into pages.
   The screenshots are cleaned (public model, no private MCP).
2. **Internal notes live in `internal/`** (gitignored, never commit/publish). Not part of
   the tutorial.
3. **Run `bash scripts/leak-check.sh`** before any commit/push. Must exit 0.
4. **No certificate** anywhere.
5. Static site, relative paths, classic scripts; keep `file://` working.
6. Keep the existing class/token contracts (`style.css`), print rule, reduced motion.
7. **Keep the main thread thin**: scoped subagents, no whole-file dumps, read sections.

## Pending / next

1. **Read [`docs/CURRICULUM-MAP.md`](docs/CURRICULUM-MAP.md) before touching game/exercise
   content** — it traces each PLAN.md §6 project to its current implementation and status.
2. **Deploy updates** by pushing `main`; GitHub Pages serves the repo root (no build).
   Live: <https://malikb0.github.io/vibe-coding-with-opencode/>.
3. Optional: add Open Graph/Twitter meta, canonical, sitemap, robots.
4. Optional: unify illustration stroke/label style across the inline diagrams.
5. Optional: move `PLAN.md`/`PROGRESS.md`/`IMPLEMENTATION.md` to `internal/` if process
   docs should not ship. `internal/` is already gitignored.

## Commands

```bash
# syntax
for f in assets/js/*.js; do node --check "$f" || echo "FAIL $f"; done
# privacy / model-config leak
bash scripts/leak-check.sh
# local preview
python3 -m http.server 8000     # http://localhost:8000  (Windows: python -m http.server 8000)
# live site
open https://malikb0.github.io/vibe-coding-with-opencode/
# regenerate the complete printable edition after chapter edits
python3 scripts/build-print-all.py
# deploy an update (Pages rebuilds from main / root)
git add -A && git commit -m "..." && git push
```

## File map

```
index.html                 landing (hero, quest map, 16 cards, grown-ups)
chapters/01..16            level pages (hook banner, quests, quiz, challenge)
cheatsheet.html            quick reference (now incl. agents/models/git/windows)
404.html                   themed not-found
assets/css/style.css       theme + components + hook/rail/hero
assets/css/print.css       print rules
assets/js/content.js       SITE: 16 levels, ranks, totalXp 2650, pages=[cheatsheet]
assets/js/quizzes.js       banks l01–l12,l14–l16 (l13 manual)
assets/js/demos.js         16 terminal demos
assets/js/terminal.js      demo player
assets/js/app.js           chrome, XP, quizzes, checks, rail (initRail), boot
assets/img/                vca-hero.png, opencode-tui.png, opencode-agents.png
docs/                      gap register, audit, roadmap, git plan, publishing, cost
internal/                  local-only notes (GITIGNORED, never publish)
scripts/leak-check.sh      privacy gate
LICENSE                    proprietary educational license
```

## Credits / privacy

Proprietary educational license — personal/classroom learning allowed; no selling or
redistribution. Third-party fonts remain OFL. No analytics; progress is `localStorage`
only. Do not publish `internal/` or any provider/model credentials.
