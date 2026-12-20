// Modello di riferimento "a forza bruta" per verificare simulate() di index.html.
// È scritto in modo diverso dal motore: tiene ogni punto di ripristino come oggetto
// e applica le regole di retention in modo esplicito, giorno per giorno.
//
// SPDX-License-Identifier: GPL-3.0-or-later

const nextWeekly = x => x + ((7 - (x % 7)) % 7);

export function referenceModel(P, N) {
  const gfs = P.ret.mode === 'gfs';
  const Rs = Math.max(1, Math.round(gfs ? P.ret.short : P.ret.days));
  const kW = gfs ? Math.round(P.ret.w) * 7 : 0;
  const kM = gfs ? Math.round(P.ret.m * 365 / 12) : 0;
  const kY = gfs ? Math.round(P.ret.y * 365) : 0;
  // calendario: mesi e anni iniziano nel primo giorno "settimanale" dopo l'inizio del periodo
  const monthDays = new Set(), yearDays = new Set();
  for (let i = 0; ; i++) { const d = nextWeekly(Math.ceil(i * 365 / 12)); if (d >= N) break; monthDays.add(d); }
  for (let i = 0; ; i++) { const d = nextWeekly(i * 365); if (d >= N) break; yearDays.add(d); }
  const fm = P.full.mode;
  const isRegularFull = d => fm === 'days' ? d % Math.max(1, P.full.n) === 0 : fm === 'month' ? monthDays.has(d) : d === 0;
  const keepOf = d => {
    if (!gfs) return 0;
    let k = 0;
    if (kW && d % 7 === 0) k = Math.max(k, kW);
    if (kM && monthDays.has(d)) k = Math.max(k, kM);
    if (kY && yearDays.has(d)) k = Math.max(k, kY);
    return k;
  };
  // la crescita dura gli anni indicati (horizon), poi i dati restano fermi
  const growthDays = P.g ? Math.round((P.horizon || 0) * 365) : 0;
  const size = d => P.S0 * Math.pow(1 + P.g, Math.min(d, growthDays) / 365);
  const r = P.runs, rho = P.rho, merge = fm === 'forever';
  let chain = [], archive = [];
  const pre = new Float64Array(N);
  let peak = null;
  for (let t = 0; t < N; t++) {
    // 1. scrittura dei backup del giorno
    const keep = keepOf(t), full = isRegularFull(t) || keep > 0;
    const inc = r > 0 ? Math.min(size(t), P.cDay * size(t) / r) : 0;
    if (full) chain.push({ day: t, full: true, size: size(t) / rho, keep });
    for (let j = 0; j < (full ? Math.max(0, r - 1) : r); j++) chain.push({ day: t, full: false, size: inc / rho, keep: 0 });
    // 2. occupazione prima della pulizia
    let tot = 0, nf = 0, ni = 0;
    for (const p of chain) { tot += p.size; if (p.full) nf++; else ni++; }
    for (const p of archive) tot += p.size;
    pre[t] = tot;
    if (!peak || tot > peak.tot * (1 + 1e-12)) peak = { t, tot, nf, ni, ng: archive.length };
    // 3. pulizia: serve il punto più vecchio ancora in retention, con tutto ciò da cui dipende
    const w = t - Rs + 1;
    if (w > 0) {
      let q = chain.findIndex(p => p.day >= w);
      if (q < 0) q = chain.length - 1; // nessun punto nella finestra: resta l'ultimo
      let cut = q;
      if (merge) {
        // incrementale perpetuo: il punto più vecchio diventa una full sintetica
        if (!chain[q].full) chain[q] = { day: chain[q].day, full: true, size: size(chain[q].day) / rho, keep: 0 };
      } else {
        while (cut > 0 && !chain[cut].full) cut--; // la catena va tenuta fino alla sua full
      }
      for (let i = 0; i < cut; i++) if (chain[i].keep > 0) archive.push(chain[i]);
      chain = chain.slice(cut);
    }
    archive = archive.filter(p => t - p.day < p.keep);
  }
  return { pre, peak };
}

// generatore pseudo-casuale con seme, per test ripetibili
export function randomSource(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
