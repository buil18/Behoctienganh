/* =========================================================
   ỨNG DỤNG: điều hướng, các trang, bài học, bài tập
   ========================================================= */
"use strict";

var $ = function (s) { return document.querySelector(s); };
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function sample(a, n) { return shuffle(a).slice(0, n); }
function cap(s) { s = String(s); return s.charAt(0).toUpperCase() + s.slice(1); }
var toastT;
function toast(m) { var t = $("#toast"); if (!t) return; t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 3600); }
function starsHtml(n, max) { max = max || 3; var h = '<span class="stars" aria-label="' + n + ' sao">'; for (var i = 0; i < max; i++) h += i < n ? "★" : "<i>★</i>"; return h + "</span>"; }
function buddy() { return ST.g === 3 ? "Bi" : "Bon"; }
function bw(mood, extra) { return '<div class="bwrap ' + (extra || "float") + '">' + buddySVG(buddy(), mood) + "</div>"; }
function sayBtn(text, cls, slow, label) { return '<button class="say ' + (cls || "") + '" data-act="say" data-t="' + esc(text) + '"' + (slow ? ' data-slow="1"' : "") + ' aria-label="' + esc(label || ("Nghe: " + text)) + '">' + (slow ? "🐢" : "🔊") + "</button>"; }
function viBtn(text) { return VOICE.hasVi() ? '<button class="say sm" data-act="sayvi" data-t="' + esc(text) + '" aria-label="Đọc hướng dẫn">🔈</button>' : ""; }

/* ---------------- dữ liệu ---------------- */
function DATA() { return ST.g === 3 ? LOP3 : LOP1; }
function LIST() { return ST.g === 3 ? LOP3.units : LOP1.lessons; }
function getL(id) { var a = String(id).charAt(0) === "u" ? LOP3.units : LOP1.lessons; for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
function isU(L) { return L.id.charAt(0) === "u"; }
function lNum(L) { return +L.id.slice(1); }
function lName(L) { return isU(L) ? "Unit " + lNum(L) + ": " + L.title : L.title; }
function lSub(L) { return isU(L) ? L.vi : L.en; }
function pats(L) { return L.pat || [L.pattern]; }
function fillTpl(L, w) {
  if (!L.tpl) return null;
  if (L.tplOnly && L.tplOnly.indexOf(w.w) < 0) return null;
  if (L.tplSkip && L.tplSkip.indexOf(w.w) >= 0) return null;
  return L.tpl.replace("{W}", cap(w.w)).replace("{w}", w.w).replace(/\ba ([aeiou])/g, "an $1");
}
function sentsOf(L) {
  if (L.sents) return L.sents;
  var out = [];
  L.words.forEach(function (w) { var s = fillTpl(L, w); if (s) out.push({ en: s, vi: w.vi, e: w.e, w: w.w }); });
  return out;
}
function gram(id) { for (var i = 0; i < LOP3.grammar.length; i++) if (LOP3.grammar[i].id === id) return LOP3.grammar[i]; return null; }
function g1Words() { var o = []; LOP1.lessons.forEach(function (L) { L.words.forEach(function (w) { o.push(Object.assign({ lid: L.id }, w)); }); }); return o; }
function allWords() { var o = [], seen = {}; LIST().forEach(function (L) { L.words.forEach(function (w) { if (!seen[w.w]) { seen[w.w] = 1; o.push(Object.assign({ lid: L.id }, w)); } }); }); return o; }
function learnedWords() { var p = P().words; return allWords().filter(function (w) { return p[w.w]; }); }

/* ---------------- tiến độ bài học ---------------- */
var STEPS = [["w", "Khởi động", "🤸"], ["l", "Học từ mới", "📖"], ["p", "Luyện tập", "✍️"], ["g", "Trò chơi", "🎮"], ["u", "Vận dụng", "🗣️"]];
function lp(id) { return P().les[id] || { steps: {} }; }
function lDone(id) { return !!lp(id).done; }
function lStepsN(id) { var s = lp(id).steps || {}, n = 0; STEPS.forEach(function (x) { if (s[x[0]]) n++; }); return n; }
function curLesson() { var a = LIST(); for (var i = 0; i < a.length; i++) if (!lDone(a[i].id)) return a[i]; return null; }
function stepDone(id, k, stars) {
  var s = P().les[id] || (P().les[id] = { steps: {} });
  s.steps = s.steps || {}; s.steps[k] = 1; s.t = Date.now();
  if (stars != null) s.stars = Math.max(s.stars || 0, stars);
  var all = STEPS.every(function (x) { return s.steps[x[0]]; });
  if (all && !s.done) { s.done = 1; s.newSticker = 1; }
  dayDid("les"); save();
}
function stickerOf(L) { var i = LIST().indexOf(L); return STICKERS[(i + (ST.g === 3 ? 5 : 0)) % STICKERS.length]; }
function dayDid(k) { var d = dkey(); if (P().today.d !== d) P().today = { d: d, n: 0 }; P().today.k = P().today.k || {}; P().today.k[k] = 1; }
function didToday(k) { return P().today.d === dkey() && P().today.k && P().today.k[k]; }
function totalStars() { var n = 0; LIST().forEach(function (L) { n += lp(L.id).stars || 0; }); return n; }

/* ---------------- điều hướng ---------------- */
var V = { name: "home" }, STACK = [];
var SECS = {
  1: [["home", "🏠", "Trang chính"], ["lessons", "📚", "Bài học"], ["alpha", "🔤", "Chữ cái"], ["patterns", "💬", "Mẫu câu, bài vè"], ["listen", "🎧", "Luyện nghe"], ["speak", "🎤", "Luyện nói"], ["rw", "✏️", "Tập đọc, tập viết"], ["games", "🎮", "Trò chơi"], ["review", "🔁", "Ôn tập"], ["stats", "⭐", "Tiến độ"], ["settings", "⚙️", "Cài đặt"]],
  3: [["home", "🏠", "Trang chính"], ["lessons", "📚", "Bài học"], ["review", "🔁", "Ôn tập"], ["patterns", "💬", "Mẫu câu"], ["dlgs", "🗨️", "Hội thoại"], ["speak", "🎤", "Luyện nói"], ["listen", "🎧", "Luyện nghe"], ["reading", "📖", "Đọc hiểu"], ["grammar", "🧩", "Ngữ pháp"], ["phonics", "🔤", "Phát âm"], ["games", "🎮", "Trò chơi"], ["stats", "⭐", "Tiến độ"], ["settings", "⚙️", "Cài đặt"]]
};
var SEC_OF = {
  home: "home", lessons: "lessons", lesson: "lessons", learn: "lessons", warm: "lessons", use: "lessons",
  alpha: "alpha", letter: "alpha", patterns: "patterns", pattern: "patterns", listen: "listen", speak: "speak", talk: "speak",
  rw: "rw", games: "games", game: "games", review: "review", stats: "stats", settings: "settings",
  dlgs: "dlgs", dlg: "dlgs", reading: "reading", read: "reading", grammar: "grammar", gram: "grammar", phonics: "phonics", phon: "phonics", practice: "practice"
};
function go(v, root) {
  VOICE.stop(); MIC.stop(); if (window.gameStop) gameStop();
  if (root) STACK = []; else STACK.push(V);
  if (STACK.length > 30) STACK.shift();
  V = v; render(); window.scrollTo(0, 0);
}
function back() {
  VOICE.stop(); MIC.stop(); if (window.gameStop) gameStop();
  V = STACK.pop() || { name: "home" };
  if (V.name === "quiz" || V.name === "talk" || V.name === "game") V = STACK.pop() || { name: "home" };
  render(); window.scrollTo(0, 0);
}

/* ---------------- khung trang ---------------- */
function render() {
  document.body.dataset.g = ST.g || 1;
  if (!ST.g) { $("#app").innerHTML = vPick(); return; }
  var sec = secNow(), secs = SECS[ST.g], h = "";
  h += '<div class="shell"><aside class="side" aria-label="Menu"><div class="sbrand"><div class="mini">' + buddySVG(buddy(), "happy") + '</div><div><b>Bé học tiếng Anh</b><span>' + buddy() + " · Lớp " + ST.g + "</span></div></div>" + switcher() + "<nav class=\"snav\">";
  secs.forEach(function (s) { h += '<button class="sitem" data-act="nav" data-v="' + s[0] + '"' + (sec === s[0] ? ' aria-current="page"' : "") + '><span class="si">' + s[1] + "</span>" + s[2] + "</button>"; });
  h += '</nav><div class="sfoot">' + acctBlock() + "</div></aside>";
  h += '<div class="main"><div class="col' + (/^(home|games|stats|lessons)$/.test(V.name) ? " wide" : "") + '" id="col">';
  h += '<header class="top">' + (STACK.length && V.name !== "home" ? '<button class="back" data-act="back">‹ Quay lại</button>' : "") + switcher("m") +
    '<span class="grow"></span><span class="starchip" title="Số sao">⭐ ' + totalStars() + '</span>' + acctBtn() + "</header>";
  h += '<main id="view" class="stack">' + viewHtml() + "</main></div></div></div>";
  var tabs = [["home", "🏠", "Trang chính"], ["lessons", "📚", "Bài học"], ["review", "🔁", "Ôn tập"], ["practice", "🎯", "Luyện tập"], ["settings", "⚙️", "Cài đặt"]];
  var inPrac = ["patterns", "listen", "speak", "rw", "games", "dlgs", "reading", "grammar", "phonics", "alpha", "practice", "stats"].indexOf(sec) >= 0;
  h += '<nav class="tabbar" aria-label="Menu chính">';
  tabs.forEach(function (t) { var on = sec === t[0] || (t[0] === "practice" && inPrac); h += '<button class="tab" data-act="nav" data-v="' + t[0] + '"' + (on ? ' aria-current="page"' : "") + '><span class="ti">' + t[1] + "</span>" + t[2] + "</button>"; });
  h += "</nav>";
  $("#app").innerHTML = h;
  afterRender();
}
/* nút chuyển nhanh giữa Bon (Lớp 1) và Bi (Lớp 3), tiến độ mỗi bé giữ riêng */
function switcher(m) {
  return '<div class="swi' + (m ? " m" : "") + '" role="group" aria-label="Đổi người học">' + [[1, "Bon"], [3, "Bi"]].map(function (x) {
    return '<button data-act="switch" data-g="' + x[0] + '" aria-pressed="' + (ST.g === x[0]) + '" title="' + x[1] + " · Lớp " + x[0] + '"><span class="sav">' + buddySVG(x[1], "happy") + "</span><span>" + x[1] + (m ? "" : '<small>Lớp ' + x[0] + "</small>") + "</span></button>";
  }).join("") + "</div>";
}
function secNow() {
  if (SEC_OF[V.name]) return SEC_OF[V.name];
  for (var i = STACK.length - 1; i >= 0; i--) if (SEC_OF[STACK[i].name]) return SEC_OF[STACK[i].name];
  return "home";
}
function acctBtn() {
  var C = window.Cloud;
  if (C && C.user) return '<button class="acct" data-act="nav" data-v="settings" title="' + esc(C.user.displayName || "Tài khoản") + '">' + (C.user.photoURL ? '<img src="' + esc(C.user.photoURL) + '" alt="" referrerpolicy="no-referrer">' : esc((C.user.displayName || "?").charAt(0))) + "</button>";
  if (C && C.ready) return '<button class="btn sm" data-act="login">G Đăng nhập</button>';
  return "";
}
function acctBlock() {
  var C = window.Cloud;
  if (C && C.user) return '<p class="small muted">Đang dùng tài khoản<br><b>' + esc(C.user.email || C.user.displayName || "") + "</b></p>";
  if (C && C.ready) return '<button class="btn sm wide" data-act="login">Đăng nhập Google</button><p class="small muted" style="margin-top:6px">Đăng nhập để lưu tiến độ trên mọi máy.</p>';
  return '<p class="small muted">Tiến độ đang lưu trên máy này.</p>';
}
function viewHtml() {
  var f = VIEWS[V.name];
  if (!f) { V = { name: "home" }; f = VIEWS.home; }
  return f();
}
function afterRender() {
  var fns = AFTER[V.name]; if (fns) fns();
  var n = $("[data-focus]"); if (n) try { n.focus({ preventScroll: true }); } catch (e) {}
}
var VIEWS = {}, AFTER = {}, ACTS = {};

/* ---------------- chọn lớp ---------------- */
function vPick() {
  return '<div class="pickwrap"><div><h1>Bé học tiếng Anh</h1><p class="muted" style="font-weight:800;margin-top:6px">Hôm nay ai học nào?</p></div>' +
    '<div class="picks"><button class="pk g1" data-act="pick" data-g="1"><div class="bwrap float">' + buddySVG("Bon", "happy") + '</div><b>Bon</b><span>Lớp 1 · Làm quen</span></button>' +
    '<button class="pk g3" data-act="pick" data-g="3"><div class="bwrap float">' + buddySVG("Bi", "happy") + '</div><b>Bi</b><span>Lớp 3 · 20 Unit</span></button></div>' +
    '<p class="small muted">Bấm nút Bon / Bi ở góc trên để đổi người học bất cứ lúc nào. Tiến độ của mỗi bé được giữ riêng.</p></div>';
}
ACTS.pick = function (el) {
  ST.g = +el.dataset.g; save(); STACK = []; V = { name: "home" }; render();
  var b = buddy();
  setTimeout(function () { VOICE.say("Hi " + b + "! Let's learn English!"); }, 150);
  if (window.confettiBurst) confettiBurst();
};

/* ================= TRANG CHÍNH ================= */
VIEWS.home = function () {
  var cur = curLesson(), now = new Date(), h = "";
  var hello = cur ? (ST.g === 3 ? "Hôm nay mình học " + lName(cur) + " nhé!" : "Hôm nay mình học bài " + cur.title + " nhé!") : "Con học xong hết rồi, giỏi quá! Mình ôn lại và chơi trò chơi nhé.";
  h += '<section class="hero">' + bw("happy") + '<div class="grow"><h1>Chào ' + buddy() + "!</h1>" +
    '<div class="talkrow" style="margin-top:8px"><div class="bubble grow">' + esc(hello) + " " + sayBtn("Hi " + buddy() + "! Let's learn English!", "sm") + "</div></div>";
  h += '<div class="chk"><span class="fire">🔥 <b>' + streak() + '</b> ngày liền</span><div class="week" aria-label="Tuần này">';
  var mon = new Date(now); mon.setHours(0, 0, 0, 0); mon.setDate(mon.getDate() - (mon.getDay() + 6) % 7);
  ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].forEach(function (d, i) {
    var x = new Date(mon); x.setDate(mon.getDate() + i); var k = dkey(x), on = (P().days[k] || 0) > 0;
    h += '<span class="wd' + (on ? " on" : "") + (k === dkey() ? " now" : "") + '"><i>' + (on ? "✓" : "") + "</i>" + d + "</span>";
  });
  var tn = todayN(), goal = ST.set.goal || 10, pct = Math.min(100, Math.round(tn / goal * 100));
  h += '</div><span class="goal">' + ring(pct, tn) + '<span class="small"><b>' + tn + "/" + goal + "</b> câu đúng<br>" + (tn >= goal ? "Đạt mục tiêu! 🎉" : "Mục tiêu hôm nay") + "</span></span></div></div></section>";

  /* các thẻ học */
  var cards = ST.g === 3
    ? [["lessons", "📚", 1, "Bài học", "20 Unit"], ["review", "🔁", 2, "Ôn tập", "Có ôn lớp 1"], ["patterns", "💬", 3, "Mẫu câu", "Câu nói sẵn"], ["dlgs", "🗨️", 4, "Hội thoại", "Nghe các bạn nói chuyện"], ["speak", "🎤", 5, "Luyện nói", "Nói theo mẫu"], ["listen", "🎧", 6, "Luyện nghe", "Nghe và chọn"], ["reading", "📖", 7, "Đọc hiểu", "Bài đọc ngắn"], ["grammar", "🧩", 8, "Ngữ pháp", "7 chủ điểm"], ["phonics", "🔤", 2, "Phát âm", "Âm và từ"], ["games", "🎮", 1, "Trò chơi", "Bóng bay, tàu hỏa…"]]
    : [["lessons", "📚", 1, "Bài học", "12 bài"], ["alpha", "🔤", 2, "Chữ cái", "A đến Z"], ["patterns", "💬", 3, "Mẫu câu, bài vè", "Hát bài vè"], ["listen", "🎧", 6, "Luyện nghe", "Nghe và chạm"], ["speak", "🎤", 5, "Luyện nói", "Nói theo mẫu"], ["rw", "✏️", 4, "Tập đọc, tập viết", "Đọc câu, tô chữ"], ["games", "🎮", 7, "Trò chơi", "Đếm, tô màu…"], ["review", "🔁", 8, "Ôn tập", "Ôn từ cũ"]];
  h += '<section class="stack" style="gap:6px"><div class="sech"><h2>Hôm nay học gì?</h2><span class="muted small">Mỗi ngày một chút là giỏi rồi!</span></div><div class="cards">';
  cards.forEach(function (c) { h += '<button class="hc cx' + c[2] + '" data-act="nav" data-v="' + c[0] + '"><span class="em">' + c[1] + "</span><b>" + c[3] + "</b><span>" + c[4] + "</span></button>"; });
  h += "</div></section>";
  h += '<div class="hgrid">' + planCard(cur) + roadCard(cur) + "</div>";
  h += '<div class="lows">' + weekCard() + stickerCard() + phraseCard() + "</div>";
  h += '<p class="small muted center">' + (window.Cloud && Cloud.user ? "Tiến độ đang lưu vào tài khoản Google " + esc(Cloud.user.email || "") + "." : "Tiến độ đang lưu trên máy này." + (window.Cloud && Cloud.ready ? " Đăng nhập Google để học tiếp trên máy khác." : "")) + "</p>";
  return h;
};
function ring(pct, label) {
  var r = 22, C = 2 * Math.PI * r, off = C * (1 - pct / 100);
  return '<svg class="ring" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="' + r + '" class="rt"/>' + (pct > 0 ? '<circle cx="28" cy="28" r="' + r + '" class="rv" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 28 28)"/>' : "") + '<text x="28" y="35">' + label + "</text></svg>";
}
function nextStep(L) { var s = lp(L.id).steps || {}; for (var i = 0; i < STEPS.length; i++) if (!s[STEPS[i][0]]) return STEPS[i]; return null; }
function planCard(cur) {
  var rows = [];
  if (cur) { var ns = nextStep(cur) || STEPS[0]; rows.push({ k: "les", ic: cur.icon, c: 1, lab: "Bài học", t: lName(cur) + " · " + ns[1], act: 'data-act="lesson" data-id="' + cur.id + '"' }); }
  var wrong = wrongWords().length;
  rows.push({ k: "rev", ic: "🔁", c: 2, lab: "Ôn tập", t: wrong ? "Ôn " + Math.min(wrong, 10) + " từ con hay nhầm" : "Ôn nhanh 8 từ đã học", act: 'data-act="revquiz" data-k="' + (wrong ? "wrong" : "rand") + '"' });
  if (ST.g === 3) rows.push({ k: "g1t", ic: "🎒", c: 4, lab: "Ôn lớp 1", t: P().g1test ? "Kiểm tra lại kiến thức lớp 1" : "Kiểm tra kiến thức lớp 1", act: 'data-act="g1test"' });
  else { var al = LOP1.alphabet[new Date().getDate() % 26]; rows.push({ k: "alpha", ic: al.e, c: 4, lab: "Chữ cái hôm nay", t: "Tập tô chữ " + al.l + " (" + al.w + ")", act: 'data-act="letter" data-l="' + al.l + '"' }); }
  var gl = ST.g === 3 ? ["balloon", "train", "memory", "chat", "tf"] : ["tap", "memory", "count", "colour", "missing", "body"];
  var gk = gl[new Date().getDate() % gl.length], gi = GAMES[gk];
  rows.push({ k: "game", ic: gi.icon, c: 3, lab: "Trò chơi", t: "Chơi một ván: " + gi.title, act: 'data-act="gplay" data-k="' + gk + '"' });
  var nd = 0, cu = -1; rows.forEach(function (r, i) { r.dn = didToday(r.k); if (r.dn) nd++; else if (cu < 0) cu = i; });
  var h = '<section class="plan"><div class="row"><h2 class="grow">📋 Kế hoạch hôm nay</h2><span class="pill ' + (nd === rows.length ? "ok" : "doing") + '">' + nd + "/" + rows.length + " việc</span></div>";
  rows.forEach(function (r, i) {
    h += '<button class="prow' + (r.dn ? " dn" : "") + (i === cu ? " cur" : "") + '" ' + r.act + '><span class="pi cx' + r.c + '">' + r.ic + '</span><span class="grow"><span class="pk2">' + r.lab + '</span><br><span class="pt">' + esc(r.t) + "</span></span>" + (r.dn ? '<span class="okbadge">ĐÃ XONG ✓</span>' : (i === cu ? '<span class="go">Bắt đầu</span>' : "")) + "</button>";
  });
  if (nd === rows.length) h += '<div class="talkrow">' + bw("cheer") + '<b>Xong hết kế hoạch hôm nay. Giỏi quá ' + buddy() + " ơi!</b></div>";
  return h + "</section>";
}
function roadCard(cur) {
  var h = '<section class="road"><div class="row"><h2 class="grow">🗺️ Lộ trình</h2><button class="btn sm" data-act="nav" data-v="stats">Tiến độ ›</button></div>';
  function stone(L) {
    var d = lDone(L.id), c = cur && cur.id === L.id, s = lp(L.id).stars || 0;
    return '<button class="stone' + (d ? " done" : "") + (c ? " cur" : "") + '" data-act="lesson" data-id="' + L.id + '"><span class="sc">' + (d ? stickerOf(L) : L.icon) + "</span><small>" + esc(isU(L) ? "Unit " + lNum(L) : L.title) + "</small>" + (s ? starsHtml(s) : "") + "</button>";
  }
  if (ST.g === 3) {
    LOP3.themes.forEach(function (t, ti) {
      var us = LOP3.units.filter(function (u) { return u.theme === ti; }), dn = us.filter(function (u) { return lDone(u.id); }).length;
      h += '<div class="themebar"><b class="small">' + t.icon + " " + esc(t.vi) + '</b><div class="bar"><i style="width:' + Math.round(dn / us.length * 100) + '%"></i></div><span class="small muted">' + dn + "/" + us.length + "</span></div>";
      h += '<div class="path" style="grid-template-columns:repeat(5,minmax(0,1fr))">'; us.forEach(function (u) { h += stone(u); }); h += "</div>";
    });
  } else {
    var dn = LOP1.lessons.filter(function (L) { return lDone(L.id); }).length;
    h += '<div class="themebar"><div class="bar"><i style="width:' + Math.round(dn / 12 * 100) + '%"></i></div><span class="small muted">' + dn + "/12 bài</span></div>";
    h += '<div class="path">'; LOP1.lessons.forEach(function (L) { h += stone(L); }); h += "</div>";
  }
  return h + "</section>";
}
function weekCard() {
  var t = new Date(), vals = [], mx = 1, dn = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  for (var i = 6; i >= 0; i--) { var d = new Date(t); d.setDate(t.getDate() - i); var v = P().days[dkey(d)] || 0; vals.push([d, v]); if (v > mx) mx = v; }
  var h = '<section class="card stack"><h3>🔥 7 ngày qua</h3><div class="w7">';
  vals.forEach(function (x, i) { h += '<div class="w7c' + (i === 6 ? " now" : "") + '"><span>' + (x[1] || "") + '</span><i style="height:' + Math.max(6, Math.round(x[1] / mx * 80)) + '%"></i>' + dn[x[0].getDay()] + "</div>"; });
  return h + "</div></section>";
}
function stickerCard() {
  var got = LIST().filter(function (L) { return lDone(L.id); });
  var h = '<section class="card stack"><h3>🎁 Hình dán của con</h3><div class="stickers mini">';
  LIST().slice(0, 10).forEach(function (L) { var d = lDone(L.id); h += '<span class="stk' + (d ? " on" : "") + '">' + (d ? stickerOf(L) : "?") + "</span>"; });
  return h + '</div><p class="small muted">Đã có ' + got.length + "/" + LIST().length + " hình dán. Học xong mỗi bài được thêm một hình.</p></section>";
}
function phraseCard() {
  var all = []; LIST().forEach(function (L) { pats(L).forEach(function (p) { all.push({ L: L, p: p }); }); });
  var x = all[Math.floor(Date.now() / 86400000) % all.length];
  return '<section class="card stack"><h3>💬 Câu nói hôm nay</h3><div class="display" style="font-size:1.35rem;font-weight:800">“' + esc(x.p.en) + '”</div><div class="muted">' + esc(x.p.vi) + '</div><div class="row">' + sayBtn(x.p.en) + sayBtn(x.p.en, "sm", true) + '<button class="btn sm" data-act="pattern" data-id="' + x.L.id + '">Mở bài</button></div></section>';
}

/* ================= BÀI HỌC ================= */
VIEWS.lessons = function () {
  var h = '<div class="talkrow">' + bw("happy") + '<div class="bubble grow"><b>' + (ST.g === 3 ? "20 Unit theo 4 chủ điểm." : "12 bài làm quen tiếng Anh.") + "</b> Mỗi bài có 5 bước: khởi động, học từ, luyện tập, trò chơi và vận dụng.</div></div>";
  function card(L) {
    var d = lDone(L.id), s = lp(L.id).stars || 0, n = lStepsN(L.id);
    return '<button class="lcard' + (d ? " done" : "") + '" data-act="lesson" data-id="' + L.id + '"><span class="num">' + (isU(L) ? "U" : "") + lNum(L) + '</span><span class="em">' + (d ? stickerOf(L) : L.icon) + "</span><b>" + esc(isU(L) ? L.title : L.title) + "</b><span>" + esc(lSub(L)) + "</span>" + (s ? starsHtml(s) : '<span class="pill' + (n ? " doing" : "") + '">' + (n ? n + "/5 bước" : "Chưa học") + "</span>") + "</button>";
  }
  if (ST.g === 3) {
    LOP3.themes.forEach(function (t, ti) {
      h += '<section class="theme cx' + (ti + 1) + '"><div class="themeh"><span class="em">' + t.icon + '</span><div><h2 style="color:var(--ink)">Chủ điểm ' + (ti + 1) + ": " + esc(t.n) + '</h2><span class="small" style="font-weight:800">' + esc(t.vi) + '</span></div></div><div class="lgrid">';
      LOP3.units.forEach(function (u) { if (u.theme === ti) h += card(u); });
      h += '</div><button class="btn sm" style="margin-top:12px" data-act="themerev" data-t="' + ti + '">🔁 Ôn cả chủ điểm</button></section>';
    });
  } else { h += '<div class="lgrid">'; LOP1.lessons.forEach(function (L) { h += card(L); }); h += "</div>"; }
  return h;
};
ACTS.lesson = function (el) { go({ name: "lesson", id: el.dataset.id }); };
VIEWS.lesson = function () {
  var L = getL(V.id); if (!L) return "<p>Không tìm thấy bài.</p>";
  var s = lp(L.id), st = s.steps || {}, ns = nextStep(L);
  var h = '<div class="lhead"><span class="em">' + L.icon + '</span><div class="grow"><h1>' + esc(lName(L)) + '</h1><p class="muted" style="font-weight:800">' + esc(lSub(L)) + " · " + L.words.length + " từ mới</p></div>" + (s.stars ? starsHtml(s.stars) : "") + "</div>";
  if (s.newSticker) { h += '<div class="card center pop"><div class="bigstars"><i>' + stickerOf(L) + '</i></div><h2>Con nhận được hình dán mới!</h2><p class="muted">Xem trong mục Tiến độ nhé.</p></div>'; delete s.newSticker; save(); setTimeout(function () { confettiBurst(); SFX.play("win"); }, 200); }
  var sub = {
    w: ST.g === 3 ? "Ôn nhanh kiến thức lớp 1 liên quan" : (LOP1.lessons.indexOf(L) ? "Hát bài vè và ôn bài trước" : "Hát bài vè"),
    l: "Xem tranh, nghe và nói theo " + L.words.length + " từ, mẫu câu" + (ST.g === 3 ? " và hội thoại" : " và bài vè"),
    p: s.best != null ? "Điểm cao nhất: " + s.best + "%" : "Chọn tranh, điền chữ, xếp câu",
    g: "Chơi " + GAMES[lessonGame(L)].title + " với từ của bài",
    u: ST.g === 3 ? "Đóng vai hội thoại, góc phụ huynh" : "Nói theo mẫu, góc phụ huynh"
  };
  var cols = { w: 4, l: 2, p: 1, g: 3, u: 5 };
  h += '<div class="steps">';
  STEPS.forEach(function (x, i) {
    var d = st[x[0]], c = ns && ns[0] === x[0];
    h += '<button class="step' + (d ? " done" : "") + (c ? " cur" : "") + '" data-act="step" data-k="' + x[0] + '"><span class="n cx' + cols[x[0]] + '">' + (d ? "✅" : x[2]) + '</span><span class="grow"><span class="sub">Bước ' + (i + 1) + "</span><br><b>" + x[1] + '</b><br><span class="sub">' + esc(sub[x[0]]) + "</span></span>" + (c ? '<span class="go">Học</span>' : "") + "</button>";
  });
  h += "</div>";
  h += '<section class="card"><h3>Từ mới của bài</h3><table class="wtable" style="margin-top:6px">';
  L.words.forEach(function (w) { h += "<tr><td style=\"width:64px;text-align:center\">" + pic(w.e, "sm") + '</td><td><span class="w">' + esc(w.w) + '</span><br><span class="muted small">' + esc(w.vi) + '</span></td><td style="text-align:right">' + sayBtn(w.w, "sm") + "</td></tr>"; });
  h += "</table></section>";
  return h;
};
function lessonGame(L) {
  var m = { l4: "body", u4: "body", l7: "colour", u9: "colour", l8: "count", l9: "count", u2: "count", u17: "count", u7: "train", u10: "train", u18: "train", u19: "chat", u1: "chat", u3: "chat" };
  if (m[L.id]) return m[L.id];
  var i = lNum(L);
  return ST.g === 3 || isU(L) ? ["balloon", "memory", "tf"][i % 3] : ["tap", "memory", "missing"][i % 3];
}
ACTS.step = function (el) {
  var L = getL(V.id), k = el.dataset.k;
  if (k === "w") return startWarm(L);
  if (k === "l") return go({ name: "learn", id: L.id, i: 0 });
  if (k === "p") return startQuiz({ title: "Luyện tập · " + lName(L), qs: practiceQs(L), onDone: function (sc, tot, stars) { var s = P().les[L.id] || (P().les[L.id] = { steps: {} }); s.best = Math.max(s.best || 0, Math.round(sc / tot * 100)); stepDone(L.id, "p", stars); } });
  if (k === "g") return startGame(lessonGame(L), L.words.map(function (w) { return Object.assign({ lid: L.id }, w); }), { lesson: L.id });
  if (k === "u") return go({ name: "use", id: L.id });
};

/* ---- Bước 1: khởi động ---- */
function startWarm(L) {
  if (ST.g === 3) {
    var pool = []; (L.link || []).forEach(function (id) { var g = getL(id); if (g) g.words.forEach(function (w) { pool.push(w); }); });
    var all = g1Words(), qs = sample(pool, 4).map(function (w, i) { return i % 2 ? qPW(w, all) : qLP(w, all); });
    return startQuiz({ title: "Khởi động · Ôn lớp 1", intro: "Bi ôn lại vài từ lớp 1 trước khi học " + lName(L) + " nhé!", qs: qs, onDone: function (sc, tot, stars) { stepDone(L.id, "w"); } });
  }
  go({ name: "warm", id: L.id });
}
VIEWS.warm = function () {
  var L = getL(V.id), i = LOP1.lessons.indexOf(L), prev = i > 0 ? LOP1.lessons[i - 1] : null;
  var h = '<div class="talkrow">' + bw("cheer") + '<div class="bubble grow">Khởi động nào Bon! Nghe bài vè, vỗ tay theo nhịp và hát theo nhé. ' + viBtn("Khởi động nào Bon! Nghe bài vè, vỗ tay theo nhịp và hát theo nhé.") + "</div></div>";
  h += chantCard(L);
  if (prev) h += '<button class="btn wide big" data-act="warmquiz">🎯 Đoán hình: ôn bài ' + esc(prev.title) + "</button>";
  h += '<button class="btn primary wide big" data-act="warmdone">Xong khởi động ✓</button>';
  return h;
};
function chantCard(L) {
  var h = '<section class="chant"><div class="row"><h2 class="grow">🎵 Bài vè</h2><button class="btn sm" data-act="chant" data-id="' + L.id + '">▶ Nghe</button><button class="btn sm" data-act="chant" data-id="' + L.id + '" data-slow="1">🐢 Chậm</button></div><div style="margin-top:8px">';
  L.chant.forEach(function (c, i) { h += '<div class="ln" id="cl' + i + '">' + esc(c) + "</div>"; });
  return h + "</div></section>";
}
ACTS.chant = function (el) {
  var L = getL(el.dataset.id), slow = !!el.dataset.slow;
  VOICE.seq(L.chant.map(function (t) { return { text: t, pitch: 1.3, gap: 150 }; }), slow, function (i) {
    document.querySelectorAll(".chant .ln").forEach(function (n, j) { n.classList.toggle("on", j === i); });
  }, function () { document.querySelectorAll(".chant .ln").forEach(function (n) { n.classList.remove("on"); }); });
};
ACTS.warmquiz = function () {
  var L = getL(V.id), prev = LOP1.lessons[LOP1.lessons.indexOf(L) - 1];
  startQuiz({ title: "Đoán hình · " + prev.title, qs: sample(prev.words, 3).map(function (w) { return qLP(w, prev.words); }), onDone: function () { stepDone(L.id, "w"); } });
};
ACTS.warmdone = function () { stepDone(V.id, "w"); toast("Xong bước khởi động!"); SFX.play("star"); back(); };

/* ---- Bước 2: học từ mới (thẻ) ---- */
function learnCards(L) {
  var c = L.words.map(function (w) { return { k: "w", w: w }; });
  pats(L).forEach(function (p) { c.push({ k: "p", p: p }); });
  if (L.chant) c.push({ k: "c" });
  if (L.dlg) c.push({ k: "d" });
  return c;
}
VIEWS.learn = function () {
  var L = getL(V.id), cards = learnCards(L), c = cards[V.i], h = "";
  h += '<div class="dots">'; cards.forEach(function (_, i) { h += '<span class="dot' + (i === V.i ? " on" : "") + '"></span>'; }); h += "</div>";
  if (c.k === "w") {
    h += '<section class="card fc pop"><div class="picbox">' + pic(c.w.e, "xl") + '</div><div class="word">' + esc(c.w.w) + '</div><div class="vi">' + esc(c.w.vi) + '</div><div class="row" style="justify-content:center;margin-top:12px">' + sayBtn(c.w.w) + sayBtn(c.w.w, "", true) + "</div></section>";
    h += '<p class="center muted small">Nghe rồi nói to theo 2 lần nhé, ' + buddy() + "!</p>";
  } else if (c.k === "p") {
    h += '<section class="card stack pop"><h3>Mẫu câu</h3><div class="talkrow">' + bw("happy") + '<div class="patbox grow"><div class="en">' + esc(c.p.en) + '</div><div class="muted" style="font-weight:700">' + esc(c.p.vi) + '</div></div></div><div class="row" style="justify-content:center">' + sayBtn(c.p.en) + sayBtn(c.p.en, "", true) + "</div>";
    if (L.sents) { h += '<div class="stack" style="gap:8px">'; L.sents.forEach(function (s) { h += '<div class="item">' + pic(s.e, "sm") + '<span class="grow"><b>' + esc(s.en) + '</b><br><span class="sub">' + esc(s.vi) + "</span></span>" + sayBtn(s.en, "sm") + "</div>"; }); h += "</div>"; }
    if (L.gram && gram(L.gram)) h += '<div class="note">🧩 Ghi nhớ: ' + esc(gram(L.gram).tip) + "</div>";
    h += "</section>";
  } else if (c.k === "c") h += chantCard(L);
  else h += dlgCard(L, true);
  h += '<div class="row"><button class="btn grow" data-act="lprev"' + (V.i ? "" : " disabled") + '>‹ Trước</button><button class="btn primary grow" data-act="lnext" data-focus>' + (V.i === cards.length - 1 ? "Xong bước này ✓" : "Tiếp ›") + "</button></div>";
  return h;
};
AFTER.learn = function () { var L = getL(V.id), c = learnCards(L)[V.i]; if (c.k === "w") VOICE.say(c.w.w); else if (c.k === "p") VOICE.say(c.p.en); };
ACTS.lprev = function () { V.i = Math.max(0, V.i - 1); render(); };
ACTS.lnext = function () { var L = getL(V.id), n = learnCards(L).length; if (V.i < n - 1) { V.i++; SFX.play("flip"); render(); } else { stepDone(L.id, "l"); SFX.play("star"); toast("Xong bước học từ mới!"); back(); } };

/* ---- Bước 5: vận dụng ---- */
VIEWS.use = function () {
  var L = getL(V.id), h = '<div class="talkrow">' + bw("happy") + '<div class="bubble grow">Giờ ' + buddy() + " thử nói tiếng Anh nhé! Bấm micro rồi nói theo mẫu.</div></div>";
  if (ST.g === 3) {
    var ppl = []; L.dlg.forEach(function (l) { if (ppl.indexOf(l[0]) < 0) ppl.push(l[0]); });
    h += dlgCard(L, false);
    h += '<div class="row">'; ppl.forEach(function (p) { h += '<button class="btn primary grow" data-act="role" data-id="' + L.id + '" data-r="' + esc(p) + '">🎭 Đóng vai ' + esc(p) + "</button>"; }); h += "</div>";
  } else h += '<button class="btn primary wide big" data-act="saylines" data-id="' + L.id + '">🎤 Nói theo mẫu (' + (1 + L.sents.length) + " câu)</button>";
  h += parentCard(L);
  h += '<button class="btn ok wide big" data-act="usedone">Con đã luyện xong ✓</button>';
  return h;
};
function parentCard(L) {
  var h = '<section class="card stack" style="background:var(--c6)"><h2>👨‍👩‍👧 Góc phụ huynh</h2><p class="small">Ba mẹ dành 3–5 phút hỏi đáp cùng con. Không cần phát âm hay, chỉ cần vui và khen con.</p>';
  L.parent.forEach(function (x) {
    h += '<div class="item" style="align-items:flex-start"><span class="em">💬</span><span class="grow"><b>Ba mẹ:</b> ' + esc(x.q) + "<br><b>Con:</b> " + esc(x.a) + '<br><span class="sub">' + esc(x.vi) + "</span></span>" + sayBtn(x.q, "sm") + "</div>";
  });
  return h + "</section>";
}
ACTS.usedone = function () { stepDone(V.id, "u"); SFX.play("star"); back(); };
ACTS.saylines = function (el) {
  var L = getL(el.dataset.id), lines = [L.pattern].concat(L.sents).map(function (s) { return { en: s.en, vi: s.vi, me: true }; });
  startTalk(lines, { title: "Nói theo mẫu · " + L.title, lesson: L.id });
};
ACTS.role = function (el) {
  var L = getL(el.dataset.id), r = el.dataset.r;
  startTalk(L.dlg.map(function (l) { return { en: l[1], vi: l[2], who: l[0], me: l[0] === r }; }), { title: "Đóng vai " + r + " · " + lName(L), lesson: L.id, dlg: L.id, role: r });
};

/* ================= HỘI THOẠI (lớp 3) ================= */
var AVC = { "Bi": "#3D7BFF", "Mai": "#E6559B", "Nam": "#22A55B", "Lucy": "#B455E0", "Ben": "#FF8A3D", "Linh": "#E5484D", "Ms Hoa": "#1C8B8B", "Mum": "#D63A7A", "Dad": "#5A6B8C" };
function voiceOf(who) { var p = LOP3.people[who] || { g: "m", p: 1.2 }; return { pitch: p.p, gender: p.g }; }
function dlgCard(L, compact) {
  var first = L.dlg[0][0];
  var h = '<section class="card stack"><div class="row"><h3 class="grow">🗨️ Hội thoại</h3><button class="btn sm" data-act="dplay" data-id="' + L.id + '">▶ Nghe</button><button class="btn sm" data-act="dplay" data-id="' + L.id + '" data-slow="1">🐢</button></div><div class="dlines">';
  L.dlg.forEach(function (l, i) {
    var r = l[0] !== first;
    h += '<div class="dl' + (r ? " r" : "") + '" id="dl' + i + '"><span class="av" style="background:' + (AVC[l[0]] || "#888") + '">' + esc(l[0].replace("Ms ", "").charAt(0)) + '</span><div class="bb"><div class="who">' + esc(l[0]) + '</div><div class="en">' + (V.hideEn ? "• • •" : esc(l[1])) + "</div>" + (V.hideVi ? "" : '<div class="vi">' + esc(l[2]) + "</div>") + "</div>" + sayBtn(l[1], "sm") + "</div>";
  });
  return h + "</div></section>";
}
ACTS.dplay = function (el) {
  var L = getL(el.dataset.id);
  VOICE.seq(L.dlg.map(function (l) { var v = voiceOf(l[0]); return { text: l[1], who: l[0], pitch: v.pitch, gender: v.gender, gap: 400 }; }), !!el.dataset.slow, function (i) {
    document.querySelectorAll(".dl").forEach(function (n, j) { n.classList.toggle("on", j === i); });
  }, function () { document.querySelectorAll(".dl").forEach(function (n) { n.classList.remove("on"); }); });
};
VIEWS.dlgs = function () {
  var h = '<div class="talkrow">' + bw("happy") + '<div class="bubble grow">Mỗi Unit có một đoạn hội thoại ngắn. Nghe, đọc theo, trả lời câu hỏi rồi đóng vai nhé!</div></div>';
  LOP3.themes.forEach(function (t, ti) {
    h += '<section class="card"><h3>' + t.icon + " " + esc(t.vi) + "</h3>";
    LOP3.units.forEach(function (u) {
      if (u.theme !== ti) return; var d = P().dlg[u.id];
      h += '<button class="item" style="margin-top:8px" data-act="dlg" data-id="' + u.id + '"><span class="em">' + u.icon + '</span><span class="grow"><b>' + esc(lName(u)) + '</b><br><span class="sub">' + esc(u.dlg[0][1]) + "</span></span>" + (d && d.best != null ? starsHtml(d.stars || 0) : '<span class="pill">Chưa nghe</span>') + "</button>";
    });
    h += "</section>";
  });
  return h;
};
ACTS.dlg = function (el) { go({ name: "dlg", id: el.dataset.id }); };
VIEWS.dlg = function () {
  var L = getL(V.id), h = '<div class="lhead"><span class="em">' + L.icon + '</span><div class="grow"><h1>' + esc(lName(L)) + '</h1><p class="muted" style="font-weight:800">Hội thoại</p></div></div>';
  h += '<div class="seg"><button data-act="hide" data-k="hideEn" aria-pressed="' + !V.hideEn + '">Hiện tiếng Anh</button><button data-act="hide" data-k="hideVi" aria-pressed="' + !V.hideVi + '">Hiện tiếng Việt</button></div>';
  h += dlgCard(L, false);
  if (V.hideEn) h += '<p class="small muted">Đang che tiếng Anh để luyện nghe. Nghe xong bật lại để kiểm tra.</p>';
  h += '<button class="btn primary wide big" data-act="dquiz" data-id="' + L.id + '">🎧 Nghe và trả lời câu hỏi</button><div class="row">';
  var ppl = []; L.dlg.forEach(function (l) { if (ppl.indexOf(l[0]) < 0) ppl.push(l[0]); });
  ppl.forEach(function (p) { h += '<button class="btn grow" data-act="role" data-id="' + L.id + '" data-r="' + esc(p) + '">🎭 Đóng vai ' + esc(p) + "</button>"; });
  return h + "</div>";
};
ACTS.hide = function (el) { V[el.dataset.k] = !V[el.dataset.k]; render(); };
ACTS.dquiz = function (el) {
  var L = getL(el.dataset.id), seq = L.dlg.map(function (l) { var v = voiceOf(l[0]); return { text: l[1], who: l[0], pitch: v.pitch, gender: v.gender, gap: 400 }; });
  startQuiz({ title: "Nghe hội thoại · " + lName(L), qs: L.dq.map(function (q) { return qMC(q.q, null, q.o, 0, { seq: seq }); }), onDone: function (sc, tot, stars) { var d = P().dlg[L.id] || (P().dlg[L.id] = {}); d.best = Math.max(d.best || 0, sc); d.stars = Math.max(d.stars || 0, stars); save(); } });
};

/* ================= MẪU CÂU ================= */
VIEWS.patterns = function () {
  var h = '<div class="talkrow">' + bw("happy") + '<div class="bubble grow">' + (ST.g === 3 ? "Mỗi Unit có 1–2 cấu trúc câu. Nghe, xếp câu và điền từ để nhớ lâu nhé!" : "Mỗi bài có một mẫu câu và một bài vè. Hát theo Bon rồi xếp câu nhé!") + "</div></div><section class=\"card\">";
  LIST().forEach(function (L) {
    var s = P().les[L.id] || {}, pk = s.pat;
    h += '<button class="item" style="margin-top:8px" data-act="pattern" data-id="' + L.id + '"><span class="em">' + L.icon + '</span><span class="grow"><b>' + esc(lName(L)) + '</b><br><span class="sub">' + esc(pats(L)[0].en) + "</span></span>" + (pk ? starsHtml(pk) : "") + "</button>";
  });
  return h + "</section>";
};
ACTS.pattern = function (el) { go({ name: "pattern", id: el.dataset.id }); };
VIEWS.pattern = function () {
  var L = getL(V.id), h = '<div class="lhead"><span class="em">' + L.icon + '</span><div class="grow"><h1>' + esc(lName(L)) + '</h1><p class="muted" style="font-weight:800">Mẫu câu</p></div></div>';
  pats(L).forEach(function (p) { h += '<section class="patbox stack" style="gap:6px"><div class="en">' + esc(p.en) + '</div><div class="muted" style="font-weight:700">' + esc(p.vi) + '</div><div class="row">' + sayBtn(p.en) + sayBtn(p.en, "", true) + "</div></section>"; });
  if (L.qa) { h += '<section class="card stack"><h3>Hỏi và đáp</h3>'; L.qa.forEach(function (x) { h += '<div class="item" style="align-items:flex-start"><span class="grow"><b>' + esc(x.q) + "</b><br>→ " + esc(x.a) + '<br><span class="sub">' + esc(x.vi) + "</span></span>" + sayBtn(x.q + " " + x.a, "sm") + "</div>"; }); h += "</section>"; }
  if (L.gram && gram(L.gram)) h += '<button class="item" data-act="gram" data-id="' + L.gram + '"><span class="em">🧩</span><span class="grow"><b>Ngữ pháp liên quan: ' + esc(gram(L.gram).title) + '</b><br><span class="sub">' + esc(gram(L.gram).tip) + "</span></span></button>";
  if (L.chant) h += chantCard(L);
  h += '<button class="btn primary wide big" data-act="patquiz" data-id="' + L.id + '">🚂 Xếp câu và điền từ</button>';
  return h;
};
ACTS.patquiz = function (el) {
  var L = getL(el.dataset.id), qs = [];
  pats(L).forEach(function (p) { qs.push(qFB(p, L)); splitPair(p.en, p.vi).forEach(function (s) { if (s[0].split(" ").length <= 8) qs.push(qOR(s[0], s[1])); }); });
  (L.qa || []).forEach(function (x) { var v = String(x.vi).split(" – "); if (x.a.split(" ").length <= 8) qs.push(qOR(x.a, v[1] || x.vi)); });
  if (L.sents) L.sents.forEach(function (s) { if (s.en.split(" ").length <= 6) qs.push(qOR(s.en, s.vi)); });
  startQuiz({ title: "Mẫu câu · " + lName(L), qs: qs.slice(0, 7), onDone: function (sc, tot, stars) { var s = P().les[L.id] || (P().les[L.id] = { steps: {} }); s.pat = Math.max(s.pat || 0, stars); save(); } });
};
function splitQA(en) { var m = String(en).match(/[^?!.]+[?!.]+/g); return m ? m.map(function (x) { return x.trim(); }) : [en]; }
/* tách câu tiếng Anh và câu tiếng Việt thành từng cặp tương ứng */
function splitPair(en, vi) { var a = splitQA(en), b = splitQA(vi); return a.map(function (x, i) { return [x, a.length === b.length ? b[i] : vi]; }); }

/* ================= LUYỆN NGHE ================= */
VIEWS.listen = function () {
  var h = '<div class="talkrow">' + bw("happy") + '<div class="bubble grow">Bấm loa để nghe, rồi chọn hình đúng. Nghe lại bao nhiêu lần cũng được! ' + viBtn("Bấm loa để nghe, rồi chọn hình đúng. Nghe lại bao nhiêu lần cũng được!") + "</div></div>";
  LIST().forEach(function (L) {
    var r = P().lis;
    h += '<section class="item" style="flex-wrap:wrap"><span class="em">' + L.icon + '</span><span class="grow"><b>' + esc(lName(L)) + '</b><br><span class="sub">' + esc(lSub(L)) + '</span></span><span class="row" style="gap:6px">' +
      '<button class="btn sm" data-act="lis" data-id="' + L.id + '" data-k="w">🔊 Từ ' + (r[L.id + "w"] ? starsHtml(r[L.id + "w"]) : "") + "</button>" +
      (sentsOf(L).length ? '<button class="btn sm" data-act="lis" data-id="' + L.id + '" data-k="s">💬 Câu ' + (r[L.id + "s"] ? starsHtml(r[L.id + "s"]) : "") + "</button>" : "") +
      (L.dq ? '<button class="btn sm" data-act="dquiz" data-id="' + L.id + '">🗨️ Hội thoại</button>' : "") + "</span></section>";
  });
  return h;
};
ACTS.lis = function (el) {
  var L = getL(el.dataset.id), k = el.dataset.k, qs;
  if (k === "w") qs = shuffle(L.words).map(function (w) { return qLP(w, L.words); });
  else { var ss = sentsOf(L); qs = shuffle(ss).map(function (s) { return qLS(s, ss.concat(L.words)); }); }
  startQuiz({ title: (k === "w" ? "Nghe từ · " : "Nghe câu · ") + lName(L), qs: qs.slice(0, 8), onDone: function (sc, tot, stars) { P().lis[L.id + k] = Math.max(P().lis[L.id + k] || 0, stars); save(); } });
};

/* ================= LUYỆN NÓI ================= */
VIEWS.speak = function () {
  var h = '<div class="talkrow">' + bw("happy") + '<div class="bubble grow">' + (MIC.ok() ? "Bấm micro rồi nói. Máy sẽ nghe và tô màu: xanh là nói rõ, đỏ là nói lại nhé." : "Máy này chưa nghe được giọng con (nên dùng Chrome). Con vẫn luyện được: nghe mẫu, nói to theo rồi tự chấm.") + "</div></div>";
  LIST().forEach(function (L) {
    var t = P().talk[L.id];
    h += '<section class="item" style="flex-wrap:wrap"><span class="em">' + L.icon + '</span><span class="grow"><b>' + esc(lName(L)) + '</b><br><span class="sub">' + esc(pats(L)[0].en) + '</span></span><span class="row" style="gap:6px"><button class="btn sm" data-act="talkpat" data-id="' + L.id + '">🎤 Mẫu câu ' + (t ? starsHtml(t) : "") + "</button>";
    if (L.dlg) { var ppl = []; L.dlg.forEach(function (l) { if (ppl.indexOf(l[0]) < 0) ppl.push(l[0]); }); ppl.forEach(function (p) { h += '<button class="btn sm" data-act="role" data-id="' + L.id + '" data-r="' + esc(p) + '">🎭 ' + esc(p) + "</button>"; }); }
    h += "</span></section>";
  });
  return h;
};
ACTS.talkpat = function (el) {
  var L = getL(el.dataset.id), lines = [];
  pats(L).forEach(function (p) { splitPair(p.en, p.vi).forEach(function (s) { lines.push({ en: s[0], vi: s[1], me: true }); }); });
  sentsOf(L).slice(0, 3).forEach(function (s) { lines.push({ en: s.en, vi: s.vi, me: true }); });
  startTalk(lines, { title: "Luyện nói · " + lName(L), talk: L.id });
};

/* bộ chạy luyện nói */
function startTalk(lines, o) { go(Object.assign({ name: "talk", lines: lines, k: 0, res: {}, fb: null, rec: false, heard: "", self: !MIC.ok() }, o)); }
VIEWS.talk = function () {
  var ls = V.lines, mine = ls.filter(function (l) { return l.me; }).length, doneN = 0;
  ls.forEach(function (l, i) { if (l.me && i < V.k) doneN++; });
  var h = '<div class="qhead"><button class="qx" data-act="back" aria-label="Thoát">✕</button><div class="bar"><i style="width:' + Math.round(doneN / mine * 100) + '%"></i></div><b>' + doneN + "/" + mine + "</b></div>";
  if (V.done) {
    var st = V.avg >= 85 ? 3 : V.avg >= 60 ? 2 : 1;
    return h + '<section class="card result stack">' + bw("cheer", "") + '<div class="bigstars">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= st ? "" : "off") + '">⭐</i>'; }).join("") + '</div><h2>' + (V.avg >= 85 ? "Con nói hay quá!" : V.avg >= 60 ? "Giỏi lắm! Luyện thêm chút nữa nhé." : "Cố lên! Nghe mẫu rồi nói chậm, rõ từng từ nhé.") + '</h2><p class="muted">' + esc(V.title) + "</p></section>" +
      '<div class="row"><button class="btn grow" data-act="talkagain">🔁 Nói lại</button><button class="btn primary grow" data-act="back">Xong</button></div>';
  }
  if (V.dlg) {
    h += '<div class="dlines">';
    for (var i = 0; i < V.k; i++) { var l = ls[i]; h += '<div class="dl' + (l.me ? " r" : "") + '"><span class="av" style="background:' + (AVC[l.who] || "#888") + '">' + esc(l.who.replace("Ms ", "").charAt(0)) + '</span><div class="bb"><div class="who">' + esc(l.who) + (l.me ? " (con)" : "") + '</div><div class="en">' + esc(l.en) + "</div></div></div>"; }
    h += "</div>";
  }
  var c = ls[V.k];
  if (!c) return h;
  if (!c.me) return h + '<div class="dl on"><span class="av" style="background:' + (AVC[c.who] || "#888") + '">' + esc(c.who.charAt(0)) + '</span><div class="bb"><div class="who">' + esc(c.who) + ' đang nói…</div><div class="en">' + esc(c.en) + '</div><div class="vi">' + esc(c.vi) + '</div></div></div><button class="btn primary wide" data-act="tkskip">Đến lượt con ›</button>';
  h += '<section class="card stack center">' + (V.dlg ? '<h3>Đến lượt con: ' + esc(c.who) + "</h3>" : "<h3>Câu " + (V.k + 1) + "/" + ls.length + "</h3>");
  h += '<div class="tsent">' + (V.fb && V.fb.marks ? String(c.en).split(/\s+/).map(function (t, i) { return '<span class="tw ' + (V.fb.marks[i] ? "ok" : "miss") + '">' + esc(t) + "</span>"; }).join(" ") : esc(c.en)) + '</div><div class="muted" style="font-weight:700">' + esc(c.vi) + "</div>";
  h += '<div class="row" style="justify-content:center">' + sayBtn(c.en) + sayBtn(c.en, "", true) + "</div>";
  if (V.self) {
    if (!V.fb) h += '<p class="muted small">Nghe mẫu, nói to theo 2 lần rồi tự chấm nhé.</p><div class="row"><button class="btn grow" data-act="tkself" data-ok="0">🔁 Nói lại</button><button class="btn ok grow" data-act="tkself" data-ok="1">👍 Con nói được rồi</button></div>';
    else h += '<div class="fb ok">' + bw("cheer", "") + "<div><b>Giỏi lắm!</b></div></div>" + '<button class="btn primary wide big" data-act="tknext" data-focus>Tiếp ›</button>';
  } else if (!V.fb) {
    h += '<button class="mic' + (V.rec ? " on" : "") + '" data-act="mic" aria-label="' + (V.rec ? "Dừng" : "Bấm để nói") + '">🎤</button><p class="muted small">' + (V.rec ? "Đang nghe… con nói cả câu nhé" : "Bấm micro rồi nói câu trên") + '</p><div class="heard" id="heard">' + esc(V.heard) + "</div>" + (V.msg ? '<div class="note">' + esc(V.msg) + "</div>" : "");
  } else {
    var ok = V.fb.pct >= 70;
    h += '<div class="fb ' + (ok ? "ok" : "bad") + '">' + bw(ok ? "cheer" : "oops", "") + "<div><b>" + (ok ? "Tuyệt vời! " + V.fb.pct + "%" : "Gần đúng rồi! " + V.fb.pct + "%") + '</b><span class="small">' + "Máy nghe được: “" + esc(V.fb.heard) + "”</span></div></div>";
    h += '<div class="row"><button class="btn grow" data-act="tkretry">🎤 Nói lại</button><button class="btn primary grow" data-act="tknext" data-focus>Tiếp ›</button></div>';
  }
  return h + "</section>";
};
AFTER.talk = function () {
  if (V.done || V.played === V.k) return;
  var c = V.lines[V.k]; if (!c) return;
  V.played = V.k;
  if (!c.me) {
    var arr = [], k = V.k; while (k < V.lines.length && !V.lines[k].me) { arr.push(V.lines[k]); k++; }
    VOICE.seq(arr.map(function (l) { var v = voiceOf(l.who); return { text: l.en, who: l.who, pitch: v.pitch, gender: v.gender, gap: 350 }; }), false, null, function () { if (V.name === "talk") ACTS.tkskip(); });
  } else setTimeout(function () { if (V.name === "talk" && !V.fb) VOICE.say(c.en); }, 250);
};
ACTS.tkskip = function () { VOICE.stop(); while (V.k < V.lines.length && !V.lines[V.k].me) V.k++; if (V.k >= V.lines.length) return tkFinish(); render(); };
ACTS.mic = function () {
  if (V.rec) { MIC.stop(); return; }
  V.rec = true; V.heard = ""; V.msg = ""; render();
  var target = V.lines[V.k].en;
  MIC.listen(function (t) { V.heard = t; var e = $("#heard"); if (e) e.textContent = t; }, function (err, t) {
    if (V.name !== "talk") return;
    V.rec = false; t = t || V.heard;
    if (!t) {
      if (err === "not-allowed" || err === "service-not-allowed") { V.self = true; V.msg = ""; toast("Trang chưa được phép dùng micro, chuyển sang tự chấm."); }
      else V.msg = "Chưa nghe rõ. Con bấm micro rồi nói to hơn nhé.";
      render(); return;
    }
    var sc = speechScore(target, t); V.fb = { pct: sc.pct, marks: sc.marks, heard: t };
    V.res[V.k] = Math.max(V.res[V.k] || 0, sc.pct);
    if (sc.pct >= 70) { SFX.play("ok"); bump(); save(); } else SFX.play("bad");
    render();
  });
};
ACTS.tkself = function (el) { if (el.dataset.ok === "1") { V.fb = { pct: 100 }; V.res[V.k] = 100; SFX.play("ok"); bump(); save(); render(); } else VOICE.say(V.lines[V.k].en, true); };
ACTS.tkretry = function () { V.fb = null; V.heard = ""; render(); };
ACTS.tknext = function () { V.fb = null; V.heard = ""; V.msg = ""; V.k++; if (V.k >= V.lines.length) return tkFinish(); render(); };
function tkFinish() {
  var mine = [], sum = 0; V.lines.forEach(function (l, i) { if (l.me) { mine.push(i); sum += V.res[i] || 0; } });
  V.avg = mine.length ? Math.round(sum / mine.length) : 0; V.done = true;
  var st = V.avg >= 85 ? 3 : V.avg >= 60 ? 2 : 1;
  if (V.talk) P().talk[V.talk] = Math.max(P().talk[V.talk] || 0, st);
  if (V.lesson) stepDone(V.lesson, "u");
  save(); SFX.play("win"); render(); confettiBurst();
}
ACTS.talkagain = function () { V.k = 0; V.res = {}; V.done = false; V.fb = null; V.played = -1; render(); };

/* ================= ĐỌC HIỂU (lớp 3) ================= */
VIEWS.reading = function () {
  var h = '<div class="talkrow">' + bw("happy") + '<div class="bubble grow">Mỗi bài đọc dưới 50 từ. Bấm vào từng câu để nghe và xem nghĩa, rồi trả lời câu hỏi nhé!</div></div>';
  LOP3.themes.forEach(function (t, ti) {
    h += '<section class="card"><h3>' + t.icon + " " + esc(t.vi) + "</h3>";
    LOP3.units.forEach(function (u) { if (u.theme !== ti) return; var r = P().read[u.id]; h += '<button class="item" style="margin-top:8px" data-act="read" data-id="' + u.id + '"><span class="em">📖</span><span class="grow"><b>' + esc(u.read.t) + '</b><br><span class="sub">' + esc(lName(u)) + " · " + wc(u.read) + " từ</span></span>" + (r ? starsHtml(r.stars || 0) : '<span class="pill">Chưa đọc</span>') + "</button>"; });
    h += "</section>";
  });
  return h;
};
function wc(r) { var n = 0; r.s.forEach(function (s) { n += s[0].split(/\s+/).length; }); return n; }
ACTS.read = function (el) { go({ name: "read", id: el.dataset.id, tr: false, sel: -1 }); };
VIEWS.read = function () {
  var L = getL(V.id), R = L.read, h = '<div class="seg"><button data-act="rtr" data-v="0" aria-pressed="' + !V.tr + '">Đọc cả bài</button><button data-act="rtr" data-v="1" aria-pressed="' + !!V.tr + '">Từng câu + nghĩa</button></div>';
  h += '<div class="row"><button class="btn sm" data-act="rall">▶ Nghe cả bài</button><button class="btn sm" data-act="rall" data-slow="1">🐢 Chậm</button></div>';
  h += '<article class="paper"><h2>' + esc(R.t) + "</h2>";
  if (V.tr) R.s.forEach(function (s, i) { h += '<div class="rline"><span class="rs" id="rs' + i + '" data-act="rsent" data-i="' + i + '">' + esc(s[0]) + '</span><span class="vi">' + esc(s[1]) + "</span></div>"; });
  else { h += "<p>"; R.s.forEach(function (s, i) { h += '<span class="rs' + (V.sel === i ? " on" : "") + '" id="rs' + i + '" data-act="rsent" data-i="' + i + '">' + esc(s[0]) + "</span> "; }); h += "</p>"; }
  h += "</article>";
  if (!V.tr && V.sel >= 0) h += '<div class="note pop"><b>' + esc(R.s[V.sel][0]) + "</b><br>" + esc(R.s[V.sel][1]) + "</div>";
  h += '<section class="card"><h3>Từ trong bài</h3><div class="row" style="margin-top:8px">'; L.words.forEach(function (w) { h += '<button class="btn sm" data-act="say" data-t="' + esc(w.w) + '">' + pic(w.e, "sm") + " " + esc(w.w) + "</button>"; }); h += "</div></section>";
  h += '<button class="btn primary wide big" data-act="rquiz">✍️ Trả lời ' + R.q.length + " câu hỏi</button>";
  return h;
};
ACTS.rtr = function (el) { V.tr = el.dataset.v === "1"; render(); };
ACTS.rsent = function (el) { var i = +el.dataset.i; V.sel = i; var L = getL(V.id); VOICE.say(L.read.s[i][0]); if (!V.tr) render(); };
ACTS.rall = function (el) {
  var L = getL(V.id);
  VOICE.seq(L.read.s.map(function (s) { return { text: s[0], pitch: 1.15 }; }), !!el.dataset.slow, function (i) { document.querySelectorAll(".rs").forEach(function (n, j) { n.classList.toggle("on", j === i); }); }, function () { document.querySelectorAll(".rs").forEach(function (n) { n.classList.remove("on"); }); });
};
ACTS.rquiz = function () {
  var L = getL(V.id);
  startQuiz({ title: "Đọc hiểu · " + L.read.t, intro: "Đọc lại bài nếu cần, rồi chọn đáp án đúng.", passage: L.read, qs: L.read.q.map(function (q) { return qMC(q.q, q.vi, q.o, 0); }), onDone: function (sc, tot, stars) { var r = P().read[L.id] || (P().read[L.id] = {}); r.best = Math.max(r.best || 0, sc); r.stars = Math.max(r.stars || 0, stars); save(); } });
};

/* ================= NGỮ PHÁP (lớp 3) ================= */
VIEWS.grammar = function () {
  var h = '<div class="talkrow">' + bw("think") + '<div class="bubble grow">Ngữ pháp dễ thôi! Mỗi bài giải thích ngắn, có ví dụ và 6 câu luyện.</div></div><section class="card">';
  LOP3.grammar.forEach(function (g, i) { var r = P().gram[g.id]; h += '<button class="item" style="margin-top:8px" data-act="gram" data-id="' + g.id + '"><span class="em">' + g.icon + '</span><span class="grow"><b>' + (i + 1) + ". " + esc(g.title) + '</b><br><span class="sub">' + esc(g.en) + "</span></span>" + (r ? starsHtml(r.stars || 0) : '<span class="pill">Chưa học</span>') + "</button>"; });
  return h + "</section>";
};
ACTS.gram = function (el) { go({ name: "gram", id: el.dataset.id }); };
VIEWS.gram = function () {
  var g = gram(V.id), h = '<div class="lhead"><span class="em">' + g.icon + '</span><div class="grow"><h1>' + esc(g.title) + '</h1><p class="muted" style="font-weight:800">' + esc(g.en) + "</p></div></div>";
  h += '<div class="talkrow">' + bw("think") + '<div class="bubble grow">' + esc(g.explain) + "</div></div>";
  h += '<section class="card"><table class="wtable">'; g.table.forEach(function (r) { h += '<tr><td><b>' + esc(r[0]) + '</b></td><td><span class="pill doing">' + esc(r[1]) + '</span></td><td>' + esc(r[2]) + "</td><td>" + sayBtn(r[2], "sm") + "</td></tr>"; }); h += "</table></section>";
  h += '<div class="note">💡 ' + esc(g.tip) + "</div>";
  h += '<section class="card stack"><h3>Ví dụ</h3>'; g.ex.forEach(function (e) { h += '<div class="item"><span class="grow"><b>' + esc(e[0]) + '</b><br><span class="sub">' + esc(e[1]) + "</span></span>" + sayBtn(e[0], "sm") + "</div>"; }); h += "</section>";
  var units = LOP3.units.filter(function (u) { return u.gram === g.id; }).map(function (u) { return "Unit " + lNum(u); });
  if (units.length) h += '<p class="small muted">Dùng trong: ' + units.join(", ") + ".</p>";
  h += '<button class="btn primary wide big" data-act="gquiz">✍️ Luyện ' + g.qs.length + " câu</button>";
  return h;
};
ACTS.gquiz = function () {
  var g = gram(V.id);
  startQuiz({ title: "Ngữ pháp · " + g.title, qs: g.qs.map(function (q) { var x = qMC(q.q, null, q.o, 0); x.t = "fb"; x.sent = q.q; x.why = q.why; return x; }), onDone: function (sc, tot, stars) { var r = P().gram[g.id] || (P().gram[g.id] = {}); r.best = Math.max(r.best || 0, sc); r.stars = Math.max(r.stars || 0, stars); save(); } });
};

/* ================= PHÁT ÂM (lớp 3) ================= */
VIEWS.phonics = function () {
  var h = '<div class="talkrow">' + bw("happy") + '<div class="bubble grow">Mỗi Unit luyện một âm. Nghe kỹ âm đầu của từ rồi nói theo nhé!</div></div><div class="lgrid">';
  LOP3.units.forEach(function (u) {
    var r = P().ph[u.id];
    h += '<button class="lcard' + (r ? " done" : "") + '" data-act="phon" data-id="' + u.id + '"><span class="num">U' + lNum(u) + '</span><span class="em display" style="color:var(--brand-d);font-weight:800">' + esc(u.ph.ipa) + '</span><b>' + u.ph.w.map(function (x) { return esc(x[0]); }).join(", ") + "</b>" + (r ? starsHtml(r) : "") + "</button>";
  });
  return h + "</div>";
};
ACTS.phon = function (el) { go({ name: "phon", id: el.dataset.id }); };
VIEWS.phon = function () {
  var L = getL(V.id), ph = L.ph, h = '<section class="card center stack"><span class="display" style="font-size:4rem;font-weight:800;color:var(--brand-d);line-height:1">' + esc(ph.ipa) + '</span><p class="muted" style="font-weight:800">Âm của chữ “' + esc(ph.s) + '” · ' + esc(lName(L)) + "</p></section>";
  h += '<div class="opts three">'; ph.w.forEach(function (x) { h += '<button class="opt" data-act="say" data-t="' + esc(x[0]) + '">' + pic(x[1]) + "<span>" + esc(x[0]).replace(new RegExp(esc(ph.s), "i"), function (m) { return '<u style="color:var(--brand-d)">' + m + "</u>"; }) + "</span></button>"; }); h += "</div>";
  h += '<button class="btn wide" data-act="phall">🔊 Nghe cả 3 từ</button><button class="btn primary wide big" data-act="phquiz">🎯 Luyện nghe âm</button>';
  return h;
};
ACTS.phall = function () { var L = getL(V.id); VOICE.seq(L.ph.w.map(function (x) { return { text: x[0], gap: 500 }; }), true); };
ACTS.phquiz = function () {
  var L = getL(V.id), mine = L.ph.w.map(function (x) { return { w: x[0], e: x[1] }; }), others = [];
  LOP3.units.forEach(function (u) { if (u.id !== L.id && u.ph.s !== L.ph.s) u.ph.w.forEach(function (x) { others.push({ w: x[0], e: x[1] }); }); });
  var qs = mine.map(function (w) { return qLP(w, mine.concat(sample(others, 3))); });
  mine.forEach(function (w) { var ds = sample(others, 2), o = shuffle([w].concat(ds)); qs.push({ t: "ph", prompt: "Hình nào có âm " + L.ph.ipa + " (chữ “" + L.ph.s + "”)?", opts: o.map(function (x) { return { p: x.e, say: x.w }; }), a: o.indexOf(w), after: w.w, w: w.w }); });
  startQuiz({ title: "Phát âm " + L.ph.ipa, qs: shuffle(qs), onDone: function (sc, tot, stars) { P().ph[L.id] = Math.max(P().ph[L.id] || 0, stars); save(); } });
};

/* ================= CHỮ CÁI + TẬP TÔ (lớp 1) ================= */
VIEWS.alpha = function () {
  var h = '<div class="talkrow">' + bw("happy") + '<div class="bubble grow">Bấm vào chữ để nghe và tập tô nhé! Chữ nào tô xong sẽ có màu xanh. ' + viBtn("Bấm vào chữ để nghe và tập tô nhé!") + "</div></div>";
  h += '<div class="row"><button class="btn grow" data-act="abc">🎵 Hát A B C</button><button class="btn primary grow" data-act="abcquiz">🎯 Nghe chữ, chọn chữ</button></div><div class="agrid">';
  LOP1.alphabet.forEach(function (a) { h += '<button class="ab' + (P().alpha[a.l] ? " done" : "") + '" data-act="letter" data-l="' + a.l + '"><span class="L">' + a.l + a.l.toLowerCase() + '</span><span class="e">' + a.e + "</span><small>" + esc(a.w) + "</small></button>"; });
  return h + "</div>";
};
ACTS.abc = function () { VOICE.seq([{ text: "A, B, C, D, E, F, G." }, { text: "H, I, J, K, L, M, N, O, P." }, { text: "Q, R, S, T, U, V." }, { text: "W, X, Y, and Z." }, { text: "Now I know my A B C!" }], false); };
ACTS.abcquiz = function () {
  var A = LOP1.alphabet, qs = sample(A, 8).map(function (a) { var o = shuffle([a].concat(sample(A.filter(function (x) { return x !== a; }), 2))); return { t: "lp", say: a.l, prompt: "Nghe và chọn chữ cái đúng", opts: o.map(function (x) { return { L: x.l }; }), a: o.indexOf(a), after: a.l + " is for " + a.w + "." }; });
  startQuiz({ title: "Chữ cái", qs: qs, onDone: function () { dayDid("alpha"); save(); } });
};
ACTS.letter = function (el) { go({ name: "letter", l: el.dataset.l }); };
VIEWS.letter = function () {
  var a = LOP1.alphabet.filter(function (x) { return x.l === V.l; })[0], i = LOP1.alphabet.indexOf(a);
  var wordHtml = esc(a.w).replace(new RegExp(a.l, "i"), function (m) { return '<u style="color:var(--brand-d)">' + m + "</u>"; });
  var h = '<section class="card center stack"><div class="row" style="justify-content:center;gap:24px"><span class="display" style="font-size:5rem;font-weight:800;color:var(--brand-d);line-height:1">' + a.l + " " + a.l.toLowerCase() + "</span>" + pic(a.e, "xl") + '</div><div class="display" style="font-size:2rem;font-weight:800">' + wordHtml + "</div>" +
    '<div class="row" style="justify-content:center">' + sayBtn(a.l + " is for " + a.w + ".") + sayBtn(a.w, "", true) + "</div></section>";
  h += '<section class="card stack"><div class="row"><h2 class="grow">✏️ Tập tô chữ ' + a.l + '</h2><button class="btn sm" data-act="tclear">Xóa</button></div><p class="muted small">Dùng ngón tay (hoặc chuột) tô theo nét chữ màu xám.</p><div class="traceWrap"><canvas id="tbg"></canvas><canvas id="tdraw"></canvas></div><button class="btn primary wide big" data-act="tcheck">Kiểm tra</button></section>';
  h += '<div class="row"><button class="btn grow" data-act="letter" data-l="' + LOP1.alphabet[(i + 25) % 26].l + '">‹ ' + LOP1.alphabet[(i + 25) % 26].l + '</button><button class="btn grow" data-act="letter" data-l="' + LOP1.alphabet[(i + 1) % 26].l + '">' + LOP1.alphabet[(i + 1) % 26].l + " ›</button></div>";
  return h;
};
AFTER.letter = function () { traceInit(V.l); setTimeout(function () { var a = LOP1.alphabet.filter(function (x) { return x.l === V.l; })[0]; VOICE.say(a.l + " is for " + a.w + "."); }, 200); };
var TR = null;
function traceInit(ch) {
  var bg = $("#tbg"), dr = $("#tdraw"); if (!bg || !dr) return;
  var r = bg.getBoundingClientRect(), dpr = window.devicePixelRatio || 1, W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
  [bg, dr].forEach(function (c) { c.width = W; c.height = H; });
  var g = bg.getContext("2d");
  g.clearRect(0, 0, W, H);
  g.font = "800 " + Math.round(H * 0.78) + "px 'Baloo 2', Nunito, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "#ECE4F5"; g.fillText(ch, W / 2, H * 0.55);
  g.setLineDash([10 * dpr, 10 * dpr]); g.lineWidth = 3 * dpr; g.strokeStyle = "#B9A9D3"; g.strokeText(ch, W / 2, H * 0.55);
  var mask = g.getImageData(0, 0, W, H).data, d = dr.getContext("2d");
  d.lineCap = "round"; d.lineJoin = "round"; d.lineWidth = H * 0.075; d.strokeStyle = getComputedStyle(document.body).getPropertyValue("--brand").trim() || "#FF7A2F";
  TR = { W: W, H: H, mask: mask, d: d, down: false, last: null };
  function pt(e) { var b = dr.getBoundingClientRect(), t = e.touches ? e.touches[0] : e; return [(t.clientX - b.left) * dpr, (t.clientY - b.top) * dpr]; }
  function start(e) { e.preventDefault(); TR.down = true; TR.last = pt(e); d.beginPath(); d.arc(TR.last[0], TR.last[1], d.lineWidth / 2, 0, 7); d.fillStyle = d.strokeStyle; d.fill(); }
  function move(e) { if (!TR.down) return; e.preventDefault(); var p = pt(e); d.beginPath(); d.moveTo(TR.last[0], TR.last[1]); d.lineTo(p[0], p[1]); d.stroke(); TR.last = p; }
  function end() { TR.down = false; }
  dr.addEventListener("pointerdown", start); dr.addEventListener("pointermove", move); window.addEventListener("pointerup", end);
  dr.addEventListener("touchstart", start, { passive: false }); dr.addEventListener("touchmove", move, { passive: false }); dr.addEventListener("touchend", end);
}
ACTS.tclear = function () { if (TR) TR.d.clearRect(0, 0, TR.W, TR.H); };
ACTS.tcheck = function () {
  if (!TR) return;
  var dd = TR.d.getImageData(0, 0, TR.W, TR.H).data, inL = 0, cov = 0, out = 0, drawn = 0;
  for (var i = 0; i < dd.length; i += 16) {
    var letter = TR.mask[i + 3] > 0 && TR.mask[i] < 245, ink = dd[i + 3] > 0;
    if (letter) { inL++; if (ink) cov++; } else if (ink) out++;
    if (ink) drawn++;
  }
  var c = inL ? cov / inL : 0, stray = drawn ? out / drawn : 1;
  if (c > 0.55 && stray < 0.55) { P().alpha[V.l] = 1; dayDid("alpha"); bump(); save(); SFX.play("win"); confettiBurst(); toast("Tô đẹp quá " + buddy() + " ơi! ⭐"); }
  else { SFX.play("bad"); toast(c <= 0.55 ? "Con tô thêm cho kín chữ nhé!" : "Con tô sát theo nét chữ hơn một chút nhé!"); }
};

/* ================= TẬP ĐỌC – VIẾT (lớp 1) ================= */
VIEWS.rw = function () {
  var h = '<div class="talkrow">' + bw("happy") + '<div class="bubble grow">Đọc câu ngắn rồi chọn hình đúng, và điền chữ còn thiếu vào từ nhé! ' + viBtn("Đọc câu ngắn rồi chọn hình đúng, và điền chữ còn thiếu vào từ nhé!") + "</div></div>";
  h += '<button class="item" data-act="nav" data-v="alpha"><span class="em">✏️</span><span class="grow"><b>Tập tô chữ cái A–Z</b><br><span class="sub">Đã tô ' + Object.keys(P().alpha).length + "/26 chữ</span></span></button>";
  LOP1.lessons.forEach(function (L) {
    var r = P().lis;
    h += '<section class="item" style="flex-wrap:wrap"><span class="em">' + L.icon + '</span><span class="grow"><b>' + esc(L.title) + '</b><br><span class="sub">' + esc(L.en) + '</span></span><span class="row" style="gap:6px"><button class="btn sm" data-act="rwq" data-id="' + L.id + '" data-k="r">📖 Đọc câu ' + (r[L.id + "r"] ? starsHtml(r[L.id + "r"]) : "") + '</button><button class="btn sm" data-act="rwq" data-id="' + L.id + '" data-k="m">🔤 Điền chữ ' + (r[L.id + "m"] ? starsHtml(r[L.id + "m"]) : "") + "</button></span></section>";
  });
  return h;
};
ACTS.rwq = function (el) {
  var L = getL(el.dataset.id), k = el.dataset.k, qs;
  if (k === "r") qs = shuffle(L.sents.concat([{ en: L.pattern.en, vi: L.pattern.vi, e: (L.words.filter(function (w) { return L.pattern.en.toLowerCase().indexOf(w.w) >= 0; })[0] || L.words[0]).e }])).map(function (s) { return qRP(s, L.sents.concat(L.words)); });
  else qs = shuffle(L.words).map(function (w) { return qML(w); });
  startQuiz({ title: (k === "r" ? "Đọc câu · " : "Điền chữ · ") + L.title, qs: qs, onDone: function (sc, tot, stars) { P().lis[L.id + k] = Math.max(P().lis[L.id + k] || 0, stars); save(); } });
};

/* ================= ÔN TẬP ================= */
function wrongWords() { var p = P().words; return allWords().filter(function (w) { var s = p[w.w]; return s && s.b > 0 && (s.l === 0 || s.b > s.o); }); }
VIEWS.review = function () {
  var ww = wrongWords(), lw = learnedWords();
  var h = '<div class="talkrow">' + bw("think") + '<div class="bubble grow">Ôn lại từ cũ để nhớ thật lâu. Trang ghi lại từ nào ' + buddy() + " hay nhầm để ôn trước.</div></div>";
  h += '<section class="card stack"><h2>🧠 Ôn từ hay nhầm</h2><p class="muted">' + (ww.length ? "Có " + ww.length + " từ con hay nhầm." : "Chưa có từ nào hay nhầm. Giỏi quá!") + '</p><div class="row"><button class="btn primary grow" data-act="revquiz" data-k="wrong"' + (ww.length ? "" : " disabled") + '>Ôn từ hay nhầm</button><button class="btn grow" data-act="revquiz" data-k="rand"' + (lw.length >= 3 ? "" : " disabled") + ">Ôn ngẫu nhiên</button></div></section>";
  if (ST.g === 3) {
    var t = P().g1test;
    h += '<section class="card stack" style="background:var(--c8)"><h2>🎒 Kiểm tra kiến thức Lớp 1</h2><p>15 câu về từ vựng và mẫu câu lớp 1: màu sắc, số đếm, con vật, đồ ăn… Làm xong, trang chỉ ra chủ đề nào cần ôn.</p>';
    if (t) { h += '<p><b>Lần gần nhất: ' + t.last + "/" + t.tot + "</b> · cao nhất " + t.best + "/" + t.tot + "</p>"; if (t.weak && t.weak.length) { h += '<p class="small"><b>Nên ôn:</b></p><div class="row">'; t.weak.forEach(function (id) { var g = getL(id); if (g) h += '<button class="btn sm" data-act="g1les" data-id="' + id + '">' + g.icon + " " + esc(g.title) + "</button>"; }); h += "</div>"; } }
    h += '<button class="btn primary wide big" data-act="g1test">' + (t ? "Làm lại bài kiểm tra" : "Bắt đầu kiểm tra") + "</button></section>";
    h += '<section class="card"><h3>Ôn theo chủ điểm</h3>'; LOP3.themes.forEach(function (th, ti) { h += '<button class="item" style="margin-top:8px" data-act="themerev" data-t="' + ti + '"><span class="em">' + th.icon + '</span><span class="grow"><b>' + esc(th.n) + '</b><br><span class="sub">' + esc(th.vi) + " · có lồng từ lớp 1</span></span></button>"; }); h += "</section>";
  }
  var dn = LIST().filter(function (L) { return lStepsN(L.id) > 0; });
  if (dn.length) { h += '<section class="card"><h3>Ôn theo bài đã học</h3>'; dn.forEach(function (L) { h += '<button class="item" style="margin-top:8px" data-act="revles" data-id="' + L.id + '"><span class="em">' + L.icon + '</span><span class="grow"><b>' + esc(lName(L)) + '</b><br><span class="sub">' + esc(lSub(L)) + "</span></span>" + starsHtml(lp(L.id).stars || 0) + "</button>"; }); h += "</section>"; }
  return h;
};
function mixQs(words, pool, n) {
  return sample(words, n).map(function (w, i) {
    var t = i % 3;
    if (ST.g === 1) return t === 2 && /^[a-z]+$/.test(w.w) ? qML(w) : qLP(w, pool);
    return t === 0 ? qLP(w, pool) : t === 1 ? qPW(w, pool) : qWP(w, pool);
  });
}
ACTS.revquiz = function (el) {
  var k = el.dataset.k, words = k === "wrong" ? wrongWords().slice(0, 10) : learnedWords();
  if (words.length < 3) words = allWords().slice(0, 20);
  startQuiz({ title: k === "wrong" ? "Ôn từ hay nhầm" : "Ôn ngẫu nhiên", qs: mixQs(words, allWords(), Math.min(10, Math.max(words.length, 6))), onDone: function () { dayDid("rev"); save(); } });
};
ACTS.revles = function (el) { var L = getL(el.dataset.id); startQuiz({ title: "Ôn bài · " + lName(L), qs: mixQs(L.words, L.words.concat(allWords()), Math.min(8, L.words.length + 2)), onDone: function () { dayDid("rev"); save(); } }); };
ACTS.themerev = function (el) {
  var ti = +el.dataset.t, words = [], g1 = [];
  LOP3.units.forEach(function (u) { if (u.theme === ti) { words = words.concat(u.words); (u.link || []).forEach(function (id) { g1 = g1.concat(getL(id).words); }); } });
  var qs = mixQs(words, words, 8).concat(sample(g1, 3).map(function (w) { return qLP(w, g1Words()); }));
  var fbs = []; LOP3.units.forEach(function (u) { if (u.theme === ti) fbs.push(qFB(u.pat[0], u)); });
  startQuiz({ title: "Ôn chủ điểm · " + LOP3.themes[ti].n, qs: shuffle(qs.concat(sample(fbs, 3))), onDone: function () { dayDid("rev"); save(); } });
};
ACTS.g1test = function () {
  var qs = [], G1 = LOP1.lessons, all = g1Words();
  shuffle(G1).forEach(function (L, i) {
    var w = L.words[Math.floor(Math.random() * L.words.length)], q;
    if (i % 4 === 0) q = qFB(L.pattern, L); else if (i % 4 === 1) q = qPW(w, all); else q = qLP(w, all);
    q.lid = L.id; qs.push(q);
  });
  var n = 1 + Math.floor(Math.random() * 10), q = qCT(n, ["🍎", "⭐", "🐟", "🦆"][n % 4]); q.lid = n <= 5 ? "l8" : "l9"; qs.push(q);
  shuffle(G1).slice(0, 2).forEach(function (L) { var s = L.sents[0]; var x = qRP(s, L.sents.concat(L.words)); x.lid = L.id; qs.push(x); });
  startQuiz({
    title: "Kiểm tra kiến thức Lớp 1", intro: "15 câu ôn lại lớp 1 cùng Bi. Cố lên nhé!", qs: qs.slice(0, 15),
    onDone: function (sc, tot, stars, wrongQs) {
      var weak = []; wrongQs.forEach(function (q) { if (q.lid && weak.indexOf(q.lid) < 0) weak.push(q.lid); });
      var t = P().g1test || { best: 0 }; P().g1test = { best: Math.max(t.best, sc), last: sc, tot: tot, weak: weak, t: Date.now() };
      dayDid("g1t"); save();
    }
  });
};
ACTS.g1les = function (el) { var L = getL(el.dataset.id), all = g1Words(); startQuiz({ title: "Ôn lớp 1 · " + L.title, qs: L.words.map(function (w, i) { return i % 2 ? qPW(w, all) : qLP(w, all); }).concat([qFB(L.pattern, L)]) }); };

/* ================= LUYỆN TẬP (menu điện thoại) ================= */
VIEWS.practice = function () {
  var h = '<div class="talkrow">' + bw("happy") + '<div class="bubble grow">Con muốn luyện gì nào?</div></div><div class="ggrid">';
  SECS[ST.g].forEach(function (s, i) { if (/^(home|lessons|review|settings)$/.test(s[0])) return; h += '<button class="gcard cx' + (i % 8 + 1) + '" data-act="nav" data-v="' + s[0] + '"><span class="em">' + s[1] + "</span><b>" + s[2] + "</b></button>"; });
  return h + "</div>";
};

/* ================= TIẾN ĐỘ ================= */
VIEWS.stats = function () {
  var dk = Object.keys(P().days).filter(function (k) { return P().days[k] > 0; }), tot = 0; dk.forEach(function (k) { tot += P().days[k]; });
  var lw = learnedWords().length, aw = allWords().length, done = LIST().filter(function (L) { return lDone(L.id); }).length;
  var h = '<div class="talkrow">' + bw("cheer") + '<div class="bubble grow">' + buddy() + " đã học " + dk.length + " ngày, trả lời đúng " + tot + " câu. Giỏi quá!</div></div>";
  h += '<div class="kpis"><div class="kpi"><span class="em">🔥</span><div><b>' + streak() + '</b><span>ngày liền</span></div></div><div class="kpi"><span class="em">⭐</span><div><b>' + totalStars() + '</b><span>ngôi sao</span></div></div><div class="kpi"><span class="em">📚</span><div><b>' + done + "/" + LIST().length + '</b><span>bài xong</span></div></div><div class="kpi"><span class="em">🔤</span><div><b>' + lw + "/" + aw + "</b><span>từ đã gặp</span></div></div></div>";
  h += '<section class="card stack"><h2>🎁 Sổ hình dán</h2><div class="stickers">';
  LIST().forEach(function (L) { var d = lDone(L.id); h += '<span class="stk' + (d ? " on" : "") + '" title="' + esc(lName(L)) + '">' + (d ? stickerOf(L) : '<span class="small muted">' + (isU(L) ? "U" : "") + lNum(L) + "</span>") + "</span>"; });
  h += "</div></section>";
  h += '<section class="card"><h2>⭐ Sao từng bài</h2><table class="wtable" style="margin-top:8px">';
  LIST().forEach(function (L) { var s = lp(L.id); h += "<tr><td>" + L.icon + '</td><td><b>' + esc(lName(L)) + '</b><br><span class="small muted">' + lStepsN(L.id) + '/5 bước</span></td><td style="text-align:right">' + starsHtml(s.stars || 0) + "</td></tr>"; });
  h += "</table></section>";
  if (ST.g === 3) {
    var gd = LOP3.grammar.filter(function (g) { return P().gram[g.id]; }).length, rd = LOP3.units.filter(function (u) { return P().read[u.id]; }).length;
    h += '<section class="card stack"><h2>📊 Các kỹ năng</h2>' + skill("Ngữ pháp", gd, 7) + skill("Đọc hiểu", rd, 20) + skill("Hội thoại", Object.keys(P().dlg).length, 20) + skill("Phát âm", Object.keys(P().ph).length, 20) + skill("Ôn lớp 1", P().g1test ? P().g1test.best : 0, 15) + "</section>";
  } else h += '<section class="card stack"><h2>📊 Các kỹ năng</h2>' + skill("Tập tô chữ cái", Object.keys(P().alpha).length, 26) + skill("Luyện nghe", Object.keys(P().lis).filter(function (k) { return /[ws]$/.test(k); }).length, 24) + skill("Tập đọc, điền chữ", Object.keys(P().lis).filter(function (k) { return /[rm]$/.test(k); }).length, 24) + "</section>";
  return h + weekCard();
};
function skill(n, a, b) { return '<div><div class="row"><b class="grow">' + n + '</b><span class="muted small">' + a + "/" + b + '</span></div><div class="bar"><i style="width:' + Math.round(Math.min(1, a / b) * 100) + '%"></i></div></div>'; }

/* ================= CÀI ĐẶT ================= */
VIEWS.settings = function () {
  var s = ST.set, C = window.Cloud;
  function seg(k, opts) { return '<div class="seg">' + opts.map(function (o) { return '<button data-act="set" data-k="' + k + '" data-v="' + o[0] + '" aria-pressed="' + (String(s[k]) === String(o[0])) + '">' + o[1] + "</button>"; }).join("") + "</div>"; }
  var h = '<section class="card stack"><h2>👦 Người học</h2><p class="muted small">Bon học Lớp 1, Bi học Lớp 3. Tiến độ, sao, hình dán và chuỗi ngày học của mỗi bé được giữ riêng, đổi qua lại thoải mái.</p>' + switcher() + "</section>";
  h += '<section class="card stack"><h2>🔊 Âm thanh</h2><div class="field"><span class="lab">Giọng đọc tiếng Anh</span>' + seg("voice", [["natural", "🎙️ Giọng tự nhiên"], ["device", "📱 Giọng của máy"]]) + '<span class="small muted">Giọng tự nhiên được thu sẵn, nghe giống người thật. Giọng của máy dùng khi cần giọng Anh – Anh.</span></div>' + (s.voice === "device" ? '<div class="field"><span class="lab">Giọng của máy</span>' + seg("accent", [["us", "🇺🇸 Mỹ"], ["uk", "🇬🇧 Anh"]]) + "</div>" : "") + '<div class="field"><span class="lab">Tốc độ đọc</span>' + seg("rate", [["normal", "Chậm vừa"], ["fast", "Bình thường"]]) + '</div><div class="field"><span class="lab">Tiếng hiệu ứng (ting, bụp…)</span>' + seg("sfx", [["true", "Bật"], ["false", "Tắt"]]) + "</div>";
  if (VOICE.hasVi()) h += '<div class="field"><span class="lab">Nút đọc hướng dẫn tiếng Việt</span>' + seg("vi", [["true", "Bật"], ["false", "Tắt"]]) + "</div>";
  h += '<button class="btn" data-act="sndtest">🎵 Thử âm thanh</button></section>';
  h += '<section class="card stack"><h2>🎯 Mục tiêu mỗi ngày</h2>' + seg("goal", [[5, "5 câu"], [10, "10 câu"], [20, "20 câu"]]) + "</section>";
  h += '<section class="card stack"><h2>☁️ Tài khoản</h2>';
  if (C && C.user) h += "<p>Đang đăng nhập: <b>" + esc(C.user.email || C.user.displayName) + '</b>. Tiến độ tự lưu vào tài khoản.</p><button class="btn" data-act="logout">Đăng xuất</button>';
  else if (C && C.ready) h += '<p>Đăng nhập bằng tài khoản Google để lưu tiến độ và học tiếp trên điện thoại, máy tính khác.</p><button class="btn primary" data-act="login">G Đăng nhập bằng Google</button>';
  else h += '<p class="muted">Đăng nhập Google chưa được bật cho trang này. Tiến độ đang lưu trên máy. (Người quản trị trang làm theo README.md, mục “Bật đăng nhập Google”.)</p>';
  h += "</section>";
  h += '<section class="card stack"><h2>🗑️ Cho ' + buddy() + ' học lại từ đầu</h2><p class="muted small">Chỉ xóa sao, hình dán và kết quả của ' + buddy() + ". Tiến độ của " + (ST.g === 1 ? "Bi" : "Bon") + " không bị ảnh hưởng. Không cần xóa khi chỉ muốn đổi người học.</p><button class=\"btn\" data-act=\"reset\">" + (V.confirmReset ? "Bấm lần nữa để xóa hẳn" : "Xóa tiến độ của " + buddy()) + "</button></section>";
  return h;
};
ACTS.set = function (el) { var k = el.dataset.k, v = el.dataset.v; ST.set[k] = v === "true" ? true : v === "false" ? false : (k === "goal" ? +v : v); save(); render(); if (k === "accent" || k === "rate" || k === "voice") VOICE.say("Hello " + buddy() + "! Can you hear me?"); };
ACTS.sndtest = function () { SFX.play("ok"); setTimeout(function () { VOICE.say("Hello " + buddy() + "! Can you hear me?"); }, 500); };
ACTS.reset = function () { if (!V.confirmReset) { V.confirmReset = true; render(); return; } ST.p[ST.g] = blankGrade(); save(); V.confirmReset = false; toast("Đã xóa tiến độ của " + buddy() + "."); render(); };
ACTS.login = function () { if (window.Cloud && Cloud.ready) Cloud.signIn().catch(function (e) { toast("Chưa đăng nhập được: " + ((e && e.code) || "lỗi") + ". Thử lại nhé."); }); };
ACTS.logout = function () { if (window.Cloud && Cloud.user) Cloud.signOut().then(function () { toast("Đã đăng xuất. Tiến độ vẫn giữ trên máy này."); render(); }); };

/* ================= BỘ CÂU HỎI ================= */
function distract(target, pool, n, key) {
  key = key || function (x) { return x.e; };
  var seen = {}; seen[key(target)] = 1; seen[target.w] = 1;
  var out = [];
  shuffle(pool).forEach(function (x) { if (out.length < n && !seen[key(x)] && !seen[x.w]) { seen[key(x)] = 1; seen[x.w] = 1; out.push(x); } });
  return out;
}
/* nghe từ, chọn hình */
function qLP(w, pool) { var o = shuffle([w].concat(distract(w, pool.length > 3 ? pool : pool.concat(allWords()), ST.g === 1 ? 2 : 3))); return { t: "lp", say: w.w, prompt: "Nghe và chọn hình đúng", opts: o.map(function (x) { return { p: x.e }; }), a: o.indexOf(w), after: w.w, w: w.w, show: w.w }; }
/* nghe câu, chọn hình */
function qLS(s, pool) { var o = shuffle([s].concat(distract(s, pool, 2))); return { t: "lp", say: s.en, prompt: "Nghe câu và chọn hình đúng", opts: o.map(function (x) { return { p: x.e }; }), a: o.indexOf(s), after: s.en, show: s.en, w: s.w }; }
/* nhìn hình, chọn từ */
function qPW(w, pool) { var o = shuffle([w].concat(distract(w, pool, 2, function (x) { return x.w; }))); return { t: "pw", pic: w.e, prompt: "Đây là gì?", opts: o.map(function (x) { return { t: x.w }; }), a: o.indexOf(w), after: w.w, w: w.w }; }
/* đọc từ, chọn hình */
function qWP(w, pool) { var o = shuffle([w].concat(distract(w, pool, 3))); return { t: "wp", word: w.w, prompt: "Chọn hình đúng với từ", opts: o.map(function (x) { return { p: x.e }; }), a: o.indexOf(w), after: w.w, w: w.w }; }
/* đọc câu, chọn hình */
function qRP(s, pool) { var o = shuffle([s].concat(distract(s, pool, 2))); return { t: "rp", sent: s.en, prompt: "Đọc câu và chọn hình đúng", opts: o.map(function (x) { return { p: x.e }; }), a: o.indexOf(s), after: s.en }; }
/* chữ cái còn thiếu */
var ABC = "abcdefghijklmnopqrstuvwxyz";
function qML(w) {
  var word = w.w, idx = [];
  for (var i = 0; i < word.length; i++) if (/[a-z]/i.test(word[i])) idx.push(i);
  var at = ST.g === 1 ? idx[0] : idx[Math.floor(Math.random() * idx.length)];
  var c = word[at].toLowerCase(), ds = shuffle(ABC.replace(c, "").split("")).slice(0, 2), o = shuffle([c].concat(ds));
  return { t: "ml", pic: w.e, word: word, at: at, prompt: "Chữ nào còn thiếu?", opts: o.map(function (x) { return { L: x }; }), a: o.indexOf(c), after: word, w: word };
}
/* điền từ vào mẫu câu */
var GROUPS = [["am", "is", "are"], ["He's", "She's", "They're", "It's"], ["has", "have"], ["in", "on"], ["here", "there"], ["This", "That", "These", "Those"], ["May", "Do", "Can"], ["Yes", "No"], ["Hi", "Bye", "Yes"], ["Hello", "Goodbye", "Yes"], ["please", "thanks"], ["Sit", "Stand", "Open"], ["Close", "Open", "Touch"], ["name's", "is", "am"], ["Three", "Five", "Ten"], ["Seven", "Two", "Nine"], ["four", "six", "one"]];
function qFB(p, L) {
  var key = p.key, re = new RegExp("(^|[^A-Za-z'])(" + key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z])");
  var m = re.exec(p.en), sent = m ? p.en.slice(0, m.index + m[1].length) + "___" + p.en.slice(m.index + m[1].length + key.length) : p.en.replace(key, "___");
  var ds = [];
  GROUPS.forEach(function (g) { if (!ds.length && g.indexOf(key) >= 0) ds = shuffle(g.filter(function (x) { return x !== key; })).slice(0, 2); });
  if (ds.length < 2) {
    var low = key.charAt(0) === key.charAt(0).toLowerCase();
    L.words.forEach(function (w) { var x = low ? w.w : cap(w.w); if (ds.length < 2 && x.toLowerCase() !== key.toLowerCase() && ds.indexOf(x) < 0 && w.w.split(" ").length <= key.split(" ").length + 1) ds.push(x); });
  }
  var o = shuffle([key].concat(ds.slice(0, 2)));
  return { t: "fb", sent: sent, vi: p.vi, prompt: "Chọn từ đúng để điền vào chỗ trống", opts: o.map(function (x) { return { t: x }; }), a: o.indexOf(key), after: p.en };
}
/* xếp câu */
function qOR(sent, vi) { return { t: "or", sent: sent, vi: vi, tiles: shuffle(sent.split(" ").map(function (x, i) { return { x: x, i: i }; })), prompt: "Xếp các từ thành câu đúng", after: sent }; }
/* câu hỏi chữ (đọc hiểu, hội thoại, ngữ pháp) */
function qMC(q, vi, opts, a, o) { var idx = shuffle(opts.map(function (_, i) { return i; })); return Object.assign({ t: "mc", prompt: q, vi: vi, opts: idx.map(function (i) { return { t: opts[i] }; }), a: idx.indexOf(a) }, o || {}); }
/* đúng hay sai */
function qTF(s, pool) { var ok = Math.random() < 0.5, p = ok ? s.e : (distract(s, pool, 1)[0] || s).e; if (p === s.e) ok = true; return { t: "tf", pic: p, sent: s.en, prompt: "Câu này đúng với hình không?", opts: [{ t: "Đúng", em: "👍" }, { t: "Sai", em: "👎" }], a: ok ? 0 : 1, after: s.en, w: s.w }; }
/* đếm */
function qCT(n, em) { var o = shuffle([n].concat(shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(function (x) { return x !== n; })).slice(0, 2))); return { t: "ct", n: n, em: em, prompt: "How many? Có bao nhiêu?", opts: o.map(function (x) { return { L: String(x), sub: NUMW[x] }; }), a: o.indexOf(n), after: NUMW[n] }; }

function practiceQs(L) {
  var qs = [], W = L.words, pool = W.concat(allWords());
  if (ST.g === 1) {
    shuffle(W).forEach(function (w) { qs.push(qLP(w, W.length >= 3 ? W : pool)); });
    sample(W.filter(function (w) { return /^[a-z]+$/.test(w.w); }), 2).forEach(function (w) { qs.push(qML(w)); });
    sample(L.sents, 2).forEach(function (s) { qs.push(qRP(s, L.sents.concat(W))); });
    if (L.id === "l8" || L.id === "l9") { var b = L.id === "l8" ? 1 : 6; qs.push(qCT(b + Math.floor(Math.random() * 5), "🍎")); }
    if (L.pattern.en.split(" ").length <= 6) qs.push(qOR(L.pattern.en, L.pattern.vi));
    return qs;
  }
  var sh = shuffle(W);
  sh.slice(0, 2).forEach(function (w) { qs.push(qWP(w, W)); });
  sh.slice(2, 4).forEach(function (w) { qs.push(qPW(w, W)); });
  sh.slice(4, 6).forEach(function (w) { qs.push(qLP(w, W)); });
  L.pat.forEach(function (p) { qs.push(qFB(p, L)); });
  var ors = []; L.pat.forEach(function (p) { splitPair(p.en, p.vi).forEach(function (s) { var n = s[0].split(" ").length; if (n <= 8 && n >= 3) ors.push(s); }); });
  sample(ors, 1).forEach(function (x) { qs.push(qOR(x[0], x[1])); });
  var ss = sentsOf(L); if (ss.length >= 2) qs.push(qTF(sample(ss, 1)[0], ss));
  var sp = W.filter(function (w) { return /^[a-z]+$/.test(w.w) && w.w.length <= 8; }); if (sp.length) qs.push(qML(sample(sp, 1)[0]));
  return qs;
}

/* ================= BỘ CHẠY CÂU HỎI ================= */
function startQuiz(o) {
  var qs = (o.qs || []).filter(Boolean);
  if (!qs.length) { toast("Chưa có câu hỏi cho phần này."); return; }
  go({ name: "quiz", title: o.title, intro: o.intro, passage: o.passage, qs: qs, order: qs.map(function (_, i) { return i; }), pos: 0, first: {}, ans: null, placed: [], onDone: o.onDone, wrong: [], showIntro: !!o.intro });
}
VIEWS.quiz = function () {
  var n = V.qs.length, doneN = Object.keys(V.first).length;
  var h = '<div class="qhead"><button class="qx" data-act="back" aria-label="Thoát">✕</button><div class="bar"><i style="width:' + Math.round(doneN / n * 100) + '%"></i></div><b>' + doneN + "/" + n + "</b></div>";
  if (V.showIntro) return h + '<section class="card result stack">' + bw("happy", "float") + '<h2>' + esc(V.title) + "</h2><p>" + esc(V.intro) + '</p><button class="btn primary wide big" data-act="qstart" data-focus>Bắt đầu</button></section>';
  if (V.done) return h + quizResult();
  var qi = V.order[V.pos], q = V.qs[qi], answered = V.ans != null;
  h += '<section class="card qcard stack" id="qcard"><div class="qprompt">' + esc(q.prompt || "") + "</div>" + (q.vi && (q.t !== "mc" || answered) ? '<div class="qvi">' + esc(q.vi) + "</div>" : "");
  if (V.passage && q.t === "mc") h += '<details class="note" style="text-align:left"><summary><b>📖 Xem lại bài đọc</b></summary>' + V.passage.s.map(function (s) { return esc(s[0]); }).join(" ") + "</details>";
  if (q.seq) h += '<div class="bigplay"><button class="say" data-act="qseq" aria-label="Nghe hội thoại">🔊</button><button class="say slow" data-act="qseq" data-slow="1">🐢</button></div>';
  if (q.t === "lp") h += '<div class="bigplay"><button class="say" data-act="qsay" aria-label="Nghe lại">🔊</button><button class="say slow" data-act="qsay" data-slow="1" aria-label="Nghe chậm">🐢</button></div>' + (answered ? '<div class="qsent">' + esc(q.show) + "</div>" : "");
  if (q.t === "pw" || q.t === "tf") h += '<div class="picbox" style="background:var(--bg);border-radius:24px;padding:12px">' + pic(q.pic, "xl") + "</div>";
  if (q.t === "wp") h += '<div class="row" style="justify-content:center"><span class="qsent">' + esc(q.word) + "</span>" + sayBtn(q.word, "sm") + "</div>";
  if (q.t === "rp" || q.t === "tf") h += '<div class="row" style="justify-content:center"><span class="qsent">' + esc(q.sent) + "</span>" + sayBtn(q.sent, "sm") + "</div>";
  if (q.t === "ml") { var w = q.word, done = answered; h += '<div style="background:var(--bg);border-radius:24px;padding:8px">' + pic(q.pic, "xl") + '</div><div class="mlword">' + esc(w.slice(0, q.at)) + '<span class="gap">' + (done ? esc(w[q.at]) : "&nbsp;") + "</span>" + esc(w.slice(q.at + 1)) + "</div>"; }
  if (q.t === "fb") h += '<div class="qsent">' + esc(q.sent).replace("___", '<span class="blank">' + (answered ? esc(q.opts[q.a].t) : "&nbsp;") + "</span>") + "</div>";
  if (q.t === "ct") { h += '<div class="countbox" id="cbox">'; for (var i = 0; i < q.n; i++) h += '<span style="animation-delay:' + (i * 0.06) + 's">' + q.em + "</span>"; h += "</div>"; }
  if (q.t === "or") {
    h += '<div class="slot" id="slot">' + V.placed.map(function (ti, k) { return '<button class="tile" data-act="unplace" data-k="' + k + '">' + esc(q.tiles[ti].x) + "</button>"; }).join("") + "</div>";
    h += '<div class="tiles">' + q.tiles.map(function (t, ti) { return '<button class="tile" data-act="place" data-k="' + ti + '"' + (V.placed.indexOf(ti) >= 0 || answered ? " disabled" : "") + ">" + esc(t.x) + "</button>"; }).join("") + "</div>";
    if (!answered) h += '<button class="btn primary wide" data-act="orcheck"' + (V.placed.length === q.tiles.length ? "" : " disabled") + ">Kiểm tra</button>";
  } else {
    var cls = q.opts.length === 2 ? "tfbtns" : (q.opts[0].t ? "opts text" : (q.opts.length === 3 ? "opts three" : "opts four"));
    if (q.t === "ct" || q.opts[0].L) cls = "opts three";
    h += '<div class="' + cls + '">';
    q.opts.forEach(function (o, k) {
      var c = answered ? (k === q.a ? " right" : (k === V.ans ? " wrong" : "")) : "";
      var inner = o.p ? pic(o.p) : o.L ? '<span class="lt">' + esc(o.L) + "</span>" + (o.sub ? '<span class="small muted">' + esc(o.sub) + "</span>" : "") : o.em ? '<span class="lt">' + o.em + "</span>" + esc(o.t) : esc(o.t);
      h += '<button class="opt' + c + '" data-act="qpick" data-k="' + k + '"' + (answered ? " disabled" : "") + ">" + inner + "</button>";
    });
    h += "</div>";
  }
  if (answered) {
    var ok = V.lastOk;
    var right = q.t === "or" ? q.sent : (q.opts[q.a].t || q.after || "");
    h += '<div class="fb ' + (ok ? "ok" : "bad") + ' pop">' + bw(ok ? "cheer" : "oops", "") + "<div><b>" + (ok ? praise() : "Chưa đúng rồi!") + "</b>" + (ok ? "" : '<span>Đáp án: <b style="display:inline;font-size:1rem;color:var(--ink)">' + esc(right) + "</b></span>") + (q.why ? '<div class="small">' + esc(q.why) + "</div>" : "") + "</div></div>";
    h += '<button class="btn primary wide big" data-act="qnext" data-focus>' + (V.pos >= V.order.length - 1 ? "Xem kết quả" : "Tiếp ›") + "</button>";
  }
  return h + "</section>";
};
var PRAISE = ["Giỏi quá!", "Đúng rồi!", "Tuyệt vời!", "Xuất sắc!", "Hay lắm!", "Chính xác!"];
function praise() { return PRAISE[Math.floor(Math.random() * PRAISE.length)]; }
AFTER.quiz = function () {
  if (V.showIntro || V.done) return;
  var qi = V.order[V.pos], q = V.qs[qi];
  if (V.ans == null && V.autoPlayed !== V.pos) {
    V.autoPlayed = V.pos;
    if (q.t === "lp") setTimeout(function () { VOICE.say(q.say); }, 300);
    if (q.seq) setTimeout(function () { qSeqPlay(false); }, 300);
  }
};
ACTS.qstart = function () { V.showIntro = false; render(); };
ACTS.qsay = function (el) { var q = V.qs[V.order[V.pos]]; VOICE.say(q.say, !!el.dataset.slow); };
function qSeqPlay(slow) { var q = V.qs[V.order[V.pos]]; VOICE.seq(q.seq, slow); }
ACTS.qseq = function (el) { qSeqPlay(!!el.dataset.slow); };
ACTS.qpick = function (el) { if (V.ans != null) return; var q = V.qs[V.order[V.pos]]; answerQ(+el.dataset.k, +el.dataset.k === q.a); };
ACTS.place = function (el) { var k = +el.dataset.k; if (V.placed.indexOf(k) < 0) { V.placed.push(k); SFX.play("tap"); render(); } };
ACTS.unplace = function (el) { if (V.ans != null) return; V.placed.splice(+el.dataset.k, 1); render(); };
ACTS.orcheck = function () { var q = V.qs[V.order[V.pos]], s = V.placed.map(function (i) { return q.tiles[i].x; }).join(" "); answerQ(0, s === q.sent); };
function answerQ(k, ok) {
  var qi = V.order[V.pos], q = V.qs[qi];
  V.ans = k; V.lastOk = ok;
  if (V.first[qi] == null) { V.first[qi] = ok ? 1 : 0; if (!ok) V.wrong.push(q); }
  if (q.w) markWord(q.w, ok); else if (ok) bump();
  save();
  SFX.play(ok ? "ok" : "bad");
  render();
  if (q.t === "ct" && ok) countAnim(q.n);
  else if (q.after && q.t !== "mc") setTimeout(function () { VOICE.say(q.after); }, ok ? 450 : 650);
  if (!ok && V.order.filter(function (x) { return x === qi; }).length < 2) V.order.push(qi);
}
function countAnim(n) {
  var sp = document.querySelectorAll("#cbox span"), i = 0;
  VOICE.seq([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].slice(0, n).map(function (x) { return { text: NUMW[x], gap: 80 }; }), false, function (k) { sp.forEach(function (s, j) { s.classList.toggle("lit", j === k); }); });
}
ACTS.qnext = function () {
  VOICE.stop();
  if (V.pos < V.order.length - 1) { V.pos++; V.ans = null; V.placed = []; render(); var c = $("#qcard"); if (c) c.scrollIntoView({ block: "nearest" }); return; }
  var tot = V.qs.length, sc = 0; for (var k in V.first) sc += V.first[k];
  V.score = sc; V.stars = sc / tot >= 0.9 ? 3 : sc / tot >= 0.6 ? 2 : 1; V.done = true;
  if (V.onDone) V.onDone(sc, tot, V.stars, V.wrong);
  save(); SFX.play("win"); render(); confettiBurst();
};
function quizResult() {
  var tot = V.qs.length, st = V.stars;
  var h = '<section class="card result stack">' + bw("cheer", "") + '<div class="bigstars">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= st ? "" : "off") + '">⭐</i>'; }).join("") + '</div><div class="score">' + V.score + "/" + tot + "</div><h2>" + (st === 3 ? "Con giỏi quá!" : st === 2 ? "Làm tốt lắm!" : "Cố lên, mình làm lại nhé!") + '</h2><p class="muted">' + esc(V.title) + "</p>";
  if (V.wrong.length) {
    var seen = {}, items = [];
    V.wrong.forEach(function (q) { var t = q.t === "or" || q.t === "fb" || q.t === "rp" || q.t === "tf" ? q.after : (q.t === "mc" ? q.prompt + " → " + q.opts[q.a].t : q.after); if (t && !seen[t]) { seen[t] = 1; items.push(t); } });
    if (items.length) h += '<div class="note" style="text-align:left"><b>Cần nhớ:</b><br>' + items.slice(0, 6).map(function (t) { return "• " + esc(t); }).join("<br>") + "</div>";
  }
  return h + '</section><div class="row"><button class="btn grow" data-act="qagain">🔁 Làm lại</button><button class="btn primary grow" data-act="back" data-focus>Xong ›</button></div>';
}
ACTS.qagain = function () { var qs = V.qs.map(function (q) { return q.t === "or" ? Object.assign({}, q, { tiles: shuffle(q.tiles) }) : q; }); V.qs = qs; V.order = qs.map(function (_, i) { return i; }); V.pos = 0; V.first = {}; V.ans = null; V.placed = []; V.wrong = []; V.done = false; V.autoPlayed = -1; render(); };

/* ================= PHÁO GIẤY ================= */
function confettiBurst() {
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var c = $("#confetti"); if (!c) return;
  var g = c.getContext("2d"), W = c.width = innerWidth, H = c.height = innerHeight, ps = [], cols = ["#FF7A2F", "#3D7BFF", "#FFC233", "#22A55B", "#E6559B", "#B455E0"];
  for (var i = 0; i < 120; i++) ps.push({ x: W / 2 + (Math.random() - .5) * 120, y: H * 0.35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, r: 4 + Math.random() * 5, c: cols[i % cols.length], a: Math.random() * 6, s: Math.random() < .5 });
  var t0 = performance.now();
  (function step(t) {
    g.clearRect(0, 0, W, H);
    ps.forEach(function (p) { p.vy += 0.38; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += 0.2; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; if (p.s) g.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); else { g.beginPath(); g.arc(0, 0, p.r / 1.4, 0, 7); g.fill(); } g.restore(); });
    if (t - t0 < 2200) requestAnimationFrame(step); else g.clearRect(0, 0, W, H);
  })(t0);
}

/* ================= SỰ KIỆN ================= */
ACTS.switch = function (el) {
  var g = +el.dataset.g; if (g === ST.g) return;
  ST.g = g; save(); STACK = []; V = { name: "home" }; render(); window.scrollTo(0, 0);
  toast("Đã chuyển sang " + buddy() + " (Lớp " + g + "). Tiến độ của " + (g === 1 ? "Bi" : "Bon") + " vẫn được giữ nguyên.");
  setTimeout(function () { VOICE.say("Hi " + buddy() + "! Let's learn English!"); }, 200);
};

ACTS.nav = function (el) { var v = el.dataset.v; go({ name: v }, true); };
ACTS.back = function () { back(); };
ACTS.say = function (el) { VOICE.say(el.dataset.t, !!el.dataset.slow); };
ACTS.sayvi = function (el) { if (!VOICE.sayVi(el.dataset.t)) toast("Máy này chưa có giọng đọc tiếng Việt."); };
document.addEventListener("click", function (e) {
  var el = e.target.closest("[data-act]"); if (!el || el.disabled) return;
  var a = el.dataset.act;
  if (a.indexOf("g:") === 0) { if (window.gameAct) gameAct(a.slice(2), el, e); return; }
  if (ACTS[a]) { e.preventDefault(); ACTS[a](el, e); }
});
document.addEventListener("pointerdown", function () { SFX.unlock(); VOICE.unlock(); }, { once: true });
document.addEventListener("keydown", function (e) {
  if (V.name !== "quiz" || e.target.tagName === "INPUT") return;
  if (e.key === "Enter" && V.ans != null) { ACTS.qnext(); e.preventDefault(); }
  var n = parseInt(e.key, 10); if (n >= 1 && n <= 4 && V.ans == null) { var b = document.querySelectorAll(".opt")[n - 1]; if (b) b.click(); }
});
window.addEventListener("load", function () { render(); });
