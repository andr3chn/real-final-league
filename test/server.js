import fs from 'fs';import assert from 'assert';import{PGlite}from'@electric-sql/pglite';import{makeApp}from'../lib/app.js';import{wheelTime,NAMES}from'../lib/league.js';
const D=JSON.parse(fs.readFileSync(new URL('./real.json',import.meta.url)));
export async function harness(t0=Date.UTC(2026,11,23,13),n=300,more={}){
 const pg=new PGlite();const q=async(t,p)=>(await pg.query(t,p)).rows;q.tx=f=>pg.transaction(x=>f(async(t,p)=>(await x.query(t,p)).rows));const c={t:t0,down:false,sent:[]};const raw=structuredClone(D);
 const espn={fetchLeague:async()=>{if(c.down)throw Object.assign(new Error('ESPN 401'),{status:401});return structuredClone(raw.L)},fetchPro:async()=>raw.P,fetchInjuries:async()=>raw.I};
 const push={generateVAPIDKeys:()=>({publicKey:'p',privateKey:'s'}),sendNotification:async(s,b)=>{c.sent.push([s.endpoint,JSON.parse(b)])}};
 const app=makeApp({q,clock:()=>c.t,espn,push,setupCode:'test-setup-code',oddsOpts:{N:n,S:2000},...more});return{app,c,raw,q}}
export function finishWeek(raw,w,scores){for(const m of raw.L.schedule)if(m.matchupPeriodId===w)for(const s of['home','away']){m[s].totalPointsLive=undefined;m[s].totalPoints=scores[m[s].teamId]}raw.L.status.currentMatchupPeriod=w+1;raw.L.scoringPeriodId=7*w+1}
if(process.argv[1].endsWith('server.js')){
 const{app,c,raw,q}=await harness();const me=await app.auth('test-setup-code');assert.equal(me.name,'Andre');assert.equal(await app.auth('1.x'),null);assert.equal(await app.auth(''),null);
 await app.tick();let s=await app.state(me);assert.equal(s.owed.length,6);assert.equal(s.night.starts,wheelTime(10));assert.equal(s.slices.length,12);
 const L=(await app.act(me,'links')).links;const U={};for(const l of L)U[l.id]=await app.auth(l.k);assert.equal(U[4].name,'Jake');
 await app.act(U[2],'subscribe',{sub:{endpoint:'https://web.push.apple.com/a',keys:{p256dh:'x',auth:'y'}}});await assert.rejects(app.act(U[2],'subscribe',{sub:{endpoint:'https://evil.com/a',keys:{p256dh:'x',auth:'y'}}}));
 await app.act(U[3],'idea',{text:'  Order for the whole table\n in a pirate voice '});let i=(await app.state(me)).ideas[0];assert.equal(i.t,'Order for the whole table in a pirate voice');assert.equal(c.sent.length,2);
 await assert.rejects(app.act(U[3],'vote',{id:i.id}));for(const k of[1,2,2,4])await app.act(U[k],'vote',{id:i.id});assert.equal((await app.state(me)).ideas[0].n,3);assert(!(await app.state(me)).ideas[0].on);await app.act(U[5],'vote',{id:i.id});s=await app.state(me);assert(s.ideas[0].on);assert.equal(s.slices.length,13);
 await assert.rejects(app.act(U[2],'veto',{id:i.id}));await app.act(me,'veto',{id:i.id});assert.equal((await app.state(me)).slices.length,12);await app.act(me,'unveto',{id:i.id});assert.equal((await app.state(me)).slices.length,13);
 await assert.rejects(app.act(U[2],'done',{id:3}));await app.act(me,'done',{id:3});assert((await app.state(me)).owed.find(o=>o.id==3).done);await app.act(me,'undo',{id:3});assert((await app.state(me)).owed.find(o=>o.id==3).late);
 await assert.rejects(app.act(U[4],'spin'),/open yet/);
 // ESPN outage keeps old scores
 c.down=true;c.t+=31*6e4;await app.tick();s=await app.state(me);assert.equal(s.stale.status,401);assert(s.league.games.length);c.down=false;
 // wheel night: Jake loses 9-10, Ishaan has an owed spin
 finishWeek(raw,10,{1:1300,2:1200,3:1200,4:1210,5:1250,6:1180,7:1290,8:1400,9:1150,10:1260});
 c.t=wheelTime(10)-20*36e5;await app.tick();c.t=wheelTime(10)-30*6e4;await app.tick();s=await app.state(me);assert.equal(s.night.up,4);assert(s.night.opens==wheelTime(10));await assert.rejects(app.act(U[4],'spin'));
 c.t=wheelTime(10)+1000;await app.tick();await assert.rejects(app.act(U[1],'spin'),/Jake/);const r=await Promise.allSettled([app.act(U[4],'spin'),app.act(U[4],'spin')]);s=await app.state(me);assert.equal(s.spins.length,1);assert.equal(s.slices.length,12);assert.equal(s.owed.filter(o=>o.m==4&&!o.done).length,1);assert.equal(s.owed.find(o=>o.m==4&&!o.done).due,Date.UTC(2027,0,4,7,59));
 assert.equal(s.night.up,7);await assert.rejects(app.act(U[7],'spin'));c.t=s.night.opens+1e3;await app.tick();assert.equal((await app.state(me)).spins.length,1);c.t+=121e3;await app.tick();s=await app.state(me);assert.equal(s.spins.length,2);assert(s.spins[0].auto);assert(!s.owed.some(o=>o.spin&&!o.done));assert.equal(s.night.week,12);
 // late forfeits earn one extra spin each, once
 c.t=Date.UTC(2027,0,4,9);await app.tick();await app.tick();s=await app.state(me);assert.equal(s.owed.filter(o=>o.spin&&!o.done).length,2);
 const C=(await app.act(me,'links')).links;assert.equal(new Set(C.map(l=>l.code)).size,10);for(const l of C)assert.equal((await app.enter(' '+l.code.toLowerCase().slice(0,3)+'-'+l.code.slice(3),'a')).id,l.id);assert.equal((await app.enter('test-setup-code','a')).id,1);await assert.rejects(app.enter('','a'));for(let i=0;i<12;i++)await assert.rejects(app.enter('ZZZZZ'+i,'b'),/didn't work/);await assert.rejects(app.enter(C[0].code,'b'),/Too many/);assert.equal((await app.enter(C[0].code,'c')).id,1);c.t+=11*6e4;assert.equal((await app.enter(C[0].code,'b')).id,1);
 const nl=(await app.act(me,'newlink',{id:4})).links.find(l=>l.id==4);assert.equal(await app.auth(L[3].k),null);assert(await app.auth(nl.k));await assert.rejects(app.enter(C[3].code,'d'));assert.equal((await app.enter(nl.code,'d')).id,4);
 console.log('alerts',c.sent.map(x=>x[1].title));console.log('server ok');process.exit(0)}
