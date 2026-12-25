const KS=Object.keys(PLAYERS),A=KS.map(k=>player(k)),MM=Object.keys(MG).map(n=>manager(n)),EX=['cop','pastor','taxi','mover','ref','neighbour','kid','man','woman'].map(k=>extra(k));
const row=(a,i0)=>{a.forEach((p,i)=>act(p,{x:-3.3+(i%5)*1.65,z:3-Math.floor(i/5)*0,y:3.6-Math.floor(i/5)*3.5,wide:1.1,la:.1,ra:.1}));cam([0,3.2,15.5],[0,3.1,3]);return{sx:0}};
for(let i=0;i<6;i++)shot(i,i+1,()=>row(A.slice(i*10,i*10+10)));
shot(6,7,()=>row(MM));shot(7,8,()=>row(EX));
const V=[P.car(),P.bus()],PR=[P.suitcase(0x8a5a3a,14),P.flowers(),P.cake(),P.balloon(),P.chair(),P.armchair(),P.fridge(),P.sapling(),P.roll(),P.pan(),P.lamp(),P.text(['Love,','~ANDRE'],1.6,1.2,{edge:'#d62828'})];
shot(8,9,t=>{drive(V[0],-1,{z:9});ride(EX[2],V[0],0);ride(A[0],V[0],1,{tears:1});drive(V[1],0,{z:3,y:0});for(let i=0;i<5;i++)ride(A[i+1],V[1],i,{sweat:i==1});PR.forEach((p,i)=>put(p,{x:-4.5+i*.95,z:13}));cam([0,5,22],[0,1.6,7]);return{sx:0}});
