import { NAMES, weekRange, FREE } from './league.js';
import { tradesFrom } from './news.js';
import { LINES, BANK, SUMMARY, TOP } from './lines.js';
// The trade history. The ledger remembers every trade and what each player had scored when it went
// through; everything on screen is worked out from that and the latest season totals.
export { FREE };
const D = 864e5, total = p => p.season[0] * p.season[1], mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null, sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
export const gradeOf = w => w >= 40 ? 'A' : w >= 15 ? 'B' : w > -15 ? 'C' : w > -40 ? 'D' : 'F';

export function follow(lg, book, t, extra = {}) {
  if (lg.teams.length < 10 || lg.teams.some(x => x.players.length < 8)) return book;
  book = structuredClone(book); const P = { ...extra }, now = {};
  for (const x of lg.teams) for (const p of x.players) { P[p.id] = p; now[p.id] = x.id; }
  const snap = id => { const p = P[id], tt = total(p); return { id: +id, n: p.n, pro: p.pro, t0: tt, g0: p.season[1], t1: tt, g1: p.season[1], hot: p.l15[1] >= 3 ? p.l15[0] : null, hurt: p.status === 'OUT' }; };
  // Believe a roster change only once two snapshots in a row agree, so one bad ESPN answer can't write history
  const moved = [...new Set([...Object.keys(book.own), ...Object.keys(now)])].filter(id => book.own[id] !== now[id]), pend = book.pend, same = pend && moved.length === pend.ids.length && moved.every(id => pend.ids.includes(id) && pend.own[id] === now[id]);
  // A trade ESPN has stamped with a fresh date needs no second look
  const lastMove = id => Math.max(0, ...book.trades.filter(tr => tr.sides.some(s => s.got.some(p => String(p.id) === id))).map(tr => tr.at)), swaps = moved.filter(id => book.own[id] && now[id]), sure = swaps.length > 1 && swaps.length === moved.length && swaps.every(id => P[id]?.traded > t - 3 * D && P[id].traded <= t && P[id].traded > lastMove(id) + 6e4 && P[id].season[1] > 0);
  let go = false; if (!moved.length) delete book.pend; else if (sure) { book.pend = { ids: moved, at: t, n: 1, snaps: Object.fromEntries(moved.map(id => [id, snap(id)])) }; go = true; }  else if (!same) book.pend = { ids: moved, own: Object.fromEntries(moved.map(id => [id, now[id]])), at: t, n: 1, snaps: Object.fromEntries(moved.filter(id => P[id]).map(id => [id, snap(id)])) };
  else { pend.n++; for (const id of moved) if (P[id] && !(pend.snaps[id]?.g0 > 0)) pend.snaps[id] = snap(id); go = pend.n > 8 || moved.every(id => !book.own[id] || !now[id] || pend.snaps[id]?.g0 > 0); }
  const when = go ? book.pend.at : 0;
  if (go) for (const x of tradesFrom(book.own, now, id => structuredClone(book.pend.snaps[id]))) { const S = x.many || [[x.a, x.toA], [x.b, x.toB]]; const real = S.flatMap(s => s[1]).map(p => P[p.id]?.traded).filter(z => z && z <= when && z > when - 3 * D), at = real.length ? Math.max(...real) : when; book.trades.push({ id: S.map(s => s[0]).join('-') + '-' + Math.round(at / 6e4), at, from: when, sides: S.map(([m, got]) => ({ m, got: got.sort((p, q) => q.t0 / (q.g0 || 1) - p.t0 / (p.g0 || 1)) })) }); }
  for (const tr of book.trades) for (const s of tr.sides) for (const p of s.got) {
    const q = P[p.id]; if (q && q.season[1] >= p.g1) { p.t1 = total(q); p.g1 = q.season[1]; if (q.pro) p.pro = q.pro; }
    if (go && !p.left && tr.at < when + 1 && now[p.id] !== s.m) Object.assign(p, { left: P[p.id]?.traded > tr.at && P[p.id].traded <= when ? P[p.id].traded : when, to: now[p.id] || 0, tL: p.t1, gL: p.g1 });
  }
  if (go) { book.own = now; delete book.pend; } return book;
}
export const unseen = (lg, book) => { const on = new Set(lg.teams.flatMap(x => x.players.map(p => p.id))); return [...new Set(book.trades.flatMap(t => t.sides.flatMap(s => s.got.map(p => p.id))))].filter(id => !on.has(id)); };

const hash = s => { let h = 7; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h; };
export function view(book, lg, pro, t) {
  const now = {}; for (const x of lg?.teams || []) for (const p of x.players) now[p.id] = x.id;
  const T = [...book.trades].sort((a, b) => a.at - b.at || a.id.localeCompare(b.id)), key = s => s.got.map(p => p.id).sort().join();
  const flipped = (a, b) => a.sides.length === 2 && b.sides.length === 2 && a !== b && Math.abs(a.at - b.at) < 3 * D && a.sides.every(s => b.sides.some(z => z.m !== s.m && key(z) === key(s)) && b.sides.some(z => z.m === s.m));
  const used = {}, out = T.map(tr => {
    const undone = T.some(z => flipped(tr, z)), days = Math.floor((t - tr.at) / D), wk = Math.max(1, (t - tr.at) / D / 7);
    const S = tr.sides.map(s => { const got = s.got.map(p => {
      const g = p.g1 - p.g0, pts = p.t1 - p.t0, pre = p.g0 ? p.t0 / p.g0 : FREE, team = Object.values(pro?.[p.pro] || {}).filter(x => x > tr.from && x < t - 432e5).length, G = Math.max(g, team);
      return { id: p.id, n: p.n, g, miss: G - g, pre: p.g0 ? Math.round(pre) : null, post: g ? Math.round(pts / g) : null, hot: p.hot, hurt: p.hurt, net: pts - FREE * g, day: (pre - FREE) * G, gone: -(pre - FREE) * (G - g), form: pts - pre * g, preX: pre, postX: g ? pts / g : null,
        left: p.left || null, to: p.left ? p.to : null, now: now[p.id] || 0, had: p.left ? p.tL - p.t0 - FREE * (p.gL - p.g0) : pts - FREE * g, days: Math.max(0, Math.round(((p.left || t) - tr.at) / D)) }; });
      return { m: s.m, got, net: sum(got, p => p.net), had: sum(got, p => p.had), day: sum(got, p => p.day), gone: sum(got, p => p.gone), form: sum(got, p => p.form), paper: sum(got, p => p.preX - FREE) }; });
    const vs = (i, k) => S[i][k] - mean(S.filter((_, j) => j !== i).map(x => x[k]));
    const early = days < 7, sides = S.map((s, i) => { const gain = vs(i, 'net'); return { ...s, gain, w: gain / wk, grade: early || undone ? null : gradeOf(gain / wk), dDay: vs(i, 'day'), dGone: vs(i, 'gone'), dForm: vs(i, 'form'), dHad: vs(i, 'had'), dPaper: vs(i, 'paper') }; });
    const ord = [...sides].sort((a, b) => b.gain - a.gain), state = undone ? 'undone' : early ? 'early' : S.length > 2 && !(ord[0].w >= 15 && ord[0].gain - ord[1].gain >= 15 * wk) ? 'split' : ord[0].w >= 15 && ord[0].gain - ord[1].gain >= 15 * wk ? 'win' : 'even', r = { id: tr.id, at: tr.at, days, state, win: state === 'win' ? ord[0].m : 0, lose: state === 'win' ? ord.at(-1).m : 0, n: sum(sides, s => s.got.length), gap: ord[0].gain, sides };
    r.line = oneLiner(r, ord, used); return r;
  });
  const teams = Object.keys(NAMES).map(Number).map(m => profile(m, out, lg)).sort((a, b) => !a.real - !b.real || b.gain - a.gain || b.w - a.w || a.m - b.m), taken = new Set();
  for (const p of teams) if (p.real >= 3) { const x = SUMMARY.find(x => x.if(p) && !taken.has(x)) || SUMMARY.at(-1); taken.add(x); p.line = x.t(p); } else if (!p.n) p.line = "Hasn't traded yet, fuck you.";
  const R = n => Math.round(n);
  return { trades: out.map(r => ({ id: r.id, at: r.at, days: r.days, state: r.state, win: r.win, n: r.n, gap: R(r.gap), line: r.line, top: TOP[r.id], sides: r.sides.map(s => ({ m: s.m, grade: s.grade, gain: R(s.gain), w: R(s.w), had: R(s.dHad), day: R(s.dDay), form: R(s.dForm), gone: R(s.dGone), got: s.got.map(p => ({ id: p.id, n: p.n, g: p.g, miss: p.miss, pre: p.pre, post: p.post, left: p.left, to: p.to, now: p.now })) })) })).reverse(), teams };
}

function oneLiner(r, ord, used) {
  const c = [LINES[r.id] || []].flat().find(c => c.if === undefined || c.if === (r.win || r.state)); if (c) return c.t;
  const W = ord[0], L = ord.at(-1), n = m => NAMES[m], K = [], all = r.sides.flatMap(s => s.got.map(p => ({ ...p, m: s.m }))), f = { W: n(W.m), L: n(L.m), A: n(r.sides[0].m), B: n(r.sides.at(-1).m), n: r.n };
  if (r.sides.length > 2 && r.state !== 'win') K.push('three');
  else if (r.state === 'win') {
    const up = W.got.filter(p => p.g >= 4 && p.postX - p.preX >= 7).sort((a, b) => b.postX - a.postX)[0], dud = L.got.filter(p => p.g >= 4 && !p.hurt && p.miss < p.g / 2 && p.preX - p.postX >= 7).sort((a, b) => a.postX - b.postX)[0];
    if (W.w >= 40) K.push('robbery'); if (up) { f.up = up.n; K.push('up'); } if (dud) { f.dud = dud.n; K.push('dud'); } if (L.dPaper > 5) K.push('upset'); if (!K.length || W.w < 40) K.push('win');
  } else { const flip = all.filter(p => p.left && p.to && p.days <= 4)[0]; if (flip && r.state !== 'undone') { f.flip = flip.n; f.F = n(flip.m); K.push('flip'); } K.push(r.n >= 8 && r.state !== 'undone' ? 'big' : r.state, r.state); }
  // the same joke never shows twice while there's another one left
  const pool = [...new Set(K)].flatMap(k => BANK[k]), h = hash(r.id + r.state + r.win); let best = pool[h % pool.length];
  for (let i = 0; i < pool.length; i++) { const x = pool[(h + i) % pool.length]; if ((used[x] || 0) < (used[best] || 0)) best = x; if (!used[x]) { best = x; break; } }
  used[best] = (used[best] || 0) + 1; return best.replace(/\{(\w+)\}/g, (_, k) => f[k]);
}

function profile(m, all, lg) {
  const mine = all.map(r => ({ r, s: r.sides.find(s => s.m === m) })).filter(x => x.s), real = mine.filter(x => x.r.state !== 'undone'), done = real.filter(x => x.r.state !== 'early');
  const got = real.flatMap(x => x.s.got), sent = real.flatMap(({ r }) => r.sides.length === 2 ? r.sides.find(s => s.m !== m).got : []), away = got.filter(p => p.left), pre5 = a => a.filter(p => p.hot != null && p.preX);
  const chg = a => { const z = a.filter(p => p.g >= 3); return z.length >= 3 ? +mean(z.map(p => p.postX - p.preX)).toFixed(1) : null; }, form = a => { const z = pre5(a); return z.length >= 3 ? +mean(z.map(p => p.hot - p.preX)).toFixed(1) : null; };
  const pals = {}; for (const { r, s } of real) for (const o of r.sides) if (o.m !== m) { const q = pals[o.m] ||= { m: o.m, n: 0, gain: 0 }; q.n++; q.gain += r.sides.length === 2 ? s.gain : 0; }
  let after = 0, lost = 0, base = 0; const res = {}; for (const [w, h, hs, a, as] of lg?.games || []) { if (h === m) res[w] = hs - as; if (a === m) res[w] = as - hs; }
  for (const { r } of real) for (let w = 2; w <= 23; w++) { const [x, y] = weekRange(w), sp = (r.at - 8 * 36e5 - Date.UTC(2026, 9, 20)) / D + 1; if (sp >= x && sp < y + 1 && w - 1 < (lg?.week || 0) && res[w - 1] !== undefined) { after++; if (res[w - 1] < 0) lost++; } }
  for (const w in res) if (+w < (lg?.week || 0) && res[w] < 0) base++;
  const two = done.filter(x => x.r.sides.length === 2), by = [...done].sort((a, b) => b.s.gain - a.s.gain), days = away.map(p => p.days).sort((a, b) => a - b), P = {
    m, n: mine.length, real: real.length, w: done.filter(x => x.r.win === m).length, l: done.filter(x => x.r.state === 'win' && x.r.win !== m && (x.r.sides.length === 2 || x.r.lose === m)).length, gain: Math.round(sum(real, x => x.s.gain)), early: real.length - done.length,
    undone: mine.length - real.length, even: done.filter(x => x.r.state !== 'win').length, got: got.length, sent: sent.length, kept: got.filter(p => !p.left).length, hold: days.length ? days[days.length >> 1] : null, formGot: form(got), formSent: form(sent), chgGot: chg(got), chgSent: chg(sent),
    pals: Object.values(pals).map(p => ({ ...p, gain: Math.round(p.gain) })).sort((a, b) => b.n - a.n || b.gain - a.gain), best: by[0]?.s.gain > 0 ? { id: by[0].r.id, gain: Math.round(by[0].s.gain) } : null, worst: by.length && by.at(-1).s.gain < 0 ? { id: by.at(-1).r.id, gain: Math.round(by.at(-1).s.gain) } : null,
    paper: [two.filter(x => x.s.dPaper > 3).length, two.length], day: Math.round(sum(real, x => x.s.dDay)), form: Math.round(sum(real, x => x.s.dForm)), gone: Math.round(sum(real, x => x.s.dGone)), after: [lost, after], lossRate: base };
  return P;
}
