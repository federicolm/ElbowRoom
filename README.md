<div align="center">

<img src="docs/logo.svg" width="96" height="96" alt="">

# Elbow Room

### _Room for every backup, and then some._

**Il calcolatore che dimensiona lo storage di backup.**<br>
Dati da proteggere, variazione giornaliera, full e incrementali, retention semplice o GFS:<br>
la capacità consigliata si aggiorna mentre scrivi, direttamente nel browser.

<sub>In inglese <i>elbow room</i> è lo spazio per muovere i gomiti: abbastanza posto, più un po' di margine.</sub>

[![Test e lint](https://img.shields.io/github/actions/workflow/status/federicolm/ElbowRoom/ci.yml?branch=main&label=test%20e%20lint&logo=githubactions&logoColor=white&style=flat-square)](https://github.com/federicolm/ElbowRoom/actions/workflows/ci.yml)
[![Demo](https://img.shields.io/website?url=https%3A%2F%2Ffedericolm.github.io%2FElbowRoom%2F&label=demo&up_message=online&down_message=offline&logo=githubpages&style=flat-square)](https://federicolm.github.io/ElbowRoom/)
[![Validazione W3C](https://img.shields.io/w3c-validation/default?targetUrl=https%3A%2F%2Ffedericolm.github.io%2FElbowRoom%2F&label=W3C&style=flat-square)](https://validator.w3.org/nu/?doc=https%3A%2F%2Ffedericolm.github.io%2FElbowRoom%2F)
[![Licenza GPLv3](https://img.shields.io/badge/licenza-GPLv3-blue?logo=gnu&style=flat-square)](LICENSE)
[![Ultimo commit](https://img.shields.io/github/last-commit/federicolm/ElbowRoom?label=ultimo%20commit&style=flat-square)](https://github.com/federicolm/ElbowRoom/commits/main)
<!-- Badge di qualità esterni: togli il commento dopo aver collegato il repository al servizio.
[![Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=federicolm_ElbowRoom&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=federicolm_ElbowRoom)
[![Maintainability](https://sonarcloud.io/api/project_badges/measure?project=federicolm_ElbowRoom&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=federicolm_ElbowRoom)
[![Reliability](https://sonarcloud.io/api/project_badges/measure?project=federicolm_ElbowRoom&metric=reliability_rating)](https://sonarcloud.io/summary/new_code?id=federicolm_ElbowRoom)
[![CodeFactor](https://www.codefactor.io/repository/github/federicolm/ElbowRoom/badge?style=flat-square)](https://www.codefactor.io/repository/github/federicolm/ElbowRoom)
[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/federicolm/ElbowRoom/badge)](https://scorecard.dev/viewer/?uri=github.com/federicolm/ElbowRoom)
-->

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![SVG](https://img.shields.io/badge/SVG-FFB13B?style=for-the-badge&logo=svg&logoColor=black)
![Zero dipendenze](https://img.shields.io/badge/dipendenze-0-0b1433?style=for-the-badge)

**[▶ Apri la demo](https://federicolm.github.io/ElbowRoom/)** · [Come si usa](#-come-si-usa) · [Esempi](#-esempi) · [Come viene calcolato](#-come-viene-calcolato) · [Licenza](#-licenza)

<img src="docs/screenshot.png" width="900" alt="Schermata del calcolatore: a sinistra i parametri, a destra la capacità consigliata di 78,9 TB, la sua composizione e il grafico dell'occupazione nel tempo">

</div>

## ✨ Funzionalità

- **Risultato immediato.** La capacità consigliata si aggiorna a ogni modifica, con il picco di occupazione, i punti di ripristino, i dati scritti al giorno e la composizione: full, incrementali, full GFS e margine.
- **Le policy più diffuse.** Full ogni giorno, settimana, 2 settimane, mese, ogni N giorni oppure solo la prima (incrementale perpetuo con merge). Incrementali da uno al giorno fino a uno ogni 15 minuti.
- **Retention semplice o GFS** (Grandfather-Father-Son), con full settimanali, mensili e annuali conservate a lungo.
- **Variazione al giorno o all'ora**, in percentuale o in GB/TB, con le ore operative.
- **Crescita, riduzione dati e margine.** Crescita annua composta su un orizzonte a scelta, compressione e deduplica come rapporto x:1, margine di sicurezza.
- **Grafico interattivo** dell'occupazione nel tempo, da usare con mouse, tocco o tastiera, più le tabelle con tutti i valori.
- **Confronto tra retention**, da 30 giorni a 15 anni, con il suggerimento di una policy GFS quando fa risparmiare spazio.
- **Riepilogo da copiare** in una mail o in un documento, e versione per la stampa.
- **Nessuna installazione.** Un solo file HTML senza dipendenze: si apre con un doppio clic, funziona anche offline e ricorda gli ultimi valori inseriti.

## 🚀 Avvio rapido

| Dove | Come |
|---|---|
| Online | Apri la [demo su GitHub Pages](https://federicolm.github.io/ElbowRoom/). |
| Sul tuo computer | Scarica [`index.html`](index.html) e aprilo con un doppio clic: non servono server né installazioni. |
| Sul tuo server | Copia `index.html` su qualsiasi web server statico (nginx, Apache, IIS, un bucket S3…). |

```bash
git clone https://github.com/federicolm/ElbowRoom.git
cd ElbowRoom
start index.html    # Windows; su macOS: open index.html, su Linux: xdg-open index.html
```

> [!NOTE]
> I caratteri Red Hat Display e Red Hat Text arrivano da Google Fonts. Senza connessione la pagina usa i font di sistema e funziona allo stesso modo.

## 🧭 Come si usa

Compila le cinque sezioni del modulo: il risultato cambia mentre scrivi.

| Sezione | Parametro | Cosa indicare | Esempio |
|---|---|---|---|
| Dati da proteggere | Dimensione di un backup full | Lo spazio di una full di tutto ciò che vuoi proteggere, in GB o TB | 2 TB |
| | Crescita annua dei dati | Di quanto aumentano i dati ogni anno. Se non è 0 compare **Dimensiona per i prossimi (anni)**: per quanti anni crescono i dati | 0% |
| Variazione dei dati | Dati che cambiano | Quanti dati cambiano, in % o in GB/TB, al giorno o all'ora. Con la variazione oraria o gli incrementali più frequenti di uno al giorno compare **Ore operative al giorno** | 3% al giorno |
| Policy di backup | Backup full | Ogni giorno, settimana, 2 settimane, mese, ogni N giorni oppure solo la prima | Ogni settimana |
| | Backup incrementali | Nessuno, ogni giorno, ogni 12, 6, 4, 2 o 1 ora, ogni 30 o 15 minuti | Ogni giorno |
| Retention | Semplice | Per quanto tempo conservare tutti i punti di ripristino; scorciatoie per 30 giorni, 6 mesi, 1, 6 e 15 anni | 6 mesi |
| | GFS | Tutti i punti per N giorni, poi full settimanali, mensili e annuali | 30 g · 8 · 12 · 6 |
| Efficienza e margine | Riduzione dati | Rapporto di compressione e deduplica: 1 = nessuna, 2 = metà dello spazio | 1 |
| | Margine di sicurezza | Spazio libero da tenere oltre il picco | 20% |

Un valore fuori dai limiti (per esempio una retention oltre i 50 anni) colora il campo e il risultato indica il valore usato nel calcolo. Se un campo necessario è vuoto o non contiene un numero, il calcolo si ferma finché non lo completi.

**Cosa ottieni**

- **Capacità consigliata**: il picco di occupazione più il margine di sicurezza.
- **Punti di ripristino** presenti al momento del picco, con l'età del più vecchio.
- **Dati scritti in media al giorno** nel primo anno, utili per stimare la finestra di backup e la banda verso lo storage.
- **Composizione** della capacità, **grafico** dell'occupazione nel tempo e **confronto** con altre retention.
- **Tabelle** con l'occupazione massima per settimana, mese o anno e il **dettaglio** del momento di picco.
- **Copia riepilogo**: un testo pronto da incollare con parametri e risultato.

## 📊 Esempi

Tutti gli esempi usano 2 TB da proteggere, il 3% di variazione al giorno, riduzione 1:1 e margine del 20%.

| Policy | Retention | Al picco | Picco | Capacità consigliata |
|---|---|---|---|---|
| Full settimanale + incrementale giornaliero | 30 giorni | 6 full + 31 incr. | 13,9 TB | **16,6 TB** |
| Full settimanale + incrementale giornaliero | 6 mesi | 28 full + 162 incr. | 65,7 TB | **78,9 TB** |
| Full settimanale + incrementale giornaliero | 1 anno | 54 full + 318 incr. | 127 TB | **152 TB** |
| Full settimanale + incrementale giornaliero | 6 anni | 314 full + 1.883 incr. | 741 TB | **889 TB** |
| Full settimanale + incrementale giornaliero | 15 anni | 784 full + 4.698 incr. | 1,85 PB | **2,22 PB** |
| Come sopra, con GFS 30 g · 8 settimanali · 12 mensili · 6 annuali | 6 anni | 25 full + 30 incr. | 51,8 TB | **62,2 TB** |
| Come sopra, con GFS 30 g · 8 settimanali · 12 mensili · 15 annuali | 15 anni | 34 full + 30 incr. | 69,8 TB | **83,8 TB** |
| Full settimanale + incrementale ogni ora (24 h) | 6 mesi | 28 full + 4.532 incr. | 67,3 TB | **80,8 TB** |
| Full mensile + incrementale giornaliero | 6 mesi | 8 full + 210 incr. | 28,6 TB | **34,3 TB** |
| Incrementale perpetuo (forever forward) | 30 giorni | 1 full + 30 incr. | 3,80 TB | **4,56 TB** |
| Full settimanale + incrementale giornaliero, riduzione 2:1 | 6 mesi | 28 full + 162 incr. | 32,9 TB | **39,4 TB** |
| Full settimanale + incrementale giornaliero, crescita 10% annuo per 3 anni | 6 mesi | 28 full + 162 incr. | 87,5 TB | **105 TB** |

Con la retention semplice lo spazio cresce in proporzione alla durata: 15 anni di punti giornalieri richiedono 2,22 PB. Una policy GFS con la stessa retention complessiva si ferma a 83,8 TB.

<div align="center">
<img src="docs/screenshot-gfs.png" width="760" alt="Confronto tra retention: 30 giorni 16,6 TB, 6 mesi 78,9 TB, 1 anno 152 TB, 6 anni 889 TB, 15 anni 2,22 PB; con GFS a 15 anni bastano 83,8 TB">
</div>

## 📐 Come viene calcolato

Il calcolatore non usa una formula approssimata: **simula lo storage giorno per giorno**, come lo gestirebbe il software di backup.

```mermaid
flowchart LR
    A["1 · Scrittura<br/>full o incrementali del giorno"] --> B["2 · Misura<br/>occupazione del giorno"]
    B --> C["3 · Retention<br/>punto più vecchio da conservare"]
    C --> D["4 · Pulizia<br/>catene scadute, merge, full GFS scadute"]
    D -->|giorno successivo| A
```

- **Catene full + incrementali.** Un incrementale si ripristina solo insieme alla sua full, quindi una catena viene cancellata quando anche il suo ultimo punto esce dalla retention. Per questo sullo storage resta fino a una catena in più della retention.
- **Picco.** È il momento in cui il nuovo backup è già scritto e quello scaduto non è ancora stato cancellato. Con full mensili o GFS la simulazione prosegue finché settimane, mesi e anni tornano allineati, così il picco comprende la combinazione peggiore del calendario.
- **Incrementale perpetuo.** L'incrementale più vecchio viene fuso nella full (merge): restano una full, che corrisponde al punto di ripristino più vecchio, e gli incrementali successivi.
- **GFS.** Le full settimanali, mensili (prima settimana del mese) e annuali (prima settimana dell'anno) restano per il periodo indicato, senza i loro incrementali. Se la policy non prevede una full in un giorno GFS, ne viene creata una.
- **Variazione oraria.** Variazione giornaliera = variazione oraria × ore operative. Ogni incrementale vale la variazione giornaliera divisa per il numero di incrementali del giorno.
- **Riduzione dati.** Tutto lo spazio viene diviso per il rapporto indicato.
- **Crescita.** Composta annua, applicata sia alle full sia alla variazione per gli anni indicati. Dopo, la simulazione tiene fermi i dati e prosegue finché la retention si riempie e il calendario completa il suo ciclo: la capacità basta per conservare tutti i punti con i dati raggiunti alla fine del periodo, e con più crescita o un orizzonte più lungo non può risultare più bassa.

In sintesi: **capacità consigliata = occupazione massima × (1 + margine)**, dove l'occupazione è circa (numero di full × dimensione della full + numero di incrementali × dimensione dell'incrementale) ÷ riduzione.

### Ipotesi e limiti

> [!IMPORTANT]
> I risultati sono stime di dimensionamento. Prima di un acquisto confrontali con gli strumenti del produttore del software di backup e dello storage.

- La capacità è **netta**: RAID, erasure coding, dischi di riserva e file system non sono inclusi.
- Il calcolo non considera il **block cloning** (ReFS, XFS) né la deduplica globale delle appliance, che riducono molto lo spazio delle full. In questi casi indica un rapporto di riduzione più alto.
- Il calcolo riguarda **una sola copia**: per la regola 3-2-1 dimensiona a parte la copia secondaria od offsite.
- **Unità decimali**: 1 TB = 1.000 GB, come nei datasheet degli storage. Un mese vale 30,4 giorni, un anno 365.
- Gli incrementali dello stesso giorno **non si sovrappongono**. Se indichi la variazione giornaliera e fai più incrementali al giorno, e gli stessi blocchi cambiano più volte, lo spazio reale sarà più alto.
- Con full ogni N giorni (N non multiplo di 7) insieme a GFS mensile o annuale, la combinazione peggiore del calendario può cadere oltre i 28 anni simulati. Nei casi verificati lo scarto massimo è stato dell'1,3%, ampiamente coperto dal margine.

## 🛠️ Linguaggi e tecnologie

| Linguaggio | Dove | A cosa serve |
|---|---|---|
| **HTML5** | `index.html` | Struttura della pagina, modulo accessibile, tabelle |
| **CSS** | `index.html`, nel tag `<style>` | Layout a griglia, tema blu notte, versione mobile e di stampa |
| **JavaScript** (ES2020+, senza framework) | `index.html`, nel tag `<script>` | Motore di simulazione, grafico, interazione, salvataggio dei valori nel browser |
| **SVG** | generato dal JavaScript | Grafico dell'occupazione nel tempo |
| **JavaScript per Node.js** | `tests/`, `eslint.config.js` | Test automatici e configurazione dei linter, solo per lo sviluppo |
| **YAML** | `.github/workflows/` | Automazione con GitHub Actions |

La pagina non usa framework, librerie o passaggi di build. L'unica risorsa esterna sono i font Red Hat da Google Fonts.

## 🗂️ Struttura del progetto

```text
ElbowRoom/
├── index.html                  l'applicazione completa: HTML, CSS e JavaScript
├── tests/
│   ├── engine.test.js          test del motore di calcolo
│   ├── format.test.js          test di numeri, dimensioni, durate e percentuali scritti nella pagina
│   └── reference-model.js      modello indipendente usato per il confronto
├── docs/                       logo e immagini del README
├── .github/workflows/ci.yml    lint e test a ogni push e pull request
├── eslint.config.js            regole per il JavaScript, anche dentro index.html
├── .stylelintrc.json           regole per il CSS dentro index.html
├── .htmlvalidate.json          regole per l'HTML
├── package.json                strumenti di sviluppo, non servono per usare la pagina
└── LICENSE                     GNU General Public License v3
```

## ✅ Qualità del codice e test

| Controllo | Strumento | Cosa verifica |
|---|---|---|
| Motore di calcolo | `node:test` | Casi calcolabili a mano (catene, merge, GFS, crescita, riduzione), confronto giorno per giorno con un modello indipendente su 300 configurazioni casuali, picco peggiore del calendario con e senza crescita, e capacità che non scende mai aumentando crescita o orizzonte |
| Testi della pagina | `node:test` | Numeri all'italiana (1.883, 2,5), dimensioni in GB, TB e PB, durate, singolari e articoli davanti alle percentuali |
| HTML | [html-validate](https://html-validate.org/) | Struttura, attributi e regole di accessibilità WCAG |
| JavaScript | [ESLint](https://eslint.org/) con eslint-plugin-html | Errori nel codice, anche dentro `index.html` |
| CSS | [Stylelint](https://stylelint.io/) con postcss-html | Errori e regole duplicate nel CSS dentro `index.html` |
| Integrazione continua | GitHub Actions | Esegue tutti i controlli a ogni push e pull request |

```bash
npm ci          # installa gli strumenti di sviluppo (serve Node.js 22 o successivo)
npm test        # test del motore di calcolo e dei testi
npm run lint    # controlli su HTML, JavaScript e CSS
```

Il motore di calcolo sta in `index.html`, tra i commenti `/*ENGINE-START*/` e `/*ENGINE-END*/`, e le funzioni che scrivono numeri e testi tra `/*FORMAT-START*/` e `/*FORMAT-END*/`: i test li leggono da lì, così la pagina resta un solo file.

## 🤝 Contribuire

Segnalazioni e proposte sono benvenute: apri una [issue](https://github.com/federicolm/ElbowRoom/issues) o una pull request.

- L'interfaccia è in italiano: mantieni il tono e i termini già usati.
- La pagina deve restare un solo file, senza dipendenze.
- Se modifichi il motore di calcolo, aggiorna i test ed esegui `npm test` e `npm run lint` prima della pull request.

## 📄 Licenza

Distribuito con licenza **GNU General Public License v3.0 o successiva** ([GPL-3.0-or-later](https://spdx.org/licenses/GPL-3.0-or-later.html)). Il testo completo è nel file [LICENSE](LICENSE).

In breve, la GPLv3 ti permette di:

- ✅ **usare** il programma per qualsiasi scopo, anche commerciale;
- ✅ **studiarlo e modificarlo**;
- ✅ **distribuirlo**, originale o modificato.

A queste condizioni:

- 📌 chi distribuisce il programma, anche modificato, deve usare la **stessa licenza** e rendere disponibile il **codice sorgente** (*copyleft*);
- 📌 vanno mantenuti gli **avvisi di copyright e di licenza**, e le modifiche vanno segnalate;
- ⚠️ il programma è fornito **senza alcuna garanzia**.

Questa è solo una sintesi: fa fede il testo della licenza. Una guida ufficiale è su [gnu.org](https://www.gnu.org/licenses/quick-guide-gplv3.html).

<div align="center">
<sub>Se Elbow Room ti è utile, lascia una ⭐ al repository.</sub>
</div>
