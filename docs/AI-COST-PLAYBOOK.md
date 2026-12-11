# Internal — build workflow

> **Not part of the public tutorial.** This is the maintainer/agent playbook for building the
> site efficiently. Do not link it from student pages; exclude it from the published site.

# AI Cost Playbook

A practical, teachable playbook for building with AI agents without burning tokens
(or money). These are the habits used to build this site — useful to readers, too.

The core idea: **tokens are the budget.** Every full-file paste, every re-read, and
every rambling prompt spends it. Structure the work so the AI reads less, writes
less, and repeats less.

## 1. Keep the main thread thin

The main conversation is the expensive "control room." Use it for decisions,
contracts, and coordination — not bulk work.

- Summarize instead of pasting: "chapters 4–6 are done; next is 7" beats dumping logs.
- Ask for outlines/plan first, then execute pieces.
- Keep a short status line at the top so a compacted context can resume fast.

## 2. Scope subagents with clear file ownership

Parallel work is cheap only when it doesn't collide.

- Give each subagent an explicit **file list** it owns ("chapters 02, 07, 14–16").
- State what it must **not** touch (shared CSS/JS, other chapters).
- One responsibility per subagent: content, verification, or visuals — not all three.
- If two agents need the same file, serialize it or split the file first.

## 3. Never paste whole files; read surgically

- Use **grep** to find the exact lines, then **read a window** around them.
- Use an **outline/structure** view before reading a long file.
- Read one **section** at a time; skip boilerplate headers you've seen.
- Ask the agent to report only the changed lines or a short diff.

## 4. Chunk writes

Write in small, checkable pieces rather than one giant rewrite.

- Create a section, verify it, then add the next.
- Use targeted edits/replacements over full-file rewrites.
- For long content, write to a temp file once and insert it, instead of retyping.
- Verify syntax after each chunk (`node --check`, HTML sanity, link checks).

## 5. Keep canonical docs short

Maintain three living documents and keep them small:

- **PLAN** — what we're building and the contracts (structure, data shapes).
- **PROGRESS** — what's done / in flight / next.
- **IMPLEMENTATION** — decisions, gotchas, and exact conventions.

Short and current beats long and stale. When context compaction happens, these are
the fast re-entry point.

## 6. Choose the right model for the job

Match cost to difficulty:

- **Small / local models — visual checks, simple QA, formatting.**
- **Cheap / fast "flash" models — bulk, repetitive edits, boilerplate, drafting.**
- **Strong / premium models — architecture, tricky debugging, final review.**

Don't pay premium prices to rename a variable. Don't trust a tiny model with system
design.

## 7. Avoid re-reading

Re-reading the same file is pure waste.

- Remember what you already learned; note it in the canonical docs.
- Re-read only the **changed** region, or when a result contradicts your notes.
- Prefer a targeted grep over "open the whole file again to be safe."

## 8. Respect context: tokens, windows, compaction

- A model has a **context window**; older turns may be summarized/compacted.
- Long inputs get truncated, so the **important instructions go first**.
- Keep prompts and tool output lean so key details survive compaction.
- When you feel the thread getting long, write a one-paragraph handoff summary.

## 9. Prompt brevity + explicit contracts

Short prompts with clear contracts get better, cheaper results.

- State the goal, constraints, and the exact output format.
- Define interfaces up front: file names, data shapes, naming, "don't touch X."
- Ask for the smallest correct change, not a rewrite.
- One task per prompt; don't bundle unrelated asks.

## 10. Prefer deterministic tools over hand work

Exact tasks should not consume model tokens at all.

- Use calculators/scripts for math, units, dates, and regex.
- Use linters, formatters, and syntax checkers instead of asking the model to eyeball.
- Use grep/glob and link checkers for "does this exist / is it broken?"
- Reserve the model for judgment and design, not deterministic transforms.

## 11. Measure before and after

You can't improve what you don't measure.

- Note token/cost estimates per phase (rough is fine).
- Compare approaches on a small task before scaling ("paste whole file" vs "grep +
  window").
- Track what caused rework — usually re-reading, vague prompts, or file collisions —
  and fix the habit, not just the symptom.

---

**TL;DR:** thin main thread, scoped owners, surgical reads, chunked writes, short
canonical docs, right-sized models, no re-reads, tight prompts, deterministic tools,
and measure. Cheap and fast comes from *process*, not from a magic model.
