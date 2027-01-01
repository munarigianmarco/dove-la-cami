# Dov'è la Cami?

Gioco web in cui si cerca Camilla, una staffordshire bull terrier nera, nascosta in scene affollate.

- Venti livelli, dal più facile al più difficile, quasi tutti a Rimini: Ponte di Tiberio, Arco d'Augusto, Piazza Cavour, Borgo San Giuliano, Grand Hotel, porto canale, Tempio Malatestiano, Piazza Tre Martiri, anfiteatro, Castel Sismondo, Notte Rosa, Rimini in miniatura e altri. Folla e nascondiglio cambiano a ogni partita.
- **Cami nel mondo**, altri 14 livelli: Isole Phi Phi, Giza, Siviglia, Londra, Ella, Ha Long, Grande Muraglia, Stonehenge, Wat Arun, Abu Simbel, Barcellona, Sigiriya, Città Proibita, Hoi An.
- **Drunken Cami**: una mappa difficilissima (festa della birra) in cui la Cami cambia nascondiglio quando non la si può notare. Alla fine si scopre quante volte si è spostata.
- **Polizzi Generosa**: Sagra delle Nocciole davanti alla Chiesa Madre, con soli 20 secondi (errore -1 s, aiutino -5 s).
- **Le avventure della Camilla**: 8 livelli che si sbloccano uno alla volta (settimana bianca, discount, matrimonio, ospedale, set fotografico, casa di riposo, sfilata, canile). Per aggiungerne altri basta accodarli all'elenco `AVVENTURE` in `js/avventure.js`.
- **Sfida in due** a distanza: stessi livelli e stessi nascondigli, vince chi arriva prima in fondo.
- Due stili: **foto vera** (ritagli delle foto) e **cartoon** (disegni ricavati dalle stesse foto).
- Cronometro, aiutino (+15 s), errori (+3 s), cani sosia, record salvati sul dispositivo.
- Voci (`audio/`): "Dov'è la Cami?" all'inizio, "Cami!" e "Camilla!" ogni 5-9 secondi, una voce apposta quando tocchi un sosia, "Eccola la Cami!" quando la trovi. Musica originale di sottofondo. Voci e musica si spengono separatamente.

## Com'è fatto

Non serve installare niente: è una pagina statica.

- `js/disegni.js`: persone, animali e oggetti
- `js/scene.js`: sfondi, contenuto delle scene, pose della Cami e scelta del nascondiglio
- `js/rimini.js`: monumenti e personaggi di Rimini
- `js/mondo.js`: monumenti, personaggi e scene di "Cami nel mondo"
- `js/sfida.js`: sfida in due. I telefoni si scambiano nome, livello e tempo tramite un server MQTT pubblico e gratuito (elenco in cima al file); niente viene salvato dal gioco
- `js/lib/mqtt.min.js`: libreria [MQTT.js](https://github.com/mqttjs/MQTT.js), licenza MIT
- `js/gioco.js`: menu, zoom, tocchi e punteggio
- `img/foto` e `img/toon`: la Cami e i sosia nei due stili

**Aggiungere una scena:** in `js/scene.js` copia un blocco dell'elenco `SCENE` e cambia sfondo e contenuto; la difficoltà dipende dalla posizione nell'elenco.

**Provarlo sul computer:** `python -m http.server` nella cartella, poi apri http://localhost:8000
