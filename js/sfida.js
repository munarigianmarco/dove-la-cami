// Sfida in due: ognuno dal proprio telefono, stessi livelli e stessi nascondigli. Vince chi trova la Cami per primo in tutti.
// I due telefoni si parlano con piccoli messaggi MQTT su un server pubblico gratuito: nome, livello raggiunto e tempo.
{
  const $ = id => document.getElementById(id);
  const SERVER = window.SFIDA_SERVER || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
  const LETTERE = 'ABCDEFGHJKLMNPQRSTUVWXYZ', VERSIONE = 2, MAX = 40;
  const casuale = n => { const a = new Uint32Array(n); crypto.getRandomValues(a); return [...a]; };
  const anteprima = !window.SFIDA_SERVER && (!!window.claude || /claude/.test(location.hostname));
  const io = { id: casuale(2).map(n => n.toString(36)).join(''), nome: '', passo: 0, fine: null, giro: 0 };
  let rete = null, canale = '', codice = '', ospito = false, altro = null, gara = null, inizio = 0, battito = 0, conto = 0, tentativo = 0;

  /* ---------- schermate ---------- */
  function schermata(nome) { $('sfida').hidden = !nome; for (const e of document.querySelectorAll('#sfida [data-passo]')) e.hidden = e.dataset.passo !== nome; $('sfida').firstElementChild.scrollTop = 0; }
  const dici = (t, errore) => { $('s-stato').textContent = t || ''; $('s-stato').className = errore ? 'errore' : ''; };
  const nomeAltro = () => altro?.nome || 'L’altro';
  try { $('s-nome').value = localStorage.getItem('cami-nome') || ''; } catch { }

  function apri(cod) {
    chiudi(); codice = cod || ''; dici(anteprima ? 'La sfida in due funziona dal sito su GitHub, non da questa anteprima.' : '', anteprima);
    $('s-titolo').textContent = cod ? 'Ti hanno sfidato!' : 'Sfida in due'; $('s-lunghezza').hidden = $('s-dove').hidden = !!cod; $('s-codice').hidden = !!cod; $('s-crea').textContent = cod ? 'Accetta la sfida' : 'Crea la sfida'; $('s-crea').disabled = anteprima; $('s-entra').disabled = anteprima; schermata('nome');
  }
  function prendiNome() { const n = $('s-nome').value.trim().slice(0, 14); if (!n) { dici('Scrivi prima il tuo nome.', true); $('s-nome').focus(); return false; } io.nome = n; try { localStorage.setItem('cami-nome', n); } catch { } return true; }

  /* ---------- rete ---------- */
  function libreria() { return window.mqtt ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/lib/mqtt.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); }); }
  function collega(url) {
    return new Promise((ok, no) => {
      const c = mqtt.connect(url, { clientId: 'cami-' + io.id + casuale(1)[0].toString(36), connectTimeout: 7000, reconnectPeriod: 0, keepalive: 20 });
      const t = setTimeout(() => { c.end(true); no(); }, 8000);
      c.once('connect', () => { clearTimeout(t); c.options.reconnectPeriod = 1500; ok(c); }); c.on('error', () => { }); c.once('close', () => { clearTimeout(t); no(); });
    });
  }
  async function entraInRete(n) {
    canale = `dove-la-cami/v2/${codice}`; rete = n; rete.on('message', (t, m) => { if (m.length < 3000) try { ricevi(JSON.parse(m.toString())); } catch { } });
    rete.on('connect', manda); await new Promise((ok, no) => rete.subscribe(canale, e => e ? no(e) : ok())); clearInterval(battito); battito = setInterval(() => { manda(); aggiorna(); }, 1500); manda();
  }
  function manda() { if (rete?.connected) rete.publish(canale, JSON.stringify({ i: io.id, n: io.nome, h: ospito, p: io.passo, f: io.fine, g: io.giro, c: ospito ? gara : undefined, o: ospito ? altro?.id : undefined })); }
  function ricevi(m) {
    if (!m || typeof m.i !== 'string' || m.i === io.id || m.h === ospito) return;
    if (altro && altro.id !== m.i) { if (!ospito || altro.visto > Date.now() - 20000 || io.giro) return; altro = null; }
    if (!ospito && m.o && m.o !== io.id) { dici('Questa sfida è già tra altri due giocatori.', true); chiudi(); return schermata('nome'); }
    if (m.x) { if (altro) { altro.uscito = true; aggiorna(); } return; }
    const nuovo = !altro; altro ??= { id: m.i };
    Object.assign(altro, { nome: String(m.n || '').slice(0, 14) || 'Ospite', passo: Math.min(MAX, Math.max(0, m.p | 0)), fine: Number.isFinite(m.f) ? m.f : null, giro: m.g | 0, visto: Date.now(), uscito: false });
    if (!ospito && valida(m.c) && m.c.g > io.giro) { gara = m.c; parti(); }
    if (nuovo) { manda(); $('s-via').disabled = false; } aggiorna();
  }
  const valida = c => c && c.v === VERSIONE && Number.isInteger(c.g) && Number.isInteger(c.s) && (c.st === 'foto' || c.st === 'toon') && Array.isArray(c.lv) && c.lv.length > 0 && c.lv.length <= MAX && c.lv.every(l => SCENE.some(s => s.id === l));
  function chiudi() { tentativo++; clearInterval(battito); clearInterval(conto); if (rete) { if (rete.connected) rete.publish(canale, JSON.stringify({ i: io.id, h: ospito, x: 1 })); const r = rete; r.options.reconnectPeriod = 0; setTimeout(() => r.end(true), 300); } rete = altro = gara = null; inizio = 0; Object.assign(io, { passo: 0, fine: null, giro: 0 }); CAMI.gara = null; $('corsa').hidden = true; $('conto').hidden = true; document.body.classList.remove('in-gara'); }

  /* ---------- prima della partenza ---------- */
  async function crea() {
    if (!prendiNome()) return; if (codice) return entra(codice);
    ospito = true; dici('Mi collego…'); $('s-crea').disabled = true; const mio = ++tentativo; let n = null, k = 0;
    try { await libreria(); for (; k < SERVER.length && !n && mio === tentativo; k++) n = await collega(SERVER[k]).catch(() => null); } catch { }
    $('s-crea').disabled = false; if (mio !== tentativo) return n?.end(true); if (!n) return dici('Non riesco a collegarmi. Controlla la connessione e riprova.', true);
    codice = (k - 1) + casuale(4).map(x => LETTERE[x % LETTERE.length]).join('');
    try { await entraInRete(n); } catch { chiudi(); return dici('Non riesco a collegarmi. Riprova.', true); }
    const link = `${location.origin}${location.pathname}#sfida-${codice}`, testo = `${io.nome} ti sfida a trovare la Cami! Entra da qui: ${link}`;
    $('s-cod').textContent = codice; $('s-wa').href = 'https://wa.me/?text=' + encodeURIComponent(testo); $('s-copia').onclick = async () => { try { await navigator.clipboard.writeText(link); $('s-copia').textContent = 'Link copiato'; } catch { $('s-copia').textContent = link; } };
    dici(''); $('s-via').disabled = true; schermata('attesa'); aggiorna(); CAMI.carica(CAMI.stile());
  }
  async function entra(cod) {
    if (!prendiNome()) return; cod = cod.toUpperCase().trim(); if (!/^\d[A-Z]{4}$/.test(cod) || !SERVER[cod[0]]) return dici('Il codice ha un numero e quattro lettere, per esempio 0ABCD.', true);
    ospito = false; dici('Mi collego…'); const mio = ++tentativo; let n = null; try { await libreria(); n = await collega(SERVER[cod[0]]); } catch { }
    if (mio !== tentativo) return n?.end(true); if (!n) return dici('Non riesco a collegarmi. Controlla la connessione e riprova.', true);
    codice = cod; try { await entraInRete(n); } catch { chiudi(); return dici('Non riesco a collegarmi. Riprova.', true); } dici(''); schermata('ospite'); aggiorna(); CAMI.carica('foto'); CAMI.carica('toon');
  }
  function nuovaGara() {
    if (!ospito || !altro) return; const dove = document.querySelector('[name=dove]:checked').value, lista = dove === 'rimini' ? RIMINI : dove === 'mondo' ? MONDO : [...SCENE].sort((a, b) => b.grande - a.grande);
    const tot = lista.length, n = Math.min(tot, +document.querySelector('[name=lunghezza]:checked').value), lv = Array.from({ length: n }, (_, i) => lista[Math.round(i * (tot - 1) / (n - 1))].id);
    gara = { v: VERSIONE, g: Math.max(io.giro, altro.giro) + 1, s: casuale(1)[0] % 1e9, st: CAMI.stile(), lv }; parti();
  }

  /* ---------- la gara ---------- */
  function parti() {
    Object.assign(io, { passo: 0, fine: null, giro: gara.g }); inizio = 0; manda(); schermata(''); $('menu').hidden = true; $('gioco').hidden = false; $('fine').hidden = true; $('conto').hidden = false; $('corsa').hidden = false; document.body.classList.add('in-gara'); CAMI.ferma(); CAMI.gara = regole; aggiorna();
    const pronte = CAMI.carica(gara.st).catch(() => { }); let n = 3; $('conto').textContent = n; clearInterval(conto);
    conto = setInterval(async () => { if (--n > 0) return $('conto').textContent = n; clearInterval(conto); $('conto').textContent = 'Via!'; const g = gara; await pronte; if (g !== gara) return; inizio = performance.now(); await livello(); $('conto').hidden = true; }, 900);
  }
  const passati = () => inizio ? performance.now() - inizio : 0;
  const livello = () => CAMI.gioca(SCENE.find(s => s.id === gara.lv[io.passo]), (gara.s + io.passo * 7919) % 1e9, 0, { stile: gara.st });
  const regole = {
    secondi: () => Math.floor(passati() / 1000),
    trovata() {
      io.passo++; const g = gara; if (io.passo >= gara.lv.length) io.fine = Math.round(passati()); manda(); aggiorna();
      if (io.fine === null) setTimeout(() => { if (g === gara && CAMI.gara && $('sfida').hidden) livello(); }, 1700); else setTimeout(() => g === gara && aggiorna(), 1800);
    },
    esci() { chiudi(); schermata(''); },
  };
  function aggiorna() {
    if (!rete) return; const lontano = altro && (altro.uscito || Date.now() - altro.visto > 12000);
    $('s-chi').textContent = altro ? (lontano ? `${altro.nome} si è scollegato` : `${altro.nome} è dentro!`) : 'In attesa dell’altro giocatore…'; $('s-via').disabled = !altro || !!lontano;
    $('s-chi2').textContent = altro ? (lontano ? `${altro.nome} non risponde` : `Sei dentro! Aspetta che ${altro.nome} dia il via.`) : 'Cerco chi ti ha sfidato…';
    if (!gara) return; const n = gara.lv.length, stesso = altro?.giro === gara.g, p2 = stesso ? altro.passo : 0;
    for (const [k, nome, p] of [['io', 'Tu', io.passo], ['lui', nomeAltro() + (lontano ? ' (assente)' : ''), p2]]) { $('c-' + k).style.setProperty('--p', Math.min(1, p / n)); $('c-' + k).querySelector('b').textContent = nome; $('c-' + k).querySelector('i').textContent = `${Math.min(p, n)}/${n}`; }
    const suo = stesso ? altro.fine : null; let vinto = null;
    if (io.fine !== null && (suo !== null || passati() > io.fine + 1500)) vinto = suo === null || io.fine < suo || (io.fine === suo && io.id < altro.id); else if (io.fine === null && suo !== null && passati() >= suo) vinto = false;
    if (vinto === null) { if (io.fine === null && suo !== null) setTimeout(aggiorna, 300); return; }
    if (io.fine === null) CAMI.ferma();
    const t = ms => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
    $('e-foto').src = `img/${gara.st}/${vinto ? 'sorriso' : 'cuccia'}.webp`; $('e-titolo').textContent = vinto ? 'Hai vinto!' : `Ha vinto ${nomeAltro()}!`;
    $('e-testo').textContent = vinto ? `Hai trovato la Cami ${n} volte in ${t(io.fine)}. ${nomeAltro()} è a ${p2} su ${n}.` : `${nomeAltro()} ha finito in ${t(suo)}. Tu ${io.fine !== null ? `ci hai messo ${t(io.fine)}` : `eri a ${io.passo} su ${n}`}.`;
    $('e-rivincita').hidden = !ospito; $('e-rivincita').disabled = !!lontano; $('e-aspetta').hidden = ospito && !lontano; $('e-aspetta').textContent = lontano ? `${nomeAltro()} si è scollegato.` : `Per la rivincita aspetta che ${nomeAltro()} dia il via.`; schermata('esito');
  }

  /* ---------- pulsanti ---------- */
  $('apri-sfida').onclick = () => apri(); $('s-crea').onclick = crea; $('s-entra').onclick = () => entra($('s-cod-in').value); $('s-via').onclick = $('e-rivincita').onclick = nuovaGara;
  $('s-form').onsubmit = e => { e.preventDefault(); crea(); };
  for (const b of document.querySelectorAll('[data-chiudi]')) b.onclick = () => { chiudi(); schermata(''); if (location.hash) history.replaceState(null, '', location.pathname); if (!$('gioco').hidden) CAMI.menu(); };
  const daLink = () => { const m = location.hash.toUpperCase().match(/^#SFIDA-(\d[A-Z]{4})$/); if (m) apri(m[1]); }; addEventListener('hashchange', daLink); daLink();
  addEventListener('pagehide', () => { if (rete?.connected && !gara) manda(); });
  window.SFIDA = { io, stato: () => ({ altro, gara, codice, ospito }) };
}
