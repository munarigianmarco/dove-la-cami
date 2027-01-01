// Menu, zoom, tocchi, cronometro e schermata finale.
{
  const $ = id => document.getElementById(id);
  const NOMI = [...Object.keys(POSE), ...SOSIA, ...SOSIA_DIFFICILI];
  const memoria = { leggi(k) { try { return JSON.parse(localStorage.getItem('cami-' + k)); } catch { return null; } }, scrivi(k, v) { try { localStorage.setItem('cami-' + k, JSON.stringify(v)); } catch { } } };
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const cache = {};
  let stile = memoria.leggi('stile') === 'toon' ? 'toon' : 'foto', partita = null;

  function carica(st) {
    return cache[st] ??= Promise.all(NOMI.map(n => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok([n, i]); i.onerror = no; i.src = `img/${st}/${n}.webp`; }))).then(Object.fromEntries);
  }
  const tempo = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  /* ---------- voci ---------- */
  // "dove" apre la partita, "eccola" festeggia il ritrovamento, le altre arrivano ogni tanto mentre si cerca.
  const VOCI = ['dove', 'cami', 'camilla', 'eccola', 'sosia'], suoni = {}, GIRO = 73.846; // durata esatta del giro di musica
  let brano = null, volMusica = null, senzaMusica = memoria.leggi('musica') === false;
  let turno = 0, audio = null, inCorso = null, muto = memoria.leggi('muto') === true, prossima = 0, ultima = '';
  // I telefoni permettono l'audio solo dopo un tocco: per questo si accende da qui.
  // iPhone: con la levetta su silenzioso il Web Audio tace, mentre gli elementi <audio> si sentono come un video.
  // Perciò lì voci e musica passano da due elementi <audio>, "sbloccati" al primo tocco. (Il volume non è regolabile: la musica ha un file già basso.)
  const iphone = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let elVoce = null, elMusica = null, sbloccati = false, vuoto = '';
  function silenzio() { if (vuoto) return vuoto; const n = 1600, b = new Uint8Array(44 + n).fill(128), d = new DataView(b.buffer), w = (o, x) => [...x].forEach((k, i) => b[o + i] = k.charCodeAt(0)); w(0, 'RIFF'); d.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); w(36, 'data'); d.setUint32(40, n, true); return vuoto = 'data:audio/wav;base64,' + btoa(String.fromCharCode(...b)); }
  function accendiIphone() {
    if (muto && senzaMusica) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { }
    if (!elVoce) { elVoce = new Audio(); elMusica = new Audio(); elMusica.loop = true; for (const e of [elVoce, elMusica]) { e.preload = 'auto'; e.setAttribute('playsinline', ''); } for (const n of VOCI) scarica(n); }
    if (!sbloccati) { sbloccati = true; for (const e of [elVoce, elMusica]) { e.src = silenzio(); e.play().catch(x => { if (x?.name === 'NotAllowedError') sbloccati = false; }); } }
    if (partita) musica();
  }
  const negato = x => { if (x?.name === 'NotAllowedError') { sbloccati = false; avviso('Tocca lo schermo per attivare l’audio'); } };
  const indirizzi = {}, byte = {}, scarica = n => byte[n] ??= fetch(`audio/${n}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(() => { delete byte[n]; return null; });
  function prepara(n) { const a = audio; return scarica(n).then(b => b && new Promise((ok, no) => a.decodeAudioData(b.slice(0), ok, no))).catch(() => null); }
  function accendi() {
    if (iphone) return accendiIphone();
    // dopo una telefonata o un cambio di app l'iPhone può lasciare l'audio "acceso" ma bloccato: in quel caso si ricrea
    if (audio && (audio.state === 'closed' || (audio.state === 'running' && audio.currentTime === fermoA))) { fermaMusica(); zitto(); audio.close?.().catch(() => { }); audio = null; }
    if (!audio) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; audio = new A(); fermoA = -1; for (const n of [...VOCI, 'musica']) suoni[n] = prepara(n); }
    if (audio.state !== 'running') audio.resume?.().catch(() => { });
    if (!brano && partita) musica();
  }
  // Se l'audio non è ancora partito lo dice, invece di restare muto.
  setInterval(() => { if (!audio || document.hidden) return; fermoA = audio.state === 'running' ? (audio.currentTime === ultimoT ? audio.currentTime : -1) : -1; ultimoT = audio.currentTime; if (partita && !partita.trovata && partita.secondi === 4 && !(muto && senzaMusica) && (audio.state !== 'running' || fermoA >= 0)) avviso('Tocca lo schermo per attivare l’audio'); }, 1000);
  let ultimoT = -1;
  function zitto() { if (iphone) { if (inCorso) elVoce.pause(); inCorso = null; return; } try { inCorso?.stop(); } catch { } inCorso = null; }
  async function voce(nome, volume, valida = () => true) {
    if (iphone) {
      if (!elVoce || muto) return; const b = await scarica(nome); if (muto || !valida()) return;
      indirizzi[nome] ??= b && URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' }));
      elVoce.src = indirizzi[nome] || `audio/${nome}.mp3`; elVoce.play().catch(negato); inCorso = elVoce; (window.CAMI.voci ??= []).push(nome); return;
    }
    if (!audio || muto) return; const b = await suoni[nome]; if (!b || muto || !valida()) return;
    zitto(); const s = audio.createBufferSource(), g = audio.createGain(); s.buffer = b; g.gain.value = volume; s.connect(g).connect(audio.destination); s.start(); inCorso = s; abbassa(b.duration); (window.CAMI.voci ??= []).push(nome);
  }
  // La musica si abbassa quando parla qualcuno e poi risale.
  const VOLUME = .13;
  function abbassa(d) { if (!volMusica) return; const g = volMusica.gain, t = audio.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(VOLUME * .35, t, .06); g.setTargetAtTime(VOLUME, t + d, .3); }
  async function musica() {
    if (iphone) { if (!elMusica || senzaMusica || $('gioco').hidden) return; if (!brano) { elMusica.src = 'audio/musica-iphone.mp3'; brano = elMusica; } if (elMusica.paused) elMusica.play().catch(negato); return; }
    const mio = turno; if (!audio || senzaMusica || brano) return; const b = await suoni.musica; if (!b || senzaMusica || brano || mio !== turno || $('gioco').hidden) return;
    brano = audio.createBufferSource(); volMusica = audio.createGain(); brano.buffer = b; brano.loop = true; brano.loopStart = .2; brano.loopEnd = .2 + GIRO; volMusica.gain.setValueAtTime(0, audio.currentTime); volMusica.gain.setTargetAtTime(VOLUME, audio.currentTime, .5); brano.connect(volMusica).connect(audio.destination); brano.start();
  }
  function fermaMusica() { if (iphone) { if (brano) elMusica.pause(); brano = null; return; } try { brano?.stop(); } catch { } brano = volMusica = null; }
  function mostraMusica() { $('musica').setAttribute('aria-pressed', !senzaMusica); $('musica').setAttribute('aria-label', senzaMusica ? 'Accendi la musica' : 'Spegni la musica'); }
  $('musica').onclick = () => { senzaMusica = !senzaMusica; memoria.scrivi('musica', !senzaMusica); if (senzaMusica) fermaMusica(); else { accendi(); musica(); } mostraMusica(); };
  mostraMusica();
  const pausa = () => 5 + Math.floor(Math.random() * 5); // secondi tra una voce e l'altra
  function richiamo() { const n = uno(Math.random, ['cami', 'camilla', 'camilla', 'cami', 'dove'].filter(n => n !== ultima)), g = partita; ultima = n; voce(n, .55, () => partita === g && !g.trovata); }
  function mostraMuto() { $('muto').setAttribute('aria-pressed', !muto); $('muto').setAttribute('aria-label', muto ? 'Accendi le voci' : 'Spegni le voci'); }
  $('muto').onclick = () => { muto = !muto; memoria.scrivi('muto', muto); if (muto) zitto(); accendi(); if (!muto) voce('cami', .8); mostraMuto(); };
  mostraMuto(); for (const e of ['touchend', 'pointerup', 'click', 'keyup']) addEventListener(e, accendi, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { zitto(); if (iphone) elMusica?.pause(); audio?.suspend?.().catch(() => { }); } else if (audio || elVoce) accendi(); });

  // L'ora la dà il sito, non il telefono: così non basta spostare l'orologio per aprire prima la Stagione 2.
  let scarto = 0; const ora = () => Date.now() + scarto;
  fetch(location.pathname, { method: 'HEAD', cache: 'no-store' }).then(r => { const d = Date.parse(r.headers.get('date')); if (d && Math.abs(d - Date.now()) > 90000) { scarto = d - Date.now(); mostraStile(); } }).catch(() => { });
  // Livelli a catena: uno è aperto se è già stato completato (con la Cami vera o cartoon) o se lo sono tutti i precedenti della stessa categoria.
  const fatta = s => ['foto', 'toon'].some(k => memoria.leggi(`${s.id}-${k}`)), inTempo = s => !s.apre || ora() >= s.apre, aperta = s => !s.lista || inTempo(s) && (fatta(s) || s.lista.slice(0, s.livello - 1).every(fatta));
  const ZONE = ['scene', 'mondo', 'avventure', 'stagione']; let zona = ZONE.includes(memoria.leggi('zona')) ? memoria.leggi('zona') : 'scene';
  const LISTE = { scene: RIMINI, mondo: MONDO, avventure: AVVENTURE, stagione: STAGIONE2 }, viste = new Set();
  const TUTTE = [...SCENE, DRUNK, POLIZZI, ...AVVENTURE, ...STAGIONE2], decimi = t => t.toFixed(1).replace('.', ','), durata = (s, t) => s.limite ? `${decimi(t)} secondi` : tempo(t);

  /* ---------- menu ---------- */
  function mostraStile() {
    for (const b of document.querySelectorAll('[data-stile]')) b.setAttribute('aria-pressed', b.dataset.stile === stile);
    $('eroe').src = `img/${stile}/busto.webp`;
    for (const s of TUTTE) { const t = memoria.leggi(`${s.id}-${stile}`); $('rec-' + s.id).textContent = t ? `Record ${durata(s, t)}` : s.limite ? 'Mai trovata in tempo' : s.lista && fatta(s) ? 'Completato' : 'Ancora da trovare'; }
    for (const lista of Object.values(LISTE)) { const da = lista.findIndex(s => !fatta(s)) + 1; for (const s of lista) { const b = $('s-' + s.id), chiusa = !aperta(s), a = s.livello - 1; b.classList.toggle('chiusa', chiusa); b.classList.toggle('fatta', fatta(s)); b.setAttribute('aria-disabled', chiusa); if (!inTempo(s)) $('rec-' + s.id).textContent = 'Si apre sabato alle 14'; else if (chiusa) $('rec-' + s.id).textContent = da === a ? `Completa il livello ${a}` : `Completa i livelli ${da}-${a}`; else if (!viste.has(s)) { viste.add(s); occhio.observe(b); } } }
    mostraProgresso();
  }
  let attesa = null; // conto alla rovescia della Stagione 2
  function contaAttesa() {
    const manca = Math.max(0, Math.ceil((APERTURA - ora()) / 1000)), chiusa = manca > 0; if (attesa !== null && attesa !== chiusa) { attesa = chiusa; mostraStile(); } attesa = chiusa;
    $('attesa2').hidden = zona !== 'stagione' || !chiusa; $('progresso').hidden = zona === 'stagione' && chiusa; $('regola').hidden = zona === 'stagione' && chiusa; if (!chiusa) return;
    [manca / 3600, manca / 60 % 60, manca % 60].forEach((n, i) => $('attesa2').querySelectorAll('b')[i].textContent = String(Math.floor(n)).padStart(2, '0'));
  }
  setInterval(contaAttesa, 250);
  function mostraProgresso() { contaAttesa(); const l = LISTE[zona], n = l.filter(fatta).length; $('progresso').style.setProperty('--p', n / l.length); $('progresso').firstElementChild.textContent = n === l.length ? 'Tutti completati! La Camilla è fiera di te' : `${n} livelli completati su ${l.length}`; }
  for (const [id, lista] of Object.entries(LISTE)) {
    $(id).innerHTML = lista.map((s, i) => `<button class="scena" id="s-${s.id}" style="--h:${i * 47 % 360}"><canvas></canvas><em>${i + 1}${s.paese || s.targa ? '. ' + (s.paese || s.targa) : ''}</em><svg class="lucchetto" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10.500" width="16" height="11" rx="2.500"/><path d="M7.500 10.500V7.500a4.500 4.500 0 0 1 9 0v3"/></svg><span><b>${s.nome}</b><i id="rec-${s.id}"></i></span></button>`).join('');
    for (const s of lista) $('s-' + s.id).onclick = () => { if (aperta(s)) return gioca(s); const b = $('s-' + s.id); b.classList.remove('scossa'); void b.offsetWidth; b.classList.add('scossa'); };
  }
  const speciale = (s, targa, testo, posa) => `<button class="scena" id="s-${s.id}"><canvas></canvas><em>${targa}</em><span><b>${s.nome}</b>${testo}<i id="rec-${s.id}"></i></span><img src="img/toon/${posa}.webp" alt=""></button>`;
  $('ubriaca').innerHTML = speciale(DRUNK, 'Impossibile', 'Ha bevuto un po’ troppo alla festa della birra. Buona fortuna.', 'sorriso') + speciale(POLIZZI, 'Contro il tempo', 'Sagra delle Nocciole, in cima alle Madonie. Hai solo 20 secondi.', 'profilo');
  for (const s of [DRUNK, POLIZZI]) $('s-' + s.id).onclick = () => gioca(s);
  for (const b of document.querySelectorAll('[data-stile]')) b.onclick = () => { stile = b.dataset.stile; memoria.scrivi('stile', stile); mostraStile(); };
  function mostraZona() { for (const b of document.querySelectorAll('[data-zona]')) b.setAttribute('aria-pressed', b.dataset.zona === zona); for (const z of ZONE) $(z).hidden = zona !== z; mostraProgresso(); }
  for (const b of document.querySelectorAll('[data-zona]')) b.onclick = () => { zona = b.dataset.zona; memoria.scrivi('zona', zona); mostraZona(); };
  // Le anteprime si disegnano solo quando la scheda sta per comparire, una alla volta.
  const coda = []; let alLavoro = false;
  async function lavora() { if (alLavoro) return; alLavoro = true; const im = await carica('toon'); while (coda.length) { const s = coda.shift(), comp = componi(s, 11, im); comp.pezzi = comp.pezzi.filter(p => !p.img); dipingi($('s-' + s.id).firstChild, s, 11, comp, .32); await new Promise(f => setTimeout(f, 10)); } alLavoro = false; }
  const occhio = new IntersectionObserver(v => { for (const e of v) if (e.isIntersecting) { occhio.unobserve(e.target); coda.push(TUTTE.find(s => 's-' + s.id === e.target.id)); } lavora(); }, { rootMargin: '300px' });
  for (const s of [DRUNK, POLIZZI]) occhio.observe($('s-' + s.id));
  mostraStile(); mostraZona();

  /* ---------- vista ---------- */
  const tela = $('tela'), c = tela.getContext('2d'), mondo = document.createElement('canvas');
  const v = { x: W / 2, y: H / 2, z: 1, min: 1 };
  let sporco = false, dpr = 1;
  const disegna = () => { if (!sporco) { sporco = true; requestAnimationFrame(fotogramma); } };
  function limita() {
    const w = tela.clientWidth, h = tela.clientHeight; v.min = Math.max(w / W, h / H); v.z = Math.min(Math.max(v.z, v.min), Math.max(4, v.min * 3));
    const a = w / 2 / v.z, b = h / 2 / v.z; v.x = Math.min(Math.max(v.x, a), W - a); v.y = Math.min(Math.max(v.y, b), H - b);
  }
  function misura() { dpr = Math.min(devicePixelRatio || 1, 2.5); tela.width = tela.clientWidth * dpr; tela.height = tela.clientHeight * dpr; limita(); disegna(); }
  const aMondo = (x, y) => [v.x + (x - tela.clientWidth / 2) / v.z, v.y + (y - tela.clientHeight / 2) / v.z];
  function zoom(f, x = tela.clientWidth / 2, y = tela.clientHeight / 2) { const [a, b] = aMondo(x, y); v.z *= f; limita(); const [d, e] = aMondo(x, y); v.x += a - d; v.y += b - e; limita(); disegna(); }

  let effetti = [];
  function fotogramma(ora) {
    sporco = false; if (!partita) return;
    const w = tela.clientWidth, h = tela.clientHeight;
    c.setTransform(dpr * v.z, 0, 0, dpr * v.z, dpr * (w / 2 - v.x * v.z), dpr * (h / 2 - v.y * v.z));
    c.imageSmoothingQuality = 'high'; c.drawImage(mondo, 0, 0, W, H); if (partita.comp.posti) disegnaUbriaca(ora);
    effetti = effetti.filter(e => { const t = (ora - (e.da ??= ora)) / e.dura; if (t >= 1 && !e.resta) return false; e.fn(Math.min(t, 1)); return true; });
    if (effetti.some(e => ora - e.da < e.dura)) disegna();
  }
  const cerchio = (x, y, q, col, l) => { c.beginPath(); c.arc(x, y, q, 0, 7); c.lineWidth = l; c.strokeStyle = col; c.stroke(); };
  const buio = (x, y, q, a) => { c.fillStyle = `rgba(30,12,24,${a})`; c.beginPath(); c.rect(0, 0, W, H); c.moveTo(x + q, y); c.arc(x, y, q, 0, Math.PI * 2); c.fill('evenodd'); };

  /* ---------- partita ---------- */
  const ATTESA_AIUTO = 30; // secondi di gioco prima dell'unico aiutino; nella sfida in due non c'è
  async function gioca(scena, seme = Math.floor(Math.random() * 1e9), prima = 0, opz = {}) {
    if (!CAMI.gara && !aperta(scena)) return menu(); const st = opz.stile || stile;
    const mio = ++turno; accendi(); zitto(); partita = null; fermo = 0; effetti = [];
    $('menu').hidden = true; $('gioco').hidden = false; $('fine').hidden = true; $('attesa').hidden = false; $('titolo').textContent = scena.nome; $('tempo').textContent = '0:00'; avviso('');
    scrollTo(0, 0);
    try {
      const im = await carica(st); await new Promise(f => setTimeout(f, 40)); if (mio !== turno) return;
      const comp = componi(scena, seme, im); dipingi(mondo, scena, seme, comp, 2);
      const g = partita = { scena, seme, stile: st, comp, secondi: prima, aiutoUsato: false, aspetta: scena.limite ? 0 : ATTESA_AIUTO, trovata: false, resto: scena.limite, ferma: !!scena.limite, ubriaca: comp.posti && { via: null, salti: 0, pronta: Date.now() + 5000 } };
      mostraAiuto(); $('gioco').classList.toggle('fretta', !!scena.limite); $('gioco').classList.remove('ultimi'); if (scena.limite) { $('tempo').textContent = decimi(scena.limite); contoAllaRovescia(g); }
      prossima = pausa(); ultima = 'dove'; musica(); voce('dove', .9, () => partita === g && !g.trovata);
    } catch { delete cache[st]; $('attesa').hidden = true; return avviso('Le foto non si sono caricate. Controlla la connessione e riprova.', true); }
    $('attesa').hidden = true; $('chi').src = `img/${st}/sorriso.webp`;
    v.z = 0; v.x = W / 2; v.y = H / 2; misura(); if (matchMedia('(max-width:700px)').matches) zoom(1.25);
    avviso(prima || CAMI.gara || scena.limite ? '' : 'Trascina, ingrandisci e tocca la Cami');
  }
  setInterval(() => { if (partita && !partita.trovata && !document.hidden) { if (partita.resto !== undefined) { if (!partita.ferma && --prossima <= 0) { prossima = pausa(); richiamo(); } return; } if (CAMI.gara) partita.secondi = CAMI.gara.secondi(); else partita.secondi++; if (partita.aspetta > 0) { partita.aspetta--; mostraAiuto(); } $('tempo').textContent = tempo(partita.secondi); if (partita.ubriaca) barcolla(); if (--prossima <= 0) { prossima = pausa(); richiamo(); } } }, 1000);

  let tAvviso; function avviso(t, resta) { clearTimeout(tAvviso); $('avviso').textContent = t; $('avviso').hidden = !t; if (t && !resta) tAvviso = setTimeout(() => $('avviso').hidden = true, 2600); }

  let fermo = 0; // nella sfida gli errori non costano tempo ma bloccano i tocchi
  /* ---------- contro il tempo ---------- */
  function contoAllaRovescia(g) {
    let n = 3; const e = $('conto'); e.hidden = false; e.textContent = n;
    const t = setInterval(() => { if (partita !== g) { clearInterval(t); if (!CAMI.gara) e.hidden = true; return; } if (--n > 0) return e.textContent = n; clearInterval(t); e.hidden = true; g.ferma = false; }, 800);
  }
  let battuta = performance.now();
  setInterval(() => {
    const ora = performance.now(), passo = Math.min(.5, (ora - battuta) / 1000); battuta = ora; const g = partita;
    if (!g || g.resto === undefined || g.trovata || g.ferma || document.hidden) return; togli(passo);
  }, 100);
  function togli(s) { const g = partita; g.resto = Math.max(0, g.resto - s); g.secondi = g.scena.limite - g.resto; $('tempo').textContent = decimi(g.resto); $('gioco').classList.toggle('ultimi', g.resto <= 5); if (g.resto <= 0) scaduto(); }
  function scaduto() {
    const g = partita; if (g.trovata) return; g.trovata = true; dita.clear(); $('gioco').classList.remove('ultimi'); voce('dove', 1); avviso('Tempo scaduto! Era qui…');
    mostraCami(g, false); setTimeout(() => { if (partita === g) esito('Tempo scaduto!', 'cuccia', 'Ti è scappata', 'La Cami se la dorme ancora in piazza.', 'Riprova'); }, calmo ? 1500 : 3000);
  }
  // Il livello dopo; se è ancora chiuso, il primo da completare.
  const dopo = s => { const l = s.lista || RIMINI, p = l[s.lista ? s.livello : 0]; return p && !aperta(p) ? l.find(x => !fatta(x)) : p; };
  function esito(titolo, posa, grande, piccolo, bottone) { $('bravo').textContent = titolo; $('foto').src = `img/${partita.stile}/${posa}.webp`; $('ris').textContent = grande; $('rec').textContent = piccolo; $('ancora').textContent = bottone; $('altra').textContent = !partita.scena.lista ? 'Vai ai livelli' : dopo(partita.scena) ? 'Livello successivo' : 'Guarda i tuoi livelli'; $('fine').hidden = false; $('ancora').focus({ preventScroll: true }); }

  /* ---------- Drunken Cami ---------- */
  // Si sposta di continuo, ma mai sotto gli occhi di chi gioca: se è fuori dallo schermo cambia posto di colpo;
  // se è inquadrata ma piccola, svanisce e ricompare altrove così piano che non si nota; se la si guarda da vicino resta ferma.
  const LENTA = 4200, PICCOLA = 62;
  const inVista = p => { const a = tela.clientWidth / 2 / v.z, b = tela.clientHeight / 2 / v.z; return Math.abs(p.x - v.x) < a + p.w / 2 && p.y > v.y - b && p.y - p.h < v.y + b; };
  function barcolla() {
    const g = partita, u = g.ubriaca; if (u.via || Date.now() < u.pronta || dita.size) return;
    const cami = g.comp.cami, vista = inVista(cami); if (vista && cami.h * v.z > PICCOLA) return;
    let scelte = g.comp.posti.filter(p => p !== cami && Math.hypot(p.x - cami.x, p.y - cami.y) > 260); const nascoste = scelte.filter(p => !inVista(p));
    if (nascoste.length && Math.random() < .5) scelte = nascoste; else if (scelte[0]?.h * v.z > PICCOLA) scelte = nascoste;
    if (!scelte.length) return; const p = uno(Math.random, scelte), lenta = vista || inVista(p);
    u.salti++; g.comp.cami = p; u.pronta = Date.now() + 3600 + Math.random() * 2200 + Math.min(8000, g.secondi * 30);
    if (lenta) { u.via = { da: cami, inizio: performance.now() }; disegna(); } else disegna();
  }
  function disegnaUbriaca(ora) {
    const g = partita, u = g.ubriaca; let t = 1;
    if (u.via) { t = Math.min(1, Math.max(0, (ora - u.via.inizio) / LENTA)); if (t >= 1) u.via = null; else disegna(); }
    const metti = (p, a) => { c.save(); c.globalAlpha = a; c.drawImage(p.ritaglio, p.x - p.w / 2, p.y - p.h, p.ritaglio.width / 2, p.ritaglio.height / 2); c.restore(); };
    if (u.via) metti(u.via.da, 1 - t); metti(g.comp.cami, t);
  }
  function dentro(p, x, y, m) { return x > p.x - p.w / 2 - m && x < p.x + p.w / 2 + m && y > p.y - p.h - m && y < p.y + m; }
  function tocca(sx, sy) {
    if (!partita || partita.trovata || partita.ferma) return; if (Date.now() < fermo) return avviso('Ancora un attimo…'); const [x, y] = aMondo(sx, sy), m = Math.min(14, 10 / v.z);
    const via = partita.ubriaca?.via; if (via && dentro(via.da, x, y, m)) partita.comp.cami = via.da; // presa mentre se ne andava
    if (dentro(partita.comp.cami, x, y, m)) { if (via) partita.ubriaca.via = null; return trovata(); }
    const s = partita.comp.sosia.find(p => dentro(p, x, y, 0));
    const cronometro = partita.resto !== undefined, pena = cronometro ? '−1 secondo' : CAMI.gara ? 'Fermo 2 secondi' : '+3 secondi'; if (cronometro) { togli(1); if (partita.trovata) return; } else { if (CAMI.gara) fermo = Date.now() + 2000; else partita.secondi += 3; $('tempo').textContent = tempo(partita.secondi); }
    if (s) { voce('sosia', 1); prossima = Math.max(prossima, 5); }
    avviso(s ? `È un sosia! La Cami è nera. ${pena}` : `Qui non c’è. ${pena}`);
    effetti.push({ dura: 450, fn: t => { const q = 12 / v.z; c.globalAlpha = 1 - t; for (const k of [-1, 1]) { c.beginPath(); c.moveTo(x - q, y - q * k); c.lineTo(x + q, y + q * k); c.lineWidth = 6 / v.z; c.strokeStyle = '#d3202f'; c.lineCap = 'round'; c.stroke(); } c.globalAlpha = 1; } }); disegna();
  }
  function mostraAiuto() { const g = partita, b = $('aiuto'); b.hidden = !!CAMI.gara; b.classList.toggle('spento', g.aiutoUsato || g.aspetta > 0); b.textContent = g.aiutoUsato ? 'Aiutino usato' : g.aspetta > 0 ? `Aiutino tra ${g.aspetta}` : 'Aiutino'; }
  function aiuto() {
    if (!partita || partita.trovata || partita.ferma || CAMI.gara) return; if (partita.aiutoUsato) return avviso('Hai già usato l’aiutino'); if (partita.aspetta > 0) return avviso(`Prima cercala un po’: aiutino tra ${partita.aspetta} secondi`); const cronometro = partita.resto !== undefined; if (cronometro && partita.resto <= 5) return avviso('Troppo tardi per un aiutino!'); partita.aiutoUsato = true; mostraAiuto(); if (partita.ubriaca) { partita.ubriaca.via = null; partita.ubriaca.pronta = Date.now() + 7000; } const p = partita.comp.cami, q = 260, r = caso(partita.seme + 1), a = r() * 6.28, d = r() * q * .6;
    const x = p.x + Math.cos(a) * d, y = p.y - p.h / 2 + Math.sin(a) * d; if (cronometro) togli(5); else { partita.secondi += 15; $('tempo').textContent = tempo(partita.secondi); }
    v.z = v.min; limita(); if (tela.clientWidth < 700) { v.x = x; v.y = y; limita(); }
    avviso(cronometro ? 'È in questa zona. −5 secondi' : 'È in questa zona. +15 secondi'); effetti.push({ dura: 2600, fn: t => { const f = t < .8 ? 1 : (1 - t) * 5; buio(x, y, q, .6 * f); c.globalAlpha = f; cerchio(x, y, q, '#fff3df', 6 / v.z); c.globalAlpha = 1; } }); disegna();
  }
  function mostraCami(g, festa) { // zoom sul nascondiglio
    const p = g.comp.cami, y = p.y - p.h / 2, q = Math.max(p.w, p.h) * .72, da = { ...v }, z = Math.max(v.min, Math.min(tela.clientWidth, tela.clientHeight) / (q * 5)), r = caso(g.seme);
    const pezzetti = Array.from({ length: calmo || !festa ? 0 : 70 }, () => ({ a: r() * 6.28, d: tra(r, 40, 190), q: tra(r, 2, 5), f: uno(r, ['#d3202f', '#f7d038', '#fff', '#3f9c5a', '#2f86c9']) }));
    effetti = [{ dura: calmo ? 1 : 1300, resta: true, fn: t => {
      const e = Math.min(1, t * 2), s = 1 - (1 - e) ** 3; v.z = da.z + (z - da.z) * s; v.x = da.x + (p.x - da.x) * s; v.y = da.y + (y - da.y) * s; limita();
      buio(p.x, y, q, .62 * s); cerchio(p.x, y, q, '#fff3df', 4); cerchio(p.x, y, q + 5, '#d3202f', 6);
      for (const o of pezzetti) { const u = 1 - (1 - t) ** 2; c.fillStyle = o.f; c.globalAlpha = 1 - t; c.fillRect(p.x + Math.cos(o.a) * o.d * u, y + Math.sin(o.a) * o.d * u + 60 * t * t, o.q, o.q * 1.6); } c.globalAlpha = 1;
    } }]; disegna(); if (!calmo) setTimeout(disegna, 1320);
  }
  function trovata() {
    const g = partita; g.trovata = true; g.secondi = Math.max(g.secondi, g.scena.limite ? .1 : 1); // mai zero: un record a zero non conterebbe come completato
    $('gioco').classList.remove('ultimi'); avviso(''); voce('eccola', 1);
    const primaVolta = g.scena.lista && !fatta(g.scena), seguente = g.scena.lista?.[g.scena.livello], chiuso = seguente && !aperta(seguente), k = `${g.scena.id}-${g.stile}`, vecchio = memoria.leggi(k), nuovo = !CAMI.gara && (!vecchio || g.secondi < vecchio); if (nuovo) memoria.scrivi(k, g.secondi);
    mostraCami(g, true);
    if (CAMI.gara) return CAMI.gara.trovata();
    setTimeout(() => {
      if (partita !== g) return; let testo = nuovo ? (vecchio ? `Nuovo record! Prima era ${durata(g.scena, vecchio)}` : 'Primo record in questa scena') : `Il record è ${durata(g.scena, vecchio)}`;
      if (g.ubriaca) testo += `. Aveva cambiato nascondiglio ${g.ubriaca.salti === 1 ? 'una volta' : g.ubriaca.salti + ' volte'}: ci avevi fatto caso?`;
      if (g.scena.limite) testo = `${g.resto < 3 ? 'All’ultimo respiro' : 'Con ' + decimi(g.resto) + ' secondi d’avanzo'}. ${testo}`;
      if (chiuso && aperta(seguente)) testo = `Hai sbloccato il livello ${seguente.livello}: ${seguente.nome}!`; else if (primaVolta && g.scena.lista.every(fatta)) testo = 'Li hai completati tutti!';
      esito('Trovata!', 'busto', durata(g.scena, g.secondi), testo, 'Si nasconde ancora');
    }, calmo ? 700 : 1700);
  }
  function ferma() { turno++; partita = null; $('attesa').hidden = true; avviso(''); }
  let uscita = 0;
  function menu() {
    if (CAMI.gara) { if (Date.now() - uscita > 3000) { uscita = Date.now(); return avviso('Tocca ancora per abbandonare la sfida'); } CAMI.gara.esci(); }
    turno++; zitto(); fermaMusica(); partita = null; $('conto').hidden = true; $('gioco').classList.remove('ultimi'); $('gioco').hidden = true; $('menu').hidden = false; mostraStile();
  }
  $('esci').onclick = $('esci2').onclick = menu; $('aiuto').onclick = aiuto;
  $('piu').onclick = () => zoom(1.5); $('meno').onclick = () => zoom(1 / 1.5);
  $('ancora').onclick = () => gioca(partita.scena);
  $('altra').onclick = () => { const p = dopo(partita.scena); p ? gioca(p) : menu(); };

  /* ---------- dita, mouse, tastiera ---------- */
  const dita = new Map(); let mosso = 0;
  const pos = e => { const b = tela.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  tela.addEventListener('pointerdown', e => { if (partita?.trovata) return; tela.setPointerCapture(e.pointerId); if (!dita.size) mosso = 0; dita.set(e.pointerId, pos(e)); if (dita.size > 1) mosso = 99; });
  tela.addEventListener('pointermove', e => {
    const a = dita.get(e.pointerId); if (!a || !partita || partita.trovata) return; const b = pos(e);
    if (dita.size === 1) { mosso += Math.hypot(b[0] - a[0], b[1] - a[1]); if (mosso > 7) { v.x -= (b[0] - a[0]) / v.z; v.y -= (b[1] - a[1]) / v.z; limita(); disegna(); } }
    else { const o = [...dita].find(([k]) => k !== e.pointerId)[1], d1 = Math.hypot(a[0] - o[0], a[1] - o[1]), d2 = Math.hypot(b[0] - o[0], b[1] - o[1]); v.x -= (b[0] - a[0]) / 2 / v.z; v.y -= (b[1] - a[1]) / 2 / v.z; zoom(d2 / Math.max(d1, 1), (b[0] + o[0]) / 2, (b[1] + o[1]) / 2); }
    dita.set(e.pointerId, b);
  });
  tela.addEventListener('pointerup', e => { if (dita.delete(e.pointerId) && !dita.size && mosso <= 7) tocca(...pos(e)); });
  tela.addEventListener('pointercancel', e => dita.delete(e.pointerId));
  tela.addEventListener('wheel', e => { e.preventDefault(); if (partita && !partita.trovata) zoom(Math.exp(-e.deltaY * .0016), ...pos(e)); }, { passive: false });
  addEventListener('keydown', e => { if (!partita || partita.trovata) return; const s = 70 / v.z, m = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key]; if (m) { v.x += m[0]; v.y += m[1]; limita(); disegna(); e.preventDefault(); } else if (e.key === '+') zoom(1.4); else if (e.key === '-') zoom(1 / 1.4); });
  new ResizeObserver(() => { if (partita) misura(); }).observe(tela);

  // se la pagina si aggiorna da sola, riprende la partita in corso
  const hot = window.claude?.hot; hot?.snapshot?.(() => partita && !partita.trovata && !CAMI.gara && !partita.scena.limite ? { s: partita.scena.id, n: partita.seme, t: partita.secondi } : null);
  hot?.ready?.(d => { const s = TUTTE.find(s => s.id === d?.s); if (s) gioca(s, d.n, d.t); });
  window.CAMI = { voci: [], prova: () => prossima = 0, gara: null, gioca, menu, ferma, carica, stile: () => stile, stato: () => partita, suona: () => !!brano && (iphone ? !elMusica.paused : audio.state), elementi: () => [elVoce, elMusica], audio: () => audio, vista: v }; // utile per le prove
}
