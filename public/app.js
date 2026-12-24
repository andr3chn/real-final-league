{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),f=n=>Math.round(n).toLocaleString('en-US');
const calm=matchMedia('(prefers-reduced-motion: reduce)'),LA='America/Los_Angeles';
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1,standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
let S=null,skew=0,pct=0,all={},tab='home',cell=null,busyAct=0,key=new URLSearchParams(location.search).get('k')||'';
const now=()=>Date.now()+skew,nm=i=>S.names[i];
const laDay=(t,o)=>new Intl.DateTimeFormat('en-US',{timeZone:LA,...o}).format(t);
/* ---------- numbers from the league ---------- */
let G={},R={},spun={};
function crunch(){G={};R={};spun={};const L=S.league;if(!L)return;for(const [w,h,hs,a,as] of L.games){(G[w]??={})[h]={s:hs,o:a,os:as};G[w][a]={s:as,o:h,os:hs}}
for(const t of L.teams){let w=0,l=0,d=0,pf=0;for(let k=1;k<L.week;k++){const g=G[k]?.[t.id];if(!g)continue;pf+=g.s;g.s>g.os?w++:g.s<g.os?l++:d++}R[t.id]={...t,w,l,d,pf,rec:w+'-'+l+(d?'-'+d:'')}}
const pfTo=(i,b)=>{let x=0;for(let k=1;k<=b;k++)x+=G[k]?.[i]?.s||0;return x};
for(let a=1;a<=19;a+=2){const b=Math.min(a+1,19);if(b>=L.week)break;const sum=i=>{let x=0;for(let k=a;k<=b;k++)x+=G[k]?.[i]?.s||0;return x};const lo=L.teams.map(t=>t.id).sort((x,y)=>sum(x)-sum(y)||pfTo(x,b)-pfTo(y,b))[0];(spun[lo]??=[]).push(b>a?[a,b]:[a])}}
// once a two-week stretch is final, the loser is known until their wheel night is over
const tonight=()=>{const n=S.night;if(!n||!S.league||S.league.week<=n.week)return n?.up;return n.up||+(Object.entries(spun).find(([,b])=>b.some(x=>x.at(-1)==n.week))||[0])[0]||null};
const order=()=>Object.values(R).sort((a,b)=>b.w+b.d/2-a.w-a.d/2||b.pf-a.pf).map(t=>t.id);
const won=(i,w)=>{const g=G[w]?.[i];return !g?'none':g.s>g.os?'win':g.s<g.os?'loss':'tie'};
const amer=p=>{p=Math.min(.99,Math.max(.01,p));const v=p>=.5?-100*p/(1-p):100*(1-p)/p,a=Math.abs(v),s=a>=1000?50:a>=200?10:5;return(v>0?'+':'\u2212')+f(Math.max(100,Math.round(a/s)*s)).replace(',','')};
const chance=p=>p<.01?'<1%':p>.99?'>99%':Math.round(p*100)+'%',o=p=>pct?chance(p):amer(p);
const rank=m=>Object.entries(m||{}).sort((a,b)=>b[1]-a[1]);
/* ---------- screens ---------- */
const sq=(k,n,c)=>`<span class="sq" role="img" aria-label="${k} of ${n}">${Array.from({length:n},(_,i)=>`<i class="${i<k?c:''}"></i>`).join('')}</span>`;
const chev='<svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 2l6 6-6 6"/></svg>';
const row=(attr,h)=>`<button class="go" ${attr}><span>${h}</span>${chev}</button>`;
const open=()=>S.ideas.filter(i=>!i.on),mineToVote=()=>open().filter(i=>!i.mine&&!i.voted).length;
const word=p=>p>=.45?'Cooked':p>=.2?'Sweating':p>=.05?'Probably fine':'Safe';
let subbed=true,redate=0;const canPush='serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
const noLeague=()=>`<p class="owes">${S.me.admin?'ESPN is still keeping the league private.':'Waiting on ESPN for the scores.'}</p>${S.me.admin?'<p class="note">Set Make League Viewable to Public to Yes in Basic Settings, save, and enter your ESPN password when it asks. Scores show up here a minute later.</p>':''}`;
const oldNote=()=>{const L=S.league;if(!L||now()-L.at<9e5*(S.stale?1:6))return'';return`<p class="note">ESPN isn't answering. These scores are from ${new Date(L.at).toLocaleString('en-US',{weekday:'short',hour:'numeric',minute:'2-digit'})}.</p>`};
const V={
home:[()=>S.league?'Week '+S.league.week:'Real Final League',()=>{const L=S.league;let h='';
if(!L)h=noLeague();else{const g=G[L.week]||{},me=S.me.id,pj=S.odds?.proj?.[L.week]||{},m=g[me],wp={},seen=new Set([me,m?.o]);
for(const x of S.odds?.weeks?.[L.week]?.match||[]){wp[x.h]=x.p;wp[x.a]=1-x.p}
const nw=i=>nm(i)+(wp[i]!=null?`<small>${chance(wp[i])}</small>`:'');
if(m)h+=`<button class="mine" data-p="${m.o}" aria-label="Your matchup: ${nm(me)} ${m.s}, ${nm(m.o)} ${m.os}"><span><b>${nm(me)}</b><span class="x">${f(m.s)}</span><small>${pj[me]?'Heading for '+f(pj[me]):''}</small>${wp[me]!=null?`<small class="wp">${chance(wp[me])} to win</small>`:''}</span><span><b>${nm(m.o)}</b><span class="x">${f(m.os)}</span><small>${pj[m.o]?'Heading for '+f(pj[m.o]):''}</small>${wp[m.o]!=null?`<small class="wp">${chance(wp[m.o])} to win</small>`:''}</span></button>`;
for(const i of Object.keys(g).map(Number)){if(seen.has(i))continue;const q=g[i];seen.add(i).add(q.o);const A=q.s,B=q.os;h+=`<button class="game" data-p="${A>B?q.o:i}"><span class="${A>=B?'w':'l'}">${nw(i)}</span><span class="x ${A>=B?'w':'l'}">${f(A)}</span><span></span><span class="x ${B>=A?'w':'l'}">${f(B)}</span><span class="${B>=A?'w':'l'}">${nw(q.o)}</span></button>`}
h+=oldNote();const tn=tonight();if(tn)h+=`<h2>Who spins next?</h2><button class="risk" data-p="${tn}"><b>${nm(tn)}</b><span class="sq">${'<i class="o"></i>'.repeat(5)}<em>Cooked</em></span><span class="num g">Locked in</span></button>`;else if(S.odds?.spin)h+=`<h2>Who spins next?</h2>`+rank(S.odds.spin).slice(0,3).map(([i,p])=>`<button class="risk" data-p="${i}"><b>${nm(i)}</b><span class="sq">${Array.from({length:5},(_,k)=>`<i class="${k<Math.ceil(p*5)?'o':''}"></i>`).join('')}<em>${word(p)}</em></span><span class="num g">${chance(p)}</span></button>`).join('')}
h+='<div style="height:22px"></div>';const late=S.owed.filter(x=>x.late).length,v=mineToVote();
if(late)h+=row('data-t="forfeits"',`<span class="late">${late} late</span> forfeit${late>1?'s':''}`);
h+=row('data-t="forfeits" data-to="vote"',v?`${v} idea${v>1?'s':''} need${v>1?'':'s'} your vote`:'Suggest a forfeit');
if((!subbed||!S.me.alerts)&&(canPush||ios))h+=row('data-a="alerts"','Turn on wheel night alerts');
if(L&&L.week>1&&L.week<=20&&laDay(now(),{weekday:'short'}).match(/Mon|Tue/))h+=row(`data-week="${L.week-1}"`,`Share the Week ${L.week-1} results`);
if(S.me.admin)h+=row('data-a="links"','Invite the league');return h}],
forfeits:[()=>'Forfeits',()=>{const A=S.me.admin,owe=S.owed.filter(d=>!d.done),done=S.owed.filter(d=>d.done&&!d.spin),who=[...new Set(owe.map(d=>d.m))];
const say=m=>{const n=owe.filter(d=>d.m==m&&!d.spin).length,s=owe.filter(d=>d.m==m&&d.spin).length;return`<b>${nm(m)}</b> owes ${[n?['','one','two','three','four','five'][n]||n:'',s?(s>1?s+' spins':'a spin'):''].filter(Boolean).join(' and ')}.`};
const when=d=>d.spin?'on the next wheel night':d.late?`<span class="late">late</span> since ${laDay(d.due,{month:'short',day:'numeric'})}`:d.due?'due '+laDay(d.due,{weekday:'long',month:'short',day:'numeric'}):'no date yet';
const live=S.ideas.filter(i=>!i.on||S.slices.some(s=>s.body==i.t));
return`<p class="owes">${who.map(say).join(' ')||'Nobody owes anything.'}</p>${owe.map(d=>`<div class="debt"><strong>${esc(d.t)}</strong><span>${nm(d.m)}, ${when(d)}</span>${A&&!d.spin?`<button data-done="${d.id}">Mark done</button>`:''}${A&&!d.spin&&(!d.due||redate==d.id)?`<form class="date" data-due="${d.id}"><label for="d${d.id}">Due</label><input type="date" id="d${d.id}" required><button>Save</button></form>`:A&&!d.spin&&!d.late?`<button class="q" data-redate="${d.id}">Change date</button>`:''}${A&&d.spin?`<button data-drop="${d.id}">Cancel spin</button>`:''}</div>`).join('')}<div style="height:16px"></div>
${done.map(d=>`<div class="solid"><b>${esc(d.t)}</b><span>${nm(d.m)}</span>${A?`<button data-undo="${d.id}" aria-label="Undo ${esc(d.t)}">Undo</button>`:''}</div>`).join('')}
<h2 id="vote">Up for a vote</h2>${live.length?'':'<p class="note">Nothing yet. Four yes votes puts a forfeit on the wheel.</p>'}${live.map(d=>`<div class="idea"><p>${esc(d.t)}</p><div>${sq(Math.min(d.n,S.votesNeeded),S.votesNeeded,'k')}${d.on?'<b>On the wheel</b>':d.mine?'<span class="g">Yours</span>':d.voted?`<button class="q" data-unvote="${d.id}" aria-label="Take back your yes">You said yes</button>`:`<button data-yes="${d.id}">Vote yes</button>`}${A?`<button class="q" data-veto="${d.id}">Veto</button>`:''}</div></div>`).join('')}
<form id="sug"><label for="idea-text">Got a worse one?</label><input id="idea-text" maxlength="80" autocomplete="off" placeholder="Keep it legal"><button class="btn">Put it to a vote</button></form>`}],
odds:[()=>'Odds',()=>{const O=S.odds;if(!O||!S.league)return noLeague();const w=O.week,list=(k,m,n)=>{const r=rank(m);return`${(all[k]?r:r.slice(0,n)).map(q=>`<button class="odd" data-p="${q[0]}"><span>${nm(q[0])}</span><span class="x">${o(q[1])}</span></button>`).join('')}${r.length>n&&!all[k]?`<button class="more" data-all="${k}">Show all ${r.length}</button>`:''}`};
const match=k=>O.weeks[k].match.map(m=>{const[a,b,p]=m.p>=.5?[m.h,m.a,m.p]:[m.a,m.h,1-m.p];return`<div class="vs"><span class="f">${nm(a)}</span><span class="x">${o(p)}</span><span class="x d">${o(1-p)}</span><span class="d">${nm(b)}</span></div>`}).join('');
const yn=(q,p)=>`<h2>${q}</h2><div class="odd"><span>Yes</span><span class="x">${o(p)}</span></div><div class="odd"><span>No</span><span class="x">${o(1-p)}</span></div>`;
const rep=rank(O.spin).filter(([i])=>spun[i]).reduce((a,q)=>a+q[1],0),pov=S.slices.filter(s=>/\bpov\b/i.test(s.body)).length/(S.slices.length||1);
const ups=Object.entries(S.lines).filter(([k])=>k<S.league.week).flatMap(([k,ms])=>ms.map(m=>{const g=G[k]?.[m.h];if(!g||g.s==g.os)return;const p=g.s>g.os?m.p:1-m.p;return p<.42&&[k,g.s>g.os?m.h:m.a,g.s>g.os?m.a:m.h,p]})).filter(Boolean).sort((a,b)=>a[3]-b[3]).slice(0,5);
return`<div class="sw" role="group" aria-label="Show as"><button data-pct="0" aria-pressed="${!pct}">Odds</button><button data-pct="1" aria-pressed="${!!pct}">Chance</button></div>
<p class="note">Counts injuries, who gains or loses from them, games left and how often each team makes pickups. Updated ${new Date(O.at).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}.</p>
${O.spin?`<h2>Who spins next?</h2>${list('s',O.spin,4)}`:''}${O.weeks[w]?`<h2>Who wins this week?</h2>${match(w)}`:''}${O.weeks[w+1]?`<h2>Who wins next week?</h2>${match(w+1)}<h2>Who scores the most next week?</h2>${list('h',O.weeks[w+1].high,4)}`:''}
${O.champ?`<h2>Who wins it all?</h2>${list('c',O.champ,4)}<h2>Who makes the playoffs?</h2>${list('p',O.playoffs,5)}`:''}
${O.spin?yn('Does a repeat offender spin next?',rep):''}${pov>0&&pov<1?yn('Does the wheel land on a POV?',pov):''}
${ups.length?`<h2>Biggest upsets</h2>${ups.map(u=>`<div class="odd"><span><b>${nm(u[1])}</b> over ${nm(u[2])}, Week ${u[0]}</span><span class="x">${o(u[3])}</span></div>`).join('')}`:''}`}],
history:[()=>'The season so far',()=>{const L=S.league;if(!L)return noLeague();const W=Math.min(L.week-1,19),ord=order(),flat=L.games.filter(g=>g[0]<=W),one=flat.flatMap(([w,h,hs,a,as])=>[[w,h,hs,a,as],[w,a,as,h,hs]]);if(!one.length)return'<p class="note">Nothing final yet.</p>';
const lo=one.reduce((a,b)=>b[2]<a[2]?b:a),hi=one.reduce((a,b)=>b[2]>a[2]?b:a),cl=one.filter(g=>g[2]>g[4]).reduce((a,b)=>b[2]-b[4]<a[2]-a[4]?b:a),bl=one.reduce((a,b)=>b[2]-b[4]>a[2]-a[4]?b:a),nx=one.filter(g=>g[0]==lo[0]&&g[1]!=lo[1]).reduce((a,b)=>b[2]<a[2]?b:a),pt=cl[2]-cl[4];
cell??=[hi[1],hi[0]];const[n,w]=cell,q=G[w][n],r=won(n,w),sp=(spun[n]||[]).find(b=>b.includes(w));
const rec=(t,x,p)=>`<div class="rec"><b>${t}</b><span class="x">${x}</span><p>${p}</p></div>`;
return`<div class="book" tabindex="0" aria-label="Records">${rec('Lowest week',f(lo[2]),`${nm(lo[1])}, Week ${lo[0]}. The next worst that week had ${f(nx[2])}.`)}${rec('Highest week',f(hi[2]),`${nm(hi[1])}, Week ${hi[0]}. ${nm(hi[3])} was on the other end of it.`)}${rec('Closest game',pt+(pt==1?' point':' points'),`${nm(cl[1])} ${f(cl[2])}, ${nm(cl[3])} ${f(cl[4])}. ${cl[2]<1000?'Nobody deserved to win that.':'One free throw.'}`)}${rec('Biggest beating',f(bl[2]-bl[4]),`${nm(bl[1])} over ${nm(bl[3])}, Week ${bl[0]}.${bl[0]==hi[0]&&bl[1]==hi[1]?` Same game. Sorry, ${nm(bl[3])}.`:''}`)}</div>
<div class="grid" style="margin-top:26px;grid-template-columns:62px repeat(${W},minmax(0,1fr)) 50px"><span></span>${Array.from({length:W},(_,i)=>`<span class="h num">${i+1}</span>`).join('')}<span></span>
${ord.map(m=>`<button class="n ${m==S.me.id?'me':''}" data-p="${m}">${nm(m)}</button>${Array.from({length:W},(_,i)=>`<button class="cell ${won(m,i+1)} ${(spun[m]||[]).some(b=>b.includes(i+1))?'spun':''} ${m==n&&i+1==w?'on':''}" data-c="${m},${i+1}" aria-label="${nm(m)} Week ${i+1}, ${f(G[i+1]?.[m]?.s||0)}, ${won(m,i+1)}"><i></i></button>`).join('')}<span class="r">${R[m].rec}</span>`).join('')}</div>
<div class="key"><span><i class="a"></i>Win</span><span><i></i>Loss</span><span><i class="s"></i>Had to spin</span></div>
<p class="tell" aria-live="polite"><b>Week ${w}.</b> ${nm(n)} ${f(q.s)}, ${nm(q.o)} ${f(q.os)}.${sp?` Lowest over ${sp.length>1?'Weeks '+sp.join(' and '):'Week '+sp[0]}, so ${nm(n)} spun.`:r=='tie'?' An actual tie.':''}</p>${row(`data-week="${W}"`,`Share the Week ${W} results`)}`}]};
const icons={home:'<path class="f" d="M3 6h8v12H3z"/><path d="M13 6h8v12h-8z"/>',forfeits:'<path class="f" d="M5 3h14v18l-3.5-2.4L12 21l-3.5-2.4L5 21z"/>',odds:'<path class="f" d="M4 20V11h4v9zM10 20V4h4v16zM16 20v-6h4v6z"/>',history:'<path class="f" d="M3 3h5v5H3zM10 10h5v5h-5zM16.5 16.5H21V21h-4.500zM3 10h5v5H3z"/><path d="M10 3h5v5h-5z"/>'};
const lab={home:'Home',forfeits:'Forfeits',odds:'Odds',history:'History'};let lastHtml='',lastNav='';
function draw(keep){if(!S)return;const h=V[tab][1](),B=$('body'),typed=$('idea-text')?.value,foc=document.activeElement?.id=='idea-text';$('ttl').textContent=V[tab][0]();
if(h!==lastHtml||!keep){const y=B.scrollTop,bx=document.querySelector('.book')?.scrollLeft;B.innerHTML=h;lastHtml=h;B.scrollTop=keep?y:0;if(keep&&bx&&document.querySelector('.book'))document.querySelector('.book').scrollLeft=bx;if(keep&&typed&&$('idea-text')){$('idea-text').value=typed;if(foc)$('idea-text').focus({preventScroll:true})}}
const N=Object.keys(V).map(k=>`<button data-t="${k}" ${k==tab?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${icons[k]}</svg>${lab[k]}</button>`).join('');if(N!==lastNav){$('nav').innerHTML=N;lastNav=N}}
const X='<button class="cl" aria-label="Close"><svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M3 3l14 14M17 3L3 17"/></svg></button>';
const dlg=h=>{if($('dlg').contains($('toast'))){$('toast').hidden=true;app.append($('toast'))}$('dlg').innerHTML=`<div class="per">${h}</div>`;if(!$('dlg').open)$('dlg').showModal()};
function person(n){const r=R[n];if(!r)return;const L=S.league,W=L.week-1,sc=Array.from({length:W},(_,i)=>G[i+1]?.[n]?.s||0),m=Math.max(...sc,1),owe=S.owed.filter(d=>d.m==n&&!d.done),list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1),pos=order().indexOf(+n),th=['1st','2nd','3rd','4th','5th','6th','7th','8th','9th','10th'][pos],gm=S.odds?.games||{},out=r.out.filter(p=>p.s=='OUT').map(p=>p.n),gtd=r.out.filter(p=>p.s!='OUT').map(p=>p.n),bl=(spun[n]||[]).map(b=>b.join(' and '));
dlg(`<header><h2 class="x">${nm(n)}</h2>${X}</header><p class="g">${esc(r.team)}</p><p class="lead"><b>${r.rec}</b>, ${th} with ${f(r.pf)} points. ${bl.length?`Spun ${bl.length==1?'once, for Weeks '+bl[0]:bl.length+' times'}.`:'Never had to spin.'}${owe.length?` Still owes ${esc(list(owe.map(d=>(d.spin?'an ':'the ')+d.t.toLowerCase())))}.`:''}</p>
${gm[L.week]?`<p style="margin-top:12px">${gm[L.week][n]} player games left this week${gm[L.week+1]?`, ${gm[L.week+1][n]} next week`:''}.</p>`:''}${out.length?`<p style="margin-top:12px"><b>Out:</b> ${esc(list(out))}.</p>`:''}${gtd.length?`<p style="margin-top:4px"><b>Questionable:</b> ${esc(list(gtd))}.</p>`:''}
<div class="bars" style="grid-template-columns:repeat(${W},1fr)" role="img" aria-label="Weekly scores ${sc.join(', ')}">${sc.map((v,i)=>`<div class="${won(n,i+1)}"><i style="height:${Math.round(v/m*92)}px"></i>${W<11?`<span class="num">${v}</span>`:''}</div>`).join('')}</div>`)}
/* ---------- sheet ---------- */
const app=$('app'),sheet=$('sheet');let W=0,H=0,snap='mid',y=0,ty=0,mode='idle',list=null;
const at=s=>s=='full'?54:s=='mid'?Math.round(Math.min(H*.35,310)):H-62-58;
const prog=()=>Math.min(1,Math.max(0,(y-at('mid'))/(at('down')-at('mid'))));
function go(s){snap=s;ty=at(s);if(calm.matches)y=ty;wake()}
let dg=null;$('grab').addEventListener('pointerdown',e=>{dg={y0:e.clientY,s:y,t:e.timeStamp,l:e.clientY,v:0};$('grab').setPointerCapture(e.pointerId)});
$('grab').addEventListener('pointermove',e=>{if(!dg)return;dg.v=.7*dg.v+.3*(e.clientY-dg.l)/Math.max(1,e.timeStamp-dg.t);dg.l=e.clientY;dg.t=e.timeStamp;y=ty=Math.min(at('down'),Math.max(at('full'),dg.s+e.clientY-dg.y0));wake()});
const end=e=>{if(!dg)return;const mv=Math.abs(e.clientY-dg.y0),v=dg.v;dg=null;const o=['full','mid','down'];if(mv<6){go(snap=='mid'?'down':'mid');return}let b=o.reduce((a,s)=>Math.abs(at(s)-(y+v*160))<Math.abs(at(a)-(y+v*160))?s:a);go(b)};
$('grab').addEventListener('pointerup',end);$('grab').addEventListener('pointercancel',end);
$('body').addEventListener('scroll',()=>{if(snap=='mid'&&$('body').scrollTop>24)go('full')},{passive:true});
let pull=null;$('body').addEventListener('touchstart',e=>{pull=$('body').scrollTop<=0?e.touches[0].clientY:null},{passive:true});
$('body').addEventListener('touchend',e=>{if(pull!==null&&e.changedTouches[0].clientY-pull>70)go(snap=='full'?'mid':'down')},{passive:true});
/* ---------- wheel ---------- */
let NS=12,ST=Math.PI*2/NS;const T=window.THREE;let R3=null,mat,rig,sc,cam,wheel,flap,lamp,amb,wall,rot=0,tilt=0,zoom=0,dark=0,flapA=0,anim=null;
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
function labels(px,bg){const c=document.createElement('canvas');c.width=c.height=px;const g=c.getContext('2d'),m=px/2;g.translate(m,m);
list.forEach((s,i)=>{g.save();g.rotate(i*ST);if(bg){g.beginPath();g.moveTo(0,0);g.arc(0,0,m*.98,-Math.PI/2-ST/2,-Math.PI/2+ST/2);g.closePath();g.fillStyle=list.length%2&&i==list.length-1&&i?'#cf6229':i%2?'#c2541f':'#dd7135';g.fill();g.strokeStyle='#16110d';g.lineWidth=px*.007;g.stroke()}
const L=s.label.split('|');g.fillStyle='#130e0a';g.textAlign='center';g.textBaseline='alphabetic';let r=.90;L.forEach(t=>{let z=.082;for(;;){g.font=`800 ${px/2*z*1.32}px "Sofia Sans Extra Condensed","Arial Narrow",sans-serif`;const room=2*Math.tan(ST/2)*(r-z*1.05)*m*.86;if(g.measureText(t).width<=room||z<.04)break;z-=.003}r-=z*.98;g.fillText(t,0,-r*m);r-=z*.16});g.restore()});return c}
function pebble(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#777';g.fillRect(0,0,512,512);const n=30,d=512/n;for(let i=0;i<n;i++)for(let j=0;j<n*1.155;j++){const x=(i+(j%2)/2)*d+(Math.random()-.5)*2.4,y=j*d*.866+(Math.random()-.5)*2.4,r=d*(.36+Math.random()*.07);for(const ox of[0,512,-512]){const q=g.createRadialGradient(x+ox,y,0,x+ox,y,r);q.addColorStop(0,'#fff');q.addColorStop(.6,'#ddd');q.addColorStop(1,'rgba(119,119,119,0)');g.fillStyle=q;g.beginPath();g.arc(x+ox,y,r,0,7);g.fill()}}return c}
function build(){R3=new T.WebGLRenderer({canvas:$('gl'),antialias:true,alpha:true});R3.setPixelRatio(Math.min(devicePixelRatio||1,2));R3.shadowMap.enabled=true;R3.shadowMap.type=T.PCFSoftShadowMap;R3.toneMapping=T.ACESFilmicToneMapping;R3.toneMappingExposure=1.12;
sc=new T.Scene();cam=new T.PerspectiveCamera(24,1,.1,60);cam.position.z=12;
const es=new T.Scene();es.background=new T.Color(.32,.34,.36);const box=(x,y,z,w,h,i)=>{const b=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));b.position.set(x,y,z);b.lookAt(0,0,0);es.add(b)};box(-3,5,4,5,2,7);box(5,1,3,1.4,5,4);box(0,-5,3,6,1,1.5);const pm=new T.PMREMGenerator(R3);sc.environment=pm.fromScene(es,.03).texture;
amb=new T.HemisphereLight(0xffffff,0xb8c0c6,.5);sc.add(amb);lamp=new T.SpotLight(0xfff4e8,260,40,.42,.7,2);lamp.position.set(-3.2,5.4,8.5);lamp.castShadow=true;lamp.shadow.mapSize.set(1024,1024);lamp.shadow.bias=-.0006;lamp.shadow.radius=7;lamp.shadow.camera.near=4;lamp.shadow.camera.far=22;sc.add(lamp,lamp.target);
wall=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:.26}));wall.position.z=-.95;wall.receiveShadow=true;sc.add(wall);
wheel=new T.Group();rig=new T.Group();rig.add(wheel);sc.add(rig);wheel.rig=rig;
const bt=new T.CanvasTexture(pebble());bt.wrapS=bt.wrapT=T.RepeatWrapping;bt.repeat.set(1.9,1.9);bt.anisotropy=8;
const lea=c=>new T.MeshStandardMaterial({color:c,roughness:.58,metalness:0,bumpMap:bt,bumpScale:2.2,envMapIntensity:.55}),m1=lea(0xd9601f),m2=lea(0xb94712);
const rubber=new T.MeshStandardMaterial({color:0x15120f,roughness:.62,envMapIntensity:.5}),steel=new T.MeshStandardMaterial({color:0xe6e8ea,roughness:.2,metalness:1,envMapIntensity:1.25});
mat={m1,m2,rubber,steel,lea};
flap=new T.Group();const fs=new T.Shape();fs.moveTo(-.05,.02);fs.quadraticCurveTo(-.05,.07,0,.07);fs.quadraticCurveTo(.05,.07,.05,.02);fs.lineTo(.013,-.2);fs.quadraticCurveTo(0,-.222,-.013,-.2);fs.closePath();const fg=new T.ExtrudeGeometry(fs,{depth:.03,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:3});const fm=new T.Mesh(fg,new T.MeshStandardMaterial({color:0xf4f4f2,roughness:.45}));fm.position.z=.1;fm.castShadow=true;const pin=new T.Mesh(new T.CylinderGeometry(.022,.022,.09,24),steel);pin.rotation.x=Math.PI/2;pin.position.z=.13;flap.add(fm,pin);flap.position.set(0,1.125,0);rig.add(flap);
$('gl').addEventListener('webglcontextlost',e=>e.preventDefault())}
function fill(){NS=list.length||1;ST=Math.PI*2/NS;if(flat){const o=flat;flat=labels(1024,true);flat.style.cssText=o.style.cssText;o.replaceWith(flat);return}if(!R3)return;const{m1,m2,rubber,steel}=mat;mat.m3??=mat.lea(0xc85418);wheel.traverse(m=>{if(m.geometry){m.geometry.dispose();m.material.map?.dispose()}});wheel.clear();
const disc=new T.Mesh(new T.CylinderGeometry(1.0,1.0,.14,96),rubber);disc.rotation.x=Math.PI/2;disc.position.z=-.07;disc.castShadow=true;wheel.add(disc);
const gap=.0125;for(let i=0;i<NS;i++){const c=Math.PI/2-i*ST,s=new T.Shape(),r0=.2,r1=.955,h=ST/2;const p=(r,a)=>[Math.cos(a)*r,Math.sin(a)*r];const a0=c-h+gap/r1,a1=c+h-gap/r1,b0=c-h+gap/r0,b1=c+h-gap/r0;s.moveTo(...p(r0,b0));s.lineTo(...p(r1,a0));s.absarc(0,0,r1,a0,a1,false);s.lineTo(...p(r0,b1));s.absarc(0,0,r0,b1,b0,true);
const g=new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelThickness:.022,bevelSize:.011,bevelOffset:-.011,bevelSegments:4,curveSegments:14});const q=new T.Mesh(g,NS%2&&i==NS-1&&NS>1?mat.m3:i%2?m2:m1);q.receiveShadow=true;wheel.add(q)}
const lt=new T.CanvasTexture(labels(2048));lt.colorSpace=T.SRGBColorSpace;lt.anisotropy=R3.capabilities.getMaxAnisotropy();const lb=new T.Mesh(new T.CircleGeometry(1,96),new T.MeshStandardMaterial({map:lt,transparent:true,roughness:.7,envMapIntensity:.4,polygonOffset:true,polygonOffsetFactor:-2}));lb.position.z=.0535;lb.receiveShadow=true;wheel.add(lb);
const rim=new T.Mesh(new T.TorusGeometry(1.0,.034,20,128),steel);rim.castShadow=true;wheel.add(rim);
for(let i=0;i<NS;i++){const a=Math.PI/2+ST/2+i*ST,g=new T.Group(),b=new T.Mesh(new T.CylinderGeometry(.0135,.0135,.13,16),steel),k=new T.Mesh(new T.SphereGeometry(.021,18,14),steel);b.rotation.x=Math.PI/2;b.position.z=.09;k.position.z=.16;b.castShadow=k.castShadow=true;g.add(b,k);g.position.set(Math.cos(a)*.945,Math.sin(a)*.945,0);wheel.add(g)}
const hub=new T.Mesh(new T.CylinderGeometry(.165,.195,.1,64),rubber);hub.rotation.x=Math.PI/2;hub.position.z=.06;hub.castShadow=true;wheel.add(hub);const cap=new T.Mesh(new T.TorusGeometry(.165,.012,14,64),steel);cap.position.z=.108;wheel.add(cap);const vr=new T.Mesh(new T.TorusGeometry(.024,.0075,12,32),steel);vr.position.z=.112;wheel.add(vr);
}
let flat=null;function buildFlat(){R3=null;list??=[{label:'',body:''}];$('gl').hidden=true;flat=labels(1024,true);flat.style.cssText='position:absolute;border-radius:50%;';app.insertBefore(flat,app.firstChild)}
function place(){const p=ease(prog()),r0=W*.565,t0=Math.min(150,H*.2),b0=H-230,r1=Math.min(W*.445,(b0-t0)/2.3),z=ease(zoom);let r=lerp(r0,r1,p),cx=W/2,cy=lerp(96+r0*1.16,t0+(b0-t0-2.2*r1)/2+1.2*r1,p);const zr=Math.min(W*.92,H*.46),tp=$('top').offsetHeight;r=lerp(r,zr,z);cy=lerp(cy,Math.max(tp,H*.18)+16+zr*1.2,z);return{r,cx,cy,p}}
function render(){const{r,cx,cy,p}=place();if(R3){const u=2*12*Math.tan(12*Math.PI/180)/H,g=wheel.rig;g.scale.setScalar(r*u);g.position.set((cx-W/2)*u,(H/2-cy)*u,0);g.rotation.x=lerp(-.36,-.05,p)*(1-zoom);g.rotation.y=lerp(-.10,.0,p);wheel.rotation.z=rot;flap.rotation.z=flapA;lamp.target.position.copy(g.position);
amb.intensity=lerp(.5,.06,dark);sc.environment&&wheel.traverse(m=>{if(m.material&&m.material.envMapIntensity!==undefined){const u=m.material.userData;u.e0??=m.material.envMapIntensity;m.material.envMapIntensity=u.e0*lerp(1,.45,dark)}});lamp.intensity=lerp(230,330,dark);lamp.angle=lerp(.42,.25,dark);wall.material.opacity=lerp(.26,.5,dark);wall.position.z=-.3*r*u;R3.render(sc,cam)}
else if(flat){if(!flat.pin){flat.pin=document.getElementById('pin')||document.createElement('div');flat.pin.id='pin';flat.after(flat.pin)}flat.pin.style.cssText=`position:absolute;left:${cx-13}px;top:${cy-r-20}px;border:13px solid transparent;border-top:38px solid #f4f4f2;border-bottom:0;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))`;flat.style.width=flat.style.height=r*2+'px';flat.style.left=cx-r+'px';flat.style.top=cy-r+'px';flat.style.transform=`rotate(${-rot}rad)`}}
/* ---------- frame loop: runs only while something moves ---------- */
let on=0,last=0;function wake(){if(!on){on=1;last=performance.now();requestAnimationFrame(tick)}}
function tick(now){const dt=Math.min(.05,(now-last)/1e3);last=now;let busy=false;
if(!dg){const d=ty-y;if(Math.abs(d)>.4){y+=d*(1-Math.exp(-dt*11));busy=true}else y=ty}else busy=true;
sheet.style.transform=`translateY(${y}px)`;sheet.style.height=H-62-Math.min(y,at('mid'))+'px';
const td=mode=='idle'?0:1;if(Math.abs(td-dark)>.004){dark+=(td-dark)*(1-Math.exp(-dt*5));busy=true}else dark=td;
const tz=mode=='result'&&!anim?1:0;if(tz!=zoom){zoom=calm.matches?tz:Math.min(1,Math.max(0,zoom+Math.sign(tz-zoom)*dt/.9));busy=true}
if(anim){const t=Math.min(1,Math.max(0,now-anim.t0)/anim.ms),k=1-(1-t)**3.4,pr=rot;rot=anim.a+(anim.b-anim.a)*k;const v=Math.abs(rot-pr)/Math.max(dt,.001);
let ph=(((-rot/ST+.5)%1)+1)%1;const push=ph<.34?ph/.34:0;const want=Math.min(1,.35+v*.12)*.5*push;flapA+=(want-flapA)*(want>flapA?.75:.32);busy=true;if(t>=1)anim=null}
else if(Math.abs(flapA)>.002){flapA*=.78;busy=true}else flapA=0;
const p=prog();$('homeover').style.opacity=Math.max(0,1-p*2.4-Math.max(0,(at('mid')-y)/90));$('homeover').style.pointerEvents=p>.3?'none':'';$('homeover').inert=p>.3;const vis=Math.max(0,(p-.72)/.28);$('top').style.opacity=vis;$('acts').style.opacity=vis;$('acts').inert=vis<.5;$('body').inert=snap=='down';
render();if(busy)requestAnimationFrame(tick);else on=0}
const same=(a,b)=>a&&a.length==b.length&&a.every((x,i)=>x.id==b[i].id);
function setSlices(l){if(!l?.length||same(list,l))return;list=l;fill();wake()}
/* ---------- wheel night, in step with the server ---------- */
let show=null,sig='',gone=JSON.parse((()=>{try{return localStorage.getItem('gone')||'[]'}catch{return'[]'}})()),pulled='';
const dismiss=id=>{gone=[...gone,id].slice(-20);try{localStorage.setItem('gone',JSON.stringify(gone))}catch{}};
const left=t=>{const s=Math.max(0,t-now())/1e3,d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60;return d?`${d}d ${h}h ${m}m`:h?`${h}h ${m}m ${Math.floor(s%60)}s`:m?`${m}m ${String(Math.floor(s%60)).padStart(2,'0')}s`:`${Math.floor(s)}s`};
const nightText=t=>laDay(t,{weekday:'long'})+' '+laDay(t,{hour:'numeric'})+' PT';
function scene(){ // what the wheel should be doing right now
if(show)return show;const t=now(),l=S.spins[0],n=S.night;
if(l&&t<l.at+S.spinMs)return{m:'spinning',s:l};
if(l&&t<l.at+S.spinMs+24e3)return{m:'result',s:l};
if(n?.up&&t>=n.opens)return{m:'ready',up:n.up,n};
if(l&&!n?.up&&t<l.at+36e5&&!gone.includes(l.id))return{m:'result',s:l,end:1};
return{m:'idle'}}
function apply(){if(!S)return;const c=scene(),id=c.m+(c.s?.id||'')+(c.up||'')+(c.s?.at||'');
if(id!==sig){sig=id;if(c.m=='spinning'||c.m=='result')setSlices(c.s.slices);else setSlices(S.slices);
if(c.m=='spinning'){const b=c.s.k*ST+c.s.j*ST,r0=((rot%(2*Math.PI))+2*Math.PI)%(2*Math.PI),el=Math.max(0,now()-c.s.at);rot=r0;const to=b-Math.PI*2*Math.ceil((b-r0+Math.PI*14)/(Math.PI*2));anim={a:r0,b:to,t0:performance.now()-el+Math.max(0,c.s.at-now()),ms:calm.matches?10:S.spinMs}}
if(c.m=='result'&&!anim)rot=c.s.k*ST+c.s.j*ST;
mode=c.m;app.classList.toggle('dark',mode!='idle');
if(c.m!='idle'&&!show){const p=c.m=='ready'?'n'+c.n.week+c.n.pos:'s'+c.s.id;if(pulled!=p&&(c.m!='result'||!c.end)){pulled=p;if($('dlg').open)$('dlg').close();go('down')}}
wake()}
paint(c)}
function put(el,h){if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h}}
function paint(c){const T=$('top'),A=$('acts'),n=S.night,l=S.spins[0];A.className='over'+(c.m=='result'?' end':'');
if(c.m=='idle'){const up=n?.up,when=n?(up?n.opens:n.starts):0;put(T,n?`<div class="x big count num" id="ck"></div><p>until ${up?`${nm(n.up)} spins`:`wheel night, ${nightText(when)}`}</p>`:`<div class="x big won">That's a season</div>`);if($('ck')){const v=left(when);if($('ck').textContent!==v)$('ck').textContent=v}
put(A,`${S.me.admin&&!(up&&when-now()<9e5)?'<button class="btn" data-m="practice">Practice spin</button>':''}${l?`<button class="txt" data-m="replay">Watch ${nm(l.m)}'s spin again</button>`:''}`)}
else if(c.m=='ready'){const mine=c.up==S.me.id||c.demo;put(T,`<div class="x big">${nm(c.up)}</div>${c.demo?'<p>Practice, nothing counts</p>':c.n?.extra?'<p>Extra spin for being late</p>':''}`);put(A,mine?`<button class="btn" data-m="${c.demo?'demo':'spin'}">Spin the wheel</button>${c.demo?'<button class="txt" data-m="stop">Never mind</button>':''}`:`<p class="wait">Waiting on ${nm(c.up)}. It spins itself at ${new Date(c.n.opens+(c.n.pos?12e4:3e5)).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}.</p>`)}
else if(c.m=='spinning'){put(T,`<div class="x big">${nm(c.s.m)}</div>`);put(A,'')}
else{const b=esc(c.s.body).replace('Teague Time','Teague&nbsp;Time').replace('Mickey Mouse','Mickey&nbsp;Mouse');put(T,`<p style="margin:0 0 4px">${nm(c.s.m)} got</p><div class="x big won ${c.s.body.length>38?'long':''}">${b}</div>`);put(A,`<p style="margin:0;font-size:19px;font-weight:800">${c.s.demo?'Practice, nothing counts':'Due '+laDay(c.s.due,{weekday:'long',month:'short',day:'numeric'})}</p>${c.s.demo?'':'<button class="btn" data-m="card">Share it</button>'}${show||c.end?`<button class="${c.s.demo?'btn':'txt'}" data-m="stop">Done</button>`:''}`)}
const H=$('hint');let h='';if(c.m!='idle')h=c.m=='ready'?`<b>${nm(c.up)}</b> is up.<br>The wheel is live`:'<b>The wheel is live</b>';else if(n?.up)h=`<b>${nm(n.up)}</b> is spinning<br>in ${left(n.opens)}`;else if(n){const d=Math.ceil((n.starts-now())/864e5),r=S.odds?.block?.at(-1)==n.week&&rank(S.odds.spin)[0];h=(tonight()?`<b>${nm(tonight())}</b> is spinning`:r?`<b>${nm(r[0])}</b>'s favored to spin`:'<b>Wheel night</b>')+`<br>${d>1?`in ${d} days`:'tonight'}`}put(H,h);H.setAttribute('aria-label',H.textContent+'. See the wheel')}
function local(sp){show={m:'spinning',s:sp};apply();setTimeout(()=>{if(show?.s===sp){show={m:'result',s:sp};apply()}},(calm.matches?50:S.spinMs)+650)}
const pick=n=>{const b=new Uint32Array(1);crypto.getRandomValues(b);return b[0]%n};
/* ---------- talking to the server ---------- */
async function api(what,body){const r=await fetch('/api?do='+what,{method:body?'POST':'GET',headers:{...(body?{'content-type':'application/json'}:{}),...(key?{'x-k':key}:{})},body:body?JSON.stringify(body):undefined,cache:'no-store'});const j=await r.json().catch(()=>({error:'No answer. Try again.'}));if(!r.ok)throw Object.assign(new Error(j.error),{status:r.status});return j}
function take(j){skew=j.now-Date.now();S=j;crunch();draw(1);apply()}
let pt,polling=0,fails=0;async function poll(){clearTimeout(pt);if(document.hidden)return;if(polling)return;polling=1;try{const j=await api('state');if(!busyAct)take(j);fails=0;if($('gate').dataset.w!='hi')leaveGate()}catch(e){fails++;if(e.status==401){gate(e.message);polling=0;return}if(!S)gate(e.message=='database'?'database':'down')}polling=0;
const n=S?.night,hot=S&&(show?0:(n?.up&&n.opens-now()<6e4)||(S.spins[0]&&now()-S.spins[0].at<9e4)||(n&&Math.abs(n.starts-now())<6e4));pt=setTimeout(poll,hot?1500:fails?Math.min(6e4,4e3*fails):S?.league?6e4:15e3)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)poll()});
async function act(what,body,ok){busyAct++;try{const j=await api(what,body||{});busyAct--;take(j);ok&&ok();clearTimeout(pt);pt=setTimeout(poll,2000);return j}catch(e){busyAct--;toast(e.status<500?e.message:"That didn't go through. Try again.");poll()}}
let guide=ios&&!standalone;
const SH='<svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 16V3M8.500 7L13 2.500 17.500 7M8 11H5v12h16V11h-3"/></svg>',PL='<svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="20" height="20" rx="5"/><path d="M13 8.500v9M8.500 13h9"/></svg>',IC='<img src="/icon-192.png" width="26" height="26" alt="" style="border-radius:6px">';
// Safari hides Share in a different place in each version: behind the three lines (27), three dots (26) or in the bottom bar (18 and older)
const LN='<svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h18M4 13h18M4 19h11"/></svg>',DT='<svg width="26" height="26" viewBox="0 0 26 26" fill="currentColor" aria-hidden="true"><circle cx="5" cy="13" r="2.300"/><circle cx="13" cy="13" r="2.300"/><circle cx="21" cy="13" r="2.300"/></svg>';
function steps(){const u=navigator.userAgent,v=/CriOS|FxiOS|EdgiOS/.test(u)?0:+(u.match(/Version\/(\d+)/)||[0,27])[1],li=(i,t)=>`<li>${i}<span>${t}</span></li>`,add=li(PL,'Tap <b>Add to Home Screen</b>, then <b>Add</b>.');
if(v>=27)return li(LN,'Tap the <b>three lines</b> beside the address.')+li(SH,'Tap <b>Share</b>, then <b>View More</b>.')+add;if(v==26)return li(DT,'Tap the <b>three dots</b> beside the address.')+li(SH,'Tap <b>Share</b>, then <b>View More</b>.')+add;return li(SH,'Tap <b>Share</b>.')+add}
function gate(why){const g=$('gate');g.hidden=false;const w=why+guide;if(g.dataset.w===w)return;g.dataset.w=w;
if(why=='link'&&guide){g.innerHTML=`<h1 class="x">Put it on your Home Screen</h1><ol>${steps()}<li>${IC}<span>Open it from there and type your code.</span></li></ol><button class="txt" data-g="here">Use it in the browser instead</button>`;return}
if(why=='link'){g.innerHTML=`<h1 class="x">Who's this?</h1><form id="paste"><label for="lnk">Type the code we sent you</label><input id="lnk" class="x" maxlength="200" autocomplete="one-time-code" autocapitalize="characters" spellcheck="false" enterkeyhint="go"><p id="bad" role="alert" hidden></p><button class="btn">Let me in</button></form>`;return}
const t={setup:['Almost set up','Add SETUP_CODE in the Vercel project settings, then redeploy.'],database:['Almost set up','Connect a database in the Vercel project, then redeploy.']}[why]||['Can\'t reach the league','Trying again.'];g.innerHTML=`<h1 class="x">${t[0]}</h1><p>${t[1]}</p>`}
function welcome(){const g=$('gate'),me=S.me.id,r=R[me],m=r&&G[S.league.week]?.[me],p=r?order().indexOf(me):-1,owe=S.owed.filter(d=>d.m==me&&!d.done).length,L=[];
if(r)L.push(`${esc(r.team)}. ${r.rec}, ${['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','last'][p]} place.`);if(m)L.push(`You've got ${nm(m.o)} this week.`);
if(tonight()==me)L.push('You\'re spinning the wheel next.');else if(owe)L.push(`You owe ${owe==1?'one thing':owe+' things'}. We didn't forget.`);else if(r)L.push(spun[me]?'You\'ve already met the wheel.':'The wheel hasn\'t had you yet.');
const al=canPush&&!(ios&&!standalone)&&!subbed;g.hidden=false;g.dataset.w='hi';g.classList.add('hi');g.innerHTML=`<p>Welcome,</p><h1 class="x">${nm(me)}</h1>${L.map(x=>`<p>${x}</p>`).join('')}<div>${al?'<button class="btn" data-g="alerts">Turn on wheel night alerts</button><button class="txt" data-g="in">Not now</button>':'<button class="btn" data-g="in">Let\'s go</button>'}</div>`}
const leaveGate=()=>{const g=$('gate');g.hidden=true;g.classList.remove('hi');g.dataset.w=''};
$('gate').addEventListener('click',async e=>{const b=e.target.closest('button'),d=b?.dataset.g;if(!d)return;e.stopPropagation();
if(d=='here'){guide=false;gate('link')}else if(d=='alerts'){b.disabled=true;await alerts();leaveGate()}else if(d=='in')leaveGate()});
/* ---------- pictures for the group chat ---------- */
const XC='"Sofia Sans Extra Condensed","Arial Narrow",sans-serif',SS='"Sofia Sans",Arial,sans-serif';
function sheetOf(bg){const c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,1080,1350);g.textBaseline='alphabetic';return[c,g]}
function wrap(g,t,w){const L=[];let l='';for(const x of t.split(' ')){const n=l?l+' '+x:x;if(l&&g.measureText(n).width>w){L.push(l);l=x}else l=n}if(l)L.push(l);return L}
function spinCard(s){const[c,g]=sheetOf('#1b1e22');g.fillStyle='#f3f4f5';g.font=`600 54px ${SS}`;g.fillText(nm(s.m)+' got',72,136);let z=190,L;for(;z>70;z-=6){g.font=`800 ${z}px ${XC}`;L=wrap(g,s.body,936);if(L.length*z*.9<430&&L.every(l=>g.measureText(l).width<=936))break}let y=136+z*.92;for(const l of L){g.fillText(l,68,y);y+=z*.9}
g.font=`800 50px ${SS}`;g.fillStyle='#e8793b';g.fillText('Due '+laDay(s.due,{weekday:'long',month:'short',day:'numeric'}),72,y-z*.9+84);
const keep=[list,NS,ST];list=s.slices;NS=list.length;ST=Math.PI*2/NS;const w=labels(1500,true);[list,NS,ST]=keep;const top=Math.max(780,y-z*.9+230);g.save();g.beginPath();g.arc(540,top+750,748,0,7);g.fillStyle='#0d0f11';g.fill();g.translate(540,top+750);g.rotate(-(s.k+s.j)*Math.PI*2/s.slices.length);g.drawImage(w,-750,-750);g.restore();
g.beginPath();g.arc(540,top+750,744,0,7);g.lineWidth=18;g.strokeStyle='#cfd3d6';g.stroke();g.fillStyle='#f4f4f2';g.strokeStyle='#f4f4f2';g.lineJoin='round';g.lineWidth=16;g.beginPath();g.moveTo(506,top-62);g.lineTo(574,top-62);g.lineTo(540,top+52);g.closePath();g.fill();g.stroke();return c}
function weekCard(w){const[c,g]=sheetOf('#fff'),gm=S.league.games.filter(x=>x[0]==w),all=gm.flatMap(([,h,hs,a,as])=>[[h,hs],[a,as]]).sort((a,b)=>b[1]-a[1]);g.fillStyle='#16181b';g.font=`800 150px ${XC}`;g.fillText('Week '+w,68,186);let y=330;for(const[,h,hs,a,as]of gm){const L=hs>=as?[h,hs,a,as]:[a,as,h,hs],tie=hs==as;g.fillStyle='#16181b';g.font=`800 56px ${SS}`;g.textAlign='left';g.fillText(nm(L[0]),72,y);g.font=`800 92px ${XC}`;g.textAlign='right';g.fillText(f(L[1]),505,y+10);g.fillStyle=tie?'#16181b':'#5f666d';g.textAlign='left';g.fillText(f(L[3]),575,y+10);g.textAlign='right';g.font=`${tie?800:600} 56px ${SS}`;g.fillText(nm(L[2]),1008,y);g.fillStyle='#dfe2e5';g.fillRect(72,y+46,936,3);y+=138}
g.textAlign='left';g.fillStyle='#16181b';g.font=`600 46px ${SS}`;const lo=all.at(-1),b=w%2&&w<19?null:Object.entries(spun).find(([,v])=>v.some(k=>k.at(-1)==w));y+=8;for(const t of[`${nm(all[0][0])} had the most with ${f(all[0][1])}.`,`${nm(lo[0])} had the least with ${f(lo[1])}.`])for(const l of wrap(g,t,936)){g.fillText(l,72,y);y+=60}if(b){g.fillStyle='#c8551f';g.font=`800 46px ${SS}`;g.fillText(`${nm(b[0])} spins the wheel.`,72,y)}return c}
async function share(c,title){const b=await new Promise(r=>c.toBlob(r,'image/png')),file=new File([b],title.replace(/[^\w ]+/g,'').trim().replace(/ +/g,'-').toLowerCase()+'.png',{type:'image/png'});if(navigator.canShare?.({files:[file]}))try{await navigator.share({files:[file]});return}catch(e){if(e.name=='AbortError')return}
const u=URL.createObjectURL(b);if(ios){dlg(`<header><h2 class="x" style="font-size:44px">Hold to save</h2>${X}</header><img src="${u}" alt="${esc(title)}" style="width:100%;border-radius:8px;margin-top:14px">`)}else{const a=document.createElement('a');a.href=u;a.download=file.name;a.click();toast('Saved the picture')}setTimeout(()=>URL.revokeObjectURL(u),6e4)}
/* ---------- alerts and links ---------- */
const b64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((s.length+3)%4)),c=>c.charCodeAt(0));
async function alerts(){if(!canPush||(ios&&!standalone)){dlg(`<header><h2 class="x" style="font-size:44px">One step first</h2>${X}</header><p class="lead">${ios?'iPhones only allow alerts from your Home Screen. In Safari, tap Share, then Add to Home Screen. Open the app from there and tap this again.':'This browser can\'t get alerts. Open your link in Chrome or Safari.'}</p>`);return}
try{if(await Notification.requestPermission()!='granted'){toast('Alerts are blocked in your phone settings.');return}const reg=await navigator.serviceWorker.register('/sw.js');await navigator.serviceWorker.ready;const k=await api('key',{});const sub=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(k.key)});await act('subscribe',{sub:sub.toJSON()},()=>{subbed=true;draw(1);toast("You'll hear about wheel night.")})}catch{toast("Couldn't turn on alerts. Try again.")}}
let LK=[];async function links(re){try{LK=(await api(re?'newlink':'links',re?{id:re}:{})).links;if(re==S.me.id){const m=LK.find(l=>l.id==re);if(m)key=m.k}dlg(`<header><h2 class="x" style="font-size:44px">Invite the league</h2>${X}</header><p class="lead">Post the link in the group chat, then send each person their code.</p><button class="btn wide" data-a="group">Share the link</button>${LK.map(l=>`<div class="debt lk"><strong>${l.name}</strong><span><b class="code">${l.code}</b>${l.seen?'Is in':'Not in yet'}</span><button data-send="${l.id}">Send code</button><button class="q" data-new="${l.id}">New code</button></div>`).join('')}`)}catch(e){toast(e.message)}}
async function give(text){if(navigator.share)try{await navigator.share({text});return}catch(e){if(e.name=='AbortError')return}try{await navigator.clipboard.writeText(text);toast('Copied')}catch{prompt('Copy this',text)}}
const shareGroup=()=>give(`The league app is live: ${location.origin}\nI'm sending each of you your own code.`),sendLink=id=>{const l=LK.find(x=>x.id==id);return give(`${l.name}, your code for the league app is ${l.code}. It signs in as you, so keep it to yourself.`)};
/* ---------- taps ---------- */
let tt;function toast(m,u){const T=$('toast');T.innerHTML=`<span>${esc(m)}</span>${u?'<button>Undo</button>':''}`;(document.querySelector('dialog[open]')||app).append(T);T.hidden=false;if(u)T.querySelector('button').onclick=()=>{T.hidden=true;u()};clearTimeout(tt);tt=setTimeout(()=>T.hidden=true,4500)}
const setTab=(t,to)=>{tab=t;all={};draw();if(!show&&mode=='idle'||snap!='down')go(snap=='down'?'mid':snap);else go('mid');if(to){go('full');$('body').scrollTop=$(to).offsetTop-14}};
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!S)return;const d=b.dataset;
if(d.t){setTab(d.t,d.to);return}if(b.id=='hint'){go('down');return}
if(d.m){if(d.m=='spin'){b.disabled=true;act('spin').then(j=>{if(!j)b.disabled=false})}else if(d.m=='practice'){show={m:'ready',up:S.me.id,demo:1};apply()}else if(d.m=='demo'){const k=pick(S.slices.length);local({id:'d'+Date.now(),demo:1,m:S.me.id,k,j:(pick(601)-300)/1000,at:now(),slices:S.slices,body:S.slices[k].body})}else if(d.m=='replay'){const l=S.spins[0];local({...l,at:now()+300,id:'r'+Date.now()})}else if(d.m=='card'){const c=scene();if(c.s)share(spinCard(c.s),nm(c.s.m)+' got '+c.s.body)}else if(d.m=='stop'){const c=scene();if(!show&&c.s)dismiss(c.s.id);show=null;apply()}return}
if(d.p){person(d.p);return}if(b.classList.contains('cl')){$('dlg').close();return}
if(d.week){share(weekCard(+d.week),'Week '+d.week+' results');return}if(d.a=='alerts'){alerts();return}if(d.a=='links'){links();return}if(d.a=='group'){shareGroup();return}if(d.send){sendLink(d.send);return}if(d.new){if(b.dataset.sure)links(d.new);else{b.dataset.sure=1;b.textContent='Old code stops working. Sure?'}return}
if(d.done){act('done',{id:d.done},()=>toast('Marked done',()=>act('undo',{id:d.done})));return}if(d.redate){redate=d.redate;draw(1);return}if(d.drop){if(b.dataset.sure)act('dropspin',{id:d.drop});else{b.dataset.sure=1;b.textContent='Sure?'}return}if(d.undo){act('undo',{id:d.undo});return}
if(d.yes){b.disabled=true;act('vote',{id:d.yes}).then(j=>{if(!j)b.disabled=false});return}if(d.unvote){act('unvote',{id:d.unvote});return}if(d.veto){act('veto',{id:d.veto},()=>toast('Vetoed',()=>act('unveto',{id:d.veto})));return}
if(d.pct){pct=+d.pct;draw(1);return}if(d.all){all[d.all]=1;draw(1);return}
if(d.c){cell=d.c.split(',').map(Number);draw(1);document.querySelector(`[data-c="${d.c}"]`)?.focus({preventScroll:true})}});
$('dlg').addEventListener('click',e=>{if(e.target==$('dlg'))$('dlg').close()});$('dlg').addEventListener('close',()=>{$('toast').hidden=true;app.append($('toast'))});
app.addEventListener('submit',e=>{e.preventDefault();if(e.target.dataset.due){act('due',{id:e.target.dataset.due,date:e.target.querySelector('input').value},()=>{redate=0;toast('Date set');draw(1)});return}if(e.target.id=='paste'){enterCode(e.target);return}const v=$('idea-text').value.trim();if(!v){$('idea-text').focus();return}const box=$('idea-text');box.value='';act('idea',{text:v},()=>toast('Up for a vote')).then(j=>{if(!j&&$('idea-text'))$('idea-text').value=v})});
async function enterCode(F){const i=$('lnk'),B=F.querySelector('.btn'),bad=$('bad');let v=i.value.trim();try{v=new URL(v).searchParams.get('k')||v}catch{}B.disabled=true;bad.hidden=true;try{const j=await api('enter',{code:v});key=j.me.k;take(j);manifest();welcome();clearTimeout(pt);pt=setTimeout(poll,6e4)}catch(e){B.disabled=false;bad.textContent=e.status&&e.status<500?e.message:"That didn't go through. Try again.";bad.hidden=false;i.select()}}
/* ---------- start ---------- */
function size(){const w=app.clientWidth,h=app.clientHeight;if(!w||!h)return;W=w;H=h;y=ty=at(snap);if(R3){R3.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}wake()}
size();const fonts=document.fonts?Promise.race([Promise.all([document.fonts.load('800 60px "Sofia Sans Extra Condensed"'),document.fonts.load('800 20px "Sofia Sans"')]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{}):Promise.resolve();
fonts.then(()=>{try{if(!T)throw 0;build()}catch(e){buildFlat()}if(list)fill();size();new ResizeObserver(size).observe(app)});
function manifest(){let m=document.querySelector('link[rel=manifest]');if(!m){m=document.createElement('link');m.rel='manifest';document.head.append(m)}m.href='/api?do=manifest'+(S?'&k='+encodeURIComponent(S.me.k):'')}
manifest();poll().then(()=>{if(!S)return;manifest();if(key&&!(ios&&!standalone))history.replaceState(null,'','/');const t=location.hash.slice(1);if(V[t])setTab(t)});
setInterval(()=>S&&apply(),250);
(async()=>{try{const r=canPush&&await navigator.serviceWorker.getRegistration();subbed=!!(r&&await r.pushManager.getSubscription())}catch{subbed=false}draw(1)})();
navigator.serviceWorker?.addEventListener('message',e=>{if(V[e.data?.tab])setTab(e.data.tab);poll()});
}
