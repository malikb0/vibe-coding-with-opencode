# Roadmap — from current build to published

> Execution order and acceptance criteria. Gap IDs refer to [GAPS.md](GAPS.md).
> Used with [PUBLISHING.md](PUBLISHING.md) and [GIT-PLAN.md](GIT-PLAN.md).

## Status snapshot (2026-12-11)

- **Phases 0–4:** done (design foundation, legality/foundation, content wave, Git chapter).
- **Content fixes:** mobile HUD (D1) and sidebar scroll (D2) fixed; sidebar Home added;
  3-card grids responsive.
- **Phase 5 (QA):** last delta QA passed (sidebar Home, 3-card grids, new checkboxes/quizzes,
  leak check); broader publish QA tracked in [GAPS.md](GAPS.md).
- **Phase 6 (publish):** done — live at <https://malikb0.github.io/vibe-coding-with-opencode/> (2026-12-11).
- **Curriculum:** L4/L5/L9/L10 optional exercises restored; traceability in
  [CURRICULUM-MAP.md](CURRICULUM-MAP.md).
- **Open items:** optional OG/meta, illustration consistency, internal-docs policy.

This snapshot overrides the checkboxes below where they disagree.

## Phase 0 — Design foundation (done)

- [x] Modern dark-first theme + full light theme (Space Grotesk / Inter / JetBrains Mono).
- [x] Removed pixel/arcade/neon look, grid backgrounds, narrow containers.
- [x] Hook banner on every chapter + cheatsheet (giant level watermark, accent tones).
- [x] Home: real Blender hero (`assets/img/vca-hero.png`), stats, wide sections.
- [x] Chapter right rail (on-this-page TOC) on ≥1400px.
- [x] Rich animated aurora background (no lines).
- [x] Real OpenCode captures (`opencode-tui.png`, `opencode-agents.png`).

## Phase 1 — Foundation & legality (done)

- [x] Certificate removed everywhere (nav, content.js, index, L1, L13, quizzes).
- [x] 16-level structure in `content.js` (L14–16 entries, 2650 XP, ranks).
- [x] `LICENSE` (proprietary educational), `README.md`, `.nojekyll`, `404.html`, `.gitignore`.
- [x] `docs/PUBLISHING.md`, `docs/AI-COST-PLAYBOOK.md`.
- [x] Independent content audit (`docs/CONTENT-AUDIT.md`).

## Phase 2 — Content accuracy & interface (next)

Owner: one content agent (files: `chapters/02`, `chapters/07`, `chapters/12`).

- [ ] Integrate real UI snapshot in L2 with caption/alt; add an "interface tour" short list
      (prompt box, model line, `tab agents`, `ctrl+p` commands, status bar).
- [ ] L7 rewrite: **2 primary agents (Build, Plan) + 2 built-in subagents (General, Explore)**,
      custom agents and modes, "tab agents" / `ctrl+x a`; note subagents cost tokens.
- [ ] Fix `content.js` L7 blurb + index card blurb to match.
- [ ] L12 next-up copy → bonus levels 14–16.
- [ ] Permission corrections in L2/L8 (allow-by-default, tighten with rules; last match wins).
- [ ] Level 1 "your own website" promise: deliver or remove (C3).
- Acceptance: no factual claim contradicts official docs; no "4 equal agents" language.

## Phase 3 — New chapters + data (parallel)

Owners: three chapter writers + one data agent.

- [ ] `chapters/14-code-confidence.html` — reading code, debugging method, tests, refactor,
      naming, comments, decomposition. 8 quests, quiz l14, challenge, diagram.
- [ ] `chapters/15-mission-control.html` — scope, milestones, task lists, resources (time,
      files, assets), branches, shipping, docs, retro. 8 quests, quiz l15, challenge, diagram.
- [ ] `chapters/16-ai-on-a-budget.html` — providers/`auth login`, API keys & secrets,
      `opencode.json`, model selection, free vs paid, local models in general (concept only —
      do NOT mention the maintainer's local model setup), tokens, context, compaction,
      subagents, budgeting. 8 quests, quiz l16, challenge, diagram.
- [ ] `quizzes.js`: append l14/l15/l16 (5 questions each).
- [ ] `demos.js`: append ch14/ch15/ch16 terminal demos (follow schema).
- [ ] Cheatsheet: add "Providers, models & cost", "Agents (primary vs subagent)",
      and a "Git in 60 seconds" block.
- Acceptance: `node --check` passes; all three pages load quizzes/demos; no 404s.

## Phase 4 — Git completion (owner: one agent + repo setup)

- [ ] Expand `chapters/06-save-points-git.html` per [GIT-PLAN.md](GIT-PLAN.md):
      install/config, `init`, `status`, `add`, `commit`, `log`, `diff`, branch/switch/merge,
      remote/push/pull, `.gitignore`, GitHub account, PR, Pages, conflicts, undo, secrets.
- [ ] Add a "Ship it" mini-section linking to Level 15/16.
- [ ] `git init` in the repo, first commit, branch `main` (see GIT-PLAN).
- Acceptance: a reader can go from zero to a published repo; commands are accurate.

## Phase 5 — QA + visual review

- [ ] Re-run full QA: 17 pages (index + 16 chapters + cheatsheet), 1920/1440/390,
      dark/light; 0 overflow, 0 console errors, 0 missing links/assets.
- [ ] Visual review using internal notes (not committed): check hierarchy, clipping,
      contrast, and spacing problems on key screenshots.
- [ ] Fix findings; re-verify.
- [ ] Accessibility: skip link, labels, focus, reduced motion, contrast.
- [ ] SEO: OG/Twitter, canonical, sitemap, robots.
- Acceptance: QA report attached; no open High severity in CONTENT-AUDIT/GAPS.

## Phase 6 — Publish (GitHub Pages)

- [ ] Follow [PUBLISHING.md](PUBLISHING.md): push, enable Pages, verify HTTPS links.
- [ ] Decide internal-docs policy (P5): ship or move to `docs/internal`.
- [ ] Post-publish smoke test on the live URL (all 17 pages, print, quiz, terminal).
- Acceptance: live site green; README + LICENSE visible; no certificate/private content.

## Phase 7 — Maintenance

- [ ] Keep a short changelog; re-audit after OpenCode version changes.
- [ ] Revisit deferred items (self-hosted fonts, more illustration).
