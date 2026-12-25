const J=manager('James'),JS=manager('James',{slippers:0x7b4fa3}),DA=manager('Darin'),AN=manager('Andre'),KE=player('kessler'),MO=player('mobley'),KY=player('kyshawn'),AU=player('anunoby'),BA=player('barnes'),BR=player('bridges'),HA=player('hartenstein'),MV=extra('mover'),PI=Math.PI;
const xj=HOME.James.position.x,xd=xj+1.3,xa=HOME.Andre.position.x,XT=5;
// truck with a closed box; hazard lights on the back corners, tail door folds down into a platform
const BOX=P.grp();bx(BOX,4,.16,2.4,0xe9edf0,1.35,3.55);for(const s of[-1,1]){bx(BOX,4,2.6,.12,0xe9edf0,1.35,2.25,s*1.18);bx(BOX,4,.5,.14,0xe4572e,1.35,2.5,s*1.18)}bx(BOX,.12,2.6,2.4,0xcfd6db,-.6,2.25);bx(BOX,.16,.34,2.4,0x35424f,3.4,.78);
const TG=G(BOX,3.4,1);bx(TG,.12,2.5,2.36,0xc9d2d8,0,1.25);bx(TG,.14,.5,2.36,0xe4572e,.01,1.5);bx(TG,.08,.2,.5,0x5a646d,.08,.5);
const HZ=[-1,1].map(s=>bx(BOX,.12,.4,.4,glow(0xffa21f),3.5,.85,s*.95)),HO=[-1,1].map(s=>bx(BOX,.1,.4,.4,0x7a3a10,3.49,.85,s*.95)),HZ2=[-1,1].map(s=>bx(BOX,.12,.3,.3,glow(0xffa21f),3.42,3.55,s*.95));
const van=(x,z,yaw,op,blink=0,t=0)=>{drive(truck,x,{z,yaw,spin:x});put(BOX,{x,z,r:yaw});TG.rotation.z=-op;const on=blink&&(t*2.6%1)<.55;HZ.forEach(o=>o.visible=!!on);HZ2.forEach(o=>o.visible=!!on)};
// furniture
const FR=P.fridge(),BED=P.bed(),CO=P.couch(),CO2=P.couch(0xc0587e),AC=P.armchair(),TB=P.table(),LA=P.lamp(),CH=P.chair(),CH2=P.chair(0x4a7fc1),CK=P.clock(),PL=P.sapling(),BX=[0,1,2,3,4,5].map(i=>{const g=P.box(1.1,.85,.9,[0xd9a866,0xc99555][i%2]);bx(g,.2,.87,.92,0xf0dcae,0,.43);return g});
const carry=(g,o,p,f=.8,y=1.2,q={})=>{act(g,{la:1.45,ra:1.45,lz:-.1,rz:-.1,...p});put(o,{x:p.x+Math.sin(p.r||0)*f,z:p.z+Math.cos(p.r||0)*f,y:(p.y||0)+y,r:p.r||0,...q})};
const over=(g,o,p,y=3.1,q={})=>{const b=Math.abs(Math.cos(p.walk||0))*.1;act(g,{la:2.95,ra:2.95,lz:.1,rz:.1,...p});put(o,{x:p.x,z:p.z,y:(p.y||0)+y+b,r:p.r||0,rz:Math.sin((p.walk||0))*.05,...q})};
music({bpm:108,feel:'major',key:0});TAIL=2.4;

// 0 two managers, two houses on a hill, swap
const X0=90,HL=P.grp();bx(HL,40,3.2,14,0x6bbb5c,0,1.6);bx(HL,40,.5,15,0x5cab50,0,2.6);
const h1=reg(house(0,0xf4a6b7,0x7a4a5a,0x264653)),h2=reg(house(0,0xb79ae0,0x54627a,0xf4a261));
const key=c=>{const g=P.grp(),r=new T.Mesh(new T.TorusGeometry(.26,.09,8,16),m(c));r.position.y=.95;g.add(r);bx(g,.13,.75,.13,c,0,.35);bx(g,.28,.12,.12,c,.15,.05);bx(g,.22,.12,.12,c,.13,.25);return g},K1=key(0xff7fa0),K2=key(0xb58cff);
{const d=W_(0,'darin'),j=W_(0,'james'),de=W_(0,'decide'),sw=W_(0,'swap'),ho=W_(0,'house'),b=L(1)-.3;
const homes=(t)=>{const q=io(seg(t,ho-.08,ho+.42)),a=Math.sin(q*PI),sq=1-.25*Math.sin(seg(t,ho+.42,ho+.65)*PI);put(HL,{x:X0,z:-16});put(h1,{x:X0+mix(-3.7,3.7,q),y:3.2+a*6.5,z:-13,s:[.8,.8*sq,.8],rz:-q*TAU});put(h2,{x:X0+mix(3.7,-3.7,q),y:3.2+a*.9,z:-11,s:[.8,.8*sq,.8],rz:q*0})};
shot(0,de-.1,(t,k)=>{homes(t);const q=seg(t,0,d-.15);act(DA,{x:X0-mix(1.75,1.05,q),z:4,r:.5*(1-seg(t,d,d+.2)),walk:q<.98?t*10:null,la:0,ra:t>d-.05?2.5+Math.sin(t*16)*.3:0,rz:.3,wide:1.4,talk:t>d?.4:.1,y:hop(t,d,.3,.3)});act(J,{x:X0+mix(1.75,1.05,q),z:4,r:-.5*(1-seg(t,d,d+.2)),walk:q<.98?t*10:null,la:t>j-.05?2.5+Math.sin(t*16)*.3:0,lz:.3,wide:1.4,talk:t>j?.4:.1,y:hop(t,j,.3,.3)});
 cam([X0,4.1,mix(15.6,14.4,k)],[X0,1.75,0]);return{sx:X0}});
shot(de-.1,b,(t,k)=>{homes(t);const q=io(seg(t,sw-.12,sw+.2)),up=t>ho-.05,bk=1-io(seg(t,ho+.45,ho+.62));for(const[p,s]of[[DA,-1],[J,1]])act(p,{x:X0+s*1.2,z:4,r:up?mix(-s*.2,s*2.4,bk):-s*.75,la:up?2.4:1.5,ra:up?2.4:1.5,lz:up?.5:-.1,rz:up?.5:-.1,brow:up?-1:-.3,wide:1.5,talk:up?.9:.4,y:hop(t,ho+.42,.3,.3)});
 put(K1,{x:X0+mix(-.5,.5,q),y:1.7+Math.sin(q*PI)*.9,z:4.7,s:.95,rz:q*TAU,vis:!up});put(K2,{x:X0+mix(.5,-.5,q),y:1.7-Math.sin(q*PI)*.5,z:4.8,s:.95,rz:-q*TAU,vis:!up});
 if(t>ho+.42)burst(t,ho+.42,X0,3.4,-8,{c:0xe8dcc0,n:26,s:2.6,d:.8});cam([X0+shake(t,ho+.42,.25,.5),4.1,mix(14.6,13.9,k)],[X0,1.75,0]);ui(()=>pow(t,sw,...scr(X0,2.4,4.8),.9));return{sx:X0}});
sfx('steps',.15,.7,{n:7,gap:.26});sfx('pop',d);sfx('pop',j,1,{f:560});sfx('ding',sw+.1,.9);sfx('whoosh',ho-.05,.8);sfx('boom',ho+.42,1);sfx('thud',ho+.5,.8)}

// 1a seven big men drop in
{const s=W_(1,'seven'),a=L(1)-.3,b=W_(1,'fridge')-.3,T7=[[KE,-2.2,2.4],[MO,-.75,2.2],[HA,.75,2.2],[AU,2.2,2.4],[BA,-1.55,4.7],[KY,0,4.9],[BR,1.55,4.7]];
shot(a,b,(t,k)=>{T7.forEach(([p,x,z],i)=>{const h=s-.12+i*.09,y=7*(1-seg(t,h-.3,h))**2,bk=i<4,fl=Math.sin((t-h)*9+i)*.18;act(p,{x:xj+x*(bk?1.02:1),z,y:y+(bk?2.08:0)+hop(t,h+.1,.25,.25),vis:t>h-.3,...(t<h+.12?{la:2.6+fl,ra:2.6+fl,lz:.4,rz:.4}:bk?{la:2.85+fl*.6,ra:2.85-fl*.6,lz:.12,rz:.12}:{la:.15,ra:.15,lz:.35,rz:.35}),hz:Math.sin(t*7+i)*.05,wide:1.4,talk:.3,brow:.4,sq:1-.25*Math.sin(seg(t,h,h+.22)*PI)});if(bk)put(BX[i],{x:xj+x*1.02,z,s:[1.25,2.45,1]})});
 if(t>s)burst(t,s,xj,.1,5.4,{c:0x8fd46a,n:20,s:1.6,d:.6});cam([xj+shake(t,s,.16,.7),3.1,mix(18.2,17.2,k)],[xj,2.6,3.5]);return{sx:xj}});
for(let i=0;i<7;i++)sfx('thud',s-.12+i*.09,.7,{f:80+i*9});sfx('cheer',s+.7,.35,{d:.9})}

// 1b the moving man throws it all out of the truck
{const f=W_(1,'fridge'),bd=W_(1,'bed'),c=W_(1,'couch'),w=W_(1,'whole'),a=f-.3,b=L(2);
const fly=(t,o,h,x,y,z,r,q={})=>{const k=seg(t,h-.32,h);if(k<=0)return;put(o,{x:mix(XT,x,k),y:mix(2,y,k)+Math.sin(k*PI)*2.2+hop(t,h+.02,.18,.18),z:mix(5.6,z,k),r,rx:(1-k)*4,...q})};
const REST=[[CH,-2,2.3,7.2,.4],[TB,1.65,1.5,7.6,.2],[BX[0],-.9,1,9.1,.3],[LA,.2,.85,9,0],[BX[1],1.1,1,9.1,-.4],[CH2,1.6,2.7,7.6,-.3],[BX[2],-1.95,3.1,7.2,.2],[PL,1.1,1.85,9.1,0]];
shot(a,b,(t,k)=>{van(XT,.9,-PI/2,1.57);const th=[f,bd,c,w,w+.25,w+.5].reduce((q,h)=>q+hop(t,h-.42,.4,1),0);
 act(MV,{x:XT,z:5.7,y:1.1,la:1.2+1.6*th,ra:1.2+1.6*th,lz:.15,rz:.15,lean:.3*th,brow:.6,wide:1.2,talk:.2+.6*th,sq:1-.08*th,sweat:t>c});
 fly(t,FR,f,XT-1.95,0,7.2,.25);fly(t,BED,bd,XT+1.65,0,7.4,.15,{s:.85});fly(t,CO,c,XT,0,9,0,{s:.95});REST.forEach(([o,x,y,z,r],i)=>fly(t,o,w+.05+i*.13,XT+x,y,z,r));
 for(const h of[f,bd,c])if(t>h&&t<h+.45)burst(t,h,XT+(h==f?-1.9:h==bd?1.7:0),.1,9.6,{c:0xcfc3b0,n:14,s:1,d:.45});
 cam([XT+shake(t,f)+shake(t,bd)+shake(t,c,.18)+shake(t,w+.6,.14,.6),3.9,mix(20.6,19.6,k)],[XT,1.2,6]);return{sx:XT}});
sfx('boom',f,.9);sfx('boing',bd,.9);sfx('thud',bd,.8);sfx('slam',c,.9);for(let i=0;i<8;i++)sfx(i%3?'thud':'crunch',w+.05+i*.13,.55)}

// 2 James pushes, Darin pulls, Mobley is stuck
{const p=W_(2,'push'),d=W_(2,'darin'),q=W_(2,'pull'),mo=W_(2,'mobley'),st=W_(2,'stuck'),dw=W_(2,'doorway');const X=xj-1;
shot(L(2),d-.1,(t,k,v)=>{const s=.5*v+hop(t,p,.5,.25);put(CO,{x:X,z:4.2+s,r:PI/2,rz:Math.sin(t*30)*.012});act(J,{x:X,z:1.35+s,r:0,la:1.35,ra:1.35,lz:-.05,rz:-.05,lean:.5,hx:-.4,walk:t*16,brow:.9,wide:1.5,talk:.5+.4*Math.sin(t*25),hz:Math.sin(t*28)*.05,sweat:1,big:1.5});
 if(t>p)burst(t,p,X,.1,1+s,{c:0x8fd46a,n:14,s:.8,d:.6});cam([X+1.7+shake(t,p,.1),3.5,mix(12,11.4,k)],[X+.1,1.9,3]);ui(()=>bubble(t,p,d-.1,'HNNNG!',head(J),{dx:-120,dy:50,z:54}));return{sx:X}});
shot(d-.1,mo-.12,(t,k,v)=>{const y=out(seg(t,q-.05,q+.25)),s=.25*v,fl=seg(t,q+.45,q+.75);put(CO2,{x:X,z:4.6-s-y*.5,r:PI/2,rz:Math.sin(t*30)*.012});act(DA,{x:X,z:1.75-s-y*.7,r:0,la:1.25,ra:1.25,lz:-.05,rz:-.05,lean:mix(-.25,-.55,y),hx:.35,brow:-1,wide:1.5,talk:.4+.4*Math.sin(t*25),walk:t*14,hz:Math.sin(t*26)*.05,sweat:1,big:1.5});
 cam([X-1.7+shake(t,q,.1),3.5,mix(12,11.4,k)],[X-.1,1.9,3]);ui(()=>bubble(t,q,mo-.12,'mi back!',head(DA),{dx:20,dy:50,z:50}));return{sx:X}});
shot(mo-.12,L(3),(t,k)=>{const g=t>st-.05,pl=hop(t,st,.35,1)+hop(t,dw,.45,1.3),wg=Math.sin(t*24)*.05*(g?1:.3);HOME.James.pivot.rotation.y=1.75;HOME.James.lamp.visible=true;HOME.James.scale.set(1+pl*.02,1+pl*.05,1);
 const inn=out(seg(t,mo-.1,st));act(MO,{x:xd+wg,z:mix(-1.6,.12,inn)+pl*.18,y:.1,r:wg,la:.35,ra:.35,lz:g?.3:.1,rz:g?.3:.1,walk:g?t*18:t*10,brow:-1,wide:1.5,talk:g?.5+.4*Math.abs(Math.sin(t*12)):0,hz:wg*2,sq:1+pl*.08,sweat:g,big:1.4});if(g)MO.b.scale.x*=1.24;
 for(const[p,s]of[[KY,-1],[AU,1]])act(p,{x:xd+s*1.42+s*pl*.15,z:2,r:-s*1.15,la:1.7,ra:1.7,lz:-.1,rz:-.1,lean:-.2-.2*pl,brow:.8,wide:1.3,talk:.3+.4*pl,vis:t>st-.25,sweat:1});
 if(t>dw)burst(t,dw,xd,3.2,.6,{c:0xb79ae0,n:16,s:.9,d:.7});cam([xd+shake(t,dw,.12,.5),2.6,mix(13.2,12.4,k)],[xd,2.15,.8]);ui(()=>{pow(t,st,...scr(xd,2.4,.6),1.1);bubble(t,dw+.25,L(3),'mi belly!',head(MO),{dx:20,dy:40,z:50})});return{sx:xd}});
sfx('scratch',p,.7);sfx('step',p+.3,1);sfx('scratch',q,.7);sfx('creak',q+.1);sfx('bonk',st,.9);sfx('creak',st+.2,1.2);sfx('boing',dw,.6)}

// 3 fridge on the head
{const h=W_(3,'head'),X=xj-2;shot(L(3),L(4),(t,k)=>{const u=seg(t,h-.12,h),wk=seg(t,h-.3,h-.1),z=mix(1.6,3.6,io(seg(t,L(3),h-.25))),on=t>=h,wb=on?Math.sin((t-h)*11)*.12*(1-seg(t,h,h+1.1)):Math.sin(t*9)*.06;
 act(KE,{x:X,z,walk:t<h-.42?t*9:null,lean:on?0:.22*(1-seg(t,h-.42,h-.25)),la:on&&t>h+.35?mix(2.95,.2,seg(t,h+.35,h+.55)):2.95,ra:on&&t>h+.35?mix(2.95,.2,seg(t,h+.35,h+.55)):2.95,lz:on?.35:.12,rz:on?.35:.12,brow:on?(t>h+.5?-.2:-1):.6,blink:on&&t<h+.3,wide:on?1.8:1,talk:on?.15:.4,sq:1-.16*Math.sin(seg(t,h,h+.25)*PI),sweat:1,big:1.3});
 const fk=seg(t,h-.42,h),top=on?3.42*(1-.15*Math.sin(seg(t,h,h+.25)*PI)):mix(2.25,3.42,fk)+Math.sin(fk*PI)*1.2;put(FR,{x:X-wb*(on?1:.4),y:top+(fk<=0?Math.abs(Math.cos(t*9))*.1:0),z:z-(on?0:.95*(1-fk**3)),rz:wb,rx:on?0:-.1*(1-fk)});
 cam([X+shake(t,h,.16,.5),mix(3.2,3.3,k),mix(12.6,12.1,k)],[X,mix(2.9,2.75,io(seg(t,h-.2,h))),z]);ui(()=>{pow(t,h,...scr(X,3.5,z),1.3);bubble(t,h+.6,L(4),'easy!',scr(X+.62,3.2,z),{dx:30,dy:40,z:50})});return{sx:X}});
sfx('steps',L(3),1,{n:7,gap:.34});sfx('whoosh',h-.4,.6);sfx('bonk',h,1.2);sfx('thud',h,.8);sfx('ding',h+.6,.7)}

// 4a three wet faces under one couch, 4b the endless loop, dawn / noon / night
const SUN=P.grp();bx(SUN,3,3,3,glow(0xffd84a));bx(SUN,3,3,2.6,glow(0xffe98a)).rotation.z=PI/4;const MN=P.grp();bx(MN,2.6,2.6,1,glow(0xf4f4e0));bx(MN,.6,.6,.1,glow(0xd8d8c0),.5,.4,.52);bx(MN,.4,.4,.1,glow(0xd8d8c0),-.6,-.5,.52);
{const m1=W_(4,'mawnin'),n=W_(4,'noon'),ni=W_(4,'night'),X=xj-1;
shot(L(4),m1-.12,(t,k)=>{const b=Math.abs(Math.cos(t*9))*.1;[[BA,-1.35,4],[HA,0,3.5],[BR,1.35,4]].forEach(([p,x,z],i)=>act(p,{x:X+x,z,walk:t*9+i,la:2.9,ra:2.9,lz:.02,rz:.02,brow:-.8,wide:1.5,talk:.4+.4*Math.abs(Math.sin(t*6+i)),hz:Math.sin(t*4+i)*.12,sweat:1,big:2,px:Math.sin(t*3+i)}));put(CO,{x:X,y:3.2+b,z:3.8,rz:Math.sin(t*9)*.03});
 cam([X,2.7,mix(14.4,13,k)],[X,2.75,3.8]);return{mood:'day',sx:X}});
shot(m1-.12,L(5),(t,k)=>{const mood=t<n-.05?'dawn':t<ni-.05?'day':'night',len=13,ps=(i,d)=>{const q=((t*3.1+i*len/3+40)%len)-len/2;return X+d*q},w=t*13,tired=seg(t,n,L(5)),sw={sweat:1,big:1.5,lean:.22*tired,hx:-.1};
 over(BA,AC,{x:ps(0,1),z:6,r:.95,walk:w,wide:1.2,talk:.4,...sw},3.05);const kx=ps(1,1);act(KE,{x:kx,z:6,r:.95,walk:w+1,la:.2,ra:.2,wide:1.4,talk:.2,sweat:1,big:1.5});put(FR,{x:kx,z:6,y:3.42+Math.abs(Math.cos(w+1))*.1,r:.95,rz:Math.sin(w)*.05});over(BR,TB,{x:ps(2,1),z:6,r:.95,walk:w+2,wide:1.3,talk:.5,...sw},3.05);
 over(HA,BED,{x:ps(.5,-1),z:3,r:-.95,walk:w,wide:1.3,talk:.4,...sw},3.2,{s:.8});const yx=ps(1.5,-1);carry(KY,BX[0],{x:yx,z:3,r:-.95,walk:w+1,wide:1.2,talk:.5,...sw},.85,1.1);put(BX[1],{x:yx-.69,z:3.5,y:1.95,r:-.7});put(BX[2],{x:yx-.69,z:3.5,y:2.8,r:-1.2,s:.8});carry(AU,LA,{x:ps(2.5,-1),z:3,r:-.95,walk:w+2,wide:1.2,talk:.4,...sw},.7,.7);
 HOME.James.pivot.rotation.y=1.75;HOME.James.lamp.visible=true;act(MO,{x:xd,z:.12,y:.1,la:.35,ra:.35,lz:.3,rz:.3,walk:t*14,brow:-1,wide:1.4,talk:.5,hz:Math.sin(t*14)*.1});MO.b.scale.x*=1.24;
 const a=t<n?mix(.12,.45,seg(t,m1,n)):t<ni?mix(.45,.7,seg(t,n,ni)):0;if(mood!='night')put(SUN,{x:xj+6.5-a*13,y:9.5+Math.sin(a*PI)*4.2,z:-20,rz:t});else put(MN,{x:xj-3.6,y:14*back(seg(t,ni-.05,ni+.25)),z:-20});
 cam([X+shake(t,n,.08)+shake(t,ni,.08),3.6,mix(20,19,k)],[X,2.75,4]);return{mood,sx:X}});
sfx('steps',L(4),.7,{n:22,gap:.23});sfx('sparkle',m1,.7);sfx('ding',n,.8);sfx('cricket',ni+.1,1.3)}

// 5a stuff the last bits in, slam the door, the house bulges
{const f=W_(5,'finally'),i=W_(5,'inside'),jm=W_(5,'james'),sd=W_(5,'siddung');shot(L(5),jm-.12,(t,k)=>{const c=seg(t,i-.18,i),s=t>i?Math.sin((t-i)*16)*Math.exp(-(t-i)*3.2):0;HOME.James.pivot.rotation.y=1.75*(1-c*c);HOME.James.lamp.visible=true;HOME.James.scale.set(1+s*.05,1+s*.09,1);
 const push=seg(t,f-.05,i-.3),z=-.6;put(WARM,{x:xd-1.5,y:3.6,z:5.5});if(c<1){put(CH,{x:xd-.15,y:.1,z:mix(.9,z,push),r:.4});put(BX[0],{x:xd+.1,y:1.1,z:mix(.8,z-.3,push),r:.2});put(BX[1],{x:xd-.1,y:1.95,z:mix(.7,z-.3,push),r:-.2});put(PL,{x:xd,y:2.8,z:mix(.8,z,push)*.8})}
 const done=t>i;act(J,{x:xd-.1,z:done?1.0:mix(2.35,1.35,push),y:.1+hop(t,i,.25,.12),r:done?0:PI-.7,la:done?.15:1.6,ra:done?2.4:1.6,lz:done?.55:0,rz:done?-.35:0,lean:done?-.12:.35,walk:done?null:t*14,brow:done?-.6:.9,wide:done?1.8:1.2,talk:done?.4+.3*Math.sin(t*9):.4,sweat:1,big:1.5,sq:done?1+.03*Math.sin(t*9):1});
 if(done)burst(t,i,xd,3.9,.5,{c:0xe8dcc0,n:20,s:1.2,d:.8});cam([xd-.5+shake(t,i,.2,.5),2.8,mix(13.6,12,k)],[xd-.5,2.4,1]);ui(()=>{bubble(t,i+.4,jm-.12,'phew…',head(J),{dx:-200,dy:50,z:50})});return{mood:'night',sx:xd}});
sfx('scratch',f,.6);sfx('crunch',W_(5,'everyting'),.8);sfx('slam',i,1.1);sfx('boing',i+.12,.5);sfx('yawn',i+.6,.8);sfx('whoosh',sd-.15,.5);sfx('thud',sd+.12,1);sfx('aww',sd+.7,.8)}
const RM=room({wall:0xcdbcec,side:0xbba8e0,floor:0xb98a5a,window:-2.4,rug:0xf4a261,h:10}),X=RM.x,AX=X-1.55,CX=X+1.1;RM.win.material=glow(0x18204a);bx(RM,10,.2,7,0xb98a5a,0,-.1,8.8);const glo=(c,i,d)=>{const g=P.grp();g.add(new T.PointLight(c,i,d,1.2));return g},WARM=glo(0xffd9a0,16,16),FILL=glo(0xffffff,16,18);const winN=glow(0x18204a),winD=glow(0x9fd8ef);
const set=(n=1)=>{put(RM,{x:X});if(n)put(WARM,{x:X+.6,y:4.6,z:4.5});RM.win.material=n?winN:winD;put(BX[4],{x:X+4.1,z:-2.6});put(BX[5],{x:X+4.1,y:.85,z:-2.6,r:.2})};
{const sd=W_(5,'siddung');shot(W_(5,'james')-.12,L(6),(t,k)=>{set();const h=sd+.12,q=seg(t,sd-.18,h),dn=t>h,sq=1-.28*Math.sin(seg(t,h,h+.3)*PI);put(AC,{x:X,z:.2,s:[1,sq,1]});put(LA,{x:X+1.7,z:-.9});
 act(J,{x:X,z:dn?.35:mix(1.5,.35,q),y:q>0?mix(.75,.86,q)*sq+Math.sin(q*PI)*.9:0,sit:q>0,la:dn?.6:2.6,ra:dn?.6:2.6,lz:dn?.45:.5,rz:dn?.45:.5,hx:dn?-.12:0,blink:t>h+.45,wide:1.9,brow:dn?-.5:-.2,talk:dn?.35:.5,walk:q>0?null:t*10});
 if(dn)burst(t,h,X,.9,.8,{c:0xe8dcc0,n:16,s:.9,d:.7});cam([X+shake(t,h,.12),2.6,mix(9.3,8.3,k)],[X,1.95,.3]);return{mood:'night',sx:X}})}

// 6 three giants land on the couch, then home at last
const S3=[[BA,-1.35],[BR,0],[HA,1.4]];
{const hs=[W_(6,'barnes'),W_(6,'bridges'),W_(6,'hart')].map(x=>x+.08),sd=W_(6,'siddung'),y=W_(6,'yes'),hm=W_(6,'home');
shot(L(6),sd-.1,(t,k)=>{set();const sq=1-hs.reduce((a,h)=>a+.22*Math.sin(seg(t,h,h+.25)*PI),0),tl=t>hs[2]?-.09*Math.sin(seg(t,hs[2],hs[2]+.5)*PI):0;put(CO,{x:X,z:-.4,s:[1.12,sq,1],rz:tl});
 S3.forEach(([p,x],i)=>{const h=hs[i],f=6*(1-seg(t,h-.28,h))**2,b=hs.reduce((a,q,j)=>a+(j>i?hop(t,q,.35,j==2?.75:.4):0),0);act(p,{x:X+x*1.05,z:-.2,y:.86*sq+f+b,sit:1,vis:t>h-.28,la:b>.05||f>.1?2.6:.5,ra:b>.05||f>.1?2.6:.5,lz:.12,rz:.12,wide:1.6,talk:b>.05?1:.25,brow:b>.05?-1:-.3})});
 for(const h of hs)if(t>h&&t<h+.5)burst(t,h,X+S3[hs.indexOf(h)][1],.7,.6,{c:0xe8dcc0,n:12,s:.8,d:.5});cam([X+hs.reduce((a,h)=>a+shake(t,h,.13),0),2.6,mix(11.2,10.4,k)],[X,2.1,-.2]);return{mood:'night',sx:X}});
hs.forEach((h,i)=>{sfx('thud',h,.8+i*.15,{f:100-i*14});sfx('boing',h+.05,.4)});sfx('creak',hs[2]+.15);
const fam=(t,o={})=>{put(AC,{x:AX,z:2.1,r:.3});put(CO,{x:CX,z:-.9,r:-.12,s:[1.08,1,1]});S3.forEach(([p,x],i)=>act(p,{x:CX+x,z:-.7+x*.12,y:.86,sit:1,r:-.12,la:.5,ra:.5,wide:1.6,talk:.15,brow:.15,blink:o.z,hz:o.z?.28*(i-1):Math.sin(t*3+i)*.08,hx:o.z?.2+.05*Math.sin(t*3+i):0}));act(J,{x:AX+.05,z:2.25,y:.86,sit:1,r:.25,la:.5,ra:.5,lz:.35,rz:.35,wide:1.8,talk:.2,...o.j})};
shot(sd-.1,y-.1,(t,k)=>{set();fam(t,{j:{r:.45,la:2.4+Math.sin(t*14)*.3,lz:.4,y:.86+hop(t,sd,.3,.25)}});cam([X-.1,2.9,mix(13.6,12.6,k)],[X-.1,1.95,0]);return{mood:'night',sx:X}});
shot(y-.1,L(7),(t,k)=>{const h=t>=hm-.05,z=t>E(6)+.35;set();fam(t,{z,j:{r:.15,la:h?2.7:.5,ra:h?2.7:.5,lz:h?-.12:.35,rz:h?-.12:.35,hx:h?-.1:0,blink:h&&t>hm+.5,...(z?{wide:.8,talk:.3+.3*Math.sin(t*5)}:say(t,y,E(6)))}});cam([mix(AX+.7,AX+.55,k),2.7,mix(9.6,8.7,k)],[AX+.55,2.15,1.4]);ui(()=>bubble(t,E(6)+.4,L(7),'zzz…',head(J),{dx:20,dy:40,z:52}));return{mood:'night',sx:X}});
sfx('sparkle',hm,.9);sfx('yawn',E(6)+.35,.9);hush(hm,L(7));
// 7 eight days flicker past the window
shot(L(7),L(8)-.1,(t,k)=>{const q=(t-L(7))*4%1>.5;set(q);fam(t,{z:1,j:{blink:1,wide:.8,talk:.3+.3*Math.sin(t*5),hz:.15}});cam([X-.1,2.9,13],[X-.1,1.95,0]);ui(()=>later(t,W_(7,'eight')-.03,L(8)-.1,'*8','DAYS LATER'));return{mood:q?'night':'day',sx:X}});
sfx('boom',W_(7,'eight')+.03,.8);sfx('tick',W_(7,'eight')+.4,.6,{n:3});
// 8a an eye opens
const b1=W_(8,'beep'),b2=W_(8,'beep',1);
shot(L(8)-.1,b2-.12,(t,k)=>{set(0);const o=t>b1+.12;fam(t,{z:1,j:{r:.1,blink:!o,brow:o?-1:0,wide:o?.5:.8,talk:.2,px:o?Math.sin((t-b1)*9):0,hx:o?-.05:.2,y:.86+hop(t,b1+.1,.25,.15)}});cam([AX+.2,2.55,mix(7.9,7.3,k)],[AX+.2,2.2,2]);return{mood:'day',sx:X}})}
silence(L(8)-.2,W_(8,'same'));for(let i=0;i<3;i++)sfx('reverse',W_(8,'beep',i),1.3);

// 8b, 8c the truck backs down his own lawn. u = screen right, d = toward camera (camera looks along -x)
const YX=xj+2.2,YZ=5.4,at=p=>({...p,x:YX+(p.d||0),z:YZ-(p.u||0),r:(p.r||0)+PI/2}),ycam=(d,y,ly,sh=0,u=0)=>{put(FILL,{x:YX+d-1,y:5,z:YZ+2});cam([YX+d,y,YZ-u+sh],[YX,ly,YZ-u])};
const MUG=P.grp();bx(MUG,.26,.3,.26,0xffffff,0,.15);bx(MUG,.2,.02,.2,0x5a3520,0,.31);
{const b2=W_(8,'beep',1),b3=W_(8,'beep',2),sm=W_(8,'same'),rs=W_(8,'raas'),rv=W_(8,'reverse'),tk=W_(8,'truck');
const tx=t=>{let x=mix(-25,-17,seg(t,b2-.12,b3));if(t>b3)x=mix(-17,-10,seg(t,b3,sm-.1));if(t>sm-.1)x=mix(-10,-4.9,seg(t,sm-.1,rv+.12));return x};
shot(b2-.12,sm-.1,(t,k)=>{van(YX+tx(t),YZ+.9,0,0,1,t);const sc=t>b3+.05;act(JS,at({u:.95,d:0,r:-.1,ra:sc?1.4:mix(2.1,1.5,seg(t,b2,b2+.3)),rz:-.2,la:0,brow:sc?-1:-.2,wide:sc?.5:.9,talk:sc?.3:0,px:sc?-1:0,hy:sc?-.25:0,y:hop(t,b3+.05,.25,.2),sweat:sc}));hold(JS,MUG,'r',0,0,.15,[1.4,0,0]);
 ycam(mix(10.6,9.9,k),2.6,2.25);return{sx:YX}});
shot(sm-.1,L(9),(t,k)=>{const hit=t>rv+.1;van(YX+tx(t),YZ+.95,0,0,1,t);BOX.rotation.z=hit?Math.sin((t-rv)*22)*.03*(1-seg(t,rv,rv+.7)):Math.sin(t*28)*.006;const lk=t>rs-.05;
 act(JS,at({u:1.15,d:.3+.5*out(seg(t,rv+.1,rv+.35)),r:lk&&!hit?-1.9:hit?-.2:-.6,la:hit?2.7:lk?2.2:0,ra:hit?2.7:lk?2.2:0,lz:.35,rz:.35,brow:-1,wide:hit?1.6:1.2,talk:hit?1:.6,y:hop(t,rv+.1,.4,.7),hz:hit?Math.sin(t*22)*.06:0,sweat:1,big:1.4}));
 if(!lk)put(MUG,{x:YX+.9,y:1.4,z:YZ-.7});else{const f=Math.min(1,(t-rs+.05)*2.4);put(MUG,{x:YX+1.1,y:Math.max(0,1.4*(1-f*f)),z:YZ-.6,rz:f*1.5})}
 if(hit)burst(t,rv+.1,YX-1.2,.1,YZ+.9,{c:0x8fd46a,n:22,s:1.2,d:.7});ycam(mix(12.6,11.8,k),2.8,2.3,shake(t,rv+.1,.2,.5));ui(()=>bubble(t,rv+.45,L(9),'NOT AGAIN',head(JS),{dx:-330,dy:60,z:50}));return{sx:YX}});
sfx('idle',b2,.6,{d:2.6});sfx('splat',rs+.35,.5);sfx('gasp',b3+.08,.8);sfx('engine',sm,.4,{d:1.6});for(let i=0;i<2;i++)sfx('reverse',tk-.35+i*.5,.6);sfx('screech',rv-.1,.6);sfx('boom',rv+.12,.8)}

// 9 all three pack; Andre waits with three chairs
const SC=[P.suitcase(0x8a5a3a,5),P.suitcase(0x2a9d8f,4),P.suitcase(0xd6457a,6)],AC3=[P.chair(0xffc928),P.chair(0xffc928),P.chair(0xffc928)],SG=P.text(['WELCOME'],3.4,.62,{bg:'#ffe066',edge:'#15120f'});
{const th=W_(9,'three'),pk=W_(9,'pack'),an=W_(9,'andre');
shot(L(9),an-.22,(t,k)=>{set(0);put(CO,{x:X,z:-1.2,s:[1.12,1,1]});S3.forEach(([p,x],i)=>{const h=th+i*.1,u=out(seg(t,h-.08,h+.14)),pq=seg(t,pk+i*.1,pk+i*.1+.12);act(p,{x:X+x*1.08,z:mix(-1,.7,u),y:u<.5?.86:hop(t,h,.35,.5),sit:u<.5,r:0,la:pq>0?0:1.4+Math.sin(t*20+i)*.4,ra:2.4*seg(t,pk+.3,pk+.45)+Math.sin(t*15+i)*.2,rz:.2,lz:.05,wide:1.7,talk:.35,brow:-.4});const j=pq>0?0:1;put(SC[i],{x:X+x*1.08+(j?0:-.1),y:u<.5?-3:j?.9+Math.abs(Math.sin(t*20+i))*.12:.0,z:1.6,s:1.12,rz:j?Math.sin(t*22+i)*.1:0})});
 cam([X+shake(t,th,.12)+shake(t,pk+.1,.1),2.7,mix(12.2,11.3,k)],[X,2.2,.7]);return{mood:'day',sx:X}});
shot(an-.22,L(10),(t,k)=>{const XX=xa-.6;[-1.45,0,1.45].forEach((x,i)=>{put(AC3[i],{x:XX+x,z:2.4,y:hop(t,an+i*.1,.25,.25),s:1.05})});put(SG,{x:XX,y:4.25,z:1.2});for(const s of[-1,1])put(PO[s<0?0:1],{x:XX+s*1.6,z:1.15});
 act(AN,{x:XX,z:2.55,y:.84+Math.abs(Math.sin(t*8))*.16,la:2.5+Math.sin(t*14)*.25,ra:2.5-Math.sin(t*14)*.25,lz:.5,rz:.5,wide:1.8,talk:.35,brow:-.5});cam([XX,3,mix(12.2,11.3,k)],[XX,2.75,2.4]);ui(()=>pow(t,an,...scr(XX,3.4,2.8),1));return{sx:xa}});
S3.forEach((_,i)=>sfx('pop',th+i*.1,.9,{f:380+i*90}));for(let i=0;i<3;i++)sfx('thud',pk+.1+i*.1,.6);sfx('zip',pk-.1,.8);sfx('tada',an,.6)}
const PO=[P.box(.12,4.4,.12,0x7a5236),P.box(.12,4.4,.12,0x7a5236)];

// 10 the moving man
const gl=s=>{const c=0xf4a33b,g=P.grp();bx(g,1.5,1.5,.6,c);bx(g,1.3,.5,.66,0xe4572e,0,-.95);bx(g,1.36,.12,.7,0xffffff,0,-.8);bx(g,.95,.7,.06,0xd9822b,0,-.05,.31);g.f=[];for(let i=0;i<4;i++){const f=G(g,-.56+i*.375,.72);bx(f,.33,1.05-(i==0||i==3?.2:0),.5,c,0,.48);g.f.push(f)}const th=G(g,s*.7,-.25);bx(th,.62,.36,.5,c,s*.22,0);th.rotation.z=s*1;return g},GL=gl(1),GR=gl(-1);
{const lk=W_(10,'look'),bs=W_(10,'boss'),mi=W_(10,'mi'),of=W_(10,'off'),bb=W_(10,'bomb'),g=W_(10,'gloves');
const crew=(t)=>{van(YX-5.6,YZ,0,1.75);[[BA,-.86,-.7],[HA,0,-.15],[BR,.86,-.7]].forEach(([p,u,d],i)=>act(p,at({u,d:d-2.35,y:i==1?1.02:1.12,sit:1,wide:1.7,talk:.15,la:.3,ra:i==2?2.2+Math.sin(t*10)*.3:.3,lz:-.05,rz:.05,brow:-.4,hz:Math.sin(t*4+i)*.1})))};
shot(L(10),mi-.12,(t,k)=>{crew(t);const c=io(seg(t,bs-.3,bs+.1)),tn=io(seg(t,lk-.1,lk+.15));act(MV,at({u:-1.55,d:1.6,r:mix(-.2,.75,tn),la:0,ra:0,...say(t,bs,mi),brow:.3,hx:.06,sweat:1,lean:.1*c,blink:t>bs-.35&&t<bs-.22}));
 act(JS,at({u:1.55,d:1.6,r:-.65,brow:-1,wide:.55,talk:.2,sq:1-.06*k,sweat:1,big:1.3,px:-.6,hz:Math.sin(t*20)*.02}));ycam(mix(12.8,mix(12,11.4,k),c),2.7,2.3);return{sx:YX}});
shot(mi-.12,L(99),(t,k)=>{const up=back(seg(t,bb-.05,bb+.22)),th=back(seg(t,g-.1,g+.08)),D=2.2;van(YX-5.6,YZ,0,0);
 act(JS,at({u:1.25,d:-.6,r:-.2,brow:-1,wide:1.6,talk:t>g?1:.3,la:0,ra:0,hx:.1}));{const f=seg(t,E(10)+.45,E(10)+.8);JS.rotation.set(-1.5*f*f,PI/2,0,'YXZ');if(f==0)JS.rotation.order='XYZ'}
 act(MV,at({u:0,d:D,la:.2+up*1.2,ra:.2+up*1.2,lz:.1+up*.2,rz:.1+up*.2,...say(t,mi,E(10)),brow:t>bb?-1:.4,wide:t>E(10)?.7:1.3,hz:t<bb?Math.sin(t*6)*.07:0,hx:.02,sweat:1,big:1.4,blink:t>E(10)+.7&&t<E(10)+.84}));
 const s=.42+.05*th,wig=t>E(10)+.15;[[GL,-1],[GR,1]].forEach(([o,sd])=>{put(o,{x:YX+D+.5+.2*th,y:mix(-.6,2.05,up)+(wig?0:Math.sin(t*30)*.015),z:YZ-sd*(.82+.02*th),r:PI/2,rz:0,rx:sd*.08,s,vis:t>bb-.08});o.f.forEach((f,i)=>f.rotation.x=wig?Math.max(0,Math.sin((t-E(10))*9-i*.8))*.5:0)});
 if(t>g)burst(t,g,YX+D-.6,3.5,YZ,{c:0xcfc3b0,n:18,s:.8,d:.8});ycam(D+mix(6.8,5.7,io(seg(t,mi,g)))-.15*seg(t,g,L(99)),2.5,2.3,shake(t,g,.12,.45));ui(()=>pow(t,g,...scr(YX+D+1,2.4,YZ),1.5));return{sx:YX}});
sfx('creak',lk,.6);silence(bs-.4,L(99));sfx('whoosh',bb-.05,.5);sfx('slam',g+.02,.6);sfx('thud',E(10)+.8,.7);sfx('cricket',E(10)+1.1,1);}
