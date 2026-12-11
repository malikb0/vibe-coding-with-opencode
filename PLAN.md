# 🎮 VIBE CODER ACADEMY — Build Plan

> **Historical design plan (original 13-level/2000 XP).** Current site: 16 levels/2650 XP;
> see [HANDOFF.md](HANDOFF.md) + [docs/CURRICULUM-MAP.md](docs/CURRICULUM-MAP.md). Some
> install commands/paths below were corrected in the chapters.

> Tutorial site teaching **OpenCode + vibe coding** to a 13-year-old beginner.
> Created: 2026-12-11 · Status: ACTIVE — Phase 1 (see PROGRESS.md) · Source of truth for the build.

---

## 1. Mission

Teach the kid **start-to-pro** OpenCode skills through an energetic, funny, game-flavored
website, using Python, classic arcade games, and Minecraft-style projects as the practice
arena. Vibe coding best practices are woven into every chapter, not isolated.

**Deliverable:** multi-page static HTML site (no build step, opens via `file://`),
modern front-end design, dark + light themes, custom visuals/diagrams/animations,
interactive quizzes, fake terminal demos, challenge boxes — plus a dedicated
**print stylesheet** for a printer-friendly view.

## 2. Audience & Voice

- 13 years old, **complete beginner** at programming.
- Loves: Minecraft-style games, classic arcade (Snake/Pong/Space Invaders), game
  modding/scripts, Python.
- Voice: energetic, funny, joke-heavy, emoji-friendly. Gaming metaphors everywhere
  (XP, levels, bosses, save points, power-ups, final boss). Never condescending,
  never a wall of boring text — every chapter has something to DO.
- No ASCII-art visuals. Real illustrations: Inkscape art, inline-SVG diagrams, CSS
  animations, Blender 3D accents.

## 3. Scope

**IN:** OpenCode full pro coverage (TUI, prompting, agents, permissions, commands,
rules/AGENTS.md, skills, MCP, config), vibe coding best practices, Python from zero,
Git/GitHub, game projects (arcade + text adventure + modding), quizzes, terminal demos.

**OUT (dropped by owner):** Electronics / ESP32 / Arduino IDE. Revisit later if asked.

## 4. Ground Truth (facts verified from opencode.ai/docs, fetched 2026-12-11)

Key facts the tutorial must teach accurately (Opencode **v2**):

- **Install:** `curl -fsSL https://opencode.ai/install | bash`, npm `opencode-ai`,
  homebrew `anomalyco/tap/opencode`, or standalone binaries. Desktop app + web (`opencode pair`) exist.
- **Providers:** connect in TUI with `/connect`.
- **TUI:** Enter sends; Shift+Enter / Ctrl+Enter / Alt+Enter / Ctrl+J newline; while working,
  Enter steers, Ctrl+X→Enter queues. `@file` attaches files (with `#start-end` line ranges).
  `!cmd` shell mode. `/` slash commands (`/new /sessions /models /agents /undo /redo /editor
  /btw /mcps /highlights`). Ctrl+O recent, Ctrl+P palette, Ctrl+X leader key (N new session,
  L sessions list, U undo, R redo, M model, A agent, E editor, W close tab), Ctrl+X→M model,
  F2 cycle models, Shift+Tab cycle agents, Ctrl+Tab tabs.
- **Agents:** built-ins `build` (primary, default), `plan` (primary, no edits outside plan
  files), `general` (subagent research), `explore` (subagent read-only search). Custom agents:
  `.opencode/agents/<name>.md` (frontmatter: description, mode, model, permissions, steps,
  hidden, color) or JSONC `agents` map. Modes: `primary` / `subagent` / `all`. Subagents run
  in background child sessions; parent controls via `subagent` permission action.
- **Permissions:** rules in `opencode.jsonc` → `permissions: [{action, resource, effect}]`,
  effect ∈ allow|ask|deny, **last matching rule wins**, wildcards `*` `?`. Actions include
  `shell`, `edit`, `read`, `glob`, `grep`, `subagent`, `skill`, `webfetch`, `websearch`,
  `external_directory`, `<server>_<tool>` for MCP. Default base policy asks on `*.env` reads.
  Approvals: once / always (saves project-scoped patterns) / reject. Shell scanner best-effort.
- **Commands:** `.opencode/commands/<name>.md` → `/name`. `$ARGUMENTS`, `$1 $2` positions,
  `` !`shell` `` blocks inject command output, frontmatter: description, agent, model,
  subagent. JSONC `commands` map with `template`. Project overrides global.
- **Rules:** `AGENTS.md` at project root + global `~/.config/opencode/AGENTS.md`; nested
  discovery; `CLAUDE.md` fallback; `instructions` array in config (paths/globs/URLs).
- **Skills:** `.opencode/skills/<id>/SKILL.md` (+ scripts/references), frontmatter name +
  description; advertised by description, loaded via `skill` tool or `@skill-id`; global
  `~/.config/opencode/skills`; `skills` config array adds dirs/URL catalogs.
- **MCP:** `opencode mcp add <name> --url ...` (remote) or `-- command...` (local);
  `/mcps` to view/auth; OAuth by default for remote; config `mcp.servers.<name>`; tools named
  `<server>_<tool>`; permissions can deny `<server>_*`; Code Mode default.

## 5. Site Map & File Layout

```
opencode-tutorial/
├── index.html                  # Home: hero + quest map + how to use the site
├── PLAN.md / PROGRESS.md       # planning & tracking (this build)
├── cheatsheet.html             # quick-reference cards (printable!)
├── certificate.html            # printable graduation certificate (fun payoff)
├── chapters/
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
│   └── 13-final-boss.html
└── assets/
    ├── css/style.css           # design system (shared)
    ├── css/print.css           # print stylesheet (media="print")
    ├── js/app.js               # nav injection, theme, XP/progress, quiz engine
    ├── js/terminal.js          # fake-terminal demo engine
    ├── js/demos.js             # per-chapter terminal demo scripts (data)
    ├── js/quizzes.js           # per-chapter quiz banks (data)
    ├── js/content.js           # chapter metadata (titles, xp, order) — single source for nav
    └── img/                    # custom SVG diagrams + mascot
```

- Classic scripts only (no ES modules / fetch) so everything works over `file://`.
- Nav + HUD injected by `app.js` from `content.js` (one source of truth).
- Google Fonts via CDN with system fallbacks (works offline-ish).
- Target: modern Chrome/Edge/Firefox/Safari. Keep it light: SVGs ≲40 KB, web-sized PNGs,
  zero JS libraries, `font-display: swap`.

## 6. Chapter Outline (13 levels · 2000 XP total)

| # | Level | XP | Teaches | Project / Boss |
|---|-------|----|---------|----------------|
| 1 | Welcome to the Vibe Jungle 🌴 | 100 | What an AI coding agent is; vibe coding mindset (you = director); how the site works | Site tour quiz |
| 2 | First Boot 🚀 | 100 | Install, connect model, TUI tour (keys, @, !, /, tabs, undo) | First prompt → hello world |
| 3 | Prompt Fu 🗣️ | 100 | WHAT+WHERE+RULES formula, weak vs strong prompts, steering, iterating | Upgrade a weak prompt |
| 4 | Python Speedrun 🐍 | 150 | Python basics via OpenCode: vars, conditionals, loops, functions, lists | Text mining adventure (Minecraft-style) |
| 5 | Arcade Builder 🕹️ | 150 | Game loop, Pygame via OpenCode, iterate feature-by-feature | Snake, then reskin it |
| 6 | Save Points: Git 💾 | 150 | git init/add/commit/log/diff/branch, GitHub = cloud saves; OpenCode runs git | Version your games + branch |
| 7 | Agent Squad 🤖 | 150 | build/plan/general/explore, subagents, custom agent files | Build a custom "Game Designer" agent |
| 8 | Safety Mode 🛡️ | 150 | Permissions rules (allow/ask/deny), approvals, .env protection | Write your own permission config |
| 9 | Make It Yours 🎨 | 150 | AGENTS.md, custom commands ($ARGUMENTS, shell blocks), skills | /snake command + skill + AGENTS.md |
| 10 | MCP Superpowers 🔌 | 150 | What MCP is, add servers, /mcps, tool naming, MCP permissions | Add context7 + use it |
| 11 | Mod Lab 🧪 | 150 | Scripting & modding: power-ups, proc-gen, automation scripts | Power-up pack + level generator |
| 12 | Pro Workflow 🏆 | 200 | Plan→build→test→commit loop, debugging with AI, pitfalls, context care | Debug-a-breakout exercise |
| 13 | FINAL BOSS 👑 | 300 | Everything combined | Capstone: "ARCADE BOX" game collection |

### 6.1 Chapter content template (every chapter follows this)

1. **Hook** — 2–3 sentences: a story, joke or question. No boring preamble.
2. **Quests** — 3–6 sections; each = concept in plain words → example (code/prompt) → why it matters.
3. **Do something** — ≥1 terminal demo or challenge box per chapter.
4. **Callout balance** — ≥1 tip, ≥1 joke; warnings only where real pitfalls exist.
5. **Boss quiz** — 4–6 questions (`quizzes.js`), pass ≥70%, explanation always shown.
6. **Wrap** — XP earned, one-line recap, teaser for the next level.

Figure placeholder contract (Phase 5 fills these):
`<figure class="dgm" data-fig="name"><div class="dgm-slot">🎨 name</div><figcaption>caption</figcaption></figure>`

### 6.2 Progression rules

- **No hard locks** — all chapters open from the start (kids explore freely); sidebar
  stars show completion.
- XP is earned **once** per chapter (re-taking a quiz never re-awards).
- Certificate unlocks at 2000 XP (all 13 levels done).
- After 3 wrong attempts on a question, reveal the answer and allow retry.

## 7. Design System — "Arcade Academy"

Distinctive direction per the frontend-design skill: **retro-arcade HUD meets modern
clean layout**. Not a generic AI page: pixel-font accents only (short strings), chunky
rounded panels, neon-on-deep-space palette, HUD chrome (XP bar, level badge), quest-map
navigation. One memorable element (the HUD + mascot); everything else quiet and legible.

### Palette (CSS custom properties, dark + light)

| Token | Dark | Light | Use |
|-------|------|-------|-----|
| --bg | #0a0d1f | #f2f4ff | page background |
| --bg2 | #101532 | #e7ebff | alt bands |
| --panel | #151b3a | #ffffff | cards |
| --ink | #f0f3ff | #151a38 | text |
| --muted | #a9b2dd | #4c5480 | secondary text |
| --line | #2a3268 | #c8d1f7 | borders |
| --cyan | #2ee6ff | #0794b5 | primary accent |
| --magenta | #ff5ad1 | #cc2f9e | secondary accent |
| --lime | #a8ff5e | #4f9b18 | success/XP |
| --amber | #ffc14d | #b57900 | highlights |
| --coral | #ff6b6b | #d84343 | danger/errors |
| --violet | #9d7bff | #6d4fd9 | tertiary |

### Type

- Display/accents: **Press Start 2P** (pixel font — ONLY level numbers, badges, tiny
  headings; unreadable in long text).
- Body: **Nunito** 400/700/800/900 (rounded, friendly, legible for kids).
- Code: **JetBrains Mono** 400/700.
- Scale: 1.25 ratio; body 17px, line-height 1.65; content column ≤ 72ch.

### Layout

- Fixed top **HUD bar**: logo ⚡, XP bar + level badge, theme toggle (dark/light/system),
  menu button on mobile.
- Left **sidebar quest map** on desktop (chapter list with lock/star states); drawer on mobile.
- Chapter page = "level page": big level header (number, title, XP reward, est. time),
  sections as "quests", checkpoints as "boss" quiz blocks, prev/next footer.
- Content left-aligned, generous spacing, callout boxes for jokes/tips/warnings.

### Components

level-header · quest-section · callout (tip/joke/warn/boss) · code-block (with copy btn)
· terminal-demo · challenge-box · quiz · xp-toast · achievement-badge · figure/diagram
· card-grid · prev-next-nav · footer.

### Motion rules

Purposeful only, all behind `prefers-reduced-motion: no-preference` guards:
typewriter terminal prompts · terminal "thinking" shimmer · XP bar fill · quiz shake on
wrong / confetti burst on pass · badge pop + toast slide · level-up golden flash ·
hero: floating VOLT + drifting pixel particles + bolt glow-pulse · drawer slide ·
card/button hover micro-lifts · ONE orchestrated hero entrance on load (scroll-reveal
used sparingly — never on every section, per frontend-design skill).

## 8. Interactivity Spec

- **XP & levels** (localStorage): each chapter awards XP when its boss quiz is passed
  (or "mark complete" fallback). Titles: 0 Newbie → 200 Prompt Rookie → 500 Script Scout →
  900 Bug Slayer → 1300 Code Knight → 1700 Code Wizard → 2000 **Vibe Lord 👑**.
  Toast + sound-free confetti on level-up. Sidebar shows earned stars.
- **Quiz engine** (`app.js`): per-chapter question bank in `quizzes.js`; multiple choice,
  instant feedback with explanations, 3 attempts, pass ≥ 70% awards XP. Print version
  shows questions + answer key.
- **Terminal demos** (`terminal.js`): scripted fake OpenCode sessions — typed user prompts,
  "thinking" shimmer, fake tool calls / file diffs, output lines. Controls: ▶ play, ⏸,
  step forward/back, replay. Data-driven from JS arrays. One special demo: permission
  approval dialog simulation (allow once / always / reject) in chapter 8.
- **Challenge boxes**: copy-to-clipboard buttons on prompts/code; checkbox tasks persisted
  in localStorage ("I tried it!").
- **Theme toggle**: persisted; respects `prefers-color-scheme` initially.
- **Print button** (🖨️ in HUD) on every page → `window.print()`; print.css does the rest.
- **Reset progress** button in sidebar footer (with confirm dialog).

## 9. Visual Asset Plan (custom SVGs — no stock, no ASCII)

| File | Where | What |
|------|-------|------|
| vibe-bot.svg (+2 poses) | header, hero, toasts | original chunky blocky robot mascot "VOLT" (cyan visor, antenna) — NOT a Minecraft copy |
| quest-map.svg | index | game-style world map, 13 level nodes on a path, stars for completion |
| vibe-loop.svg | ch3 | Dream it → Ask it → Review it → Run it → Fix it → repeat |
| game-loop.svg | ch5 | input → update → draw loop |
| git-timeline.svg | ch6 | commit chain, branch fork, merge |
| agent-squad.svg | ch7 | build/plan primaries + general/explore subagents |
| permission-flow.svg | ch8 | command → rules (last match wins) → allow/ask/deny |
| customization-stack.svg | ch9 | AGENTS.md / commands / skills layers |
| mcp-usb.svg | ch10 | "USB ports for your AI brain" metaphor |
| workflow-pipeline.svg | ch12 | plan→build→test→commit→iterate |
| certificate.svg/frame | certificate.html | printable graduation certificate |

Diagrams and art use two verified pipelines:

**Inkscape MCP (headless — verified path here, Inkscape 1.4.4):** rich illustrations —
VOLT mascot, quest map, hero art, certificate frame, decorative sprites. Procedural build
loop per the inkscape skill: primitives with stable ids → align/distribute/booleans →
gradient/restyle → `render_preview` and LOOK at the raster → `svg_audit` → export →
copy into `assets/img/`. Pitfalls respected: never `feDropShadow` (broken in 1.4);
filters need `inkscape:auto-region="false"`.

**Inline SVG with CSS variables:** small functional flow diagrams that must adapt to
dark/light themes with crisp text (vibe-loop, game-loop, git-timeline, agent-squad,
permission-flow, mcp-usb, workflow-pipeline) — theme-adaptive, zero extra requests,
CSS can animate parts. The inkscape workflow resource sanctions hand-authored SVG for
single-shot simple graphics.

**Blender MCP (headless):** 3D accent art for the gaming vibe — stylized Cycles stills
(hero art: floating coins / potion / arcade cabinet, transparent PNG) into `assets/img/`.
Per the blender skill: primitives/blockout → materials → lights → camera → stills and
GLB export only (no video-sequence rendering here). Stretch goal: one keyframed animation
exported as GLB, embedded via `<model-viewer>` for the gaming chapter's "3D assets in
games" moment — only if the component can be vendored offline; else CSS-3D flip-card
fallback.

### Visual Style Bible (every asset obeys this — per ai-art-direction skill)

- **Palette frozen** to site tokens: deep-navy base, neon cyan/magenta/lime/amber accents.
- **Shape language**: chunky + rounded (round = friendly); readable silhouettes; no thin fragile lines.
- **Light**: one key-light direction + neon rim glow; clear value structure (no flat mid-gray).
- **Composition**: one focal point per asset, generous negative space; check at real display size.
- **Critique loop**: render → LOOK at the PNG → score rubric (brief fit, hierarchy,
  value/light, color, craft) → fix top failure → re-render. Never ship an unviewed asset.
- **No AI-image generation in this build** (ai-image-studio MCP not connected); the
  direction skill still governs Blender/Inkscape aesthetics.

Blender operational rules (from blender skill): CYCLES only — headless EEVEE crashes
(KI-016); sRGB→linear conversion for `base_color`/`world.color`; `apply_transform` after
non-uniform scale; validate→fix→revalidate; first renders 400px/16 samples, denoise for
finals; all paths inside toolkit `workspace/` (renders → `workspace/renders`, exports →
`workspace/assets/exports`), then copy finals into project `assets/img/`; run
`blender_capabilities` before the first scene.

All artwork carries `role="img"` + `aria-label` (or `<title>/<desc>`) for accessibility.
Tool chosen per asset — owner guidance: "suggesting, not forcing."

## 10. Print CSS Spec (`assets/css/print.css`, `media="print"`)

- Hide: HUD, sidebar, toggles, buttons, toasts, animations, nav arrows.
- Show: content full-width, white bg, black ink, accents → dark grays (ink-safe).
- Code blocks: light gray bg + border, no overflow clipping; `pre` wraps.
- Page breaks: `break-before: page` per chapter section; avoid breaking inside
  code blocks, quiz cards, diagrams (`break-inside: avoid`).
- Quizzes print with **answer key** at the end of each chapter.
- Terminal demos print as static transcripts (JS hides playback chrome via print CSS).
- Links: show URL after text (`a[href^="http"]::after`).
- `@page { margin: 18mm; }` + footer via `@page` not possible in all browsers → use a
  print-only footer line with chapter title. Certificate prints edge-to-edge friendly.

## 11. Build Phases (step by step — content and visuals in separate passes)

Owner guidance (2026-12-11): plan step by step; write content first with figure
placeholders; add visuals in a later dedicated pass. Do not mix the two.

- **Phase 0** — Docs: PLAN.md + PROGRESS.md ✅
- **Phase 1** — Engine/scaffold (no page content): `content.js` ✅ · `style.css` (4 chunks)
  · `app.js` (nav/theme/XP/quiz) · `terminal.js` (demo engine) · `demos.js` + `quizzes.js` (data)
- **Phase 2** — `index.html` content: hero, quest-map slot, how-to-use, CTA, **Grown-ups
  Corner** (parents: what OpenCode is, model/provider setup + cost notes, safety summary,
  how to print). Figures = placeholders.
- **Phase 3** — All chapter content, sub-batches: 3a ch1–3 · 3b ch4–6 · 3c ch7–10 · 3d ch11–13.
  Every figure is a `<figure class="dgm" data-fig="name">` placeholder for now.
- **Phase 4** — `cheatsheet.html` (incl. **Kid Dictionary** glossary: terminal, shell, CLI,
  TUI, prompt, agent, repo, commit, branch, MCP, config, …) + `certificate.html` content.
- **Phase 5** — Visuals pass: Inkscape-headless art (mascot, quest map, certificate frame,
  sprites) + Blender 3D stills (hero/decor; optional animated GLB) + inline-SVG flow
  diagrams — all per the §9 Visual Style Bible; fill every `data-fig` placeholder
  (`grep -rn data-fig` must return zero open slots); verify each asset with render_preview /
  screenshot + critique rubric before wiring it in. Tool chosen per asset (no dogma).
- **Phase 6** — `print.css` polish + certificate print check.
- **Phase 7** — QA: link check, screenshots, print preview, reduced-motion + keyboard,
  fact re-verification, PROGRESS.md closeout.

## 12. File-Writing Strategy

- Every HTML/CSS/JS file written in **2–4 appended chunks** (write first chunk, then
  `cat >> file <<'EOF'` heredocs) — never one giant write.
- After each file: sanity check (`wc -c`, grep for unclosed tags/braces).
- Update PROGRESS.md checklist after each phase.

## 13. Prior Artifacts

`.part1.html` / `.part2.html` (earlier partial attempt) were **deleted on 2026-12-11 by
owner decision**. This build is 100% fresh — no reuse, no harvesting, no archive.

## 14. QA Checklist (Phase 7)

- [ ] All internal links resolve (scripted check)
- [ ] Every chapter: renders, quiz works, XP persists, prev/next correct
- [ ] Dark + light themes legible on every component; text/accent contrast ≥ 4.5:1
- [ ] `prefers-reduced-motion` respected
- [ ] Keyboard focus visible; quiz operable by keyboard
- [ ] Print preview: no clipped code, answer keys present, page breaks sane
- [ ] Works over `file://` with no console errors
- [ ] Facts match opencode.ai/docs (v2) — re-verify any command/config shown
