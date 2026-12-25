// Darin's yard is an airport. Kuminga (KU) sits in the same chair, with the same bag, in every airport shot from frame one.
const X=HOME.Darin.position.x,KX=X-1.1,KZ=2;
const D=manager('Darin'),DA=manager('Darin',{apron:0xffffff}),BA=wear(player('barnes',{}),{pillow:0x3d9be9}),KU=player('kuminga');
music({bpm:104,feel:'sneaky',key:-1});TAIL=2.4;
/* ---------- the gate: built once, on the lawn against the house ---------- */
const GATE=P.grp();
bx(GATE,7.6,.05,6.3,0x8fa3b8,0,.03,4).castShadow=false;for(let i=0;i<6;i++)bx(GATE,.05,.02,6.3,0x7d92a8,-3+i*1.2,.06,4).castShadow=false;bx(GATE,7.6,.02,.16,0xffd23f,0,.07,6.7).castShadow=false;
bx(GATE,4.5,2.5,.12,0xe9edf0,-1.5,2.25,.45);for(let i=0;i<3;i++)bx(GATE,1.34,2.2,.05,glow(i%2?0xa9e0f5:0x9fd8ef),-2.94+i*1.44,2.25,.52);for(let i=0;i<3;i++){const s=bx(GATE,.12,1.5,.02,glow(0xd8f3fc),-3.1+i*1.44,2.4,.56);s.rotation.z=-.5}
bx(GATE,.14,3.9,.14,0x4a5058,-3.1,1.95,.75);bx(GATE,.14,3.9,.14,0x4a5058,.2,1.95,.75);
const seatRow=(xs,z,c)=>{const w=xs.length,cx=(xs[0]+xs[w-1])/2;bx(GATE,w*1.05,.12,.16,0x5a646d,cx,.5,z);for(const x of xs){bx(GATE,.9,.14,.86,c,x,.72,z);bx(GATE,.9,.95,.12,c,x,1.3,z-.42)}for(let i=0;i<=w;i++)bx(GATE,.09,.5,.7,0xcfd6db,xs[0]-.5+i*1.0,.98,z);for(const s of[-1,1])bx(GATE,.12,.5,.6,0x5a646d,cx+s*(w/2-.3),.25,z)};
seatRow([-3.1,-2.1,-1.1],KZ,0x2f4d7a);seatRow([1.9,2.9],4.6,0x2f4d7a);
const gs=P.text(['GATE 1'],1.9,.6,{bg:'#ffd23f'});
const SPK=P.grp();bx(SPK,.14,4.3,.14,0x4a5058,0,2.15);SPK.h=G(SPK,0,4.1,.1);bx(SPK.h,.45,.45,.4,0x8d99a1,0,0,0);for(const[a,b,d,z,c]of[[.72,.22,.6,.5,0xe9edf0],[.6,.6,.04,.8,0x5a646d],[.24,.16,.14,.86,0xffd23f]]){const q=new T.Mesh(new T.CylinderGeometry(a,b,d,18),m(c));q.rotation.x=Math.PI/2;q.position.z=z;q.castShadow=true;SPK.h.add(q)}
const bo=(l,o={})=>P.text(l,3.5,1.45,{bg:'#15181f',c:'#ffd23f',edge:'#3a4250',...o});
const B={arr:bo(['ARRIVALS','BARNES 1 PM']),land:bo(['ARRIVALS','BARNES HERE!'],{c:'#8dffa0'}),night:bo(['DEPARTURES','- - - - -']),board:bo(['JAMES','BOARDING!'],{c:'#8dffa0'}),gone:bo(['JAMES','GONE'],{c:'#ff7b7b'}),ku:bo(['KUMINGA','3 DAYS LATE'],{c:'#ff7b7b'}),who:bo(['KUMINGA','WHO?'],{c:'#ff7b7b'})};
const NAME=P.text(['DARIN AIRPORT'],5.6,1.15,{bg:'#264653',c:'#ffffff',edge:'#ffd23f'});
const BAG=P.grp();bx(BAG,1.05,.5,.5,0xf47c2c,0,.25);for(const s of[-1,1])bx(BAG,.1,.52,.52,0x7a3a10,s*.28,.25);bx(BAG,.5,.06,.08,0x7a3a10,0,.6);for(const s of[-1,1])bx(BAG,.06,.14,.08,0x7a3a10,s*.22,.54);
const BIRD=P.grp();const NEST=P.grp();bx(NEST,.6,.14,.5,0x8a6238,0,.07);bx(BIRD,.32,.26,.3,0x5aa9e6,0,.26);bx(BIRD,.22,.2,.2,0x5aa9e6,.08,.46,.05);bx(BIRD,.1,.06,.12,0xffa62b,.1,.45,.2);bx(BIRD,.05,.05,.02,0x15161a,.02,.5,.16);
// before the reveal he is head-down in a magazine so he never pulls the eye; o.up = he is awake and in the scene
const MAG=P.grp();for(const q of[-1,1]){const p=bx(MAG,.44,.6,.03,0x9fb0bd,q*.215,.3);p.rotation.y=q*.22;const l=bx(MAG,.26,.07,.03,0x7d8f9d,q*.215,.44,.02);l.rotation.y=q*.22}
const kum=(t,o={},up)=>{if(!up)put(MAG,{x:KX,y:1.4,z:KZ+.86,rx:-.3});act(KU,{x:KX,z:KZ+.05,y:.79,sit:1,la:up?.85:1.15,ra:up?.85:1.15,lz:-.12,rz:-.12,hx:up?0:.3,wide:up?1:.4,py:up?0:-1,hz:up?Math.sin(t*.9)*.05:0,blink:t%3.1<.13,...o});put(BAG,{x:KX,y:.93,z:KZ+.62,s:o.bag||1})};
// the whole set. b = which board, o.k = Kuminga's pose
const gate=(t,b,o={})=>{put(GATE,{x:X});put(gs,{x:X+1.3,y:3.6,z:.5});put(SPK,{x:X+3.2,z:1.7});SPK.h.scale.setScalar(o.spk||1);SPK.h.rotation.z=o.spr||0;put(B[b],{x:X-1.45,y:3.75,z:.8,rx:o.flip||0});if(o.name!==0)put(NAME,{x:X,y:5.35+(o.ny||0),z:1.1,rz:o.nr||0});kum(t,o.k,o.up);if(o.bird){hold(KU,NEST,'head',0,-.05,0);if(o.pop)hold(KU,BIRD,'head',0,-.05-.45*(1-o.pop),0)}};
/* ---------- little plane: nose +x, door on the camera side ---------- */
const PL=P.grp();{const w=0xf4f6f8,c=0xe4572e;bx(PL,4.6,2.3,2,w,0,2);bx(PL,4.62,.3,2.02,c,0,1.5);bx(PL,.8,1.7,1.7,w,2.6,1.85);bx(PL,.35,1,1,c,3.1,1.8);bx(PL,1,1.5,1.4,w,-2.7,2.2);bx(PL,.9,1.7,.2,c,-2.85,3.6);bx(PL,.8,.12,3.2,c,-2.9,2.8);bx(PL,1.3,.14,6.4,0xd6dade,-.3,2.55);bx(PL,.5,.6,1.7,0x8fd3ee,2.25,2.6);
 bx(PL,1.15,2,.06,0x2b2f3a,1.15,2.02,1.0);for(let i=0;i<2;i++)bx(PL,.5,.55,.06,0x8fd3ee,-.4-i*.95,2.35,1.01);
 PL.pr=G(PL,3.32,1.8,0);bx(PL.pr,.08,2.2,.2,0x2b2f3a);bx(PL.pr,.08,.2,2.2,0x2b2f3a);for(const[x,z]of[[1.9,0],[-.7,.8],[-.7,-.8]]){const q=new T.Mesh(new T.CylinderGeometry(.38,.38,.28,12),m(0x1d1f24));q.rotation.x=Math.PI/2;q.position.set(x,.4,z);q.castShadow=true;PL.add(q);bx(PL,.12,.5,.12,0x8d99a1,x,.75,z)}}
const ST=P.grp();for(let i=0;i<4;i++)bx(ST,1.1,.25*(i+1),.4,0xffd23f,0,.125*(i+1),1.4-i*.4);
const plane=(t,p,spin=1)=>{put(PL,p);PL.pr.rotation.x=spin?t*31:.4};
const PX=X+3.5,PZ=8;
/* ---------- props ---------- */
const FL=P.flowers(),WAND=[0,1].map(()=>{const g=P.grp();bx(g,.12,.3,.12,0x22252e,0,-.1);bx(g,.17,.75,.17,glow(0xff7a2a),0,-.6);return g});
const PH=P.phone(),CASE=P.suitcase(0x7b4fa3,3),plate=()=>{const g=P.grp();const a=new T.Mesh(new T.CylinderGeometry(.55,.4,.09,16),m(0xffffff));a.position.y=.05;g.add(a);return g};
const PLT=plate(),PANC=P.grp(),EGG=P.grp();for(let i=0;i<3;i++)bx(PANC,.6,.1,.5,i%2?0xe0a050:0xc98236,-.12,.06+i*.1);bx(PANC,.16,.07,.16,0xfff0a0,-.12,.4);bx(EGG,.62,.05,.5,0xffffff,0,.03);bx(EGG,.24,.12,.22,0xffc21a,0,.09);
const PETAL=[];for(let i=0;i<12;i++)PETAL.push(P.box(.16,.05,.16,[0xff5a7a,0xffd23f,0xffffff][i%3]));
// queue barriers
const Q=P.grp();for(const z of[5.9,7.4])for(let i=0;i<4;i++){const x=(z<6?-1.9:-.7)+i*.87;bx(Q,.1,1,.1,0xd6dade,x,.5,z);bx(Q,.32,.06,.32,0x8d99a1,x,.03,z);if(i<3)bx(Q,.87,.12,.04,0xe4335a,x+.43,.9,z)}
const petals=(t,a,x,y,z)=>PETAL.forEach((p,i)=>{const q=t-a;if(q>0&&q<2.2)put(p,{x:x+(rnd(i)-.5)*4*Math.min(q,1),y:Math.max(.1,y+q*(2+rnd(i+4)*2)-q*q*3),z:z+(rnd(i+8)-.3)*1.6*Math.min(q,1),rx:t*5+i,rz:t*4})});
/* ---------- rooms ---------- */
const R1=room({wall:0xf6d9a8,floor:0xa9744a,window:-3.3,rug:0xc8553d,h:9}),TB=P.table(0x8a5a3a,3.4,1.5),CH=P.chair(0xe0a050),CK=P.clock(),TURK=P.grp();
{bx(TURK,1.7,.1,1,0xe9edf0,0,.05);bx(TURK,1.05,.6,.75,0xb5672c,0,.4);bx(TURK,.8,.2,.55,0xc97a38,0,.75);for(const s of[-1,1]){bx(TURK,.28,.28,.5,0xa05a24,s*.6,.4,.2);bx(TURK,.12,.12,.3,0xffffff,s*.6,.42,.55)}for(let i=0;i<8;i++)bx(TURK,.2,.14,.2,i%2?0x57b85f:0xe4335a,-.7+i*.2,.16,.42)}
const R2=room({wall:0xbcd7ee,floor:0xb98a5a,window:-2.9,h:13}),BED=P.bed(0xf07ca0),SWAN=P.grp();bx(SWAN,.6,.3,.45,0xffffff,0,.15);bx(SWAN,.14,.6,.14,0xffffff,-.25,.5);bx(SWAN,.3,.16,.16,0xffffff,-.36,.8);bx(SWAN,.12,.08,.1,0xffa62b,-.55,.78);
const WB=P.grp();for(let i=0;i<4;i++)bx(WB,.24,.3+i*.25,.12,0x2b2f3a,-.5+i*.34,(.3+i*.25)/2);{const a=bx(WB,1.7,.17,.14,0xe02f2f,0,.5,.1);a.rotation.z=.7;const b=bx(WB,1.7,.17,.14,0xe02f2f,0,.5,.1);b.rotation.z=-.7}

/* 0: the yard is an airport */
const ap=W_(0,'airport');
const s0=(t,k)=>{const hit=t>ap,y=hit?0:9*(1-seg(t,ap-.22,ap)**2);
 gate(t,'arr',{name:t>ap-.22?1:0,ny:y,nr:hit?Math.sin((t-ap)*24)*.07*(1-seg(t,ap,ap+.7)):0});
 const w=Math.sin(t*6);act(D,{x:X+1.1,z:4.9,r:-.1,la:hit?2.7:2.1+w*.65,ra:hit?2.7:2.1-w*.65,lz:.35,rz:.35,wide:1.5,talk:hit?.6:.15,brow:-.6,y:hop(t,ap,.35,.35),hy:hit?0:w*.3});hold(D,WAND[0],'l');hold(D,WAND[1],'r')};
shot(0,ap-.45,(t,k)=>{s0(t,k);cam([X+.3,2.9,mix(17.2,15.4,k)],[X+.1,2.45,3]);return{sx:X}});
shot(ap-.45,L(1),(t,k)=>{s0(t,k);cam([X+.3+shake(t,ap,.2,.5),3.1,mix(21,20.2,k)],[X+.1,3.2,3]);if(t>ap)burst(t,ap,X,5.2,1.8,{c:0xe9d9c0,n:16,s:.9});ui(()=>pow(t,ap,...scr(X,5.9,1.4),1.4));return{sx:X}});
sfx('plane',.2,.35,{d:2});sfx('whoosh',ap-.3,.7);sfx('slam',ap,1.1);sfx('ding',ap+.3,.6);

/* 1: Barnes lands, Darin runs out */
{const ld=W_(1,'land'),dr=W_(1,'darin')-.1,wl=W_(1,'welcome')-.12,hm=W_(1,'home');
shot(L(1),dr,(t,k)=>{gate(t,'arr');const q=out(seg(t,L(1),ld-.05)),px=mix(PX-17,PX,q),y=5*(1-seg(t,L(1),L(1)+.75))**2+hop(t,L(1)+.75,.3,.6);
 plane(t,{x:px,y,z:PZ,rz:.18*(1-q)},t<ld+.3);if(t>L(1)+.72)burst(t,L(1)+.72,px-1,.1,PZ+1,{c:0xcfc3b0,n:14});
 if(t>ld-.05){put(ST,{x:PX+1.15,z:PZ+1.05,s:[1,back(seg(t,ld-.05,ld+.12)),1]});act(BA,{x:PX+1.15,y:1.0,z:PZ+1.35,r:-.15,sq:1-.3*Math.sin(seg(t,ld+.05,ld+.4)*Math.PI),vis:t>ld+.03,la:0,ra:.1,brow:.1,blink:t>ld+.5&&t<ld+.62})}
 cam([X+2.1+shake(t,L(1)+.75,.2,.4),4,mix(28.5,27,k)],[X+1.75,2.6,6]);return{sx:X+2}});
shot(dr,wl,(t,k)=>{const op=back(seg(t,dr,dr+.18)),run=seg(t,dr+.12,wl);gate(t,'land');HOME.Darin.pivot.rotation.y=1.75*op;HOME.Darin.lamp.visible=true;
 act(D,{x:X+mix(1.3,.75,run),z:mix(-.6,7.2,run),r:-.05,walk:t*15,la:1.9,ra:2.0,lz:-.1,rz:.1,wide:1.7,talk:.6,brow:-1,lean:.18});hold(D,FL,'r',0,.1,0,[Math.PI,0,0]);
 cam([X+.35,2.8,mix(16.2,17,k)],[X+.05,2.35,4]);return{sx:X}});
shot(wl,L(2),(t,k)=>{const s=seg(t,hm-.12,hm+.02);gate(t,'land');act(D,{x:X+1.0,z:6.3,r:.75,la:1.3,ra:mix(1.1,1.75,s),lz:.3,rz:-.1,...say(t,wl,E(1)),brow:-1,lean:.1+.12*s,y:Math.abs(Math.sin(t*9))*.1});hold(D,FL,'r',0,0,.15,[Math.PI/1.6,0,0]);
 act(BA,{x:X+2.75,z:6.5,r:-.3,lean:-.14*s,brow:.35,wide:.7,blink:t>hm&&t<hm+.35,hx:-.1*s,px:-.4*(t>hm+.35),hz:.05});if(t>hm)petals(t,hm,X+1.9,2.4,6.8);
 cam([X+2.2,2.6,mix(18.4,17.2,k)],[X+1.15,2.35,5]);return{sx:X+1}});
sfx('screech',L(1)+.72,.6);sfx('thud',L(1)+.75,1);sfx('boing',ld,.6);sfx('slam',dr,.8);sfx('steps',dr+.15,.8,{n:10,gap:.17});sfx('splat',hm,.6);}

/* 2: the neck pillow will not come off */
const pi=W_(2,'neck');
const s2=(t)=>{const pull=seg(t,L(2)+.15,pi-.05),sn=t>pi,q=seg(t,pi,pi+.35);gate(t,'land');
 act(BA,{x:X+1.25+(sn?hop(t,pi,.3,-.15):pull*.22),z:6.2,r:.1,fall:sn?Math.sin((t-pi)*22)*.09*(1-seg(t,pi,pi+.6)):-pull*.16,brow:.4,wide:.75,la:0,ra:0,py:-.2,blink:t>pi+.55&&t<pi+.68});
 act(D,{x:X+2.65+(sn?out(q)*.35:pull*.28),z:6.0,y:sn?.22+hop(t,pi,.35,.9):0,sit:sn,r:sn?-.3:-1.15,hz:sn?Math.sin(t*13)*.14:0,la:sn?2.6:1.75,ra:sn?2.6:1.75,lz:sn?.5:-.1,rz:sn?.5:-.1,fall:sn?-.12*Math.sin(q*3.14):-.28*pull,wide:sn?1.3:.8,talk:sn?1-q*.6:.35,brow:sn?-1:.9,sweat:!sn})};
shot(L(2),L(3),(t,k)=>{s2(t);const z=io(seg(t,pi,pi+.3));cam([X+1.95+shake(t,pi,.15,.4),2.7,mix(17,17.6,z)-.7*k],[X+mix(1.0,1.45,z),2.35,4.5]);ui(()=>pow(t,pi,...scr(X+1.25,2.3,6.6),1.1));return{sx:X+1}});
sfx('creak',L(2)+.3,.7);sfx('boing',pi,1.1);sfx('bonk',pi+.35,.9);

/* 3: dinner, he watches the clock */
{const x=R1.x,di=W_(3,'dinner'),sc=W_(3,'scottie')-.1,ck=W_(3,'clock');
const set=(t)=>{put(R1,{x});put(TB,{x,z:1.6});put(CK,{x:x+.9,y:4.25,z:-3.3,s:1.1});const f=t>sc?(t-sc)*5:0;CK.mh.rotation.z=-1-f*1.6;CK.hh.rotation.z=-2.2-f*.13};
shot(L(3),sc,(t,k)=>{set(t);const d=seg(t,di-.2,di);put(CH,{x:x+.95,z:.3});act(BA,{x:x+.95,z:.35,y:.85+hop(t,di,.25,.18),sit:1,r:-.1,la:.5,ra:.5,brow:.2,wide:.7,hy:.1,py:-.4});
 put(TURK,{x:x-.1,y:mix(3.0,1.18,d*d)+hop(t,di,.2,.12),z:1.75,s:1.05});act(DA,{x:x-1.05,z:.55,r:.35,la:mix(2.6,1.2,d),ra:mix(2.6,1.2,d),wide:1.7,talk:.3,brow:-.8,y:hop(t,di,.3,.25)});
 cam([x+shake(t,di,.16,.4),2.9,mix(11.4,10.4,k)],[x,2.3,.5]);ui(()=>pow(t,di,...scr(x,1.6,2.2),1));return{sx:x}});
shot(sc,L(4),(t,k)=>{set(t);put(CH,{x:x+.1,z:.3});act(BA,{x:x+.1,z:.35,y:.85,sit:1,r:.12,hx:-.28,hy:.12+Math.sin(t*3)*.04,la:.7,ra:.7,lz:-.2,rz:-.2,px:.7,py:1,brow:-.3,wide:.6});put(TURK,{x:x-.2,y:1.18,z:1.95,s:.8});
 const j=t>ck?1:0;act(DA,{x:x-1.35,z:-.4,r:.5,la:1.2,ra:1.4,wide:mix(1.6,.6,j),brow:-.8,hx:j*-.15,hy:j*.3});CK.scale.setScalar(1.1+.25*back(seg(t,ck-.05,ck+.15)));CK.rotation.z=j*Math.sin(t*40)*.05;CK.position.x=x+1.0;CK.position.y=4.75;
 cam([x-.1,2.7,mix(9.8,9,k)],[x-.05,2.95,.2]);return{sx:x}});
sfx('slam',di,1);sfx('ding',di+.12,.6);sfx('tick',sc,1,{n:5});sfx('ding',ck,.5);}

/* 4: the bedroom, the wifi */
{const x=R2.x,be=W_(4,'bedroom'),sc=W_(4,'scottie')-.1,wi=W_(4,'wifi');
shot(L(4),sc,(t,k)=>{put(R2,{x});put(BED,{x:x+.1,z:-1.2});put(SWAN,{x:x+.1,y:.86,z:.1,s:1.15*back(seg(t,be-.1,be+.12))});
 act(D,{x:x-1.35,z:1,r:.45,la:t>be?2.4:.3,ra:t>be?1.7:.3,lz:.45,rz:.45,wide:1.7,talk:.35,brow:-.8,y:hop(t,be,.35,.3),hz:.08});act(BA,{x:x+1.45,z:1.1,r:-.3,hy:-.1,ra:1.25,rz:-.25,hx:.25,py:-1,brow:.2,wide:.6});hold(BA,PH,'r',0,-.05,.2,[1.3,0,0]);
 cam([x,2.9,mix(12.2,11.2,k)],[x,2.3,.4]);return{sx:x}});
shot(sc,L(5),(t,k)=>{const g=seg(t,sc,wi),sw=Math.sin((t-sc)*4.2),no=t>wi;put(R2,{x});put(BED,{x:x+.1,z:-1.2});
 act(BA,{x:x+.2+(no?0:sw*.55),z:-.35,y:.85+Math.abs(Math.sin(t*8.4))*(no?.03:.22),r:no?.05:sw*.35,ra:2.95,rz:no?.12:.1+sw*.35,la:.2,lz:.5,hx:-.2,py:.8,px:.4,...say(t,sc,E(4)),brow:no?.9:-.3});hold(BA,PH,'r',0,-.2,.05,[Math.PI,0,0]);
 act(D,{x:x-1.3,z:1.1,r:.55,wide:no?.6:mix(1.6,.9,g),brow:-1,la:no?0:.4,ra:no?0:.4,hy:.2,hx:-.12,sq:no?.94:1,lean:no?.12:0});
 if(no)put(WB,{x:x+1.35,y:2.7,z:.4,s:1.05*back(seg(t,wi,wi+.18)),rz:Math.sin(t*7)*.05});
 cam([x,2.9,mix(12.6,11.4,k)],[x,2.75,.2]);return{sx:x}});
sfx('tada',be,.6);sfx('boing',sc+.4,.4);sfx('zap',wi,.6);sfx('sad',E(4)+.15,.8);}

/* 5: three days later, bing bong */
{const th=W_(5,'three')-.12,bb=W_(5,'bing'),bo2=W_(5,'bong'),fl=W_(5,'flight')-.15,ja=W_(5,'james'),nw2=W_(5,'now')-.25;
shot(L(5),bb-.15,(t,k)=>{const d=t-L(5),n=Math.floor(d/.4)%2,end=t>bb-.75;gate(t,'night',{bird:t>L(5)+1.2,k:{blink:1}});cam([X+1.2,2.9,mix(17.4,16.6,k)],[X+1.0,2.9,2.6]);ui(()=>later(t,th,bb-.62,'*THREE *DAYS','LATER'));return{mood:end?'dawn':n?'night':'day',sx:X}});
shot(bb-.15,fl,(t,k)=>{const p=Math.max(hop(t,bb,.3,1),hop(t,bo2,.35,1)),up=back(seg(t,bb+.05,bb+.25));gate(t,'night',{bird:1,spk:1.5+.45*p,spr:p*.1*Math.sin(t*60),k:{hx:.3-.35*up,hy:.35*up,brow:-.6,px:.8,py:.6}});
 cam([X+1.4+shake(t,bb,.1,.3)+shake(t,bo2,.1,.3),3.2,mix(17.6,16.8,k)],[X+1.2,3.1,1.8]);ui(()=>{const c=scr(X+3.2,4.1,2.5);pow(t,bb,...c,.9);pow(t,bo2,...c,1.1)});return{mood:'dawn',sx:X}});
shot(fl,nw2,(t,k)=>{const f=seg(t,ja-.25,ja-.02),done=f>=.5;gate(t,done?'board':'night',{bird:1,flip:done?(1-f)*2.8:-f*2.8});act(DA,{x:X+1.25,z:3.3,r:-.45,hx:-.22,hy:-.25,px:-.5,py:1,brow:-1.3,wide:t>ja?1.1:.7,talk:t>ja?1:.1,la:1.5,ra:1.5,lz:-.25,rz:-.25,y:hop(t,ja,.3,.3)});put(PLT,{x:X+.85,y:1.5+hop(t,ja,.3,.2),z:4.15});put(PANC,{x:X+.9,y:1.58+hop(t,ja,.32,.4),z:4.15});cam([X+.1,3.1,mix(15.6,14.6,k)],[X-.25,3.1,2]);ui(()=>pow(t,ja,...scr(X-1.4,4.5,1),.75));return{sx:X}});
shot(nw2,L(6),(t,k)=>{const o=nw2+.25,op=back(seg(t,o,o+.12)),r=seg(t,o+.05,L(6)-.1);gate(t,'board',{bird:1});HOME.Darin.pivot.rotation.y=1.85*op;HOME.Darin.lamp.visible=true;
 act(BA,{x:X+mix(1.3,1.0,r),z:mix(-1,8.6,r),walk:t*17,r:.05,la:1.2,ra:.2,lz:.2,lean:.2,brow:-.7,wide:1.5,talk:.35,vis:op>.05});hold(BA,CASE,'r',.2,-.8,0,[0,Math.PI/2,0]);
 if(t>o)burst(t,o,X+1.3,1,.8,{c:0xffffff,n:12,s:.8});cam([X+.3+shake(t,o,.16,.4),2.8,mix(16.4,17.4,k)],[X+.1,2.35,4]);return{sx:X}});
sfx('boom',th,.8);sfx('whoosh',th+.9,.5);sfx('bingbong',bb,1);sfx('click',ja-.2,.8);sfx('ding',ja,.5);sfx('slam',nw2+.25,1);sfx('steps',nw2+.35,.8,{n:9,gap:.16});silence(L(5),bb+1.2)}

/* 6: he chases him through the queue ropes */
const zig=q=>{q=cl(q);const p=[[-2.6,5.1],[2.1,5.1],[2.1,6.65],[-1.75,6.65],[-1.75,8.3],[3,8.3]],n=[4.7,1.55,3.85,1.65,4.75];let d=q*16.5;for(let i=0;i<5;i++){if(d<=n[i]||i==4){const f=Math.min(1,d/n[i]);return[mix(p[i][0],p[i+1][0],f),mix(p[i][1],p[i+1][1],f),Math.atan2(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1])]}d-=n[i]}};
{const sc=W_(6,'scottie')-.12,br=W_(6,'breakfast');
shot(L(6),sc,(t,k)=>{gate(t,'board',{bird:1});put(Q,{x:X});const a=zig(.12+k*.8),b=zig(-.04+k*.8);
 act(BA,{x:X+a[0],z:a[1],r:a[2]*.8,walk:t*17,la:1.1,lean:.16,brow:-.5,wide:1});hold(BA,CASE,'r',.1,-.8,0,[0,Math.PI/2,0]);
 act(D,{x:X+b[0],z:b[1],r:b[2]*.8,walk:t*18,la:1.6,ra:1.6,lz:-.2,rz:-.2,lean:.12,wide:1.4,talk:.6,brow:-1,sweat:1});hold(D,PLT,'r',-.45,-.05,.05,[1.45,0,0]);hold(D,PANC,'r',-.45,-.05,.12,[1.45,0,0]);
 cam([X+.1,4.3,mix(20.6,19.6,k)],[X,2.3,5]);return{sx:X}});
shot(sc,L(7),(t,k)=>{const f=seg(t,br,br+.32),u=seg(t,sc+.1,br-.2),dn=t>br+.3;gate(t,'board',{bird:1});plane(t,{x:X+4.75,z:4.7,s:[-.92,.92,.92]});put(ST,{x:X+3.65,z:5.75,s:.9});
 act(BA,{x:X+3.6,z:mix(8.6,6,u),y:u*.95,r:Math.PI-.25,walk:u<1?t*12:null,vis:t<br+.15});hold(BA,CASE,'r',.1,-.8,0,[0,Math.PI/2,0]);
 act(D,{x:X+1.3,z:9,r:.12,la:1.55,ra:1.55,lz:-.3,rz:-.3,...say(t,sc,E(6)),wide:1.4,brow:-1,lean:.15,y:hop(t,br,.3,.25),blink:dn&&t<br+.9,hx:dn?-.1:0});
 put(PLT,{x:X+1.35,y:1.55+hop(t,br,.3,.35),z:10.05,rx:.25});const F=br+.02,q=seg(t,F,br+.36);
 if(q<1)put(EGG,{x:X+1.35,y:1.68+Math.sin(q*Math.PI)*1.7+q*.8,z:mix(10.1,9.5,q),rx:.25+q*7.4});else hold(D,EGG,'head',0,-.52-.12*seg(t,br+.4,L(7)),.5,[Math.PI/2,0,.2]);
 cam([X+1.95,3,mix(20.8,20,k)],[X+1.55,2.4,8]);if(t>br+.36)ui(()=>pow(t,br+.36,...scr(X+1.35,2.5,9.5),.9));return{sx:X+1}});
sfx('steps',L(6),.8,{n:13,gap:.15});sfx('zip',br,.7);sfx('splat',br+.36,1)}

const s7=(t,k)=>{const bc=W_(7,'bloodclaat')-.15,wv=W_(7,'wave');const d=seg(t,wv+.25,wv+.95);gate(t,'gone',{bird:1});act(D,{x:X+1.45,z:6.4,r:.1,ra:mix(2.8,0,io(d)),rz:mix(.25+Math.sin(t*15)*.35,.06,d),la:0,wide:mix(1.3,.7,d),talk:.5*(1-d),brow:-1,hx:d*.2,hz:d*.12,py:mix(.9,-.4,d),sq:1-.08*d,lean:d*.12});hold(D,EGG,'head',0,-.14,0);
 cam([X+1.8,2.7,mix(17,15.4,k)],[X+.95,2.35,5]);return{sx:X+1}};
/* 7: gone. Not even a wave */
{const go=W_(7,'gone'),di=W_(7,'di')-.12,bc=W_(7,'bloodclaat')-.15,wv=W_(7,'wave');
shot(L(7),di,(t,k)=>{const q=seg(t,go-.35,go+1.05),w=t>go-.1;gate(t,t>go+.4?'gone':'board',{bird:1});plane(t,{x:X+4.75-q*q*15,y:q*q*12,z:mix(4.7,8,Math.min(1,q*2)),rz:-q*.4,s:[-.92,.92,.92]});
 act(D,{x:X+.75,z:5.2,r:mix(.75,-.5,seg(t,go,go+.5)),hx:-.2,la:2.4,ra:2.4+Math.sin(t*14)*.3,lz:.3,rz:.3,talk:.8,wide:1.2,brow:-1,fall:w?-.0*Math.sin(seg(t,go-.1,go+.9)*Math.PI):0,hy:.2});hold(D,EGG,'head',0,-.14,0);if(w)burst(t,go-.1,X+3.4,.2,7,{c:0xd9cfc0,n:20,s:1.2,d:1});
 cam([X+1.4+shake(t,go,.15,.7),3.2,mix(23,21.6,k)],[X+1.1,2.8,5]);return{sx:X+1}});
shot(di,bc,(t,k)=>{const x=X+6,y=17;put(PL2,{x,y:y+Math.sin(t*3)*.12,z:0,rz:.05+Math.sin(t*2.3)*.02});act(BA,{x:x,y:y+.15+Math.sin(t*3)*.12,z:-.55,r:.5,la:1.5,ra:1.5,lz:-.3,rz:-.3,hx:.22,py:-1,px:.2,brow:.1,wide:.7});put(PH,{x:x+.45,y:y+2.05+Math.sin(t*3)*.12,z:.15,s:1.3,r:-2.4,rx:-.2});
 for(let i=0;i<5;i++){const q=((t*1.5+i*.37)%1.6)/1.6;put(CLD[i],{x:x+6-q*12,y:y+(i%2?4.6:-.9)+rnd(i)*.7,z:-3+rnd(i+4)*2})}cam([x,y+2.6,mix(9.2,8.2,k)],[x,y+2.35,0]);return{sx:x}});
shot(bc,L(8),s7);
sfx('engine',L(7),.5,{d:1});sfx('plane',go-.3,.7,{d:1.6});sfx('whoosh',go,.9);sfx('click',go+.4,.5);sfx('whoosh',di,.4);sfx('slide',wv+.3,.7);silence(wv+.2,L(8))}
const PL2=P.grp();{const w=0xf4f6f8;bx(PL2,9,1.3,2,w,0,.55);bx(PL2,9.02,.3,2.02,0xe4572e,0,.75);bx(PL2,9,1.6,2,w,0,4.5);for(const s of[-1,1])bx(PL2,3.2,2.7,2,w,s*2.9,2.4);bx(PL2,2.8,2.7,.1,0x5a7f99,0,2.4,-1);for(const s of[-1,1])bx(PL2,.16,2.7,.2,0xb9c2c8,s*1.32,2.4,1);bx(PL2,2.7,.16,.2,0xb9c2c8,0,1.18,1);bx(PL2,2.7,.16,.2,0xb9c2c8,0,3.68,1)}
const CLD=[0,1,2,3,4].map(()=>{const g=P.grp();bx(g,2.4,.6,1,0xffffff);bx(g,1.3,.5,1,0xffffff,.2,.5);return g});

/* 8-9: he sits and bawls, then a voice */
const DX=X+1.9,sitD=(t,o={})=>act(D,{x:DX,z:4.65,y:.79,sit:1,r:.12,...o});
const cryCam=(z,l=0)=>cam([X+3.9+l,2.9,z],[X+.75+l*.6,2.3,4]);
{const em=W_(8,'empty'),bw=W_(8,'bawl')-.12;
shot(L(8),bw,(t,k)=>{const s=seg(t,L(8),L(8)+.35);gate(t,'gone',{bird:1});sitD(t,{y:.79+(1-s)*.6-hop(t,L(8)+.35,.2,.06),la:.4,ra:.4,hx:.35+Math.sin(t*5)*.05,brow:-1,wide:.7,tears:t>em-.4,talk:.1});cryCam(mix(17.5,15.6,k));return{mood:'grey',sx:X+1}});
shot(bw,L(9),(t,k)=>{gate(t,'gone',{bird:1});sitD(t,{hx:-.35,hy:Math.sin(t*7)*.1,la:1,ra:1,lz:.35,rz:.35,talk:1.1+Math.sin(t*24)*.25,wide:1.4,brow:-1,tears:1,big:2.2,blink:1,sq:1+.05*Math.sin(t*22)});cryCam(mix(14.4,13.6,k));return{mood:'grey',sx:X+1}});
sfx('thud',L(8)+.35,.6);sfx('sad',L(8)+.4,.7);sfx('cricket',em,.7);sfx('sniff',bw-.4,.8);sfx('water',bw,.5,{d:1.5})}
{const vo=W_(9,'voice')-.1,mr=W_(9,'mr')-.05,e=E(9);
const back9=(s,o,h)=>cam([DX+3*s-o,2.75,4.65+2.65*s+o],[DX-o*.45,2.3+h,4.65]);
shot(L(9),mr,(t,k)=>{const f=t>vo,h=back(seg(t,vo,vo+.25));gate(t,'gone',{bird:1,up:1,k:{hy:.8,brow:-.8,la:.85,ra:mix(.85,2.3,h),rz:mix(-.12,.95+Math.sin(t*11)*.25,h)}});sitD(t,{r:.45,hx:f?0:.35,hy:.3,la:.9,ra:.9,lz:-.2,rz:-.2,talk:f?.05:.4+.3*Math.sin(t*20),wide:f?.5:1,brow:f?-1.3:-.8,tears:!f,sq:f?1.04:1+.04*Math.sin(t*20),px:f?-1:0});back9(mix(2.45,2.2,k),0,0);return{mood:'grey',sx:X+1}});
 shot(mr,L(10),(t,k)=>{const q=io(seg(t,e+.05,e+.5)),p=io(seg(t,mr-.05,mr+.3));gate(t,'gone',{bird:1,up:1,k:{hy:.8,brow:-1,ra:2.3,rz:mix(.95,.5,p)+Math.sin(t*11)*.25,...say(t,mr,e+.1)}});sitD(t,{r:.45,hy:mix(.3,-1.2,q),px:-1,brow:-1.4,wide:.5,talk:.1,la:.4,ra:.4,sq:1.03});back9(mix(2.2,2.1,k),p*2.2,0);return{mood:'grey',sx:X+1}});
silence(vo-.3,L(10));sfx('gasp',e+.25,.8)}

/* 10: KUMINGA. Then the evidence: earlier shots, circled in red */
const ring=(t,a,p,r)=>{const k=out(seg(t,a,a+.28));g2.save();g2.lineCap='round';for(const[c,w]of[['#15120f',24],['#ff2d2d',14]]){g2.strokeStyle=c;g2.lineWidth=w;g2.beginPath();g2.ellipse(p[0],p[1],r,r*1.25,-.15,-1.9,-1.9+TAU*1.04*k);g2.stroke()}g2.restore()};
{const ku=W_(10,'kuminga'),c=W_(10,'same')-.12,b=W_(10,'same',1)-.12;
shot(L(10),c,(t,k)=>{gate(t,'gone',{bird:1,up:1,pop:back(seg(t,ku+.35,ku+.55)),k:{hy:0,hx:.0,hz:.0,brow:-.7,wide:1.2,ra:2.6+Math.sin(t*8)*.3,rz:.3}});cam([KX+shake(t,ku,.12,.5),2.7,mix(9.8,8.6,k)],[KX,2.35,KZ]);ui(()=>{pow(t,ku,...scr(KX,2.6,KZ+.5),1.5);flash(t,L(10))});return{sx:KX}});
shot(c,b,(t,k)=>{const f=1.6+(t-c)*.25,z=io(seg(t,c+.35,b-.1));s0(f);cam([mix(X+.3,KX+.25,z),2.8,mix(16.6,11.6,z)],[mix(X+.1,KX+.2,z),2.4,3]);ui(()=>{flash(t,c);ring(t,c+.2,scr(KX,1.75,KZ+.3),mix(120,175,z));pop2(t,c,b,'*DAY *1',W/2,1090,130)});return{sx:X}});
shot(b,L(11),(t,k)=>{const f=W_(7,'bloodclaat')+.2+(t-b)*.3,z=io(seg(t,b+.35,L(11)-.4));s7(f,0);cam([mix(X+1.8,KX+.55,z),2.75,mix(17,11.6,z)],[mix(X+1,KX+.3,z),2.35,mix(4.5,3,z)]);ui(()=>{flash(t,b);ring(t,b+.2,scr(KX,1.6,KZ+.6),mix(120,165,z));pop2(t,b,L(11),'*DAY *3',W/2,1090,130)});return{sx:X}});
sfx('sting',ku-.02,1.1);sfx('bam',ku,.6);sfx('pop',ku+.38,.7);for(const q of[c,b]){sfx('click',q,1);sfx('scratch',q+.22,.7)}}

/* 11: nobody called HIS flight */
{const my=W_(11,'my')-.1,e=E(11),fl=e+.55;
shot(L(11),my,(t,k)=>{gate(t,'gone',{bird:1,up:1,pop:1,k:{...say(t,L(11),e),brow:-1,hy:.12,hz:.08,ra:1.6+Math.sin(t*6)*.15,rz:.3,la:.9}});hold(KU,TIX,'r',0,-.05,.05,[Math.PI/2+.2,0,0]);cam([KX+.3,2.6,mix(9.4,8.8,k)],[KX+.3,2.3,KZ]);return{sx:KX}});
shot(my,L(99),(t,k)=>{const o=t>fl,p=o?1-seg(t,fl,fl+.22):0,d=io(seg(t,fl+.45,fl+.95)),up=seg(t,e+.1,e+.35),shout=t<e;gate(t,o?'who':'ku',{bird:1,up:1,pop:1,flip:p*1.5,k:{...say(t,my,e),wide:shout?1.6:1,brow:shout?.9:-1,ra:shout?2.7:mix(1.4,.6,d),la:shout?2.7:.8,rz:.4,lz:shout?.4:-.12,y:.79+(shout?Math.abs(Math.sin(t*11))*.16:0),hx:mix(-.25*up,.4,d),py:mix(up,-1,d),tears:t>fl+.8,hy:0}});hold(KU,TIX,'r',0,-.05,.05,[Math.PI/2+.2,0,0]);
 act(D,{x:X+.95,z:2.9,r:-.35,brow:-1,wide:t<e?.5:.8,talk:t<e?.3:0,la:mix(2.2,.1,d),ra:mix(2.2,.1,d),lz:-.3,rz:-.3,hx:mix(-.25*up,.35,d),hy:-.2,py:mix(up,-1,d),sq:1-.06*d});
 cam([X-.45+shake(t,my+.1,.1,.5),2.9,mix(13.6,13,io(seg(t,my,fl)))],[X-.55,mix(2.55,2.9,io(seg(t,e,fl))),2]);return{sx:KX}});
silence(L(11),e+.3);sfx('bam',my+.1,.5);sfx('bingbong',e+.12,.7);sfx('click',fl,1);sfx('sad',fl+.45,.9)}
const TIX=P.grp();bx(TIX,.75,.4,.04,0xfff6e0);bx(TIX,.2,.4,.05,0xe4335a,-.28);for(let i=0;i<3;i++)bx(TIX,.35,.04,.05,0x2b2f3a,.12,.1-i*.1);
