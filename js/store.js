/* =========================================================
   LƯU TIẾN ĐỘ: trên máy (localStorage) và trên tài khoản Google
   (Firebase) khi đã đăng nhập.
   ========================================================= */
"use strict";

var LSK = "bht_state_v1";
function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

function blankGrade() { return { les: {}, words: {}, games: {}, gram: {}, read: {}, ph: {}, alpha: {}, trace: {}, dlg: {}, talk: {}, g1test: null, lis: {}, days: {}, today: { d: "", n: 0 } }; }
function normState(s) {
  s = s && typeof s === "object" ? s : {};
  var p1 = Object.assign(blankGrade(), (s.p && s.p[1]) || {}), p3 = Object.assign(blankGrade(), (s.p && s.p[3]) || {});
  /* bản cũ: ngày học dùng chung -> chuyển vào bé đang học */
  if (s.days && Object.keys(s.days).length) { var cur = s.g === 3 ? p3 : p1; if (!Object.keys(cur.days).length) { cur.days = s.days; if (s.today) cur.today = s.today; } }
  return {
    v: 2, g: s.g === 1 || s.g === 3 ? s.g : 0, name: typeof s.name === "string" ? s.name : "",
    set: Object.assign({ rate: "normal", accent: "us", voice: "natural", sfx: true, vi: true, goal: 10 }, s.set || {}),
    p: { 1: p1, 3: p3 }, t: s.t || 0
  };
}
var ST = normState(lsGet(LSK));
function P() { return ST.p[ST.g || 1]; }

function pad2(n) { return String(n).padStart(2, "0"); }
function dkey(d) { d = d || new Date(); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
function todayN() { return P().today.d === dkey() ? P().today.n : 0; }
function bump() { var d = dkey(); if (P().today.d !== d) P().today = { d: d, n: 0 }; P().today.n++; P().days[d] = Math.max(P().days[d] || 0, P().today.n); }
function streak() {
  var d = new Date(), n = 0;
  if (!(P().days[dkey(d)] > 0)) d.setDate(d.getDate() - 1);
  while (P().days[dkey(d)] > 0) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
/* ghi kết quả một từ */
function markWord(w, ok) {
  if (!w) return;
  var x = P().words[w] || { o: 0, b: 0, t: 0 };
  if (ok) x.o++; else x.b++;
  x.l = ok ? 1 : 0; x.t = Date.now();
  P().words[w] = x;
  if (ok) bump();
}

var saveT = null;
function save() {
  ST.t = Date.now();
  lsSet(LSK, ST);
  if (window.Cloud && Cloud.user) { clearTimeout(saveT); saveT = setTimeout(function () { Cloud.save(JSON.stringify(ST)).catch(function () {}); }, 1500); }
}
document.addEventListener("visibilitychange", function () {
  if (document.hidden && saveT && window.Cloud && Cloud.user) { clearTimeout(saveT); saveT = null; Cloud.save(JSON.stringify(ST)).catch(function () {}); }
});

/* gộp tiến độ trên máy với tiến độ trên tài khoản: giữ phần tốt hơn */
function mergeState(a, b) {
  a = normState(a); b = normState(b);
  var o = normState(a.t >= b.t ? a : b);
  [1, 3].forEach(function (g) {
    var A = a.p[g], B = b.p[g], O = o.p[g], k;
    ["les", "games", "gram", "read", "ph", "alpha", "trace", "dlg", "talk", "lis"].forEach(function (sec) {
      var ks = {}; for (k in A[sec]) ks[k] = 1; for (k in B[sec]) ks[k] = 1;
      O[sec] = {};
      for (k in ks) {
        var x = A[sec][k], y = B[sec][k];
        if (!x || !y || typeof x !== "object") { O[sec][k] = x || y; continue; }
        var z = Object.assign({}, x, y);
        ["best", "stars", "n"].forEach(function (f) { if (x[f] != null || y[f] != null) z[f] = Math.max(x[f] || 0, y[f] || 0); });
        if (x.steps || y.steps) { z.steps = Object.assign({}, x.steps || {}, y.steps || {}); }
        if (x.done || y.done) z.done = 1;
        O[sec][k] = z;
      }
    });
    var ws = {}; for (k in A.words) ws[k] = 1; for (k in B.words) ws[k] = 1;
    O.words = {};
    for (k in ws) { var p = A.words[k], q = B.words[k]; O.words[k] = !p ? q : !q ? p : ((p.t || 0) >= (q.t || 0) ? p : q); }
    O.g1test = A.g1test && B.g1test ? (A.g1test.best >= B.g1test.best ? A.g1test : B.g1test) : (A.g1test || B.g1test);
    O.days = {}; for (k in A.days) O.days[k] = A.days[k]; for (k in B.days) O.days[k] = Math.max(O.days[k] || 0, B.days[k]);
    O.today = A.today.d === B.today.d ? { d: A.today.d, n: Math.max(A.today.n, B.today.n), k: Object.assign({}, A.today.k || {}, B.today.k || {}) } : (A.today.d > B.today.d ? A.today : B.today);
  });
  return o;
}

/* Firebase gọi vào đây khi đăng nhập / đăng xuất */
window.addEventListener("cloud-user", function (ev) {
  var u = ev.detail;
  if (!u) { if (typeof render === "function") render(); return; }
  Cloud.load().then(function (txt) {
    var remote = null; try { remote = txt ? JSON.parse(txt) : null; } catch (e) {}
    if (remote) ST = mergeState(ST, remote);
    lsSet(LSK, ST);
    Cloud.save(JSON.stringify(ST)).catch(function () {});
    if (typeof render === "function") render();
    toast("Đã đăng nhập. Tiến độ được lưu vào tài khoản Google.");
  }).catch(function () { toast("Chưa tải được tiến độ trên tài khoản. Tiến độ vẫn lưu trên máy này."); });
});
window.addEventListener("cloud-ready", function () { if (typeof render === "function") render(); });
