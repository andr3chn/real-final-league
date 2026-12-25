music({bpm:104,feel:'major',key:0});TAIL=2.4;
const J=manager('James'),JF=manager('James'),JW=manager('James',{top:0xffffff,pants:0xffffff,stripe:0,bow:0xe4335a}),EV=manager('Evan'),JK=manager('Jake'),TH=manager('Thomas'),AS=manager('Aston'),DA=manager('Darin'),AI=manager('Aiden');
const CA=player('cade'),CV=player('cade'),NJ=player('jokic'),MX=player('maxey'),LM=player('lamelo'),KY=player('keyonte'),PA=extra('pastor'),B1=extra('man',{top:0xffd23f,cap:0x2a9d8f}),B2=extra('woman',{top:0xff7a59}),B3=extra('neighbour',{top:0x2fa7a0,cap:0xf4a33b});
const X=95,Z=-12,xj=HOME.James.position.x-1,xk=HOME.Jake.position.x,xe=HOME.Evan.position.x;
const clear=new T.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:.7});
const veil=(g,y,w,z=-.5)=>{bx(g.h,w,.1,.7,0xffffff,0,y);bx(g.h,w*1.25,1.5,.07,clear,0,y-.7,z);for(let i=0;i<5;i++)bx(g.h,.17,.17,.17,[0xff8fb0,0xffffff,0xffd23f][i%3],(i-2)*w*.24,y+.08,.3).rotation.set(i,i,0)};
veil(CV,1.42,.95,-.68);veil(NJ,1.13,.72,-.5);wear(CV,{bow:0xffffff});
// JF is James on one knee: his legs are rebuilt bent (stand him at y -.42)
JF.ll.clear();JF.rl.clear();{const p=0x2d3142;bx(JF.rl,.32,.34,.72,p,0,-.06,.26);bx(JF.rl,.32,.42,.34,p,0,-.2,.5);bx(JF.rl,.36,.18,.54,0xffffff,0,-.35,.58);bx(JF.ll,.32,.46,.36,p,0,-.2,0);bx(JF.ll,.32,.3,.7,p,0,-.29,-.3);bx(JF.ll,.36,.36,.2,0xffffff,0,-.26,-.7)}
// props
const RB=P.grp();bx(RB,.42,.2,.36,0x7a1238,0,.1);RB.lid=G(RB,0,.2,-.18);bx(RB.lid,.42,.18,.36,0x7a1238,0,.05,.18);{const r=new T.Mesh(new T.TorusGeometry(.13,.035,6,16),glow(0xffd23f));r.position.set(0,.33,0);RB.add(r);bx(RB,.15,.15,.15,glow(0xd6f6ff),0,.5).rotation.set(.8,.8,0)}
const HT_=[];for(let i=0;i<16;i++){const g=P.grp(),c=0xff3f6f;bx(g,.2,.16,.12,c,-.15,.38);bx(g,.2,.16,.12,c,.15,.38);bx(g,.5,.14,.12,c,0,.24);bx(g,.3,.1,.12,c,0,.12);bx(g,.12,.09,.12,c,0,.03);HT_.push(g)}
const hearts=(t,a,x,y,z,n=16,w=3.6)=>{if(t>a)for(let i=0;i<n;i++){const q=((t-a)*(.5+rnd(i)*.4)+rnd(i+3)*.35),u=q%1;put(HT_[i],{x:x+(rnd(i+7)-.5)*w+Math.sin(t*4+i)*.15,y:y+u*2.7,z:z+rnd(i+4)*.5,s:Math.sin(Math.PI*Math.min(1,u*1.05))*(.8+rnd(i)*.7)+.01,rz:Math.sin(t*5+i)*.25})}};
const CAN=P.grp();bx(CAN,.5,.45,.4,0x3dc1f2,0,.22);bx(CAN,.1,.1,.5,0x3dc1f2,0,.35,.4);bx(CAN,.2,.16,.1,0x2a8fb5,0,.4,.66);bx(CAN,.08,.3,.35,0x2a8fb5,0,.55,-.05);
const DR=[];for(let i=0;i<34;i++)DR.push(P.box(.13,.18,.13,0x4fb8f0));
const spray=(t,a,x,y,z,s=1,bk=0)=>{if(t<a)return;for(let i=0;i<34;i++){const u=((t-a)*1.5+rnd(i))%1,q=u*.95;if((t-a)<q)continue;const d=i%2?1:-1;put(DR[i],{x:x+d*(.2+q*(1+rnd(i+2)*1.1)*s),y:Math.max(.05,y+q*(3.4+rnd(i+5))*s-q*q*6),z:z+(bk&&d>0?-.95:.45+q*(.3+rnd(i+8)*.9))})}};
const pour=(t,x,y,z,dx,dz)=>{for(let i=0;i<9;i++){const u=(t*2+i/9)%1;put(DR[i],{x:x+dx*u+(rnd(i)-.5)*.12,y:Math.max(.03,y-y*u*u),z:z+dz*u,s:.7})}};
const PET=[];for(let i=0;i<26;i++)PET.push(P.box(.16,.04,.16,[0xff8fb0,0xffffff,0xff5a7a][i%3]));
const wilt=()=>{const g=P.grp();bx(g,.26,.4,.26,0xd9d3b8,0,.2);for(let i=0;i<7;i++){const a=i/7*TAU,c=Math.cos(a),s=Math.sin(a);bx(g,.05,.36,.05,0x8a8a4a,c*.12,.5,s*.12);bx(g,.05,.3,.05,0x8a8a4a,c*.24,.56,s*.24).rotation.z=-c*1.1;bx(g,.15,.17,.15,[0xa8705a,0xb09060,0x94605a][i%3],c*.38,.36+rnd(i)*.1,s*.38).rotation.set(i,i,0)}return g};
const FF=P.flowers(),FW=wilt(),SC=P.suitcase(0x8a5a3a,3),cs=[P.suitcase(0x3d7ea6,2),P.suitcase(0xe4572e,2),P.suitcase(0x57b85f,2)];
const PILE=[[P.couch(),0,2.2,0,0],[P.fridge(),-1.25,2.3,.12,.86],[P.lamp(),.05,2.4,.24,.86],[P.clock(),-1.2,2.4,.36,3.72]];
const UM=P.grp();bx(UM,.07,2.1,.07,0x3a3a40,0,1.05);for(let i=0;i<4;i++)bx(UM,2.5-i*.6,.17,2-i*.48,i%2?0xffffff:0xe4335a,0,1.95+i*.16);UM.traverse(o=>{o.castShadow=false});
const BK=P.grp();bx(BK,.8,.08,.55,0x7a1238,0,0);bx(BK,.74,.08,.5,0xffffff,0,.05);
const TAG=P.text(['DAY 6'],.62,.34,{bg:'#ffe066'}),POP=P.box(.4,.5,.36,0xe4335a);bx(POP,.42,.14,.38,0xfff3b0,0,.55);
const DAYS=[1,2,3,4,5,6].map(i=>P.text(['DAY',''+i],2.5,2.5,{bg:'#ffffff',edge:'#e4335a',d:.05})),CAL=P.grp();bx(CAL,2.9,3.1,.12,0x7a5236,0,1.5);bx(CAL,2.7,.35,.2,0xe4335a,0,2.95,.05);for(const s of[-1,1])bx(CAL,.14,2.4,.14,0x7a5236,s*1.1,-1);
// a wedding arch
const arch=(w,h)=>{const g=P.grp();for(const s of[-1,1])bx(g,.28,h,.28,0xffffff,s*w,h/2);bx(g,w*2+.5,.28,.28,0xffffff,0,h);for(let i=0;i<34;i++){const u=i/33,p=u<.33?[-w,u/.33*h]:u<.67?[mix(-w,w,(u-.33)/.34),h]:[w,(1-u)/.33*h];bx(g,.42,.42,.42,[0xff8fb0,0xffffff,0x57b85f,0xff5a7a,0x6fcf72][i%5],p[0]+(rnd(i)-.5)*.25,p[1]+(rnd(i+4)-.5)*.2,.15+rnd(i+6)*.1).rotation.set(i,i*2,i)}return g};
const ALT=arch(2.25,4.3);bx(ALT,5.6,.06,4,0xe9dcc4,0,.02,1);bx(ALT,1.5,.04,9,0xe4335a,0,.05,5);bx(ALT,1.3,.35,.9,0xffffff,0,.17,-.2);
const AIS=arch(2.3,5.1);bx(AIS,1.7,.05,18,0xe4335a,0,.03,7);const CH=[];for(let i=0;i<4;i++)CH.push(P.chair(0xf4f0e4));
const SG1=P.text(['JAMES &','CADE'],3.7,1.6,{bg:'#fff6e0',edge:'#ff8fb0',c:'#7a1238'}),SG2=P.text(['JAMES &','~CADE','JOKIC'],3.7,1.95,{bg:'#fff6e0',edge:'#ff8fb0',c:'#7a1238'});
const SG3=P.text(['JAMES &','~CADE','? ? ?'],3.7,1.95,{bg:'#fff6e0',edge:'#ff8fb0',c:'#7a1238'});
const PN=[P.pan(),P.pan(),P.pan()];
const FEN=P.grp();for(let i=0;i<9;i++)if(Math.abs(i-4)>1||1)bx(FEN,.34,1.35+(i%2)*.12,.1,0xffffff,(i-4)*.55,.7);bx(FEN,5,.13,.08,0xe9e9e9,0,.4,-.06);bx(FEN,5,.13,.08,0xe9e9e9,0,1.05,-.06);for(const s of[-1,1])bx(FEN,.3,1.9,.3,0xd1495b,s*2.6,.95);
const BAN=P.text(['CADE','4 EVER'],3,1.7,{bg:'#ff8fb0',edge:'#ffffff',c:'#7a1238'});
tree(X-5,-22,1.4,0xff9fc0);tree(X+5.5,-23,1.5,0xff9fc0);tree(X-9,-27,1.6,0x6fcf72);tree(X+10,-28,1.6,0x6fcf72);
const dropY=(t,a,h=8)=>t<a-.3?null:t<a?h*(1-((t-a+.3)/.3)**2):Math.abs(Math.sin((t-a)*13))*.25*(1-seg(t,a,a+.45));

// 0 James waters the flowers, then literally falls in love
{const f=W_(0,'fall'),lv=W_(0,'love'),hit=lv+.12;
shot(0,f-.35,(t,k)=>{act(J,{x:xj+.95,z:4,r:-.35,ra:1.25,la:.2,wide:.6,talk:.35+.3*Math.sin(t*12),hz:Math.sin(t*6)*.12,y:Math.abs(Math.sin(t*6))*.08});hold(J,CAN,'r',0,-.3,.2,[1.25,0,0]);const g=P0;put(g,{x:xj+.05,z:5.2,s:1.0+k*.15});pour(t,xj+1.05,1.5,5.15,-.9,.1);cam([xj+.45,2.7,mix(13.6,12.6,k)],[xj+.45,2.1,4]);return{sx:xj}});
shot(f-.35,L(1),(t,k,v)=>{const fl=seg(t,lv-.2,hit)**2,bo=t>hit?Math.abs(Math.sin((t-hit)*12))*.12*(1-seg(t,hit,hit+.5)):0;act(J,{x:xj+.95,z:4,y:hop(t,f-.3,.25,.3)+fl*.45+bo,r:0,fall:(1.5*fl)-(seg(t,lv-.45,lv-.2)-fl)*.12*(t<hit),brow:-1,wide:t<hit?.6:1.7,talk:t<hit?1:.25,la:fl*2.6,ra:fl*2.6,lz:.3,rz:.3,px:t<hit?1:0});hearts(t,f-.1,xj-.1,t>hit?1.1:2.7,4.4);const m=io(seg(t,lv-.2,hit+.12));put(P0,{x:xj+.05,z:5.2,s:1.15,rz:t>hit?Math.sin((t-hit)*18)*.25*(1-seg(t,hit,hit+.6)):0});if(t<f)pour(t,xj+1.05,1.5,5.15,-.9,.1);put(CAN,{x:xj+1.75,y:t<f?1.2:Math.max(0,1.2-(t-f)*(t-f)*9),z:4.7,rz:Math.min(1.5,Math.max(0,t-f)*5)});burst(t,hit,xj,.2,4.6,{c:0xd9cfc0,n:18});cam([xj+mix(.45,-.2,m)+shake(t,hit,.2,.4),mix(2.7,2.6,m),mix(12.6,12.3,k)],[xj+mix(.45,-.2,m),mix(2.1,.65,io(seg(t,lv-.15,lv+.3))),4]);return{sx:xj}});
sfx('water',.1,.5);sfx('gasp',f-.4,.8);sfx('sparkle',f,.9);sfx('slam',hit,1);sfx('boing',hit+.2,.5)}
const P0=P.sapling();
// 1 Cade in golden light, James hits the ground on one knee
{const d=W_(1,'drop'),n=W_(1,'knee'),hit=n-.02;
shot(L(1),d-.12,(t,k)=>{const x=xk-.6;act(CA,{x,z:4,r:mix(-.5,.2,k),walk:t*3.4,hz:Math.sin(t*2.6)*.16,hy:Math.sin(t*2.6)*.3,wide:1.6,talk:.1,blink:(t-L(1))%.9<.1&&k>.2,ra:2.5*seg(k,.35,.6),rz:-.25*seg(k,.35,.6)});for(let i=0;i<7;i++){const q=(t*.8+rnd(i))%1;put(SPK[i],{x:x+(i%2?1:-1)*(1.05+rnd(i+3)*.7),y:1.2+rnd(i+6)*2.8,z:4.7,s:Math.sin(q*Math.PI)*1.3+.01,rz:t*2+i})}cam([x,2.5,mix(11.6,9.6,k)],[x,2.15,4]);return{mood:'dawn',sx:x}});
shot(d-.12,L(2),(t,k)=>{const x=xk-.6,dn=t>=hit;if(!dn){act(J,{x:x-1.15,z:4,r:.95,y:hop(t,d-.1,hit-d+.12,1.5),brow:-.6,la:2.4,ra:2.4,lz:.4,rz:.4,wide:1.5,talk:.8})}else{act(JF,{x:x-1.15,z:4,y:-.42,r:.95,sq:1-.22*Math.max(0,1-(t-hit)*5),la:.4,ra:1.75*back(seg(t,hit+.12,hit+.32)),wide:1.5,talk:.3,brow:-.8,hx:-.15});if(t>hit+.12){hold(JF,RB,'r',0,.02,.12,[1.75,0,0]);RB.lid.rotation.x=-1.6*seg(t,hit+.35,hit+.5)}}act(CA,{x:x+1.05,z:3.9,r:-.75,y:hop(t,hit,.3,.45),brow:-1,wide:.7,talk:dn?1:.2,la:dn?2.2:.2,ra:dn?2.2:.2,lz:dn?-.3:.1,rz:dn?-.3:.1});burst(t,hit,x-1.1,.2,4.6,{c:0x9ccf7a,n:22});cam([x+shake(t,hit,.22,.45),2.6,mix(13.4,12.4,k)],[x,1.95,4]);ui(()=>pow(t,hit,...scr(x-.9,.4,4.8),1));return{sx:x}});
sfx('sparkle',L(1)+.1,1);sfx('sparkle',L(1)+.8,.7);sfx('slam',hit,1.1);sfx('ding',hit+.4,.8)}
const SPK=[];for(let i=0;i<12;i++){const g=P.grp();bx(g,.07,.42,.05,glow(0xfff3a0));bx(g,.42,.07,.05,glow(0xfff3a0));SPK.push(g)}
// 2 everything he owns, then the truck
{const e=W_(2,'everyt'),an=W_(2,'an')-.12,x=xk-.6;
shot(L(2),e-.28,(t,k)=>{act(JF,{x:x-.95,z:4,y:-.42,r:.8,ra:1.75,la:1.6,lz:-.5,...say(t,L(2),an),brow:-.9,hx:-.2,hz:Math.sin(t*8)*.08});hold(JF,RB,'r',0,.02,.12,[1.75,0,0]);RB.lid.rotation.x=-1.6;act(CA,{x:x+.95,z:3.8,r:-.7,la:2.2,ra:2.2,lz:-.3,rz:-.3,brow:-1,wide:1.2,talk:.2,hz:Math.sin(t*5)*.1,py:-1});hearts(t,L(2)-1,x,2,3.4,8);cam([x-.1,2.4,mix(12.2,11.2,k)],[x-.1,1.75,4]);return{sx:x}});
shot(e-.28,an,(t,k)=>{act(JF,{x:x-.95,z:5.2,y:-.42,r:.6,ra:2.7,la:2.7,lz:.5,rz:.5,...say(t,L(2),an),brow:-.9,hx:-.2});act(CA,{x:x+.95,z:5,r:-.5,y:hop(t,e+.05,.3,.5),la:2.2,ra:2.2,lz:-.3,rz:-.3,brow:-1,wide:.9,talk:.9});PILE.forEach(([o,dx,z,dt,h=0])=>{const y=dropY(t,e+dt);if(y!=null){put(o,{x:x+dx,y:y+h,z,rz:Math.sin(dx*3)*.09})}});burst(t,e+.02,x,.2,3,{c:0xcfc3b0,n:22,s:1.2});cam([x+shake(t,e,.2,.3)+shake(t,e+.1,.2,.3)+shake(t,e+.2,.2,.3),2.9,mix(15.6,14.8,k)],[x,2.2,4]);return{sx:x}});
shot(an,L(3),(t,k)=>{const tx=mix(15,28,k);drive(truck,tx,{dir:1,y:Math.abs(Math.sin(t*19))*.12,rz:Math.sin(t*15)*.025});ride(J,truck,0,{turn:-.75,wide:1.7,talk:.4,la:1.6,ra:1.6,brow:.3,y:.1});[[MX,1],[LM,2],[KY,3]].forEach(([p,s],i)=>ride(p,truck,s,{turn:-1.35,brow:-1,wide:1,talk:.6+.4*Math.sin(t*18+i),la:2.7,ra:2.7,lz:.3,rz:.3,y:.35+Math.abs(Math.sin(t*14+i))*.25}));burst(t,an+.1,15,.3,10,{c:0xcfc3b0,n:20});cam([tx-.3,3.2,mix(22.5,21.3,k)],[tx-.3,2.2,9.6]);return{sx:tx}});
for(let i=0;i<3;i++)sfx(i==1?'crunch':'slam',e+i*.09,.7);sfx('engine',an,.8,{d:1.4});sfx('hornhorn',an+.75,.8)}
// 3 one, two, three on Jake's lawn
{const T3=[W_(3,'maxey'),W_(3,'lamelo'),W_(3,'keyonte')],g=W_(3,'gone')-.12,P3=[MX,LM,KY],x=xk;
shot(L(3),g,(t,k)=>{P3.forEach((p,i)=>{const y=dropY(t,T3[i]+.08);if(y==null)return;const dn=t>T3[i]+.08;act(p,{x:x+(i-1)*1.6,z:4-Math.abs(i-1)*.2,y,r:-(i-1)*.12,sq:dn?1-.35*Math.max(0,1-(t-T3[i]-.08)*4):1.15,brow:-1,wide:.8,talk:dn?.35:1,la:dn?.2:2.8,ra:dn?.2:2.8,lz:.12,rz:.12,py:.2,hy:Math.sin(t*3+i)*.3});put(cs[i],{x:x+(i-1)*1.6+.1,z:5,y:Math.max(0,y*1.15),s:.8})});let b=0;P3.forEach((p,i)=>b=b||burst(t,T3[i]+.08,x+(i-1)*1.6,.2,4.5,{c:0x9ccf7a,n:14,d:.6}));cam([x+T3.reduce((a,q)=>a+shake(t,q+.08,.18,.35),0),2.8,mix(15.3,14.7,k)],[x,2.0,4]);return{sx:x}});
shot(g,L(4),(t,k)=>{act(JK,{x:x+.05,z:5.2,y:Math.abs(Math.sin((t-g)*8))*.55,la:2.5,ra:2.5,lz:.6,rz:.6,wide:1.8,talk:.7,brow:-.7});P3.forEach((p,i)=>act(p,{x:x+[-1.75,.05,1.75][i],z:i==1?2.6:4,y:i==1?.95:0,r:[.35,0,-.35][i],px:[1,0,-1][i],py:-.4,brow:i==1?-1:.2,wide:.6,talk:0,blink:(t-g-.5)>0&&(t-g-.5)<.12}));put(STEP,{x:x+.05,z:2.6});cam([x,2.8,mix(15.4,14.2,k)],[x,2.2,4]);ui(()=>bubble(t,g+.35,L(4)-.1,'THREE?!',head(JK),{dx:-110,dy:215,z:50}));return{sx:x}});
T3.forEach(q=>sfx('thud',q+.08,1.1));sfx('cheer',g,.6,{d:1.2})}
const STEP=P.box(1.4,.95,1,0x8a5a3a);
// ---- the wedding set, used twice with the same cameras ----
const aisle=(t,k,two)=>{put(AIS,{x:X,z:Z-6});put(two==2?SG3:two?SG2:SG1,{x:X,y:two?4.05:4.25,z:Z-5.1,rz:two?-.05+Math.sin(t*3)*.02:0});const g=[[TH,-1.85,0],[AI,1.85,0],[DA,-2.1,-3],[AS,2.1,-3]];g.forEach(([p,x,z],i)=>{put(CH[i],{x:X+x,z:Z+z});act(p,two?{x:X+x,y:.78,z:Z+z+.1,sit:1,blink:1,hz:(i%2?1:-1)*.45,hx:.25+Math.sin(t*2+i)*.05,lean:.12,fall:0,wide:.8,talk:.35+.35*Math.sin(t*2.2+i),brow:-.2,r:x>0?-.15:.15}:{x:X+x,y:.05+Math.abs(Math.sin(t*8+i))*.3,z:Z+z+.6,r:x>0?-.35:.35,la:2.6,ra:2.6,lz:.2,rz:.2,wide:1.7,talk:.6,brow:-.6})})};
const petals=(t,x,z,n=26,sp=1)=>{for(let i=0;i<n;i++){const q=(t*(.45+rnd(i)*.3)*sp+rnd(i+5))%1;put(PET[i],{x:x+(rnd(i+2)-.5)*5+Math.sin(t*2+i)*.3,y:5*(1-q),z:z-2+rnd(i+9)*4,rx:t*3+i,rz:t*2})}};
const suit=(t,k,a,two)=>{put(ALT,{x:X,z:Z-3});const s=out(seg(t,a,a+.4)),u=t>a+.4;act(JW,{x:X,z:Z,r:(1-s)*TAU,y:hop(t,a,.4,.4),la:u?.9:0,lz:u?.5:.1,ra:u?2.75:.6,rz:u?.55:.1,wide:1.8,talk:.08,brow:two?-1:-.5,hz:u?-.12:0,px:two?.4:0});if(two){put(TAG,{x:X-.3,y:1.32,z:Z+.42,rz:Math.sin(t*7)*.25,s:1.5})}if(u)for(let i=0;i<8;i++){const q=(t*1.1+rnd(i))%1;put(SPK[i],{x:X+(i%2?1:-1)*(1+rnd(i+3)*.9),y:.8+rnd(i+6)*3,z:Z+.6,s:Math.sin(q*Math.PI)*(two?.6:1.2)+.01,rz:t*2+i})}cam([X,2.4,Z+mix(8.8,7.8,k)],[X,2.0,Z]);return{sx:X}};
const band=(t,k,two)=>{put(ALT,{x:X,z:Z-5});const w=two?6:15;[[B1,-1.15,0],[B2,1.15,0],[B3,0,-1.7]].forEach(([p,x,z],i)=>{const up=i==2?.7:0;if(i==2)put(STEP2,{x:X,z:Z+z});const s=Math.sin(t*w+i*2);act(p,{x:X+x,z:Z+z,y:up+(two?0:Math.abs(Math.sin(t*7.5+i))*.22),la:1.25+s*.35,ra:1.25-s*.35,lz:-.12,rz:-.12,lean:two?.2:.05,hz:two?(i-1)*.3+.25:Math.sin(t*7.5+i)*.25,hx:two?.3:0,blink:two&&i!=1,brow:two?.5:-.6,wide:two?.8:1.7,talk:two?.1:.4,sweat:two&&i==1});put(PN[i],{x:X+x,z:Z+z+.85,y:up})});cam([X,2.9,Z+mix(11.6,10.7,k)],[X,2.0,Z]);return{sx:X}};
const STEP2=P.box(1.6,.7,2.4,0xffffff);
// 4 big wedding
{const w=W_(4,'white')-.12,s=W_(4,'steel')-.12;
shot(L(4),w,(t,k)=>{aisle(t,k,0);act(CV,{x:X,z:Z+mix(-3.4,1.9,k),walk:t*7,la:1.15,ra:1.15,lz:-.32,rz:-.32,wide:1.8,talk:.1,brow:-.6,hz:Math.sin(t*7)*.1});put(FF,{x:X,y:1.0,z:Z+mix(-3.4,1.9,k)+.72});petals(t,X,Z);cam([X,3.1,Z+mix(12.2,11.6,k)],[X,2.55,Z]);return{sx:X}});
shot(w,s,(t,k)=>suit(t,k,w+.05,0));shot(s,L(5),(t,k)=>band(t,k,0));
sfx('wedding',L(4)+.1,.9);sfx('cheer',L(4)+.2,.5,{d:2});sfx('whoosh',w,.7);sfx('sparkle',w+.45,.8);sfx('steel',s+.05,1);hush(L(4),L(5))}
// 5 crying at the altar
const altar=(t,a)=>{put(ALT,{x:X,z:Z-1.9,s:[1.05,1.28,1]});put(STEP2,{x:X,z:Z-1.9,s:[.9,1.1,.5]});act(PA,{x:X,z:Z-1.6,y:.77,...a})};
{const f1=W_(5,'forever'),f2=W_(5,'forever',1),um=f1-.55;
shot(L(5),um,(t,k)=>{put(ALT,{x:X,z:Z-3});act(JW,{x:X-.15,z:Z,r:.12,la:2.0,ra:2.0,lz:-.05,rz:-.05,wide:1.9,talk:.8+.3*Math.sin(t*22),brow:-1,hx:-.18,hz:Math.sin(t*14)*.09,blink:1,y:Math.abs(Math.sin(t*11))*.08});spray(t,L(5)-.8,X-.15,2.35,Z+.1,1);cam([X-.1,2.5,Z+mix(7.4,6.5,k)],[X-.1,2.05,Z]);return{sx:X}});
shot(um,E(5)+.12,(t,k)=>{const y=back(seg(t,um+.15,um+.35)),h=t>f2-.08;altar(t,{ra:1.6,la:1.3,lz:-.2,brow:.3,wide:.7,px:-1,hy:-.3,blink:t>f1&&t<f1+.15});put(UM,{vis:y>.05,x:X+.62,y:2.4,z:Z-1.0,s:[Math.max(.02,y),1,Math.max(.02,y)],rz:-.06});act(JW,{x:X-(h?.72:1.35),z:Z,r:.85,la:h?1.5:2.6,ra:h?1.5:2.6,lz:h?-.4:.4,rz:h?-.4:.4,...say(t,f1-.1,E(5)),wide:1.8,brow:-1,hx:-.15,hz:Math.sin(t*14)*.07,y:hop(t,f1,.3,.35)+hop(t,f2,.3,.3)});spray(t,um-.8,X-(h?.6:1.25),2.35,Z+.1,.9,1);act(CV,{x:X+(h?.6:1.35),z:Z-.1,r:-.7,la:h?1.4:1.1,ra:1.1,lz:-.2,rz:-.3,wide:h?.6:1.6,talk:h?.7:.1,brow:-1,px:h?-1:0,sq:h?1.08:1,hz:h?.18:0});cam([X+shake(t,f1,.12,.3)+shake(t,f2,.18,.4),2.7,Z+mix(11.6,10.6,k)],[X,2.25,Z]);return{sx:X}});
sfx('water',L(5),.8);sfx('water',L(5)+.9,.7);sfx('pop',um+.15,1);sfx('water',f1-.2,.5);sfx('splat',f2,.5)}
// the three they left behind, watching over from Jake's yard
const ex=(t,k,two)=>{[MX,LM,KY].forEach((p,i)=>act(p,{x:xk+(i-1)*1.55,z:4,r:-.35,px:-1,brow:two?.7:-.4,wide:.7,talk:two&&i!=1?.5*Math.abs(Math.sin(t*13+i)):0,la:i==1&&!two?1.7:.9,ra:.9,lz:-.35,rz:-.35,hy:two?Math.sin(t*9+i)*.35:-.2,hz:two?0:.12*(i-1)}));put(POP,{x:xk-.1,y:1.15,z:4.8});cam([xk,2.7,mix(15.4,14.8,k)],[xk,2.1,4])};
shot(E(5)+.12,L(6),(t,k)=>{ex(t,k,0);ui(()=>bubble(t,E(5)+.25,L(6),'hmph.',head(LM),{dx:-40,dy:40,z:50}));return{sx:xk}});
// 6 six days, then the gate
{const lt=W_(6,'later')+.3,c0=W_(6,'cade')-.12,sc=W_(6,'suitcase'),fl=W_(6,'still')-.1,ff=W_(6,'flowers'),end=Math.max(c0,lt);
shot(L(6),end,(t,k)=>{put(ALT,{x:X,z:Z-4});put(CAL,{x:X,y:1.5,z:Z});for(let i=5;i>=0;i--){const a=L(6)+.35+i*.3,q=i<5?Math.max(0,t-a):0;if(q<1)put(DAYS[i],{x:X-q*q*5*(i%2?1:-1)-q*(i%2?1:-1),y:1.58+q*3-q*q*7,z:Z+.12+(5-i)*.012+q*3.4,rx:-q*4,rz:q*3*(i%2?1:-1)})}const hit=L(6)+.35+5*.3;cam([X+shake(t,hit,.14,.35),3.1,Z+mix(8.6,7.4,k)],[X,2.45,Z]);return{sx:X}});
const gate=(t)=>{put(FEN,{x:xe,z:3.6});HOME.Evan.pivot.rotation.y=1.75;HOME.Evan.lamp.visible=true};
shot(end,fl,(t,k)=>{gate();act(CV,{x:xe-.45,z:5,r:.1,brow:-.9,wide:.6,talk:0,la:1.15,lz:-.2,ra:.1,rz:.15,hz:.1,px:Math.sin(t*2)});put(FW,{x:xe-1.0,y:1.05,z:5.75,rz:.15});const y=t<sc-.3?null:dropY(t,sc+.05,5);if(y!=null)put(SC,{x:xe+.75,z:5.5,y});act(EV,{x:xe+1.4,z:2.3,y:hop(t,sc+.1,.3,.5),r:-.35,brow:-1,wide:.9,talk:t>sc?1:.3,la:t>sc?2.3:0,ra:t>sc?2.3:0,lz:-.2,rz:-.2,px:-1});burst(t,sc+.05,xe+.8,.1,5.6,{n:10,s:.6});cam([xe+.1+shake(t,sc+.05,.12,.3),2.7,mix(14.6,13.6,k)],[xe+.1,2.05,4]);return{mood:'grey',sx:xe}});
shot(fl,L(7),(t,k)=>{gate();const dr=1-.35*seg(t,ff,ff+.3);act(CV,{x:xe-.1,z:5,r:0,brow:-1,wide:.7,talk:0,la:1.55,ra:1.55,lz:-.35,rz:-.35,hx:.12+.12*seg(t,ff,ff+.3),py:-1,tears:t>ff+.25,sq:1});put(FW,{x:xe-.1,y:1.2,z:6,s:[1.25,1.25*dr,1.25]});for(let i=0;i<7;i++){const q=t-ff-i*.11;if(q>0)put(PET[i],{x:xe-.1+(rnd(i)-.5)*1.1+Math.sin(q*6+i)*.2,y:Math.max(.03,1.7-q*1.5),z:6.3,rz:q*4,rx:q*3})}cam([xe-.1,2.5,mix(12.4,11.2,k)],[xe-.1,1.75,5]);return{mood:'grey',sx:xe}});
for(let i=0;i<5;i++)sfx('paper',L(6)+.35+i*.3,.8);sfx('stamp',L(6)+1.85,.9);sfx('thud',sc+.05,1);sfx('gasp',sc+.1,.6);sfx('slide',ff,.7);hush(end,L(7))}
// 7 Evan runs
{const a=W_(7,'james',1)-.14,c=W_(7,'cade');
shot(L(7),a,(t,k)=>{const x=mix(-12,5.5,k);act(EV,{x,z:5.4,r:.95,walk:t*22,lean:.25,la:1.2+Math.sin(t*22)*.9,ra:1.2-Math.sin(t*22)*.9,lz:.25,rz:.25,wide:1.4,talk:1,brow:-1,sweat:1,y:Math.abs(Math.sin(t*22))*.18});for(let i=0;i<8;i++){const q=(t*3+i/8)%1;put(DST[i],{x:x-.7-q*2.6,y:.15+q*.7,z:5.4+(rnd(i)-.5),s:(1-q)*1.3+.01,rz:t*5+i})}cam([x+.1,2.5,mix(14.2,13.4,k)],[x-.1,2.05,5]);return{sx:x}});
shot(a,L(8),(t,k)=>{const x=xj+.1,s=out(seg(t,a,a+.25));put(BAN,{x:xj+.3,y:3.2,z:.75});act(EV,{x:x-1.15-(1-s)*2,z:4.3,r:.8,lean:.15+.12*Math.sin(t*16)*(t<c+.5),la:t>c-.1?2.0:1.5,ra:t>c-.1?2.0:1.5,lz:t>c-.1?.9:-.2,rz:t>c-.1?.5:-.2,...say(t,a,E(7)),wide:1.5,brow:-.9,sweat:1,y:hop(t,c,.3,.35)});act(J,{x:x+1.05,z:4,r:-.2,ra:1.25,la:.1,wide:.6,talk:.3+.2*Math.sin(t*12),hz:Math.sin(t*6)*.12,px:.7,brow:-.3});hold(J,CAN,'r',0,-.3,.2,[1.25,0,0]);put(P0,{x:x+1.8,z:5.4,s:.9});pour(t,x+1.65,1.5,5.2,.1,.2);cam([x+shake(t,a+.2,.12,.3),2.6,mix(13.6,12.6,k)],[x,2.1,4]);return{sx:x}});
sfx('steps',L(7),1,{n:12,gap:.14});sfx('screech',a-.05,.5);sfx('water',a+.3,.35);sfx('boing',c,.4)}
const DST=[];for(let i=0;i<8;i++)DST.push(P.box(.4,.4,.4,0xe4dccb));
// 8 Cade WHO?
{const c=W_(8,'cade')-.1,w=W_(8,'who'),f=w+.42;
shot(L(8),L(9),(t,k)=>{const x=xj-.3,q=Math.max(0,t-f),z=io(seg(t,c,w));put(BAN,{x:xj+.3,y:t<f?3.2:Math.max(.05,3.2-q*q*15),z:.75,rx:t<f?0:Math.min(1.45,q*3),rz:t<f?0:.1});act(J,{x:x+.5,z:4,r:-.1,...say(t,c,E(8)),wide:t>c&&t<E(8)?.9:.5,brow:t>w?-1:0,hz:.22*seg(t,w-.1,w+.1),hy:-.1,px:t>w?-.4:0,blink:(t>w+.35&&t<w+.45)||(t>w+.65&&t<w+.75),ra:t>w?2.0:.1,rz:t>w?.35:.06,la:.05});cam([x+.25,2.6,mix(11.2,9.2,z)-.25*k],[x+.25,2.3,4]);return{sx:x}});
silence(c-.3,L(9));sfx('slide',f,.5,{d:.4});sfx('thud',f+.45,.8);sfx('cricket',f+.1,1)}
// 9 the same wedding again, same cameras
{const w=W_(9,'white')-.12,e=E(9)+.1;
shot(L(9),w,(t,k)=>{const r=band(t,k,1);ui(()=>bubble(t,L(9)+.35,w,'again?',head(B2),{dx:-90,dy:60,z:50}));return r});shot(w,e,(t,k)=>suit(t,k,w+.05,1));shot(e,L(10),(t,k)=>{ex(t,k,1);ui(()=>bubble(t,e+.05,L(10),'AGAIN?!',head(MX),{dx:0,dy:45,z:52}));return{sx:xk}});
sfx('steel',L(9)+.05,.8,{st:.2});sfx('wedding',w+.1,.8);sfx('yawn',L(9)+.7,.7);sfx('whoosh',w,.7);sfx('sparkle',w+.45,.5);sfx('gasp',e,.7);hush(L(9),L(10))}
// 10 who is it? big feet, then Jokic
{const n=W_(10,'nikola')-.12,jk=W_(10,'jokic'),fr=L(10)+1.15;
const st=t=>Math.sin(t*5.2);
shot(L(10),fr,(t,k)=>{aisle(t,k,2);petals(t,X,Z,5,.6);cam([X+Math.sin(t*40)*.03*(Math.abs(st(t))<.25),3.1,Z+mix(12.2,11.6,k)],[X,2.55,Z]);return{sx:X}});
shot(fr,n,(t,k)=>{aisle(t,k,1);[SG2].forEach(o=>o.visible=false);const z=Z+mix(-1.8,.9,k);act(NJ,{x:X,z,y:0,walk:t*5.2,la:1.15,ra:1.15,lz:-.3,rz:-.3});put(FW,{x:X,y:1.15,z:z+.85,s:1.3});const q=Math.abs(st(t))>.93?1:0;cam([X,.75+Math.abs(Math.cos(t*5.2))*.05,z+mix(4.5,4.0,k)],[X,0,z]);return{sx:X}});
shot(n,L(11),(t,k)=>{const z=io(seg(t,jk-.25,jk+.05));aisle(t,k,1);act(NJ,{x:X,z:Z+mix(-2.4,.6,seg(t,n,jk-.1)),walk:t<jk-.1?t*5.2:null,la:1.05,ra:1.05,lz:-.3,rz:-.3,wide:.8,brow:0,blink:t>jk+.55&&t<jk+.75});put(FW,{x:X,y:.95,z:Z+mix(-2.4,.6,seg(t,n,jk-.1))+.85,s:1.1});if(t>jk)[TH,AI,DA,AS].forEach((p,i)=>{const s=i%2?1:-1;act(p,{x:X+s*(i<2?1.85:2.1),z:Z-(i<2?0:3)+.6,y:hop(t,jk+i*.03,.3,.5),r:-s*.7,la:2.3,ra:2.3,lz:.1,rz:.1,brow:-1,wide:1.1,talk:1,px:-s})});cam([X+shake(t,jk,.2,.4),3.0,Z+mix(12.2,10.4,z)-.3*k],[X,mix(2.55,2.4,z),Z]);ui(()=>{pow(t,jk,...scr(X,2.6,Z+.8),1.4);flash(t,jk,.14)});return{sx:X}});
sfx('yawn',L(10)+.2,.8);for(let i=0;i<Math.floor((n-fr)/.604);i++)sfx('boom',fr+.2+i*.604,.45);sfx('riser',n-.1,.6,{d:1.2});sfx('sting',jk,1);sfx('gasp',jk+.35,.8);silence(L(10),jk)}
// 11 same vows?
{const lk=W_(11,'look')-.05,s=W_(11,'same')-.1,vw=W_(11,'vows'),um=E(11)+.55,cr=E(11)+.75;
const trio=(t,cry)=>{act(JW,{x:X-1.35,z:Z,r:t<cr?.55:.35,la:cry?2.6:1.5,ra:cry?2.6:1.5,lz:cry?.4:-.35,rz:cry?.4:-.35,wide:1.8,talk:cry?.9+.3*Math.sin(t*22):.08,brow:-1,blink:cry,hx:cry?-.15:(t>E(11)?Math.sin((t-E(11))*22)*.15:0),y:cry?Math.abs(Math.sin(t*11))*.08:0,px:t>lk?.5:1});act(NJ,{x:X+1.4,z:Z-.1,r:-.35,la:1.05,ra:1.05,lz:-.3,rz:-.3,wide:.8,blink:t>vw+.45&&t<vw+.6,px:t>vw?-1:0});put(FW,{x:X+1.12,y:.95,z:Z+.75,s:1})};
const cu=W_(11,'james')-.12;shot(L(11),cu,(t,k)=>{trio(t,0);const h=io(seg(t,lk+.35,lk+.65));altar(t,{la:1.3,ra:1.3,lz:-.35,rz:-.35,brow:.2,wide:.6,hy:mix(.65,-.65,h),px:mix(1,-1,h),blink:t>lk+.42&&t<lk+.55});put(BK,{x:X,y:2.15,z:Z-.8,rx:.35});cam([X,2.7,Z+mix(11.6,10.6,k)],[X,2.25,Z]);return{sx:X}});
shot(cu,s,(t,k)=>{put(ALT,{x:X,z:Z-3});put(STEP2,{x:X+.75,z:Z-1.2,s:[.9,1.1,.5]});act(PA,{x:X+.75,z:Z-.9,y:.77,r:-.45,la:1.3,ra:1.3,lz:-.35,rz:-.35,brow:.8,wide:.6,px:-1,lean:.05+.22*io(k),blink:t>cu+.5&&t<cu+.6});put(BK,{x:X+.4,y:2.12-.1*k,z:Z-.12+.1*k,r:-.45,rx:.35});act(JW,{x:X-.75,z:Z,r:.1,la:.1,ra:.1,wide:1.9,talk:.06,brow:-1,sweat:1,px:Math.sin((t-cu)*7)>0?1:-1,y:Math.abs(Math.sin(t*20))*.03,hz:Math.sin(t*20)*.03});cam([X-.05,2.6,Z+mix(8.2,7.2,k)],[X-.05,2.3,Z]);return{sx:X}});
shot(s,E(11)+.3,(t,k)=>{put(ALT,{x:X,z:Z-1.6});act(PA,{x:X,z:Z-.75,y:.35+hop(t,W_(11,'bombo'),.25,.2),la:1.3,ra:1.3,lz:-.35,rz:-.35,brow:t>s+.3?.7:0,...say(t,s,E(11)),hy:-.3,px:-.8,hx:.05,hz:-.08,lean:.1});put(BK,{x:X,y:1.65,z:Z+.05,rx:.35});act(JW,{x:X-1.4,z:Z-1.1,r:.8,wide:1.8,talk:.08,brow:-1,px:1,hz:.1});act(NJ,{x:X+1.45,z:Z-1.3,r:-.6,wide:.8});cam([X+shake(t,W_(11,'bombo'),.1,.35),2.75,Z+mix(8.3,7.7,k)],[X,2.35,Z-1]);return{sx:X}});
shot(E(11)+.3,L(99),(t,k)=>{const c=t>cr,y=back(seg(t,um,um+.2));trio(t,c);altar(t,{ra:1.6,la:.9,lz:-.2,brow:.5,wide:.7,blink:t>um+.35,hy:0});put(UM,{vis:y>.05,x:X+.62,y:2.4,z:Z-1.0,s:[Math.max(.02,y),1,Math.max(.02,y)],rz:-.06});if(c)spray(t,cr,X-1.15,2.35,Z+.1,1,1);cam([X,2.7,Z+mix(11.6,10.8,k)],[X,2.25,Z]);return{sx:X}});
silence(s-.25,E(11)+.4);sfx('pop',um,1.1);sfx('water',cr,1);sfx('water',cr+.7,.8);sfx('wedding',cr+.1,.8)}
