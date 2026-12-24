import { weekRange, blockOf, LAST_WEEK } from './league.js';
// Monte Carlo over real rosters. Every simulated day: who has a game, who is healthy, who
// fits in the ten starting spots, and what they score.
// Numbers below were fitted on 2025-26 game logs and checked on 2026-27 (about 21,000 games).
export const CFG = { K: 1.0, healthy: 0.92, b2b: 0.83, sd0: 9.6, sd1: 0.128, weekSd: 0.09, seasonSd: 0.05, trust: 0.65, gameMs: 2.4 * 36e5, stream: 0.9, role: 0.05, minutes: 0.35, drift: 0, fa: 21 };
const SLOTS = [0, 1, 2, 3, 4, 5, 6], UTIL = 3;

export function rate(p) {
  const [s, n] = p.season, [m, k] = p.l30, j = p.proj;
  const w = [[s, n], [m, 0.6 * Math.min(k, 12)], [j, j ? 8 : 0]], t = w.reduce((a, x) => a + x[1], 0);
  return t ? w.reduce((a, x) => a + x[0] * x[1], 0) / t : 0;
}
function gauss(rnd) { let u; do u = rnd(); while (u < 1e-12); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283185307 * rnd()); }
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const expectedDelay = p => { // days past ESPN's listed return date: long layoffs slip more
  const base = !p.l15[1] ? 9 : !p.l7[1] ? 4 : 2; return base;
};
// Streaming: how often each manager really picks someone up (one add a day is the league limit),
// leaning on the last four weeks and pulled toward the league average when there is little to go on
export function addRates(lg) {
  const raw = lg.teams.map(t => { let a = 0, n = 0; for (let w = 1; w <= Math.min(lg.week, 23); w++) { const [x, y] = weekRange(w), days = Math.min(y, lg.sp) - x + 1, k = lg.week - w < 4 ? 1 : 0.5; if (days > 0) { a += k * (t.adds?.[w] || 0); n += k * days; } } return [a, n]; });
  const A = raw.reduce((s, r) => s + r[0], 0), D = raw.reduce((s, r) => s + r[1], 0), avg = D ? A / D : 0;
  const cap = lg.limit?.adds > 0 ? lg.limit.perDay ? lg.limit.adds : lg.limit.adds / 7 : 1;
  return raw.map(([a, n]) => Math.min(1, cap, (a + 10 * avg) / (n + 10)));
}
export function pickupRate(lg, now) { // what players added in the last three weeks are really worth
  const v = lg.teams.flatMap(t => t.players).filter(p => p.added && now - p.added < 21 * 864e5 && p.status !== 'OUT').map(rate).filter(x => x > 0).sort((a, b) => a - b);
  return v.length >= 5 ? Math.min(28, Math.max(18, v[Math.floor(v.length * 0.35)])) : CFG.fa;
}
// Roles: when a teammate sits, his shots go somewhere; when he returns they go back. Compares who is
// expected to be out on a given day with who was out in the games behind each player's average.
// Minutes over the last 15 days against the season say who has quietly gained or lost a role.
export function roles(lg, pro, cfg = CFG) {
  const by = {}, games = (t, a, b) => { let n = 0; for (const d in pro[t] || {}) if (+d >= a && +d <= b) n++; return n; };
  for (const p of lg.teams.flatMap(t => t.players)) (by[p.pro] ||= []).push(p);
  const info = new Map();
  for (const [t, ps] of Object.entries(by)) { const S = games(t, 1, lg.sp - 1), M = games(t, lg.sp - 30, lg.sp - 1);
    for (const p of ps) info.set(p.id, { r: rate(p), s: (Math.max(0, S - p.season[1]) + 2 * (1 - cfg.healthy)) / (S + 2), m: (Math.max(0, M - p.l30[1]) + 2 * (1 - cfg.healthy)) / (M + 2), ret: Math.max(p.ret ?? lg.sp + 7, lg.sp), delay: expectedDelay(p) }); }
  const out = (p, d) => { const i = info.get(p.id); if (p.status === 'OUT') return d === lg.sp || d < i.ret ? 1 : Math.exp(-(d - i.ret + 1) / i.delay);
    if (d === lg.sp && p.status !== 'OK') return p.status === 'GTD' ? 0.5 : 0.8; return 1 - cfg.healthy; };
  return p => { const me = info.get(p.id), mates = (by[p.pro] || []).filter(q => q !== p), cache = {}; if (me.r <= 0) return () => 0;
    const [ms, mr] = p.min || [0, 0], trend = ms && mr && p.l15[1] >= 2 ? cfg.minutes * (mr - ms) * me.r / Math.max(12, ms) : 0;
    const b = 0.6 * Math.min(p.l30[1], 12), c = p.proj ? 8 : 0, z = p.season[1] + b + c, ws = z ? (p.season[1] + c) / z : 1, wm = z ? b / z : 0;
    const usual = mates.reduce((x, q) => { const i = info.get(q.id); return x + i.r * (ws * i.s + wm * i.m); }, 0), k = cfg.role * Math.sqrt(33 / Math.max(12, me.r)), lim = 0.25 * me.r;
    return d => cache[d] ??= Math.max(-lim, Math.min(lim, cfg.drift + trend + k * (mates.reduce((x, q) => x + info.get(q.id).r * out(q, d), 0) - usual))); };
}
function prep(lg, pro, now, cfg) {
  const role = roles(lg, pro, cfg);
  return lg.teams.map(t => ({ id: t.id, pl: t.players.map(p => ({
    r: rate(p), role: role(p), mask: SLOTS.reduce((m, s) => p.el.includes(s) ? m | 1 << s : m, 0), g: pro[p.pro] || {}, slot: p.slot, status: p.status,
    ret: Math.max(p.ret ?? lg.sp + 7, lg.sp), delay: expectedDelay(p), long: !p.l15[1] })).sort((a, b) => b.r - a.r) }));
}
export function makeSim(lg, pro, now, cfg = CFG, seed = 7) {
  const rnd = rng(seed), T = prep(lg, pro, now, cfg), use = new Array(7), adds = addRates(lg), pick = pickupRate(lg, now);
  const slate = {}; for (const g of Object.values(pro)) for (const d in g) slate[d] = (slate[d] || 0) + 1 / 30;
  // Rosters hold 13 plus one injured spot. With no free place a pickup means cutting the weakest
  // player, who then stops scoring; managers whose weakest player is too good to cut do it less.
  const spot = lg.teams.map((t, k) => { const P = T[k].pl, act = P.map((p, i) => i).filter(i => P[i].slot !== 13).sort((a, b) => P[a].r - P[b].r);
    const will = i => i === undefined ? 0 : Math.min(1, Math.max(0.2, 1 - (P[i].r - pick - 3) / 8)), room = Math.max(0, 13 - act.length);
    return { room, low: act.slice(0, 2), will: [will(act[0]), will(act[1])], hurt: P.map((p, i) => i).filter(i => P[i].status === 'OUT'), ir: P.some(p => p.slot === 13 && p.status === 'OUT') }; });
  const aug = (P, i, seen) => { for (let s = 0; s < 7; s++) if (P[i].mask >> s & 1 && !(seen.v >> s & 1)) { seen.v |= 1 << s; if (use[s] === -1 || use[s] >= 0 && aug(P, use[s], seen)) { use[s] = i; return true; } } return false; };
  return {
    // one simulated healthy-date draw per player, reused across every day of that simulation
    draw: t => { const b = T[t].pl.map(p => p.status === 'OUT' ? p.ret + Math.floor(-Math.log(1 - rnd()) * p.delay) : -1); b.held = false; return b; },
    day(t, d, back) {
      const P = T[t].pl, sp = spot[t]; use.fill(-1); let ut = 0, sum = 0;
      // Once nobody injured is left to park on the injured spot, a full roster loses its last place
      const squeeze = sp.ir && !sp.room && sp.hurt.every(i => d >= back[i]) ? 1 : 0, next = sp.low[squeeze];
      // Pickups are decided before tipoff: nobody cuts a player on a day he plays
      const add = d > lg.sp && slate[d] && rnd() < adds[t] * cfg.stream * (sp.room ? 1 : sp.will[squeeze]) && (sp.room || back.held || !P[next]?.g[d]);
      if (add) back.held = true;
      const gone = squeeze + (back.held && !sp.room ? 1 : 0), c0 = gone > 0 ? sp.low[0] : -1, c1 = gone > 1 ? sp.low[1] : -1;
      // a starter whose game has begun holds that lineup spot for the day
      if (d === lg.sp) for (const p of P) if (p.slot <= 11 && p.g[d] && now > p.g[d]) { if (p.slot === 11) ut++; else if (p.slot < 7) use[p.slot] = -2; }
      for (let i = 0; i < P.length; i++) {
        const p = P[i], tip = p.g[d]; if (i === c0 || i === c1 || !tip || d === lg.sp && p.status === 'OUT') continue;
        let part = 1;
        if (d === lg.sp && now > tip) { if (p.slot > 11) continue; part = 1 - (now - tip) / cfg.gameMs; if (part <= 0) continue; }
        else {
          if (p.status === 'OUT' && d < back[i]) continue;
          const fit = p.g[d - 1] ? cfg.b2b : cfg.healthy, q = d === lg.sp ? (p.status === 'GTD' ? 0.5 : p.status === 'DOUBTFUL' ? 0.2 : fit) : p.status === 'GTD' && d < lg.sp + 4 ? 0.8 * fit / cfg.healthy : fit;
          if (rnd() > q) continue;
          if (!aug(P, i, { v: 0 })) { if (ut < UTIL) ut++; else continue; }
        }
        // back from three weeks out: about 13% below normal for ten days; shorter layoffs barely show
        const rusty = p.status !== 'OUT' ? 1 : p.long ? d < back[i] + 10 ? 0.87 : 1 : d < back[i] + 3 ? 0.95 : 1, m = (p.r + p.role(d)) * rusty;
        sum += m * part + gauss(rnd) * (cfg.sd0 + cfg.sd1 * m) * Math.sqrt(part);
      }
      // the pickup plays the day he's added, then on his team's ordinary days, if a starting spot is open
      if (back.held && (add || rnd() < (slate[d] || 0)) && (ut < UTIL || use.includes(-1)) && rnd() < cfg.healthy) sum += pick + gauss(rnd) * (cfg.sd0 + cfg.sd1 * pick);
      return sum * cfg.K;
    }, rnd, gauss: () => gauss(rnd)
  };
}
export function gamesLeft(lg, pro, week, now) { // expected usable games per team, for display
  const [a, b] = weekRange(week), o = {};
  for (const t of lg.teams) o[t.id] = t.players.reduce((n, p) => { for (let d = Math.max(a, lg.sp); d <= b; d++) { const g = pro[p.pro]?.[d]; if (g && g > now && !(p.status === 'OUT' && d < (p.ret ?? lg.sp + 7) + expectedDelay(p))) n++; } return n; }, 0);
  return o;
}
export const american = p => { p = Math.min(0.99, Math.max(0.01, p)); const v = p >= 0.5 ? -100 * p / (1 - p) : 100 * (1 - p) / p; const a = Math.abs(v), s = a >= 1000 ? 50 : a >= 200 ? 10 : 5; return Math.sign(v) * Math.max(100, Math.round(a / s) * s); };

export function computeOdds(lg, pro, now = Date.now(), { N = 4000, S = 20000, cfg = CFG, seed = 7 } = {}) {
  const ids = lg.teams.map(t => t.id), n = ids.length, ix = Object.fromEntries(ids.map((x, i) => [x, i]));
  const W = Math.min(lg.week, 23), sim = makeSim(lg, pro, now, cfg, seed);
  const actual = {}; for (const [w, h, hs, a, as] of lg.games) { (actual[w] ||= {})[h] = hs; actual[w][a] = as; }
  const detail = [W, W + 1].filter(w => w <= LAST_WEEK), block = blockOf(Math.min(W, LAST_WEEK));
  const base = ids.map(id => actual[W]?.[id] || 0);
  const wk = detail.map(() => ids.map(() => new Float32Array(N)));
  for (let s = 0; s < N; s++) for (let t = 0; t < n; t++) {
    const back = sim.draw(t);
    detail.forEach((w, k) => { const [a, b] = weekRange(w); let x = 0; for (let d = Math.max(a, lg.sp); d <= b; d++) x += sim.day(t, d, back);
      wk[k][t][s] = Math.round((w === W ? base[t] : 0) + Math.max(0, x * (1 + cfg.weekSd * sim.gauss()))); });
  }
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length, med = a => { const b = Float32Array.from(a).sort(); return b[b.length >> 1]; };
  const share = f => { const c = new Float64Array(n); for (let s = 0; s < N; s++) { const v = ids.map((_, t) => f(t, s)), m = Math.min(...v), k = v.filter(x => x === m).length; v.forEach((x, t) => { if (x === m) c[t] += 1 / k; }); } return Object.fromEntries(ids.map((id, t) => [id, c[t] / N])); };
  const out = { at: now, week: W, block, proj: {}, games: {}, weeks: {} };
  detail.forEach((w, k) => {
    out.proj[w] = Object.fromEntries(ids.map((id, t) => [id, Math.round(mean(wk[k][t]))]));
    out.games[w] = gamesLeft(lg, pro, w, now);
    out.weeks[w] = { high: share((t, s) => -wk[k][t][s]), match: lg.games.filter(g => g[0] === w).map(([, h, , a]) => { const H = wk[k][ix[h]], A = wk[k][ix[a]]; let c = 0; const df = new Float32Array(N); for (let s = 0; s < N; s++) { df[s] = H[s] - A[s]; c += df[s] > 0 ? 1 : df[s] === 0 ? 0.5 : 0; } return { h, a, p: c / N, margin: Math.round(med(df)) }; }) };
  });
  const prior = ids.map(id => block.filter(w => w < W).reduce((x, w) => x + (actual[w]?.[id] || 0), 0));
  const ks = block.filter(w => w >= W).map(w => detail.indexOf(w)).filter(k => k >= 0);
  if (ks.length) { out.spin = share((t, s) => prior[t] + ks.reduce((x, k) => x + wk[k][t][s], 0)); out.blockProj = Object.fromEntries(ids.map((id, t) => [id, Math.round(prior[t] + ks.reduce((x, k) => x + mean(wk[k][t]), 0))])); }
  // Rest of the season: weekly strength from the same roster simulation, then many seasons
  const M = 160, rest = []; for (let w = (detail.at(-1) ?? W + 1) + 1; w <= 23; w++) rest.push(w);
  const mu = {}, sd = {}; for (const w of rest) { mu[w] = []; sd[w] = []; }
  detail.forEach((w, k) => { mu[w] = ids.map((_, t) => mean(wk[k][t])); sd[w] = ids.map((_, t) => Math.sqrt(mean(wk[k][t].map(v => (v - mu[w][t]) ** 2)))); });
  for (let t = 0; t < n; t++) { const acc = rest.map(() => []); for (let s = 0; s < M; s++) { const back = sim.draw(t); rest.forEach((w, i) => { const [a, b] = weekRange(w); let x = 0; for (let d = a; d <= b; d++) x += sim.day(t, d, back); acc[i].push(x * (1 + cfg.weekSd * sim.gauss())); }); } rest.forEach((w, i) => { const m = mean(acc[i]); mu[w].push(m); sd[w].push(Math.sqrt(mean(acc[i].map(v => (v - m) ** 2)))); }); }
  const w0 = ids.map(() => 0), pf0 = ids.map(() => 0);
  for (const [w, h, hs, a, as] of lg.games) if (w < W) { pf0[ix[h]] += hs; pf0[ix[a]] += as; if (hs > as) w0[ix[h]]++; else if (as > hs) w0[ix[a]]++; else { w0[ix[h]] += .5; w0[ix[a]] += .5; } }
  // Rosters change over a season, so later weeks lean partly on what each team has really scored
  const avgPf = mean(pf0) || 1;
  for (const w of rest) { const lm = mean(mu[w]); for (let t = 0; t < n; t++) mu[w][t] = lm * (1 + cfg.trust * (mu[w][t] / lm - 1) + (1 - cfg.trust) * 0.6 * (pf0[t] / avgPf - 1)); }
  const left = lg.games.filter(g => g[0] >= W).map(g => [g[0], ix[g[1]], ix[g[3]]]), champ = new Float64Array(n), po = new Float64Array(n), g = sim.gauss;
  for (let s = 0; s < S; s++) {
    const f = ids.map(() => 1 + cfg.seasonSd * g()), win = w0.slice(), pf = pf0.slice(), draw = (w, t) => mu[w][t] * (w <= W + 1 ? 1 : f[t]) + sd[w][t] * g();
    for (const [w, h, a] of left) { const x = draw(w, h), y = draw(w, a); pf[h] += x; pf[a] += y; if (x > y) win[h]++; else win[a]++; }
    const o = ids.map((_, i) => i).sort((a, b) => win[b] - win[a] || pf[b] - pf[a]).slice(0, 4); for (const i of o) po[i]++;
    const two = (i, w) => draw(w, i) + draw(w + 1, i), vs = (a, b, w) => two(a, w) >= two(b, w) ? a : b;
    if (W <= 19) champ[vs(vs(o[0], o[3], 20), vs(o[1], o[2], 20), 22)]++;
  }
  if (W <= 19) { out.champ = Object.fromEntries(ids.map((id, i) => [id, champ[i] / S])); out.playoffs = Object.fromEntries(ids.map((id, i) => [id, po[i] / S])); }
  return out;
}
