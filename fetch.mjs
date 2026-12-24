import fs from 'fs';
const B='https://lm-api-reads.fantasy.espn.com/apis/v3/games/fba/seasons/2027',LG=B+'/segments/0/leagues/1405450827';
const get=async(u,f)=>{for(let i=0;i<4;i++){try{const r=await fetch(u,{headers:{accept:'application/json',...(f?{'x-fantasy-filter':JSON.stringify(f)}:{})}});if(r.ok)return await r.json();console.log(r.status,u.slice(-80),(await r.text()).slice(0,200))}catch(e){console.log(String(e))}await new Promise(s=>setTimeout(s,2000*(i+1)))}return null};
const info=await get(LG+'?view=kona_player_info&scoringPeriodId=66',{players:{limit:450,sortPercOwned:{sortPriority:1,sortAsc:false},filterStatsForTopScoringPeriodIds:{value:1,additionalValue:['002027','102027','002026']}}});
console.log('players',info?.players?.length);
const ids=info.players.map(p=>p.id),out={};
for(const p of info.players){const q=p.player,st={};for(const s of q.stats||[])if(['002027','102027','002026'].includes(s.id))st[s.id]=[s.appliedAverage||0,s.stats?.['42']||0,s.stats?.['40']||0];out[p.id]={n:q.fullName,t:q.proTeamId,el:q.eligibleSlots,own:q.ownership?.percentOwned,inj:q.injuryStatus,on:p.onTeamId,st,g:{},h:{}}}
for(let i=0;i<ids.length;i+=40){const d=await get(LG+'?view=kona_playercard&scoringPeriodId=66',{players:{filterIds:{value:ids.slice(i,i+40)},filterStatsForTopScoringPeriodIds:{value:200,additionalValue:['002027']}}});
 let n=0;for(const p of d?.players||[])for(const s of p.player.stats||[])if(s.statSourceId===0&&s.scoringPeriodId>0&&s.statSplitTypeId===5&&(s.seasonId===2027||s.seasonId===2026)){out[p.id][s.seasonId===2027?'g':'h'][s.scoringPeriodId]=[Math.round(s.appliedTotal*10)/10,Math.round((s.stats?.['40']||0)*10)/10,s.proTeamId];n++}console.log(i,n)}
fs.writeFileSync('logs.json',JSON.stringify(out));
for(const[SB,F]of[[B,'pro.json'],[B.replace('2027','2026'),'pro26.json']]){const pro=await get(SB+'?view=proTeamSchedules_wl');fs.writeFileSync(F,JSON.stringify(pro.settings.proTeams.map(t=>({id:t.id,ab:t.abbrev,g:Object.fromEntries(Object.entries(t.proGamesByScoringPeriod||{}).filter(([,g])=>g?.length).map(([k,g])=>[k,[g[0].homeProTeamId,g[0].awayProTeamId,g[0].date]]))}))))}
const tx=[],seen=new Set();for(let p=1;p<=66;p++){const d=await get(LG+'?view=mTransactions2&scoringPeriodId='+p);for(const t of d?.transactions||[])if(t.status==='EXECUTED'&&/FREEAGENT|WAIVER|TRADE/.test(t.type)&&!seen.has(t.id)){seen.add(t.id);tx.push({p:t.scoringPeriodId,t:t.teamId,k:t.type,d:t.processDate||t.proposedDate,i:(t.items||[]).map(x=>[x.type,x.playerId,x.fromTeamId,x.toTeamId])})}}
fs.writeFileSync('tx.json',JSON.stringify(tx));console.log('tx',tx.length,JSON.stringify(tx.slice(-3)));
const line={};for(let p=1;p<=66;p++){const d=await get(LG+'?view=mRoster&scoringPeriodId='+p);if(!d)continue;line[p]=Object.fromEntries(d.teams.map(t=>[t.id,(t.roster?.entries||[]).map(e=>[e.playerId,e.lineupSlotId,e.playerPoolEntry?.player?.injuryStatus||'',e.acquisitionType||'',e.acquisitionDate||0])]))}
fs.writeFileSync('line.json',JSON.stringify(line));console.log('line',Object.keys(line).length);
const d=await get(LG+'?view=mTeam&view=mRoster&view=mMatchupScore&view=mLiveScoring&view=mStatus&view=mSettings');
// names and contact ids aren't needed for research, so they are left out
delete d.members;for(const t of d.teams||[]){delete t.owners;delete t.primaryOwner}
fs.writeFileSync('league.json',JSON.stringify(d));
fs.writeFileSync('inj.json',JSON.stringify(await get('https://site.api.espn.com/apis/site/v2/sports/basketball/nba/injuries')));
