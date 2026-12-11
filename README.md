# ⚡ Vibe Coder Academy

A hands-on, **16-level tutorial** that teaches kids (~10–14) to build real projects by directing the **OpenCode** AI coding agent. You're the director; the AI is the crew. The site is fully static, runs from a local file, and needs no account — just a browser.

**▶ Live tutorial — <https://malikb0.github.io/vibe-coding-with-opencode/>** · published 2026-12-11.

[![OpenCode](https://img.shields.io/badge/OpenCode-1.18.35-2ee6ff)](https://opencode.ai)
[![Frontend](https://img.shields.io/badge/frontend-vanilla%20HTML%2FCSS%2FJS-8b5cf6)](#design)
[![Levels](https://img.shields.io/badge/levels-16-f59e0b)](#curriculum)
[![XP](https://img.shields.io/badge/XP-2%2C650-ef4444)](#curriculum)
[![Live site](https://img.shields.io/badge/live-malikb0.github.io%2Fvibe--coding--with--opencode-4f8cff?logo=githubpages&logoColor=white)](https://malikb0.github.io/vibe-coding-with-opencode/)
[![Static](https://img.shields.io/badge/site-static-2ea043)](#getting-started)
[![No build](https://img.shields.io/badge/build-none-brightgreen)](#getting-started)
[![License](https://img.shields.io/badge/license-educational-blue)](LICENSE)
[![Status](https://img.shields.io/badge/status-content%20complete-brightgreen)](#status)

> **Original educational work.** Built by Malik Awais for his 13-year-old son, Haris Awais Awan, and shared so other kids can learn. Independent of OpenCode and its maintainers. No accounts, analytics, cookies, or personal data.

![Vibe Coder Academy — the real OpenCode terminal used in Level 2](assets/img/opencode-tui.png)

## Contents

- [Why this exists](#why-this-exists)
- [What's in here](#whats-in-here)
- [Curriculum](#curriculum)
- [Prerequisites](#prerequisites)
- [Getting started](#getting-started)
- [Commands](#commands)
- [Project structure](#project-structure)
- [Editing content](#editing-content)
- [Design](#design)
- [Accuracy](#accuracy)
- [Status](#status)
- [Deploying](#deploying)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Why this exists

I built this site for my 13-year-old kid, **Haris Awais Awan**, to learn how to direct an AI coding agent and build real things with it. It's shared publicly so any kid — or any curious beginner — can learn from it too. There's no account to make and nothing to pay; start at any level and jump in wherever you like. Welcome aboard. ⚡

Most beginner tutorials teach syntax first. This one teaches **direction**: how to describe what you want, review what comes back, test it, and iterate. The code is the AI's job. The judgement is yours.

- **16 levels, no hard locks.** Start anywhere; the quest map tracks stars and XP.
- **Real projects, not toy snippets.** Games, a Git workflow, agents, MCP, a mod lab, and a capstone Arcade Box.
- **Built to finish.** Short levels (~8–60 min), 75 quiz questions, and a project-only final boss.
- **Parent-friendly.** Static site, no accounts, no tracking, progress stored only in the browser.

## What's in here

| Path | Purpose |
|---|---|
| `index.html` | Home — hero, why-this-exists note, quest map, all 16 level cards |
| `chapters/01…16-*.html` | The 16 level pages (hook, quests, demo, challenge, quiz) |
| `cheatsheet.html` | Quick reference for prompts, Git, agents, models, Windows |
| `print-all.html` | Binder-ready edition: cover, contents, all 16 levels, quizzes, answer keys |
| `assets/js/content.js` | **Single source of truth**: levels, XP, ranks, page registry |
| `assets/js/app.js` | Runtime: HUD, quest-map sidebar, XP/ranks, quizzes, checks, right rail |
| `assets/js/quizzes.js` | 15 quiz banks × 5 questions; Level 13 is project-only |
| `assets/js/demos.js` + `terminal.js` | 16 scripted terminal demos and the replay player |
| `assets/css/style.css` | The design system: theme, hook banners, responsive grid, rail |
| `assets/css/print-all.css` | Screen shell for the complete printable edition |
| `assets/css/print.css` | Print layout for chapters and the cheatsheet |
| `assets/img/` | Hero art and two real OpenCode 1.18.35 screenshots |
| `docs/` | Publishing, curriculum map, roadmap, gaps, Git plan, cost playbook |
| `scripts/leak-check.sh` | Privacy gate: blocks local paths, keys, and private model config |
| `scripts/build-print-all.py` | Regenerates `print-all.html` from the rendered chapters |
| `internal/` | Local-only notes; **gitignored, never published** |

## Curriculum

16 levels · **2,650 XP** · ~6 hours of guided play. Levels 1–13 are the core campaign; 14–16 are bonus levels on real coding craft.

<details>
<summary><strong>🚀 Start Here — Foundations</strong> · 3 levels · ~35 min</summary>

- [Welcome to the Vibe Jungle](chapters/01-welcome-to-vibe-coding.html) — 8 min · 100 XP
- [First Boot](chapters/02-first-boot.html) — 15 min · 100 XP
- [Prompt Fu](chapters/03-prompt-fu.html) — 12 min · 100 XP

</details>

<details>
<summary><strong>🕹️ Core Campaign — Build Real Things</strong> · 10 levels · ~4 h 15 min</summary>

- [Python Speedrun](chapters/04-python-speedrun.html) — 25 min · 150 XP · guessing game + optional mining adventure
- [Arcade Builder](chapters/05-arcade-builder.html) — 30 min · 150 XP · game loop + Snake/reskin stretch
- [Save Points: Git](chapters/06-save-points-git.html) — 20 min · 150 XP · version a game, branches, GitHub
- [Agent Squad](chapters/07-agent-squad.html) — 18 min · 150 XP · Build/Plan + subagents + Game Designer
- [Safety Mode](chapters/08-safety-mode.html) — 18 min · 150 XP · permissions and secrets
- [Make It Yours](chapters/09-make-it-yours.html) — 20 min · 150 XP · AGENTS.md, a command, a skill
- [MCP Superpowers](chapters/10-mcp-superpowers.html) — 18 min · 150 XP · add and trust an MCP server
- [Mod Lab](chapters/11-mod-lab.html) — 25 min · 150 XP · power-ups + level generator
- [Pro Workflow](chapters/12-pro-workflow.html) — 22 min · 200 XP · plan → build → test → commit; Debug-a-Breakout
- [FINAL BOSS: Arcade Box](chapters/13-final-boss.html) — 60 min · 300 XP · your game collection

</details>

<details>
<summary><strong>🧠 Bonus Levels — Real Coding Craft</strong> · 3 levels · ~1 h 20 min</summary>

- [Code Confidence](chapters/14-code-confidence.html) — 25 min · 200 XP · read, debug, and test real code
- [Mission Control](chapters/15-mission-control.html) — 25 min · 200 XP · plan a project, scope time and resources
- [AI on a Budget](chapters/16-ai-on-a-budget.html) — 30 min · 250 XP · providers, models, tokens, cost

</details>

> The original 13-level/2,000 XP design is preserved in [`PLAN.md`](PLAN.md). Plan-to-implementation traceability lives in [`docs/CURRICULUM-MAP.md`](docs/CURRICULUM-MAP.md).

## Prerequisites

| To… | You need |
|---|---|
| **Read the tutorial** | Any modern browser. The site runs from `index.html` with no install |
| **Follow the lessons** | A terminal and OpenCode (installed in [Level 2](chapters/02-first-boot.html)); Python 3 for the game levels |
| **Edit the site** | A text editor. No build step, no package manager |
| **Run the checks** | Python 3 for a local server; Node.js for `node --check`; Bash for `scripts/leak-check.sh` |
| **Do the install step** | A grown-up or teacher alongside the kid |

## Getting started

The fastest path needs nothing but a browser:

```bash
# Option A — open the file directly
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

That works with no server and no build. Fonts fall back to system fonts if you are offline; every other asset is relative.

For the cleanest behavior (relative links, copy buttons, storage), serve it locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

On Windows, use `python` if `python3` is not on `PATH`. To *follow* the lessons you also install OpenCode itself — Level 2 covers that and always points to the official docs, which are the source of truth for install commands.

## Commands

There is no build system. These are the only commands this repo needs:

| Command | Runs | What it does |
|---|---|---|
| `python3 -m http.server 8000` | Python 3 | Preview the site at <http://localhost:8000> |
| `bash scripts/leak-check.sh` | Bash | Privacy gate; must exit 0 before publishing |
| `python3 scripts/build-print-all.py` | Python 3 + Playwright | Regenerate `print-all.html` after chapter/quiz/demo edits |
| `for f in assets/js/*.js; do node --check "$f"; done` | Node.js | Syntax-check every script |
| `git init -b main && git add . && git commit -m "Initial site"` | Git | Start the repo (see [`docs/GIT-PLAN.md`](docs/GIT-PLAN.md)) |

**Before publishing:** `bash scripts/leak-check.sh` must pass. It blocks local paths, credentials, and private model/provider details from publishable files.

## Printing

- **🖨️ in the top bar** prints the current page. Quiz answer keys and the full terminal transcript are included.
- **[Print all 16 levels](print-all.html)** opens a binder-ready edition: cover page, contents, every chapter, quizzes, and answer keys. Each level starts on a new page.
- **Regenerate after content edits** (requires Playwright):

```bash
python3 scripts/build-print-all.py
```

Install the browser once with `pip install playwright && playwright install chromium`. The generated `print-all.html` is committed, so readers never need Python or Playwright.

## Project structure

```text
vibe-coder-academy/
├── index.html                     # landing page: hero, note, quest map, 16 cards
├── cheatsheet.html                # quick reference (prompts, Git, agents, models, Windows)
├── print-all.html                 # binder-ready edition: all 16 levels
├── 404.html                       # themed not-found page
├── LICENSE                        # proprietary educational license
├── README.md                      # this file
├── HANDOFF.md                     # compaction-proof project state
├── PLAN.md                        # original design plan (historical 13-level plan)
├── PROGRESS.md                    # build log and current status
├── IMPLEMENTATION.md              # implementation contracts and inventory
├── .nojekyll                      # GitHub Pages: serve files as-is
├── .gitignore                     # ignores internal/, .env*, keys, secrets
│
├── chapters/                      # 16 level pages
│   ├── 01-welcome-to-vibe-coding.html
│   ├── 02-first-boot.html
│   ├── 03-prompt-fu.html
│   ├── 04-python-speedrun.html
│   ├── 05-arcade-builder.html
│   ├── 06-save-points-git.html
│   ├── 07-agent-squad.html
│   ├── 08-safety-mode.html
│   ├── 09-make-it-yours.html
│   ├── 10-mcp-superpowers.html
│   ├── 11-mod-lab.html
│   ├── 12-pro-workflow.html
│   ├── 13-final-boss.html
│   ├── 14-code-confidence.html
│   ├── 15-mission-control.html
│   └── 16-ai-on-a-budget.html
│
├── assets/
│   ├── css/
│   │   ├── style.css              # theme, layout, hook banners, responsive grid
│   │   ├── print-all.css          # screen shell for the complete printable edition
│   │   └── print.css              # print rules
│   ├── img/
│   │   ├── vca-hero.png           # home-page hero art
│   │   ├── opencode-tui.png       # real OpenCode TUI (Level 2)
│   │   └── opencode-agents.png    # agent picker (Level 7)
│   └── js/
│       ├── content.js             # single source of truth: levels, XP, ranks, pages
│       ├── app.js                 # HUD, sidebar, XP/ranks, quizzes, checks, rail
│       ├── quizzes.js             # 15 banks × 5 questions (Level 13 is project-only)
│       ├── demos.js               # 16 scripted terminal demos
│       └── terminal.js            # demo player
│
├── docs/
│   ├── CURRICULUM-MAP.md          # plan → implementation → status for every level
│   ├── PUBLISHING.md              # GitHub Pages publish checklist
│   ├── GIT-PLAN.md                # Git workflow and first-push plan
│   ├── ROADMAP.md                 # phases and open items
│   ├── GAPS.md                    # known gaps and fixes
│   ├── CONTENT-AUDIT.md           # historical content audit (pre-redesign)
│   ├── AI-COST-PLAYBOOK.md        # provider/model/cost notes for grown-ups
│   └── README.md                  # documentation hub
│
├── scripts/
│   ├── leak-check.sh              # privacy gate: no local paths, keys, or model config
│   └── build-print-all.py         # regenerate print-all.html from the 16 chapters
│
└── internal/                      # local-only notes; gitignored, never published
```

## Editing content

`assets/js/content.js` is the single source of truth. It drives the sidebar, the home-page cards, the quest map, XP totals, ranks, and prev/next links. Add or reorder a level there and the chrome follows automatically.

Each chapter is plain HTML with a consistent contract:

1. **Hook banner** — level number, title, XP, time, and a one-line hook.
2. **Quests** — concept → example → why it matters.
3. **Terminal demo** — a `data-demo` mount replayed by `terminal.js`.
4. **Challenge** — copyable prompts and persisted checkboxes (`data-check`).
5. **Boss quiz** — a `data-quiz` mount, except Level 13 (the project is the boss).

After editing:

```bash
bash scripts/leak-check.sh
for f in assets/js/*.js; do node --check "$f"; done
```

Then reload the page. There is no generated output to rebuild. For plan-to-level intent, read [`docs/CURRICULUM-MAP.md`](docs/CURRICULUM-MAP.md) before changing game or exercise content.

## Design

- **Dark-first**, with a full light theme. Space Grotesk for headings, Inter for body, JetBrains Mono for code.
- **Animated aurora background** (no grid lines), hook banner on every chapter, and a right-hand chapter rail at ≥1400 px.
- **Responsive from 320 px to 1920 px.** Three-card groups render three-up on desktop and one-up on phones; four- and thirteen-card groups keep their own rhythm.
- **Content is visible by default.** Motion is a progressive enhancement and respects `prefers-reduced-motion`.
- **Print-friendly.** Chapters and the cheatsheet print cleanly for offline or classroom use.
- **No JavaScript libraries, no frameworks, no build.** Classic scripts and relative paths only.

## Accuracy

The tutorial targets **OpenCode 1.18.35 (V1)**. The live `opencode.ai/docs` now serves V2, so version-specific guidance points to the V1 docs at <https://dev.opencode.ai/v1/docs>.

- **Install commands** are V1-verified: `curl -fsSL https://opencode.ai/install | bash`, `npm install -g opencode-ai`, and `brew install anomalyco/tap/opencode`; Windows uses WSL or `choco`/`scoop`/releases.
- **Permissions** use the V1 `"permission"` object with `ask` / `allow` / `deny`, last-matching-rule-wins, `.env` and `external_directory` gated, and the plan agent read-only for normal project files.
- **Agents** are the two primaries (`build`, `plan`) plus the two built-in subagents (`general`, `explore`).
- **Screenshots** are real 1.18.35 captures, cleaned of local paths and private model/provider setup.

Corrections made during the rewrite include the V1 install URL, the npm package name, the Homebrew tap, the permission schema, and the agent count.

## Status

**Content and design complete. Live on GitHub Pages.**

| Area | State |
|---|---|
| Content | ✅ 16 levels, 75 quiz questions, 16 demos, cheatsheet |
| Design | ✅ dark/light, responsive 320–1920, print, reduced motion |
| Privacy | ✅ leak check passes; PNG metadata stripped; screenshots redacted |
| QA | ✅ targeted Playwright checks, links, JS syntax, quiz/demo mounts |
| Publish | ✅ Live at <https://malikb0.github.io/vibe-coding-with-opencode/> |

Authoritative project state: [`HANDOFF.md`](HANDOFF.md). Open gaps and roadmap: [`docs/GAPS.md`](docs/GAPS.md) and [`docs/ROADMAP.md`](docs/ROADMAP.md).

## Deploying

The site is a plain static folder, so it hosts anywhere — and it is set up for **GitHub Pages** with no build step.

### GitHub Pages (branch, no CI)

1. Push the repo to GitHub (`main` branch).
2. Settings → Pages → **Build and deployment → Source: Deploy from a branch**.
3. Choose `main` and folder `/` (root).
4. The committed `.nojekyll` stops Jekyll from processing the site.

The root serves directly: `index.html`, `chapters/`, `assets/`, and the reference pages. See [`docs/PUBLISHING.md`](docs/PUBLISHING.md) for the full checklist.

### Other hosts

| Host | Setting |
|---|---|
| **Netlify / Vercel / Cloudflare Pages** | No build command; publish directory is the repo root |
| **Any web server / object store** | Upload the repo root (or at least `index.html`, `chapters/`, `assets/`, `cheatsheet.html`, `print-all.html`, `404.html`, `.nojekyll`) |

`internal/`, `docs/`, `scripts/`, and the planning markdown are not needed at runtime; they are safe to exclude from a hand-built deployment, but `docs/` is useful to keep public.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `python3: command not found` | Use `python -m http.server 8000` on Windows, or `npx serve .` |
| `opencode: command not found` | Close and reopen the terminal so it sees the fresh install; see [Level 2](chapters/02-first-boot.html) |
| Links look broken when double-clicking | Serve the folder locally with `python3 -m http.server 8000` |
| Progress or XP looks wrong | Use **Reset progress** in the sidebar, or clear this site's browser storage |
| `scripts/leak-check.sh` fails | Remove the flagged local path, key, or private model/provider detail before publishing |
| A page looks stale after editing | Hard-refresh the browser; there is no build cache, but the browser may cache CSS/JS |

## Contributing

This is a personal educational project. Typo fixes, broken-link reports, and accessibility improvements are welcome via issues or pull requests. Keep changes generic and public-safe: no local paths, credentials, private model/provider details, or child contact information. Run `bash scripts/leak-check.sh` before opening a PR.

## License

**© 2026 Malik Awais. All rights reserved.** The project is source-available for learning, under a **proprietary educational license** (see [`LICENSE`](LICENSE)).

| You may | You may not |
|---|---|
| Read, learn from, and use the material yourself | Use it commercially or to sell a product/course |
| Use it in a classroom with clear credit to "Vibe Coder Academy" | Republish or redistribute it as a whole |
| Share unmodified copies with attribution | Publish modified, adapted, translated, or rebranded versions |
| Link to it and quote from it with credit | Present it as your own work or imply endorsement |

Attribution should name **"Vibe Coder Academy"** and link back to this repository. For permissions beyond these terms, open an issue on the repository.

Bundled fonts (Space Grotesk, Inter, JetBrains Mono) remain under their own OFL licenses. OpenCode is a separate project; this site is independent and not affiliated with or endorsed by its maintainers.

---

Created for **Haris Awais Awan** — shared so other kids can learn. ⚡
