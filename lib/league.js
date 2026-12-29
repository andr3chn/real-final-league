// Fixed facts about the league. Scoring period 1 is Tue Oct 20, 2026.
export const LEAGUE = 1405450827, SEASON = 2027;
export const DAY = 864e5, DAY0 = Date.UTC(2026, 9, 20);
export const NAMES = { 1: 'Andre', 2: 'Darin', 3: 'James', 4: 'Jake', 5: 'Aiden', 6: 'Evan', 7: 'Ishaan', 8: 'Aston', 9: 'Arthur', 10: 'Thomas' };
export const COMMISH = 1;
export const dateToSp = s => Math.round((Date.parse(String(s).slice(0, 10) + 'T00:00:00Z') - DAY0) / DAY) + 1;
// Weeks run Mon-Sun. Week 1 is short; week 18 (all-star) is two weeks long.
export function weekRange(w) {
  if (w === 1) return [1, 6];
  if (w === 18) return [119, 132];
  const a = 7 * (w - 1) + (w > 18 ? 7 : 0);
  return [a, a + 6];
}
export const weekOfSp = sp => { for (let w = 1; w <= 23; w++) if (sp <= weekRange(w)[1]) return w; return 23; };
export const LAST_WEEK = 19;
// The wheel: weeks 1-2, 3-4 ... 17-18, then week 19 alone.
export const blockOf = w => w >= LAST_WEEK ? [LAST_WEEK] : w % 2 ? [w, w + 1] : [w - 1, w];
// ms timestamp for a wall-clock time in Los Angeles on the day of scoring period sp
export function laTime(sp, h, m = 0) {
  const d = new Date(DAY0 + (sp - 1) * DAY), guess = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), h + 8, m);
  const hr = +new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', hourCycle: 'h23' }).format(guess);
  return guess - ((hr - h + 24) % 24) * 36e5;
}
// Monday 8 PM after a week ends, and the Sunday-night deadline at the end of the following week
export const wheelTime = w => laTime(weekRange(w)[1] + 1, 20);
export const dueAfter = w => laTime(weekRange(Math.min(w + 1, 23))[1], 23, 59);
// The late fine the league agreed on Dec 29, 2026: $10 the moment a forfeit is late, then 30% more every full day, no limit. In cents.
// Forfeits due before the rule existed never cost anything. Marking one done stops its clock.
export const FINE_START = 1000, FINE_GROWTH = 1.3, FINES_SINCE = Date.UTC(2026, 11, 29);
export const daysLate = (due, end) => Math.floor((end - due) / DAY);
export const fineOf = (due, end) => due && due >= FINES_SINCE && end > due ? Math.round(FINE_START * FINE_GROWTH ** daysLate(due, end)) : 0;
// What a free agent or an empty roster spot is worth a game. The league agreed on 26 on Dec 25; pickups had averaged 26.3 over 1,210 games.
export const FREE = 26;
