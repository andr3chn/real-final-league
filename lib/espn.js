import { LEAGUE, SEASON, NAMES, dateToSp } from './league.js';
const BASE = `https://lm-api-reads.fantasy.espn.com/apis/v3/games/fba/seasons/${SEASON}`;
async function get(url, more = {}) {
  const r = await fetch(url, { headers: { accept: 'application/json', ...more }, signal: AbortSignal.timeout(12000) });
  if (!r.ok) throw Object.assign(new Error('ESPN ' + r.status), { status: r.status });
  return r.json();
}
export const fetchLeague = () => get(`${BASE}/segments/0/leagues/${LEAGUE}?view=mTeam&view=mRoster&view=mMatchupScore&view=mLiveScoring&view=mStatus&view=mSettings`);
export const fetchPro = () => get(`${BASE}?view=proTeamSchedules_wl`);
// Traded players who are now free agents: their season totals still count toward the trade
export async function fetchPlayers(ids) {
  const d = await get(`${BASE}/segments/0/leagues/${LEAGUE}?view=kona_playercard`, { 'x-fantasy-filter': JSON.stringify({ players: { filterIds: { value: ids }, filterStatsForTopScoringPeriodIds: { value: 1, additionalValue: ['00' + SEASON, '02' + SEASON] } } }) }), o = {};
  for (const p of d.players || []) { const st = {}; for (const s of p.player?.stats || []) st[s.id] = s; const s = st['00' + SEASON], n = s?.stats?.['42']; if (n) o[p.id] = { id: p.id, n: p.player.fullName, pro: p.player.proTeamId, season: [s.appliedAverage || 0, n], l15: [0, 0], status: 'OK' }; }
  return o;
}
export const fetchInjuries = () => get('https://site.api.espn.com/apis/site/v2/sports/basketball/nba/injuries');

export function slimPro(d) { // { proTeamId: { scoringPeriod: tipoff ms } }
  return Object.fromEntries(d.settings.proTeams.filter(t => t.id).map(t => [t.id,
    Object.fromEntries(Object.entries(t.proGamesByScoringPeriod || {}).filter(([, g]) => g?.length).map(([p, g]) => [p, g[0].date]))]));
}
export function slimInjuries(d) { // { playerId: { s, ret, note } }
  const o = {};
  for (const t of d.injuries || []) for (const i of t.injuries || []) {
    const id = String(i.athlete?.links?.[0]?.href || '').match(/\/id\/(\d+)/)?.[1] || i.athlete?.id;
    if (id) o[id] = { s: String(i.details?.fantasyStatus?.abbreviation || i.status || '').toUpperCase(), ret: i.details?.returnDate ? dateToSp(i.details.returnDate) : null, note: i.shortComment || '', part: /^(illness|personal|rest|suspension)$/i.test(i.details?.type || '') || i.details?.type?.length < 16 ? i.details.type : '' };
  }
  return o;
}
export function slimLeague(d, inj = {}) {
  const teams = d.teams.map(t => ({
    id: t.id, name: NAMES[t.id] || t.name, team: t.name, adds: t.transactionCounter?.matchupAcquisitionTotals || null,
    players: (t.roster?.entries || []).map(e => {
      const p = e.playerPoolEntry.player, st = {};
      for (const s of p.stats || []) st[s.id] = s;
      const avg = k => { const s = st[k + SEASON]; const n = s?.stats?.['42'] ?? (s?.appliedAverage ? Math.round(s.appliedTotal / s.appliedAverage) : 0); return n ? [s.appliedAverage || 0, n] : [0, 0]; };
      const mins = k => { const q = st[k + SEASON]?.stats, n = q?.['42']; return n ? (q['40'] || 0) / n : 0; };
      const j = inj[p.id], fs = p.injuryStatus || 'ACTIVE';
      const status = fs === 'ACTIVE' && !j ? 'OK' : /OUT|OFS|SUSP|INJURY_RESERVE/.test(fs) || /^(OUT|OFS|O|SUSP)/.test(j?.s || '') ? 'OUT' : /DOUBT/.test(fs) ? 'DOUBTFUL' : fs === 'ACTIVE' && !/GTD|DAY|DTD/.test(j?.s || '') ? 'OK' : 'GTD';
      return { id: p.id, n: p.fullName, el: p.eligibleSlots, pro: p.proTeamId, slot: e.lineupSlotId, added: e.acquisitionType === 'ADD' ? e.acquisitionDate : 0, traded: e.acquisitionType === 'TRADE' ? e.acquisitionDate : 0, status, ret: j?.ret ?? null, note: j?.note || '', part: j?.part || '',
        min: [mins('00'), mins('02')], season: avg('00'), l7: avg('01'), l15: avg('02'), l30: avg('03'), proj: st['10' + SEASON]?.appliedAverage || 0 };
    })
  }));
  const score = s => Math.round(s?.totalPointsLive ?? s?.totalPoints ?? 0);
  const games = (d.schedule || []).filter(m => m.away && m.matchupPeriodId <= 19).map(m => [m.matchupPeriodId, m.home.teamId, score(m.home), m.away.teamId, score(m.away)]);
  const q = d.settings?.acquisitionSettings, limit = q ? { adds: q.matchupAcquisitionLimit, perDay: !!q.matchupLimitPerScoringPeriod } : null;
  return { limit, sp: d.scoringPeriodId, week: d.status.currentMatchupPeriod, teams, games };
}
