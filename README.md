# Sito Web S.A.T. Ravina

Un sito web statico moderno per la Sezione di Ravina della Società Alpinisti Tridentini (S.A.T.).

## 📋 Descrizione

Questo progetto rappresenta un rifacimento completo del sito web della sezione SAT di Ravina, trasformando il vecchio sito (http://www.satravina.it/) in una piattaforma moderna, responsive e user-friendly. Il sito mantiene tutti i contenuti essenziali dell'originale ma con un design contemporaneo e funzionalità migliorate.

## 🎯 Caratteristiche Principali

### ✨ Design e UX
- **Design responsive** - Ottimizzato per desktop, tablet e smartphone
- **Tema montano** - Colori e grafica ispirati al mondo della montagna
- **Navigazione intuitiva** - Menu chiaro e percorsi di navigazione logici
- **Accessibilità** - Conforme alle best practices di accessibilità web

### 🔧 Funzionalità Tecniche
- **HTML5 semantico** - Struttura pulita e SEO-friendly
- **CSS moderno** - Flexbox, Grid, animazioni CSS3
- **JavaScript vanilla** - Nessuna dipendenza esterna
- **Performance ottimizzate** - Caricamento veloce e lazy loading
- **PWA ready** - Preparato per diventare una Progressive Web App

### 📱 Funzionalità Interattive
- **Menu hamburger** responsive per dispositivi mobili
- **Galleria fotografica** con lightbox e navigazione touch
- **Form di contatto** con validazione
- **Animazioni scroll** per una UX coinvolgente
- **Sistema di filtri** per la galleria e le attività

## 📁 Struttura del Progetto

```
sat/
├── index.html              # Homepage
├── css/
│   └── style.css           # Stili principali
├── js/
│   ├── script.js           # JavaScript principale
│   └── gallery.js          # Funzionalità galleria
├── images/
│   ├── logo-placeholder.png
│   ├── mountain-hero.jpg
│   └── gallery/            # Immagini galleria
├── pages/
│   ├── attivita.html       # Pagina attività
│   ├── baita.html          # Informazioni baita
│   ├── contatti.html       # Contatti e form
│   ├── direttivo.html      # Membri del direttivo
│   ├── fotogallery.html    # Galleria fotografica
│   ├── notizie.html        # Notizie e inviti
│   └── sentieri.html       # Sentieri e mappe
└── README.md               # Questo file
```

## 🚀 Come Iniziare

### Installazione
1. Clona o scarica il progetto
2. Apri `index.html` in un browser web
3. Per lo sviluppo, usa un server locale (es. Live Server di VS Code)

### Server Locale (Raccomandato)
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (se hai http-server installato)
npx http-server

# Con PHP
php -S localhost:8000
```

Poi visita `http://localhost:8000`

## 📄 Pagine del Sito

### 🏠 Homepage (`index.html`)
- Hero section con immagine di montagna
- Notizie in evidenza della sezione
- Menu di navigazione verso tutte le sezioni
- Link esterni utili (SAT Trento, Meteo, ecc.)

### 🏔️ Attività (`pages/attivita.html`)
- Categorie di attività organizzate dalla sezione
- Calendario annuale degli eventi
- Informazioni su come partecipare
- Sezioni per escursioni, alpinismo, attività invernali

### 🥾 Sentieri (`pages/sentieri.html`)
- Dettagli del sentiero SAT 614 (Guardadocio)
- Altri sentieri della zona
- Informazioni su manutenzione e sicurezza
- Programma manutenzioni

### 🏠 Baita SAT (`pages/baita.html`)
- Informazioni sulla baita della sezione
- Dettagli per prenotazioni
- Contatti del responsabile
- Regole di utilizzo

### 📢 Notizie (`pages/notizie.html`)
- Ultime notizie e comunicazioni
- Eventi in programma
- Archivio notizie precedenti
- Iscrizione newsletter

### 👥 Il Direttivo (`pages/direttivo.html`)
- Membri del direttivo attuale
- Ruoli e responsabilità
- Memoria di Simone Navarini
- Informazioni per candidarsi

### 📸 Fotogallery (`pages/fotogallery.html`)
- Galleria fotografica interattiva
- Filtri per categoria (escursioni, eventi, manutenzione)
- Visualizzazione a schermo intero
- Archivi fotografici degli anni precedenti

### 📞 Contatti (`pages/contatti.html`)
- Form di contatto funzionale
- Informazioni per raggiungerci
- Orari delle riunioni
- Mappa della località

## 🎨 Personalizzazione

### Colori del Tema
I colori principali possono essere modificati nel file `css/style.css`:

```css
:root {
  --primary-color: #27ae60;    /* Verde SAT */
  --secondary-color: #2c3e50;  /* Blu scuro */
  --accent-color: #229954;     /* Verde scuro */
  --text-color: #333;          /* Grigio scuro */
  --background-color: #f9f9f9; /* Grigio chiaro */
}
```

### Immagini
- Sostituisci i placeholder in `/images/` con immagini reali
- Per la galleria, aggiungi immagini in `/images/gallery/`
- Aggiorna i percorsi nel file `js/gallery.js`

### Contenuti
- Modifica i testi nelle pagine HTML
- Aggiorna le informazioni di contatto
- Personalizza le attività e gli eventi

## 🔧 Funzionalità JavaScript

### Script Principale (`js/script.js`)
- Navigazione responsive
- Animazioni di scroll
- Validazione form
- Gestione messaggi utente
- Contatore visite pagina

### Galleria (`js/gallery.js`)
- Sistema di filtri
- Modal con navigazione
- Supporto touch/swipe
- Generazione placeholder
- Lazy loading immagini

## 📱 Compatibilità

- **Browser moderni**: Chrome, Firefox, Safari, Edge
- **Dispositivi mobili**: iOS, Android
- **Accessibilità**: Conforme WCAG 2.1
- **Performance**: Lighthouse score 90+

## 🛠️ Tecnologie Utilizzate

- **HTML5** - Struttura semantica
- **CSS3** - Styling e animazioni
- **JavaScript ES6+** - Interattività
- **Font Awesome** - Icone
- **Google Fonts** - Typography (Roboto)

## 📈 Miglioramenti Futuri

### Funzionalità Pianificate
- [ ] Sistema di gestione contenuti (CMS)
- [ ] Integrazione con social media
- [ ] Calendario eventi interattivo
- [ ] Sistema di prenotazione online
- [ ] App mobile (PWA)
- [ ] Multilingua (tedesco)

### Integrazioni Possibili
- [ ] Google Maps per sentieri
- [ ] Meteo in tempo reale
- [ ] Sistema di pagamento online
- [ ] Newsletter automatica
- [ ] Chat bot assistenza

## 🤝 Contribuire

Per contribuire al progetto:

1. Fai un fork del repository
2. Crea un branch per la tua feature (`git checkout -b feature/AmazingFeature`)
3. Commit le tue modifiche (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Apri una Pull Request

## 📞 Supporto

Per supporto tecnico o domande:
- **Email**: webmaster@satravina.it
- **Telefono**: +39 0461 XXX XXX
- **Sede**: Ravina di Trento

## 📝 Licenza

Questo progetto è stato creato per la Sezione S.A.T. Ravina della Società Alpinisti Tridentini.

---

## 🏔️ Società Alpinisti Tridentini - Sezione di Ravina

> *"La montagna chiama e devo andare"* - John Muir

**Unisciti a noi per vivere la montagna in sicurezza e condivisione!**

### Collegamenti Utili
- [SAT Trento](http://www.sat.tn.it/)
- [Meteo Trentino](http://www.meteotrentino.it/)
- [Sito originale](http://www.satravina.it/)

---

*Ultima modifica: Ottobre 2025*