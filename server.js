// Server locale per vedere il sito in anteprima: node server.js
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const radice = fileURLToPath(new URL('.', import.meta.url));
const porta = Number(process.env.PORT) || 8000;
const TIPI = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.pdf': 'application/pdf',
};

createServer(async (richiesta, risposta) => {
  try {
    const percorso = decodeURIComponent(new URL(richiesta.url, 'http://localhost').pathname);
    const file = normalize(join(radice, percorso.endsWith('/') ? `${percorso}index.html` : percorso));
    const nascosto = file.slice(radice.length).split(sep).some((parte) => parte.startsWith('.'));
    if (!file.startsWith(radice) || nascosto) throw new Error('non consentito');
    const contenuto = await readFile(file);
    risposta.writeHead(200, { 'Content-Type': TIPI[extname(file).toLowerCase()] ?? 'application/octet-stream' });
    risposta.end(contenuto);
  } catch {
    risposta.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    risposta.end('Pagina non trovata');
  }
}).listen(porta, '127.0.0.1', () => console.log(`Sito disponibile su http://localhost:${porta}`));
