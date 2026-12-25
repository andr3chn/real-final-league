/* Everything a trade video needs on top of kit.js. Read GUIDE.md first. All times are seconds in the finished video. */
const ACT=[],reg=g=>{g.visible=false;ACT.push(g);return g};
/* ---------- time: TIME comes from the voice (time.js) ---------- */
const nw=s=>s.toLowerCase().replace(/[^a-z]/g,'');
const L=i=>i>=TIME.lines.length?TIME.dur:Math.max(0,TIME.lines[i].a-.08),E=i=>TIME.lines[i].b;
const W_=(i,w,n=0)=>{const q=TIME.lines[i].w.filter(x=>nw(x[0]).startsWith(nw(w)));if(!q[n])throw Error(`line ${i} has no "${w}" #${n}: ${TIME.lines[i].w.map(x=>x[0]).join(' ')}`);return q[n][1]};
const mouth=t=>TIME.env[Math.max(0,Math.min(TIME.env.length-1,Math.round(t*30)))]||0; // 0..1, the storyteller's voice right now
const during=(t,a,b)=>t>=a&&t<b?mouth(t):0;                                               // lips move only between a and b
/* ---------- people ---------- */
const player=(k,x={})=>{const d=PLAYERS[k];if(!d)throw Error('no player '+k);const[t,r]=TEAM[d.t];return reg(person({name:d.n,top:t,trim:r,pants:t,skin:d.s,sleeve:d.s,hair:d.hc??K,tall:d.tall,wide:d.wide,look:d.look?LOOK[d.look]:hairLook(d),ink2:d.ink2,ink:d.ink,grin:d.grin,...x}))};
const MG={Thomas:{top:0x3fa66a,pants:0x3b4a6b,skin:skin.t,hair:0x4a2e22,stripe:0xffffff},Andre:{top:0x22252e,pants:0x22252e,skin:skin.a,hair:0x17130f,shades:1,chain:1,shoe:0xffc928},
 Aston:{top:0xe8833a,pants:0x4a5568,skin:skin.t,hair:0x2a1c14},James:{top:0xd13b3b,pants:0x2d3142,skin:skin.a,hair:0x5a3a22,stripe:0xf4d35e,cap:0xd13b3b},Darin:{top:0x5aa9e6,pants:0xc9b48a,skin:skin.t,hair:0x1c1512,glasses:1},
 Jake:{top:0x7b5ea7,pants:0x37474f,skin:skin.a,hair:0xb07a3c},Aiden:{top:0xf4c430,pants:0x3d5a80,skin:skin.t,hair:0x3b2417},Evan:{top:0x2f7f79,pants:0x54463a,skin:skin.a,hair:0x8a3f22},
 Ishaan:{top:0xd6457a,pants:0x24324a,skin:skin.t,hair:0x17130f,quiff:1},Arthur:{top:0x8a8f98,pants:0x2f3640,skin:skin.a,hair:0x6b6b6b}};
function wear(g,o){ // extras on any person: cap hood mask pillow bow tie gloves slippers glasses veil nightcap copcap
 const h=g.h,t=g.to;
 if(o.cap!=null){bx(h,.92,.26,.84,o.cap,0,.9);bx(h,.8,.07,.42,o.cap,0,.8,.52)}
 if(o.quiff){bx(h,.8,.2,.4,g.o.hair,.04,1.02,.22).rotation.z=.1}
 if(o.glasses){for(const s of[-1,1]){bx(h,.3,.05,.05,0x15161a,s*.2,.63,.44);bx(h,.3,.05,.05,0x15161a,s*.2,.38,.44);bx(h,.05,.3,.05,0x15161a,s*.34,.5,.44);bx(h,.05,.3,.05,0x15161a,s*.07,.5,.44)}}
 if(o.copcap){bx(h,.98,.2,.9,0x1b2a4a,0,.94);bx(h,1.06,.12,.98,0x1b2a4a,0,1.08);bx(h,.86,.06,.34,0x0d1322,0,.83,.52);bx(h,.16,.16,.05,0xffd23f,0,.98,.47);bx(t,.16,.2,.05,0xffd23f,-.24,.72,.28)}
 if(o.mask)bx(h,.72,.36,.2,0xdff1f7,0,.2,.36),[-1,1].forEach(s=>bx(h,.05,.05,.6,0xdff1f7,s*.43,.28,.05));
 if(o.pillow!=null){for(const s of[-1,1])bx(t,.3,.26,.62,o.pillow,s*.46,1.06,.02);bx(t,1,.26,.26,o.pillow,0,1.06,-.32)}
 if(o.bow!=null){for(const s of[-1,1])bx(t,.16,.17,.08,o.bow,s*.12,.88,.29);bx(t,.08,.1,.1,o.bow,0,.88,.3)}
 if(o.tie!=null)bx(t,.13,.6,.06,o.tie,0,.6,.28);
 if(o.gloves!=null)for(const a of[g.la,g.ra])bx(a,.33,.28,.36,o.gloves,0,-.74);
 if(o.slippers!=null)for(const l of[g.ll,g.rl]){bx(l,.44,.24,.66,o.slippers,0,-.75,.1);bx(l,.16,.14,.12,0xffffff,0,-.6,.36)}
 if(o.veil)bx(h,1,.9,.12,new T.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:.75}),0,.4,-.48),bx(h,.96,.1,.7,0xffffff,0,.95);
 if(o.nightcap!=null){bx(h,.92,.2,.84,o.nightcap,0,.88);bx(h,.6,.3,.55,o.nightcap,.1,1.1);bx(h,.3,.3,.3,o.nightcap,.42,1.18);bx(h,.2,.2,.2,0xffffff,.6,1.05)}
 if(o.apron!=null)bx(t,.7,.9,.06,o.apron,0,.32,.285);
 return g}
const manager=(n,x={})=>{const o={...MG[n],...x},g=reg(person(o));return wear(g,o)};
const extra=(k,x={})=>{const o={...{cop:{top:0x24406e,pants:0x1b2a4a,copcap:1,skin:0x9a6644,hair:K},pastor:{top:0x1a1a1f,pants:0x1a1a1f,bow:0xffffff,skin:0x7d4e34,hair:0xd8d8d8},taxi:{top:0xf2a93b,pants:0x3b4a6b,skin:0x7a4b32,hair:K,cap:0x2b2f3a},mover:{top:0x3d7ea6,pants:0x2f3640,skin:0x8f5b3d,hair:K,cap:0xe4572e,gloves:0xf4a33b},ref:{top:0xffffff,pants:0x17171a,skin:0xb77c52,hair:K,stripe:0x17171a},neighbour:{top:0xc97fb5,pants:0x5b4b8a,skin:0x7d4e34,hair:0xbdbdbd},kid:{top:0xff7a59,pants:0x3d5a80,skin:skin.a,hair:0xb07a3c},man:{top:0x6aa84f,pants:0x3b4a6b,skin:0xb77c52,hair:K},woman:{top:0xe06c9f,pants:0x7a3f6b,skin:0xc48e66,hair:0x3a2418}}[k],...x},g=wear(reg(person(o)),o);if(k=='kid')g.scale.setScalar(.62);return g};
/* act() = pose() from kit plus: sit, lie, px/py (where the pupils look, -1..1), tears, sweat */
const DROPS=[];for(let i=0;i<40;i++)DROPS.push(reg(bx(S,.09,.14,.09,0x6cc8f5)));let dropN=0;
const wp=new T.Vector3();
function act(g,p={}){const s=g.scale.y;pose(g,p);g.rotation.x=g.rotation.z=0;
 if(p.sit){g.ll.rotation.x=g.rl.rotation.x=-1.5;g.position.y=(p.y||0)-.72*s}            // y = height of the seat
 if(p.lie){g.rotation.order='YXZ';g.rotation.x=-Math.PI/2;g.rotation.y=p.r||0}            // on the back; y = height of the bed
 if(p.fall!=null)g.rotation.z=p.fall;
 g.ey.forEach(e=>{e.p.position.x=(p.px||0)*.05;e.p.position.y=-.01+(p.py||0)*.05});
 const t=NOW;if((p.tears||p.sweat)&&g.visible){g.updateMatrixWorld(true);for(let i=0;i<(p.tears?6:4);i++){const d=DROPS[dropN++];if(!d)break;const k=((t*(p.tears?1.7:1.1)+i*.37)%1);wp.set(p.tears?(i%2?-.24:.24):(i%2?-.46:.46),p.tears?.42-k*.75:.85-k*.7,p.tears?.42+k*.16:.15+.1*(i%3));g.h.localToWorld(wp);d.visible=true;d.position.copy(wp);d.scale.setScalar((1-k*.5)*(p.big||1))}}
 return g}
const say=(t,a,b)=>({talk:during(t,a,b),wide:1.15}); // spread into act() for whoever is speaking
/* hold a prop in a hand ('l','r') or on the head/back; local offsets from the hand */
function hold(g,o,side='r',x=0,y=0,z=0,r=[0,0,0]){const a=side=='l'?g.la:side=='r'?g.ra:side=='head'?g.h:g.to;if(o.parent!==a)a.add(o);o.visible=g.visible;o.position.set(x,y+(side=='head'?1:side=='chest'?.5:-.82),z+(side=='chest'?.5:0));o.rotation.set(...r);o.scale.setScalar(1);return o}
function put(o,p={}){if(o.parent!==S)S.add(o);o.visible=p.vis??true;o.position.set(p.x||0,p.y||0,p.z||0);o.rotation.set(p.rx||0,p.r||0,p.rz||0);const s=p.s??1;Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);return o}
/* ---------- props (all start at the floor, y=0, centred, facing +z) ---------- */
const P={
 grp:()=>reg(G(S)),
 box:(w,h,d,c)=>{const g=P.grp();bx(g,w,h,d,c,0,h/2);return g},
 text:(txt,w,h,o={})=>{const g=P.grp(),q=220,t=tex(Math.round(w*q),Math.round(h*q),(c,a,b)=>{c.fillStyle=o.bg||'#ffffff';c.fillRect(0,0,a,b);if(o.edge){c.strokeStyle=o.edge;c.lineWidth=q*.09;c.strokeRect(q*.07,q*.07,a-q*.14,b-q*.14)}c.fillStyle=o.c||'#15120f';c.textAlign='center';c.textBaseline='middle';const ls=[].concat(txt);let z=b/(ls.length*1.18);do{z*=.96;c.font=F(z)}while(Math.max(...ls.map(l=>c.measureText(l.replace(/~/g,'')).width))>a*.88);ls.forEach((l,i)=>{const y=b/2+(i-(ls.length-1)/2)*z*1.12;c.fillText(l.replace(/~/g,''),a/2,y+z*.05);if(l[0]=='~'){const m=c.measureText(l.slice(1)).width;c.save();c.strokeStyle=o.x||'#d62828';c.lineWidth=z*.16;c.lineCap='round';c.beginPath();c.moveTo(a/2-m/2,y+z*.18);c.lineTo(a/2+m/2,y-z*.18);c.stroke();c.restore()}})});const m1=new T.MeshLambertMaterial({map:t});const b=new T.Mesh(new T.BoxGeometry(w,h,o.d||.08),[m(o.side||0xd9d4c7),m(o.side||0xd9d4c7),m(o.side||0xd9d4c7),m(o.side||0xd9d4c7),m1,m(o.side||0xd9d4c7)]);b.castShadow=true;b.position.y=h/2;g.add(b);return g}, // '~text' = crossed out. lines = array
 suitcase:(c=0x8a5a3a,st=0)=>{const g=P.grp();bx(g,1,.72,.36,c,0,.42);for(const s of[-1,1])bx(g,.09,.74,.38,0x4a3020,s*.32,.42);bx(g,.3,.07,.08,0x2a1c14,0,.88);bx(g,.06,.12,.08,0x2a1c14,-.13,.82);bx(g,.06,.12,.08,0x2a1c14,.13,.82);const C2=[0xffd23f,0x2a9d8f,0xe4572e,0xffffff,0x7b4fa3,0x3d9be9];for(let i=0;i<st;i++){const b=bx(g,.2+rnd(i)*.1,.17+rnd(i+3)*.08,.02,C2[i%6],-.38+rnd(i+7)*.76,.16+rnd(i+11)*.52,.19+i*.0015);b.rotation.z=(rnd(i+5)-.5)*1}return g},
 flowers:()=>{const g=P.grp();bx(g,.26,.4,.26,0xe9f3e2,0,.2);for(let i=0;i<9;i++){const a=i/9*TAU,r=i?.17:0;bx(g,.05,.4,.05,0x3f9a55,Math.cos(a)*r*.7,.5,Math.sin(a)*r*.7);bx(g,.17,.17,.17,[0xff5a7a,0xffd23f,0xffffff,0xff8fb0][i%4],Math.cos(a)*r,.74+rnd(i)*.12,Math.sin(a)*r).rotation.set(i,i,0)}return g},
 phone:()=>{const g=P.grp();bx(g,.24,.44,.06,0x15161a,0,.22);bx(g,.2,.36,.02,glow(0x9fe3ff),0,.23,.035);return g},
 cake:o=>{const g=P.grp();bx(g,1.5,.1,1.2,0xffffff,0,.05);bx(g,1.3,.36,1,0xff9ec2,0,.28);bx(g,1.32,.1,1.02,0xffffff,0,.47);for(let i=0;i<7;i++)bx(g,.13,.13,.13,0xe4335a,-.55+i*.18,.55,-.4);return g},
 balloon:(c=0xe4335a)=>{const g=P.grp();bx(g,.03,1.5,.03,0xffffff,0,.75);const b=new T.Mesh(new T.IcosahedronGeometry(.36,1),m(c));b.scale.y=1.2;b.position.y=1.9;b.castShadow=true;g.add(b);return g},
 chair:(c=0xc8894e)=>{const g=P.grp();bx(g,.95,.12,.9,c,0,.72);bx(g,.95,1,.12,c,0,1.25,-.4);for(const x of[-.4,.4])for(const z of[-.37,.37])bx(g,.1,.7,.1,c,x,.35,z);return g}, // seat .78
 armchair:(c=0xb5533c)=>{const g=P.grp();bx(g,1.9,.6,1.4,c,0,.4);bx(g,1.9,1.5,.4,c,0,1.1,-.65);for(const s of[-1,1])bx(g,.35,.95,1.4,c,s*.95,.5);bx(g,1.3,.2,1.1,0xe8c9a0,0,.76,.05);return g},
 couch:(c=0x4f8a8b)=>{const g=P.grp();bx(g,4.2,.6,1.4,c,0,.4);bx(g,4.2,1.4,.4,c,0,1.05,-.65);for(const s of[-1,1])bx(g,.4,1,1.4,c,s*2.1,.55);for(let i=0;i<3;i++)bx(g,1.2,.2,1.1,0xf3e6cf,-1.25+i*1.25,.76,.05);return g},
 bed:(c=0x4a7fc1)=>{const g=P.grp();bx(g,2,.4,3.4,0x8a5a3a,0,.3);bx(g,1.9,.3,3.3,0xffffff,0,.62);bx(g,1.96,.34,2.1,c,0,.66,.6);bx(g,1.2,.24,.6,0xffffff,0,.86,-1.25);bx(g,2.1,1.5,.18,0x8a5a3a,0,.75,-1.75);return g}, // top .8, head at -z
 fridge:()=>{const g=P.grp();bx(g,1.2,2.2,1.1,0xeef2f4,0,1.1);bx(g,1.22,.05,1.12,0xb9c2c8,0,1.5);bx(g,.08,.5,.1,0x9aa5ad,.45,1.85,.58);bx(g,.08,.8,.1,0x9aa5ad,.45,.95,.58);return g},
 table:(c=0xb98a5a,w=2.4,d=1.3)=>{const g=P.grp();bx(g,w,.14,d,c,0,1.1);for(const x of[-1,1])for(const z of[-1,1])bx(g,.14,1.05,.14,c,x*(w/2-.15),.53,z*(d/2-.15));return g}, // top 1.17
 counter:(c=0x8a5a3a,w=4.4)=>{const g=P.grp();bx(g,w,1.25,.9,c,0,.62);bx(g,w+.2,.14,1.1,0xf3e6cf,0,1.3);return g}, // top 1.37
 sapling:()=>{const g=P.grp();bx(g,.09,.7,.09,0x8a5a3a,0,.35);bx(g,.62,.4,.62,0x57b85f,0,.85);bx(g,.4,.3,.4,0x6fcf72,.05,1.15);bx(g,.26,.22,.26,0x57b85f,-.3,.66,.1);bx(g,.8,.07,.8,0x6b4a30,0,.03);return g},
 clock:()=>{const g=P.grp();const d=new T.Mesh(new T.CylinderGeometry(.6,.6,.1,20),m(0xffffff));d.rotation.x=Math.PI/2;g.add(d);const r=new T.Mesh(new T.CylinderGeometry(.68,.68,.08,20),m(0x2b2f3a));r.rotation.x=Math.PI/2;r.position.z=-.03;g.add(r);g.hh=G(g,0,0,.07);bx(g.hh,.08,.32,.03,0x15161a,0,.15);g.mh=G(g,0,0,.09);bx(g.mh,.05,.48,.03,0xd62828,0,.23);return g}, // centre; spin g.hh/g.mh .rotation.z
 roll:()=>{const g=P.grp();const a=new T.Mesh(new T.CylinderGeometry(.24,.24,.36,12),m(0xffffff));a.position.y=.18;a.castShadow=true;g.add(a);const b=new T.Mesh(new T.CylinderGeometry(.08,.08,.37,8),m(0xb08a62));b.position.y=.18;g.add(b);return g},
 pillow:(c=0xffffff)=>{const g=P.grp();bx(g,.95,.62,.26,c,0,.31);return g},
 lamp:()=>{const g=P.grp();bx(g,.5,.08,.5,0x3a3a40,0,.04);bx(g,.07,1.9,.07,0x3a3a40,0,.95);bx(g,.7,.5,.7,0xffe3a0,0,2.05);return g},
 pan:()=>{const g=P.grp();const a=new T.Mesh(new T.CylinderGeometry(.55,.45,.35,14),m(0xb9c2c8));a.position.y=1.15;a.castShadow=true;g.add(a);const b=new T.Mesh(new T.CylinderGeometry(.47,.47,.02,14),m(0x8d99a1));b.position.y=1.33;g.add(b);for(const s of[-1,1])bx(g,.07,1.1,.07,0x3a3a40,s*.45,.55);return g}, // steel drum
 door:(c=0x2a9d8f)=>{const g=P.grp();bx(g,1.5,3.2,.13,c,0,1.6);const q=bx(g,.93,.8,.05,0xffffff,0,1.85,.07);bx(g,.12,.12,.16,0xffd23f,-.55,1.2,.1);return g}, // Thomas's stolen door
 minifig:()=>P.grp()
};
/* ---------- vehicles: face -x like the truck. drive(v,x,{z,dir,y}) dir -1 = left, 1 = right; ride(person,v,seat,pose) ---------- */
function mkwheels(g,xs,z){g.wh=[];for(const x of xs)for(const s of[-z,z]){const w=G(g,x,.5,s),q=new T.Mesh(new T.CylinderGeometry(.5,.5,.36,12),m(0x1d1f24));q.rotation.x=Math.PI/2;q.castShadow=true;w.add(q);bx(w,.36,.36,.4,0xd6dade);g.wh.push(w)}}
P.car=(c=0xffc928,taxi=1)=>{const g=P.grp();bx(g,5.4,.75,2.3,c,0,.95);bx(g,1.25,.3,2.2,c,-2,1.4);bx(g,.9,.3,2.2,c,2.2,1.4);for(const z of[-1.05,1.05])for(const x of[-1.35,.35,1.75])bx(g,.14,1.95,.12,c,x,2.2,z);bx(g,3.4,.16,2.3,c,.2,3.2);bx(g,.06,1.5,2,0xbfe6f5,-1.4,2.3).material=new T.MeshLambertMaterial({color:0xbfe6f5,transparent:true,opacity:.35});if(taxi){const b=P.text('TAXI',1.1,.42,{bg:'#ffffff',d:.3});g.add(b);b.visible=true;ACT.splice(ACT.indexOf(b),1);b.position.set(.2,3.28,0);for(let i=0;i<12;i++)for(const s of[-1,1])bx(g,.22,.16,.02,i%2?0x15161a:0xffffff,-1.3+i*.22,1.18,s*1.165)}bx(g,.1,.25,.4,0xfff3b0,-2.72,1.1,.75);bx(g,.1,.25,.4,0xfff3b0,-2.72,1.1,-.75);bx(g,.14,.24,2.3,0xd6dade,-2.75,.65);bx(g,.1,.2,.35,0xe4335a,2.72,1.1,.75);mkwheels(g,[-1.8,1.8],1.05);g.seats=[[-.65,1.0,.45],[1.05,1.0,.45],[1.05,1.0,-.5]];return g};
P.bus=(c=0x2fa7a0)=>{const g=P.grp();bx(g,9.6,1.05,2.5,c,0,1.05);bx(g,9.62,.16,2.52,0xffffff,0,1.35);bx(g,9.6,.3,2.5,c,0,3.75);for(const z of[-1.18,1.18])for(const x of[-4.72,-2.9,-1.1,.7,2.5,4.72])bx(g,.16,2.2,.14,c,x,2.6,z);bx(g,.1,2.2,2.4,c,4.75,2.6);bx(g,.12,.3,.45,0xfff3b0,-4.82,1.05,.8);bx(g,.12,.3,.45,0xfff3b0,-4.82,1.05,-.8);bx(g,.16,.28,2.5,0xd6dade,-4.85,.65);mkwheels(g,[-3.3,3.3],1.15);g.seats=[[-3.8,1.25,.35],[-2,1.25,.45],[-.2,1.25,.45],[1.6,1.25,.45],[3.5,1.25,.45]];return g}; // seat 0 = driver
function drive(v,x,p={}){const d=p.dir??-1;put(v,{x,y:p.y||0,z:p.z??9.6,r:(d<0?0:Math.PI)+(p.yaw||0),rz:p.rz||0});(v.wh||wheels).forEach(w=>w.rotation.z=(p.spin??x)*-1.9*d);return v}
function ride(g,v,i,p={}){const[x,y,z]=v.seats[i],w=v.localToWorld(new T.Vector3(x,y,z));v.updateMatrixWorld(true);w.set(x,y,z);v.localToWorld(w);act(g,{sit:1,r:-Math.PI/2+v.rotation.y+(p.turn??.55),...p,x:w.x,y:w.y+(p.y||0),z:w.z});return g}
truck.visible=false;ACT.push(truck);truck.seats=[[-1.3,1.6,.3],[.4,1,0],[1.5,1,0],[2.6,1,0]];
ACT.push(hoop);
/* ---------- rooms: a set far from the street. const r=room({wall,floor}); r.x is its centre. Floor 10 wide, back wall z=-3.5, open to camera ---------- */
let roomN=0;function room(o={}){const X=300+40*roomN++,g=reg(G(S,X,0,0)),w=o.w||10,h=o.h||5.4;g.x=X;bx(g,w,.2,9,o.floor||0xb98a5a,0,-.1,.8);for(let i=0;i<w;i++)bx(g,.04,.02,9,0x9a6f45,-w/2+i,.01,.8).castShadow=false;bx(g,w,h,.3,o.wall||0xf1d9b5,0,h/2,-3.6);bx(g,.3,h,9,o.side||o.wall||0xe5c9a2,-w/2,h/2,.8);bx(g,.3,h,9,o.side||o.wall||0xe5c9a2,w/2,h/2,.8);bx(g,w,.24,.36,0xffffff,0,.12,-3.45);
 if(o.window!==0){const x=o.window??-2.6;bx(g,2.5,2,.1,0xffffff,x,3,-3.42);g.win=bx(g,2.2,1.7,.06,glow(0x9fd8ef),x,3,-3.36);bx(g,.1,1.7,.1,0xffffff,x,3,-3.32);bx(g,2.2,.1,.1,0xffffff,x,3,-3.32)}
 if(o.door!=null){bx(g,1.8,3.5,.1,0xffffff,o.door,1.75,-3.42);const pv=G(g,o.door+.78,0,-3.34);bx(pv,1.56,3.35,.12,o.dc||0x8a5a3a,-.78,1.67);bx(pv,.12,.12,.16,0xffd23f,-1.4,1.6,.1);g.pivot=pv}
 if(o.rug)bx(g,4.5,.04,2.8,o.rug,0,.03,1.2).castShadow=false;return g}
/* ---------- screen graphics ---------- */
function later(t,a,b,txt,sub){if(t<a||t>b)return;const k=back(seg(t,a,a+.18)),q=1-seg(t,b-.12,b);g2.save();g2.globalAlpha=q;g2.fillStyle='rgba(18,16,26,.8)';g2.fillRect(0,0,W,H);g2.restore();const j=shake(t,a+.1,12,.3);words(txt,W/2+j,sub?600:660,fit(txt,150),k*q);if(sub)words(sub,W/2-j,760,fit(sub,96),k*q)} // full-screen slam
const fit=(s,z,w=650)=>{g2.font=F(z);const q=g2.measureText(s.replace(/\*/g,'')).width;return q>w?z*w/q:z};
function pop2(t,a,b,txt,x,y,z=90,hot){if(t<a||t>b)return;words(txt,x,y,fit(txt,z),back(seg(t,a,a+.16))*(1-seg(t,b-.1,b)),hot)}
function flash(t,a,d=.18,c='255,255,255'){const k=(t-a)/d;if(k<0||k>1)return;g2.fillStyle=`rgba(${c},${.85*(1-k)})`;g2.fillRect(0,0,W,H)}
function confetti(t,a,b,n=50){if(t<a||t>b)return;for(let i=0;i<n;i++){const q=(t-a)*(.5+rnd(i)*.5)*560+rnd(i+3)*-900;if(q<-20)continue;g2.save();g2.translate(rnd(i+9)*W+Math.sin(t*3+i)*24,q%(H+60));g2.rotate(t*4*rnd(i+2)+i);g2.fillStyle=['#ffcf1f','#ff5a7a','#3dc1f2','#7be07b','#fff'][i%5];g2.fillRect(-9,-6,18,12);g2.restore()}}
const head=(g,dy=.95)=>{g.updateMatrixWorld(true);wp.set(0,dy,.2);g.h.localToWorld(wp);return scr(wp.x,wp.y,wp.z)};      // screen point above someone's head, for bubble()
/* ---------- sound cues: written to a list, turned into audio by mix.py ---------- */
window.SFX=[];window.MUS={bpm:104,key:0,feel:'minor',hush:[],stop:[]};
const sfx=(n,t,g=1,o={})=>{SFX.push([n,+t.toFixed(3),g,o])};
const hush=(a,b)=>MUS.hush.push([a,b]),silence=(a,b)=>MUS.stop.push([a,b]),music=o=>Object.assign(MUS,o);
/* ---------- shots ---------- */
const SH=[];let NOW=0,TAIL=1.6;const post=[];const shot=(a,b,fn)=>{if(!(b>a))throw Error(`shot ends before it starts ${a} ${b}`);SH.push([a,b,fn])};
const ui=f=>post.push(f); // draw 2D (bubble, pow, words...) after the 3D
function resetHouses(){for(const n in HOME){const h=HOME[n];h.pivot.rotation.y=0;h.door.parent!==h.pivot&&h.pivot.add(h.door);h.door.visible=true;h.door.position.set(0,0,0);h.door.rotation.set(0,0,0);h.scale.set(1,1,1);h.lamp.visible=false}}
/* ---------- the grade at the end: the last picture freezes and dims, then each side's letter slams down ---------- */
const CARD=3.6,GR=GRADES.g[TIME.id],SE=()=>TIME.end+TAIL;
function gradeCard(t){const a=t-SE();g2.fillStyle=`rgba(12,14,24,${.8*seg(a,0,.2)})`;g2.fillRect(0,0,W,H);const even=GR[0][1]=='C';
 GR.forEach(([n,l,p],i)=>{const d=.15+i*.45,y=i?800:330;if(a<d)return;const j=shake(a,d+.14,14,.35),st=mix(2.6,1,out(seg(a,d,d+.16)));words(n,W/2+j,y,84,back(seg(a,d,d+.18)));words('*'+l,W/2+j,y+218,240,st,'AB'.includes(l)?'#7be07b':l=='C'?'#ffcf1f':'#ff5a4a');words((p>0?'+':p<0?'\u2212':'')+Math.abs(p)+' points so far',W/2-j,y+300,50,back(seg(a,d,d+.18)))});
 if(even&&a>1.05)words('Too close to call',W/2,190,54,back(seg(a,1.05,1.23)));if(a>1.3)words('as of '+GRADES.date,W/2,1200,34,1)}
function frame(t0){const card=GR&&t0>=SE(),t=card?SE()-.01:t0;NOW=t;dropN=0;g2.clearRect(0,0,W,H);post.length=0;ACT.forEach(o=>o.visible=false);bits.forEach(b=>b.visible=false);resetHouses();S.visible=true;clouds.forEach((c,i)=>c.position.x=-50+i*10+t*.35);
 let s=SH[0];for(const q of SH)if(t>=q[0])s=q;const r=s[2](t,cl((t-s[0])/(s[1]-s[0])),t-s[0])||{};
 light(r.mood||'day');const x=r.sx??C.position.x;sun.position.set(x-9,20,16);sun.target.position.set(x,0,3);R.render(S,C);post.forEach(f=>f());captions(t,TIME.cues);if(card)gradeCard(t0)}
