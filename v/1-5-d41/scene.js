const A=manager('Andre'),AI=manager('Aiden'),LE=player('lebron'),RA=player('randle'),AV=player('avdija'),PZ=player('podziemski'),MAN=extra('man',{cap:0xe4572e});
const xa=HOME.Andre.position.x,xi=HOME.Aiden.position.x;
const adopt=(p,o)=>{ACT.splice(ACT.indexOf(o),1);o.visible=true;p.add(o);return o};
/* ---- the cake: 3.4 x 4.2, text on top. z grows towards the bottom line of the writing ---- */
const CW=1.7,CD=2.1,CH=.75,CX=.5,CZ=1;
const icing=(p,s,w,h,c,z)=>{const t=tex(1100,Math.round(1100*h/w),(g,a,b)=>{let q=b*1.05;do{q*=.97;g.font=F(q)}while(g.measureText(s).width>a*.95);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#fff';g.lineWidth=q*.12;g.strokeText(s,a/2,b*.54);g.fillStyle=c;g.fillText(s,a/2,b*.54)});const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true}));o.rotation.x=-Math.PI/2;o.position.set(0,CH+.03,z);p.add(o);return o};
function mkcake(cut){const g=P.grp(),pk=0xff9ec2,cr=0xfff1dc;bx(g,3.8,.1,4.6,0xffffff,0,.05);
 const slab=(x0,x1,z0,z1)=>{const w=x1-x0,d=z1-z0,x=(x0+x1)/2,z=(z0+z1)/2;bx(g,w,CH-.2,d,pk,x,.1+(CH-.2)/2,z);bx(g,w,.1,d,cr,x,CH-.05,z)};
 if(cut){slab(-CW,CW,-CD,CZ);slab(-CW,CX,CZ,CD);[[.2,0xe8b45c],[.09,0xe4335a],[.24,0xe8b45c]].reduce((y,[h,c])=>{bx(g,CW-CX-.02,h,.03,c,(CX+CW)/2,y+h/2,CZ+.015);bx(g,.03,h,CD-CZ-.02,c,CX+.015,y+h/2,(CZ+CD)/2);return y+h},.12);for(let i=0;i<14;i++)bx(g,.09,.08,.09,i%4?0xe8b45c:0xe4335a,CX+.15+rnd(i)*1,.14,CZ+.15+rnd(i+6)*.95).rotation.y=i;g.da=G(g,(CX+CW)/2,CH+.12,(CZ+CD)/2);for(let i=0;i<4;i++)for(const s of[-1,1]){const u=-.45+i*.3;for(const m of[bx(g.da,.18,.05,.09,glow(0xe01020),u*1.15,0,s*.58),bx(g.da,.09,.05,.18,glow(0xe01020),s*.62,0,u)])m.castShadow=false}g.da.visible=false}else slab(-CW,CW,-CD,CD);
 for(let i=0;i<13;i++){const x=-1.62+i*.27;bx(g,.2,.15,.2,pk,x,CH+.05,-CD+.09);if(!cut||x<CX)bx(g,.2,.15,.2,pk,x,CH+.05,CD-.09)}
 for(let i=1;i<15;i++){const z=-2.01+i*.287;bx(g,.2,.15,.2,pk,-CW+.09,CH+.05,z);if(!cut||z<CZ)bx(g,.2,.15,.2,pk,CW-.09,CH+.05,z)}
 for(const[x,z]of[[-1.15,1.55],[-.45,1.45],[.2,1.6],[.9,1.45],[1.35,1.7]])if(!cut||x<CX-.2){bx(g,.34,.3,.34,0xe4335a,x,CH+.15,z);bx(g,.2,.08,.2,0x57b85f,x,CH+.33,z)}
 g.w1=icing(g,'WELCOME,',2.9,.62,'#d61f5c',-1.52);g.w2=icing(g,'LEBRON!',2.9,.7,'#5b2a8c',-.86);g.an=icing(g,'Love, ANDRE',3.1,.62,'#4a2010',-.13);g.ja=icing(g,'Love, JAMES',3.1,.62,'#4a2010',.56);
 g.st=[-.13,.56].map((z,i)=>{const q=G(g,-.22,CH+.07,z+.07);q.rotation.y=.1;q.b=bx(q,1,.07,.105,glow(0xe01020),.5,0);q.b.castShadow=false;return q});
 g.ro=[];for(let i=0;i<8;i++){const r=G(g,-1.4+i*.4,CH,.56);bx(r,.36,.14,.36,0xff7fae,0,.07);bx(r,.24,.14,.24,0xffb3cf,0,.17).rotation.y=.6;bx(r,.12,.1,.12,0xffffff,0,.26);bx(r,.16,.06,.3,0x57b85f,.17,.03,.2);g.ro.push(r)}
 return g}
const CK0=mkcake(0),CK1=mkcake(1);
// w: how many words are written (0-1 each), s1/s2: strikes 0-1, sweep: x of the finger clearing the icing roses
function cake(c,p,o={}){put(c,p);const w=o.w||[1,1,1];[c.w1,c.w2,c.an].forEach((m,i)=>{m.visible=w[i]>0;m.scale.setScalar(Math.max(.01,w[i]))});c.ja.visible=o.sweep>-1.6;if(c.da){c.da.visible=!!o.da;c.da.scale.setScalar(o.da||1)};[o.s1||0,o.s2||0].forEach((k,i)=>{c.st[i].visible=k>0;c.st[i].b.scale.x=Math.max(.01,1.78*k);c.st[i].b.position.x=.89*k});c.ro.forEach((r,i)=>{const x=-1.4+i*.4,s=o.sweep??-9,X=Math.max(x,s+.3+i*.03);r.position.x=X;r.position.y=CH-(X>1.9?(X-1.9)*1.2:0);r.rotation.y=(X-x)*3;r.visible=X<3.2});return c}
/* box */
const BXX=P.grp();bx(BXX,4,.08,4.8,0xe9c79a,0,0);for(const s of[-1,1])bx(BXX,.08,.85,4.8,0xe9c79a,s*2,.42);bx(BXX,4,.85,.08,0xe9c79a,0,.42,-2.4);bx(BXX,4,.2,.08,0xe9c79a,0,.1,2.4);
const LID=P.grp();bx(LID,4.16,.1,4.96,0xf4d9b0,0,.45);for(const s of[-1,1]){bx(LID,.08,.5,4.96,0xe3bd8b,s*2.06,.22);bx(LID,4.16,s>0?1.1:.5,.08,0xe3bd8b,0,s>0?-.08:.22,s*2.46)}bx(LID,.4,.03,5,0xe4335a,0,.52);bx(LID,4.2,.03,.4,0xe4335a,0,.52);bx(LID,.4,1.3,.03,0xe4335a,0,-.15,2.52);for(const s of[-1,1])bx(LID,.8,.4,.4,0xff5a7a,s*.45,.7).rotation.z=s*.35;bx(LID,.3,.3,.3,0xe4335a,0,.68);
const boxed=(x,y,z,s,rx=0)=>{put(BXX,{x,y,z,s,rx});put(LID,{x,y:y+.86*s*Math.cos(rx),z:z+.86*s*Math.sin(rx),s,rx})};
/* other props */
const TB=P.grp();bx(TB,2.6,.12,1.9,0xffffff,0,1.06);bx(TB,2.62,.5,.04,0xffffff,0,.85,.96);for(let i=0;i<7;i++)bx(TB,.19,.5,.05,0xe4335a,-1.2+i*.4,.85,.97);for(const x of[-1.1,1.1])for(const z of[-.75,.75])bx(TB,.13,1,.13,0x8a5a3a,x,.5,z);
const CLOTH=P.grp();for(let i=0;i<9;i++)for(let j=0;j<10;j++)bx(CLOTH,1,.1,1,(i+j)%2?0xffffff:0xf08aa0,-4+i,-.05,-4.5+j);
const BAN=P.grp();adopt(BAN,P.text(['WELCOME','LEBRON'],3.1,1.25,{bg:'#fff3c9',c:'#c41e3a',edge:'#c41e3a'})).position.set(1.55,-1.25,0);
const LAD=P.grp();for(const s of[-1,1])bx(LAD,.1,4.4,.1,0xc8894e,s*.42,2.2);for(let i=0;i<9;i++)bx(LAD,.8,.08,.1,0xc8894e,0,.35+i*.48);
const HAM=P.grp();bx(HAM,.08,.6,.08,0x8a5a3a,0,.1);bx(HAM,.4,.2,.2,0x5a646d,0,.45);
const BAL=[0xe4335a,0xffd23f,0x3dc1f2,0x7be07b,0xff8fb0,0xa56be0,0xf4a33b,0xffffff,0xe4335a].map(c=>P.balloon(c));
const PH=P.phone(),KN=P.grp();bx(KN,.12,.34,.1,0x3a3a40,0,.1);bx(KN,.05,.95,.2,0xe5edf2,0,.7);
const ARM=P.box(.36,.36,1,0x7a4b32);
const BAG=P.grp();bx(BAG,.16,.2,.16,0xb9c2c8,0,.1);bx(BAG,.34,.3,.34,0xffb3cf,0,.34);bx(BAG,.5,.55,.5,0xffb3cf,0,.75);
const SL=P.grp();bx(SL,.5,.13,.42,0xe8b45c,0,0);bx(SL,.51,.06,.43,0xe4335a,0,.09);bx(SL,.4,.13,.42,0xe8b45c,-.05,.18);bx(SL,.38,.08,.43,0xff9ec2,-.06,.28);bx(SL,.14,.14,.14,0xe4335a,-.12,.38);
const CHK=G(LE.h);const chL=bx(CHK,.4,.4,.5,0x8d5a3e,-.42,.27,.24),chR=bx(CHK,.4,.4,.5,0x8d5a3e,.42,.27,.24);
const SC=P.suitcase(0x3d5a80,3),SR=P.suitcase(0x8a5a3a,2);
const GATE=P.grp();for(const s of[-1,1]){bx(GATE,.4,2,.4,0xf3ece0,s*2.35,1);bx(GATE,.55,.16,.55,0x2a9d8f,s*2.35,2.05);for(let i=0;i<4;i++)bx(GATE,.22,1.2,.1,0xffffff,s*(2.8+i*.4),.6);bx(GATE,1.7,.12,.08,0xffffff,s*3.4,.8)}
const FING=P.grp();bx(FING,.42,.4,1.5,skin.t,0,.25,.75);bx(FING,.34,.05,.24,0xffdfc4,0,.46,.14);bx(FING,1.3,.7,1.2,skin.t,.38,.4,1.95);bx(FING,1.45,.95,2.6,0xf4c430,.38,.45,3.8);
const DAY=[1,2].map(n=>P.text(['DAY',''+n],1.9,1.9,{bg:'#ffffff',c:'#c41e3a',edge:'#15120f'}));
/* LeBron with a mouth full of cake: chews all video long */
function leb(t,p={},o={}){act(LE,{ra:1.2,rz:.12,wide:.55,...p});const f=o.full??1;CHK.visible=f>.02;const c=o.still?0:Math.sin(t*11)*.12;chL.scale.setScalar(f*(1+c));chR.scale.setScalar(f*(1-c));if(o.slice!==0)hold(LE,SL,'r',.02,-.05,.1,[p.ra??1.2,0,0]);return LE}
const banner=(drop=0,x=xa-1.95,y=4.95)=>put(BAN,{x,y,z:.35,rz:-drop});
const ladder=(t,p={})=>{put(LAD,{x:xa+1.7,y:0,z:1.05,rx:-.12});act(MAN,{x:xa+1.7,y:2.35,z:1.35,r:2.7,ra:2.4+Math.sin(t*16)*.4,la:1.4,...p});hold(MAN,HAM,'r',0,-.05,.05,[1.4,0,0])};
const top=(X,d,tz,sx=0,ox=0)=>cam([X+ox+sx,1.9+d*.94,4+tz+d*.34],[X+ox+sx,1.9,4+tz]);
music({bpm:104,feel:'major',key:0});TAIL=2.4;

// 0 LeBron is coming
{const l=W_(0,'lebron'),y=W_(0,'andre');
shot(0,l-.1,(t,k)=>{act(A,{x:xa,z:4.4,y:Math.abs(Math.sin(t*7))*.28,ra:2.7,rz:-.3,la:.4,lz:.4,hy:Math.sin(t*3.2)*.65,wide:1.5,talk:.25,brow:-.8});cam([xa,2.7,mix(10.6,9.2,k)],[xa,2.15,4]);return{sx:xa}});
shot(l-.1,y-.15,(t,k)=>{const x=xa-6.5,st=t*8;leb(t,{x,z:mix(9.6,11.2,k),walk:st,la:0,ra:0,rz:.15,wide:1.5,brow:-.3,hz:Math.sin(st)*.04},{full:0,slice:0});hold(LE,SC,'l',0,-.85,.05);cam([x+.4+shake(t,l,.12),1.2,mix(17.6,16.6,k)],[x,2.15,10]);ui(()=>pow(t,l,...scr(x,3,10),1.5));return{sx:x}});
shot(y-.15,L(1),(t,k)=>{const q=t*9;act(A,{x:xa+Math.sin(t*4)*.55,z:4.4,r:Math.sin(t*4)*.5,y:Math.abs(Math.sin(q))*.65,la:2.8,ra:2.8,lz:.3+.2*Math.sin(q*2),rz:.3-.2*Math.sin(q*2),wide:1.7,talk:1,brow:-1,sq:1+.1*Math.sin(q*2)});cam([xa,2.5,mix(10.8,10,k)],[xa,2.35,4]);ui(()=>bubble(t,y+.3,L(1),'EEEEEE!',[W/2+20,300],{dx:-20,dy:20,z:56,c:'#ffe066'}));return{sx:xa}});
sfx('boing',.35,.5);sfx('thud',l,1);sfx('sparkle',l+.1);sfx('boing',y+.3,.6);sfx('gasp',y,.7)}
// 1 balloons, banner, cake, writing
{const b=W_(1,'balloon'),n=W_(1,'banner'),h=W_(1,'him'),h2=W_(1,'him',1),c=W_(1,'cake'),w=W_(1,'big');
shot(L(1),h-.1,(t,k)=>{const up=io(seg(t,b,h+.2))*1.0,x=xa-.2;act(A,{x,z:4.4,y:up+.05*Math.sin(t*8)*(up>.1),la:2.85,ra:2.85,lz:-.1,rz:-.1,walk:up>.05?t*16:null,brow:-1,talk:up>.05?.9:.2,wide:1.4});BAL.forEach((o,i)=>{const kk=out(seg(t,L(1)+i*.09,L(1)+i*.09+.25));put(o,{x:x+(i-4)*.07,y:2.35+up+rnd(i)*.35-(i%3)*.12,z:4.5+(i%3)*.12,rz:-(i-4)*.2+Math.sin(t*3+i)*.05,s:Math.max(.01,kk)})});cam([x,2.9,mix(15.4,14.6,k)],[x,2.85,4]);return{sx:x}});
shot(h-.1,h2-.1,(t,k)=>{ladder(t);banner(.42*(1-back(seg(t,n-.15,n+.12))));act(A,{x:xa-1.2,z:3.4,r:.5+2*0,la:2.6+Math.sin(t*9)*.2,ra:2.6-Math.sin(t*9)*.2,lz:.2,rz:.2,wide:1.5,talk:.7,brow:-.6,y:hop(t,n,.35,.35)});cam([xa+.1+shake(t,n,.1),3.2,mix(15.4,14.6,k)],[xa+.1,2.95,1.5]);return{sx:xa}});
shot(h2-.1,w-.12,(t,k)=>{const f=seg(t,c-.3,c),y=1.75+7*(1-f*f),hit=t>c;put(TB,{x:xa,z:4.2,s:[1,1-.18*Math.sin(seg(t,c,c+.3)*Math.PI),1]});cake(CK0,{x:xa,y:y-.45-.18*Math.sin(seg(t,c,c+.3)*Math.PI),z:4.35,s:.62,rx:.62,vis:t>c-.32},{w:[0,0,0]});act(A,{x:xa,z:2.3,y:hop(t,c,.4,.55)+.25,la:hit?2.8:1.2,ra:hit?2.8:1.2,lz:hit?.35:-.3,rz:hit?.35:-.3,wide:1.5,talk:hit?1:.2,brow:-1,py:hit?-.4:1,hx:hit?0:-.3});if(hit)burst(t,c,xa,1.3,4.6,{c:0xffb3cf,n:16,s:.9});cam([xa+shake(t,c,.2),3.6,mix(12.2,11.4,k)],[xa,2.3,3.6]);return{sx:xa}});
shot(w-.12,L(2),(t,k)=>{put(TB,{x:xa,z:4.2});cake(CK0,{x:xa,y:1.3,z:4.35,s:.62,rx:.62},{w:[0,0,0]});const q=Math.sin(t*9);act(A,{x:xa+q*.12,z:2.45,y:.6,la:1.0,ra:1.15,lz:-.25,rz:-.3+q*.12,hx:.12,py:-1,brow:.7,wide:.6,hz:q*.08});put(BAG,{x:xa+.2+q*.4,y:1.95,z:4.0,s:.62,rz:q*.15});cam([xa,3.6,mix(10.4,9.9,k)],[xa,2.35,3.6]);return{sx:xa}});
sfx('pop',b-.5,.6);sfx('pop',b-.3,.6,{f:500});sfx('slideup',b,.6);sfx('bam',h+.35,.5);sfx('bam',n-.1,.8);sfx('whoosh',c-.4,.6);sfx('boom',c,.8);sfx('splat',c+.03,.8);sfx('sparkle',w,.8)}
// 2 the writing
{const w=[W_(2,'welcome'),W_(2,'lebron'),W_(2,'love'),W_(2,'andre')];shot(L(2),L(3),(t,k)=>{put(CLOTH,{x:xa,y:1.2,z:4});const v=[0,1,2].map(i=>back(seg(t,w[i]-.06,w[i]+.16)));cake(CK0,{x:xa,y:1.2,z:4},{w:v});const i=t<w[1]-.2?0:t<w[2]-.2?1:2,z=[-1.35,-.7,.1][i],a=[w[0],w[1],w[2]][i],b=[w[1]-.25,w[2]-.25,w[3]+.55][i],q=seg(t,a-.1,b);put(BAG,{x:xa+mix(-1.35,1.45,q)+(t>w[3]+.6?(t-w[3]-.6)*9:0),y:2.15+Math.abs(Math.sin(t*14))*.08,z:4+z,s:1,rz:-.35,rx:.3});top(xa,mix(8.4,7.9,k),.5);ui(()=>{if(t>w[3]+.1)confetti(t,w[3]+.1,L(3),26)});return{sx:xa}});w.forEach((a,i)=>sfx('splat',a,.45));sfx('tada',w[3]+.55,.6)}
// 3 one slice, not swallowed
{const c=W_(3,'cut'),s=W_(3,'slice'),h=W_(3,'him'),sw=W_(3,'swallow');
shot(L(3),h-.12,(t,k)=>{const d=t>s,kn=t<s-.12?-.1+.1*Math.sin(t*6):mix(0,-1,out(seg(t,s-.12,s)));put(TB,{x:xa,z:4.2});cake(d?CK1:CK0,{x:xa,y:1.3,z:4.35,s:.62,rx:.62});const g=out(seg(t,s+.25,s+.7));act(LE,{x:xa+.1,z:2.3,y:.62,la:t>s+.2?1.75:.6,ra:1.5+(t<s?.7:0)*(1-seg(t,s-.12,s)),rz:-.1,lz:-.25,hx:t>s+.3?0:.28,py:t>s+.3?0:-1,wide:1.5,talk:t>s+.45?.9:.15,brow:-.6});put(KN,{x:xa+.7,y:2.55+kn*.75,z:4.6,rx:Math.PI,s:.95,vis:t<s+.3});{const y1=2.62+kn*.75,y0=2.95,dy=y1-y0,dz=1.95,l=Math.hypot(dy,dz);put(ARM,{x:xa+.7,y:(y0+y1)/2,z:2.65+dz/2,rx:-Math.atan2(dy,dz),s:[1,1,l],vis:t<s+.3})};if(d)put(SL,{x:mix(xa+.68,xa,g)+g*1.0,y:mix(1.4,2.95,g),z:mix(5,3.4,g),s:1.1});if(d)burst(t,s,xa+.7,1.4,5,{c:0xe8b45c,n:9,s:.5,d:.5});cam([xa+.1+shake(t,s,.1),3.6,mix(12,11.2,k)],[xa+.1,2.3,3.6]);return{sx:xa}});
shot(h-.12,L(4),(t,k)=>{leb(t,{x:xa,z:4,la:.1,lz:.1,brow:t>sw?-1:0,px:t>sw+.45?Math.sin((t-sw)*7):0,sq:1+.015*Math.sin(t*22)});cam([xa+.3,2.9,mix(9.2,8.2,k)],[xa+.3,2.5,4]);ui(()=>bubble(t,h+.25,sw,'nom nom',[W/2-90,300],{dx:-170,dy:20,z:46}));return{sx:xa}});
sfx('slam',s,.5);sfx('gasp',s+.45,.4);for(let i=0;i<4;i++)sfx('crunch',h+.1+i*.38,.45)}
// 4 the phone
{const r=W_(4,'ring'),a=W_(4,'avdija'),p=W_(4,'podz'),c=W_(4,'come');
shot(L(4),a-.12,(t,k)=>{const x=xa-.65,z=Math.sin(t*70)*.04*(t<r+.6);ladder(t,{});banner(.12);leb(t,{x:xa+1.25,z:3.2,r:-.2});const up=io(seg(t,r+.5,r+.8));act(A,{x,z:4.6,r:.1,la:mix(1.35,2.45,up),lz:mix(-.1,-.02,up),brow:-1,wide:t>r+.8?1.2:.7,talk:.3,hx:up<1?.15:0,py:up<1?-1:0});hold(A,PH,'l',z,-.05,.1,[mix(1.35,2.6,up),0,z]);cam([xa+.1,3.2,mix(14,13.3,k)],[xa+.1,2.95,3]);ui(()=>bubble(t,L(4)+.1,r+.55,'RING RING!',[230,560],{dx:-150,dy:60,z:46,c:'#9fe3ff'}));return{sx:xa}});
shot(a-.12,c-.12,(t,k)=>{const x=xa;act(A,{x,z:5.4,la:2.45,lz:-.02,ra:t>p?1.6:.2,rz:.5,brow:-1,...say(t,a,c),px:t>p?1:-1,wide:1.4});hold(A,PH,'l',0,-.05,.1,[2.6,0,0]);for(const[g,s,h]of[[AV,-1,a],[PZ,1,p]]){const y=6*(1-seg(t,h-.25,h+.03))**2;act(g,{x:x+s*1.45,z:2.6,y:y+.55+hop(t,h+.1,.3,.3),la:s<0?2.7:.3,ra:s>0?2.7:.3,lz:.3,rz:.3,wide:1.5,talk:.2,sq:1-.22*Math.sin(seg(t,h+.03,h+.25)*Math.PI),vis:t>h-.25});put(PL[s<0?0:1],{x:x+s*1.45,z:2.6})}cam([x+shake(t,a,.1)+shake(t,p,.1),3.1,mix(14.6,13.8,k)],[x,2.45,3.6]);ui(()=>{pow(t,a+.03,...scr(x-1.4,3,2.8),.9);pow(t,p+.03,...scr(x+1.4,3,2.8),.9)});return{sx:x}});
shot(c-.12,L(5),(t,k)=>{const m=t<E(4)+.15?.55+.8*mouth(t):.4,x=xa-.55;leb(t,{x:xa+1.15,z:2.9,r:-.25,brow:-1,px:-1,y:hop(t,c,.3,.4)},{still:t>c});act(A,{x,z:4.6,r:.12,la:2.45,lz:-.02,ra:1.45,rz:1.1,brow:-.9,wide:1.7,talk:m,lean:.12,hz:Math.sin(t*24)*.05,sq:1+.04*Math.sin(t*28)});hold(A,PH,'l',0,-.05,.1,[2.6,0,0]);cam([xa-.08+shake(t,c,.2,.7),2.7,mix(11,10.2,k)],[xa-.08,2.5,3.8]);return{sx:xa}});
sfx('ring',L(4)+.12,1);sfx('thud',a,.8);sfx('thud',p,.8);sfx('scratch',c-.15,.6);sfx('gasp',E(4)+.15,.8)}
const PL=[0,1].map(()=>P.box(1.5,.55,1.2,0xffc928));
// 5 two days
{const tw=W_(5,'two'),d=W_(5,'days'),di=W_(5,'di'),t2=W_(5,'two',1),r=W_(5,'raas'),d2=W_(5,'days',1);
shot(L(5),di-.1,(t,k)=>{leb(t,{x:xa,z:4.4,brow:-.3,px:t<d?-1:1});[tw,d].forEach((h,i)=>{const q=back(seg(t,h-.05,h+.15));put(DAY[i],{x:xa+(i?.9:-.9),y:3.65-(1-q)*-3,z:3.6,s:.86,rz:(i?-.07:.07),vis:t>h-.05})});cam([xa+shake(t,tw,.1)+shake(t,d,.1),3.2,mix(12.6,11.8,k)],[xa,3.0,4]);return{sx:xa}});
shot(di-.1,t2-.12,(t,k)=>{const x=mix(xa-1.3,xa+1.1,k),j=Math.abs(Math.sin(t*12))*.06;leb(t,{x:x+.95,z:4.6,r:.75,lean:-.22,brow:-1,y:j,la:.4,lz:.6});act(A,{x:x-.75,z:4.3,r:1.25,la:1.5,ra:1.5,lean:.42,walk:t*15,brow:.9,wide:1.2,talk:.4});if(k>0)for(let i=0;i<5;i++){const q=(t*2.4+i*.2)%1;put(PUF[i],{x:x-.9-q*1.2,y:.15+q*.5,z:4.9+rnd(i)*.5,s:1-q})}cam([mix(xa-.35,xa+1.05,k),2.8,12.8],[mix(xa-.35,xa+1.05,k),2.2,4.4]);return{sx:xa}});
shot(t2-.12,L(6),(t,k)=>{const f=t>d2+.2,dr=out(seg(t,d2+.2,d2+.5));ladder(t,{r:f?.1:mix(2.7,.25,io(seg(t,t2,t2+.3))),x:xa+1.45,ra:f?2.7:2.6,la:f?2.7:1.3,rz:.3,lz:f?.3:.1,wide:f?1.6:1.5,talk:f?1:.3,brow:-1,hx:f?0:.1});put(LAD,{x:xa+1.45,z:1.05,rx:-.12});banner(.95*dr+(t>d2+.5?Math.sin((t-d2)*9)*.1*(1-seg(t,d2+.5,L(6))):0));cam([xa-.05+shake(t,d2+.45,.12),4.1,mix(13.4,12.8,k)],[xa-.05,3.6,1]);ui(()=>bubble(t,d2+.35,L(6),'mi jus finish!',head(MAN),{dx:-330,dy:70,z:46}));return{sx:xa}});
sfx('stamp',tw,1);sfx('stamp',d,1);sfx('steps',di,.6,{n:9,gap:.17});sfx('ding',t2,.5);sfx('slide',d2+.2,.6);sfx('bonk',d2+.5,.7)}
const PUF=[0,1,2,3,4].map(()=>P.box(.35,.35,.35,0xe5dccb));
// 6 Aiden's gate
{const r=W_(6,'reach'),ra=W_(6,'randle'),c=W_(6,'cake'),X=xi;
const g=()=>put(GATE,{x:X,z:4.9});
shot(L(6),ra-.45,(t,k)=>{g();const q=seg(t,L(6),r+.75),x=mix(X-2.3,X-.35,q),st=q<1;leb(t,{x,z:6,r:st?1:.15,walk:st?t*9:null,brow:-.4,la:0});hold(LE,SC,'l',0,-.85,.05);HOME.Aiden.lamp.visible=false;cam([X-.2,2.6,mix(14.2,13.4,k)],[X-.2,2.2,5]);return{sx:X}});
shot(ra-.45,c-.15,(t,k)=>{g();const q=out(seg(t,ra-.35,ra+.05));leb(t,{x:X-1.05,z:5.7,r:.1,la:0,px:1,y:hop(t,ra+.05,.25,.2)});hold(LE,SC,'l',0,-.85,.05);const x=mix(X+4,X+.95,q);act(RA,{x,z:5.9,r:mix(-1,-.1,q),walk:q<1?t*14:null,la:1.35,ra:1.35,lz:-.02,rz:-.02,wide:1.4,talk:.3,brow:-.5,y:hop(t,ra+.05,.25,.15)});boxed(x-.05*(1-q),1.55,7.15,.33);cam([X+.12+shake(t,ra+.05,.1),3,mix(15.4,14.6,k)],[X+.12,2.35,5.5]);return{sx:X}});
shot(c-.15,L(7),(t,k)=>{g();const q=back(seg(t,c-.1,c+.12));act(RA,{x:X,z:4.6,la:1.45,ra:1.45,lz:.05,rz:.05,wide:1.7,talk:.3,brow:-.8});boxed(X,1.15+.12*q,mix(5.6,6.1,q),.42,.25);cam([X+shake(t,c,.08),3.7,mix(11.8,11.2,k)],[X,2.35,5]);return{sx:X}});
sfx('steps',L(6)+.1,.6,{n:5,gap:.22});sfx('creak',r-.3,.4);sfx('steps',ra-.4,.6,{n:3,gap:.13});sfx('thud',c,.6);sfx('sparkle',c+.1,.8)}
// 7 joy
{const e=W_(7,'eye'),y=W_(7,'yuh'),h=W_(7,'him'),o=W_(7,'open'),X=xi;
shot(L(7),y-.12,(t,k)=>{const w=t>e+.35;act(AI,{x:X,z:3.6,la:1.9,ra:1.9,lz:-.45,rz:-.45,brow:-1,wide:.9+.2*Math.sin(t*20)*w,talk:.12+.12*Math.abs(Math.sin(t*17)),hz:Math.sin(t*15)*.03*w,tears:w,big:1.2+k*1.3,hx:-.05});cam([X,2.6,mix(8.8,7.0,k)],[X,2.35,3.6]);return{sx:X}});
shot(y-.12,h-.12,(t,k)=>{const cm=W_(7,'cake');leb(t,{x:X+1.05,z:3.7,r:-.35,brow:-1,px:-1,hx:t>cm?Math.sin((t-cm)*13)*.12:0,sweat:1});act(AI,{x:X-.95,z:4,r:.35,la:1.15+Math.sin(t*12)*.1,ra:1.15-Math.sin(t*12)*.1,lz:-.4,rz:-.4,...say(t,y,h),wide:1.4,brow:-1,tears:1,big:1.7});put(TB,{x:X,z:6,s:[.8,.72,.7]});boxed(X,.82,6,.38,.1);cam([X,2.8,mix(13,12.3,k)],[X,2.1,4]);return{sx:X}});
shot(h-.12,L(8),(t,k)=>{const q=io(seg(t,o-.05,o+.4)),f=out(seg(t,o+.4,o+.9));put(TB,{x:X,z:4.6});put(BXX,{x:X,y:1.12,z:4.6,s:.5});cake(CK0,{x:X,y:1.16,z:4.6,s:.5});const th=.36*q+.03*Math.sin(t*22)*(1-f)*q,hz=5.84;put(LID,{x:X,y:1.55+1.24*Math.sin(th),z:hz-1.24*Math.cos(th),s:.5,rx:th});act(AI,{x:X,z:2.6,y:.25+.75*q+hop(t,o+.5,.3,.2),la:1.55+q*.75,ra:1.55+q*.75,lz:.25,rz:.25,brow:-1,tears:1,big:1.7,wide:1.6,talk:q*.8,py:-1*(q>.7),hx:.12*q});if(q>.5)put(GLO,{x:X,y:2.2,z:4.2});cam([X,3.3,mix(12,10.8,k)],[X,2.45,3.4]);return{sx:X}});
sfx('aww',e+.2,.6);sfx('sniff',y-.45,.7);sfx('creak',o-.1,.5);sfx('whoosh',o+.45,.6);sfx('sparkle',o+.5,1);hush(y,h)}
const GLO=P.grp();{const l=new T.PointLight(0xffe9b0,4,6,1.4);GLO.add(l)}
// 8 + 9 + 10 the cake from above. The lid still covers the bottom edge until line 10.
const X=xi,above=(o,lid=0)=>{put(CLOTH,{x:X,y:1.1,z:4});put(BXX,{x:X,y:1.16,z:4});cake(CK1,{x:X,y:1.2,z:4},o);put(LID,{x:X,y:2.08,z:4+3.5+lid*6,s:1,vis:lid<1})};
{const a=W_(8,'andre'),s=W_(8,'scratch');const e8=s+.92;shot(L(8),e8,(t,k)=>{const q=io(seg(t,s,s+.75));above({s1:q});const z=io(seg(t,a-.1,a+.35));top(X,mix(8.3,mix(7.7,7.2,k),z),mix(.55,.72,z),shake(t,s+.1,.04,.9));return{sx:X}});
shot(e8,L(9),(t,k)=>{const q=io(seg(t,e8+.12,e8+.32));act(AI,{x:X-.75,z:4,r:.45*q,la:.2,ra:.2,hy:.35*q,px:q,wide:.6,talk:.1,brow:-.7,tears:1,big:1.6});leb(t,{x:X+.78,z:3.5,r:-.08,hy:.1*q,hx:-.08*q,px:q*2-1,brow:-1,sweat:1});cam([X+.12,2.75,10.3-.4*k],[X+.12,2.35,4]);return{sx:X}});
sfx('scratch',s,.8);sfx('sting',s+.75,.5)}
{const u=W_(9,'under'),l=W_(9,'love'),j=W_(9,'james'),s=W_(9,'scratch'),e=Math.min(s+1.35,L(10)-.5);
const sw=t=>mix(-2.3,2.9,io(seg(t,u+.05,l-.12)));
shot(L(9),e,(t,k)=>{const x=sw(t);above({s1:1,sweep:x,s2:io(seg(t,s,s+.85))});const bye=seg(t,l-.15,l+.2);put(FING,{x:X+x-.05+bye*4,y:1.95,z:4.42,vis:bye<1});const z=io(seg(t,l,j));top(X,mix(7.2,mix(6.9,6.7,k),z),mix(.72,.95,z),shake(t,s+.1,.04,.8));return{sx:X}});
shot(e,L(10),(t,k)=>{act(AI,{x:X,z:3.6,la:.2,ra:.2,brow:-.8,wide:.6,talk:0,tears:1,big:1.6,blink:(t-e)%.36>.2&&(t-e)%.36<.3,py:-.8,hx:.1,hz:.14*io(seg(t,e+.15,e+.4))});cam([X,2.7,7.6-.2*k],[X,2.45,3.6]);return{sx:X}});
sfx('splat',u+.15,.6);sfx('slide',u+.3,.5);sfx('scratch',s,.8);sfx('sting',s+.85,.5);silence(e,W_(10,'one'))}
{const o=W_(10,'one'),p=W_(10,'piece'),b=W_(10,'bomb'),mi=W_(10,'missin');
shot(L(10),b-.1,(t,k)=>{const q=io(seg(t,o,o+.5)),z=io(seg(t,p-.1,p+.5));above({s1:1,s2:1,sweep:9},q);top(X,mix(6.7,5.6,z)-.3*k,mix(.95,1.55,z),0,mix(0,.35,z));return{sx:X}});
shot(b-.1,L(99),(t,k,v)=>{const gu=E(10)+.75,down=t<mi+.35,sm=t>gu,g=t>gu&&t<gu+.3;
 put(BXX,{x:X+.17,y:1.6,z:4.75,s:.36,rx:.85});cake(CK1,{x:X+.17,y:1.63,z:4.78,s:.36,rx:.85},{s1:1,s2:1,sweep:9,da:t>mi&&(t-mi)%.4<.27?1+.5*(1-seg(t,mi,mi+.2)):0});
 act(AI,{x:X-.4,z:3.0,y:.42,la:.5,ra:.5,lz:.1,rz:.1,brow:-1,tears:1,big:1.7,hx:down?.2:-.02,py:down?-1:0,px:down?.4:sm?1:0,hy:sm?.38*io(seg(t,gu+.35,gu+.6)):0,wide:down?1.1:.7,talk:down?.7:.1+.1*Math.abs(Math.sin(t*19)),hz:down?0:Math.sin(t*17)*.02});
 leb(t,{x:X+.93,z:1.7,y:.35,r:-.12,brow:-1,px:t<gu?-1+2*(Math.sin(t*2.6)>.2):0,ra:1.45,rz:-.12,sweat:1,sq:g?1-.12*Math.sin((t-gu)/.3*Math.PI):1},{full:1-seg(t,gu,gu+.22),still:t>mi});
 cam([X+.2+shake(t,mi,.07,.4),3.75,mix(9.6,9.3,k)],[X+.2,2.3,3.4]);ui(()=>bubble(t,gu,L(99)+1,'GULP.',head(LE),{dx:-150,dy:20,z:54}));return{sx:X}});
sfx('whoosh',o,.5);sfx('sad',E(10)+.05,.6);sfx('pop',E(10)+.75,.9,{f:220});hush(b-.1,E(10))}
