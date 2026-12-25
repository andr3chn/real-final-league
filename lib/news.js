import { NAMES, DAY0, DAY, FREE } from './league.js';
import { rate } from './odds.js';
// Writes the Updates tab by comparing each fresh ESPN snapshot with the one before it.
// `book` is what it remembers: who was traded or added when, and what they had scored by then.
const D = 864e5, fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', month: 'short', day: 'numeric' });
const onDay = t => fmt.format(t), spDay = sp => new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric' }).format(DAY0 + (sp - 1) * DAY);
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
const own = n => n + (/s$/.test(n) ? "'" : "'s"), num = n => Math.round(n).toLocaleString('en-US'), last = n => n.replace(/ (Jr\.|Sr\.|I{2,3}|IV)$/, '').split(' ').slice(1).join(' ') || n;
const total = p => p.season[0] * p.season[1], games = n => n === 1 ? '1 game' : n + ' games';
export const emptyBook = () => ({ trades: [], adds: {}, drops: {}, out: {}, said: {}, seen: {} });
const snap = p => ({ id: p.id, n: p.n, t0: total(p), g0: p.season[1], t1: total(p), g1: p.season[1] });
const since = x => ({ pts: Math.max(0, x.t1 - x.t0), g: Math.max(0, x.g1 - x.g0), was: x.g0 ? x.t0 / x.g0 : 0 });

// Groups every direct move between teams into trades. Three teams swapping at once is one trade.
export function tradesFrom(was, now, make) {
  const M = Object.keys(now).filter(id => was[id] && was[id] !== now[id]).map(id => [id, was[id], now[id]]), root = {}, find = x => root[x] === undefined || root[x] === x ? x : find(root[x]);
  const two = {}; for (const m of M) (two[[m[1], m[2]].sort((x, y) => x - y).join('-')] ||= []).push(m);
  const out = [], loose = [];
  for (const [k, ms] of Object.entries(two)) { const [a, b] = k.split('-').map(Number), toA = ms.filter(m => m[2] === a), toB = ms.filter(m => m[2] === b); if (toA.length && toB.length) out.push({ a, b, toA: toA.map(m => make(m[0])), toB: toB.map(m => make(m[0])) }); else loose.push(...ms); }
  // a one-way move belongs to whichever trade shares a team with it
  if (loose.length) { const all = M.filter(m => { for (const l of loose) { root[find(l[1])] = find(l[2]); } return true; }); for (const o of out) if (loose.some(l => [l[1], l[2]].some(t => t === o.a || t === o.b))) { root[find(o.a)] = find(o.b); o.merged = true; }
    const G = {}; for (const m of all) if (loose.includes(m) || out.some(o => o.merged && [m[1], m[2]].every(t => t === o.a || t === o.b))) { const g = G[find(m[1])] ||= {}; g[m[1]] ||= []; (g[m[2]] ||= []).push(make(m[0])); }
    for (const g of Object.values(G)) if (Object.keys(g).length > 2 && Object.values(g).every(x => x.length)) out.push({ many: Object.entries(g).map(([t, ps]) => [+t, ps]) }); }
  return out.filter(o => !o.merged);
}
export function tradePost(tr) {
  if (tr.many) return { key: 'trade:' + tr.id, kind: 'trade', at: tr.at, push: true, d: { h: `${list(tr.many.map(x => NAMES[x[0]]))} made a trade`, sides: tr.many.map(([m, ps]) => [m, ps.map(p => p.n)]) } };
  const [a, b] = [NAMES[tr.a], NAMES[tr.b]];
  return { key: 'trade:' + tr.id, kind: 'trade', at: tr.at, push: true, d: { h: `${a} and ${b} made a trade`, sides: [[tr.a, tr.toA.map(p => p.n)], [tr.b, tr.toB.map(p => p.n)]] } };
}
export function verdict(tr, t) {
  const S = [tr.toA, tr.toB].map(ps => { const x = ps.map(p => ({ ...p, ...since(p) })); return { ps: x, pts: x.reduce((s, p) => s + p.pts, 0), g: x.reduce((s, p) => s + p.g, 0) }; });
  const w = S[0].pts >= S[1].pts ? 0 : 1, W = S[w], X = S[1 - w], gap = W.pts - X.pts;
  // Three players will outscore two, so each side is also judged above what a free pickup gives (FREE a game)
  const net = S.map(s => s.pts - FREE * s.g);
  if (net[w] - net[1 - w] < Math.max(60, 15 * (t - tr.at) / D / 7) || t - tr.at < 5 * D || Math.min(W.g, 99) < 4 || gap < 100 || W.pts < X.pts * 1.25) return null;
  const win = w ? tr.b : tr.a, lose = w ? tr.a : tr.b;
  // The reason: whoever has moved furthest from what he was when the deal was made, or barely played
  const up = W.ps.filter(p => p.g >= 3 && p.g0 >= 5).map(p => ({ p, by: p.pts / p.g - p.was })).sort((a, b) => b.by - a.by)[0], hurt = X.ps.filter(p => p.g <= 1).sort((a, b) => b.was - a.was)[0], star = W.ps.filter(p => p.g).sort((a, b) => b.pts - a.pts)[0];
  const why = up && up.by >= 4 ? `${up.p.n} is averaging ${num(up.p.pts / up.p.g)}, up from ${num(up.p.was)} before the trade.` : hurt && hurt.was >= 25 ? `${hurt.n} ${hurt.g ? 'has played one game' : "hasn't played"} since.` : `${star.n} has ${num(star.pts)} in ${games(star.g)}.`;
  return { gap, win, post: { key: `verdict:${tr.id}:${win}:${Math.round(t / D)}`, kind: 'verdict', at: t, d: { h: `${NAMES[win]} is winning the ${onDay(tr.at)} trade with ${NAMES[lose]}`, sides: (w ? [1, 0] : [0, 1]).map(i => [i ? tr.b : tr.a, S[i].ps.map(p => p.n), Math.round(S[i].pts)]), b: 'Points since the trade. ' + why } } };
}

export function news(prev, lg, book, t) {
  book = structuredClone(book || emptyBook()); const posts = [], P = {}, was = {}, now = {}, say = (k, days) => { if (book.said[k] && t - book.said[k] < days * D) return false; book.said[k] = t; return true; };
  if (lg.teams.length < 10 || lg.teams.some(x => x.players.length < 8)) return { book, posts };
  for (const x of lg.teams) for (const p of x.players) { P[p.id] = p; now[p.id] = x.id; }
  const old = {}; for (const x of prev?.teams || []) for (const p of x.players) { was[p.id] = x.id; old[p.id] = p; }
  const known = prev?.teams?.length === 10 && prev.teams.every(x => x.players.length >= 8);
  // ---- who moved
  if (known) {
    for (const x of tradesFrom(was, now, id => snap(P[id]))) { const S = x.many ? x.many.map(y => y[1]) : [x.toA, x.toB], tr = { id: `${x.many ? x.many.map(y => y[0]).join('-') : x.a + '-' + x.b}-${Math.round(t / 6e4)}`, at: t, ...x }; for (const l of S) l.sort((p, q) => rate(P[q.id]) - rate(P[p.id])); if (!x.many) book.trades.push(tr); posts.push(tradePost(tr)); }
    for (const id in now) if (was[id] && was[id] !== now[id]) delete book.adds[id];
    for (const id in was) if (!now[id]) { book.drops[id] = { m: was[id], at: t }; delete book.adds[id]; }
    for (const id in now) if (!was[id]) book.adds[id] = { m: now[id], at: t, from: book.drops[id], ...snap(P[id]) };
  }
  for (const x of [...book.trades.flatMap(y => [...y.toA, ...y.toB]), ...Object.values(book.adds)]) { const p = P[x.id]; if (p && p.season[1] >= x.g1) { x.t1 = total(p); x.g1 = p.season[1]; } }
  // ---- injuries
  for (const id in now) {
    const p = P[id], o = book.out[id], far = p.ret == null || p.ret - lg.sp >= 3;
    if (p.status === 'OUT' && !o) { if (rate(p) >= 20 && far) { book.out[id] = { ret: p.ret, at: t }; if (known && old[id]?.status !== 'OUT') posts.push({ key: `out:${id}:${lg.sp}`, kind: 'injury', at: t, d: { m: now[id], h: `${p.n} is out`, b: `${p.part ? p.part + '. ' : ''}${p.ret ? `Expected back around ${spDay(p.ret)}.` : 'No return date yet.'}` } }); } }
    else if (p.status === 'OUT' && o && p.ret && (!o.ret || Math.abs(p.ret - o.ret) >= 7)) { if (o.ret) posts.push({ key: `slip:${id}:${p.ret}`, kind: 'injury', at: t, d: { m: now[id], h: p.ret > o.ret ? `${p.n} will be out longer` : `${p.n} could be back sooner`, b: `Now expected around ${spDay(p.ret)}, not ${spDay(o.ret)}.` } }); o.ret = p.ret; }
    else if (p.status === 'OK' && o) { delete book.out[id]; if (rate(p) >= 20) posts.push({ key: `back:${id}:${lg.sp}`, kind: 'injury', at: t, d: { m: now[id], h: `${p.n} is back`, b: 'Off the injury report.' } }); }
  }
  for (const id in book.out) if (!now[id]) delete book.out[id];
  // ---- how trades are turning out: when one side pulls away, and again if it flips or doubles
  const V = book.trades.map(tr => ({ tr, v: verdict(tr, t) })).filter(x => x.v && (!x.tr.v || x.tr.v.win !== x.v.win && t - x.tr.v.at > 3 * D || x.v.gap > 2 * x.tr.v.gap && t - x.tr.v.at > 7 * D)).sort((a, b) => b.v.gap - a.v.gap);
  const today = 'v' + Math.floor((t - 8 * 36e5) / D); book.seen = { [today]: book.seen[today] || { v: 0, p: 0 } }; const left = book.seen[today];
  for (const { tr, v } of V) if (left.v < 2) { left.v++; tr.v = { win: v.win, gap: v.gap, at: t }; posts.push(v.post); }
  // ---- players worth knowing about, two a day at most, biggest first
  const S = [];
  for (const x of Object.values(book.adds)) { const p = P[x.id]; if (!p || now[x.id] !== x.m || t - x.at > 45 * D) continue; const s = since(x), a = s.g ? s.pts / s.g : 0; if (s.g >= 4 && a >= 30 && (x.g0 < 5 || a >= s.was * 1.15)) S.push({ k: `add:${x.id}:${x.m}`, days: 60, by: 20 + a - 30, d: { m: x.m, h: `${own(NAMES[x.m])} ${last(p.n)} pickup is paying off`, b: `${p.n} is averaging ${num(a)} in ${games(s.g)} since ${onDay(x.at)}.${x.g0 >= 5 ? ` He was at ${num(s.was)} before that.` : ''}${x.from && x.from.m !== x.m ? ` ${NAMES[x.from.m]} dropped him ${onDay(x.from.at)}.` : ''}` } }); }
  for (const id in now) { const p = P[id], [s, n] = p.season, [w, k] = p.l7, m = now[id], [ms, mr] = p.min || [0, 0]; if (n < 10) continue;
    if (k >= 3 && w - s >= 14 && w >= s * 1.35) S.push({ k: 'hot:' + id, days: 14, by: w - s, d: { m, h: `${p.n} is on a tear`, b: `He's averaging ${num(w)} over the last week. His season average is ${num(s)}.` } });
    else if (k >= 3 && s >= 30 && s - w >= 14 && w <= s * 0.65) S.push({ k: 'cold:' + id, days: 14, by: s - w, d: { m, h: `${p.n} has gone cold`, b: `He's averaging ${num(w)} over the last week. His season average is ${num(s)}.` } });
    else if (p.l15[1] >= 5 && mr - ms >= 6 && ms) S.push({ k: 'role:' + id, days: 30, by: mr - ms, d: { m, h: `${p.n} is playing a lot more`, b: `${num(mr)} minutes a game over the last two weeks, up from ${num(ms)} for the season.` } }); }
  S.sort((a, b) => b.by - a.by); for (const x of S) if (left.p < 2 && !(book.said['p:' + x.k.split(':')[1]] > t - 7 * D) && say(x.k, x.days) && say('p:' + x.k.split(':')[1], 0)) { left.p++; posts.push({ key: x.k + ':' + lg.sp, kind: 'player', at: t, d: x.d }); }
  book.trades = book.trades.filter(x => t - x.at < 90 * D); for (const k in book.said) if (t - book.said[k] > 90 * D) delete book.said[k]; for (const k in book.drops) if (t - book.drops[k].at > 30 * D) delete book.drops[k];
  return { book, posts };
}
