// Block-town kit: world, people, props, captions. Every frame is a pure function of time.
const T=THREE,W=720,H=1280,TAU=Math.PI*2;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,io=k=>k*k*(3-2*k),out=k=>1-(1-k)**3,back=k=>{const c=1.9;return 1+(c+1)*(k-1)**3+c*(k-1)**2};
const hop=(t,a,d=.38,h=1)=>t>a&&t<a+d?Math.sin((t-a)/d*Math.PI)*h:0;
const rnd=s=>{const x=Math.sin(s*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const R=new T.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),C=new T.PerspectiveCamera(45,W/H,.1,220);
const hemi=new T.HemisphereLight(0xffffff,0x9aa57a,1.9),sun=new T.DirectionalLight(0xfff0d0,2.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:70});sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;S.add(hemi,sun,sun.target);
const M={},m=c=>M[c]??=new T.MeshLambertMaterial({color:c,flatShading:true}),glow=c=>M['g'+c]??=new T.MeshBasicMaterial({color:c});
const bx=(p,w,h,d,c,x=0,y=0,z=0)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),typeof c=='object'?c:m(c));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const F=(z,w=900)=>`${w} ${z}px Mont`;
/* sky */
const sky=(a,b)=>tex(8,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(.72,b);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,w,h)});
let SKY={};function light(k){SKY.day??=sky('#2f8fe6','#bfe3f7');SKY.grey??=sky('#7f93a3','#c3ccd0');SKY.night??=sky('#0c1230','#2c3668');SKY.dawn??=sky('#f08a5d','#ffe3b0');S.background=SKY[k];
 const v={day:[1.9,0xffffff,2.6,0xfff0d0],dawn:[1.6,0xffe2c4,2.3,0xffb070],grey:[1.7,0xdfe8ee,.9,0xe8eef2],night:[1.05,0x9fb0ff,1.15,0xb4c4ff]}[k];hemi.intensity=v[0];hemi.color.set(v[1]);sun.intensity=v[2];sun.color.set(v[3]);S.fog=new T.Fog({day:0xbfe3f7,dawn:0xffe3b0,grey:0xb7c1c6,night:0x1c2450}[k],45,120);lamps.forEach(l=>l.visible=k=='night')}
const lamps=[];
/* ground */
bx(S,240,.2,60,0x7cc257,20,-.1,-14).castShadow=false;bx(S,240,.2,9,0x5c6470,20,-.085,11.5).castShadow=false;bx(S,240,.3,.35,0xd9dcd6,20,0,7.1);bx(S,240,.3,.35,0xd9dcd6,20,0,16);bx(S,240,.2,40,0x7cc257,20,-.1,36);
for(let i=-14;i<26;i++)bx(S,1.7,.02,.18,0xf6e27a,i*4,.02,11.5).castShadow=false;
/* hills and trees */
for(let i=0;i<26;i++){const x=-60+i*7,s=5+rnd(i)*7;for(let k=0;k<3;k++)bx(S,s*(1.9-k*.5),s*.36,s*(1.4-k*.35),[0x4f9a5a,0x5cab63,0x6bbb6c][k],x,s*.18+k*s*.36,-34-rnd(i+9)*8)}
function tree(x,z,s=1,c=0xf08a4b){const g=G(S,x,0,z);g.scale.setScalar(s);bx(g,.45,1.8,.45,0x8a5a3a,0,.9);bx(g,2.2,1.5,2.2,c,0,2.4);bx(g,1.5,1,1.5,c,.15,3.5,.1);bx(g,.9,.7,.9,c,-.9,2.1,.9);return g}
[[-6.2,-.5,1.2],[7,-1.2,1.35,0xf2b544],[-17,1,1,0xe56b4e],[17.5,2,1.1],[29,0,1.3,0xf2b544],[37.8,-.6,1.2,0x56b36a],[50.6,-1,1.3,0x56b36a],[60,1,1,0xf2b544]].forEach(a=>tree(...a));
const clouds=[];for(let i=0;i<14;i++){const g=G(S,-50+i*10+rnd(i)*5,15+rnd(i+3)*10,-30-rnd(i+5)*8);bx(g,5,1.1,2,0xffffff);bx(g,2.8,1.1,2,0xffffff,.4,.9);bx(g,2,.8,2,0xffffff,-2.5,-.3);g.children.forEach(c=>c.castShadow=false);clouds.push(g)}
/* houses */
function house(x,c,roof,dc,trim=0xffffff){const g=G(S,x,0,0),w=7.4,h=3.7,dx=1.3,dw=1.5,dh=3.35;
 const L=dx-dw/2+w/2,Rr=w/2-dx-dw/2;bx(g,L,h,.3,c,-w/2+L/2,h/2,-.15);bx(g,Rr,h,.3,c,w/2-Rr/2,h/2,-.15);bx(g,dw,h-dh,.3,c,dx,dh+(h-dh)/2,-.15);bx(g,.3,h,5,c,-w/2+.15,h/2,-2.6);bx(g,.3,h,5,c,w/2-.15,h/2,-2.6);bx(g,w,h,.3,0x3d2f3a,0,h/2,-5);bx(g,w,.1,5,0x9a6b45,0,.05,-2.6);
 const sh=new T.Shape();sh.moveTo(-w/2-.5,0);sh.lineTo(0,2.3);sh.lineTo(w/2+.5,0);sh.closePath();const gb=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:5,bevelEnabled:false}),m(c));gb.position.set(0,h,-5.1);gb.castShadow=true;g.add(gb);
 for(const s of[-1,1]){const r=bx(g,4.95,.28,6.2,roof,s*2.08,h+1.25,-2.5);r.rotation.z=-s*Math.atan2(2.3,w/2+.5)}
 for(const wx of[-2.1]){bx(g,2.1,1.6,.12,trim,wx,2,.04);const gl=bx(g,1.8,1.3,.06,0x9fd8ef,wx,2,.1);bx(g,.1,1.3,.1,trim,wx,2,.12);bx(g,1.8,.1,.1,trim,wx,2,.12);bx(g,2.3,.35,.4,0xa8603a,wx,1.05,.2);for(let i=0;i<5;i++)bx(g,.24,.26,.24,[0xffd23f,0xff6b6b,0xffffff][i%3],wx-.85+i*.42,1.33,.2);g.win=gl}
 bx(g,.14,dh,.14,trim,dx-dw/2-.05,dh/2,.06);bx(g,.14,dh,.14,trim,dx+dw/2+.05,dh/2,.06);bx(g,dw+.24,.14,.14,trim,dx,dh+.05,.06);bx(g,2.3,.16,1.3,0xcfd3d6,dx,.0,.6);
 const pv=G(g,dx+dw/2,.09,.02),d=G(pv);bx(d,dw,dh-.12,.13,dc,-dw/2,(dh-.12)/2);bx(d,dw*.62,.8,.05,0xffffff,-dw/2,1.85,.07).scale.set(1,.9,1);bx(d,.12,.12,.16,0xffd23f,-dw+.18,1.2,.1);g.pivot=pv;g.door=d;g.c=c;
 for(let i=0;i<4;i++)bx(g,.9,.7,.8,0x3f9a55,-3.3+i*.9,.3,.75);
 const l=new T.PointLight(0xffc46b,16,9,1.4);l.position.set(dx,2.2,-1.6);g.add(l);g.lamp=l;l.visible=false;return g}
const HT=house(0,0xf6c453,0x9c4a3c,0x2a9d8f),HA=house(44,0xf28c78,0x3d5a80,0x7b4fa3);
// every manager's house, always the same one
const HOME={Thomas:HT,Andre:HA,Aston:house(-11.5,0x8fd0c5,0x5b6c8f,0xe76f51),James:house(11.8,0xb79ae0,0x54627a,0xf4a261),Darin:house(-23,0xf4a6b7,0x7a4a5a,0x264653),Ishaan:house(23.5,0x9ad27f,0x8a5a44,0xe9c46a),Jake:house(32.8,0x86b8ea,0x6a4c4c,0xe76f51),Aiden:house(55.5,0xf7d488,0x4a6572,0x2a9d8f),Evan:house(-34.5,0xe6dfcf,0x35604f,0xd1495b),Arthur:house(67,0xc9b08a,0x4a4a55,0x3f7cac)};
for(let i=0;i<50;i++){const g=G(S,-14+rnd(i)*64,0,1.6+rnd(i+77)*5);for(let k=0;k<3;k++){const b=bx(g,.07,.28,.07,0x57a043,k*.1-.1,.12);b.rotation.z=(k-1)*.4}}
for(const x of[-5,39]){const g=G(S,x,0,6.4);bx(g,.16,1.1,.16,0x7a5236,0,.55);bx(g,.55,.5,.8,0xe4572e,0,1.25)}
/* people */
const skin={a:0xf2c49b,t:0xeab890};
function person(o){const g=G(S),b=G(g);g.b=b;
 g.ll=G(b,-.2,.85);g.rl=G(b,.2,.85);for(const l of[g.ll,g.rl]){bx(l,.32,.85,.36,o.pants,0,-.42);bx(l,.36,.2,.54,o.shoe||0xffffff,0,-.76,.08)}
 g.to=G(b,0,.85);bx(g.to,.92,1,.52,o.top,0,.5);g.la=G(g.to,-.6,.92);g.ra=G(g.to,.6,.92);
 for(const a of[g.la,g.ra]){bx(a,.27,.42,.34,o.sleeve||o.top,0,-.15);if(o.ink)for(let i=0;i<7;i++){const y=-.05-i*.11,lo=y<-.36,c=0x6b5a5c,q=.05+rnd(i)*.05,b=bx(a,q,q*1.3,.02,c,(rnd(i+4)-.5)*.13,y,(lo?.142:.172));b.rotation.z=rnd(i+8)*1.5;const e=bx(a,.02,q*1.2,q,c,(a==g.la?-1:1)*(lo?.122:.137),y-.03,(rnd(i+6)-.5)*.14);e.rotation.x=rnd(i+3)*1.5}bx(a,.24,.5,.28,o.skin,0,-.58)}
 g.h=G(g.to,0,1);
 if(o.name){const t=tex(256,120,(c,w,h)=>{c.fillStyle=o.ink2||'#fff';c.textAlign='center';let z=70;do{c.font=F(z);z-=2}while(c.measureText(o.name).width>212);c.fillText(o.name,w/2,84)});const p=new T.Mesh(new T.PlaneGeometry(.9,.42),new T.MeshBasicMaterial({map:t,transparent:true}));p.position.set(0,.52,.268);g.to.add(p);const q=o.trim;bx(g.to,.94,.13,.54,q,0,.05);bx(g.to,.6,.17,.535,q,0,.94);bx(g.to,.46,.12,.55,o.skin,0,.97);for(const s of[-1,1]){bx(g.to,.07,.66,.54,q,s*.435,.42);bx(s<0?g.ll:g.rl,.05,.5,.38,q,s*.15,-.27);bx(s<0?g.ll:g.rl,.335,.07,.375,q,0,-.5)}bx(g.ll,.33,.27,.37,o.skin,0,-.665);bx(g.rl,.33,.27,.37,o.skin,0,-.665)}
 {bx(g.h,.82,.78,.74,o.skin,0,.42);if(o.look)o.look(g.h,o,g);else{bx(g.h,.88,.26,.8,o.hair,0,.84,-.01);bx(g.h,.88,.5,.24,o.hair,0,.6,-.3)}bx(g.h,.14,.14,.12,o.skin,0,.36,.42);g.ey=[];g.br=[];for(const s of[-1,1]){const e=G(g.h,s*.19,.5,.375);bx(e,.2,.22,.04,0xffffff);if(o.name)bx(e,.215,.075,.06,o.skin,0,.085,.012);e.p=bx(e,.1,.13,.04,0x1b1518,0,-.01,.02);g.ey.push(e);g.br.push(bx(g.h,.24,.07,.07,o.hair,s*.19,.69,.39))}
  g.mo=bx(g.h,.28,.07,.05,0x6b1f22,0,.18,.375);if(o.grin)bx(g.mo,.24,.032,.02,0xffffff,0,.012,.026);if(o.shades){g.sh=G(g.h,0,.51,.42);bx(g.sh,.34,.22,.08,0x15161a,-.2);bx(g.sh,.34,.22,.08,0x15161a,.2);bx(g.sh,.16,.06,.08,0x15161a,0,.05)}if(o.chain)for(let i=0;i<5;i++)bx(g.to,.1,.1,.06,0xffc928,-.24+i*.12,.86-.1*(2-Math.abs(i-2)),.29);if(o.stripe)bx(g.to,.94,.18,.54,o.stripe,0,.5)}
 if(o.name)g.scale.set((o.tall||1.06)*(o.wide||1),o.tall||1.06,(o.tall||1.06)*(o.wide||1));g.o=o;return g}
function pose(g,p={}){const o={x:0,y:0,z:0,r:0,walk:null,la:0,ra:0,lz:.06,rz:.06,talk:0,brow:0,lean:0,hy:0,hx:0,hz:0,blink:0,sq:1,vis:true,wide:1,...p};g.visible=o.vis;g.position.set(o.x,o.y,o.z);g.rotation.y=o.r;const w=o.walk==null?0:Math.sin(o.walk);g.ll.rotation.x=w*.75;g.rl.rotation.x=-w*.75;g.b.position.y=o.walk==null?0:Math.abs(Math.cos(o.walk))*.1;g.b.scale.set(1/Math.sqrt(o.sq),o.sq,1/Math.sqrt(o.sq));g.to.rotation.x=o.lean;g.la.rotation.x=-o.la-w*.6*(o.la?0:1);g.ra.rotation.x=-o.ra+w*.6*(o.ra?0:1);g.la.rotation.z=-o.lz;g.ra.rotation.z=o.rz;g.h.rotation.set(o.hx,o.hy,o.hz);g.mo.scale.set(o.wide,1+o.talk*2.6,1);if(g.br){g.br[0].rotation.z=-o.brow*.45;g.br[1].rotation.z=o.brow*.45;g.br.forEach(b=>b.position.y=.69+Math.max(0,-o.brow)*.07);g.ey.forEach(e=>e.scale.y=o.blink?.12:1)}}
/* truck, faces -x */
const truck=G(S);bx(truck,2,1.1,2.3,0x2f6fb5,-1.6,1.15);bx(truck,1.5,1,2.1,0x2f6fb5,-1.3,2.1);bx(truck,.06,.75,1.8,0xbfe6f5,-2.07,2.1);bx(truck,1.1,.65,2.14,0xbfe6f5,-1.3,2.15);bx(truck,1,.75,2.2,0x2f6fb5,-2.9,.95);bx(truck,.12,.3,.45,0xfff3b0,-3.44,1.05,.75);bx(truck,.12,.3,.45,0xfff3b0,-3.44,1.05,-.75);bx(truck,.16,.28,2.4,0xd6dade,-3.44,.62);bx(truck,3.9,.25,2.3,0x35424f,1.35,.85);bx(truck,3.9,.42,.12,0x2f6fb5,1.35,1.15,1.1);bx(truck,3.9,.42,.12,0x2f6fb5,1.35,1.15,-1.1);
const wheels=[];for(const x of[-2.6,2])for(const z of[-1.1,1.1]){const w=G(truck,x,.52,z),q=new T.Mesh(new T.CylinderGeometry(.55,.55,.4,10),m(0x1d1f24));q.rotation.x=Math.PI/2;q.castShadow=true;w.add(q);bx(w,.4,.4,.44,0xd6dade);wheels.push(w)}
/* hoop */
const hoop=G(S,-2.4,0,1.6);bx(hoop,.18,3.6,.18,0x4a5058,0,1.8,-.4);bx(hoop,1.7,1.15,.1,0xffffff,0,3.75,-.2);bx(hoop,.6,.45,.12,0xe4572e,0,3.6,-.18);bx(hoop,.46,.33,.14,0xffffff,0,3.6,-.17);const rim=new T.Mesh(new T.TorusGeometry(.4,.045,6,16),m(0xe4572e));rim.rotation.x=Math.PI/2;rim.position.set(0,3.3,.3);rim.castShadow=true;hoop.add(rim);
const mkball=()=>{const g=G(S);const s=new T.Mesh(new T.IcosahedronGeometry(.27,1),m(0xe8742c));s.castShadow=true;g.add(s);for(const r of[[0,0,0],[Math.PI/2,0,0]]){const q=new T.Mesh(new T.TorusGeometry(.262,.014,4,16),m(0x2a1a14));q.rotation.set(...r);g.add(q)}return g};
/* chunks for dust and impacts */
const bits=[];for(let i=0;i<26;i++)bits.push(bx(S,.24,.24,.24,0xd9cfc0));
function burst(t,a,x,y,z,o={}){const k=(t-a)/(o.d||.8);if(k<=0||k>=1)return false;bits.forEach((b,i)=>{b.visible=i<(o.n||20);const an=rnd(i)*TAU,s=(1+rnd(i+31)*2.2)*(o.s||1);b.material=m(o.c||0xd9cfc0);b.position.set(x+Math.cos(an)*s*out(k),Math.max(.1,y+(rnd(i+7)*2.4*(o.u??1))*k-2.6*k*k*(o.g??1)),z+Math.sin(an)*s*out(k)*.7);b.rotation.set(k*6*rnd(i),k*5,0);b.scale.setScalar((1-k)*(.6+rnd(i+3)*1.4))});return true}
/* 2D layer: captions, bubbles */
const g2=document.getElementById('ui').getContext('2d');
const v3=new T.Vector3();function scr(x,y,z){v3.set(x,y,z).project(C);return[(v3.x+1)/2*W,(1-v3.y)/2*H]}
function rr(x,y,w,h,r){g2.beginPath();g2.roundRect(x,y,w,h,r)}
function bubble(t,a,b,txt,at,o={}){if(t<a||t>b)return;const k=back(seg(t,a,a+.16))*(1-seg(t,b-.08,b)*.9),[ax,ay]=at,z=o.z||44;g2.save();g2.font=F(z);const w=g2.measureText(txt).width+z*1.15,h=z*1.75;let x=cl(ax+(o.dx??40)+w/2,w/2+22,W-w/2-22),y=ay-(o.dy??70)-h/2;g2.translate(ax+(x-ax)*.6,ay+(y-ay)*.6);g2.scale(k,k);g2.translate(-(ax+(x-ax)*.6),-(ay+(y-ay)*.6));g2.lineJoin='round';const path=()=>{g2.beginPath();g2.moveTo(cl(ax+(x-ax)*.35-14,x-w/2+20,x+w/2-50),y+h/2-4);g2.lineTo(ax,ay);g2.lineTo(cl(ax+(x-ax)*.35+26,x-w/2+52,x+w/2-18),y+h/2-4)};g2.strokeStyle='#15120f';g2.lineWidth=13;path();g2.stroke();rr(x-w/2,y-h/2,w,h,h*.42);g2.stroke();g2.fillStyle=o.c||'#fff';path();g2.fill();rr(x-w/2,y-h/2,w,h,h*.42);g2.fill();g2.fillStyle='#15120f';g2.textAlign='center';g2.textBaseline='middle';g2.fillText(txt,x,y+z*.04);g2.restore()}
function pow(t,a,x,y,s=1){const k=(t-a)/.32;if(k<0||k>1)return;g2.save();g2.translate(x,y);g2.lineCap='round';for(let i=0;i<10;i++){const an=i/10*TAU+.2,r0=mix(30,130,out(k))*s,r1=mix(60,(i%2?190:240),out(k))*s;g2.strokeStyle=i%2?'#ffe066':'#fff';g2.lineWidth=11*(1-k)*s+1;g2.beginPath();g2.moveTo(Math.cos(an)*r0,Math.sin(an)*r0);g2.lineTo(Math.cos(an)*r1,Math.sin(an)*r1);g2.stroke()}g2.restore()}
function words(txt,x,y,z,k=1,hot='#ffcf1f'){g2.save();g2.translate(x,y);g2.scale(k,k);g2.font=F(z);g2.textBaseline='alphabetic';g2.lineJoin='round';const L=txt.split(' '),sp=z*.28,wd=L.map(w=>g2.measureText(w.replace(/\*/g,'')).width);let X=-(wd.reduce((a,b)=>a+b,0)+sp*(L.length-1))/2;for(const pass of[0,1,2]){let q=X;L.forEach((w,i)=>{const h=w[0]=='*',s=w.replace(/\*/g,'');if(pass==0){g2.strokeStyle='#15120f';g2.lineWidth=z*.3;g2.strokeText(s,q+z*.03,q*0+z*.09)}else if(pass==1){g2.strokeStyle='#15120f';g2.lineWidth=z*.26;g2.strokeText(s,q,0)}else{g2.fillStyle=h?hot:'#fff';g2.fillText(s,q,0)}q+=wd[i]+sp})}g2.restore()}
function captions(v,cues){let i=-1;for(let k=0;k<cues.length;k++)if(v>=cues[k][0]-.03)i=k;if(i<0)return;const[a,txt,e]=cues[i];if(v>e)return;let z=66;g2.font=F(z);const w=g2.measureText(txt.replace(/\*/g,'')).width;if(w>640)z*=640/w;words(txt,W/2,860,z,mix(.8,1,back(seg(v,a-.03,a+.1))))}
const cam=(p,q,k=0)=>{C.position.set(...p);C.lookAt(...q);C.rotateZ(k)};
const shake=(t,a,s=.12,d=.4)=>{const k=(t-a)/d;return k>0&&k<1?Math.sin(t*90)*s*(1-k)**2:0};

/* player looks: cartoon hair and beards built from blocks */
const K=0x15110f,ear=(h,o)=>{for(const s of[-1,1])bx(h,.08,.2,.16,o.skin,s*.45,.4,.02)};
const chin=(h,c,w=.34,d=.2)=>bx(h,w,d,.12,c,0,.02,.36),stache=(h,c,w=.36)=>bx(h,w,.055,.06,c,0,.265,.375),full=(h,c)=>{bx(h,.86,.24,.6,c,0,.1,.06);bx(h,.6,.14,.16,c,0,-.04,.33);for(const s of[-1,1])bx(h,.06,.34,.3,c,s*.41,.32,.1);bx(h,.14,.2,.06,c,-.25,.2,.365);bx(h,.14,.2,.06,c,.25,.2,.365);stache(h,c,.44)};
const crop=(h,c,t=.14)=>{bx(h,.86,t,.78,c,0,.84);bx(h,.86,.34,.3,c,0,.66,-.24)};
const LOOK={
 castle(h,o){ear(h,o);crop(h,K,.2);bx(h,.42,.34,.42,K,0,1.06,-.02);const D=[[-.2,1.3,.35],[-.07,1.36,.1],[.08,1.36,-.15],[.22,1.28,-.42],[-.3,1.14,.8],[.32,1.12,-.85],[.02,1.3,-.05]];D.forEach(([x,y,r],i)=>{const b=bx(h,.13,.27,.13,K,x,y,(i%2)*.14-.05);b.rotation.z=r});for(const s of[-1,1])for(let i=0;i<2;i++)bx(h,.11,.62,.12,K,s*.46,.12,-.1-i*.16);stache(h,K,.32);chin(h,K,.3,.18)},
 george(h,o){ear(h,o);bx(h,.94,.3,.84,K,0,.87);bx(h,.8,.14,.7,K,0,1.05);bx(h,.94,.4,.36,K,0,.62,-.24);full(h,K)},
 lendeborg(h,o){ear(h,o);bx(h,1.0,.34,.9,K,0,.93);bx(h,.84,.2,.74,K,0,1.15);bx(h,1.0,.4,.4,K,0,.66,-.26);for(let i=0;i<22;i++){const a=i/22*TAU,r=.5+rnd(i)*.1;const b=bx(h,.15,.2+rnd(i+5)*.12,.15,K,Math.cos(a)*r,.86+rnd(i+9)*.34,Math.sin(a)*r*.85);b.rotation.z=-Math.cos(a)*.7}for(const x of[-.26,-.08,.1,.27])bx(h,.09,.14,.08,K,x,.77,.42);stache(h,K,.32);chin(h,K,.32,.22)},
 diabate(h,o){ear(h,o);crop(h,K,.18);bx(h,.78,.08,.7,K,0,.96);for(const s of[-1,1])bx(h,.07,.07,.07,0xf4f8ff,s*.5,.3,.05)},
 avdija(h,o){const c=0x1a1412;ear(h,o);bx(h,.94,.3,.86,c,0,.9);bx(h,.7,.12,.6,c,.04,1.08);bx(h,.94,.52,.34,c,0,.6,-.26);for(const s of[-1,1])bx(h,.08,.28,.3,c,s*.43,.62,.1);for(const[x,l]of[[-.3,.16],[-.14,.1],[.04,.13],[.2,.09],[.33,.17]])bx(h,.13,l,.08,c,x,.76-l/3,.4);stache(h,0x9a7560,.32);chin(h,0x86644f,.3,.1)},
 herro(h,o){ear(h,o);crop(h,0x2a1f1a,.1);bx(h,.9,.17,.82,0xffffff,0,.76,0);stache(h,0x6d4a35,.26);chin(h,0x4a3224,.24,.22)},
 jerome(h,o){ear(h,o);bx(h,.84,.16,.78,K,0,.84);bx(h,.86,.3,.3,K,0,.66,-.24);for(let i=0;i<16;i++)bx(h,.2,.16,.2,K,-.32+(i%4)*.21,.95+rnd(i)*.12,-.28+Math.floor(i/4)*.2).rotation.set(rnd(i),rnd(i+2),rnd(i+4));full(h,0x1c1512)}
};