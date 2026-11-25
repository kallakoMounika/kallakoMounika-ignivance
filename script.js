(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var root = document.documentElement;

  /* Icons */
  var P = {
    flame: '<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" fill="currentColor" stroke="none"/>',
    home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    cal: '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',
    compass: '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
    clip: '<path d="M21 12l-8.5 8.5a5 5 0 0 1-7-7L14 5a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    file: '<path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/>',
    mark: '<path d="M6 3h12v18l-6-4-6 4z"/>'
  };
  function icon(k) {
    return '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[k] + '</svg>';
  }
  document.querySelectorAll("[data-i]").forEach(function (el) { el.innerHTML = icon(el.getAttribute("data-i")); });

  /* Theme */
  function isDark() {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  $("#themeBtn").addEventListener("click", function () {
    root.setAttribute("data-theme", isDark() ? "light" : "dark");
  });

  /* Greeting */
  var hr = new Date().getHours();
  $("#greet").textContent = (hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening") + ", Asha";

  /* Tasks */
  var tasks = [
    { id: 1, t: "Quadratic equations: practice set", s: "Math", done: true },
    { id: 2, t: "Read chapter on electric circuits", s: "Physics", done: false },
    { id: 3, t: "Revise the periodic table trends", s: "Chemistry", done: false },
    { id: 4, t: "Write a short essay outline", s: "English", done: false },
    { id: 5, t: "Solve last year’s model paper", s: "Math", done: false }
  ];
  var nextId = 6;

  function taskRow(t, withDelete) {
    var row = document.createElement("div");
    row.className = "task" + (t.done ? " done" : "");
    var cb = document.createElement("input");
    cb.type = "checkbox"; cb.checked = t.done;
    cb.setAttribute("aria-label", "Mark “" + t.t + "” as done");
    cb.addEventListener("change", function () { t.done = cb.checked; refresh(); });
    var txt = document.createElement("span");
    txt.className = "t"; txt.textContent = t.t;
    var tag = document.createElement("span");
    tag.className = "tag"; tag.textContent = t.s;
    row.appendChild(cb); row.appendChild(txt); row.appendChild(tag);
    if (withDelete) {
      var del = document.createElement("button");
      del.className = "icon-btn"; del.innerHTML = icon("x");
      del.setAttribute("aria-label", "Delete “" + t.t + "”");
      del.addEventListener("click", function () {
        tasks = tasks.filter(function (x) { return x.id !== t.id; });
        refresh();
      });
      row.appendChild(del);
    }
    return row;
  }

  function refresh() {
    var total = tasks.length;
    var done = tasks.filter(function (t) { return t.done; }).length;
    var pct = total ? Math.round(done / total * 100) : 0;
    $("#pct").textContent = pct + "%";
    $("#ring").setAttribute("stroke-dashoffset", String(276.46 * (1 - pct / 100)));
    $("#sDone").textContent = done + " / " + total;
    var left = total - done;
    $("#heroLine").textContent = left === 0
      ? (total ? "Everything is done for today. Well earned. Rest, then add something for tomorrow." : "Your plan is empty. Add a task to get started.")
      : "You have " + left + (left === 1 ? " task" : " tasks") + " left today. Start with the shortest one to build momentum.";

    var home = $("#homeTasks"); home.innerHTML = "";
    var pending = tasks.filter(function (t) { return !t.done; }).slice(0, 3);
    if (!pending.length) { home.innerHTML = '<p class="empty">Nothing pending. Add a task in the planner.</p>'; }
    pending.forEach(function (t) { home.appendChild(taskRow(t, false)); });

    var all = $("#allTasks"); all.innerHTML = "";
    if (!tasks.length) { all.innerHTML = '<p class="empty">No tasks yet. Type one above and select Add task.</p>'; }
    tasks.forEach(function (t) { all.appendChild(taskRow(t, true)); });
  }

  function addTask() {
    var inp = $("#taskIn");
    var v = inp.value.trim();
    if (!v) { inp.focus(); return; }
    tasks.push({ id: nextId++, t: v, s: $("#taskSub").value, done: false });
    inp.value = "";
    refresh();
  }
  $("#addTask").addEventListener("click", addTask);
  $("#taskIn").addEventListener("keydown", function (e) { if (e.key === "Enter") addTask(); });

  /* Quotes */
  var quotes = [
    "You don’t need to feel ready. You just need to open the book for ten minutes.",
    "Mistakes are the map. Each wrong answer shows you exactly where to look next.",
    "Progress is quiet. Keep showing up and it will become loud.",
    "Hard topics feel hard until the day they suddenly don’t. Today might be that day.",
    "Rest is part of the plan. A clear mind learns faster than a tired one."
  ];
  var qi = 0;
  function showQuote() { $("#quote").textContent = quotes[qi % quotes.length]; }
  $("#newQuote").addEventListener("click", function () { qi++; showQuote(); });
  showQuote();

  /* Chat */
  var prompts = ["Explain photosynthesis", "Solve a quadratic equation", "Make me a study plan", "Which career suits me?", "I feel stressed about exams"];
  function chipRow(el, onPick) {
    prompts.forEach(function (p) {
      var b = document.createElement("button");
      b.className = "chip"; b.textContent = p;
      b.addEventListener("click", function () { onPick(p); });
      el.appendChild(b);
    });
  }
  chipRow($("#chatChips"), function (p) { ask(p); });
  chipRow($("#homeChips"), function (p) { location.hash = "#tutor"; ask(p); });

  var msgs = $("#msgs");
  function addMsg(who, html, plain) {
    var d = document.createElement("div");
    d.className = "msg " + who;
    if (plain) { d.textContent = html; } else { d.innerHTML = html; }
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }
  function answer(q) {
    var s = q.toLowerCase();
    if (/\bpaper\b/.test(s)) {
      return "<p>Great choice. I’ll go through this paper one question at a time: first the method, then the answer.</p><p>Tell me which question number to begin with, or say “start from Q1”.</p>";
    }
    if (/quadratic|equation|math|solve/.test(s)) {
      return "<p>Let’s solve <b>x² − 5x + 6 = 0</b> together.</p><ol><li>Find two numbers that multiply to 6 and add to −5. Those are −2 and −3.</li><li>Factor it: (x − 2)(x − 3) = 0.</li><li>Set each factor to zero: x = 2 or x = 3.</li></ol><p>Want to try one yourself? I’ll check each step you take.</p>";
    }
    if (/photosynth|science|explain/.test(s)) {
      return "<p>Photosynthesis is how plants make their own food from light.</p><ul><li><b>In:</b> sunlight, water, and carbon dioxide.</li><li><b>Where:</b> chloroplasts, using the green pigment chlorophyll.</li><li><b>Out:</b> glucose for energy, plus oxygen released into the air.</li></ul><p>Shall I turn this into a quick quiz?</p>";
    }
    if (/plan|schedule|timetable/.test(s)) {
      return "<p>Here’s a simple plan for today:</p><ol><li>25 min: your hardest subject while you’re fresh.</li><li>5 min break, then 25 min of practice questions.</li><li>20 min: revise notes and write three things you learned.</li></ol><p>I can add these to your planner if you’d like.</p>";
    }
    if (/career|job|engineer|doctor|future/.test(s)) {
      return "<p>From your strengths in Math and Physics, Software Engineering and Data Science look like strong fits. Open the <a href=\"#career\">Career</a> tab to compare roadmaps.</p>";
    }
    if (/motivat|tired|stress|sad|fail|scared|anxious|worried/.test(s)) {
      return "<p>That feeling is common, and it doesn’t say anything bad about you. You’ve already studied 12 days in a row.</p><ul><li>Take five slow breaths.</li><li>Pick just one small task.</li><li>Tell me what feels hardest and we’ll break it down.</li></ul>";
    }
    return "<p>I can help with that. Tell me the subject and the grade or exam, and I’ll explain it step by step.</p>";
  }
  function ask(text) {
    var q = text.trim();
    if (!q) return;
    addMsg("user", q, true);
    var typing = addMsg("bot", '<span class="dots"><span></span><span></span><span></span></span>');
    setTimeout(function () { typing.innerHTML = answer(q); msgs.scrollTop = msgs.scrollHeight; }, 700);
  }
  function send() { var i = $("#q"); var v = i.value; i.value = ""; ask(v); }
  $("#send").addEventListener("click", send);
  $("#q").addEventListener("keydown", function (e) { if (e.key === "Enter") send(); });
  $("#file").addEventListener("change", function (e) {
    var f = e.target.files && e.target.files[0];
    if (!f) return;
    addMsg("user", "Attached: " + f.name, true);
    var typing = addMsg("bot", '<span class="dots"><span></span><span></span><span></span></span>');
    setTimeout(function () { typing.innerHTML = "<p>Got your file. Once the AI engine is connected, I’ll read each question and walk you through the solutions step by step.</p>"; }, 700);
    e.target.value = "";
  });
  addMsg("bot", "<p>Hi Asha! I’m your study companion. Ask me anything, or pick a suggestion below.</p>");

  /* Career */
  var careers = [
    { n: "Software Engineer", m: 92, skills: "Logic, Math, Problem solving", steps: ["Learn Python and basic data structures.", "Build three small projects and publish them.", "Practice coding problems 30 minutes a day.", "Apply for internships in your second year."] },
    { n: "Data Scientist", m: 86, skills: "Statistics, Math, Curiosity", steps: ["Strengthen probability and statistics.", "Learn Python, pandas and charting.", "Analyse a public dataset and write up findings.", "Learn the basics of machine learning."] },
    { n: "Product Designer", m: 81, skills: "Creativity, Empathy, Visual sense", steps: ["Study layout, color and typography basics.", "Redesign an app you use every day.", "Learn a design tool such as Figma.", "Build a small portfolio of 3 case studies."] },
    { n: "Doctor (MBBS)", m: 74, skills: "Biology, Chemistry, Persistence", steps: ["Build a strong base in Biology and Chemistry.", "Plan your entrance exam preparation early.", "Take regular timed mock tests.", "Shadow or volunteer at a clinic if possible."] }
  ];
  var pathsEl = $("#paths");
  function showPath(i) {
    var c = careers[i];
    pathsEl.querySelectorAll(".path").forEach(function (b, j) { b.setAttribute("aria-pressed", j === i ? "true" : "false"); });
    var d = $("#pathDetail");
    d.innerHTML = "";
    var h = document.createElement("h2"); h.textContent = c.n + ": your roadmap";
    var p = document.createElement("p"); p.className = "note"; p.style.marginBottom = "8px"; p.textContent = "Key strengths: " + c.skills;
    var ol = document.createElement("ol"); ol.className = "steps";
    c.steps.forEach(function (s) { var li = document.createElement("li"); li.textContent = s; ol.appendChild(li); });
    d.appendChild(h); d.appendChild(p); d.appendChild(ol);
  }
  careers.forEach(function (c, i) {
    var b = document.createElement("button");
    b.className = "path"; b.setAttribute("aria-pressed", "false");
    b.innerHTML = '<span class="m">' + c.m + '%</span><b></b><span class="note">match with your profile</span>';
    b.querySelector("b").textContent = c.n;
    b.addEventListener("click", function () { showPath(i); });
    pathsEl.appendChild(b);
  });
  showPath(0);

  /* Progress */
  var days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var hours = [1.5, 2, 0.5, 2.5, 3, 1, 2];
  var max = Math.max.apply(null, hours);
  var week = $("#week");
  hours.forEach(function (h, i) {
    var col = document.createElement("div");
    if (h === max) col.className = "hi";
    col.innerHTML = "<span>" + h + "h</span><i></i><span>" + days[i] + "</span>";
    col.querySelector("i").style.height = Math.round(h / max * 120) + "px";
    week.appendChild(col);
  });
  var subs = [["Math", 78], ["Physics", 64], ["Chemistry", 71], ["English", 88]];
  var subEl = $("#subjects");
  subs.forEach(function (s) {
    var d = document.createElement("div");
    d.innerHTML = '<div class="row"><span></span><span></span></div><div class="bar"><i></i></div>';
    d.querySelectorAll(".row span")[0].textContent = s[0];
    d.querySelectorAll(".row span")[1].textContent = s[1] + "%";
    d.querySelector(".bar i").style.width = s[1] + "%";
    subEl.appendChild(d);
  });

  /* Papers */
  var exams = [
    ["JEE Main", ["Mathematics", "Physics", "Chemistry"], [2025, 2024, 2023, 2022]],
    ["NEET", ["Physics", "Chemistry", "Biology"], [2025, 2024, 2023]],
    ["EAMCET", ["Mathematics", "Physics", "Chemistry"], [2024, 2023, 2022]],
    ["CBSE Class 12", ["Mathematics", "Physics", "Chemistry", "English"], [2025, 2024, 2023]],
    ["CBSE Class 10", ["Mathematics", "English"], [2025, 2024]]
  ];
  var papers = [];
  var subjectSet = [];
  exams.forEach(function (e) {
    e[1].forEach(function (s) {
      if (subjectSet.indexOf(s) < 0) subjectSet.push(s);
      e[2].forEach(function (y) {
        papers.push({ exam: e[0], sub: s, year: y, qs: 30 + ((y * 3 + s.length * 7) % 60), mins: 90 + ((y + s.length) % 4) * 30, saved: false });
      });
    });
  });
  function fillSel(sel, vals) {
    vals.forEach(function (v) { var o = document.createElement("option"); o.value = String(v); o.textContent = String(v); $(sel).appendChild(o); });
  }
  fillSel("#fExam", exams.map(function (e) { return e[0]; }));
  fillSel("#fSub", subjectSet);
  fillSel("#fYear", [2025, 2024, 2023, 2022]);
  var limit = 12;
  function renderPapers() {
    var q = $("#pq").value.trim().toLowerCase();
    var words = q ? q.split(/\s+/) : [];
    var fe = $("#fExam").value, fs = $("#fSub").value, fy = $("#fYear").value;
    var only = $("#savedBtn").getAttribute("aria-pressed") === "true";
    var list = papers.filter(function (p) {
      var hay = (p.exam + " " + p.sub + " " + p.year).toLowerCase();
      var okQ = words.every(function (w) { return hay.indexOf(w) >= 0; });
      return okQ && (!fe || p.exam === fe) && (!fs || p.sub === fs) && (!fy || String(p.year) === fy) && (!only || p.saved);
    }).sort(function (a, b) { return b.year - a.year; });
    $("#count").textContent = list.length + (list.length === 1 ? " paper found" : " papers found");
    var box = $("#plist"); box.innerHTML = "";
    if (!list.length) {
      var em = document.createElement("p"); em.className = "empty"; em.style.gridColumn = "1 / -1";
      em.textContent = only ? "No saved papers yet. Tap the bookmark on any paper to keep it here." : "No papers match. Try a different year or clear a filter.";
      box.appendChild(em); return;
    }
    list.slice(0, limit).forEach(function (p) {
      var c = document.createElement("div"); c.className = "paper";
      var yr = document.createElement("span"); yr.className = "yr"; yr.textContent = p.year;
      var h = document.createElement("h3"); h.textContent = p.exam + ": " + p.sub;
      var m = document.createElement("p"); m.className = "note"; m.textContent = p.qs + " questions, " + p.mins + " minutes";
      var acts = document.createElement("div"); acts.className = "acts";
      var solve = document.createElement("button"); solve.className = "btn"; solve.textContent = "Solve with AI";
      solve.addEventListener("click", function () { location.hash = "#tutor"; ask("Solve " + p.exam + " " + p.year + " " + p.sub + " paper step by step"); });
      var sv = document.createElement("button"); sv.className = "icon-btn";
      sv.setAttribute("aria-pressed", p.saved ? "true" : "false");
      sv.setAttribute("aria-label", (p.saved ? "Remove saved " : "Save ") + p.exam + " " + p.year + " " + p.sub);
      sv.innerHTML = p.saved ? icon("mark").replace('fill="none"', 'fill="currentColor"') : icon("mark");
      sv.addEventListener("click", function () { p.saved = !p.saved; renderPapers(); });
      acts.appendChild(solve); acts.appendChild(sv);
      c.appendChild(yr); c.appendChild(h); c.appendChild(m); c.appendChild(acts);
      box.appendChild(c);
    });
    if (list.length > limit) {
      var more = document.createElement("button"); more.className = "btn ghost"; more.style.gridColumn = "1 / -1"; more.style.justifyContent = "center";
      more.textContent = "Show more papers";
      more.addEventListener("click", function () { limit += 12; renderPapers(); });
      box.appendChild(more);
    }
  }
  function resetAndRender() { limit = 12; renderPapers(); }
  $("#pq").addEventListener("input", resetAndRender);
  ["#fExam", "#fSub", "#fYear"].forEach(function (s) { $(s).addEventListener("change", resetAndRender); });
  $("#savedBtn").addEventListener("click", function () {
    var b = $("#savedBtn"); b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") === "true" ? "false" : "true"); resetAndRender();
  });
  function heroSearch() { $("#pq").value = $("#heroQ").value; resetAndRender(); location.hash = "#papers"; }
  $("#heroGo").addEventListener("click", heroSearch);
  $("#heroQ").addEventListener("keydown", function (e) { if (e.key === "Enter") heroSearch(); });
  renderPapers();

  /* Routing */
  var views = ["papers", "home", "tutor", "planner", "career", "progress"];
  function route() {
    var h = (location.hash || "#papers").slice(1);
    if (views.indexOf(h) < 0) h = "papers";
    views.forEach(function (v) { $("#v-" + v).hidden = v !== h; });
    document.querySelectorAll(".nav a").forEach(function (a) {
      if (a.getAttribute("data-v") === h) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
  refresh();
})();
