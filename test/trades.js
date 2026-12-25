import assert from 'assert';import{harness}from'./server.js';import{view,gradeOf}from'../lib/trades.js';import{LINES,BANK}from'../lib/lines.js';import LEDGER from'../lib/ledger.js';
const{app,c,raw,q}=await harness(Date.UTC(2026,11,24,11));const me=await app.auth('test-setup-code'),U=await app.auth((await app.act(me,'links')).links.find(l=>l.id==10).k);
await app.tick();{const o=await app.state(U);assert.equal(o.trades.trades.length,18,'everyone sees trades');assert.equal(o.updates,null,'updates stay hidden')}{const b=(await app.kv('book')).val;for(const r of b.trades){const z=LEDGER.trades.find(x=>x.id===r.id);assert.equal(r.at,z.at,'updates and trades agree on '+r.id)}const u=(await app.state(me)).updates.filter(x=>x.k==='trade');assert(u.every(x=>x.sides.length===2));assert(!JSON.stringify((await app.state(me)).updates).includes('Nov 15'))}
let v=(await app.state(me)).trades;assert.equal(v.trades.length,18);assert.equal(v.teams.length,10);
for(const r of v.trades){assert(r.line&&!/[{}]|undefined|NaN/.test(r.line),r.line);const tot=r.sides.reduce((a,s)=>a+s.gain,0);assert(Math.abs(tot)<=2,'gains cancel');for(const s of r.sides)assert(Math.abs(s.day+s.form+s.gone-s.gain)<=2,'parts add up')}
assert.equal(new Set(v.trades.map(r=>r.line)).size,18);for(const id in LINES)assert(id==='2-9-29969434'||LEDGER.trades.some(t=>t.id===id),id);
assert(Math.abs(v.teams.reduce((a,p)=>a+p.gain,0))<=6);assert.deepEqual([40,39,15,14.9,-14.9,-15,-39,-40].map(gradeOf),['A','B','B','C','C','D','D','F']);
const team=i=>raw.L.teams.find(t=>t.id===i).roster.entries,name=n=>e=>e.playerPoolEntry.player.fullName===n,move=(n,a,b)=>{const A=team(a),i=A.findIndex(name(n));assert(i>=0,n);const[e]=A.splice(i,1);if(b)team(b).push(e)},play=(n,g,pts)=>{for(const t of raw.L.teams)for(const e of t.roster.entries)if(name(n)(e)){const s=e.playerPoolEntry.player.stats.find(s=>s.id==='002027');s.appliedTotal=s.appliedAverage*s.stats['42']+g*pts;s.stats['42']+=g;s.appliedAverage=s.appliedTotal/s.stats['42']}};
const step=async(d=0)=>{c.t+=31*6e4+d*864e5;await app.tick();return(await app.state(me)).trades};
move('Jalen Brunson',10,1);move('Jamal Murray',1,10);v=await step();assert.equal(v.trades.length,18,'one snapshot is not enough');v=await step();assert.equal(v.trades.length,19);let r=v.trades[0];assert.equal(r.state,'early');assert.equal(r.sides[0].grade,null);
play('Jalen Brunson',4,50);play('Jamal Murray',4,21);v=await step(8);r=v.trades[0];assert.equal(r.win,1);assert.equal(r.gap,116);assert.equal(r.sides.find(s=>s.m===1).grade,'A');assert.equal(r.sides.find(s=>s.m===10).grade,'F');console.log(r.line);
// dropped players keep counting, but stop counting for "while they had them"
move('Jalen Brunson',1,0);await step();v=await step();const b=v.trades[0].sides.find(s=>s.m===1).got[0];assert.equal(b.now,0);assert.equal(b.to,0);assert.equal(v.trades[0].gap,116);
// a trade and its reversal within three days is no contest
move('Bam Adebayo',10,2);move('Walker Kessler',2,10);await step();await step();move('Bam Adebayo',2,10);move('Walker Kessler',10,2);await step(1);v=await step();assert.deepEqual(v.trades.slice(0,2).map(x=>x.state),['undone','undone']);
// bad ESPN answers change nothing
const keep=raw.L.teams[3].roster.entries;raw.L.teams[3].roster.entries=[];v=await step();raw.L.teams[3].roster.entries=keep;v=await step();assert.equal(v.trades.length,21);
// one stale or partial answer: no phantom trade, nobody marked as gone
move('Giannis Antetokounmpo',10,3);move('Nikola Jokic',3,10);await step();move('Giannis Antetokounmpo',3,10);move('Nikola Jokic',10,3);v=await step();v=await step();assert.equal(v.trades.length,21);
const gone=team(1).splice(team(1).findIndex(name('Paul George')),1);await step();team(1).push(...gone);v=await step();assert(!v.trades.find(x=>x.id==='1-10-d52').sides[0].got.find(p=>p.n==='Paul George').left);
// season stats missing the moment a trade lands: wait for them rather than credit a whole season
const pg=team(1).find(name('Paul George')).playerPoolEntry.player,st=pg.stats;pg.stats=[];move('Paul George',1,6);move('Devin Booker',6,1);await step();v=await step();assert.equal(v.trades.length,21);pg.stats=st;v=await step();assert.equal(v.trades.length,22);assert(Math.abs(v.trades[0].gap)<1);
// a broken ledger hides the tab and nothing else
c.t+=5;await app.put('ledger',{x:1});const z=await app.state(me);assert.equal(z.trades,null);assert(z.league&&z.odds);
// every line in the bank fills in cleanly
for(const k in BANK)for(const l of BANK[k])assert(!/\{(?!W|L|A|B|n|up|dud|flip|F\})/.test(l),l);
console.log('trades ok');process.exit(0)
