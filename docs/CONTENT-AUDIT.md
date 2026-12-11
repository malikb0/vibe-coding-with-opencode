# Content Audit — Vibe Coder Academy

> **Historical audit (pre-redesign, v2 assumptions).** Current state: `HANDOFF.md` + `docs/CURRICULUM-MAP.md`. Some permission/V2 claims below are outdated.

**Auditor:** independent third-party content review
**Date/time of audit:** 2026-12-11, ~18:43 PKT
**Scope:** `index.html`, `cheatsheet.html`, all chapter pages, `assets/js/{content,quizzes,demos,terminal,app}.js`, `assets/css/{style,print}.css`. Reference: official OpenCode v2 docs (URLs cited per finding).
**Audience assumed:** kids ~10–14 plus parents/mentors; playful game framing ("levels", XP, boss quizzes).
**Rule followed:** no edits to chapters/index/CSS/JS; this is the only file created.

> **Live-state caveat (important).** The repo was being edited *during* this audit. Between reads, `certificate.html` was deleted and `content.js` / `index.html` / `chapters/13-final-boss.html` were changed to describe **16 levels / 2,650 XP**, adding metadata cards for Levels 14–16. Those three chapter files **do not exist yet**, and `quizzes.js` still has banks only for `l01`–`l12`. All findings below reflect the tree at the timestamp above. Re-run the link check after the concurrent edits stop.

---

## 1. Executive summary

- **Not publishable as-is.** There are 8 hard internal 404s (Levels 14–16 referenced from `index.html` and `ch13`), and the JS sidebar (`app.js:173–180`) auto-generates links to all 16 levels on **every page**, so the 404s are site-wide, not just on two pages. This is almost certainly transient (someone is mid-implementation), but it is the first blocker.
- **Two high-impact factual errors**, both in the safety story:
  1. The site says OpenCode "asks before it edits files or runs commands" **by default**. The v2 docs say the opposite: every agent starts with `allow *`, with only `.env` reads set to `ask`. A kids' safety chapter that inverts the default is the most serious content defect on the site.
  2. The only install path is a Unix `curl … | bash` (plus npm/Homebrew). The docs ship **Windows standalone binaries and a desktop app, and explicitly say Windows package managers are not supported**. A large share of the 10–14 audience is on Windows; they fail at Level 2 step 1.
- **One unfulfilled deliverable claim:** Level 1 promises "Your own website … (Levels 9–12)." No chapter builds or deploys a website. The new Levels 14–16 are code craft / project management / cost, not web publishing.
- **The owner's four asked-for topics are partly scaffolded but not written:** "coding-skills secrets" (only scattered in ch8), "project management" (Level 15 metadata only), "handling resources" (same), "real models/API/model-selection" (Level 16 metadata only; currently one sentence in ch2 + a cheatsheet card).
- **What is genuinely solid:** the kid voice is consistent and age-appropriate; the prompt formula (WHAT+WHERE+RULES), game-loop, git-as-save-points, permissions-as-gates, AGENTS.md/commands/skills, MCP, and the pro loop are each accurate against the v2 docs. The TUI keybind cheatsheet is accurate. Do **not** rewrite those; fix the specific defects below.
- **Publishing readiness:** no `.nojekyll`, no `404.html`, no `LICENSE`, no `.gitignore` at repo root, even though `docs/PUBLISHING.md` says they ship. No OG/Twitter/canonical/sitemap/robots. No analytics (good for a kids' site), but Google Fonts is a third-party request. Relative links are correct and GitHub-Pages-safe; no absolute paths or `file://` assumptions were found.

---

## 2. Ground truth and method

- Facts were checked against the official docs, not memory. Key pages used:
  - Install: <https://opencode.ai/docs>
  - Agents: <https://opencode.ai/docs/agents/>
  - Permissions: <https://opencode.ai/docs/permissions/>
  - Providers: <https://opencode.ai/docs/providers/>
  - Models: <https://opencode.ai/docs/models/>
  - Config: <https://opencode.ai/docs/config/>
  - Commands: <https://opencode.ai/docs/commands/>
  - TUI: <https://opencode.ai/docs/tui/>
  - Snapshots/undo: <https://opencode.ai/docs/snapshots/>
  - MCP: <https://opencode.ai/docs/mcp-servers/>
  - Skills: <https://opencode.ai/docs/skills/>
  - Instructions/AGENTS.md: <https://opencode.ai/docs/instructions/>
  - Compaction: <https://opencode.ai/docs/compaction/>
  - CLI commands (upgrade/auth/stats): <https://opencode.ai/docs/cli/commands/>
- **Version pinned to V1.** The tutorial targets **OpenCode 1.18.35** (the 1.x line). Its install commands now point at the OpenCode 1 docs (`https://dev.opencode.ai/v1/docs/`); the live `https://opencode.ai/docs` serves OpenCode 2, whose install methods differ. Test the permission default on the pinned build.

---

## 3. Severity-ranked findings

Severity: **Blocker** (site broken / unsafe to publish) · **High** (misleads the audience or fails a core step) · **Medium** (inaccuracy or missing required topic) · **Low** (polish / consistency).

| ID | Sev | Location | Finding | Fix | Source |
|---|---|---|---|---|---|
| F01 | **Blocker** | `index.html:186,192,198`; `chapters/13-final-boss.html:160,166,172,179,186`; `assets/js/content.js:38–43`; generated sidebar `assets/js/app.js:173–180` | Levels 14–16 are referenced (cards, buttons, sidebar on every page) but `chapters/14-code-confidence.html`, `15-mission-control.html`, `16-ai-on-a-budget.html` do not exist. Static link check: **8 broken refs**; plus 3 sidebar links per page at runtime. | Create the three chapters and quiz banks, or remove the cards/buttons and the `l14–l16` entries until written. | Internal |
| F02 | **High** | `chapters/01-welcome-to-vibe-coding.html:58`; `chapters/02-first-boot.html:172`; `chapters/08-safety-mode.html:80,83`; `index.html:236,244` | **Default permission model is inverted.** Site: "by default OpenCode asks before it edits files or runs commands"; "ask … the default for risky stuff"; "but only with permission." Docs: every agent starts `{action:"*", resource:"*", effect:"allow"}`; only `*.env`/`*.env.*` reads are `ask` (and `*.env.example` allow). Edits and shell commands run **without prompting** until you add rules. | Rewrite the default as: "Out of the box, OpenCode is allowed to edit and run commands; it only asks before reading `.env` files. To make it ask, add `permissions` rules." Then teach `shell * → ask` as the first safety upgrade. Re-test against 1.18.35. | <https://opencode.ai/docs/permissions/#defaults> |
| F03 | **High** | `chapters/02-first-boot.html:37–43` | **Windows install path missing.** Only `curl … \| bash` (plus npm/Homebrew/binary) is shown. Docs: Windows uses standalone CLI binary or Desktop; "Windows package managers are not supported." Kids on Windows cannot follow Level 2. | Split Quest 1 by OS: macOS/Linux (curl), Windows (standalone `.zip`/Desktop), then npm/Homebrew as alternatives. Add "restart the terminal" and `opencode upgrade`. | <https://opencode.ai/docs> (Intro install tabs + standalone binaries) |
| F04 | **High** | `chapters/01-welcome-to-vibe-coding.html:85–86` | "🌐 Your own website … (Levels 9–12.)" No chapter builds or deploys a website; Levels 9–12 are AGENTS.md, MCP, modding, workflow. | Delete the card, or retarget it to "publish your Arcade Box / project (Level 17 or a Ship It section)" and update the range. | Internal (chapter inventory) |
| F05 | **Medium** | `chapters/08-safety-mode.html:110` | Framing implies files outside the project are gated. Docs: `external_directory` has **no default rule**, so external reads/edits proceed **without a prompt**; you must add `external_directory → ask/deny`. | State the default plainly, then show the rule to add. | <https://opencode.ai/docs/permissions/#directories> |
| F06 | **Medium** | `index.html:147`; `assets/js/content.js:25` | Agent Squad summary says "**Build, Plan, Explore** — meet the crew." Omits **General** (the second built-in subagent) and flattens the primary/subagent split by listing Explore beside the two primaries. Chapter body (`07:65–103`) is correct. | Use the corrected blurb in §7. | <https://opencode.ai/docs/agents/#built-ins> |
| F07 | **Medium** | `chapters/02-first-boot.html:195`; `03-prompt-fu.html:137–139`; `11-mod-lab.html:185` | Undo is presented as a general "rewind the AI's changes." Docs: snapshots **require a Git repository**; outside Git, `/undo` rolls back conversation but **cannot restore files**, and it never reverses shell side effects (network, DB, processes, ignored/outside-dir files). | Add one sentence: "Undo restores files only inside a Git repo; commit first for real safety." Point to Git (Level 6) as the reliable backup. | <https://opencode.ai/docs/snapshots/#scope> |
| F08 | **Medium** | whole site | Required topics still uncovered after 14–16 are written: install **upgrade**, first-run **auth** in detail, **API-key storage/`.gitignore`**, **config/providers** file, **sessions resume/continue**, **sharing**, **deployment/GitHub**, **accessibility**, **licensing/privacy**. See §6 for the full matrix. | Finish 14–16 (specs in §8) and add the targeted sections/levels listed there. | Multiple docs |
| F09 | **Low** | `chapters/03-prompt-fu.html:37–73` vs `75–80` | The vibe-loop diagram has **five** nodes (Dream/Ask/Review/Run/Fix); the text and caption describe **four** (Describe/Review/Test/Repeat). | Make the SVG four nodes, or change the list to five matching labels. | Internal |
| F10 | **Low** | `chapters/08-safety-mode.html:147` | Says actions include "**search**"; the v2 action names are `glob` and `grep` (plus `read`, `edit`, `shell`, `subagent`, `skill`, `webfetch`, `websearch`, `external_directory`, MCP tool names). | Replace "search" with "`glob`/`grep`". | <https://opencode.ai/docs/permissions/#actions> |
| F11 | **Low** | `02`, `07`, `08`, `10`, `12` | Every visual is a hand-drawn SVG. A text description of a TUI, agent picker, permission dialog, `/mcps`, and a diff is harder for 10–14s than a real screenshot. | Add annotated screenshots (see §5). | — |
| F12 | **Low** | `chapters/06-save-points-git.html:150` | Says GitHub is "coming lightly in Level 12," but `ch12` contains no GitHub step (only local `git add/commit/diff`). | Either add push/remote/GitHub to ch12 or change the promise. | <https://opencode.ai/docs/cli/commands/> |
| F13 | **Low** | `index.html:33`; `chapters/01…:54,73` | "**0 setup** to start" is misleading (install + provider + model are required); "OpenCode v2" has no pinned version; "2650 XP" lacks the comma used elsewhere ("2,650"). | Reword to "no account to browse"; add a version/date line; normalise number formatting. | Internal |
| F14 | **Pub** | all pages | No `og:*`, `twitter:*`, canonical URLs, `sitemap.xml`, or `robots.txt` (grep found none). Titles/descriptions exist and are unique. | Add social/canonical meta and a generated sitemap; decide on indexing. | — |
| F15 | **Pub** | repo root | `.nojekyll`, `404.html`, `LICENSE`, `.gitignore` are **absent**, yet `docs/PUBLISHING.md` says a `.gitignore`, `.nojekyll`, `404.html`, and `LICENSE` ship. Docs and repo disagree. | Create the files (or correct the doc). A project-site 404 must live at the repo root. | Internal |
| F16 | **Pub** | all pages; `assets/img/vca-hero.png` | Three Google Font families loaded per page from `fonts.googleapis.com`; hero PNG is **548 KB**. Offline/classroom and slow connections suffer; third-party font requests also have privacy implications for a kids' site. | Self-host/subset fonts (or use system stacks); export hero as WebP/AVIF with `srcset`; keep `width`/`height`. | — |
| F17 | **Pub** | `assets/js/app.js:202–218`; `style.css:125` | Focus-visible and reduced-motion are handled, but there is **no skip link**, the drawer button lacks `aria-expanded`, and the active sidebar item has no `aria-current`. | Add a skip link, `aria-expanded`/`aria-controls`, and `aria-current="page"`. | — |
| F18 | **Pub** | footer / repo | No `LICENSE`, no privacy note, no "not affiliated with OpenCode/Anomaly" disclaimer, despite using the OpenCode name throughout. | Add a license (split code vs prose if desired), a kid-friendly privacy note (localStorage only; no analytics), and an attribution/trademark disclaimer. | — |

---

## 4. Fact-check: specific claims vs docs

| Claim on site | Verdict | Correction / source |
|---|---|---|
| Install (after fix): `curl -fsSL https://opencode.ai/install \| bash`; npm `npm install -g opencode-ai`; Homebrew `brew install anomalyco/tap/opencode` (`02:40–48`) | **Correct for V1** | Matches the OpenCode 1 docs. Added Windows paths (WSL, Chocolatey, Scoop, npm, Releases) and `opencode upgrade`. <https://dev.opencode.ai/v1/docs/> · <https://dev.opencode.ai/v1/docs/cli/> |
| "By default … asks before it edits files or runs commands" (`02:172`, `08:80–83`, `index:236,244`) | **Wrong** | Default is allow-all except `.env` reads. <https://opencode.ai/docs/permissions/#defaults> |
| `.env` reads are asked by default (`08:83,123`) | **Correct** | `*.env` and `*.env.*` are `ask`; `*.env.example` is `allow`. <https://opencode.ai/docs/permissions/#defaults> |
| Permissions: `allow`/`ask`/`deny`; last match wins; `*`/`?` wildcards; `*.env` example (`08:79–81,136–147`) | **Correct** | Matches v2 schema exactly (top-level `permissions`, `action`/`resource`/`effect`). <https://opencode.ai/docs/permissions/> |
| "outside my project … `external_directory` exists so you can control it" (`08:110`) | **Half-true** | The action exists, but the **default permits** external access; you must add a rule. <https://opencode.ai/docs/permissions/#directories> |
| Agents: build/plan primaries; general/explore subagents; modes `primary|subagent|all`; custom `.opencode/agents/<name>.md`; Shift+Tab / `/agents` / Ctrl+X A (`07:65–103,131–145`) | **Correct** | Also hidden `compaction`/`title`/`summary`; custom agent mode defaults to `primary` if omitted. <https://opencode.ai/docs/agents/#built-ins> |
| Index: "Build, Plan, Explore — meet the crew" (`index:147`, `content.js:25`) | **Incomplete** | Four visible built-ins; two primaries + two subagents. See §7. |
| `/connect` then `/models` to set up a provider (`02:80`) | **Correct** | Also `opencode auth login <provider>` / `--method key`; plans (ChatGPT/Claude/Go) and API keys both supported. <https://opencode.ai/docs/providers/#setup> · <https://opencode.ai/docs/cli/commands/#auth> |
| Models are `provider/model`; `/models` switches; F2 cycles (`02:80`, `cheatsheet:66,77`) | **Correct** | Also `#variant` (e.g. `your-provider/your-model#high`) and local providers like Ollama, LM Studio, or vLLM. <https://dev.opencode.ai/v1/docs/> |
| `@file` and `@file#10-30` attach files/lines (`02:77`, `cheatsheet:63`) | **Correct** | <https://opencode.ai/docs/tui/> |
| `!command` shell mode; `/` commands; Ctrl+X leader; Enter steers; Ctrl+X Enter queues (`02:76–78`, `cheatsheet:62–68`) | **Correct** | Verified against the TUI doc, including F2, Ctrl+Tab, Ctrl+O, Ctrl+P, Ctrl+X N/L/U/R/M/A/E/W. <https://opencode.ai/docs/tui/> |
| `/undo`, `/redo`, Ctrl+X U/R (`03:137–139`, `cheatsheet:78`) | **Correct command**, **incomplete scope** | Requires Git for file restore; staged rollback returned to composer. <https://opencode.ai/docs/snapshots/> |
| Git: commit = snapshot + message; `git status/diff/restore` (`06`) | **Correct** | Good kid metaphor and commands. |
| `AGENTS.md` project + global `~/.config/opencode/AGENTS.md`; nested; CLAUDE.md fallback; `instructions` list (`09:72–99`) | **Correct** | <https://opencode.ai/docs/instructions/> |
| Custom commands `.opencode/commands/*.md`, `$ARGUMENTS`, `$1`, `!` backtick shell, project-over-global (`09:108–122`) | **Correct** | <https://opencode.ai/docs/commands/> |
| Skills `.opencode/skills/<id>/SKILL.md`, description advertised, `@skill-id` load (`09:132–147`) | **Correct** | <https://opencode.ai/docs/skills/> |
| MCP: `opencode mcp add <name> --url`, local `-- command`, `mcp.servers`, `/mcps`, OAuth, `<server>_<tool>`, `<server>_*` deny (`10`) | **Mostly correct** | Add: docs use `mcp: { servers: … }`; server names are normalised (`context 7` → `context_7`); `--global` and `opencode mcp list` exist. <https://opencode.ai/docs/mcp-servers/> |
| "The plan agent … doesn't edit outside plan files" (`07:69`, `11:157`, `12:98`) | **Correct** | Plan denies edits except `~/.opencode/plan`. <https://opencode.ai/docs/permissions/#defaults> |
| `opencode.jsonc` permission example (`08:136–146`) | **Correct shape** | Valid v2 `permissions` array. |

---

## 5. Per-chapter review

Format: **Correct** · **Fix** · **Missing** · **Screenshot**.

### Level 1 — Welcome to the Vibe Jungle (`01`, 8 min)
- **Correct:** vibe-coding framing; three ground rules; secrets warning; "v2" explanation (though no pinned version); no-lock campaign.
- **Fix:** `58` says commands are run "with permission first" (default is allow) — reword; `85–86` promises a website in Levels 9–12 that is never built; `54` "v2" should carry the actual version/date.
- **Missing:** one sentence on what a model/provider is (currently only "terminal + AI"), so Level 2's `/connect` isn't a surprise; an explicit "AI can be wrong — that's why we review" is present but could name a concrete failure (hallucinated package) in kid terms.
- **Screenshot:** none needed.

### Level 2 — First Boot (`02`, 15 min)
- **Correct:** TUI tour, Enter/Shift+Enter, `/`, `@`, `!`, `/connect`, `/models`, "command not found" → restart terminal, wrong-folder → `cd`, permission dialog choices.
- **Fix:** **install is Unix-only** (`37–43`); **default permissions claim is wrong** (`172`); `/connect` gets one line and no key-safety; `195` overpromises undo.
- **Missing:** Windows path; `opencode upgrade`; what "provider/model" means; a first-run checklist (install → restart → `opencode` → `/connect` → `/models` → prompt); "don't paste keys into prompts" is only in the index, not here.
- **Screenshot:** the real TUI immediately after `opencode` (prompt composer, model/agent footer, key hints) would replace a lot of prose.

### Level 3 — Prompt Fu (`03`, 12 min)
- **Correct:** WHAT+WHERE+RULES; weak vs strong; one-change-at-a-time; undo/redo; "one clear ask".
- **Fix:** the vibe-loop **diagram has five nodes, text has four** (`37–73` vs `75–80`).
- **Missing:** a strong example that includes **context** (`@file`) so the formula connects to the TUI; a note that "strong" ≠ "long".
- **Screenshot:** a weak vs strong prompt side by side in the real TUI (optional).

### Level 4 — Python Speedrun (`04`, 25 min)
- **Correct:** variables, lists/dicts, 0-indexing, if/else, loops, functions, bottom-line traceback, 3-ask build; the "explain like I'm 13" habit.
- **Fix:** nothing materially wrong. The traceback sample is good.
- **Missing:** a one-line distinction between a syntax error and a logic error (the guessing-game demo shows a logic bug); no mention of running the file (`python file.py`) until the demo.
- **Screenshot:** a real traceback pane + the fixed run would help.

### Level 5 — Arcade Builder (`05`, 30 min)
- **Correct:** INPUT→UPDATE→DRAW, ~60 fps simplification, difficulty ladder, rules-not-code, test 10 rounds, ship = name/run/show.
- **Fix:** none material. "60 FPS" is an approximation, acceptable for the age.
- **Missing:** a note that Python's `input()`/terminal games don't literally hit 60 fps — kids may try to reconcile the diagram with a text game. One sentence is enough.
- **Screenshot:** a real terminal running the paddle game (optional).

### Level 6 — Save Points: Git (`06`, 20 min)
- **Correct:** commit = snapshot + diary note; save early/often; `git status/diff/restore`; secrets/huge files; OpenCode can run git.
- **Fix:** `150` promises GitHub "lightly in Level 12," but ch12 has no GitHub; `141` "OpenCode can investigate for you" is fine.
- **Missing:** `git init` (the chapter assumes a repo exists), `.gitignore` (critical for secrets/large files), and a one-line "commits are local; GitHub is a separate step."
- **Screenshot:** a real `git diff` with +/− lines.

### Level 7 — Agent Squad (`07`, 18 min)
- **Correct:** build/plan primaries, explore/general subagents, read-only scout, mode semantics, Shift+Tab/`/agents`/Ctrl+X A, custom agent file with `description`/`mode`/`model`/permissions/color, scout-before-build.
- **Fix:** the **index card/content blurb** is incomplete (F06). The body passes. Consider adding hidden maintenance agents (`compaction`, `title`, `summary`) as a one-line "crew you never see."
- **Missing:** the **cost/context** of subagents (they run in fresh child sessions and consume tokens) — the owner explicitly wants this; put it here or in Level 16.
- **Screenshot:** the real agent picker (Shift+Tab) and a subagent report.

### Level 8 — Safety Mode (`08`, 18 min)
- **Correct:** allow/ask/deny, last-match-wins, wildcards, `.env` ask default, allow-once/always/reject, "deny what you don't understand," "always" saves a project pattern, config example, secrets/rotate.
- **Fix:** **default is not "ask"** (`80,83`); **`external_directory` default is allow** (`110`); "search" should be `glob`/`grep` (`147`).
- **Missing:** **coding-skills secrets** in practice: `.env` + `.gitignore`, `{env:NAME}` in config, `opencode auth` credential store, why a committed key is leaked forever, scanning a repo before publishing. This is the owner's "coding-skills secrets" ask and belongs here + Level 16.
- **Screenshot:** the real permission dialog with the three buttons, and a diff preview.

### Level 9 — Make It Yours (`09`, 20 min)
- **Correct:** AGENTS.md, project/global/nested/`instructions`, CLAUDE.md fallback, custom commands with `$ARGUMENTS`/`$1` and `!` shell blocks, skills with description/`@skill-id`, "start with 3 rules."
- **Fix:** none material. Global `AGENTS.md` path is correct.
- **Missing:** a warning that global rules apply to *every* project (present) and a note that command shell blocks run **outside** the agent permission flow (docs warn this) — relevant to the safety theme.
- **Screenshot:** an AGENTS.md being read/followed (optional).

### Level 10 — MCP Superpowers (`10`, 18 min)
- **Correct:** MCP = standard, `mcp add` remote/local, `mcp.servers`, `/mcps`, OAuth default, tool naming, `<server>_*` deny, trust rule.
- **Fix:** add name normalisation; prefer `mcp: { servers: … }` wording; mention `--global` and `opencode mcp list`.
- **Missing:** MCP **context cost** (tools consume context) — docs say "add only the servers you need"; one sentence ties into Level 16.
- **Screenshot:** `/mcps` with one connected server and sign-in state.

### Level 11 — Mod Lab (`11`, 25 min)
- **Correct:** modding = changing rules; power-ups as toggles/timers; procgen = rules + randomness; automation scripts; plan-agent scout; `@file`; test/tweak; git branch + undo safety.
- **Fix:** `185` overstates undo (F07); `157` calls `plan` a "primary agent" — correct — but the sentence "it's built to not make edits" could add "except plan files" for precision (body says this elsewhere).
- **Missing:** `!` shell mode is mentioned but not shown as a quick automation test loop.
- **Screenshot:** none essential.

### Level 12 — Pro Workflow (`12`, 22 min)
- **Correct:** plan→build→test→commit→iterate; plan-only prompt; small testable steps; test before commit; commit messages; crime-scene bug report with `@file`; `/new` and `/sessions`.
- **Fix:** no GitHub despite ch6's promise; "context" is explained only as a whiteboard — add the real terms (context window, tokens, compaction) or forward-reference Level 16.
- **Missing:** `.gitignore`, `git remote/push`, README, and a deploy step (see Level 17 proposal).
- **Screenshot:** a real diff + commit, and the `/undo` restored prompt.

### Level 13 — Final Boss: Arcade Box (`13`, 60 min)
- **Correct:** capstone roster, smallest-safe-version, menu shell, one-file-per-game, test the whole box, commit, show a human; "no quiz — the project is the boss" (manual completion works in `app.js:378–391`).
- **Fix:** `150` says "biggest single XP drop" (still true at 300), but the section mixes a "BOSS TIME" callout with "no quiz here" then renders `data-quiz="l13"` (manual panel) — tidy the label. Bonus-level cards (`160–186`) are the broken links (F01).
- **Missing:** a final "publish it" step (Level 17), and a note that the certificate page was removed (no dangling refs were found — good).
- **Screenshot:** the finished Arcade Box menu (optional).

### Cheatsheet (`cheatsheet.html`)
- **Correct:** prompt formula, TUI keys, slash commands, git basics, safety rules, dictionary. The keybind set matches the TUI docs (Enter steer, Ctrl+X Enter queue, F2, Ctrl+Tab, Ctrl+O/P, leader map). `/btw` and `/highlights` are real.
- **Fix:** `/connect` is listed but not **auth/key safety**; "TUI = Text User Interface" is acceptable but "terminal user interface" is the more common expansion; update for Levels 14–16.
- **Missing:** Windows install/upgrade line; model reference syntax (`provider/model#variant`); `opencode auth`, `opencode models`, `opencode stats --cost`; `.gitignore`.
- **Screenshot:** not needed (it is the printable artifact).

### Certificate (`certificate.html`) — removed
- **Status:** file deleted and removed from `content.js:pages`; no remaining `certificate` references were found. This matches `docs/PUBLISHING.md`. Check `print.css` for now-unused `#certView`/certificate rules and drop them opportunistically (not a blocker).

---

## 6. Gap matrix (requested topics)

Status: **Covered** · **Partial** · **Missing** · **Planned (metadata only)**.

| Topic | Status | Where / note |
|---|---|---|
| Installing | **Partial** | ch2; Unix-only, no Windows (F03) |
| Upgrading | **Missing** | No `opencode upgrade` (docs: `upgrade` alias `update`) |
| First-run auth / provider connect | **Partial** | ch2 one line (`/connect`, `/models`); no auth methods, plans, or CLI |
| API keys + secret safety | **Partial** | ch1/index/ch8 rules; no `.env`/`.gitignore`/`{env:}`/`opencode auth` mechanics |
| Model selection (free/paid/local) | **Planned** | Level 16 metadata; currently one line in ch2 + cheatsheet |
| Providers/config (`opencode.json`) | **Partial** | Permission example only; no model/provider config |
| TUI interface tour | **Partial** | ch2 text + SVG; no screenshot; keybinds accurate |
| Commands + slash commands | **Covered** | ch2, ch9, cheatsheet |
| `@file` references | **Covered** | ch2/4/12 |
| Shell mode | **Covered** | ch2/11 (`!`) |
| Sessions / continue / undo / redo | **Partial** | `/new`, `/sessions`, `/undo`, `/redo`; no CLI `--continue`/`session export` |
| Sharing | **Missing** | No coverage; no v2 `/docs/share` page found (404) — verify in the installed build before documenting a command |
| Permissions | **Covered** (with F02/F05 fixes) | ch8 |
| AGENTS.md / rules | **Covered** | ch9 |
| Custom commands | **Covered** | ch9 |
| Skills | **Covered** | ch9 |
| MCP | **Covered** | ch10 |
| Subagents + cost/context | **Partial** | ch7 roles; cost/context missing (planned for 16) |
| Context window + tokens + compaction | **Missing** | ch12 whiteboard metaphor only; no compaction (`keep.tokens`, `buffer`) |
| Cost control/budgeting | **Planned** | Level 16; index grown-ups one sentence |
| Prompt iteration | **Covered** | ch3/5/11/12 |
| Debugging/reading code | **Partial** | ch4 errors, ch12 bug report; Level 14 will deepen |
| Testing | **Partial** | ch5/12 manual testing; no automated tests |
| Git/GitHub workflow | **Partial** | ch6 local git; GitHub/push/PR missing |
| Project planning/scope/resources | **Planned** | Level 15 metadata; ch13 has some scope advice |
| Deployment/publishing | **Missing** | No GitHub Pages deploy; ch1 falsely promises a website |
| Accessibility | **Missing** (as content) | Site has some a11y; no lesson |
| Licensing/privacy | **Missing** | No LICENSE/privacy note/disclaimer |

---

## 7. The "agents" error, precisely

**What the docs say.** OpenCode has **four visible built-in agents**: two **primaries** — `build` (default, writes/edits) and `plan` (explores/plans, edits only plan files) — and two **subagents** — `general` (research/multi-step, cannot launch subagents) and `explore` (read-only search/read). There are also **hidden maintenance agents** `compaction`, `title`, `summary` that cannot be selected. Custom agents use `mode: primary | subagent | all`; on a new custom agent the mode defaults to `primary` if omitted. Source: <https://opencode.ai/docs/agents/#built-ins> and <https://opencode.ai/docs/agents/#modes>.

**What the site gets wrong.** Only the **summary/metadata**, not the chapter body:
- `index.html:147` and `assets/js/content.js:25`: "**Build, Plan, Explore** — meet the crew and hire your own agent."
- This lists **three** names, **omits `general`** entirely, and by putting `explore` in the same breath as the two primaries it **flattens the primary/subagent distinction** the chapter then teaches.
- The chapter body (`chapters/07-agent-squad.html:65–103`, `131–145`), the recap (`:181`), and quiz `l07` (`quizzes.js:373–401`) are **correct** and already say "two primaries" + "two subagents." So this is a copy-left-behind bug in the card/blurb, not a conceptual error in ch7.

**Corrected explanation (short).** "OpenCode ships two primary agents you drive directly — `build` (the default builder) and `plan` (the read-only strategist) — plus two subagents they can summon: `general` (research/multi-step) and `explore` (fast read-only scout). Hidden `compaction`/`title`/`summary` agents do maintenance. Custom agents pick `mode: primary | subagent | all`."

**Corrected short blurb (for `index.html:147` and `content.js:25`).**
> `Build + Plan (primary) and General + Explore (subagents) — meet the crew and hire your own agent.`

(Keep the title "Agent Squad"; the rewrite is one line.)

---

## 8. Proposed structure to close the gaps (without bloat)

The owner is already scaffolding **Levels 14–16** in `content.js`/`index.html`. Finish those first, then add only the missing pieces below. This keeps the game metaphor and avoids renumbering 1–13.

### 8.1 Finish Level 14 — "Code Confidence" (🧠, 200 XP, 25 min)
Purpose: the "read/test/refactor" craft the site currently only gestures at.
Sections:
1. Read a file like a detective — imports → functions → `main`/entry point.
2. Trace a bug — input → state → output; the smallest reproduction.
3. The 60-second test plan — happy path + 3 edge cases.
4. Refactor safely — rename, extract a function, keep diffs small.
5. Ask for a review — `@file`, plan agent, read the diff before accepting.
Quiz (5): execution order; spot the off-by-one; write one test case; what "refactor" means; why small diffs are safer.

### 8.2 Finish Level 15 — "Mission Control" (🗂️, 200 XP, 25 min)
Purpose: project management **and** handling resources (the owner's ask).
Sections:
1. Define "done" — acceptance criteria a kid can check.
2. Scope to three features; write the **cut list**.
3. Milestones that map to commits (plan → build → test → commit).
4. Resources: time, a grown-up/helper, hardware, **money**; when to stop.
5. Risks and unknowns — one small experiment ("spike") before committing.
6. Ship checklist + a one-paragraph handoff note.
Quiz (5): MVP vs scope creep; acceptance criteria; resource budgeting; milestone order; what to do when blocked.

### 8.3 Finish Level 16 — "AI on a Budget" (💸, 250 XP, 30 min)
Purpose: the real models/API/model-selection section the owner wants, plus cost/context.
Sections:
1. Anatomy of a model: `provider/model` and `#variant`; why "the AI" is really a choice.
2. Connect: `/connect`, `opencode auth login`, plan logins vs API keys.
3. Keys are passwords: `.env` + `.gitignore`, `{env:NAME}` in `opencode.jsonc`, never commit, rotate if leaked.
4. Free vs paid vs local: OpenCode free models, Ollama / LM Studio / vLLM, OpenRouter.
5. Tokens and the context window; automatic **compaction** (`keep.tokens`, `buffer`).
6. Subagents cost context too — scope their file lists.
7. Measure and budget: `opencode stats --cost`, provider spend limits.
8. Minimal config: a safe `opencode.jsonc` with `model` + `permissions`.
Quiz (5): model-reference format; where keys live; free vs local; tokens/compaction; subagent cost.

### 8.4 Targeted additions to existing chapters (no new levels needed)
- **ch2:** add a **Windows** branch (standalone/Desktop) and `opencode upgrade`; add a first-run checklist. Keep `/connect` but add one key-safety sentence.
- **ch8:** rewrite the default (F02) with a truth table; add `external_directory` default (F05); add the practical **secrets kit** (`.env`, `.gitignore`, `{env:}`, `opencode auth`, scan-before-publish, rotate). This is the "coding-skills secrets" ask without a whole new chapter.
- **ch12:** add `.gitignore`, `git remote`/`push`, and a **"Ship It"** section (or a Level 17) covering GitHub, README, LICENSE, GitHub Pages, `.nojekyll`, `404.html`, relative paths, privacy scan.
- **ch1:** remove/retarget the "website in Levels 9–12" card (F04).
- **ch7:** add one line on subagent context/cost; fix the index blurb (F06).
- **cheatsheet:** add Windows/upgrade, `provider/model#variant`, `opencode auth|models|stats --cost`, `.gitignore`.

### 8.5 Optional Level 17 — "Ship It" (🚀, 200 XP, 30 min)
If publishing is taught as its own skill (recommended, since it is currently absent and falsely promised):
1. Repo hygiene — what never to commit (`.env`, keys, huge assets).
2. Create a GitHub repo; `git remote add`; `git push`.
3. README + LICENSE (content vs code) + attribution/trademark disclaimer.
4. GitHub Pages: branch/folder, `.nojekyll`, root `404.html`, relative links.
5. Privacy/accessibility pass; share the link.
6. Maintenance: version/date, docs drift, deprecations.
Quiz (5): what `.nojekyll` does; why relative paths; what not to commit; why a LICENSE; how Pages serves 404.

**XP accounting:** current `totalXp` is **2,650** (2,000 core + 200 + 200 + 250), which matches `content.js:63`. Adding Level 17 (+200) requires bumping `totalXp` to 2,850, adding a rank, updating `index.html` hero/quest-map/how-to-play, and updating `ch13`.

---

## 9. Publishing readiness (GitHub Pages)

Good news: **paths are already GitHub-Pages-safe.** All `href`/`src` are relative; no leading-slash paths or `file://` assumptions were found; `app.js:23` derives `PREFIX` from `location.pathname`, which works under `/<repo>/`. Fonts, scripts, and images resolve from a subpath. External links are `https://` only.

`docs/PUBLISHING.md` is a useful plan, but it **describes files that do not exist yet** (`.nojekyll`, `.gitignore`, `404.html`, `LICENSE`). Treat it as a to-do, not a statement of current state.

### Blockers before publishing
- [ ] **Create Levels 14–16** (pages + quiz banks + demos if used) **or** remove the cards, buttons, and `l14–l16` entries. Static check currently finds **8 broken refs**; the runtime sidebar adds three more per page.
- [ ] **Fix the default-permission claims** in `01:58`, `02:172`, `08:80,83`, `index:236,244` (F02).
- [ ] **Add the Windows install path** and `opencode upgrade` (`02:37–43`) (F03).
- [ ] **Remove/fix the "website in Levels 9–12" promise** (`01:85–86`) (F04).
- [ ] **Fix the Agent Squad blurb** (`index:147`, `content.js:25`) (F06).
- [ ] Decide on **Level 17 / Ship It**; if added, update XP/ranks/counts everywhere.

### Repo and hosting
- [ ] Add `.nojekyll` at the repo root (Jekyll can otherwise interfere; also preserves underscore-prefixed paths if added later).
- [ ] Add a root **`404.html`** (required at root for project-site 404s). Reuse the chapter shell; links must be relative.
- [ ] Add **`LICENSE`**. `docs/PUBLISHING.md:152` calls it "proprietary/educational" but no file exists. Decide code vs prose licensing and state it in the footer.
- [ ] Add **`.gitignore`** (`.DS_Store`, `node_modules/`, `*.log`, `.env`, `*.env`), even though the site has no build step.
- [ ] Add a **README** with local run (`python3 -m http.server`, or `python -m http.server` on Windows), the version/date, and an "unofficial, not affiliated" disclaimer.
- [ ] Review `PLAN.md`, `PROGRESS.md`, `IMPLEMENTATION.md`, `docs/*` for anything you don't want public (internal plans, personal notes). No absolute local paths or secrets were found in public files.

### SEO / metadata
- [ ] Add `og:title`, `og:description`, `og:image`, `twitter:card` (a 1200×630 preview image) to `index.html` and ideally chapters.
- [ ] Add `<link rel="canonical">` if you have a stable URL.
- [ ] Add `sitemap.xml` + `robots.txt` (or intentionally noindex). Titles/descriptions already exist and are unique.

### Privacy / kids' site
- [ ] No analytics/trackers were found (good). Keep it that way or add a kid-friendly privacy note.
- [ ] Google Fonts makes third-party requests; self-host/subset or use system fonts for offline classrooms and privacy.
- [ ] Progress is `localStorage` only (no account, no server). Say so on the page.
- [ ] Certificate is removed and has no dangling links — verify `print.css` has no orphan certificate rules.
- [ ] Add a "not affiliated with OpenCode/Anomaly" disclaimer; OpenCode is a trademark of its owners.

### Accessibility
- [ ] Add a **skip-to-content** link.
- [ ] `aria-expanded`/`aria-controls` on the sidebar burger (`app.js:204–207`); `aria-current="page"` on the active sidebar item (`app.js:174–179`).
- [ ] Verify contrast in **both** themes; focus-visible and reduced-motion already exist (`style.css:125,495,858,877`).
- [ ] Confirm every SVG has `role="img"` + accessible name (most already do) and that diagrams make sense read aloud.
- [ ] Keyboard-test the quiz, checkboxes, drawer, and terminal controls.

### Performance / print
- [ ] Convert `assets/img/vca-hero.png` (548 KB) to WebP/AVIF with `srcset`; keep `width`/`height`.
- [ ] Subset/self-host the three font families; keep `preconnect` only if staying external.
- [ ] Print: confirm quiz answer keys print, nav/HUD hidden, and external link URLs show (`print.css:222`). Certificate removed — check `@page`/rules.
- [ ] Test at 360 px, 768 px, desktop; Chromebook/Windows/iOS/Android; slow 3G; offline (fonts will fail).

### QA after publishing
- [ ] Link-check **all 16** chapters + cheatsheet from home, sidebar, prev/next.
- [ ] Verify a bad URL shows your `404.html`.
- [ ] Verify XP/ranks persist and reset works (localStorage).
- [ ] Verify terminal demos step/play and reduced-motion renders instantly.
- [ ] Verify relative links under `https://<you>.github.io/<repo>/` (not just `file://`).
- [ ] Verify no console errors on every page.

---

## 10. Sources cited

- Install (curl/npm/brew/Windows/standalone): <https://opencode.ai/docs>
- Agents (built-ins, modes, permissions): <https://opencode.ai/docs/agents/> and <https://opencode.ai/docs/agents/#built-ins>, <https://opencode.ai/docs/agents/#modes>
- Permissions (defaults, approvals, directories, actions): <https://opencode.ai/docs/permissions/#defaults>, <https://opencode.ai/docs/permissions/#approvals>, <https://opencode.ai/docs/permissions/#directories>, <https://opencode.ai/docs/permissions/#actions>
- Providers and `/connect`: <https://opencode.ai/docs/providers/#setup>
- Models (`provider/model#variant`, free, local): <https://opencode.ai/docs/models/#references>, <https://opencode.ai/docs/models/#free-models>, <https://opencode.ai/docs/models/#local>
- Config (`opencode.jsonc`, permissions, model): <https://opencode.ai/docs/config/>
- Commands (`$ARGUMENTS`, `$1`, shell blocks): <https://opencode.ai/docs/commands/>
- TUI (keys, `@`, `!`, `/`, sessions, undo): <https://opencode.ai/docs/tui/>
- Snapshots/undo scope: <https://opencode.ai/docs/snapshots/#scope>
- MCP (`mcp.servers`, `/mcps`, naming): <https://opencode.ai/docs/mcp-servers/>
- Skills (`SKILL.md`, `@skill-id`): <https://opencode.ai/docs/skills/>
- Instructions/AGENTS.md: <https://opencode.ai/docs/instructions/>
- Compaction: <https://opencode.ai/docs/compaction/>
- CLI (`upgrade`, `auth`, `session`, `stats`): <https://opencode.ai/docs/cli/commands/#upgrade>, <https://opencode.ai/docs/cli/commands/#auth>, <https://opencode.ai/docs/cli/commands/#stats>
