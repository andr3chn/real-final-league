// leave no trace between frames: undo hand-made tweaks to eyes and legs before every frame
const sc=(a,b,f)=>shot(a,b,(t,k,v)=>{J.ey.forEach(e=>{e.scale.x=1;e.p.scale.setScalar(1)});HE.ll.rotation.z=HE.rl.rotation.z=0;for(const g of[FS,HE])g.ll.visible=g.rl.visible=true;return f(t,k,v)});
const J=manager('James'),DA=manager('Darin'),FZ=player('franz'),FS=player('franz'),SE=player('sengun'),HE=player('herro');
const X=HOME.James.position.x,TX=X-.75,TZ=4.6,PINK=0xff9ac8;
// big fluffy bunny slippers: on Franz while he lives there, on Herro afterwards
const slip=(p,y=0)=>{bx(p,.52,.34,.86,PINK,0,y+.17,.12);bx(p,.42,.2,.4,0xffc4e0,0,y+.38,.28);for(const s of[-1,1]){bx(p,.12,.4,.1,PINK,s*.12,y+.62,.22).rotation.z=-s*.2;bx(p,.07,.08,.03,0x15161a,s*.12,y+.3,.56)}bx(p,.09,.07,.05,0xe4335a,0,y+.2,.565)};
for(const g of[FS,HE])for(const l of[g.ll,g.rl])slip(l,-.88);
const PAIR=P.grp();for(const s of[-1,1])slip(G(PAIR,s*.34),0);
const TREE=P.sapling(),CASE=P.suitcase(0x3d7ea6,5),CASE2=P.suitcase(0x9c4a3c,2);
const SIGN=P.text(['GUEST HOUSE'],4.3,.98,{bg:'#fff3d0',c:'#b3261e',edge:'#f4a261'});
const LIT=P.grp();bx(LIT,1.8,1.3,.05,glow(0xffd071));bx(LIT,.1,1.3,.08,0xffffff,0,0,.03);bx(LIT,1.8,.1,.08,0xffffff,0,0,.03);
const SHADE=P.grp();{const k=glow(0x8a5a30);bx(SHADE,.42,.4,.02,k,0,.1);bx(SHADE,.5,.12,.02,k,0,.3);bx(SHADE,.62,.35,.02,k,0,-.28)}
const yard=(t,o={})=>{put(SIGN,{x:X,y:3.68,z:.72});if(o.tree!==0)put(TREE,{x:TX,z:TZ,rz:Math.sin(t*2)*.03,...o.tree});if(o.lit)put(LIT,{x:X-2.1,y:2,z:.16})};
const HEART=[];for(let i=0;i<9;i++){const g=P.grp();bx(g,.18,.14,.1,0xff4f7b,-.13,.33);bx(g,.18,.14,.1,0xff4f7b,.13,.33);bx(g,.52,.14,.1,0xff4f7b,0,.2);bx(g,.32,.1,.1,0xff4f7b,0,.09);bx(g,.13,.09,.1,0xff4f7b,0,0);HEART.push(g)}
const hearts=(t,a,x,y,z,w=2.6)=>{if(t<a)return;HEART.forEach((h,i)=>{const q=((t-a)*.8+i*.23)%1.6;if((t-a)*.8+i*.23<.23*i+.02)return;put(h,{x:x+(rnd(i)-.5)*w,y:y+q*1.7,z:z-rnd(i+3)*.8,s:(.5+rnd(i+5)*.6)*Math.min(1,q*5)*(1-seg(q,1.1,1.6))+.001,rz:Math.sin(t*5+i)*.3})})};
const KEY=P.grp();{const c=0xffc928;const r=new T.Mesh(new T.TorusGeometry(.34,.11,8,18),m(c));r.position.y=1.35;r.castShadow=true;KEY.add(r);bx(KEY,.17,1.05,.17,c,0,.5);bx(KEY,.34,.15,.15,c,.22,.08);bx(KEY,.26,.15,.15,c,.2,.36)}
const CAN=P.grp();bx(CAN,.6,.55,.5,0x2fa7a0,0,.28);bx(CAN,.12,.5,.12,0x2fa7a0,-.45,.38).rotation.z=.8;bx(CAN,.26,.22,.26,0xffd23f,-.68,.6).rotation.z=.8;bx(CAN,.08,.5,.1,0x1f7a75,.45,.33);bx(CAN,.2,.08,.1,0x1f7a75,.36,.56);
const DROP=[];for(let i=0;i<14;i++)DROP.push(P.box(.07,.13,.07,0x6cc8f5));
const pour=(t,x,y,z,h,n=14)=>{for(let i=0;i<n;i++){const q=(t*1.9+i/n)%1;put(DROP[i],{x:x-q*.35+(rnd(i)-.5)*.3,y:y-h*q*q,z:z+(rnd(i+4)-.5)*.3})}};
// the picture: James and Franz, best friends
const PIC=P.grp();{const g=PIC;bx(g,2.1,1.7,.1,0xffc928,0,.85);bx(g,1.8,1.4,.04,glow(0x8fd3f4),0,.85,.05);bx(g,1.8,.35,.04,0x7cc257,0,.32,.06);
 for(const[s,sk]of[[-1,skin.a],[1,0xf0c3a3]]){const x=s*.4;bx(g,.62,.5,.05,s<0?0xd13b3b:0x0b6cc2,x,.42,.08);bx(g,.6,.56,.06,sk,x,.92,.1);for(const e of[-1,1])bx(g,.09,.13,.02,0x15161a,x+e*.13,.98,.14);bx(g,.26,.09,.02,0x6b1f22,x,.76,.14);if(s<0){bx(g,.66,.18,.08,0xd13b3b,x,1.22,.1);bx(g,.5,.06,.12,0xa82a2a,x,1.13,.14)}else{bx(g,.7,.22,.08,0x6a4a30,x,1.22,.1);bx(g,.12,.4,.06,0x6a4a30,x+.33,1.02,.1);bx(g,.26,.06,.03,0x7a5638,x,.83,.145)}}
 bx(g,.13,.13,.03,0xff4f7b,-.06,1.38,.1);bx(g,.13,.13,.03,0xff4f7b,.06,1.38,.1);bx(g,.16,.12,.03,0xff4f7b,0,1.29,.1)}
// Franz's room
const R=room({wall:0xaaa59c,side:0xa09a90,floor:0xb98a5a,window:0,door:2.05,dc:0xf4a261,h:9,rug:0x7d8f9a}),RX=R.x,BX=RX-1.25,BED=P.bed(0x3d9be9),QU=P.box(2.04,.55,2.1,0x3d9be9),QS=P.box(2.06,.14,.36,0xffffff);
bx(BED,2.02,.38,.1,0x3d9be9,0,.66,1.68);const NC=8,CW=.92,PH=8.96,COL=[];for(let i=0;i<NC;i++)COL.push(P.box(CW+.01,PH,.02,0xffd45e));const SIDE=[P.box(1.4,PH,.02,0xffd45e),P.box(1.4,PH,.02,0xffd45e)];
const paint=k=>{for(let i=0;i<NC;i++){const f=cl(k*NC-i);if(f>0)put(COL[i],{x:RX+(i-3.5)*CW,y:i%2?0:PH*(1-f),z:-3.44,s:[1,f,1]})}if(k>0)put(SIDE[0],{x:RX-4.35,z:-3.44});if(k>=1)put(SIDE[1],{x:RX+4.35,z:-3.44})};
const den=(k=1,pic=1)=>{put(R,{x:RX});R.pivot.rotation.y=0;put(BED,{x:BX,z:-1.5});paint(k);if(pic)put(PIC,{x:BX,y:2.95,z:-3.36})};
const kneel=(g,p)=>{act(g,{sit:1,...p,y:.2});g.ll.rotation.x=g.rl.rotation.x=1.45;return g};
const inBed=(g,p={})=>{const th=.42;act(g,{sit:1,...p,x:BX+(p.x||0),y:0,z:-1.55});g.position.y=.2+(p.y||0);g.rotation.x=-th;g.ll.rotation.x=g.rl.rotation.x=-1.5+th;g.ll.visible=g.rl.visible=false;put(QU,{x:BX,y:.78+(p.y||0)*.5,z:-.72});put(QS,{x:BX,y:1.2+(p.y||0)*.5,z:-1.6});return g};
const HAM=P.grp();bx(HAM,.12,.8,.12,0xb98a5a,0,.2);bx(HAM,.5,.24,.24,0x5a646d,0,.65);
const ROL=P.grp();bx(ROL,CW,.5,.5,0xfff6dc);bx(ROL,CW+.1,.1,.1,0xb9c2c8);const POLE=P.grp();bx(POLE,.09,.09,1,0xe4572e,0,0,.5);
const pole=(a,b)=>{put(POLE,{x:a[0],y:a[1],z:a[2],s:[1,1,Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])]});POLE.lookAt(...b)};
const BUCK=P.grp();bx(BUCK,.8,.7,.8,0xd6dade,0,.35);bx(BUCK,.7,.06,.7,0xffd45e,0,.72);bx(BUCK,.2,.4,.04,0xffd45e,.1,.5,.41);
const OPEN=P.grp();bx(OPEN,1.2,.34,.8,0x3d7ea6,0,.17);bx(OPEN,1.04,.06,.66,0x2b2f3a,0,.33);bx(OPEN,1.2,.8,.12,0x3d7ea6,0,.7,-.42);
const CL=[];for(let i=0;i<14;i++)CL.push(P.box(.42,.42,.1,[0xe4572e,0xffd23f,0x0b6cc2,0xffffff,0x57b85f,0xff9ac8][i%6]));
const CLIP=P.grp();bx(CLIP,.8,1.05,.07,0x8a5a3a,0,.52);bx(CLIP,.68,.86,.03,0xffffff,0,.48,.045);bx(CLIP,.3,.12,.08,0xb9c2c8,0,1.02,.05);for(let i=0;i<4;i++)bx(CLIP,.48,.05,.02,0x5a646d,0,.75-i*.17,.065);
const CLOCK=P.clock();for(let i=0;i<12;i++){const a=i/12*TAU;bx(CLOCK,.05,.13,.02,0x15161a,Math.sin(a)*.5,Math.cos(a)*.5,.055).rotation.z=-a}
const PHONE=P.phone(),PL=P.grp();{const l=new T.PointLight(0xa8e0ff,5,6,1.3);PL.add(l)}
const WARM=P.grp();{const l=new T.PointLight(0xffd49a,12,9,1.2);WARM.add(l)}
const MOON=P.grp();{const l=new T.PointLight(0xcfe0ff,14,9,1.3);MOON.add(l)}
const CLOUD=P.grp();bx(CLOUD,1.5,.42,.8,0x8f9bb0);bx(CLOUD,.9,.4,.7,0x9fabc0,.1,.35);
// window frame we look through
const FRAME=P.grp();{const w=1.95,h=3.4,c=0x5b4a86,q=0xffffff;for(const s of[-1,1]){bx(FRAME,3,9,.1,c,s*(w/2+1.5),0);bx(FRAME,.14,h,.16,q,s*w/2,0,.02)}for(const s of[-1,1]){bx(FRAME,9,4,.1,c,0,s*(h/2+2));bx(FRAME,w+.2,.14,.16,q,0,s*h/2,.02)}bx(FRAME,w,.07,.1,q,0,-1.05)}
// giant phone, floating against the sky
const BX2=150,BY=30,BP=P.grp();bx(BP,3.2,5.7,.24,0x15161a);const scrn=f=>{const t=tex(600,1080,f),q=new T.Mesh(new T.PlaneGeometry(2.94,5.3),new T.MeshBasicMaterial({map:t}));q.position.z=.13;BP.add(q);return q};
const face=(c,x,y,s)=>{const b=(k,X,Y,w,h)=>{c.fillStyle=k;c.fillRect(x+X*s,y+Y*s,w*s,h*s)};b('#d13b3b',-.7,.55,1.4,.5);b('#f2c49b',-.5,-.45,1,1);b('#d13b3b',-.56,-.72,1.12,.34);b('#a82a2a',-.42,-.42,.84,.1);b('#fff',-.32,-.2,.24,.26);b('#fff',.08,-.2,.24,.26);b('#15161a',-.24,-.13,.11,.17);b('#15161a',.14,-.13,.11,.17);b('#6b1f22',-.2,.25,.4,.1)};
const txt=(c,s,x,y,z,k)=>{c.font=F(z);c.fillStyle=k;c.textAlign='center';c.fillText(s,x,y)};
const SA=scrn((c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff9ac8');g.addColorStop(1,'#7b4fa3');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.beginPath();c.roundRect(40,110,w-80,520,60);c.fill();c.fillStyle='#bfe6f5';c.beginPath();c.arc(w/2,300,150,0,TAU);c.fill();c.save();c.clip();face(c,w/2,310,170);c.restore();txt(c,'JAMES',w/2,580,120,'#15120f')});
const SB=scrn((c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#d13b3b';c.fillRect(0,0,w,150);txt(c,'GUEST: FRANZ',w/2,104,68,'#fff');c.fillStyle='#bfe6f5';c.fillRect(50,470,230,230);c.save();c.beginPath();c.rect(50,470,230,230);c.clip();face(c,165,585,136);c.restore();txt(c,'James',432,580,80,'#15120f');txt(c,'(host)',430,660,64,'#888');c.fillStyle='#e3dccd';for(const[y,q]of[[900,300],[960,220]])c.fillRect(w/2-q/2,y,q,30)});
const star=(c,z)=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i/10*TAU,r=i%2?.45:1;s[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}s.closePath();const g=P.grp(),q=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.25,bevelEnabled:false}),glow(c));g.add(q);if(z){const e=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false}),glow(0xc98a00));e.scale.set(1.14,1.14,1);e.position.z=-.02;g.add(e)}return g};
const GS=[0,1,2,3,4].map(()=>star(0xc9c9c9)),YS=star(0xffc61a,1),TH=[P.grp(),P.grp()];TH.forEach((g,i)=>{const s=i?1:-1;bx(g,.7,1.5,.7,glow(0xe0b08e));bx(g,.62,.5,.5,glow(0xf0c3a3),-s*.45,.45,.25)});
const bigPhone=(t,o)=>{put(BP,{x:BX2+(o.x||0),y:BY+(o.y||0),z:0,rz:o.rz||0});SA.visible=!o.b;SB.visible=!!o.b;TH.forEach((g,i)=>put(g,{x:BX2+(i?1.72:-1.72)+(o.x||0),y:BY-1.7+(o.y||0),z:.15}))};
const night=o=>({mood:'night',...o});
music({bpm:92,key:2,feel:'major'});TAIL=2.5;

// 0 the guest house
{const j=W_(0,'james'),s=W_(0,'guest');
sc(0,s-.5,(t,k)=>{const o=io(seg(t,.3,.75)),w=io(seg(t,j-.45,j+.35));HOME.James.pivot.rotation.y=1.75*o;act(J,{x:mix(X+1.3,X-.2,w),z:mix(-1.1,3.2,w),y:.05,r:-.3*(1-seg(t,j,j+.3)),walk:w>0&&w<1?t*13:null,la:w>=1?2.7:0,ra:w>=1?2.7:0,lz:.5,rz:.5,wide:1.6,talk:.25,brow:-.5,vis:t>.4,y:hop(t,j+.35,.35,.35)});cam([X+mix(.4,-.1,k),2.9,mix(15,12.6,k)],[X+mix(.3,-.1,k),2.6,1]);return{sx:X}});
sc(s-.5,L(1),(t,k)=>{const f=seg(t,s-.22,s+.02),wb=Math.sin((t-s)*22)*.06*(1-seg(t,s,s+.8))*(t>s);yard(t,{tree:0});put(SIGN,{x:X,y:3.68+5*(1-f*f),z:.72,rz:wb});if(t>s)burst(t,s,X,3.7,1.3,{c:0xffe066,n:18,s:.9,u:.5});act(J,{x:X-.1,z:3,la:2.8,ra:2.8,lz:.5,rz:.5,hx:-.1,wide:1.7,talk:.35,brow:-.6,y:hop(t,s,.4,.5)+hop(t,s+.55,.35,.3),r:Math.sin(t*6)*.12});cam([X+shake(t,s,.18,.45),3,mix(12.9,12,k)],[X,3,1]);ui(()=>pow(t,s,...scr(X,4.2,1),1.2));return{sx:X}});
sfx('creak',.3,.6);sfx('pop',j);sfx('slam',s,1);sfx('sparkle',s+.25,.7)}

// 1 Darin drops Franz, leaves with Sengun
{const d=W_(1,'drop'),f=W_(1,'franz'),dr=W_(1,'drive'),sg=W_(1,'sengun');
const TRK=t=>X+1.0+9*(1-out(seg(t,L(1)-.25,d)));
sc(L(1),dr-.1,(t,k)=>{yard(t,{tree:0});const tx=TRK(t),br=hop(t,d-.05,.3,.05);drive(truck,tx,{rz:br});
 act(DA,{sit:1,x:tx-1.25,y:1.75,z:9.7,r:-.5,wide:1.4,la:t>f?2.4+Math.sin(t*12)*.3:1.2,ra:1.2});
 const q=seg(t,d+.02,f),air=q>0&&q<1;act(FZ,{x:mix(tx+1.5,X+.2,q),y:.98*(1-q)+Math.sin(q*Math.PI)*2.1,z:mix(9.6,13.2,q),r:0,la:air?2.7:t>f?2.4:.6,ra:air?2.7:t>f?2.6+Math.sin(t*11)*.3:.6,lz:.4,rz:.4,wide:1.5,talk:air?1:.25,brow:-.8,sq:1-.28*hop(t,f,.25,1),hz:t>f?.08:0});
 const q2=seg(t,d+.2,f+.28);put(CASE,{x:mix(tx+2.6,X-1.05,q2),y:(1-q2)+Math.sin(q2*Math.PI)*2.4,z:mix(9.6,13.3,q2),rz:q2*TAU});if(t>f)burst(t,f,X+.2,.1,13.3,{c:0xcfc3b0,n:12,s:.7,d:.5});
 act(SE,{x:X-2,z:5,la:.2,ra:2.4,rz:.3,wide:1.3});
 const z=io(seg(t,d,f+.1));cam([X+mix(.7,-.1,z)+shake(t,f,.12),2.9,mix(24.5,21.4,z)-.5*k],[X+mix(.7,-.1,z),2.35,11]);return{sx:X}});
sc(dr-.1,L(2),(t,k)=>{yard(t,{tree:0});const go=seg(t,dr+.55,L(2)),tx=X+1-15*go*go*1.3,q=seg(t,dr-.05,dr+.42),l=dr+.42;drive(truck,tx,{y:Math.sin(t*36)*.03*(go>0),rz:-.05*hop(t,l,.25,1)});
 act(DA,{sit:1,x:tx-1.25,y:1.75,z:9.7,r:-.35,wide:1.7,talk:.5,la:1.3,ra:1.3+hop(t,sg,.5,1.4),brow:-.4});
 act(SE,{x:mix(X-.6,tx+1.4,q),y:.98*q+Math.sin(q*Math.PI)*1.8,z:mix(6.6,9.75,q),r:.1,la:2.6+Math.sin(t*13)*.25*(q==1),ra:q<1?2.6:2.6+Math.cos(t*13)*.25,lz:.35,rz:.35,wide:1.6,talk:.5,brow:-.5,sq:1-.25*hop(t,l,.25,1),hz:Math.sin(t*8)*.08});
 if(go>.02)burst(t,dr+.6,X+4,.2,9.8,{c:0xcfc3b0,n:18,s:1,d:.8});
 const fx=mix(X+.6,tx+.25,q);cam([fx+shake(t,l,.12),3.1,mix(22.4,21.2,k)],[fx,2.55,9.6]);return{sx:fx}});
sfx('engine',L(1),.6,{d:.6});sfx('screech',d-.3,.5);sfx('boing',d+.05,.8);sfx('thud',f,1);sfx('bonk',f+.28,.6);sfx('thud',dr+.42,.8);sfx('engine',dr+.55,.7,{d:1.4})}

// 2 welcome, bredda
{const f=W_(2,'franz'),b=W_(2,'bredda'),h=W_(2,'home'),mk=W_(2,'mek');
sc(L(2),b-.35,(t,k)=>{yard(t,{tree:0});const r=seg(t,f,b-.3);act(J,{x:X-1.05+.35*r,z:4.4,r:.55,la:2.1,ra:2.1,lz:.75,rz:.75,brow:-.8,...say(t,f,E(2)),wide:1.6,y:hop(t,f,.35,.4)});act(FZ,{x:mix(X+1.6,X+.95,r),z:4.7,r:-.55,la:t>f+.2?1.9:.1,ra:t>f+.2?1.9:.3,lz:.4,rz:.4,walk:r>0?t*11:null,wide:1.5,brow:-1,talk:.3});put(CASE,{x:X+2.2,z:3.6});cam([X+.25,2.8,mix(14,13,k)],[X+.25,2.4,4]);return{sx:X}});
sc(b-.35,mk-.1,(t,k)=>{yard(t,{tree:0});const w=Math.sin((t-b)*7)*.1*(t>b),up=back(seg(t,b-.12,b+.12));act(J,{x:X-.6,z:4.5,r:1.05,la:1.5,ra:1.5,lz:-.1,rz:-.1,lean:-.1*up,wide:1.7,...say(t,b-.4,mk),blink:t>b+.1,hz:-.08});act(FZ,{x:X+.62,z:4.4,y:.5*up,r:-.95,la:1.5,ra:1.5,lz:-.1,rz:-.1,wide:1.7,talk:.15,brow:-.8,blink:t>b+.25});FZ.ll.rotation.x=.5*up+w*3;FZ.rl.rotation.x=.5*up-w*3;hearts(t,b,X,2.6,4.2);cam([X+shake(t,b,.1),2.75,mix(11.6,10.8,k)],[X,2.45,4.4],w*.35);return{sx:X}});
sc(mk-.1,L(3),(t,k)=>{yard(t,{tree:0});const o=back(seg(t,mk,mk+.3));HOME.James.pivot.rotation.y=1.6*o;HOME.James.lamp.visible=true;const q=seg(t,h-.3,h),hit=t>h;act(J,{x:X-.45,z:3.4,r:.45,ra:mix(.2,1.9,o),rz:.75*o,la:hit?.4:2.4,lz:.2,...say(t,mk,E(2)),wide:1.6,brow:-.6});act(FZ,{x:X+1.0,z:4.4,r:-.05,la:t>h-.35?2.3:.4,ra:t>h-.35?1.9:.4,lz:-.1,rz:.3,brow:-1,wide:1.5,talk:hit?.7:.2,tears:hit?1:0,big:.8,sq:1-.14*hop(t,h,.3,1),hx:.08});put(KEY,{x:X+1.8,y:mix(6.5,2.0,q*q),z:5.3,s:1.0,rz:hit?Math.sin((t-h)*5)*.1:(1-q)*.9});cam([X+.75+shake(t,h,.1),2.8,mix(13.9,13.2,k)],[X+.75,2.45,4]);ui(()=>pow(t,h,...scr(X+2,2.9,5.3),.9));return{sx:X}});
sfx('gasp',f-.15,.5);sfx('steps',f+.1,.6,{n:4,gap:.16});sfx('bam',b-.1,.6);sfx('aww',b+.2,.5);sfx('creak',mk,.6);sfx('ding',h,1);sfx('sparkle',h+.2,.7)}

// 3 settles in
{const un=W_(3,'unpack'),hg=W_(3,'hang'),pc=W_(3,'picture'),pa=W_(3,'paint'),wl=W_(3,'wall'),ev=W_(3,'even'),pl=W_(3,'plant'),tr=W_(3,'tree'),hh=W_(3,'him'),c1=hh+.02,c2=pa-.62,c3=ev-.45;
sc(L(3),c1,(t,k,v)=>{den(0,0);const e=t>c1-.5;put(OPEN,{x:BX+.1,y:.84,z:.0});act(FZ,{x:RX+.55,z:.3,r:e?-.05:-.75,la:e?2.65:1.5+Math.sin(t*22)*1.2,ra:e?2.65:1.5-Math.sin(t*22)*1.2,lz:e?-.05:.1,rz:e?-.05:.1,wide:1.6,talk:.35,brow:-.6,y:hop(t,c1-.5,.35,.25)});if(e)put(PAIR,{x:RX+.55,y:3.3+hop(t,c1-.5,.35,.3),z:.75,s:1.05,rx:.15});
 CL.forEach((o,i)=>{const q=(t-L(3))*1.5-i*.1;if(q<=0||q>1.25)return;put(o,{x:BX+.1+(rnd(i)-.42)*4.2*q,y:1.3+q*(5+rnd(i+3)*2.5)-q*q*5.6,z:.2+q*2.4*rnd(i+6),rx:q*7,rz:q*6*(rnd(i)-.5)})});cam([RX-.25,2.8,mix(10.4,9.8,k)],[RX-.25,2.4,0]);return{sx:RX}});
sc(c1,c2,(t,k)=>{den(0,0);const hung=t>=pc-.02,hits=[hh+.28,hh+.56,hh+.84],sw=hits.reduce((a,h)=>a+hop(t,h-.16,.24,1),0);
 const q=io(seg(t,hh+.98,pc-.02)),wob=hung?.16*Math.cos((t-pc)*13)*(1-seg(t,pc,pc+.6)):0;put(PIC,hung?{x:BX,y:2.95,z:-3.36,rz:wob}:{x:BX,y:mix(.86,2.95,q),z:mix(-1.0,-3.3,q),rx:-.25*(1-q)});
 act(FS,{x:RX+.45,z:-1.9,r:hung?-.12:-.9,ra:hung?2.7:q>0?2.2:1.9+sw*.9,la:hung?2.7:q>0?2.2:1.2,lz:hung?.4:-.1,rz:hung?.4:-.2,wide:1.6,talk:hung?.4:.1,brow:-.5,hz:hung?.1:0,y:hop(t,pc+.05,.35,.35)});if(!hung&&q==0)hold(FS,HAM,'r',0,0,.1,[1.2,0,0]);
 cam([RX-.35+shake(t,pc,.08),3.1,mix(7.6,7,k)],[RX-.35,2.85,-3]);ui(()=>{hits.forEach(h=>pow(t,h,...scr(BX,3.8,-3.2),.5));pow(t,pc,...scr(BX,3.8,-3.2),.9)});return{sx:RX}});
sc(c2,c3,(t,k)=>{const p=seg(t,pa-.5,wl+.35),i=Math.min(NC-1,Math.floor(p*NC)),f=p*NC-i,ry=p>=1?2.6:cl((i%2?f:1-f)*PH,.4,5.2),rx=RX+(i-3.5)*CW,done=p>=1;den(p);
 const fx=cl(rx+1.3,RX-1.5,RX+1.4),jy=done?hop(t,wl+.4,.35,.4):0;act(FS,{x:fx,z:.9,y:jy,r:done?0:-.5+Math.sin(t*9)*.15,la:done?2.7:mix(1.1,2.7,ry/5),ra:done?2.7:mix(1.1,2.7,ry/5),lz:done?.4:.15,rz:done?.4:-.35,walk:done?null:t*12,wide:1.7,talk:.35,brow:-.6});
 if(!done){put(ROL,{x:rx,y:ry,z:-3.2});pole([fx-.55,mix(1.7,3.0,ry/5),1.1],[rx,ry,-3.05])}put(BUCK,{x:RX+1.9,z:1.6});for(let j=0;j<8;j++)if(p>.12*j)bx1(j,fx);
 cam([RX+shake(t,wl+.35,.06),3.1,mix(11.6,11,k)],[RX,2.75,-1]);return{sx:RX}});
sc(c3,tr-.12,(t,k)=>{yard(t,{tree:0});const q=io(seg(t,pl-.4,pl+.1)),pat=t>pl+.15;kneel(FS,{x:TX+1.0,z:TZ+.1,r:-.45,la:pat?1.0+Math.abs(Math.sin(t*12))*.35:1.4,ra:pat?1.0+Math.abs(Math.cos(t*12))*.35:1.4,lz:-.05,rz:-.35,lean:.12,hx:.15,wide:1.5,talk:.1,brow:-.5,px:-.7,py:-.7});put(TREE,{x:TX-.15,y:mix(1.5,0,q),z:TZ+.6,s:1.15,rz:(1-q)*.3});if(t>pl+.1)burst(t,pl+.1,TX-.15,.1,TZ+.7,{c:0x6b4a30,n:14,s:.5,d:.55,u:.7});cam([TX+.4,2.1,mix(11,10.2,k)],[TX+.4,.85,TZ]);return{sx:X,mood:'dawn'}});
sc(tr-.12,L(4),(t,k)=>{yard(t,{tree:0});const g=back(seg(t,tr+.1,tr+.45));kneel(FS,{x:TX+1.15,z:TZ-.1,r:-.45,la:1.2,lz:.15,ra:1.1,rz:-.35,lean:.1,hx:.1,hz:Math.sin(t*3)*.06,wide:1.6,brow:-.5,px:-.6,py:-.8,blink:t>tr+.5&&t<tr+.62});put(CAN,{x:TX+.28,y:1.36,z:TZ+.9,rz:.45,s:.75});pour(t,TX-.24,1.68,TZ+.9,.9);put(TREE,{x:TX-.55,z:TZ+.7,s:1.0+.2*g,rz:Math.sin(t*6)*.07});hearts(t,tr+.1,TX-.2,1.6,TZ+.5,1.3);cam([TX+.3,2.1,mix(11.9,11.3,k)],[TX+.3,.9,TZ]);return{sx:X,mood:'dawn'}});
sfx('zip',L(3)+.02,.8);sfx('whoosh',L(3)+.3,.5);for(const h of[.28,.56,.84])sfx('knock',hh+h,.6,{n:1});sfx('tada',pc+.05,.5);for(let i=0;i<6;i++)sfx('slide',pa+i*.33,.3);sfx('pop',wl+.4,.8);sfx('thud',pl+.1,.6);sfx('water',tr,.5);sfx('sparkle',tr+.2,.8)}
// paint freckles on the floor
const FL=[];for(let i=0;i<8;i++)FL.push(P.box(.18+rnd(i)*.2,.02,.16+rnd(i+2)*.2,0xffd45e));
function bx1(j){put(FL[j],{x:RX-2+rnd(j+3)*4,y:.05,z:-1+rnd(j+8)*3.4})}

// 4 four days later
{const a=W_(4,'four'),kn=W_(4,'knock'),k2=W_(4,'knock',1),y=W_(4,'yow'),ch=W_(4,'checkout'),el=W_(4,'eleven'),c1=kn-.3;
sc(L(4),c1,(t,k)=>{den();inBed(FS,{blink:1,wide:1.4,hx:.35,la:.9,ra:.9,lz:-.3,rz:-.3,y:Math.sin(t*3)*.02});cam([BX,3.2,mix(7.6,7,k)],[BX,2.6,-2]);const n=Math.min(3,Math.floor((t-L(4))/.33)),d=(t-L(4))-n*.33;ui(()=>words('*DAY '+(n+1),W/2,230,150,1+.25*(1-seg(d,0,.14))));return{sx:RX,mood:n<3&&d>.17?'night':'day'}});
sc(c1,y-.1,(t,k)=>{den();const w=[kn,k2].reduce((s,h)=>s+hop(t,h,.22,1),0),up=back(seg(t,k2+.15,k2+.45));R.pivot.rotation.y=.03*Math.sin(t*60)*w;inBed(FS,{y:.18*w,blink:t<kn+.1,brow:-1,wide:up>.3?1.6:.7,talk:up>.3?.5:.3,hx:.3,hy:up*.5,px:up*.9,ra:up*2.5+Math.sin(t*11)*.3*(up>.8),rz:.3,la:.6});cam([RX+.15+shake(t,kn,.12)+shake(t,k2,.12),2.9,mix(9.7,9.2,k)],[RX+.15,2.4,-2.6]);ui(()=>{pow(t,kn,...scr(RX+2,2.3,-3.2),.9);pow(t,k2,...scr(RX+2,2.3,-3.2),.9);bubble(t,k2+.45,y-.1,'BREDDA!',head(FS),{dx:-40,dy:40,z:44})});return{sx:RX}});
sc(y-.1,ch-.2,(t,k)=>{den();const o=out(seg(t,y-.1,y+.12));R.pivot.rotation.y=-1.9*o;put(VOID,{x:RX+2.05,z:-3.38});act(J,{x:RX+2.0,z:-2.75,r:-.1,la:1.35,ra:.3,lz:-.15,brow:.75,...say(t,y,ch),wide:.9,hx:.02,lean:.05,vis:o>.1});hold(J,CLIP,'l',-.12,-.05,-.62,[1.2,.1,0]);cam([RX+1.75+shake(t,y,.08),2.75,mix(3.7,2.9,k)],[RX+1.95,2.3,-3]);return{sx:RX}});
sc(ch-.2,L(5),(t,k)=>{den();const s=io(seg(t,ch-.1,el)),up=back(seg(t,ch-.15,ch+.1)),X0=RX+.6;act(J,{x:X0-.5,z:1.6,r:.12,ra:2.35*up,rz:.35,la:1.25,lz:-.1,brow:.85,...say(t,ch,E(4)),wide:1.0,hx:t>el+.4?.12:0,sq:1-.05*hop(t,el,.2,1)});hold(J,CLIP,'l',-.12,-.05,-.6,[1.1,.1,0]);put(CLOCK,{x:X0+.72,y:3.05-1.5*(1-up),z:2.25,s:1.12+.18*hop(t,el,.35,1),rz:Math.sin(t*50)*.07*(t>el&&t<el+.55)});CLOCK.hh.rotation.z=TAU/12+(1-s)*TAU*1/3;CLOCK.mh.rotation.z=(1-s)*TAU*4;cam([X0+shake(t,el,.12),2.8,mix(9.6,9,k)],[X0,2.45,1.6]);ui(()=>pow(t,el,...scr(X0+.72,3.05,2.3),1.1));return{sx:RX}});
for(let i=0;i<4;i++)sfx(i==3?'ding':'tick',L(4)+i*.33+.01,.6);sfx('knock',kn,1.2,{n:2});sfx('knock',k2,1.2,{n:1});sfx('creak',y-.2,.8);sfx('scratch',y-.05,.4);sfx('tick',ch,.7,{n:4});sfx('ring',el,.6);sfx('ding',el,1);silence(kn-.2,y)}
const VOID=P.box(1.56,3.35,.04,glow(0x2a2030));

// 5 but I just watered the tree
{const b=W_(5,'but'),w=W_(5,'water'),tr=W_(5,'tree'),ju=W_(5,'mi');
sc(L(5),ju-.1,(t,k)=>{den();act(FS,{x:RX,z:1.4,r:.1,la:1.25,ra:1.25,lz:-.3,rz:-.3,brow:-1,...say(t,b,E(5)),wide:1.0,hz:.12,hx:-.05,tears:1,sq:1+.02*Math.sin(t*24)});put(CAN,{x:RX+.05,y:1.02,z:2.75,s:.95,rz:.1+Math.sin(t*20)*.03});cam([RX+.1,2.75,mix(8.3,7.5,k)],[RX+.05,2.5,1.4]);return{sx:RX}});
sc(ju-.1,L(6),(t,k)=>{yard(t,{tree:0});HOME.James.pivot.rotation.y=1.7;const hug=back(seg(t,tr-.1,tr+.15));act(J,{x:X+1.35,z:2.0,r:-.35,la:1.2,ra:1.2,lz:-.5,rz:-.5,brow:.9,wide:.8,hx:.1});J.rl.rotation.x=-.35*Math.abs(Math.sin(t*10));
 kneel(FS,{x:TX+mix(1.0,.6,hug),z:TZ+.1,r:-.3,lean:.1,la:hug>.3?1.25:1.35,ra:hug>.3?1.25:1.1,lz:hug>.3?-.1:.1,rz:-.4,brow:-1,...say(t,b,E(5)),wide:1.3,tears:1,hz:.15*hug,hx:-.1,big:1.2});put(TREE,{x:TX-.25+.2*hug,z:TZ+1.15,s:1.2,rz:Math.sin(t*(t>tr?16:3))*.06});if(t<tr-.1){put(CAN,{x:TX+.42,y:1.3,z:TZ+1.3,rz:.5,s:.75});pour(t,TX-.1,1.62,TZ+1.3,.9,6)}else put(CAN,{x:TX-1.05,y:.0,z:TZ+1.2,rz:0});
 cam([TX+.75+shake(t,tr,.07),2.2,mix(12,11.1,k)],[TX+.75,1.05,TZ-.3]);return{sx:X}});
sfx('sniff',L(5)+.05,.7);sfx('water',w-.1,.4);sfx('aww',tr+.35,.5)}

// 6 LEF DI TREE
{const l=W_(6,'lef'),b=W_(6,'bom'),tr=W_(6,'tree'),c=tr-.08;
sc(L(6),c,(t,k)=>{yard(t,{tree:0});const m0=mouth(t),z=t<b?mix(5.9,5.4,seg(t,L(6),b)):mix(4.7,4.1,seg(t,b,c));act(J,{x:X-.4,z:3.2,brow:1.1,talk:.7+m0*1.1,wide:1.7,hx:-.05+.1*m0,hz:Math.sin(t*31)*.07,la:2.5,ra:2.5,lz:.55,rz:.55,sq:1+.04*Math.sin(t*40),sweat:1});J.ey.forEach(e=>e.scale.set(1.25,1.25,1));cam([X-.4+Math.sin(t*71)*.05*(1+m0),2.3+Math.sin(t*57)*.05*(1+m0),3.2+z*.86],[X-.4,2.1,3.2],Math.sin(t*37)*.035);J.ey.forEach(e=>e.p.scale.setScalar(.7));ui(()=>{pow(t,l,W/2,480,2);pow(t,b,W/2,480,2.4)});return{sx:X}});
sc(c,L(7),(t,k)=>{yard(t,{tree:{rz:.35*Math.sin((t-c)*14)*(1-seg(t,c,c+.9)),s:1.15}});const q=seg(t,tr-.06,tr+.62),A0=Math.sin(q*Math.PI);act(J,{x:X+1.1,z:2.6,r:-.2,brow:1,wide:1.5,...say(t,l,E(6)),ra:.3,la:1.5,lz:.3});J.rl.rotation.x=-1.4*(1-seg(t,tr+.3,tr+.55));
 act(FZ,{x:mix(X+.7,X-.05,q),y:A0*2.2,z:mix(4,9.4,q),la:2.8,ra:2.8,lz:.5,rz:.5,wide:1.4,talk:q<1?1.1:.6,brow:-1,sq:1-.35*hop(t,tr+.62,.3,1)});FZ.rotation.x=q<1?-q*TAU:0;if(q<1&&q>0){FZ.position.y+=.9}if(q>=1){act(FZ,{sit:1,x:X-.05,y:.2,z:9.4,la:.5,ra:.5,lz:.4,rz:.4,wide:.8,talk:.4,brow:-1,hz:.15*Math.sin(t*9)})}
 const q2=seg(t,tr+.15,tr+.85);put(CASE,{x:mix(X+1,X+1.35,q2),y:.5*(1-q2)+Math.sin(q2*Math.PI)*3,z:mix(3.6,9.4,q2),rz:-q2*TAU,vis:q2>0});if(t>tr+.62)burst(t,tr+.62,X,.1,9.6,{c:0xcfc3b0,n:16,s:.8});cam([X+.1+shake(t,c,.2,.35)+shake(t,tr+.62,.14),3,mix(18.2,17.4,k)],[X+.1,2.2,7]);return{sx:X}});
sfx('boom',l,.9);sfx('bam',b,.9);sfx('boing',tr+.05,.8);sfx('thud',tr+.62,1);sfx('bonk',tr+.85,.7);silence(l-.1,L(7))}

// 7 on the road, one last look
{const lk=W_(7,'look'),bk=W_(7,'back'),la=W_(7,'last'),c=W_(7,'him',1)-.15;
const rain=(t,x,y,z)=>{put(CLOUD,{x:x+Math.sin(t*2)*.06,y,z});for(let i=0;i<14;i++){const q=(t*1.3+rnd(i))%1;put(DROP[i],{x:x-.6+rnd(i+3)*1.2,y:y-.2-q*(y-.2),z:z-.3+rnd(i+6)*.9})}};
sc(L(7),c,(t,k)=>{yard(t,{lit:1});const x=mix(X+1.2,X+4.3,k),st=t*6;act(FZ,{x,z:11,r:.95,walk:st,lean:.12,hx:.3,wide:.55,brow:-.9,ra:.05,la:.05,py:-.8,tears:1});put(CASE,{x:x-.95,y:.2+Math.abs(Math.sin(st))*.08,z:11.3,rz:Math.sin(st)*.08,r:.5});rain(t,x+.05,4.05,11.1);put(MOON,{x:x+1.2,y:3,z:14.5});cam([x-.1,2.9,mix(21.6,21,k)],[x-.1,2.4,11]);return night({sx:x})});
sc(c,L(8),(t,k)=>{yard(t,{lit:1});const tn=io(seg(t,lk-.05,bk+.2)),x=X+.55,s=seg(t,la-.35,la+1);put(SHADE,{x:mix(X-2.75,X-1.5,s),y:2-.15+Math.abs(Math.sin(t*9))*.05,z:.2,vis:s>0&&s<1});act(FZ,{x,z:9.4,r:mix(1.05,-.6,tn),hy:-.25*tn,hx:.05,px:-.8*tn,wide:.6,brow:-1,talk:s>.3?.5:0,hz:.08,la:.05,ra:.05,tears:1});put(CASE,{x:x+.85,z:8.9,r:.3});put(MOON,{x:x-.6,y:3,z:12.8});cam([X-.3,2.8,mix(18.4,17.5,k)],[X-.3,2.45,6]);return night({sx:X})});
sfx('steps',L(7)+.1,.5,{n:6,gap:.45});sfx('sad',L(7)+.3,.5);sfx('sniff',bk+.3,.8);sfx('gasp',la+.2,.5)}

// 8 Herro in his bed, Herro in his slippers
{const h=W_(8,'tyler'),b=W_(8,'bed'),h2=W_(8,'tyler',1),s=W_(8,'slip'),c1=E(8)&&b+.42,c2=h2-.12;
sc(L(8),c1,(t,k)=>{den();const j=hop(t,b,.4,.3);put(WARM,{x:BX+.3,y:3.6,z:.8});inBed(HE,{y:j,la:2.75,ra:2.75,lz:-.42,rz:-.42,hx:.3,hz:Math.sin(t*4)*.07,wide:1.8,talk:t>b?.6:.12,blink:t<h+.35||(t>b+.1),brow:-.3});const z=mix(6.3,5.4,io(k));put(FRAME,{x:BX,y:2.62,z:z-4.2,s:.9});cam([BX,3.0,z],[BX,2.6,-2.2]);return{sx:RX,mood:'dawn'}});
sc(c1,c2,(t,k,v)=>{const x=X-2.1;act(FZ,{x,z:5.0,r:Math.PI,brow:-1,talk:seg(v,.05,.25)*1.3,wide:1.1,la:2.1,ra:2.1,lz:-.02,rz:-.02,tears:1,big:1.3,hz:.05});put(FRAME,{x,y:2.5,z:3.7,r:Math.PI,s:.8});put(WARM,{x,y:2.8,z:2.6});cam([x,2.7,mix(.9,1.2,k)],[x,2.36,5]);return night({sx:x})});
sc(c2,L(9),(t,k)=>{den();const f=t>s-.25,z=back(seg(t,s-.25,s+.02)),st=t*9;act(HE,{x:RX+.35,z:1.2,walk:f?null:st,y:f?Math.abs(Math.sin(t*9))*.12:0,r:Math.sin(t*4.5)*.25,la:f?0:2.2+Math.sin(st)*.5,ra:f?0:2.2-Math.sin(st)*.5,lz:.35,rz:.35,wide:1.8,talk:.3,hz:Math.sin(st)*.1,brow:-.4});if(f){HE.ll.rotation.z=Math.sin(t*9)*.18;HE.rl.rotation.z=Math.sin(t*9)*.18}put(WARM,{x:RX,y:3.2,z:4.5});
 cam([RX+.35+shake(t,s,.05),mix(2.7,1.5,z),mix(9.5,5.6,z)-.25*seg(t,s,L(9))],[RX+.35,mix(2.35,.28,z),1.4]);ui(()=>pow(t,s,...scr(RX+.35,.6,1.6),1));return{sx:RX,mood:'dawn'}});
sfx('yawn',h+.1,.4);sfx('boing',b,.6);sfx('gasp',c1,.7);sfx('steps',h2,.4,{n:5,gap:.3});sfx('boing',s,.5);sfx('pop',s+.5,.6)}

// 9 phone buzz. he misses me
const roadside=t=>{yard(t,{lit:0});put(CASE,{x:X+4.6,z:10.6,s:1.15})};const FX=X+4.6;
{const bz=W_(9,'buzz'),ja=W_(9,'james'),fr=W_(9,'franz'),sm=W_(9,'smile'),ms=W_(9,'him',1),mi=W_(9,'miss');
sc(L(9),ja-.3,(t,k)=>{roadside(t);const b=t>bz,up=io(seg(t,bz+.25,bz+.55)),z=b&&t<bz+.6?1:0;act(FZ,{sit:1,x:FX,y:1.02+hop(t,bz,.3,.35),z:10.7,r:-.1,hx:.35*(1-up),lean:.12*(1-up),la:.9,lz:-.15,ra:mix(.9,1.55,up),rz:-.25,wide:.7,brow:-1,talk:b?.6:0,py:b?.0:-1,sq:1+.03*Math.sin(t*70)*z,tears:b?0:1});
 if(b){put(PHONE,{x:FX+mix(.45,.74,up)+Math.sin(t*80)*.04*(t<bz+1),y:mix(1.5,1.6,up),z:12.2,s:1.5,rz:Math.sin(t*75)*.12*(t<bz+1),r:Math.PI-.5});put(PL,{x:FX+.2,y:2.3,z:12.8})}put(MOON,{x:FX-1,y:3.4,z:14.4});cam([FX,2.5,mix(18.4,17.7,k)],[FX,2.05,10.7]);ui(()=>bubble(t,bz,ja-.35,'bzzz bzzz',scr(FX+.45,2.3,12.2),{c:'#bfe6f5',dx:-60,dy:300,z:44}));return night({sx:FX})});
sc(ja-.3,fr-.1,(t,k,v)=>{const u=back(seg(v,0,.22));bigPhone(t,{x:Math.sin(t*70)*.04*(v<.8),y:-6*(1-u),rz:Math.sin(t*60)*.03*(v<.8)+.04});cam([BX2,BY-.3,mix(9.4,8.6,k)],[BX2,BY-.35,0]);return night({sx:BX2})});
sc(fr-.1,ms-.12,(t,k)=>{roadside(t);const s=io(seg(t,fr+.1,sm+.45));act(FZ,{sit:1,x:FX,y:1.02,z:10.7,la:1.2,ra:1.2,lz:-.42,rz:-.42,hx:.12,wide:mix(.5,1.9,s),talk:.5*s,brow:-1+.3*s,py:-.6,tears:s>.6?1:0,hz:.14*s});put(PHONE,{x:FX,y:1.35,z:12.15,s:1.35,r:Math.PI});put(PL,{x:FX,y:2.0,z:12.7});cam([FX,2.6,mix(16.6,15.4,k)],[FX,2.2,10.9]);return night({sx:FX})});
sc(ms-.12,L(10),(t,k)=>{roadside(t);const j=t>mi;act(FZ,{x:FX,y:.95+(j?Math.abs(Math.sin((t-mi)*7))*.35:0),z:10.6,r:Math.sin(t*4)*.15,la:1.1,ra:1.1,lz:-.5,rz:-.5,wide:1.6,...say(t,ms,E(9)),brow:-.8,blink:t>mi+.1&&t<mi+.9,hz:Math.sin(t*4)*.14,tears:1});put(PHONE,{x:FX,y:2.12+(j?Math.abs(Math.sin((t-mi)*7))*.35:0),z:11.55,s:1.2,r:Math.PI});put(PL,{x:FX,y:3,z:12.6});put(MOON,{x:FX-1,y:4,z:14.6});hearts(t,mi-.05,FX,3.3,10.8,3.2);cam([FX,3.3,mix(19,18.4,k)],[FX,2.95,10.6]);return night({sx:FX})});
sfx('phone',bz,1);sfx('pop',ja-.25,.8);sfx('ding',ja,.6);sfx('aww',sm+.1,.5);sfx('sparkle',mi,.8);sfx('sniff',ms-.5,.5)}

// 10 one star
{const op=W_(10,'open'),on=W_(10,'one'),st=W_(10,'star'),c1=on-.45,c2=E(10)+.12;
sc(L(10),c1,(t,k)=>{roadside(t);const tap=hop(t,op,.3,1);act(FZ,{sit:1,x:FX,y:1.02,z:10.7,la:1.2,ra:1.25+.35*tap,lz:-.42,rz:-.42-.1*tap,hx:.1,wide:1.9,talk:.35+.3*seg(t,op,c1),brow:-1,py:-.6,sq:1+.02*Math.sin(t*40)*(t>op)});put(PHONE,{x:FX,y:1.35-.06*tap,z:12.15,s:1.35,r:Math.PI});put(PL,{x:FX,y:2.0,z:12.7+.5*(t>op)});cam([FX,2.6,mix(16,14.9,k)],[FX,2.25,10.9]);return night({sx:FX})});
const slot=(i)=>BX2-1.12+i*.56;
sc(c1,c2,(t,k)=>{bigPhone(t,{b:1});GS.forEach((g,i)=>put(g,{x:slot(i),y:BY+1.0,z:.14,s:[.27,.27,.3]}));if(t>on-.1){const a=back(seg(t,on-.1,on+.1)),q=io(seg(t,st-.12,st+.12));put(YS,{x:mix(BX2,slot(0),q),y:BY+mix(1.0,1.0,q),z:mix(1.2,.2,q),s:[mix(1.05*a,.34,q),mix(1.05*a,.34,q),.4],rz:(1-a)*2+Math.sin(t*20)*.1*(1-q)})}
 cam([BX2+shake(t,st+.1,.14,.4),BY-.15,mix(8.6,7.9,k)],[BX2,BY-.2,0]);ui(()=>pow(t,on,W/2,400,1.2));return night({sx:BX2})});
sc(c2,L(11),(t,k,v)=>{roadside(t);const s=io(seg(v,.15,.75));act(FZ,{sit:1,x:FX,y:1.02,z:10.7,la:1.2,ra:1.2,lz:-.42,rz:-.42,hx:.05,wide:mix(1.8,.5,s),talk:.3*(1-s),brow:-1,py:-.5*(1-s),tears:v>.7?1:0,big:1.3,blink:v>.4&&v<.5});put(PHONE,{x:FX,y:1.35,z:12.15,s:1.35,r:Math.PI});put(PL,{x:FX,y:2.0,z:12.7});cam([FX,2.6,mix(15,14.4,k)],[FX,2.3,10.9]);return night({sx:FX})});
sfx('click',op,.9);sfx('riser',c1-.75,.7,{d:.75});silence(c1-.1,L(11));sfx('ding',on-.05,.8);sfx('bonk',st+.08,.9);sfx('cricket',c2+.05,.6)}

// 11 guest leave a tree
{const l=W_(11,'leave'),f=W_(11,'fuck'),c=f-.1;
sc(L(11),c,(t,k)=>{yard(t,{lit:1,tree:{s:1.25,x:TX-.35,z:TZ+.6}});act(J,{x:X+.65,z:4.5,r:-.35,brow:1,...say(t,L(11),E(11)),wide:1.2,la:t>l-.15?1.35:1.1,lz:t>l-.15?.35:-.2,ra:1.35,rz:-.25,hy:-.2,hx:.08,px:-.7,py:-.4});put(PHONE,{x:X+.85,y:1.75,z:6.05,s:1.35,r:Math.PI-.3});put(PL,{x:X+.5,y:2.4,z:6.6});put(MOON,{x:X-.8,y:3,z:8.6});cam([X-.15,2.6,mix(12.6,12,k)],[X-.15,1.65,4]);return night({sx:X})});
sc(c,L(99),(t,k)=>{const tr=W_(11,'tree'),z=out(seg(t,c,tr+.12)),e=E(11),o=io(seg(t,e+.3,e+.8)),i=io(seg(t,e+.35,e+.85)),w=t>e+1.0,tx=X-.35;
 yard(t,{lit:1,tree:{s:1.5+.12*hop(t,tr,.3,1),x:tx,rz:Math.sin(t*1.7)*.04+.12*Math.sin((t-tr)*15)*(t>tr)*(1-seg(t,tr,tr+.6))}});
 if(i>0){act(J,{x:mix(X+4.2,X+1.45,i),z:TZ+.1,r:i<1?-1:-.5,walk:i<1?t*13:null,la:1.35,ra:.2,lz:.1,brow:w?.3:.9,wide:.6,px:t>e+1.35&&t<e+1.85?.9:-.8,py:-.3,hy:-.1});put(CAN,{x:mix(X+3.3,X+.55,i),y:1.95,z:TZ+1.0,rz:.5*seg(t,e+.85,e+1.0),s:.8});if(w)pour(t,X-.05,2.25,TZ+1.0,1.0,10)}
 put(MOON,{x:X+.7,y:2.8,z:TZ+3});cam([X+mix(-.3,.5,o)+shake(t,tr,.08),mix(2.4,1.9,z)+.4*o,TZ+mix(9.5,5.6,z)+2.7*o-.35*seg(t,e+.8,L(99))],[X+mix(-.35,.5,o),mix(1.1,.75,z)+.42*o,TZ]);return night({sx:X})});
sfx('click',L(11)+.1,.5);sfx('click',l,.5);sfx('steps',E(11)+.35,.5,{n:3,gap:.16});sfx('water',E(11)+1.0,.7);silence(c,E(11)+.2)}
