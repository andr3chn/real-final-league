music({bpm:118,feel:'major',key:0});TAIL=2.4;
const X0=44,Z0=30,A=manager('Andre'),J=manager('James'),NB=extra('neighbour'),REF=extra('ref');
// seat order: 0 = front left, 1 = front right, 2 = second row left ...
const N10=['barnes','kawhi','quickley','clingan','hartenstein','lamelo','bridges','jjohnson','mcdaniels','dosunmu'],PL=N10.map(k=>player(k)),pl=k=>PL[N10.indexOf(k)];
// Kawhi never opens his mouth, all video long
const ac=(p,o)=>act(p,p===PL[1]?{...o,talk:0,wide:.8}:o);
const TA=['barnes','kawhi','quickley','bridges','hartenstein'],TJ=['jjohnson','mcdaniels','lamelo','clingan','dosunmu'];
const an=(o={})=>{ac(A,o);A.sh.position.y=.51+(o.up||0);return A};
/* ---------- set: running track on the green opposite the houses ---------- */
const TRK=P.grp();{const add=(w,d,c,y)=>{const a=w/2,b=d/2-a,sh=new T.Shape();sh.moveTo(a,-b);sh.lineTo(a,b);sh.absarc(0,b,a,0,Math.PI,false);sh.lineTo(-a,-b);sh.absarc(0,-b,a,Math.PI,TAU,false);const q=new T.Mesh(new T.ShapeGeometry(sh,24),m(c));q.rotation.x=-Math.PI/2;q.position.y=y+.02;q.receiveShadow=true;TRK.add(q)};
 add(9.4,16.2,0xffffff,.02);add(9,15.8,0xe58a5a,.05);add(5.5,12.2,0xffffff,.08);add(5.2,11.9,0xa6dc7c,.11);
 for(const s of[-1,1]){for(let i=0;i<4;i++)bx(TRK,.16,3.6,.16,0xffffff,s*5.4,1.8,-9+i*4.4);for(let j=0;j<13;j++)bx(TRK,.5,.55,.05,[0xff5a7a,0xffd23f,0x3dc1f2,0xffffff][j%4],s*5.4,3.3-.45*Math.sin((j%6+.5)/6*Math.PI),-8.5+j).rotation.y=Math.PI/2}
 for(let j=0;j<20;j++)bx(TRK,.42,.5,.05,[0xff5a7a,0xffd23f,0x3dc1f2,0xffffff][j%4],-5.1+j*.54,3.4-.5*Math.sin((j+.5)/20*Math.PI),-9)}
const ptx=tex(512,400,(c,w,h)=>{c.fillStyle='#fff7df';c.fillRect(0,0,w,h);c.strokeStyle='#c8202f';c.lineWidth=22;c.strokeRect(18,18,w-36,h-36);c.fillStyle='#c8202f';c.textAlign='center';c.textBaseline='middle';c.font=F(112);c.fillText('ANDRE',w/2,h/2+8)});
const mkchair=()=>{const g=P.grp(),c=0x2f8fd0;bx(g,1.05,.14,.95,c,0,.71);bx(g,1.24,1.1,.13,c,0,1.32,-.47);for(const x of[-.43,.43])for(const z of[-.38,.38])bx(g,.12,.7,.12,0x1f5f8f,x,.35,z);const p=new T.Mesh(new T.PlaneGeometry(1.2,1.04),new T.MeshLambertMaterial({map:ptx}));p.rotation.y=Math.PI;p.position.set(0,1.32,-.545);g.add(p);return g},CH=N10.map(mkchair),ONE=P.chair(0xf2b544);
const seat=j=>({x:X0+(j%2?1:-1)*((j>>1)%2?.85:1.75),z:Z0+3.8-(j>>1)*1.9,r:(j%2?1:-1)*.22});
const chairs=(f=()=>0)=>CH.forEach((c,j)=>{const s=seat(j);put(c,{x:s.x,y:.1,z:s.z,r:s.r+f(j)})});
// sit man j on chair j; tw = extra turn, o = pose
const sitOn=(j,tw=0,o={})=>{const s=seat(j),r=s.r+tw;ac(PL[j],{sit:1,la:.75,ra:.75,...o,x:s.x+Math.sin(r)*.08,z:s.z+Math.cos(r)*.08,y:.88+(o.y||0),r})};
/* loop: distance s along a stadium, 0 = front centre, + goes to screen right and away */
const RB=3.3,per=a=>4*RB+TAU*a;
const pt=(s,a)=>{const p=per(a),q=Math.PI*a/2;s=((s%p)+p)%p;if(s<q)return[a*Math.sin(s/a),RB+a*Math.cos(s/a)];s-=q;if(s<2*RB)return[a,RB-s];s-=2*RB;if(s<2*q)return[a*Math.cos(s/a),-RB-a*Math.sin(s/a)];s-=2*q;if(s<2*RB)return[-a,-RB+s];s-=2*RB;return[-a*Math.cos(s/a),RB+a*Math.sin(s/a)]};
const run=(p,s,a,dir,w,o={})=>{const[x,z]=pt(s,a),[x2,z2]=pt(s+dir*.12,a),q=Math.sin(w),f=p==A?an:v=>ac(p,v);f({x:X0+x,z:Z0+z,r:Math.atan2(x2-x,z2-z),walk:w,la:.45+q*1.1,ra:.45-q*1.1,lz:.2,rz:.2,lean:.22,wide:1.3,talk:.35,brow:-.5,y:.1+Math.abs(q)*.28,...o});return p};
const jog=(p,x,z,r,w,o={})=>{const q=Math.sin(w),f=p==A?an:v=>ac(p,v);f({x,z,r,walk:w,la:.45+q*1.1,ra:.45-q*1.1,lz:.2,rz:.2,lean:.18,wide:1.3,talk:.35,y:.1+Math.abs(q)*.22,...o})};
const track=()=>put(TRK,{x:X0,z:Z0});
// shadows: move the sun's box to where we are
const sunAt=(near=false)=>{const c=sun.shadow.camera;Object.assign(c,near?{left:-14,right:14,top:14,bottom:-14}:{left:2,right:29,top:-4,bottom:-31});c.updateProjectionMatrix()};
const D=(sx=X0)=>({mood:'day',sx});
/* boombox: top 1.72, button on top */
const BOX=P.grp();bx(BOX,2.6,.8,1.1,0x9c6a42,0,.4);bx(BOX,2.1,1,.6,0xffc928,0,1.3);bx(BOX,2.14,.14,.64,0x2b2f3a,0,1.72);bx(BOX,.7,.3,.05,glow(0x9fe3ff),0,1.5,.31);BOX.sp=[-1,1].map(s=>{const c=G(BOX,s*.66,1.22,.31);for(const[r,k,z]of[[.34,0x2b2f3a,0],[.2,0x8d99a1,.04],[.09,0xffffff,.08]]){const q=new T.Mesh(new T.CylinderGeometry(r,r,.08,18),m(k));q.rotation.x=Math.PI/2;q.position.z=z;c.add(q)}return c});BOX.bt=bx(BOX,.56,.26,.42,0xe4335a,0,1.9);
const box=(x,z,t,on,down)=>{put(BOX,{x,z});const b=on?1+.16*Math.abs(Math.sin(t*118/60*Math.PI)):1;BOX.sp.forEach(s=>s.scale.set(b,b,1));BOX.bt.position.y=down?1.8:1.9;BOX.scale.set(1/Math.sqrt(b*.5+.5),b*.3+.7,1)};
const NOTE=[];for(let i=0;i<10;i++){const g=P.grp(),c=[0xff5a7a,0xffd23f,0x3dc1f2,0xffffff][i%4];bx(g,.28,.2,.12,c,0,.1);bx(g,.07,.65,.1,c,.12,.42);bx(g,.28,.12,.1,c,.24,.7);NOTE.push(g)}
const notes=(t,a,x,y,z)=>NOTE.forEach((n,i)=>{const q=((t-a)*1.1+i*.17)%1.7;if(t-a>i*.04)put(n,{x:x+(i%2?1:-1)*(.5+q*1)+Math.sin(t*5+i)*.15,y:y+q*1.7,z:z+rnd(i)*.4,s:Math.min(1,q*5)*(1-seg(q,1.3,1.7)),rz:Math.sin(t*6+i)*.3})});
const QM=[0,1,2,3].map(()=>P.text('?',.62,.75,{bg:'#ffd23f',edge:'#15120f'}));
const STAR=[0,1,2,3,4].map(()=>{const g=P.grp();bx(g,.24,.24,.1,0xffe066);bx(g,.24,.24,.1,0xffe066).rotation.z=Math.PI/4;return g});

/* 0: two managers, one chair */
{const an0=W_(0,'andre'),jm=W_(0,'james'),mu=W_(0,'musical'),c=W_(0,'chairs'),x=X0,z=Z0+4;
shot(0,mu-.1,(t,k)=>{sunAt();track();put(ONE,{x,y:.1,z});const a=t*2.5;for(const[p,o,h]of[[A,0,an0],[J,Math.PI,jm]]){const q=a+o,w=t*10;(p==A?an:v=>ac(p,v))({x:x+Math.sin(q)*1.35,z:z+Math.cos(q)*1.35,r:q+Math.PI/2-.35,hy:-.55*Math.cos(q)*1.2,walk:w,la:1.3,ra:1.3,lz:.3,rz:.3,lean:.25,brow:.7,wide:1.2,y:.1+hop(t,h,.4,.7)})}
 cam([x,4.6,mix(z+12.4,z+11.2,k)],[x,1.75,z]);return D()});
shot(mu-.1,L(1),(t,k)=>{sunAt();track();const g=io(seg(t,c-.32,c)),up=hop(t,c-.32,.32,1.1),hit=t>c,wb=hit?Math.sin(t*22)*.07*(1-seg(t,c,L(1))*.6):0;put(ONE,{x,y:.1,z,rz:wb,s:hit?[1.35,1-.2*hop(t,c,.25,1),1]:1});
 for(const[p,s]of[[A,-1],[J,1]])(p==A?an:v=>ac(p,v))({x:x+s*mix(1.75,.52,g)+wb,z:z+.05,r:-s*mix(.9,-.12,g),y:hit?.84+hop(t,c+.02,.25,.15):.1+up,sit:g>.6?1:0,fall:g>.6?s*-.13+wb:0,la:hit?(s<0?.8:1.6):2.2,ra:hit?(s<0?1.6:.8):2.2,lz:s>0?-.35:.2,rz:s<0?-.35:.2,hy:s*(hit?-.7:-.3),brow:.9,talk:hit?.5+.5*Math.sin(t*20+s):.2,wide:1.3,walk:hit?null:t*16});
 cam([x+shake(t,c,.18),3.1,z+mix(12.2,mix(9,8.4,k),g)],[x,1.75,z]);ui(()=>{pow(t,c,...scr(x,1.4,z+.4),1.1);bubble(t,c+.3,L(1),'MOVE!',head(J),{c:'#ffe066',dx:-150,dy:60})});return D()});
sfx('steps',.1,.6,{n:9,gap:.24});sfx('pop',an0);sfx('pop',jm,1,{f:520});sfx('whoosh',c-.3,.8);sfx('thud',c);sfx('boing',c+.1,.7)}

/* 1: not two ... TEN */
{const tw=W_(1,'two'),dm=W_(1,'dem',1),n=W_(1,'ten'),x=X0,z=Z0+4;
shot(L(1),dm-.1,(t,k)=>{sunAt();track();const p=t*13;put(ONE,{x,y:.1,z,s:[1.35,1,1],rz:Math.sin(p)*.06});for(const[q,s]of[[A,-1],[J,1]]){const u=Math.sin(p)*.13;(q==A?an:v=>ac(q,v))({x:x+s*.55+u,z:z+.05,r:s*.15,y:.86,sit:1,fall:-s*.05-u*.6,la:s<0?.7:1.5,ra:s<0?1.5:.7,rz:s<0?-.4:.1,lz:s>0?-.4:.1,hy:t>tw?0:-s*.8,px:0,brow:t>tw?-1:.9,talk:t>tw?.1:.5+.5*Math.sin(t*19+s*2),wide:t>tw?.7:1.3,hx:t>tw+.3?-.35:0,py:t>tw+.3?1:0})}
 cam([x,2.9,mix(z+7.6,z+6.6,k)],[x,1.72,z]);return D()});
const P3=[[-1.75,.2],[0,-.2],[1.75,.2],[-2.6,-2.1],[-.87,-2.4],[.87,-2.4],[2.6,-2.1],[-1.75,-4.6],[0,-4.8],[1.75,-4.6]],t0=n-.55,land=i=>i<9?t0+i*.055:n;
const ord=[1,0,2,5,4,6,8,3,9,7];
shot(dm-.1,L(2),(t,k)=>{sunAt();track();const zz=z-1.2;ord.forEach((j,i)=>{const h=land(i),y=11*(1-seg(t,h-.3,h))**2;ac(PL[j],{x:x+P3[i][0],z:zz+P3[i][1],y:.1+y+hop(t,h+.12,.26,.3)+(t>n+.3?Math.abs(Math.sin(t*9+i))*.18:0),vis:t>h-.3,la:2.6,ra:2.6,lz:.3,rz:.3,sq:1-.25*Math.sin(seg(t,h,h+.2)*Math.PI),wide:1.4,talk:.5,r:-P3[i][0]*.08})});
 for(const[q,s]of[[A,-1],[J,1]])(q==A?an:v=>ac(q,v))({x:x+s*.95,z:z+2.4,y:.1+hop(t,t0,.3,.4),r:s*mix(.2,2.85,io(seg(t,t0+.05,t0+.3))),brow:-1,talk:t>t0?1:.1,la:t>t0?2.3:0,ra:t>t0?2.3:0,lz:.4,rz:.4,hx:t<t0?-.3:0,py:1});
 burst(t,n,x,.2,zz,{c:0xf0b48a,n:24,s:1.6});cam([x+shake(t,n,.3,.5),mix(6.6,7.6,k),z+mix(12.5,14.6,out(k))],[x,1.0,z-.4]);ui(()=>pow(t,n,W/2,520,1.6));return D()});
sfx('scratch',tw,.6);sfx('whoosh',t0-.3,.7);for(let i=0;i<9;i++)sfx('thud',land(i),.45);sfx('boom',n,.9);sfx('gasp',n+.25,.8)}

/* 2: music, five this way, five that way */
{const mu=W_(2,'start'),f1=W_(2,'five'),f2=W_(2,'five',1),wy=W_(2,'way',1),x=X0,z=Z0+8.6;
shot(L(2),f1-.1,(t,k)=>{sunAt();track();chairs();const on=t>=mu-.05;box(x+.3,z,t,on,t>mu-.05&&t<mu+.25);ac(J,{x:x+.75,z:z-1.15,y:.1+(on?Math.abs(Math.sin(t*6.2))*.14:0),r:-.15,ra:mix(2.9,1.35,out(seg(t,mu-.2,mu-.05))),rz:-.55,la:on?2.6:.2,lz:.3,wide:1.5,talk:on?.6:.1,hz:on?Math.sin(t*6.2)*.15:0});
 an({x:x-1.25,z:z-1.3,y:.1+(on?Math.abs(Math.sin(t*6.2+1))*.2:0),r:.2+(on?Math.sin(t*6.2)*.35:0),la:on?2.2+Math.sin(t*12.4)*.6:0,ra:on?2.2-Math.sin(t*12.4)*.6:0,lz:.35,rz:.35,wide:1.5,talk:.4,hz:on?-Math.sin(t*6.2)*.18:0});
 if(on)notes(t,mu,x+.3,2,z+.4);cam([x+shake(t,mu-.05,.14),3,z+mix(9.8,8.8,k)],[x-.1,1.85,z]);ui(()=>pow(t,mu-.05,...scr(x+.3,1.95,z),.9));return D()});
const side=(a,b,ks,d)=>shot(a,b,(t,k,v)=>{sunAt();track();chairs();ks.forEach((key,i)=>{const px=X0-d*3.2+d*(v*5.5-i*1.85+1.9);jog(pl(key),px,Z0+7+(i%2)*.8,d*1.15,t*19+i*2,{hy:-d*.55,brow:i%2?-1:.4,talk:.4+.4*Math.sin(t*9+i),wide:1.5})});cam([X0-d*1.2,2.3,Z0+17],[X0+d*.15,1.75,Z0+6.5],d*.05);return D()});
side(f1-.1,f2-.1,TJ,1);side(f2-.1,wy-.12,TA,-1);
shot(wy-.12,L(3),(t,k)=>{sunAt();track();chairs();TJ.forEach((q,i)=>run(pl(q),t*7.5+i*per(2.6)/5,2.6,1,t*19+i));TA.forEach((q,i)=>run(pl(q),-t*7.5+i*per(3.7)/5,3.7,-1,t*19+i*2));cam([X0,mix(16,15,k),Z0+18.4],[X0,.4,Z0+3.2],mix(-.05,.05,k));return D()});
sfx('click',mu-.05,1.2);sfx('steel',mu+.1,.8);sfx('steel',wy-.05,.6,{n:[79,84,79,76]});sfx('ding',mu,.7);sfx('whoosh',f1,.6);sfx('whoosh',f2,.6);sfx('steps',f1,.7,{n:14,gap:.12});sfx('steps',f2,.7,{n:14,gap:.12});sfx('whistle',f1-.1,.5)}
// runners streaming behind a close-up, both ways
const stream=(t,skip,z=Z0+2,v=7)=>{let i=0;PL.forEach((p,j)=>{if(skip.includes(N10[j]))return;const d=i%2?1:-1,q=((t*v+i*2.7)%16+16)%16-8;jog(p,X0+d*q,z-(i%2)*1.5,d*1.35,t*19+i,{hy:-d*.4});i++})};

/* 3: Clingan dizzy, Kawhi silent */
{const d=W_(3,'dizzy'),kw=W_(3,'kawhi'),wd=W_(3,'word'),C1=pl('clingan'),KW=pl('kawhi'),z=Z0+7.6;
shot(L(3),kw-.1,(t,k)=>{sunAt();track();stream(t,['clingan']);const g=seg(t,d-.35,d+.15),sp=t<d+.15?io(g)*TAU*2:0,wob=t>d?1:.4;const cx=X0+Math.sin(t*4.2)*.35*wob;ac(C1,{x:cx,z,y:.1,r:sp+Math.sin(t*3)*.15,walk:t*8,fall:Math.sin(t*4.2+.6)*.22*wob,la:.9+Math.sin(t*5)*.5,ra:.9-Math.sin(t*5)*.5,lz:.8,rz:.8,hz:Math.sin(t*5)*.35*wob,hx:.1,px:Math.cos(t*13),py:Math.sin(t*13),brow:-1,wide:t>d?1.4:.9,talk:.4+.3*Math.sin(t*7)});
 if(t>d-.1){C1.updateMatrixWorld(true);const h=C1.h.localToWorld(new T.Vector3(0,1.2,0));STAR.forEach((s,i)=>{const a=t*6+i*TAU/5;put(s,{x:h.x+Math.cos(a)*.85,y:h.y+Math.sin(a*2)*.08,z:h.z+Math.sin(a)*.85,r:-a,rz:t*3,s:back(seg(t,d-.1,d+.1))})})}
 cam([X0,2.7,z+mix(8.6,7.2,k)],[X0,2,z],Math.sin(t*2.6)*.13*wob);return D()});
shot(kw-.1,L(4),(t,k)=>{sunAt();track();stream(t,['kawhi','quickley'],Z0+2,9);ac(KW,{x:X0+.25,z,y:.1+Math.abs(Math.sin(t*9))*.07,r:0,walk:t*18,la:.02,ra:.02,wide:.8,blink:(t>wd+.35&&t<wd+.5)});
 jog(pl('quickley'),X0-1.15+Math.sin(t*3)*.12,z-1.9,.15,t*20,{la:2.7+Math.sin(t*20)*.3,ra:2.7-Math.sin(t*20)*.3,lz:.35,rz:.35,talk:1,wide:1.5,brow:-1,hz:Math.sin(t*17)*.12});
 cam([X0,2.5,z+mix(7.6,5.6,io(k))],[X0,mix(1.95,2.05,k),z]);ui(()=>bubble(t,W_(3,'seh'),L(4)-.05,'. . .',head(KW),{dx:20,dy:50,z:60}));return D()});
sfx('slideup',d-.35,.6);sfx('sparkle',d,.6);sfx('boing',d+.3,.6);sfx('steps',L(3),.4,{n:18,gap:.12});sfx('cricket',wd+.35,.7);hush(kw,L(4))}

/* 4: Barnes knows the road */
{const kn=W_(4,'know'),ca=W_(4,'cause'),wk=W_(4,'week'),BA=pl('barnes'),DO=pl('dosunmu');
const x1=t=>X0-9+(t-L(4))*5.2,z=Z0+7.8;
shot(L(4),ca-.1,(t,k)=>{sunAt();track();chairs();const x=x1(t),w=t*17;CN.forEach((c,i)=>{const cx=X0-7+i*3.1;put(c,{x:cx,z:z+(i%2?-.1:.1)})});
 let y=0;for(let i=0;i<6;i++){const cx=X0-7+i*3.1,tc=L(4)+(cx-(X0-9))/5.2;y+=hop(t,tc-.21,.42,1)}
 jog(BA,x,z,.55,w,{y:.1+y,la:2.7,ra:2.7,lz:.55,rz:.55,lean:-.08,blink:1,wide:1.7,talk:.05,hy:-.35,hz:Math.sin(t*6)*.12,brow:-.4});
 jog(DO,x-1.75,z-1.6,.9,t*20,{la:1.6,ra:1.6,lz:.5,rz:.5,hz:Math.sin(t*15)*.15,talk:.8,wide:1.3});put(HAT,{x:x-1.75,y:DO.position.y+2.05,z:z-1.5,rz:Math.sin(t*15)*.1,s:1.15});
 cam([x-.35,2.8,z+mix(9,8,k)],[x-.4,2.1,z-.3]);ui(()=>bubble(t,kn,ca-.12,'la la la',head(BA),{dx:-90,dy:40}));return D(x)});
// past the houses: a new one every week
const V=13.2,hx=[-23,-11.5,0,11.8],x2=t=>-26.5+(t-(ca-.1))*V;
shot(ca-.1,L(5),(t,k)=>{sunAt(true);const x=x2(t),end=t>wk;SG.forEach((s,i)=>put(s,{x:-23.6+i*5.75,y:3.75,z:3,s:1.05}));
 for(const n of['Darin','Aston','Thomas','James']){const h=HOME[n],q=t-(ca-.1)-(h.position.x+27)/V;h.pivot.rotation.y=1.75*back(seg(q,-.15,.1))*(q>-.15)}
 jog(BA,x,5.4,.75,t*24,{la:.25+Math.sin(t*24)*.25,ra:.25-Math.sin(t*24)*.25,lz:.4,rz:.4,hy:-.45,wide:1.7,talk:.3,brow:-.6,blink:0,y:.1+Math.abs(Math.sin(t*24))*.2});hold(BA,SU[0],'l',0,-.75,0,[0,0,0]);hold(BA,SU[1],'r',0,-.75,0,[0,0,0]);
 cam([x+.1+shake(t,wk,.12),2.7,mix(15.4,14.6,k)],[x+.1,2.2,5]);return{mood:'day',sx:x}});
sfx('steps',L(4),.6,{n:20,gap:.14});for(let i=1;i<5;i++)sfx('boing',L(4)+(2+i*3.1)/5.2-.2,.35);sfx('whistle',kn,.35);for(let i=0;i<4;i++){const q=ca-.1+(hx[i]+27)/V;if(q<L(5)-.1){sfx('whoosh',q-.1,.5);sfx('dingding',q+.05,.5)}}}
const cone=()=>{const g=P.grp();bx(g,.8,.08,.8,0xf26b2a,0,.04);bx(g,.5,.25,.5,0xf26b2a,0,.2);bx(g,.4,.2,.4,0xffffff,0,.42);bx(g,.28,.25,.28,0xf26b2a,0,.64);bx(g,.15,.16,.15,0xf26b2a,0,.84);return g},CN=[0,1,2,3,4,5].map(cone),HAT=cone(),SG=[1,2,3,4,5,6,7].map(i=>P.text('WEEK '+i,2.3,.95,{bg:'#ffd23f',edge:'#15120f'})),SU=[P.suitcase(0x8a5a3a,6),P.suitcase(0x2a7f8d,6)];SG.forEach(s=>{for(const q of[-.7,.7])bx(s,.12,3.6,.1,0x7a5236,q,-1.8,-.03)});

/* 5: neighbour */
{const b=W_(5,'bawl'),q=W_(5,'a'),wh=W_(5,'who',1),z=Z0+8.4,hedge=()=>put(HG,{x:X0,z:z+.9});
shot(L(5),q-.08,(t,k)=>{sunAt();track();stream(t,[],Z0+3,8);hedge();const u=back(seg(t,b-.35,b-.1));ac(NB,{x:X0+.1,z,y:mix(-2.4,.35,u),r:-.35+Math.sin(t*7)*.5,hy:Math.sin(t*7)*.3,la:.8,ra:2.4,rz:-.15,brow:.8,px:Math.sin(t*7),wide:.9,talk:.2});cam([X0,3,z+mix(9.2,8.4,k)],[X0,2.2,z]);return D()});
shot(q-.08,L(6),(t,k)=>{sunAt();track();stream(t,[],Z0+3,8);hedge();const h=t>wh;ac(NB,{x:X0,z,y:.35+hop(t,wh,.3,.3),r:0,la:h?2.3:1.9,ra:h?2.3:1.9,lz:h?.7:-.25,rz:h?.7:-.25,hx:h?-.15:.05,brow:h?-1:.9,...say(t,q,E(5)),wide:h?1.7:1.3,sq:h?1+.05*Math.sin(t*30)*(1-seg(t,wh,wh+.6)):1,blink:t>E(5)+.4&&t<E(5)+.52});cam([X0+shake(t,wh,.16,.5),2.75,z+mix(6.8,6,k)+(h?-.4:0)],[X0,2.35,z]);return D()});
sfx('pop',b-.3,.8);sfx('steps',L(5),.35,{n:14,gap:.12});sfx('sting',E(5)+.15,.6)}
const HG=P.grp();for(let i=0;i<9;i++){bx(HG,1.1,1.1+rnd(i)*.25,.8,i%2?0x3f9a55:0x4aa862,-4.2+i*1.05,.55);bx(HG,.2,.2,.1,[0xff6b6b,0xffffff,0xffd23f][i%3],-4.3+i*1.05,.7+rnd(i+2)*.3,.42)}

/* 6: nobody knows, not even the referee */
{const nb=W_(6,'nobody'),nt=W_(6,'not'),rs=W_(6,'raas'),rf=W_(6,'referee'),z=Z0+7;
shot(L(6),nt-.1,(t,k)=>{sunAt();track();chairs();const T3=['bridges','jjohnson','mcdaniels'],sh=back(seg(t,nb+.45,nb+.65));T3.forEach((q,i)=>{const s=i-1,pnt=1-seg(t,nb+.4,nb+.5);ac(pl(q),{x:X0+s*1.75,z:z-(i==1?0:.3),y:.1+hop(t,nb+.45,.3,.3),r:pnt*(s||.8)*-.7,la:mix(1.5*(i!=0),1.15,sh)*1,ra:mix(1.5*(i!=2),1.15,sh),lz:.5*sh+.1,rz:.5*sh+.1,brow:-1,talk:pnt>.5?.7:.1,wide:pnt>.5?1:.7,hz:sh*(i%2?.22:-.22),px:pnt*-s,walk:null})
  ;put(QM[i],{x:X0+s*1.75,y:3.75+Math.sin(t*6+i)*.1,z:z,s:back(seg(t,nb+.5+i*.08,nb+.7+i*.08))||.001,rz:Math.sin(t*5+i)*.2})});cam([X0,3.1,z+mix(12.4,11.4,k)],[X0,2.1,z]);return D()});
shot(nt-.1,L(7),(t,k)=>{sunAt();track();stream(t,[],Z0+2.6,9);const g=t>rs,sp=t<rs?0:io(seg(t,rs,rs+.45))*TAU,s=back(seg(t,rf,rf+.2));ac(REF,{x:X0,z:z+.4,y:.1+hop(t,rf,.3,.35),r:sp,hy:t<rs?Math.sin(t*13)*.8:0,px:t<rs?Math.sin(t*13):0,la:mix(1.2,1.2,s),ra:mix(g?2.4:1.2,1.2,s),lz:mix(-.25,1,s),rz:mix(-.25,1,s),brow:-1,wide:s>.5?.7:1.1,talk:s>.5?.1:.4,hz:s*.25,sweat:1,big:1.4});
 if(t<rf)put(BRD,{x:X0,y:1.0+(g?hop(t,rs,.5,.3):0),z:z+1.35,rx:-.35,s:.95,r:sp});else PAP.forEach((p,i)=>{const q=t-rf;put(p,{x:X0+(rnd(i)-.5)*4.4*Math.min(1,q*1.6),y:Math.max(.2,1.6+q*(5+rnd(i+2)*3)-q*q*5.5),z:z+.9+rnd(i+5)*1,rx:q*5+i,rz:q*4+i})});
 put(QM[0],{x:X0-1.05,y:3.3,z:z+.4,s:s||.001,rz:.2+Math.sin(t*6)*.15});put(QM[1],{x:X0+1.05,y:3.3,z:z+.4,s:s||.001,rz:-.2-Math.sin(t*6)*.15});
 cam([X0+shake(t,rf,.12),2.8,z+mix(9,8,k)],[X0,1.5,z]);return D()});
sfx('screech',nb-.05,.5);sfx('aww',nb+.5,.5);for(let i=0;i<3;i++)sfx('pop',nb+.5+i*.08,.6,{f:400+i*90});sfx('whistle',nt-.05,.5);sfx('whoosh',rs,.6);sfx('paper',rf,1);sfx('boing',rf+.05,.6)}
const BRD=P.grp();{const g=P.text(['~A','B ?'],1.1,1.0,{bg:'#ffffff'});ACT.splice(ACT.indexOf(g),1);g.visible=true;BRD.add(g);bx(BRD,1.25,1.15,.05,0x8a5a3a,0,.5,-.05);bx(BRD,.4,.14,.12,0x9aa5ad,0,1.05,.02)}const PAP=[];for(let i=0;i<14;i++)PAP.push(P.box(.42,.02,.55,i%3?0xffffff:0xfff1b8));

/* 7: STOP */
const STOP=W_(7,'stop'),ORD=[1,3,5,7,9,8,6,4,2,0],LA=3.4,V7=11.5;
const chase=(t,o=()=>({}))=>{const q=Math.min(t,STOP)-STOP;run(A,V7*q,LA+.35,1,q*21+1.5,{talk:.5,...o(-1)});ORD.forEach((j,i)=>run(PL[j],V7*q+(i+1)*per(LA)/11,LA,1,q*21+1.5+(i%2)*Math.PI,{talk:.6,wide:1.5,brow:-.8,...o(j)}))};
{const z=Z0+9.8,c1=L(7)+.36*(STOP-L(7));
shot(L(7),c1,(t,k)=>{sunAt();track();chairs();chase(t);cam([X0,15,Z0+mix(19,17.6,k)],[X0,.4,Z0+3.2],mix(.07,-.04,k));return D()});
shot(c1,STOP+.36,(t,k)=>{sunAt();track();chase(t);const d=t>=STOP,x=X0;box(x,z,t,!d,d);if(!d)notes(t,c1-1,x,2,z+.3);ac(J,{x:x+.45,z:z-1.1,y:.1,r:-.12,ra:d?1.4:mix(2.3,3,out(seg(t,c1,STOP-.1))),rz:-.5,la:.2,lean:d?.12:-.08,brow:.9,wide:1.6,talk:.05});cam([x+shake(t,STOP,.2,.35),3.4,z+mix(9,7.9,seg(t,c1,STOP))],[x,1.95,z]);ui(()=>pow(t,STOP,...scr(x,1.9,z),1.3));return D()});
shot(STOP+.36,L(8),(t,k)=>{sunAt();track();chairs();chase(t,j=>({px:Math.sin((t-STOP)*9+j)>0?1:-1,brow:-1,wide:.7,talk:.2,y:j%2?.75:.4}));cam([X0,15,Z0+mix(18,17.4,k)],[X0,.4,Z0+3.2]);return D()});
silence(STOP,L(99));sfx('steps',L(7),.7,{n:8,gap:.09});sfx('click',STOP,1.4);sfx('scratch',STOP+.02,1)}

/* 8: ten men, ten chairs */
const DR=W_(8,'drop'),dl=j=>DR-.12+(j%5)*.05;
{const oc=W_(8,'chair'),tm=W_(8,'ten'),tc=W_(8,'ten',1),wide=(k)=>cam([X0+shake(NOW,DR,.25,.5),mix(13.4,11,out(k)),Z0+mix(17,15,out(k))],[X0,.5,Z0+2.2]);
shot(L(8),tm-.1,(t,k)=>{sunAt();track();CH.forEach((c,j)=>{const s=seat(j),h=dl(j);put(c,{x:s.x,y:.1,z:s.z,r:s.r,s:[1,1-.25*hop(t,h,.22,1),1]})});
 ORD.forEach((j,i)=>{const h=dl(j),g=seg(t,h-.42,h),s=seat(j),[px,pz]=pt((i+1)*per(LA)/11,LA);if(g>=1){const rl=io(seg(t,oc-.05,oc+.2)),L_=j%2,w=2.35+Math.sin(t*13+j)*.25;sitOn(j,0,{y:hop(t,h+.05,.25,.25)+hop(t,oc+(j>>1)*.05,.22,.16),la:t>h+.35?(L_?mix(.75,w,rl):.75):2.4,ra:t>h+.35?(L_?.75:mix(.75,w,rl)):2.4,lz:L_?mix(.2,-.4,rl):.2,rz:L_?.2:mix(.2,-.4,rl),hy:rl*(L_?-.55:.55),wide:1.6,talk:t<h+.4?.7:.1+rl*.5,brow:.3-rl*.9,sq:1-.2*hop(t,h,.2,1)});return}
  ac(PL[j],{x:mix(X0+px,s.x,io(g)),z:mix(Z0+pz,s.z,io(g)),y:mix(j%2?.75:.4,.88,g)+Math.sin(g*Math.PI)*2,r:s.r,la:2.8,ra:2.8,lz:.4,rz:.4,talk:1,wide:1.5,brow:-1,sit:g>.6?1:0})});
 burst(t,DR,X0,.2,Z0+4,{c:0xffffff,n:22,s:1.7});if(t<L(8)+1)jog(A,X0+(t-L(8))*10,Z0+7.05,1.4,t*19,{wide:1.6,brow:-.4});wide(k);ui(()=>bubble(t,oc+.1,tm-.12,'PHEW!',head(pl('clingan')),{c:'#ffe066',dx:15,dy:60}));return D()});
const smug=(t,j,o={})=>sitOn(j,0,{wide:1.6,talk:.05,brow:.3,blink:Math.sin(t*2.3+j*2)>.96,...o});
shot(tm-.1,tc-.1,(t,k)=>{sunAt();track();chairs();const n=Math.min(10,Math.floor(seg(t,tm,tm+.75)*10));PL.forEach((p,j)=>{const h=tm+j*.075;smug(t,j,{la:t>h?2.9:.75,y:hop(t,h,.22,.25)})});cam([X0,7.4,Z0+mix(13.4,12.6,k)],[X0,1.2,Z0+2.1]);ui(()=>{if(n>0)words('*'+n,W/2,215,150,n==10?back(seg(t,tm+.75,tm+.9)):1)});return D()});
shot(tc-.1,L(9),(t,k)=>{sunAt();track();CH.forEach((c,j)=>{const s=seat(j),b=hop(t,tc+(j>>1)*.05,.28,.22);put(c,{x:s.x,y:.1+b,z:s.z,r:s.r})});PL.forEach((p,j)=>{const b=hop(t,tc+(j>>1)*.05,.28,.22);smug(t,j,{y:b,la:j%2?2.75:.4,ra:j%2?2.75:.4,lz:j%2?-.4:.3,rz:j%2?-.4:.3,lean:-.08,hz:Math.sin(t*4+j)*.1,ra:j==0?1.9+Math.sin(t*9)*.3:j%2?2.75:.4})});cam([X0+shake(t,tc,.1),3.9,Z0+mix(15,14.2,k)],[X0,1.8,Z0+3.4]);return D()});
for(let j=0;j<5;j++)sfx('thud',dl(j),.8);sfx('boom',DR,.8);for(let i=0;i<10;i++)sfx('pop',tm+i*.075,.55,{f:360+i*40});sfx('thud',tc,.9);sfx('ding',tc+.1,.6)}

/* 9: Andre never heard the music stop */
{const st=W_(9,'stand'),nm=W_(9,'andre'),fz=Z0+6.7;
const look=(t,j,ax,az)=>{const s=seat(j);let a=Math.atan2(ax-s.x,az-s.z)-s.r;a=Math.atan2(Math.sin(a),Math.cos(a));return cl(a,-1.2,1.2)};
shot(L(9),nm-.12,(t,k)=>{sunAt();track();chairs();const sl=st+.25,v=7.5,s=t<st?-v*(sl-t)+v*.125:-v*.125*(1-seg(t,st,sl))**2,moving=t<sl,[px,pz]=pt(s,3.3);
 if(moving)run(A,s,3.3,1,t*18,{wide:1.7,talk:.2,brow:-.4,r:t>st?mix(1.57,0,seg(t,st,sl)):undefined??Math.atan2(...(()=>{const[a,b]=pt(s+.12,3.3);return[a-px,b-pz]})())});else an({x:X0,z:Z0+pz,y:.1,r:.05,wide:mix(1.7,.6,seg(t,sl+.3,sl+.5)),brow:-1,hy:Math.sin((t-sl)*5)*.7*(1-seg(t,sl+.9,sl+1.2)),la:.3,ra:.3,lz:.3,rz:.3});
 PL.forEach((p,j)=>sitOn(j,0,{hy:look(t,j,X0+px,Z0+pz),wide:1.4,talk:.05,brow:.3}));cam([X0,mix(10,8,io(k)),Z0+mix(18.6,15.8,io(k))],[X0,.9,Z0+3.3]);return D()});
shot(nm-.12,L(10),(t,k)=>{sunAt();track();chairs();PL.forEach((p,j)=>sitOn(j,0,{hy:look(t,j,X0,fz),wide:1.6,brow:.3,la:j<2&&t>nm+.7?1.5:.75,ra:j<2&&t>nm+.7?1.5:.75,lz:j==1?-.4:0,rz:j==0?-.4:0}));an({x:X0,z:fz,y:.1+hop(t,nm,.25,.2),wide:.7,talk:.1+.5*hop(t,nm+.05,.4,1),brow:-1,la:0,ra:0,hz:Math.sin(t*3)*.03,sweat:1,big:1.5,hx:.04});const g=out(seg(t,nm-.1,nm+.08));cam([X0+shake(t,nm,.14,.4),3.7,fz+mix(9,6.6,g)-.7*k],[X0,mix(2,2.0,g),fz]);ui(()=>pow(t,nm,...scr(X0,2.4,fz),1.5));return D()});
sfx('steps',L(9),1,{n:7,gap:.14});sfx('screech',st,.7);sfx('sting',nm,.9);sfx('cricket',nm+.65,.8);

/* 10: the worst part */
const ws=W_(10,'worst'),pa=W_(10,'part'),hm=W_(11,'him'),bo=W_(11,'bombo'),cs=W_(11,'chairs');
shot(L(10),L(11),(t,k)=>{sunAt();track();chairs();PL.forEach((p,j)=>sitOn(j,0,{hy:look(t,j,X0,fz),wide:1.7,brow:.3,ra:j==0?2.3+Math.sin(t*10)*.35:.75}));const tr=io(seg(t,L(10)+.1,L(10)+.45))-io(seg(t,pa,pa+.16)),up=t>pa+.12?back(seg(t,pa+.12,pa+.3))*.34:0;
 an({x:X0,z:fz,y:.1+hop(t,pa+.12,.25,.15),r:tr*2.3,hy:tr*.5,wide:.6,talk:t>pa+.15?.9:.1,brow:-1,up,la:t>pa?.9:0,ra:t>pa?.9:0,lz:.5,rz:.5,py:0,sweat:1,big:1.4});cam([X0,3.5,fz+mix(7.2,5.6,io(k))],[X0,2.0,fz]);return D()});
sfx('drop',L(10)+.1,.4);sfx('pop',pa+.12,.8);

/* 11: his chairs */
const tw=(t,j)=>t<bo-.1?(j==0?Math.PI*back(seg(t,hm-.12,hm+.12)):0):j==0?Math.PI:Math.PI*back(seg(t,bo+(j>>1)*.09,bo+.22+(j>>1)*.09));
const fin=r=>j=>r-seat(j).r; // backs squarely to camera
const all=(t,o={})=>{const f=j=>{const k=tw(t,j)/Math.PI;return k*fin(Math.PI)(j)};chairs(f);PL.forEach((p,j)=>sitOn(j,f(j),{wide:1.6,talk:.05,brow:.3,la:.5,ra:.5,...(o.f?o.f(j):{})}))};
shot(L(11),bo-.1,(t,k)=>{sunAt();track();all(t);const s=seat(0);cam([s.x+.1+shake(t,hm+.1,.12),2.3,s.z+mix(6.6,5.7,k)],[s.x+.1,1.2,s.z]);ui(()=>pow(t,hm+.08,...scr(s.x,1.4,s.z+.5),1.2));return D()});
shot(bo-.1,cs-.06,(t,k)=>{sunAt();track();all(t);cam([X0+shake(t,bo+.4,.12),mix(10.6,9.8,k),Z0+mix(14.6,13.8,k)],[X0,.5,Z0+2.9]);return D()});
shot(cs-.06,L(99),(t,k)=>{sunAt();track();const lk=back(seg(t,E(11)+.55,E(11)+.75));all(t,{f:j=>({hy:(j%2?-1:1)*2.1*lk})});const z=fz+.1;an({x:X0,z,y:.1,wide:1.35,talk:mix(1,.75,seg(t,cs,cs+1)),brow:-1,up:.34,la:2.55,ra:2.55,lz:-.32,rz:-.32,hz:t<E(11)+.3?Math.sin(t*34)*.05:0,py:0,blink:t>E(11)+1.1&&t<E(11)+1.22,sweat:1,big:1.5});cam([X0+shake(t,cs,.18,.5),4.4,z+mix(8,7,k)],[X0,1.8,z-.6]);return D()});
sfx('whoosh',hm-.12,.7);sfx('slam',hm+.08,.7);for(let i=1;i<5;i++)sfx('bonk',bo+.18+i*.09,.35);sfx('boom',cs,.6);sfx('sad',E(11)+.25,.9)}
