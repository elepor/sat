// Lettura del file di testo content/notizie.txt. Nessun accesso al DOM, così si può testare con Node.

const CHIAVI = ['titolo', 'data', 'evidenza', 'immagine', 'allegato'];

export function escapeHtml(testo) {
  const entita = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(testo).replace(/[&<>"']/g, (c) => entita[c]);
}

// Accetta GG/MM/AAAA oppure AAAA-MM-GG; restituisce null se la data non esiste.
export function leggiData(testo = '') {
  let m = testo.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  let parti = m && [m[3], m[2], m[1]];
  if (!parti) {
    m = testo.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    parti = m && [m[1], m[2], m[3]];
  }
  if (!parti) return null;
  const [anno, mese, giorno] = parti.map(Number);
  const data = new Date(anno, mese - 1, giorno);
  return data.getMonth() === mese - 1 && data.getDate() === giorno ? data : null;
}

function inLinea(riga) {
  const link = /(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)])|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;
  let html = '';
  let fine = 0;
  for (const m of riga.matchAll(link)) {
    html += escapeHtml(riga.slice(fine, m.index));
    if (m[1]) {
      const breve = m[1].length > 45 ? `${m[1].slice(0, 42)}…` : m[1];
      html += `<a href="${escapeHtml(m[1])}" target="_blank" rel="noopener">${escapeHtml(breve)}</a>`;
    } else {
      html += `<a href="mailto:${escapeHtml(m[2])}">${escapeHtml(m[2])}</a>`;
    }
    fine = m.index + m[0].length;
  }
  html += escapeHtml(riga.slice(fine));
  return html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

export function testoInHtml(testo) {
  return testo
    .split(/\n\s*\n/)
    .map((blocco) => blocco.trim())
    .filter(Boolean)
    .map((blocco) => {
      const righe = blocco.split('\n').map((r) => r.trim());
      if (righe.every((r) => r.startsWith('- '))) {
        return `<ul>${righe.map((r) => `<li>${inLinea(r.slice(2))}</li>`).join('')}</ul>`;
      }
      return `<p>${righe.map(inLinea).join('<br>')}</p>`;
    })
    .join('');
}

function leggiNotizia(blocco) {
  const righe = blocco.trim().split('\n');
  const notizia = { titolo: 'Avviso', data: null, evidenza: false, immagini: [], allegati: [] };
  let i = 0;
  for (; i < righe.length; i++) {
    const m = righe[i].match(/^\s*(\w+)\s*:\s*(.*?)\s*$/);
    const chiave = m?.[1].toLowerCase();
    if (!CHIAVI.includes(chiave)) break;
    const valore = m[2];
    if (!valore) continue;
    if (chiave === 'titolo') notizia.titolo = valore;
    if (chiave === 'evidenza') notizia.evidenza = /^s(i|ì)$/i.test(valore);
    if (chiave === 'immagine') notizia.immagini.push(valore);
    if (chiave === 'allegato') {
      const [file, nome] = valore.split('|').map((v) => v.trim());
      notizia.allegati.push({ file, nome: nome || file.split('/').pop() });
    }
    if (chiave === 'data') {
      notizia.data = leggiData(valore);
      if (!notizia.data) notizia.dataNonValida = valore;
    }
  }
  notizia.testo = testoInHtml(righe.slice(i).join('\n'));
  return notizia;
}

export function leggiNotizie(contenuto) {
  return contenuto
    .replace(/^\uFEFF/, '')
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .filter((riga) => !riga.startsWith('#'))
    .join('\n')
    .split(/^[ \t]*={3,}[ \t]*$/m)
    .filter((blocco) => blocco.trim())
    .map(leggiNotizia);
}

export function raggruppa(notizie, oggi = new Date()) {
  const inizioGiorno = new Date(oggi.getFullYear(), oggi.getMonth(), oggi.getDate());
  return {
    avvisi: notizie.filter((n) => !n.data),
    prossime: notizie.filter((n) => n.data && n.data >= inizioGiorno).sort((a, b) => a.data - b.data),
    passate: notizie.filter((n) => n.data && n.data < inizioGiorno).sort((a, b) => b.data - a.data),
  };
}
