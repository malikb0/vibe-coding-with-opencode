/* ============================================================
   VIBE CODER ACADEMY — terminal.js
   Playback engine for <div class="terminal" data-demo="ID"> hosts.
   Reads scripts from window.DEMOS (demos.js) and plays them back
   as an animated terminal session. Classic script — no modules,
   no fetch, works from file://.

   DOM built per host:
     .term-bar      -> span.dots (3x <i>) + span.term-title
     .term-body     -> .term-line rows (.t-user/.t-think/.t-tool/
                       .t-out/.t-ok/.t-err/.t-add/.t-del)
     .term-controls -> buttons: ▶ Play / ⏭ Step / ⏮ Back / 🔁 Replay

   Line types: user (typewriter ~16-40ms/char), think (text + ●●●
   dots), tool ("● " + text), out/ok/err/add/del (instant),
   wait (pause for ms without rendering).
   prefers-reduced-motion -> everything renders instantly.
   ============================================================ */
(function () {
  "use strict";

  var PLAY_LABEL = "▶ Play";
  var PAUSE_LABEL = "⏸ Pause";

  /* ms to wait AFTER a line completes, before the next one starts */
  var DELAYS = { think: 700, tool: 450, out: 260, ok: 350, err: 350, add: 200, del: 200, user: 380 };
  var LINE_CLASS = { user: "t-user", think: "t-think", tool: "t-tool", out: "t-out", ok: "t-ok", err: "t-err", add: "t-add", del: "t-del" };

  function el(tag, cls) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    return n;
  }
  function text(v) { return v == null ? "" : String(v); }
  function lineClass(t) { return LINE_CLASS[t] || "t-out"; }
  function delayFor(t) { return typeof DELAYS[t] === "number" ? DELAYS[t] : 260; }
  function prefersReduced() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function initOne(host) {
    if (host.getAttribute("data-demo-init") === "1") return; /* idempotent */
    host.setAttribute("data-demo-init", "1");

    var id = host.getAttribute("data-demo") || "";
    var demo = window.DEMOS ? window.DEMOS[id] : null;
    var reduced = prefersReduced();

    /* ---- chrome: title bar + body + controls ---- */
    var bar = el("div", "term-bar");
    var dots = el("span", "dots");
    dots.appendChild(el("i")); dots.appendChild(el("i")); dots.appendChild(el("i"));
    var titleEl = el("span", "term-title");
    titleEl.textContent = demo && demo.title ? text(demo.title) : "terminal";
    bar.appendChild(dots);
    bar.appendChild(titleEl);

    var body = el("div", "term-body");

    var controls = el("div", "term-controls");
    var btnPlay = el("button"); btnPlay.type = "button"; btnPlay.textContent = PLAY_LABEL;
    var btnStep = el("button"); btnStep.type = "button"; btnStep.textContent = "⏭ Step";
    var btnBack = el("button"); btnBack.type = "button"; btnBack.textContent = "⏮ Back";
    var btnReplay = el("button"); btnReplay.type = "button"; btnReplay.textContent = "🔁 Replay";
    controls.appendChild(btnPlay);
    controls.appendChild(btnStep);
    controls.appendChild(btnBack);
    controls.appendChild(btnReplay);

    host.appendChild(bar);
    host.appendChild(body);
    host.appendChild(controls);

    /* ---- missing/unknown demo id: error line + dead controls ---- */
    if (!demo) {
      var errLine = el("div", "term-line t-err");
      errLine.textContent = 'demo script "' + id + '" not found (demos.js)';
      body.appendChild(errLine);
      var dead = [btnPlay, btnStep, btnBack, btnReplay];
      for (var d = 0; d < dead.length; d++) dead[d].disabled = true;
      return;
    }
    var script = Array.isArray(demo.script) ? demo.script : [];
    /* ---- playback state ----
       idx      = lines started; next line to play is script[idx]
       playing  = true while auto-advancing
       stepping = true when the current line was started by Step
       done     = script fully played
       timer    = the single pending timeout (always cleared on any
                  state change, so pause/step/replay never overlap)
       typing   = {typed, text, ci, i} while a user line is mid-type */
    var state = { idx: 0, playing: false, stepping: false, done: false, timer: null, typing: null };

    function clearTimer() {
      if (state.timer !== null) { clearTimeout(state.timer); state.timer = null; }
    }
    function scrollBottom() { body.scrollTop = body.scrollHeight; }
    function setPlayLabel(label) { btnPlay.textContent = label; }

    /* render one line with no animation (Back, Replay, reduced motion) */
    function appendInstant(i) {
      var line = script[i];
      if (!line) return;
      var t = line.t;
      if (!t || t === "wait") return;
      var s = text(line.s);
      var div = el("div", "term-line " + lineClass(t));
      if (t === "user") {
        var ps1 = el("span", "ps1"); ps1.textContent = "❯ ";
        var typed = el("span", "typed"); typed.textContent = s;
        div.appendChild(ps1); div.appendChild(typed);
      } else if (t === "think") {
        div.textContent = s;
        var td = el("span", "think-dots");
        for (var k = 0; k < 3; k++) { var dot = el("i"); dot.textContent = "●"; td.appendChild(dot); }
        div.appendChild(td);
      } else if (t === "tool") {
        div.textContent = "● " + s;
      } else {
        div.textContent = s;
      }
      body.appendChild(div);
      scrollBottom();
    }

    /* wipe the body and re-render lines 0..n-1 instantly */
    function renderUpTo(n) {
      clearTimer();
      state.typing = null;
      state.stepping = false;
      body.textContent = "";
      for (var i = 0; i < n; i++) appendInstant(i);
    }

    function finish() {
      state.playing = false;
      state.done = true;
      setPlayLabel(PLAY_LABEL);
    }

    function next(i) {
      if (i >= script.length) { finish(); return; }
      startLine(i);
    }

    /* called when a line has fully rendered (or its wait elapsed) */
    function lineDone(i) {
      if (state.stepping) { state.stepping = false; setPlayLabel(PLAY_LABEL); return; }
      if (state.idx >= script.length) { finish(); return; }
      var t = script[i] ? script[i].t : "out";
      state.timer = setTimeout(function () { state.timer = null; next(state.idx); }, delayFor(t));
    }

    /* typewriter tick for user lines */
    function tick() {
      state.timer = null;
      var tp = state.typing;
      if (!tp) return;
      if (tp.ci < tp.text.length) {
        tp.typed.textContent += tp.text.charAt(tp.ci);
        tp.ci += 1;
        scrollBottom();
        state.timer = setTimeout(tick, 16 + Math.random() * 24); /* ~16-40ms/char */
      } else {
        state.typing = null;
        lineDone(tp.i);
      }
    }

    function startLine(i) {
      state.timer = null;
      var line = script[i];
      state.idx = i + 1;
      var t = line ? line.t : null;

      if (!t || t === "wait") {
        var ms = (t === "wait" && typeof line.ms === "number" && line.ms >= 0) ? line.ms : 400;
        state.timer = setTimeout(function () {
          state.timer = null;
          if (state.stepping) { state.stepping = false; setPlayLabel(PLAY_LABEL); return; }
          next(i + 1);
        }, ms);
        return;
      }

      if (t === "user" && !reduced) {
        var div = el("div", "term-line t-user");
        var ps1 = el("span", "ps1"); ps1.textContent = "❯ ";
        var typed = el("span", "typed");
        var cur = el("span", "term-cursor");
        div.appendChild(ps1); div.appendChild(typed); div.appendChild(cur);
        body.appendChild(div);
        scrollBottom();
        state.typing = { typed: typed, text: text(line.s), ci: 0, i: i };
        state.timer = setTimeout(tick, 16 + Math.random() * 24);
        return;
      }

      appendInstant(i);
      lineDone(i);
    }

    /* ---- controls ---- */
    function pause() {
      clearTimer();
      state.playing = false;
      state.stepping = false;
      setPlayLabel(PLAY_LABEL);
    }

    function play() {
      if (state.playing) { pause(); return; } /* toggle -> pause */
      state.playing = true;
      state.stepping = false;
      setPlayLabel(PAUSE_LABEL);
      if (reduced) { renderUpTo(script.length); finish(); return; }
      if (state.done || state.idx >= script.length) { /* ended -> restart from empty */
        state.done = false;
        state.idx = 0;
        renderUpTo(0);
      }
      if (state.typing) { state.timer = setTimeout(tick, 120); return; } /* resume mid-typewriter */
      if (state.idx >= script.length) { finish(); return; }
      startLine(state.idx);
    }

    function step() {
      clearTimer();
      state.playing = false;
      state.stepping = false;
      setPlayLabel(PLAY_LABEL);
      if (state.typing) { /* finish the half-typed line instantly; don't advance */
        state.typing.typed.textContent = state.typing.text;
        state.typing = null;
        scrollBottom();
        return;
      }
      if (state.idx >= script.length) return;
      state.stepping = true;
      startLine(state.idx);
    }

    function back() {
      clearTimer();
      state.playing = false;
      state.done = false;
      setPlayLabel(PLAY_LABEL);
      if (state.idx > 0) state.idx -= 1;
      renderUpTo(state.idx);
    }

    function replay() {
      clearTimer();
      state.playing = false;
      state.done = false;
      state.stepping = false;
      state.typing = null;
      state.idx = 0;
      body.textContent = "";
      scrollBottom();
      if (reduced) { renderUpTo(script.length); finish(); return; }
      state.playing = true;
      setPlayLabel(PAUSE_LABEL);
      startLine(0);
    }

    btnPlay.addEventListener("click", play);
    btnStep.addEventListener("click", step);
    btnBack.addEventListener("click", back);
    btnReplay.addEventListener("click", replay);

    /* print / export: render the full transcript instantly */
    host.__termRenderAll = function () { renderUpTo(script.length); finish(); };
  }

  window.TerminalDemo = {
    initAll: function () {
      var hosts = document.querySelectorAll(".terminal[data-demo]");
      for (var i = 0; i < hosts.length; i++) initOne(hosts[i]);
    }
  };

  /* browsers fire this before building the print preview */
  window.addEventListener("beforeprint", function () {
    var hosts = document.querySelectorAll(".terminal[data-demo]");
    for (var i = 0; i < hosts.length; i++) {
      if (hosts[i].__termRenderAll) hosts[i].__termRenderAll();
    }
  });
})();
