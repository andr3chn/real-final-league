const A=manager('Andre'),J=manager('James'),AI=manager('Aiden'),TH=manager('Thomas'),MC=player('mcdaniels'),HE=player('herro'),RA=player('randle'),DO=player('dosunmu');
const xj=HOME.James.position.x,xi=HOME.Aiden.position.x,xt=HOME.Thomas.position.x,xa=HOME.Andre.position.x;
const own=(g,p,x=0,y=0,z=0,r=0)=>{ACT.splice(ACT.indexOf(g),1);p.add(g);g.visible=true;g.position.set(x,y,z);g.rotation.y=r;return g};
// ---- the minibus: P.bus() made short, tall and wide so five faces fit in it
const BUS=P.bus(),SX=.9,SY=1.35,SZ=1.5;
BUS.children.forEach(c=>{c.position.x*=SX;c.position.z*=SZ;if(BUS.wh.includes(c)){c.position.y=.58;c.scale.setScalar(1.16)}else{c.position.y*=SY;c.scale.set(SX,SY,SZ)}});
BUS.seats=[[-3.4,1.5,.7],[-1.8,1.5,.7],[-.18,1.5,.7],[1.44,1.5,.7],[3.2,1.5,.7], [-3.4,1.35,0],[-2.1,1.8,-1.08],[-2.1,1.8,1.08],[-.8,2.62,-.55],[-.8,2.62,.55]];
const LS=G(BUS),PS=G(BUS);
for(let i=1;i<5;i++){const[x,y,z]=BUS.seats[i];bx(LS,.22,1.5,1.3,0xf2a93b,x+.62,2.35,z);bx(LS,.24,.3,1,0xffffff,x+.62,3.05,z)}
for(let i=6;i<10;i++){const[x,y,z]=BUS.seats[i];bx(PS,.2,1.5,.98,0xf2a93b,x+.5,y+.85,z);bx(PS,.22,.3,.8,0xffffff,x+.5,y+1.5,z)}
bx(BUS,8.4,.1,3.5,0x5a4b41,0,1.1);
const SW=G(BUS,-4,2.3,0);{const r=new T.Mesh(new T.TorusGeometry(.42,.07,8,18),m(0x15161a));r.rotation.y=Math.PI/2;SW.add(r);bx(SW,.1,.12,.8,0x15161a);bx(SW,.14,.26,.26,0xe4335a)}
function mkGauge(){const g=P.grp(),c=(r,d,col,z)=>{const q=new T.Mesh(new T.CylinderGeometry(r,r,d,28),m(col));q.rotation.x=Math.PI/2;q.position.z=z;q.castShadow=true;g.add(q)};c(.78,.16,0x15161a,0);c(.68,.1,0xffffff,.06);
 for(let i=0;i<9;i++){const a=1.25-i*2.5/8,b=bx(g,.07,.16,.03,i<2?0xe4335a:0x15161a,-Math.sin(a)*.57,Math.cos(a)*.57,.12);b.rotation.z=a}
 const l=tex(512,256,(q,w,h)=>{q.font=F(165);q.textAlign='center';q.fillStyle='#e4335a';q.fillText('E',88,165);q.fillStyle='#15120f';q.fillText('F',424,165)}),p=new T.Mesh(new T.PlaneGeometry(1.2,.6),new T.MeshBasicMaterial({map:l,transparent:true}));p.position.set(0,-.24,.125);g.add(p);
 bx(g,.24,.28,.03,0x3a3a40,0,-.42,.12);bx(g,.1,.2,.04,0x3a3a40,.17,-.38,.12);g.n=G(g,0,-.02,.15);bx(g.n,.12,.58,.04,0xe4335a,0,.25);bx(g.n,.17,.17,.06,0x15161a);return g}
const GA=own(mkGauge(),BUS),GB=mkGauge();
const LAMP=G(BUS),LON=own(P.text('STOP',1.5,.7,{bg:'#ff2b2b',c:'#ffffff',edge:'#ffe066',d:.3}),LAMP),LOFF=own(P.text('STOP',1.5,.7,{bg:'#5b2a2a',c:'#8a5a5a',edge:'#3a1a1a',d:.3}),LAMP);LON.children[0].material[4].emissive.set(0xff3030);LON.children[0].material[4].emissiveIntensity=.35;
const BAN=own(P.text('TEAM ANDRE',3.3,.72,{bg:'#ffc928',edge:'#15120f'}),BUS,-4.52,.98,0,-Math.PI/2);
const g1=W_(1,'james'),gE=W_(10,'gas');
const fuel=t=>t<g1?1:t>gE?-.03:mix(1,.13,seg(t,g1,gE-1));
const needle=(g,t,f=fuel(t))=>{g.n.rotation.z=mix(1.25,-1.25,f)+Math.sin(t*23)*.03};
// mode 0 = seen from the side (line of seats), 1 = seen from the front (pyramid of faces)
function bus(t,x,o={}){drive(BUS,x,{z:o.z??11.5,yaw:o.yaw||0,rz:o.rz||0,y:(o.y||0)+(o.go?Math.abs(Math.sin(t*13))*.06:0),spin:o.spin});BUS.rotation.x=o.roll||0;LS.visible=!o.m;PS.visible=!!o.m;
 const gr=o.gr??(o.m?-Math.PI/2:0);GA.rotation.y=gr;LAMP.rotation.y=gr;if(o.m){GA.position.set(-4.5,5.5,-.98);LAMP.position.set(-4.5,4.88,.98)}else{GA.position.set(-3.45+(o.gx||0),5.6,2.05);LAMP.position.set(-1.8+Math.max(0,o.gx||0),4.9,2.05)}
 const lit=o.lit&&Math.sin(t*22)>-.4;LON.visible=!!lit;LOFF.visible=!lit;needle(GA,t);BAN.visible=t>=W_(2,'team');BAN.position.y=.98;BAN.rotation.order='YXZ';BAN.rotation.z=o.ban||0;SW.rotation.x=o.sw||0;SW.position.set(-4,o.m?2.02:2.4,o.m?0:.7);BUS.updateMatrixWorld(true)}
const PI_={r:[4,6],h:[3,7],m:[1,8],d:[2,9]},PP={r:RA,h:HE,m:MC,d:DO};
function crew(t,who,md,f){[...who].forEach((c,i)=>ride(PP[c],BUS,PI_[c][md],{turn:md?0:.95,wide:1.4,talk:.1,y:Math.abs(Math.sin(t*8+i))*.07,hz:Math.sin(t*4+i*2)*.08,...(f?f(c,i):{})}))}
const legs=v=>{A.ll.visible=A.rl.visible=v},dr=(t,md,p={})=>legs(true)||ride(A,BUS,md?5:0,{turn:md?0:.8,la:1.25,ra:1.25,lz:-.12,rz:-.12,...p});
const aisle=(x,d,y,o={})=>cam([x-4.32-d,o.cy??3.4,(o.z??11.5)+(o.dz||0)],[x-3.4,y,(o.z??11.5)+(o.lz??0)],o.roll||0);
// a stop: people on the grass left, the nose of the bus and the driver on the right
const stop=(t,X,o={})=>bus(t,X+4.45+(o.dx||0),{z:8.6,...o}),scam=(X,k,sh=0)=>cam([X-.35+sh,3.5,mix(20.6,19.9,k)],[X-.35,2.75,7]);
// the gate
const GT=P.grp();for(const s of[-1,1]){bx(GT,.34,4.5,.34,0xffffff,s*1.95,2.25);bx(GT,.5,.2,.5,0xd13b3b,s*1.95,4.55);for(let i=0;i<4;i++){bx(GT,.26,1.6,.12,0xffffff,s*(2.5+i*.45),.8)}bx(GT,1.9,.14,.1,0xffffff,s*3.05,1.05)}
const JS_=own(P.text('JAMES',3.7,.95,{bg:'#d13b3b',c:'#ffffff',edge:'#ffd23f'}),GT,0,3.75,.1);
const LF=[-1,1].map(s=>{const p=G(GT,s*1.78,0,0);for(let i=0;i<5;i++)bx(p,.33,1.75,.14,i%2?0xffd23f:0xd13b3b,-s*(.18+i*.345),.95);bx(p,1.7,.16,.2,0xffffff,-s*.87,1.35);bx(p,1.7,.16,.2,0xffffff,-s*.87,.5);return p});
const WB=own(P.text(['WELCOME','BACK!'],1.9,.95,{bg:'#fff6d6',edge:'#d13b3b'}),GT,0,1.14,.2);
const gate=(op=0,wb=0,sg=1)=>{JS_.visible=sg>0;JS_.position.y=3.75+(1-sg)*3;put(GT,{x:xj,z:5});LF[0].rotation.y=-op*1.9;LF[1].rotation.y=op*1.9;WB.visible=wb>0;WB.rotation.x=(1-wb)*-1.5};
const XJ=xj+1.5;
music({bpm:112,feel:'sneaky',key:-1});TAIL=2.5;

// 0 the minibus lands
{const b=W_(0,'minibus');
shot(0,b-.55,(t,k)=>{legs(true);act(A,{x:xa,z:9,r:.15,la:1.5+Math.sin(t*16)*.25,ra:1.5-Math.sin(t*16)*.25,lz:-.35,rz:-.35,wide:1.6,talk:.2+.15*Math.sin(t*9),hz:Math.sin(t*6)*.1,y:Math.abs(Math.sin(t*6))*.12});CSH.forEach((c,i)=>{const q=(t*1.3+i*.2)%1;put(c,{x:xa+(i%2?1:-1)*(.35+q*1.1),y:1.6+q*1.6-q*q*2.6,z:9.9,rz:q*7+i,rx:q*4})});cam([xa,2.7,mix(17,15.6,k)],[xa,2.05,9]);return{sx:xa}});
shot(b-.55,L(1)-.45,(t,k)=>{const q=seg(t,b-.3,b+.02),h=16*(1-q*q),sq=Math.sin(seg(t,b,b+.35)*Math.PI);bus(t,xa+.5,{z:9,yaw:1.12,y:h-.2*sq,m:1,spin:0,gr:-1.1});put(BOW,{x:xa+.5,y:5.3+h-.4*sq,z:9});
 legs(true);act(A,{x:xa-2.1,z:15,r:t<b?.4:-.1,y:hop(t,b,.55,1.3),la:t>b?2.8:1.2,ra:t>b?2.8:1.2,lz:.35,rz:.35,brow:-1,wide:1.5,talk:t>b?.7:.1,hx:t<b?-.35:0});burst(t,b,xa,.2,14,{c:0xd9cfc0,n:26,s:2.2,d:.9});
 cam([xa-.6+shake(t,b,.3,.6),3.6,mix(30.5,29,k)],[xa-.3,2.0,9]);ui(()=>pow(t,b,...scr(xa+.5,3,13),1.5));return{sx:xa}});
sfx('cash',.35,.7);sfx('slide',b-.5,.7);sfx('boom',b,1.1);sfx('tada',b+.35,.7)}
const CSH=[0,1,2,3,4,5].map(()=>P.box(.5,.26,.04,0x6fcf72)),BOW=P.grp();for(const s of[-1,1]){bx(BOW,1.1,.7,.5,0xe4335a,s*.75,.4).rotation.z=s*.35;bx(BOW,.35,1,.3,0xc22248,s*.5,-.1,.2).rotation.z=s*.5}bx(BOW,.5,.5,.6,0xffffff,0,.4);

// 1 James's gate, four hops
{const a=W_(1,'james'),ld=W_(1,'load'),N=[['m',W_(1,'mcd')],['h',W_(1,'herro')],['r',W_(1,'randle')],['d',W_(1,'dosunmu')]];
const j0=L(1)-.45,j1=a+.02;
shot(j0,j1,(t,k)=>{gate();act(J,{x:xj,z:6.4,la:2.5+Math.sin(t*15)*.2,ra:2.5-Math.sin(t*15)*.2,lz:.35+Math.sin(t*15)*.25,rz:.35+Math.sin(t*15)*.25,wide:1.8,talk:.45,brow:-1,y:Math.abs(Math.sin(t*7.5))*.3,hz:Math.sin(t*7.5)*.12});[MC,HE,RA,DO].forEach((p,i)=>act(p,{x:xj+[-1.45,-.8,.8,1.45][i],z:i%3?3.6:4.1,y:.15+Math.abs(Math.sin(t*7+i))*.22,wide:1.3,talk:.2}));cam([xj,2.9,mix(17,15.4,k)],[xj,2.6,5]);ui(()=>bubble(t,j0+.2,j1,'bye bye!',head(J),{dx:50,dy:40,z:50}));return{sx:xj}});
shot(j1,ld-.1,(t,k)=>{const q=out(seg(t,j1-.15,j1+.45));gate();stop(t,XJ,{gx:-.35,dx:9*(1-q),go:q<1,rz:.05*hop(t,j1+.35,.35,1)});dr(t,0,{wide:1.5,talk:.2,turn:1.1,la:2.5,lz:.4,hz:Math.sin(t*8)*.1});
 act(J,{x:xj-.95,z:7.6,r:.4,ra:1.6,la:2.5+Math.sin(t*14)*.35,lz:.4,wide:1.4,talk:.3,y:hop(t,a,.4,.3)});[MC,HE,RA,DO].forEach((p,i)=>act(p,{x:xj-1.32+i*.88,z:4.1,r:.2,y:.15+Math.abs(Math.sin(t*7+i))*.22,wide:1.3,talk:.2,la:2.6*(i%2),ra:2.6*(1-i%2)}));scam(XJ-.3,k,shake(t,j1+.4,.1));return{sx:xj}});
shot(ld-.1,L(2),(t,k)=>{let sq=0;for(const[,h]of N)sq+=hop(t,h+.05,.28,1);bus(t,xj,{z:12,yaw:Math.PI/2,m:1,spin:0,y:-.2*sq});gate(1);dr(t,1,{wide:1.5,talk:.15,brow:-.3,hz:Math.sin(t*5)*.1,y:.1*sq});
 for(const[c,h]of N){const n=N.findIndex(e=>e[0]==c),qx=[-.4,1.2,-1.2,.4][n];if(t<h-.3){act(PP[c],{x:xj+qx,z:20.6,y:-1.3+Math.abs(Math.sin(t*8+n*1.3))*.2,r:Math.PI,hz:Math.sin(t*6+n)*.12});continue}const i=PI_[c][1],[sx,sy,sz]=BUS.seats[i],s=sz<0?-1:1,q=seg(t,h-.3,h+.05);if(q<1)act(PP[c],{x:xj+mix(qx,sz,q),y:mix(-1.3,sy-.76,q)+Math.sin(q*Math.PI)*1.5,z:mix(20.6,12-sx,q),r:Math.PI*(1-q),la:2.7,ra:2.7,lz:.3,rz:.3,wide:1.4,talk:.6,brow:-1,hz:s*.2});else ride(PP[c],BUS,i,{turn:0,wide:1.5,talk:.3*(1-seg(t,h,h+.6)),y:hop(t,h+.05,.3,.22)+Math.abs(Math.sin(t*7+i))*.04,hz:Math.sin(t*5+i)*.08,la:2.5*(1-seg(t,h+.4,h+.6)),ra:2.5*(1-seg(t,h+.4,h+.6))});burst(t,h+.05,xj+sz,2.6,16.5,{c:0xffe066,n:6,s:.6,d:.4})}
 cam([xj,3.5,mix(28.2,26.6,k)],[xj,3.0,15.4]);return{sx:xj}});
sfx('boing',j0+.1,.4);sfx('engine',j1-.2,.4,{d:1});sfx('screech',j1+.1,.45);N.forEach(([,h],i)=>{sfx('boing',h-.28,.55,{f:300+i*50});sfx('thud',h+.05,.8)})}

// 2 horn. My team!
{const h=W_(2,'horn'),b=W_(2,'blow'),tm=W_(2,'team'),n=W_(2,'nobody');
shot(L(2),W_(2,'mi')-.12,(t,k)=>{const x=xj+30-t*7+80,hk=t>h-.1&&t<h+.85?1:0;bus(t,x-30,{m:1,go:1});crew(t,'rhmd',1,()=>hk?{y:.1+.12*Math.abs(Math.sin(t*30)),brow:-1,talk:.9,la:2.4,ra:2.4,lz:-.1,rz:-.1,hz:Math.sin(t*50)*.08}:{});dr(t,1,{la:hk?1.5:1.1,ra:hk?1.5:2.4-1.2*seg(t,h-.25,h-.1),lean:hk?.28:0,hx:hk?-.2:0,wide:1.6,talk:hk?.5:.1,brow:hk?.7:-.3});aisle(x-30+shake(t,h-.05,.12,.8),mix(8.8,8,k),2.95);ui(()=>pop2(t,h-.05,h+.95,'*BEEEEP!',W/2+shake(t,h,14,.9),1060,130));return{sx:x-30}});
shot(W_(2,'mi')-.12,n-.1,(t,k)=>{const x=60-(t-12)*6;bus(t,x,{m:1,go:1});BAN.position.y=.98-2.5*(1-out(seg(t,tm-.05,tm+.12)));crew(t,'rhmd',1,()=>t>tm?{la:2.7,ra:2.7,y:Math.abs(Math.sin(t*12))*.12,talk:.6}:{});dr(t,1,{ra:2.6+Math.sin(t*16)*.25,rz:.2,...say(t,L(2),n),brow:.4,hz:.1});aisle(x+shake(t,tm+.08,.15),mix(9.4,8.6,k),2.9);ui(()=>pow(t,tm+.08,...scr(x-4.5,1.3,11.5),1.2));return{sx:x}});
shot(n-.1,L(3),(t,k)=>{const x=52-(t-14)*5,wag=Math.sin(t*15)*.3;bus(t,x,{go:1});crew(t,'md',0,c=>({turn:1,talk:.1,px:-1,la:0}));dr(t,0,{turn:1.35,...say(t,n,E(2)),brow:.8,ra:2.3,rz:.2+wag,la:.9,lean:.12,hz:.08});cam([x-2.75,3.7,mix(21.4,19.6,k)],[x-2.65,2.95,11.5]);return{sx:x-2}});
sfx('hornhorn',h-.05,.9);sfx('stamp',tm+.05,.9);sfx('cheer',tm+.2,.35,{d:1});sfx('bonk',W_(2,'come'),.5)}
const swerve=(t,a,b,X,who,o={})=>shot(a,b,(t,k)=>{const x=X-(t-a)*9,y=Math.sin(k*Math.PI);bus(t,x,{m:1,go:1,yaw:.55*y+.25,roll:-.13*y,gr:-.95});crew(t,who,1,(c,i)=>({hz:-.35*y,lean:0,brow:-1,talk:.5,la:1.8,ra:1.8}));dr(t,1,{hz:-.3*y,wide:1.6,talk:.2,la:1.5+.4*Math.sin(t*12),ra:1.5-.4*Math.sin(t*12)});SW.rotation.x=y*2;for(let i=0;i<6;i++){const q=(t*2+i*.17)%1;put(DUST[i],{x:x+4.5+q*3,y:.3+q*1.1,z:12+rnd(i)*2,s:.5+q*1.4})}
 cam([x-12.2,4.3,11.5+mix(9.4,8,k)],[x-2.4,3.0,12.3],.05*y);return{sx:x}});
const DUST=[0,1,2,3,4,5].map(()=>P.box(.5,.5,.5,0xe3dccf));

// 3 Randle off at Aiden's
{const d=W_(3,'ding'),r=W_(3,'randle'),h=W_(3,'aiden'),X=xi+1.5;
swerve(0,L(3),d-.12,xi+36,'rhmd');
shot(d-.12,r+.32,(t,k)=>{const x=xi+18-(t-d)*3;bus(t,x,{m:1,go:1,lit:t>d});crew(t,'rhmd',1,c=>c=='r'?{ra:2.9,la:.2,rz:.05,wide:1.6,y:.12*Math.abs(Math.sin((t-d)*14))*(t<d+.7||t>r-.1),px:0}:{px:c=='h'?-1:-.4,brow:-.6,hy:c=='h'?-.5:0});dr(t,1,{brow:t>d+.1?-1:0,wide:t>d+.5?.7:1.5,talk:t>d+.5?.6:0,hy:t>d+.6?-.55:0,px:t>d+.4?-1:0,hx:-.05});aisle(x+shake(t,d,.08),mix(8.8,8,k),2.95,{dz:-.1});return{sx:x}});
shot(r+.32,L(4),(t,k)=>{stop(t,X,{});const q=seg(t,h-.72,h);dr(t,0,{turn:.55,brow:-1,wide:.9,talk:t>r+.4?.8:.1,ra:0,la:t>h-.4?1.9:1.2,lz:0,hz:.1});crew(t,'m',0);const bye=seg(t,E(3),L(4));
 act(RA,{x:mix(X+1.9,X-.65,q),y:q<1?mix(1.6,0,q)+Math.sin(q*Math.PI)*1.5:hop(t,h+.15,.3,.3),z:mix(11.5,7.6,seg(q,.6,1)),r:t<h?-.5:-.15,la:2.6,ra:q<1?2.6:2.5+Math.sin(t*13)*.3,lz:.35,rz:.35,wide:1.5,talk:.5,sq:1-.25*Math.sin(seg(t,h,h+.22)*Math.PI),vis:t>h-.73});if(t<h-.72)crew(t,'r',0,()=>({x:0}));
 act(AI,{x:X-2.25,z:7.2,r:.35,la:t>h-.3?2.7:.9,ra:t>h-.3?2.7:.9,lz:.35,rz:.3,wide:1.5,talk:t>h?.6:.2,brow:-.8,y:hop(t,h+.1,.35,.4)+hop(t,h+.5,.35,.3)});if(t>h)burst(t,h,X-.65,.1,7.9,{c:0x8fd46a,n:10,s:.8,d:.5});scam(X-.15,k,shake(t,h,.12));ui(()=>bubble(t,h+.25,L(4),'NOOO!',head(A),{dx:-40,dy:20,z:46}));return{sx:X}});
sfx('engine',L(3),.3,{d:1.5});sfx('screech',L(3)+.5,.35);sfx('dingding',d,1);sfx('gasp',d+.6,.6);sfx('whoosh',h-.7,.7);sfx('thud',h,1)}

// 4 Herro off at Thomas's
{const d=W_(4,'ding'),r=W_(4,'herro'),h=W_(4,'thomas'),X=xt+1.5;
shot(L(4),d-.12,(t,k)=>{const x=xt+34-(t-L(4))*9,y=Math.sin(k*Math.PI);bus(t,x,{go:1,rz:.03*Math.sin(t*9)});crew(t,'mdh',0,(c,i)=>({turn:1.1,hz:.35*y,brow:-1,talk:.5,la:1.8,ra:1.8}));for(let i=0;i<6;i++){const q=(t*2+i*.17)%1;put(DUST[i],{x:x+4.5+q*3,y:.3+q*1.1,z:12+rnd(i)*2,s:.5+q*1.4})}cam([x+1,4,mix(26.5,25,k)],[x+.9,3.1,11.5],.12*y);return{sx:x}});
shot(d-.12,r+.2,(t,k)=>{const x=xt+18-(t-d)*3,pk=t>d+.55;bus(t,x,{m:1,go:1,lit:t>d});crew(t,'hmd',1,c=>c=='h'?{ra:2.9,rz:.05,wide:1.7,y:.12*Math.abs(Math.sin((t-d)*14))*(t<d+.7)}:{px:.8,hy:.3,brow:-.6});dr(t,1,{la:2.35,ra:2.35,lz:-.55,rz:-.55,brow:.9,blink:1,wide:1.6,talk:.7,hz:Math.sin(t*22)*.12});aisle(x+shake(t,d,.08),mix(8.6,7.8,k),2.95,{dz:.1});ui(()=>pop2(t,d+.45,r+.1,'la la la!',W/2+Math.sin(t*14)*16,1180,110));return{sx:x}});
shot(r+.2,L(5),(t,k)=>{stop(t,X,{});dr(t,0,{turn:.4,brow:-1,wide:1.2,talk:.6,la:1.5+Math.sin(t*18)*.2,ra:1.3+Math.cos(t*18)*.2,lz:.1,hz:.1,lean:.15});crew(t,'m',0,()=>({px:-1}));const q=seg(t,h-.6,h),sq=Math.sin(seg(t,h,h+.35)*Math.PI);
 act(TH,{x:X-1.45,z:7.2,r:.15,la:1.45,ra:1.45,lz:-.05,rz:-.05,sq:1-.28*sq,wide:1.5,talk:.5,brow:-1,y:t<h?Math.abs(Math.sin(t*9))*.15:0,hx:t<h?-.25:0});
 act(HE,{x:mix(X+1.9,X-.1,q),y:mix(1.6,1.0-.4*sq,q)+Math.sin(q*Math.PI)*2.2,z:mix(11.7,8.05,seg(q,.6,1)),r:.0,fall:q<1?q*(TAU+1.25):1.25+.06*Math.sin(t*6),la:q<1?2.6:2.2,ra:q<1?2.6:2.4,lz:.4,rz:.3,wide:1.6,talk:.4,vis:t>h-.62});if(t>h)burst(t,h,X-1.45,.1,8,{c:0x8fd46a,n:10,s:.8,d:.5});scam(X-.15,k,shake(t,h,.14));return{sx:X}});
sfx('engine',L(4),.3,{d:1.4});sfx('screech',L(4)+.4,.35);sfx('dingding',d,1);sfx('whoosh',h-.6,.7);sfx('splat',h,.7);sfx('thud',h,.8)}

// 5 sweating
{const tw=W_(5,'two'),u=W_(5,'unnu'),r=W_(5,'right',1);
shot(L(5),tw-.12,(t,k)=>{const x=60-(t-30)*4;bus(t,x,{m:1,go:1,ban:.13});crew(t,'md',1,()=>({wide:.7,px:0,py:.9,talk:0,hz:0}));dr(t,1,{sweat:1,big:1.7,brow:-1,wide:.8,talk:.25,hy:Math.sin(t*5)*.35,px:Math.sin(t*5),y:.02*Math.sin(t*40),hz:.03*Math.sin(t*37)});aisle(x,mix(5.6,4.7,k),3.25,{cy:3.2});return{sx:x}});
shot(tw-.12,u-.12,(t,k)=>{const x=45-(t-32)*4;bus(t,x,{go:1});crew(t,'md',0,c=>({turn:1.15,wide:.8,talk:0,px:c=='m'?1:-1,hx:-.1}));dr(t,0,{sweat:1,big:1.4,brow:-1,wide:.7,turn:.7});put(WEED,{x:x+mix(3.9,1.2,k),y:2.6+Math.abs(Math.sin(t*6))*.7,z:12.4,rz:t*6,rx:t*3});cam([x+.75,4,mix(29.2,28.2,k)],[x+.75,3.0,11.5]);ui(()=>{for(const i of[3,4]){const[sx,,sz]=BUS.seats[i],p=scr(x+sx,3.3,12.6),a=tw+(i-3)*.35+.15;if(t>a){const s=back(seg(t,a,a+.15))*52;for(const[c,w]of[['#15120f',26],['#ff3b3b',15]]){g2.strokeStyle=c;g2.lineWidth=w;g2.lineCap='round';g2.beginPath();g2.moveTo(p[0]-s,p[1]-s);g2.lineTo(p[0]+s,p[1]+s);g2.moveTo(p[0]+s,p[1]-s);g2.lineTo(p[0]-s,p[1]+s);g2.stroke()}}}});return{sx:x}});
shot(u-.12,L(6),(t,k)=>{const x=36-(t-34)*3,z=back(seg(t,r-.08,r+.12)),big=t>r-.05;bus(t,x,{go:1,gx:.7});crew(t,'md',0,c=>({turn:1.45,wide:.7,talk:0,py:.9,px:c=='m'?.8:.5,hy:.3,hx:-.15,hz:.1*z,x:0}));
 A.position.set(0,0,0);dr(t,0,{turn:mix(2.2,2.35,z),...say(t,u,E(5)),brow:-1,sweat:1,big:1.5,la:mix(1.2,1.9,z),ra:mix(.6,1.9,z),lean:.1+.2*z});if(t>r-.05)A.mo.scale.set(1.6,1.2+3*Math.max(mouth(t),.35),1);legs(false);A.position.x+=.45*z;A.position.z+=.45*z;cam([x-1.75+shake(t,r,.12),3.6,mix(23.2,22.4,k)-1.0*z],[x-1.75,3.0,11.5]);return{sx:x-1}});
sfx('tick',L(5)+.3,.5,{n:4});sfx('pop',tw+.15,.7);sfx('pop',tw+.5,.7);sfx('bonk',r,.6)}
const WEED=P.grp();for(let i=0;i<9;i++)bx(WEED,.75,.07,.07,0xa9824a).rotation.set(i,i*1.7,i*.9);

// 6 the look... ding... DING
{const lk=W_(6,'look'),ea=W_(6,'each'),d1=W_(6,'ding'),d2=W_(6,'ding',1);
shot(L(6),d1-.35,(t,k)=>{const x=30-(t-38)*2.5,q=io(seg(t,lk-.1,lk+.25)),up=io(seg(t,ea+.45,ea+.75));bus(t,x,{go:1});crew(t,'md',0,c=>{const s=c=='m'?1:-1;return{turn:1.571+s*1.05*q*(1-up),px:s*q*(1-up),py:up,hx:-.22*up,wide:t>ea&&!up?1.4:.8,talk:0,brow:up?-1:t>ea?.5*Math.sin(t*12):0,hz:0,y:0}});dr(t,0,{turn:.2,sweat:1});cam([x-1,3.55,mix(20,18.4,k)],[x-1,3.0,12.2]);return{sx:x}});
shot(d1-.35,d2-.25,(t,k)=>{const q=out(seg(t,d1-.2,d1+.02));put(BS,{x:200});BTN.scale.y=t>d1?.55:1;const back_=seg(t,d1+.35,d1+.6);put(HM,{x:200+mix(-3,-.35,q)-back_*.5,y:3.55,z:1.25,rz:-Math.PI/2});cam([200+shake(t,d1,.06),3.4,mix(8.4,7.4,k)],[200,3.15,0]);ui(()=>pow(t,d1,...scr(200,3.55,1.2),.8));return{sx:200}});
shot(d2-.25,L(7),(t,k)=>{const x=24-(t-42)*1.5,hit=t>d2;bus(t,x,{m:1,go:1,lit:1,ban:.13});crew(t,'md',1,c=>({[c=='m'?'la':'ra']:hit||c=='m'?2.95:.3,lz:.02,rz:.02,wide:1.7,talk:.1,hz:0,y:hit?hop(t,d2,.25,.15):0,brow:-.3}));dr(t,1,{brow:hit?-1:0,wide:hit?1.7:.8,talk:hit?.95:0,sweat:1,big:1.6,hx:-.05,sq:hit?1+.1*hop(t,d2,.3,1):.97,hz:hit?Math.sin(t*40)*.03:0});aisle(x+shake(t,d2,.15,.5),mix(8.6,8,k)-(hit?.5*out(seg(t,d2,d2+.15)):0),2.95);ui(()=>pow(t,d2,...scr(x-4.5,5.2,12.45),1));return{sx:x}});
sfx('boing',ea+.4,.35);sfx('ding',d1,1);sfx('dingding',d2,1.2);silence(L(6)+1.2,d2)}
const BS=P.grp(),mkHand=s=>{const g=P.grp();bx(g,.42,2.4,.42,s,0,-1.75);bx(g,.62,.62,.5,s,0,-.35);bx(g,.2,.5,.22,s,0,.15);return g};bx(BS,9,14,.3,0x2fa7a0,0,3,-.6);bx(BS,9,.3,.1,0xffffff,0,1.2,-.4);bx(BS,.34,14,.34,0xffd23f,0,3,0);bx(BS,2.2,2.9,.6,0xe9edf0,0,3.7,.2);own(P.text('STOP',1.8,.75,{bg:'#e4335a',c:'#ffffff'}),BS,0,4.25,.55);const BTN=G(BS,0,3.45,.5);{const c=new T.Mesh(new T.CylinderGeometry(.55,.62,.4,24),m(0xe4335a));BTN.rotation.x=Math.PI/2;c.position.y=.2;c.castShadow=true;BTN.add(c)}
const HM=mkHand(0x7a4b32);

// 7 one stop, driver
shot(L(7),L(8),(t,k)=>{const x=18-(t-44)*1.5,q=back(seg(t,L(7)-.05,L(7)+.25));bus(t,x,{m:1,go:1,lit:1,ban:.13});for(const[p,s]of[[MC,-1],[DO,1]])act(p,{x:x-2.75,y:1.0-1.3*(1-q),z:11.5+s*1.0,r:-Math.PI/2,hz:s*-.16,...say(t,L(7),E(7)),wide:1.5,brow:-.5,px:-s,ra:s<0?1.2:0,la:s>0?1.2:0});dr(t,1,{brow:-.2,wide:.5,talk:0,sweat:1,big:1.6,px:0,sq:.96,blink:t>E(7)+.35&&t<E(7)+.5});aisle(x,mix(6.9,6.2,k),3.0,{cy:3.3});return{sx:x}});
sfx('slideup',L(7)-.05,.5);

// 8 brakes, window, same road, same gate
{const b=W_(8,'brakes'),lo=W_(8,'look'),s1=W_(8,'same'),s2=W_(8,'same',1),rd=W_(8,'road'),gt=W_(8,'gate');
shot(L(8),lo-.55,(t,k)=>{const q=out(seg(t,L(8),b+.55)),x=mix(xj+22,xj+9,q),st=t>b-.1&&t<b+.6,tl=seg(t,b-.12,b+.1)*(1-back(seg(t,b+.55,b+.8)));bus(t,x,{m:1,yaw:.25,rz:.11*tl,gr:-.95,spin:st?1:x});crew(t,'md',1,()=>({brow:-1,talk:.9,la:2,ra:2,lean:.5*tl}));dr(t,1,{brow:-1,talk:.9,wide:1.5,lean:.35*tl,la:1.6,ra:1.6});for(let i=0;i<6;i++){const u=(t*1.6+i*.17)%1;if(t>b-.1)put(DUST[i],{x:x-2.5+u*4+i*.5,y:.3+u*1.4,z:13.8+rnd(i),s:(.5+u*1.5)*(1-seg(t,b+.8,b+1.4))+.01})}cam([x-11+shake(t,b+.6,.2),4.2,11.5+7.6],[x-2.4,3.1,11.7]);return{sx:x}});
shot(lo-.55,s1-.12,(t,k)=>{const x=xj+6,o=io(seg(t,lo-.3,lo+.1)),h=Math.sin(seg(t,lo+.2,s1-.3)*TAU);bus(t,x,{spin:0});dr(t,0,{turn:1.35,la:.9,ra:.9,lz:.2,rz:.2,hy:h*.75,px:h,brow:-1,wide:.7,talk:.1,sweat:1,big:1.5});legs(false);A.position.z+=.75*o;A.position.y+=.12*o;crew(t,'m',0,()=>({turn:1.2,y:0,wide:1.6,talk:0}));cam([x-3.1,3.5,mix(20,18.6,k)],[x-3.1,2.9,12]);return{sx:x-3}});
shot(s1-.12,s2-.12,(t,k)=>{const x=xj+6,c=t>rd;for(const z of[-1,1])put(TR[z<0?0:1],{x:x-2.2,y:.02,z:11.5+z*.9});put(SGN,{x:x-3.45,z:14.2});legs(true);act(A,{x:x-1.5,z:13.6,r:-.4,la:c?2.7:.2,ra:c?2.7:.2,lz:.35,rz:.35,hx:.05,brow:-1,wide:c?1.5:.6,talk:c?.75:0,y:hop(t,rd,.3,.3),sweat:1,big:1.5,px:-1});cam([x-2.6+shake(t,rd,.08),3.0,mix(24.6,23.4,k)],[x-2.6,2.3,14]);return{sx:x-3}});
shot(s2-.12,L(9),(t,k)=>{gate(0,back(seg(t,gt-.1,gt+.12)),0);cam([xj+shake(t,gt,.08),2.4,mix(13.6,11.8,k)],[xj,1.5+.15,5]);return{sx:xj}});
sfx('screech',b-.15,.9);sfx('crunch',b+.55,.5);sfx('creak',lo-.2,.5);sfx('sting',rd,.5);sfx('knock',gt,.6,{n:2});silence(rd+.5,W_(9,'james'))}
const TR=[0,1].map(()=>{const g=P.grp();for(let i=0;i<14;i++)bx(g,.75,.02,.4,0x23262b,-7+i*1.05,0);return g}),SGN=P.grp();bx(SGN,.18,2.2,.18,0x8a5a3a,0,1.1);own(P.text(['YOU','STARTED','HERE'],2,1.75,{bg:'#2f8f5b',c:'#ffffff',edge:'#ffffff'}),SGN,0,1.75,.12);

// 9 the same man
{const w=W_(9,'wave'),mn=W_(9,'man'),j=W_(9,'james');
shot(L(9),mn+.0,(t,k)=>{const q=out(seg(t,L(9)+.05,L(9)+.35));gate(0,1,0);ARM.forEach((a,i)=>put(a,{x:xj+(i?.8:-.8),y:mix(-1.2,1.35,q)+Math.sin(t*7+i)*.08,z:4.6,rz:(i?-1:1)*(.12+Math.sin(t*13)*.3),s:1.15}));cam([xj,2.4,mix(12.4,11.6,k)],[xj,1.75,5]);return{sx:xj}});
shot(mn,j-.1,(t,k)=>{const x=xj+6;bus(t,x,{spin:0});dr(t,0,{turn:1.35,la:.9,ra:.9,lz:.2,rz:.2,brow:-1,wide:1.2,talk:.3+.5*k,px:-1,sweat:1,big:1.6,hy:-.25,hz:Math.sin(t*30)*.02});legs(false);A.position.z+=.75;A.position.y+=.12;cam([x-3.2,3.4,mix(17.6,16.2,k)],[x-3.2,2.9,12]);return{sx:x-3}});
shot(j-.1,L(10),(t,k)=>{const o=back(seg(t,j-.08,j+.14));gate(o,0,out(seg(t,j-.08,j+.1)));act(J,{x:xj,z:6.1,la:2.5+Math.sin(t*15)*.2,ra:2.5-Math.sin(t*15)*.2,lz:.35+Math.sin(t*15)*.25,rz:.35+Math.sin(t*15)*.25,wide:1.8,talk:.45,brow:-1,y:Math.abs(Math.sin(t*7.5))*.3,hz:Math.sin(t*7.5)*.12});burst(t,j,xj,.2,6.5,{c:0xffe066,n:20,s:1.3,d:.7});cam([xj+shake(t,j,.14),2.9,mix(17,14.8,k)],[xj,2.6,5]);ui(()=>{pow(t,j,...scr(xj,2,6),1.5);bubble(t,j+.75,L(10),'hiiii!',head(J),{dx:50,dy:40,z:50})});return{sx:xj}});
sfx('boing',L(9)+.1,.5);sfx('slam',j,.9);sfx('tada',j+.35,.6)}

// 10 all round town, no gas, home
{const bn=W_(10,'bun'),c=W_(10,'carry'),bo=W_(10,'bombo'),hm=W_(10,'home');
const PT=[[0,3.1],[1.75,1.6],[1.65,-1.3],[0,-2.7],[-1.7,-1.6],[-1.75,1.3],[0,3.1]],at=u=>{const f=cl(u,0,.9999)*6,i=Math.floor(f),q=f-i;return[mix(PT[i][0],PT[i+1][0],q),mix(PT[i][1],PT[i+1][1],q),Math.atan2(-(PT[i+1][1]-PT[i][1]),PT[i+1][0]-PT[i][0])]};
shot(L(10),bn-.1,(t,k)=>{const u=io(seg(t,L(10)+.1,bn-.25)),[x,z,h]=at(u);put(MAP,{x:240});put(MB,{x:240+x,y:.1+Math.abs(Math.sin(t*20))*.06,z,r:h+Math.PI,s:.15});MB.wh.forEach(w=>w.rotation.z=t*20);TRL.forEach((d,i)=>{const v=(i+.5)/TRL.length;if(v<u){const[a,b]=at(v);put(d,{x:240+a,y:.03,z:b,r:at(v)[2]})}});cam([240,8.4,mix(10,9.4,k)],[240,0,1.7]);return{sx:240}});
shot(bn-.1,W_(10,'fi')-.02,(t,k)=>{const q=seg(t,gE-.12,gE+.12),f=t<gE-.12?mix(.45,.17,seg(t,bn,gE-.15)):mix(.17,-.03,q*q)+(t>gE+.12?Math.abs(Math.sin((t-gE-.12)*16))*.06*(1-seg(t,gE,gE+.7)):0);put(DSH,{x:260});needle(GB,t,f);put(GB,{x:260.55,y:4.5,z:.3,s:2.05,rz:t>gE?Math.sin(t*50)*.02:0});legs(true);act(A,{x:258.75,y:.75,z:1.6,r:.55,ra:1.9+(t<gE-.1?Math.sin(t*22)*.25:0),rz:.05,la:t>gE?2.4:.3,lz:-.3,hx:-.15,brow:-1,wide:t>gE?1.6:.7,talk:t>gE?.8:.1,sweat:1,big:1.5});cam([260+shake(t,gE+.1,.14),3.7,mix(12,11,k)],[260,3.3,0]);ui(()=>flash(t,gE+.08,.2,'255,60,60'));return{sx:260}});
shot(W_(10,'fi')-.02,L(99),(t,k,v)=>{const sl=E(10)+.35,s=out(seg(t,sl-.12,sl+.05));gate(1);stop(t,XJ+.1,{gx:-.6,rz:.0+.06*back(seg(t,sl+.55,sl+.75))});dr(t,0,{turn:mix(.75,.95,s),brow:-1,wide:mix(1,.6,s),talk:t<sl?.35:0,la:mix(1.2,1.5,s),ra:mix(1.2,1.5,s),lean:.62*s,hx:.25*s,hz:.12*s,tears:t>sl+.15,big:1.5,y:-.05*s});
 for(const[p,i,h]of[[MC,0,bo-.1],[DO,1,hm]]){const q=seg(t,h-.45,h),x1=xj-.02+(i?.78:-1.62)-.3,z1=7.5;if(q<=0){ride(p,BUS,i+1,{turn:1,wide:1.5});continue}const w=t*12+i;act(p,{x:mix(XJ+2,x1,q),y:q<1?mix(1.6,0,q)+Math.sin(q*Math.PI)*2:hop(t,h+.12,.3,.25)+Math.abs(Math.sin(t*6+i))*.08*seg(t,h+.5,h+.6),z:mix(11.5,z1,seg(q,.6,1)),r:q<1?-.4:i?-.15:.25,la:q<1?2.6:i?.2:2.5+Math.sin(w)*.3,ra:q<1?2.6:i?2.5+Math.sin(w)*.3:.2,lz:.3,rz:.3,wide:1.6,talk:.35,sq:1-.22*Math.sin(seg(t,h,h+.22)*Math.PI)});if(t>h)burst(t,h,x1,.1,7.9,{c:0x8fd46a,n:8,s:.7,d:.45})}
 act(J,{x:xj-.72,z:6.7,r:.1,la:2.6+Math.sin(t*13)*.25,ra:2.6-Math.sin(t*13)*.25,lz:.25,rz:.25,wide:1.8,talk:.45,brow:-.7,y:.12+Math.abs(Math.sin(t*6.5))*.22});
 if(t>sl+.6)for(let i=0;i<6;i++){const q=((t-sl)*.7+i*.17)%1;put(DUST[i],{x:XJ+.3+Math.sin(i*2+t)*.3,y:1.9+q*2.6-1,z:11.2,s:(.3+q*.8)*(1-q)})}
 cam([XJ-1.0+shake(t,hm,.12)+shake(t,sl+.7,.1),3.5,mix(21.6,20.4,k)],[XJ-1.0,2.75,7]);ui(()=>{confetti(t,hm,L(99),30);bubble(t,sl+.1,L(99),'fweeeep…',head(A),{dx:-30,dy:60,z:42})});return{sx:XJ}});
sfx('engine',L(10),.3,{d:1.8});sfx('riser',gE-.6,.5,{d:.55});sfx('bonk',gE+.1,.9);sfx('thud',bo-.1,.7);sfx('thud',hm,.7);sfx('bonk',E(10)+.35,.8);sfx('horn',E(10)+.4,.6,{d:1.6});sfx('sad',E(10)+1.1,.6);sfx('crunch',E(10)+1.05,.6);sfx('aww',hm+.35,.5)}
const MAP=P.grp(),MB=P.bus(),TRL=[];for(let i=0;i<46;i++)TRL.push(P.box(.26,.03,.14,0xe4335a));
bx(MAP,30,.1,30,0x7cc257,0,-.1);{const pts=[[0,3.1],[1.75,1.6],[1.65,-1.3],[0,-2.7],[-1.7,-1.6],[-1.75,1.3],[0,3.1]];for(let i=0;i<6;i++){const[a,b]=pts[i],[c,d]=pts[i+1],l=Math.hypot(c-a,d-b),r=bx(MAP,l+.6,.04,.75,0x5c6470,(a+c)/2,-.03,(b+d)/2);r.rotation.y=Math.atan2(-(d-b),c-a)}
const hs=(x,z,c,rf,n)=>{const g=G(MAP,x,0,z);bx(g,.95,.6,.7,c,0,.3);const r=bx(g,.75,.75,.8,rf,0,.62);r.rotation.z=Math.PI/4;bx(g,.22,.4,.04,0x5a3a2a,.15,.2,.37);const s=own(P.text(n,1.35,.42,{bg:'#fff6d6'}),g,0,.0,.62);s.rotation.x=-.75};
hs(0,1.2,0xb79ae0,0x54627a,'JAMES');hs(.95,-.6,0xf7d488,0x4a6572,'AIDEN');hs(-.85,-.6,0xf6c453,0x9c4a3c,'THOMAS')}
const DSH=P.grp();bx(DSH,12,14,.3,0x4a3a56,0,3,-.4);bx(DSH,12,1.2,1.6,0x6b4226,0,.1,.4);
const ARM=[0,1].map(()=>{const g=P.grp();bx(g,.34,.75,.38,0xd13b3b,0,.3);bx(g,.28,.5,.3,skin.a,0,.85);bx(g,.4,.34,.34,skin.a,0,1.2);for(let i=0;i<3;i++)bx(g,.1,.24,.24,skin.a,-.14+i*.14,1.45);return g});
