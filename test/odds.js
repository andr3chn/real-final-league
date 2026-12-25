import fs from 'fs';import{slimLeague,slimPro,slimInjuries}from'../lib/espn.js';import{computeOdds,makeSim,rate,CFG,american,expectedDelay}from'../lib/odds.js';import{weekRange,NAMES}from'../lib/league.js';
const{L,P,I}=JSON.parse(fs.readFileSync(new URL('./real.json',import.meta.url)));
const inj=slimInjuries(I),pro=slimPro(P),lg=slimLeague(L,inj),now=Date.UTC(2026,11,23,12);
for(const t of lg.teams)console.log(t.name.padEnd(7),t.players.filter(p=>p.status!='OK').map(p=>`${p.n} ${p.status} ret${p.ret}+${expectedDelay(p)} r${rate(p).toFixed(0)}`).join('; '));
// level check: today's rosters played through past weeks, against real league averages
let R=[];for(const w of[4,5,6,7,8,9]){const s=makeSim({...lg,sp:0},pro,0);const[a,b]=weekRange(w);let x=0;for(let k=0;k<200;k++)for(let t=0;t<10;t++){const back=s.draw(t).map(v=>v<0?-1:lg.teams[t].players.length&&(Math.random()<.75?999:-1));for(let d=a;d<=b;d++)x+=s.day(t,d,back)/2000}
const g=lg.games.filter(g=>g[0]==w).flatMap(g=>[g[2],g[4]]),m=g.reduce((p,c)=>p+c)/10;R.push(m/x);console.log('wk',w,'model',x.toFixed(0),'real',m.toFixed(0),(m/x).toFixed(3))}
console.log('ratio',(R.reduce((a,b)=>a+b)/6).toFixed(3));
console.time('odds');const o=computeOdds(lg,pro,now);console.timeEnd('odds');
const f=(m)=>Object.entries(m).sort((a,b)=>b[1]-a[1]).map(([i,p])=>`${NAMES[i]} ${(p*100).toFixed(1)}% ${american(p)}`).join(', ');
console.log('proj10',o.proj[10],'\nproj11',o.proj[11],'\ngames11',o.games[11]);console.log('SPIN',f(o.spin));for(const w of[10,11])console.log(w,o.weeks[w].match.map(m=>`${NAMES[m.h]} v ${NAMES[m.a]} ${(m.p*100).toFixed(0)}% ${m.margin}`).join(' | '),'\nHIGH',f(o.weeks[w].high));console.log('CH',f(o.champ),'\nPO',f(o.playoffs));
