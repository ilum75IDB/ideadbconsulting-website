# ideadbconsulting.com

<table>
<tr><th width="50%">Italiano</th><th width="50%">English</th></tr>
<tr>
<td valign="top">

Sito aziendale di **IDEA DB CONSULTING S.R.L.**, società di consulenza su database mission-critical Oracle, PostgreSQL e MySQL.

**Sito online: <https://ideadbconsulting.com>**

Il sito presenta i servizi della società (Database Health Check, Post-Incident Root Cause Analysis, Fractional Technical Leadership, progettazione di Data Warehouse), una selezione di progetti, il metodo di lavoro e le app pubblicate dalla società. Gli approfondimenti tecnici stanno sul blog [ivanluminaria.com](https://ivanluminaria.com).

</td>
<td valign="top">

Company website of **IDEA DB CONSULTING S.R.L.**, a consultancy specialising in mission-critical Oracle, PostgreSQL and MySQL databases.

**Live site: <https://ideadbconsulting.com>**

The site presents the company's services (Database Health Check, Post-Incident Root Cause Analysis, Fractional Technical Leadership, Data Warehouse design), a selection of projects, the working method and the apps published by the company. In-depth technical articles are on the blog [ivanluminaria.com](https://ivanluminaria.com/en/).

</td>
</tr>
</table>

## Lingue · Languages

| Lingua · Language | Indirizzo · Address |
|---|---|
| Italiano | <https://ideadbconsulting.com/> |
| English | <https://ideadbconsulting.com/en/> |
| Español | <https://ideadbconsulting.com/es/> |
| Română | <https://ideadbconsulting.com/ro/> |

## Com'è fatto · How it is built

<table>
<tr><th width="50%">Italiano</th><th width="50%">English</th></tr>
<tr>
<td valign="top">

- **Sito statico**: HTML, CSS e poche righe di JavaScript, senza framework, senza build e senza dipendenze.
- **Nessun cookie, nessuno strumento di analisi, nessuna risorsa esterna** (font, script o CDN di terze parti). L'unica cosa salvata nel browser è la scelta del tema chiaro o scuro.
- **Tema chiaro e scuro** automatico, secondo le impostazioni del dispositivo, con un bottone per cambiarlo.
- **Pensato per ogni schermo**: su computer le voci del menù che non ci stanno passano in una tendina; su telefono il menù si apre in un pannello dal basso.
- **Pubblicazione con GitHub Pages** dal branch `main`, con HTTPS.

</td>
<td valign="top">

- **Static site**: HTML, CSS and a few lines of JavaScript, with no framework, no build step and no dependencies.
- **No cookies, no analytics, no external resources** (third-party fonts, scripts or CDNs). The only thing stored in the browser is the light or dark theme choice.
- **Light and dark theme**, following the device settings, with a button to switch.
- **Designed for every screen**: on a computer, menu items that do not fit move into a drop-down; on a phone, the menu opens in a panel that slides up from the bottom.
- **Published with GitHub Pages** from the `main` branch, over HTTPS.

</td>
</tr>
</table>

## Struttura · Structure

<table>
<tr><th width="50%">Italiano</th><th width="50%">English</th></tr>
<tr>
<td valign="top">

```
.
├── index.html, app.html, privacy.html
│     pagine in italiano
├── en/  es/  ro/
│     le stesse pagine nelle altre lingue
├── css/site.css
│     stile comune
├── js/theme-init.js
│     tema, caricato prima della pagina
├── js/site.js
│     bottone tema, menù lingua e navigazione
├── img/  logo/  favicon.ico
│     immagini, bandiere, logo
└── CNAME, robots.txt, sitemap.xml
      dominio e motori di ricerca
```

</td>
<td valign="top">

```
.
├── index.html, app.html, privacy.html
│     pages in Italian
├── en/  es/  ro/
│     the same pages in the other languages
├── css/site.css
│     shared stylesheet
├── js/theme-init.js
│     theme, loaded before the page
├── js/site.js
│     theme button, language and navigation menus
├── img/  logo/  favicon.ico
│     images, flags, logo
└── CNAME, robots.txt, sitemap.xml
      domain and search engines
```

</td>
</tr>
</table>

## Vederlo in locale · Local preview

<table>
<tr><th width="50%">Italiano</th><th width="50%">English</th></tr>
<tr>
<td valign="top">

Basta un server web qualsiasi nella cartella del progetto, per esempio:

```bash
python3 -m http.server 8000
```

e poi <http://localhost:8000>.

</td>
<td valign="top">

Any web server in the project folder will do, for example:

```bash
python3 -m http.server 8000
```

then open <http://localhost:8000>.

</td>
</tr>
</table>

## Branch · Branches

<table>
<tr><th width="50%">Italiano</th><th width="50%">English</th></tr>
<tr>
<td valign="top">

- `main` — versione pubblicata: ogni push va online.
- `work-in-progress` — branch di lavoro; arriva su `main` con un merge quando una versione è pronta.

</td>
<td valign="top">

- `main` — the published version: every push goes live.
- `work-in-progress` — the working branch; it is merged into `main` when a version is ready.

</td>
</tr>
</table>

## Contatti · Contact

<info@ideadbconsulting.com>

---

<table>
<tr>
<td width="50%" valign="top">

© IDEA DB CONSULTING S.R.L. — P.IVA 16573811003 — tutti i diritti riservati. Testi, logo e immagini non possono essere riutilizzati senza autorizzazione.

</td>
<td width="50%" valign="top">

© IDEA DB CONSULTING S.R.L. — VAT no. 16573811003 — all rights reserved. Texts, logo and images may not be reused without permission.

</td>
</tr>
</table>
