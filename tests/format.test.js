// Test delle funzioni che scrivono numeri, dimensioni, durate e percentuali in index.html.
// Le funzioni vengono estratte dalla pagina (tra i marcatori FORMAT-START e FORMAT-END) insieme al motore,
// da cui prendono le costanti YEAR e MONTH.
//
// SPDX-License-Identifier: GPL-3.0-or-later

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const block = name => {
  const start = html.indexOf(`/*${name}-START*/`), end = html.indexOf(`/*${name}-END*/`);
  assert.ok(start > 0 && end > start, `marcatori ${name} non trovati in index.html`);
  return html.slice(start, end);
};
const f = new Function(`${block('ENGINE')}\n${block('FORMAT')}\nreturn { nf, int, dec, pct, plur, artPct, size, fmtDur, dayLabel };`)();

test('migliaia con il punto anche a quattro cifre, virgola per i decimali', () => {
  assert.equal(f.int(999), '999');
  assert.equal(f.int(1883), '1.883');
  assert.equal(f.int(18250), '18.250');
  assert.equal(f.nf(2.5, 1), '2,5');
  assert.equal(f.dec(1.25), '1,25');
  assert.equal(f.dec(3), '3');
  assert.equal(f.pct(0.2), '20%');
  assert.equal(f.pct(10), '1.000%');
});

test('dimensioni in GB, TB e PB con tre cifre significative', () => {
  assert.equal(f.size(0), '0 GB');
  assert.equal(f.size(999.4), '999 GB');
  assert.equal(f.size(999.5), '1,00 TB');
  assert.equal(f.size(65720), '65,7 TB');
  assert.equal(f.size(151700), '152 TB');
  assert.equal(f.size(1.85e6), '1,85 PB');
  assert.equal(f.size(2.5e9), '2.500 PB');
});

test('singolare e plurale di quantità e durate', () => {
  assert.equal(f.plur(1, 'incrementale', 'incrementali'), '1 incrementale');
  assert.equal(f.plur(0, 'incrementale', 'incrementali'), '0 incrementali');
  assert.equal(f.plur(4698, 'incrementale', 'incrementali'), '4.698 incrementali');
  assert.equal(f.fmtDur(1), '1 giorno');
  assert.equal(f.fmtDur(30), '30 giorni');
  assert.equal(f.fmtDur(183), '6 mesi');
  assert.equal(f.fmtDur(365), '1 anno');
  assert.equal(f.fmtDur(400), '1,1 anni');
  assert.equal(f.fmtDur(18250), '50 anni');
});

test("articolo davanti alle percentuali: il, l' e lo, anche con la preposizione di", () => {
  const cases = [
    [0.2, 'il 20%', 'del 20%'], [0, 'lo 0%', 'dello 0%'], [0.005, 'lo 0,5%', 'dello 0,5%'],
    [0.01, "l'1%", "dell'1%"], [0.08, "l'8%", "dell'8%"], [0.11, "l'11%", "dell'11%"],
    [0.18, 'il 18%', 'del 18%'], [0.8, "l'80%", "dell'80%"], [0.855, "l'85,5%", "dell'85,5%"],
    [1, 'il 100%', 'del 100%'], [8.5, "l'850%", "dell'850%"]
  ];
  for (const [x, art, di] of cases) {
    assert.equal(f.artPct(x), art);
    assert.equal(f.artPct(x, true), di);
  }
});

test('etichette dei giorni nel grafico e nelle tabelle', () => {
  assert.equal(f.dayLabel(0), 'giorno 1');
  assert.equal(f.dayLabel(189), 'giorno 190 · mese 7');
  assert.equal(f.dayLabel(1099), 'giorno 1.100 · anno 4');
});
