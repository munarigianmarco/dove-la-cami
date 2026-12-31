// Tutti i personaggi e gli oggetti delle scene, disegnati con il codice.
// Ogni funzione disegna con i piedi in (0,0) e usa un generatore casuale "r" ripetibile.
const INK = '#2a2033';
const caso = seme => () => { seme |= 0; seme = seme + 0x6D2B79F5 | 0; let t = Math.imul(seme ^ seme >>> 15, 1 | seme); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const uno = (r, a) => a[Math.floor(r() * a.length)];
const tra = (r, a, b) => a + r() * (b - a);

const PELLE = ['#f6cfae', '#eab98f', '#d79a6b', '#a86d45', '#7a4a30'];
const CAPELLI = ['#2b211f', '#5a3522', '#8c5a2e', '#d9a94a', '#c4562c', '#b9b3b0', '#1d1a22'];
const VIVI = ['#e2483d', '#f2a51f', '#f7d038', '#3f9c5a', '#2f86c9', '#6a53b5', '#e87aa8', '#f4f0e6', '#29a39a', '#2e2a38', '#25222e'];

function forma(c, f, d, s = 2.4) { c.beginPath(); d(c); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.lineWidth = s; c.strokeStyle = INK; c.lineJoin = c.lineCap = 'round'; c.stroke(); } }
const ov = (c, x, y, a, b, f, s) => forma(c, f, c => c.ellipse(x, y, a, b, 0, 0, 7), s);
const ret = (c, x, y, w, h, q, f, s) => forma(c, f, c => c.roundRect(x, y, w, h, q), s);
const pol = (c, p, f, s) => forma(c, f, c => { p.forEach((v, i) => i ? c.lineTo(...v) : c.moveTo(...v)); c.closePath(); }, s);
// linea colorata con il suo bordo scuro (braccia, gambe, pali...)
function filo(c, p, w, f, bordo = 2.4) {
  c.lineJoin = c.lineCap = 'round';
  const tratto = (l, col) => { c.beginPath(); p.forEach((v, i) => i ? c.lineTo(...v) : c.moveTo(...v)); c.lineWidth = l; c.strokeStyle = col; c.stroke(); };
  if (bordo) tratto(w + bordo * 2, INK);
  tratto(w, f);
}
const ombra = (c, w) => { c.fillStyle = 'rgba(40,20,50,.2)'; c.beginPath(); c.ellipse(3, 0, w, w * .22, 0, 0, 7); c.fill(); };
const punto = (c, x, y, q, f = INK) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, q, 0, 7); c.fill(); };

/* ---------- persone ---------- */
function testa(c, r, x, y, pelle, copri) {
  const cap = uno(r, CAPELLI), tipo = Math.floor(r() * 5), g = r() < .5 ? -2 : 2;
  if (tipo === 1) ret(c, x - 14, y - 10, 28, 30, 11, cap);
  if (tipo === 2) ov(c, x + 11, y - 13, 7, 7, cap);
  ov(c, x, y, 12, 13, pelle);
  if (tipo !== 4) forma(c, cap, c => { c.arc(x, y - 1, 13, Math.PI * 1.02, Math.PI * 1.98); c.quadraticCurveTo(x + 2, y - 9, x - 13, y - 2); });
  punto(c, x - 4 + g, y + 1, 1.6); punto(c, x + 5 + g, y + 1, 1.6);
  if (tipo === 4 && r() < .7) forma(c, cap, c => { c.moveTo(x - 11, y + 3); c.quadraticCurveTo(x, y + 22, x + 11, y + 3); c.quadraticCurveTo(x, y + 9, x - 11, y + 3); });
  else forma(c, null, c => c.arc(x + g, y + 4, 4, .3, 2.8), 1.7);
  if (r() < .5) { punto(c, x - 7, y + 5, 2.6, 'rgba(230,90,90,.35)'); punto(c, x + 8, y + 5, 2.6, 'rgba(230,90,90,.35)'); }
  if (copri) copri(c, r, x, y);
}
const occhiali = (c, x, y) => { ret(c, x - 9, y - 3, 8, 6, 2, '#1c1826', 1.5); ret(c, x + 2, y - 3, 8, 6, 2, '#1c1826', 1.5); };
const cupola = (c, x, y, q, f) => forma(c, f, c => { c.arc(x, y, q, Math.PI, 0); c.closePath(); });
const cappelli = {
  paglia(c, r, x, y) { ov(c, x, y - 7, 20, 5, '#edcb74'); cupola(c, x, y - 8, 10, '#edcb74'); if (r() < .5) occhiali(c, x, y); },
  berretto(c, r, x, y) { const f = uno(r, VIVI); cupola(c, x, y - 4, 13, f); ret(c, x + 3, y - 7, 18, 5, 2, f); },
  lana(c, r, x, y) { cupola(c, x, y - 4, 13.5, uno(r, VIVI)); ret(c, x - 14, y - 8, 28, 7, 3, '#fff6e6'); ov(c, x, y - 20, 5, 5, '#fff6e6'); },
  festa(c, r, x, y) { pol(c, [[x - 10, y - 9], [x + 10, y - 9], [x + 1, y - 34]], uno(r, ['#e2483d', '#f7d038', '#2f86c9', '#e87aa8', '#3f9c5a'])); ov(c, x + 1, y - 35, 4, 4, '#fff'); },
  cilindro(c, r, x, y) { ret(c, x - 10, y - 32, 20, 22, 2, '#25222e'); ret(c, x - 17, y - 12, 34, 5, 2, '#25222e'); c.fillStyle = '#e2483d'; c.fillRect(x - 9, y - 17, 18, 4); },
  occhiali(c, r, x, y) { occhiali(c, x, y); },
};
const COPRI = { mare: ['paglia', 'occhiali', 'berretto'], citta: ['berretto', 'paglia', 'occhiali'], inverno: ['festa', 'lana', 'festa', 'cilindro'] };
const BRACCIA = [[[14, -64], [25, -50], [20, -34]], [[14, -64], [28, -72], [26, -92]], [[14, -64], [27, -54], [14, -44]], [[14, -64], [27, -58], [38, -66]], [[14, -64], [22, -46], [22, -32]]];

const persona = stile => (c, r) => {
  const mare = stile === 'mare', inv = stile === 'inverno';
  const p = uno(r, PELLE), m = uno(r, VIVI), k = uno(r, VIVI), donna = r() < .5, passo = tra(r, 3, 9), posa = Math.floor(r() * 5);
  ombra(c, 20); if (r() < .2) c.scale(.7, .7); // bambini
  const gamba = mare ? p : uno(r, ['#3b4a73', '#2e2a38', '#7a5a43', '#5b6b78', '#25222e']), manica = mare ? p : m;
  filo(c, [[-6, -34], [-passo, -3]], 8, gamba); filo(c, [[6, -34], [passo, -3]], 8, gamba);
  if (!mare) { ret(c, -passo - 6, -6, 13, 7, 3, '#33283a'); ret(c, passo - 5, -6, 13, 7, 3, '#33283a'); }
  filo(c, uno(r, BRACCIA).map(([x, y]) => [-x, y]), 7, manica);
  if (mare) {
    ret(c, -14, -70, 28, 38, 9, p);
    if (!donna) ret(c, -14, -44, 28, 19, 4, m);
    else if (r() < .5) ret(c, -13, -62, 26, 28, 7, m);
    else { ret(c, -13, -62, 26, 10, 4, m); ret(c, -13, -42, 26, 10, 4, m); }
  } else {
    if (donna && r() < .5) pol(c, [[-12, -70], [12, -70], [20, -22], [-20, -22]], m); else ret(c, -15, -71, 30, inv ? 45 : 38, 9, m);
    if (r() < .45) { c.fillStyle = k; for (let y = -58; y < -36; y += 9) c.fillRect(-13, y, 26, 4); }
    if (inv) { filo(c, [[-10, -69], [9, -68]], 7, k); filo(c, [[7, -66], [9, -48]], 6, k); }
  }
  filo(c, BRACCIA[posa], 7, manica);
  const [mx, my] = BRACCIA[posa][2]; ov(c, mx, my, 4.5, 4.5, p, 2);
  testa(c, r, 0, -84, p, r() < .62 ? cappelli[uno(r, COPRI[stile])] : null);
  if (inv && posa === 1) { // stellina scintillante
    filo(c, [[mx, my], [mx, my - 16]], 1.6, '#c9c3cf', 0);
    for (let i = 0; i < 9; i++) { const a = i * .7, C = Math.cos(a), S = Math.sin(a); filo(c, [[mx + C * 3, my - 18 + S * 3], [mx + C * 11, my - 18 + S * 11]], 1.8, '#ffe27a', 0); }
  } else if (inv && posa === 3) pol(c, [[mx - 1, my - 15], [mx + 8, my - 15], [mx + 5, my], [mx + 2, my]], '#fff3b8', 1.6);
  else if (mare && posa === 3) { pol(c, [[mx - 4, my - 6], [mx + 6, my - 6], [mx + 1, my + 8]], '#e3a857', 1.6); ov(c, mx + 1, my - 10, 6, 6, uno(r, ['#f7a7c0', '#fff3d6', '#8fd0a0', '#7a4b35']), 1.6); }
  else if (!mare && (posa === 0 || posa === 4)) ret(c, mx - 9, my + 2, 18, 20, 3, uno(r, VIVI));
};

/* ---------- animali e piccole cose ---------- */
function gatto(c, r) { const f = uno(r, ['#25222e', '#e59a48', '#9b96a3', '#f4f0e6']); ombra(c, 14); filo(c, [[11, -6], [20, -14], [17, -26]], 4, f, 2); ov(c, 0, -12, 13, 12, f); pol(c, [[-9, -28], [-8, -42], [1, -33]], f); pol(c, [[9, -28], [8, -42], [-1, -33]], f); ov(c, 0, -28, 10, 9, f); punto(c, -4, -29, 2.2, '#8fae2a'); punto(c, 4, -29, 2.2, '#8fae2a'); }
function piccione(c, r) { ombra(c, 9); pol(c, [[-8, -8], [-19, -7], [-9, -13]], '#7d8597', 1.8); ov(c, 0, -10, 10, 7, uno(r, ['#9aa3b5', '#b9bfca', '#5d6475']), 1.8); ov(c, 9, -18, 5, 5, '#5a8a80', 1.8); pol(c, [[13, -18], [19, -16], [13, -15]], '#f2a51f', 1.4); }
function gabbiano(c) { ombra(c, 10); filo(c, [[0, -8], [0, 0]], 2, '#f2a51f', 1); ov(c, 0, -14, 13, 7, '#fbfbf6', 2); pol(c, [[-4, -18], [-19, -13], [0, -9]], '#aab4c2', 1.8); ov(c, 11, -23, 6, 6, '#fbfbf6', 2); pol(c, [[16, -23], [24, -21], [16, -19]], '#f2a51f', 1.5); punto(c, 12, -24, 1.4); }
function borsaNera(c, r) { ombra(c, 18); forma(c, '#25222e', c => { c.moveTo(-18, 0); c.quadraticCurveTo(-24, -26, -6, -34); c.lineTo(-9, -43); c.lineTo(8, -43); c.lineTo(5, -34); c.quadraticCurveTo(24, -26, 18, 0); c.closePath(); }); filo(c, [[-6, -34], [5, -34]], 3, uno(r, ['#f7d038', '#e2483d', '#f4f0e6']), 1); filo(c, [[-11, -22], [-13, -14], [-10, -6]], 2.5, '#575066', 0); }
function zaino(c, r) { const f = uno(r, ['#25222e', '#2f86c9', '#e2483d', '#2e2a38']); ombra(c, 16); ret(c, -15, -38, 30, 38, 11, f); ret(c, -11, -19, 22, 15, 4, f); forma(c, null, c => c.arc(0, -39, 6, Math.PI, 0)); ov(c, 0, -12, 2.5, 2.5, '#f7d038', 1.4); }
function palla(c, r) { const f = uno(r, VIVI.slice(0, 7)); ombra(c, 13); ov(c, 0, -14, 14, 14, '#fff6e6'); c.fillStyle = f; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(0, -14); c.arc(0, -14, 13, i * 2.1, i * 2.1 + 1.05); c.fill(); } }
function cassaLegno(c) { ombra(c, 30); ret(c, -30, -40, 60, 40, 2, '#c98f4f'); for (const y of [-27, -13]) filo(c, [[-28, y], [28, y]], 1.8, '#7d5026', 0); filo(c, [[-24, -36], [-24, -4]], 3, '#a9713f', 1); filo(c, [[24, -36], [24, -4]], 3, '#a9713f', 1); }

/* ---------- mare ---------- */
function ombrellone(c, r) {
  const f = uno(r, ['#e2483d', '#2f86c9', '#f2a51f', '#3f9c5a', '#e87aa8', '#6a53b5']), g = uno(r, ['#fff6e6', '#f7d038', '#fff6e6']);
  ombra(c, 46); filo(c, [[0, 0], [0, -128]], 5, '#f4f0e6');
  for (let i = 0; i < 6; i++) { const a = -62 + i * 124 / 6, b = a + 124 / 6; forma(c, i % 2 ? g : f, c => { c.moveTo(0, -140); c.quadraticCurveTo(a * .85, -134, a, -96); c.quadraticCurveTo((a + b) / 2, -104, b, -96); c.quadraticCurveTo(b * .85, -134, 0, -140); }, 2); }
  ov(c, 0, -141, 4, 4, f);
}
function lettino(c, r) {
  ombra(c, 48); filo(c, [[-36, -2], [-32, -16]], 4, '#e9e2d3'); filo(c, [[36, -2], [32, -16]], 4, '#e9e2d3');
  pol(c, [[-48, -14], [20, -14], [46, -40], [52, -35], [26, -7], [-48, -7]], uno(r, ['#2f86c9', '#e2483d', '#29a39a', '#f2a51f', '#f4f0e6']));
  if (r() > .72) return filo(c, [[-30, -19], [8, -20]], 6, uno(r, VIVI));
  const p = uno(r, PELLE); filo(c, [[-40, -19], [-6, -20]], 9, p); filo(c, [[-8, -21], [18, -26]], 15, p); ret(c, -14, -29, 15, 14, 4, uno(r, VIVI)); filo(c, [[14, -34], [2, -40], [14, -50]], 5, p, 2); ov(c, 33, -45, 10, 10, p); forma(c, uno(r, CAPELLI), c => { c.arc(33, -45, 11, -1.9, 1.1); c.quadraticCurveTo(38, -46, 30, -55); }); occhiali(c, 27, -47);
}
function telo(c, r) {
  const g = uno(r, VIVI); pol(c, [[-46, 0], [30, 0], [46, -24], [-30, -24]], uno(r, VIVI));
  for (let i = 0; i < 3; i++) { const x = -34 + i * 24; pol(c, [[x, -1], [x + 8, -1], [x + 23, -23], [x + 15, -23]], g, 0); }
  if (r() < .6) { const p = uno(r, PELLE); filo(c, [[-24, -10], [-2, -13]], 8, p); filo(c, [[-2, -13], [18, -15]], 13, p); ret(c, -8, -21, 13, 13, 4, uno(r, VIVI)); ov(c, 32, -18, 9, 9, uno(r, CAPELLI)); }
}
function castello(c) { const f = '#d9a757'; ombra(c, 34); ret(c, -30, -22, 60, 23, 3, f); for (const [x, h] of [[-26, 38], [0, 50], [26, 38]]) { for (const q of [-8, -1.5, 5]) ret(c, x + q, -h - 5, 4, 8, 1, f, 1.6); ret(c, x - 9, -h, 18, h, 2, f); } forma(c, '#9a6b32', c => { c.arc(0, -9, 7, Math.PI, 0); c.lineTo(7, 0); c.lineTo(-7, 0); c.closePath(); }, 1.8); filo(c, [[0, -54], [0, -72]], 1.8, INK, 0); pol(c, [[0, -72], [15, -66], [0, -61]], '#e2483d', 1.8); }
function cabina(c, r) { const f = uno(r, ['#e2483d', '#2f86c9', '#f2a51f', '#29a39a']); ombra(c, 42); ret(c, -34, -108, 68, 108, 2, '#fff6e6'); c.fillStyle = f; for (let x = -32; x < 32; x += 16) c.fillRect(x, -106, 8, 104); pol(c, [[-42, -106], [0, -138], [42, -106]], f); ret(c, -15, -82, 30, 80, 3, '#fff6e6'); punto(c, 9, -40, 3); punto(c, 0, -68, 5); }
function palma(c) {
  ombra(c, 30); for (let i = 0; i < 9; i++) filo(c, [[i * i * .16, -i * 14], [(i + 1) ** 2 * .16, -(i + 1) * 14]], 11 - i * .4, i % 2 ? '#a9713f' : '#c08a52', 2);
  for (const [x, y] of [[-52, -112], [-40, -156], [6, -176], [52, -160], [70, -116], [34, -96], [-22, -92]]) forma(c, y < -130 ? '#4aa75c' : '#2f8a4b', c => { c.moveTo(13, -130); c.quadraticCurveTo((x + 13) / 2 - 4, (y - 130) / 2 - 22, x, y); c.quadraticCurveTo((x + 13) / 2 + 4, (y - 130) / 2 - 2, 13, -130); });
  ov(c, 8, -124, 6, 6, '#7a4b25'); ov(c, 19, -125, 6, 6, '#7a4b25');
}
function ciambella(c, r) { ombra(c, 24); forma(c, uno(r, ['#f7a7c0', '#f7d038', '#2e2a38', '#7fc8e8']), c => { c.ellipse(0, -14, 27, 15, 0, 0, 6.2832); c.moveTo(11, -15); c.ellipse(0, -15, 11, 5, 0, 0, 6.2832, true); }); c.fillStyle = '#fff'; for (let i = 0; i < 8; i++) { const a = i * .785; c.fillRect(Math.cos(a) * 19 - 2, -14 + Math.sin(a) * 10 - 1, 5, 3); } }
function surf(c, r) { ombra(c, 14); forma(c, uno(r, VIVI), c => { c.moveTo(0, -118); c.quadraticCurveTo(24, -70, 12, 0); c.lineTo(-12, 0); c.quadraticCurveTo(-24, -70, 0, -118); }); filo(c, [[0, -104], [0, -8]], 4, '#fff6e6', 0); }
function frigo(c) { ombra(c, 25); forma(c, null, c => c.arc(0, -35, 14, Math.PI, 0), 3); ret(c, -24, -27, 48, 27, 4, '#2f86c9'); ret(c, -27, -36, 54, 12, 4, '#fff6e6'); }
function moscone(c) { ombra(c, 62); for (const y of [-20, -2]) forma(c, '#e2483d', c => { c.moveTo(-66, y - 12); c.lineTo(58, y - 12); c.quadraticCurveTo(78, y - 14, 70, y - 2); c.lineTo(-54, y); c.closePath(); }); ret(c, -28, -44, 50, 12, 3, '#fff6e6'); filo(c, [[-44, -52], [30, -16]], 3.5, '#c08a52', 2); }
function foca(c) { ombra(c, 32); pol(c, [[-38, -12], [-54, -22], [-48, -4]], '#2e2a38'); forma(c, '#2e2a38', c => { c.moveTo(-40, -12); c.quadraticCurveTo(-10, -20, 6, -46); c.quadraticCurveTo(22, -62, 34, -46); c.quadraticCurveTo(40, -36, 30, -28); c.quadraticCurveTo(26, 2, -4, 0); c.quadraticCurveTo(-26, 0, -40, -12); }); ov(c, 33, -39, 7, 6, '#f4efe9', 1.8); punto(c, 38, -42, 2.5); punto(c, 24, -47, 3, '#fff'); }

/* ---------- mercato ---------- */
const FRUTTA = ['#e2483d', '#f2a51f', '#f7d038', '#6aa84f', '#7b3f86', '#f0793a'];
function cassetta(c, r) { ombra(c, 25); const f = uno(r, FRUTTA); for (let i = 0; i < 9; i++) ov(c, -18 + (i % 5) * 9 + (i > 4 ? 4 : 0), -23 - (i > 4 ? 6 : 0), 6.5, 6.5, f, 1.8); ret(c, -26, -22, 52, 22, 2, '#cf9a5b'); filo(c, [[-24, -11], [24, -11]], 1.8, '#8a5a2c', 0); }
function banco(c, r) {
  const f = uno(r, ['#e2483d', '#3f9c5a', '#2f86c9', '#f2a51f', '#6a53b5']), merce = Math.floor(r() * 3);
  ombra(c, 78); filo(c, [[-68, 0], [-68, -118]], 4, '#a9713f'); filo(c, [[68, 0], [68, -118]], 4, '#a9713f');
  c.save(); c.translate(0, -30); persona('citta')(c, r); c.restore();
  for (let k = 0; k < 4; k++) {
    const x = -54 + k * 36, g = uno(r, FRUTTA);
    if (merce === 0) for (let i = 0; i < 6; i++) ov(c, x - 9 + (i % 3) * 9 + (i > 2 ? 4 : 0), -47 - (i > 2 ? 7 : 0), 6, 6, g, 1.7);
    else if (merce === 1) { ov(c, x, -48, 16, 9, '#f2c14e', 2); pol(c, [[x, -48], [x + 15, -52], [x + 13, -42]], '#fbe7a1', 1.5); }
    else { pol(c, [[x + 10, -47], [x + 20, -54], [x + 19, -40]], '#9fb6c8', 1.8); ov(c, x - 2, -47, 14, 6, '#9fb6c8', 1.8); punto(c, x - 10, -48, 1.5); }
  }
  ret(c, -74, -42, 148, 42, 3, '#d8a566'); c.fillStyle = f; for (let x = -72; x < 72; x += 24) c.fillRect(x, -40, 12, 38);
  for (let i = 0; i < 8; i++) { const x = -82 + i * 20.5; forma(c, i % 2 ? '#fff6e6' : f, c => { c.moveTo(x + 6 - i * 1.6, -146); c.lineTo(x + 24 - i * 1.6, -146); c.lineTo(x + 20.5, -112); c.arc(x + 10.25, -112, 10.25, 0, Math.PI); c.closePath(); }, 2); }
}
function barile(c, r) { ombra(c, 20); forma(c, '#a9713f', c => { c.moveTo(-15, 0); c.quadraticCurveTo(-24, -24, -15, -46); c.lineTo(15, -46); c.quadraticCurveTo(24, -24, 15, 0); c.closePath(); }); ov(c, 0, -46, 15, 5, r() < .5 ? '#6aa84f' : '#5c3a1e'); filo(c, [[-19, -14], [19, -14]], 3, '#5f6675', 1); filo(c, [[-19, -33], [19, -33]], 3, '#5f6675', 1); }
function fiori(c, r) { ombra(c, 18); for (let i = 0; i < 8; i++) { const x = tra(r, -17, 17), y = tra(r, -58, -34), f = uno(r, ['#e2483d', '#f7d038', '#e87aa8', '#fff6e6', '#8a6fd1']); filo(c, [[x * .4, -18], [x, y]], 2.5, '#3f8a4a', 0); for (let a = 0; a < 5; a++) ov(c, x + Math.cos(a * 1.257) * 4.4, y + Math.sin(a * 1.257) * 4.4, 3.6, 3.6, f, 1); punto(c, x, y, 2.6, '#f2a51f'); } pol(c, [[-15, -26], [15, -26], [11, 0], [-11, 0]], uno(r, ['#8b98a8', '#c96a45', '#2f86c9'])); }
function bici(c, r) { const f = uno(r, ['#e2483d', '#2f86c9', '#3f9c5a']); ombra(c, 38); for (const x of [-26, 26]) { forma(c, null, c => c.arc(x, -17, 16, 0, 7), 4); forma(c, null, c => { c.moveTo(x - 15, -17); c.lineTo(x + 15, -17); c.moveTo(x, -32); c.lineTo(x, -2); }, 1); } filo(c, [[-26, -17], [-10, -42], [20, -42], [2, -17], [-26, -17]], 3.4, f, 1.6); filo(c, [[2, -17], [-13, -48]], 3.4, f, 1.6); filo(c, [[26, -17], [19, -54], [29, -58]], 3.4, f, 1.6); ret(c, -23, -53, 18, 6, 3, '#33283a'); ret(c, 24, -54, 22, 16, 3, '#cf9a5b'); }
function scooter(c, r) { ombra(c, 42); for (const x of [-26, 30]) { ov(c, x, -11, 11, 11, '#33283a'); ov(c, x, -11, 5, 5, '#c9c3cf', 1.5); } forma(c, uno(r, ['#7fc8c0', '#e2483d', '#f7e3b0', '#2e2a38']), c => { c.moveTo(-42, -16); c.quadraticCurveTo(-40, -44, -12, -42); c.lineTo(-4, -18); c.lineTo(14, -18); c.lineTo(22, -58); c.lineTo(31, -58); c.lineTo(28, -8); c.lineTo(-12, -8); c.closePath(); }); ret(c, -38, -52, 32, 10, 5, '#5c3a2e'); filo(c, [[20, -62], [35, -66]], 4, '#33283a', 1); ov(c, 33, -54, 5, 5, '#fff3b8', 2); }
function sacchi(c) { ombra(c, 32); for (const [x, y] of [[1, -20], [-14, 0], [15, 0]]) forma(c, '#d9c09a', c => { c.moveTo(x - 17, y); c.quadraticCurveTo(x - 22, y - 22, x - 9, y - 27); c.lineTo(x + 9, y - 27); c.quadraticCurveTo(x + 22, y - 22, x + 17, y); c.closePath(); }); }
function lampione(c) { ombra(c, 12); filo(c, [[0, 0], [0, -150]], 5, '#4b475b'); ret(c, -9, -8, 18, 8, 2, '#4b475b'); pol(c, [[-9, -150], [9, -150], [13, -174], [-13, -174]], '#ffe79a'); pol(c, [[-16, -174], [16, -174], [0, -188]], '#4b475b'); }

/* ---------- capodanno ---------- */
function albero(c, r) { ombra(c, 44); ret(c, -8, -18, 16, 18, 2, '#7a4b25'); for (const [y, w, h] of [[-14, 52, 62], [-54, 42, 54], [-90, 30, 48]]) pol(c, [[-w, y], [w, y], [0, y - h]], '#2f8a4b'); for (let i = 0; i < 16; i++) { const t = r(), w = 33 * (1 - t) + 3; ov(c, tra(r, -w, w), -20 - t * 100, 4.5, 4.5, uno(r, ['#e2483d', '#f7d038', '#7fc8e8', '#e87aa8']), 1.4); } forma(c, '#f7d038', c => { for (let i = 0; i < 10; i++) { const a = -1.571 + i * .628, q = i % 2 ? 6 : 14; c.lineTo(Math.cos(a) * q, -140 + Math.sin(a) * q); } c.closePath(); }); }
function cassa(c) { ombra(c, 28); ret(c, -26, -86, 52, 86, 4, '#25222e'); for (const [y, q] of [[-62, 13], [-26, 19]]) { ov(c, 0, y, q, q, '#4a4458'); ov(c, 0, y, q * .4, q * .4, '#1a1722', 1.5); } }
function tavola(c, r) {
  ombra(c, 64); ret(c, -60, -34, 120, 34, 3, '#fff6e6'); c.fillStyle = '#e2483d'; for (let x = -58; x < 58; x += 20) c.fillRect(x, -32, 9, 30); ret(c, -64, -40, 128, 9, 3, '#fff6e6');
  for (let i = 0; i < 5; i++) {
    const x = -50 + i * 25, t = Math.floor(r() * 3);
    if (t === 0) { ret(c, x - 5, -64, 10, 24, 3, '#2f6b42', 2); ret(c, x - 2.5, -78, 5, 15, 2, '#f7d038', 1.8); }
    else if (t === 1) { forma(c, '#c98a48', c => { c.arc(x, -54, 12, Math.PI, 0); c.lineTo(x + 9, -40); c.lineTo(x - 9, -40); c.closePath(); }, 2); for (let k = 0; k < 4; k++) punto(c, x - 6 + k * 4, -58 + (k % 2) * 7, 1.5, '#5c3422'); }
    else for (const d of [-5, 5]) pol(c, [[x + d - 3, -58], [x + d + 3, -58], [x + d + 1, -42], [x + d - 1, -42]], '#ffeaa0', 1.4);
  }
}
function palloncini(c, r) { for (let i = 0; i < 5; i++) { const x = tra(r, -26, 26), y = -100 - i * 11; filo(c, [[0, -30], [x, y]], 1.2, INK, 0); ov(c, x, y - 14, 12, 15, uno(r, ['#e2483d', '#f7d038', '#2f86c9', '#e87aa8', '#25222e', '#6a53b5'])); punto(c, x - 4, y - 20, 2.6, 'rgba(255,255,255,.6)'); } persona('inverno')(c, r); }
function pupazzo(c, r) { ombra(c, 24); ov(c, 0, -22, 23, 22, '#fbfbff'); ov(c, 0, -56, 16, 16, '#fbfbff'); filo(c, [[-12, -43], [12, -43]], 6, '#e2483d'); pol(c, [[0, -57], [17, -53], [0, -51]], '#f0793a', 1.6); for (const [x, y] of [[-6, -61], [5, -61], [0, -28], [0, -17]]) punto(c, x, y, 2.2); cappelli.cilindro(c, r, 0, -58); }
function pacchi(c, r) { ombra(c, 32); for (const [x, y, w, h] of [[-28, 0, 32, 28], [6, 0, 26, 22], [-14, -28, 26, 20]]) { ret(c, x, y - h, w, h, 2, uno(r, VIVI)); c.fillStyle = '#f7d038'; c.fillRect(x + w / 2 - 3, y - h + 1, 6, h - 2); ov(c, x + w / 2 - 5, y - h - 3, 5, 3.5, '#f7d038', 1.5); ov(c, x + w / 2 + 5, y - h - 3, 5, 3.5, '#f7d038', 1.5); } }
