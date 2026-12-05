/* =========================================================
   ÂM THANH: hiệu ứng (tạo bằng Web Audio, không cần file),
   giọng đọc tiếng Anh/tiếng Việt, nhận giọng nói (micro)
   ========================================================= */
"use strict";

var SFX = (function () {
  var ctx = null;
  function ac() {
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function tone(freq, t0, dur, type, vol, freqEnd) {
    var c = ac(); if (!c) return;
    var o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.25, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(t0, dur, vol, hp) {
    var c = ac(); if (!c) return;
    var len = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
    f.type = "highpass"; f.frequency.value = hp || 800;
    src.buffer = buf; g.gain.value = vol || 0.3;
    src.connect(f); f.connect(g); g.connect(c.destination);
    src.start(c.currentTime + t0);
  }
  var lib = {
    ok: function () { tone(880, 0, 0.12, "sine", 0.25); tone(1320, 0.09, 0.22, "sine", 0.22); tone(1760, 0.18, 0.18, "triangle", 0.12); },
    bad: function () { tone(330, 0, 0.18, "triangle", 0.2, 220); tone(250, 0.16, 0.22, "triangle", 0.16, 180); },
    tap: function () { tone(660, 0, 0.06, "sine", 0.15); },
    pop: function () { noise(0, 0.12, 0.35, 1200); tone(520, 0, 0.08, "square", 0.08, 900); },
    flip: function () { noise(0, 0.08, 0.15, 2500); tone(500, 0, 0.08, "sine", 0.08, 760); },
    star: function () { [1046, 1318, 1568, 2093].forEach(function (f, i) { tone(f, i * 0.07, 0.25, "sine", 0.14); }); },
    win: function () {
      [523, 659, 784, 1046].forEach(function (f, i) { tone(f, i * 0.12, 0.3, "triangle", 0.22); });
      tone(1046, 0.5, 0.6, "sine", 0.2); tone(1318, 0.5, 0.6, "sine", 0.14); tone(1568, 0.5, 0.6, "sine", 0.12);
    },
    choo: function () { tone(587, 0, 0.35, "square", 0.08); tone(740, 0, 0.35, "square", 0.06); tone(587, 0.42, 0.45, "square", 0.08); tone(740, 0.42, 0.45, "square", 0.06); noise(0.85, 0.4, 0.12, 400); },
    whoosh: function () { noise(0, 0.25, 0.18, 600); },
    paint: function () { noise(0, 0.18, 0.12, 300); tone(400, 0, 0.18, "sine", 0.1, 700); }
  };
  return {
    unlock: function () { ac(); },
    play: function (name) { if (!ST || !ST.set || ST.set.sfx === false) return; try { lib[name] && lib[name](); } catch (e) {} }
  };
})();

/* ---------------- Giọng tự nhiên thu sẵn (thư mục audio/) ---------------- */
var AUD = (function () {
  var el = null, map = window.AUDIO_MAP || {};
  function norm(t) { return String(t || "").replace(/\s+/g, " ").trim(); }
  function file(text, who) {
    if (!ST || !ST.set || ST.set.voice === "device") return null;
    var t = norm(text), h = (who && map[who + "|" + t]) || map[t];
    return h ? "audio/" + h + ".mp3" : null;
  }
  function audio() { if (!el) { el = new Audio(); el.preload = "auto"; el.setAttribute("playsinline", ""); } return el; }
  function play(src, slow, onStart, onEnd) {
    var a = audio(), done = false;
    function fin(ok) { if (done) return; done = true; a.onended = a.onerror = null; onEnd(ok); }
    a.onended = function () { fin(true); };
    a.onerror = function () { fin(false); };
    a.src = src;
    var r = slow ? 0.72 : (ST.set.rate === "fast" ? 1.12 : 1);
    try { a.defaultPlaybackRate = r; a.playbackRate = r; a.preservesPitch = true; } catch (e) {}
    var pr = a.play();
    if (onStart) onStart();
    if (pr && pr.catch) pr.catch(function (e) { if (e && e.name === "AbortError") return; fin(false); });
  }
  function stop() { if (el) { el.onended = el.onerror = null; try { el.pause(); } catch (e) {} } }
  /* iPhone/iPad: mở khóa phát âm thanh ở lần chạm đầu tiên */
  function unlock() { try { var a = audio(); a.src = "audio/silence.mp3"; var p = a.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  return { file: file, play: play, stop: stop, unlock: unlock };
})();

/* ---------------- Giọng đọc ---------------- */
var VOICE = (function () {
  var synth = window.speechSynthesis || null, voices = [], seqTok = 0;
  function load() { try { voices = synth ? synth.getVoices() : []; } catch (e) { voices = []; } }
  if (synth) { load(); try { synth.addEventListener("voiceschanged", load); } catch (e) { synth.onvoiceschanged = load; } }
  function isF(v) { return /female|samantha|zira|aria|jenny|sonia|libby|karen|moira|tessa|victoria|susan|hazel|fiona|serena|allison|ava|emma|nicky|martha|catherine|kate|nancy|google us english|google uk english female/i.test(v.name + " " + v.voiceURI); }
  function isM(v) { return /\bmale\b|daniel|david|\bmark\b|\bguy\b|ryan|\balex\b|fred|\btom\b|aaron|arthur|oliver|george|james|thomas|andrew|google uk english male|rishi/i.test(v.name + " " + v.voiceURI); }
  function pick(lang, gender) {
    var want = lang.toLowerCase(), best = null, bs = -99;
    voices.forEach(function (v) {
      var l = (v.lang || "").replace("_", "-").toLowerCase();
      if (l.indexOf(want.slice(0, 2)) !== 0) return;
      var sc = (l === want ? 5 : 0) + (/google|natural|neural|premium|enhanced|online/i.test(v.name) ? 2 : 0);
      if (gender === "f") sc += isF(v) ? 4 : (isM(v) ? -4 : 0);
      if (gender === "m") sc += isM(v) ? 4 : (isF(v) ? -4 : 0);
      if (sc > bs) { bs = sc; best = v; }
    });
    return best;
  }
  function rate(slow) { var r = ST && ST.set && ST.set.rate === "fast" ? 1 : 0.85; return slow ? 0.6 : r; }
  function mk(text, o) {
    o = o || {};
    var lang = o.vi ? "vi-VN" : (ST && ST.set && ST.set.accent === "uk" ? "en-GB" : "en-US");
    var u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    var v = pick(lang, o.gender || "");
    if (v) u.voice = v;
    u.rate = o.vi ? 1 : rate(o.slow);
    u.pitch = o.pitch || (o.vi ? 1 : 1.1);
    return u;
  }
  function stop() { seqTok++; AUD.stop(); try { if (synth) synth.cancel(); } catch (e) {} }
  /* list: [{text, pitch, gender}], onLine(i), onEnd() */
  function seq(list, slow, onLine, onEnd, vi) {
    stop(); var tok = ++seqTok, i = 0;
    try { if (synth.paused) synth.resume(); } catch (e) {}
    function next() {
      if (tok !== seqTok) return;
      if (i >= list.length) { if (onEnd) onEnd(); return; }
      var it = list[i], k = i, done = false;
      function fin() { if (done) return; done = true; i++; setTimeout(next, it.gap != null ? it.gap : 250); }
      var f = !vi && AUD.file(it.text, it.who);
      if (f) { AUD.play(f, slow, function () { if (tok === seqTok && onLine) onLine(k); }, function (ok) { if (tok !== seqTok) return; if (ok) fin(); else { f = null; speakDev(); } }); return; }
      speakDev();
      function speakDev() {
      if (!synth || !window.SpeechSynthesisUtterance) { toast("Máy này chưa có giọng đọc. Hãy mở bằng Chrome hoặc Safari."); return; }
      var u = mk(it.text, { slow: slow, pitch: it.pitch, gender: it.gender, vi: vi });
      u.onstart = function () { if (tok === seqTok && onLine) onLine(k); };
      u.onend = fin;
      u.onerror = function (e) { if (e && (e.error === "interrupted" || e.error === "canceled")) return; fin(); };
      /* phòng khi trình duyệt không báo onend */
      setTimeout(function () { if (!done && tok === seqTok && !synth.speaking) fin(); }, 400 + String(it.text).length * 160 / (slow ? 0.6 : 0.85));
      synth.speak(u);
      }
    }
    /* Chrome cần chút nghỉ sau cancel */
    setTimeout(next, 60);
  }
  function say(text, slow, opt) { opt = opt || {}; seq([{ text: text, who: opt.who, pitch: opt.pitch, gender: opt.gender }], slow, null, opt.onEnd); }
  function hasVi() { return voices.some(function (v) { return /^vi/i.test(v.lang || ""); }); }
  function sayVi(text) { if (!ST.set.vi || !hasVi()) return false; seq([{ text: text }], false, null, null, true); return true; }
  /* iPhone/iPad: phải phát một câu trong lần chạm đầu tiên thì về sau mới đọc được */
  function unlock() { AUD.unlock(); try { if (!synth) return; var u = new SpeechSynthesisUtterance(" "); u.volume = 0; synth.speak(u); } catch (e) {} }
  return { say: say, seq: seq, stop: stop, hasVi: hasVi, sayVi: sayVi, unlock: unlock, ok: function () { return !!synth; } };
})();

/* ---------------- Micro: nhận giọng nói ---------------- */
var MIC = (function () {
  var R = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null;
  function ok() { return !!R; }
  function listen(onText, onEnd) {
    if (!R) { onEnd && onEnd("unsupported"); return; }
    stop(); VOICE.stop();
    rec = new R(); rec.lang = "en-US"; rec.interimResults = true; rec.maxAlternatives = 3; rec.continuous = false;
    var finalT = "", ended = false;
    rec.onresult = function (e) {
      var t = "";
      for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + " ";
      finalT = t.trim(); onText && onText(finalT, false);
    };
    rec.onerror = function (e) { if (!ended) { ended = true; onEnd && onEnd(e.error || "error", finalT); } };
    rec.onend = function () { if (!ended) { ended = true; onEnd && onEnd(null, finalT); } };
    try { rec.start(); } catch (e) { onEnd && onEnd("error"); }
  }
  function stop() { try { if (rec) rec.stop(); } catch (e) {} }
  return { ok: ok, listen: listen, stop: stop };
})();

/* So sánh câu nói với câu mẫu: trả về % từ đúng và đánh dấu từng từ */
var NUMW = { "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten", "11": "eleven", "12": "twelve" };
function normW(s) {
  return String(s).toLowerCase().replace(/['’`]/g, "").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean).map(function (t) { return NUMW[t] || t; });
}
function speechScore(target, heard) {
  var T = normW(target), H = normW(heard), n = T.length, m = H.length, L = [], i, j;
  var same = function (a, b) { return a === b || (a.length > 3 && b.length > 3 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)); };
  for (i = 0; i <= n; i++) { L.push([]); for (j = 0; j <= m; j++) L[i].push(0); }
  for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) L[i][j] = same(T[i], H[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  var hit = T.map(function () { return false; }); i = 0; j = 0;
  while (i < n && j < m) { if (same(T[i], H[j])) { hit[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  var c = hit.filter(Boolean).length;
  /* đánh dấu theo từ hiển thị */
  var disp = String(target).split(/\s+/).filter(Boolean), k = 0, marks = disp.map(function (w) {
    var parts = normW(w), ok = true;
    parts.forEach(function () { if (!hit[k]) ok = false; k++; });
    return ok;
  });
  return { pct: n ? Math.round(100 * c / n) : 0, marks: marks };
}
