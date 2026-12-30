# Sito web della Sezione S.A.T. Ravina

Sito statico (HTML, CSS e JavaScript, senza librerie né passaggi di compilazione) che sostituisce http://www.satravina.it/.

## Aggiungere una notizia

Apri [`content/notizie.txt`](content/notizie.txt) con un editor di testo, aggiungi un blocco, salva e ricarica il file sul server:

```
titolo: Gita al Lago Santo
data: 15/03/2027
evidenza: si
allegato: assets/doc/volantino.pdf | Volantino

Ritrovo in piazza a Ravina alle ore 8.00.
===
```

- Le notizie sono separate da una riga `===`. Solo `titolo` è obbligatorio.
- Data futura: "Prossime attività" (anche in Home). Data passata: "Notizie passate". Senza data: "Avvisi".
- Le istruzioni complete sono in cima al file.
- Salva il file con codifica **UTF-8**, altrimenti le lettere accentate non si vedono bene.

Le foto vanno in `assets/img/`, i documenti in `assets/doc/`.

## Vedere il sito sul proprio computer

Serve [Node.js](https://nodejs.org/) 18 o successivo:

```bash
npm start      # poi apri http://localhost:8000
npm test       # controlla anche che notizie.txt sia scritto correttamente
```

Aprire `index.html` con un doppio clic non basta: il browser non permette di leggere i file di testo.

## Pubblicazione

Copia sul server web: i file `.html` e le cartelle `css/`, `js/`, `content/`, `assets/`. Non serve Node.js sul server.

## Dove sono i contenuti

| Pagina | File da modificare |
| --- | --- |
| Home, Baita, Direttivo | `index.html`, `baita.html`, `direttivo.html` |
| Inviti e Notizie | `content/notizie.txt` |
| Sentieri | `content/sentieri.json` |
| Attività, Km Verticale, Fotogallery | `content/archivio.json` |
| Menu, piede di pagina, link utili | `js/site.js` |

In `content/archivio.json` ogni voce ha `titolo` e, se servono, `data`, `testo` (HTML), `immagini`, `allegati` e `id` (per la pagina "Continua a leggere"). Le voci nuove vanno in cima all'elenco.
