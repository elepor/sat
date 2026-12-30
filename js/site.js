import { escapeHtml, leggiNotizie, raggruppa } from './notizie.js';

const MENU = [
  ['home', 'index.html', 'Home'],
  ['baita', 'baita.html', 'Baita SAT'],
  ['notizie', 'notizie.html', 'Inviti e Notizie'],
  ['attivita', 'attivita.html', 'Attività'],
  ['sentieri', 'sentieri.html', 'Sentieri'],
  ['direttivo', 'direttivo.html', 'Il Direttivo'],
  ['km-verticale', 'km-verticale.html', 'Km Verticale'],
  ['fotogallery', 'fotogallery.html', 'Fotogallery'],
];

const LINK_UTILI = [
  ['SAT Trento', 'https://www.sat.tn.it/'],
  ['Meteo Trentino', 'https://www.meteotrentino.it/'],
  ['Meteo Alto Adige', 'http://www.provincia.bz.it/meteo/'],
  ['Scuola di alpinismo G. Graffer', 'http://www.scuolagraffer.it/'],
  ['Rarahil Memorial School', 'http://www.rarahil.edu.np/'],
  ['Fondazione Senza Frontiere ONLUS', 'http://www.senzafrontiere.com/'],
  ['Trento Film Festival', 'http://www.trentofestival.it/'],
];

const pagina = document.body.dataset.pagina;
const $ = (selettore) => document.querySelector(selettore);
const esterno = 'target="_blank" rel="noopener"';

function cornice() {
  const voci = MENU.map(([id, url, nome]) =>
    `<li><a href="${url}"${id === pagina ? ' aria-current="page"' : ''}>${nome}</a></li>`).join('');

  document.body.insertAdjacentHTML('afterbegin', `
    <a class="salta" href="#contenuto">Vai al contenuto</a>
    <header class="testata">
      <div class="contenitore testata-riga">
        <a class="marchio" href="index.html">
          <svg viewBox="0 0 48 32" aria-hidden="true"><path d="M0 31 17 3l9 15 5-7 17 20z"/></svg>
          <span><strong>S.A.T. Ravina</strong><small>Società Alpinisti Tridentini</small></span>
        </a>
        <button class="menu-pulsante" aria-expanded="false" aria-controls="menu" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
        <nav id="menu"><ul>${voci}</ul></nav>
      </div>
    </header>`);

  document.body.insertAdjacentHTML('beforeend', `
    <footer class="piede">
      <div class="contenitore piede-colonne">
        <div>
          <h2>Sezione S.A.T. Ravina</h2>
          <p>Sede sociale: Via per Belvedere 67, Ravina (Trento)</p>
          <p><a href="mailto:info@satravina.it">info@satravina.it</a></p>
        </div>
        <div>
          <h2>Link utili</h2>
          <ul>${LINK_UTILI.map(([nome, url]) => `<li><a href="${url}" ${esterno}>${nome}</a></li>`).join('')}</ul>
        </div>
      </div>
      <p class="contenitore copyright">© ${new Date().getFullYear()} Sezione S.A.T. Ravina ·
        <a href="https://www.iubenda.com/privacy-policy/144976" ${esterno}>Privacy Policy</a></p>
    </footer>
    <dialog class="ingrandimento"><img alt=""><form method="dialog"><button aria-label="Chiudi">×</button></form></dialog>`);

  const pulsante = $('.menu-pulsante');
  pulsante.addEventListener('click', () => {
    const aperto = pulsante.getAttribute('aria-expanded') !== 'true';
    pulsante.setAttribute('aria-expanded', String(aperto));
  });

  // Un tocco su una foto la apre ingrandita.
  const dialogo = $('.ingrandimento');
  document.addEventListener('click', (evento) => {
    const foto = evento.target.closest('img[data-zoom]');
    if (foto) {
      dialogo.querySelector('img').src = foto.src;
      dialogo.querySelector('img').alt = foto.alt;
      dialogo.showModal();
    } else if (evento.target === dialogo) {
      dialogo.close();
    }
  });
}

async function carica(url) {
  const risposta = await fetch(url, { cache: 'no-cache' });
  if (!risposta.ok) throw new Error(`${url}: ${risposta.status}`);
  return url.endsWith('.json') ? risposta.json() : risposta.text();
}

const dataEstesa = (data) =>
  data.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

function foto(immagini = [], titolo = '') {
  if (!immagini.length) return '';
  return `<div class="foto">${immagini.map((src) =>
    `<img src="${escapeHtml(src)}" alt="${escapeHtml(titolo)}" loading="lazy" data-zoom>`).join('')}</div>`;
}

function allegati(lista = []) {
  if (!lista.length) return '';
  return `<ul class="allegati">${lista.map((a) =>
    `<li><a href="${escapeHtml(a.file)}" ${esterno}>📄 ${escapeHtml(a.nome)}</a></li>`).join('')}</ul>`;
}

function scheda({ titolo, data, testo = '', immagini, allegati: files }, { classe = '', livello = 'h2' } = {}) {
  return `<article class="scheda ${classe}">
    ${data ? `<p class="data">${escapeHtml(data)}</p>` : ''}
    <${livello}>${escapeHtml(titolo)}</${livello}>
    ${foto(immagini, titolo)}
    <div class="testo">${testo}</div>
    ${allegati(files)}
  </article>`;
}

const schedaNotizia = (n, opzioni) =>
  scheda({ ...n, data: n.data && dataEstesa(n.data) }, { classe: n.evidenza ? 'evidenza' : '', ...opzioni });

async function notizie() {
  const tutte = leggiNotizie(await carica('content/notizie.txt'));
  tutte.filter((n) => n.dataNonValida).forEach((n) =>
    console.warn(`notizie.txt: data non valida "${n.dataNonValida}" in "${n.titolo}"`));
  return raggruppa(tutte);
}

async function paginaHome() {
  const { avvisi, prossime, passate } = await notizie();
  const inEvidenza = [...avvisi, ...passate].filter((n) => n.evidenza);
  const elenco = prossime.length ? prossime : passate.filter((n) => !n.evidenza);
  $('#titolo-notizie').textContent = prossime.length ? 'Prossime attività' : 'Ultime notizie';
  $('#ultime-notizie').innerHTML = [...inEvidenza, ...elenco.slice(0, 3)].map((n) => {
    // In Home solo il primo paragrafo: il resto è nella pagina Notizie.
    const fine = n.testo.indexOf('</p>');
    const testo = fine > 0 ? n.testo.slice(0, fine + 4) : n.testo;
    return schedaNotizia({ ...n, testo, immagini: [], allegati: [] }, { livello: 'h3' });
  }).join('');
}

async function paginaNotizie() {
  const { avvisi, prossime, passate } = await notizie();
  const gruppo = (titolo, lista, vuoto = '') => {
    if (!lista.length && !vuoto) return '';
    const corpo = lista.length
      ? `<div class="pila">${lista.map((n) => schedaNotizia(n, { livello: 'h3' })).join('')}</div>`
      : `<p class="vuoto">${vuoto}</p>`;
    return `<section><h2>${titolo}</h2>${corpo}</section>`;
  };
  $('#notizie').innerHTML =
    gruppo('Prossime attività', prossime, 'Al momento non ci sono attività in programma. Torna presto!') +
    gruppo('Avvisi', avvisi) +
    gruppo('Notizie passate', passate);
}

async function paginaArchivio() {
  const archivio = await carica('content/archivio.json');
  $('#archivio').innerHTML = archivio[pagina].map((voce) => {
    const semplice = voce.testo?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() ?? '';
    // I testi lunghi si leggono in una pagina a parte.
    if (!voce.id || semplice.length < 400) return scheda(voce);
    return `<article class="scheda">
      ${voce.data ? `<p class="data">${escapeHtml(voce.data)}</p>` : ''}
      <h2>${escapeHtml(voce.titolo)}</h2>
      ${foto(voce.immagini?.slice(0, 1), voce.titolo)}
      <p>${semplice.slice(0, 220)}…</p>
      <a class="leggi" href="articolo.html?id=${encodeURIComponent(voce.id)}">Continua a leggere<span class="nascosto">: ${escapeHtml(voce.titolo)}</span> →</a>
    </article>`;
  }).join('');

  // Nella Fotogallery gli indirizzi degli album diventano pulsanti.
  if (pagina !== 'fotogallery') return;
  for (const link of document.querySelectorAll('#archivio .testo a')) {
    if (!link.textContent.trim().startsWith('http')) continue;
    link.textContent = "Apri l'album →";
    link.classList.add('album');
  }
}

async function paginaArticolo() {
  const archivio = await carica('content/archivio.json');
  const id = new URLSearchParams(location.search).get('id');
  const voce = Object.values(archivio).flat().find((v) => v.id === id);
  if (!voce) {
    $('#articolo').innerHTML = '<h1>Pagina non trovata</h1><p><a href="index.html">Torna alla Home</a></p>';
    return;
  }
  document.title = `${voce.titolo} · S.A.T. Ravina`;
  $('#articolo').innerHTML = scheda(voce, { livello: 'h1' });
}

async function paginaSentieri() {
  const sentieri = await carica('content/sentieri.json');
  $('#indice-sentieri').innerHTML = sentieri.map((s, i) =>
    `<a href="#sentiero-${i}">${escapeHtml(s.titolo)}</a>`).join('');

  $('#sentieri').innerHTML = sentieri.map((s, i) => {
    const dati = Object.entries(s.dati).map(([k, v]) =>
      `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join('');
    const righe = s.tappe.map((t) => `<tr>${[t.localita, t.quota, t.distanza, t.andata, t.ritorno]
      .map((v) => `<td>${escapeHtml(v ?? '')}</td>`).join('')}</tr>`).join('');
    return `<article class="scheda sentiero" id="sentiero-${i}">
      <h2>${escapeHtml(s.titolo)}</h2>
      ${foto([s.foto], `Sentiero ${s.titolo}`)}
      ${(s.note ?? []).map((n) => `<p>${escapeHtml(n)}</p>`).join('')}
      ${dati ? `<dl>${dati}</dl>` : ''}
      ${righe ? `<details><summary>Tappe e tempi</summary><div class="tabella"><table>
        <thead><tr><th>Località</th><th>Quota</th><th title="Distanza alla tappa successiva">Dist.</th><th>Andata</th><th>Ritorno</th></tr></thead>
        <tbody>${righe}</tbody></table></div></details>` : ''}
    </article>`;
  }).join('');
}

const PAGINE = {
  home: paginaHome,
  notizie: paginaNotizie,
  attivita: paginaArchivio,
  'km-verticale': paginaArchivio,
  fotogallery: paginaArchivio,
  articolo: paginaArticolo,
  sentieri: paginaSentieri,
};

cornice();
PAGINE[pagina]?.().catch((errore) => {
  console.error(errore);
  $('#contenuto').insertAdjacentHTML('beforeend',
    '<p class="contenitore vuoto">Impossibile caricare i contenuti. Riprova più tardi.</p>');
});
