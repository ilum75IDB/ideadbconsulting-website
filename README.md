# ideadbconsulting.com

Sito aziendale di **IDEA DB CONSULTING S.R.L.**, società di consulenza su database mission-critical Oracle, PostgreSQL e MySQL.

**Sito online: <https://ideadbconsulting.com>**

Il sito presenta i servizi della società (Database Health Check, Post-Incident Root Cause Analysis, Fractional Technical Leadership, progettazione di Data Warehouse), una selezione di progetti, il metodo di lavoro e le app pubblicate dalla società. Gli approfondimenti tecnici stanno sul blog [ivanluminaria.com](https://ivanluminaria.com).

## Lingue

| Lingua | Indirizzo |
|---|---|
| Italiano | <https://ideadbconsulting.com/> |
| English | <https://ideadbconsulting.com/en/> |
| Español | <https://ideadbconsulting.com/es/> |
| Română | <https://ideadbconsulting.com/ro/> |

## Com'è fatto

- **Sito statico**: HTML, CSS e poche righe di JavaScript, senza framework, senza build e senza dipendenze.
- **Nessun cookie, nessuno strumento di analisi, nessuna risorsa esterna** (font, script o CDN di terze parti). L'unica cosa salvata nel browser è la scelta del tema chiaro o scuro.
- **Tema chiaro e scuro** automatico, secondo le impostazioni del dispositivo, con un bottone per cambiarlo.
- **Pensato per ogni schermo**: su computer le voci del menù che non ci stanno passano in una tendina; su telefono il menù si apre in un pannello dal basso.
- **Pubblicazione con GitHub Pages** dal branch `main`, con HTTPS.

## Struttura

```
.
├── index.html, app.html, privacy.html   pagine in italiano
├── en/  es/  ro/                        le stesse pagine nelle altre lingue
├── css/site.css                         stile comune
├── js/theme-init.js                     tema, caricato prima della pagina
├── js/site.js                           bottone tema, menù lingua, menù di navigazione
├── img/  logo/  favicon.ico             immagini, bandiere, logo
└── CNAME, robots.txt, sitemap.xml       dominio e indicazioni per i motori di ricerca
```

## Vederlo in locale

Basta un server web qualsiasi nella cartella del progetto, per esempio:

```bash
python3 -m http.server 8000
```

e poi <http://localhost:8000>.

## Branch

- `main` — versione pubblicata: ogni push va online.
- `work-in-progress` — branch di lavoro; arriva su `main` con un merge quando una versione è pronta.

## English summary

Company website of IDEA DB CONSULTING S.R.L., an Italian consultancy specialising in mission-critical Oracle, PostgreSQL and MySQL databases. A static site (plain HTML, CSS and a little JavaScript, no build step, no cookies, no third-party resources) in four languages, published with GitHub Pages at <https://ideadbconsulting.com>.

## Contatti

<info@ideadbconsulting.com>

---

© IDEA DB CONSULTING S.R.L. — P.IVA 16573811003 — tutti i diritti riservati. Testi, logo e immagini non possono essere riutilizzati senza autorizzazione.
