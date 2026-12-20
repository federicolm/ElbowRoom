// Test del motore di calcolo di index.html.
// simulate() viene estratta dalla pagina (tra i marcatori ENGINE-START ed ENGINE-END) e verificata
// con casi calcolabili a mano e con un confronto giorno per giorno con un modello indipendente.
//
// SPDX-License-Identifier: GPL-3.0-or-later

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { referenceModel, randomSource } from './reference-model.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const start = html.indexOf('/*ENGINE-START*/'), end = html.indexOf('/*ENGINE-END*/');
assert.ok(start > 0 && end > start, 'marcatori del motore non trovati in index.html');
const { simulate } = new Function(`${html.slice(start, end)}\nreturn { simulate };`)();

// Esempio di base: 2 TB (2.000 GB), 3% di variazione al giorno (60 GB),
// full ogni settimana, un incrementale al giorno, retention 6 mesi (183 giorni).
const base = { S0: 2000, g: 0, cDay: 0.03, runs: 1, full: { mode: 'days', n: 7 }, ret: { mode: 'simple', days: 183 }, rho: 1 };
const run = over => simulate({ ...base, ...over });
const near = (actual, expected, what) =>
  assert.ok(Math.abs(actual - expected) <= 1e-9 * Math.max(1, expected), `${what}: atteso ${expected}, ottenuto ${actual}`);

test('full settimanale + incrementale giornaliero, 6 mesi: 28 full e 162 incrementali', () => {
  const { peak } = run({});
  near(peak.tot, 28 * 2000 + 162 * 60, 'picco');
  assert.equal(peak.nf, 28);
  assert.equal(peak.ni, 162);
  assert.equal(peak.age, 189);
});

test('solo full giornaliere, 7 giorni: 8 full, perché la nuova si scrive prima di cancellare la più vecchia', () => {
  near(run({ runs: 0, full: { mode: 'days', n: 1 }, ret: { mode: 'simple', days: 7 } }).peak.tot, 8 * 2000, 'picco');
});

test('solo full settimanali, 30 giorni: 5 full', () => {
  near(run({ runs: 0, ret: { mode: 'simple', days: 30 } }).peak.tot, 5 * 2000, 'picco');
});

test("retention più corta dell'intervallo tra le full: restano l'ultima full e la nuova", () => {
  near(run({ runs: 0, ret: { mode: 'simple', days: 3 } }).peak.tot, 2 * 2000, 'picco');
});

test('incrementale perpetuo, 30 giorni: una full e 30 incrementali prima del merge', () => {
  const { peak } = run({ full: { mode: 'forever' }, ret: { mode: 'simple', days: 30 } });
  near(peak.tot, 2000 + 30 * 60, 'picco');
  assert.equal(peak.nf + peak.ni, 31);
});

test('incrementali ogni 6 ore, 7 giorni: 2 full e 54 incrementali da 15 GB', () => {
  const { peak } = run({ runs: 4, ret: { mode: 'simple', days: 7 } });
  near(peak.tot, 2 * 2000 + 54 * 15, 'picco');
  assert.equal(peak.ni, 54);
});

test('variazione oltre il 100% al giorno: ogni incrementale è limitato a una full', () => {
  near(run({ cDay: 1.5, ret: { mode: 'simple', days: 7 } }).peak.tot, 14 * 2000, 'picco');
});

test('la riduzione dati divide tutto lo spazio', () => {
  near(run({ rho: 2 }).peak.tot, (28 * 2000 + 162 * 60) / 2, 'picco');
});

test('GFS 7 giorni + 8 full settimanali: 9 full e 6 incrementali al picco', () => {
  const { peak } = run({ ret: { mode: 'gfs', short: 7, w: 8, m: 0, y: 0 } });
  near(peak.tot, 9 * 2000 + 6 * 60, 'picco');
  assert.equal(peak.nf + peak.ng, 9);
});

test('GFS senza full a lungo termine equivale alla retention semplice', () => {
  near(run({ ret: { mode: 'gfs', short: 30, w: 0, m: 0, y: 0 } }).peak.tot, run({ ret: { mode: 'simple', days: 30 } }).peak.tot, 'picco');
});

test('GFS 30 giorni / 8 / 12 / 6 occupa molto meno che conservare tutto per 6 anni', () => {
  const gfs = run({ ret: { mode: 'gfs', short: 30, w: 8, m: 12, y: 6 } });
  const all = run({ ret: { mode: 'simple', days: gfs.total } });
  assert.equal(gfs.total, 6 * 365);
  assert.ok(gfs.peak.tot < all.peak.tot / 10);
});

test("crescita del 10% annuo per un anno: la capacità copre i dati raggiunti alla fine dell'orizzonte", () => {
  const R = run({ g: 0.1, horizon: 1, runs: 0, full: { mode: 'days', n: 1 }, ret: { mode: 'simple', days: 1 } });
  near(R.peak.tot, 2 * 2000 * 1.1, 'picco: due full da 2.200 GB');
});

// Configurazioni in cui il picco dipende dal calendario di settimane, mesi e anni.
const calendar = [
  { full: { mode: 'month' }, runs: 0, ret: { mode: 'simple', days: 60 } },
  { full: { mode: 'month' }, ret: { mode: 'gfs', short: 14, w: 4, m: 12, y: 0 } },
  { full: { mode: 'forever' }, ret: { mode: 'gfs', short: 45, w: 0, m: 0, y: 2 } },
  { full: { mode: 'days', n: 4 }, ret: { mode: 'gfs', short: 30, w: 12, m: 6, y: 6 } },
  { full: { mode: 'days', n: 30 }, ret: { mode: 'gfs', short: 7, w: 0, m: 12, y: 0 } }
];

test('la crescita non riduce mai la capacità: più crescita o un orizzonte più lungo danno un picco più alto', () => {
  // prima della correzione, con l'incrementale perpetuo e 2 full annuali, +0,1% di crescita faceva scendere il picco del 18%
  for (const over of [{}, { ret: { mode: 'gfs', short: 30, w: 8, m: 12, y: 6 } }, ...calendar]) {
    const what = JSON.stringify(over), flat = run({ ...over, g: 0 }).peak.tot;
    let prev = flat;
    for (const g of [0.001, 0.01, 0.05, 0.2]) {
      const cur = run({ ...over, g, horizon: 3 }).peak.tot;
      assert.ok(cur >= prev * (1 - 1e-12), `crescita ${g} in ${what}: ${cur} < ${prev}`);
      prev = cur;
    }
    prev = flat;
    for (const horizon of [1, 2, 5, 10]) {
      const cur = run({ ...over, g: 0.05, horizon }).peak.tot;
      assert.ok(cur >= prev * (1 - 1e-12), `orizzonte ${horizon} in ${what}: ${cur} < ${prev}`);
      prev = cur;
    }
    assert.ok(run({ ...over, g: -0.1, horizon: 3 }).peak.tot <= flat * (1 + 1e-12), `calo dei dati in ${what}`);
  }
});

test("senza crescita l'orizzonte non cambia il risultato", () => {
  near(run({ horizon: 10 }).peak.tot, run({ horizon: 1 }).peak.tot, 'picco');
});

test('confronto giorno per giorno con il modello di riferimento su 300 configurazioni casuali', () => {
  const rand = randomSource(20261218);
  const pick = list => list[Math.floor(rand() * list.length)];
  for (let i = 0; i < 300; i++) {
    const fm = pick(['days', 'days', 'month', 'forever']);
    const gfs = rand() < 0.4;
    const P = {
      S0: pick([100, 1000, 2000, 5000]),
      g: pick([0, 0, 0, 0.1, -0.2]),
      horizon: pick([1, 2]),
      cDay: pick([0, 0.01, 0.03, 0.2, 1.5]),
      runs: pick([0, 1, 1, 2, 3, 6]),
      full: fm === 'days' ? { mode: 'days', n: pick([1, 2, 3, 5, 7, 10, 14]) } : { mode: fm },
      ret: gfs
        ? { mode: 'gfs', short: pick([1, 3, 7, 14, 30]), w: pick([0, 1, 4, 8]), m: pick([0, 1, 3, 12]), y: pick([0, 0, 1, 2]) }
        : { mode: 'simple', days: pick([1, 2, 3, 7, 10, 14, 30, 31, 60, 90, 183]) },
      rho: pick([1, 1.5, 2])
    };
    const R = simulate(P), M = referenceModel(P, R.N);
    for (let t = 0; t < R.N; t++) {
      const err = Math.abs(R.pre[t] - M.pre[t]) / Math.max(1, M.pre[t]);
      if (err > 1e-9) assert.fail(`configurazione ${JSON.stringify(P)}, giorno ${t}: motore ${R.pre[t]}, modello ${M.pre[t]}`);
    }
    assert.equal(R.peak.t, M.peak.t, `giorno del picco, configurazione ${JSON.stringify(P)}`);
    assert.equal(R.peak.nf + R.peak.ng, M.peak.nf + M.peak.ng, `full al picco, configurazione ${JSON.stringify(P)}`);
    assert.equal(R.peak.ni, M.peak.ni, `incrementali al picco, configurazione ${JSON.stringify(P)}`);
  }
});

test('con e senza crescita la simulazione arriva al picco peggiore del calendario (full mensili e GFS)', () => {
  for (const over of calendar) for (const g of [0, 0.05]) {
    const P = { ...base, ...over, g, horizon: 2 };
    const R = simulate(P);
    const longer = referenceModel(P, R.N + 7 * 365);
    near(R.peak.tot, longer.peak.tot, `picco di ${JSON.stringify({ ...over, g })}`);
  }
});

test('archivio GFS con molte full e durate di conservazione coincidenti: identico al modello di riferimento', () => {
  const cases = [
    { mode: 'gfs', short: 30, w: 100, m: 23, y: 3 }, // full settimanali e mensili conservate entrambe 700 giorni
    { mode: 'gfs', short: 14, w: 260, m: 60, y: 10 }
  ];
  for (const ret of cases) {
    const P = { ...base, ret }, R = simulate(P), M = referenceModel(P, R.N);
    for (let t = 0; t < R.N; t++) {
      const err = Math.abs(R.pre[t] - M.pre[t]) / Math.max(1, M.pre[t]);
      if (err > 1e-9) assert.fail(`${JSON.stringify(ret)}, giorno ${t}: motore ${R.pre[t]}, modello ${M.pre[t]}`);
    }
    assert.equal(R.peak.ng, M.peak.ng, `full GFS al picco, ${JSON.stringify(ret)}`);
  }
});
