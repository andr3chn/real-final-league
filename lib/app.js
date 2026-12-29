import { VIDEOS, VIDEOS_LIVE } from './videos.js';
import crypto from 'node:crypto';
import { NAMES, COMMISH, LAST_WEEK, blockOf, wheelTime, dueAfter, laTime, dateToSp, fineOf, daysLate } from './league.js';
import { fetchLeague, fetchPro, fetchInjuries, fetchPlayers, slimLeague, slimPro, slimInjuries } from './espn.js';
import { computeOdds } from './odds.js';
import { news } from './news.js';
import START from './seed.js';
import { follow, view, unseen } from './trades.js';
import LEDGER from './ledger.js';

const MIN = 6e4, HOUR = 36e5;
// Updates tab: false keeps it between Andre and the workshop. Nobody else sees it and it sends no alerts.
export const UPDATES_LIVE = true, TRADES_LIVE = true; // same for the Trades tab
const films = (v, me) => { if (VIDEOS_LIVE || me.id === COMMISH) for (const r of v.trades) if (VIDEOS[r.id]) r.film = VIDEOS[r.id]; return v; };
export const VOTES = 4, LOCK_BEFORE = HOUR, AUTO_AFTER = 5 * MIN, BETWEEN = 25e3, SPIN_LEAD = 2500, SPIN_MS = 7600;
const SCHEMA = `
create table if not exists rfl_kv(key text primary key, val jsonb, at bigint not null default 0);
create table if not exists rfl_members(id int primary key, name text not null, ver int not null default 1, seen bigint);
create table if not exists rfl_slices(id serial primary key, body text not null, label text not null, active boolean not null default true);
create table if not exists rfl_owed(id serial primary key, member int not null, body text not null, kind text not null default 'forfeit', why text, due bigint, handled boolean not null default false, done_at bigint, src int unique);
create table if not exists rfl_ideas(id serial primary key, member int not null, body text not null, status text not null default 'open', at bigint not null);
create table if not exists rfl_votes(idea int not null references rfl_ideas(id) on delete cascade, member int not null, primary key(idea, member));
create table if not exists rfl_nights(week int primary key, starts bigint not null, locked_at bigint);
create table if not exists rfl_spins(id serial primary key, week int not null, pos int not null, member int not null, owed int, slice int, slices jsonb, body text, jitter real, spun_at bigint, auto boolean, unique(week, pos));
create table if not exists rfl_subs(endpoint text primary key, member int not null, sub jsonb not null);
create table if not exists rfl_updates(id serial primary key, key text unique not null, kind text not null, at bigint not null, d jsonb not null);
create table if not exists rfl_sent(key text primary key, at bigint not null);
alter table rfl_kv enable row level security; alter table rfl_members enable row level security; alter table rfl_slices enable row level security;
alter table rfl_owed enable row level security; alter table rfl_ideas enable row level security; alter table rfl_votes enable row level security;
alter table rfl_nights enable row level security; alter table rfl_spins enable row level security; alter table rfl_subs enable row level security; alter table rfl_sent enable row level security; alter table rfl_updates enable row level security`;
const SLICES = [['Thank You Squats', 'Thank|You|Squats'], ['Play instrument on campus until someone pays you 5 dollars', 'Play for|$5 on|campus'], ['Costume Grocery Run', 'Costume|Grocery|Run'], ['Diaper over clothes in class', 'Diaper|in class'], ['Sydney Sweeney ad', 'Sydney|Sweeney|ad'], ['Teague Time rec run', 'Teague|Time|rec run'], ['"Tap to pay" vending machine', 'Tap to pay|vending|machine'], ['Making out with Mickey Mouse reel', 'Mickey|Mouse|reel'], ["POV ur alarm doesn't turn off unless u bounce for 10s", 'Alarm|bounce|POV'], ['Aggressive lost dog gets pet for the first time', 'Lost dog|gets pet'], ['Pov ur at the bottom of the Trojan horse', 'Trojan|horse|POV'], ["If I make this I'm a good boy pencil throw", 'Good boy|pencil|throw']];

// A short label for the wheel face, up to three lines
export function labelFor(t) {
  const w = t.replace(/["“”]/g, '').split(/\s+/).filter(Boolean), L = ['']; const max = Math.max(9, ...w.slice(0, 5).map(x => Math.min(12, x.length)));
  for (const x0 of w) { const x = x0.slice(0, 12), i = L.length - 1; if (!L[i]) L[i] = x; else if ((L[i] + ' ' + x).length <= max) L[i] += ' ' + x; else if (L.length < 3) L.push(x); else break; }
  return L.join('|');
}
const safely = f => { try { return f(); } catch (e) { console.error('trades', e); return null; } };
const fail = (m, code = 400) => { throw Object.assign(new Error(m), { code }); };

export function makeApp({ q, clock = Date.now, espn = { fetchLeague, fetchPro, fetchInjuries, fetchPlayers }, push = null, seed, updatesLive = UPDATES_LIVE, tradesLive = TRADES_LIVE, ledger = LEDGER, setupCode = process.env.SETUP_CODE, oddsOpts }) {
  const tx = q.tx || (fn => fn(q)), one = async (t, p) => (await q(t, p))[0];
  const kv = async k => { const r = await one('select val, at from rfl_kv where key=$1', [k]); return r ? { val: r.val, at: Number(r.at) } : null; };
  const put = (k, v, at = clock()) => q('insert into rfl_kv(key,val,at) values($1,$2::text::jsonb,$3) on conflict(key) do update set val=excluded.val, at=excluded.at', [k, JSON.stringify(v), at]);
  // Big rows (league, schedule, odds) stay in memory; the database only sends them again when they change
  const mem = {}, big = async k => { const r = await one('select at from rfl_kv where key=$1', [k]); if (!r) return null; if (mem[k]?.at !== Number(r.at)) mem[k] = await kv(k); return mem[k]; };
  const claim = async (k, ms) => !!(await one('insert into rfl_kv(key,val,at) values($1,\'1\',$2) on conflict(key) do update set at=excluded.at where rfl_kv.at < $3 returning key', ['lock:' + k, clock(), clock() - ms]));
  const once = async k => !!(await one('insert into rfl_sent(key,at) values($1,$2) on conflict do nothing returning key', [k, clock()]));
  let ready;
  // The Updates tab arrived after launch: make its table and start it off with the season's trades so far
  const post = (q, p) => q('insert into rfl_updates(key,kind,at,d) values($1,$2,$3,$4::text::jsonb) on conflict(key) do nothing returning id', [p.key, p.kind, Math.round(p.at), JSON.stringify(p.d)]);
  async function addUpdates() {
    if (await kv('book')) return; const s = seed || START;
    await tx(async q => { await q('select pg_advisory_xact_lock(74202)'); for (const l of SCHEMA.split(';')) if (/rfl_updates/.test(l)) await q(l); if ((await q("select 1 from rfl_kv where key='book'")).length) return;
      for (const p of s.posts) await post(q, p); await q("insert into rfl_kv(key,val,at) values('book',$1::text::jsonb,$2) on conflict do nothing", [JSON.stringify(s.book), clock()]); });
  }
  // Dec 29: late forfeits cost money instead of an extra spin. Runs once.
  async function addFines() {
    if (await kv('fines')) return;
    await tx(async q => { await q('select pg_advisory_xact_lock(74203)'); if ((await q("select 1 from rfl_kv where key='fines'")).length) return;
      await q('alter table rfl_owed add column if not exists paid_at bigint');
      const jake = dueAfter(10), open = "done_at is null and kind='forfeit'"; // Darin and Ishaan get until Jake's deadline
      await q(`update rfl_owed set body='Placeholder forfeit' where member=2 and body='Draft combine in public' and ${open}`);
      await q(`update rfl_owed set due=$1, handled=false where member in (2,7) and ${open}`, [jake]);
      await q(`update rfl_owed set due=$1 where member=2 and body='Drive-through' and ${open}`, [laTime(dateToSp('2027-01-24'), 23, 59)]);
      // Ishaan stays at one: his extra spin goes, unless it is the only thing he still owes
      if ((await q(`select 1 from rfl_owed where member=7 and ${open}`)).length) {
        await q("delete from rfl_spins where spun_at is null and owed in (select id from rfl_owed where member=7 and kind='spin' and done_at is null)");
        await q("delete from rfl_owed where member=7 and kind='spin' and done_at is null"); }
      await q("insert into rfl_kv(key,val,at) values('fines','1',$1)", [clock()]); });
  }
  const ensure = () => ready ||= (async () => {
    const has = await one("select to_regclass('rfl_sent') as t"); if (has?.t && await kv('seeded')) { await addUpdates(); return addFines(); }
    await tx(async q => { await q('select pg_advisory_xact_lock(74201)');
    for (const s of SCHEMA.split(';')) if (s.trim()) await q(s);
    if ((await q("select 1 from rfl_kv where key='seeded'")).length) return;
    for (const [id, n] of Object.entries(NAMES)) await q('insert into rfl_members(id,name) values($1,$2) on conflict do nothing', [+id, n]);
    for (const [b, l] of SLICES) await q('insert into rfl_slices(body,label) values($1,$2)', [b, l]);
    const T = clock(), D = (m, d) => Date.UTC(2026, m - 1, d + 1, 7, 59), O = (...a) => q('insert into rfl_owed(member,body,kind,why,due,handled,done_at) values($1,$2,$3,$4,$5,$6,$7)', a);
    await O(4, 'Buzzer beater cheerleader', 'forfeit', 'Lost Weeks 1 and 2', null, true, T - 2);
    await O(9, 'GRWM video', 'forfeit', 'Lost Weeks 3 and 4', null, true, T - 1);
    await O(2, 'Drive-through', 'forfeit', 'Lost Weeks 5 and 6', dueAfter(6), true, null);
    await O(2, 'Draft combine in public', 'forfeit', 'For being late', null, true, null);
    await O(7, 'Beer mile', 'forfeit', 'Lost Weeks 7 and 8', D(12, 20), true, null);
    await O(7, 'Extra wheel spin', 'spin', 'For being late', null, true, null);
    await q("insert into rfl_kv(key,val,at) values('secret',$1::text::jsonb,0),('seeded','1',0)", [JSON.stringify(crypto.randomBytes(32).toString('base64url'))]); });
    await addUpdates(); await addFines();
  })().catch(e => { ready = null; throw e; });
  let secret; const getSecret = async () => secret ||= (await kv('secret')).val;
  const tokenFor = async (id, ver) => id + '.' + crypto.createHmac('sha256', await getSecret()).update(id + ':' + ver).digest('base64url').slice(0, 24);
  // Six characters, none that look alike. Made from the secret, so nothing readable is stored; replacing a code changes ver
  const ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  const codeFor = async (id, ver) => { const h = crypto.createHmac('sha256', await getSecret()).update('code:' + id + ':' + ver).digest(); let n = h.readBigUInt64BE(), s = ''; for (let i = 0; i < 6; i++) { s += ABC[Number(n % 31n)]; n /= 31n; } return s; };
  const same = (a, b) => { a = Buffer.from(String(a)); b = Buffer.from(String(b)); return a.length === b.length && crypto.timingSafeEqual(a, b); };

  async function auth(token) {
    await ensure(); if (!token) return null;
    if (setupCode && setupCode.length >= 8 && same(token, setupCode)) return one('select * from rfl_members where id=$1', [COMMISH]);
    const id = parseInt(token, 10), m = id && await one('select * from rfl_members where id=$1', [id]);
    return m && same(token, await tokenFor(m.id, m.ver)) ? m : null;
  }
  async function enter(typed, ip) {
    await ensure(); const raw = String(typed || '').trim().slice(0, 200), code = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!raw) fail('Type your code.');
    const slot = 'tries:' + crypto.createHash('sha256').update(String(ip)).digest('hex').slice(0, 16), t = clock(), n = await kv(slot);
    if (n && t - n.at < 10 * MIN && n.val >= 12) fail('Too many tries. Wait ten minutes.', 429);
    for (const m of await q('select * from rfl_members order by id')) if (same(code, await codeFor(m.id, m.ver))) return m;
    const m = await auth(raw); if (m) return m;
    await q("insert into rfl_kv(key,val,at) values($1,'1',$2) on conflict(key) do update set val=case when rfl_kv.at < $3 then '1'::jsonb else to_jsonb((rfl_kv.val::text)::int + 1) end, at=case when rfl_kv.at < $3 then excluded.at else rfl_kv.at end", [slot, t, t - 10 * MIN]);
    fail('That code didn\'t work. Check it and try again.');
  }
  async function vapid() { let v = (await kv('vapid'))?.val; if (!v && push) { v = push.generateVAPIDKeys(); await q("insert into rfl_kv(key,val,at) values('vapid',$1::text::jsonb,0) on conflict do nothing", [JSON.stringify(v)]); v = (await kv('vapid')).val; } return v; }
  async function notify(key, title, body, { except, only, tab } = {}) {
    if (!(await once(key)) || !push) return;
    const v = await vapid(), subs = await q('select * from rfl_subs');
    await Promise.allSettled(subs.filter(s => s.member !== except && (!only || only.includes(s.member))).map(async s => {
      try { await push.sendNotification(s.sub, JSON.stringify({ title, body, tab }), { vapidDetails: { subject: 'https://github.com/andr3chn', publicKey: v.publicKey, privateKey: v.privateKey }, TTL: 6 * 3600, timeout: 6000 }); }
      catch (e) { if (e.statusCode === 404 || e.statusCode === 410) await q('delete from rfl_subs where endpoint=$1', [s.endpoint]); }
    }));
  }

  // ---------- ESPN ----------
  const gamesOn = (lg, pro, t) => lg.teams.some(x => x.players.some(p => [lg.sp - 1, lg.sp, lg.sp + 1].some(d => { const g = pro[p.pro]?.[d]; return g && t > g && t < g + 2.75 * HOUR; })));
  async function sync(force) {
    const t = clock(), lg0 = await big('league'), pro0 = await big('pro');
    const every = !lg0 || !pro0 ? 0 : gamesOn(lg0.val, pro0.val, t) ? 4.5 * MIN : 9 * MIN;
    if (!force && lg0 && t - lg0.at < every) return;
    if (!(await claim('espn', force ? 5e3 : 55e3))) return;
    try {
      const pro = pro0 && t - pro0.at < 20 * HOUR ? pro0.val : slimPro(await espn.fetchPro());
      if (!pro0 || pro !== pro0.val) await put('pro', pro);
      const [raw, inj] = await Promise.all([espn.fetchLeague(), espn.fetchInjuries().then(slimInjuries).then(async i => (await put('inj', i), i)).catch(async () => (await kv('inj'))?.val || {})]);
      const lg = slimLeague(raw, inj);
      if (!lg.teams?.length || !lg.games.length) throw new Error('ESPN sent an empty league');
      await put('league', lg); await put('espn_error', null);
      if (lg0 && lg.week > lg0.val.week) await weekFinal(lg, lg.week - 1);
      try {
        const had = (await big('ledger'))?.val; if (!had) await tx(async q => { // first run: correct the dates the Updates tab started with
          for (const r of ledger.trades) { await q("update rfl_updates set at=$2 where key=$1", ['trade:' + r.id, r.at]); if (r.sides.length === 2 && /-d64$/.test(r.id)) await post(q, { key: 'trade:' + r.id, kind: 'trade', at: r.at, d: { h: `${NAMES[r.sides[0].m]} and ${NAMES[r.sides[1].m]} made a trade`, sides: r.sides.map(s => [s.m, s.got.map(p => p.n)]) } }); }
          const bk = (await q("select val from rfl_kv where key='book'"))[0]?.val, on = Object.fromEntries(ledger.trades.map(r => [r.id, r.at])); if (bk?.trades) { for (const r of bk.trades) if (on[r.id]) r.at = on[r.id]; await q("update rfl_kv set val=$1::text::jsonb where key='book'", [JSON.stringify(bk)]); }
          await q("delete from rfl_updates where key='trade:3-6-7-d64'"); await q("update rfl_updates set d=replace(d::text,'Nov 15','Nov 16')::jsonb where key like 'verdict:3-7-d28:%'"); });
        const old = had || ledger, gone = unseen(lg, old), fa = await kv('gone'); let extra = {};
        if (gone.length && espn.fetchPlayers && !(fa && t - fa.at < 6 * HOUR && gone.every(i => fa.val.includes(i)))) { extra = await espn.fetchPlayers(gone).catch(e => (console.error('gone', e.message), {})); await put('gone', gone); }
        await put('ledger', follow(lg, old, t, extra));
      } catch (e) { console.error('trades', e); }
      try {
        const b = await kv('book'), r = news(lg0?.val, lg, b?.val, t);
        for (const p of r.posts) if ((await post(q, p)).length && p.push && updatesLive) await notify('up:' + p.key, p.d.h, p.d.sides.map(([m, ps]) => `${NAMES[m]} gets ${ps.join(', ')}.`).join(' '), { tab: 'updates' });
        await put('book', r.book); await q("delete from rfl_updates where at < $1 and kind<>'say'", [t - 60 * 24 * HOUR]);
      } catch (e) { console.error('news', e); }
      try { const odds = computeOdds(lg, pro, t, oddsOpts), nxt = odds.weeks[lg.week + 1]; if (nxt) await put('line:' + (lg.week + 1), nxt.match); await put('odds', odds); } catch (e) { console.error('odds', e); }
    } catch (e) { await put('espn_error', { msg: e.message, status: e.status || 0 }); }
  }
  const totals = (lg, w) => { const o = {}; for (const [k, h, hs, a, as] of lg.games) if (k === w) { o[h] = hs; o[a] = as; } return o; };
  async function weekFinal(lg, w) {
    const s = Object.entries(totals(lg, w)).sort((a, b) => b[1] - a[1]); if (!s.length) return;
    await notify('week:' + w, `Week ${w} is final`, `${NAMES[s[0][0]]} had the most with ${s[0][1].toLocaleString('en-US')}. ${NAMES[s.at(-1)[0]]} had the least with ${s.at(-1)[1].toLocaleString('en-US')}.`, { tab: 'history' });
  }
  function blockLoser(lg, w) {
    const b = blockOf(w), sum = {}, pf = {};
    for (const k of b) for (const [i, v] of Object.entries(totals(lg, k))) sum[i] = (sum[i] || 0) + v;
    for (const [k, h, hs, a, as] of lg.games) if (k <= w) { pf[h] = (pf[h] || 0) + hs; pf[a] = (pf[a] || 0) + as; }
    return +Object.keys(sum).sort((a, b) => sum[a] - sum[b] || pf[a] - pf[b])[0];
  }

  // ---------- wheel night ----------
  const nextNightWeek = (lg, last) => { if (!last && lg?.week > 2) { const p = blockOf(blockOf(Math.min(lg.week, LAST_WEEK + 1))[0] - 1).at(-1); if (lg.week > p && wheelTime(p) > clock() - 12 * HOUR) return p; } let w = blockOf(Math.min(lg?.week || 10, LAST_WEEK)).at(-1); if (last && w <= last) w = blockOf(last + 1).at(-1); return w; };
  async function nights(lg) {
    const t = clock();
    let n = await one('select * from rfl_nights where locked_at is null order by week limit 1');
    if (!n) {
      const last = await one('select max(week) as w from rfl_nights'), w = last?.w >= LAST_WEEK ? null : nextNightWeek(lg, last?.w);
      if (w) { await q('insert into rfl_nights(week,starts) values($1,$2) on conflict do nothing', [w, wheelTime(w)]); n = await one('select * from rfl_nights where week=$1', [w]); }
    }
    if (!n) return;
    const st = Number(n.starts);
    if (t > st - 24 * HOUR && t < st - LOCK_BEFORE) await notify('eve:' + n.week, 'Wheel night is tomorrow', 'Monday 8 PM PT.');
    if (t < st - LOCK_BEFORE || !lg || lg.week <= n.week) return;
    const loser = blockLoser(lg, n.week);
    if (!(await tx(async q => {
    if (!(await q('update rfl_nights set locked_at=$2 where week=$1 and locked_at is null returning week', [n.week, t])).length) return false;
    const owed = await q("select * from rfl_owed where kind='spin' and done_at is null order by id");
    await q('insert into rfl_spins(week,pos,member) values($1,0,$2) on conflict do nothing', [n.week, loser]);
    let pos = 1; for (const o of owed) await q('insert into rfl_spins(week,pos,member,owed) values($1,$2,$3,$4) on conflict do nothing', [n.week, pos++, o.member, o.id]);
    return true; }))) return;
    if (t < st) await notify('lock:' + n.week, `${NAMES[loser]} is spinning tonight`, 'Lowest score of the last two weeks. 8 PM PT.', {});
  }
  // The spin whose turn it is, and when it opens
  async function current() {
    const s = await one('select s.*, n.starts, n.locked_at from rfl_spins s join rfl_nights n on n.week=s.week where s.spun_at is null order by s.week, s.pos limit 1'); if (!s) return null;
    const prev = await one('select max(spun_at) as t from rfl_spins where week=$1', [s.week]);
    return { ...s, opens: Math.max(Number(s.starts), Number(s.locked_at) + (Number(s.locked_at) > Number(s.starts) ? 5 * MIN : 0), prev?.t ? Number(prev.t) + SPIN_MS + BETWEEN : 0) };
  }
  async function spin(s, auto) {
    const t = clock(), sl = await q('select id, body, label from rfl_slices where active order by id'); if (!sl.length) { if (auto) return; fail('The wheel is empty. Vote some forfeits in first.'); }
    const k = crypto.randomInt(sl.length), jitter = crypto.randomInt(-300, 301) / 1000;
    await tx(async q => {
    const [row] = await q('update rfl_spins set slice=$2, slices=$3::text::jsonb, body=$4, jitter=$5, spun_at=$6, auto=$7 where id=$1 and spun_at is null returning *', [s.id, k, JSON.stringify(sl), sl[k].body, jitter, t + SPIN_LEAD, !!auto]);
    if (!row) return;
    await q('update rfl_slices set active=false where id=$1', [sl[k].id]);
    const b = blockOf(s.week);
    await q('insert into rfl_owed(member,body,kind,why,due) values($1,$2,\'forfeit\',$3,$4)', [s.member, sl[k].body, s.owed ? 'For being late' : b.length > 1 ? `Lost Weeks ${b[0]} and ${b[1]}` : `Lost Week ${b[0]}`, dueAfter(s.week)]);
    if (s.owed) await q('update rfl_owed set done_at=$2 where id=$1', [s.owed, t]);
    });
  }
  async function wheel() {
    const s = await current(), t = clock();
    for (const d of await q('select * from rfl_spins where spun_at between $1 and $2', [t - 3 * HOUR, t - SPIN_MS - 3e3])) await notify('spun:' + d.id, `${NAMES[d.member]} got ${d.body}`, `Due ${new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'long', month: 'short', day: 'numeric' }).format(dueAfter(d.week))}.`, { tab: 'forfeits' });
    if (!s) return;
    const turn = 'start:' + s.week + (s.pos ? ':' + s.pos : '');
    if (t >= s.opens && t < s.opens + 3 * HOUR) { if (s.pos) await notify(turn, `${NAMES[s.member]} is up`, 'Extra spin for being late.'); else await notify(turn, 'The wheel is live', `${NAMES[s.member]} is up.`); }
    // Never spin for someone before the league has had two minutes' notice, even if the app was woken late
    const told = await one('select at from rfl_sent where key=$1', [turn]), notice = told ? Number(told.at) + 2 * MIN : 0;
    if (t >= Math.max(notice, s.opens + (s.pos ? AUTO_AFTER / 2.5 : AUTO_AFTER))) await spin(s, true);
  }
  // Forfeit reminders, one alert for everyone it covers: noon LA the day before, noon on the day, three hours left,
  // the moment it's late, then noon every day with what it costs. Anyone done but unpaid hears about it alone, on Mondays.
  const usd = c => '$' + (c / 100).toLocaleString('en-US', c % 100 ? { minimumFractionDigits: 2 } : {}), and = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
  const people = L => and([...new Set(L.map(o => NAMES[o.member]))]), one1 = L => new Set(L.map(o => o.member)).size === 1, what = L => (one1(L) ? and(L.map(o => o.body)) : L.map(o => `${NAMES[o.member]}: ${o.body}`).join('. ')).replace(/[.]?$/, '.');
  const sum = (L, t) => L.reduce((x, o) => x + fineOf(Number(o.due), t), 0);
  async function deadlines() {
    const t = clock(), tab = { tab: 'forfeits' }, all = await q("select * from rfl_owed where kind='forfeit' and due is not null and (done_at is null or paid_at is null)");
    const day = dateToSp(new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(t)), noon = t >= laTime(day, 12) && t < laTime(day, 21), open = all.filter(o => !o.done_at), late = open.filter(o => fineOf(Number(o.due), t));
    const fresh = []; for (const o of open) if (t > Number(o.due) && !o.handled && await one('update rfl_owed set handled=true where id=$1 and not handled and done_at is null returning id', [o.id])) fresh.push(o);
    if (fresh.length) await notify('late:' + fresh.map(o => o.id + '.' + o.due).join(), `${people(fresh)} ${one1(fresh) ? 'is' : 'are'} late`, `${what(fresh)} ${fresh.length > 1 ? 'Each one costs' : 'That costs'} $10, growing 30% a day.`, tab);
    for (const due of new Set(open.map(o => Number(o.due)).filter(d => d > t && d - t < 3 * HOUR))) { const L = open.filter(o => Number(o.due) === due), h = Math.max(1, Math.round((due - t) / HOUR)); await notify('soon:' + due, `${people(L)} ${one1(L) ? 'has' : 'have'} ${h} hour${h > 1 ? 's' : ''} left`, `${what(L)} After that it's $10 and growing.`, tab); }
    if (!noon) return;
    for (const [k, word] of [[1, 'tomorrow night'], [0, 'tonight']]) { const L = open.filter(o => Number(o.due) === laTime(day + k, 23, 59)); if (L.length) await notify(`due${k}:${day}`, `${people(L)} ${one1(L) ? 'has' : 'have'} until ${word}`, what(L), tab); }
    if (late.length) {
      const by = [...new Set(late.map(o => o.member))].map(m => late.filter(o => o.member === m)).sort((a, b) => sum(b, t) - sum(a, t)), n = L => Math.max(...L.map(o => daysLate(Number(o.due), t))), grown = sum(late, t + 864e5);
      if (by.length === 1) await notify('owes:' + day, `${people(late)} is ${n(late) ? n(late) + ' day' + (n(late) > 1 ? 's' : '') + ' late' : 'late'}`, `${what(late)} Owes ${usd(sum(late, t))} now, ${usd(grown)} after tonight.`, tab);
      else await notify('owes:' + day, `${by.length} people are late`, `${by.map(L => `${NAMES[L[0].member]}${n(L) ? `, ${n(L)} day${n(L) > 1 ? 's' : ''} late,` : ''} owes ${usd(sum(L, t))}.`).join(' ')} It all grows again tonight.`, tab);
    }
    if (new Date(laTime(day, 12)).getUTCDay() === 1) for (const m of new Set(all.filter(o => o.done_at && !o.paid_at && fined(o, t).fine).map(o => o.member))) await notify(`pay:${m}:${day}`, `You still owe the league ${usd(all.filter(o => o.member === m && o.done_at && !o.paid_at).reduce((x, o) => x + (fined(o, t).fine || 0), 0))}`, 'Your forfeit is done, but the fine isn\'t paid.', { ...tab, only: [m] });
  }
  async function tick() { await ensure(); await sync(); const lg = (await big('league'))?.val; await deadlines(); await nights(lg); await wheel(); return nextEvent(); }
  async function nextEvent() { const s = await current(); if (s) return s.opens; const n = await one('select starts from rfl_nights where locked_at is null order by week limit 1'); return n ? Number(n.starts) - (clock() < Number(n.starts) - LOCK_BEFORE ? LOCK_BEFORE : 0) : null; }

  // ---------- what the screens read ----------
  const owedList = async () => { const t = clock(); return (await q('select * from rfl_owed order by id')).map(o => ({ m: NAMES[o.member], t: o.body, kind: o.kind, due: o.due && new Date(Number(o.due)).toISOString(), done: !!o.done_at, ...fined(o, t) })); };
  async function filmList() { const [lg, led, pro] = await Promise.all([big('league'), big('ledger'), big('pro')]); return lg?.val ? view(led?.val || ledger, lg.val, pro?.val, clock()).trades.map(r => ({ ...r, film: VIDEOS[r.id] || null })) : []; }
  const fined = (o, t) => { const end = Number(o.done_at) || t, c = o.kind === 'forfeit' ? fineOf(Number(o.due), end) : 0; return c ? { fine: c, days: daysLate(Number(o.due), end), paid: !!o.paid_at } : {}; };
  async function state(me) {
    const [L, O, E, owed, ideas, votes, sl, spins, night, lines, subs, ups, led, pro] = await Promise.all([big('league'), big('odds'), kv('espn_error'), q('select * from rfl_owed order by done_at desc nulls first, id'), q("select * from rfl_ideas where status<>'vetoed' order by id"), q('select * from rfl_votes'), q('select id, body, label from rfl_slices where active order by id'), q('select * from rfl_spins where spun_at is not null order by spun_at desc limit 3'), one('select * from rfl_nights where locked_at is null order by week limit 1'), q("select key, val from rfl_kv where key like 'line:%'"), one('select count(*)::int as c from rfl_subs where member=$1', [me.id]), q('select id, kind, at, d from rfl_updates order by at desc, id desc limit 60'), big('ledger'), big('pro')]);
    const cur = await current(), t = clock(), n = x => x == null ? null : Number(x), lg = L?.val;
    return {
      now: t, me: { id: me.id, name: me.name, k: await tokenFor(me.id, me.ver), admin: me.id === COMMISH, alerts: subs.c > 0 }, names: NAMES, votesNeeded: VOTES,
      league: lg && { at: L.at, sp: lg.sp, week: lg.week, games: lg.games, teams: lg.teams.map(x => ({ id: x.id, team: x.team, out: x.players.filter(p => p.status !== 'OK').map(p => ({ n: p.n, s: p.status, note: p.note })) })) },
      stale: E?.val || null, odds: O?.val || null, lines: Object.fromEntries(lines.map(l => [l.key.slice(5), l.val])),
      owed: owed.map(o => ({ id: o.id, m: o.member, t: o.body, spin: o.kind === 'spin', why: o.why, due: n(o.due), done: !!o.done_at, late: !o.done_at && o.kind !== 'spin' && !!o.due && t > n(o.due), ...fined(o, t) })),
      ideas: ideas.map(i => ({ id: i.id, m: i.member, t: i.body, n: votes.filter(v => v.idea === i.id).length, mine: i.member === me.id, voted: votes.some(v => v.idea === i.id && v.member === me.id), on: i.status === 'passed' })),
      slices: sl, spins: spins.map(s => ({ id: s.id, w: s.week, pos: s.pos, m: s.member, body: s.body, k: s.slice, j: s.jitter, at: n(s.spun_at), auto: s.auto, slices: s.slices, due: dueAfter(s.week) })),
      night: cur ? { week: cur.week, starts: n(cur.starts), opens: cur.opens, up: cur.member, pos: cur.pos, extra: !!cur.owed } : night ? { week: night.week, starts: n(night.starts) } : null,
      trades: (tradesLive || me.id === COMMISH) && lg ? safely(() => films(view(led?.val || ledger, lg, pro?.val, t), me)) : null,
      spinMs: SPIN_MS, updates: !updatesLive && me.id !== COMMISH ? null : ups.map(u => ({ id: u.id, k: u.kind, at: n(u.at), ...u.d }))
    };
  }

  async function act(me, a, b = {}) {
    const t = clock(), admin = me.id === COMMISH, need = () => admin || fail('Only Andre can do that.', 403), id = Number(b.id) || 0;
    const text = String(b.text || '').replace(/[\u0000-\u001f\s]+/g, ' ').trim();
    if (a === 'spin') { const s = await current(); if (!s || t < s.opens) fail('The wheel isn\'t open yet.'); if (s.member !== me.id) fail(`It's ${NAMES[s.member]}'s spin.`, 403); await spin(s, false); }
    else if (a === 'idea') { if (text.length < 4) fail('Write a forfeit first.'); if (text.length > 80) fail('Keep it under 80 characters.'); const c = await one("select count(*)::int as c from rfl_ideas where member=$1 and status='open'", [me.id]); if (c.c >= 5) fail('You already have five up for a vote.'); const r = await one('insert into rfl_ideas(member,body,at) values($1,$2,$3) returning id', [me.id, text, t]); await notify('idea:' + r.id, `${me.name} wants a new forfeit`, text, { except: me.id, tab: 'forfeits' }); }
    else if (a === 'vote') {
      const i = await one("select * from rfl_ideas where id=$1 and status='open'", [id]); if (!i) fail('That vote is over.'); if (i.member === me.id) fail('You can\'t vote for your own.');
      await q('insert into rfl_votes(idea,member) values($1,$2) on conflict do nothing', [id, me.id]);
      const c = await one('select count(*)::int as c from rfl_votes where idea=$1', [id]);
      if (c.c >= VOTES) await tx(async q => {
        if (!(await q("update rfl_ideas set status='passed' where id=$1 and status='open' returning id", [id])).length) return;
        const [s] = await q('insert into rfl_slices(body,label) values($1,$2) returning id', [i.body, labelFor(i.body)]);
        await q('insert into rfl_kv(key,val,at) values($1,$2::text::jsonb,$3) on conflict(key) do update set val=excluded.val', ['slice_of:' + id, JSON.stringify(s.id), t]);
      });
    }
    else if (a === 'unvote') { if (await one("select id from rfl_ideas where id=$1 and status='open'", [id])) await q('delete from rfl_votes where idea=$1 and member=$2', [id, me.id]); }
    else if (a === 'veto') { need(); await q("update rfl_ideas set status='vetoed' where id=$1", [id]); const s = await kv('slice_of:' + id); if (s) await q('update rfl_slices set active=false where id=$1', [s.val]); }
    else if (a === 'unveto') { need(); const s = await kv('slice_of:' + id); await q('update rfl_ideas set status=$2 where id=$1 and status=\'vetoed\'', [id, s ? 'passed' : 'open']); if (s) await q('update rfl_slices set active=true where id=$1 and not exists(select 1 from rfl_spins where body=rfl_slices.body and spun_at is not null)', [s.val]); }
    else if (a === 'done') { need(); const at = b.at == null ? t : Math.round(Number(b.at)); if (!(at > t - 60 * 24 * HOUR && at <= t + MIN)) fail('Pick a time that has already happened.'); await q("update rfl_owed set done_at=$2 where id=$1 and done_at is null and kind='forfeit'", [id, Math.min(at, t)]); }
    else if (a === 'paid') { need(); const o = await one("select * from rfl_owed where id=$1 and kind='forfeit'", [id]); if (!o?.done_at || !fined(o, t).fine) fail('The forfeit comes first. The fine stops once it\'s done.'); await q('update rfl_owed set paid_at=$2 where id=$1 and paid_at is null', [id, t]); }
    else if (a === 'unpaid') { need(); await q('update rfl_owed set paid_at=null where id=$1', [id]); }
    else if (a === 'rename') { need(); if (text.length < 4) fail('Write the forfeit first.'); if (text.length > 80) fail('Keep it under 80 characters.'); await q("update rfl_owed set body=$2 where id=$1 and done_at is null and kind='forfeit'", [id, text]); }
    else if (a === 'undo') { need(); await q("update rfl_owed set done_at=null, paid_at=null where id=$1 and kind='forfeit'", [id]); }
    else if (a === 'due') { need(); const d = /^\d{4}-\d\d-\d\d$/.test(b.date) ? laTime(dateToSp(b.date), 23, 59) : 0; if (!(d > t && d < t + 200 * 864e5)) fail('Pick a date that hasn\'t passed.'); await q('update rfl_owed set due=$2, handled=false where id=$1 and done_at is null', [id, d]); }
    else if (a === 'dropspin') { need(); await tx(async q => { await q('delete from rfl_spins where owed=$1 and spun_at is null', [id]); await q("delete from rfl_owed where id=$1 and kind='spin' and done_at is null", [id]); }); }
    else if (a === 'say') { need(); if (text.length < 2) fail('Write something first.'); if (text.length > 240) fail('Keep it under 240 characters.'); const p = { key: 'say:' + t, kind: 'say', at: t, d: { m: me.id, h: text } }; if ((await post(q, p)).length && updatesLive) await notify(p.key, me.name, text, { except: me.id, tab: 'updates' }); }
    else if (a === 'unsay') { need(); await q('delete from rfl_updates where id=$1', [id]); }
    else if (a === 'links') { need(); return { links: await Promise.all((await q('select * from rfl_members order by id')).map(async m => ({ id: m.id, name: m.name, seen: !!m.seen, k: await tokenFor(m.id, m.ver), code: await codeFor(m.id, m.ver) }))) }; }
    else if (a === 'newlink') { need(); await q('update rfl_members set ver=ver+1, seen=null where id=$1', [id]); await q('delete from rfl_subs where member=$1', [id]); return act(me, 'links'); }
    else if (a === 'key') return { key: (await vapid())?.publicKey || null };
    else if (a === 'subscribe') { const s = b.sub; let u; try { u = new URL(s.endpoint); } catch { fail('That didn\'t work.'); } if (u.protocol !== 'https:' || !/(^|\.)(googleapis\.com|push\.apple\.com|mozilla\.com|windows\.com)$/.test(u.hostname) || !s.keys?.p256dh || !s.keys?.auth) fail('This browser can\'t get alerts.'); await q('insert into rfl_subs(endpoint,member,sub) values($1,$2,$3::text::jsonb) on conflict(endpoint) do update set member=excluded.member, sub=excluded.sub', [s.endpoint, me.id, JSON.stringify({ endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth } })]);
      if (push) { const v = await vapid(); try { await push.sendNotification(s, JSON.stringify({ title: 'Alerts are on', body: 'This is what wheel night will look like.' }), { vapidDetails: { subject: 'https://github.com/andr3chn', publicKey: v.publicKey, privateKey: v.privateKey }, TTL: 600, timeout: 6000 }); } catch (e) { await q('delete from rfl_subs where endpoint=$1', [s.endpoint]); fail('Alerts didn\'t go through. Try again.'); } } }
    else if (a === 'unsubscribe') await q('delete from rfl_subs where member=$1', [me.id]);
    else if (a === 'refresh') { need(); await sync(true); }
    else fail('Unknown action', 404);
    return null;
  }
  const seen = me => me.seen ? null : q('update rfl_members set seen=$2 where id=$1', [me.id, clock()]);
  // On Supabase the database itself wakes the app every minute, so alerts and the 8:05 spin never depend on someone having it open
  async function installClock(host) {
    if ((await kv('cron'))?.val === host || !(await claim('cron', 10 * MIN))) return;
    try {
      await q('create extension if not exists pg_cron'); await q('create extension if not exists pg_net');
      const s = crypto.createHmac('sha256', await getSecret()).update('tick').digest('hex');
      const body = `select net.http_get(url:='https://${host}/api?do=tick&s=${s}', timeout_milliseconds:=30000)`;
      await q("select cron.schedule('rfl-tick','* * * * *',$1::text)", [body]); await put('cron', host);
    } catch (e) { await put('cron_error', e.message); }
  }
  const tickKey = async () => { await ensure(); return crypto.createHmac('sha256', await getSecret()).update('tick').digest('hex'); };
  return { ensure, auth, enter, tick, state, filmList, owedList, act, seen, tokenFor, installClock, nextEvent, tickKey, same, kv, put, q };
}
