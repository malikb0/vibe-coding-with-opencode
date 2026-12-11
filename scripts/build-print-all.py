#!/usr/bin/env python3
"""Build print-all.html: the binder-ready complete tutorial.

Renders all 16 chapter pages with their real scripts (quizzes, terminal
demos, diagrams), extracts the chapter content, namespaces ids, and
writes one printable document. Re-run after editing chapters/quizzes/demos:

    python3 scripts/build-print-all.py
"""

from __future__ import annotations

from datetime import date
from html import escape
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "print-all.html"
CHAPTERS = sorted((ROOT / "chapters").glob("*.html"))


def file_url(path: Path) -> str:
    return path.resolve().as_uri()


EXTRACT_JS = r"""
(num) => {
  const wrap = document.querySelector('.wrap.chapter');
  if (!wrap) return null;

  const clone = wrap.cloneNode(true);
  clone.querySelectorAll('nav.pagenav, script').forEach(n => n.remove());

  const idMap = {};
  clone.querySelectorAll('[id]').forEach(n => {
    const old = n.id;
    const nid = 'l' + num + '-' + old;
    n.id = nid;
    idMap[old] = nid;
  });
  const mapTokens = (v) => (v || '').split(/\s+/).map(t => idMap[t] || t).join(' ');
  clone.querySelectorAll('[aria-labelledby]').forEach(n => n.setAttribute('aria-labelledby', mapTokens(n.getAttribute('aria-labelledby'))));
  clone.querySelectorAll('[aria-describedby]').forEach(n => n.setAttribute('aria-describedby', mapTokens(n.getAttribute('aria-describedby'))));
  clone.querySelectorAll('label[for]').forEach(n => {
    const v = n.getAttribute('for');
    if (idMap[v]) n.setAttribute('for', idMap[v]);
  });
  clone.querySelectorAll('a[href^="#"]').forEach(a => {
    const h = a.getAttribute('href').slice(1);
    if (idMap[h]) a.setAttribute('href', '#' + idMap[h]);
  });
  clone.querySelectorAll('[src]').forEach(n => {
    const v = n.getAttribute('src');
    if (v && v.startsWith('../')) n.setAttribute('src', v.slice(3));
  });
  clone.querySelectorAll('a[href]').forEach(a => {
    const v = a.getAttribute('href');
    if (v && v.startsWith('../')) a.setAttribute('href', v.slice(3));
  });

  const pick = (sel) => document.querySelector(sel);
  return {
    num,
    kicker: (pick('.hook .hook-kicker') || pick('.hook .lv-kicker') || {}).textContent || ('Level ' + num),
    title: (pick('.hook h1') || {}).textContent || ('Level ' + num),
    xp: (pick('.hook .chip.xp') || {}).textContent || '',
    time: (pick('.hook .chip.time') || {}).textContent || '',
    html: clone.outerHTML
  };
}
"""


def collect_levels() -> list[dict[str, str]]:
    levels: list[dict[str, str]] = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        for chapter in CHAPTERS:
            num = chapter.name.split("-", 1)[0]
            page.goto(file_url(chapter), wait_until="load", timeout=30000)
            page.wait_for_function(
                "document.querySelectorAll('#pagenav a').length > 0", timeout=15000
            )
            # Populate quiz answer keys (now rendered on init) and terminal transcripts.
            page.evaluate(
                """() => {
                  document.querySelectorAll('.terminal[data-demo]').forEach(h => {
                    if (h.__termRenderAll) h.__termRenderAll();
                  });
                }"""
            )
            page.wait_for_timeout(150)
            data = page.evaluate(EXTRACT_JS, num)
            if not data:
                raise SystemExit(f"No .wrap.chapter found in {chapter}")
            data["kicker"] = " ".join(data["kicker"].split())
            data["title"] = " ".join(data["title"].split())
            levels.append(data)
            print(f"  {chapter.name}: {len(data['html']):,} bytes")
        browser.close()
    return levels


def render(levels: list[dict[str, str]]) -> str:
    generated = date.today().isoformat()
    toc = "\n".join(
        '      <li><a href="#level-{num}">{num} · {title}</a> '
        '<span class="toc-meta">{xp} · {time}</span></li>'.format(
            num=lv["num"],
            title=escape(lv["title"]),
            xp=escape(lv["xp"]),
            time=escape(lv["time"]),
        )
        for lv in levels
    )
    body = "\n".join(
        '<section class="print-level" id="level-{num}">\n{html}\n</section>'.format(
            num=lv["num"], html=lv["html"]
        )
        for lv in levels
    )
    return f"""<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vibe Coder Academy — Complete Tutorial (Print)</title>
<meta name="description" content="Printable complete edition of Vibe Coder Academy: all 16 levels, quizzes, answer keys, diagrams, and terminal demos.">
<meta name="robots" content="noindex">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
<link rel="stylesheet" href="assets/css/print-all.css">
<link rel="stylesheet" href="assets/css/print.css" media="print">
</head>
<body>
<div class="print-toolbar">
  <a href="index.html">← Back to the academy</a>
  <button type="button" onclick="window.print()">🖨️ Print all 16 levels</button>
  <span class="spacer"></span>
  <span class="meta">16 levels · 2,650 XP · answer keys included</span>
</div>

<main class="print-shell">
  <header class="print-cover">
    <p class="kicker">Vibe Coder Academy · Complete Edition</p>
    <h1>Build real things with an AI coding agent</h1>
    <p class="note">I built this site for my 13-year-old kid, <strong>Haris Awais Awan</strong>, to learn how to direct an AI coding agent and build real things with it. It's shared publicly so any kid — or any curious beginner — can learn from it too.</p>
    <p>This printable edition includes all <strong>16 levels</strong>, the boss quizzes with answer keys, the terminal walkthroughs, and every diagram. Each level starts on a new page so it can go straight into a binder.</p>
    <p class="small">Generated from the live site on {generated}. For the interactive version, open <strong>index.html</strong>.</p>
  </header>

  <nav class="print-toc" aria-label="Contents">
    <h2>Contents</h2>
    <ol>
{toc}
    </ol>
  </nav>

{body}

  <footer class="print-cover" style="border-top:2px solid #1a1f36;border-bottom:0;margin-top:40px">
    <p class="small">Vibe Coder Academy — created for Haris Awais Awan, shared so other kids can learn. ⚡</p>
  </footer>
</main>
</body>
</html>
"""


def main() -> None:
    if len(CHAPTERS) != 16:
        raise SystemExit(f"Expected 16 chapter files, found {len(CHAPTERS)}")
    print(f"Rendering {len(CHAPTERS)} chapters…")
    levels = collect_levels()
    OUT.write_text(render(levels), encoding="utf-8")
    print(f"Wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
