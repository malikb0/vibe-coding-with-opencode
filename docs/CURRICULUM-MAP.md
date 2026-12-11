# Curriculum Map — Vibe Coder Academy

> Where the plans live: the source of truth is [PLAN.md](../PLAN.md) §6 (chapter outline)
> and §6.1 (chapter template). This map traces **plan → implementation → status** so a
> reader can see what was promised and where each exercise actually lives now.
> Companion docs: [ROADMAP.md](ROADMAP.md), [GAPS.md](GAPS.md).

Status legend: **Built** (matches plan) · **Built-with-drift** (present but reshaped) ·
**Stretch** (optional/advanced goal) · **Optional** (offered, not required) ·
**Renamed** (same intent, new name).

## Level map (L1–L16)

| Level | Planned project (PLAN.md §6) | Where it lives now | Status |
|-------|------------------------------|--------------------|--------|
| L1 | Site tour quiz | `chapters/01-welcome-to-vibe-coding.html` — Quest 5 tour + `ch01-a/b` | Built |
| L2 | First prompt → hello world | `chapters/02-first-boot.html` — Quest 3 + `ch02-a/b/c` | Built |
| L3 | Upgrade a weak prompt | `chapters/03-prompt-fu.html` — Quests 2–3 + `ch03-a/b` | Built |
| L4 | Text mining adventure (Minecraft-style) | `chapters/04-python-speedrun.html` — `#quest-mining` **side quest**; main challenge is the guessing game (`ch04-a/b/c`, side quest `ch04-d`) | Built-with-drift |
| L5 | Snake, then reskin it | `chapters/05-arcade-builder.html` — `#quest-pick` difficulty ladder; Snake/reskin is the top rung, challenge ships rung 1–2 (`ch05-a/b/c`) | Stretch |
| L6 | Version your games + branch | `chapters/06-save-points-git.html` — Quests 4–8 (commit, branch, GitHub) + `ch06-a/b/c` | Built |
| L7 | Build a custom "Game Designer" agent | `chapters/07-agent-squad.html` — Quest 5 `#quest-hire` + `ch07-a/b/c` | Built |
| L8 | Write your own permission config | `chapters/08-safety-mode.html` — Quest 5 `#quest-rules` + `ch08-s1/s2/s3` | Built |
| L9 | /snake command + skill + AGENTS.md | `chapters/09-make-it-yours.html` — Quests 3–4; command **renamed `/newgame`**; challenge `ch09-a/b/c` (rules) + `ch09-d` (command), `ch09-e` (skill), `ch09-f` (test both) | Renamed |
| L10 | Add context7 + use it | `chapters/10-mcp-superpowers.html` — Quests 2–5; Context7 as an **optional** trusted-server example; same `opencode mcp add` + `/mcps` flow | Optional |
| L11 | Power-up pack + level generator | `chapters/11-mod-lab.html` — Quest 2 `#quest-powerups`, Quest 3 `#quest-procgen` + `ch11-a/b/c` | Built |
| L12 | Debug-a-breakout exercise | `chapters/12-pro-workflow.html` — Quest 8 `#quest-challenge` (Debug-a-Breakout) + `ch12-a/b/c` | Built |
| L13 | Arcade Box game collection | `chapters/13-final-boss.html` — Quests 1–7 + `ch13-a/b/c/d/e` | Built |
| L14 | Bonus — not in original 13-level plan | `chapters/14-code-confidence.html` — code reading/debugging/tests + `ch14-a/b/c` | Built (bonus) |
| L15 | Bonus — not in original 13-level plan | `chapters/15-mission-control.html` — planning/resources/shipping + `ch15-a/b/c` | Built (bonus) |
| L16 | Bonus — not in original 13-level plan | `chapters/16-ai-on-a-budget.html` — providers/keys/tokens/cost + `ch16-a/b/c` | Built (bonus) |

## Known drift

- **L4 — Text mining adventure** moved from the main project to an optional **side quest**
  (`#quest-mining`); the graded challenge is now the number-guessing game.
- **L5 — Snake, then reskin it** became the top of a **difficulty ladder**; the challenge
  ships a smaller rung (guessing game / rock-paper-scissors), making Snake a stretch goal.
- **L9 — `/snake` command** is now **`/newgame`** (same command + skill + AGENTS.md lesson);
  the challenge now explicitly builds the command and the `game-rules` skill as power-ups.
- **L10 — Context7** is an **optional** docs-lookup example, not a requirement; the generic
  `opencode mcp add` + `/mcps` + trust guidance stays the core of the level.
- **L14–L16** are bonus levels added after the original 13-level plan (see ROADMAP Phase 3).

Original wording for every row lives in [PLAN.md](../PLAN.md) §6.
