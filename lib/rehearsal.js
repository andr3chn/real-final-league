// TEMPORARY: a pretend league in its own storage, used to rehearse on the real server. Removed after the rehearsal.
const HASH = '4e0e51aec12f057c68db3697aedc72d1aa3c98b6c4e6fd2d6ebc33976e4656c3';
import crypto from 'node:crypto';
import * as webpush from 'web-push';
import { makeApp } from './app.js';
import { connect } from './db.js';
import { fetchLeague, fetchPro, fetchInjuries } from './espn.js';
import { wheelTime, NAMES } from './league.js';
export const stageOk = k => !!k && crypto.createHash('sha256').update(k).digest('hex') === HASH;
const S = 'rfl_rehearsal';
const map = q0 => { const w = f => (t, p) => f(t.replace(/\brfl_(?!rehearsal)/g, S + '.rfl_'), p); const q = w(q0); q.tx = fn => q0.tx(x => fn(w(x))); return q; };
let shift = 0, over = null, app = null; const sent = [];
async function load(q0) { const r = await q0(`select to_regclass('${S}.meta') as t`); if (!r[0].t) return false; const m = (await q0(`select v from ${S}.meta`))[0]; if (m) { shift = m.v.shift; over = m.v.over; } return true; }
const save = q0 => q0(`update ${S}.meta set v=$1::text::jsonb`, [JSON.stringify({ shift, over })]);
export async function stage() {
  const q0 = connect(); if (!(await load(q0))) return null;
  return app ||= makeApp({ q: map(q0), clock: () => Date.now() + shift, setupCode: 'rehearsal-only-code',
    espn: { fetchPro, fetchInjuries, fetchLeague: async () => { const d = await fetchLeague(); if (over) { for (const m of d.schedule) if (m.matchupPeriodId === over.week && m.away) for (const s of ['home', 'away']) { m[s].totalPointsLive = undefined; m[s].totalPoints = over.scores[m[s].teamId]; } d.status.currentMatchupPeriod = over.week + 1; d.scoringPeriodId = 7 * over.week + 1; } return d; } },
    push: { generateVAPIDKeys: webpush.generateVAPIDKeys, sendNotification: async (s, body, o) => { const r = webpush.generateRequestDetails(s, body, o); if (!r.headers.Authorization || !r.body.length) throw new Error('not encrypted'); sent.push(JSON.parse(body).title + ' | ' + JSON.parse(body).body); } } });
}
export async function control(cmd, arg) {
  const q0 = connect();
  if (cmd === 'open') { await q0(`create schema if not exists ${S}`); await q0(`create table if not exists ${S}.meta(v jsonb)`); await q0(`insert into ${S}.meta select '{"shift":0,"over":null}'::jsonb where not exists(select 1 from ${S}.meta)`); app = null; const a = await stage(); await a.ensure(); await a.tick(); const me = await a.auth('rehearsal-only-code'); return { links: (await a.act(me, 'links')).links.map(l => [l.name, l.k]) }; }
  if (cmd === 'night') { await stage(); over = { week: 10, scores: { 1: 1300, 2: 1200, 3: 1200, 4: 1210, 5: 1250, 6: 1180, 7: 1290, 8: 1400, 9: 1150, 10: 1260 } }; shift = wheelTime(10) - Date.now() + (Number(arg) || -60) * 1000; await save(q0); await q0(`update ${S}.rfl_kv set at=0 where key in ('league','lock:espn')`); await app.tick(); return { shift }; }
  if (cmd === 'close') { await q0(`drop schema if exists ${S} cascade`); app = null; shift = 0; over = null; const r = await q0(`select (select count(*) from information_schema.schemata where schema_name='${S}')::int as schemas, (select count(*) from rfl_ideas)::int as ideas, (select count(*) from rfl_votes)::int as votes, (select count(*) from rfl_spins)::int as spins, (select count(*) from rfl_owed)::int as owed, (select count(*) from rfl_slices where active)::int as slices, (select count(*) from rfl_members where seen is not null)::int as opened, (select count(*) from rfl_subs)::int as alerts`); return r[0]; }
  if (cmd === 'run') return run(q0);
  return { error: 'cmd' };
}
async function run(q0) {
  const out = [], T0 = Date.now(), ok = (n, c, x = '') => out.push([c ? 'pass' : 'FAIL', n, x]);
  const no = async (n, p, re) => { try { await p; ok(n, false, 'was allowed'); } catch (e) { ok(n, !re || re.test(e.message), e.message); } };
  sent.length = 0; await control('close'); const L = (await control('open')).links, a = app, U = {}; for (const [n, k] of L) U[n] = await a.auth(k);
  const me = U.Andre, st = u => a.state(u || me); let s = await st();
  ok('live ESPN scores load', s.league?.teams.length === 10 && !s.stale, 'week ' + s.league?.week); ok('odds computed', Math.abs(Object.values(s.odds.spin).reduce((x, y) => x + y) - 1) < .01);
  ok('ten links sign in as ten people', Object.keys(U).length === 10 && L.every(([n]) => U[n].name === n)); ok('altered link refused', !(await a.auth(L[1][1].slice(0, -1) + '_')));
  for (const n of ['Jake', 'Evan']) { const e = crypto.createECDH('prime256v1'); await a.act(U[n], 'subscribe', { sub: { endpoint: 'https://fcm.googleapis.com/fcm/send/rehearsal-' + n, keys: { p256dh: e.generateKeys('base64url'), auth: crypto.randomBytes(16).toString('base64url') } } }); }
  ok('alerts encrypt and send', sent.length === 2);
  await a.act(U.Thomas, 'idea', { text: 'Rehearsal forfeit' }); const id = (await st()).ideas[0].id; await no('own vote refused', a.act(U.Thomas, 'vote', { id })); for (const n of ['Andre', 'Darin', 'James', 'Evan']) await a.act(U[n], 'vote', { id }); s = await st(); ok('four votes puts it on the wheel', s.ideas[0].on && s.slices.length === 13);
  await no('only Andre can veto', a.act(U.Darin, 'veto', { id }), /Andre/); await a.act(me, 'veto', { id }); ok('veto removes it', (await st()).slices.length === 12);
  await a.act(me, 'done', { id: 3 }); ok('mark done', (await st()).owed.find(o => o.id === 3).done); await a.act(me, 'undo', { id: 3 }); await no('early spin refused', a.act(U.Jake, 'spin'), /open/);
  await control('night', -1500); s = await st(); ok('wheel locks at 7 with the right loser', s.night.up === 4 && s.night.week === 10, NAMES[s.night.up]);
  await control('night', 2); await no('wrong person cannot spin', a.act(U.Andre, 'spin'), /Jake/);
  const p0 = Date.now(); await Promise.all(Object.values(U).map(u => a.tick().then(() => a.state(u)))); ok('all ten watching at once', Date.now() - p0 < 8000, Date.now() - p0 + ' ms');
  const r = await Promise.allSettled([1, 2, 3, 4].map(() => a.act(U.Jake, 'spin'))); s = await st(); ok('four taps make one spin', s.spins.length === 1, r.map(x => x.status[0]).join('')); ok('slice comes off, forfeit filed', s.slices.length === 11 && s.owed.some(o => o.m === 4 && !o.done && o.t === s.spins[0].body && o.due === Date.UTC(2027, 0, 4, 7, 59)), s.spins[0].body);
  ok("Ishaan's extra spin is next", s.night.up === 7 && s.night.extra); await control('night', 60); ok('extra spinner gets a heads-up first', sent.some(x => x.startsWith('Ishaan is up')) && (await st()).spins.length === 1); await control('night', 240); s = await st(); ok('no-show spins itself', s.spins.length === 2 && s.spins[0].auto); await control('night', 300); s = await st(); ok('night closes, next one is Jan 11', s.night.week === 12 && new Date(s.night.starts).toISOString() === '2027-01-12T04:00:00.000Z');
  shift = Date.UTC(2027, 0, 4, 9) - Date.now(); await save(q0); await a.tick(); await a.tick(); s = await st(); ok('late forfeits earn one extra spin each', s.owed.filter(o => o.spin && !o.done).length === 2);
  const alerts = [...new Set(sent)]; const left = await control('close'); ok('rehearsal deleted', left.schemas === 0);
  return { failed: out.filter(x => x[0] === 'FAIL').length, ms: Date.now() - T0, out, alerts, left };
}
