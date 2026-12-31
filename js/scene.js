// Le scene. Ogni scena ha uno sfondo e un elenco di cose che la riempiono: [disegno, larghezza, frequenza].
// Per aggiungerne una basta copiare un blocco di SCENE e cambiare sfondo e contenuto.
const W = 1600, H = 1200;
const gente = { mare: persona('mare'), citta: persona('citta'), inverno: persona('inverno'), bosco: persona('bosco'), rosa: persona('rosa'), gala: persona('gala') };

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

// Disegna un monumento o un oggetto nello sfondo, con la base in (x, y).
function posa(c, fn, x, y, k, r, extra) { c.save(); c.translate(x, y); c.scale(k, k); fn(c, r || caso(x), extra); c.restore(); }

const SCENE = [
  {
    id: 'spiaggia', nome: 'Spiaggia di Rimini', inizio: 372, passo: 50, vuoto: 1.0,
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
    id: 'laghetto', nome: 'Laghetto', inizio: 380, passo: 50, vuoto: 1.02,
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
    id: 'ponte', nome: 'Ponte di Tiberio', inizio: 496, passo: 48, vuoto: .98,
    sfondo(c, r) {
      cielo(c, 330, '#6fbfe8', '#fbe7c4'); nuvola(c, 260, 70, 1.1); nuvola(c, 1180, 54, 1.2); for (let i = 0; i < 22; i++) { c.save(); c.translate(i * 78 - 10, 214); c.scale(.6, .6); (i % 3 ? pino : pioppo)(c, r); c.restore(); } posa(c, faro, 1430, 210, .5);
      const g = c.createLinearGradient(0, 300, 0, 470); g.addColorStop(0, '#5a9db0'); g.addColorStop(1, '#8fd0d6'); c.fillStyle = g; c.fillRect(0, 318, W, 170); posa(c, ponteTiberio, 800, 330, 1.02);
      c.save(); c.globalAlpha = .22; c.translate(800, 332); c.scale(1.02, -.6); ponteTiberio(c); c.restore(); for (let i = 0; i < 80; i++) { const x = r() * W, y = tra(r, 338, 462); filo(c, [[x, y], [x + tra(r, 14, 44), y]], 2.4, 'rgba(255,255,255,.5)', 0); }
      for (let i = 0; i < 9; i++) posa(c, anatra, r() * W, tra(r, 370, 450), .9, r); for (const x of [210, 700, 1330]) posa(c, barca, x, 446, .85, r);
      selciato(c, 466, '#e8dcc2', '#cfc0a0'); ret(c, -10, 460, W + 20, 14, 0, pietra); for (let i = 0; i < 170; i++) { const x = r() * W, y = tra(r, 490, H); filo(c, [[x, y], [x + 4, y - 9]], 2.4, '#8fae62', 0); }
    },
    cose: [[gente.citta, 48, 30], [bici, 84, 6], [panchina, 100, 5], [cespuglio, 72, 5], [canne, 44, 4], [pescatore, 70, 6], [anatra, 40, 6], [piadineria, 136, 3], [lampione, 34, 3], [colonna, 42, 3], [gatto, 40, 4], [zaino, 38, 5], [borsaNera, 42, 5], [gabbiano, 40, 4], [scooter, 90, 3]],
  },
  {
    id: 'mercato', nome: 'Mercato in piazza', inizio: 372, passo: 50, vuoto: 1.0,
    sfondo(c, r) { cielo(c, 200, '#7cc6e6', '#e4f3ee'); nuvola(c, 320, 40, .9); nuvola(c, 1060, 36, 1); palazzi(c, r, 322, ['#f0b98a', '#f5d58c', '#e99a86', '#f3e3c3', '#d9c1a0', '#efc6b8']); selciato(c, 322, '#e3cdb0', '#cdb294'); granelli(c, r, 330, ['#d8bf9e', '#efdcc3'], 200, 16); },
    cose: [[gente.citta, 48, 34], [banco, 166, 7], [cassetta, 58, 9], [barile, 46, 5], [fiori, 44, 7], [bici, 84, 3.5], [scooter, 90, 2.6], [sacchi, 70, 4], [lampione, 34, 1.4], [gatto, 40, 4], [piccione, 34, 6], [borsaNera, 42, 5], [zaino, 38, 3], [cassaLegno, 66, 4]],
  },
  {
    id: 'arco', nome: 'Arco d’Augusto', inizio: 420, passo: 49, vuoto: 1.0,
    sfondo(c, r) {
      cielo(c, 390, '#5fb8ea', '#e6f4ee'); nuvola(c, 220, 60, 1.2); nuvola(c, 1210, 80, 1.3); palazzi(c, r, 392, ['#f0b98a', '#f5d58c', '#e99a86', '#f3e3c3']);
      for (const x of [560, 1040]) { ret(c, x - 90, 262, 180, 130, 0, '#c98a63', 3); mattoni(c, x - 90, 262, 180, 130); merli(c, x - 90, 262, 180, 6, '#c98a63'); } posa(c, arcoAugusto, 800, 396, 1.12);
      selciato(c, 390, '#ddd3c4', '#c3b7a5'); c.fillStyle = '#9fc472'; for (const x of [330, 1270]) { c.beginPath(); c.ellipse(x, 410, 170, 22, 0, 0, 7); c.fill(); } for (const x of [230, 420, 1180, 1370]) posa(c, pino, x, 410, .95, r);
    },
    cose: [[gente.citta, 48, 30], [legionario, 62, 8], [senatore, 48, 6], [bici, 84, 5], [scooter, 90, 5], [colonna, 42, 6], [anfora, 34, 6], [panchina, 100, 4], [piadineria, 136, 2.4], [lampione, 34, 3], [fiori, 44, 4], [gatto, 40, 5], [piccione, 34, 7], [borsaNera, 42, 5], [zaino, 38, 4]],
  },
  {
    id: 'cavour', nome: 'Piazza Cavour', inizio: 420, passo: 48, vuoto: .97,
    fissi: [{ fn: fontanaPigna, x: 800, y: 610, s: 1.25, largo: 130, sotto: 70 }], alti: [],
    sfondo(c, r) { cielo(c, 390, '#79c4ea', '#fbeed6'); nuvola(c, 740, 60, 1.2); palazzi(c, r, 384, ['#f3e3c3', '#f0b98a', '#f5d58c']); posa(c, arengo, 480, 392, 1.12); posa(c, teatroGalli, 1140, 392, 1.1); selciato(c, 390, '#ead9c4', '#cfb99f'); },
    cose: [[gente.citta, 48, 34], [tavolino, 96, 9], [cameriere, 52, 5], [banco, 166, 2.4], [bici, 84, 5], [fiori, 44, 5], [lampione, 34, 3], [panchina, 100, 3], [piccione, 34, 9], [gatto, 40, 4], [cassaLegno, 66, 3], [borsaNera, 42, 6], [zaino, 38, 5], [palla, 32, 3], [scooter, 90, 2]],
  },
  {
    id: 'frisbee', nome: 'Torneo di frisbee', inizio: 376, passo: 47, vuoto: .96,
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
    id: 'borgo', nome: 'Borgo San Giuliano', inizio: 404, passo: 47, vuoto: .95,
    sfondo(c, r) { cielo(c, 300, '#58b4e4', '#fdeccb'); nuvola(c, 400, 60, 1); nuvola(c, 1280, 70, 1.1); casetteBorgo(c, r, 380); selciato(c, 378, '#d8c5ae', '#bda68c'); granelli(c, r, 390, ['#cab497', '#e6d6c0'], 160, 14); },
    cose: [[gente.citta, 48, 30], [tavolino, 96, 8], [cameriere, 52, 5], [fiori, 44, 12], [bici, 84, 7], [scooter, 90, 6], [barca, 146, 2], [reti, 72, 5], [cassetta, 58, 4], [gatto, 40, 10], [barile, 46, 5], [anfora, 34, 4], [gabbiano, 40, 5], [borsaNera, 42, 6], [zaino, 38, 3], [lampione, 34, 3]],
  },
  {
    id: 'grandhotel', nome: 'Grand Hotel', inizio: 424, passo: 47, vuoto: .95,
    fissi: [{ fn: quattroCavalli, x: 800, y: 640, s: 1.2, largo: 150, sotto: 70 }], alti: [pino],
    sfondo(c, r) {
      cielo(c, 390, '#ff9f7a', '#ffe7b8'); nuvola(c, 180, 80, 1.1); nuvola(c, 1300, 60, 1.2); for (let i = 0; i < 17; i++) posa(c, i % 2 ? pino : palma, i * 100, 388, tra(r, .95, 1.2), r); posa(c, grandHotel, 800, 392, 1.2);
      c.fillStyle = '#93bf66'; c.fillRect(0, 388, W, H); for (let i = 0; i < 900; i++) { const x = r() * W, y = tra(r, 400, H); filo(c, [[x, y], [x + 3, y - 8]], 2, uno(r, ['#6fa24a', '#a9d27a']), 0); }
      c.fillStyle = '#eadbbb'; c.beginPath(); c.moveTo(700, 390); c.lineTo(900, 390); c.lineTo(1230, H); c.lineTo(370, H); c.fill(); c.beginPath(); c.ellipse(800, 640, 420, 74, 0, 0, 7); c.fill(); granelli(c, r, 420, ['#d6c39c', '#f3e8cf'], 260, 8);
    },
    cose: [[gente.gala, 48, 30], [cameriere, 52, 10], [tavolino, 96, 8], [cocktail, 58, 6], [pino, 84, 3], [palma, 96, 2], [cespuglio, 72, 5], [fiori, 44, 7], [panchina, 100, 4], [riscio, 126, 3.4], [scooter, 90, 3], [gatto, 40, 4], [borsone, 60, 7], [borsaNera, 42, 4], [lampione, 34, 3]],
  },
  {
    id: 'supermercato', nome: 'Supermercato', inizio: 384, passo: 48, vuoto: .95,
    sfondo(c, r) {
      c.fillStyle = '#f7ecd2'; c.fillRect(0, 0, W, 340); c.fillStyle = '#e2483d'; c.fillRect(0, 60, W, 34); for (let x = 60; x < W; x += 210) { ret(c, x, 14, 130, 14, 6, '#fffdf0', 2); }
      for (let x = 74; x < W + 80; x += 146) { c.save(); c.translate(x, 340); c.scale(1, 1.5); scaffale(c, r); c.restore(); }
      for (let y = 340, k = 0; y < H; k++) { const h = 26 + k * 2.4; for (let i = 0; i < 26; i++) { const q = 62 + k * 2.4, x = 800 + (i - 13) * q; c.fillStyle = (i + k) % 2 ? '#e4e6ea' : '#cfd6dd'; c.fillRect(x, y, q + 1, h + 1); } y += h; }
    },
    cose: [[gente.citta, 48, 26], [scaffale, 146, 8], [carrello, 92, 11], [cestinoRosso, 54, 12], [lattine, 90, 5], [bancoFrigo, 136, 4], [registratore, 132, 3.5], [offerta, 56, 5], [cassetta, 58, 6], [borsaNera, 42, 7], [zaino, 38, 4], [sacchi, 70, 3], [cassaLegno, 66, 3]],
  },
  {
    id: 'porto', nome: 'Porto canale', inizio: 474, passo: 47, vuoto: .95,
    sfondo(c, r) {
      cielo(c, 300, '#4fb0e6', '#d8f1f4'); nuvola(c, 420, 56, 1); nuvola(c, 900, 86, 1.2); c.fillStyle = '#2a86b0'; c.fillRect(0, 262, W, 80); for (let x = -10; x < 720; x += 90) { const h = tra(r, 40, 90); ret(c, x, 300 - h, 88, h, 0, uno(r, ['#f4e6c8', '#f0b98a', '#fff6e6', '#cfe0ea'])); for (let i = 0; i < 6; i++) ret(c, x + 10 + (i % 3) * 25, 308 - h + (i > 2 ? 24 : 0), 13, 15, 1, '#7fb0c9', 1.6); }
      posa(c, ruota, 1220, 322, 1.0, r); posa(c, faro, 520, 322, 1.0); ret(c, -10, 298, W + 20, 34, 0, '#d5c8ae', 3); const g = c.createLinearGradient(0, 330, 0, 450); g.addColorStop(0, '#2f7f9c'); g.addColorStop(1, '#63bcc4'); c.fillStyle = g; c.fillRect(0, 332, W, 120);
      for (let i = 0; i < 60; i++) { const x = r() * W, y = tra(r, 342, 440); filo(c, [[x, y], [x + tra(r, 14, 40), y]], 2.4, 'rgba(255,255,255,.45)', 0); } for (let i = 0; i < 9; i++) posa(c, barca, 90 + i * 180 + tra(r, -26, 26), tra(r, 392, 440), 1.05, r); selciato(c, 446, '#d9d2c6', '#bcb3a4'); ret(c, -10, 440, W + 20, 14, 0, pietra);
    },
    cose: [[gente.citta, 48, 24], [gente.mare, 46, 6], [pescatore, 70, 7], [barca, 146, 4], [reti, 72, 9], [bitta, 34, 9], [barile, 46, 6], [cassetta, 58, 5], [cassaLegno, 66, 6], [gabbiano, 40, 10], [gatto, 40, 8], [riscio, 126, 2.4], [piadineria, 136, 2.4], [borsaNera, 42, 6], [bici, 84, 4], [foca, 80, 2]],
  },
  {
    id: 'tempio', nome: 'Tempio Malatestiano', inizio: 416, passo: 46, vuoto: .93,
    sfondo(c, r) { cielo(c, 390, '#6cbce6', '#f3efe0'); nuvola(c, 300, 60, 1.2); nuvola(c, 1240, 50, 1); palazzi(c, r, 388, ['#f0b98a', '#f5d58c', '#d9c1a0', '#efc6b8']); posa(c, tempioMalatestiano, 800, 394, 1.12); selciato(c, 390, '#e5dccb', '#c9bda7'); },
    cose: [[gente.citta, 48, 28], [cavaliere, 62, 8], [gente.gala, 48, 8], [cuoriPalloncini, 60, 2], [bici, 84, 5], [panchina, 100, 4], [fiori, 44, 7], [colonna, 42, 6], [stendardo, 46, 4], [tavolino, 96, 4], [piccione, 34, 10], [gatto, 40, 6], [borsaNera, 42, 7], [zaino, 38, 6], [lampione, 34, 4]],
  },
  {
    id: 'tremartiri', nome: 'Piazza Tre Martiri', inizio: 416, passo: 46, vuoto: .92,
    fissi: [{ fn: tempietto, x: 1130, y: 590, s: 1.15, largo: 95, sotto: 90 }], alti: [banco],
    sfondo(c, r) { cielo(c, 390, '#82c8ea', '#fdf0d4'); nuvola(c, 260, 70, 1.1); palazzi(c, r, 388, ['#f5d58c', '#e99a86', '#f3e3c3', '#efc6b8', '#f0b98a']); posa(c, torreOrologio, 640, 394, 1.12); selciato(c, 390, '#e9cfb4', '#cdae90'); },
    cose: [[gente.citta, 48, 34], [senatore, 48, 5], [legionario, 62, 4], [banco, 166, 3.4], [tavolino, 96, 6], [cameriere, 52, 4], [bici, 84, 7], [scooter, 90, 4], [carrello, 92, 2], [fiori, 44, 5], [piccione, 34, 9], [gatto, 40, 6], [borsaNera, 42, 8], [zaino, 38, 6], [lampione, 34, 4], [offerta, 56, 2]],
  },
  {
    id: 'anfiteatro', nome: 'Anfiteatro romano', inizio: 414, passo: 45, vuoto: .92,
    sfondo(c, r) {
      cielo(c, 390, '#f6a764', '#fff0c9'); punto(c, 1300, 110, 44, '#fff6d4'); for (let i = 0; i < 15; i++) posa(c, pino, 40 + i * 112, 330, tra(r, 1.1, 1.5), r); posa(c, rovine, 800, 392, 1.22, r);
      c.fillStyle = '#e3c48c'; c.fillRect(0, 386, W, H); granelli(c, r, 396, ['#d1ae72', '#f0d9a8', '#c29d62', '#a9b56a'], 1600, 8); for (const [a, b] of [[640, 210], [470, 150]]) { c.beginPath(); c.ellipse(800, 800, a, b * 1.6, 0, 0, 7); c.lineWidth = 12; c.strokeStyle = 'rgba(160,110,60,.35)'; c.stroke(); }
    },
    cose: [[legionario, 62, 22], [senatore, 48, 16], [gente.citta, 48, 10], [biga, 136, 6], [colonna, 42, 10], [anfora, 34, 12], [stendardo, 46, 4], [sasso, 46, 8], [cinghiale, 84, 4], [gatto, 40, 6], [corvo, 44, 5], [cassaLegno, 66, 4], [barile, 46, 4], [borsaNera, 42, 3]],
  },
  {
    id: 'capodanno', nome: 'Capodanno in piazza', inizio: 392, passo: 46, vuoto: .92,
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
    id: 'castello', nome: 'Castel Sismondo', inizio: 416, passo: 45, vuoto: .92,
    sfondo(c, r) {
      cielo(c, 390, '#3f3a7a', '#f29a6b'); for (let i = 0; i < 60; i++) punto(c, r() * W, r() * 150, tra(r, .8, 2), '#fff'); punto(c, 250, 100, 38, '#fff3cf'); punto(c, 236, 92, 34, '#5a4a80');
      palazzi(c, r, 384, ['#7a5688', '#8d5f78', '#93697a'], true); posa(c, castelSismondo, 800, 394, 1.12); c.fillStyle = '#7f9a5a'; c.fillRect(0, 388, W, H); for (let i = 0; i < 1100; i++) { const x = r() * W, y = tra(r, 400, H); filo(c, [[x, y], [x + 3, y - 8]], 2, uno(r, ['#64803f', '#9ab56f', '#577238']), 0); }
      c.fillStyle = '#c9ae84'; c.beginPath(); c.moveTo(750, 390); c.lineTo(850, 390); c.bezierCurveTo(900, 700, 1250, 800, 1100, H); c.lineTo(700, H); c.bezierCurveTo(900, 800, 700, 700, 750, 390); c.fill();
    },
    cose: [[cavaliere, 62, 26], [gente.gala, 48, 10], [gente.citta, 48, 8], [tenda, 132, 4], [stendardo, 46, 7], [barile, 46, 8], [cassaLegno, 66, 6], [sacchi, 70, 5], [catasta, 104, 3], [cinghiale, 84, 4], [corvo, 44, 8], [gatto, 40, 7], [borsaNera, 42, 4], [cassetta, 58, 3], [anfora, 34, 4]],
  },
  {
    id: 'bosco', nome: 'Casa nera nel bosco', inizio: 400, passo: 46, vuoto: .96,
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
    id: 'notterosa', nome: 'Notte Rosa', inizio: 420, passo: 44, vuoto: .9,
    sfondo(c, r) {
      cielo(c, 330, '#3a0f4a', '#ff6fae'); for (let i = 0; i < 80; i++) punto(c, r() * W, r() * 170, tra(r, .7, 2), '#fff'); for (let i = 0; i < 8; i++) { const x = 80 + i * 205 + tra(r, -40, 40), y = tra(r, 44, 130), q = tra(r, 40, 66), f = uno(r, ['#ff8fd0', '#ffd0ea', '#ff4f9a', '#fff']); for (let a = 0; a < 20; a++) { const C = Math.cos(a * .314), Z = Math.sin(a * .314); filo(c, [[x + C * q * .3, y + Z * q * .3], [x + C * q, y + Z * q]], 3, f, 0); punto(c, x + C * q * 1.14, y + Z * q * 1.14, 2.6, '#fff'); } }
      c.fillStyle = '#6a2a7a'; c.fillRect(0, 296, W, 110); for (let i = 0; i < 100; i++) { const x = r() * W, y = tra(r, 304, 392); filo(c, [[x, y], [x + tra(r, 14, 48), y]], 2.4, uno(r, ['rgba(255,170,215,.7)', 'rgba(255,255,255,.4)']), 0); } posa(c, ruota, 1180, 384, 1.12, r, true); posa(c, grandHotel, 380, 384, .82);
      c.fillStyle = '#d79ab8'; c.fillRect(0, 384, W, H); granelli(c, r, 392, ['#c583a6', '#ecb8d0', '#ff8fd0', '#fff', '#b06f97'], 1500, 7);
    },
    cose: [[gente.rosa, 48, 44], [cuoriPalloncini, 60, 6], [fenicottero, 72, 6], [cocktail, 58, 7], [ombrellone, 92, 3], [cassa, 60, 6], [cabina, 80, 2], [riscio, 126, 2], [ciambella, 56, 5], [palla, 32, 4], [borsaNera, 42, 7], [zaino, 38, 5], [foca, 80, 3], [gatto, 40, 4], [lampione, 34, 2]],
  },
  {
    id: 'miniatura', nome: 'Rimini in miniatura', inizio: 392, passo: 45, vuoto: .94,
    sfondo(c, r) {
      cielo(c, 370, '#64bdec', '#e9f6ec'); nuvola(c, 200, 70, 1.2); nuvola(c, 820, 60, 1); nuvola(c, 1330, 80, 1.2); for (let i = 0; i < 17; i++) posa(c, pino, i * 100, 366, tra(r, 1.0, 1.4), r); posa(c, ruota, 330, 366, .9, r); posa(c, grandHotel, 1100, 366, .75);
      c.fillStyle = '#86bb5c'; c.fillRect(0, 360, W, H); for (let i = 0; i < 1300; i++) { const x = r() * W, y = tra(r, 372, H); filo(c, [[x, y], [x + 3, y - 8]], 2, uno(r, ['#6fa24a', '#a9d27a', '#7fb055']), 0); }
      for (const [y, a] of [[520, 40], [760, -50], [1020, 46]]) { c.beginPath(); c.moveTo(-20, y); c.bezierCurveTo(500, y + a * 2, 1000, y - a * 2, W + 20, y); c.lineWidth = 46; c.strokeStyle = '#e9dcc0'; c.stroke(); }
    },
    cose: [[gente.citta, 48, 24], [mini(arcoAugusto, .4), 130, 5], [mini(fontanaPigna, .55), 104, 4], [mini(grandHotel, .27), 186, 3], [mini(faro, .5), 58, 5], [mini(ruota, .42), 140, 3], [mini(tempietto, .55), 74, 4], [mini(tempioMalatestiano, .34), 154, 4], [mini(castelSismondo, .2), 200, 3], [mini(torreOrologio, .36), 150, 3], [mini(ponteTiberio, .13), 190, 3], [mini(arengo, .32), 146, 2], [mini(quattroCavalli, .45), 104, 3], [cespuglio, 72, 5], [fiori, 44, 5], [gatto, 40, 5], [borsaNera, 42, 6], [zaino, 38, 5]],
  },
  {
    id: 'raduno', nome: 'Raduno dei sosia', inizio: 384, passo: 46, vuoto: 1.0,
    sfondo(c, r) {
      cielo(c, 200, '#69bfe8', '#dff3ea'); nuvola(c, 240, 60, 1.2); nuvola(c, 980, 50, 1); palazzi(c, r, 320, ['#f0b98a', '#f5d58c', '#e99a86', '#f3e3c3']);
      c.fillStyle = '#8fbf62'; c.fillRect(0, 316, W, H); for (let i = 0; i < 1500; i++) { const x = r() * W, y = tra(r, 330, H); filo(c, [[x, y], [x + 3, y - 9]], 2, uno(r, ['#6fa24a', '#a9d27a', '#7fb055']), 0); }
      for (let x = -30; x < W; x += 190) { c.beginPath(); c.moveTo(x, 262); c.quadraticCurveTo(x + 95, 312, x + 190, 262); c.lineWidth = 2.5; c.strokeStyle = INK; c.stroke(); for (let t = .06; t < .95; t += .125) { const X = x + 190 * t, Y = 262 + 100 * t * (1 - t); pol(c, [[X, Y], [X + 17, Y + 2], [X + 8, Y + 22]], uno(r, VIVI.slice(0, 7)), 2); } }
    },
    cose: [[gente.citta, 48, 26], [cuccia, 84, 7], [ciotola, 44, 9], [osso, 42, 9], [palla, 32, 6], [idrante, 40, 5], [cespuglio, 72, 5], [panchina, 100, 3], [borsaNera, 42, 6], [offerta, 56, 0.01], [zaino, 38, 5], [gatto, 40, 4], [fiori, 44, 4]],
  },
];
// La difficoltà cresce con la posizione nell'elenco: grande = taglia della Cami, sosia = quanti cani simili, coperta = quanto è nascosta.
SCENE.forEach((s, i) => {
  const t = i / (SCENE.length - 1);
  s.livello = i + 1; s.grande = 1.12 - .36 * t; s.coperta = .22 + .22 * t; s.sosia = s.id === 'raduno' ? 95 : Math.round(3 + 27 * t ** 1.3); s.difficili = i >= 12;
});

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
  const S = scena.ubriaca ? 2 : 1.5, tela = document.createElement('canvas'), c = tela.getContext('2d', { willReadFrequently: true });
  const conta = (p, z) => { const [a, b, d, e] = z, X = p.gira > 0 ? a : 1 - d, q = c.getImageData(Math.floor(X * p.w * S), Math.floor(b * p.h * S), Math.max(1, Math.floor((d - a) * p.w * S)), Math.max(1, Math.floor((e - b) * p.h * S))).data; let n = 0; for (let i = 3; i < q.length; i += 4) if (q[i] > 120) n++; return n; };
  const cerca = (nome, evita) => {
  const pos = POSE[nome]; let migliore = null;
  for (let t = 0; t < 240; t++) {
    const p = cane(nome, tra(r, 80, W - 80), uno(r, file.slice(1, -3)) + 14, pos);
    if (sosia.some(q => Math.hypot(p.x - q.x, p.y - q.y) < Math.min(120, spazio * .55)) && (migliore || t < 110)) continue;
    if (evita.some(q => Math.hypot(p.x - q.x, p.y - q.y) < 130) && (migliore || t < 110)) continue;
    let extra = null; if (pos.davanti) { const d = pos.davanti; extra = { x: p.x + d.x * p.w * p.gira, y: p.y + d.y, s: prospettiva(p.y) * d.s * scena.grande, gira: 1, fn: d.fn, seme: 7 }; }
    tela.width = Math.ceil(p.w * S); tela.height = Math.ceil(p.h * S);
    c.setTransform(S, 0, 0, S, -(p.x - p.w / 2) * S, -(p.y - p.h) * S); disegnaPezzo(c, p);
    const tutto = conta(p, [0, 0, 1, 1]), muso = conta(p, pos.testa);
    c.globalCompositeOperation = 'destination-out'; if (extra) disegnaPezzo(c, extra);
    for (const q of pezzi) if (q.y > p.y && q.y < p.y + 260 && Math.abs(q.x - p.x) < (q.largo || 150)) disegnaPezzo(c, q);
    const v = conta(p, [0, 0, 1, 1]) / tutto, m = conta(p, pos.testa) / muso;
    const voto = m < .8 ? m - 1 : 1 - Math.abs(v - (1 - scena.coperta));
    if (!migliore || voto > migliore.voto) { migliore = { p, extra, voto, v, m }; if (scena.ubriaca) { p.ritaglio = document.createElement('canvas'); p.ritaglio.width = tela.width; p.ritaglio.height = tela.height; p.ritaglio.getContext('2d').drawImage(tela, 0, 0); } }
    if (m >= .82 && Math.abs(v - (1 - scena.coperta)) < .1) break;
  }
  return migliore;
  };
  if (scena.ubriaca) { // tanti nascondigli già pronti: ognuno è la Cami ritagliata da ciò che le sta davanti
    const libere = Object.keys(POSE).filter(n => !POSE[n].davanti), posti = [], prese = [];
    for (let i = 0; i < 18; i++) { const b = cerca(libere[i % libere.length], posti); if (b && b.m >= .75) { posti.push(b.p); prese.push(b); } }
    return { pezzi, cami: posti[0], posti, sosia, visibile: prese[0].v, muso: Math.min(...prese.map(b => b.m)) };
  }
  const migliore = cerca(uno(r, Object.keys(POSE)), []), { p, extra } = migliore;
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
