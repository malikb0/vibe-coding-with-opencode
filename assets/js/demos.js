/* ============================================================
   VIBE CODER ACADEMY — demos.js
   Terminal demo scripts, played by terminal.js (window.TerminalDemo).

   Schema (from IMPLEMENTATION.md → "Data Schemas"):

   // demos.js → window.DEMOS
   // { "demo-id": { "title": "terminal — what it shows",
   //   "script": [
   //     { "t": "user",  "s": "prompt typed at ❯" },
   //     { "t": "think", "s": "reading the room…" },
   //     { "t": "tool",  "s": "read snake.py" },
   //     { "t": "out",   "s": "output text" },
   //     { "t": "ok",    "s": "✓ done" },  { "t": "err", "s": "✗ oops" },
   //     { "t": "add",   "s": "+ new line" }, { "t": "del", "s": "- old line" },
   //     { "t": "wait",  "ms": 400 }
   //   ] } }

   Line types: user = typewriter prompt at ❯, think = agent thinking
   (rendered with ●●● dots), tool = tool call ("● " prefix),
   out/ok/err = output lines, add/del = diff lines,
   wait = pause for ms without rendering anything.
   ============================================================ */

window.DEMOS = {
  /* Sample demo for engine testing — one tiny session hitting the
     main line types. Kept for reference; chapter demos below are the
     real ones mounted on chapter pages. */
  "sample-hello": {
    title: "terminal — sample session",
    script: [
      { t: "user",  s: "make a python file that says hello" },
      { t: "think", s: "reading the folder…" },
      { t: "tool",  s: "write hello.py" },      { t: "add",   s: "+ print('Hello, Vibe Coder!')" },
      { t: "out",   s: "hello.py written (1 line)" },
      { t: "wait",  ms: 400 },
      { t: "ok",    s: "✓ hello.py ready — run it with: python hello.py" }
    ]
  },

  /* Ch01 — friendly first contact: you say hi, OpenCode introduces itself */
  "ch01-tour": {
    title: "terminal — saying hi to OpenCode",
    script: [
      { t: "user",  s: "hi opencode" },
      { t: "wait",  ms: 400 },
      { t: "think", s: "reading the room… 👀" },
      { t: "out",   s: "Hey! I'm OpenCode — your AI coding sidekick. 👋" },
      { t: "out",   s: "I live in your terminal, and here's my moveset:" },
      { t: "out",   s: "  ⌨️  write & edit code files" },
      { t: "out",   s: "  🛠️  run commands (I ask permission first!)" },
      { t: "out",   s: "  🔍 explain error messages in plain words" },
      { t: "out",   s: "  🎮 build games & projects WITH you" },
      { t: "think", s: "what should we build first?" },
      { t: "ok",    s: "✓ Ready when you are. Try: make a tiny snake game in Python" }
    ]
  },

  /* Ch02 — first boot: first prompt, think → tool → write, then a permission ask */
  "ch02-boot": {
    title: "terminal — your very first prompt",
    script: [
      { t: "user",  s: "make me a hello.py that prints VIBE CODER ONLINE" },
      { t: "wait",  ms: 500 },
      { t: "think", s: "checking the folder…" },
      { t: "tool",  s: "list files in ." },
      { t: "out",   s: "(empty folder — fresh save file!)" },
      { t: "think", s: "writing hello.py…" },
      { t: "tool",  s: "write hello.py" },
      { t: "add",   s: "+ print('VIBE CODER ONLINE')" },
      { t: "out",   s: "hello.py created (1 line)" },
      { t: "wait",  ms: 400 },
      { t: "ok",    s: "✓ Done! Run it with: python hello.py" },
      { t: "user",  s: "nice. now run it" },
      { t: "think", s: "running a command — permission needed…" },
      { t: "out",   s: "? OpenCode wants to run: python hello.py  [allow once / always / reject]" },
      { t: "ok",    s: "✓ VIBE CODER ONLINE" }
    ]
  },

  /* Ch03 — weak prompt vs strong prompt, side by side */
  "ch03-promptfu": {
    title: "terminal — weak prompt vs strong prompt",
    script: [
      { t: "user",  s: "make a game" },
      { t: "wait",  ms: 500 },
      { t: "think", s: "a game… but WHICH game? hmm." },
      { t: "out",   s: "I could build lots of things! To avoid guessing wrong, tell me:" },
      { t: "out",   s: "  WHAT — which game? (snake, pong, quiz…)" },
      { t: "out",   s: "  WHERE — one Python file? a website?" },
      { t: "out",   s: "  RULES — score? timer? game-over screen?" },
      { t: "user",  s: "make a single-file Python snake game with arrow keys, a score, and a game-over screen" },
      { t: "wait",  ms: 500 },
      { t: "think", s: "now we're cooking 🍳 — WHAT+WHERE+RULES all present" },
      { t: "tool",  s: "write snake.py" },
      { t: "add",   s: "+ # SNAKE — arrow keys to move, eat food to grow" },
      { t: "add",   s: "+ score += 10  # each snack = +10 points" },
      { t: "out",   s: "snake.py written (72 lines)" },
      { t: "wait",  ms: 400 },
      { t: "ok",    s: "✓ Run it: python snake.py — you're the snake. Food is the enemy. 🐍" }
    ]
  },

  /* Ch04 — Python speedrun: guessing game build, AI catches its own bug */
  "ch04-python": {
    title: "terminal — building a number-guessing game",
    script: [
      { t: "user",  s: "make a number guessing game in one python file: computer picks a secret number 1-100, i type guesses, it says too high or too low" },
      { t: "wait",  ms: 500 },
      { t: "think", s: "a guessing game — WHAT+WHERE+RULES all present, let's build 🎲" },
      { t: "tool",  s: "write guess_game.py" },
      { t: "add",   s: "+ secret = random.randint(1, 100)" },
      { t: "add",   s: "+ guess = int(input('your guess: '))" },
      { t: "out",   s: "guess_game.py written (24 lines)" },
      { t: "think", s: "let me test it before handing it over…" },
      { t: "tool",  s: "run python guess_game.py" },
      { t: "err",   s: "✗ bug spotted: hint says 'too high' when the guess is too LOW — the comparison is flipped" },
      { t: "think", s: "easy fix — flip the comparison" },
      { t: "tool",  s: "edit guess_game.py" },
      { t: "del",   s: "- if guess < secret: print('too high!')" },
      { t: "add",   s: "+ if guess > secret: print('too high!')" },
      { t: "tool",  s: "run python guess_game.py" },
      { t: "ok",    s: "✓ tested & fixed — your turn: python guess_game.py 🎮" }
    ]
  },

  /* Ch05 — Arcade builder: weak ask → strong rules-based ask → paddle.py */
  "ch05-arcade": {
    title: "terminal — weak ask vs strong rules-based ask",
    script: [
      { t: "user",  s: "make me a paddle game" },
      { t: "wait",  ms: 500 },
      { t: "think", s: "a paddle game… but which RULES? how does the ball move? what counts as a miss? hmm." },
      { t: "out",   s: "I can build it, but I'd be guessing the rules. Tell me the RULES and I'll build exactly that:" },
      { t: "out",   s: "  e.g. 'ball bounces off paddle, miss = game over, +1 score per bounce'" },
      { t: "user",  s: "make a single-file Python paddle game: paddle at the bottom moves with left/right arrows, ball bounces off the paddle, if the ball falls past the paddle game over, +1 score per bounce" },
      { t: "wait",  ms: 500 },
      { t: "think", s: "now everything's clear — rules, not vibes 🎯" },
      { t: "tool",  s: "write paddle.py" },
      { t: "add",   s: "+ # PADDLE — arrows move, ball bounces, +1 per hit" },
      { t: "add",   s: "+ if ball hits paddle: bounce the other way!  # THE rule, in code" },
      { t: "out",   s: "paddle.py written (58 lines)" },
      { t: "wait",  ms: 400 },
      { t: "ok",    s: "✓ run it: python paddle.py — don't drop the ball! 🏓" }
    ]
  },

  /* Ch06 — Save points: "I broke it" → inspect → restore to last save point */
  "ch06-git": {
    title: "terminal — 'I broke it' → load a save point",
    script: [
      { t: "user",  s: "i broke it. my paddle game was working yesterday and now it's chaos" },
      { t: "wait",  ms: 500 },
      { t: "think", s: "deep breath. let's check the save points and see what changed…" },
      { t: "tool",  s: "run git status" },
      { t: "out",   s: "modified: paddle.py" },
      { t: "think", s: "one file changed since the last commit — let's see WHICH lines" },
      { t: "tool",  s: "run git diff paddle.py" },
      { t: "del",   s: "- if ball hits paddle: score += 1" },
      { t: "add",   s: "+ if ball hits paddle: score += 1000" },
      { t: "out",   s: "ah — someone gave the ball +1000 points per bounce 😅" },
      { t: "think", s: "your last commit is the good version. loading it…" },
      { t: "tool",  s: "run git restore paddle.py" },
      { t: "ok",    s: "✓ back to your last save point — paddle.py restored. Save early, save often! 💾" }
    ]
  },

  /* Ch07 — Agent Squad: user asks for a feature → the scout (explore
     subagent) reads first → the builder writes → tested. Scout-first habit. */
  "ch07-squad": {
    title: "terminal — the squad: scout reads, builder writes",
    script: [
      { t: "user",  s: "add a high score table to my snake game" },
      { t: "wait",  ms: 400 },
      { t: "think", s: "big-ish change — scout first. summoning explore (the read-only subagent)…" },
      { t: "tool",  s: "spawn explore subagent: find where score is handled in snake.py" },
      { t: "out",   s: "🔍 explore reports: score lives in snake.py lines 12-18 · nothing is saved to disk yet · a careless edit would break the game-over screen" },
      { t: "think", s: "scout read before the builder wrote. now build mode can code with confidence" },
      { t: "tool",  s: "edit snake.py" },
      { t: "add",   s: "+ def save_high_score(name, score):" },
      { t: "add",   s: "+     with open('scores.txt', 'a') as f:" },
      { t: "add",   s: "+         f.write(f'{name}: {score}\\n')" },
      { t: "tool",  s: "run python snake.py" },
      { t: "out",   s: "test round played — score saved to scores.txt, game-over screen intact" },
      { t: "ok",    s: "✓ High score table done! Scout read → builder wrote → tested. That's the squad way. 🤖" }
    ]
  },

  /* Ch08 — Safety Mode: risky ask → kid rejects → agent proposes a safer
     alternative → kid approves once. The 'no' muscle in action. */
  "ch08-safety": {
    title: "terminal — the 'no' muscle: reject, then a safer way",
    script: [
      { t: "user",  s: "clean up my project folder" },
      { t: "wait",  ms: 400 },
      { t: "think", s: "let me see what's in there first…" },
      { t: "tool",  s: "list files in ." },
      { t: "out",   s: "snake.py  paddle.py  scores.txt  mystery-scripts/  ← downloaded from a random link last week" },
      { t: "think", s: "mystery-scripts/ is unknown code from an untrusted source — risky to run, and deleting it blindly feels wrong too" },
      { t: "out",   s: "? OpenCode wants to run: rm -rf mystery-scripts   [allow once / always / reject]" },
      { t: "user",  s: "no — reject. i don't know what's in there" },
      { t: "out",   s: "✗ rejected — good instinct! unknown folder = hard no" },
      { t: "think", s: "safer alternative: quarantine it instead of deleting — nothing destroyed, you can inspect it later" },
      { t: "out",   s: "? OpenCode wants to run: mv mystery-scripts quarantine/   [allow once / always / reject]" },
      { t: "user",  s: "yes — allow once" },
      { t: "ok",    s: "✓ Quarantined, not deleted. You said no to the risky thing and yes to the safe one. 'No' is a superpower. 🛡️" }
    ]
  },

  /* Ch09 — Make It Yours: write the AGENTS.md rules → normal ask →
     the agent follows the rules in its output. */
  "ch09-custom": {
    title: "terminal — set your console profile, then test it",
    script: [
      { t: "user",  s: "create an AGENTS.md with my rules: explain like i'm 13, use python, never touch the git config" },
      { t: "wait",  ms: 400 },
      { t: "think", s: "writing your console profile…" },
      { t: "tool",  s: "write AGENTS.md" },
      { t: "add",   s: "+ # My project rules" },
      { t: "add",   s: "+ - I'm 13 — explain code like I'm 13" },
      { t: "add",   s: "+ - Use Python for everything in this project" },
      { t: "add",   s: "+ - Never touch the git config" },
      { t: "out",   s: "AGENTS.md created — from now on, every session in this folder follows it" },
      { t: "user",  s: "add a pause button to my paddle game" },
      { t: "wait",  ms: 400 },
      { t: "think", s: "checking my rules… python ✓ · explain-like-i'm-13 ✓ · git config: not touching ✓" },
      { t: "tool",  s: "edit paddle.py" },
      { t: "add",   s: "+ if key == 'space': paused = not paused   # press space to pause!" },
      { t: "out",   s: "In kid words: space flips a 'paused' switch — when it's on, the game loop skips the update step, so nothing moves" },
      { t: "ok",    s: "✓ Pause button added — rules followed: Python + 13-year-old explanation + one-sentence summary. 🎨" }
    ]
  },

  /* Ch10 — MCP Superpowers: "check my website" → needs a tool → plug in a
     server (opencode mcp add, with a permission ask) → /mcps confirms →
     new <server>_<tool> moves available. */
  "ch10-mcp": {
    title: "terminal — plug in an MCP server like a USB controller",
    script: [
      { t: "user",  s: "can you check my website for broken links?" },
      { t: "wait",  ms: 400 },
      { t: "think", s: "hmm — that needs a web-checking tool. my base moves don't cover it…" },
      { t: "out",   s: "Not with my base tools — but MCP servers plug into me like USB controllers. One would cover this." },
      { t: "out",   s: "To add a remote one:  opencode mcp add <name> --url <server-address>" },
      { t: "user",  s: "ok add one for me — i trust https://my-mcp-server.example.com" },
      { t: "think", s: "running the add command — permission needed (shell action)…" },
      { t: "out",   s: "? OpenCode wants to run: opencode mcp add webcheck --url https://my-mcp-server.example.com   [allow once / always / reject]" },
      { t: "user",  s: "allow once" },
      { t: "tool",  s: "run opencode mcp add webcheck --url …" },
      { t: "out",   s: "✓ server 'webcheck' added — saved under mcp.servers in your config" },
      { t: "user",  s: "/mcps" },
      { t: "out",   s: "webcheck — connected ✓   tools: webcheck_scan, webcheck_report" },
      { t: "think", s: "new superpower online. remember: only plug in servers you trust — sketchy mod rules apply" },
      { t: "ok",    s: "✓ MCP superpower installed. /mcps is your controller menu — check it anytime. 🔌" }
    ]
  },

  /* Ch11 — Mod Lab: scout with plan → add a power-up item → build a tiny
     procedural level generator → test the new level pack. */
  "ch11-mod": {
    title: "terminal — mod a game with a power-up",
    script: [
      { t: "user",  s: "add a speed power-up to my snake game: eat it and you move double speed for 5 seconds" },
      { t: "wait",  ms: 400 },
      { t: "think", s: "new item type — let me scout the code first, don't want to smash the game loop" },
      { t: "tool",  s: "switch to plan agent → find where items and speed live in snake.py" },
      { t: "out",   s: "📋 plan reports: items spawn near line 40, speed is a single variable — a new item type drops in cleanly" },
      { t: "think", s: "scouted. back to build mode — add the power-up, small and safe" },
      { t: "tool",  s: "edit snake.py" },
      { t: "del",   s: "- speed = 1" },
      { t: "add",   s: "+ speed = 2 if powerup_active else 1   # power-up = double speed" },
      { t: "add",   s: "+ if ate_powerup: powerup_timer = 5   # lasts 5 seconds" },
      { t: "tool",  s: "run python snake.py" },
      { t: "out",   s: "test round: grabbed the ⚡ power-up — snake sped up, timer counted down, back to normal" },
      { t: "ok",    s: "✓ Power-up works! You just modded your own game with code. 🧪" }
    ]
  },

  /* Ch12 — Pro Workflow: plan → build → test → commit → iterate, the
     professional loop, on a high-score table. */
  "ch12-workflow": {
    title: "terminal — plan, build, test, commit, iterate",
    script: [
      { t: "user",  s: "add a high-score table to my paddle game — top 5 scores saved to a file" },
      { t: "wait",  ms: 400 },
      { t: "think", s: "big-ish feature. plan before I build — what files does this touch?" },
      { t: "tool",  s: "plan agent → map where score and game-over are handled" },
      { t: "out",   s: "📋 plan: score lives in paddle.py, no file-save code yet, game-over at line 72 — small, safe change" },
      { t: "think", s: "plan approved. now build it in one small, testable step" },
      { t: "tool",  s: "edit paddle.py" },
      { t: "add",   s: "+ def save_score(score):  # append to highscores.txt" },
      { t: "tool",  s: "run python paddle.py" },
      { t: "out",   s: "🧪 test: played a round, score saved, top-5 list sorted correctly ✓" },
      { t: "think", s: "tested — now it's safe to save the work as a save point" },
      { t: "tool",  s: "run git add paddle.py && git commit -m 'add top-5 high score table'" },
      { t: "ok",    s: "✓ Plan → build → test → commit. That's the pro loop — repeat for the next feature. 🏆" }
    ]
  },

  /* Ch14 — Code Confidence: reproduce a bug, isolate the smallest cause,
     fix exactly one thing, then verify with a real playthrough. */
  "ch14-debug": {
    title: "terminal — reproduce, isolate, one fix, verify",
    script: [
      { t: "user",  s: "my paddle game: the ball doubles speed after every bounce — it worked last week" },
      { t: "wait",  ms: 400 },
      { t: "think", s: "reproduce first, don't guess. let me read the bounce code…" },
      { t: "tool",  s: "read paddle.py — bounce handler" },
      { t: "out",   s: "found it: speed *= 2 sits inside the collision check" },
      { t: "think", s: "reproduced — while the ball rests on the paddle, the check fires every frame, so speed doubles many times. isolate: once per hit, or once per frame?" },
      { t: "tool",  s: "run python paddle.py --trace-bounce" },
      { t: "out",   s: "trace: 30 speed-ups in one contact — it's inside the per-frame loop, not a single hit" },
      { t: "think", s: "root cause found. change exactly ONE thing: gate the speed-up to one real bounce" },
      { t: "tool",  s: "edit paddle.py" },
      { t: "del",   s: "- if ball_hits_paddle(): speed *= 2" },
      { t: "add",   s: "+ if ball_hits_paddle() and not just_bounced: speed *= 2; just_bounced = True" },
      { t: "tool",  s: "run python paddle.py" },
      { t: "out",   s: "played 10 rounds: bounce rate steady, no runaway speed" },
      { t: "ok",    s: "✓ Reproduced → isolated → one fix → verified. Bug closed. 🧠" }
    ]
  },

  /* Ch15 — Mission Control: scope to an MVP, set milestones that end in
     commits, budget resources, then run the ship checklist. */
  "ch15-plan": {
    title: "terminal — scope, milestones, resources, ship",
    script: [
      { t: "user",  s: "i want to build a small arcade quiz game for my class. where do i start?" },
      { t: "wait",  ms: 400 },
      { t: "think", s: "planning, not coding. scope first — what's the smallest thing that's actually fun?" },
      { t: "tool",  s: "plan agent → draft a scoped plan" },
      { t: "out",   s: "scope: one quiz, 10 questions, a score screen. cut list: sound, themes, leaderboard (later)" },
      { t: "think", s: "that's a real MVP — three features, not ten" },
      { t: "tool",  s: "write PLAN.md" },
      { t: "add",   s: "+ Milestone 1: questions + loader  (commit)" },
      { t: "add",   s: "+ Milestone 2: score + game-over screen  (commit)" },
      { t: "add",   s: "+ Milestone 3: polish + ship  (commit)" },
      { t: "out",   s: "3 milestones, each ends in a commit — plan → build → test → commit" },
      { t: "think", s: "resources: 2 afternoons, no money, one friend for playtesting. if a milestone runs 2× its time, stop and re-scope" },
      { t: "user",  s: "ok, what's on the ship checklist?" },
      { t: "out",   s: "ship: runs from a clean start ✓ · friend played it ✓ · README + commit ✓ · file named quiz_game.py ✓" },
      { t: "ok",    s: "✓ Scope → milestones → resources → ship checklist. Mission Control ready. 🗂️" }
    ]
  },

  /* Ch16 — AI on a Budget: pick a cheaper model tier for easy work, store
     the key safely, trim context to the files that matter, scope subagents. */
  "ch16-models": {
    title: "terminal — choose a model, trim context, cut cost",
    script: [
      { t: "user",  s: "this project is getting expensive. help me pick a model and cut my costs" },
      { t: "wait",  ms: 400 },
      { t: "think", s: "two levers: which model, and how much context i send. start with the job." },
      { t: "out",   s: "the job: small python edits. a fast, cheap tier is enough — save the big tier for hard reasoning" },
      { t: "user",  s: "ok use the cheap one. how do i connect it?" },
      { t: "think", s: "auth is either a plan login or an API key. keys are passwords." },
      { t: "out",   s: "? connect a provider: plan login, or an API key kept in .env (never typed into chat)" },
      { t: "add",   s: "+ .env:  API_KEY=…   (and .gitignore lists .env)" },
      { t: "think", s: "now trim context: @ only the files this task touches, not the whole folder" },
      { t: "tool",  s: "read paddle.py#score only" },
      { t: "out",   s: "sent 1 file instead of 40 — context window stays small, tokens drop, bill drops" },
      { t: "think", s: "subagents spend tokens too; scope each one to a short file list" },
      { t: "user",  s: "and how do i check the bill?" },
      { t: "out",   s: "stats --cost shows spend; set a provider spend limit as a hard cap" },
      { t: "ok",    s: "✓ Cheaper tier + tight context + scoped subagents = smaller bill. 💸" }
    ]
  }
};