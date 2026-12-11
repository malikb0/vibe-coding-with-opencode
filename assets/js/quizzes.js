/* ============================================================
   VIBE CODER ACADEMY — quizzes.js
   Quiz banks, mounted by app.js into <div class="quiz" data-quiz="lNN">.

   Schema (from IMPLEMENTATION.md → "Data Schemas"):

   // quizzes.js → window.QUIZZES
   // { "l01": [ { "q": "Question?", "options": ["a","b","c","d"],
   //              "answer": 0, "explain": "Why." } ] }
   // answer = index into options. 4–6 questions per chapter.
   // Pass ≥70%. Explanations are always shown after answering.
   ============================================================ */

window.QUIZZES = {

  /* Level 1 — Welcome to the Vibe Jungle (ch01) */
  "l01": [
    {
      q: "What is vibe coding, really?",
      options: [
        "Coding while blasting music and vibing only",
        "You direct, the AI builds — and you always review the work",
        "Letting the AI do everything and never looking at the code",
        "Writing code with crayons on paper"
      ],
      answer: 1,
      explain: "Vibe coding = you as director + AI as builder. You describe what you want, it writes the code, and YOU check it. Awesome teamwork — but you're always the boss."
    },
    {
      q: "What is OpenCode?",
      options: [
        "A gaming keyboard with RGB lights",
        "A robot that vacuum-codes your room",
        "A terminal AI coding agent — your code-building sidekick",
        "A type of Minecraft mod"
      ],
      answer: 2,
      explain: "OpenCode is an AI coding agent that lives in your terminal (the text-only window where you type commands). It writes code, runs commands with your permission, and builds projects with you."
    },
    {
      q: "Which of these is ONE of the 3 ground rules?",
      options: [
        "Always type at least 1000 words per prompt",
        "Never read the code the AI writes",
        "Only code on Tuesdays",
        "Never paste secrets (passwords, keys) into prompts"
      ],
      answer: 3,
      explain: "Ground rule #2: keep secrets out of prompts — anything you paste could end up logged or shared. The other two: review what the AI writes, and it's OKAY to not know things — that's the whole point of the academy!"
    },
    {
      q: "What will you build across the 16 levels?",
      options: [
        "Only essays about code",
        "Mini-games, game mods & scripts, and your own website",
        "One single very long spreadsheet",
        "Nothing — you just watch the AI work"
      ],
      answer: 1,
      explain: "You'll build arcade mini-games (like Snake!), scripts and mods for games, and even your own website — ending at the FINAL BOSS: your own 'Arcade Box' collection. 👑"
    },
    {
      q: "You're the 'director' of vibe coding. What does that mean?",
      options: [
        "You wear a cool hat and shout action",
        "The AI decides everything and you nap",
        "You decide WHAT to build and check the AI's work",
        "You direct a movie about code"
      ],
      answer: 2,
      explain: "Directors make the decisions: what to build, what to change, when it's good enough. The AI types fast, but you review, test and steer. That's the vibe."
    }
  ],

  /* Level 2 — First Boot (ch02) */
  "l02": [
    {
      q: "Where should you check for the latest OpenCode install instructions?",
      options: [
        "opencode.ai/docs",
        "A suspicious pop-up ad",
        "Your school printer",
        "Nowhere — you just guess"
      ],
      answer: 0,
      explain: "The official docs at opencode.ai/docs always have the freshest install instructions (install script, npm opencode-ai, Homebrew, or standalone binary). For this academy's OpenCode 1, use the V1 docs at dev.opencode.ai/v1/docs. Install methods change — docs don't lie."
    },
    {
      q: "In the OpenCode TUI, which key SENDS your prompt?",
      options: [
        "Shaking the laptop",
        "The Esc key, twice, fast",
        "Enter",
        "None — it reads your mind"
      ],
      answer: 2,
      explain: "Enter sends your message. Need a line break INSIDE your message instead? Use Shift+Enter (Ctrl+Enter, Alt+Enter or Ctrl+J also work)."
    },
    {
      q: "OpenCode asks “may I edit this file?” — when should you answer yes?",
      options: [
        "Always, as fast as possible",
        "When you recognize the file and the change makes sense",
        "Never, ever",
        "When the prompt has blinky lights"
      ],
      answer: 1,
      explain: "You're the director! Approve when you recognize the file and the action makes sense. When confused, say no or stop — a confused “yes” is how bad code (and worse) gets in."
    },
    {
      q: "You typed the opencode command and got “command not found”. First thing to try?",
      options: [
        "Uninstall your computer",
        "Type it louder",
        "Blame the AI",
        "Close and restart the terminal, then try again"
      ],
      answer: 3,
      explain: "“Command not found” usually means the terminal hasn't noticed the fresh install yet. Restart the terminal (it re-reads the world on startup) and try again. Still stuck? Check you're in the right folder with cd first."
    },
    {
      q: "What does typing @snake.py in your prompt do?",
      options: [
        "Deletes the file",
        "Calls a friend named @snake",
        "Attaches that file so OpenCode can actually see it",
        "Nothing — @ is just decoration"
      ],
      answer: 2,
      explain: "@file attaches a file to your message, so OpenCode reads the real contents instead of guessing. You can even attach just some lines with @snake.py#10-20."
    }
  ],

  /* Level 3 — Prompt Fu (ch03) */
  "l03": [
    {
      q: "What is the vibe loop?",
      options: [
        "Install → panic → give up",
        "Describe → review → test → repeat",
        "Write once → never look again",
        "Sleep → code → sleep"
      ],
      answer: 1,
      explain: "The vibe loop: describe what you want, review what the AI made, test it, then repeat with tweaks. Great software is built in loops, not one-shot magic."
    },
    {
      q: "Which prompt is STRONGER?",
      options: [
        "“make a game”",
        "“make a single-file Python snake game with arrow keys, a score, and a game-over screen”",
        "“game pls”",
        "“you know, that game thing”"
      ],
      answer: 1,
      explain: "The strong prompt says WHAT (a snake game), WHERE (a single Python file) and RULES (arrow keys, score, game-over). Specific = the AI builds what's in YOUR head, not what's in its imagination."
    },
    {
      q: "Your snake game works, but the snake is slooow. Best next move?",
      options: [
        "Delete everything and start over",
        "Play a different game forever",
        "Blame the snake",
        "Iterate: tell OpenCode “make the snake faster”"
      ],
      answer: 3,
      explain: "Iterating = small, clear follow-up asks. “Make the snake faster” is one clear ask — the AI tweaks just that, and everything else keeps working."
    },
    {
      q: "OpenCode changed something and you hated the result. What do you use?",
      options: [
        "/undo (or Ctrl+X then U) to revert",
        "A magic wand",
        "Screaming",
        "Delete the whole folder"
      ],
      answer: 0,
      explain: "OpenCode has /undo (and /redo!) — it reverts the AI's last changes. Messed up? Undo, re-prompt with clearer WHAT + WHERE + RULES, and go again. No damage done."
    },
    {
      q: "The golden rule of prompting:",
      options: [
        "The longer the prompt, the better",
        "Never ask twice",
        "One clear ask beats five vague ones",
        "Prompts must be written in pig latin"
      ],
      answer: 2,
      explain: "One clear, specific ask gets you working code fast. Five vague asks get you five half-finished confusion-fests. Clear beats long — and clear beats many."
    }
  ],

  /* Level 4 — Python Speedrun (ch04) */
  "l04": [
    {
      q: "What is a variable in Python?",
      options: [
        "A type of loop that repeats forever",
        "A labeled box that stores a value so your program can remember it",
        "A special error that only happens on Tuesdays",
        "A fancy word for a bug"
      ],
      answer: 1,
      explain: "Variables are labeled boxes: score = 0 puts 0 into the box named 'score', and you use the name later. Boxes for numbers, boxes for text — whatever your game needs to remember."
    },
    {
      q: "You want to mine the same ore row 100 times. Which Python tool does the repeating for you?",
      options: [
        "An if/else decision",
        "A comment",
        "A loop",
        "A dictionary"
      ],
      answer: 2,
      explain: "Loops repeat: for ore_row in range(100) runs the indented lines 100 times. Write it once, mine forever — and game loops run this trick about 60 times per second to keep games alive."
    },
    {
      q: "A big red error message appears. Where does it usually tell you what broke?",
      options: [
        "The bottom line of the traceback",
        "The very first line of your file",
        "It doesn't — errors are random mysteries",
        "The title bar of your computer"
      ],
      answer: 0,
      explain: "Read the bottom line first: NameError: name 'prnt' is not defined means 'you used a name the computer doesn't know' (a typo of print!). The lines above point at WHERE. Error messages are treasure maps, not failures."
    },
    {
      q: "What does a function do?",
      options: [
        "It deletes code you don't need",
        "It makes your program run faster automatically",
        "It adds weather effects to your game",
        "It bundles commands under a name you can reuse"
      ],
      answer: 3,
      explain: "def special_attack(): names a bundle of commands ONCE; special_attack() fires it anytime. Like naming a move combo in a fighting game — learn it once, use it forever."
    },
    {
      q: "A list and a dictionary are best compared to…",
      options: [
        "…two different save files",
        "…a keyboard and a mouse",
        "…an inventory row and a shelf of labeled slots",
        "…two names for the same thing"
      ],
      answer: 2,
      explain: "A list is a row of items — inventory[0] is the FIRST slot (computers count from 0, yes really). A dictionary is labeled slots: pets['dog'] finds the dog. Inventory bar vs labeled chests."
    }
  ],

  /* Level 5 — Arcade Builder (ch05) */
  "l05": [
    {
      q: "What are the three steps of the game loop, in order?",
      options: [
        "Save → quit → repeat",
        "Think → guess → pray",
        "Input → update → draw",
        "Install → panic → uninstall"
      ],
      answer: 2,
      explain: "Every game, about 60 times per second: check what the player did (input), move the world and check hits (update), repaint the screen (draw). Then repeat. That's the heartbeat of every game ever made."
    },
    {
      q: "Roughly how many times per second does the game loop usually run?",
      options: [
        "Once per minute",
        "Once per day, at dawn",
        "Exactly 3 times, for luck",
        "About 60 times"
      ],
      answer: 3,
      explain: "About 60 times a second — like a Minecraft tick, but faster. Slow it down and your game is a slideshow; speed it up and everything gets frantic."
    },
    {
      q: "Which prompt will build the BEST paddle game?",
      options: [
        "“make a game, you know, the bouncing one”",
        "“make a paddle game: ball bounces off the paddle, fall past = game over, +1 score per bounce”",
        "“use vector math to reflect the velocity vector off the paddle surface”",
        "“paddle game pls”"
      ],
      answer: 1,
      explain: "RULES beat CODE. ‘If the ball hits the paddle it bounces the other way’ tells OpenCode WHAT the game does. ‘Use vector math’ tells it HOW to think — leave the how to the AI, own the rules."
    },
    {
      q: "You played your paddle game and the ball gets stuck sometimes. The pro move?",
      options: [
        "Play more rounds, note what feels wrong, ask for ONE fix per iteration",
        "Delete the game and never speak of it",
        "Pretend it doesn't happen",
        "Ask for everything at once: speed, colors, stuck ball AND dragons"
      ],
      answer: 0,
      explain: "Test like a gamer: play 10 rounds, write down what feels wrong in your own words, then feed OpenCode ONE clear fix at a time. One fix per iteration = you always know which change did what."
    },
    {
      q: "What does it mean to SHIP your game?",
      options: [
        "Email it to every friend you have",
        "Delete the file so it stays mysterious forever",
        "Give it a real name, run it from a clean start, and show a friend",
        "Keep it on your computer and never tell a soul"
      ],
      answer: 2,
      explain: "Shipping = making it real for humans: name the file for real (paddle_game.py, not final_v3_REAL.py), run it yourself from scratch, and show someone. The moment a friend says ‘whoa’, it's a shipped game."
    }
  ],

  /* Level 6 — Save Points: Git (ch06) */
  "l06": [
    {
      q: "Brand-new project and first time using git. What are the two setup steps?",
      options: [
        "Email the files to yourself, then hope",
        "git init in the folder, then set your name and email with git config",
        "Delete the folder, then reinstall the computer",
        "git push first, then git init later"
      ],
      answer: 1,
      explain: "git init creates the .git/ save-file system inside your project folder. Then git config --global user.name \"You\" and user.email \"you@example.com\" sign every commit you make. Check it all with git config --list."
    },
    {
      q: "You changed snake.py and want a save point. What's the real commit flow?",
      options: [
        "Just close the laptop — that saves it",
        "git commit -m \"message\" only, no add needed",
        "git add snake.py (stage the change), then git commit -m \"what + why\"",
        "Rename the file to snake_FINAL.py"
      ],
      answer: 2,
      explain: "git add stages what should go in the snapshot; git commit -m \"...\" freezes it with a message. A good message says WHAT changed and WHY: \"fix ball bounce direction\", not \"stuff\". Commit after every working change — save early, save often."
    },
    {
      q: "You want to try a risky idea without breaking your working game. What's a branch for?",
      options: [
        "A parallel save file: git switch -c experiment, then git merge it back when it works",
        "A command that deletes your history",
        "A way to run two computers at once",
        "A type of commit message"
      ],
      answer: 0,
      explain: "A branch is a parallel save file. git switch -c experiment starts a copy you can break freely; git switch main returns to safety, and git merge experiment folds the good version back in. Experiment boldly, merge only what works."
    },
    {
      q: "Your game works on your computer. How do you put it on GitHub?",
      options: [
        "git push is enough — no setup needed",
        "Upload each file by hand to a website",
        "git remote add origin <url>, then git push -u origin main",
        "Email GitHub and ask them to copy your folder"
      ],
      answer: 2,
      explain: "git remote add origin <url> tells git where the cloud copy lives; git push -u origin main uploads your save points there. After that, pull before you push so you don't overwrite newer work. And never push secrets — .gitignore keeps them out."
    },
    {
      q: "A merge shows <<<<<<< markers, and you also want to undo a bad change. What's the safe play?",
      options: [
        "Delete the whole repo — it's the only way",
        "Panic and turn off the computer",
        "Ignore the markers and keep coding",
        "Fix the marked lines, git add the file, then continue; for undo use git restore (uncommitted) or git revert (published)"
      ],
      answer: 3,
      explain: "Conflict markers show two versions of the same lines: keep the right code, delete the <<<<<<< ======= >>>>>>> lines, git add, and finish the merge. For undo, git restore discards uncommitted edits and git revert safely reverses a published commit. And .gitignore keeps .env, keys and junk out of git entirely."
    }
  ],

  /* Level 7 — Agent Squad (ch07) */
  "l07": [
    {
      q: "How many primary agents ship built in, and which are they?",
      options: ["Four equal agents", "Two: build and plan", "One: build only", "Three: build, plan, explore"],
      answer: 1,
      explain: "OpenCode ships two primaries you drive directly: build (the default builder that writes and edits code) and plan (the strategist that investigates). General and explore are subagents, not primaries."
    },
    {
      q: "Which two built-in agents are subagents?",
      options: ["build and plan", "general and explore", "build and general", "plan and explore"],
      answer: 1,
      explain: "The two built-in subagents are general (research and multi-step work) and explore (a fast read-only scout). The primaries can summon them, and they run in their own child session instead of taking over your main chat."
    },
    {
      q: "What is the general subagent best at?",
      options: ["Research and multi-step tasks — but it cannot launch its own subagents", "Writing your final code with no review", "Running shell commands without permission", "Replacing the build agent forever"],
      answer: 0,
      explain: "general handles research and multi-step jobs the primary hands off. It's a subagent, so it can't spawn more subagents — the chain stops there. Pair it with explore when you need both searching and thinking."
    },
    {
      q: "Why is explore the safe agent to send almost anywhere?",
      options: ["It edits files twice as fast", "It is read-only — it searches and reads but changes nothing", "It deletes bad code automatically", "It only works on Fridays"],
      answer: 1,
      explain: "explore is the read-only scout: it searches and reads your codebase without editing, so you can let it roam without risking your files. Scout first, then let build make the change. “The scout reads before the builder writes.”"
    },
    {
      q: "You make your own agent in .opencode/agents/<name>.md. How do modes work?",
      options: ["There are no modes — every custom agent is identical", "mode must be 'hidden' or 'visible'", "mode is primary | subagent | all, and it defaults to primary when omitted", "You set mode by naming the file"],
      answer: 2,
      explain: "A custom agent's frontmatter picks mode: primary | subagent | all. If you leave mode out it defaults to primary. The rest of the file (description, model, permissions) is its ID card and job description — hire specialists, not generalists."
    }
  ],

  /* Level 8 — Safety Mode (ch08) */
  "l08": [
    {
      q: "What are the three permission effects in OpenCode?",
      options: ["yes / no / maybe", "allow / ask / deny", "start / stop / pause", "green / yellow / red"],
      answer: 1,
      explain: "Every action passes a permission gate set to allow (go ahead), ask (check with you first), or deny (blocked, full stop). The default is permissive for most actions, but two built-in gates still ask: sensitive files like .env (and .env.*), because that's where secrets live, and paths outside your project (external_directory)."
    },
    {
      q: "OpenCode asks your approval to run a command. What are your three choices?",
      options: ["allow once / always / reject", "yes / no", "run it / skip it", "There's no choice — it just runs"],
      answer: 0,
      explain: "Allow once = fine this time. Always = remember this pattern for the project (only for things you understand!). Reject = no — it won't do it, it'll look for another way (or stop), and the other pending asks in that session are dropped too. Saved “always” approvals can widen what's allowed, but they never override a configured deny."
    },
    {
      q: "Two permission rules match the same action. Which one wins?",
      options: ["The first one, always", "The shorter one", "The last matching rule", "They cancel each other out"],
      answer: 2,
      explain: "Last matching rule wins — so broad rules go first, specific exceptions after. Agents add their own rules on top, which is how the plan agent stays read-only for your normal project files. Like stacking buffs in an RPG: the last one applied is the one you feel."
    },
    {
      q: "What is the golden “no” habit from Level 8?",
      options: ["Say no to everything, forever", "Only say no on birthdays", "Say no, then delete the project", "Deny anything you don't understand — then ask for an explanation"],
      answer: 3,
      explain: "You can't judge a request you can't read. Confused? Reply “explain that in plain words” and decide with actual understanding. The ask is a feature — OpenCode handing you the controller for the risky moment."
    },
    {
      q: "Why is “yes to everything” a trap for beginners?",
      options: ["It makes OpenCode run slower", "It costs extra XP", "It turns off the shield — you approve actions you never read", "OpenCode gets bored and quits"],
      answer: 2,
      explain: "Mashing allow disables the permission system without you noticing. Reading every ask IS the review step — applied to actions instead of code. Pros read; pros press “always” only for things they understand."
    }
  ],

  /* Level 9 — Make It Yours (ch09) */
  "l09": [
    {
      q: "What is AGENTS.md?",
      options: ["A list of OpenCode's bugs", "A rules file whose instructions the agent always follows", "A type of agent", "A command that deletes files"],
      answer: 1,
      explain: "A plain text file in your project folder that OpenCode reads automatically — your console profile. Write “explain like I'm 13” or “use Python” once, and it applies to every session in that folder."
    },
    {
      q: "You want a rule to apply to EVERY project you open with OpenCode. Where does it go?",
      options: ["The global ~/.config/opencode/AGENTS.md", "In a dream journal", "In .opencode/commands/", "Nowhere — rules are per-project only"],
      answer: 0,
      explain: "The global AGENTS.md applies everywhere — handy, but it's a permanent tattoo: write carefully. Project-specific rules belong in that project's own AGENTS.md."
    },
    {
      q: "What does a custom command file in .opencode/commands/ become?",
      options: ["A new programming language", "A slash command like /newgame that fires the whole prompt", "A virus", "A shortcut that deletes your history"],
      answer: 1,
      explain: "The filename becomes the command: newgame.md → /newgame. $ARGUMENTS (and $1, $2…) drop in whatever you typed after the command — one word in, full spec out."
    },
    {
      q: "Besides storing a prompt, what can a custom command do?",
      options: ["Nothing special", "Run your computer's camera", "Only work on Tuesdays", "Inject the output of a shell command with a !`shell` block"],
      answer: 3,
      explain: "A !`shell` line runs that command when the command fires and injects its output into the prompt — so your macro arrives with fresh, real info attached. Like a cheat code that also reads your save file."
    },
    {
      q: "How does OpenCode know when to use a skill?",
      options: ["It reads every skill fully, every time", "It guesses randomly", "Skills advertise with their description and get loaded when the quest calls — or via @skill-id", "You must cast a magic spell"],
      answer: 2,
      explain: "Skills (.opencode/skills/<id>/SKILL.md) show their description up front; the full pack loads via the skill tool or when you summon it with @skill-id. A good description = a power-up someone actually opens."
    }
  ],

  /* Level 10 — MCP Superpowers (ch10) */
  "l10": [
    {
      q: "What is MCP?",
      options: ["A type of USB cable", "Model Context Protocol — a standard for plugging external tools and servers into OpenCode", "A coding language for robots", "A screensaver"],
      answer: 1,
      explain: "MCP = Model Context Protocol. It's the port standard for your AI brain: plug in an MCP server and OpenCode gains that server's tools — like your console accepting a new controller."
    },
    {
      q: "Which command plugs a REMOTE MCP server into OpenCode?",
      options: ["opencode mcp add <name> --url ...", "plug-in server now", "opencode usb install", "/mcps add everything"],
      answer: 0,
      explain: "opencode mcp add myserver --url https://… plugs in a remote server; local servers use opencode mcp add <name> -- command… instead. Either way it's saved under mcp.servers in your config."
    },
    {
      q: "How are tools from an MCP server named?",
      options: ["They keep their original names", "mcp-tool-1, mcp-tool-2…", "<server>_<tool> — the server name is baked in", "You rename them every session"],
      answer: 2,
      explain: "Tools from a server called webcheck show up as webcheck_scan, webcheck_report… The server name is baked into the tool name, so you always know which controller a move came from."
    },
    {
      q: "Which TUI command shows your MCP servers and handles their sign-in?",
      options: ["/usb", "/mcps", "/plugins", "/controllers"],
      answer: 1,
      explain: "/mcps is your controller menu: it lists every server you've added, shows connection status, and handles sign-in — remote servers use OAuth by default, the same “sign in with your account” flow your console uses."
    },
    {
      q: "What is the golden rule for MCP servers?",
      options: ["Install as many as possible", "Unplug them every night", "Servers are always safe", "Only add servers you trust — same rule as sketchy game mods"],
      answer: 3,
      explain: "A plugged-in server stays plugged in (saved in your config) with real access to whatever it offers. Trust the source, understand what it touches — and remember the fuse box: a permission rule denying <server>_* unplugs a misbehaving server for good."
    }
  ],

  /* Level 11 — Mod Lab (ch11) */
  "l11": [
    {
      q: "In this academy, what does “modding” a game mean?",
      options: [
        "Downloading a texture pack and calling it a day",
        "Changing a game's rules, items or levels by writing code that the game already runs on",
        "Deleting the game and starting over",
        "Only changing the colors"
      ],
      answer: 1,
      explain: "A mod is code that changes the game's rules — new items, new levels, new behavior. The game loop still runs; your code just bends what happens inside it. Power-ups and level generators are mods you write yourself."
    },
    {
      q: "You want a speed power-up that lasts 5 seconds. What's the clean way to ask OpenCode?",
      options: [
        "make it faster",
        "surprise me",
        "add a speed item: eating it doubles the player's speed for 5 seconds, then returns to normal",
        "rewrite the whole game"
      ],
      answer: 2,
      explain: "Same WHAT + WHERE + RULES formula from Level 3: WHAT (a speed item), WHERE (the game), RULES (double speed for 5 seconds then back to normal). Vague asks make the AI fill in guesses; clear rules make a clean mod."
    },
    {
      q: "What does “procedural generation” mean for a level?",
      options: [
        "You draw every level by hand",
        "The computer builds a level from rules and randomness, so it's different each run",
        "A type of graphics card",
        "The level generates itself only on Tuesdays"
      ],
      answer: 1,
      explain: "Procedural generation = rules + randomness. You write rules (e.g. “always add a path and some enemies”), the computer rolls the dice, and you get a fresh level every time. Simple rules, surprising worlds."
    },
    {
      q: "Which agent is built for scouting the code BEFORE a risky change?",
      options: [
        "The plan agent — it investigates and doesn't make edits outside plan files",
        "The build agent, by deleting things",
        "A random MCP server",
        "The undo button"
      ],
      answer: 0,
      explain: "The plan agent is the read-only strategist: it explores and plans without changing your files. Scout with plan first, then switch back to build to make the edit. No surprises, no smashed game loop."
    },
    {
      q: "You want to try a wild experiment without risking your working game. What's the safe move?",
      options: [
        "Experiment directly on your only copy, no backup",
        "Never experiment — experimenting is illegal",
        "Delete the game first",
        "Make a git branch (or a save point) first, so you can always get back to the working version"
      ],
      answer: 3,
      explain: "A git branch (or a commit save point) is your safety net — try the wild idea, and if it flops, hop back to the working version. Plus OpenCode's /undo and Ctrl+X undo catch small slips. Experiment boldly, return safely."
    }
  ],

  /* Level 12 — Pro Workflow (ch12) */
  "l12": [
    {
      q: "What is the professional build loop, in order?",
      options: [
        "Build → panic → delete → cry",
        "Plan → build → test → commit → iterate",
        "Type randomly until it works",
        "Commit → plan → never test → ship"
      ],
      answer: 1,
      explain: "Plan what you'll change, build it in small steps, test it, commit the good version, then iterate on the next feature. The loop repeats — that's how pros ship without chaos."
    },
    {
      q: "Why plan (or scout with the plan agent) before building?",
      options: [
        "Planning is just for fun",
        "It's required by law",
        "It shows what files the change touches first, so the build is small and doesn't break things by surprise",
        "It makes the computer faster"
      ],
      answer: 2,
      explain: "A quick plan reveals which files and lines are involved. Then your build is one small, safe change instead of a giant risky rewrite. Plan costs a minute; unplanned rewrites cost an afternoon."
    },
    {
      q: "When should you run and test your code?",
      options: [
        "Never — trust the AI completely",
        "Only after you've shipped it to friends",
        "Before every commit — a feature isn't done until you've seen it work",
        "Only when the computer asks"
      ],
      answer: 2,
      explain: "Test BEFORE you commit. If it doesn't run or behaves wrong, you fix it while the change is still small. Committing untested code is like saving a game you never played — you don't know if it's broken."
    },
    {
      q: "What makes a good commit message?",
      options: [
        "“stuff”",
        "“asdfgh”",
        "A short, clear note about WHAT changed, so future-you can understand the save point",
        "The entire source code pasted in"
      ],
      answer: 2,
      explain: "A commit message is a label on a save point. “add top-5 high score table” tells future-you exactly what happened. “stuff” tells future-you nothing — and future-you will be annoyed."
    },
    {
      q: "Your game breaks. What's the pro debugging move?",
      options: [
        "Delete everything and start over",
        "Say “it's broken” and walk away",
        "Change random lines until it works",
        "Say what SHOULD happen, what ACTUALLY happens, and where — then ask OpenCode to investigate"
      ],
      answer: 3,
      explain: "A great bug report = expected vs actual vs location: “when the ball hits the left edge it stops instead of bouncing.” That's a perfect prompt. The AI can trace the cause; you just have to describe the crime scene."
    }
  ],

  /* Level 14 — Code Confidence (ch14) */
  "l14": [
    {
      q: "You open an unfamiliar file. Where do you start reading?",
      options: [
        "Randomly in the middle, then give up",
        "The imports at the top, then the functions, then main / the entry point",
        "The very last character of the file",
        "You don't read it — you just ask for a rewrite"
      ],
      answer: 1,
      explain: "Read like a detective: imports show what tools the file uses, the functions show the moves it knows, and main (or the entry point) shows the order things actually run. That map turns a wall of text into a story."
    },
    {
      q: "items has 3 things. What does for i in range(len(items)): print(items[i + 1]) do?",
      options: [
        "Prints all 3 items safely",
        "Prints nothing",
        "Prints the items, then crashes with IndexError on the last one — an off-by-one bug",
        "Deletes the last item"
      ],
      answer: 2,
      explain: "i goes 0, 1, 2; items[i + 1] asks for items[3], which doesn't exist, so the last pass raises IndexError. That's an off-by-one: the loop runs one step too far. Trace the values by hand (or with a print) to catch it fast."
    },
    {
      q: "A red error appears. What's the best first move?",
      options: [
        "Change five lines at once and hope",
        "Ignore it and ship anyway",
        "Read the bottom line of the traceback, then reproduce the error reliably",
        "Uninstall Python"
      ],
      answer: 2,
      explain: "The bottom line names the error and the lines above point at where. Then reproduce it on purpose — a bug you can trigger every time is a bug you can isolate. Guessing without reproducing just makes new bugs."
    },
    {
      q: "What is the order of a solid debugging loop?",
      options: [
        "Rewrite everything → blame the AI → ship",
        "Reproduce → isolate the smallest cause → change one thing → verify it's fixed",
        "Change everything at once → hope",
        "Restart the computer until it works"
      ],
      answer: 1,
      explain: "Reproduce so you can see it; isolate the smallest piece that causes it; fix exactly one thing; then verify the original bug is gone and nothing else broke. One change at a time means you always know what fixed it."
    },
    {
      q: "What does refactoring mean, and why keep the diff small?",
      options: [
        "Adding lots of new features as fast as possible",
        "Deleting code until it stops running",
        "Renaming files randomly",
        "Changing the code's structure without changing what it does — small diffs are easier to review and undo if wrong"
      ],
      answer: 3,
      explain: "Refactor = same behavior, cleaner structure: rename, extract a function, tidy the flow. Keep each diff small so you (or a reviewer) can read it, and run your tests after. If a refactor changes behavior, it's a feature — not a refactor."
    }
  ],

  /* Level 15 — Mission Control (ch15) */
  "l15": [
    {
      q: "Your dream game list has 20 features. What is a healthy MVP?",
      options: [
        "Build all 20 before showing anyone",
        "The smallest version that is fun and finishable — three core features, everything else on a cut list",
        "Add every feature you can imagine, then remove none",
        "Skip planning and start typing"
      ],
      answer: 1,
      explain: "MVP = minimum viable product: the smallest thing that works and is worth playing. Pick ~3 core features, write the rest on a cut list for later. Scope creep (endless 'just one more') is what turns a weekend game into a forever project."
    },
    {
      q: "Why do milestones work better than one giant 'finish the game' task?",
      options: [
        "Each milestone is a small, checkable chunk that can end in a commit — plan → build → test → commit",
        "Milestones make the game run faster",
        "You only need one milestone, ever",
        "Milestones delete the need to test"
      ],
      answer: 0,
      explain: "A milestone is a small goal you can finish and verify — then commit as a save point. Three clear milestones (data, score screen, polish) beat one scary mega-task, and each commit gives you somewhere safe to return."
    },
    {
      q: "What counts as 'resources' for a project, and when should you stop?",
      options: [
        "Only money — nothing else matters",
        "Nothing — resources are not real",
        "Time, a helper, hardware and money; agree a limit and stop or re-scope when you hit it",
        "Whatever you find lying around"
      ],
      answer: 2,
      explain: "Resources = time, people (a grown-up or friend), hardware, and money. Set a budget up front, like 'two afternoons and no spending'. If a milestone takes twice its planned time, stop and re-scope instead of pushing through."
    },
    {
      q: "Which is a real shipping checklist item?",
      options: [
        "Leave the file named final_v3_REAL_final.py",
        "Never let anyone else run it",
        "Delete the README to look mysterious",
        "Runs from a clean start, a friend played it, README + commit done, file named clearly"
      ],
      answer: 3,
      explain: "Shipping = making it real for humans. Run it from scratch, have someone else try it, write a short README (what it is, how to run it), commit the working version, and give files clear names. The moment a friend says 'whoa', it's shipped."
    },
    {
      q: "What is a project retro (retrospective)?",
      options: [
        "A fancy word for deleting the project",
        "A short look back: what went well, what was hard, what to change next time",
        "Rewriting all the code from memory",
        "The final commit message"
      ],
      answer: 1,
      explain: "A retro is a quick honest review after shipping: keep what worked, name what slowed you down, and pick one change for the next project. It's how each project makes the next one easier — the mission log after the mission."
    }
  ],

  /* Level 16 — AI on a Budget (ch16) */
  "l16": [
    {
      q: "What does a model reference like provider/model actually mean?",
      options: [
        "There is only ever one AI, so it means nothing",
        "A folder path on your hard drive",
        "It names which provider serves which model — 'the AI' is a choice, not a single thing",
        "A password for your account"
      ],
      answer: 2,
      explain: "The AI is a menu, not a monolith: a provider hosts models, and provider/model picks one. You connect either with a plan login or an API key. Different models differ in speed, quality and cost — so the choice is yours to make."
    },
    {
      q: "Where should an API key live, and what must you never do?",
      options: [
        "Paste it into chat for everyone to see",
        "Commit it to git so it's safe forever",
        "In a .env file kept out of git by .gitignore; never commit it, and rotate it if it ever leaks",
        "Write it on your desk and nowhere else"
      ],
      answer: 2,
      explain: "Keys are passwords. Store them in .env, add .env to .gitignore, and reference them from config with {env:NAME} instead of hard-coding. Never paste a key into chat or a commit. If one leaks, rotate (replace) it immediately."
    },
    {
      q: "You only need small, simple edits. How should you choose a model tier?",
      options: [
        "Always pick the most expensive one for everything",
        "Pick a fast, cheap tier for easy work and save the stronger, pricier tier for hard reasoning",
        "Never use a model at all",
        "Pick randomly and hope for the best"
      ],
      answer: 1,
      explain: "Match the model to the job: free, local, or cheap tiers handle routine edits; reserve powerful (and more expensive) tiers for genuinely hard problems. Using the biggest model for every tiny task is how budgets disappear."
    },
    {
      q: "What is the context window, and how does compaction help?",
      options: [
        "A browser pop-up; close it to save money",
        "The amount of text a model can consider at once; compaction trims older chat so the window stays small and costs drop",
        "A type of monitor",
        "A setting that makes the model forget your project on purpose"
      ],
      answer: 1,
      explain: "The context window is everything the model can hold in view at once — bigger context costs more. Send only the files a task needs (use @file), and let compaction keep recent tokens while dropping old chatter, so you pay for what matters."
    },
    {
      q: "How do subagents affect cost, and what's the fix?",
      options: [
        "They're free and unlimited",
        "They cost nothing and need no scoping",
        "They run in fresh child sessions that spend tokens too — scope each one to a short, specific file list",
        "They replace your main model entirely"
      ],
      answer: 2,
      explain: "A subagent starts its own session and reads its own context, so every file it loads costs tokens. Give each subagent a tight scope ('only check these two files'), and check spend with stats --cost plus a provider spend limit."
    }
  ]
};