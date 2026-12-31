# Dov'è la Cami?

Gioco web in cui si cerca Camilla, una staffordshire bull terrier nera, nascosta in scene affollate.

- Otto livelli, dal più facile al più difficile: spiaggia di Rimini, laghetto, mercato, torneo di frisbee, supermercato, Capodanno, casa nera nel bosco di castagni, raduno dei sosia. Folla e nascondiglio cambiano a ogni partita.
- Due stili: **foto vera** (ritagli delle foto) e **cartoon** (disegni ricavati dalle stesse foto).
- Cronometro, aiutino (+15 s), errori (+3 s), cani sosia, record salvati sul dispositivo.
- Voci (`audio/`): "Dov'è la Cami?" all'inizio, "Cami!" e "Camilla!" ogni 5-9 secondi, una voce apposta quando tocchi un sosia, "Eccola la Cami!" quando la trovi. Musica originale di sottofondo. Voci e musica si spengono separatamente.

## Com'è fatto

Non serve installare niente: è una pagina statica.

- `js/disegni.js`: persone, animali e oggetti
- `js/scene.js`: sfondi, contenuto delle scene, pose della Cami e scelta del nascondiglio
- `js/gioco.js`: menu, zoom, tocchi e punteggio
- `img/foto` e `img/toon`: la Cami e i sosia nei due stili

**Aggiungere una scena:** in `js/scene.js` copia un blocco dell'elenco `SCENE` e cambia sfondo e contenuto; `grande`, `sosia` e `coperta` regolano la difficoltà.

**Provarlo sul computer:** `python -m http.server` nella cartella, poi apri http://localhost:8000
