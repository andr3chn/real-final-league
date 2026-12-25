// Kawhi's face is never given brow/talk/wide/blink anywhere in this file: it must not change, not even on the last word.
const A=manager('Andre'),J=manager('James');
const stripes=(g,c)=>{for(const y of[.2,.5,.8])bx(g.to,.94,.11,.54,c,0,y);for(const a of[g.la,g.ra])for(const y of[-.08,-.27])bx(a,.285,.08,.355,c,0,y);for(const l of[g.ll,g.rl])for(const y of[-.15,-.4])bx(l,.335,.09,.375,c,0,y);return g};
const AP=stripes(manager('Andre',{top:0x4b3f8f,pants:0x4b3f8f,nightcap:0x4b3f8f,slippers:0xffc928}),0xb9aef5);AP.sh.position.set(0,.9,.45); // sunglasses parked on the nightcap
const JP=stripes(manager('James',{top:0xd13b3b,pants:0xd13b3b,cap:null,stripe:null,nightcap:0xd13b3b,slippers:0xff9ec2}),0xfff1e0);
const pj=(k,c,s)=>wear(player(k),{nightcap:c,slippers:s});
const KN=pj('kawhi',0x3d7ea6,0x9fd8ef),CN=pj('clingan',0xe4572e,0xff9ec2),LN2=pj('lebron',0x2a9d8f,0xffd23f),KEN=pj('kessler',0x7b4fa3,0xffc928),OGN=pj('anunoby',0xf4a33b,0x6fcf72),NEN=pj('nembhard',0x57b85f,0xff8fb0);
const KD=player('kawhi'),CD=player('clingan'),PIL=P.pillow(),SK=P.suitcase(0x3d5a80,2),SC=P.suitcase(0x8a5a3a,5);
// managers with huge awake eyes
const pa=(g,p,k=1)=>{act(g,p);g.ey.forEach(e=>e.scale.set(k,p.blink?.12:k,1));return g};
// the lane between the two gates: a little cross street with one house on each side
const LX=-6,LZ=36,SG=G(S);SG.add(sun,sun.target);
const LANE=P.grp();bx(LANE,5.2,.04,40,0x5c6470);for(const s of[-1,1]){bx(LANE,.3,.22,40,0xd9dcd6,s*2.7,.05);for(let i=0;i<13;i++)if(Math.abs(i*2.6-19)>3.4&&i*2.6-19<2){bx(LANE,.14,1.1,.2,0xffffff,s*3.5,.55,i*2.6-19);bx(LANE,.08,.14,2.6,0xffffff,s*3.5,.8,i*2.6-19)}}
for(let i=0;i<5;i++)bx(LANE,.5,.02,2.8,0xf4f6f8,-1.96+i*.98,.03,0);for(const z of[-16,-12,-8,-4.5,4.5,8])bx(LANE,.18,.02,1.7,0xf6e27a,0,.03,z);
const H1=reg(house(0,0xf28c78,0x3d5a80,0x7b4fa3)),H2=reg(house(0,0xb79ae0,0x54627a,0xf4a261));
const gate=(n,c)=>{const g=P.grp();for(const s of[-.75,.75])bx(g,.16,3.7,.16,0xf3e6cf,s,1.85);const b=P.text(n,2.1,.72,{bg:c,c:'#ffffff',edge:'#ffffff',d:.16});ACT.splice(ACT.indexOf(b),1);b.visible=true;g.add(b);b.position.set(0,3.5,.1);return g},GA=gate('ANDRE','#7b4fa3'),GJ=gate('JAMES','#d13b3b');
const lane=(n,gx=2.75)=>{SG.position.z=LZ-3;put(LANE,{x:LX,z:LZ});put(H1,{x:LX-5.3,z:LZ-11,r:.95});put(H2,{x:LX+5.3,z:LZ-11,r:-.95});for(const h of[H1,H2]){h.win.material=n?glow(0xffd98a):m(0x9fd8ef);h.lamp.visible=false}put(GA,{x:LX-gx,z:LZ-1.6});put(GJ,{x:LX+gx,z:LZ-1.6})};
const lx=(g,p)=>act(g,{...p,x:LX+(p.x||0),z:LZ+(p.z||0)}),lp=(g,p,k)=>pa(g,{...p,x:LX+(p.x||0),z:LZ+(p.z||0)},k),lput=(g,p)=>put(g,{...p,x:LX+(p.x||0),z:LZ+(p.z||0)}),lcam=(p,q,r)=>cam([LX+p[0],p[1],LZ+p[2]],[LX+q[0],q[1],LZ+(q[2]||0)],r);
const FILL=new T.AmbientLight(0xffe0bd,0);S.add(FILL); // lifts the faces at night
const sh=(a,b,f)=>shot(a,b,(...q)=>{SG.position.z=0;for(const n of['Thomas','James'])HOME[n].win.material=m(0x9fd8ef);const o=f(...q);FILL.intensity=o.mood=='night'?1.15:0;return o}),N=(x=LX)=>({mood:'night',sx:x}),DY=(x=LX)=>({mood:'day',sx:x});
const zz=(t,x,y,n=3)=>{for(let i=0;i<n;i++){const q=(t*.55+i/n)%1;g2.globalAlpha=Math.sin(q*Math.PI);words('Z',x+q*70+Math.sin(q*7)*14,y-q*150,40+q*50,1)}g2.globalAlpha=1};
music({bpm:98,feel:'sneaky',key:-2});TAIL=2.4;

// 0 nearly midnight: glide over the sleeping street, then the clock, then the paper
const CK=P.clock();for(let i=0;i<12;i++){const a=i/12*TAU,b=bx(CK,i%3?.04:.08,i%3?.08:.14,.02,0x2b2f3a,Math.sin(a)*.5,Math.cos(a)*.5,.055);b.rotation.z=-a}const POLE=P.grp();bx(POLE,.3,3.6,.3,0x2b2f3a,0,1.8);bx(POLE,1,.25,1,0x2b2f3a,0,.12);const MOON=P.grp();bx(MOON,3.4,3.4,.2,glow(0xfff6cf));bx(MOON,2.2,4.2,.2,glow(0xfff6cf));bx(MOON,4.2,2.2,.2,glow(0xfff6cf));bx(MOON,.8,.8,.1,glow(0xe6dcae),-.7,.6,.15);bx(MOON,.5,.5,.1,glow(0xe6dcae),.8,-.7,.15);
const DEAL=P.text(['TRADE','DONE'],2.3,1.5,{bg:'#fff7df',c:'#d13b3b',edge:'#d13b3b'}),TB=P.table(0xb98a5a,1.7,1.1);
const mid=W_(0,'midnight'),one=W_(0,'one');
{const X=5.9;const clock=(mm)=>{put(POLE,{x:X,z:4});put(CK,{x:X,y:4.35,z:4.1,s:1.6});CK.mh.rotation.z=-mm/60*TAU;CK.hh.rotation.z=-(11+mm/60)/12*TAU};
sh(0,mid-.25,(t,k)=>{const q=io(k);clock(54);put(MOON,{x:X+3.2,y:13.5,z:-24});for(const n of['Thomas','James']){HOME[n].win.material=glow(0xffd98a)}cam([X+mix(-4,0,q),mix(8.5,5,q),mix(27,15,q)],[X+mix(-1,0,q),mix(4.6,4.2,q),2]);return N(X)});
sh(mid-.25,W_(0,'andre')-.12,(t,k)=>{const st=Math.min(59,55+Math.floor((t-mid+.25)/.3)),w=((t-mid+.25)%.3);clock(st+(t<mid+1?Math.sin(w*60)*.5*(1-w/.3):0));put(MOON,{x:X+3.2,y:13.5,z:-24});cam([X+shake(t,mid,.08),4.3,mix(9.8,8.8,k)],[X,4.05,4]);ui(()=>pow(t,mid,...scr(X,4.35,4.2),1.5));return N(X)})}
for(let i=0;i<5;i++)sfx('click',mid-.25+i*.3,.8);sfx('cricket',.1,1);sfx('bingbong',mid,.6);
sh(W_(0,'andre')-.12,L(1),(t,k)=>{lane(1,1.95);const h=t>=one,p=back(seg(t,one-.05,one+.15));lput(TB,{z:.3});
 lx(J,{x:1.3,z:-.1,r:-.35,la:h?1.2:mix(1.2,2.9,seg(t,one-.5,one-.15)),ra:h?2.7:.4,rz:.2,wide:1.5,talk:h?.5:.1,brow:-.4,y:hop(t,one,.35,.35)});
 lx(A,{x:-1.3,z:-.1,r:.35,ra:h?1.2:1.3+Math.sin(t*14)*.12,la:h?2.7:.4,lz:.2,wide:1.5,talk:h?.5:.1,y:hop(t,one+.06,.35,.35)});
 lput(DEAL,{y:1.17+hop(t,one,.25,.25),z:.55,s:h?[.66,.66*p,1]:[.66,.04,1]});if(h)burst(t,one,LX,1.3,LZ+.9,{c:0xffe066,n:14,s:.7});
 lcam([shake(t,one,.12),2.8,mix(11.6,10.6,k)],[0,2.25,0]);ui(()=>pow(t,one,...scr(LX,2,LZ+.6),1.2));return N()});
sfx('stamp',one,1.2);sfx('tada',one+.15,.6);

// 1 far too long a handshake, then bed
const bed=W_(1,'bed'),go=W_(1,'dem',1)-.1;
sh(L(1),go,(t,k,v)=>{lane(1,4.8);const q=Math.sin(v*17),am=.24;for(const[g,s]of[[A,-1],[J,1]])lx(g,{x:s*.98,z:0,r:-s*1.0,[s<0?'ra':'la']:1.5+q*am,[s<0?'rz':'lz']:0,wide:1.7,talk:.15,y:Math.max(0,q*s)*.14,hx:q*.1,hz:q*s*.07,sq:1+q*.04});lcam([q*.04,2.7,mix(9.4,8.4,k)],[0,2.2,0]);return N()});
for(let i=0;i<4;i++)sfx('boing',L(1)+.1+i*.36,.35);
// two bedrooms side by side, front cut away
const R=room({wall:0x8fb7d9,floor:0x9a6b45,window:0,h:9}),B1=P.bed(0x7b4fa3),B2=P.bed(0xd13b3b),QA=P.box(1.94,.26,1.9,0x7b4fa3),QJ=P.box(1.94,.26,1.9,0xd13b3b);for(const[b,c]of[[B1,0x7b4fa3],[B2,0xd13b3b]])bx(b,1.99,.42,.05,c,0,.68,1.67);bx(R,.18,9,5.6,0xffffff,0,4.5,-.7);bx(R,4.9,9,.06,0xf0a99a,2.5,4.5,-3.4);bx(R,1.5,1.2,.06,0xffffff,1.75,3.5,-3.34);bx(R,1.2,.9,.06,glow(0x18204a),1.75,3.5,-3.3);bx(R,1.5,1.2,.06,0xffffff,-1.75,3.5,-3.34);bx(R,1.2,.9,.06,0xffd23f,-1.75,3.5,-3.3);
const beds=(t,land,flip)=>{put(R,{x:R.x});put(B1,{x:R.x-1.2,z:-.6});put(B2,{x:R.x+1.2,z:-.6});
 for(const[g,s,q,d]of[[AP,-1,QA,0],[JP,1,QJ,.12]]){const a=land-.42+d,k=seg(t,a,land+d),dn=t>=land+d,br=Math.sin(t*2.6+s)*.03;
  if(!dn)pa(g,{x:R.x+s*1.2,y:mix(.8,1.05,k)+Math.sin(k*Math.PI)*1.5,z:mix(2.6,.75,k),r:0,lie:k>.35,la:2.6,ra:2.6,lz:.5,rz:.5,wide:1.6,talk:.6});
  else pa(g,{x:R.x+s*1.2,y:1.07+hop(t,land+d,.26,.35),z:.75,lie:1,la:-.1,ra:-.1,blink:t>land+.35?1:0,wide:.7,talk:.25+.25*Math.sin(t*2.6+s)});
  put(q,{x:R.x+s*1.2,y:(dn?1.18+br+hop(t,land+d,.3,.6):.85),z:.45,rx:dn?0:0})}};
sh(go,L(2),(t,k)=>{beds(t,bed+.05);cam([R.x+shake(t,bed+.05,.1),mix(7.4,7,k),mix(8.9,8,k)],[R.x,1.2,-.6]);ui(()=>{if(t>bed+.6){const a=scr(R.x-1.1,1.6,-1.7),b=scr(R.x+1.3,1.6,-1.7);zz(t,a[0],a[1]-30);zz(t+.8,b[0],b[1]-30)}});return N(R.x)});
sfx('whoosh',bed-.35,.6);sfx('boing',bed+.05,.7);sfx('boing',bed+.17,.6);sfx('yawn',bed+.7,.6);

// 2 one hour whizzes by, then the door
const b0=W_(2,'bam'),b1=W_(2,'bam',1),b2=W_(2,'bam',2),dr=W_(2,'door'),hr=W_(2,'hour');
sh(L(2),b0-.12,(t,k)=>{beds(t,-9);const q=io(seg(t,L(2)+.05,hr+.35));put(CK,{x:R.x,y:3.55,z:2.4,s:1.75+.12*hop(t,hr+.35,.25,1)});CK.mh.rotation.z=-q*TAU;CK.hh.rotation.z=-q*TAU/12;cam([R.x,mix(5,4.8,k),mix(10.2,9.4,k)],[R.x,2.3,0]);ui(()=>{pow(t,hr+.35,...scr(R.x,3.55,2.5),1.3)});return N(R.x)});
sfx('slideup',L(2)+.1,.6);sfx('ding',hr+.35,1);
const DX=HOME.Andre.position.x+1.3;
sh(b0-.12,dr-.2,(t,k)=>{const hits=[b0,b1,b2],r=hits.reduce((s,h)=>s+hop(t,h,.2,1),0),up=hits.reduce((s,h)=>s+hop(t,h-.22,.24,1),0);HOME.Andre.pivot.rotation.y=r*.09;HOME.Andre.door.scale.set(1,1,1);HOME.Andre.scale.set(1+r*.012,1-r*.03,1);
 pa(JP,{x:DX-1.35,z:1.75,r:.85,la:1.6+up*.9,ra:1.6+up*.9,lz:-.15,rz:-.15,lean:.05+r*.2,brow:-1,wide:1.2,talk:.3+r*.5,y:up*.12},1.35);for(const h of hits)burst(t,h,DX-.3,1.9,.7,{c:0xf3e6cf,n:7,s:.6,d:.35});
 cam([DX-.8+shake(t,b0,.2,.25)+shake(t,b1,.2,.25)+shake(t,b2,.25,.25),2.6,mix(9.6,8.6,k)],[DX-.8,2.2,.8]);ui(()=>hits.forEach((h,i)=>pow(t,h,...scr(DX-.3,2,.8),1.2)));return N(DX)});
[b0,b1,b2].forEach((h,i)=>sfx('bam',h,1,{n:1}));
sh(dr-.2,L(3),(t,k,v)=>{beds(t,-9);const u=v,j=u<.75?Math.sin(u/.75*Math.PI)*1.5:0;pa(AP,{x:R.x-1.2,y:.95+j,z:-.3,la:2.8,ra:2.8,lz:.45,rz:.45,brow:-1,wide:u<.9?1.2:.7,talk:u<.9?1:.3,hz:u<.75?Math.sin(t*40)*.06:0,sq:u<.75?1.1:1-.15*hop(t,dr+.55,.25,1)},1.5);put(QA,{x:R.x-1.2-u*1.5,y:1.3+Math.sin(Math.min(1,u/.9)*Math.PI)*1.1,z:1.2,rx:u*4,rz:u*2});cam([R.x-1.2+shake(t,dr-.1,.15),3.4,mix(9.6,8.4,k)],[R.x-1.2,2.75,-.3]);return N(R.x)});
sfx('gasp',dr-.2,1);sfx('boing',dr+.5,.7);

// 3 + 4 the fast two-hander
const no=W_(3,'no'),q2=L(4),an2=W_(4,'another',1),bc=W_(4,'blood'),o2=W_(4,'one',1);
const jc=(t,a,b,d0,d1,k,up)=>{lane(1,4.6);lp(JP,{x:0,z:4,...say(t,a,b),wide:1.3,brow:-1,hz:Math.sin(t*6)*.05,la:up?1.9:0,ra:up?1.9:0,lz:.1,rz:.1,y:0},1.5+.06*Math.sin(t*22));lcam([.0,2.55,4+mix(d0,d1,k)],[0,2.2,4])};
const ac=(t,a,b,d,o={})=>{HOME.Andre.pivot.rotation.y=1.75;HOME.Andre.lamp.visible=true;pa(AP,{x:DX,z:.75,y:.1,...say(t,a,b),wide:1.2,brow:-1,...o},o.eye??1.5);cam([DX+(o.dx||0),2.65,.75+d],[DX,2.35,.75],o.roll||0)};
sh(L(3),no-.42,(t,k)=>{jc(t,W_(3,'yuh'),E(3),5.6,4.6,k);return N()});
sh(no-.42,q2,(t,k)=>{const s=seg(t,no-.42,no);ac(t,no,no+.5,mix(5.2,4.5,k),{px:t<no-.05?(s<.5?-1:1):0,hy:0,hz:t>no?.1*Math.sin(seg(t,no,no+.35)*TAU):0,blink:t>no+.55&&t<no+.65});return N(DX)});
sh(q2,an2-.1,(t,k)=>{jc(t,W_(4,'another'),an2-.1,4.6,3.7,k,1);return N()});
sh(an2-.1,o2-.08,(t,k)=>{const p=t>bc?1:0;ac(t,an2,o2,p?mix(3.9,3.6,k):4.7,{roll:p?-.09:.05,wide:1.35,hz:Math.sin(t*30)*.03,dx:shake(t,bc,.12,.4)});return N(DX)});
sh(o2-.08,L(5),(t,k)=>{lane(1);const q=seg(t,o2-.08,o2+.1);for(const[g,s]of[[AP,-1],[JP,1]])lp(g,{x:s*mix(1.7,.8,q),z:.2,r:-s*.75,[s<0?'ra':'la']:2.25,[s<0?'rz':'lz']:.1,wide:1.6,talk:t<E(4)?.9:.4,brow:-1,y:hop(t,o2-.05,.42,.7)},1.45);lcam([shake(t,o2+.08,.18,.4),2.7,mix(9.8,9,k)],[0,2.55,0]);ui(()=>pow(t,o2+.08,...scr(LX,3.4,LZ+.5),1.7));return N()});
hush(L(3),L(5));sfx('cricket',no-.4,.8);sfx('zip',q2,.5);sfx('slam',o2+.08,.8);

// 5 pyjamas: slippers to nightcaps, then everybody crosses
const py=W_(5,'pyjamas'),sw=W_(5,'dem',1)-.1;
sh(L(5),sw,(t,k)=>{lane(1);const u=io(seg(t,L(5)+.35,py+.25)),d=t>py+.25;for(const[g,s]of[[AP,-1],[JP,1]])lp(g,{x:s*.85,z:3,r:-s*.12,la:d?2.2:.1,ra:d?2.2:.1,lz:d?.7:.06,rz:d?.7:.06,wide:1.5,walk:t<py?t*13:null,talk:.1,hz:d?s*.14:0,y:d?hop(t,py+.25,.3,.25):0},1.2);lcam([0,mix(1.2,2.7,u),mix(9.6,11.4,u)],[0,mix(.25,2.35,u),3]);return N()});
sfx('steps',L(5),.6,{n:5,gap:.24});sfx('sparkle',py+.25,.8);
const files=(t,a,gA,gB,kk)=>{gA.forEach((g,i)=>{const u=(t-a)*2.1-i*1.5;lx(g,{x:-2.6+u,z:.9-i*.1,r:1.05,walk:t*9+i,...(g===LN2?{blink:1}:{})})});gB.forEach((g,i)=>{const u=(t-a)*2.1-i*1.5;lx(g,{x:2.6-u,z:-.75-i*.1,r:-1.05,walk:t*9+i+1,la:g===LN2?1.4:0,ra:g===LN2?1.4:0,lz:g===LN2?-.4:.06,rz:g===LN2?-.4:.06,blink:g===LN2?1:0})})};
sh(sw,L(6),(t,k)=>{lane(1);files(t,sw-1.1,[KEN,OGN,KN],[NEN,CN,LN2]);hold(LN2,PIL,'chest',0,-.2,.05);const w=Math.sin(t*14);lp(AP,{x:-2.2,z:2.6,r:.7,la:1.5+w*.6,ra:2.2-w*.6,wide:1.2,talk:.6,brow:.4},1.2);lp(JP,{x:2.2,z:2.6,r:-.7,la:2.2-w*.6,ra:1.5+w*.6,wide:1.2,talk:.6,brow:.4},1.2);lcam([0,3.9,mix(16,15,k)],[0,2.1,0]);return N()});
sfx('steps',sw,.8,{n:9,gap:.2});sfx('whistle',sw+.05,.7);

// 6 Kawhi / Clingan / LeBron
const cl2=W_(6,'clingan'),lb=W_(6,'lebron'),pi=W_(6,'pillow');
const kj=W_(6,'james');
sh(L(6),cl2-.1,(t,k)=>{lane(1);const x=mix(-1.5,1.35,seg(t,L(6),kj+.45)),a=t<kj+.45;lx(KN,{x,z:1.2,r:a?.75:.15,walk:a?t*9:null});lp(JP,{x:2.75,z:.3,r:-.6,la:2.6,ra:2.6,lz:.5,rz:.5+Math.sin(t*16)*.2,wide:1.6,talk:.5,brow:-1,y:Math.abs(Math.sin(t*9))*.18},1.25);const c=mix(-.7,1.6,io(seg(t,L(6),kj+.45)));lcam([c,2.7,mix(9.6,9,k)],[c,2.3,.8]);return N()});
sfx('steps',L(6),.7,{n:5,gap:.3});sfx('cricket',L(6)+.5,.6);
sh(cl2-.1,lb-.1,(t,k)=>{lane(1);const S0=cl2-.1,st=(t-S0)/.36,b=st%1,hp=st>1?Math.sin(b*Math.PI)*.85:0,x=mix(1.6,-1.1,k);lx(CN,{x,z:.6,r:-.7,walk:st*Math.PI,wide:1.5,talk:.1,y:.0});lp(AP,{x:-2.7,z:1.5,r:.6,y:hp,la:hp*2.6,ra:hp*2.6,lz:.4,rz:.4,wide:1,talk:hp,brow:-1},1.35);burst(t,S0+Math.floor(st)*.36,LX+x,.1,LZ+1.1,{c:0xcfc3b0,n:7,s:.6,d:.34});const c=mix(.3,-1.55,io(k));lcam([c+shake(t,S0+Math.floor(st)*.36,.1,.25),2.9,mix(11.2,10.4,k)],[c,2.4,.6]);return N()});
for(let i=1;i<5;i++)sfx('thud',cl2-.1+i*.36,.8,{f:60});
sh(lb-.1,L(7),(t,k)=>{lane(1);const f=pi+.05,s=t-lb,go=t<f-.25,x=mix(1.6,.55,seg(t,lb,f-.25)),fl=seg(t,f-.2,f+.18);lx(LN2,{x:x+Math.sin(s*3)*.12,z:1,r:mix(-.5,-.1,seg(t,f-.4,f-.2)),walk:go?s*5:null,la:1.4,ra:1.4,lz:-.42,rz:-.42,blink:1,wide:.8,talk:.3+.3*Math.sin(t*3),fall:go?Math.sin(s*3)*.13:fl*fl*1.5,y:fl>=1?.42+hop(t,f+.18,.22,.18):fl*.3,hx:.18});hold(LN2,PIL,'chest',0,-.15,.05);
 if(t>f)burst(t,f+.18,LX-1.6,.2,LZ+1.2,{c:0xffffff,n:12,s:.8});lx(NEN,{x:2.35,z:-.4,r:-.6,wide:.6,talk:t>f?.8:.1,brow:t>f?-1:0,la:t>f+.2?1.9:0,ra:t>f+.2?1.9:0,walk:go?t*6:null});
 const c=io(seg(t,f-.4,f+.1)),c2=io(seg(t,f-.12,f+.4));lcam([mix(.75,-.95,c)+shake(t,f+.18,.14),mix(2.8,3.6,c2),mix(9.4,9.7,c)-.4*k],[mix(.75,-.95,c),mix(2.3,-.1,c2),.8]);ui(()=>{const h=head(LN2);if(t<f-.3||t>f+.3)zz(t,h[0],Math.max(330,h[1]-40))});return N()});
sfx('yawn',lb+.1,1);sfx('thud',pi+.23,1);sfx('whoosh',pi-.1,.5);

// 7 two weeks, then both managers give up
const tw=W_(7,'pass'),js=W_(7,'an'),yo=W_(7,'yow'),tk=W_(7,'tek'),as=W_(7,'an',1),aw=W_(7,'awright'),tk2=W_(7,'tek',1),cg=W_(7,'clingan');
const CAL=P.grp();bx(CAL,2.3,2.5,.14,0xffffff,0,1.25);bx(CAL,2.3,.5,.18,0xd13b3b,0,2.3);for(const s of[-.6,.6])bx(CAL,.12,.4,.26,0x2b2f3a,s,2.55);const NUM=[];for(let i=1;i<=14;i++)NUM.push(P.text(''+i,2,1.7,{bg:'#ffffff',c:'#22252e',d:.03}));
const PG=[];for(let i=0;i<14;i++)PG.push(P.box(2,1.7,.03,0xf4f0e4));
sh(L(7),js-.1,(t,k,v)=>{const T0=L(7),d=(js-.45-T0)/14,n=Math.min(13,Math.floor(v/d)),md=['night','dawn','day','dawn','night','dawn','day'][Math.min(6,Math.floor(v/((js-.1-T0)/7)))],ng=md=='night';lane(ng);lx(v<.55?KN:KD,{x:1.15,z:2.4,r:-.05});lput(CAL,{x:-.95,y:1.35,z:2.2,rz:Math.sin(t*30)*.015});lput(NUM[n],{x:-.95,y:1.5,z:2.31});for(let i=0;i<n;i++){const q=v-(i+1)*d;if(q<.7&&i%2)lput(PG[i],{x:-.9-q*(.5+rnd(i)*2)+q*rnd(i+4)*3,y:1.6+q*10,z:2.45,rx:q*3,rz:q*4,s:Math.max(.05,.9-q*1.2)})}lcam([-.05,2.7,mix(12.4,11.8,k)],[-.05,2.4,2.3]);return{mood:md,sx:LX}});
sfx('paper',L(7)+.1,.8);sfx('paper',L(7)+.5,.8);sfx('paper',L(7)+.9,.8);sfx('paper',L(7)+1.3,.8);
// James tries everything on Kawhi
const RJ=room({wall:0xd8c8f0,floor:0xb98a5a,window:-2.6,h:8,rug:0xf4a261}),CO=P.couch(0xb5533c),BA=P.balloon(0xffd23f),CKE=P.cake();
sh(js-.1,tk-.12,(t,k)=>{put(RJ,{x:RJ.x});put(CO,{x:RJ.x+.7,z:-1.4});act(KD,{x:RJ.x+1.05,y:.86,z:-1.2,sit:1,r:-.1});const g=t>yo-.12,q=t*11;hold(KD,BA,'l',0,-.05,.1);
 act(J,{x:RJ.x-.85,z:.4,r:g?.1:.9,la:g?1.2:2.4+Math.sin(q)*.5,ra:g?1.5:2.4-Math.sin(q)*.5,lz:g?-.2:.5,rz:g?.75:.5,wide:g?.9:1.7,talk:g?during(t,yo,tk):.6,brow:g?.8:-1,y:g?0:Math.abs(Math.sin(q*.75))*.5,hz:g?0:Math.sin(q)*.2,sweat:g?1:0,lean:g?.08:0});
 cam([RJ.x+.1,2.9,mix(10.2,9.4,k)],[RJ.x+.1,2.05,-.4]);ui(()=>{if(!g)confetti(t,js-.1,yo-.12,26)});return DY(RJ.x)});
sfx('boing',js,.4);sfx('tada',js,.4);sfx('scratch',yo-.12,.6);
sh(tk-.12,as-.1,(t,k)=>{lane(0);const g=W_(7,'kawhi'),u=out(seg(t,g-.05,g+.95)),pu=t>g-.05;lx(KD,{x:mix(1.1,-1.35,u),z:1.2,r:0,fall:pu?.16*(1-seg(t,g+.7,g+.95)):0});lx(J,{x:mix(2.55,.35,u),z:.9,r:-1.05,la:1.5,ra:1.5,lz:-.1,rz:-.1,lean:.3,walk:pu&&u<.98?t*16:null,brow:.9,...say(t,tk,E(7)),y:0,talk:t<g+.7?during(t,tk,g+.7):.1});if(pu)burst(t,g,LX+.9,.1,LZ+1.6,{c:0xcfc3b0,n:12,s:.7,d:.7});const c=mix(1.1,-.75,io(seg(t,g,g+.9)));lcam([c,2.7,mix(10.4,9.6,k)],[c,2.25,1]);return DY()});
sfx('screech',W_(7,'kawhi'),.6);
// Clingan fills Andre's couch: Andre goes up
const RA=room({wall:0xf7c9b8,floor:0x9a6b45,window:-2.8,h:8,rug:0x7b4fa3}),C2=P.couch(0x4b3f8f);
sh(as-.1,tk2-.12,(t,k)=>{put(RA,{x:RA.x});const h=as+.38,ti=out(seg(t,h,h+.14))*(1-io(seg(t,aw-.1,aw+.15)))*.17,X=RA.x;put(C2,{x:X,y:ti*1.2,z:-1.4,rz:-ti});const dn=seg(t,as-.1,h);const up=t>h&&t<aw-.05?Math.sin(seg(t,h,aw-.05)*Math.PI)*2.1:0;
 act(CD,{x:X+.95,y:mix(2.4,.86,dn*dn)-ti*.6+(t>h?0:0),z:-1.1,sit:1,r:-.12,wide:1.6,talk:.2,la:t<h?2.4:.5,ra:t<h?2.4:.5,sq:1-.14*hop(t,h,.25,1)});
 act(A,{x:X-1.15,y:.86+up+ti*.9,z:-1.1,sit:1,r:t>aw-.1?.1:.15,la:up>.05?2.8:.4,ra:up>.05?2.8:.4,lz:up>.05?.5:.06,rz:up>.05?.5:.06,...say(t,aw,tk2),wide:up>.05?1:.9,talk:up>.05?1:during(t,aw,tk2),brow:t>aw-.1?.8:-1,hz:t>aw?-.1:0});
 if(t>h)burst(t,h,X+1,.3,0,{c:0xf3e6cf,n:12,s:.8});cam([X+shake(t,h,.18),2.9,mix(10.6,9.8,k)],[X,2.35,-1]);return DY(X)});
sfx('boom',as+.38,.7);sfx('boing',as+.42,.8);sfx('thud',aw-.05,.8);
sh(tk2-.12,L(8),(t,k)=>{lane(0);const g=cg-.02,u=io(seg(t,g,g+.75));lx(CD,{x:mix(-.7,.95,u),z:.9,r:.05,wide:.9,talk:t>g?.5:.05,brow:t>g?-1:-.3,fall:t>g?-.12*(1-seg(t,g+.6,g+.8)):Math.sin(t*20)*.012,px:t<g?-1:0});lx(A,{x:mix(-2.35,-.7,u),z:1.05,r:1.1,la:1.5,ra:1.5,lz:-.1,rz:-.1,lean:.42,walk:t*26,brow:.9,wide:1.1,talk:during(t,tk2,E(7)),sweat:1});burst(t,tk2,LX-2.4,.1,LZ+1.4,{c:0xcfc3b0,n:9,s:.6,d:.6});burst(t,g,LX-1,.1,LZ+1.4,{c:0xcfc3b0,n:14,s:.8,d:.7});const c=mix(-1.05,-.1,u);lcam([c+shake(t,g,.1),2.9,mix(10.8,10.2,k)],[c,2.4,.8]);return DY()});
sfx('steps',tk2-.1,.7,{n:7,gap:.09});sfx('screech',cg,.5);

// 8 the same crossing, in daylight
const ag=W_(8,'again'),mt=W_(8,'meet'),cr=W_(8,'cross');
sh(L(8),cr-.1,(t,k,v)=>{lane(0);const w=t*9;lx(KD,{x:mix(1.7,.75,k)-.05,z:1.6,r:-.6,walk:w});hold(KD,SK,'r',.05,-.95,0,[0,1.57,0]);lx(CD,{x:mix(-1.9,-.95,k),z:.1,r:.6,walk:w+1,wide:.8,brow:-.2});hold(CD,SC,'l',-.05,-.95,0,[0,1.57,0]);lcam([0,2.7,mix(11.4,10.6,k)],[0,2.3,.8]);return DY()});
sh(cr-.1,mt-.1,(t,k)=>{lane(0);const w=t*9,x=mix(1.5,.65,k);lx(KD,{x,z:.2,r:-1.0,walk:w});hold(KD,SK,'r',.05,-.95,0,[0,1.57,0]);lx(CD,{x:-x,z:.2,r:1.0,walk:w+1,wide:.8,brow:-.2});hold(CD,SC,'l',-.05,-.95,0,[0,1.57,0]);const q=Math.sin(t*12);lx(A,{x:-2.15,z:2.6,r:.6,ra:.3,la:2.6,lz:.15+q*.25,wide:1.5,talk:.1});lx(J,{x:2.15,z:2.6,r:-.6,la:.3,ra:2.6,rz:.15+q*.25,wide:1.5,talk:.1});lcam([0,3.5,mix(15.6,14.2,k)],[0,2.15,0]);ui(()=>{if(t>ag)pop2(t,ag,mt-.1,'*deja *vu',W/2,220,96,'#9fe3ff')});return DY()});
sfx('steps',L(8),.7,{n:12,gap:.33});sfx('ding',ag,.6);
const two=(t,k,o={},kk={})=>{lane(o.n||0);lx(KD,{x:.92,z:.9,r:-.55,...kk});hold(KD,SK,'r',.05,-.95,0,[0,1.57,0]);lx(CD,{x:-.95,z:.8,r:.5,wide:.7,...o});if(!o.drop)hold(CD,SC,'l',-.05,-.95,0,[0,1.57,0])};
sh(mt-.1,L(9),(t,k)=>{const md=W_(8,'middle'),u=out(seg(t,mt-.1,md)),wk=t<md?t*8:null;two(t,k,{x:mix(-1.4,-.95,u),walk:wk,hx:t>md?.18:0,py:-.5,px:.6,brow:t>md?-.6:0},{x:mix(1.4,.92,u),walk:wk});lcam([0,2.75,mix(10.6,9.4,k)],[0,2.35,.6]);return DY()});
sfx('screech',W_(8,'middle')-.1,.3);

// 9 what was the point?
const po=W_(9,'point'),wh=W_(9,'wha');
sh(L(9),E(9)+.1,(t,k)=>{const s=back(seg(t,po-.12,po+.1));lane(0);lx(CD,{x:-.1,z:.8,r:.3,...say(t,wh,E(9)),brow:-1,la:1.1*s,ra:1.1*s,lz:.06+.75*s,rz:.06+.75*s,hz:.14*s,px:.5});lcam([0,2.9,mix(8.2,6.6,k)],[0,2.65,.8]);return DY()});
sh(E(9)+.1,L(10),(t,k)=>{two(t,k,{la:0,ra:.9,lz:.06,rz:.7,brow:-1,wide:.6,hz:.14,px:.8,py:-.4,lean:.08});lcam([0,2.75,mix(9.4,9,k)],[0,2.35,.6]);return DY()});
hush(L(9),E(9));silence(E(9)+.1,L(99));sfx('thud',po,.5);

// 10 + 11 he thinks. Day, sunset, night. One bird. Nothing else moves.
const lo=W_(10,'long'),lo2=W_(10,'long',1),bo=W_(11,'bombo');
const BIRD=P.grp();bx(BIRD,.3,.24,.4,0xffd23f,0,.2);bx(BIRD,.22,.2,.22,0xffd23f,0,.42,.14);bx(BIRD,.08,.06,.12,0xe4572e,0,.4,.3);for(const s of[-1,1]){bx(BIRD,.04,.05,.03,0x15161a,s*.07,.45,.26);bx(BIRD,.03,.1,.03,0xe4572e,s*.07,.04)}BIRD.w=[-1,1].map(s=>{const g=G(BIRD,s*.15,.26);bx(g,.26,.04,.26,0xf4a33b,s*.13);return g});
const HY=3.12;
sh(L(10),E(11)+.35,(t,k)=>{const md=t<lo-.1?'day':t<lo2-.1?'dawn':'night',a=lo+.15,on=seg(t,a-.6,a),off=t-bo;lane(md=='night');lx(KD,{x:0,z:1,r:-.0});
 if(t>a-.6){const fl=t<a||off>0,o=Math.max(0,off);lput(BIRD,{x:mix(-1.6,0,out(on))+o*2.4,y:HY+mix(.9,0,on)+o*2.2+(fl?0:0),z:1+o*.6,r:off>0?1:t>lo2+.2?.5:-.3,s:.95});BIRD.w.forEach((w,i)=>w.rotation.z=(i?1:-1)*(fl?Math.sin(t*45)*.9:-1.2))}
 const q=seg(t,L(10),bo);lcam([0,2.75,1+mix(7,3.7,q)],[0,mix(2.35,2.3,q),1]);return{mood:md,sx:LX}});
sfx('cricket',L(10)+.3,.9);sfx('cricket',lo2+.45,1);sfx('cricket',lo-.75,.8);sfx('whoosh',bo+.35,.25);
// the bird is gone, Clingan understands everything
sh(E(11)+.35,L(99),(t,k,v)=>{two(t,k,{n:1,drop:1,wide:1.1,talk:v>.12?1:.2,brow:-1,px:.8,la:.15,ra:.15,hz:v>1.2?0:0,hx:0},{});const q=seg(v,.05,.3);lput(SC,{x:-.85,y:mix(.9,0,q*q),z:1.75,r:.2});lcam([0,2.75,mix(9.8,9,k)],[0,2.35,.6]);return N()});
sfx('thud',E(11)+.65,.7);sfx('cricket',E(11)+1.1,1);
