import fs from 'fs';
const L='https://lm-api-reads.fantasy.espn.com/apis/v3/games/fba/seasons/2027/segments/0/leagues/1405450827';
const get=async u=>(await fetch(u,{headers:{'user-agent':'Mozilla/5.0',accept:'application/json'}})).json();
const r=await get(L+'?view=mRoster&view=mTeam&view=mStatus'),out={at:new Date().toISOString(),sp:r.scoringPeriodId,teams:{},recent:[],tx:[]};
for(const t of r.teams){out.teams[t.id]=t.roster.entries.map(e=>[e.playerId,e.playerPoolEntry.player.fullName,e.acquisitionType,e.acquisitionDate,e.pendingTransactionIds]);for(const e of t.roster.entries)if(e.acquisitionDate>Date.now()-30*36e5||e.pendingTransactionIds)out.recent.push([t.id,e.playerPoolEntry.player.fullName,e.acquisitionType,new Date(e.acquisitionDate).toISOString(),e.pendingTransactionIds,e.playerPoolEntry.onTeamId])}
for(const p of[64,65,66,67]){const x=await get(`${L}?view=mTransactions2&scoringPeriodId=${p}`);for(const t of x.transactions||[])if(/TRADE/.test(t.type))out.tx.push([p,t.type,t.status,t.teamId,new Date(t.proposedDate).toISOString(),t.processDate&&new Date(t.processDate).toISOString(),t.id.slice(0,8),(t.relatedTransactionId||'').slice(0,8),(t.items||[]).map(i=>[i.type,i.playerId,i.fromTeamId,i.toTeamId])])}
fs.writeFileSync('now.json',JSON.stringify(out));
