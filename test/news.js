import assert from 'assert';import{harness}from'./server.js';import{makeApp}from'../lib/app.js';
const{app,c,raw,q}=await harness(Date.UTC(2026,11,24,11),300,{updatesLive:true});const me=await app.auth('test-setup-code');const L=(await app.act(me,'links')).links;const T=await app.auth(L.find(l=>l.id==10).k);
await app.tick();let s=await app.state(me),n0=s.updates.length;assert(n0>10);assert.equal(c.sent.length,0);
await app.act(T,'subscribe',{sub:{endpoint:'https://web.push.apple.com/a',keys:{p256dh:'x',auth:'y'}}});c.sent.length=0;
const team=i=>raw.L.teams.find(t=>t.id===i).roster.entries,name=n=>e=>e.playerPoolEntry.player.fullName===n,move=(n,a,b)=>{const A=team(a),i=A.findIndex(name(n));assert(i>=0,n);const[e]=A.splice(i,1);if(b)team(b).push(e);return e};
const step=async()=>{c.t+=31*6e4;await app.tick();const u=(await app.state(me)).updates,x=u.slice(0,u.length-n0);n0=u.length;return x};
assert.equal((await step()).length,0,'nothing changed, nothing posted');
// a trade, and one alert for it
move('Jamal Murray',1,10);move('Jalen Brunson',10,1);move('Josh Hart',10,1);let u=await step();assert.equal(u.length,1);assert.equal(u[0].h,'Andre and Thomas made a trade');assert.deepEqual(u[0].sides,[[1,['Jalen Brunson','Josh Hart']],[10,['Jamal Murray']]]);assert.equal(c.sent.length,1);console.log(c.sent[0][1]);
// injured, then back; a one-game absence is not news
const inj=(n,st,ret)=>{for(const t of raw.L.teams)for(const e of t.roster.entries)if(name(n)(e)){const p=e.playerPoolEntry.player;p.injuryStatus=st;raw.I.injuries.push({injuries:st==='ACTIVE'?[]:[{athlete:{id:p.id,links:[{href:'https://www.espn.com/nba/player/_/id/'+p.id+'/x'}]},status:'Out',details:{type:'Ankle',returnDate:ret,fantasyStatus:{abbreviation:'OUT'}}}]})}};
inj('Giannis Antetokounmpo','OUT','2027-01-05');u=await step();assert.equal(u[0].h,'Giannis Antetokounmpo is out');assert.match(u[0].b,/Ankle\. Expected back around Tue, Jan 5/);inj('Giannis Antetokounmpo','OUT','2027-01-20');u=await step();assert.equal(u[0].h,'Giannis Antetokounmpo will be out longer');
raw.I.injuries=raw.I.injuries.filter(t=>!t.injuries.some(i=>/Giannis/.test('')||i.athlete?.links?.[0]?.href?.includes('/id/'+team(10).find(name('Giannis Antetokounmpo')).playerId+'/')));inj('Giannis Antetokounmpo','ACTIVE');u=await step();assert.equal(u[0].h,'Giannis Antetokounmpo is back');
inj('Bam Adebayo','OUT','2026-12-25');assert.equal((await step()).length,0);
// a broken ESPN answer changes nothing
const keep=raw.L.teams[3].roster.entries;raw.L.teams[3].roster.entries=[];assert.equal((await step()).length,0);raw.L.teams[3].roster.entries=keep;assert.equal((await step()).length,0,'no false trades after a bad answer');
// announcements
c.sent.length=0;await assert.rejects(app.act(T,'say',{text:'hi all'}),/Only Andre/);await app.act(me,'say',{text:'Beer mile <b>Saturday</b>'});u=(await app.state(T)).updates;assert.equal(u[0].k,'say');assert.equal(c.sent.length,1);await assert.rejects(app.act(T,'unsay',{id:u[0].id}));await app.act(me,'unsay',{id:u[0].id});assert.notEqual((await app.state(me)).updates[0].k,'say');
// the live database already exists: the new table is added and nothing else is touched
await q('drop table rfl_updates');await q("delete from rfl_kv where key='book'");const before=await q('select * from rfl_owed order by id');const two=makeApp({q,clock:()=>c.t,espn:{fetchLeague:async()=>structuredClone(raw.L),fetchPro:async()=>raw.P,fetchInjuries:async()=>raw.I},setupCode:'test-setup-code',updatesLive:false,oddsOpts:{N:200,S:500}});await Promise.all([two.tick(),two.tick()]);assert((await two.state(me)).updates.length>10);assert.deepEqual(await q('select * from rfl_owed order by id'),before);
// while hidden: only Andre gets it, and nobody is alerted
assert.equal((await two.state(T)).updates,null);assert((await two.state(me)).updates.length);console.log('news ok');process.exit(0);
