// Mette in fila tutti i livelli. L'ordine è quello di gioco: ogni livello si apre quando i precedenti della stessa categoria sono completati.
{
  const aggiungi = (lista, nuovi, finale) => { const f = lista.findIndex(s => s.id === finale); const ultimo = f < 0 ? [] : lista.splice(f, 1); lista.push(...nuovi, ...ultimo); };
  aggiungi(RIMINI, RIMINI2, 'raduno'); aggiungi(MONDO, MONDO2); aggiungi(AVVENTURE, AVVENTURE2, 'canile'); // il canile resta l'ultima avventura
  MONDO2.forEach(s => s.mondo = true); AVVENTURE2.forEach(s => s.avventura = true); STAGIONE2.forEach(s => s.apre = APERTURA);
  // difficoltà crescente: taglia della Cami, numero di sosia, quanto è coperta
  for (const [lista, grande, sosia] of [[RIMINI, 1.12, 3], [MONDO, 1.1, 3], [AVVENTURE, 1, 6], [STAGIONE2, 1, 6]]) lista.forEach((s, i) => {
    const t = i / (lista.length - 1); Object.assign(s, { livello: i + 1, lista, grande: grande - (grande - .74) * t, coperta: .22 + .22 * t, difficili: t > .55, sosia: s.id === 'raduno' ? 95 : s.tantiSosia || Math.round(sosia + (36 - sosia) * t ** 1.2) });
  });
  SCENE.splice(0, SCENE.length, ...RIMINI, ...MONDO);
}
