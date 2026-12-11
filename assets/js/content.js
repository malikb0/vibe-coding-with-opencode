/* ============================================================
   VIBE CODER ACADEMY — content.js
   Single source of truth for site structure, levels, ranks.
   Quiz banks live in quizzes.js (grows per chapter phase).
   ============================================================ */
window.SITE = {
  name: "Vibe Coder Academy",
  logo: "⚡",
  tagline: "Zero to vibe coder — one quest at a time",

  levels: [
    { id: "l01", num: 1, file: "chapters/01-welcome-to-vibe-coding.html", title: "Welcome to the Vibe Jungle", emoji: "🌴", xp: 100, minutes: 8,
      blurb: "Meet your AI coding sidekick and learn the vibe coder mindset." },
    { id: "l02", num: 2, file: "chapters/02-first-boot.html", title: "First Boot", emoji: "🚀", xp: 100, minutes: 15,
      blurb: "Install OpenCode, take the TUI tour, fire your first prompt." },
    { id: "l03", num: 3, file: "chapters/03-prompt-fu.html", title: "Prompt Fu", emoji: "🗣️", xp: 100, minutes: 12,
      blurb: "The WHAT + WHERE + RULES formula for prompts that actually work." },
    { id: "l04", num: 4, file: "chapters/04-python-speedrun.html", title: "Python Speedrun", emoji: "🐍", xp: 150, minutes: 25,
      blurb: "Learn Python basics by building a number-guessing game." },
    { id: "l05", num: 5, file: "chapters/05-arcade-builder.html", title: "Arcade Builder", emoji: "🕹️", xp: 150, minutes: 30,
      blurb: "Build Snake with OpenCode and master the game loop." },
    { id: "l06", num: 6, file: "chapters/06-save-points-git.html", title: "Save Points: Git", emoji: "💾", xp: 150, minutes: 20,
      blurb: "Git = save points. GitHub = cloud saves. Never lose work again." },
    { id: "l07", num: 7, file: "chapters/07-agent-squad.html", title: "Agent Squad", emoji: "🤖", xp: 150, minutes: 18,
      blurb: "Two agents you drive — Build and Plan — plus helper subagents General & Explore." },
    { id: "l08", num: 8, file: "chapters/08-safety-mode.html", title: "Safety Mode", emoji: "🛡️", xp: 150, minutes: 18,
      blurb: "Permissions: teach OpenCode what it may and may not do." },
    { id: "l09", num: 9, file: "chapters/09-make-it-yours.html", title: "Make It Yours", emoji: "🎨", xp: 150, minutes: 20,
      blurb: "AGENTS.md, custom commands and skills — your own power-ups." },
    { id: "l10", num: 10, file: "chapters/10-mcp-superpowers.html", title: "MCP Superpowers", emoji: "🔌", xp: 150, minutes: 18,
      blurb: "Plug new abilities into your AI with MCP servers." },
    { id: "l11", num: 11, file: "chapters/11-mod-lab.html", title: "Mod Lab", emoji: "🧪", xp: 150, minutes: 25,
      blurb: "Script, mod and generate — level up your games with code." },
    { id: "l12", num: 12, file: "chapters/12-pro-workflow.html", title: "Pro Workflow", emoji: "🏆", xp: 200, minutes: 22,
      blurb: "Plan, build, test, commit. Debug like a professional." },
    { id: "l13", num: 13, file: "chapters/13-final-boss.html", title: "FINAL BOSS: Arcade Box", emoji: "👑", xp: 300, minutes: 60,
      blurb: "Combine everything into one polished capstone project." },
    { id: "l14", num: 14, file: "chapters/14-code-confidence.html", title: "Code Confidence", emoji: "🧠", xp: 200, minutes: 25,
      blurb: "Read code, debug it, test it and refactor it — the real coding skills." },
    { id: "l15", num: 15, file: "chapters/15-mission-control.html", title: "Mission Control", emoji: "🗂️", xp: 200, minutes: 25,
      blurb: "Plan projects, scope the work, track tasks and resources, and ship." },
    { id: "l16", num: 16, file: "chapters/16-ai-on-a-budget.html", title: "AI on a Budget", emoji: "💸", xp: 250, minutes: 30,
      blurb: "Providers, API keys, model choice, tokens, context, cost and subagents." }
  ],

  pages: [
    { id: "cheatsheet", file: "cheatsheet.html", title: "Cheatsheet", emoji: "🃏" }
  ],

  ranks: [
    { xp: 0, title: "Newbie", emoji: "🥚" },
    { xp: 200, title: "Prompt Rookie", emoji: "🐣" },
    { xp: 500, title: "Script Scout", emoji: "🔍" },
    { xp: 900, title: "Bug Slayer", emoji: "🐛" },
    { xp: 1300, title: "Code Knight", emoji: "⚔️" },
    { xp: 1700, title: "Code Wizard", emoji: "🧙" },
    { xp: 2000, title: "Vibe Lord", emoji: "👑" },
    { xp: 2300, title: "Code Sage", emoji: "🧠" },
    { xp: 2650, title: "Academy Legend", emoji: "🏅" }
  ],

  totalXp: 2650
};