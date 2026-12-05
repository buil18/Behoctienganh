/* =========================================================
   TRÒ CHƠI
   Lớp 1: Nghe và chạm tranh, Chạm cơ thể, Đếm và chọn, Tô màu theo lời,
          Chữ cái còn thiếu, Lật thẻ
   Lớp 3: Bắn bóng bay, Đoàn tàu xếp câu, Lật thẻ, Trò chuyện với Bi,
          Đúng hay sai (+ các trò lớp 1 để ôn)
   ========================================================= */
"use strict";

var GT = { timers: [], raf: 0 };
function gameStop() { GT.timers.forEach(clearTimeout); GT.timers = []; if (GT.raf) cancelAnimationFrame(GT.raf); GT.raf = 0; }
function later(f, ms) { GT.timers.push(setTimeout(f, ms)); }
function gameAct(a, el, e) { var g = GAMES[V.kind]; if (a === "again") return gameAgain(); if (g && g.act) g.act(a, el, e); }
function hud(extra) { return '<div class="ghud"><button class="qx" data-act="back" aria-label="Thoát">✕</button><span class="hb">' + GAMES[V.kind].icon + " " + GAMES[V.kind].title + '</span><span class="grow"></span>' + (extra || "") + '<span class="hb">⭐ ' + (V.score || 0) + "</span></div>"; }
function roundTxt() { return '<span class="hb">' + Math.min(V.i + 1, V.n) + "/" + V.n + "</span>"; }

/* ---------- nguồn từ cho trò chơi ---------- */
function lessonsUpToCurrent() { var a = LIST(), c = curLesson(), i = c ? a.indexOf(c) : a.length - 1; return a.slice(0, Math.max(2, i + 1)); }
function gamePool(src) {
  if (src && src.indexOf("les:") === 0) { var L = getL(src.slice(4)); return L.words.map(function (w) { return Object.assign({ lid: L.id }, w); }); }
  if (src === "g1") return g1Words();
  var lw = learnedWords(); if (lw.length >= 8) return lw;
  var o = []; lessonsUpToCurrent().forEach(function (L) { L.words.forEach(function (w) { o.push(Object.assign({ lid: L.id }, w)); }); }); return o;
}
function poolLessons(pool) { var ids = {}, out = []; pool.forEach(function (w) { if (w.lid && !ids[w.lid]) { ids[w.lid] = 1; out.push(getL(w.lid)); } }); return out.length ? out : lessonsUpToCurrent(); }
function uniqPics(pool) { var seen = {}, o = []; pool.forEach(function (w) { if (!seen[w.e] && !seen[w.w]) { seen[w.e] = 1; seen[w.w] = 1; o.push(w); } }); return o; }

function startGame(kind, pool, o) {
  o = o || {};
  VOICE.stop(); MIC.stop(); gameStop();
  STACK.push(V);
  V = { name: "game", kind: kind, pool: pool || gamePool(), lesson: o.lesson, src: o.src, score: 0 };
  GAMES[kind].init();
  render(); window.scrollTo(0, 0);
  if (GAMES[kind].start) GAMES[kind].start();
}
function gameAgain() { gameStop(); V.done = false; V.score = 0; GAMES[V.kind].init(); render(); if (GAMES[V.kind].start) GAMES[V.kind].start(); }
function gameFinish(max, starsOverride) {
  gameStop(); VOICE.stop();
  var sc = V.score || 0, st = starsOverride || (sc / max >= 0.85 ? 3 : sc / max >= 0.55 ? 2 : 1);
  V.done = true; V.max = max; V.stars = st;
  var b = P().games[V.kind] || (P().games[V.kind] = { best: 0, n: 0 });
  V.newBest = sc > b.best; b.best = Math.max(b.best, sc); b.n++; b.t = Date.now();
  if (V.lesson) stepDone(V.lesson, "g", null);
  dayDid("game"); save();
  SFX.play("win"); render(); confettiBurst();
  later(function () { VOICE.say(st === 3 ? "Excellent! You are a star!" : st === 2 ? "Good job!" : "Nice try! Let's play again!", false, { pitch: 1.35, gender: "m" }); }, 500);
}
function gameResult() {
  return '<section class="card result stack">' + bw("cheer", "") + '<div class="bigstars">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= V.stars ? "" : "off") + '">⭐</i>'; }).join("") + '</div><div class="score">' + V.score + " điểm</div><h2>" + (V.stars === 3 ? "Siêu quá!" : V.stars === 2 ? "Giỏi lắm!" : "Chơi lại nhé, con sẽ giỏi hơn!") + "</h2>" + (V.newBest ? '<span class="pill ok">🏆 Kỷ lục mới!</span>' : '<span class="muted small">Kỷ lục: ' + P().games[V.kind].best + " điểm</span>") + '</section><div class="row"><button class="btn grow" data-act="g:again">🔁 Chơi lại</button><button class="btn primary grow" data-act="back" data-focus>Xong ›</button></div>';
}
VIEWS.game = function () { var g = GAMES[V.kind]; return V.done ? hud() + gameResult() : g.view(); };
AFTER.game = function () { var g = GAMES[V.kind]; if (!V.done && g.after) g.after(); };

/* ================= TRANG TRÒ CHƠI ================= */
var GLIST = { 1: ["tap", "body", "count", "colour", "missing", "memory"], 3: ["balloon", "train", "memory", "chat", "tf", "tap", "body", "colour"] };
var GCOL = { tap: 2, body: 5, count: 4, colour: 7, missing: 3, memory: 6, balloon: 1, train: 8, chat: 2, tf: 3 };
VIEWS.games = function () {
  var src = V.src || "auto", h = '<div class="talkrow">' + bw("cheer") + '<div class="bubble grow">Chơi mà học! Đúng nhiều được nhiều sao. ' + viBtn("Chơi mà học! Đúng nhiều được nhiều sao.") + "</div></div>";
  h += '<section class="card stack"><h3>Lấy từ ở đâu?</h3><div class="row"><select id="gsrc" style="font:inherit;font-weight:800;padding:10px;border-radius:14px;border:2px solid var(--line);min-height:48px;flex:1">';
  h += '<option value="auto"' + (src === "auto" ? " selected" : "") + ">Các bài con đã học</option>";
  if (ST.g === 3) h += '<option value="g1"' + (src === "g1" ? " selected" : "") + ">🎒 Ôn từ lớp 1</option>";
  LIST().forEach(function (L) { h += '<option value="les:' + L.id + '"' + (src === "les:" + L.id ? " selected" : "") + ">" + esc(lName(L)) + "</option>"; });
  h += '</select></div><p class="small muted">Trò Chạm cơ thể, Đếm và chọn, Tô màu dùng nội dung riêng.</p></section><div class="ggrid">';
  GLIST[ST.g].forEach(function (k) { var g = GAMES[k], b = P().games[k]; h += '<button class="gcard cx' + GCOL[k] + '" data-act="gplay" data-k="' + k + '"><span class="em">' + g.icon + "</span><b>" + g.title + "</b><span>" + g.desc + "</span>" + (b && b.n ? '<span class="best">🏆 ' + b.best + "</span>" : "") + "</button>"; });
  return h + "</div>";
};
AFTER.games = function () { var s = $("#gsrc"); if (s) s.addEventListener("change", function () { V.src = s.value; }); };
ACTS.gplay = function (el) { var src = V.name === "games" ? V.src : null; startGame(el.dataset.k, gamePool(src), { src: src }); };

var GAMES = {};

/* ================= 1. NGHE VÀ CHẠM TRANH ================= */
GAMES.tap = {
  title: "Nghe và chạm tranh", icon: "👂", desc: "Nghe Bon/Bi đọc từ, chạm thật nhanh vào hình đúng.",
  init: function () {
    var P0 = uniqPics(V.pool); if (P0.length < 4) P0 = uniqPics(P0.concat(allWords()));
    var n = ST.g === 1 ? 3 : 4;
    V.n = 8; V.i = 0; V.rounds = sample(P0, Math.min(8, P0.length)).map(function (t) { return { t: t, opts: shuffle([t].concat(distract(t, P0, n - 1))) }; }); V.n = V.rounds.length; V.miss = false; V.lock = false;
  },
  start: function () { later(function () { VOICE.say(V.rounds[0].t.w); }, 400); },
  view: function () {
    var r = V.rounds[V.i], h = hud(roundTxt());
    h += '<section class="card qcard stack"><div class="qprompt">Nghe và chạm vào hình đúng</div><div class="bigplay"><button class="say" data-act="g:say">🔊</button><button class="say slow" data-act="g:say" data-slow="1">🐢</button></div><div class="opts ' + (r.opts.length === 3 ? "three" : "") + '" id="gopts">';
    r.opts.forEach(function (o, k) { h += '<button class="opt" data-act="g:pick" data-k="' + k + '">' + pic(o.e) + "</button>"; });
    return h + "</div></section>";
  },
  act: function (a, el) {
    var r = V.rounds[V.i];
    if (a === "say") return VOICE.say(r.t.w, !!el.dataset.slow);
    if (a !== "pick" || V.lock) return;
    var o = r.opts[+el.dataset.k], ok = o === r.t;
    markWord(r.t.w, ok); save();
    if (ok) {
      V.lock = true; if (!V.miss) V.score++; el.classList.add("right"); SFX.play("ok");
      el.insertAdjacentHTML("beforeend", '<b class="display" style="font-size:1.3rem">' + esc(r.t.w) + "</b>");
      VOICE.say(r.t.w);
      later(function () { V.i++; V.miss = false; V.lock = false; if (V.i >= V.n) return gameFinish(V.n); render(); later(function () { VOICE.say(V.rounds[V.i].t.w); }, 300); }, 1400);
    } else { V.miss = true; el.classList.remove("wrong"); void el.offsetWidth; el.classList.add("wrong"); SFX.play("bad"); later(function () { VOICE.say(r.t.w); }, 500); }
  }
};

/* ================= 2. CHẠM CƠ THỂ ================= */
var BODY_CMD = {
  head: ["Touch your head!", ["hair", "face", "eye", "nose", "mouth", "ear"]], hair: ["Touch your hair!", ["hair"]], face: ["Touch your face!", ["face", "eye", "nose", "mouth"]],
  hand: ["Wave your hand!", ["hand"]], foot: ["Stamp your foot!", ["foot"]], eye: ["Touch your eyes!", ["eye"]], ear: ["Touch your ears!", ["ear"]],
  nose: ["Touch your nose!", ["nose"]], mouth: ["Touch your mouth!", ["mouth"]]
};
var BODY_VI = { head: "cái đầu", hair: "tóc", face: "khuôn mặt", hand: "bàn tay", foot: "bàn chân", eye: "mắt", ear: "tai", nose: "mũi", mouth: "miệng" };
GAMES.body = {
  title: "Chạm cơ thể", icon: "🧍", desc: "Nghe lệnh “Touch your nose!” rồi chạm đúng chỗ trên người bạn nhỏ.",
  init: function () {
    var parts = ST.g === 1 ? ["head", "hair", "face", "hand", "foot"] : ["eye", "ear", "nose", "mouth", "face", "hand", "hair", "head", "foot"];
    var seq = shuffle(parts).concat(shuffle(parts)).slice(0, 8);
    V.n = seq.length; V.i = 0; V.seq = seq; V.miss = false; V.lock = false;
  },
  start: function () { later(function () { VOICE.say(BODY_CMD[V.seq[0]][0]); }, 400); },
  view: function () {
    var p = V.seq[V.i], h = hud(roundTxt());
    h += '<section class="card stack center"><div class="row" style="justify-content:center"><div class="qprompt">' + esc(BODY_CMD[p][0]) + '</div><button class="say" data-act="g:say">🔊</button></div><p class="muted small">Chạm vào ' + BODY_VI[p] + " của " + buddy() + "</p>";
    h += bodySVG(buddy()).replace(/class="bp"/g, 'class="bp" data-act="g:part"');
    return h + "</section>";
  },
  act: function (a, el) {
    var p = V.seq[V.i];
    if (a === "say") return VOICE.say(BODY_CMD[p][0]);
    if (a !== "part" || V.lock) return;
    var got = el.getAttribute("data-part"), ok = BODY_CMD[p][1].indexOf(got) >= 0;
    el.classList.remove("hit", "miss"); void el.getBoundingClientRect();
    el.classList.add(ok ? "hit" : "miss");
    if (ok) {
      V.lock = true; if (!V.miss) V.score++; SFX.play("ok"); bump(); save();
      VOICE.say("Yes! " + cap(p) + ".");
      later(function () { V.i++; V.miss = false; V.lock = false; if (V.i >= V.n) return gameFinish(V.n); render(); later(function () { VOICE.say(BODY_CMD[V.seq[V.i]][0]); }, 300); }, 1300);
    } else { V.miss = true; SFX.play("bad"); later(function () { VOICE.say("This is your " + got + ". " + BODY_CMD[p][0]); }, 400); }
  }
};

/* ================= 3. ĐẾM VÀ CHỌN ================= */
var CNT = [["🍎", "apples"], ["🐟", "fish"], ["⭐", "stars"], ["🦆", "ducks"], ["🚗", "cars"], ["🎈", "balloons"], ["🐱", "cats"], ["🍌", "bananas"], ["🐶", "dogs"], ["⚽", "balls"]];
GAMES.count = {
  title: "Đếm và chọn", icon: "🔢", desc: "Đếm đồ vật rồi chọn đúng số. Bon đếm cùng con!",
  init: function () {
    var lo = 1, hi = 10;
    if (V.lesson === "l8") hi = 5; if (V.lesson === "l9") lo = 6;
    V.n = 8; V.i = 0; V.miss = false; V.lock = false;
    V.rounds = []; for (var k = 0; k < 8; k++) { var n = lo + Math.floor(Math.random() * (hi - lo + 1)), it = CNT[Math.floor(Math.random() * CNT.length)], o = [n]; while (o.length < 3) { var x = lo === 6 ? 6 + Math.floor(Math.random() * 5) : 1 + Math.floor(Math.random() * (hi === 5 ? 5 : 10)); if (o.indexOf(x) < 0) o.push(x); } V.rounds.push({ n: n, it: it, opts: shuffle(o) }); }
  },
  start: function () { later(function () { GAMES.count.ask(); }, 400); },
  ask: function () { var r = V.rounds[V.i]; VOICE.say("How many " + r.it[1] + "?"); },
  view: function () {
    var r = V.rounds[V.i], h = hud(roundTxt());
    h += '<section class="card qcard stack"><div class="row" style="justify-content:center"><div class="qprompt">How many ' + r.it[1] + "?</div>" + '<button class="say" data-act="g:say">🔊</button></div><div class="countbox" id="cbox">';
    for (var i = 0; i < r.n; i++) h += '<span style="animation-delay:' + (i * 0.07) + 's">' + r.it[0] + "</span>";
    h += '</div><div class="opts three">';
    r.opts.forEach(function (x, k) { h += '<button class="opt" data-act="g:pick" data-k="' + k + '"><span class="lt">' + x + '</span><span class="small muted">' + NUMW[x] + "</span></button>"; });
    return h + "</div></section>";
  },
  act: function (a, el) {
    var r = V.rounds[V.i];
    if (a === "say") return GAMES.count.ask();
    if (a !== "pick" || V.lock) return;
    var ok = r.opts[+el.dataset.k] === r.n;
    if (ok) {
      V.lock = true; if (!V.miss) V.score++; el.classList.add("right"); SFX.play("ok"); bump(); save();
      var sp = document.querySelectorAll("#cbox span"), words = [];
      for (var i = 1; i <= r.n; i++) words.push({ text: NUMW[i], gap: 60 });
      words.push({ text: cap(NUMW[r.n]) + " " + r.it[1] + "!" });
      VOICE.seq(words, false, function (k) { sp.forEach(function (s, j) { s.classList.toggle("lit", j === k); }); }, function () {
        if (V.name !== "game") return; V.i++; V.miss = false; V.lock = false; if (V.i >= V.n) return gameFinish(V.n); render(); later(GAMES.count.ask, 300);
      });
    } else { V.miss = true; el.classList.remove("wrong"); void el.offsetWidth; el.classList.add("wrong"); SFX.play("bad"); toast("Đếm lại từng cái nhé!"); }
  }
};

/* ================= 4. TÔ MÀU THEO LỜI ================= */
var PAINT = { red: "#E53935", blue: "#1E88E5", yellow: "#FDD835", green: "#43A047", orange: "#FB8C00", pink: "#F06292", brown: "#795548", black: "#333333" };
function colourScene(fill) {
  function f(k) { return fill[k] || "#FFFFFF"; }
  return '<svg viewBox="0 0 360 240" role="img" aria-label="Tranh tô màu">' +
    '<rect x="0" y="190" width="360" height="50" fill="#E9F6E1"/>' +
    '<g data-act="g:obj" data-o="ball"><circle class="shape" cx="70" cy="160" r="38" fill="' + f("ball") + '" stroke="#333" stroke-width="4"/><path d="M40 140 Q70 160 100 140 M40 180 Q70 160 100 180" fill="none" stroke="#333" stroke-width="3"/></g>' +
    '<g data-act="g:obj" data-o="car"><path class="shape" d="M150 168 L160 136 Q164 126 176 126 L226 126 Q238 126 244 136 L258 160 L276 164 Q284 166 284 176 L284 186 L150 186 Z" fill="' + f("car") + '" stroke="#333" stroke-width="4"/><rect x="172" y="134" width="26" height="22" rx="4" fill="#CFE9FF" stroke="#333" stroke-width="3"/><rect x="204" y="134" width="30" height="22" rx="4" fill="#CFE9FF" stroke="#333" stroke-width="3"/><circle cx="180" cy="188" r="15" fill="#333"/><circle cx="254" cy="188" r="15" fill="#333"/><circle cx="180" cy="188" r="6" fill="#bbb"/><circle cx="254" cy="188" r="6" fill="#bbb"/></g>' +
    '<g data-act="g:obj" data-o="apple"><path class="shape" d="M90 40 Q60 30 52 62 Q46 96 80 104 Q90 100 100 104 Q134 96 128 62 Q120 30 90 40 Z" fill="' + f("apple") + '" stroke="#333" stroke-width="4"/><path d="M90 40 Q92 24 100 16" stroke="#6D4C41" stroke-width="5" fill="none"/><path d="M96 26 Q112 14 120 26 Q106 34 96 26 Z" fill="#43A047"/></g>' +
    '<g data-act="g:obj" data-o="fish"><path class="shape" d="M210 70 Q250 30 300 66 Q250 104 210 70 Z M300 66 L336 40 L330 66 L336 94 Z" fill="' + f("fish") + '" stroke="#333" stroke-width="4" stroke-linejoin="round"/><circle cx="232" cy="64" r="5" fill="#333"/></g>' +
    "</svg>";
}
GAMES.colour = {
  title: "Tô màu theo lời", icon: "🎨", desc: "Nghe “Colour the ball red.”, chọn màu rồi chạm vào đồ vật.",
  init: function () {
    var cols = ST.g === 1 ? ["red", "blue", "yellow", "green", "orange"] : ["red", "blue", "yellow", "green", "pink", "brown", "black", "orange"];
    var objs = ["ball", "car", "apple", "fish"], cmds = [];
    for (var pass = 0; pass < 2; pass++) shuffle(objs).forEach(function (o) { cmds.push({ o: o, c: cols[Math.floor(Math.random() * cols.length)], pass: pass }); });
    V.cols = cols; V.cmds = cmds; V.n = cmds.length; V.i = 0; V.fill = {}; V.paint = null; V.miss = false; V.lock = false;
  },
  start: function () { later(function () { GAMES.colour.ask(); }, 400); },
  ask: function () { var c = V.cmds[V.i]; VOICE.say("Colour the " + c.o + " " + c.c + "."); },
  view: function () {
    var c = V.cmds[V.i], h = hud(roundTxt());
    h += '<section class="card stack"><div class="row" style="justify-content:center"><div class="qprompt">Colour the ' + c.o + " " + c.c + '.</div><button class="say" data-act="g:say">🔊</button></div><p class="muted small center">1. Chọn hộp màu &nbsp; 2. Chạm vào đồ vật</p>';
    h += '<div class="colorpic">' + colourScene(V.fill) + '</div><div class="paints">';
    V.cols.forEach(function (k) { h += '<button class="paint' + (V.paint === k ? " sel" : "") + '" style="background:' + PAINT[k] + '" data-act="g:paint" data-c="' + k + '" aria-label="' + k + '"></button>'; });
    return h + "</div></section>";
  },
  act: function (a, el) {
    var c = V.cmds[V.i];
    if (a === "say") return GAMES.colour.ask();
    if (a === "paint") { V.paint = el.dataset.c; SFX.play("tap"); VOICE.say(V.paint); render(); return; }
    if (a !== "obj" || V.lock) return;
    var o = el.getAttribute("data-o");
    if (!V.paint) { toast("Con chọn hộp màu trước nhé!"); SFX.play("bad"); return; }
    if (o === c.o && V.paint === c.c) {
      V.lock = true; V.fill[o] = PAINT[V.paint]; if (!V.miss) V.score++; SFX.play("paint"); bump(); save(); render();
      later(function () { SFX.play("ok"); VOICE.say("Great! The " + o + " is " + c.c + "."); }, 250);
      later(function () {
        V.i++; V.miss = false; V.lock = false; V.paint = null;
        if (V.i >= V.n) return gameFinish(V.n);
        if (V.cmds[V.i].pass !== V.cmds[V.i - 1].pass) V.fill = {};
        render(); later(GAMES.colour.ask, 300);
      }, 1900);
    } else {
      V.miss = true; SFX.play("bad");
      VOICE.say(o !== c.o ? "That is the " + o + ". Colour the " + c.o + "." : "That is " + V.paint + ". Colour it " + c.c + ".");
    }
  }
};

/* ================= 5. CHỮ CÁI CÒN THIẾU ================= */
GAMES.missing = {
  title: "Chữ cái còn thiếu", icon: "🔤", desc: "Nhìn tranh, nghe từ, chọn chữ cái còn thiếu.",
  init: function () {
    var P0 = uniqPics(V.pool).filter(function (w) { return /^[a-z]+$/.test(w.w); });
    if (P0.length < 4) P0 = uniqPics(P0.concat(allWords().filter(function (w) { return /^[a-z]+$/.test(w.w); })));
    V.qs = sample(P0, 8).map(function (w) { return qML(w); }); V.n = V.qs.length; V.i = 0; V.miss = false; V.lock = false; V.ans = null;
  },
  start: function () { later(function () { VOICE.say(V.qs[0].word); }, 400); },
  view: function () {
    var q = V.qs[V.i], w = q.word, h = hud(roundTxt());
    h += '<section class="card qcard stack"><div class="qprompt">Chữ nào còn thiếu?</div><div class="row" style="justify-content:center">' + '<div style="background:var(--bg);border-radius:24px;padding:10px">' + pic(q.pic, "xl") + '</div><button class="say" data-act="g:say">🔊</button></div>';
    h += '<div class="mlword">' + esc(w.slice(0, q.at)) + '<span class="gap">' + (V.ans != null ? esc(w[q.at]) : "&nbsp;") + "</span>" + esc(w.slice(q.at + 1)) + '</div><div class="opts three">';
    q.opts.forEach(function (o, k) { h += '<button class="opt' + (V.ans != null && k === q.a ? " right" : "") + '" data-act="g:pick" data-k="' + k + '"><span class="lt">' + o.L + "</span></button>"; });
    return h + "</div></section>";
  },
  act: function (a, el) {
    var q = V.qs[V.i];
    if (a === "say") return VOICE.say(q.word);
    if (a !== "pick" || V.lock) return;
    var k = +el.dataset.k, ok = k === q.a; markWord(q.word, ok); save();
    if (ok) {
      V.lock = true; V.ans = k; if (!V.miss) V.score++; SFX.play("ok"); render(); VOICE.say(q.word);
      later(function () { V.i++; V.miss = false; V.lock = false; V.ans = null; if (V.i >= V.n) return gameFinish(V.n); render(); later(function () { VOICE.say(V.qs[V.i].word); }, 300); }, 1500);
    } else { V.miss = true; el.classList.remove("wrong"); void el.offsetWidth; el.classList.add("wrong"); SFX.play("bad"); }
  }
};

/* ================= 6. LẬT THẺ ================= */
GAMES.memory = {
  title: "Lật thẻ tìm cặp", icon: "🃏", desc: "Lật hai thẻ: một hình và một chữ giống nhau là được một cặp.",
  init: function () {
    var np = ST.g === 1 ? 4 : 6, P0 = uniqPics(V.pool); if (P0.length < np) P0 = uniqPics(P0.concat(allWords()));
    var ws = sample(P0, np), cards = [];
    ws.forEach(function (w, i) { cards.push({ id: i, k: "p", w: w }); cards.push({ id: i, k: "w", w: w }); });
    V.cards = shuffle(cards); V.up = []; V.got = {}; V.moves = 0; V.np = np; V.lock = false; V.n = np; V.i = 0;
  },
  view: function () {
    var h = hud('<span class="hb">👆 ' + V.moves + " lượt</span>") + '<p class="muted center small">Tìm cặp: hình và chữ giống nhau. Lật thẻ chữ sẽ được nghe đọc.</p><div class="mgrid">';
    V.cards.forEach(function (c, i) {
      var up = V.up.indexOf(i) >= 0, got = V.got[c.id];
      h += '<button class="mc' + (up ? " up" : "") + (got ? " got" : "") + '" data-act="g:flip" data-i="' + i + '" aria-label="Thẻ ' + (i + 1) + '"><span class="b">' + (ST.g === 1 ? "🐣" : "⭐") + '</span><span class="f">' + (c.k === "p" ? pic(c.w.e) : '<span class="display" style="font-size:1.2rem">' + esc(c.w.w) + "</span>") + "</span></button>";
    });
    return h + "</div>";
  },
  act: function (a, el) {
    if (a !== "flip" || V.lock) return;
    var i = +el.dataset.i, c = V.cards[i];
    if (V.got[c.id] || V.up.indexOf(i) >= 0) return;
    V.up.push(i); SFX.play("flip");
    if (c.k === "w") VOICE.say(c.w.w);
    el.classList.add("up");
    if (V.up.length < 2) return;
    V.moves++; V.lock = true;
    var A = V.cards[V.up[0]], B = V.cards[V.up[1]];
    if (A.id === B.id) {
      V.got[A.id] = 1; V.score++; markWord(A.w.w, true); save();
      later(function () { SFX.play("ok"); VOICE.say(A.w.w); V.up = []; V.lock = false; render(); if (Object.keys(V.got).length === V.np) later(function () { gameFinish(V.np, V.moves <= V.np + 2 ? 3 : V.moves <= V.np * 2 ? 2 : 1); }, 900); }, 500);
    } else later(function () { SFX.play("bad"); V.up = []; V.lock = false; render(); }, 1100);
  }
};

/* ================= 7. BẮN BÓNG BAY ================= */
var BCOL = ["#FF5A5F", "#3D7BFF", "#22A55B", "#FFB000", "#B455E0", "#FF7A2F", "#E6559B", "#1C8B8B"];
GAMES.balloon = {
  title: "Bắn bóng bay", icon: "🎈", desc: "Nhìn hình, nghe từ, chạm vào bóng có chữ đúng trước khi bóng bay mất.",
  init: function () {
    var P0 = uniqPics(V.pool); if (P0.length < 4) P0 = uniqPics(P0.concat(allWords()));
    V.n = 10; V.i = 0; V.P0 = P0; V.miss = false; V.lock = false;
    V.targets = []; for (var k = 0; k < 10; k++) V.targets.push(P0[k % P0.length]); V.targets = shuffle(V.targets);
  },
  start: function () { GAMES.balloon.round(); },
  round: function () {
    var t = V.targets[V.i], opts = shuffle([t].concat(distract(t, V.P0, 3, function (x) { return x.w; })));
    var lanes = shuffle([12, 37, 62, 87]);
    V.bl = opts.map(function (w, k) { return { w: w, x: lanes[k], y: 470 + k * 55 + Math.random() * 40, sp: 38 + Math.random() * 22, c: BCOL[(V.i + k) % BCOL.length], gone: false }; });
    V.lock = false; render(); later(function () { VOICE.say(t.w); }, 250);
    var last = performance.now();
    gameStopRaf();
    function step(now) {
      if (V.name !== "game" || V.kind !== "balloon" || V.done) return;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var escaped = false;
      V.bl.forEach(function (b, k) {
        if (b.gone) return; b.y -= b.sp * dt; var el = document.getElementById("bl" + k); if (el) el.style.top = b.y + "px";
        if (b.y < -170) { if (b.w === t) escaped = true; b.y = 470; }
      });
      if (escaped && !V.lock) { V.lock = true; V.miss = true; SFX.play("whoosh"); VOICE.say("It's " + t.w + "."); toast("Bóng bay mất rồi! Đáp án: " + t.w); later(GAMES.balloon.next, 1600); return; }
      GT.raf = requestAnimationFrame(step);
    }
    GT.raf = requestAnimationFrame(step);
  },
  next: function () { V.i++; V.miss = false; if (V.i >= V.n) return gameFinish(V.n); GAMES.balloon.round(); },
  view: function () {
    var t = V.targets[V.i], h = hud(roundTxt());
    h += '<section class="stage" id="stage"><div style="position:absolute;left:12px;top:12px;z-index:5;background:#fff;border-radius:22px;padding:8px 12px;box-shadow:0 4px 0 rgba(0,0,0,.08);display:flex;align-items:center;gap:8px">' + pic(t.e) + '<button class="say sm" data-act="g:say">🔊</button></div>';
    (V.bl || []).forEach(function (b, k) { if (b.gone) return; h += '<button class="balloon" id="bl' + k + '" style="left:' + b.x + "%;top:" + b.y + 'px" data-act="g:pop" data-k="' + k + '"><span class="bl" style="background:' + b.c + ";border-top-color:" + b.c + '">' + esc(b.w.w) + '</span><span class="str"></span></button>'; });
    return h + "</section>";
  },
  act: function (a, el) {
    var t = V.targets[V.i];
    if (a === "say") return VOICE.say(t.w);
    if (a !== "pop" || V.lock) return;
    var b = V.bl[+el.dataset.k];
    if (b.w === t) {
      V.lock = true; b.gone = true; el.classList.add("popd"); SFX.play("pop"); markWord(t.w, !V.miss); if (!V.miss) V.score++; save();
      later(function () { SFX.play("ok"); VOICE.say(t.w); }, 200); gameStopRaf(); later(GAMES.balloon.next, 1300);
    } else { V.miss = true; el.classList.remove("wig"); void el.offsetWidth; el.classList.add("wig"); SFX.play("bad"); markWord(t.w, false); save(); }
  }
};
function gameStopRaf() { if (GT.raf) cancelAnimationFrame(GT.raf); GT.raf = 0; }

/* ================= 8. ĐOÀN TÀU XẾP CÂU ================= */
function trainSentences(lessons) {
  var out = [], seen = {};
  lessons.forEach(function (L) {
    var add = function (en, vi) { en = String(en).trim(); var n = en.split(" ").length; if (n >= 3 && n <= 7 && !seen[en]) { seen[en] = 1; out.push({ en: en, vi: vi }); } };
    pats(L).forEach(function (p) { splitPair(p.en, p.vi).forEach(function (s) { add(s[0], s[1]); }); });
    (L.qa || []).forEach(function (x) { var v = String(x.vi).split(" – "); add(x.q, v[0]); add(x.a, v[1] || x.vi); });
    (L.dlg || []).forEach(function (l) { add(l[1], l[2]); });
    (L.sents || []).forEach(function (s) { add(s.en, s.vi); });
  });
  return out;
}
GAMES.train = {
  title: "Đoàn tàu xếp câu", icon: "🚂", desc: "Gắn các toa chữ vào tàu theo đúng thứ tự để tàu chạy.",
  init: function () {
    var S = trainSentences(V.lesson ? [getL(V.lesson)] : poolLessons(V.pool));
    if (S.length < 4) S = S.concat(trainSentences(lessonsUpToCurrent()));
    V.ss = sample(S, 6); V.n = V.ss.length; V.i = 0; GAMES.train.setup();
  },
  setup: function () { var s = V.ss[V.i]; V.tiles = shuffle(s.en.split(" ").map(function (x, i) { return { x: x, i: i, c: BCOL[i % BCOL.length] }; })); V.on = []; V.miss = false; V.lock = false; V.go = false; },
  view: function () {
    var s = V.ss[V.i], h = hud(roundTxt());
    h += '<section class="card stack"><div class="row" style="justify-content:center"><div class="qprompt center">' + esc(s.vi) + '</div><button class="say sm" data-act="g:say">🔊</button></div><p class="muted small center">Chạm vào toa để gắn vào tàu. Chạm toa trên tàu để gỡ ra.</p>';
    h += '<div class="train' + (V.go ? " go" : "") + '"><span class="loco">🚂</span>' + V.on.map(function (ti, k) { var t = V.tiles[ti]; return '<button class="wagon" style="background:' + t.c + '" data-act="g:off" data-k="' + k + '">' + esc(t.x) + "</button>"; }).join("") + '</div><div class="track"></div>';
    h += '<div class="wagons">' + V.tiles.map(function (t, ti) { return V.on.indexOf(ti) >= 0 ? "" : '<button class="wagon" style="background:' + t.c + '" data-act="g:on" data-k="' + ti + '">' + esc(t.x) + "</button>"; }).join("") + "</div>";
    if (V.on.length === V.tiles.length && !V.lock) h += '<button class="btn primary wide big" data-act="g:check">🚦 Cho tàu chạy!</button>';
    return h + "</section>";
  },
  act: function (a, el) {
    var s = V.ss[V.i];
    if (a === "say") return VOICE.say(s.en);
    if (V.lock) return;
    if (a === "on") { V.on.push(+el.dataset.k); SFX.play("tap"); render(); return; }
    if (a === "off") { V.on.splice(+el.dataset.k, 1); SFX.play("tap"); render(); return; }
    if (a === "check") {
      var got = V.on.map(function (ti) { return V.tiles[ti].x; }).join(" ");
      if (got === s.en) {
        V.lock = true; V.go = true; if (!V.miss) V.score++; bump(); save(); render(); SFX.play("choo");
        later(function () { VOICE.say(s.en); }, 900);
        later(function () { V.i++; if (V.i >= V.n) return gameFinish(V.n); GAMES.train.setup(); render(); }, 3200);
      } else {
        V.miss = true; SFX.play("bad"); toast("Chưa đúng thứ tự. Nghe lại câu rồi sửa toa nhé!");
        var first = -1; V.on.forEach(function (ti, k) { if (first < 0 && V.tiles[ti].i !== k) first = k; });
        if (first >= 0) { V.on = V.on.slice(0, first); render(); }
        later(function () { VOICE.say(s.en); }, 400);
      }
    }
  }
};

/* ================= 9. TRÒ CHUYỆN VỚI BI ================= */
GAMES.chat = {
  title: "Trò chuyện với Bi", icon: "💬", desc: "Bi hỏi, con chọn hoặc nói câu trả lời đúng.",
  init: function () {
    var all = [], mine = [];
    LOP3.units.forEach(function (u) { (u.qa || []).forEach(function (x) { all.push(x); }); });
    (V.lesson ? [getL(V.lesson)] : poolLessons(V.pool)).forEach(function (u) { (u.qa || []).forEach(function (x) { mine.push(x); }); });
    if (mine.length < 5) mine = mine.concat(sample(all, 6 - mine.length));
    V.qs = sample(mine, 6).map(function (x) { var ds = [], seen = {}; seen[x.a] = 1; shuffle(all).forEach(function (y) { if (ds.length < 2 && !seen[y.a]) { seen[y.a] = 1; ds.push(y.a); } }); return { q: x.q, a: x.a, vi: x.vi, opts: shuffle([x.a].concat(ds)) }; });
    V.n = V.qs.length; V.i = 0; V.log = []; V.miss = false; V.lock = false; V.rec = false;
  },
  start: function () { GAMES.chat.ask(); },
  ask: function () { var q = V.qs[V.i]; V.log.push({ who: "Bi", t: q.q }); render(); later(function () { VOICE.say(q.q, false, { pitch: 1.35, gender: "m" }); }, 250); },
  view: function () {
    var q = V.qs[V.i], h = hud(roundTxt()) + '<section class="card stack"><div class="dlines">';
    V.log.forEach(function (l) { var me = l.who !== "Bi"; h += '<div class="dl' + (me ? " r" : "") + '"><span class="av" style="background:' + (me ? "#FF8A3D" : "#3D7BFF") + '">' + (me ? "🙂" : "B") + '</span><div class="bb"><div class="who">' + (me ? "Con" : "Bi") + '</div><div class="en">' + esc(l.t) + "</div></div></div>"; });
    h += "</div>";
    if (!V.lock) {
      h += '<div class="row"><button class="say sm" data-act="g:say">🔊</button><span class="muted small grow">' + esc(q.vi.split(" – ")[0]) + "</span></div><div class=\"chatopts\">";
      q.opts.forEach(function (o, k) { h += '<button class="opt" data-act="g:pick" data-k="' + k + '">💬 ' + esc(o) + "</button>"; });
      h += "</div>";
      if (MIC.ok()) h += '<button class="mic' + (V.rec ? " on" : "") + '" data-act="g:mic" aria-label="Nói câu trả lời">🎤</button><p class="center small muted">' + (V.rec ? "Đang nghe…" : "Hoặc bấm micro và nói câu trả lời") + '</p><div class="heard" id="heard"></div>';
    }
    return h + "</section>";
  },
  act: function (a, el) {
    var q = V.qs[V.i];
    if (a === "say") return VOICE.say(q.q, false, { pitch: 1.35, gender: "m" });
    if (V.lock) return;
    if (a === "pick") return GAMES.chat.answer(q.opts[+el.dataset.k], el);
    if (a === "mic") {
      if (V.rec) { MIC.stop(); return; }
      V.rec = true; render();
      MIC.listen(function (t) { var e = $("#heard"); if (e) e.textContent = t; }, function (err, t) {
        V.rec = false; if (V.name !== "game") return;
        if (!t) { render(); toast("Chưa nghe rõ, con nói lại nhé!"); return; }
        var best = null, bs = 0; q.opts.forEach(function (o) { var s = speechScore(o, t).pct; if (s > bs) { bs = s; best = o; } });
        if (bs >= 60) GAMES.chat.answer(best, null); else { render(); toast("Bi nghe được: “" + t + "”. Con thử lại nhé!"); }
      });
    }
  },
  answer: function (o, el) {
    var q = V.qs[V.i];
    if (o === q.a) {
      V.lock = true; if (!V.miss) V.score++; bump(); save(); V.log.push({ who: "me", t: o }); SFX.play("ok"); render();
      VOICE.say(o, false, { pitch: 1.2, gender: "f" });
      later(function () { V.i++; V.miss = false; V.lock = false; if (V.i >= V.n) return gameFinish(V.n); GAMES.chat.ask(); }, 2200);
    } else { V.miss = true; SFX.play("bad"); if (el) { el.classList.remove("wrong"); void el.offsetWidth; el.classList.add("wrong"); } VOICE.say(q.q, false, { pitch: 1.35, gender: "m" }); }
  }
};

/* ================= 10. ĐÚNG HAY SAI ================= */
GAMES.tf = {
  title: "Đúng hay sai?", icon: "👍", desc: "Xem tranh, nghe câu, bấm Đúng hay Sai thật nhanh. Đúng liên tiếp được thưởng!",
  init: function () {
    var S = []; (V.lesson ? [getL(V.lesson)] : poolLessons(V.pool)).forEach(function (L) { S = S.concat(sentsOf(L)); });
    if (S.length < 6) lessonsUpToCurrent().forEach(function (L) { S = S.concat(sentsOf(L)); });
    var uniq = uniqPics(S.map(function (s) { return Object.assign({ w: s.en }, s); }));
    V.qs = sample(uniq, 10).map(function (s) { return qTF(s, uniq); }); V.n = V.qs.length; V.i = 0; V.combo = 0; V.lock = false; V.pick = null;
  },
  start: function () { later(function () { VOICE.say(V.qs[0].sent); }, 400); },
  view: function () {
    var q = V.qs[V.i], h = hud(roundTxt() + (V.combo > 1 ? '<span class="hb">🔥 x' + V.combo + "</span>" : ""));
    h += '<section class="card qcard stack"><div style="background:var(--bg);border-radius:24px;padding:12px">' + pic(q.pic, "xl") + '</div><div class="row" style="justify-content:center"><span class="qsent">' + esc(q.sent) + '</span><button class="say sm" data-act="g:say">🔊</button></div><div class="tfbtns">';
    q.opts.forEach(function (o, k) { var c = V.pick != null ? (k === q.a ? " right" : (k === V.pick ? " wrong" : "")) : ""; h += '<button class="opt' + c + '" data-act="g:pick" data-k="' + k + '"' + (V.pick != null ? " disabled" : "") + '><span class="lt">' + o.em + "</span>" + o.t + "</button>"; });
    return h + "</div></section>";
  },
  act: function (a, el) {
    var q = V.qs[V.i];
    if (a === "say") return VOICE.say(q.sent);
    if (a !== "pick" || V.lock) return;
    var k = +el.dataset.k, ok = k === q.a; V.lock = true; V.pick = k;
    if (ok) { V.combo++; V.score += V.combo >= 3 ? 2 : 1; SFX.play(V.combo >= 3 ? "star" : "ok"); bump(); } else { V.combo = 0; SFX.play("bad"); }
    save(); render();
    later(function () { V.i++; V.lock = false; V.pick = null; if (V.i >= V.n) return gameFinish(V.n * 1.5); render(); later(function () { VOICE.say(V.qs[V.i].sent); }, 250); }, ok ? 1000 : 1700);
  }
};
