/* ============================================================
   VIBE CODER ACADEMY — app.js  (chunk 1/3)
   Chrome injection (HUD + sidebar), theme, XP/ranks,
   toasts, confetti, level-up flash, pixel particles.
   Requires content.js (window.SITE) loaded first.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- storage keys & helpers ---------- */
  var LS_THEME = "vca-theme", LS_XP = "vca-xp", LS_DONE = "vca-done",
      LS_CHECKS = "vca-checks";

  function lsGet(k, d) {
    try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }
    catch (e) { return d; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }

  var PREFIX = location.pathname.indexOf("/chapters/") !== -1 ? "../" : "";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var CONF_COLORS = ["#2ee6ff", "#ff5ad1", "#a8ff5e", "#ffc14d", "#9d7bff", "#ff6b6b"];

  /* ---------- levels / ranks ---------- */
  function findLevel(id) {
    for (var i = 0; i < SITE.levels.length; i++) if (SITE.levels[i].id === id) return SITE.levels[i];
    return null;
  }
  function getXp() {
    var n = parseInt(localStorage.getItem(LS_XP) || "0", 10);
    return isNaN(n) ? 0 : n;
  }
  function getDone() { return lsGet(LS_DONE, {}); }
  function rankFor(xp) {
    var r = SITE.ranks[0];
    for (var i = 0; i < SITE.ranks.length; i++) if (xp >= SITE.ranks[i].xp) r = SITE.ranks[i];
    return r;
  }

  /* ---------- theme ---------- */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    lsSet(LS_THEME, t);
    var b = document.getElementById("themeToggle");
    if (b) {
      b.textContent = t === "dark" ? "🌙" : "☀️";
      b.title = t === "dark" ? "Switch to light mode" : "Switch to dark mode";
    }
  }
  function initTheme() {
    var t = lsGet(LS_THEME, null);
    if (t !== "dark" && t !== "light") {
      t = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    }
    document.documentElement.setAttribute("data-theme", t);
  }

  /* ---------- toast ---------- */
  var toastEl = null, toastTimer = null;
  function toast(ico, title, sub) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.innerHTML =
        '<span class="t-ico"></span><span><span class="t-main"></span><br><span class="t-sub"></span></span>';
      document.body.appendChild(toastEl);
    }
    toastEl.querySelector(".t-ico").textContent = ico;
    toastEl.querySelector(".t-main").textContent = title;
    toastEl.querySelector(".t-sub").textContent = sub || "";
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3800);
  }

  /* ---------- confetti + level-up flash ---------- */
  function confetti(n) {
    if (reduced) return;
    n = n || 70;
    for (var i = 0; i < n; i++) {
      var p = document.createElement("i");
      p.className = "confetti";
      p.style.left = (Math.random() * 100) + "vw";
      p.style.background = CONF_COLORS[i % CONF_COLORS.length];
      p.style.animationDuration = (2.2 + Math.random() * 1.8) + "s";
      p.style.animationDelay = (Math.random() * 0.7) + "s";
      if (Math.random() < 0.4) p.style.borderRadius = "50%";
      document.body.appendChild(p);
      (function (el) { setTimeout(function () { el.remove(); }, 5200); })(p);
    }
  }
  function flash() {
    if (reduced) return;
    var f = document.createElement("div");
    f.className = "levelup-flash";
    document.body.appendChild(f);
    requestAnimationFrame(function () { f.classList.add("show"); });
    setTimeout(function () {
      f.classList.remove("show");
      setTimeout(function () { f.remove(); }, 450);
    }, 750);
  }

  /* ---------- XP awarding ---------- */
  function updateHud() {
    var xp = getXp();
    var pct = Math.min(100, Math.round((xp / SITE.totalXp) * 100));
    var fill = document.querySelector(".xp-fill");
    var label = document.querySelector(".xp-label");
    var badge = document.querySelector(".hud-rank");
    if (fill) fill.style.width = pct + "%";
    if (label) label.textContent = xp + " / " + SITE.totalXp + " XP";
    if (badge) {
      var r = rankFor(xp);
      badge.textContent = r.emoji + " " + r.title;
    }
    var done = getDone();
    document.querySelectorAll(".side-item").forEach(function (a) {
      var id = a.getAttribute("data-level");
      if (id && done[id]) a.classList.add("done");
    });
  }
  function awardXp(levelId) {
    var lv = findLevel(levelId);
    if (!lv) return false;
    var done = getDone();
    if (done[levelId]) return false;
    var before = rankFor(getXp()).title;
    done[levelId] = true;
    lsSet(LS_DONE, done);
    localStorage.setItem(LS_XP, String(getXp() + lv.xp));
    updateHud();
    confetti();
    toast("⭐", "+" + lv.xp + " XP!", lv.emoji + " " + lv.title + " complete!");
    var after = rankFor(getXp()).title;
    if (after !== before) {
      flash();
      setTimeout(function () {
        var r = rankFor(getXp());
        toast("🎖️", "RANK UP!", "You are now " + r.title + " " + r.emoji);
      }, 1000);
    }
    return true;
  }

  /* ---------- HUD ---------- */
  function buildHud() {
    var h = document.createElement("header");
    h.className = "hud";
    h.innerHTML =
      '<button class="hud-burger" id="burger" aria-label="Open quest map">☰</button>' +
      '<a class="hud-logo" href="' + PREFIX + 'index.html"><span class="bolt">⚡</span>' +
      '<span class="hud-name">' + SITE.name + "</span></a>" +
      '<div class="hud-xp" title="Your XP"><div class="xp-track"><div class="xp-fill"></div></div>' +
      '<span class="xp-label"></span></div>' +
      '<div class="hud-rank" title="Your rank"></div>' +
      '<button class="hud-theme" id="themeToggle" aria-label="Toggle dark or light theme">🌙</button>' +
      '<button class="hud-theme" id="printBtn" aria-label="Print this page" title="Print this page">🖨️</button>';
    document.body.insertBefore(h, document.body.firstChild);
  }

  /* ---------- sidebar quest map ---------- */
  function buildSidebar() {
    var done = getDone();
    var here = location.pathname.split("/").pop();
    var items = SITE.levels.map(function (lv) {
      var cls = "side-item" + (lv.file.split("/").pop() === here ? " active" : "") + (done[lv.id] ? " done" : "");
      return '<li><a class="' + cls + '" data-level="' + lv.id + '" href="' + PREFIX + lv.file + '">' +
        '<span class="num">' + String(lv.num).padStart(2, "0") + "</span>" +
        '<span class="emoji">' + lv.emoji + '</span>' +
        '<span class="stitle">' + lv.title + "</span>" +
        '<span class="star" aria-hidden="true">⭐</span></a></li>';
    }).join("");
    var extras = SITE.pages.map(function (p) {
      var act = p.file.split("/").pop() === here ? ' style="color:var(--cyan)"' : "";
      return '<a href="' + PREFIX + p.file + '"' + act + ">" + p.emoji + " " + p.title + "</a>";
    }).join("");
    var homeActive = here === "" || here === "index.html";
    var homeCls = "side-home" + (homeActive ? " active" : "");
    var nav = document.createElement("nav");
    nav.className = "sidebar";
    nav.id = "sidebar";
    nav.setAttribute("aria-label", "Site navigation and quest map");
    nav.innerHTML =
      '<a class="' + homeCls + '" href="' + PREFIX + 'index.html"' +
      (homeActive ? ' aria-current="page"' : "") + ">🏠 <span>Home</span></a>" +
      '<a class="side-print" href="' + PREFIX + 'print-all.html" target="_blank" rel="noopener" title="Open a printable copy of all 16 levels">🖨️ <span>Print all 16 levels</span></a>' +
      '<div class="side-title">QUEST MAP</div><ul class="side-list">' + items + "</ul>" +
      '<div class="side-foot">' +
      extras +
      '<button id="resetProgress" title="Erase XP, stars and quiz progress">🧹 Reset progress</button></div>';
    var main = document.querySelector(".main");
    if (main) document.body.insertBefore(nav, main);
    else document.body.insertBefore(nav, document.body.children[1] || null);

    var bd = document.createElement("div");
    bd.className = "backdrop";
    bd.id = "backdrop";
    document.body.appendChild(bd);

    var burger = document.getElementById("burger");
    function closeDrawer() { nav.classList.remove("open"); bd.classList.remove("show"); }
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      bd.classList.toggle("show", open);
    });
    bd.addEventListener("click", closeDrawer);
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeDrawer();
    });
    document.getElementById("resetProgress").addEventListener("click", function () {
      if (!confirm("Erase all XP, stars and quiz progress? (Theme stays.)")) return;
      [LS_XP, LS_DONE, LS_CHECKS].forEach(lsDel);
      updateHud();
      document.querySelectorAll(".check-row input").forEach(function (c) { c.checked = false; });
      document.querySelectorAll(".side-item").forEach(function (a) { a.classList.remove("done"); });
      if (window.VCA_REINIT_QUIZZES) window.VCA_REINIT_QUIZZES();
      toast("🧹", "Progress reset", "Fresh start, champ!");
    });
  }

  /* ---------- chrome wiring ---------- */
  function wireChrome() {
    var tt = document.getElementById("themeToggle");
    if (tt) {
      tt.textContent = currentTheme() === "dark" ? "🌙" : "☀️";
      tt.addEventListener("click", function () {
        applyTheme(currentTheme() === "dark" ? "light" : "dark");
      });
    }
    var pb = document.getElementById("printBtn");
    if (pb) pb.addEventListener("click", function () { window.print(); });
  }

  /* ---------- hero pixel particles ---------- */
  function initPixels() {
    if (reduced) return;
    document.querySelectorAll(".pixels").forEach(function (box) {
      for (var i = 0; i < 14; i++) {
        var p = document.createElement("i");
        var s = 6 + Math.round(Math.random() * 6);
        p.style.left = (4 + Math.random() * 92) + "%";
        p.style.top = (35 + Math.random() * 65) + "%";
        p.style.width = s + "px";
        p.style.height = s + "px";
        p.style.background = CONF_COLORS[i % CONF_COLORS.length];
        p.style.animationDuration = (7 + Math.random() * 8) + "s";
        p.style.animationDelay = (Math.random() * 9) + "s";
        box.appendChild(p);
      }
    });
  }

  /* exposed for later chunks + page scripts */
  window.VCA = {
    toast: toast, confetti: confetti, flash: flash,
    getXp: getXp, getDone: getDone, rankFor: rankFor,
    updateHud: updateHud, awardXp: awardXp, findLevel: findLevel,
    lsGet: lsGet, lsSet: lsSet, PREFIX: PREFIX, reduced: reduced
  };
  /* ============================================================
     Chunk 2/3 · quiz engine, manual complete, challenge checks,
     copy buttons
     ============================================================ */
  var KEYS = ["A", "B", "C", "D", "E", "F"];

  function initQuizzes() {
    document.querySelectorAll(".quiz[data-quiz]").forEach(function (root) {
      var id = root.getAttribute("data-quiz");
      var bank = (window.QUIZZES || {})[id];
      if (!bank || !bank.length) { renderManualComplete(root, id); return; }
      root.quizState = { qi: 0, score: 0, wrong: 0, locked: false };
      renderQuestion(root, id);
      var keyHost = document.createElement("div");
      keyHost.className = "quiz-key-host";
      root.parentNode.insertBefore(keyHost, root.nextSibling);
      renderQuizKey(keyHost, id);
    });
  }

  function renderQuestion(root, id) {
    var bank = window.QUIZZES[id];
    var st = root.quizState;
    var q = bank[st.qi];
    root.innerHTML =
      '<div class="quiz-head"><span class="quiz-ico">🕹️</span><strong>BOSS QUIZ</strong>' +
      '<span class="quiz-progress">Q ' + (st.qi + 1) + " / " + bank.length + "</span></div>" +
      '<p class="quiz-q">' + q.q + "</p>" +
      '<div class="quiz-opts">' +
      q.options.map(function (o, i) {
        return '<button type="button" class="quiz-opt" data-i="' + i + '">' +
          '<span class="key">' + KEYS[i] + "</span><span>" + o + "</span></button>";
      }).join("") +
      "</div>" +
      '<div class="quiz-explain" role="status"></div>' +
      '<div class="quiz-foot"><button type="button" class="btn btn-primary quiz-next" hidden></button></div>';
    var opts = Array.prototype.slice.call(root.querySelectorAll(".quiz-opt"));
    var explain = root.querySelector(".quiz-explain");
    var nextBtn = root.querySelector(".quiz-next");
    st.wrong = 0;
    st.locked = false;

    function lockAll() { opts.forEach(function (b) { b.disabled = true; }); }
    function showNext() {
      st.locked = true;
      lockAll();
      nextBtn.hidden = false;
      nextBtn.textContent = st.qi + 1 < bank.length ? "Next question →" : "See my result 🏁";
      nextBtn.addEventListener("click", function () {
        st.qi += 1;
        if (st.qi < bank.length) renderQuestion(root, id);
        else showResult(root, id);
      });
    }
    opts.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (st.locked) return;
        var pick = parseInt(btn.getAttribute("data-i"), 10);
        if (pick === q.answer) {
          btn.classList.add("correct");
          st.score += 1;
          explain.innerHTML = "✅ <strong>Nailed it!</strong> " + q.explain;
          explain.classList.add("show");
          showNext();
        } else {
          btn.classList.add("wrong");
          btn.disabled = true;
          st.wrong += 1;
          if (st.wrong >= 3) {
            opts[q.answer].classList.add("correct");
            explain.innerHTML = "💡 <strong>No worries — here's the deal:</strong> " + q.explain;
            explain.classList.add("show");
            showNext();
          } else {
            var left = 3 - st.wrong;
            explain.innerHTML = "🔁 Not quite — try again! (" + left + (left === 1 ? " try" : " tries") + " left)";
            explain.classList.add("show");
          }
        }
      });
    });
  }

  function showResult(root, id) {
    var bank = window.QUIZZES[id];
    var st = root.quizState;
    var pct = Math.round((st.score / bank.length) * 100);
    var pass = pct >= 70;
    root.innerHTML =
      '<div class="quiz-head"><span class="quiz-ico">🏁</span><strong>RESULT</strong></div>' +
      '<div class="quiz-result show">' +
      '<div class="big">' + (pass ? "🎉" : "💪") + "</div>" +
      "<h3>" + (pass ? "BOSS DEFEATED!" : "So close!") + "</h3>" +
      "<p>You got <strong>" + st.score + " / " + bank.length + "</strong> (" + pct + "%)." +
      (pass ? "" : " You need 70% — review the chapter and give it another shot!") + "</p>" +
      (pass ? "" : '<button type="button" class="btn btn-ghost" id="quizRetry">🔁 Try again</button>') +
      "</div>";
    if (pass) {
      var won = awardXp(id);
      if (!won) toast("⭐", "Already completed", "XP banked earlier — great memory!");
    } else {
      var r = document.getElementById("quizRetry");
      if (r) r.addEventListener("click", function () {
        root.quizState = { qi: 0, score: 0, wrong: 0, locked: false };
        renderQuestion(root, id);
      });
    }
  }

  function renderQuizKey(host, id) {
    var bank = window.QUIZZES[id];
    var key = document.createElement("div");
    key.className = "quiz-key";
    key.innerHTML = "<h4>🔑 Answer key (print!)</h4><ol>" + bank.map(function (q) {
      return "<li><strong>" + q.q + "</strong><br>✅ " + q.options[q.answer] + "</li>";
    }).join("") + "</ol>";
    host.appendChild(key);
  }

  function renderManualComplete(root, id) {
    var isDone = !!getDone()[id];
    root.innerHTML =
      '<div class="quiz-head"><span class="quiz-ico">🏁</span><strong>FINAL CHECK</strong></div>' +
      "<p>No quiz here — the boss is the project itself. Built it? Ran it? Committed it? Then claim your XP!</p>" +
      (isDone
        ? '<div class="quiz-result show"><div class="big">✅</div><p>Completed — XP already banked!</p></div>'
        : '<button type="button" class="btn btn-primary" id="manualDone">👑 Mark chapter complete</button>');
    var b = document.getElementById("manualDone");
    if (b) b.addEventListener("click", function () {
      awardXp(id);
      renderManualComplete(root, id);
    });
  }

  /* ---------- challenge checkboxes (persisted) ---------- */
  function initChecks() {
    var saved = lsGet(LS_CHECKS, {});
    document.querySelectorAll(".check-row input").forEach(function (c) {
      var key = c.getAttribute("data-check");
      if (!key) return;
      c.checked = !!saved[key];
      c.addEventListener("change", function () {
        saved[key] = c.checked;
        lsSet(LS_CHECKS, saved);
        if (c.checked) toast("✅", "Nice!", "Challenge checked off.");
      });
    });
  }

  /* ---------- copy buttons for code blocks ---------- */
  function copyFallback(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) {}
    ta.remove();
  }
  function initCopy() {
    document.querySelectorAll(".code-block").forEach(function (block) {
      var pre = block.querySelector("pre");
      if (!pre || block.querySelector(".copy-btn")) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.textContent = "📋 Copy";
      var head = block.querySelector(".code-head");
      (head || block).appendChild(btn);
      btn.addEventListener("click", function () {
        var text = pre.innerText;
        var done = function () {
          btn.textContent = "✅ Copied!";
          setTimeout(function () { btn.textContent = "📋 Copy"; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { copyFallback(text, done); });
        } else copyFallback(text, done);
      });
    });
  }

  /* ============================================================
     Chunk 3/3 · reveal, pagenav, boot
     ============================================================ */

  /* ---------- scroll reveal ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (reduced || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- prev / next chapter nav ---------- */
  function initPagenav() {
    var host = document.getElementById("pagenav");
    if (!host || !window.SITE) return;
    var attr = document.body ? document.body.getAttribute("data-level") : null;
    if (!attr || !/^l\d+$/.test(attr)) return;
    var num = parseInt(attr.slice(1), 10);
    var idx = -1;
    for (var i = 0; i < SITE.levels.length; i++) {
      if (SITE.levels[i].num === num) { idx = i; break; }
    }
    if (idx === -1) return;
    var html = "";
    if (idx > 0) {
      var prev = SITE.levels[idx - 1];
      html += '<a href="' + PREFIX + prev.file + '">' +
        '<span class="dir">← Previous</span>' +
        '<span class="ttl">' + prev.emoji + " " + prev.title + "</span></a>";
    }
    if (idx < SITE.levels.length - 1) {
      var next = SITE.levels[idx + 1];
      html += '<a class="next" href="' + PREFIX + next.file + '">' +
        '<span class="dir">Next →</span>' +
        '<span class="ttl">' + next.emoji + " " + next.title + "</span></a>";
    }
    host.innerHTML = html;
  }

  /* ---------- on-this-page rail (large screens) ---------- */
  function initRail() {
    var wrap = document.querySelector(".wrap.chapter");
    var attr = document.body ? document.body.getAttribute("data-level") : null;
    if (!wrap || !attr) return;
    var heads = wrap.querySelectorAll("section.quest[id] h2");
    if (heads.length < 2) return;
    var items = "";
    heads.forEach(function (h) {
      var sec = h.closest("section.quest");
      if (!sec || !sec.id) return;
      var txt = h.textContent.replace(/^[^A-Za-z0-9]+/, "").trim();
      items += '<a href="#' + sec.id + '">' + txt + "</a>";
    });
    if (!items) return;
    var aside = document.createElement("aside");
    aside.className = "chapter-rail";
    aside.setAttribute("aria-label", "On this page");
    aside.innerHTML =
      '<div class="rail-card"><p class="rail-title">On this page</p>' +
      '<nav class="rail-nav">' + items + "</nav>" +
      '<a class="rail-top" href="#">Back to top ↑</a></div>';
    wrap.insertBefore(aside, wrap.firstChild);
    var links = {};
    aside.querySelectorAll(".rail-nav a").forEach(function (a) {
      links[a.getAttribute("href").slice(1)] = a;
    });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
          if (links[en.target.id]) links[en.target.id].classList.add("active");
        });
      }, { rootMargin: "-18% 0px -72% 0px", threshold: 0 });
      Object.keys(links).forEach(function (id) {
        var s = document.getElementById(id);
        if (s) io.observe(s);
      });
    }
  }

  /* ---------- boot ---------- */
  function boot() {
    initTheme();
    buildHud();
    buildSidebar();
    wireChrome();
    updateHud();
    initPixels();
    initQuizzes();
    initChecks();
    initCopy();
    initReveal();
    initRail();
    initPagenav();
    if (window.TerminalDemo) window.TerminalDemo.initAll();
  }

  window.VCA.initQuizzes = initQuizzes;
  window.VCA_REINIT_QUIZZES = initQuizzes;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
