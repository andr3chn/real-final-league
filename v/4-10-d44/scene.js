const J=manager('Jake'),JM=manager('Jake',{mask:1}),TH=manager('Thomas'),KID=extra('kid'),KY=player('kyrie'),AD=player('davis'),IN=player('ingram'),MK=player('markkanen'),BM=player('bam'),BR=player('brunson'),AL=player('allen'),DI=player('diabate');
const X=HOME.Jake.position.x,Z=2;
// the mask puffs while he talks (mask box = third child from the end of the head)
const MSK=JM.h.children[JM.h.children.length-3];MSK.material=m(0x86cfe8);const jm=p=>{act(JM,p);const k=p.talk||0;MSK.scale.set(1+.05*k,1+.28*k,1+.35*k);return JM};
const att=(g,o,x,y,z)=>{ACT.splice(ACT.indexOf(o),1);o.visible=true;g.add(o);o.position.set(x,y,z);return o};
const cyl=(p,a,b,h,c,x,y,z,n=16)=>{const q=new T.Mesh(new T.CylinderGeometry(a,b,h,n),m(c));q.position.set(x,y,z);q.castShadow=true;p.add(q);return q};
// ---- time machine
const TM=P.grp();{const c=0x2aa7a0,d=0x1b2550;bx(TM,3,.24,2.5,0x3a4150,0,.12);bx(TM,2.8,3.7,.2,d,0,2,-1.1);for(const s of[-1,1]){bx(TM,.3,3.8,2.3,c,s*1.35,2,0);bx(TM,.34,.18,2.34,0xffc928,s*1.35,.9,0);bx(TM,.34,.18,2.34,0xffc928,s*1.35,3,0);bx(TM,.09,1,.09,0xd6dade,s*1.1,5.2,0);const b=new T.Mesh(new T.IcosahedronGeometry(.2,1),glow(s<0?0xff5a7a:0x7be07b));b.position.set(s*1.1,5.75,0);TM.add(b)}
 bx(TM,3.1,.75,2.5,c,0,4.25);bx(TM,2.2,.2,2,0xffc928,0,4.7);att(TM,P.text('TIME MACHINE',2.7,.52,{bg:'#151a35',c:'#ffe066',edge:'#ffc928'}),0,3.99,1.27);
 for(let i=0;i<14;i++)bx(TM,.12,.12,.05,glow([0xffe066,0x7be07b,0xff5a7a,0x9fe3ff][i%4]),-1+(i%7)*.33,2.9+(i>6)*.35,-.97);
 TM.ck=att(TM,P.clock(),0,5.35,.1);TM.pv=G(TM,-1.18,.24,1.12);bx(TM.pv,2.36,3.6,.14,0xffc928,1.18,1.8);bx(TM.pv,1.5,1.3,.06,0x9fd8ef,1.18,2.3,.07);bx(TM.pv,.14,.5,.16,0x3a4150,2.1,1.3,.1);
 const l=new T.PointLight(0xfff0b0,1.6,6,1);l.position.set(0,3.3,1);TM.add(l);TM.li=l}
const tm=(p={},op=0)=>{put(TM,{x:X,z:Z,...p});TM.pv.rotation.y=-1.9*op;TM.pv.visible=op>=0;TM.li.visible=op!=0;const s=p.spin||.8;TM.ck.mh.rotation.z=-NOW*s*3;TM.ck.hh.rotation.z=-NOW*s};
const CON=P.grp();bx(CON,2,1.15,.7,0x3a4150,0,.57);bx(CON,2.1,.14,.85,0xffc928,0,1.2);cyl(CON,.62,.66,.12,0x15161a,0,1.32,0);const BT=cyl(CON,.5,.54,.34,0xe4232f,0,1.5,0);for(const s of[-1,1])bx(CON,.16,.16,.16,glow(s<0?0x7be07b:0x9fe3ff),s*.84,1.35,.2);
const SHEET=P.grp();bx(SHEET,3.4,4.9,2.8,0xe9e2d0,0,2.45);bx(SHEET,2.4,1.1,2,0xe9e2d0,0,5.4);for(let i=0;i<8;i++)bx(SHEET,.2,4.6,.12,0xd3cab4,-1.5+i*.43,2.3,1.42);bx(SHEET,3.6,.3,3,0xd3cab4,0,.15);
const PH=P.phone();
music({bpm:108,feel:'sneaky',key:-1});TAIL=2.4;

// 0 bonk, then the sheet flies off
{const f=W_(0,'find'),tt=W_(0,'time');
shot(0,tt-.12,(t,k)=>{const c=t<f;put(SHEET,{x:X+1.7,z:4,rz:hop(t,f,.35,.05)});act(J,{x:c?mix(X-2.5,X-1.05,seg(t,0,f)):X-1.05-.35*out(seg(t,f,f+.25)),z:5,r:c?.7:.6,walk:c?t*9:null,la:c?1.6:.5,ra:c?.2:.5,hx:c?.28:-.25,py:c?-1:.6,brow:c?0:-1,wide:c?.7:1.4,talk:c?0:.8,sq:1-.18*hop(t,f,.25,1),lean:c?.08:-.2*seg(t,f,f+.2)});if(c)hold(J,PH,'l',0,-.05,.12,[-.6,0,0]);else put(PH,{x:X-.6+(t-f)*.5,y:Math.max(.05,2+3.4*(t-f)-9*(t-f)**2),z:5.6,rz:(t-f)*9});
 cam([X-.95+shake(t,f,.15),2.7,mix(12.6,11.8,k)+1.8],[X-.95,2.3,4]);ui(()=>pow(t,f,...scr(X-.55,2.4,5.4),.9));return{sx:X}});
shot(tt-.12,L(1),(t,k,v)=>{const q=v;tm({y:0,sq:1},0);put(SHEET,{x:X+q*3,y:q*13,z:Z,rz:-q*1.4,vis:q<.8});act(J,{x:X-1.35,z:5.6,r:.35,hy:.25,hx:-.18,brow:-1,wide:1.5,talk:.8,la:2.4,ra:2.4,lz:.4,rz:.35,y:hop(t,tt+.25,.35,.4)});
 cam([X-.1+shake(t,tt,.1),2.4,mix(17,15.4,k)],[X-.1,2.9,3]);ui(()=>pow(t,tt,...scr(X,4.3,3.3),1.5));return{sx:X}});
sfx('steps',.1,.7,{n:6,gap:.28});sfx('bonk',f,1);sfx('whoosh',tt-.1,.8);sfx('tada',tt+.1,.7);sfx('sparkle',tt+.5,.7)}

// 1 button, VOOM, door
{const p=W_(1,'press'),b=W_(1,'button'),v0=W_(1,'voom'),o=W_(1,'open');
shot(L(1),v0-.1,(t,k)=>{const d=seg(t,b-.12,b),up=seg(t,L(1),p);tm({},-1);put(CON,{x:X,z:Z+1.5});BT.position.y=1.5-.17*d;act(J,{x:X,z:Z+.35,y:.24,r:0,ra:mix(1.1,mix(2.7,1.18,d*d),up),rz:mix(0,-.32,d),la:.4,lz:.2,hx:.22,py:-.9,brow:t<b?.5:-1,wide:1.5,talk:t<b?.15:.9,lean:.3*d,hz:Math.sin(t*6)*.06,sweat:0});
 cam([X+shake(t,b,.12),3.3,mix(12.6,11.2,k)],[X,1.65,Z+.6]);ui(()=>pow(t,b,...scr(X,1.7,Z+1.7),.9));return{sx:X}});
shot(v0-.1,L(2),(t,k,v)=>{const j=1-seg(t,v0+.7,o),op=out(seg(t,o-.12,o+.3));tm({x:X+Math.sin(t*61)*.13*j,y:Math.abs(Math.sin(t*19))*.45*j,rz:Math.sin(t*23)*.09*j,s:[1+.12*Math.sin(t*31)*j,1-.12*Math.sin(t*31)*j,1],spin:1+9*j},op);
 if(t>o-.1)jm({x:X,z:Z-.2,y:.26,brow:-.7,la:.1,ra:.1,hy:Math.sin(t*3)*.15,blink:t>o+.9&&t<o+1.05});
 if(t<o-.1)burst(t,v0+.02,X,1.5,Z+1.6,{c:0xffe066,n:26,s:1.5,d:1.1,u:2.4});else burst(t,o-.1,X,.8,Z+1.7,{c:0xf4f6f8,n:26,s:1,d:1.3,g:.35});
 cam([X+shake(t,v0,.35,.9),2.8,mix(17,14.6,k)],[X,2.9,Z]);ui(()=>{flash(t,v0,.45);flash(t,v0+.55,.25,'255,240,150');pow(t,v0,...scr(X,2.6,Z+1.4),2);pow(t,v0+.3,...scr(X-1.2,4,Z+1.4),1.2)});return{sx:X}});
sfx('riser',v0-.8,.7,{d:.7});sfx('click',b,1.2);sfx('boom',v0,1.1);sfx('zap',v0+.08,.9);sfx('zap',v0+.55,.6);sfx('creak',o-.1,.8);sfx('whoosh',o,.5)}

// 2 steps out, three huge landings
{const lk=W_(2,'look'),ns=[W_(2,'kyrie'),W_(2,'ad'),W_(2,'ingram')],ps=[KY,AD,IN],px=[X+3.4,X-4.6,X+5.2],sd=[-1,1,-1];
shot(L(2),ns[0]-.42,(t,k)=>{const w=seg(t,L(2)+.05,lk-.15);tm({},1);jm({x:X,z:mix(Z-.2,Z+3.2,w),y:.26*(1-seg(w,.3,.5)),walk:w<1?t*8:null,hy:w<1?0:Math.sin((t-lk)*5)*.85,px:w<1?0:Math.sin((t-lk)*5),brow:-.8,ra:w<1?0:2.1,rz:-.3});cam([X,2.6,mix(14.4,13.2,k)],[X,2.35,4]);return{sx:X}});
ps.forEach((p,i)=>{const h=ns[i],a=h-.42,b=i<2?ns[i+1]-.42:L(3),c=px[i],s=sd[i];shot(a,b,(t,k)=>{if(i!=1)tm({},1);const f=seg(t,h-.3,h),l=t>h;act(p,{x:c-s*.45,z:5,y:9*(1-f*f)+hop(t,h+.14,.28,.25),vis:f>0,r:s*-.1,la:l?[1.2,2.75,.3][i]:2.9,ra:l?[1.2,2.75,2.6][i]:2.9,lz:l?[-.25,.35,.5][i]:.3,rz:l?[-.25,.35,.3][i]:.3,sq:1-.35*hop(t,h,.26,1),wide:1.5,talk:l?.25:0,brow:-.3,hz:l?Math.sin((t-h)*4)*.07:0});
  const fly=[.5,.9,1.4][i];jm({x:c+s*1.45,z:4.6,r:-s*.85,y:hop(t,h,.4+.1*i,fly),la:l?2.7:.4,ra:l?2.7:.4,lz:.4,rz:.4,brow:-1,hx:l?-.12:-.4,py:l?0:1,hz:l?s*.15*Math.sin((t-h)*9)*(1-seg(t,h,h+.9)):0});
  burst(t,h,c-s*.45,.1,5.5,{c:0x8fd46a,n:24,s:1.1,d:.8});cam([c+shake(t,h,.22+.08*i,.5),2.5,mix(14.6,13.5,k)],[c,2.4,4.4]);ui(()=>pow(t,h,...scr(c-s*.45,.5,5.5),1.3));return{sx:c}});sfx('whoosh',h-.32,.6);sfx(i==2?'boom':'slam',h,1)});
sfx('steps',L(2)+.1,.8,{n:4,gap:.27});sfx('gasp',ns[0]+.35,.6)}

// 3 star eyes, podium, the world
const star=()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=i/10*TAU+Math.PI/2,r=i%2?.1:.23;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}return new T.Mesh(new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false}),glow(0xffd21f))};
const EYE=P.grp(),ST=[-1,1].map(s=>{const q=star();q.position.x=s*.2;EYE.add(q);return q});const eyes=(k,t)=>{hold(JM,EYE,'head',0,-.48,.44);ST.forEach((q,i)=>{q.scale.setScalar(Math.max(.01,k*(1.05+.14*Math.sin(t*13+i))));q.rotation.z=Math.sin(t*4)*.25})};
const POD=P.grp();[[-1.6,1.0],[0,1.5],[1.6,1.0]].forEach(([x,h],i)=>{bx(POD,1.58,h,1.4,[0xd6dade,0xffc928,0xe08a4b][i],x,h/2);bx(POD,.5,.5,.05,0xffffff,x,h-.4,.72)});
const EARTH=P.grp();{const e=new T.Mesh(new T.IcosahedronGeometry(1,2),m(0x2f8fe6));e.castShadow=true;EARTH.add(e);for(let i=0;i<16;i++){const a=i*2.4,y=1-2*(i+.5)/16,r=Math.sqrt(1-y*y),b=bx(EARTH,.5+rnd(i)*.3,.4+rnd(i+4)*.3,.16,0x57b85f,Math.cos(a)*r*.95,y*.95,Math.sin(a)*r*.95);b.lookAt(0,0,0)}}
{const br=W_(3,'bright'),la=W_(3,'lawd'),be=W_(3,'best'),wo=W_(3,'world');
shot(L(3),la-.1,(t,k)=>{const e=back(seg(t,br,br+.25));tm({},1);jm({x:X,z:6,hy:t<br?Math.sin(t*4)*.5:0,px:t<br?Math.sin(t*4):0,brow:-1,la:1.9*e,ra:1.9*e,lz:-.35*e,rz:-.35*e,sq:1+.03*Math.sin(t*26)*e});if(e>0)eyes(e*1.15,t);cam([X,2.6,mix(12.6,10.9,io(k))],[X,2.15,6]);ui(()=>{if(t>br){pow(t,br,...scr(X-.2,2.35,6.4),1);pow(t,br+.12,...scr(X+.2,2.35,6.4),1)}});return{sx:X}});
shot(la-.1,L(4),(t,k)=>{const u=back(seg(t,be-.1,be+.25)),g=back(seg(t,wo-.08,wo+.25));tm({z:.6},1);put(POD,{x:X,z:4,y:-1.6*(1-u)});[[IN,-1.6,1.0],[AD,0,1.5],[KY,1.6,1.0]].forEach(([p,x,h],i)=>act(p,{x:X+x,z:4,y:h*u+hop(t,wo+i*.07,.35,.35),la:t>be?2.7:.3,ra:t>be?2.7:.3,lz:.2,rz:.2,wide:1.5,talk:.3,brow:-.3}));
 jm({x:X,z:7,y:0+hop(t,la,.3,.35)+hop(t,wo,.35,.5),la:2.75,ra:2.75,lz:.55,rz:.55,hx:-.08,hz:Math.sin(t*8)*.08,...say(t,la,E(3)),brow:-1});eyes(1,t);if(g>0)put(EARTH,{x:X,y:5.9,z:4,s:Math.max(.01,g)*1.05,r:t*1.6,rz:.3});
 cam([X+shake(t,wo,.14),3.3,mix(19.4,18.2,k)],[X,1.9,4]);ui(()=>pow(t,wo,...scr(X,5.9,4.8),1.5));return{sx:X}});
sfx('sparkle',br,1);sfx('dingding',br+.05,.5);sfx('slideup',be-.15,.5);sfx('pop',wo,1);sfx('cheer',wo+.35,.45,{d:1.2})}

// 4 Thomas, sweet as sugar, and the contract
const HEART=[0,1,2,3,4,5].map(()=>{const g=P.grp();for(const s of[-1,1])bx(g,.2,.2,.1,0xff4f7b,s*.1,.3);bx(g,.4,.18,.1,0xff4f7b,0,.17);bx(g,.2,.12,.1,0xff4f7b,0,.03);return g});
const TAB=P.table(0xb98a5a,3.4,2),CT=P.text(['DEAL!','no refunds','x _______'],1.7,1.7,{bg:'#fffdf2',edge:'#3fa66a',d:.04}),PEN=P.grp();bx(PEN,.13,.95,.13,0x2f6fb5,0,.6);bx(PEN,.09,.16,.09,0xffd23f,0,.06);const SIG=P.grp();for(let i=0;i<7;i++)bx(SIG,.19,.05,.03,0x1b3fa0,-.42+i*.14,(i%2)*.05).rotation.z=i%2?.9:-.9;
const XT=X-4.6;
{const ye=W_(4,'yes'),bs=W_(4,'best'),ju=W_(4,'jus'),si=W_(4,'sign');
const sweet=(a,b,cl)=>shot(a,b,(t,k)=>{act(TH,{x:XT-.85,z:5.2,r:.25,hz:-.18+.05*Math.sin(t*3),la:1.75,ra:1.75,lz:-.4,rz:-.4,...say(t,ye,ju),wide:1.7,brow:-.7,px:t>bs+.3?-1:.6,blink:(t>ye-.3&&t<ye-.05),y:hop(t,bs,.3,.25)});jm({x:XT+1.0,z:5,r:-.4,la:.3,ra:2.6,rz:.25,brow:-1,hz:.1,y:Math.abs(Math.sin(t*7))*.16});eyes(1,t);
 HEART.forEach((h,i)=>{const q=(t*.7+i*.17)%1;put(h,{x:XT-1.9+rnd(i)*2,y:2.8+q*1.7,z:4.4,s:.8*Math.min(1,q*5)*(1-seg(q,.75,1))+.01,rz:Math.sin(t*4+i)*.3})});if(cl)cam([XT-.45+shake(t,bs,.08),2.7,mix(11.6,10.7,k)],[XT-.45,2.2,5]);else cam([XT,2.6,mix(14.6,13.4,k)],[XT,2.35,5]);return{sx:XT}});sweet(L(4),bs-.12,0);sweet(bs-.12,ju-.15,1);
shot(ju-.15,L(5),(t,k)=>{const q=out(seg(t,ju,ju+.35)),pn=out(seg(t,si-.1,si+.2)),sg=seg(t,si+.45,si+.85),w=t>si+.35?Math.sin(t*34)*.1*(1-seg(t,si+.85,si+.95)):0;put(TAB,{x:XT,z:6});act(TH,{x:XT-.75,z:4.5,r:.15,lean:.32,hx:-.2,la:.4,ra:mix(.6,1.45,q),rz:-.25,...say(t,ju,E(4)),wide:1.8,brow:-.6,px:.7});put(CT,{x:XT-.1,y:1.22,z:mix(5.3,7,q),rx:-1.15,rz:mix(.5,.03,q),s:.86});
 jm({x:XT+1.05,z:4.8,r:-.2,lean:.35,hx:.12,la:.3,ra:1.25,rz:-.35,brow:-.8,py:-.6});eyes(1,t);const sx=XT-.35+sg*.75;put(PEN,{x:mix(XT-1.4,t>si+.35?sx+.1:XT+.55,pn),y:1.55+w*.5,z:7.15,rz:-.5+w,rx:.3,vis:pn>0});if(sg>0){put(SIG,{x:XT+.12,y:1.47,z:6.78,rx:-1.15,s:[Math.max(.01,sg),1,1]});}
 cam([XT,4.4,mix(15.4,14.5,k)],[XT,1.8,5.4]);return{sx:XT}});
sfx('aww',ye+.1,.5);sfx('slide',ju,.9);sfx('tick',si,.8);sfx('scratch',si+.45,.6)}

// 5 out of the hedge, then tiptoe
const HG=P.grp();for(let i=0;i<9;i++)bx(HG,.85,1.3+rnd(i)*.25,1,[0x3f9a55,0x4aa860][i%2],-3.2+i*.8,.65);for(let i=0;i<10;i++)bx(HG,.16,.16,.1,[0xffd23f,0xff6b6b,0xffffff][i%3],-3+i*.66,.5+rnd(i+4)*.7,.52);
const XH=-1.2;
{const n=[W_(5,'bam'),W_(5,'brunson'),W_(5,'jarrett')],wk=W_(5,'walk'),s1=W_(5,'soft'),s2=W_(5,'soft',1);
shot(L(5),wk-.15,(t,k)=>{put(HG,{x:XH,z:4.4,rz:Math.sin(t*38)*.012*(t<n[0]?1:.3)});[[BM,-1.5],[BR,0],[AL,1.5]].forEach(([p,x],i)=>{const u=back(seg(t,n[i]-.08,n[i]+.2));act(p,{x:XH+x,z:3.3,y:mix(-3,i==1?1.05:.7,u),vis:t>n[i]-.1,brow:-1,wide:.5,hy:Math.sin(t*4+i)*.3*(t>n[i]+.4),px:Math.sin(t*4+i),la:.6,ra:t>n[i]+.3?2.1:.6,rz:-.35});});
 const i=t<n[1]?-1:t<n[2]?0:1;act(TH,{x:XH,z:6.4,y:-.95,r:0,hy:t<n[0]-.2?Math.sin(t*9)*.7:mix(0,i*.7,seg(t,n[0]-.1,n[0]+.2)),la:i<=0?2.2:.4,lz:.5,ra:i>=0?2.2:.4,rz:.5,wide:.6,brow:-.6,px:i});burst(t,n[t<n[1]?0:t<n[2]?1:2],XH+[-1.5,0,1.5][t<n[1]?0:t<n[2]?1:2],1.5,4.6,{c:0x57b85f,n:12,s:.6,d:.6});
 cam([XH,2.9,mix(16.6,15.6,k)],[XH,1.5,4]);return{sx:XH}});
shot(wk-.15,L(6),(t,k)=>{const st=t*6.2,B=[TH,BR,BM,DI,AL],adv=(t-wk)*.95;B.forEach((p,i)=>act(p,{x:XT+1.3-i*.98+adv*.3,z:8.2-i*1.35+adv,r:.35,walk:st+i*1.2,y:Math.abs(Math.sin(st+i*1.2))*.16,lean:.24,la:1.95,ra:1.95,lz:-.12,rz:-.12,hy:i?0:Math.sin(t*3.5)*.5-.2,px:Math.sin(t*3.5+i),brow:-.8,wide:i?.6:1.5}));
 jm({x:XT+3.4,z:1.8,r:Math.PI-.3,y:Math.abs(Math.sin(t*8))*.25,la:2.8,ra:2.8,lz:.3,rz:.3});const dx=(t-wk)*.28,dz=(t-wk)*.9;cam([XT+.2+dx,3.6,19.4+dz],[XT+.2+dx,2.0,5+dz]);ui(()=>bubble(t,s1+.1,s2-.1,'shhh',head(TH),{dx:-120,dy:60,z:48}));return{sx:XT}});
n.forEach((x,i)=>sfx('pop',x,.9,{f:380+i*90}));[0,1,2,3,4,5].forEach(i=>sfx('step',wk+i*.45,.45));hush(wk,L(6))}

// tarp over a mysterious lump, riding along since the time machine
const TARP=P.grp();for(let i=0;i<14;i++){const b=bx(TARP,1.1+rnd(i)*.3,.8+rnd(i+2)*.35,1.05,[0x3a7ca5,0x4488b2][i%2],-1.3+(i%7)*.44,.45+rnd(i+6)*.1,i<7?-.5:.5);b.rotation.set(rnd(i)*.3,0,(rnd(i+1)-.5)*.4)}bx(TARP,.1,1.35,2.2,0xf2d08a,-.7,.5);bx(TARP,.1,1.35,2.2,0xf2d08a,.7,.5);
const TROPHY=P.grp();{const g=G(TROPHY);bx(g,.7,.2,.5,0x8a4f2c,0,.1);bx(g,.16,.3,.16,0xffc928,0,.35);cyl(g,.42,.22,.6,0xffd23f,0,.8,0);cyl(g,.36,.36,.02,0xb8860b,0,1.11,0);for(const s of[-1,1]){bx(g,.08,.4,.1,0xffc928,s*.55,.85);bx(g,.16,.08,.1,0xffc928,s*.46,1.03);bx(g,.16,.08,.1,0xffc928,s*.46,.67)}att(g,P.text('#1?',.42,.3,{bg:'#ffffff',d:.03}),0,.65,.4)}
const RM=room({wall:0xbfd9ee,floor:0xb98a5a,window:-3.4,rug:0xe76f51,h:11}),CX=RM.x+.1,CAL=P.grp();att(CAL,P.text(['~2020','2026'],1.7,1.75,{bg:'#fffdf5',edge:'#e4335a'}),0,0,0);bx(CAL,1.7,.36,.12,0xe4335a,0,1.92,0);for(const s of[-1,0,1])bx(CAL,.09,.26,.16,0xd6dade,s*.55,2.08,.02);
RM.children.forEach(o=>{if(Math.abs(o.position.x)==5)o.castShadow=false});bx(RM,10,.2,9,0xb98a5a,0,-.1,9.8);const CH=P.chair(),cal=()=>{put(RM,{x:RM.x});put(CAL,{x:CX,y:1.72,z:-3.36});put(CH,{x:CX-1.45,z:-2.2})};
// 6 drive home; championship
{const c=W_(6,'championship'),co=W_(6,'come'),hm=W_(6,'home');
shot(L(6),c-.12,(t,k)=>{const x=mix(X+7,X-1.5,k),bp=Math.abs(Math.sin(t*11))*.09;drive(truck,x,{yaw:.75,y:bp});truck.seats=[[-1.3,1.6,.3],[.5,2.0,.5],[2.3,2.0,.5],[.3,2.6,-.6],[2.1,2.6,-.6]];truck.updateMatrixWorld(true);const w=truck.localToWorld(new T.Vector3(1.35,1,0));put(TARP,{x:w.x,y:w.y,z:w.z,r:.75});ride(JM,truck,0,{turn:.7,la:1.3,ra:2.7+Math.sin(t*12)*.2,rz:.5,brow:-.9});JM.visible=true;eyes(1,t);
 [KY,IN,AD,MK].forEach((p,i)=>ride(p,truck,i+1,{turn:.8,la:i%2?2.6:.8,ra:i%2?.8:2.6,lz:.2,rz:.2,wide:1.5,talk:.3,y:Math.abs(Math.sin(t*11+i))*.12,hz:Math.sin(t*7+i)*.1}));cam([x+.3,3.6,mix(23.6,22.8,k)],[x+.1,2.75,9.6]);return{sx:x}});
shot(c-.12,L(7),(t,k)=>{cal();[[KY,-1.6],[AD,0],[IN,1.6]].forEach(([p,x],i)=>act(p,{x:CX+x,z:-1.4,y:(i==1?1.65:1.1)+Math.abs(Math.sin(t*7+i))*.25,la:2.7,ra:2.7,lz:.15,rz:.15,wide:1.5,talk:.4}));put(POD,{x:CX,z:-1.4,s:[1,1.1,1]});
 const u=back(seg(t,c-.05,c+.2));jm({x:CX,z:1.6,y:-.35+hop(t,co,.35,.5),la:2.9,ra:2.9,lz:-.12,rz:-.12,...say(t,c,E(6)),brow:-1,hz:Math.sin(t*9)*.08});eyes(1,t);put(TROPHY,{x:CX,y:mix(1.6,2.5,u)+hop(t,co,.35,.5),z:1.7,rz:Math.sin(t*9)*.12,s:.9});cam([CX+shake(t,co,.1),2.9,mix(14.4,13.2,k)],[CX,2.2,0]);ui(()=>{confetti(t,c,99,70)});return{sx:CX}});
sfx('engine',L(6),.6,{d:1.8});sfx('horn',hm-.1,.5);sfx('tada',c-.1,.7);sfx('cheer',co+.1,.5,{d:1.4})}
// 7 the kid checks the calendar
const kid=(p)=>act(KID,{x:CX-1.45,y:.78,z:-2.1,...p});
{const lk=W_(7,'look'),ca=W_(7,'calendar'),d=W_(7,'daddy'),a=W_(7,'a',0),y=W_(7,'year');
shot(L(7),d-.15,(t,k)=>{cal();const q=t>ca+.75;kid({r:q?.25:1.15,hy:q?-.1:.35+Math.sin(t*5)*.06,la:0,ra:t>lk&&!q?1.7:0,rz:.1,brow:q?.5:-.9,px:q?0:.8,blink:q&&t<ca+1,wide:.7,talk:q?0:.2,hx:-.05});const z=io(seg(t,ca-.3,ca+.25));cam([CX-.55+.15*z,2.7,mix(6.6,5.2,z)-.2*k],[CX-.6+.1*z,2.2,-3]);return{sx:CX}});
shot(d-.15,y-.45,(t,k)=>{cal();kid({r:.55,...say(t,d,E(7)),brow:.45,hx:-.12,la:.1,ra:.1});jm({x:CX+1.35,z:-1.2,y:Math.abs(Math.sin(t*8))*.3,la:2.9,ra:2.9,lz:-.1,rz:-.1,hz:Math.sin(t*9)*.1,brow:-1});eyes(1,t);put(TROPHY,{x:CX+1.35,y:2.85+Math.abs(Math.sin(t*8))*.3,z:-1.1,rz:Math.sin(t*9)*.12});cam([CX-.5,2.7,mix(5,4.1,k)],[CX-.55,2.05,-2.4]);ui(()=>confetti(t,W_(6,'championship'),99,45));return{sx:CX}});
shot(y-.45,L(8),(t,k)=>{cal();const f=t>y;kid({r:.4,...say(t,y-.45,E(7)),brow:.8,hx:-.08,ra:0,la:1.9,lz:.5-1.0*0,hz:.12,blink:t>E(7)+.35&&t<E(7)+.5});jm({x:CX+1.35,z:-1.2,r:f?-.45:0,la:2.9,ra:2.9,lz:-.1,rz:-.1,brow:-1,hy:0,px:f?-1:0});if(!f)eyes(1,t);else eyes(1-seg(t,y,y+.2),t),EYE.visible=t<y+.2;put(TROPHY,{x:CX+1.35,y:2.85,z:-1.1});
 cam([CX+shake(t,y,.08),2.7,mix(8,7.1,k)],[CX,2.35,-2]);return{sx:CX}});
sfx('pop',ca+.75,.4);sfx('scratch',y+.05,.7);silence(y,L(9));sfx('cricket',E(7)+.15,.7)}

// 8 stop. truck.
const XR=X-1.3,ZR=5,tk=()=>drive(truck,XR-1.35,{z:ZR,spin:0});
{const s=W_(8,'stop'),lk=W_(8,'look');
shot(L(8),lk-.15,(t,k)=>{cal();const q=t-s-.25,y=q<0?2.85:Math.max(.05,2.85-9*q*q);jm({x:CX+.9,z:1.2,la:mix(2.9,.6,seg(t,s+.35,s+.8)),ra:mix(2.9,.6,seg(t,s+.35,s+.8)),lz:-.05,rz:-.05,brow:-1,px:Math.sin(Math.max(0,t-s-.4)*8),sq:1-.05*k,sweat:1,big:1.3,blink:t>s+1&&t<s+1.12});kid({r:.6,brow:.6,x:CX-1.1,z:-1.4});put(CH,{x:CX-1.1,z:-1.5});put(TROPHY,{x:CX+.9+(q>0?.5*Math.min(q,.6)*2:0),y,z:2.3,rz:q>0?-Math.min(q*4,1.5):0});cam([CX+.35,2.6,mix(9.6,8.4,k)],[CX+.35,2.3,0]);return{sx:CX}});
shot(lk-.15,L(9),(t,k)=>{const l=seg(t,lk,lk+.5);tk();const r=W_(8,'truck'),pk=t>r;put(TARP,{x:XR,y:1,z:ZR,s:[1.05,.78+.06*Math.sin(t*22)*(t>r-.4),1],r:0});jm({x:XR,z:ZR-1.9,y:.8,r:0,lean:.25*l,hx:.12*l,py:-1.2*l,la:1.35*l,ra:1.35*l,lz:.15,rz:.15,brow:pk?-1:.4,sweat:1,big:1.3});
 const q=t-r-.15;if(q>0){const h=q<.55?1.9+6*q-10.9*q*q:1.9;put(ONE,{x:XR+1.05,y:q<.55?h:1.85,z:ZR+.55,rx:q<.55?q*11.4:Math.PI/2*4,rz:0,s:1.25})}
 cam([XR,3.5,mix(15.8,14.6,k)],[XR,2.1,ZR-1]);return{sx:XR}});
sfx('drop',s+.2,.6);sfx('bonk',s+.85,.8);sfx('creak',lk+.2,.5);sfx('pop',W_(8,'truck')+.15,1)}
const ONE=P.roll();

// 9 four hundred rolls, all of them really there
const N=400,ROL=P.grp(),IW=new T.InstancedMesh(new T.CylinderGeometry(.24,.24,.36,12),m(0xffffff),N),IC=new T.InstancedMesh(new T.CylinderGeometry(.085,.085,.372,8),m(0xb08a62),N);for(const i of[IW,IC]){i.frustumCulled=false;i.castShadow=i.receiveShadow=true;ROL.add(i)}
const PILE=[];for(let j=0;j<9&&PILE.length<N;j++){const Rj=3.25-j*.38,n=Math.round(Rj*Rj*Math.PI/.265);for(let i=0;i<n&&PILE.length<N;i++){const r=Rj*Math.sqrt((i+.5)/n),a=i*2.39996+j;PILE.push([Math.cos(a)*r,.22+j*.38,Math.sin(a)*r])}}
const O3=new T.Object3D();
function rolls(t,a,d,jit=0){put(ROL,{x:XR,z:ZR});for(let i=0;i<N;i++){const p=PILE[i],s=a+d*(i/N),k=(t-s)/(.75+rnd(i)*.25);if(k<0){O3.position.set(0,-9,0);O3.scale.setScalar(.01)}else{const q=Math.min(1,k),h=5+rnd(i+2)*3;O3.position.set(p[0]*q,mix(1.3,p[1],q)+4*h*q*(1-q)+(q==1?Math.sin(t*50+i)*jit:0),p[2]*q);O3.scale.setScalar(1);O3.rotation.set(rnd(i+5)*6+(1-q)*9,rnd(i+7)*6,rnd(i+9)*6+(1-q)*6)}O3.updateMatrix();IW.setMatrixAt(i,O3.matrix);IC.setMatrixAt(i,O3.matrix)}IW.instanceMatrix.needsUpdate=IC.instanceMatrix.needsUpdate=true}
{const f=W_(9,'four'),b=W_(9,'bomb'),tp=W_(9,'toilet'),pp=W_(9,'paper');
shot(L(9),b-.1,(t,k)=>{const v=t-f;tk();truck.rotation.z=v>0?Math.sin(t*40)*.02:0;put(TARP,{x:XR+Math.max(0,v)*3,y:1+Math.max(0,v)*14,z:ZR-Math.max(0,v)*2,rz:-Math.max(0,v)*2,vis:v<1});jm({x:XR+1.45*out(seg(t,f,f+.35)),z:ZR-2.1,y:.35+hop(t,f,.4,.5),la:2.8,ra:2.8,lz:.5,rz:.5,brow:-1,hx:-.25,py:1,hz:Math.sin(t*20)*.08});rolls(t,f-.02,1.5);cam([XR+shake(t,f,.25,1.2),mix(3.5,3.9,k),mix(16.5,19.5,out(k))],[XR,mix(2.6,3.4,k),ZR-1]);ui(()=>{flash(t,f,.15);pow(t,f,...scr(XR,2.6,ZR),2)});return{sx:XR}});
shot(b-.1,L(99),(t,k)=>{tk();rolls(t,f-.02,1.5,.025*(1-seg(t,tp,tp+.2)));const u=back(seg(t,tp-.08,tp+.18));jm({x:XR,z:ZR+1.25,y:mix(-2.2,.1,u),vis:u>0,brow:-1,px:t>E(9)+.9?1:0,hz:.08*Math.sin((t-tp)*3)*(t<E(9)),blink:t>E(9)+.45&&t<E(9)+.58||t>E(9)+1.5&&t<E(9)+1.62,la:0,ra:0});
 const z0=pp+.35,q=seg(t,z0-.35,z0);if(q>0)put(ONE,{x:XR+.02,y:mix(9,2.93,q*q)+hop(t,z0,.2,.2),z:ZR+1.25,s:1.25});
 act(KID,{x:XR+1.75,z:ZR+1.5,y:mix(-1.4,1.45,back(seg(t,tp+.12,tp+.38))),vis:t>tp+.12,r:-.35,hy:t>E(9)+.6?.3:-.35,brow:.5,wide:.8,la:0,ra:0});if(u>0&&t<tp+.7)burst(t,tp-.05,XR,2.2,ZR+1.6,{c:0xffffff,n:14,s:.7,d:.7});
 const zz=io(seg(t,tp-.2,tp+.3));const c2=io(seg(t,z0+.1,E(9)+1.7)),cx=XR+.25+.5*c2;cam([cx+shake(t,b,.12)+shake(t,z0,.05,.3),mix(3.8,3.5,zz)-.2*c2,mix(20.5,17,zz)-2.6*c2],[cx,mix(2.6,2.2,zz)-.1*c2,ZR]);return{sx:XR}});
sfx('boom',f,1);sfx('pop',f+.35,.5);[.6,.8,1,1.2,1.4].forEach((d,i)=>sfx('thud',f+d,.4));sfx('sting',b-.05,.8);sfx('pop',tp,.8);sfx('bonk',pp+.35,.6);sfx('sad',E(9)+.75,.8);hush(tp-.2,L(99))}
