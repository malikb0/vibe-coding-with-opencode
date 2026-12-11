# Publishing Vibe Coder Academy on GitHub Pages

> **Published:** <https://malikb0.github.io/vibe-coding-with-opencode/> (2026-12-11,
> `main` / root). Keep this document as the re-publish checklist.

This site is a **static site**: plain HTML, CSS, JS, and images with **no build
step**. That makes GitHub Pages a natural host. Follow the steps below in order.

## 1. Prerequisites

- A GitHub account (free).
- `git` installed and configured with your name and email.
- The project runs locally first (open `index.html`, or `python3 -m http.server`; on
  Windows use `python -m http.server`).

## 2. Decide what must NOT be published

GitHub Pages with "deploy from a branch / root" serves **every committed file**.
Before the first commit, make sure the public tree is clean:

- **No certificate.** Removed intentionally (the author does not want their name
  certifying completions publicly). Confirm:
  ```bash
  grep -rn "certificate" --include=*.html --include=*.js .   # expect no hits
  ```
- **No internal notes.** They live in a local-only `internal/` folder that is
  gitignored. Never commit or publish it.
- **No model config in the tutorial.** The student pages must not name the
  maintainer's local/provider setup. The real OpenCode screenshots are captured with
  a public model and contain no private MCP/provider details.
- **No secrets.** No API keys, tokens, passwords, `.env`, or credentials.
- **No private paths.** No absolute home-folder paths (the kind that reveal your
  username or machine) in committed files.

Regenerate the complete printable edition after chapter/quiz/demo edits:
```bash
python3 scripts/build-print-all.py
```
Then run the included leak check before every push:
```bash
bash scripts/leak-check.sh
```
It scans publishable HTML/JS/CSS/MD (excluding `internal/`) for private paths,
local endpoints, keys, and environment details, and exits non-zero on a hit.

**Publishable set (expected):** `index.html`, `chapters/`, `cheatsheet.html`,
`print-all.html`, `assets/`, `404.html`, `.nojekyll`, `LICENSE`, `README.md`,
`docs/` (scrubbed), `scripts/leak-check.sh`. **Never publish:** `internal/`, `.env`, keys, or any
local-only notes.

## 3. Create the repository

Create a new repo named **`vibe-coding-with-opencode`** under **`malikb0`**. Keep it **public**
for Pages on a free account. Do not initialize with a README if you already have
one locally.

Target URL: <https://malikb0.github.io/vibe-coding-with-opencode/>

## 4. Add `.gitignore`

A starter `.gitignore` is included at the repo root:

```
.DS_Store
node_modules/
*.log
/tmp

# local-only notes and secrets (never commit or publish)
internal/
.env
.env.*
*.env
*.key
*.pem
```

Adjust as needed, but never ignore files the site actually needs.

## 5. Add `.nojekyll`

GitHub Pages runs Jekyll by default, which ignores files/folders that begin with an
underscore and can interfere with plain static sites. Add an empty `.nojekyll` file
at the repo root:

```bash
touch .nojekyll
```

## 6. Commit and push

### Option A — GitHub CLI (recommended)

```bash
gh auth login
gh repo create malikb0/vibe-coding-with-opencode --public --source=. --remote=origin --push
```

`gh repo create` initializes the repo, creates the remote, and pushes `main` in one
step. Then enable Pages from the CLI:

```bash
gh api --method POST repos/malikb0/vibe-coding-with-opencode/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

If Pages is already enabled, use `--method PUT` instead of `POST`.

### Option B — plain Git

```bash
git init -b main
git add .
git commit -m "Initial commit: Vibe Coder Academy"
git remote add origin https://github.com/malikb0/vibe-coding-with-opencode.git
git push -u origin main
```

## 7. Enable GitHub Pages

In the repo: **Settings → Pages**

- **Source:** Deploy from a branch
- **Branch:** `main`
- **Folder:** `/ (root)`
- Save.

Wait a minute or two. Your site appears at:

```
https://malikb0.github.io/vibe-coding-with-opencode/
```

## 8. Verify relative links over HTTPS

Because Pages serves from a subpath (`/<repo>/`), the site must use **relative**
links only (`chapters/01-...html`, `assets/css/style.css`, `../cheatsheet.html`).
Do not introduce root-absolute paths like `/assets/...`. Click through:

- Home → every level card
- Sidebar items and prev/next pagenav
- Cheatsheet from the sidebar and chapter footers
- Fonts load (network tab) over HTTPS

## 9. Custom domain (optional)

- Add a `CNAME` file at the repo root containing just your domain, e.g.
  `academy.example.com`.
- Configure the DNS record with your registrar (a `CNAME` to
  `<you>.github.io` for subdomains, or `A`/`AAAA` records for an apex domain).
- In **Settings → Pages**, enter the custom domain and enable **Enforce HTTPS**.

## 10. 404 handling

The site ships a themed `404.html` at the root. GitHub Pages serves it
automatically for missing paths on a project site, but **only** if it lives at the
repository root. Confirm it exists and its links (home / cheatsheet) are relative.

> Caveat: on a project site, a 404 served for a *deep* missing path (e.g.
> `/repo/a/b`) resolves relative asset URLs from that deep path, so styles may not
> load. If that matters to you, switch `404.html` assets to root-relative paths for
> your repo (`/repo/assets/...`) or publish on a custom domain.

## 11. SEO and metadata pass

- Every page has a unique `<title>` and `<meta name="description">`. Review them.
- Add an Open Graph / social preview if you want nicer link unfurls
  (`og:title`, `og:description`, `og:image`).
- Keep headings in order (`h1` once per page, then `h2`/`h3`).
- Consider a `sitemap.xml` and `robots.txt` if you want search engines to index it.

## 12. Accessibility pass

- Keyboard: can you reach every link, button, quiz option, and checkbox with Tab?
- Focus states are visible.
- Images have appropriate `alt` text (decorative art uses `alt=""`).
- Color contrast in **both** dark and light themes.
- Respect `prefers-reduced-motion` (animations should calm down).
- Screen-reader spot check the quest map and quizzes.

## 13. Performance pass

- Font `<link rel="preconnect">` hints are present for Google Fonts.
- Hero image declares `width`/`height` to avoid layout shift; keep images reasonably
  sized (the hero art is decorative, so optimize/compress it).
- Avoid render-blocking surprises: scripts load at the end of `<body>`.
- Test on a throttled connection (DevTools → Network → Slow 4G).

## 14. Post-publish QA checklist

- [ ] All **16 chapters** resolve (no 404).
- [ ] `cheatsheet.html` resolves from every page.
- [ ] `404.html` shows for a bad URL.
- [ ] No broken links anywhere (use a link checker or click through).
- [ ] Dark **and** light themes both look right.
- [ ] Mobile layout works at ~360px wide; sidebar drawer opens/closes.
- [ ] Print preview is clean (quiz answer keys, no broken layout).
- [ ] Boss quizzes work; XP/ranks persist across reloads.
- [ ] Terminal demos play and step correctly.
- [ ] Fonts and images load over HTTPS.

## 15. Maintenance

- Keep the **LICENSE** in place and visible; it is proprietary/educational.
- If you add analytics, add a matching **privacy note** (and keep it kid-friendly).
  Otherwise, prefer **no trackers** for a children's site.
- When adding levels, update `assets/js/content.js` (levels, `totalXp`, ranks) and
  the level cards in `index.html` together so the counts stay consistent.
- Watch for **line length / readability** in chapter copy: short paragraphs and
  scannable lists read better for younger learners.
- Keep a few **screenshots** (desktop + mobile) handy for the README or a release
  note; they double as a visual regression reference.
