/* Every player is one line of data. Hair and beards are built from blocks. Add a player = add a line.
 team colours only: [jersey, trim]. hair: afro twists crop bald braids dreads curls short. beard: full goatee stubble none */
const TEAM={ATL:[0x1d1d20,0xd9343a],BOS:[0x0a7d40,0xffffff],BKN:[0x17171a,0xffffff],CHI:[0xc8202f,0x17171a],CLE:[0x7a1238,0xf0b323],DAL:[0x1358b8,0xc4ced4],DEN:[0x14274b,0xf5b82e],DET:[0x1d4bb8,0xd62f45],GSW:[0x1d4ba0,0xffc72c],HOU:[0xc8202f,0xf2c230],IND:[0x10285a,0xfdbb30],LAC:[0x14274b,0xd62f45],LAL:[0xf5b82e,0x552583],MIA:[0xa31535,0x17171a],MIL:[0x0b5a2c,0xeee1c6],MIN:[0x10315c,0x55b948],NYK:[0x1660b8,0xf58426],ORL:[0x0b6cc2,0x17171a],PHI:[0x1458b8,0xd62f45],PHX:[0x2a1658,0xf08020],POR:[0x1f1c1e,0xe03a3e],SAC:[0x17171a,0x6a3ea6],SAS:[0x1b1d21,0xc4ced4],OKC:[0x1480d0,0xf05030],UTA:[0x4b2a85,0x79b8ea],WAS:[0xd42a3c,0x10285a],TOR:[0xc41e32,0x17171a],CHA:[0x0f98a8,0x3a2f8f],MEM:[0x1a2350,0x7fa3d6]};
const PLAYERS={
 murray:{n:'MURRAY',t:'DEN',s:0xc99268,tall:1.06,hair:'twists',big:1.15,beard:'full',grin:1},
 quickley:{n:'QUICKLEY',t:'TOR',s:0x8a5638,tall:1.03,hair:'crop',band:0x141416,wide:1,tail:.18,beard:'full',grin:1},
 castle:{n:'CASTLE',t:'SAS',s:0x9c6442,tall:1.06,look:'castle'},
 pgeorge:{n:'GEORGE',t:'BOS',s:0x8a5638,tall:1.09,look:'george',grin:1},
 lendeborg:{n:'LENDEBORG',t:'GSW',s:0xb77c52,tall:1.1,look:'lendeborg',ink2:'#ffc72c',grin:1,ink:1},
 diabate:{n:'DIABATE',t:'CHA',s:0x6a402c,tall:1.13,look:'diabate',grin:1},
 avdija:{n:'AVDIJA',t:'POR',s:0xe3b28f,tall:1.09,look:'avdija'},
 herro:{n:'HERRO',t:'MIL',s:0xedbf9e,tall:1.04,look:'herro',ink2:'#eee1c6',hc:0x3a2a20,ink:1,grin:1},
 jerome:{n:'JEROME',t:'MEM',s:0xdca67f,tall:1.04,look:'jerome',grin:1},
 cade:{n:'CADE',t:'DET',s:0xc08a62,tall:1.07,hair:'afro',big:1.1,hc:0x3a241a,beard:'full'},
 ausar:{n:'AUSAR',t:'DET',s:0x7d4e34,tall:1.07,hair:'braids',len:.35,beard:'none'},
 naz:{n:'NAZ',t:'CHA',s:0x6f4530,tall:1.12,hair:'dreads',len:.62,beard:'goatee',grin:1},
 maxey:{n:'MAXEY',t:'PHI',s:0x84533a,tall:1.02,hair:'braids',len:.28,beard:'goatee',grin:1},
 lamelo:{n:'LAMELO',t:'MIN',s:0xd9a57d,tall:1.06,hair:'crop',beard:'full',ink:1,grin:1,neck:1},
 keyonte:{n:'KEYONTE',t:'UTA',s:0x9a6644,tall:1.03,hair:'braids',len:.24,beard:'goatee',grin:1},
 jokic:{n:'JOKIC',t:'DEN',s:0xf0c3a3,tall:1.16,wide:1.16,hair:'short',hc:0x5a4030,beard:'stubble',bc:0x9a7355},
 barnes:{n:'BARNES',t:'TOR',s:0x8f5b3d,tall:1.09,hair:'braids',len:.22,beard:'none',stache:1,grin:1},
 kawhi:{n:'KAWHI',t:'TOR',s:0x9a6644,tall:1.07,hair:'crop',band:0x141416,wideband:1,tail:.12,beard:'full'},
 bridges:{n:'BRIDGES',t:'PHX',s:0x8f5b3d,tall:1.07,hair:'braids',len:.26,beard:'full',grin:1},
 hartenstein:{n:'HARTENSTEIN',t:'OKC',s:0xf0c3a3,tall:1.14,hair:'short',hc:0x4a3222,big:1.1,beard:'full',bc:0x8a4f2c,ink:1},
 jjohnson:{n:'JOHNSON',t:'ATL',s:0xb77c52,tall:1.09,hair:'afro',beard:'goatee',grin:1},
 mcdaniels:{n:'McDANIELS',t:'MIN',s:0x7a4b32,tall:1.09,hair:'braids',len:.34,beard:'goatee',grin:1},
 clingan:{n:'CLINGAN',t:'POR',s:0xeebd9c,tall:1.18,wide:1.08,hair:'short',hc:0x2e2019,big:1.15,beard:'stubble',bc:0x6a4c38,grin:1},
 dosunmu:{n:'DOSUNMU',t:'MIN',s:0x7d4e34,tall:1.04,hair:'dreads',len:.85,front:1,beard:'goatee',grin:1},
 kessler:{n:'KESSLER',t:'LAL',s:0xf2c6a6,tall:1.17,wide:1.08,hair:'short',hc:0x35241b,big:1.2,beard:'none',ink2:'#552583',grin:1},
 mobley:{n:'MOBLEY',t:'CLE',s:0x7d4e34,tall:1.14,hair:'crop',beard:'goatee',grin:1},
 kyshawn:{n:'KYSHAWN',t:'WAS',s:0xb98259,tall:1.06,hair:'curls',beard:'none'},
 anunoby:{n:'ANUNOBY',t:'NYK',s:0x633c2a,tall:1.07,hair:'twists',big:.9,beard:'goatee'},
 davis:{n:'DAVIS',t:'WAS',s:0x9a6644,tall:1.14,hair:'afro',big:.86,band:0xffffff,beard:'full',brow:1},
 kyrie:{n:'KYRIE',t:'DAL',s:0x9a6644,tall:1.02,hair:'crop',big:1.2,beard:'full',ink:1,grin:1},
 markkanen:{n:'MARKKANEN',t:'UTA',s:0xf4cdb0,tall:1.15,hair:'curls',hc:0x8a6238,beard:'none'},
 ingram:{n:'INGRAM',t:'LAC',s:0x9a6644,tall:1.09,hair:'dreads',len:.4,band:0xffffff,beard:'full',ink:1,neck:1},
 bam:{n:'BAM',t:'MIA',s:0x744833,tall:1.11,hair:'crop',band:0xffffff,beard:'goatee'},
 brunson:{n:'BRUNSON',t:'NYK',s:0xa87250,tall:1.0,hair:'dreads',len:.5,beard:'full'},
 allen:{n:'ALLEN',t:'CLE',s:0x9a6644,tall:1.13,hair:'afro',big:1.25,band:0xffffff,beard:'full',grin:1},
 kuminga:{n:'KUMINGA',t:'MIN',s:0x6f4530,tall:1.08,hair:'crop',beard:'goatee',grin:1},
 sengun:{n:'SENGUN',t:'HOU',s:0xe6b592,tall:1.12,hair:'curls',big:.9,hc:0x2a1c15,beard:'full',bc:0x4a3020},
 hart:{n:'HART',t:'NYK',s:0xb07a55,tall:1.03,hair:'crop',band:0xffffff,beard:'goatee',grin:1},
 lebron:{n:'LEBRON',t:'PHI',s:0x7a4b32,tall:1.11,wide:1.06,hair:'bald',beard:'full',big:1.15,ink:1,grin:1},
 randle:{n:'RANDLE',t:'BKN',s:0x6f4530,tall:1.08,wide:1.12,hair:'twists',big:.8,beard:'full'},
 podziemski:{n:'PODZIEMSKI',t:'GSW',s:0xf0c3a3,tall:1.03,hair:'short',hc:0x5f3f2a,beard:'stubble',bc:0xa07a58,grin:1},
 franz:{n:'FRANZ',t:'ORL',s:0xf0c3a3,tall:1.11,hair:'curls',hc:0x6a4a30,big:1.05,mullet:1,beard:'none',stache:0x7a5638,grin:1},
 porter:{n:'PORTER',t:'BKN',s:0xb98259,tall:1.12,hair:'afro',big:.8,beard:'goatee',ink:1,grin:1},
 towns:{n:'TOWNS',t:'NYK',s:0xa87250,tall:1.14,hair:'afro',big:.9,beard:'full',grin:1},
 bane:{n:'BANE',t:'ORL',s:0xa06c49,tall:1.04,wide:1.08,hair:'crop',beard:'goatee',ink:1},
 nembhard:{n:'NEMBHARD',t:'IND',s:0xb98259,tall:1.04,hair:'crop',band:0xffffff,beard:'goatee',grin:1},
 naw:{n:'N.A.W.',t:'ATL',s:0x7d4e34,tall:1.05,hair:'braids',len:0,beard:'full',grin:1},
 wilson:{n:'WILSON',t:'CHI',s:0x633c2a,tall:1.11,hair:'braids',len:.36,beard:'none',grin:1},
 white:{n:'WHITE',t:'BOS',s:0xc48e66,tall:1.03,hair:'bald',beard:'full'},
 ja:{n:'JA',t:'POR',s:0x8f5b3d,tall:1.03,hair:'dreads',len:1.05,front:1,tips:0xa8783c,beard:'goatee',grin:1},
 lavine:{n:'LAVINE',t:'SAC',s:0xd3a07a,tall:1.05,hair:'crop',hc:0x241812,beard:'full',grin:1}
};
function hairLook(d){return(h,o)=>{const c=d.hc??K,z=d.big??1;ear(h,o);
 const back=(w=.88,y=.62,hh=.42)=>bx(h,w,hh,.3,c,0,y,-.26);
 if(d.hair=='crop'){crop(h,c,.14*z);bx(h,.84,.05*z,.74,c,0,.9+.03*z)}
 if(d.hair=='short'){bx(h,.9,.2*z,.82,c,0,.85+.03*z);bx(h,.78,.12*z,.66,c,.03,.98+.08*(z-1)*2);back(.9);for(const[x,l]of[[-.3,.1],[-.1,.13],[.12,.09],[.31,.12]])bx(h,.17,l*z,.09,c,x,.78,.4);for(const s of[-1,1])bx(h,.05,.24,.3,c,s*.43,.62,.08)}
 if(d.hair=='afro'){const y=.98;bx(h,1.06*z,.44*z,.98*z,c,0,y+.02*z);bx(h,.86*z,.24*z,.78*z,c,0,y+.3*z);bx(h,1.1*z,.5,.5*z,c,0,.66,-.24);for(const s of[-1,1])bx(h,.18*z,.42,.56,c,s*.49*z,.72,-.08);for(let i=0;i<16;i++){const a=i/16*TAU;bx(h,.2,.18,.2,c,Math.cos(a)*.53*z,.86+rnd(i)*.42*z,Math.sin(a)*.46*z-.05).rotation.set(rnd(i),rnd(i+2),rnd(i+4))}}
 if(d.hair=='curls'){bx(h,.94*z,.24,.86*z,c,0,.86);back(.94);for(let i=0;i<24;i++)bx(h,.2,.19,.2,c,-.38*z+(i%5)*.19*z,.96+rnd(i)*.15*z,-.34+Math.floor(i/5)*.17).rotation.set(rnd(i),rnd(i+2),rnd(i+4));for(let i=0;i<5;i++)bx(h,.17,.14,.12,c,-.34+i*.17,.8+rnd(i+9)*.04,.4).rotation.z=rnd(i)*.8;if(d.mullet)for(const s of[-1,1])for(let i=0;i<3;i++)bx(h,.16,.16,.16,c,s*.45,.5-i*.13,-.16-i*.05).rotation.set(i,i,.4)}
 if(d.hair=='twists'){bx(h,.92*z,.26,.84*z,c,0,.88);back(.92*z);for(let i=0;i<26;i++){const a=i*2.4,r=.08+.44*Math.sqrt(i/26);const b=bx(h,.11*z,(.24+rnd(i)*.16)*z,.11*z,c,Math.cos(a)*r*z,1.04+.12*z-r*.42,Math.sin(a)*r*.92*z);b.rotation.set(Math.sin(a)*r*2.1,0,-Math.cos(a)*r*2.1)}}
 if(d.hair=='braids'||d.hair=='dreads'){bx(h,.88,.15,.8,c,0,.86);back(.9);for(let i=0;i<6;i++)bx(h,.085,.07,.8,c,-.35+i*.14,.95,-.02);const L=d.len??.3;if(L){const f=d.hair=='dreads'?.14:.085,n=d.hair=='dreads'?5:3;for(const s of[-1,1])for(let i=0;i<n;i++){const zz=(d.front?.24:.06)-i*.13,l=L*(1-.14*(i%2));const b=bx(h,f,l,f,c,s*(.48+(i%2)*.05),.72-l/2,zz);b.rotation.z=s*.09;if(d.tips&&i<2)bx(h,f*1.06,l*.45,f*1.06,d.tips,s*(.5+(i%2)*.05),.72-l*.8,zz)}for(let i=0;i<5;i++)bx(h,f,L,f,c,-.34+i*.17,.66-L/2,-.45)}}
 if(d.band!=null){bx(h,.89,d.wideband?.26:.18,.81,d.band,0,d.wideband?.84:.8,0);if(d.wideband)bx(h,.86,.14,.78,d.band,0,.99)}
 if(d.tail)for(const s of[-1,1])bx(h,.09,d.tail,.09,c,s*.47,.42-d.tail/2,-.1);
 const b=d.bc??c,g=d.hair=='bald'?(d.big||1):1;
 if(d.beard=='full'){bx(h,.86,.25*g,.6,b,0,.1,.06);bx(h,.6,.14*g,.16,b,0,-.04*g,.33);for(const s of[-1,1])bx(h,.06,.36,.28,b,s*.41,.34,.1),bx(h,.14,.2,.06,b,s*.25,.2,.365);stache(h,b,.44)}
 if(d.beard=='goatee'){stache(h,b,.32);chin(h,b,.3,.19);for(const s of[-1,1])bx(h,.04,.17,.05,b,s*.17,.17,.37)}
 if(d.beard=='stubble'){bx(h,.835,.16,.56,b,0,.08,.08);stache(h,b,.34)}
 if(d.stache)stache(h,d.stache===1?c:d.stache,.3)}}
