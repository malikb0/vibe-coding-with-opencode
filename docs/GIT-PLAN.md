# Git & GitHub — gap analysis and completion plan

> The owner flagged this as incomplete. Two separate problems: (1) the **tutorial
> chapter (L6)** only teaches "save points" and skips most of a real Git/GitHub
> workflow; (2) **this repo is not a git repository**, so it cannot be published.

## A. Current state

- `git rev-parse --is-inside-work-tree` → **not a git repo**.
- `chapters/06-save-points-git.html` covers commit/save-point concepts and a simple
  timeline diagram only.
- `cheatsheet.html` has a short git block, not a workflow.
- No `.gitignore` history, no remote, no GitHub Pages setup (plan exists in
  [PUBLISHING.md](PUBLISHING.md)).

## B. What L6 must teach (content gaps)

Ordered as a kid-sized workflow. Each item should be a short, concrete command +
what it means, not a Git textbook.

1. **Why:** snapshots you can return to; shared history; backup; publishing.
2. **Install & identity:** install Git; `git config --global user.name`,
   `user.email`; check with `git config --list`.
3. **Start a project:** `git init`; what `.git/` is; `git status` as "what changed?".
4. **Save a snapshot:** `git add <file>` / `git add .`; `git commit -m "message"`;
   good commit messages (what + why).
5. **Look back:** `git log --oneline`; `git diff`; `git show`.
6. **Branches:** `git branch`, `git switch -c feature`, `git switch main`,
   `git merge feature`; branch = parallel save file.
7. **Undo:** `git restore <file>` (discard working change) vs `git revert <commit>`
   (safe undo of a published commit) vs OpenCode's per-session undo (not permanent).
8. **Remote & GitHub:** create account/repo; `git remote add origin <url>`;
   `git push -u origin main`; `git pull`.
9. **Ignore junk:** `.gitignore` for `node_modules/`, secrets, OS files; why secrets
   must never be committed.
10. **Collaboration:** clone, issues, pull requests, review, merge; a PR = "propose
    a save file and let someone check it".
11. **Publish:** GitHub Pages (Settings → Pages → deploy from branch); link to
    [PUBLISHING.md](PUBLISHING.md).
12. **Conflicts:** what a merge conflict is, how to read `<<<<<<<` markers, fix,
    `git add`, continue.
13. **Habits:** commit small; pull before push; never commit `.env`/keys.

Add a challenge checklist and a 5-question quiz (l06 already exists; update it to
match the new content). Consider a small "Git in 60 seconds" cheatsheet block.

## C. Repo bootstrap plan (project itself)

```bash
cd ~/projects/vibe-coding-with-opencode
git init -b main
# confirm .gitignore covers .DS_Store, node_modules/, *.log, /tmp
git add .
git commit -m "Initial Vibe Coder Academy site"
# create an empty GitHub repo, then:
git remote add origin git@github.com:<owner>/<repo>.git
git push -u origin main
```

Then follow [PUBLISHING.md](PUBLISHING.md): add `.nojekyll`, enable Pages from
`main` / root, verify the live URL, smoke-test all 17 pages, print, quiz, terminal.

## D. Acceptance

- L6 lets a beginner go from "no Git" to "my site is on GitHub Pages".
- Every command shown is accurate and copy-pasteable.
- No secrets or personal data in the repo or its history.
- Live site loads with working relative links over HTTPS.
