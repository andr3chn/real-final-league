const JK=manager('Jake'),DA=manager('Darin'),JM=manager('James'),IS=manager('Ishaan'),FZ=player('franz'),PO=player('porter'),KAT=player('towns'),BN=player('bane'),TM=extra('taxi'),MAN=extra('man'),TX=P.car();
const OUTF=[DA,JM,IS,JK].map(g=>player('franz',{top:g.o.top,pants:g.o.top,trim:0xffffff}));
const xj=HOME.Jake.position.x;music({bpm:98,feel:'sneaky',key:-2});TAIL=2.2;
/* ---- props ---- */
const legs=(g,v)=>{g.ll.visible=g.rl.visible=v},ac=(g,p)=>{legs(g,!p.noleg);return act(g,p)},rd=(g,v,i,p)=>{legs(g,false);return ride(g,v,i,p)}; // legs would poke through the car door
// headlights live on the taxi
const LT=G(TX);{const mt=new T.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false});for(const s of[-1,1]){const c=new T.Mesh(new T.CylinderGeometry(.22,1.15,5,16,1,true),mt);c.rotation.z=-Math.PI/2;c.position.set(-5.2,1.0,s*.75);LT.add(c);LT.cones=(LT.cones||[]).concat(c);bx(LT,.12,.34,.5,glow(0xffffff),-2.76,1.1,s*.75);for(const[q,o]of[[.55,.35],[1,.16]]){const h=new T.Mesh(new T.CircleGeometry(q,20),new T.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:o,side:T.DoubleSide,depthWrite:false}));h.rotation.y=-Math.PI/2;h.position.set(-2.95-q*.05,1.1,s*.75);LT.add(h);(LT.halo??=[]).push(h)}}const l=new T.PointLight(0xffdf9a,9,6,1.3);l.position.set(-1.1,2.6,2.2);LT.add(l);LT.dome=l}
const lampL=(x,y,z,i,d)=>{const g=P.grp(),l=new T.PointLight(0xffe0a8,i,d,1.2);g.add(l);g.at=[x,y,z];return g}
const taxi=(x,p={})=>{drive(TX,x,p);LT.visible=!!p.lights;LT.cones.forEach(c=>c.visible=!p.front);LT.halo.forEach(c=>c.visible=!!p.front);LT.dome.position.set(...(p.front?[-2.2,2.9,-.2]:[-1.1,2.6,2.2]));TX.updateMatrixWorld(true)};
const note=()=>{const g=P.grp();bx(g,.62,.3,.03,0x5dbb63);bx(g,.2,.2,.04,0xdaf3c6);return g},NT=[];for(let i=0;i<34;i++)NT.push(note());
const pile=(n,w,h)=>{const g=P.grp();for(let i=0;i<n;i++){const k=i/n,a=i*2.4,r=w*(1-k)*Math.sqrt(rnd(i+2));const b=bx(g,.62,.13,.32,i%3?0x5dbb63:0x7ccf7f,Math.cos(a)*r,.07+h*k*(.55+.45*rnd(i+4)),Math.sin(a)*r*.7);b.rotation.set(0,rnd(i)*3,(rnd(i+6)-.5)*.35);const c=bx(g,.16,.14,.34,0xf3ecc8);c.position.copy(b.position);c.rotation.copy(b.rotation)}bx(g,w*1.2,h*.6,w*.8,0x4fa557,0,h*.3);return g},PILE=pile(110,1.5,1.9),FOOT=pile(70,.85,.72);
// punch card (centre origin, 3 x 2.2)
const disc=(c1,txt,free)=>new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:tex(256,256,(c,w)=>{c.translate(w/2,w/2);c.lineWidth=free==1?8:20;c.strokeStyle=c1;if(free==1)c.setLineDash([22,16]);if(free!=1){c.fillStyle=c1+'33';c.beginPath();c.arc(0,0,110,0,TAU);c.fill()}c.beginPath();c.arc(0,0,110,0,TAU);c.stroke();c.fillStyle=c1;c.textAlign='center';c.textBaseline='middle';let z=88;do{c.font=F(z);z-=3}while(c.measureText(txt).width>176);c.fillText(txt,0,4)})});
const CARD=P.grp(),SL=[[-.97,.12],[0,.12],[.97,.12],[-.52,-.7],[.52,-.7]],ST=[];
bx(CARD,3,2.3,.05,0xfff4d6,0,0,0);bx(CARD,3.1,2.4,.04,0x2b2f3a,0,0,-.02);bx(CARD,3,.5,.06,0xf2a93b,0,.9,.002);
{const p=new T.Mesh(new T.PlaneGeometry(2.7,.42),new T.MeshBasicMaterial({transparent:true,map:tex(810,126,(c,w,h)=>{c.fillStyle='#17130f';c.textAlign='center';c.textBaseline='middle';c.font=F(80);c.fillText('MOVE 4, 5TH FREE',w/2,h/2+4,w-10)})}));p.position.set(0,.9,.04);CARD.add(p)}
SL.forEach(([x,y],i)=>{const p=new T.Mesh(new T.PlaneGeometry(.78,.78),i<4?disc('#a89f8a',''+(i+1),1):disc('#1f9d55','FREE',2));p.position.set(x,y,.04);CARD.add(p);if(i==3)CARD.four=p;if(i==4)CARD.free=p;else{const q=new T.Mesh(new T.PlaneGeometry(.92,.92),disc(['#1d6fd0','#c81f2f','#c22266','#6b46a8'][i],['DARIN','JAMES','ISHAAN','JAKE'][i],0));q.position.set(x,y,.06+i*.003);q.renderOrder=2;q.rotation.z=[.25,-.2,.15,-.22][i];CARD.add(q);ST.push(q)}});
const stamps=(t,hs)=>ST.forEach((q,i)=>{const h=hs[i];q.visible=h!=null&&t>=h;q.scale.setScalar(h==null?1:1+1.6*(1-seg(t,h,h+.1)))});
const ncard=(px,py,d,s,rz=0)=>{C.updateMatrixWorld(true);const v=new T.Vector3(px/W*2-1,1-py/H*2,.5).unproject(C).sub(C.position).normalize(),f=new T.Vector3();C.getWorldDirection(f);v.multiplyScalar(d/v.dot(f)).add(C.position);put(CARD,{x:v.x,y:v.y,z:v.z,s});CARD.quaternion.copy(C.quaternion);CARD.rotateZ(rz)};
const STP=P.grp();bx(STP,.95,.22,.7,0x2b2f3a,0,.11);bx(STP,.3,.7,.3,0x9c4a3c,0,.55);bx(STP,.5,.3,.5,0xb5533c,0,1);
// suitcase whose stickers can jump off
const SC=P.suitcase(0x8a5a3a,120),SK=SC.children.slice(6),SB=SC.children.slice(0,3);
SK.forEach((b,i)=>{b.position.set(-.45+(i*.618%1)*.9,.1+(i*.379%1)*.66,.19+(i%12)*.003)});
{const add=(txt,bg,c,x,y,r)=>{const b=new T.Mesh(new T.PlaneGeometry(.44,.17),new T.MeshBasicMaterial({map:tex(264,102,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font=F(58);g.fillText(txt,w/2,h/2+3,w-20)})}));b.position.set(x,y,.235);b.rotation.z=r;SC.add(b);SK.push(b)};add('DARIN','#5aa9e6','#fff',-.24,.62,.12);add('JAMES','#d13b3b','#fff',.24,.52,-.14);add('ISHAAN','#d6457a','#fff',-.2,.37,-.08);add('OOPS','#ffe066','#15120f',.22,.24,.16);
 for(let i=0;i<22;i++){const s=i%2?1:-1,b=bx(SC,.02,.2,.2,[0xffd23f,0x2a9d8f,0xe4572e,0xffffff,0x7b4fa3,0x3d9be9][i%6],s*(.505+i*.001),.14+(i*.379%1)*.55,-.12+(i*.618%1)*.24);SK.push(b)}for(let i=0;i<10;i++)SK.push(bx(SC,.24,.02,.2,[0xffd23f,0xe4572e,0x3d9be9,0xffffff][i%4],-.42+i*.093,.785+i*.001,(i%2-.5)*.14))}
const S0=SK.map(b=>[b.position.clone(),b.rotation.clone()]);
const suit=(p,k=0,n=999)=>{put(SC,p);SB.forEach(b=>b.visible=k<.02);SK.forEach((b,i)=>{const[q,r]=S0[i],a=rnd(i)*TAU,d=.3+rnd(i+3)*.95;b.visible=i<n||i>=120;b.position.set(q.x+Math.cos(a)*d*k,mix(q.y,.03+.18*rnd(i+8),k)+Math.sin(k*Math.PI)*(.5+rnd(i+5)*.9),q.z+Math.abs(Math.sin(a))*d*.7*k);b.rotation.set(r.x-1.5*k,r.y,r.z+k*4*rnd(i+1))})};
const QMK=(c=0xffd23f)=>{const g=P.grp();[' ### ','#   #','    #','  ## ','  #  ','     ','  #  '].forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch=='#'){bx(g,.21,.21,.24,c,(i-2)*.2,(3-j)*.2);bx(g,.27,.27,.18,0x17130f,(i-2)*.2,(3-j)*.2,-.05)}}));return g},QS=[QMK(0xff7a9a),QMK(0x7be0ff),QMK(0x9be87a),QMK()];
const GATE=P.grp();for(const s of[-1,1]){bx(GATE,.34,1.7,.34,0xf3f0e6,s*1.15,.85);bx(GATE,.46,.16,.46,0x6a4c4c,s*1.15,1.76)}{const b=P.text(['JAKE'],1.9,.55,{bg:'#7b5ea7',c:'#ffffff',edge:'#ffffff'});ACT.splice(ACT.indexOf(b),1);b.visible=true;GATE.add(b);b.position.set(0,2.95,0);for(const s of[-1,1])bx(GATE,.12,1.7,.12,0xf3f0e6,s*1.15,2.65)}
const hearts=[];for(let i=0;i<9;i++){const g=P.grp();for(const s of[-1,1])bx(g,.2,.2,.1,0xff4f7b,s*.1,.3);bx(g,.4,.18,.1,0xff4f7b,0,.17);bx(g,.2,.12,.1,0xff4f7b,0,.03);hearts.push(g)}
const PUFF=[];for(let i=0;i<10;i++)PUFF.push(P.box(.5,.5,.5,0xc9ced8));
const CUP=P.grp();bx(CUP,.3,.42,.3,0xe4572e,0,.21);bx(CUP,.34,.06,.34,0xffffff,0,.44);bx(CUP,.05,.42,.05,0xffffff,0,.62);

/* 0: the taxi man gets rich */
{const tx=W_(0,'taxi'),r=W_(0,'rich'),cut=W_(0,'a')-.05;
shot(0,cut,(t,k)=>{const p=out(seg(t,0,tx)),x=mix(15,0,p),z=io(seg(t,tx-.35,tx+.05)),br=hop(t,tx-.1,.35,.05);taxi(x,{rz:br});rd(TM,TX,0,{turn:.95,la:1.2,ra:t>tx-.1?2.4:1.2,rz:.25,wide:1.6,talk:.15,brow:-.5,hz:Math.sin(t*8)*.06});
 NT.slice(0,16).forEach((n,i)=>{const q=(t*1.1+i/16)%1;put(n,{x:x+2+q*4.5,y:1.6+rnd(i)*1.6+Math.sin(t*6+i)*.3,z:9.6+(rnd(i+4)-.5)*2.4,rx:t*5+i,rz:t*4+i,s:1.1*(1-q*.4)})});
 cam([x-.5*z+shake(t,tx,.1),mix(3.6,2.9,z),mix(23.4,18.2,z)],[x-.55*z,mix(2.6,2.25,z),9.6]);return{sx:x}});
shot(cut,L(1),(t,k)=>{const f=back(seg(t,r-.12,r+.12));taxi(1.5);ac(TM,{x:0,z:13,y:.35*f,la:2.7+Math.sin(t*12)*.15,ra:2.7-Math.sin(t*12)*.15,lz:.3,rz:.3,wide:1.7,talk:.4,brow:-.8,hz:Math.sin(t*9)*.1});
 put(PILE,{x:0,y:mix(-1.9,-.1,f),z:13.35,s:[1.05,.9,1]});NT.forEach((n,i)=>{const q=(t*.75+rnd(i))%1;const nx=(rnd(i+2)-.5)*4.4+Math.sin(t*3+i)*.3;put(n,{x:nx,y:7-q*7,z:Math.abs((rnd(i+2)-.5)*4.4)<1.6?11.6+rnd(i+9)*.5:12+rnd(i+9)*3,rx:t*3+i,rz:t*2+i})});
 if(t>r)burst(t,r,0,1.2,14.2,{c:0x5dbb63,n:22,s:.9});cam([shake(t,r,.12),2.9,mix(22.4,21.4,k)],[0,2.1,13]);return{sx:0}});
sfx('engine',.05,.5,{d:2});sfx('screech',tx-.45,.6);sfx('horn',tx+.1,.5);sfx('cash',r,1);sfx('paper',r-.4,.6)}

/* 1: same passenger every week */
{const cuts=[L(1),W_(1,'week')+.05,W_(1,'same')-.1,W_(1,'franz')-.12],hs=['Darin','James','Ishaan'];
[0,1,2].forEach(j=>{const X=HOME[hs[j]].position.x;shot(cuts[j],cuts[j+1],(t,k,v)=>{const z=j==2?io(seg(t,W_(1,'same'),W_(1,'passenger')+.1)):0,b=Math.abs(Math.sin(t*11))*.05;taxi(X+.2,{y:b,spin:t*4});
 rd(TM,TX,0,{turn:.8,la:1.2,ra:1.2,wide:1.6,brow:-.3,talk:.05,y:-.05});rd(FZ,TX,2-1,{turn:1.35,y:-.42,wide:1.5,talk:.15,brow:-.7,ra:2.1+Math.sin(t*14)*.35,rz:.35,hz:j?(j==1?-.15:.12):.05});
 cam([X+mix(.25,1.05,z)+shake(t,cuts[j],.1,.2),2.9,mix(20.8,17,z)-.4*k],[X+mix(.25,1.1,z),2.25,9.6]);ui(()=>pop2(t,cuts[j],cuts[j+1],'WEEK *'+(j+1),W/2,230,110));return{sx:X}});sfx('click',cuts[j],1);sfx('ding',cuts[j]+.03,.6)});
const f=W_(1,'franz'),w=W_(1,'wagner');shot(cuts[3],L(2),(t,k)=>{const x=-1.2,y=5*(1-seg(t,f-.12,f+.1))**2;ac(FZ,{x:x-.2,z:4.4,y:y+hop(t,w,.3,.3),r:.12,wide:1.6,talk:.15,brow:-.5,la:1.2*0,ra:t>w?2.7:.5,rz:t>w?.4:.5,lz:.5,sq:1-.25*Math.sin(seg(t,f+.1,f+.32)*Math.PI),hz:t>w?-.12:0});const q=seg(t,w-.2,w);suit({x:x+1.15,z:5.1,y:4*(1-q)**2,vis:t>w-.2,s:1.05,rz:(1-q)*2,r:-.15});if(t>f+.1)burst(t,f+.1,x,.1,4.8,{c:0x8fd46a,n:12,s:.8,d:.5});
 cam([x+.2+shake(t,f+.1,.14)+shake(t,w,.1),2.7,mix(12.6,11.6,k)],[x+.2,2.2,4.2]);ui(()=>pow(t,w,...scr(x+1.15,.8,5.3),.7));return{sx:x}});
sfx('thud',f+.1,1);sfx('tada',f+.12,.6);sfx('thud',w,.9);sfx('sparkle',w+.2,.7)}

/* 2: three houses, three stamps */
{const nm=['darin','james','ishaan'],gs=[DA,JM,IS],hs=['Darin','James','Ishaan'],T0=nm.map((n,i)=>i?W_(2,n)-.12:L(2)),H=[0,1,2].map(i=>W_(2,'house',i));T0.push(L(3));
gs.forEach((g,j)=>{const X=HOME[hs[j]].position.x,a=T0[j],b=T0[j+1],h=H[j];shot(a,b,(t,k)=>{HOME[hs[j]].pivot.rotation.y=1.75;HOME[hs[j]].lamp.visible=true;const p=out(seg(t,a,a+.32)),x=mix(-9,-2.9,p);taxi(X+x,{dir:1,rz:hop(t,a+.25,.25,.05)});rd(TM,TX,0,{turn:-.7,la:1.2,ra:2.2,wide:1.5,talk:.1});
 const q=seg(t,a+.22,h);ac(FZ,{x:X+mix(-1.2,.75,out(q)),z:mix(7.6,5.6,q),y:Math.sin(q*Math.PI)*.9,r:-.15,la:2.6*(q<1?1:.9),ra:.4,lz:.35,wide:1.6,talk:.3,brow:-.6,sq:1-.2*Math.sin(seg(t,h,h+.2)*Math.PI),vis:q>0});if(q>0)suit({x:X+mix(-1.2,1.75,out(q)),z:mix(7.7,6,q),y:Math.sin(q*Math.PI)*1.2,s:.8,rz:(1-q)*3});
 ac(g,{x:X+(j==1?2.6:2.5),z:2.2,r:-.25,wide:1.5,brow:-1,talk:.5,la:2.6+Math.sin(t*13)*.2,ra:2.6-Math.sin(t*13)*.2,lz:.35,rz:.35,y:hop(t,h,.25,.3)});
 cam([X+.25+shake(t,h,.1,.3),4,20.6-.5*k],[X+.25,2.0,5]);stamps(t,H.slice(0,j+1).map((v,i)=>i<j?0:v));ncard(360,1085+(1-out(seg(t,a,a+.12)))*(j?0:300),5,.5,-.05+shake(t,h,.12,.3));return{sx:X}});
 sfx('screech',a+.02,.35);sfx('stamp',h,1.1);sfx('boing',a+.25,.35)})}

/* 3: four jerseys, sixteen days, no address, the punch card */
const OF=room({wall:0xbfe0d0,window:0,h:11,floor:0xa9845c}),CAL=P.grp(),XS=[];bx(CAL,4.2,3.5,.1,0xffffff,0,1.75);bx(CAL,4.2,.55,.14,0xd62828,0,3.4);for(const s of[-1.2,1.2])bx(CAL,.16,.4,.2,0x2b2f3a,s,3.7);
for(let i=0;i<16;i++){const x=-1.5+(i%4)*1,y=2.65-Math.floor(i/4)*.76;bx(CAL,.88,.64,.04,0xe8ecef,x,y,.06);const g=G(CAL,x,y,.1);for(const s of[-1,1])bx(g,.72,.14,.05,0xe4335a).rotation.z=s*.62;XS.push(g)}
{const f=W_(3,'four'),s=W_(3,'sixteen'),d=W_(3,'days'),ad=W_(3,'address'),n3=W_(3,'franz')-.12,c3=W_(3,'have',1)-.1,X=OF.x;
shot(L(3),n3,(t,k)=>{put(OF,{x:X});put(CAL,{x:X,y:3.45,z:-3.35});const n=16*seg(t,s-.1,d+.15);XS.forEach((g,i)=>{const q=n-i;g.visible=q>0;g.scale.setScalar(1+1.2*(1-cl(q)))});
 const st=.27,i=Math.min(3,Math.max(0,Math.floor((t-f+.02)/st))),v=(t-f+.02)-i*st,sp=t<f+4*st;ac(OUTF[i],{x:X,z:2.5,r:sp?((1-out(seg(v,0,.17)))*-TAU):Math.sin(t*3)*.1,la:sp?1.6:2.3,ra:sp?1.6:2.3,lz:sp?1.2:-.15,rz:sp?1.2:-.15,wide:sp?1:1.3,talk:.7,brow:-1,sq:1+.1*Math.sin(v/st*Math.PI)*sp,hz:sp?0:Math.sin(t*16)*.09,sweat:t>d});
 cam([X+shake(t,d+.15,.12),3.1,mix(12.2,11.4,k)],[X,2.9,1]);if(t<f+1.1)ui(()=>pow(t,f+i*st,...scr(X,2,2.6),1.1));return{sx:X}});
for(let i=0;i<4;i++)sfx('whoosh',f+i*.27,.45),sfx('pop',f+.05+i*.27,.8,{f:340+i*90});for(let i=0;i<8;i++)sfx('scratch',s-.1+i*.14,.35);sfx('ding',d+.15,.8);
const POST=P.grp(),AR=[];bx(POST,.2,5,.2,0x7a5236,0,2.5);['~DARIN','~JAMES','~ISHAAN'].forEach((w,i)=>{const b=P.text([w],1.75,.52,{bg:['#bfe0fa','#ffd0c8','#ffd3e4'][i]});ACT.splice(ACT.indexOf(b),1);b.visible=true;POST.add(b);AR.push(b)});
shot(n3,c3,(t,k)=>{const Q=5.1,h=ad+.06,q=seg(t,h-.3,h),dn=t-h;put(POST,{x:Q+1.05,z:3.3});AR.forEach((b,i)=>{b.position.set([.1,-.1,-.75][i],[4.35,3.72,3.09][i],.16);b.rotation.set(0,0,[.05,-.06,.04][i])});AR[2].rotation.z=.04+q*.5;const A2=AR[2];if(q>0){A2.position.set(mix(-.75,-1.45,q),mix(3.09,3.55,Math.sin(q*Math.PI))*(1-q)+3.3*q,.9*q+.1);if(dn>0)A2.position.set(-1.45-dn*1.8,Math.max(.1,3.3+dn*2.4-dn*dn*9),1),A2.rotation.z=.5+Math.min(dn,.75)*6}
 suit({x:Q-.45,z:3.9,s:1.05});ac(FZ,{x:Q-.45,z:3.95,y:.85,sit:1,r:.1,la:t<h?1.1:2.6,ra:t<h?1.1:2.6,lz:t<h?.8:-.2,rz:t<h?.8:-.2,brow:-1,wide:t<h?.8:1.3,talk:t<h?.1:.9,hz:t<h?Math.sin(t*4)*.15:.1,hy:t<h?Math.sin(t*5)*.5:0,sq:1-.3*Math.sin(seg(t,h,h+.25)*Math.PI),px:t<h?Math.sin(t*5):0});
 cam([Q+.1+shake(t,h,.14),2.8,mix(13,12.2,k)],[Q+.1,2.45,3.6]);ui(()=>{pow(t,h,...scr(Q-.45,3.2,4.3),.8);bubble(t,h+.12,c3,'ow.',head(FZ),{dx:-190,dy:40,z:46})});return{sx:Q}});sfx('creak',ad-.35,.6);sfx('bonk',ad+.06,1.1);sfx('sad',n3+.05,.4);
const HH=[W_(3,'raas'),W_(3,'raas')+.42,W_(3,'punch'),W_(3,'card')];
shot(c3,L(4),(t,k)=>{const X2=0,z=seg(t,c3,HH[0]);taxi(X2+1.6,{});ac(TM,{x:X2,z:13.2,y:.3,la:1.5,ra:1.5,lz:.75,rz:.75,wide:1.7,talk:.1,brow:t>HH[3]?-1:-.3,py:t>HH[3]+.1?0:-1,hz:Math.sin(t*3)*.05});cam([X2+HH.reduce((s,h)=>s+shake(t,h,.07,.25),0),2.0,19.6-.35*k],[X2,1.35,13]);
 stamps(t,HH.slice(0,3));CARD.four.scale.setScalar(t>HH[3]?1.12+.22*Math.sin((t-HH[3])*13):1);const u=back(seg(t,c3,c3+.22)),bump=HH.reduce((s,h)=>s+hop(t,h,.14,14),0);ncard(360,mix(1300,560,u)+bump,4,.5,.03*Math.sin(t*2));
 const i=HH.findIndex(h=>t<h+.13);if(i>=0&&i<3){const h=HH[i],[sx,sy]=SL[i],p0=new T.Vector3(sx,sy,.05);CARD.updateMatrixWorld(true);CARD.localToWorld(p0);const e=t<h?1-seg(t,h-.16,h)**2:seg(t,h+.05,h+.13);put(STP,{x:p0.x,y:p0.y+e*.9,z:p0.z+.02+e*.5,s:.36,rx:Math.PI/2+.0,vis:t>h-.16})}
 ui(()=>HH.slice(0,3).forEach((h,j)=>pow(t,h,360+SL[j][0]*193,560-SL[j][1]*193,.75)));return{sx:X2}});HH.slice(0,3).forEach((h,i)=>sfx('stamp',h,1+.1*i));sfx('boing',HH[3],.6);sfx('whoosh',c3,.5);sfx('dingding',HH[3]+.3,.6)}

/* 4: Jake's gate */
{const st=W_(4,'stop'),g=W_(4,'gate'),c1=W_(4,'jake',1)-.1,fr=W_(4,'franz'),c2=W_(4,'jake',2)-.1,su=W_(4,'suit'),X=xj;
shot(L(4),c1,(t,k)=>{const p=out(seg(t,L(4),st+.1)),x=mix(-7,-3,p);put(GATE,{x:X+1.45,z:6.9});taxi(X+x,{dir:1,rz:hop(t,st-.05,.3,.07)});rd(TM,TX,0,{turn:-.7,la:1.2,ra:t>st?2.5:1.2,wide:1.5,talk:.1});
 const e=st+.15,q=seg(t,e,g+.1);ac(JK,{x:X+1.45,z:5,r:-.2,brow:-1,wide:.9,talk:t>st?.7:0,la:t>st?1.6:0,ra:t>st?1.6:0,lz:.5,rz:.5,y:hop(t,st,.3,.4)});if(q>0){ac(FZ,{x:X+mix(-1.8,.1,q),z:11.2-q*.6,y:Math.sin(q*Math.PI)*1.3,r:.1,la:2.6,lz:.4,ra:.3,wide:1.6,talk:.3,brow:-.5});suit({x:X+mix(-1.8,1.35,q),z:11.6,y:Math.sin(q*Math.PI)*1.8,rz:(1-q)*4,s:1})}
 cam([X+shake(t,st,.12)+shake(t,g+.1,.1),3.5,mix(22,20.6,k)],[X,2.35,7]);return{sx:X}});sfx('engine',L(4),.35,{d:1});sfx('screech',st-.35,.7);sfx('thud',g+.1,.9);sfx('hornhorn',g+.25,.35);
shot(c1,c2,(t,k)=>{const q=io(seg(t,c1+.1,fr+.1)),d=t>fr;ac(JK,{x:X-1.0,z:4.5,r:.75,lean:.1+.1*q,hx:mix(.35,-.25,q),py:mix(-1,1,q),px:.5,ra:0,la:0,brow:d?-1:.4,wide:d?.5:.7,talk:d?.6:0});ac(FZ,{x:X+.85,z:4,r:-.25,wide:1.7,talk:.12,brow:d?-.8:0,ra:d?2.6:.2,rz:.35,la:.2,hz:d?.14:0,blink:t>fr+.2&&t<fr+.32,y:hop(t,fr,.25,.18)});cam([X,2.75,mix(12.8,11.8,k)],[X,2.35,4]);ui(()=>pow(t,fr,...scr(X+1.2,2.5,4.6),.5));return{sx:X}});sfx('slideup',c1+.15,.5);sfx('sparkle',fr+.05,.9);
shot(c2,L(5),(t,k)=>{const h=t>su;suit({x:X,z:6,y:.05,s:1.75,rz:h?Math.sin(t*30)*.03*(1-seg(t,su,su+.6)):0,r:.0});ac(JK,{x:X-.1,z:4.5,y:.25,lean:.3+.12*seg(t,c2,su),hx:.2,py:-1,la:1.0,ra:1.0,lz:.35,rz:.35,brow:h?-1:.5,wide:h?.6:.8,talk:h?.9:0,hz:Math.sin(t*3)*.08});cam([X+shake(t,su,.08),3,mix(12.4,11.3,k)],[X,1.85,5]);return{sx:X}});sfx('gasp',su+.05,.8);sfx('slide',c2+.1,.4)}

/* 5: more sticker than suitcase */
{const st=W_(5,'sticker'),su=W_(5,'suit'),X=xj,c=W_(5,'dan');
shot(L(5),c+.1,(t,k)=>{const n=Math.floor(mix(20,120,seg(t,L(5)+.05,st+.2)));suit({x:X,z:6,y:.6,s:2.1+.06*Math.sin(t*40)*(t<st+.2),r:Math.sin(t*2)*.12},0,n);cam([X,1.9,mix(12.4,11.4,k)],[X,1.25,6]);ac(JK,{x:X,z:4.3,y:.95,brow:-1,wide:.6,talk:.6,py:-1,hx:.25});return{sx:X}});for(let i=0;i<8;i++)sfx('pop',L(5)+.1+i*.11,.6,{f:300+i*45});
shot(c+.1,L(6),(t,k)=>{const K1=out(seg(t,su-.02,su+.28)),bk=io(seg(t,su+1.25,su+1.5)),e=K1*(1-bk);suit({x:X-.05,z:5.6,y:0,s:1.45,rz:t<su?Math.sin(t*40)*.04:0},e);
 ac(FZ,{x:X+.95,z:4.2,r:-.2,wide:e>.3?.7:1.6,talk:e>.3?.4:.1,brow:e>.3?-1:-.3,la:e>.3?1.9:.2,ra:e>.3?1.9:.2,lz:-.1,rz:-.1,hx:.15,py:-1,sweat:e>.3});ac(JK,{x:X-1.0,z:4.0,r:.25,brow:-1,wide:e>.3?1.3:.7,talk:e>.3?1:.1,la:e>.3?2.7:.3,ra:e>.3?2.7:.3,lz:.2,rz:.2,py:-1,hx:.1,y:hop(t,su,.3,.35)});
 cam([X+shake(t,su,.12),2.8,mix(13.2,12.4,k)],[X,2.0,4.4]);if(t>su&&t<su+1.3)ui(()=>{pow(t,su,...scr(X,.8,6),1);bubble(t,su+.55,su+1.2,'normal.',head(FZ),{dx:-60,dy:60,z:44})});return{sx:X}});sfx('zip',su-.3,.6);sfx('paper',su,1.2);sfx('crunch',su+.05,.8);sfx('slideup',su+1.2,.6)}

/* 6: the question nobody asks */
{const X=xj-.4,hs=[W_(6,'any')+.12,W_(6,'man'),W_(6,'ask'),W_(6,'question')],hit=E(6)+.02;
shot(L(6),L(7),(t,k)=>{const big=t>hs[3]-.15;ac(MAN,{x:X+1.15,z:3.6,r:-.35,ra:2.9,rz:.12,la:0,brow:-.7,wide:.9,talk:.25+.4*Math.abs(Math.sin(t*9)),y:hop(t,hs[0],.25,.2)});
 const sw=hs.slice(0,3).reduce((s,h)=>s+hop(t,h+.18,.28,1),0)+hop(t,hit-.12,.4,1.3);ac(JK,{x:X-1.0,z:4.6,r:.3,ra:1.3+sw*1.1,rz:.3-sw*.7+hop(t,hit,.3,1.2),la:.0,wide:1.6,talk:.05,brow:big&&t<hit?-1:.1,blink:t<hit&&!big&&((t*2.2)%1<.35),hz:-.08+sw*.1,px:big?.8:0,py:big?.8:0});
 hs.slice(0,3).forEach((h,i)=>{const q=back(seg(t,h,h+.15)),f=seg(t,h+.3,h+.62);put(QS[i],{x:X+.25+[.0,.35,-.1][i]+f*4,y:3.55+[.2,.7,.4][i]+f*2.2,z:5,s:.8*q+.001,rz:-f*9+Math.sin(t*5)*.1,vis:t>h&&f<1})});
 const h=hs[3],q=seg(t,h-.12,h+.02),f=seg(t,hit,hit+.38);put(QS[3],{x:X+.2+f*6,y:mix(7.5,4.05,q*q)+f*1.8,z:5.2,s:1.5,rz:-f*8+shake(t,h,.2,.4),vis:t>h-.12&&f<1});
 cam([X+shake(t,h,.14)+shake(t,hit,.1),3,mix(14.6,13.9,k)],[X,2.75,4]);ui(()=>{pow(t,hit,...scr(X+.1,3.7,5.2),1.1);bubble(t,hit+.22,L(7),'nah nah',head(JK),{dx:-120,dy:46,z:46})});return{sx:X}});hs.forEach((h,i)=>{sfx(i<3?'pop':'thud',h,.9,i<3?{f:420+i*80}:{});if(i<3)sfx('whoosh',h+.28,.4)});sfx('bonk',hit,1);sfx('whistle',hit+.1,.25)}

/* 7: Beautiful! Tek TOWNS! */
{const b=W_(7,'beaut'),tk=W_(7,'tek'),tw=W_(7,'towns'),ka=W_(7,'karl'),fk=W_(7,'fuck'),t2=W_(7,'towns',1),X=xj,dx=X+1.3;
shot(L(7),tk-.12,(t,k)=>{const g=t>b-.05,z=out(seg(t,b-.12,b+.1));ac(FZ,{x:X+1.3,z:2.2,r:-.2,wide:1.7,talk:.1,ra:2.5+Math.sin(t*9)*.2,rz:.35});ac(JK,{x:X-.35,z:4.6,y:g?Math.abs(Math.sin((t-b)*7))*.18:0,r:.05,la:g?2.75:1.7,ra:g?2.75:1.7,lz:g?.4:-.3,rz:g?.4:-.3,hx:g?-.12:.1,brow:-1,...(g?say(t,b,tk):{wide:.6}),px:g?0:.8,hz:Math.sin(t*6)*.08});
 if(g)hearts.forEach((h,i)=>{const q=((t-b)*.9+i*.21)%1.5;put(h,{x:X-2.0+rnd(i)*4+Math.sin(t*4+i)*.15,y:2.4+q*2.1,z:3.6-rnd(i+3),s:(.7+rnd(i+5)*.6)*Math.min(1,q*5)*(1-seg(q,1.1,1.5)),rz:Math.sin(t*5+i)*.3})});cam([X+shake(t,b,.08),2.8,mix(13.4,11.8,z)-.4*k],[X,2.45,4]);return{sx:X}});
shot(tk-.12,ka-.12,(t,k)=>{HOME.Jake.pivot.rotation.y=1.75;HOME.Jake.lamp.visible=true;const q=seg(t,tk,tw+.06),L1=tw+.06;ac(JK,{x:dx-.1,z:t<tk?-.6:mix(-.6,1.0,seg(t,tk,tk+.15)),y:.1,r:-.1,la:t<tk?.8:1.6,ra:t<tk?.8:1.6,lz:-.1,rz:-.1,lean:t<tk?-.1:.3,brow:.5,...say(t,tk-.05,E(7)-3)});
 const th=q<1?-q*TAU:0;ac(KAT,{x:mix(dx-.1,X-.35,q)+1.5*Math.sin(th),z:mix(.4,6.2,q),y:Math.sin(q*Math.PI)*1.5+1.5*(1-Math.cos(th))+hop(t,L1+.12,.25,.2),r:0,fall:q<1&&q>0?-q*TAU:0,la:q<1?2.7:.4,ra:q<1?2.7:.4,lz:.6,rz:.6,wide:1.4,talk:q<1?.9:.3,brow:-1,sq:1-.3*Math.sin(seg(t,L1,L1+.22)*Math.PI)});ac(IS,{x:X-1.9,z:3.6,r:.35,brow:-1,wide:1.3,talk:t>tw?1:.1,la:t>tw?2.7:0,ra:t>tw?2.7:0,y:hop(t,L1,.35,.45)});if(t>L1)burst(t,L1,X-.35,.1,6.8,{c:0x8fd46a,n:22,s:1.1});
 cam([X-.3+shake(t,L1,.22,.5),3.1,mix(16.6,15.9,k)],[X-.3,2.3,4]);ui(()=>pow(t,L1,...scr(X-.35,1.6,6.6),1.3));return{sx:X}});sfx('whoosh',tk,.9);sfx('boom',tw+.06,1);sfx('gasp',tw+.3,.6);sfx('sparkle',b,.8);sfx('aww',b+.7,.35);
shot(ka-.12,fk-.08,(t,k)=>{const u=out(seg(t,ka-.12,ka+.45));ac(KAT,{x:X-.4,z:5,y:.1,r:mix(-.5,.05,u),wide:1.6,talk:.12,brow:-.3,la:1.9,ra:.3,lz:.95,rz:.4,hx:-.05,sq:1+.02*Math.sin(t*12)});ac(IS,{x:X+1.35,z:2.4,r:-.4,la:1.9,ra:1.9,lz:-.3,rz:-.3,brow:-1,wide:.8,talk:.9,hz:Math.sin(t*26)*.06,py:.5,px:-.6});for(let i=0;i<8;i++){const q=(t*.9+i/8)%1;put(hearts[i],{x:X-2.2+rnd(i+1)*4.2,y:2.2+q*2.4,z:2.6,s:.8*Math.sin(q*Math.PI)})}
 cam([X-.1,mix(1.5,2.3,u),mix(12.6,11.4,k)],[X-.1,2.5,4.6]);return{sx:X}});sfx('tada',ka,.6);
shot(fk-.08,L(8),(t,k)=>{const x=X+2.2-(t-fk)*1.9,B=Math.abs(Math.sin(t*13))*.16,s=t>t2;ac(IS,{x,z:5,r:-.55,walk:t*13,la:2.95,ra:2.95,lz:.1,rz:.1,wide:1.7,talk:.7,brow:-1,y:B});ac(KAT,{x:x+1.5,z:5,y:2.95+B*1.3,lie:1,r:Math.PI/2,la:.5+.35*Math.sin(t*15),ra:.5-.35*Math.sin(t*15),lz:.4,rz:.4,wide:1.5,talk:.7,brow:-1,hy:-1.1});KAT.rotation.z=0;
 ac(BN,{x:x+2.6,z:3.6,r:-.7,walk:t*13+1,wide:1.3,talk:.4,brow:-1,la:2.2,ra:2.2,lz:.3,rz:.3});for(let i=0;i<5;i++){const q=(t*1.6+i/5)%1;put(PUFF[i],{x:x+1+q*1.6,y:q*.7,z:5.4,s:.7*(1-q)})}
 cam([x+.25+shake(t,t2,.16),3,mix(17.4,17,k)],[x+.25,2.45,4.6]);ui(()=>{pow(t,t2,...scr(x,3.6,5.3),1.3);confetti(t,t2,L(8),40)});return{sx:x}});sfx('cheer',t2+.1,.4,{d:1.3});sfx('steps',fk,.5,{n:9,gap:.2});sfx('ding',t2,.7)}

/* 8: inside, locks, night */
const RJ=room({wall:0xf2dcae,h:9,door:.6,window:0,rug:0x7b5ea7,dc:0xe76f51}),OUTS=bx(RJ,1.58,3.35,.04,glow(0xbfe3f7),.6,1.68,-3.41),LOCK=[];for(let i=0;i<6;i++){const g=P.grp();if(i<5){bx(g,.62,.34,.16,0xaab4bc,.2);bx(g,.95,.13,.2,0x59636c,-.05,0,.08);bx(g,.16,.16,.24,0xffd23f,.3,0,.08)}else{bx(g,3.1,.4,.2,0xb98a5a);for(const s of[-1,1])bx(g,.13,.13,.26,0x4a5058,s*1.25)}LOCK.push(g)}
{const go=W_(8,'inside'),c1=W_(8,'jake')-.12,lk=W_(8,'lock'),dr=W_(8,'door'),n=W_(8,'night'),cm=W_(8,'come'),X=RJ.x;
shot(L(8),c1,(t,k)=>{put(RJ,{x:X});const op=out(seg(t,L(8),L(8)+.18));RJ.pivot.rotation.y=1.7*op;const w=(d)=>seg(t,L(8)+.12+d,go+.45+d);const q=w(0),q2=w(.45);ac(FZ,{x:X+mix(.6,-.75,q),z:mix(-2.9,2.2,q),r:-.1,walk:q<1?t*11:null,la:2.6+Math.sin(t*10)*.2,lz:.3,ra:.3,rz:.3,wide:1.7,talk:.4,brow:-.6});suit({x:X+mix(.6,-.75,q)+1.0,z:mix(-2.8,2.4,q),y:.12+Math.abs(Math.sin(t*11))*.1,s:.85,vis:q>.12});
 ac(PO,{x:X+mix(.6,.75,q2),z:mix(-2.9,.2,q2),r:0,walk:q2<1?t*11:null,wide:1.5,talk:.2,la:.2,ra:2.3,rz:.4,vis:q2>.02});ac(JK,{x:X-1.7,z:-1.6,r:.6,ra:1.7,rz:.2,la:2.4,lz:.4,wide:1.6,talk:.3,brow:-.4});cam([X-.1,2.9,mix(12.4,11.4,k)],[X-.1,2.2,0]);return{sx:X}});sfx('creak',L(8),.5);sfx('steps',L(8)+.2,.7,{n:6,gap:.19});
const LH=[lk,lk+.2,dr-.05,dr+.14,dr+.34,dr+.62];
shot(c1,n-.12,(t,k)=>{put(RJ,{x:X});const cl0=seg(t,c1,c1+.2);RJ.pivot.rotation.y=1.7*(1-cl0*cl0);LOCK.forEach((g,i)=>{const h=LH[i],s=1+.7*(1-seg(t,h,h+.1));put(g,{x:X+(i<5?.25:.55),y:i<5?3.05-i*.42:1.75,z:-3.05+i*.004+(i==5?.3:0),s,vis:t>h-.02,rz:i==5?.1:0})});
 const j=LH.reduce((s,h)=>s+hop(t,h-.08,.18,1),0),e=t>LH[5]+.12;ac(JK,{x:X-1.15,z:-1.5,y:-.02+hop(t,LH[5],.2,.15),r:e?.15:.85,ra:e?.3:1.7+j*.5,la:e?.3:1.3+j*.6,rz:-.05,lz:e?.3:-.2,brow:e?-.4:.8,wide:e?1.4:.7,talk:e?.5:0,sweat:1,hz:j*.1});cam([X-.35+LH.reduce((s,h)=>s+shake(t,h,.07,.2),0)+shake(t,c1+.2,.12),2.9,mix(7.6,6.7,k)],[X-.35,2.35,-2.4]);return{sx:X}});
sfx('slam',c1+.2,1);['click','knock','click','slide','click','bam'].forEach((s,i)=>sfx(s,LH[i],i==5?1:1.3,s=='knock'?{n:1}:s=='slide'?{}:{}));LH.slice(0,5).forEach(h=>sfx('stamp',h,.4));
const MOON=P.grp(),SUN=P.grp(),STR=[];{const f=(g,r,c)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,.2,24),glow(c));o.rotation.x=Math.PI/2;g.add(o)};f(MOON,1.7,0xfff6d0);bx(MOON,.5,.5,.1,glow(0xe6d9a4),-.5,.5,.12);bx(MOON,.35,.35,.1,glow(0xe6d9a4),.6,-.2,.12);bx(MOON,.28,.28,.1,glow(0xe6d9a4),-.3,-.8,.12);f(SUN,1.7,0xffd23f);for(let i=0;i<10;i++){const b=bx(SUN,.3,.9,.1,glow(0xffd23f),Math.sin(i/10*TAU)*2.4,Math.cos(i/10*TAU)*2.4);b.rotation.z=-i/10*TAU}}for(let i=0;i<24;i++)STR.push(P.box(.13,.13,.05,glow(0xffffff)));
shot(n-.12,L(9),(t,k)=>{const nt=t>=n+.12,dn=seg(t,n-.12,n+.12),up=back(seg(t,n+.12,cm+.12)),X=xj;if(!nt)put(SUN,{x:X-1.4,y:mix(10,2.5,dn*dn),z:-9});else{put(MOON,{x:X-1.4,y:mix(3,10,up),z:-9,rz:(1-up)*2});STR.forEach((s,i)=>put(s,{x:X-6+rnd(i)*12,y:8+rnd(i+4)*8,z:-10,s:back(seg(t,n+.2+rnd(i+7)*.5,n+.4+rnd(i+7)*.5))+.001+.25*Math.sin(t*6+i)}))}
 cam([X,4,mix(21.5,20.5,k)],[X,5.1,0]);return{sx:X,mood:nt?(t<n+.2?'dawn':'night'):'dawn'}});sfx('slide',n-.1,.7);sfx('bingbong',cm+.05,.5);sfx('cricket',cm+.35,1)}

/* 9/10: the window (own little set) */
const WX=-300,WL=lampL(0,0,0,9,8),FL=lampL(0,0,0,11,9),WN=P.grp();{const c=0x86b8ea;bx(WN,14,8,.3,c,0,-2.5);bx(WN,14,6,.3,c,0,7.3);for(const s of[-1,1]){bx(WN,6,3,.3,c,s*4.7,2.9);bx(WN,.2,3,.42,0xffffff,s*1.75,2.9)}bx(WN,3.9,.2,.42,0xffffff,0,4.4);bx(WN,4.1,.24,.7,0xffffff,0,1.42,.1);bx(WN,8,8,.1,glow(0xe9b45e),0,3,-3);bx(WN,3.7,.45,.5,0xa8603a,0,1.05,.25);for(let i=0;i<8;i++)bx(WN,.24,.26,.24,[0xffd23f,0xff6b6b,0xffffff][i%3],-1.55+i*.44,1.38,.4)}
const CU=[-1,1].map(s=>{const g=P.grp();for(let i=0;i<5;i++)bx(g,.36,3,.1+.08*(i%2),i%2?0x7b5ea7:0x8f72bb,-s*.36*(i),0);return g}); // origin = outer edge
const curtains=(l,r)=>[l,r].forEach((o,i)=>put(CU[i],{x:WX+(i?1.62:-1.62),y:2.95,z:-.3,s:[mix(1.02,.22,o),1,1]}));
{const p=W_(9,'peep'),w=W_(9,'window'),dt=W_(9,'di',1)-.1,tx=W_(9,'taxi'),en=W_(9,'engine')-.1,rn=W_(9,'run'),X=xj;
shot(L(9),dt,(t,k)=>{put(WN,{x:WX});put(WL,{x:WX,y:3,z:2.2});const o=out(seg(t,p-.05,p+.2)),f=back(seg(t,w,w+.2));curtains(.68*o,.85*out(seg(t,w-.05,w+.15)));ac(JK,{x:WX-.62,z:-1.0,y:.5-(1-o)*.5,r:.05,hz:.1*Math.sin(t*2),brow:-.9,wide:.5,px:Math.sin(t*6),la:2.2,ra:0,lz:.1,sweat:1});ac(FZ,{x:WX+.85,z:-1.35,y:mix(-3,.2,f),wide:1.7,talk:.1,brow:-.5,hz:-.12,vis:t>w});cam([WX,2.9,mix(8.6,7.4,k)],[WX,2.5,0]);return{mood:'night',sx:WX}});sfx('slide',p-.05,.6);sfx('pop',w,.8);
const cab=(t,x,o)=>taxi(x,{y:Math.abs(Math.sin(t*24))*.035,rz:Math.sin(t*31)*.006,spin:0,lights:1,...o});
shot(dt,en,(t,k)=>{const z=io(seg(t,tx+.2,W_(9,'deh')+.1));cab(t,X+1);rd(TM,TX,0,{turn:1.1,y:-.02,la:.9,ra:2.3+Math.sin(t*8)*.3*(t>W_(9,'still')),rz:.3,wide:1.6,talk:.05,brow:-.2,blink:t>en-.5&&t<en-.38});for(let i=0;i<5;i++){const q=(t*.9+i/5)%1;put(PUFF[i],{x:X+3.9+q*1.2,y:.4+q*1.6,z:9.8,s:.3+q*.6,rz:q*3})}
 cam([X+mix(-.6,.35,z)+shake(t,dt,.12),3,mix(24.4,18.4,z)],[X+mix(-.6,.35,z),mix(2.4,2.2,z),9.6]);return{mood:'night',sx:X}});sfx('sting',dt+.02,.8);sfx('idle',dt+.1,.5,{d:4.2});
shot(en,L(10),(t,k)=>{const r=t>rn,j=r?1:.4;cab(t,X,{z:8.5,yaw:Math.PI/2,rz:0,front:1,y:Math.abs(Math.sin(t*26))*.09*j});TX.rotation.z=Math.sin(t*33)*.03*j;rd(TM,TX,0,{turn:0,r:0,la:1.3,ra:1.3,lz:-.1,rz:-.1,wide:1.5,brow:0,hz:Math.sin(t*3)*.08,blink:t>rn+.5&&t<rn+.62});for(let i=0;i<10;i++){const q=(t*1.1+i/10)%1,s=i%2?1:-1;put(PUFF[i],{x:X+s*(1.2+q*.9+rnd(i)*.3),y:.3+q*3.2,z:5.4,s:(.5+q*1.3)*(r?1.2:.8),rz:q*3+i})}
 cam([X+.0+shake(t,rn,.12),2.5,mix(21,19.6,k)],[X,1.35,9]);return{mood:'night',sx:X}});sfx('engine',rn,.6,{d:1});
const go=W_(10,'go'),dv=W_(10,'driver'),hk=E(10)+.22;
shot(L(10),L(11),(t,k)=>{put(WN,{x:WX});put(WL,{x:WX,y:3,z:2.2});curtains(1,1);const o=out(seg(t,L(10),go+.05)),h=t>hk,f=h?seg(t,hk+.12,hk+.3):0;ac(JK,{x:WX-.35,z:mix(-1.1,-.15,o),y:.62-f*.75+hop(t,hk,.15,.25),r:.05,noleg:1,lean:.28*o*(1-f),brow:h?-1:.9,...(h?{wide:.6,talk:.6}:say(t,go,E(10))),la:h?2.6:2.5+Math.sin(t*22)*.35,lz:h?-.1:.3,ra:h?2.6:.9,rz:h?-.1:.1,hz:Math.sin(t*20)*.05*(t>go)});ac(FZ,{x:WX+1.05,z:-1.7,y:.25,r:-.1,wide:1.6,brow:-.4,ra:2.4+Math.sin(t*9)*.3,rz:.3,la:0});
 cam([WX+shake(t,dv,.12)+shake(t,hk,.12),2.8,mix(8.6,7.8,k)],[WX,2.45,0]);ui(()=>bubble(t,hk,L(11),'BEEP!',[712,1110],{c:'#ffe066',dx:-330,dy:20,z:60}));return{mood:'night',sx:WX}});sfx('whoosh',L(10),.5);sfx('hornhorn',hk,.7)}

/* 11: he knows how this goes */
{const nah=W_(11,'nah'),mi=W_(11,'mi')-.12,bb=W_(11,'bomb'),X=xj-.2,CH=P.chair(0x3d7ea6),cx=X+.65,cz=13.2,r=-.95;
const bg=t=>{taxi(X+.6,{y:Math.abs(Math.sin(t*24))*.03,spin:0,lights:1})};
shot(L(11),mi,(t,k)=>{bg(t);put(CH,{x:cx,z:cz,r});ac(TM,{x:cx+.1*Math.sin(r),z:cz+.1*Math.cos(r),y:.95,sit:1,r,lean:-.15,hy:.5+(t>nah&&t<nah+.7?Math.sin((t-nah)*18)*.35:0),...say(t,nah,E(11)),brow:.1,blink:t<nah+.75&&t>nah-.1,la:t>nah?1.5+Math.sin((t-nah)*9)*.25:.9,lz:.25,ra:1.0});put(FOOT,{x:cx+Math.sin(r)*1.35,z:cz+Math.cos(r)*1.35,s:[1.15,1.5,1]});put(FL,{x:X-.6,y:3.2,z:16});put(CUP,{x:cx+.9,y:0,z:cz+.7,s:1});
 NT.slice(0,8).forEach((n,i)=>{const q=(t*.35+rnd(i))%1;put(n,{x:X-2+rnd(i+3)*4,y:5.5-q*5.5,z:12+rnd(i+5)*2,rx:t*2+i,rz:t+i})});cam([X,2.7,mix(22.2,21.2,k)],[X,1.35,13]);return{mood:'night',sx:X}});sfx('idle',L(11),.25,{d:2.6});
const FT=E(11)+.42;
shot(mi,L(99),(t,k)=>{taxi(X-.35,{y:Math.abs(Math.sin(t*24))*.03+hop(t,FT+.05,.25,.1),spin:0,lights:1});const u=back(seg(t,mi+.25,mi+.5))*(1-io(seg(t,FT-.22,FT-.02))),st=bb+.02,sp=FT+1.0,s=io(seg(t,sp-.35,sp)),z=io(seg(t,mi,bb)),x=X-.75;
 put(FL,{x:X-.2,y:3.3,z:17});put(CH,{x,z:12.95});put(FOOT,{x,z:14.5,s:[1.2,1.35,1]});
 ac(TM,{x,z:13,y:.95,sit:1,r:.05,...say(t,mi,E(11)),...(s>.5?{wide:.4,talk:.3}:{}),ra:mix(.6,2.5,u),rz:mix(.1,.5,u),la:mix(1.0,1.35,s),lz:mix(0,-.55,s),brow:s>.5?-.5:.1,hx:.05*s,hz:.05*Math.sin(t*2)*(1-s),blink:s>.8,px:t>st&&t<FT?.6:0});
 put(CUP,{x:x+mix(-.6,-.03,s),y:mix(1.36,1.5,s),z:13.86-.05*s,s:.9});
 // the passenger is already back in the taxi
 const f=back(seg(t,FT,FT+.2));if(t>FT)rd(FZ,TX,1,{turn:1.35,y:-.42-2*(1-f),wide:1.7,talk:.2,brow:-.7,ra:2.1+Math.sin(t*14)*.35,rz:.35,hz:.08*Math.sin(t*5)});
 stamps(t,[0,0,0,st]);CARD.free.scale.setScalar(t>st+.35?1+.16*Math.max(0,Math.sin((t-st)*9)):1);put(CARD,{x:X+.55,vis:u>0.02,y:mix(-.6,2.5,u)+hop(t,st,.14,-.1),z:13.95,r:-.04,rz:-.05+shake(t,st,.12,.4),s:.415});
 cam([X+shake(t,st,.09)+shake(t,FT+.05,.06),2.5,mix(mix(20.2,19.5,z),19.2,k)],[X,1.85,13.4]);ui(()=>{pow(t,st,...scr(X+.33,2.2,14),.7);bubble(t,FT+.3,L(99),'ready!',head(FZ),{c:'#ffe066',dx:-20,dy:70,z:52})});return{mood:'night',sx:X}});sfx('whoosh',mi+.25,.3);sfx('stamp',bb+.02,.8);sfx('pop',FT+.05,1);sfx('tada',FT+.1,.5);sfx('water',FT+1.0,.6);sfx('cricket',E(11)+.2,.3)}
