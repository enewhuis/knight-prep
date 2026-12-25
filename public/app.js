(function () {
  "use strict";
  const K = window.KOC;
  const KEY = "koc-prep-app-v1";
  const $view = document.getElementById("view");
  const $sheet = document.getElementById("sheet");

  // ---------- state ----------
  const blank = () => ({ v: 1, cycle: 1, checks: {}, answers: {}, retakes: {}, scores: {}, notes: {}, asked: {}, qpos: {}, lessonStep: {}, mockStep: 0, theme: "system", startedAt: Date.now() });
  let storageOk = true;
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? Object.assign(blank(), JSON.parse(raw)) : blank();
    } catch (e) { storageOk = false; return blank(); }
  }
  let S = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = localStorage.getItem(KEY) !== null; }
    catch (e) { storageOk = false; }
  }
  // ---------- misses ("Review my misses") ----------
  // S.misses: { [question text]: { wrong, right, open } } across all cycles, retakes and review rounds.
  // A question is "open" while its most recent answer was wrong; a later correct answer clears it.
  const ALLQ = {}; K.BANKS.forEach((b) => b.forEach((q) => { ALLQ[q[0]] = q; }));
  function recordMiss(text, ok) {
    if (!S.misses) S.misses = {};
    const m = S.misses[text] || (S.misses[text] = { wrong: 0, right: 0, open: false });
    if (ok) { m.right++; m.open = false; } else { m.wrong++; m.open = true; }
  }
  // Rebuild the miss list from answers saved before this feature existed (daily quizzes only, in cycle/day/retake order).
  function backfillMisses() {
    S.misses = {}; S.missesBackfilled = true;
    const groups = {};
    Object.keys(S.answers || {}).forEach((k) => { const p = k.split(":"); if (p.length !== 4 || p.some((x) => !/^\d+$/.test(x))) return; (groups[p.slice(0, 3).join(":")] = groups[p.slice(0, 3).join(":")] || []).push(k); });
    const order = Object.keys(groups).sort((a, b) => { const x = a.split(":").map(Number), y = b.split(":").map(Number); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; });
    order.forEach((g) => {
      const [c, n, r] = g.split(":").map(Number);
      const quiz = buildQuiz(n, c, r);
      groups[g].sort((a, b) => +a.split(":")[3] - +b.split(":")[3]).forEach((k) => { const q = quiz[+k.split(":")[3]]; if (q) recordMiss(q.q, S.answers[k] === q.correct); });
    });
  }
  function openMisses() { return Object.keys(S.misses || {}).filter((t) => S.misses[t].open && ALLQ[t]); }
  if (!S.missesBackfilled) { backfillMisses(); save(); }

  save();
  if (navigator.storage && navigator.storage.persist) { navigator.storage.persist().catch(function () {}); }

  // ---------- helpers ----------
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const day = (n) => K.DAYS[n - 1];
  const ck = (c, n, i) => c + ":" + n + ":" + i;
  function isDone(c, n) { const d = day(n); for (let i = 0; i < d.checklist.length; i++) if (!S.checks[ck(c, n, i)]) return false; return true; }
  function stats(c) {
    let done = 0, r = 0, t = 0, k = 0;
    for (let n = 1; n <= 7; n++) { if (isDone(c, n)) done++; const sc = S.scores[c + ":" + n]; if (sc) { r += sc.r; t += sc.t; k++; } }
    return { done, r, t, k, pct: t ? Math.round((r / t) * 100) : null };
  }
  function nextDay() { for (let n = 1; n <= 7; n++) if (!isDone(S.cycle, n)) return n; return 0; }
  function todayISO() { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function daysToCeremony() { if (!S.ceremony || !/^\d{4}-\d{2}-\d{2}$/.test(S.ceremony)) return null; const t = new Date(todayISO() + "T12:00:00"); const c = new Date(S.ceremony + "T12:00:00"); return Math.round((c - t) / 86400000); }
  function toast(msg) { const el = document.createElement("div"); el.className = "toast"; el.textContent = msg; document.body.appendChild(el); setTimeout(() => el.remove(), 1800); }
  function sheet(html) { $sheet.innerHTML = '<div class="panel" role="dialog" aria-modal="true">' + html + "</div>"; $sheet.hidden = false; }
  function closeSheet() { $sheet.hidden = true; $sheet.innerHTML = ""; }
  $sheet.addEventListener("click", (e) => { if (e.target === $sheet) closeSheet(); });

  // ---------- quiz engine (seeded so each cycle reshuffles) ----------
  function rng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(arr, rand) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); const x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function buildQuiz(n, cycle, retake) {
    const rand = rng(cycle * 1009 + n * 31 + retake * 7919 + 17);
    let pool = K.BANKS[n - 1], count = 5;
    if (n === 6) { pool = []; for (let i = 0; i < 6; i++) pool = pool.concat(K.BANKS[i]); count = 10; }
    return shuffle(pool, rand).slice(0, count).map((q) => { const options = shuffle([q[1], q[2], q[3], q[4]], rand); return { q: q[0], options, correct: options.indexOf(q[1]), e: q[5] }; });
  }
  const quizKey = (n) => S.cycle + ":" + n + ":" + (S.retakes[S.cycle + ":" + n] || 0);

  // ---------- lesson cards ----------
  function lessonCards(n) {
    const d = day(n);
    const cards = [{ kind: "intro" }];
    d.reading.forEach((r, i) => cards.push({ kind: "read", i }));
    cards.push({ kind: "practice" });
    cards.push({ kind: "check" });
    return cards;
  }
  function renderBlock(r) {
    let h = '<div class="eyebrow">Read</div><h2>' + esc(r.h) + "</h2>";
    (r.p || []).forEach((p) => (h += "<p>" + esc(p) + "</p>"));
    if (r.prayers) K.PRAYERS.forEach((p) => (h += '<details class="acc"><summary>' + esc(p[0]) + "</summary><p>" + esc(p[1]) + "</p></details>"));
    if (r.b) h += '<ul class="b">' + r.b.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>";
    if (r.ol) h += '<ol class="n">' + r.ol.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ol>";
    if (r.t) h += '<dl class="t">' + r.t.rows.map((row) => "<div><dt>" + esc(row[0]) + "</dt><dd>" + esc(row[1]) + "</dd></div>").join("") + "</dl>";
    return h;
  }
  function noteField(nt) {
    return '<label class="f" for="nt-' + nt.id + '">' + esc(nt.label) + '</label><textarea id="nt-' + nt.id + '" data-note="' + nt.id + '" placeholder="' + esc(nt.ph) + '">' + esc(S.notes[nt.id] || "") + "</textarea>";
  }
  function checklistHTML(n) {
    const d = day(n);
    return d.checklist.map((item, i) => {
      const k = ck(S.cycle, n, i);
      return '<label class="check"><input type="checkbox" data-check="' + k + '"' + (S.checks[k] ? " checked" : "") + "><span>" + esc(item) + (i === d.checklist.length - 1 ? ' <span class="muted small">(ticks itself when you finish the quiz)</span>' : "") + "</span></label>";
    }).join("");
  }

  // ---------- views ----------
  function ring(done) {
    const r = 46, c = 2 * Math.PI * r, off = c * (1 - done / 7);
    return '<svg class="ring" viewBox="0 0 112 112" aria-label="' + done + ' of 7 days done"><circle class="track" cx="56" cy="56" r="' + r + '"/><circle class="val" cx="56" cy="56" r="' + r + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/><text x="56" y="58" font-size="26">' + done + '/7</text><text x="56" y="78" font-size="12" opacity=".8">days</text></svg>';
  }

  function fmtDate(iso, opts) { return new Date(iso + "T12:00:00").toLocaleDateString(undefined, opts || { weekday: "long", month: "long", day: "numeric", year: "numeric" }); }
  function isoPlus(iso, n) { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function dateCardHTML(compact) {
    return '<div class="card" style="border-left:4px solid var(--gold)"><div class="eyebrow">' + (S.ceremony ? "Your Exemplification date" : "Start here") + "</div><h2>" + (S.ceremony ? esc(fmtDate(S.ceremony)) : "When is your Exemplification?") + '</h2>' + (compact ? "" : '<p class="muted">' + (S.ceremony ? "Change it if your council moves the date." : "Enter the date your council or proposer gave you. The 7-day countdown and suggested pace follow it. No date yet? Use the lessons anyway and set it later.") + "</p>") + '<label class="f" for="cdate">Exemplification date</label><input type="date" id="cdate" value="' + esc(S.ceremony || "") + '" min="2024-01-01" max="2035-12-31"><div style="height:10px"></div><button class="btn primary" data-act="setdate">' + (S.ceremony ? "Update date" : "Save date") + "</button>" + (S.ceremony ? '<div style="height:8px"></div><button class="btn ghost" data-act="cleardate">Clear date</button>' : "") + "</div>";
  }

  function vToday() {
    const st = stats(S.cycle), nd = nextDay(), dt = daysToCeremony();
    const now = new Date();
    const dateLabel = now.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
    let countdown;
    if (dt == null) countdown = "Prepare for your Exemplification";
    else if (dt > 1) countdown = dt + " days until your Exemplification";
    else if (dt === 1) countdown = "Your Exemplification is tomorrow";
    else if (dt === 0) countdown = "Today is your Exemplification";
    else countdown = "You have been exemplified. Welcome, brother.";
    const sched = dt == null ? null : (K.PACE.find((p) => p[0] === -dt) || null);
    let h = '<div class="muted small" style="margin-top:6px">' + esc(dateLabel) + "</div><h1>" + esc(countdown) + "</h1>";
    h += '<div class="card hero" style="margin-top:14px"><div class="row">' + ring(st.done) + '<div class="grow"><div class="eyebrow">Cycle ' + S.cycle + '</div><div class="stats"><div class="stat"><b>' + st.k + '/7</b>quizzes</div><div class="stat"><b>' + (st.pct == null ? "–" : st.pct + "%") + "</b>average</div></div>" + (S.ceremony ? '<div class="small" style="margin-top:6px;color:#c9d2e3">Exemplification: ' + esc(fmtDate(S.ceremony, { weekday: "short", month: "short", day: "numeric", year: "numeric" })) + "</div>" : "") + "</div></div></div>";
    // The lesson / cycle card. On the two days before the ceremony (dt 2, 1) it is demoted to a smaller secondary card.
    let lessonCard = "", secondaryLesson = "";
    if (nd) {
      const d = day(nd), cards = lessonCards(nd), step = S.lessonStep[S.cycle + ":" + nd] || 0;
      const lessonFinished = step >= cards.length - 1;
      const quizDone = !!S.scores[S.cycle + ":" + nd];
      let label = "Start lesson", href = "#lesson/" + nd;
      if (step > 0 && !lessonFinished) label = "Continue · card " + (step + 1) + " of " + cards.length;
      if (lessonFinished && !quizDone) { label = "Take the Day " + nd + " quiz"; href = "#quiz/" + nd; }
      if (lessonFinished && quizDone) { label = "Finish the Day " + nd + " checklist"; href = "#lesson/" + nd; }
      lessonCard = '<div class="card"><div class="eyebrow">Up next · Day ' + nd + " · " + esc(d.minutes) + "</div><h2>" + esc(d.title) + '</h2><p class="muted">' + esc(d.goal) + '</p><a class="btn primary" href="' + href + '">' + esc(label) + "</a></div>";
      secondaryLesson = '<div class="card" style="padding:12px 16px"><div class="row"><div class="grow"><div class="eyebrow">Lessons · Day ' + nd + '</div><b>' + esc(d.title) + '</b></div><a class="btn" style="width:auto;min-height:44px;padding:8px 14px;font-size:15px" href="' + href + '">' + esc(label) + "</a></div></div>";
    } else {
      lessonCard = '<div class="card"><div class="eyebrow">Cycle ' + S.cycle + ' complete</div><h2>Run it again</h2><p class="muted">Start the next cycle for reshuffled quizzes. Your notes stay.</p><button class="btn primary" data-act="newcycle">Start cycle ' + (S.cycle + 1) + "</button></div>";
      secondaryLesson = '<div class="card" style="padding:12px 16px"><div class="row"><div class="grow"><div class="eyebrow">Lessons · Cycle ' + S.cycle + ' complete</div><b>Run it again</b></div><button class="btn" style="width:auto;min-height:44px;padding:8px 14px;font-size:15px" data-act="newcycle">Start cycle ' + (S.cycle + 1) + "</button></div></div>";
    }
    // Night-of details still blank, in the last two days and on the day itself.
    const missing = K.NIGHT_FIELDS.filter((f) => !String(S.notes[f.id] || "").trim());
    if (dt == null) {
      h += dateCardHTML(false);
      h += lessonCard;
    } else {
    if (dt >= 0 && dt <= 2 && missing.length) {
      h += '<a class="card" href="#night" style="display:block;color:inherit;text-decoration:none;border-left:4px solid var(--gold)"><div class="row"><div class="grow"><b>' + missing.length + " of " + K.NIGHT_FIELDS.length + ' night-of details missing</b><br><span class="muted small">' + (dt === 0 ? "Check them before you leave" : "Ask your proposer today") + ": " + esc(missing.map((f) => f.label).join(", ")) + '</span></div><span class="chev" style="color:var(--muted);font-size:22px">›</span></div></a>';
    }
    if (dt < 0) {
      h += '<div class="card"><div class="eyebrow">After your Exemplification</div><h2>Your first steps as a Knight</h2><ol class="n"><li>Get your membership card from the Financial Secretary. It can take a little time.</li><li>Find out when the next council meeting is, and plan to attend.</li><li>Try one Faith in Action event within 30 days.</li></ol><a class="btn" href="#plan">Review the lessons</a><p class="small muted" style="margin:12px 0 0">Thinking about the Fourth Degree later? <a href="https://sir-knight-prep-w776v.ondigitalocean.app" target="_blank" rel="noopener">Sir Knight Prep</a> is a 7-day study aid for the Exemplification of Patriotism.</p></div>';
      h += '<div class="card"><div class="eyebrow">Debrief</div><h3>How did it go?</h3><p class="muted small">A private note for yourself, saved on this phone and included in your backup.</p>' + noteField({ id: "debrief", label: "What matched the app? What surprised you? How long did it take?", ph: "Jot down what you remember while it is fresh" }) + '<p class="small muted" style="margin:8px 0 0">Notes save as you type.</p></div>';
    } else if (dt === 2) {
      h += '<div class="card"><div class="eyebrow">Today’s focus · ' + esc(sched ? sched[1] : "Mock walkthrough") + '</div><h2>Run the mock walkthrough</h2><p class="muted">Do each action physically: stand when it says stand, raise your hand, say “I do” aloud.</p><a class="btn primary" href="#mock">Run the mock walkthrough</a></div>';
      h += secondaryLesson;
    } else if (dt === 1) {
      h += '<div class="card"><div class="eyebrow">Today’s focus · ' + esc(sched ? sched[1] : "Night-of card") + '</div><h2>Read your Night-of card aloud</h2><p class="muted">Read it start to finish. Lay out clothes, and confirm time and place.</p><a class="btn primary" href="#night">Read your Night-of card aloud</a></div>';
      h += secondaryLesson;
    } else {
      if (dt === 0) {
        h += '<div class="card"><div class="eyebrow">Today</div><h2>Open your Night-of card</h2><p class="muted">Time, place, what to wear, what you say. Everything in one screen.</p><a class="btn primary" href="#night">Open Night-of card</a></div>';
        // Same debrief note (id "debrief") as the day after, so tonight's note is still there tomorrow.
        // The "After your Exemplification" checklist stays hidden until the day after.
        h += '<div class="card"><div class="eyebrow">Debrief</div><h3>How did it go?</h3><p class="muted">Back home? Jot down how it went.</p><p class="muted small">A private note for yourself, saved on this phone and included in your backup.</p>' + noteField({ id: "debrief", label: "What matched the app? What surprised you? How long did it take?", ph: "Jot down what you remember while it is fresh" }) + '<p class="small muted" style="margin:8px 0 0">Notes save as you type.</p></div>';
      }
      if (dt > 6) h += '<div class="card"><div class="eyebrow">Countdown</div><h3>Your 7-day plan starts ' + esc(fmtDate(isoPlus(S.ceremony, -6), { weekday: "long", month: "short", day: "numeric" })) + '</h3><p class="muted" style="margin:0">Until then, run practice cycles at your own pace. Each cycle reshuffles the quizzes.</p></div>';
      h += lessonCard;
    }
    }

    if (sched) h += '<div class="card"><div class="eyebrow">Today’s suggested pace</div><h3>' + esc(sched[1]) + '</h3><p class="muted" style="margin:0">' + esc(sched[2]) + '</p><a href="#more/calendar" class="small">See the whole week</a></div>';
    const asked = Object.values(S.asked).filter(Boolean).length, askTotal = K.ASK.reduce((a, g) => a + g.q.length, 0);
    h += '<div class="tiles"><a class="tile" href="#night"><span class="ic">🌙</span><b>Night-of card</b></a><a class="tile" href="#mock"><span class="ic">🚶</span><b>Mock walkthrough</b></a><a class="tile" href="#more/prayers"><span class="ic">📿</span><b>Prayers</b></a><a class="tile" href="#more/ask"><span class="ic">❓</span><b>Ask council · ' + asked + "/" + askTotal + '</b></a><a class="tile" href="#review"><span class="ic">🔁</span><b>Review my misses' + (openMisses().length ? " · " + openMisses().length : "") + '</b></a><a class="tile" href="#more/date"><span class="ic">📅</span><b>' + (S.ceremony ? "My date" : "Set my date") + "</b></a></div>";
    h += '<div class="callout small"><b>The short version:</b> the script gives you nothing to recite. Sign the Roll, listen, break a fiber, say “I do” four times with your right hand raised, receive a rosary and pin, pray along.</div>';
    if (!storageOk) h += '<p class="small" style="color:var(--bad)">This browser is blocking storage, so progress will not be kept. Open the app in Safari or Chrome (not a private window).</p>';
    return h;
  }

  function vPlan() {
    const st = stats(S.cycle), nd = nextDay();
    let h = '<h1>Your plan</h1><p class="muted">Cycle ' + S.cycle + " · " + st.done + " of 7 days done" + (st.pct != null ? " · quiz average " + st.pct + "%" : "") + "</p>";
    h += '<div class="card" style="padding:6px 14px"><ul class="list">';
    K.DAYS.forEach((d) => {
      const done = isDone(S.cycle, d.n), sc = S.scores[S.cycle + ":" + d.n];
      h += '<li><a class="item" href="#lesson/' + d.n + '"><span class="dot' + (done ? " done" : d.n === nd ? " next" : "") + '">' + (done ? "✓" : d.n) + '</span><span class="grow"><b>' + esc(d.title) + '</b><br><span class="muted small">Day ' + d.n + " · " + esc(d.minutes) + "</span></span>" + (sc ? '<span class="badge' + (sc.r / sc.t >= 0.8 ? " ok" : "") + '">' + sc.r + "/" + sc.t + "</span>" : "") + '<span class="chev">›</span></a></li>';
    });
    h += "</ul></div>";
    h += '<button class="btn" data-act="newcycle">Start cycle ' + (S.cycle + 1) + '</button><p class="small muted" style="margin-top:8px">Starting a new cycle clears the day checklists and reshuffles every quiz. History and notes are kept.</p>';
    h += '<div style="height:10px"></div><a class="btn ghost" href="#more/calendar">Your week</a><div style="height:10px"></div><a class="btn ghost" href="#more/progress">Cycle history</a>';
    return h;
  }

  function vLesson(n, stepParam) {
    const d = day(n), cards = lessonCards(n), sk = S.cycle + ":" + n;
    let step = stepParam != null ? stepParam : (S.lessonStep[sk] || 0);
    if (step >= cards.length) step = cards.length - 1;
    S.lessonStep[sk] = Math.max(S.lessonStep[sk] || 0, step);
    // reaching the practice card means the readings were read
    if (cards[step].kind === "practice" || cards[step].kind === "check") S.checks[ck(S.cycle, n, 0)] = true;
    save();
    const c = cards[step];
    let h = '<div class="topbar"><a class="iconbtn" href="#plan" aria-label="Close">✕</a><div class="grow"><div class="eyebrow">Day ' + n + " · card " + (step + 1) + " of " + cards.length + '</div><div class="small muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(d.title) + "</div></div></div>";
    h += '<div class="progress">' + cards.map((_, i) => '<span class="' + (i <= step ? "on" : "") + '"></span>').join("") + "</div>";
    h += '<div class="stage" data-swipe="lesson" data-n="' + n + '" data-step="' + step + '"><div class="card">';
    if (c.kind === "intro") {
      h += '<div class="eyebrow">Day ' + n + " · " + esc(d.minutes) + "</div><h1 style=\"font-size:26px\">" + esc(d.title) + "</h1><p>" + esc(d.goal) + '</p><h3 style="margin-top:14px">Three things to take away</h3><ol class="n">' + d.takeaways.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ol>";
    } else if (c.kind === "read") {
      h += renderBlock(d.reading[c.i]);
    } else if (c.kind === "practice") {
      h += '<div class="eyebrow">Practice</div><h2>' + esc(d.practiceTitle) + "</h2><p>" + esc(d.practiceIntro) + '</p><ol class="n">' + d.practice.map((t) => "<li>" + esc(t) + "</li>").join("") + "</ol>";
      if (d.timer) h += '<div class="timer" id="timer">' + d.timer + 's</div><button class="btn dark" data-act="timer" data-sec="' + d.timer + '">Start ' + d.timer + "-second timer</button>";
      if (d.mock) h += '<a class="btn dark" href="#mock">Open the mock walkthrough</a>';
      if (d.mock) h += videoLink();
      h += d.notes.map(noteField).join("");
      h += '<p class="small muted" style="margin-top:8px">Notes save as you type.</p>';
    } else {
      h += '<div class="eyebrow">Wrap up · cycle ' + S.cycle + '</div><h2>Day ' + n + " checklist</h2>" + checklistHTML(n);
      if (isDone(S.cycle, n)) h += '<div class="feedback ok"><b>Day ' + n + " complete</b>Nice work.</div>";
    }
    h += "</div></div>";
    const last = step === cards.length - 1;
    const quizDone = !!S.scores[S.cycle + ":" + n];
    let nextBtn;
    if (!last) nextBtn = '<a class="btn primary" href="#lesson/' + n + "/" + (step + 1) + '">Next</a>';
    else if (!quizDone) nextBtn = '<a class="btn primary" href="#quiz/' + n + '">Take the quiz</a>';
    else if (n < 7) nextBtn = '<a class="btn primary" href="#lesson/' + (n + 1) + '/0">Day ' + (n + 1) + " →</a>";
    else nextBtn = '<a class="btn primary" href="#today">Done</a>';
    h += '<div class="flowfoot">' + (step > 0 ? '<a class="btn back" href="#lesson/' + n + "/" + (step - 1) + '">Back</a>' : "") + nextBtn + "</div>";
    return h;
  }

  function vQuiz(nParam) {
    const n = nParam || nextDay() || 6;
    const key = quizKey(n), quiz = buildQuiz(n, S.cycle, S.retakes[S.cycle + ":" + n] || 0);
    let pos = S.qpos[key] || 0;
    let h = '<div class="topbar"><div class="grow"><div class="eyebrow">Quiz · cycle ' + S.cycle + '</div><h2 style="margin:0">Day ' + n + ": " + esc(day(n).title) + "</h2></div></div>";
    h += '<div class="chips" role="tablist">' + K.DAYS.map((d) => '<a class="chip' + (d.n === n ? " on" : "") + (S.scores[S.cycle + ":" + d.n] ? " done" : "") + '" href="#quiz/' + d.n + '" style="text-decoration:none;display:inline-flex;align-items:center">' + d.n + "</a>").join("") + "</div>" + reviewLinkHTML();
    if (pos >= quiz.length) {
      const sc = S.scores[S.cycle + ":" + n] || { r: 0, t: quiz.length };
      const pct = Math.round((sc.r / sc.t) * 100);
      h += '<div class="card" style="text-align:center"><div class="eyebrow">Result</div><div class="bigscore">' + sc.r + "/" + sc.t + '</div><p class="muted">' + pct + "% · " + (pct >= 80 ? "Solid. You know this day." : "Review the explanations below, then retake.") + "</p></div>";
      h += '<div class="card"><h3>Review</h3>' + quiz.map((q, i) => { const a = S.answers[key + ":" + i]; const ok = a === q.correct; return '<div class="check" style="cursor:default"><span class="dot ' + (ok ? "done" : "") + '" style="' + (ok ? "" : "background:var(--bad);color:#fff") + '">' + (ok ? "✓" : "✗") + '</span><span><b>' + esc(q.q) + '</b><br><span class="small">' + esc(q.options[q.correct]) + "</span></span></div>"; }).join("") + "</div>";
      h += '<div class="btnrow"><button class="btn" data-act="retake" data-n="' + n + '">Retake (new questions)</button></div><div style="height:10px"></div>';
      h += n < 7 || !isDone(S.cycle, n) ? '<a class="btn primary" href="#lesson/' + n + "/" + (lessonCards(n).length - 1) + '">Back to Day ' + n + " checklist</a>" : '<a class="btn primary" href="#today">Back to Today</a>';
      return h;
    }
    const q = quiz[pos], a = S.answers[key + ":" + pos];
    h += '<div class="progress">' + quiz.map((_, i) => '<span class="' + (i < pos || (i === pos && a !== undefined) ? "on" : "") + '"></span>').join("") + "</div>";
    h += '<div class="card"><div class="eyebrow">Question ' + (pos + 1) + " of " + quiz.length + '</div><h2 style="font-size:20px">' + esc(q.q) + "</h2></div>";
    h += q.options.map((o, i) => { let cls = "opt"; if (a !== undefined) { if (i === q.correct) cls += " right"; else if (i === a) cls += " wrong"; } return '<button class="' + cls + '" data-act="answer" data-n="' + n + '" data-q="' + pos + '" data-o="' + i + '"' + (a !== undefined ? " disabled" : "") + ">" + esc(o) + "</button>"; }).join("");
    if (a !== undefined) {
      const ok = a === q.correct;
      h += '<div class="feedback ' + (ok ? "ok" : "bad") + '"><b>' + (ok ? "Correct" : "Not quite") + "</b>" + esc(q.e) + "</div>";
      h += '<button class="btn primary" data-act="qnext" data-n="' + n + '">' + (pos === quiz.length - 1 ? "See result" : "Next question") + "</button>";
    }
    return h;
  }

  // ---------- review my misses ----------
  function reviewRound() { return S.review || { id: 0, items: [], pos: 0, answers: {} }; }
  function buildReview() {
    const R = reviewRound(), rand = rng(R.id * 104729 + 7);
    return R.items.filter((t) => ALLQ[t]).map((t) => { const q = ALLQ[t]; const options = shuffle([q[1], q[2], q[3], q[4]], rand); return { q: q[0], options, correct: options.indexOf(q[1]), e: q[5] }; });
  }
  function startReviewRound() {
    const items = shuffle(openMisses(), Math.random);
    S.review = { id: (S.review ? S.review.id : 0) + 1, items, pos: 0, answers: {} };
    save();
  }
  // A round is finished once pos has moved past its own questions (measured against the round's items, not the open misses, which shrink as they are cleared).
  function reviewFinished() { const R = S.review; if (!R || !Array.isArray(R.items) || !R.items.length) return false; return (R.pos || 0) >= R.items.filter((t) => ALLQ[t]).length; }
  function vReview() {
    const open = openMisses(), R = reviewRound(), quiz = buildReview();
    let h = '<div class="topbar"><a class="iconbtn" href="#quiz" aria-label="Back to quizzes">‹</a><div class="grow"><div class="eyebrow">Quiz</div><h2 style="margin:0">Review my misses</h2></div></div>';
    if (!R.items.length) {
      if (!open.length) {
        const everMissed = Object.keys(S.misses || {}).some((t) => S.misses[t].wrong > 0 && ALLQ[t]);
        h += '<div class="card"><h3>' + (everMissed ? "Nothing left to review" : "No missed questions yet") + '</h3><p class="muted" style="margin:0">' + (everMissed ? "You have since answered every question you missed correctly. Nice work." : "When you get a quiz question wrong, it is saved here so you can practice it again. Questions you later answer correctly drop off the list.") + '</p></div><a class="btn" href="#quiz">Go to the quizzes</a>';
      } else {
        h += '<div class="card"><div class="eyebrow">To review</div><div class="bigscore">' + open.length + '</div><p class="muted">' + (open.length === 1 ? "question you missed and haven’t" : "questions you missed and haven’t") + ' answered correctly since.</p><button class="btn primary" data-act="review-start">Start review</button></div>';
        h += missListHTML(open);
      }
      return h;
    }
    const pos = R.pos;
    if (pos >= quiz.length) {
      let r = 0; quiz.forEach((q, i) => { if (R.answers[i] === q.correct) r++; });
      h += '<div class="card" style="text-align:center"><div class="eyebrow">Review result</div><div class="bigscore">' + r + "/" + quiz.length + '</div><p class="muted">' + (open.length ? open.length + (open.length === 1 ? " question still" : " questions still") + " to review." : "All cleared. You answered every missed question correctly.") + "</p></div>";
      h += '<div class="card"><h3>Review</h3>' + quiz.map((q, i) => { const ok = R.answers[i] === q.correct; return '<div class="check" style="cursor:default"><span class="dot ' + (ok ? "done" : "") + '" style="' + (ok ? "" : "background:var(--bad);color:#fff") + '">' + (ok ? "✓" : "✗") + '</span><span><b>' + esc(q.q) + '</b><br><span class="small">' + esc(q.options[q.correct]) + "</span></span></div>"; }).join("") + "</div>";
      if (open.length) h += '<button class="btn primary" data-act="review-start">Review the remaining ' + open.length + "</button><div style=\"height:10px\"></div>";
      h += '<a class="btn" href="#today">Back to Today</a>';
      return h;
    }
    const q = quiz[pos], a = R.answers[pos];
    h += '<div class="progress">' + quiz.map((_, i) => '<span class="' + (i < pos || (i === pos && a !== undefined) ? "on" : "") + '"></span>').join("") + "</div>";
    h += '<div class="card"><div class="eyebrow">Question ' + (pos + 1) + " of " + quiz.length + '</div><h2 style="font-size:20px">' + esc(q.q) + "</h2></div>";
    h += q.options.map((o, i) => { let cls = "opt"; if (a !== undefined) { if (i === q.correct) cls += " right"; else if (i === a) cls += " wrong"; } return '<button class="' + cls + '" data-act="ranswer" data-q="' + pos + '" data-o="' + i + '"' + (a !== undefined ? " disabled" : "") + ">" + esc(o) + "</button>"; }).join("");
    if (a !== undefined) {
      const ok = a === q.correct;
      h += '<div class="feedback ' + (ok ? "ok" : "bad") + '"><b>' + (ok ? "Correct" : "Not quite") + "</b>" + esc(q.e) + "</div>";
      h += '<button class="btn primary" data-act="rnext">' + (pos === quiz.length - 1 ? "See result" : "Next question") + "</button>";
    }
    return h;
  }
  function reviewLinkHTML() {
    const n = openMisses().length;
    return '<a class="item reviewlink" href="#review"><span class="dot">🔁</span><span class="grow"><b>Review my misses</b><br><span class="muted small">' + (n ? n + (n === 1 ? " missed question" : " missed questions") + " to practice" : "Questions you miss are saved here") + '</span></span><span class="chev">›</span></a>';
  }
  function missListHTML(open) {
    return '<div class="card"><h3>Saved misses</h3>' + open.map((t) => { const m = S.misses[t]; return '<div class="check" style="cursor:default"><span class="dot" style="background:var(--bad);color:#fff">✗</span><span><b>' + esc(t) + '</b><br><span class="small muted">Missed ' + m.wrong + (m.wrong === 1 ? " time" : " times") + "</span></span></div>"; }).join("") + "</div>";
  }

  // Recommended watch: the Order's own video, embedded on kofc.org Fraternal Operations ("Download Video").
  const VIDEO_URL = "https://players.brightcove.net/802593642001/BF7mrlFFAd_default/index.html?videoId=6149067799001";
  function videoLink() {
    return '<p class="small" style="margin-top:14px">Recommended watch: <a href="' + VIDEO_URL + '" target="_blank" rel="noopener">the Order’s own video of the Exemplification of Charity, Unity and Fraternity ↗</a></p>';
  }

  function vNight() {
    let h = '<div class="eyebrow" style="margin-top:8px">' + (S.ceremony ? esc(fmtDate(S.ceremony)) : '<a href="#more/date">Set your Exemplification date</a>') + '</div><h1>Night-of card</h1><p class="muted">Everything for the ceremony on one screen. Fill in the four fields once your proposer answers. They save as you type.</p>';
    h += '<div class="card">' + K.NIGHT_FIELDS.map((f) => '<label class="f" for="nt-' + f.id + '">' + esc(f.label) + '</label><input type="text" id="nt-' + f.id + '" data-note="' + f.id + '" placeholder="' + esc(f.ph) + '" value="' + esc(S.notes[f.id] || "") + '">').join("") + "</div>";
    h += '<div class="card"><h2>The card</h2>' + K.CARD.map((r) => '<div class="kv"><b>' + esc(r[0]) + "</b><span>" + esc(r[1]) + "</span></div>").join("") + "</div>";
    h += '<div class="card"><h2>The four promises in brief</h2><p class="muted small">Stand, right hand raised, answer “I do” to each.</p><ol class="n">' + K.PROMISES.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ol></div>";
    h += '<div class="card"><h2>If you blank</h2><ul class="b"><li>There is nothing to recite. The team leads each step.</li><li>Watch the Warden. Do what the men beside you do.</li><li>A calm “I do” is all that is asked.</li></ul></div>';
    const intention = S.notes.intention;
    if (intention) h += '<div class="card"><h2>Your silent intention</h2><p>' + esc(intention) + "</p></div>";
    h += '<a class="btn dark" href="#mock">Run the mock walkthrough</a>';
    h += videoLink();
    return h;
  }

  function vMock() {
    const i = Math.min(S.mockStep || 0, K.MOCK.length - 1), m = K.MOCK[i];
    const pose = { walk: "🚶", sign: "✍️", stand: "🧍", sit: "🪑", hand: "✋" }[m.pose] || "•";
    let h = '<div class="topbar"><a class="iconbtn" href="#today" aria-label="Close">✕</a><div class="grow"><div class="eyebrow">Mock walkthrough</div><div class="small muted">Stage ' + (i + 1) + " of " + K.MOCK.length + "</div></div></div>";
    h += '<div class="progress">' + K.MOCK.map((_, j) => '<span class="' + (j <= i ? "on" : "") + '"></span>').join("") + "</div>";
    h += '<div class="stage" data-swipe="mock"><div class="card"><div class="pose" aria-hidden="true">' + pose + "</div><h2>" + esc(m.t) + '</h2><p class="muted">' + esc(m.h) + '</p><div class="callout"><b>What you do</b><br>' + esc(m.y) + "</div></div></div>";
    if (i === K.MOCK.length - 1) h += '<p class="small muted">Your council may add local touches, but official rules say no ceremonial element may be added or removed, so this is what to expect.</p>';
    h += '<div class="flowfoot">' + (i > 0 ? '<button class="btn back" data-act="mock" data-d="-1">Back</button>' : "") + (i < K.MOCK.length - 1 ? '<button class="btn primary" data-act="mock" data-d="1">Next stage</button>' : '<button class="btn primary" data-act="mockdone">Finish walkthrough</button>') + "</div>";
    return h;
  }

  function vMore(sub) {
    if (sub === "glossary") {
      return backbar("Glossary") + '<input type="search" id="gsearch" placeholder="Search terms, e.g. Warden" aria-label="Search glossary"><div style="height:12px"></div><div class="card" style="padding:6px 16px" id="glist">' + glossList("") + "</div>";
    }
    if (sub === "ask") {
      let h = backbar("Ask your council") + '<p class="muted">Only your proposer or council can answer these. Tick each once you have the answer.</p>';
      K.ASK.forEach((g, gi) => { h += '<div class="card"><h2>' + esc(g.h) + "</h2>" + g.q.map((q, qi) => { const k = gi + ":" + qi; return '<label class="check"><input type="checkbox" data-ask="' + k + '"' + (S.asked[k] ? " checked" : "") + "><span>" + esc(q) + "</span></label>"; }).join("") + "</div>"; });
      h += '<button class="btn" data-act="shareask">Copy questions to send</button>';
      return h;
    }
    if (sub === "sources") {
      return backbar("Sources") + '<p class="muted">Official Knights of Columbus documents unless noted. This is an independent study aid, not an official product of the Order. Ceremony content is paraphrased from public materials.</p><div class="card" style="padding:6px 16px"><ul class="list">' + K.SOURCES.map((s) => '<li><a class="item" href="' + esc(s[2]) + '" target="_blank" rel="noopener"><span class="grow"><b>' + esc(s[0]) + '</b><br><span class="muted small">' + esc(s[1]) + '</span></span><span class="chev">↗</span></a></li>').join("") + "</ul></div>";
    }
    if (sub === "prayers") {
      return backbar("Prayers") + '<p class="muted">Nothing must be recited, but the ceremony opens and closes in prayer and you receive a rosary.</p><div class="card">' + K.PRAYERS.map((p) => "<h3>" + esc(p[0]) + "</h3><p>" + esc(p[1]) + "</p>").join("") + '</div><div class="card">' + renderBlock(day(6).reading[2]).replace('<div class="eyebrow">Read</div>', "") + "</div>";
    }
    if (sub === "calendar") {
      const t = todayISO();
      if (!S.ceremony) return backbar("Your week") + '<p class="muted">Set your Exemplification date and this page lays out the seven days before it.</p>' + dateCardHTML(true);
      const rows = K.PACE.map((p) => [isoPlus(S.ceremony, p[0]), p[1], p[2]]);
      return backbar("Your week") + '<p class="muted">One full cycle takes about three hours. Run as many cycles as you like before the countdown starts; Day 7 is a rehearsal in practice cycles.</p><div class="card" style="padding:6px 14px"><ul class="list">' + rows.map((s) => '<li class="' + (s[0] === t ? "today-row" : "") + '" style="border-radius:10px"><div class="item" style="cursor:default"><span class="dot' + (s[0] < t ? " past" : s[0] === t ? " next" : "") + '">' + (+s[0].slice(8)) + '</span><span class="grow"><b>' + esc(fmtDate(s[0], { weekday: "short", month: "short", day: "numeric" })) + (s[0] === t ? " · today" : "") + "</b><br>" + esc(s[1]) + '<br><span class="muted small">' + esc(s[2]) + "</span></span></div></li>").join("") + '</ul></div><a class="btn ghost" href="#more/date">Change my date</a>';
    }
    if (sub === "date") {
      return backbar("My Exemplification date") + dateCardHTML(false);
    }
    if (sub === "progress") {
      let rows = "";
      for (let c = 1; c <= S.cycle; c++) { const st = stats(c); rows += '<li><div class="item" style="cursor:default"><span class="dot' + (st.done === 7 ? " done" : "") + '">' + c + '</span><span class="grow"><b>Cycle ' + c + (c === S.cycle ? " (current)" : "") + '</b><br><span class="muted small">' + st.done + "/7 days · " + st.k + "/7 quizzes</span></span><span class=\"badge" + (st.pct >= 80 ? " ok" : "") + '">' + (st.pct == null ? "–" : st.pct + "%") + "</span></div></li>"; }
      return backbar("Progress & history") + '<div class="card" style="padding:6px 14px"><ul class="list">' + rows + '</ul></div><button class="btn" data-act="newcycle">Start cycle ' + (S.cycle + 1) + '</button><div style="height:24px"></div><div class="card"><h3>Saved on this device</h3><p class="small muted">' + (storageOk ? "Progress, notes and Night-of fields are stored in this browser’s local storage. They stay on this phone and are not sent anywhere. Clearing website data or using a different browser starts fresh." : "Storage is blocked in this browser, so progress will not be kept.") + '</p><button class="btn" data-act="export">Copy a backup</button><div style="height:10px"></div><button class="btn" data-act="import">Restore from backup</button><div style="height:10px"></div><button class="btn danger" data-act="reset">Reset everything</button></div>';
    }
    if (sub === "install") {
      return backbar("Install on your phone") + '<div class="card"><h2>iPhone (Safari)</h2><ol class="n"><li>Open this page in Safari.</li><li>Tap the Share button (square with an arrow).</li><li>Scroll and tap “Add to Home Screen”, then “Add”.</li><li>Open Knight Prep from your home screen. It works offline after the first visit.</li></ol></div><div class="card"><h2>Android (Chrome)</h2><ol class="n"><li>Open this page in Chrome.</li><li>Tap “Install app” if a banner appears, or the ⋮ menu → “Add to Home screen” / “Install app”.</li><li>Open Knight Prep from your home screen.</li></ol></div><p class="small muted">Progress lives in the browser you install from. On iPhone, the home-screen app keeps its own storage separate from Safari, so start using the installed app and stick with it.</p>' + (deferredPrompt ? '<button class="btn primary" data-act="install">Install now</button>' : "");
    }
    // menu
    const asked = Object.values(S.asked).filter(Boolean).length, askTotal = K.ASK.reduce((a, g) => a + g.q.length, 0);
    const items = [
      ["#more/date", "🗓️", "My Exemplification date", S.ceremony ? fmtDate(S.ceremony, { month: "short", day: "numeric", year: "numeric" }) : "Not set"],
      ["#more/calendar", "📅", "Your week", ""],
      ["#more/progress", "📈", "Progress & history", "Cycle " + S.cycle],
      ["#mock", "🚶", "Mock walkthrough", ""],
      ["#more/prayers", "📿", "Prayers", ""],
      ["#more/glossary", "📖", "Glossary", K.GLOSSARY.length + " terms"],
      ["#more/ask", "❓", "Ask your council", asked + "/" + askTotal],
      ["#more/sources", "🔗", "Sources", ""],
      ["#more/install", "📲", "Install on your phone", ""]
    ];
    let h = '<h1>More</h1><div class="card" style="padding:6px 14px"><ul class="list">' + items.map((it) => '<li><a class="item" href="' + it[0] + '"><span style="font-size:22px;width:30px;text-align:center">' + it[1] + '</span><span class="grow"><b>' + esc(it[2]) + "</b></span>" + (it[3] ? '<span class="badge">' + esc(it[3]) + "</span>" : "") + '<span class="chev">›</span></a></li>').join("") + "</ul></div>";
    h += '<div class="card"><h3>Appearance</h3><div class="seg" role="radiogroup">' + ["system", "light", "dark"].map((t) => '<button data-act="theme" data-t="' + t + '" class="' + (S.theme === t ? "on" : "") + '">' + t[0].toUpperCase() + t.slice(1) + "</button>").join("") + "</div></div>";
    h += '<p class="small muted">Independent study aid built from public Knights of Columbus materials. Confirm local details with your council.</p>';
    return h;
  }
  function backbar(title) { return '<div class="topbar"><a class="iconbtn" href="#more" aria-label="Back">‹</a><h2 style="margin:0">' + esc(title) + "</h2></div>"; }
  function glossList(f) {
    f = f.trim().toLowerCase();
    const rows = K.GLOSSARY.filter((g) => !f || g[0].toLowerCase().includes(f) || g[1].toLowerCase().includes(f));
    if (!rows.length) return '<p class="muted" style="padding:12px 0">No match.</p>';
    return '<dl class="t">' + rows.map((g) => "<div><dt>" + esc(g[0]) + "</dt><dd>" + esc(g[1]) + "</dd></div>").join("") + "</dl>";
  }

  // After answering, bring the feedback and Next button into view on phones (they often sit below the fold).
  function revealQuizFeedback() {
    const next = document.querySelector('[data-act="qnext"],[data-act="rnext"]'), fb = document.querySelector(".feedback");
    if (!next && !fb) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduce ? "auto" : "smooth";
    requestAnimationFrame(() => {
      const tabs = document.getElementById("tabs");
      const limit = Math.min(window.innerHeight, tabs ? tabs.getBoundingClientRect().top : window.innerHeight) - 12; // keep clear of the fixed tab bar
      const bottom = (next || fb).getBoundingClientRect().bottom;
      if (bottom <= limit) return; // already fully visible
      let delta = bottom - limit;
      if (fb) {
        const top = fb.getBoundingClientRect().top;
        if (bottom - top > limit - 8) delta = top - 8; // long explanation: show its start
      }
      if (delta > 0) window.scrollBy({ top: delta, behavior });
    });
  }

  // ---------- router ----------
  let lastRoute = "";
  function route() {
    const hash = (location.hash || "#today").slice(1);
    // Stop a running practice timer only when the route actually changes away from the screen that started it
    // (route() also re-renders the same screen after answers or checkbox changes, which must not stop it).
    if (timerInt && hash !== timerHash) { clearInterval(timerInt); timerInt = undefined; }
    // Leaving #review (or opening #review from another screen) after a review round has finished: drop that round so coming back shows the current
    // misses summary (or "Nothing left to review") instead of the old result card. An unfinished round is kept,
    // and re-renders while still on #review (same hash) keep showing the result card.
    if (hash !== lastRoute && (lastRoute.split("/")[0] === "review" || (hash.split("/")[0] === "review" && lastRoute !== "")) && reviewFinished()) { S.review = { id: S.review.id || 0, items: [], pos: 0, answers: {} }; save(); }
    const parts = hash.split("/");
    let html = "", tab = parts[0];
    if (parts[0] === "lesson") { html = vLesson(+parts[1] || 1, parts[2] != null ? +parts[2] : null); tab = "plan"; }
    else if (parts[0] === "quiz") html = vQuiz(parts[1] ? +parts[1] : 0);
    else if (parts[0] === "review") { html = vReview(); tab = "quiz"; }
    else if (parts[0] === "plan") html = vPlan();
    else if (parts[0] === "night") html = vNight();
    else if (parts[0] === "mock") { html = vMock(); tab = "today"; }
    else if (parts[0] === "more") html = vMore(parts[1]);
    else { html = vToday(); tab = "today"; }
    $view.innerHTML = html;
    document.querySelectorAll("#tabs a").forEach((a) => a.classList.toggle("on", a.dataset.tab === tab));
    if (hash !== lastRoute) { window.scrollTo(0, 0); lastRoute = hash; }
    const gs = document.getElementById("gsearch");
    if (gs) gs.addEventListener("input", () => { document.getElementById("glist").innerHTML = glossList(gs.value); });
  }
  window.addEventListener("hashchange", route);

  // ---------- events ----------
  let saveTimer;
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset && t.dataset.note) { S.notes[t.dataset.note] = t.value; clearTimeout(saveTimer); saveTimer = setTimeout(save, 250); }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.check) { S.checks[t.dataset.check] = t.checked; save(); route(); }
    if (t.dataset.ask) { S.asked[t.dataset.ask] = t.checked; save(); }
  });
  let timerInt, timerHash;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const act = b.dataset.act;
    if (act === "answer") {
      const n = +b.dataset.n, qi = +b.dataset.q, oi = +b.dataset.o, key = quizKey(n);
      if (S.answers[key + ":" + qi] !== undefined) return;
      S.answers[key + ":" + qi] = oi;
      const quiz = buildQuiz(n, S.cycle, S.retakes[S.cycle + ":" + n] || 0);
      if (quiz[qi]) recordMiss(quiz[qi].q, oi === quiz[qi].correct);
      let all = true, r = 0;
      quiz.forEach((q, i) => { const a = S.answers[key + ":" + i]; if (a === undefined) all = false; else if (a === q.correct) r++; });
      if (all) { S.scores[S.cycle + ":" + n] = { r, t: quiz.length }; S.checks[ck(S.cycle, n, day(n).checklist.length - 1)] = true; }
      if (navigator.vibrate) navigator.vibrate(oi === quiz[qi].correct ? 15 : [30, 40, 30]);
      save(); route(); revealQuizFeedback();
    } else if (act === "qnext") {
      const key = quizKey(+b.dataset.n); S.qpos[key] = (S.qpos[key] || 0) + 1; save(); route(); window.scrollTo(0, 0);
    } else if (act === "ranswer") {
      const qi = +b.dataset.q, oi = +b.dataset.o, R = S.review;
      if (!R || R.answers[qi] !== undefined) return;
      const quiz = buildReview(); if (!quiz[qi]) return;
      R.answers[qi] = oi;
      recordMiss(quiz[qi].q, oi === quiz[qi].correct);
      if (navigator.vibrate) navigator.vibrate(oi === quiz[qi].correct ? 15 : [30, 40, 30]);
      save(); route(); revealQuizFeedback();
    } else if (act === "rnext") {
      if (S.review) { S.review.pos++; save(); } route(); window.scrollTo(0, 0);
    } else if (act === "review-start") {
      startReviewRound(); route(); window.scrollTo(0, 0);
    } else if (act === "retake") {
      const n = +b.dataset.n; S.retakes[S.cycle + ":" + n] = (S.retakes[S.cycle + ":" + n] || 0) + 1; save(); route(); window.scrollTo(0, 0);
    } else if (act === "newcycle") {
      sheet("<h2>Start cycle " + (S.cycle + 1) + '?</h2><p class="muted">Day checklists reset and every quiz reshuffles. Earlier cycles stay in your history and your notes are kept.</p><button class="btn primary" data-act="newcycle-yes">Start cycle ' + (S.cycle + 1) + '</button><button class="btn ghost" data-act="close">Keep going</button>');
    } else if (act === "newcycle-yes") {
      S.cycle += 1; S.mockStep = 0; save(); closeSheet(); toast("Cycle " + S.cycle + " started"); location.hash = "#today"; route();
    } else if (act === "reset") {
      sheet('<h2>Reset everything?</h2><p class="muted">This clears every cycle, quiz result, note, your date and the Night-of fields on this device. It cannot be undone.</p><button class="btn danger" data-act="reset-yes">Reset all</button><button class="btn ghost" data-act="close">Keep my progress</button>');
    } else if (act === "reset-yes") {
      const theme = S.theme; S = blank(); S.theme = theme; save(); closeSheet(); toast("Progress reset"); location.hash = "#today"; route();
    } else if (act === "close") { closeSheet(); }
    else if (act === "mock") { S.mockStep = Math.max(0, Math.min(K.MOCK.length - 1, (S.mockStep || 0) + +b.dataset.d)); save(); route(); window.scrollTo(0, 0); }
    else if (act === "mockdone") { S.checks[ck(S.cycle, 6, 1)] = true; S.mockStep = 0; save(); toast("Walkthrough complete"); location.hash = "#lesson/6"; }
    else if (act === "setdate") { const v = (document.getElementById("cdate") || {}).value || ""; if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) { toast("Pick a date first"); return; } S.ceremony = v; save(); toast("Date saved"); route(); }
    else if (act === "cleardate") { delete S.ceremony; save(); toast("Date cleared"); route(); }
    else if (act === "theme") { S.theme = b.dataset.t; save(); applyTheme(); route(); }
    else if (act === "timer") {
      let s = +b.dataset.sec; const el = document.getElementById("timer"); clearInterval(timerInt); b.textContent = "Running…";
      timerHash = (location.hash || "#today").slice(1);
      timerInt = setInterval(() => { s--; if (el) el.textContent = s + "s"; if (s <= 0) { clearInterval(timerInt); if (el) el.textContent = "Time!"; b.textContent = "Run again"; if (navigator.vibrate) navigator.vibrate(200); } }, 1000);
    } else if (act === "export") {
      copy(JSON.stringify(S)).then(() => toast("Backup copied"));
    } else if (act === "import") {
      sheet('<h2>Restore from backup</h2><textarea id="imp" placeholder="Paste the backup text"></textarea><button class="btn primary" data-act="import-yes">Restore</button><button class="btn ghost" data-act="close">Cancel</button>');
    } else if (act === "import-yes") {
      try { const v = JSON.parse(document.getElementById("imp").value); if (!(v && typeof v === "object" && !Array.isArray(v) && typeof v.v === "number")) { toast("That text is not a valid backup"); return; } S = Object.assign(blank(), v); if (!S.missesBackfilled) backfillMisses(); save(); closeSheet(); applyTheme(); toast("Restored"); route(); } catch (err) { toast("That text is not a valid backup"); }
    } else if (act === "shareask") {
      // Export only questions not yet ticked as answered; if every one is ticked, export all so the button still does something.
      let groups = K.ASK.map((g, gi) => g.q.filter((q, qi) => !S.asked[gi + ":" + qi]).map((q) => "• " + q)).map((qs, gi) => qs.length ? K.ASK[gi].h + ":\n" + qs.join("\n") : "").filter(Boolean);
      if (!groups.length) groups = K.ASK.map((g) => g.h + ":\n" + g.q.map((q) => "• " + q).join("\n"));
      const text = "Questions about my Exemplification:\n" + groups.join("\n\n");
      if (navigator.share) navigator.share({ text }).catch((err) => { if (err && err.name === "AbortError") return; copy(text).then(() => toast("Questions copied")); });
      else copy(text).then(() => toast("Questions copied"));
    } else if (act === "install" && deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; }
  });
  function copy(text) { if (navigator.clipboard) return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text)); fallbackCopy(text); return Promise.resolve(); }
  function fallbackCopy(text) { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); }

  // swipe between cards
  let sx = 0, sy = 0;
  document.addEventListener("touchstart", (e) => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
  document.addEventListener("touchend", (e) => {
    const st = e.target.closest && e.target.closest("[data-swipe]");
    if (!st || e.target.closest("textarea,input,button,a,details")) return;
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    const dir = dx < 0 ? 1 : -1;
    if (st.dataset.swipe === "lesson") {
      const n = +st.dataset.n, step = +st.dataset.step + dir, max = lessonCards(n).length - 1;
      if (step >= 0 && step <= max) location.hash = "#lesson/" + n + "/" + step;
    } else if (st.dataset.swipe === "mock") {
      S.mockStep = Math.max(0, Math.min(K.MOCK.length - 1, (S.mockStep || 0) + dir)); save(); route(); window.scrollTo(0, 0);
    }
  }, { passive: true });

  // theme
  function applyTheme() { if (S.theme === "system") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", S.theme); }
  applyTheme();

  // PWA
  let deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredPrompt = e; });
  if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

  route();
})();
