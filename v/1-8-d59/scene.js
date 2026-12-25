const A=manager('Andre'),B=manager('Aston'),TH=manager('Thomas'),M=player('murray'),CA=player('castle'),Q=player('quickley'),C1=extra('cop'),C2x=extra('cop',{skin:0xf2c49b,top:0x2c4a7a}),N1=extra('neighbour'),N2=extra('man'),N3=extra('woman');
const xs=HOME.Aston.position.x,xa=HOME.Andre.position.x,D=P.door(),POST=P.text(['WANTED'],1.5,.5,{bg:'#f4e3b5'}),mug=manager('Andre');
// neighbours' shopping
const bag=()=>{const g=P.grp();bx(g,.6,.75,.4,0xd9a866,0,.38);bx(g,.18,.4,.18,0x57b85f,-.12,.85);bx(g,.16,.3,.16,0xe4335a,.14,.82);return g},BG=[bag(),bag(),bag()],FR=[];for(let i=0;i<15;i++)FR.push(reg(bx(S,.24,.24,.24,[0xe4335a,0xf4a33b,0x57b85f,0xffd23f][i%4])));
// one big blocky hand, fingers fold down
const hand=s=>{const g=P.grp();bx(g,1.5,1.5,.6,skin.t,0,0);g.f=[];for(let i=0;i<4;i++){const f=G(g,-.56+i*.375,.72);bx(f,.32,1.05-(i==0||i==3?.2:0),.5,skin.t,0,.5);g.f.push(f)}const th=G(g,s*.72,-.2);bx(th,.85,.34,.5,skin.t,s*.4,0);th.rotation.z=s*.6;g.f.push(th);return g},H1=hand(1),H2=hand(-1);
const WAL=P.grp();bx(WAL,.8,.55,.1,0x6b4226,0,.28);WAL.fl=G(WAL,0,.55);bx(WAL.fl,.8,.55,.07,0x7d5030,0,.27);const CASH=P.box(.62,.3,.03,0x6fcf72);
// closed box on the back of the truck, with a tail door that falls open
const BOX=P.grp();bx(BOX,4,.16,2.4,0xe9edf0,1.35,3.55);for(const s of[-1,1])bx(BOX,4,2.6,.12,0xe9edf0,1.35,2.25,s*1.18);bx(BOX,.12,2.6,2.4,0xcfd6db,-.6,2.25);const TG=G(BOX,3.36,1);bx(TG,.12,2.5,2.36,0xc9d2d8,0,1.25);bx(TG,.08,.2,.5,0x5a646d,.08,.5);
const HEART=[];for(let i=0;i<9;i++){const g=P.grp();bx(g,.2,.2,.1,0xff4f7b,-.1,.3);bx(g,.2,.2,.1,0xff4f7b,.1,.3);bx(g,.4,.18,.1,0xff4f7b,0,.17);bx(g,.2,.12,.1,0xff4f7b,0,.03);HEART.push(g)}
const vanBack=(x,z,op)=>{drive(truck,x,{z,yaw:-Math.PI/2,spin:0});put(BOX,{x,z,r:-Math.PI/2});TG.rotation.z=-op};
const night=o=>({mood:'night',...o});
music({bpm:100,feel:'sneaky',key:0});TAIL=2.2;

// 0 everybody knows Andre is a thief: tiptoeing past, doors slam, poster
{const a=0,b=L(1),ti=W_(0,'tief');
shot(a,ti-.25,(t,k)=>{const x=mix(-13.9,-11.6,k),st=t*7;
 act(A,{x,z:5.2,r:1.15,walk:st,lean:.28,la:1.9,ra:1.9,lz:-.1,rz:-.1,y:Math.abs(Math.sin(st))*.12,hy:Math.sin(t*3)*.6,wide:.7});
 act(N1,{x:-9.55+.3*out(seg(t,1.1,1.5)),z:3.4,r:-.7,la:t>1.1?1.35:.2,ra:t>1.1?1.35:.2,lz:t>1.1?-.3:.06,rz:t>1.1?-.3:.06,brow:-1,talk:.6,y:hop(t,1.1,.3,.35)});hold(N1,BG[0],'r',0,-.35,.25);
 HOME.Aston.pivot.rotation.y=0;cam([mix(-12.1,-10.5,k),2.7,mix(15.6,15,k)],[mix(-11.8,-10.35,k),2.15,4]);return{sx:-12}});
shot(ti-.25,b,(t,k,v)=>{put(POST,{x:0,y:4.35,z:2.35,s:1.55});put(PNL,{x:0,y:1.1,z:2.2});act(mug,{x:0,y:1.55,z:2.62,r:0,wide:1.6,talk:.2,brow:.6,hz:Math.sin(t*9)*.05*(v<.5),ra:2.6,rz:.5});cam([shake(t,ti,.16,.4),3.6,mix(11.4,10.2,k)],[0,3.35,2.4]);ui(()=>pow(t,ti,...scr(0,3.4,2.8),1.2));return{sx:0}})}
const PNL=P.grp();bx(PNL,3.6,4.6,.12,0xf4e3b5,0,2.3);bx(PNL,8,7,.1,0x9c5a3c,0,2.4,-.2);for(let j=0;j<9;j++)for(let i=0;i<9;i++)bx(PNL,.8,.05,.02,0x7a4630,-4+i*.95+(j%2)*.4,-.9+j*.72,-.14);
sfx('steps',.1,.8,{n:9,gap:.22});sfx('gasp',1.05);sfx('stamp',W_(0,'tief')-.1,1.2);sfx('boom',W_(0,'tief'),.6);

// 1 the fair trade
{const kn=W_(1,'knock'),q=W_(1,'mi'),f=W_(1,'fair'),d=W_(1,'drop'),st=W_(1,'whole')-.15;
shot(L(1),st,(t,k)=>{const op=out(seg(t,q-.35,q-.05));HOME.Aston.pivot.rotation.y=1.75*op;HOME.Aston.lamp.visible=true;const fx=xs+1.3;
 act(A,{x:fx-1.3,z:2.5,r:op>0?.7:1.5,ra:t<q-.35?1.7+Math.sin(t*26)*.35*(t>kn-.05&&t<kn+.6):t>f?2.7:1.2+Math.sin(t*7)*.3,rz:t>f?.35:.05,la:t>q?1.1:0,...say(t,q,d),hz:Math.sin(t*5)*.06});
 act(B,{x:fx+.15,z:op>0?mix(-.9,.9,op):-1,y:.1,r:-.25,vis:op>.05,brow:t>f?-1:-.2,wide:.7,hx:-.05,px:-1,blink:t>f+.1&&t<f+.2,y:.1+hop(t,f,.28,.25)});
 const c=seg(t,q-.4,q);cam([fx-.65+mix(-.3,0,k),2.6,mix(mix(10.8,10,k),10.2-.7*seg(t,q,d),c)],[fx-.6,2.3,1.4]);
 ui(()=>bubble(t,f+.15,st,'trust mi',head(A),{dx:-150,dy:70,z:46}));return{sx:xs}});
const nx=[-1.55,0,1.55],P3=[N1,N3,N2];
shot(st,L(2),(t,k,v)=>{P3.forEach((p,i)=>{const h=d+.02+i*.07;act(p,{x:nx[i],z:4+Math.abs(i-1)*-.3,r:-nx[i]*.12,la:t<h?1.25:mix(1.25,.5,seg(t,h,h+.2)),ra:t<h?1.25:mix(1.25,.5,seg(t,h,h+.2)),lz:.05,brow:t>d-.4?-1:0,talk:t>h-.2?1:t>d-.4?.6:.05,wide:t>h?1.5:1.2,walk:t<d-.4?t*9:null,hy:t<d-.4?Math.sin(t*4+i)*.3:0,y:hop(t,h,.3,.4),hx:-.08});
  const q2=Math.max(0,t-h);put(BG[i],{x:nx[i],y:Math.max(0,1.0-8*q2*q2),z:4.8,rz:Math.min(1.3,q2*4)*(i%2?-1:1)})});
 FR.forEach((o,i)=>{const h=d+.02+(i%3)*.07+.36,q3=t-h;if(q3<0)return;put(o,{x:nx[i%3]+(rnd(i)-.5)*4*Math.min(q3,.9),y:Math.max(.12,.4+q3*(3+rnd(i+4)*3)-q3*q3*9),z:5+rnd(i+8)*2.4*Math.min(q3,.9),rx:Math.min(q3,.9)*7,rz:Math.min(q3,.9)*5})});
 cam([shake(t,d+.36,.14,.4),3.1,mix(15,14.2,k)],[0,1.85,4]);return{sx:0}})}
sfx('knock',W_(1,'knock'),1,{n:3});sfx('creak',W_(1,'mi')-.4);sfx('ding',W_(1,'fair'),.9);for(let i=0;i<3;i++)sfx('splat',W_(1,'drop')+.38+i*.07,.7);sfx('gasp',W_(1,'drop')-.35,.9);

// 2 Castle and Quickley land on Aston's lawn
{const c=W_(2,'castle'),q=W_(2,'quickley');shot(L(2),L(3),(t,k)=>{const lx=xs-.3;
 act(B,{x:lx,z:3.2,la:2.6*seg(t,c,c+.2),ra:2.6*seg(t,q,q+.2),lz:.4,rz:.4,wide:1.5,talk:.4,brow:-.6,y:hop(t,q,.35,.3)});
 for(const[p,s,h]of[[CA,-1,c],[Q,1,q]]){const y=6*(1-seg(t,h-.32,h))**2;act(p,{x:lx+s*1.5,z:4.2,r:-s*.15,y:y+hop(t,h+.12,.3,.35),la:2.7,ra:2.7,lz:.35,rz:.35,wide:1.3,talk:.4,sq:1-.25*Math.sin(seg(t,h,h+.22)*Math.PI),vis:t>h-.32});if(t>h&&t<h+.5)burst(t,h,lx+s*1.5,.1,4.4,{c:0x8fd46a,n:9,s:.7,d:.5})}
 cam([lx+shake(t,c,.12)+shake(t,q,.12),2.8,mix(15.2,14.4,k)],[lx,2.15,3.6]);return{sx:lx}});sfx('thud',c);sfx('thud',q);sfx('pop',c+.1);sfx('pop',q+.1,1,{f:520})}

// 3 JAMAL MURRAY. FNNNNNN!
{const one=W_(3,'andre'),j=W_(3,'jamal'),f=W_(3,'fn');
shot(L(3),j-.12,(t,k)=>{act(A,{x:xa,z:4.4,la:1.7,ra:1.7,lz:-.25,rz:-.25,hx:.1*Math.sin(t*4),wide:1.4,talk:.2,sq:1+.02*Math.sin(t*14)});cam([xa,2.6,mix(9.6,8.4,k)],[xa,2.25,4]);ui(()=>pop2(t,W_(3,'one'),j,'*1 man',W/2,235,130));return{sx:xa}});
shot(j-.12,L(4),(t,k,v)=>{const X=xa,g=t>=f,u=out(seg(t,j-.1,j+.25));put(SPOT,{x:X,z:3.2});SPOT.b.visible=true;
 act(M,{x:X+(g?.55:0),z:g?3.9:3.6,y:.55+mix(-2.4,0,u)*(1-0)+(g?Math.abs(Math.sin((t-f)*6))*.12:0),r:g?-.25+Math.sin(t*2.4)*.2:Math.sin(v*5)*.12,wide:1.5,talk:.1,brow:g?-.4:0,la:g?.3:1.2,ra:g?2.5:1.2,lz:g?.5:-.3,rz:g?-.15:-.3,hz:g?Math.sin(t*3)*.08:0});
 if(g){const m=mouth(t);act(A,{x:X-1.4,z:4.6,r:.5,la:2.1,ra:2.1,lz:-.35,rz:-.35,hx:-.25,talk:.5+.7*m,wide:.75,brow:-1,sq:1+.06*Math.sin(t*30),y:.05*Math.abs(Math.sin(t*22)),hz:Math.sin(t*26)*.07,sweat:1});HEART.forEach((h,i)=>{const q=((t-f)*.9+i*.23)%1.6;put(h,{x:X-1.9+rnd(i)*3.8+Math.sin(t*4+i)*.15,y:2.6+q*2,z:3.4-rnd(i+3)*1.2,s:(.6+rnd(i+5)*.6)*Math.min(1,q*5)*(1-seg(q,1.2,1.6)),rz:Math.sin(t*5+i)*.3})})}
 const z=g?13.2-.6*seg(t,f,L(4)):mix(11,10,k);cam([X+(g?-.35:0)+shake(t,f,.12,.9),2.8,z],[X+(g?-.38:0),g?2.45:2.65,4]);ui(()=>{pow(t,j,...scr(X,3,3.8),1.3);});return night({sx:X})});}
const SPOT=P.grp();{const c=new T.Mesh(new T.CylinderGeometry(.7,1.9,9,20,1,true),new T.MeshBasicMaterial({color:0xfff2b8,transparent:true,opacity:.13,side:T.DoubleSide,depthWrite:false}));c.position.y=4.8;SPOT.add(c);SPOT.b=c;const l=new T.PointLight(0xffe9b0,9,9,1.4);l.position.set(0,4.4,3);SPOT.add(l);bx(SPOT,3,.55,2.4,0x5b2a86,0,.28,.4);bx(SPOT,3.1,.12,2.5,0xffc928,0,.55,.4)}
silence(W_(3,'andre')+.4,W_(3,'jamal'));sfx('riser',W_(3,'jamal')-.75,1,{d:.7});sfx('tada',W_(3,'jamal'),1);sfx('sparkle',W_(3,'jamal')+.25);sfx('boing',W_(3,'fn'),.5);hush(W_(3,'fn'),L(4));

// 4 counts his fingers
{const a=W_(4,'count'),b=W_(4,'ten'),n=t=>Math.min(10,Math.floor(10*seg(t,a,b-.05)));shot(L(4),L(5),(t,k)=>{const X=xs-2,c=n(t),done=t>=b;
 act(B,{x:X,z:2.6,y:-.1,brow:done?-1:.7,wide:done?1.4:.8,talk:done?.3:.15+.3*Math.abs(Math.sin(t*16)),hy:done?0:mix(-.35,.35,seg(t,a,b)),px:done?0:mix(-.9,.9,seg(t,a,b)),py:-.6,hx:.15});
 [H1,H2].forEach((h,s)=>{put(h,{x:X+(s?.95:-.95),y:1.75+(done?hop(t,b,.3,.3):0),z:5,s:.5,rz:(s?-.1:.1)});h.f.forEach((f,i)=>{const id=s?5+(4-i):i,up=s?c>5+i-0:c>4-i;const o=s?i:4-i,on=c>(s?5+o:o);f.scale.y=on||done?1:.35;f.scale.x=on||done?1:.9})});
 cam([X,2.7,mix(11.4,10.6,k)],[X,2.3,3]);ui(()=>{if(c>0&&!done)words('*'+c,W/2,230,150,1);pop2(t,b,L(5),'*10!',W/2,230,190,'#7be07b')});return{sx:X}});for(let i=1;i<10;i++)sfx('pop',a+(b-.05-a)*i/10,.6,{f:360+i*40});sfx('ding',b)}
// 5 wallet
{const w=W_(5,'wallet'),s=W_(5,'still');shot(L(5),L(6),(t,k)=>{const X=xs-2,op=back(seg(t,w,w+.25));act(B,{x:X-.35,z:3.4,la:t>s?2.75:1.3,ra:1.95,lz:t>s?-.25:-.5,rz:.3,hy:.42,px:1,hz:t>s?-.12:0,y:hop(t,s,.3,.2),brow:t>s?-.6:.6,wide:t>s?1.4:.7,talk:t>s?.2:0});put(WAL,{x:X+.68,y:1.95,z:4.55,s:1.05,rx:-.15,r:-.15});WAL.fl.rotation.x=mix(2.9,.1,op);put(CASH,{x:X+.68,y:2.1+.38*op+hop(t,s,.3,.2),z:4.6,s:1.05,vis:op>.3,rx:-.15,r:-.15});
 cam([X+.05,2.9,mix(11.4,10.6,k)],[X+.05,2.05,3.8]);if(t>s)ui(()=>bubble(t,s+.05,L(6),'huh?',head(B),{dx:-150,dy:60,z:50}));return{sx:X}});sfx('zip',w,.8);sfx('cash',s,.8)}
// 6 what's the catch
{const q=W_(6,'wait'),r=W_(6,'raas');shot(L(6),E(6)+.08,(t,k)=>{const X=xs-2,z=t>r?1:0;act(B,{x:X-.35,z:4,r:.2,ra:t>q?1.6:0,rz:.1,la:0,...say(t,q,E(6)),brow:.9,hx:-.05,lean:.12*z,hz:.08});act(A,{x:X+1.75,z:2.0,r:-.35,wide:1.7,talk:.05,ra:2.6+Math.sin(t*10)*.25,rz:.3,hz:.1});
 cam([X+(z?-.05:.45)+shake(t,r,.14,.4),2.5,z?9.6:mix(13,12,seg(t,L(6),r))],[X+(z?-.05:.45),z?2.15:2.4,3.4]);return{sx:X}});
shot(E(6)+.08,L(7),(t,k,v)=>{const X=xs-.25;act(A,{x:X,z:2.6,r:-.1,wide:1.8,talk:.05,la:1.35,ra:1.35,lz:.55,rz:.55,y:hop(t,E(6)+.1,.25,.15),hz:.14*Math.sin(v*7),sweat:1,big:1.5});cam([X,2.5,mix(9.2,8.7,k)],[X,2.1,2.6]);ui(()=>bubble(t,E(6)+.14,L(7),'who, mi?',head(A),{dx:-60,dy:70,z:54}));return{sx:X}});sfx('boing',E(6)+.1,.6);sfx('scratch',L(6)+.05,.7);sfx('whoosh',r-.1,.6)}

// 7 the search
{const n1=W_(7,'nutten'),sh=W_(7,'search',1),n2=W_(7,'nutten',1);
shot(L(7),sh-.2,(t,k)=>{const X=xa-1.5,tip=t<n1?Math.sin(t*18)*.05:0;act(A,{x:X,z:4,y:t<n1?.6+Math.sin(t*20)*.12:.0+hop(t,n1,.25,.2),la:2.9,ra:2.9,lz:.3,rz:.3,hz:tip*2,wide:1.5,talk:.2,walk:t<n1?t*22:null});act(C1,{x:X-1.35,z:3.7,r:1.1,la:1.5,ra:1.9,lz:-.1,brow:.9,lean:.12});act(C2x,{x:X+1.35,z:3.7,r:-1.1,la:1.9,ra:1.5,rz:-.1,brow:.9,lean:.12});
 if(t>n1)for(const s of[-1,1])put(PK[s<0?0:1],{x:X+s*.55,y:.62,z:4.35,rz:s*.5,s:back(seg(t,n1,n1+.2))});cam([X,2.6,mix(13.2,12.4,k)],[X,2.25,3.6]);ui(()=>pow(t,n1,...scr(X,1.6,4.4),.8));return{sx:X}});
shot(sh-.2,L(8),(t,k)=>{const X=xa-1.5;act(A2,{x:X+1.0,z:2.9,r:-.35,wide:1.6,talk:.1,la:1.2,ra:1.2,lz:-.4,rz:-.4});act(C1,{x:X-.55,z:4.1,r:.15,la:1.45,ra:1.45,lz:-.2,rz:-.2,hx:t>n2?-.15:.2,py:-1,brow:t>n2?-1:.8,wide:t>n2?1.3:.7,talk:t>n2?.8:0,hz:t>n2?Math.sin(t*20)*.05:0,blink:t>n2+.1&&t<n2+.5});put(SHOE,{x:X-.55,y:1.85+(t<n2?Math.abs(Math.sin(t*14))*.1:0),z:5.0,rz:t<n2?Math.sin(t*14)*.3+2.6:2.8,rx:.3,s:1});
 if(t>n2)for(let i=0;i<5;i++){const q=(t-n2)*1.1-i*.09;if(q>0)put(FLY[i],{x:X-.55+Math.sin(t*9+i*2)*.7,y:2.7+q*.9,z:5.3+Math.cos(t*8+i)*.3,s:1.2})}
 cam([X+.15,2.5,mix(12,11.2,k)],[X+.15,1.6,3.8]);ui(()=>bubble(t,n2,L(8),'PHEW!',head(C1),{c:'#c8e6a0',dx:60,dy:80,z:52}));return{sx:X}});
sfx('knock',L(7)+.3,.4,{n:4});sfx('pop',n1);sfx('steps',sh,.6,{n:4,gap:.14});sfx('splat',n2,.5)}
const A2=manager('Andre',{shoe:0xf6f1e6}),PK=[0,1].map(()=>P.box(.34,.42,.08,0xffffff)),SHOE=P.grp();bx(SHOE,.42,.5,.4,0xffc928,0,.5,-.15);bx(SHOE,.42,.3,.8,0xffc928,0,.3,.05);bx(SHOE,.44,.1,.84,0xffffff,0,.12,.05);const FLY=[0,1,2,3,4].map(()=>P.box(.1,.08,.1,0x3a4a22));
// 8 an honest man
{const h=W_(8,'honest');shot(L(8),L(9),(t,k)=>{const X=xa-1.5,hl=back(seg(t,h-.1,h+.15));act(A,{x:X,z:3.6,la:1.75,ra:1.75,lz:-.32,rz:-.32,hx:-.1,hz:.12,wide:1.7,talk:.05,y:hl*.12});put(HALO,{x:X-.35*.12,y:3.55+hl*.1,z:3.6,s:Math.max(.01,hl),rz:.1,rx:.25});act(C1,{x:X-1.5,z:3.9,r:.7,ra:2.5,rz:.35,lean:.2*hop(t,W_(8,'sorry'),.6,1),...say(t,W_(8,'sorry'),E(8)),brow:-.6});act(C2x,{x:X+1.5,z:3.7,r:-.7,la:2.5,lz:.35,lean:.15,brow:-.6,ra:1.5+Math.sin(t*12)*.25,rz:-.35});cam([X,2.7,mix(13.8,13.3,k)-.5*io(seg(t,h-.1,h+.3))],[X,2.3,3.6]);return{sx:X}});sfx('sparkle',h,1.2)}
const HALO=P.grp();{const r=new T.Mesh(new T.TorusGeometry(.5,.08,8,20),glow(0xffe066));r.rotation.x=Math.PI/2;HALO.add(r)}
// 9 the truck door drops
{const d=W_(9,'drop'),X=xa+8;shot(L(9),L(10),(t,k)=>{const fall=seg(t,d-.05,d+.24),op=1.95*fall*fall-(t>d+.24?Math.abs(Math.sin((t-d-.24)*14))*.18*(1-seg(t,d+.24,d+.7)):0);vanBack(X,3.6,op);BOX.rotation.z=t<d?Math.sin(t*30)*.004:0;put(D,{x:X+.05,y:1.02,z:4.7,rz:0,s:.72,vis:t>d-.05});act(A,{x:X-1.75,z:7.6,r:t>d?.55:-.2,wide:t>d?.6:1.6,brow:-1,talk:t>d+.2?1:0,la:t>d+.1?2.2:0,ra:t>d+.1?2.2:0,lz:-.2,rz:-.2,y:hop(t,d+.24,.3,.4),sweat:t>d+.3});if(t>d+.24)burst(t,d+.24,X,.2,9,{c:0xcfc3b0,n:18,s:1.1,d:.7});cam([X-.5+shake(t,d+.24,.2,.5),2.9,mix(17.4,16.4,k)],[X-.5,2.1,5]);return{sx:X}});sfx('creak',d-.45);sfx('boom',d+.24);silence(d-.4,L(11))}
// 10 whose door is this?
{const q=W_(10,'andre'),w=W_(10,'who'),bb=W_(10,'bomb'),dr=W_(10,'door'),X=xa+8;
shot(L(10),w-.1,(t,k)=>{vanBack(X,1.5,1.95);put(D,{x:X+.05,y:1.02,z:2.6,s:.72});act(C1,{x:X-.9,z:7.2,r:t>q-.1?mix(2.5,.75,io(seg(t,q-.15,q+.1))):2.5,lean:t>q?0:.15,hy:t<q-.15?Math.sin((t-L(10))*4.5)*.45:0,la:0,ra:t<q?0:1.2,brow:.9,hx:.05,...say(t,q,w)});act(A,{x:X+1.05,z:7.2,r:-.5,brow:-1,wide:.5,sweat:1,px:Math.sin(t*9),big:1.4,sq:1-.06*k});cam([X+.08,2.7,mix(14,13.6,k)],[X+.08,2.3,6]);return{sx:X}});
shot(w-.1,L(11),(t,k)=>{const zz=out(seg(t,bb-.1,bb+.15));vanBack(X,1.5,1.95);put(D,{x:X+.05,y:1.02+hop(t,bb,.25,.12),z:mix(3.2,4.4,zz),s:.8});put(GL,{x:X,y:2.1,z:2.75});act(C1,{x:X-1.45,z:5.2,r:.7,la:1.5+hop(t,dr,.3,.3),lz:-.5,brow:.9,...say(t,w,E(10)),vis:true});act(A,{x:X+1.45,z:5.2,r:-.55,wide:1.7,talk:.05,brow:-.8,hz:.1,sweat:1,big:1.4,ra:0,la:0});cam([X+shake(t,bb,.14,.5)+shake(t,dr,.14,.5),2.7,mix(15,mix(14.4,13.9,k),zz)],[X,2.3,3]);ui(()=>pow(t,bb,...scr(X,2.5,3.6),1.3));return{sx:X}});sfx('sting',bb-.05,1.2);sfx('knock',dr,.9,{n:2})}
const GL=P.grp();{const l=new T.PointLight(0xffe9b0,5,7,1.3);l.position.set(0,1.2,2.6);GL.add(l)}
// 11 far, far away
{const s=W_(11,'thomas');shot(L(11),L(12),(t,k)=>{const z=io(seg(t,L(11),s+.2));HOME.Thomas.door.visible=false;HOME.Thomas.lamp.visible=true;const j=Math.sin(t*46)*.035;act(TH,{x:1.3+j,z:.35,y:.1,r:-.05,la:1.5,ra:1.5,lz:-.45,rz:-.45,brow:-1,wide:.7+.3*Math.abs(Math.sin(t*32)),talk:.15+.25*Math.abs(Math.sin(t*38)),hz:j,hx:.05,blink:t>E(11)+.5&&t<E(11)+.62});put(BKT,{x:1.3+j,y:.08,z:.35});put(TL,{x:1.2,y:2.6,z:3});put(MISS,{x:2.66,y:1.72,z:.06,rz:-.06+Math.sin(t*5)*.03});
 for(let i=0;i<26;i++){const q=(t*(.35+rnd(i)*.3)+rnd(i+5))%1;put(SN[i],{x:-3+rnd(i+2)*8+Math.sin(t+i)*.6-q*2,y:6.5*(1-q),z:1.4+rnd(i+9)*4,s:1})}
 cam([mix(4.5,1.72,z),mix(5,2.3,z),mix(24,8.6,z)-.5*seg(t,s,L(12))],[mix(1.25,1.68,z),mix(2.6,2.25,z),0]);ui(()=>bubble(t,E(11)+.1,L(12),'brrrr…',head(TH),{dx:-190,dy:70,z:54}));return night({sx:1})});sfx('whoosh',L(11),.6,{d:1.6});sfx('cricket',L(11)+1.2,1.2);sfx('tick',s,.5,{n:3});sfx('sad',E(11)+.15,.45)}
const TL=P.grp();TL.add(new T.PointLight(0xffd9a0,7,7,1.3));const MISS=P.text(['MISSING:','DOOR'],1.05,.78,{bg:'#fff6d8',c:'#c62828'});
const BKT=P.grp();bx(BKT,1.3,1.75,.82,0x7aa7d9,0,.95);for(let i=0;i<4;i++)bx(BKT,1.32,.13,.84,0xf4f0e4,0,.3+i*.42);const SN=[];for(let i=0;i<26;i++)SN.push(P.box(.1,.1,.1,0xffffff));

// 12 the real theft: Andre tiptoes off with Murray over his head, Aston turns round to an empty lawn
{const r=W_(12,'theft'),j=W_(12,'jamal'),m0=W_(12,'murray');
shot(L(12),j-.1,(t,k)=>{put(BB,{x:0,y:.4,z:0});act(C1,{x:-.95,y:.4,z:4.6,r:.45,ra:2.2+Math.sin(t*9)*.15,rz:-.2,la:.3,brow:.9,talk:during(t,L(12),j),wide:1.1,hy:-.35});put(MUGQ,{x:.85,y:1.9,z:3.1,rz:Math.sin(t*3)*.03,s:1+.06*hop(t,r,.3,1)});cam([shake(t,r,.12,.35),3.15,mix(13.2,12.6,k)],[0,2.75,3.6]);ui(()=>pow(t,r,...scr(.85,3,3.3),1.1));return{sx:0}});
shot(j-.1,L(13),(t,k,v)=>{const X=xs-1.2,fl=out(seg(t,j-.08,j+.22)),run=seg(t,m0+.35,L(13)+.2);const ax=mix(X,X+3.6,run*run),st=t*17;
 act(A,{x:ax,z:4.9,r:mix(.1,1.25,seg(t,m0+.2,m0+.45)),walk:run>0?st:null,la:3.05,ra:3.05,lz:.05,rz:.05,wide:1.7,talk:.15,y:run>0?Math.abs(Math.sin(st))*.1:hop(t,j,.3,.25),brow:-.4});
 const by=2.95+(run>0?Math.abs(Math.sin(st))*.1:hop(t,j,.3,.25));act(M,{x:ax,z:4.9,y:by+mix(2.6,0,fl),sit:0,r:mix(0,.7,run),wide:1.6,talk:.2+.4*mouth(t),la:2.5,ra:2.5,lz:.55,rz:.55,hz:Math.sin(t*8)*.08,brow:-.7});
 act(B,{x:X-1.45,z:3.1,r:run>.15?.7:2.4,brow:-1,wide:run>.15?1.7:1,talk:run>.15?1:0,la:run>.15?2.5:0,ra:run>.15?2.5:0,lz:.3,rz:.3});
 cam([X+.35+run*.8+shake(t,j+.1,.16,.4),3.3,mix(17.6,16.8,k)],[X+.35+run*.8,3.2,4.4]);ui(()=>{pow(t,j+.1,...scr(ax,5.2,5),1.5);bubble(t,m0+.5,L(13),'OI!!',head(B),{dx:-60,dy:50,z:52})});return{sx:X}});
sfx('scratch',L(12)-.05,.8);sfx('stamp',r,1);sfx('tada',j,.9);sfx('thud',j+.1,.8);sfx('steps',m0+.4,1,{n:9,gap:.13});silence(L(12)-.1,j-.05)}
const BB=P.grp();bx(BB,9,7.4,.12,0xb98a5a,0,2.9,2.6);bx(BB,9.4,.3,.3,0x7a5236,0,6.6,2.6);for(let i=0;i<7;i++)bx(BB,.75,.95,.03,[0xf4e3b5,0xffffff,0xf7c6c6][i%3],-3+i*1.0+(i>2&&i<5?0:0),5.1+(i%2)*.5,2.68).rotation.z=(rnd(i)-.5)*.3;for(let i=0;i<6;i++)bx(BB,1.1,.04,.03,0xd62828,-2.5+i*.95,4.7+(i%2)*.25,2.72).rotation.z=(i%2?-1:1)*.4;bx(BB,9,1,3,0x9a6b45,0,-.45,4).castShadow=false;
const MUGQ=P.text(['STOLEN:','~DOOR','???'],2,2.1,{bg:'#ffffff',edge:'#d62828'});
// 13 what he has been doing since
{const y1=W_(13,'average'),tn=W_(13,'twenty'),e8=W_(13,'eight'),as=W_(13,'assists');
const hit=[[tn,'29','POINTS'],[e8,'8','ASSISTS']];
shot(L(13),y1-.05,(t,k)=>{const X=xs-1,d=t*7;act(M,{x:X+.75,z:4.7,r:-.2+.25*Math.sin(d/2),la:1.3+Math.sin(d)*1.1,ra:1.3-Math.sin(d)*1.1,lz:.35,rz:.35,y:Math.abs(Math.sin(d/2))*.3,wide:1.6,talk:.3});act(B,{x:X-1.15,z:3.6,r:.6,la:2.6,ra:2.6,lz:-.3,rz:-.3,tears:1,big:1.3,wide:1.5,talk:.5+.4*Math.sin(t*20),brow:-1});cam([X,2.7,mix(12.2,11.4,k)],[X-.05,2.35,4]);return{sx:X}});
shot(y1-.05,L(14),(t,k)=>{const X=xa,sh=[tn-.1,e8-.1];hoop.visible=true;put(HP,{x:X-1.75,z:3.4});
 const u=hop(t,tn-.3,.7,1.1),up=u>.05,ps=t>e8-.45&&t<e8+.25;act(M,{x:X+.55,z:4.3,y:u,r:ps?-.8:-.35,la:up?2.9:ps?1.55:.9,ra:up?2.9:ps?1.55:.9+Math.abs(Math.sin(t*9))*.5,lz:-.1,rz:-.1,wide:1.6,talk:.2,brow:up?.5:-.3});
 const inn=back(seg(t,tn+.6,tn+.85)),ds=e8+.22,dk=hop(t,ds,.5,.45);act(A,{x:X-1.7-2.2*(1-inn),z:4.5,r:mix(.45,0,seg(t,as+.1,as+.3)),y:dk,la:t<ds?1.5:2.8,ra:t<ds?1.5:2.8,lz:.12,rz:.12,wide:1.6,talk:t>ds?.7:.2,brow:-.7,vis:inn>.01});
 {const p=seg(t,e8-.1,ds),z=seg(t,ds,ds+.25),g=t-ds-.25;if(t>e8-.45&&g<.4)put(BL2,g>0?{x:X-1.75,y:3.35-g*5,z:3.75}:z>0?{x:X-1.7,y:mix(2.1,3.4,z)+.5*Math.sin(z*Math.PI),z:mix(5.2,3.75,z)}:{x:mix(X+.4,X-1.7,p),y:2.1+.25*Math.sin(p*Math.PI),z:5.2});if(g>0&&g<.5)burst(t,ds+.25,X-1.75,3.4,3.8,{c:0x7be07b,n:10,s:.6,d:.5})}
 for(const[a]of[hit[0]]){const q=(t-a)/.55;if(q>-.5&&q<1.6){const z=cl(q);put(BL2,q<0?{x:X+.5,y:3.2+u,z:4.8}:{x:mix(X+.5,X-1.75,z),y:q<1?mix(4.3,3.35,z)+Math.sin(z*Math.PI)*1.1:3.35-(q-1)*4.5,z:mix(4.8,3.75,z)});if(q>1&&q<1.6)burst(t,a+.55,X-1.75,3.4,3.8,{c:0xffc928,n:10,s:.6,d:.5})}}
 cam([X-.3+shake(t,tn+.45,.12,.3)+shake(t,e8+.47,.12,.3),2.9,mix(14.4,13.6,k)],[X-.3,2.75,3.8]);
 ui(()=>{hit.forEach(([a,n,l],i)=>{if(t<a)return;const x=i?W*.74:W*.27,q=back(seg(t,a,a+.18));words('*'+n,x,250,150,q,i?'#7be07b':'#ffcf1f');words(l,x,312,44,q)});if(t>as)words('in *4 games',W/2,985,84,back(seg(t,as,as+.18)))});return{sx:X}});
sfx('cheer',y1,.35,{d:3});sfx('aww',L(13)+.2,.8);for(const[a]of hit){sfx('whoosh',a-.05,.5);sfx('ding',a+.5,1)}sfx('boing',L(13)+.5,.5)}
const HP=P.grp();bx(HP,.18,3.6,.18,0x4a5058,0,1.8,-.4);bx(HP,1.7,1.15,.1,0xffffff,0,3.95,-.2);bx(HP,.6,.45,.12,0xe4572e,0,3.75,-.18);bx(HP,.46,.33,.14,0xffffff,0,3.75,-.17);{const r=new T.Mesh(new T.TorusGeometry(.4,.045,6,16),m(0xe4572e));r.rotation.x=Math.PI/2;r.position.set(0,3.35,.35);HP.add(r)}const BL2=reg(mkball());
// 14 FNNNNNN: Andre swoons again, Aston outside looking in
shot(L(14),L(99)+1,(t,k)=>{const X=xa,a=L(14);put(SPOT,{x:X,z:3.2});act(M,{x:X+.55,z:3.9,y:.55+Math.abs(Math.sin((t-a)*6))*.12,r:-.25+Math.sin(t*2.4)*.2,wide:1.5,talk:.1,brow:-.4,la:.3,ra:2.5,lz:.5,rz:-.15,hz:Math.sin(t*3)*.08});const f=out(seg(t,E(14)+.15,E(14)+.6));
 act(A,{x:X-1.35-.55*f,z:4.7+.9*f,r:.45*(1-f),la:mix(2.1,2.9,f),ra:mix(2.1,2.9,f),lz:mix(-.35,.5,f),rz:mix(-.35,.5,f),hx:-.25,talk:.5+.7*mouth(t),wide:.75,brow:-1,hz:Math.sin(t*26)*.07*(1-f),fall:mix(0,-1.5,f*f),y:mix(0,.45,f*f),sweat:f<.3});
 HEART.forEach((h,i)=>{const q=((t-a)*.9+i*.23)%1.6;put(h,{x:X-1.9+rnd(i)*3.8+Math.sin(t*4+i)*.15,y:2.6+q*2,z:3.4-rnd(i+3)*1.2,s:(.6+rnd(i+5)*.6)*Math.min(1,q*5)*(1-seg(q,1.2,1.6)),rz:Math.sin(t*5+i)*.3})});
 cam([X-.35+shake(t,a,.12,.9)+shake(t,E(14)+.6,.15,.35),2.8,mix(13.4,13,k)],[X-.38,2.45,4]);return night({sx:X})});
sfx('boing',L(14),.5);sfx('thud',E(14)+.6,1);sfx('sparkle',L(14)+.1);hush(L(14),L(99));
