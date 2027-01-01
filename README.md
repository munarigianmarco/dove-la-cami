# Dov'è la Cami?

Gioco web in cui si cerca Camilla, una staffordshire bull terrier nera, nascosta in scene affollate.

- **Rimini e dintorni**, 34 livelli dal più facile al più difficile: Ponte di Tiberio, Arco d'Augusto, Piazza Cavour, Borgo San Giuliano, Grand Hotel, porto canale, Tempio Malatestiano, Piazza Tre Martiri, anfiteatro, Castel Sismondo, Notte Rosa, Rimini in miniatura e altri. Folla e nascondiglio cambiano a ogni partita.
- **Cami nel mondo**, 32 livelli: Parigi, New York, Machu Picchu, Giappone, Isole Phi Phi, Giza, Siviglia, Londra, Ella, Ha Long, Grande Muraglia, Stonehenge, Wat Arun, Abu Simbel, Barcellona, Sigiriya, Città Proibita, Hoi An.
- **Drunken Cami**: una mappa difficilissima (festa della birra) in cui la Cami cambia nascondiglio quando non la si può notare. Alla fine si scopre quante volte si è spostata.
- **Polizzi Generosa**: Sagra delle Nocciole davanti alla Chiesa Madre, con soli 20 secondi (errore -1 s, aiutino -5 s).
- **Le avventure della Camilla**, 26 livelli: settimana bianca, ospedale, spazio, nave pirata, far west, castello dei fantasmi, canile e altri.
- **Stagione 2**, altri 50 livelli in `js/stagione2.js`. Si aprono alla data scritta in `APERTURA`, in cima al file; fino ad allora si vede il conto alla rovescia.
- **Lucchetto**: in tutte e tre le categorie un livello si apre quando i precedenti sono completati. Nella sfida in due i livelli sono tutti disponibili.
- **Sfida in due** a distanza: stessi livelli e stessi nascondigli, vince chi arriva prima in fondo.
- Due stili: **foto vera** (ritagli delle foto) e **cartoon** (disegni ricavati dalle stesse foto).
- Cronometro, un solo aiutino a partita, dopo 30 secondi di ricerca (+15 s), assente nella sfida in due, errori (+3 s), cani sosia, record salvati sul dispositivo.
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

**Aggiungere una scena:** copia un blocco in `js/rimini2.js`, `js/mondo2.js` o `js/avventure2.js` e cambia sfondo e contenuto. `js/elenco.js` mette in fila i livelli e calcola la difficoltà dalla posizione.

**Provarlo sul computer:** `python -m http.server` nella cartella, poi apri http://localhost:8000
