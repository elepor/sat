import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { leggiData, leggiNotizie, raggruppa } from '../js/notizie.js';

test('legge intestazioni e testo, anche con file salvato da Windows', () => {
  const [a, b] = leggiNotizie(
    '\uFEFF# commento\r\ntitolo: Gita\r\ndata: 05/03/2027\r\nallegato: assets/doc/a.pdf | Volantino\r\n\r\n' +
    'Ritrovo: ore 8.\r\nseconda riga\r\n\r\n- uno\r\n- due\r\n===\r\ntitolo: Avviso soci\r\n\r\nCiao\r\n===\r\n');
  assert.equal(a.titolo, 'Gita');
  assert.deepEqual(a.data, new Date(2027, 2, 5));
  assert.deepEqual(a.allegati, [{ file: 'assets/doc/a.pdf', nome: 'Volantino' }]);
  assert.equal(a.testo, '<p>Ritrovo: ore 8.<br>seconda riga</p><ul><li>uno</li><li>due</li></ul>');
  assert.equal(b.data, null);
});

test('il testo non può inserire HTML; link, email e grassetto funzionano', () => {
  const [n] = leggiNotizie('titolo: X\n\n<img onerror=x> **forte** https://sat.tn.it/a?b=1&c=2. info@satravina.it');
  assert.equal(n.testo,
    '<p>&lt;img onerror=x&gt; <strong>forte</strong> ' +
    '<a href="https://sat.tn.it/a?b=1&amp;c=2" target="_blank" rel="noopener">https://sat.tn.it/a?b=1&amp;c=2</a>. ' +
    '<a href="mailto:info@satravina.it">info@satravina.it</a></p>');
});

test('rifiuta le date inesistenti', () => {
  assert.equal(leggiData('31/02/2027'), null);
  assert.equal(leggiData('domani'), null);
  assert.deepEqual(leggiData('2027-02-28'), new Date(2027, 1, 28));
});

test('un evento di oggi è ancora tra le prossime attività', () => {
  const notizie = leggiNotizie('data: 1/1/2027\n===\ndata: 31/12/2026\n===\ndata: 2/1/2027');
  const { prossime, passate } = raggruppa(notizie, new Date(2027, 0, 1, 18, 0));
  assert.deepEqual(prossime.map((n) => n.data.getDate()), [1, 2]);
  assert.deepEqual(passate.map((n) => n.data.getDate()), [31]);
});

test('il file delle notizie pubblicato non ha errori', async () => {
  const notizie = leggiNotizie(await readFile(new URL('../content/notizie.txt', import.meta.url), 'utf8'));
  assert.ok(notizie.length);
  for (const n of notizie) {
    assert.notEqual(n.titolo, 'Avviso', 'manca "titolo:" in una notizia');
    assert.equal(n.dataNonValida, undefined, `data non valida in "${n.titolo}"`);
  }
});
