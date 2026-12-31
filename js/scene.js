// Le scene. Ogni scena ha uno sfondo e un elenco di cose che la riempiono: [disegno, larghezza, frequenza].
// Per aggiungerne una basta copiare un blocco di SCENE e cambiare sfondo e contenuto.
const W = 1600, H = 1200;
const gente = { mare: persona('mare'), citta: persona('citta'), inverno: persona('inverno'), bosco: persona('bosco') };

function cielo(c, h, su, giu) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, su); g.addColorStop(1, giu); c.fillStyle = g; c.fillRect(0, 0, W, h); }
function granelli(c, r, da, colori, n, q) { for (let i = 0; i < n; i++) { c.fillStyle = uno(r, colori); c.beginPath(); c.ellipse(r() * W, tra(r, da, H), tra(r, q * .5, q), tra(r, q * .3, q * .55), 0, 0, 7); c.fill(); } }
function palazzi(c, r, base, colori, notte) {
  for (let x = -20; x < W;) {
    const w = tra(r, 120, 200), h = tra(r, 170, 280), f = uno(r, colori), y = base - h, n = Math.round(w / 48), p = w / n;
    ret(c, x, y, w, h, 0, f); ret(c, x - 6, y - 9, w + 12, 12, 2, notte ? '#4b3a5e' : '#b5553c');
    for (let j = 0; j * 58 + 74 < h - 60; j++) for (let i = 0; i < n; i++) {
      const a = x + i * p + p / 2, b = y + 24 + j * 58, luce = r() < .65;
      ret(c, a - 9, b, 18, 30, 1, notte ? (luce ? '#ffd76b' : '#2c2442') : '#7fb0c9', 2);
      if (!notte) { ret(c, a - 18, b, 8, 30, 1, '#3f7d5c', 1.6); ret(c, a + 10, b, 8, 30, 1, '#3f7d5c', 1.6); }
      if (r() < .18) { ret(c, a - 17, b + 28, 34, 8, 1, '#a9713f', 1.8); for (let k = 0; k < 5; k++) punto(c, a - 13 + k * 6.5, b + 26, 4, uno(r, ['#e2483d', '#e87aa8', '#f7d038'])); }
    }
    for (let i = 0; i < n; i++) forma(c, notte ? '#241c38' : '#6b4a55', c => { const a = x + i * p + p / 2; c.moveTo(a - 15, base); c.lineTo(a - 15, base - 34); c.arc(a, base - 34, 15, Math.PI, 0); c.lineTo(a + 15, base); c.closePath(); }, 2);
    x += w;
  }
}
function selciato(c, da, a, b) { c.fillStyle = a; c.fillRect(0, da, W, H - da); c.strokeStyle = b; c.lineWidth = 2; for (let y = da, k = 0; y < H; y += 22 + k * .5, k++) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); for (let x = (k % 2) * 26; x < W; x += 52) { c.moveTo(x, y); c.lineTo(x, y + 22 + k * .5); } c.stroke(); } }
function nuvola(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); for (const [a, b, q] of [[0, 0, 26], [30, -12, 32], [64, 0, 25], [32, 8, 28]]) { c.moveTo(x + a * s + q * s, y + b * s); c.arc(x + a * s, y + b * s, q * s, 0, 7); } c.fill(); }

// Dal livello più facile al più difficile: grande = taglia della Cami, sosia = quanti cani simili, coperta = quanto è nascosta.
const SCENE = [
  {
    id: 'spiaggia', nome: 'Spiaggia di Rimini', grande: 1.12, sosia: 3, coperta: 0.22, inizio: 372, passo: 50, vuoto: 1.0,
    sfondo(c, r) {
      cielo(c, 170, '#58b9e8', '#c9ecf5'); nuvola(c, 180, 60, 1.1); nuvola(c, 760, 44, .8); nuvola(c, 1240, 74, 1.2);
      const g = c.createLinearGradient(0, 160, 0, 340); g.addColorStop(0, '#1f7fb5'); g.addColorStop(1, '#5fd0cf'); c.fillStyle = g; c.fillRect(0, 160, W, 190);
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.5; c.lineCap = 'round';
      for (let i = 0; i < 90; i++) { const x = r() * W, y = tra(r, 172, 326), w = tra(r, 10, 26); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w / 2, y - 6, x + w, y); c.stroke(); }
      for (let i = 0; i < 6; i++) { const x = 110 + i * 270 + tra(r, -50, 50), y = tra(r, 184, 214), s = tra(r, .5, .8); c.save(); c.translate(x, y); c.scale(s, s); pol(c, [[2, -14], [2, -84], [44, -20]], '#fff6e6'); pol(c, [[-4, -14], [-4, -70], [-32, -18]], uno(r, VIVI.slice(0, 7))); pol(c, [[-46, -12], [54, -12], [38, 4], [-32, 4]], uno(r, ['#e2483d', '#2f5f9c', '#fff6e6'])); c.restore(); }
      for (let i = 0; i < 24; i++) { const x = r() * W, y = tra(r, 246, 326); c.save(); c.beginPath(); c.rect(x - 40, y - 60, 80, 60); c.clip(); testa(c, r, x, y - 10, uno(r, PELLE), r() < .4 ? cappelli.berretto : null); c.restore(); filo(c, [[x - 17, y], [x + 17, y]], 3, '#eafafa', 0); }
      c.fillStyle = '#f3d79a'; c.beginPath(); c.moveTo(0, 344); for (let x = 0; x <= W; x += 80) c.quadraticCurveTo(x + 40, 334 + (x / 80 % 2) * 20, x + 80, 344); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 342); for (let x = 0; x <= W; x += 80) c.quadraticCurveTo(x + 40, 332 + (x / 80 % 2) * 20, x + 80, 342); c.stroke();
      granelli(c, r, 370, ['#e6c37e', '#fbe6b6', '#dcb46b'], 900, 7);
    },
    cose: [[gente.mare, 46, 30], [ombrellone, 92, 11], [lettino, 104, 12], [telo, 92, 8], [castello, 66, 3], [cabina, 80, 2.4], [palma, 96, 1.6], [ciambella, 56, 4], [surf, 36, 3], [frigo, 56, 3], [moscone, 140, 1.4], [foca, 80, 3], [palla, 32, 4], [borsaNera, 42, 4], [zaino, 38, 3], [gabbiano, 40, 4]],
  },
  {
    id: 'laghetto', nome: 'Laghetto', grande: 1.06, sosia: 5, coperta: .25, inizio: 380, passo: 50, vuoto: 1.02,
    sfondo(c, r) {
      cielo(c, 150, '#4aa3e0', '#cfeaf6'); nuvola(c, 300, 46, 1); nuvola(c, 1120, 60, 1.2);
      const riva = (y, f, q) => { c.fillStyle = f; for (let x = -20; x < W + 40; x += q * .9) { c.beginPath(); c.ellipse(x, y, q * tra(r, .8, 1.2), q * tra(r, .7, 1.3), 0, 0, 7); c.fill(); } };
      riva(150, '#7fae62', 34); riva(166, '#4f8a4a', 26); for (let i = 0; i < 26; i++) { c.save(); c.translate(r() * W, 178); c.scale(.42, .5); pioppo(c, r); c.restore(); }
      const g = c.createLinearGradient(0, 176, 0, 350); g.addColorStop(0, '#4f8f7a'); g.addColorStop(.35, '#3f94b5'); g.addColorStop(1, '#79cbe0'); c.fillStyle = g; c.fillRect(0, 176, W, 190);
      for (let i = 0; i < 110; i++) { const x = r() * W, y = tra(r, 184, 340); filo(c, [[x, y], [x + tra(r, 14, 50), y]], 2.2, 'rgba(255,255,255,.4)', 0); }
      for (let i = 0; i < 16; i++) { c.save(); c.translate(r() * W, tra(r, 215, 330)); c.scale(r() < .5 ? -.8 : .8, .8); anatra(c, r); c.restore(); }
      c.fillStyle = '#d9c5a0'; c.fillRect(0, 350, W, H); granelli(c, r, 356, ['#c7b088', '#ebdcbd', '#b9a27c', '#a9c07a'], 1500, 7);
      for (let x = 50; x < W + 50; x += 118) { c.save(); c.translate(x, 372); staccionata(c); c.restore(); }
    },
    cose: [[gente.citta, 48, 24], [pioppo, 54, 6], [cespuglio, 72, 9], [canne, 44, 8], [staccionata, 122, 5], [anatra, 40, 9], [panchina, 100, 5], [sasso, 46, 7], [pescatore, 70, 4], [telo, 92, 5], [bici, 84, 4], [cestoCastagne, 50, 2], [zaino, 38, 4], [borsaNera, 42, 3], [ceppo, 52, 3], [gatto, 40, 3], [palla, 32, 3]],
  },
  {
    id: 'mercato', nome: 'Mercato in piazza', grande: 1.02, sosia: 6, coperta: 0.28, inizio: 372, passo: 50, vuoto: 1.0,
    sfondo(c, r) { cielo(c, 200, '#7cc6e6', '#e4f3ee'); nuvola(c, 320, 40, .9); nuvola(c, 1060, 36, 1); palazzi(c, r, 322, ['#f0b98a', '#f5d58c', '#e99a86', '#f3e3c3', '#d9c1a0', '#efc6b8']); selciato(c, 322, '#e3cdb0', '#cdb294'); granelli(c, r, 330, ['#d8bf9e', '#efdcc3'], 200, 16); },
    cose: [[gente.citta, 48, 34], [banco, 166, 7], [cassetta, 58, 9], [barile, 46, 5], [fiori, 44, 7], [bici, 84, 3.5], [scooter, 90, 2.6], [sacchi, 70, 4], [lampione, 34, 1.4], [gatto, 40, 4], [piccione, 34, 6], [borsaNera, 42, 5], [zaino, 38, 3], [cassaLegno, 66, 4]],
  },
  {
    id: 'frisbee', nome: 'Torneo di frisbee', grande: .96, sosia: 9, coperta: .32, inizio: 376, passo: 47, vuoto: .96,
    sfondo(c, r) {
      cielo(c, 170, '#ffb26b', '#ffe9b8'); punto(c, 1180, 120, 46, '#fff3c9'); const g = c.createLinearGradient(0, 160, 0, 340); g.addColorStop(0, '#2a7fa8'); g.addColorStop(1, '#7ad3cb'); c.fillStyle = g; c.fillRect(0, 160, W, 190);
      for (let i = 0; i < 70; i++) { const x = r() * W, y = tra(r, 172, 326); filo(c, [[x, y], [x + tra(r, 12, 40), y]], 2.4, 'rgba(255,240,200,.6)', 0); }
      c.fillStyle = '#efcd8c'; c.fillRect(0, 338, W, H); filo(c, [[0, 338], [W, 338]], 6, '#fff', 0); granelli(c, r, 350, ['#e0b872', '#fae0a6', '#d5a962'], 1000, 7);
      for (const y of [420, 640, 900, 1190]) filo(c, [[0, y], [W, y]], 6, 'rgba(255,255,255,.75)', 0); for (const x of [270, 800, 1330]) filo(c, [[800 + (x - 800) * .72, 338], [800 + (x - 800) * 1.4, H]], 6, 'rgba(255,255,255,.75)', 0);
      for (let i = 0; i < 9; i++) { const x = 90 + i * 178, y = tra(r, 70, 300); disco(c, x, y, uno(r, ['#fff', '#f7d038', '#ff8a5c']), 1.1); filo(c, [[x - 22, y + 2], [x - 46, y + 8]], 2, '#fff', 0); }
    },
    cose: [[giocatore, 58, 34], [gente.mare, 46, 10], [gazebo, 126, 5], [cono, 32, 6], [borsone, 60, 7], [dischi, 34, 5], [bandiera, 44, 4], [frigo, 56, 4], [telo, 92, 4], [zaino, 38, 6], [cassa, 60, 3], [ombrellone, 92, 3], [gabbiano, 40, 3], [borsaNera, 42, 4]],
  },
  {
    id: 'supermercato', nome: 'Supermercato', grande: .9, sosia: 11, coperta: .35, inizio: 384, passo: 48, vuoto: .95,
    sfondo(c, r) {
      c.fillStyle = '#f7ecd2'; c.fillRect(0, 0, W, 340); c.fillStyle = '#e2483d'; c.fillRect(0, 60, W, 34); for (let x = 60; x < W; x += 210) { ret(c, x, 14, 130, 14, 6, '#fffdf0', 2); }
      for (let x = 74; x < W + 80; x += 146) { c.save(); c.translate(x, 340); c.scale(1, 1.5); scaffale(c, r); c.restore(); }
      for (let y = 340, k = 0; y < H; k++) { const h = 26 + k * 2.4; for (let i = 0; i < 26; i++) { const q = 62 + k * 2.4, x = 800 + (i - 13) * q; c.fillStyle = (i + k) % 2 ? '#e4e6ea' : '#cfd6dd'; c.fillRect(x, y, q + 1, h + 1); } y += h; }
    },
    cose: [[gente.citta, 48, 26], [scaffale, 146, 8], [carrello, 92, 11], [cestinoRosso, 54, 12], [lattine, 90, 5], [bancoFrigo, 136, 4], [registratore, 132, 3.5], [offerta, 56, 5], [cassetta, 58, 6], [borsaNera, 42, 7], [zaino, 38, 4], [sacchi, 70, 3], [cassaLegno, 66, 3]],
  },
  {
    id: 'capodanno', nome: 'Capodanno in piazza', grande: 0.86, sosia: 14, coperta: 0.38, inizio: 392, passo: 46, vuoto: .92,
    sfondo(c, r) {
      cielo(c, 330, '#1a1440', '#57397a'); for (let i = 0; i < 90; i++) punto(c, r() * W, r() * 170, tra(r, .7, 2), '#fff');
      for (let i = 0; i < 9; i++) { const x = 90 + i * 178 + tra(r, -40, 40), y = tra(r, 40, 116), q = tra(r, 36, 64), f = uno(r, ['#ff6b6b', '#ffd84d', '#7fe0ff', '#ff9ad5', '#9df08a']); for (let a = 0; a < 18; a++) { const A = a * .349, C = Math.cos(A), S = Math.sin(A); filo(c, [[x + C * q * .3, y + S * q * .3], [x + C * q, y + S * q]], 3, f, 0); punto(c, x + C * q * 1.15, y + S * q * 1.15, 2.6, '#fff'); } }
      palazzi(c, r, 344, ['#7a5688', '#8d5f78', '#6a5a94', '#93697a'], true); selciato(c, 344, '#8d7fae', '#7a6c9c');
      for (let k = 0; k < 2; k++) for (let x = -40; x < W; x += 200) { c.beginPath(); c.moveTo(x, 200 + k * 60); c.quadraticCurveTo(x + 100, 250 + k * 60, x + 200, 200 + k * 60); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); for (let t = .08; t < 1; t += .12) punto(c, x + 200 * t, 200 + k * 60 + 100 * t * (1 - t), 5, uno(r, ['#ffd84d', '#ff6b6b', '#7fe0ff', '#9df08a'])); }
      granelli(c, r, 360, ['#ffd84d', '#ff8a8a', '#7fe0ff', '#fff', '#ff9ad5'], 700, 7);
    },
    cose: [[gente.inverno, 46, 46], [albero, 92, 3], [cassa, 60, 4], [tavola, 136, 5], [palloncini, 58, 4], [pupazzo, 52, 3], [pacchi, 70, 5], [lampione, 34, 1.4], [borsaNera, 42, 4], [gatto, 40, 3]],
  },
  {
    id: 'bosco', nome: 'Casa nera nel bosco', grande: .8, sosia: 18, coperta: .42, inizio: 400, passo: 46, vuoto: .96, difficili: true,
    // la casa di legno nero sta in cima alla collina: davanti non crescono alberi
    fissi: [{ fn: casaNera, x: 800, y: 590, s: 1.15, largo: 215, sotto: 170 }],
    alti: [castagno],
    sfondo(c, r) {
      cielo(c, 330, '#e58a4e', '#ffe0a3'); punto(c, 330, 118, 42, '#fff0bd');
      const colle = (y, a, f, n, k) => { c.fillStyle = f; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, y - Math.sin(x / 1600 * Math.PI * n + k) * a); c.lineTo(W, H); c.fill(); };
      colle(230, 50, '#c98a5c', 3, .4); colle(268, 44, '#a8643f', 2.400, 2); for (let i = 0; i < 150; i++) { const x = r() * W, y = 285 - Math.sin(x / 1600 * Math.PI) * 60 + tra(r, -6, 46); ov(c, x, y, tra(r, 14, 26), tra(r, 12, 22), uno(r, ['#b5521f', '#c9702a', '#8f5a2a', '#a8842c']), 0); }
      colle(376, 66, '#7d6236', 1, 0); granelli(c, r, 410, ['#6a522d', '#94743c', '#a8642c', '#c07f35', '#5a4a2c'], 2600, 9);
      c.fillStyle = '#b8965f'; c.beginPath(); c.moveTo(770, 580); c.bezierCurveTo(700, 760, 1020, 860, 760, H); c.lineTo(960, H); c.bezierCurveTo(1150, 860, 830, 760, 835, 580); c.fill(); granelli(c, r, 700, ['#c07f35', '#b5521f'], 160, 7);
    },
    cose: [[castagno, 104, 17], [gente.bosco, 48, 13], [ricciCastagne, 56, 12], [funghi, 40, 9], [foglie, 70, 10], [catasta, 104, 5], [ceppo, 54, 6], [felce, 78, 8], [cinghiale, 84, 8], [scoiattolo, 34, 6], [corvo, 44, 7], [cestoCastagne, 52, 7], [sasso, 46, 6], [gatto, 40, 4], [borsaNera, 42, 3]],
  },
  {
    id: 'raduno', nome: 'Raduno dei sosia', grande: .8, sosia: 95, coperta: .42, inizio: 384, passo: 46, vuoto: 1.0, difficili: true,
    sfondo(c, r) {
      cielo(c, 200, '#69bfe8', '#dff3ea'); nuvola(c, 240, 60, 1.2); nuvola(c, 980, 50, 1); palazzi(c, r, 320, ['#f0b98a', '#f5d58c', '#e99a86', '#f3e3c3']);
      c.fillStyle = '#8fbf62'; c.fillRect(0, 316, W, H); for (let i = 0; i < 1500; i++) { const x = r() * W, y = tra(r, 330, H); filo(c, [[x, y], [x + 3, y - 9]], 2, uno(r, ['#6fa24a', '#a9d27a', '#7fb055']), 0); }
      for (let x = -30; x < W; x += 190) { c.beginPath(); c.moveTo(x, 262); c.quadraticCurveTo(x + 95, 312, x + 190, 262); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); for (let t = .06; t < .95; t += .125) { const X = x + 190 * t, Y = 262 + 100 * t * (1 - t); pol(c, [[X, Y], [X + 17, Y + 2], [X + 8, Y + 22]], uno(r, VIVI.slice(0, 7)), 2); } }
    },
    cose: [[gente.citta, 48, 26], [cuccia, 84, 7], [ciotola, 44, 9], [osso, 42, 9], [palla, 32, 6], [idrante, 40, 5], [cespuglio, 72, 5], [panchina, 100, 3], [borsaNera, 42, 6], [offerta, 56, 0.01], [zaino, 38, 5], [gatto, 40, 4], [fiori, 44, 4]],
  },
];

// Pose della Cami: altezza nel mondo, riquadro della testa (frazioni dell'immagine), eventuale oggetto che copre il taglio della foto.
const POSE = {
  sorriso: { h: 66, testa: [.36, 0, .8, .56] }, profilo: { h: 66, testa: [.45, 0, 1, .5] }, annusa: { h: 64, testa: [.58, .5, 1, 1] }, cuccia: { h: 84, testa: [.35, .52, 1, 1] },
  divano: { h: 80, testa: [.2, .5, 1, 1] }, cestino: { h: 78, testa: [.2, .32, .72, .74] },
  busto: { h: 80, testa: [0, 0, .86, .5], davanti: { fn: cassaLegno, x: 0, y: 6, s: .95 } },
  ascensore: { h: 58, testa: [.6, .42, 1, 1], davanti: { fn: barile, x: -.46, y: 6, s: 1.15 } },
};
const SOSIA = ['sorriso-fulvo', 'annusa-bianco', 'profilo-grigio', 'cuccia-grigio', 'annusa-fulvo', 'sorriso-grigio', 'profilo-fulvo', 'divano-bianco', 'profilo-bianco', 'divano-fulvo'];
const SOSIA_DIFFICILI = ['sorriso-cioccolato', 'annusa-cioccolato', 'cuccia-cioccolato'];

const prospettiva = y => .78 + .42 * (y - 370) / 830;

function disegnaPezzo(c, p) {
  c.save(); c.translate(p.x, p.y);
  if (p.img) { c.scale(p.gira, 1); c.drawImage(p.img, -p.w / 2, -p.h, p.w, p.h); }
  else { c.scale(p.gira * p.s, p.s); p.fn(c, caso(p.seme)); }
  c.restore();
}

// Costruisce una scena: stessa scena + stesso seme = stesso disegno.
function componi(scena, seme, immagini) {
  const r = caso(seme), pezzi = [], tot = scena.cose.reduce((s, v) => s + v[2], 0);
  const file = [];
  for (let y = scena.inizio, i = 0; y < H + 50; i++) { file.push(y); y += scena.passo * prospettiva(y); }
  file.forEach((y, i) => {
    let x = -30 + (i % 2) * 34;
    while (x < W + 40) {
      let k = r() * tot, v; for (v of scena.cose) if ((k -= v[2]) < 0) break;
      const s = prospettiva(y) * tra(r, .92, 1.06), w = v[1] * s, basso = y;
      const vietato = scena.fissi?.some(f => Math.abs(x + w / 2 - f.x) < f.largo && basso > f.y - 30 && basso < f.y + (scena.alti.includes(v[0]) ? f.sotto + 60 : 40));
      if (!vietato) pezzi.push({ x: x + w / 2, y: y + tra(r, -11, 11), s, gira: r() < .5 ? -1 : 1, fn: v[0], seme: Math.floor(r() * 1e9) });
      x += w * tra(r, .88, 1.3) * scena.vuoto;
    }
  });
  for (const f of scena.fissi || []) pezzi.push({ gira: 1, seme: 1, ...f });
  const cane = (nome, x, y, pos) => { const img = immagini[nome], h = pos.h * prospettiva(y) * scena.grande; return { x, y, h, w: h * img.width / img.height, img, gira: r() < .5 ? -1 : 1, nome }; };
  const nuovo = nome => cane(nome, tra(r, 70, W - 70), uno(r, file.slice(1, -3)) + 14, POSE[nome.split('-')[0]]);
  const sosia = []; const tipi = scena.difficili ? [...SOSIA, ...SOSIA_DIFFICILI, ...SOSIA_DIFFICILI] : SOSIA, spazio = Math.min(190, 760 / Math.sqrt(scena.sosia));
  for (let i = 0; i < scena.sosia; i++) { let p, t = 0; do p = nuovo(tipi[(i + seme) % tipi.length]); while (sosia.some(q => Math.hypot(p.x - q.x, p.y - q.y) < spazio) && t++ < 30); sosia.push(p); }
  pezzi.push(...sosia); pezzi.sort((a, b) => a.y - b.y);

  // Cerca un nascondiglio in cui la Cami sia in parte coperta ma con il muso riconoscibile.
  const nome = uno(r, Object.keys(POSE)), pos = POSE[nome];
  const S = 1.5, tela = document.createElement('canvas'), c = tela.getContext('2d', { willReadFrequently: true });
  const conta = (p, z) => { const [a, b, d, e] = z, X = p.gira > 0 ? a : 1 - d, q = c.getImageData(Math.floor(X * p.w * S), Math.floor(b * p.h * S), Math.max(1, Math.floor((d - a) * p.w * S)), Math.max(1, Math.floor((e - b) * p.h * S))).data; let n = 0; for (let i = 3; i < q.length; i += 4) if (q[i] > 120) n++; return n; };
  let migliore = null;
  for (let t = 0; t < 160; t++) {
    const p = cane(nome, tra(r, 80, W - 80), uno(r, file.slice(1, -3)) + 14, pos);
    if (sosia.some(q => Math.hypot(p.x - q.x, p.y - q.y) < Math.min(120, spazio * .55)) && (migliore || t < 110)) continue;
    let extra = null; if (pos.davanti) { const d = pos.davanti; extra = { x: p.x + d.x * p.w * p.gira, y: p.y + d.y, s: prospettiva(p.y) * d.s * scena.grande, gira: 1, fn: d.fn, seme: 7 }; }
    tela.width = Math.ceil(p.w * S); tela.height = Math.ceil(p.h * S);
    c.setTransform(S, 0, 0, S, -(p.x - p.w / 2) * S, -(p.y - p.h) * S); disegnaPezzo(c, p);
    const tutto = conta(p, [0, 0, 1, 1]), muso = conta(p, pos.testa);
    c.globalCompositeOperation = 'destination-out'; if (extra) disegnaPezzo(c, extra);
    for (const q of pezzi) if (q.y > p.y && q.y < p.y + 260 && Math.abs(q.x - p.x) < (q.largo || 150)) disegnaPezzo(c, q);
    const v = conta(p, [0, 0, 1, 1]) / tutto, m = conta(p, pos.testa) / muso;
    const voto = m < .8 ? m - 1 : 1 - Math.abs(v - (1 - scena.coperta));
    if (!migliore || voto > migliore.voto) migliore = { p, extra, voto, v, m };
    if (m >= .82 && Math.abs(v - (1 - scena.coperta)) < .1) break;
  }
  const { p, extra } = migliore;
  pezzi.push(p); if (extra) pezzi.push(Object.assign(extra, { y: extra.y }));
  pezzi.sort((a, b) => a.y - b.y);
  return { pezzi, cami: p, sosia, visibile: migliore.v, muso: migliore.m };
}

function dipingi(tela, scena, seme, comp, scala) {
  tela.width = W * scala; tela.height = H * scala;
  const c = tela.getContext('2d'); c.scale(scala, scala);
  c.save(); scena.sfondo(c, caso(seme + 1)); c.restore();
  for (const p of comp.pezzi) disegnaPezzo(c, p);
}
