/* =========================================================
   HÌNH VẼ: Bon (Lớp 1), Bi (Lớp 3), hình đồ vật không có emoji
   ========================================================= */
"use strict";

/* ---------- Bon (Lớp 1) và Bi (Lớp 3) vẽ theo phong cách chibi ----------
   Bon: em bé đầu tròn, tóc tơ cắt sát, cười toe để lộ 2 răng, áo thun sọc xanh nhạt in chú ngựa nhỏ.
   Bi: cậu bé tóc đen mái ngang, cười tươi, áo đấu trắng sọc đỏ viền xanh chuối, giơ tay chữ V.
   mood: happy | wow | oops | cheer | think */
function chibiParts(name) {
  var bon = name === "Bon";
  return bon
    ? { skin: "#F9D6BC", skinD: "#E9AF8C", ink: "#2A1E1A", shirt: "#CFE4F7", shirtD: "#9EC4EA", stripe: "#EAF4FD", trim: "#7FB3E3" }
    : { skin: "#F2C6A0", skinD: "#D99B72", ink: "#1C1A1F", shirt: "#FBFBFB", shirtD: "#D9D9DE", stripe: "#D62839", trim: "#C6F432" };
}
function shirtSVG(name, x, y, w, h, c) {
  var bon = name === "Bon", s = '<path d="M' + x + ' ' + (y + h) + ' L' + (x + 2) + ' ' + (y + 14) + ' Q' + (x + 4) + ' ' + y + ' ' + (x + 18) + ' ' + y + ' L' + (x + w - 18) + ' ' + y + ' Q' + (x + w - 4) + ' ' + y + ' ' + (x + w - 2) + ' ' + (y + 14) + ' L' + (x + w) + ' ' + (y + h) + ' Z" fill="' + c.shirt + '"/>';
  if (bon) {
    for (var yy = y + 7; yy < y + h; yy += 7) s += '<rect x="' + (x + 2) + '" y="' + yy + '" width="' + (w - 4) + '" height="3" fill="' + c.stripe + '"/>';
    s += '<path d="M' + (x + w / 2 - 12) + ' ' + y + ' Q' + (x + w / 2) + ' ' + (y + 8) + ' ' + (x + w / 2 + 12) + ' ' + y + '" fill="none" stroke="' + c.trim + '" stroke-width="3"/>';
    /* chú ngựa nhỏ: mặt dài, bờm, mõm tròn */
    var hx = x + w / 2 + 6, hy = y + h * 0.5;
    s += '<g stroke="#2B6CB0" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M' + (hx - 4) + ' ' + (hy - 8) + ' l-2 -4 l4 2 M' + (hx + 4) + ' ' + (hy - 8) + ' l2 -4 l-4 2" fill="#fff"/><ellipse cx="' + hx + '" cy="' + (hy - 1) + '" rx="6" ry="8" fill="#fff"/><path d="M' + (hx - 2) + ' ' + (hy - 9) + ' q2 -3 5 -1 q1 2 -1 3" fill="#7EC4F0"/><ellipse cx="' + hx + '" cy="' + (hy + 5) + '" rx="5" ry="3.4" fill="#7EC4F0"/><circle cx="' + (hx - 2.5) + '" cy="' + (hy - 2) + '" r=".9" fill="#2B6CB0" stroke="none"/><circle cx="' + (hx + 2.5) + '" cy="' + (hy - 2) + '" r=".9" fill="#2B6CB0" stroke="none"/></g>';
    s += '<path d="M' + (x + 10) + ' ' + (hy - 2) + ' q2 -4 6 -2 q2 -3 6 0 q3 0 2 3 z" fill="none" stroke="#4FB3E8" stroke-width="1.5"/>';
  } else {
    for (var xx = x + 7; xx < x + w - 2; xx += 7) s += '<rect x="' + xx + '" y="' + (y + 2) + '" width="1.6" height="' + (h - 2) + '" fill="' + c.stripe + '" opacity=".75"/>';
    s += '<path d="M' + (x + w / 2 - 13) + ' ' + y + ' L' + (x + w / 2) + ' ' + (y + 11) + ' L' + (x + w / 2 + 13) + ' ' + y + '" fill="none" stroke="' + c.trim + '" stroke-width="4" stroke-linejoin="round"/>';
    s += '<path d="M' + (x + w / 2 - 13) + ' ' + (y - 1) + ' L' + (x + w / 2) + ' ' + (y + 9) + ' L' + (x + w / 2 + 13) + ' ' + (y - 1) + '" fill="none" stroke="#1D2A44" stroke-width="1.5"/>';
    s += '<rect x="' + (x + 8) + '" y="' + (y + h * 0.42) + '" width="' + (w - 16) + '" height="5" rx="2" fill="#1D2A44" opacity=".85"/>';
  }
  return s;
}
function armSVG(name, c, x1, y1, x2, y2, hand) {
  var bon = name === "Bon", sleeve = bon ? c.shirt : c.shirt;
  var s = '<path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" stroke="' + sleeve + '" stroke-width="' + (bon ? 15 : 13) + '" stroke-linecap="round"/>';
  if (!bon) { var mx = x1 + (x2 - x1) * 0.45, my = y1 + (y2 - y1) * 0.45; s += '<circle cx="' + mx + '" cy="' + my + '" r="6.8" fill="' + c.trim + '"/>'; }
  if (hand === "v") {
    s += '<g transform="translate(' + x2 + ' ' + y2 + ')"><rect x="-6" y="-24" width="5.5" height="17" rx="2.7" fill="' + c.skin + '" transform="rotate(-12)"/><rect x="1" y="-24" width="5.5" height="17" rx="2.7" fill="' + c.skin + '" transform="rotate(10)"/><circle r="8.5" fill="' + c.skin + '"/></g>';
  } else s += '<circle cx="' + x2 + '" cy="' + y2 + '" r="' + (bon ? 9 : 8) + '" fill="' + c.skin + '"/>';
  return s;
}
function hairSVG(name, cx, cy, r) {
  if (name === "Bon") {
    /* tóc tơ cắt sát */
    return '<path d="M' + (cx - r * 0.93) + ' ' + (cy - r * 0.2) + ' Q' + (cx - r * 0.95) + ' ' + (cy - r * 1.02) + ' ' + cx + ' ' + (cy - r * 1.02) + ' Q' + (cx + r * 0.95) + ' ' + (cy - r * 1.02) + ' ' + (cx + r * 0.93) + ' ' + (cy - r * 0.2) + ' Q' + (cx + r * 0.75) + ' ' + (cy - r * 0.62) + ' ' + cx + ' ' + (cy - r * 0.66) + ' Q' + (cx - r * 0.75) + ' ' + (cy - r * 0.62) + ' ' + (cx - r * 0.93) + ' ' + (cy - r * 0.2) + ' Z" fill="#4A372B" opacity=".42"/>' +
      '<path d="M' + (cx - 6) + ' ' + (cy - r * 0.97) + ' q4 -6 9 -2" fill="none" stroke="#4A372B" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>';
  }
  /* tóc đen, mái ngang hơi lởm chởm */
  var t = cy - r * 1.04, f = cy - r * 0.38, s = '<path d="M' + (cx - r * 1.0) + ' ' + (cy - r * 0.05) + ' Q' + (cx - r * 1.08) + ' ' + t + ' ' + cx + ' ' + t + ' Q' + (cx + r * 1.08) + ' ' + t + ' ' + (cx + r * 1.0) + ' ' + (cy - r * 0.05) + ' L' + (cx + r * 0.88) + ' ' + (cy - r * 0.2) + ' L' + (cx + r * 0.8) + ' ' + (f + 4);
  var steps = 9;
  for (var i = 0; i <= steps; i++) { var x = cx + r * 0.8 - (i * r * 1.6) / steps, y = f + (i % 2 ? 6 : -1); s += ' L' + x.toFixed(1) + ' ' + y.toFixed(1); }
  s += ' L' + (cx - r * 0.88) + ' ' + (cy - r * 0.2) + ' Z" fill="#1C1A1F"/>';
  s += '<path d="M' + (cx - r * 0.5) + ' ' + (t + 8) + ' Q' + cx + ' ' + (t + 2) + ' ' + (cx + r * 0.35) + ' ' + (t + 9) + '" fill="none" stroke="#3A3842" stroke-width="3" stroke-linecap="round"/>';
  return s;
}
function faceSVG(name, mood, cx, cy, r, c) {
  var bon = name === "Bon", s = "", ex = r * 0.38, ey = cy + r * 0.08, er = bon ? r * 0.16 : r * 0.13;
  /* lông mày */
  if (!bon) s += '<path d="M' + (cx - ex - er) + ' ' + (ey - er * 1.9) + ' q' + er + ' ' + (-er * 0.6) + ' ' + (er * 2) + ' 0 M' + (cx + ex - er) + ' ' + (ey - er * 1.9) + ' q' + er + ' ' + (-er * 0.6) + ' ' + (er * 2) + ' 0" fill="none" stroke="#1C1A1F" stroke-width="3" stroke-linecap="round"/>';
  else s += '<path d="M' + (cx - ex - er) + ' ' + (ey - er * 1.8) + ' q' + er + ' ' + (-er * 0.5) + ' ' + (er * 2) + ' 0 M' + (cx + ex - er) + ' ' + (ey - er * 1.8) + ' q' + er + ' ' + (-er * 0.5) + ' ' + (er * 2) + ' 0" fill="none" stroke="#8A6A55" stroke-width="2" stroke-linecap="round" opacity=".6"/>';
  if (mood === "cheer" || mood === "oops") {
    var d = mood === "cheer" ? -1 : 1;
    s += '<path d="M' + (cx - ex - er) + ' ' + ey + ' q' + er + ' ' + (d * er * 1.3) + ' ' + (er * 2) + ' 0 M' + (cx + ex - er) + ' ' + ey + ' q' + er + ' ' + (d * er * 1.3) + ' ' + (er * 2) + ' 0" fill="none" stroke="' + c.ink + '" stroke-width="4" stroke-linecap="round"/>';
  } else {
    var dx = mood === "think" ? er * 0.35 : 0, dy = mood === "think" ? -er * 0.35 : 0;
    [cx - ex, cx + ex].forEach(function (x) {
      s += '<ellipse cx="' + x + '" cy="' + ey + '" rx="' + er + '" ry="' + (er * 1.12) + '" fill="' + c.ink + '"/>';
      s += '<circle cx="' + (x + er * 0.35 + dx) + '" cy="' + (ey - er * 0.4 + dy) + '" r="' + (er * 0.38) + '" fill="#fff"/><circle cx="' + (x - er * 0.35 + dx) + '" cy="' + (ey + er * 0.35 + dy) + '" r="' + (er * 0.17) + '" fill="#fff"/>';
      if (mood === "happy") s += '<path d="M' + (x - er * 1.3) + ' ' + (ey + er * 1.25) + ' Q' + x + ' ' + (ey + er * 0.45) + ' ' + (x + er * 1.3) + ' ' + (ey + er * 1.25) + ' L' + (x + er * 1.3) + ' ' + (ey + er * 1.6) + ' L' + (x - er * 1.3) + ' ' + (ey + er * 1.6) + ' Z" fill="' + c.skin + '"/>';
    });
  }
  /* má hồng */
  s += '<ellipse cx="' + (cx - r * 0.62) + '" cy="' + (ey + r * 0.3) + '" rx="' + (r * 0.17) + '" ry="' + (r * 0.1) + '" fill="#FF8FA3" opacity="' + (bon ? .7 : .45) + '"/><ellipse cx="' + (cx + r * 0.62) + '" cy="' + (ey + r * 0.3) + '" rx="' + (r * 0.17) + '" ry="' + (r * 0.1) + '" fill="#FF8FA3" opacity="' + (bon ? .7 : .45) + '"/>';
  /* mũi */
  s += '<ellipse cx="' + cx + '" cy="' + (ey + r * 0.24) + '" rx="' + (r * 0.07) + '" ry="' + (r * 0.05) + '" fill="' + c.skinD + '" opacity=".8"/>';
  /* miệng */
  var my = ey + r * 0.42, mw = bon ? r * 0.34 : r * 0.3;
  if (mood === "wow") s += '<ellipse cx="' + cx + '" cy="' + (my + 4) + '" rx="' + (r * 0.11) + '" ry="' + (r * 0.14) + '" fill="#7A2B2E"/>';
  else if (mood === "oops") s += '<path d="M' + (cx - mw * 0.6) + ' ' + (my + 6) + ' Q' + cx + ' ' + (my - 2) + ' ' + (cx + mw * 0.6) + ' ' + (my + 6) + '" fill="none" stroke="#7A2B2E" stroke-width="3.5" stroke-linecap="round"/>';
  else if (mood === "think") s += '<path d="M' + (cx - mw * 0.4) + ' ' + (my + 4) + ' Q' + (cx + mw * 0.2) + ' ' + (my + 7) + ' ' + (cx + mw * 0.6) + ' ' + (my + 1) + '" fill="none" stroke="#7A2B2E" stroke-width="3.5" stroke-linecap="round"/>';
  else if (bon) {
    s += '<path d="M' + (cx - mw) + ' ' + my + ' Q' + cx + ' ' + (my + mw * 1.5) + ' ' + (cx + mw) + ' ' + my + ' Q' + cx + ' ' + (my + mw * 0.25) + ' ' + (cx - mw) + ' ' + my + ' Z" fill="#7A2B2E"/>';
    s += '<ellipse cx="' + cx + '" cy="' + (my + mw * 0.36) + '" rx="' + (mw * 0.42) + '" ry="' + (mw * 0.16) + '" fill="#FF7E8C"/>';
    s += '<rect x="' + (cx - 5.5) + '" y="' + (my + mw * 0.5) + '" width="4.6" height="4.2" rx="1.2" fill="#fff"/><rect x="' + (cx + 0.9) + '" y="' + (my + mw * 0.5) + '" width="4.6" height="4.2" rx="1.2" fill="#fff"/>';
  } else {
    s += '<path d="M' + (cx - mw) + ' ' + (my - 1) + ' Q' + cx + ' ' + (my + mw * 1.05) + ' ' + (cx + mw) + ' ' + (my - 1) + ' Z" fill="#7A2B2E"/>';
    s += '<path d="M' + (cx - mw * 0.86) + ' ' + my + ' L' + (cx + mw * 0.86) + ' ' + my + ' L' + (cx + mw * 0.7) + ' ' + (my + 5) + ' L' + (cx - mw * 0.7) + ' ' + (my + 5) + ' Z" fill="#fff"/>';
  }
  return s;
}
function buddySVG(name, mood) {
  mood = mood || "happy";
  var bon = name === "Bon", c = chibiParts(name), cx = 70, cy = bon ? 60 : 58, r = bon ? 50 : 47;
  var s = '<svg class="buddy" viewBox="0 0 140 150" aria-hidden="true"><ellipse cx="70" cy="147" rx="36" ry="3.5" fill="#000" opacity=".10"/>';
  /* tay */
  if (mood === "cheer") s += armSVG(name, c, 46, 116, 24, 92) + armSVG(name, c, 94, 116, 116, 92, bon ? null : "v");
  else if (mood === "think") s += armSVG(name, c, 46, 118, 38, 140) + armSVG(name, c, 94, 116, 96, 100);
  else s += armSVG(name, c, 46, 118, 36, 142) + '<g class="wave">' + armSVG(name, c, 94, 114, 118, 96, bon ? null : "v") + "</g>";
  /* thân */
  s += shirtSVG(name, 40, 104, 60, 46, c);
  /* tai + đầu */
  s += '<circle cx="' + (cx - r) + '" cy="' + (cy + 6) + '" r="' + (r * 0.19) + '" fill="' + c.skin + '"/><circle cx="' + (cx + r) + '" cy="' + (cy + 6) + '" r="' + (r * 0.19) + '" fill="' + c.skin + '"/>';
  s += '<circle cx="' + (cx - r) + '" cy="' + (cy + 6) + '" r="' + (r * 0.09) + '" fill="' + c.skinD + '" opacity=".6"/><circle cx="' + (cx + r) + '" cy="' + (cy + 6) + '" r="' + (r * 0.09) + '" fill="' + c.skinD + '" opacity=".6"/>';
  s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 0.96) + '" fill="' + c.skin + '"/>';
  s += hairSVG(name, cx, cy, r) + faceSVG(name, mood, cx, cy, r, c);
  return s + "</svg>";
}

/* Hình toàn thân để chơi "Chạm cơ thể". Mỗi bộ phận có data-part */
function bodySVG(name) {
  var bon = name === "Bon", c = chibiParts(name), cx = 120, cy = 112, r = 86;
  var s = '<svg class="bodysvg" viewBox="0 0 240 380" role="img" aria-label="Hình bạn ' + name + '">';
  /* chân + bàn chân */
  s += '<rect x="96" y="290" width="20" height="44" rx="9" fill="' + (bon ? c.skin : "#1D2A44") + '"/><rect x="124" y="290" width="20" height="44" rx="9" fill="' + (bon ? c.skin : "#1D2A44") + '"/>';
  if (bon) s += '<path d="M84 282 Q120 300 156 282 L158 302 Q120 318 82 302 Z" fill="#F4F4F4"/>';
  s += '<g class="bp" data-part="foot"><ellipse cx="102" cy="340" rx="22" ry="12" fill="' + (bon ? c.skin : "#E2463B") + '" stroke="' + (bon ? c.skinD : "none") + '" stroke-width="2"/><ellipse cx="138" cy="340" rx="22" ry="12" fill="' + (bon ? c.skin : "#E2463B") + '" stroke="' + (bon ? c.skinD : "none") + '" stroke-width="2"/><rect x="70" y="322" width="100" height="36" fill="transparent"/></g>';
  /* tay */
  s += '<path d="M86 214 L52 262" stroke="' + c.shirt + '" stroke-width="22" stroke-linecap="round"/><path d="M154 214 L188 262" stroke="' + c.shirt + '" stroke-width="22" stroke-linecap="round"/>';
  if (!bon) s += '<circle cx="68" cy="240" r="11" fill="' + c.trim + '"/><circle cx="172" cy="240" r="11" fill="' + c.trim + '"/>';
  s += '<g class="bp" data-part="hand"><circle cx="48" cy="270" r="15" fill="' + c.skin + '"/><circle cx="192" cy="270" r="15" fill="' + c.skin + '"/><circle cx="48" cy="270" r="24" fill="transparent"/><circle cx="192" cy="270" r="24" fill="transparent"/></g>';
  /* thân */
  s += shirtSVG(name, 78, 196, 84, 96, c);
  /* tai */
  s += '<g class="bp" data-part="ear"><circle cx="' + (cx - r) + '" cy="' + (cy + 10) + '" r="17" fill="' + c.skin + '"/><circle cx="' + (cx + r) + '" cy="' + (cy + 10) + '" r="17" fill="' + c.skin + '"/><circle cx="' + (cx - r) + '" cy="' + (cy + 10) + '" r="8" fill="' + c.skinD + '" opacity=".5"/><circle cx="' + (cx + r) + '" cy="' + (cy + 10) + '" r="8" fill="' + c.skinD + '" opacity=".5"/></g>';
  /* mặt */
  s += '<g class="bp" data-part="face"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 0.96) + '" fill="' + c.skin + '"/></g>';
  s += '<g class="bp" data-part="hair">' + hairSVG(name, cx, cy, r) + (bon ? '<path d="M' + (cx - r * 0.8) + ' ' + (cy - r * 0.45) + ' Q' + cx + ' ' + (cy - r * 1.15) + ' ' + (cx + r * 0.8) + ' ' + (cy - r * 0.45) + '" fill="transparent" stroke="transparent" stroke-width="22"/>' : "") + "</g>";
  /* mắt, mũi, miệng tách riêng để chạm */
  var ex = r * 0.38, ey = cy + r * 0.08, er = bon ? r * 0.16 : r * 0.13, f = faceSVG(name, "happy", cx, cy, r, c);
  s += '<g class="bp" data-part="eye"><ellipse cx="' + (cx - ex) + '" cy="' + ey + '" rx="' + (er * 1.6) + '" ry="' + (er * 1.6) + '" fill="transparent"/><ellipse cx="' + (cx + ex) + '" cy="' + ey + '" rx="' + (er * 1.6) + '" ry="' + (er * 1.6) + '" fill="transparent"/></g>';
  s += '<g pointer-events="none">' + f + "</g>";
  s += '<g class="bp" data-part="eye"><ellipse cx="' + (cx - ex) + '" cy="' + ey + '" rx="' + (er * 1.5) + '" ry="' + (er * 1.5) + '" fill="transparent"/><ellipse cx="' + (cx + ex) + '" cy="' + ey + '" rx="' + (er * 1.5) + '" ry="' + (er * 1.5) + '" fill="transparent"/></g>';
  s += '<g class="bp" data-part="nose"><circle cx="' + cx + '" cy="' + (ey + r * 0.24) + '" r="12" fill="transparent"/></g>';
  s += '<g class="bp" data-part="mouth"><rect x="' + (cx - r * 0.36) + '" y="' + (ey + r * 0.34) + '" width="' + (r * 0.72) + '" height="' + (r * 0.4) + '" rx="10" fill="transparent"/></g>';
  return s + "</svg>";
}

/* Hình đồ vật không có emoji tốt */
var ICONS = {
  desk: '<svg viewBox="0 0 64 64"><rect x="6" y="20" width="52" height="8" rx="2" fill="#B5793F"/><rect x="10" y="28" width="6" height="28" fill="#8D5A2B"/><rect x="48" y="28" width="6" height="28" fill="#8D5A2B"/><rect x="30" y="28" width="18" height="14" rx="2" fill="#A86C35"/><circle cx="39" cy="35" r="2" fill="#5A3417"/><rect x="18" y="12" width="12" height="8" rx="1" fill="#E53935"/><rect x="33" y="14" width="10" height="6" rx="1" fill="#1E88E5"/></svg>',
  table: '<svg viewBox="0 0 64 64"><ellipse cx="32" cy="22" rx="28" ry="8" fill="#C98B4C"/><rect x="4" y="22" width="56" height="5" fill="#A86C35"/><rect x="12" y="26" width="6" height="30" rx="2" fill="#8D5A2B"/><rect x="46" y="26" width="6" height="30" rx="2" fill="#8D5A2B"/></svg>',
  top: '<svg viewBox="0 0 64 64"><rect x="29" y="4" width="6" height="14" rx="3" fill="#8D5A2B"/><path d="M8 24 Q32 12 56 24 L34 58 Q32 62 30 58 Z" fill="#E53935"/><path d="M8 24 Q32 12 56 24 Q32 34 8 24 Z" fill="#FDD835"/><path d="M14 34 Q32 44 50 34" fill="none" stroke="#1E88E5" stroke-width="4"/></svg>',
  rubber: '<svg viewBox="0 0 64 64"><g transform="rotate(-20 32 32)"><rect x="8" y="22" width="48" height="22" rx="5" fill="#F06292"/><rect x="8" y="22" width="20" height="22" rx="5" fill="#4FC3F7"/><rect x="24" y="22" width="4" height="22" fill="#4FC3F7"/></g></svg>',
  pencilcase: '<svg viewBox="0 0 64 64"><rect x="6" y="22" width="52" height="28" rx="12" fill="#7E57C2"/><path d="M12 30 L52 30" stroke="#FFD54F" stroke-width="3" stroke-dasharray="4 3"/><circle cx="52" cy="30" r="4" fill="#FFD54F"/><rect x="14" y="10" width="6" height="18" rx="2" fill="#FDD835" transform="rotate(-12 17 19)"/><rect x="24" y="8" width="6" height="18" rx="2" fill="#E53935" transform="rotate(6 27 17)"/></svg>'
};

/* Vẽ hình minh họa: emoji | col:#hex | num:n | svg:key */
function pic(e, cls) {
  e = String(e == null ? "" : e);
  cls = cls ? " " + cls : "";
  if (e.indexOf("col:") === 0) {
    var c = e.slice(4);
    return '<span class="pic pic-col' + cls + '"><svg viewBox="0 0 64 64"><path d="M32 6 C48 6 58 16 58 30 C58 40 50 44 44 42 C38 40 36 46 40 52 C43 57 38 60 32 60 C16 60 6 46 6 32 C6 16 18 6 32 6 Z" fill="' + c + '" stroke="#0002" stroke-width="2"/><circle cx="20" cy="24" r="4" fill="#fff" opacity=".5"/></svg></span>';
  }
  if (e.indexOf("num:") === 0) {
    var n = +e.slice(4), dots = "";
    for (var i = 0; i < n; i++) dots += '<i></i>';
    return '<span class="pic pic-num' + cls + '"><b>' + n + '</b><span class="dots">' + dots + '</span></span>';
  }
  if (e.indexOf("svg:") === 0) return '<span class="pic pic-svg' + cls + '">' + (ICONS[e.slice(4)] || "") + '</span>';
  var many = Array.from ? Array.from(e).length > 3 : e.length > 6;
  return '<span class="pic pic-emo' + (many ? ' many' : '') + cls + '">' + e + '</span>';
}

/* Hình dán thưởng (sticker) */
var STICKERS = ["🦁", "🐼", "🦊", "🐸", "🐧", "🦄", "🐙", "🦖", "🐳", "🦋", "🐢", "🦉", "🐨", "🐯", "🐰", "🐻", "🦒", "🐬", "🦜", "🐝"];
