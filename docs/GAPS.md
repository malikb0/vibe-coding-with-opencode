# Gap Register — Vibe Coder Academy

> Master, unbiased gap register for publishing on GitHub Pages. Companion files:
> [CONTENT-AUDIT.md](CONTENT-AUDIT.md) (detailed evidence), [ROADMAP.md](ROADMAP.md)
> (execution order), [GIT-PLAN.md](GIT-PLAN.md), [PUBLISHING.md](PUBLISHING.md),
> [AI-COST-PLAYBOOK.md](AI-COST-PLAYBOOK.md), [LOCAL-MODELS.md](LOCAL-MODELS.md).
>
> Status legend: **FIXED** · **IN PROGRESS** · **OPEN** · **DEFERRED**.
> Last updated: 2026-12-11.

## Status snapshot (2026-12-11)

> The tables below are the original findings. This snapshot is current.

- **Fixed:** C1 (agents), C2 (permissions), C3 (website promise), C5 (Windows note),
  V1–V7 (real UI, agents, providers/models/cost, coding skills, project mgmt, git content),
  T5/T7, P1/P3/P4/P7, W1/W2, **D1 (mobile HUD overlap), D2 (sidebar scroll)**.
- **Partial:** V8 (commands/sessions), V9 (publishing path), V10 (security) still partial,
  W3/W4, D5, T2/T3/T4.
- **Open:** D3 (illustration consistency), T1 (not a git repo — `git init` still pending),
  T6 (self-hosted fonts), P2 (HTTPS link QA), P5 (internal docs policy), P6 (privacy note).
- **Curriculum drift:** plan-vs-shipped differences (L4/L5/L9/L10 reshaped/optional) are
  tracked in [CURRICULUM-MAP.md](CURRICULUM-MAP.md), not as gaps.

## 0. Ground truth

- Runtime: OpenCode **1.18.35**.
- Built-in agents (official docs): **Build** (primary), **Plan** (primary), **General**
  (subagent), **Explore** (subagent). Only Build and Plan are primary agents.
  Hidden maintenance agents: `compaction`, `title`, `summary`. V2 has no `scout`.
- Models are addressed as `provider/model`; providers include Anthropic, OpenAI,
  OpenRouter and local models (e.g. LM Studio).
- The repo is **not a git repository** yet.
- Certificate/graduation page is being removed (cannot be public).

## 1. Content accuracy (must fix)

| ID | Severity | Finding | Evidence | Fix | Status |
|----|----------|---------|----------|-----|--------|
| C1 | High | Agent Squad implies **4 equal agents**; Build/Plan are primaries, General/Explore are subagents, and custom agents have modes. | `chapters/07-agent-squad.html`; `index.html` card blurb; `content.js` l07 blurb | Rewrite L7 + short blurb: 2 primary agents, 2 built-in subagents, custom agents (`mode: primary/subagent/all`); mention "tab agents", `ctrl+x a`. | OPEN |
| C2 | High | Permission defaults inverted (tutorial suggests ask-first; docs say allow-all by default except sensitive `.env` reads). | `chapters/02`, `chapters/08` | Correct default behavior, then teach how to tighten with rules; `external_directory`; last-match-wins. | OPEN |
| C3 | High | Level 1 promises "your own website (Levels 9–12)" but no chapter delivers a website. | `chapters/01` | Either add a website mini-project section or remove the promise. | OPEN |
| C4 | Med | Undo vs Git scope, `search` action naming, and session/sharing facts are incomplete or imprecise. | `chapters/06`, `08`, cheatsheet | Align wording with docs; add "undo is per-session, git is permanent history". | OPEN |
| C5 | Med | Install path is Unix-only; no Windows guidance. | `chapters/02` | Add Windows install/setup note (PowerShell/WSL) or an explicit scope note. | OPEN |

## 2. Content coverage (requested by owner)

| ID | Area | Missing | Where | Status |
|----|------|---------|-------|--------|
| V1 | Real interface | No real OpenCode screenshot at the start | `chapters/02` | IN PROGRESS — real 1.18.35 captures exist: `assets/img/opencode-tui.png`, `assets/img/opencode-agents.png`; integrate in L2 |
| V2 | Agents | Primary vs subagent model; custom agents; cost of subagents | `chapters/07` | OPEN |
| V3 | Providers / API keys | `opencode auth login`, `opencode.json`, provider/model selection, key safety | new `chapters/16` | IN PROGRESS |
| V4 | Models / cost | model choice, free vs paid, local models (general concept), tokens, context, compaction, budgeting | new `chapters/16` | IN PROGRESS |
| V5 | Coding skills secrets | reading code, debugging method, tests, refactors, naming, comments, decomposition | new `chapters/14` | IN PROGRESS |
| V6 | Project management | scope, milestones, tasks, resources (time/files/assets), branches, shipping, docs, retro | new `chapters/15` | IN PROGRESS |
| V7 | Git & GitHub | full workflow below in [GIT-PLAN.md](GIT-PLAN.md) | `chapters/06` | OPEN |
| V8 | Commands/sessions | commands, sessions, continue, undo/redo, share, `@file`, `!shell` — partly in cheatsheet | cheatsheet + L2 | OPEN |
| V9 | Publishing | kid-facing "put it on the internet" path (GitHub Pages) | new L15/L17 section | OPEN |
| V10 | Security | API keys/secrets, `.env`, safe sharing | L8 + L16 | OPEN |

## 3. Design & visual

| ID | Severity | Finding | Status |
|----|----------|---------|--------|
| D1 | Med | Mobile HUD: XP label overlaps theme/print buttons at 390px (`.hud-xp` collapses to ~20px, `.xp-label` 79px). | OPEN |
| D2 | Low | Sidebar needs scroll on short viewports (929px content vs 836px at 900h). | OPEN |
| D3 | Med | Illustration consistency: inline SVG diagrams were authored by different agents; unify stroke/label style. | OPEN |
| D4 | Med | Only the home hero and L2 UI use rich art; remaining concepts are diagrams only. Decide which deserve Inkscape/Blender art. | DEFERRED |
| D5 | Low | Light theme wash is pleasant but could be slightly richer; verify contrast on all accents. | OPEN |
| D6 | Fixed | Neon/gamer theme, pixel font, body grid lines, narrow containers. | FIXED (modern theme, aurora bg, wide layout, chapter rail) |
| D7 | Fixed | Empty dashed figure placeholders. | FIXED (inline SVG diagrams) |
| D8 | Fixed | Certificate page (public risk). | FIXED (removed) |

## 4. Technical / accessibility / SEO

| ID | Severity | Finding | Status |
|----|----------|---------|--------|
| T1 | High | Not a git repo; no history, no Pages deploy. | OPEN — see GIT-PLAN |
| T2 | Med | Skip link missing; `figure`/decorative SVG a11y inconsistent; emoji-only mobile icons need labels. | OPEN |
| T3 | Med | SEO: per-page descriptions mostly added; missing Open Graph/Twitter cards, canonical, sitemap. | OPEN |
| T4 | Low | Prefers-reduced-motion respected; verify again after all motion additions. | OPEN |
| T5 | Fixed | Missing `404.html`, `.nojekyll`, `README.md`, `LICENSE`, `.gitignore`. | FIXED |
| T6 | Open | Fonts rely on Google Fonts CDN; offline fallback ok but no self-host option. | DEFERRED |
| T7 | Med | Quiz/demo data for L14–L16 missing; link QA fails until they exist. | OPEN |

## 5. Publishing & legal

| ID | Severity | Finding | Status |
|----|----------|---------|--------|
| P1 | High | Chapters 14–16 are linked but do not exist yet (404s). | IN PROGRESS |
| P2 | High | All links/assets must work over GitHub Pages (HTTPS), not just `file://`. | OPEN |
| P3 | Fixed | Proprietary LICENSE added; content is personal/educational, not open-source. | FIXED |
| P4 | Fixed | Certificate removed from nav/content. | FIXED |
| P5 | Open | Decide whether internal docs (PLAN/PROGRESS/IMPLEMENTATION) ship or move to `docs/internal`. | OPEN |
| P6 | Open | Privacy: `localStorage` progress only, no analytics/tracking. Document it. | OPEN |
| P7 | Fixed | Publishing playbook written. | FIXED (docs/PUBLISHING.md) |

## 6. Cost / token workflow

| ID | Finding | Status |
|----|---------|--------|
| W1 | No documented token/cost strategy. | FIXED (docs/AI-COST-PLAYBOOK.md) |
| W2 | **Internal** maintainer notes that are not student-facing content are kept in the gitignored `internal/` folder and never published. | FIXED (internal, not committed) |
| W3 | Apply the playbook to this repo's ongoing work (scoped subagents, no whole-file dumps). | IN PROGRESS |
| W4 | Tutorial does not yet teach context/token/cost to readers. | IN PROGRESS (L16) |

## 7. Verification status

- QA run: 16 pages × viewports, 0 horizontal overflow, 0 console errors, 0 missing local
  assets (before L14–16 were referenced). See `docs/CONTENT-AUDIT.md` §9.
- Re-run required after L14–16, L2/L6/L7 edits, cheatsheet, and repo init.
- Visual QA uses internal notes (not committed).
