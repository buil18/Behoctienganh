/* =========================================================
   HÌNH VẼ: Bon (Lớp 1), Bi (Lớp 3), hình đồ vật không có emoji
   ========================================================= */
"use strict";

/* mood: happy | wow | oops | cheer | think */
function buddySVG(name, mood) {
  mood = mood || "happy";
  var bon = name === "Bon";
  var skin = "#FFD9B8", skinD = "#F2B48C", ink = "#3A2416";
  var shirt = bon ? "#FF8A3D" : "#3D7BFF", shirtD = bon ? "#E56F22" : "#2A5FD6";
  var s = '<svg class="buddy" viewBox="0 0 140 150" aria-hidden="true">';
  s += '<ellipse cx="70" cy="146" rx="40" ry="4" fill="#000" opacity=".10"/>';
  /* arms behind body */
  var armL, armR;
  if (mood === "cheer") {
    armL = '<path d="M38 104 L18 66" stroke="' + shirt + '" stroke-width="14" stroke-linecap="round"/><circle cx="16" cy="62" r="8" fill="' + skin + '"/>';
    armR = '<path d="M102 104 L122 66" stroke="' + shirt + '" stroke-width="14" stroke-linecap="round"/><circle cx="124" cy="62" r="8" fill="' + skin + '"/>';
  } else if (mood === "think") {
    armL = '<path d="M38 108 L28 132" stroke="' + shirt + '" stroke-width="14" stroke-linecap="round"/><circle cx="27" cy="136" r="8" fill="' + skin + '"/>';
    armR = '<path d="M102 108 L96 90" stroke="' + shirt + '" stroke-width="14" stroke-linecap="round"/><circle cx="92" cy="84" r="8" fill="' + skin + '"/>';
  } else {
    armL = '<path d="M38 108 L26 132" stroke="' + shirt + '" stroke-width="14" stroke-linecap="round"/><circle cx="25" cy="136" r="8" fill="' + skin + '"/>';
    armR = '<g class="wave"><path d="M102 104 L124 80" stroke="' + shirt + '" stroke-width="14" stroke-linecap="round"/><circle cx="127" cy="75" r="9" fill="' + skin + '"/></g>';
  }
  s += armL + armR;
  /* body */
  s += '<path d="M34 150 L36 108 Q38 96 52 94 L88 94 Q102 96 104 108 L106 150 Z" fill="' + shirt + '"/>';
  s += '<path d="M58 94 Q70 104 82 94" fill="none" stroke="' + shirtD + '" stroke-width="3"/>';
  s += '<circle cx="70" cy="124" r="13" fill="#fff" opacity=".95"/><text x="70" y="131" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="19" fill="' + shirt + '">' + (bon ? "1" : "3") + '</text>';
  if (!bon) s += '<path d="M44 96 L48 150 M96 96 L92 150" stroke="#FFC233" stroke-width="5"/>';
  /* ears + head */
  s += '<circle cx="28" cy="62" r="9" fill="' + skin + '" stroke="' + skinD + '" stroke-width="2"/><circle cx="112" cy="62" r="9" fill="' + skin + '" stroke="' + skinD + '" stroke-width="2"/>';
  s += '<circle cx="70" cy="58" r="42" fill="' + skin + '"/>';
  /* hair */
  if (bon) {
    s += '<path d="M30 52 Q30 18 70 16 Q110 18 110 52 Q100 34 84 32 Q78 40 64 34 Q50 40 42 34 Q34 40 30 52 Z" fill="#5A3417"/>';
    s += '<path d="M70 17 Q62 2 72 2 Q82 4 76 12" fill="none" stroke="#5A3417" stroke-width="5" stroke-linecap="round"/>';
  } else {
    s += '<path d="M28 56 L26 30 L38 38 L40 16 L52 30 L60 8 L70 26 L82 8 L88 30 L100 16 L102 38 L114 30 L112 56 Q104 36 70 34 Q36 36 28 56 Z" fill="#1F1F2E"/>';
  }
  /* eyes */
  if (mood === "oops") {
    s += '<path d="M44 60 Q52 54 60 60 M80 60 Q88 54 96 60" fill="none" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/>';
  } else if (mood === "cheer") {
    s += '<path d="M44 62 Q52 52 60 62 M80 62 Q88 52 96 62" fill="none" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/>';
  } else {
    var py = mood === "think" ? 55 : 60, px = mood === "think" ? 3 : 0;
    s += '<ellipse cx="52" cy="60" rx="9" ry="10" fill="#fff"/><ellipse cx="88" cy="60" rx="9" ry="10" fill="#fff"/>';
    s += '<circle cx="' + (53 + px) + '" cy="' + (py + 1) + '" r="5.5" fill="' + ink + '"/><circle cx="' + (89 + px) + '" cy="' + (py + 1) + '" r="5.5" fill="' + ink + '"/>';
    s += '<circle cx="' + (55 + px) + '" cy="' + (py - 1) + '" r="2" fill="#fff"/><circle cx="' + (91 + px) + '" cy="' + (py - 1) + '" r="2" fill="#fff"/>';
  }
  if (!bon) {
    s += '<circle cx="52" cy="60" r="13" fill="none" stroke="#1F1F2E" stroke-width="3"/><circle cx="88" cy="60" r="13" fill="none" stroke="#1F1F2E" stroke-width="3"/><path d="M65 60 L75 60" stroke="#1F1F2E" stroke-width="3"/>';
    s += '<circle cx="40" cy="76" r="1.6" fill="#C98055"/><circle cx="45" cy="79" r="1.6" fill="#C98055"/><circle cx="95" cy="79" r="1.6" fill="#C98055"/><circle cx="100" cy="76" r="1.6" fill="#C98055"/>';
  }
  /* cheeks */
  s += '<ellipse cx="38" cy="74" rx="7" ry="4.5" fill="#FF8FA3" opacity=".55"/><ellipse cx="102" cy="74" rx="7" ry="4.5" fill="#FF8FA3" opacity=".55"/>';
  /* nose */
  s += '<path d="M68 68 Q70 72 73 68" fill="none" stroke="' + skinD + '" stroke-width="3" stroke-linecap="round"/>';
  /* mouth */
  if (mood === "wow") s += '<ellipse cx="70" cy="84" rx="7" ry="9" fill="' + ink + '"/><ellipse cx="70" cy="88" rx="4" ry="3" fill="#FF6B81"/>';
  else if (mood === "oops") s += '<path d="M58 86 Q70 80 82 86" fill="none" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/>';
  else if (mood === "think") s += '<path d="M60 84 L80 82" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/>';
  else {
    s += '<path d="M54 78 Q70 98 86 78 Z" fill="' + ink + '"/><path d="M60 88 Q70 94 80 88 Q70 84 60 88 Z" fill="#FF6B81"/>';
    if (bon) s += '<rect x="63" y="78" width="6" height="5" rx="1" fill="#fff"/><rect x="71" y="78" width="6" height="5" rx="1" fill="#fff"/>';
    else s += '<path d="M57 79 L83 79 L81 83 L59 83 Z" fill="#fff"/>';
  }
  return s + '</svg>';
}

/* Hình toàn thân để chơi "Chạm vào cơ thể". Mỗi bộ phận có data-part */
function bodySVG(name) {
  var bon = name === "Bon", skin = "#FFD9B8", shirt = bon ? "#FF8A3D" : "#3D7BFF", ink = "#3A2416";
  var s = '<svg class="bodysvg" viewBox="0 0 240 360" role="img" aria-label="Hình bạn ' + name + '">';
  /* legs + feet */
  s += '<rect x="88" y="236" width="24" height="80" rx="10" fill="#3B4A6B"/><rect x="128" y="236" width="24" height="80" rx="10" fill="#3B4A6B"/>';
  s += '<g class="bp" data-part="foot"><ellipse cx="94" cy="326" rx="26" ry="14" fill="#E2463B"/><ellipse cx="146" cy="326" rx="26" ry="14" fill="#E2463B"/><rect x="60" y="306" width="120" height="40" fill="transparent"/></g>';
  /* arms + hands */
  s += '<path d="M74 168 L42 226" stroke="' + shirt + '" stroke-width="22" stroke-linecap="round"/><path d="M166 168 L198 226" stroke="' + shirt + '" stroke-width="22" stroke-linecap="round"/>';
  s += '<g class="bp" data-part="hand"><circle cx="38" cy="236" r="16" fill="' + skin + '"/><circle cx="202" cy="236" r="16" fill="' + skin + '"/><circle cx="38" cy="236" r="24" fill="transparent"/><circle cx="202" cy="236" r="24" fill="transparent"/></g>';
  /* body */
  s += '<path d="M70 250 L72 172 Q74 152 96 150 L144 150 Q166 152 168 172 L170 250 Z" fill="' + shirt + '"/>';
  s += '<circle cx="120" cy="200" r="16" fill="#fff"/><text x="120" y="208" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="22" fill="' + shirt + '">' + (bon ? 1 : 3) + '</text>';
  /* ears */
  s += '<g class="bp" data-part="ear"><circle cx="62" cy="94" r="13" fill="' + skin + '" stroke="#F2B48C" stroke-width="2"/><circle cx="178" cy="94" r="13" fill="' + skin + '" stroke="#F2B48C" stroke-width="2"/></g>';
  /* face */
  s += '<g class="bp" data-part="face"><circle cx="120" cy="90" r="58" fill="' + skin + '"/></g>';
  /* hair */
  s += '<g class="bp" data-part="hair">' + (bon
    ? '<path d="M64 80 Q64 30 120 28 Q176 30 176 80 Q162 56 140 54 Q132 64 114 56 Q96 64 84 56 Q72 64 64 80 Z" fill="#5A3417"/><path d="M120 30 Q110 10 124 10 Q136 12 128 24" fill="none" stroke="#5A3417" stroke-width="7" stroke-linecap="round"/>'
    : '<path d="M62 86 L60 50 L76 60 L78 30 L94 50 L106 20 L120 44 L134 20 L146 50 L162 30 L164 60 L180 50 L178 86 Q166 58 120 56 Q74 58 62 86 Z" fill="#1F1F2E"/>') + '</g>';
  /* eyes */
  s += '<g class="bp" data-part="eye"><ellipse cx="98" cy="92" rx="11" ry="12" fill="#fff"/><ellipse cx="142" cy="92" rx="11" ry="12" fill="#fff"/><circle cx="99" cy="93" r="6.5" fill="' + ink + '"/><circle cx="143" cy="93" r="6.5" fill="' + ink + '"/><circle cx="101" cy="90" r="2.4" fill="#fff"/><circle cx="145" cy="90" r="2.4" fill="#fff"/>' + (bon ? '' : '<circle cx="98" cy="92" r="16" fill="none" stroke="#1F1F2E" stroke-width="3.5"/><circle cx="142" cy="92" r="16" fill="none" stroke="#1F1F2E" stroke-width="3.5"/><path d="M114 92 L126 92" stroke="#1F1F2E" stroke-width="3.5"/>') + '</g>';
  /* nose */
  s += '<g class="bp" data-part="nose"><ellipse cx="120" cy="108" rx="7" ry="6" fill="#F2B48C"/><circle cx="120" cy="108" r="12" fill="transparent"/></g>';
  /* mouth */
  s += '<g class="bp" data-part="mouth"><path d="M100 122 Q120 146 140 122 Z" fill="' + ink + '"/><path d="M108 133 Q120 140 132 133 Q120 128 108 133 Z" fill="#FF6B81"/><rect x="98" y="118" width="44" height="26" fill="transparent"/></g>';
  s += '<ellipse cx="80" cy="112" rx="9" ry="5" fill="#FF8FA3" opacity=".5" pointer-events="none"/><ellipse cx="160" cy="112" rx="9" ry="5" fill="#FF8FA3" opacity=".5" pointer-events="none"/>';
  return s + '</svg>';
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
