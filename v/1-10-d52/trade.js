const TH=person({top:0x3fa66a,pants:0x3b4a6b,skin:skin.t,hair:0x4a2e22,stripe:0xffffff}),AN=person({top:0x22252e,pants:0x22252e,skin:skin.a,hair:0x17130f,shades:1,chain:1,shoe:0xffc928});
const J=(name,top,trim,skin,tall,x={})=>person({name,top,trim,pants:top,skin,sleeve:skin,hair:K,tall,look:LOOK[name.toLowerCase()],...x});
const four=[J('CASTLE',0x1b1d21,0xc4ced4,0x9c6442,1.06),J('GEORGE',0x0a7d40,0xffffff,0x8a5638,1.09,{grin:1}),J('LENDEBORG',0x2350a8,0xffc72c,0xb77c52,1.1,{ink2:'#ffc72c',grin:1,ink:1}),J('DIABATE',0x0f98a8,0x3a2f8f,0x6a402c,1.13,{grin:1})],three=[J('AVDIJA',0x1f1c1e,0xe03a3e,0xe3b28f,1.09),J('HERRO',0x0b5a2c,0xeee1c6,0xedbf9e,1.04,{ink2:'#eee1c6',hair:0x3a2a20,ink:1,grin:1}),J('JEROME',0x1a2350,0x7fa3d6,0xdca67f,1.04,{grin:1})];
const phone=bx(S,.2,.4,.06,0x15161a),ball=mkball();
const pts=[],lab=['+12','+9','+21','+7','+15','+18'].map(s=>new T.MeshLambertMaterial({map:tex(256,256,(g,w)=>{g.fillStyle='#ffcf1f';g.fillRect(0,0,w,w);g.fillStyle='#15120f';g.font=F(104);g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,w/2+6)})}));
for(let i=0;i<46;i++){if(i%3==2){const b=mkball();b.scale.setScalar(1.3);pts.push(b)}else pts.push(bx(S,.78,.78,.78,lab[i%6]))}
const bench=bx(S,5.6,.95,1.1,0xb98a5a,0,.475,1.3);
const all=[TH,AN,...four,...three];
// captions: [start, text, end]; * marks the loud word
const unwarp=n=>{for(let i=1;i<WARP.length;i++)if(n<=WARP[i][1]){const[a,x]=WARP[i-1],[b,y]=WARP[i];return a+(b-a)*(n-x)/(y-x)}return 40};
const talk=v=>.5+.5*Math.sin(v*31);
function frame(t){const vn=t-.12,v=unwarp(vn),rv=16.3+vn-21.45;g2.clearRect(0,0,W,H);all.forEach(p=>p.visible=false);bits.forEach(b=>b.visible=false);pts.forEach(p=>p.visible=false);bench.visible=phone.visible=ball.visible=hoop.visible=truck.visible=false;HT.pivot.rotation.y=0;HT.door.visible=true;HT.lamp.visible=false;HT.door.parent!==HT.pivot&&HT.pivot.add(HT.door);HT.door.position.set(0,0,0);HT.door.rotation.set(0,0,0);HT.scale.set(1,1,1);clouds.forEach((c,i)=>c.position.x=-50+i*10+t*.35);
 let sx=0,mood='day';const post=[];
 if(v<4.7){ // the nice house
  const k=io(seg(v,-.3,4.7));const hs=1+.05*Math.sin(seg(v,1.72,2.15)*Math.PI);HT.scale.set(1/hs**.5,hs,1);
  cam([mix(3,.9,k),mix(3.6,2.7,k),mix(19,16.6,k)],[.1,mix(2.4,2.3,k),1]);sx=.25;
  pose(TH,{x:-2.15,z:4,r:.12,la:2.7+Math.sin(v*13)*.28,lz:.4,talk:.4,wide:1.4,brow:-.6,y:hop(v,.95,.4,.35)});
  four.forEach((p,i)=>pose(p,{x:-.95+i*1.15,z:3.4,r:-.05,y:hop(v,2.64+i*.22,.36,.75),la:hop(v,2.64+i*.22,.5,2.8),ra:hop(v,2.64+i*.22,.5,2.8),wide:1.3,talk:hop(v,2.64+i*.22,.5)}));
  post.push(()=>{for(let i=0;i<4;i++)pow(v,2.72+i*.22,...scr(-.95+i*1.15,2.9,3.4),.45)});
 }else if(v<7.1){ // the truck
  const k=out(seg(v,4.66,6.05)),x=mix(34,2.6,k),br=hop(v,5.95,.4,.12);truck.visible=true;truck.position.set(x,0,9.4);truck.rotation.set(0,0,br+Math.sin(v*50)*.006);wheels.forEach(w=>w.rotation.z=x*1.8);
  sx=6;const s=shake(v,5.9,.14,.5);cam([-5.2+s,1.2+s*.6,14.6],[mix(8,1.4,out(seg(v,4.75,6))),3.1,8.8],-.05);
  three.forEach((p,i)=>pose(p,{x:x+.35+i*1.05,y:1+Math.abs(Math.sin(v*9+i))*.08*(1-k),z:9.4,r:-.7}));
  const u=back(seg(v,6.35,6.6));pose(AN,{x:x-1.3,y:2.6+hop(v,6.35,.4,.5),z:9.4,r:-.75,la:mix(1.2+Math.sin(v*17)*.2,2.6,u),ra:mix(1.5-Math.sin(v*17)*.2,2.6,u),lz:mix(.8,.5,u),rz:mix(.8,.5,u),lean:mix(-.2,0,u),wide:1.5,talk:.5,sq:1+.12*Math.sin(seg(v,6.35,6.75)*Math.PI)});pose(TH,{x:-2.15,z:4,r:.9,brow:-1,talk:.8,vis:false});
  burst(v,5.75,0,.2,9.8,{c:0xbfc3c7,s:1.4,d:1,g:.6});post.push(()=>bubble(v,5.72,6.35,'SCREEEECH!',scr(x-2.4,2.2,10),{c:'#ffe066',dx:-430,dy:230,z:50}));
 }else if(v<9.62){ // the offer
  truck.visible=true;truck.position.set(8,0,9.6);truck.rotation.z=0;const k=seg(v,7.1,9.62);cam([mix(.3,0,k),2.7,mix(13.8,13,k)],[0,2.35,4]);bench.visible=true;
  pose(AN,{x:1.12,z:4.9,r:-.95,talk:talk(v),wide:1.3,ra:1.5+Math.sin(v*8)*.2,rz:.1,la:v>8.3?2.5:.3,lean:.08,hz:Math.sin(v*6)*.05});pose(TH,{x:-1.12,z:4.9,r:.95,brow:v>8.4?-1:.1,talk:v>8.4?.7:0,hz:Math.sin(v*2)*.06,blink:v>7.8&&v<7.9});
  four.forEach((p,i)=>pose(p,{x:-1.75+i*1.17,z:1.3,r:0,y:.95+hop(v,8.36+i*.12,.34,.7),la:hop(v,8.36+i*.12,.4,2.8),ra:hop(v,8.36+i*.12,.4,2.8),talk:v>8.4?1:0}));
  post.push(()=>{if(v>8.45)words('*4 fi *3!',W/2,250,130,back(seg(v,8.45,8.6)))});
 }else if(v<11.75){ // three of mine
  truck.visible=true;truck.position.set(5,0,9.4);truck.rotation.z=hop(v,10.4,.3,-.03);sx=6.4;const k=seg(v,9.62,11.75);cam([mix(6.7,6.5,k),2.6,mix(18,17.4,k)],[6.5,2.2,9]);
  three.forEach((p,i)=>pose(p,{x:5.35+i*1.12,z:9.5,r:0,y:1+hop(v,10.45+i*.2,.36,.8),la:i==1&&v>11?2.6:hop(v,10.45+i*.2,.5,2.6),ra:hop(v,10.45+i*.2,.5,2.6),hz:Math.sin(v*3+i)*.09,wide:.8}));
  pose(AN,{x:3.7,z:11,r:.5,ra:1.6,rz:-.2,talk:talk(v),wide:1.3});
 }else if(v<13.6){ // no cops
  sx=-1;const k=seg(v,11.75,13.6);cam([-1+mix(.3,0,k),2.05,mix(8.7,7.9,k)],[-1,1.95,4]);const th=v>12.95;pose(TH,{x:-1,z:4,r:0,ra:th?mix(2.4,.4,seg(v,12.95,13.15)):2.35,rz:th?.5:-.12,blink:(vn>14.9&&vn<15.02)||(vn>15.9&&vn<16.02),hy:v>12.3&&v<12.95?Math.sin(vn*11)*.3:-.25*io(seg(vn,15,15.3)),y:th?hop(v,12.95,.3,.2):0,brow:th?-.7:.7,wide:th?1.6:.8,talk:th?.3:0});
  phone.visible=true;const q=v-12.95;if(q<0)phone.position.set(-.4,2.3,4.42),phone.rotation.set(0,0,.2);else phone.position.set(-.45+q*5,2.5+q*5-q*q*9,4.35+q*1.2),phone.rotation.set(q*14,q*9,q*17);
  post.push(()=>bubble(v,12.97,13.58,'mi cyaan badda!',scr(-.7,2.6,4.3),{dx:30,dy:110,z:56}));
 }else if(v<16.3){ // held the door
  sx=.5;const k=seg(v,13.6,16.3);cam([mix(1.2,1.5,k),2.5,mix(13.6,12.4,k)],[1.55,2.0,.8]);HT.pivot.rotation.y=mix(0,1.75,back(seg(v,13.75,14.05)));
  pose(TH,{x:3.05,z:1.6,r:-.55,la:1.5,lz:-.3,ra:.2,lean:.12+Math.sin(v*5)*.04,wide:1.7,brow:-.5,talk:.2,hz:-.1});
  four.forEach((p,i)=>{const s=(v-13.95-i*.55)/1.6;pose(p,{x:mix(1.3,-3.6,io(seg(s,.3,1))),z:mix(-2.4,5,seg(s,0,.62)),y:.05,r:mix(0,-1.1,seg(s,.3,.5)),walk:v*13+i,vis:s>-.05&&s<.98,wide:1.3,la:0})});
  post.push(()=>bubble(v,15.1,16.25,'after yuh!',scr(3.0,2.8,1.7),{dx:-190,dy:90,z:52}));
 }else if(v<19.95){ // raining points
  sx=44;const k=seg(v,16.3,19.95);mood=vn>26.6?'night':vn>25.86?'day':vn>24.96?'dawn':'day';cam([44+mix(-1.2,.6,k),mix(3.4,2.7,k),mix(18.5,17,k)],[44,mix(3,2.5,k),3]);const d=rv*9;
  pose(AN,{x:44,z:4.6,la:2.7+Math.sin(d)*.3,ra:2.7-Math.sin(d)*.3,lz:.35,rz:.35,y:Math.abs(Math.sin(d/2))*.3,wide:1.7,talk:.7,hz:Math.sin(d/2)*.14});
  four.forEach((p,i)=>{const s=i<2?-1:1;pose(p,{x:44+s*(1.25+(i%2)*1.0),z:3.4-(i%2)*.6,r:Math.sin(d/2+i)*.4,y:Math.abs(Math.sin(d/2+i*.7))*.35,la:1.4+Math.sin(d+i)*1.2,ra:1.4-Math.sin(d+i)*1.2,lz:.4,rz:.4,wide:1.4,talk:.6})});
  pts.forEach((p,i)=>{const a=15.9+i*.115,q=rv-a;if(q<0)return;p.visible=true;const X=44+(rnd(i+2)-.5)*8.4,Z=Math.min(6.3,rnd(i+50)*5.2+.9+(Math.abs(X-44)<1&&rnd(i+50)>.4?2.2:0)),fl=.38+(i>28?.55*rnd(i+8):0),ft=.95;let y;if(q<ft)y=mix(13,fl,(q/ft)**2);else{const r=q-ft;y=fl+(r<.45?Math.sin(r/.45*Math.PI)*1.1:r<.7?Math.sin((r-.45)/.25*Math.PI)*.3:0)}const an=Math.min(q,ft+.7);p.position.set(X+(q>ft?Math.min(q-ft,.7)*(rnd(i)-.5):0),y,Z);p.rotation.set(an>ft+.6?0:an*3*(1-seg(q,ft,ft+.7)),(rnd(i+4)-.5)*.9,an>ft+.6?0:an*2*(1-seg(q,ft,ft+.7)))});
  sx=44;const q=shake(rv,17,.06,4.6);C.position.y+=q;
 }else if(v<25.15){ // Herro
  mood='grey';hoop.visible=true;const k=seg(v,19.95,25.15);cam([mix(.5,.1,k),2.5,mix(16.4,15,k)],[-.2,1.85,2]);sx=0;const sh=21.25;
  pose(three[1],{x:.05,z:4.7,r:v<22.3?-2.55+(1-seg(v,20.6,20.9))*2.4:mix(-2.55,0,out(seg(v,22.3,22.6))),la:v>20.9&&v<21.9?2.8:0,ra:v>20.9&&v<21.9?2.8:0,y:hop(v,21.1,.45,.6),lean:v>24.24?.15:0,hx:v>24.24?.12:0,wide:.8,sq:v>24.24?mix(1,.86,out(seg(v,24.24,24.4))):1});
  const bk=22.12;pose(TH,{x:1.75,z:3.5,r:-.35,brow:v>bk?.9:-.4,talk:v>bk?.7:0,hx:hop(v,bk,.3,.5),sq:1-hop(v,bk,.3,.22),hz:v>bk?.12*Math.sin(v*5):0,blink:(v>bk&&v<bk+.35)||(vn>29&&vn<29.15)||(vn>29.3&&vn<29.45)});
  ball.visible=v>20.55&&v<24;const A=[-.25,3.35,4.2],B=[-2.4,3.65,2.15],D=[1.75,2.75,3.6];if(v<sh)ball.position.set(-.28,v<20.95?1.55:3.3+hop(v,21.1,.45,.6),4.15);else if(v<21.72){const q=(v-sh)/.47;ball.position.set(mix(A[0],B[0],q),mix(A[1],B[1],q)+Math.sin(q*Math.PI)*1.3,mix(A[2],B[2],q))}else if(v<bk){const q=(v-21.72)/(bk-21.72);ball.position.set(mix(B[0],D[0],q),mix(B[1],D[1],q)+Math.sin(q*Math.PI)*1.1,mix(B[2],D[2],q))}else{const q=v-bk;ball.position.set(1.75+q*2,Math.max(.3,2.75+q*3-q*q*8),3.6+q*2)}ball.rotation.set(v*7,v*3,0);C.position.x+=shake(v,bk,.12,.35)+shake(v,24.24,.1,.35);
  post.push(()=>{pow(v,21.72,...scr(-2.4,3.5,2),.5);pow(v,bk,...scr(1.75,2.8,3.6),.8);bubble(v,bk,22.75,'BONK!',scr(1.75,3,3.6),{c:'#ffe066',dx:-60,dy:60,z:50});if(v>22.76){const[x,y]=scr(.05,3.55,4.7),n=v<24.24?'36':'20';const k2=back(seg(v,n=='36'?22.76:24.24,(n=='36'?22.76:24.24)+.16));words('*'+n,x,y-10,150,k2,n=='36'?'#7be07b':'#ff5a4a')}});
 }else{ // the door
  mood='night';sx=1;const k=seg(v,25.15,28.3);cam([mix(1.0,1.6,k),2.0,mix(13.2,11,k)],[1.6,1.8,.6]);const y=28.62,run=seg(v,29.05,30.75),pat=vn>39.8&&vn<41.5,scr2=vn>41.5&&vn<42.45,grab=vn>45.1;
  HT.win.material=glow(0x26305c);if(v<y){const s=seg(vn,36.3,39.5),mv=s<1;pose(AN,{x:mix(4.7,2.45,s),z:1.9,r:mv?-1.5:mix(mix(-1.5,.05,out(seg(vn,39.5,39.7))),-2.5,out(seg(vn,45.1,45.28))),walk:mv?vn*7:null,la:mv?1.3:vn>44.25&&!grab?1.6+Math.sin(vn*20)*.5:pat?.75+Math.sin(vn*15)*.35:grab?1.5:0,ra:mv?1.3:vn>44.25&&!grab?1.6-Math.sin(vn*20)*.5:pat?.75-Math.sin(vn*15)*.35:scr2?2.75+Math.sin(vn*18)*.12:grab?1.5:0,lz:pat?-.25:.06,rz:pat?-.25:scr2?-.1:.06,lean:mv?.35:grab?-.25:0,hx:pat?.28:0,hy:mv?0:pat?Math.sin(vn*4)*.3:-1.15*io(seg(vn,42.6,42.85))*(1-io(seg(vn,43.55,43.75))),hz:scr2?.15:0,y:hop(vn,44.3,.2,.2)+hop(vn,44.7,.2,.2)+hop(vn,45,.2,.2),wide:vn>43.7?1.9:1,talk:vn>43.9&&!grab?.5+.5*Math.sin(vn*24):0})}
  else{HT.lamp.visible=true;HT.lamp.position.z=1.1;HT.lamp.intensity=6;const x=mix(2.45,-6.5,run),z=mix(1.9,4.2,seg(run,0,.3));pose(AN,{x,z,r:mix(-2.5,-1.45,seg(v,28.85,29)),walk:run>0&&run<1?v*22:null,la:3.05,ra:3.05,lz:.12,rz:.12,wide:1.7,talk:.6,vis:run<1});S.add(HT.door);HT.door.visible=run<1;const l=out(seg(v,y,y+.2));HT.door.position.set(x+mix(-.35,.1,l),mix(.09,4.25,l),z+mix(-1.8,.15,l));HT.door.rotation.set(0,mix(0,-.12,l),mix(0,Math.PI/2,l));HT.door.position.x+=mix(0,1.25,l);
   pose(TH,{x:1.3,z:-.75,y:.1,r:-.05,blink:(v>29.35&&v<29.47)||(v>29.7&&v<29.82),brow:-1,talk:v>30.1?.6:.15,wide:.7,hy:mix(0,-.35,io(seg(v,28.95,29.4)))+mix(0,.35,io(seg(v,29.9,30.1)))});burst(v,y,1.3,1.6,.3,{c:0x2a9d8f,s:.9,n:16});C.position.x+=shake(v,y,.16,.4)}
  post.push(()=>{pow(v,y,...scr(1.3,1.6,.2),1);bubble(v,28.64,29.12,'YOINK!',scr(1.5,2.9,.3),{c:'#ffe066',dx:-330,dy:40,z:56});bubble(v,30.2,31.05,'...bomboclaat.',scr(1.5,2.75,-.6),{dx:20,dy:70,z:50});
   if(v>31){const a=seg(v,31,31.2);g2.fillStyle=`rgba(12,14,24,${.72*a})`;g2.fillRect(0,0,W,H);const r=(n,gr,p,y0,c,d)=>{if(v<d)return;const q=back(seg(v,d,d+.18)),st=mix(2.6,1,out(seg(v,d,d+.16))),j=shake(v,d+.14,14,.35);words(n,W/2+j,y0,84,q);words('*'+gr,W/2+j,y0+218,240,st,c);words(p+' points so far',W/2-j,y0+300,50,q)};r('Andre','A','+145',330,'#7be07b',31.1);r('Thomas','F','−145',800,'#ff5a4a',31.45)}});
 }
 light(mood);sun.position.set(sx-9,20,16);sun.target.position.set(sx,0,3);R.render(S,C);post.forEach(f=>f());captions(vn,CUE)}
