const I=manager('Ishaan'),J=manager('James'),JK=manager('Jake'),DA=manager('Darin'),FR=player('franz'),JA=player('ja'),LV=player('lavine');
const LIL=[['mcdaniels',.62],['herro',.6],['wilson',.63],['white',.58]].map(([k,s])=>player(k,{tall:s,wide:1.05}));
const N1=extra('neighbour'),N2=extra('man'),N3=extra('woman'),KID=extra('kid');
const hx=HOME.Ishaan.position.x,dx=hx+1.3,jx=HOME.James.position.x,kx=HOME.Jake.position.x,ax=HOME.Darin.position.x;
music({bpm:102,feel:'sneaky',key:-1});TAIL=2.6;

/* ---------- props ---------- */
// crisp lit panel: own light, sharp text
const panel=(lines,w,h,o={})=>{const q=o.q||260,g=G(S);const t=tex(Math.round(w*q),Math.round(h*q),(c,a,b)=>{c.fillStyle=o.bg||'#fff';c.fillRect(0,0,a,b);if(o.edge){c.strokeStyle=o.edge;c.lineWidth=b*.05;c.strokeRect(b*.035,b*.035,a-b*.07,b-b*.07)}c.fillStyle=o.c||'#15120f';c.textAlign='center';c.textBaseline='middle';let z=b/(lines.length*1.12);do{z*=.97;c.font=F(z)}while(Math.max(...lines.map(l=>c.measureText(l).width))>a*.86);lines.forEach((l,i)=>c.fillText(l,a/2,b/2+(i-(lines.length-1)/2)*z*1.05+z*.05))});
 const f=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t}));f.position.set(0,h/2,.05);const k=bx(g,w,h,.08,o.side||0xffffff,0,h/2);g.add(f);return g};
const PP=(...a)=>{const g=P.grp();g.add(panel(...a));return g};
const heart=(s=1)=>{const g=P.grp(),h=new T.Shape();h.moveTo(0,0);h.lineTo(-.25,.27);h.lineTo(-.25,.4);h.lineTo(-.17,.48);h.lineTo(-.08,.48);h.lineTo(0,.38);h.lineTo(.08,.48);h.lineTo(.17,.48);h.lineTo(.25,.4);h.lineTo(.25,.27);h.closePath();const q=new T.Mesh(new T.ExtrudeGeometry(h,{depth:.08,bevelEnabled:false}),glow(0xff3d6e));q.scale.setScalar(s);g.add(q);return g};
const HEART=[];for(let i=0;i<9;i++)HEART.push(heart());const HE=[heart(.8),heart(.8)];
const STAR=P.grp();{const s=new T.Shape();for(let i=0;i<10;i++){const a=i/10*TAU+Math.PI/2,r=i%2?.42:.95;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}s.closePath();const q=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false}),m(0xffc928));q.castShadow=true;STAR.add(q)}
const SHD=P.grp();bx(SHD,.36,.24,.08,0x15161a,-.2);bx(SHD,.36,.24,.08,0x15161a,.2);bx(SHD,.16,.06,.08,0x15161a,0,.05);for(const s of[-1,1]){bx(SHD,.05,.06,.5,0x15161a,s*.42,.06,-.22);bx(SHD,.1,.05,.02,0xffffff,s*.2-.06,.05,.05)}
const CROWN=P.grp();bx(CROWN,.9,.2,.82,0xffc928,0,.1);for(let i=0;i<4;i++)for(const z of[-.35,.35])bx(CROWN,.14,.26,.12,0xffc928,-.38+i*.253,.3,z);for(let i=0;i<3;i++)bx(CROWN,.12,.12,.05,[0xe4335a,0x3dc1f2,0x57b85f][i],-.25+i*.25,.1,.42);
const CAPE=P.grp();bx(CAPE,1.15,1.5,.08,0xc81e3a,0,-.25);bx(CAPE,1.2,.18,.14,0xffffff,0,-1);bx(CAPE,1.05,.18,.3,0xffffff,0,.48,.1);
const crowned=(tilt=0,dy=0)=>hold(I,CROWN,'head',0,.04+dy,0,[0,0,tilt]);
const CASE=P.suitcase(0x3d7ea6,4),CASE2=P.suitcase(0x8a5a3a,5),TROL=P.grp();{const c=P.suitcase(0x8a5a3a,5);ACT.splice(ACT.indexOf(c),1);c.visible=true;c.position.y=.18;c.scale.set(1.25,1,2);TROL.add(c);for(const x of[-.45,.45])for(const z of[-.3,.3])bx(TROL,.16,.2,.1,0x15161a,x,.1,z)}

/* ---------- James's booking agency ---------- */
const AG=room({wall:0x5b3a86,side:0x4a2f70,floor:0x3b2b4d,window:0,w:14,h:10}),A0=AG.x;
const SIGN=PP(['STAR AGENCY'],4.6,1.05,{bg:'#2a1658',c:'#ffd23f',edge:'#ffd23f',side:0xffc928});
const NOREF=PP(['NO','REFUNDS'],4.3,2.3,{bg:'#ffffff',c:'#d62828',edge:'#d62828',side:0xd62828});
const DESK=P.counter(0xc8202f,3.6);bx(DESK,3.62,.12,.92,0xffc928,0,.9);
const BELL=P.grp();bx(BELL,.3,.06,.3,0x3a3a40,0,.03);bx(BELL,.24,.14,.24,0xffd23f,0,.12);
const PEN=P.grp();bx(PEN,.3,.36,.3,0x3dc1f2,0,.18);for(let i=0;i<3;i++)bx(PEN,.05,.4,.05,[0xffd23f,0xe4335a,0xffffff][i],-.08+i*.08,.45);
const LEV=P.grp();bx(LEV,.7,1.3,.5,0x3a3a40,0,.65);LEV.a=G(LEV,0,1.25,.1);bx(LEV.a,.12,1.1,.12,0xd6dade,0,.55);bx(LEV.a,.34,.34,.34,0xe4335a,0,1.15);
const stage=n=>{const g=P.grp();bx(g,2.6,.5,2,0x2a1658,0,.25);bx(g,2.7,.1,2.1,0xffc928,0,.48);bx(g,1.9,.1,2.14,0xd01f3c,0,.5);bx(g,1.9,.5,.06,0xd01f3c,0,.25,1.04);
 const b=G(g,0,4.35,-1.35),on=G(b),off=G(b);on.add(panel([n],3.3,1.05,{bg:'#fff3c4',c:'#c81e3a',side:0xffc928}));off.add(panel([n],3.3,1.05,{bg:'#2c2340',c:'#3c3154',side:0x2a2038}));
 g.bul=[];for(let i=0;i<9;i++)for(const y of[-.1,1.15])g.bul.push(bx(on,.15,.15,.12,glow(0xffffff),-1.6+i*.4,y,.05));
 const c=new T.Mesh(new T.CylinderGeometry(.5,1.7,7,20,1,true),new T.MeshBasicMaterial({color:0xfff2b8,transparent:true,opacity:.13,side:T.DoubleSide,depthWrite:false}));c.position.y=4;g.add(c);const l=new T.PointLight(0xffe9b0,14,9,1.3);l.position.set(0,4,3.2);g.add(l);
 g.set=(k,t)=>{on.visible=c.visible=l.visible=k;off.visible=!k;g.bul.forEach((o,i)=>o.material=glow((i+Math.floor(t*8))%2?0xffd23f:0xffffff))};return g};
const ST=['FRANZ','JA','LAVINE'].map(stage);
const PRESS=[0,1,2].map(i=>{const g=P.grp(),c=[0x3d7ea6,0x57b85f,0xe08a3c][i],h=[0x5a3a22,0x2b2233,0xc98a45][i];bx(g,.8,.7,.45,c,0,-1.1);bx(g,.5,.5,.48,h,0,-.48);bx(g,.46,.28,.26,0x4a4a58,0,.06);bx(g,.16,.1,.2,0x4a4a58,-.1,.24);for(const x of[-.36,.36]){bx(g,.15,.7,.16,c,x,-.55,-.05);bx(g,.15,.16,.18,0xd9a07a,x*.86,-.1+.12,-.02)}g.f=bx(g,.18,.12,.08,glow(0xffffff),.1,.26);return g});
const press=(t,X)=>PRESS.forEach((g,i)=>{const q=(t*2.3+i*.37)%1;g.f.scale.setScalar(q<.2?1.7:.8);put(g,{x:X-1.15+i*1.15,y:1.12+Math.abs(Math.sin(t*7+i*1.4))*.1,z:3.1,s:.85})});
const BOOK=PP(['BOOK A STAR'],4.4,1.1,{bg:'#2a1658',c:'#ffd23f',edge:'#ffd23f',side:0xffc928});
const RCPT=P.grp();RCPT.p=bx(RCPT,.5,1,.03,0xffffff,0,-.5);for(let i=0;i<7;i++)bx(RCPT.p,.34-.1*(i%2),.03,.01,0x8a8f98,0,.4-i*.13,.52).scale.z=1;
const agency=()=>put(AG,{x:A0});

/* ---------- 0: Ishaan loves a big name ---------- */
const R0=room({wall:0xffd1dc,floor:0xb98a5a,window:0,h:10}),POS=[PP(['VIP'],1.7,1.25,{bg:'#15120f',c:'#ffd23f',edge:'#ffd23f'}),PP(['SUPER','STAR'],2.2,1.55,{bg:'#c81e3a',c:'#ffffff',edge:'#ffd23f'}),PP(['WOW!'],1.7,1.25,{bg:'#1358b8',c:'#ffffff',edge:'#ffd23f'})];
{const b=W_(0,'brand'),n=W_(0,'name');shot(0,L(1),(t,k)=>{put(R0,{x:R0.x});const X=R0.x,up=t>b-.1;
 act(I,{x:X,z:2+(up?.5:0),y:hop(t,b-.05,.35,.5)+hop(t,n,.35,.6),la:up?2.8:1.45,ra:up?2.8:1.45,lz:up?.35:-.45,rz:up?.35:-.45,hz:up?0:Math.sin(t*5)*.18,r:up?0:Math.sin(t*2.5)*.35,wide:1.7,talk:up?.7:.1,brow:-.8,blink:!up&&t<1.7,sq:1+.03*Math.sin(t*12)});
 put(STAR,up?{x:X,y:3.75+hop(t,b-.05,.35,.5)+hop(t,n,.35,.6),z:2.5,r:Math.sin(t*9)*.4,s:.85}:{x:X+Math.sin(Math.sin(t*2.5)*.35)*.75,y:1.45,z:2+.72,r:Math.sin(t*2.5)*.35,s:.75});
 POS.forEach((p,i)=>{const h=.15+i*.18,q=back(seg(t,h,h+.25));put(p,{x:X+[-1.95,0,1.95][i],y:[2.5,3.25,2.5][i]+(1-q)*4,z:-3.3,rz:[.08,0,-.08][i]+Math.sin(t*16)*.05*up,s:(up?1.08:1)})});
 HEART.forEach((o,i)=>{const q=((t)*.8+i*.23)%1.5;put(o,{x:X-1.7+rnd(i)*3.4,y:1.6+q*2.2,z:1.2+rnd(i+3)*2,s:(.7+rnd(i+5)*.7)*Math.min(1,q*5)*(1-seg(q,1.1,1.5)),rz:Math.sin(t*5+i)*.3})});
 cam([X,2.9,mix(11.4,10.4,k)],[X,2.35,2]);return{sx:X}});
 for(let i=0;i<3;i++)sfx('pop',.2+i*.18,.6,{f:400+i*90});sfx('boing',b-.05,.5);sfx('sparkle',n,.8)}

/* ---------- 1: the agency, and one star per name ---------- */
{const g=W_(1,'go'),sh=W_(1,'shop'),se=W_(1,'james',1),mi=W_(1,'mi'),f=W_(1,'franz'),j=W_(1,'ja',1+0),lv=W_(1,'lavine');
const jaT=TIME.lines[1].w.find(x=>nw(x[0])=='ja')[1];
shot(L(1),se-.08,(t,k)=>{const op=back(seg(t,sh-.12,sh+.1)),run=seg(t,L(1),sh-.25);HOME.James.pivot.rotation.y=1.75*op;HOME.James.lamp.visible=true;
 put(SIGN,{x:jx+.35,y:3.95,z:.85,s:1});const x=mix(jx-3.6,jx-.55,run);
 act(I,{x,z:3.4,r:run<1?1.25:.75,walk:run<1?t*17:null,la:run<1?null:2.5,ra:run<1?1.5:2.5,lz:.2,rz:.2,la:run<1?1.5:2.5,wide:1.6,talk:.5,brow:-.8,lean:run<1?.25:0,y:run<1?0:hop(t,sh-.2,.3,.4)});
 act(J,{x:jx+1.35,z:mix(-1,1.4,op),y:.08,r:-.2,la:2.1*op,ra:2.1*op,lz:.8*op,rz:.8*op,wide:1.7,talk:.3,brow:-.5,vis:op>.05});
 cam([jx+.3,2.9,mix(15.2,13.8,k)],[jx+.3,2.75,1.5]);return{sx:jx}});
sfx('steps',L(1)+.1,.8,{n:7,gap:.18});sfx('creak',sh-.15,.8);sfx('ding',sh,.8);
shot(se-.08,f-.16,(t,k)=>{agency();const p=io(seg(t,f-.42,f-.2));put(LEV,{x:A0+.95,z:1.2});LEV.a.rotation.z=mix(-.35,.95,p)*-1;
 put(NOREF,{x:A0-.1,y:3.75,z:-3.3,s:.62});
 act(J,{x:A0-.35,z:1.5,r:.2,ra:mix(2.2,1.5,p),rz:mix(.35,.75,p),la:t<mi?.2:0,lz:.15,...say(t,mi,f),wide:1.6,brow:t<mi?.5:-.4,hz:.1,y:hop(t,mi,.25,.15)});
 cam([A0+.1,2.7,mix(9.6,8.8,k)],[A0+.1,2.6,1]);return{mood:'day',sx:A0}});
sfx('creak',f-.42,.7);
const X3=[-3.9,0,3.9],P3=[FR,JA,LV],T3=[f,jaT,lv],E3=[jaT-.2,lv-.2,L(2)];
[0,1,2].forEach(i=>{const h=T3[i];shot(h-.16-(i?.04:0),E3[i],(t,k)=>{agency();const X=A0+X3[i],on=t>h-.02,v=t-h;put(ST[i],{x:X,z:-1.2});ST[i].set(on,t);press(t,X);const b={x:X,z:-.9,y:.55};
 if(i==0)act(FR,{...b,r:on?Math.sin(v*4)*.22:0,la:on?2.0:0,ra:on?2.0:0,lz:on?.95:0,rz:on?.95:0,y:.55+hop(t,h,.3,.3),wide:1.5,hz:Math.sin(v*6)*.08,brow:-.3});
 if(i==1)act(JA,{...b,r:on?-.3:0,la:on?1.2:0,ra:on?2.8:0,rz:on?.25:0,lz:-.4*on,y:.55+hop(t,h,.4,.6),wide:1.6,brow:.3,hx:-.08,hz:.1*Math.sin(v*9)});
 if(i==2)act(LV,{...b,r:on?mix(-TAU,0,out(seg(t,h,h+.4))):0,la:on?1.2:0,ra:on?1.2:0,lz:-.35*on,rz:-.35*on,y:.55+hop(t,h,.35,.25)+hop(t,W_(1,'lavine')+.55,.3,.2),wide:1.6,brow:-.4,hx:-.05});
 if(on&&v<.9)burst(t,h,X,1,.2,{c:0xff6fa3,n:12,s:.5,d:.7});
 if(on)ui(()=>{pow(t,h+.3,150,560,.6);pow(t,h+.62,580,480,.6)});cam([X+shake(t,h,.1,.35),2.8,mix(9.4,8.3,k)],[X,3.0,-1]);ui(()=>flash(t,h,.14,'255,244,200'));return{mood:'night',sx:X}});sfx('stamp',h-.03,1);sfx('sparkle',h+.12,.7)});sfx('cheer',lv+.1,.35,{d:.8})}

/* ---------- 2: how much? ---------- */
{const hm=W_(2,'how'),mu=W_(2,'much'),ja=W_(2,'james'),ju=W_(2,'jus'),fo=W_(2,'four'),us=W_(2,'use');
const deskSet=(t,by=0)=>{agency();put(BOOK,{x:A0,y:5.3,z:-3.3});put(DESK,{x:A0,z:1.2,y:by});put(BELL,{x:A0+.3,y:1.37+by*3,z:1.2});put(PEN,{x:A0+1.2,y:1.37+by*4,z:1.1,rz:by});};
shot(L(2),ja-.06,(t,k)=>{deskSet(t);const j=Math.abs(Math.sin(t*9))*.22;
 act(I,{x:A0-.75,z:2.3,y:j,r:.35,la:1.7,ra:1.7,lz:-.2,rz:-.2,lean:.12,...say(t,hm,E(2)),wide:1.5,brow:-1,hz:.08});HE.forEach((h,i)=>hold(I,h,'head',(i?.2:-.2),-.66,.46));
 act(J,{x:A0+1.05,z:.1,r:-.3,wide:1.5,la:.9,ra:.9,lz:-.4,rz:-.4,brow:.3,hz:-.08});
 for(let i=0;i<5;i++){const q=(t*.9+i*.31)%1.4;put(HEART[i],{x:A0-1.5+rnd(i)*1.6,y:2.9+q*1.5,z:2.4,s:.8*Math.min(1,q*5)*(1-seg(q,1,1.4)),rz:Math.sin(t*5+i)*.3})}
 cam([A0+.05,2.8,mix(11,9.9,k)],[A0+.05,2.35,1.5]);return{sx:A0}});
sfx('boing',hm,.4);sfx('pop',mu,.6);
shot(ja-.06,fo-.1,(t,k)=>{deskSet(t);act(J,{x:A0+.1,z:.1,r:-.15,la:1.35,ra:t>ju-.1?2.35:1.35,lz:-.35,rz:t>ju-.1?.1:-.35,lean:.16,...say(t,ju,fo+1),wide:1.7,brow:t>ju?-.5:.7,px:-.8,hz:-.12});cam([A0+.1,2.7,mix(8,7.2,k)],[A0+.1,2.45,.5]);return{sx:A0}});
sfx('ding',ja+.15,.6);
// four little ones on Ishaan's bench, covered in dust
shot(fo-.1,L(3),(t,k)=>{put(R2,{x:R2.x});put(BNCH,{x:R2.x,z:1.5});put(BACK,{x:R2.x,y:2.75,z:-3.3});
 LIL.forEach((p,i)=>{const h=fo+i*.22,u=t>us-.05;act(p,{x:R2.x-1.47+i*.98,z:1.6,y:.74+hop(t,h,.25,.3)+(u?hop(t,us+i*.04,.3,.35):0),sit:1,la:0,ra:t>h?2.6+Math.sin(t*14+i)*.35:0,rz:.15,lz:0,wide:t>h?1.4:.6,brow:t>h?-.9:-.2,hx:t<h?.25:0,talk:u?.5:0,blink:u&&t>us+.2&&t<us+.32});if(t<h+.02)put(DUST[i],{x:R2.x-1.47+i*.98,y:2.02,z:1.55});else{const q=t-h;put(DUST[i],{x:R2.x-1.47+i*.98,y:2.02+q*2.4-q*q*7,z:1.55+q*1.5,rx:q*6,vis:q<1})}});
 {const y=mix(5.4,3.0,out(seg(t,us-.5,us)));put(SPI,{x:R2.x+.5,y,z:2.1,rz:Math.sin(t*4)*.08,s:1.5})}
 if(t>us)burst(t,us,R2.x,1.2,2.2,{c:0xcfc3b0,n:22,s:.9,d:.7,g:.5});
 cam([R2.x,2.35,mix(11.1,10,k)],[R2.x,1.88,1.5]);return{sx:R2.x}});for(let i=0;i<4;i++)sfx('pop',fo+i*.22,.6,{f:620+i*60});sfx('splat',us,.4)}
const R2=room({wall:0xb9c7a4,floor:0x9c7a52,window:0,h:10}),BNCH=P.grp();bx(BNCH,4.1,.16,.9,0xb98a5a,0,.64);for(const x of[-1.8,1.8])bx(BNCH,.18,.6,.8,0x8a5a3a,x,.3);
const BACK=PP(['BACK SOON!','- ISHAAN'],2.9,1.35,{bg:'#f4e3b5',c:'#5a3a22',side:0x8a5a3a}),DUST=[0,1,2,3].map(()=>{const g=P.grp();bx(g,.62,.12,.5,0xd8d2c4,0,.06);bx(g,.36,.1,.34,0xe6e1d6,.05,.16);return g}),SPI=P.grp();bx(SPI,.02,4,.02,0xffffff,0,2.1);bx(SPI,.3,.24,.26,0x2b2233,0,0);for(const s of[-1,1]){bx(SPI,.07,.09,.03,0xffffff,s*.07,.02,.14);for(let i=0;i<3;i++)bx(SPI,.24,.04,.04,0x2b2233,s*.24,-.06+i*.06,-.08+i*.08).rotation.z=s*(.5-i*.5)}

/* ---------- 3: DONE! and straight past the sign ---------- */
{const d=W_(3,'done'),hi=W_(3,'him'),r=W_(3,'receipt');
shot(L(3),hi-.12,(t,k)=>{const by=hop(t,d,.3,.18),wind=seg(t,d-.35,d-.08),sl=seg(t,d-.08,d);agency();put(BOOK,{x:A0,y:5.3,z:-3.3});put(DESK,{x:A0,z:1.2,y:by});put(BELL,{x:A0+.3,y:1.37+hop(t,d,.55,1.1),z:1.2,rz:hop(t,d,.55,2)});put(PEN,{x:A0+1.2,y:1.37+hop(t,d,.5,1.4),z:1.1,rz:hop(t,d,.5,3)});
 act(I,{x:A0-.8,z:2.35,r:.3,y:.25*wind*(1-sl),la:.2,ra:mix(mix(1.2,3.0,wind),1.05,sl),rz:-.1,lean:mix(-.12*wind,.22,sl),...say(t,d,hi),wide:1.7,brow:t>d-.4?.8:-.6});
 act(J,{x:A0+1.05,z:.1,y:hop(t,d,.35,.55),r:-.3,la:t>d?2.6:.9,ra:t>d?2.6:.9,lz:t>d?.4:-.4,rz:t>d?.4:-.4,wide:1.6,talk:t>d?.8:0,brow:t>d?-1:.3});
 burst(t,d,A0-.3,1.5,2.2,{c:0xffffff,n:18,s:1,d:.6});
 cam([A0+.05+shake(t,d,.22,.45),2.75,mix(10.6,9.7,k)],[A0+.05,2.35,1.5]);ui(()=>pow(t,d,...scr(A0-.35,1.6,2.6),1.2));return{sx:A0}});sfx('whoosh',d-.2,.6);sfx('slam',d,1);sfx('dingding',d+.3,.6);
shot(hi-.12,L(4),(t,k)=>{agency();put(BOOK,{x:A0,y:5.55,z:-3.3});put(NOREF,{x:A0,y:3.35,z:-3.3,s:[1.1,.9,1]});put(DESK,{x:A0+.2,z:-1.4,s:.95});const x=mix(-2.7,8.2,seg(t,hi-.12,r+.02)),w=t*11,got=t>r;
 [I,FR,JA,LV].forEach((p,i)=>act(p,{x:A0+x-i*1.5,z:1.7,r:1.05,walk:w+i*1.6,la:i?.0:.9,lz:i?.1:-.3,lean:-.1,hx:-.22,wide:1.5,brow:-.3,vis:x-i*1.5<4.5&&x-i*1.5>-6}));hold(I,SHD,'head',0,-.49,.43);
 act(J,{x:A0+.2,z:-2.3,r:0,la:got?1.2:.2,lz:got?.9:.1,ra:got?1.7:2.4+Math.sin(t*13)*.3,rz:got?-.1:.25,wide:got?1.5:.9,talk:got?.1:.7,brow:got?-.9:-.6,px:got?0:cl((x-.2)/2,-1,1),hz:got?.22:0,y:.45});
 const L2=mix(.7,2.9,back(seg(t,r-.05,r+.3)));put(RCPT,{x:A0+.72+(got?-.0:.12),y:got?2.35:3.05,z:got?-.75:-1.75,rz:got?Math.sin(t*5)*.05:Math.sin(t*13)*.2});RCPT.p.scale.y=got?L2*.62:.8;RCPT.p.position.y=-RCPT.p.scale.y/2;
 cam([A0,3.0,mix(mix(10.4,9.7,k),8,io(seg(t,r,r+.5)))],[A0,2.95,-1]);return{sx:A0}});sfx('steps',hi,.7,{n:7,gap:.22});sfx('paper',r-.02,1);sfx('boing',r+.35,.4)}

/* ---------- 4: prince of the town ---------- */
const CARP=P.grp();bx(CARP,34,.05,2.1,0xd01f3c,0,.05);for(const s of[-1,1])bx(CARP,34,.055,.12,0xffc928,0,.055,s*.95);
{const w=W_(4,'walk'),p=W_(4,'prince'),ev=W_(4,'everybody'),lk=W_(4,'look');
const parade=(t,X,front)=>{put(CARP,{x:14,z:4.9});};
shot(L(4),p-.14,(t,k)=>{const X=mix(9.5,14.5,k);put(CARP,{x:14,z:4.9});[I,FR,JA,LV].forEach((q,i)=>act(q,{x:X-i*1.9,z:4.9+(i%2?.3:-.15)*(i>0),r:1.3,walk:t*8+i*1.5,la:i?0:.8,lz:i?.1:-.35,ra:i==1?2.6+Math.sin(t*9)*.3:0,lean:-.12,hx:-.15,wide:1.5,brow:-.3}));hold(I,SHD,'head',0,-.49,.43);hold(I,CAPE,'chest',0,0,-.86,[.18+Math.sin(t*8)*.08,0,0]);
 cam([X+7.2,2.7,8.8],[X-.6,2.05,4.7]);return{sx:X}});
shot(p-.14,ev-.08,(t,k)=>{const X=15;put(CARP,{x:14,z:4.9});const l=t>p;act(I,{x:X,z:5.3,r:Math.sin(t*3)*.12,walk:null,la:l?1.3:0,ra:l?2.4:0,lz:l?-.35:.1,rz:l?.35:.1,wide:1.8,talk:l?.2:0,hx:-.1,sq:1-.18*hop(t,p,.25,1)});hold(I,SHD,'head',0,-.49,.43);hold(I,CAPE,'chest',0,0,-.86,[.1,0,0]);crowned(0,3*(1-seg(t,p-.2,p))**1.5);
 act(FR,{x:X-1.45,z:3.4,r:.2,la:2.7,ra:2.7,lz:.1,rz:.1,wide:1.6,talk:.4});act(LV,{x:X+1.45,z:3.4,r:-.2,la:2.7,ra:2.7,lz:.1,rz:.1,wide:1.6,talk:.4});
 cam([X+shake(t,p,.1,.3),2.3,mix(13.2,12.2,k)],[X,2.2,5]);ui(()=>{confetti(t,p-.05,ev,60);pow(t,p,...scr(X,3.4,5.5),1)});return{sx:X}});
shot(ev-.08,L(5),(t,k)=>{const X=2.5,pan=mix(-.7,.7,k),l=t>lk;[[N1,-1.35,4],[N2,0,3.7],[N3,1.35,4]].forEach(([q,x,z],i)=>act(q,{x:X+x,z,y:hop(t,lk+i*.05,.35,.5),r:pan*.5,hy:pan*.7,px:pan*1.4,la:l?2.3:(i==1?1.5:.2),ra:l?2.3:.2,lz:l?-.25:0,rz:l?-.25:0,wide:l?1.6:1.1,talk:l?1:.5,brow:-1}));
 act(KID,{x:X+.65,z:5.4,y:Math.abs(Math.sin(t*10))*.3,r:pan*.6,la:2.8,ra:2.8,lz:.3,rz:.3,wide:1.5,talk:.7,brow:-1});
 cam([X,2.6,mix(14.4,13.2,k)],[X,2.1,4]);ui(()=>bubble(t,lk+.1,L(5),'WAAH!',head(N2),{c:'#ffe066',dx:-60,dy:30,z:56}));return{sx:X}});
sfx('steps',L(4),.8,{n:8,gap:.22});sfx('tada',p-.05,.8);sfx('ding',p,.6);sfx('gasp',ev,.8);sfx('cheer',lk+.1,.5,{d:1})}

/* ---------- 5: Franz to Jake, LaVine to Darin ---------- */
const HI=P.text(['HI FRANZ!'],1.7,.62,{bg:'#ffffff',c:'#7b3fa0'}),TOD=P.grp();{const s=P.text(['< DARIN'],2,.7,{bg:'#5aa9e6',c:'#ffffff'});ACT.splice(ACT.indexOf(s),1);s.visible=true;s.position.set(0,3.9,.1);TOD.add(s);bx(TOD,.14,4,.14,0x7a5236,0,2)}
const HANK=P.grp();bx(HANK,.6,.5,.04,0xffffff,.2,.2);
{const j=W_(5,'jake'),an=W_(5,'an'),se=W_(5,'sen'),da=W_(5,'darin'),by=W_(5,'bye'),nu=W_(5,'nuh'),bk=W_(5,'back');
shot(L(5),an-.06,(t,k)=>{const X=kx-.2,q=seg(t,L(5),j-.02),hg=t>j;HOME.Jake.pivot.rotation.y=1.75;HOME.Jake.lamp.visible=true;
 act(FR,{x:mix(X-3,X-.72,q),z:4,r:hg?.75:1.2,walk:q<1?t*13:null,la:hg?2.7:1.6,ra:hg?-.1:.1,lz:hg?.3:.1,wide:1.6,talk:.3,brow:-.6,y:hop(t,j,.35,.45)});hold(FR,CASE,'r',.05,-.95,.1,[0,1.57,0]);
 act(JK,{x:X+1.1,z:3.6,r:-.5,la:2.75,ra:2.75,lz:-.15,rz:-.15,y:hg?hop(t,j,.35,.5):Math.abs(Math.sin(t*9))*.2,wide:1.7,talk:.6,brow:-.8});put(HI,{x:X+.95-.1,y:3.5+(hg?hop(t,j,.35,.5):Math.abs(Math.sin(t*9))*.2),z:3.85,r:-.2,rz:Math.sin(t*9)*.06});
 cam([X,2.8,mix(13.4,12.4,k)],[X,2.35,3.8]);return{sx:X}});sfx('steps',L(5),.7,{n:5,gap:.2});sfx('pop',j,.8);
shot(an-.06,da-.1,(t,k)=>{const X=hx-1.2,wd=io(seg(t,se-.35,se-.05)),go=Math.max(0,t-se),x=X-.75-go*go*4.2;put(TOD,{x:X+.1,z:2.2});
 act(LV,{x,z:5,sit:1,y:1.12,r:go?-.3:.25,la:go?2.8:.3,ra:go?2.8:.3,lz:.3,rz:.3,wide:go?1.5:.8,talk:go?1:.1,brow:-1,px:1});put(TROL,{x,z:5,rz:go?Math.sin(t*30)*.03:0});
 act(I,{x:X+mix(1.15,1.5,wd)-(go?.35:0),z:4.6,r:-1.1,la:go?1.65:mix(.5,1.2,wd),ra:go?1.65:mix(.5,1.2,wd),lean:go?.3:-.15*wd,wide:1.6,brow:go?.6:-.2,talk:go?.5:.1});crowned();
 cam([X,2.6,mix(12.6,12,k)],[X,2.2,4.6]);return{sx:X}});sfx('whoosh',se,1);sfx('slide',se+.05,.7,{d:.9});
shot(da-.1,by-.06,(t,k)=>{const X=ax-.4,hit=da+.2,x=mix(X+4,X+.55,out(seg(t,da-.1,hit)));act(LV,{x,z:4.6,sit:1,y:1.12+hop(t,hit,.3,.3),r:-.45,la:2.7,ra:2.7,lz:.3,rz:.3,wide:1.5,talk:.8,brow:-1});put(TROL,{x,z:4.6});
 const h=t>hit;act(DA,{x:X-1.05-(h?.25*out(seg(t,hit,hit+.2)):0),z:4.2,y:hop(t,hit,.3,.4),r:.6,la:h?2.6:1.5,ra:h?2.6:1.5,lz:h?.3:.1,rz:h?.3:.1,wide:1.2,talk:h?1:.2,brow:-1});
 burst(t,hit,X-.2,.3,5,{c:0x8fd46a,n:12,s:.8,d:.5});cam([X+shake(t,hit,.14,.3),2.6,12.4],[X,2.2,4.4]);return{sx:X}});sfx('bonk',da+.2,.8);
const sl=bk+.32;
shot(by-.06,L(6),(t,k)=>{const n=t>nu-.05,c=seg(t,sl-.16,sl);HOME.Ishaan.lamp.visible=true;HOME.Ishaan.pivot.rotation.y=1.75*(1-c*c)+(t>sl?hop(t,sl,.12,.06):0);const bks=seg(t,sl-.4,sl-.16);
 act(I,{x:dx-.05,z:mix(1.0,-.9,bks),y:.08,r:n?-.1:.05,la:n?0:.2,ra:n?mix(1.6,1.9,.5+.5*Math.sin(t*16)):2.6,rz:n?.1:.2+Math.sin(t*15)*.45,...say(t,by,E(5)),wide:n?1.4:1.7,brow:n?.95:-.6,lean:n?.16:0,hz:n?0:Math.sin(t*7)*.1,vis:c<1});crowned(.05);if(!n)hold(I,HANK,'r',0,-.1,.1,[Math.PI,0,Math.sin(t*15)*.6]);
 if(t>sl)burst(t,sl,dx-.2,.2,1,{c:0xcfc3b0,n:12,s:.7,d:.5});
 cam([dx-.15+shake(t,sl,.18,.4),2.5,mix(10.4,9.6,k)],[dx-.15,2.3,.5]);ui(()=>pow(t,sl,...scr(dx,2,.4),1.1));return{sx:hx}});sfx('whistle',by,.3);sfx('slam',sl,1)}

/* ---------- 6: two days, then knock knock ---------- */
const R1=room({wall:0xcfe3d6,window:0,door:2.1,dc:0xe9c46a,floor:0xb98a5a,h:10}),ARM=P.armchair(0x7b4fa3),CUP=P.grp();bx(CUP,.3,.44,.3,0xff9f43,0,.2);bx(CUP,.05,.4,.05,0xffffff,.05,.55);bx(CUP,.3,.05,.03,0xe4335a,.12,.62);
const CAL=P.grp();bx(CAL,1.9,2.1,.1,0x5a3a22,0,1.05);bx(CAL,1.9,.35,.14,0xe4335a,0,1.95);const PG=[['1'],['2'],['3']].map((n,i)=>PP(n,1.6,1.55,{bg:'#ffffff',c:i==2?'#d62828':'#15120f'}));
{const tw=W_(6,'two'),dy=W_(6,'days'),la=W_(6,'later'),kn=W_(6,'knock'),k2=W_(6,'knock',1);
const lounge=(t,X,o)=>{put(R1,{x:R1.x});put(ARM,{x:X,z:.8});act(I,{x:X,z:1.35,sit:1,y:.9,r:.12,la:1.2,lz:-.1,ra:2.0,rz:-.3,wide:1.6,...o})};
shot(L(6),kn-.1,(t,k)=>{const X=R1.x-1.6;lounge(t,X,{ra:1.25,rz:.45,hx:-.1,blink:1,hz:Math.sin(t*4)*.08});crowned();hold(I,SHD,'head',0,-.49,.43);hold(I,CUP,'r',0,-.05,.2,[1.25,0,0]);
 put(CAL,{x:X+.2,y:4.05,z:-3.35});[tw+.12,la-.02,99].forEach((h,i)=>{const q=t-h;if(q<0)put(PG[i],{x:X+.2,y:4.18,z:-3.2+.03*(2-i)});else if(q<.9)put(PG[i],{x:X+.2+Math.sin(q*7)*.5+q*.8,y:4.18+q*1.2-q*q*4.5,z:-2.6+q*2,rz:-q*2,rx:q*1.4})});
 cam([X+.15,3.0,mix(9.6,8.9,k)],[X+.15,2.95,0]);return{sx:X}});sfx('paper',tw+.12,.8);sfx('paper',la-.02,.8);
shot(kn-.1,L(7),(t,k)=>{const X=R1.x-.5,g=t>kn+.02;lounge(t,X,{y:.9+hop(t,kn,.25,.35)+hop(t,k2,.25,.25),r:g?.45:.12,hy:g?.5:0,px:g?1:0,brow:g?-1:0,wide:g?.6:1.6,talk:g?.5:0,ra:g?1.5:2});crowned(g?.15:0,hop(t,kn,.3,.45)+hop(t,k2,.3,.3));
 const j=shake(t,kn,.1,.2)+shake(t,k2,.13,.25);R1.pivot.rotation.z=j*.4;R1.pivot.position.z=-3.34+Math.abs(j)*1.4;
 cam([R1.x+.55+j*.6,2.6,mix(10.6,9.9,k)],[R1.x+.55,2.3,0]);ui(()=>{const at=scr(R1.x+2.1,2.6,-3.2);pow(t,kn,...at,.8);pow(t,k2,...at,.9)});return{sx:R1.x}});sfx('knock',kn,1,{n:1});sfx('knock',k2,1,{n:1});silence(L(7),W_(7,'lavine')+.1)}

/* ---------- 7: LAVINE. With a note ---------- */
const FOLD=P.grp();{const p=panel(['ISHAAN'],1.0,.6,{q:500,bg:'#fff6d8',c:'#15120f',side:0xfff6d8});FOLD.add(p);bx(FOLD,.34,.14,.03,0x9fd8ef,0,.6,.08).rotation.z=.08}
const NW=1.32,NOTE=P.grp(),NP=[];{const o={q:620,bg:'#fff6d8',side:0xfff6d8};let par=NOTE;[[['DEAR ISHAAN,'],.36,'#15120f'],[['NO','REFUNDS.'],.62,'#d62828'],[['LOVE, DARIN'],.36,'#15120f']].forEach(([l,h,c],i)=>{const q=G(par,0,0,0);const p=panel(l,NW,h,{...o,c});p.position.y=-h;q.add(p);if(i)bx(q,NW,.008,.01,0xd9cda4,0,0,.052);NP.push(q);const n=G(q,0,-h,0);par=n});for(const s of[-1,1])bx(NOTE,.3,.12,.02,0x9fd8ef,s*.55,-.01,.07).rotation.z=s*-.6}
const zL=1.35,note=(t,a2,a3,p={})=>{put(NOTE,{x:dx,y:2.02,z:zL-.4,r:Math.PI,...p});[a2,a3].forEach((h,i)=>{const q=NP[i+1];q.visible=t>=h-.12;const k=back(seg(t,h-.12,h+.1));q.scale.y=Math.max(.02,k);q.rotation.x=(1-k)*-1.2})};
const inside=()=>{HOME.Ishaan.pivot.rotation.y=1.75;put(FILL,{x:dx,y:2.8,z:-1.4})},FILL=P.grp();{const l=new T.PointLight(0xfff0dc,7,8,1.2);FILL.add(l)}
{const op=W_(7,'open'),dr=W_(7,'door'),lv=W_(7,'lavine'),wi=W_(7,'wid'),nt=W_(7,'note'),ch=W_(7,'chest');
shot(L(7),lv-.1,(t,k)=>{const o=io(seg(t,op,op+.4)),sh=t>dr+.25;HOME.Ishaan.lamp.visible=true;HOME.Ishaan.pivot.rotation.y=1.75*o;
 act(I,{x:dx-.05,z:mix(-1,.1,o),y:.08+hop(t,dr+.25,.25,.25),la:sh?.2:.3,ra:sh?.3:2.4,rz:sh?.15:.35,wide:sh?.8:1.8,talk:sh?mix(0,1.1,seg(t,dr+.25,dr+.6)):.1,brow:sh?-1:-.3,hx:sh?.05:-.1,vis:o>.02});crowned(sh?.22:0,sh?hop(t,dr+.25,.35,.5):0);
 const z=seg(t,dr+.25,lv);cam([dx-.05,2.45,mix(mix(10,9.4,k),7,io(z))],[dx-.05,2.4,0]);return{sx:hx}});sfx('creak',op,1);sfx('tick',dr+.2,.5,{n:2});
shot(lv-.1,wi-.06,(t,k)=>{inside();const h=lv;act(LV,{x:dx,z:zL,y:0,r:Math.PI,la:.1,ra:t>h+.35?2.3+Math.sin(t*12)*.25:.1,rz:.2,wide:1.7,brow:-.8,hz:.12,sq:1-.12*hop(t,h,.25,1),sweat:1});put(FOLD,{x:dx,y:1.2-.17*hop(t,h,.25,1),z:zL-.44,r:Math.PI,rz:Math.sin(t*6)*.03});put(CASE2,{x:dx+1.05,z:zL+.3,r:Math.PI-.2,s:1});
 cam([dx+shake(t,h,.09,.5),2.1,mix(-3.9,-3.5,k)],[dx,1.62,zL]);ui(()=>flash(t,lv-.06,.12));return{sx:hx}});sfx('sting',lv-.02,1.3);sfx('boom',lv-.02,.5);
shot(wi-.06,L(8),(t,k)=>{inside();const h=t>nt-.05;act(LV,{x:dx,z:zL,r:Math.PI,la:0,ra:.1,wide:h?1.5:.9,y:hop(t,nt,.25,.08),brow:-.9,hx:t>nt&&t<ch+.3?.28:0,py:-1,sweat:1});put(FOLD,{x:dx,y:1.18+hop(t,ch,.25,.05),z:zL-.4,r:Math.PI,rz:Math.sin(t*5)*.03,s:1+.12*hop(t,ch,.3,1)});
 cam([dx,2.0,mix(-2.9,-1.9,io(k))],[dx,mix(1.5,1.32,k),zL]);ui(()=>pow(t,ch,...scr(dx,1.5,zL-.45),1.2));return{sx:hx}});sfx('pop',nt,.7);sfx('paper',ch,.7)}

/* ---------- 8: he reads it slow ---------- */
{const re=W_(8,'read'),de=W_(8,'dear'),no=W_(8,'no'),ra=W_(8,'raas'),rf=W_(8,'refunds'),lo=W_(8,'love'),dn=W_(8,'darin');
const face=(t,o)=>{HOME.Ishaan.pivot.rotation.y=1.75;HOME.Ishaan.lamp.visible=true;act(I,{x:dx-.05,z:.35,y:.08,...o});crowned(.2)};
shot(L(8),de-.12,(t,k)=>{const s=(t-re)*.75%1;face(t,{lean:.2,la:0,ra:2.0,rz:-.5,hy:t<re?0:mix(-.22,.22,s),px:t<re?0:mix(-1,1,s),py:-.9,hx:.12,brow:.7,talk:.12+.2*Math.abs(Math.sin(t*6)),wide:.7});
 act(LV,{x:dx+1.35,z:2.7,r:Math.PI+.35,la:0,ra:0});cam([dx+.1,2.6,mix(8.4,7.4,k)],[dx+.1,2.35,.4]);return{sx:hx}});sfx('tick',L(8)+.1,.4,{n:4});
const shotNote=(a,b,z0,z1)=>shot(a,b,(t,k)=>{inside();act(LV,{x:dx,z:zL,r:Math.PI,wide:.8,brow:-.9});note(t,rf,lo+.05,{rz:Math.sin(t*2)*.008});if(t>dn)put(HEART[0],{x:dx-.57,y:.6+hop(t,dn,.3,.1),z:zL-.5,s:.3*back(seg(t,dn,dn+.2)),rz:.2});
 cam([dx+shake(t,rf,.05,.4),1.02,mix(z0,z1,io(k))],[dx+shake(t,rf,.05,.4),1.02,zL]);ui(()=>{if(t<rf+.4)pow(t,rf,...scr(dx,1.35,zL-.5),1.6)});return{sx:hx}});
shotNote(de-.12,no-.1,-2.75,-2.35);
shot(no-.1,rf-.14,(t,k)=>{const r=t>ra-.03;face(t,{la:r?2.2:.2,ra:r?2.2:.2,lz:-.2,rz:-.2,brow:r?.95:-1,hx:-.05,...say(t,no,rf),wide:r?1.7:1.2,hz:r?Math.sin(t*34)*.04:0,sq:r?1.06:1});cam([dx-.05+shake(t,ra,.1,.4),2.6,mix(5.9,4.7,k)],[dx-.05,2.45,.4]);return{sx:hx}});
shotNote(rf-.14,L(9),-2.6,-2.28);
sfx('paper',de-.1,.7);sfx('stamp',rf,1.2);sfx('paper',lo,.7);sfx('ding',dn+.02,.5);silence(rf-.2,L(99));hush(L(8),rf)}

/* ---------- 9: is my old room still free? ---------- */
{const so=W_(9,'so'),ol=W_(9,'mi'),bo=W_(9,'bombo'),fr=W_(9,'free'),cut=fr+.22;
const lav=(t,o)=>{inside();act(LV,{x:dx,z:zL,r:Math.PI,sweat:1,...o});put(CASE2,{x:dx+1.0,z:zL+.35,r:Math.PI-.2})};
shot(L(9),bo-.1,(t,k)=>{const s=t>so;lav(t,{hz:.2*Math.sin(t*2.4),hx:s?.1:.25,px:s?Math.sin(t*3):.8,py:s?0:-.8,la:s?1.9:0,lz:s?.25:0,...say(t,so,E(9)),wide:s?1.1:.6,brow:-1});cam([dx,2.2,mix(-3.3,-2.6,k)],[dx,1.72,zL]);return{sx:hx}});
shot(bo-.1,cut,(t,k)=>{lav(t,{z:zL-.0,y:hop(t,bo,.25,.15),la:.5,ra:.5,lz:.75,rz:.75,lean:.06,hz:.16,...say(t,so,E(9)),wide:1.8,brow:-1});cam([dx+shake(t,bo,.05,.3),2.3,mix(-2.4,-1.9,k)],[dx,1.85,zL]);return{sx:hx}});
const c0=E(9)+.95,c1=E(9)+2.1;
shot(cut,L(99),(t,k)=>{const c=seg(t,c0,c1);HOME.Ishaan.lamp.visible=true;HOME.Ishaan.pivot.rotation.y=1.75*(1-io(c));const tw=t>E(9)+.45&&t<E(9)+.8;act(I,{x:dx-.05,z:-.75,y:.1,wide:.75,brow:.15,px:0,talk:0,hx:.03,vis:c<1,blink:t>c0-.12&&t<c0,la:.95,ra:.95,lz:-.2,rz:-.2});if(c<.68)note(t,0,0,{y:1.43,z:-.02,r:0,rx:-.12,s:.64});I.ey[1].scale.y=tw?.55+.3*Math.sin(t*50):I.ey[1].scale.y;crowned(.24);
 cam([dx-.05,2.5,mix(5.2,4.3,seg(t,cut,c0))],[dx-.05,2.32,-.5]);return{sx:hx}});
sfx('cricket',E(9)+.15,1);sfx('creak',c0,.8);sfx('creak',c0+.5,.8);sfx('click',c1,1.2)}
