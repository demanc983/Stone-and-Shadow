/* roomshot.js — renders the Hoist House (and the fallen beam) headlessly so the art can be
   LOOKED at before it ships (HANDOVER §1.8). Boots game.js with harness-style DOM stubs,
   but the canvas context is the mock-up's software rasteriser; text ops come out as an SVG
   overlay for the caller to composite. Usage: node roomshot.js <scene> <out.ppm> <out.svg>
   scenes: broken | beamin | gearin | done | beamfloor */
'use strict';
const fs=require('fs');
const SCENE=process.argv[2]||'broken', OUT=process.argv[3]||'/tmp/room.ppm', SVGOUT=process.argv[4]||'/tmp/room.svg';
const SCALE=((process.argv[2]||'')==='floor') ? 2 : ((process.argv[2]||'')==='benhut') ? 4 : ((process.argv[2]||'').indexOf('slip')===0||(process.argv[2]||'').indexOf('greet')===0||(process.argv[2]||'').indexOf('room:')===0) ? 1 : ((process.argv[2]||'').indexOf('ceremony')===0) ? 2 : 4;
const ROOM_W=15*16, ROOM_H=11*16;
const Wpx=((SCENE==='floor')? 44*16 : (SCENE==='benhut')? 13*16 : (SCENE.indexOf('slip')===0||SCENE.indexOf('greet')===0||SCENE.indexOf('room:')===0)? 460 : SCENE==='beamfloor'? 200 : SCENE.indexOf('ceremony')===0? 352 : ROOM_W)*SCALE, Hpx=((SCENE==='floor')? 34*16 : (SCENE==='benhut')? 11*16 : (SCENE.indexOf('slip')===0||SCENE.indexOf('greet')===0||SCENE.indexOf('room:')===0)? 300 : SCENE==='beamfloor'? 90 : SCENE.indexOf('ceremony')===0? 256 : ROOM_H)*SCALE;

/* ---- the recording context (from hlv_render.js) ---- */
const ops=[], texts=[];
const state={fillStyle:'#000',strokeStyle:'#000',lineWidth:1,globalAlpha:1,font:'',textAlign:'left'};
const stack=[]; let tf={a:SCALE,d:SCALE,e:0,f:0,b:0,c:0}; const path=[]; let cur=null;
const XF=(x,y)=>[tf.a*x+tf.c*y+tf.e, tf.b*x+tf.d*y+tf.f];   // v5.11.1: full affine, so rotate() is real
const g={
  canvas:{width:Wpx,height:Hpx},
  save(){stack.push({...state,tf:{...tf}});},
  restore(){const p=stack.pop(); if(p){Object.assign(state,p); tf=p.tf;}},
  translate(x,y){ const p=XF(x,y); tf.e=p[0]; tf.f=p[1]; },
  rotate(r){ const cs=Math.cos(r), sn=Math.sin(r), a=tf.a,b=tf.b,c=tf.c,d=tf.d; tf.a=a*cs+c*sn; tf.b=b*cs+d*sn; tf.c=-a*sn+c*cs; tf.d=-b*sn+d*cs; },
  scale(x,y){tf.a*=x; tf.b*=x; tf.c*=y; tf.d*=y;},
  beginPath(){path.length=0; cur=null;},
  closePath(){if(path.length)path.push(path[0].slice());},
  moveTo(x,y){cur=XF(x,y); path.push(cur.slice());},
  lineTo(x,y){cur=XF(x,y); path.push(cur.slice());},
  arc(x,y,r,a0,a1){ for(let i=0;i<=16;i++){const t=a0+(a1-a0)*i/16; path.push(XF(x+Math.cos(t)*r,y+Math.sin(t)*r));}},
  ellipse(x,y,rx,ry,rot,a0,a1){ for(let i=0;i<=20;i++){const t=a0+(a1-a0)*i/20; path.push(XF(x+Math.cos(t)*rx,y+Math.sin(t)*ry));}},
  fill(){if(path.length>2)ops.push({k:'poly',pts:path.map(p=>p.slice()),c:state.fillStyle,a:state.globalAlpha});},
  stroke(){if(path.length>1)ops.push({k:'line',pts:path.map(p=>p.slice()),c:state.strokeStyle,a:state.globalAlpha,w:state.lineWidth*tf.a});},
  fillRect(x,y,w,h){ if(tf.b||tf.c){ ops.push({k:'poly',pts:[XF(x,y),XF(x+w,y),XF(x+w,y+h),XF(x,y+h)],c:state.fillStyle,a:state.globalAlpha}); return; } ops.push({k:'rect',x:tf.a*x+tf.e,y:tf.d*y+tf.f,w:w*tf.a,h:h*tf.d,c:state.fillStyle,a:state.globalAlpha});},
  strokeRect(){}, clearRect(){},
  fillText(t,x,y){const P=XF(x,y); texts.push({t:''+t,x:P[0],y:P[1],c:state.fillStyle,a:state.globalAlpha,
    sz:(parseFloat(state.font)||4)*tf.a, al:state.textAlign});},
  strokeText(){}, measureText:(t)=>({width:(''+t).length*3.4}),
  createRadialGradient:()=>({__grad:[],addColorStop(o,c){this.__grad.push([o,c]);}}),
  createLinearGradient:()=>({__grad:[],addColorStop(o,c){this.__grad.push([o,c]);}}),
  setTransform(){}, clip(){}, rect(){},
  quadraticCurveTo(cx,cy,x,y){ const p0=cur?[(cur[0]-tf.e),(cur[1]-tf.f)]:null; const last=path.length?path[path.length-1]:XF(x,y);
    for(let i=1;i<=8;i++){ const t=i/8, u=1-t; const bx=u*u*0+0, dummy=0; const P=XF(cx,cy), E=XF(x,y); path.push([u*u*last[0]+2*u*t*P[0]+t*t*E[0], u*u*last[1]+2*u*t*P[1]+t*t*E[1]]); } cur=XF(x,y); },
  bezierCurveTo(a,b,c,d,x,y){ const last=path.length?path[path.length-1]:XF(x,y); const P1=XF(a,b), P2=XF(c,d), E=XF(x,y);
    for(let i=1;i<=8;i++){ const t=i/8, u=1-t; path.push([u*u*u*last[0]+3*u*u*t*P1[0]+3*u*t*t*P2[0]+t*t*t*E[0], u*u*u*last[1]+3*u*u*t*P1[1]+3*u*t*t*P2[1]+t*t*t*E[1]]); } cur=E; }, drawImage(){}, putImageData(){},
  getImageData:()=>({data:new Uint8Array(4)}),
};
for(const k of ['fillStyle','strokeStyle','lineWidth','globalAlpha','font','lineCap','lineJoin','textAlign','imageSmoothingEnabled'])
  Object.defineProperty(g,k,{get:()=>state[k],set:v=>{state[k]=v;},configurable:true});

/* ---- harness-style DOM stubs, but every canvas hands back the rasteriser ---- */
function makeEl(){ const e={ style:{}, _t:'', dataset:{}, children:[],
  classList:{_s:new Set(),add(c){this._s.add(c);},remove(c){this._s.delete(c);},toggle(c){this._s.has(c)?this._s.delete(c):this._s.add(c);},contains(c){return this._s.has(c);}},
  set textContent(v){this._t=v;}, get textContent(){return this._t;},
  set innerHTML(v){this._h=v;}, get innerHTML(){return this._h;},
  addEventListener(){}, removeEventListener(){}, appendChild(c){this.children.push(c);return c;},
  querySelector(){return makeEl();}, querySelectorAll(){return Object.assign([],{forEach:Array.prototype.forEach});},
  getContext(){return g;}, focus(){}, getBoundingClientRect(){return {left:0,top:0,width:Wpx,height:Hpx};},
  setAttribute(){}, getAttribute(){return null;}, width:Wpx, height:Hpx };
  return e; }
const els={};
global.document={ getElementById(id){return els[id]||(els[id]=makeEl());},
  createElement(){return makeEl();}, querySelector(){return makeEl();},
  querySelectorAll(){return Object.assign([],{forEach:Array.prototype.forEach});},
  addEventListener(){}, body:makeEl() };
const Audio=function(){ return { createOscillator:()=>({connect:()=>({connect:()=>({})}),frequency:{setValueAtTime(){},exponentialRampToValueAtTime(){}},type:'',start(){},stop(){}}), createGain:()=>({gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect:()=>({})}), destination:{}, currentTime:0 }; };
global.window={ addEventListener(){}, removeEventListener(){}, innerWidth:393, innerHeight:852, devicePixelRatio:1, AudioContext:Audio };
Object.defineProperty(global,'navigator',{value:{maxTouchPoints:0,userAgent:'node'},configurable:true});
global.performance={now:()=>0}; global.requestAnimationFrame=()=>0; global.cancelAnimationFrame=()=>{};
global.setTimeout=(fn)=>0; global.clearTimeout=()=>{}; global.AudioContext=Audio;

let raw=fs.readFileSync('game.js','utf8');
const expo=`;globalThis.__R={ get G(){return G;}, startGame, TILEFN, drawTree, drawPipeTorch, drawHlBenHut, drawHlCallPost, drawHlGroundMap, drawHlGroundOverlay, drawHlParrot, drawHlIronFire, drawHlRocker, drawHlStool, drawShelfX, drawStove, drawWorktop, setLXM:v=>{LXM=v; LX__live=!!v;}, drawNestwarden, drawHero, drawHlBabyApe, drawHoistHouse, drawHlBeam, drawHlApe, drawNPC, drawNPCAcc, KIT, hlHoistState, buildWorld, TILE, devJumpHighLine, drawLx, lxSyncMode, get LXCam(){return LX_Cam;}, LX_SHAFT, LX_HUTS, placeHeroes, setLXM:v=>{LXM=v; LX__live=!!v;}, getLXM:()=>LXM, render, Cam, drawHlLoom, drawHlNest, drawHlHen, drawHlPerch, drawShelfX, drawCounter, drawRegister, drawStove, drawWorktop, drawClothesRack, drawLowTable, drawHlCrate, drawHlBarrel, drawCouncilRoom, hlCouncilState };`;
const idx=raw.lastIndexOf('})();');
raw=raw.slice(0,idx)+expo+raw.slice(idx);
try{ (0,eval)(raw); }catch(e){ console.error('BOOT ERROR: '+e.message); process.exit(1); }
const R=globalThis.__R;

R.startGame(1);
const F=R.G.flags;
if(SCENE==='beamin'){ F.p2_hl_hoistBeam=true; }
if(SCENE==='gearin'){ F.p2_hl_hoistBeam=true; F.p2_hl_hoistGear=true; F.p2_hl_moHere=true; }
if(SCENE==='done'){ F.p2_hl_hoistBeam=true; F.p2_hl_hoistGear=true; F.p2_hl_moHere=true; F.p2_hl_chStrength=true; }

ops.length=0; texts.length=0;
if(SCENE.indexOf('room:')===0){
  /* any interior, drawn as its own object pass at 2x - floor two-tone, walls dark, every
     furniture kind through its real painter, keepers through drawHlApe */
  R.devJumpHighLine();
  const nm=SCENE.slice(5), map=R.G.maps[nm];
  if(!map){ console.error('no such map '+nm); process.exit(1); }
  R.G.map=map; R.G.mapName=nm;
  g.scale(2,2);
  g.fillStyle='#241a10'; g.fillRect(0,0,map.w*16,map.h*16);
  for(let ty=0;ty<map.h;ty++)for(let tx=0;tx<map.w;tx++){
    const t=map.get?map.get(tx,ty):null;
    if(t==='shopfloor'){ g.fillStyle=(ty%2)?'#8a6134':'#7d5730'; g.fillRect(tx*16,ty*16,16,16);
      g.fillStyle='rgba(58,44,26,.5)'; g.fillRect(tx*16,ty*16+15,16,1); } }
  const P={hlloom:R.drawHlLoom,hlnest:R.drawHlNest,hlhen:R.drawHlHen,hlperch:R.drawHlPerch,
    shelfx:R.drawShelfX,counter:R.drawCounter,register:R.drawRegister,stove:R.drawStove,
    worktop:R.drawWorktop,clothesrack:R.drawClothesRack,lowtable:R.drawLowTable,
    crate:R.drawHlCrate,barrel:R.drawHlBarrel};
  const os=map.objects.slice().sort((a,b)=>a.ty-b.ty);
  for(const o of os){ const sx=o.tx*16, sy=o.ty*16;
    if(o.kind==='hlape'){ R.drawHlApe(sx,sy,o); continue; }
    const fn=P[o.kind]; if(fn) try{ fn(sx,sy,o); }catch(e){} }
}else if(SCENE==='ceremony'||SCENE==='ceremony2'){
  /* the chamber mid-ceremony (phone QA P7): Longsight before the chair, the guards on the
     floor, claimants at the rail, Inkpaw in the box - the whole cast in view */
  R.devJumpHighLine();
  const F=R.G.flags;
  F.p2_hl_registered=true; F.p2_hl_chRenown=true; F.p2_hl_chStrength=true; F.p2_hl_chWisdom=true;
  F.p2_hl_metLongsight=true;
  if(SCENE==='ceremony2'){ F.p2_hl_nominated=true; F.p2_hl_seated=true; }
  const map=R.G.maps.hlroom_council; R.G.map=map; R.G.mapName='hlroom_council';
  R.hlCouncilState(map);
  R.drawCouncilRoom();
  const os=map.objects.filter(o=>o.kind==='hlape'&&!o.vhidden).sort((a,b)=>a.ty-b.ty);
  for(const o of os) R.drawHlApe(o.tx*16,o.ty*16,o);
}else if(SCENE==='slip'){
  /* the boards, with Slip standing in the sun by the arrival deck */
  R.devJumpHighLine();
  const F=R.G.flags;
  F.p2_hl_registered=true; F.p2_hl_chRenown=true; F.p2_hl_slip1=true;   // between her first and second visits
  R.setLXM(null); R.G.map=R.G.maps.highline; R.G.mapName='highline';
  R.placeHeroes(R.G.maps.highline); R.lxSyncMode();
  R.LXCam.x=R.LX_SHAFT.x; R.LXCam.y=R.LX_SHAFT.y; R.LXCam.z=1.4;
  ops.length=0; texts.length=0;
  R.drawLx();
}else if(SCENE==='slipring'){
  /* Slip MID-VISIT: square in front of the lead, wearing the talking-ring (phone QA P3/P5) */
  R.devJumpHighLine();
  const F=R.G.flags;
  F.p2_hl_registered=true; F.p2_hl_chRenown=true; F.p2_hl_slip1=true;
  R.setLXM(null); R.G.map=R.G.maps.highline; R.G.mapName='highline';
  R.placeHeroes(R.G.maps.highline); R.lxSyncMode();
  const M=R.getLXM(); M.pair={lead:R.G.finn, follow:R.G.bram};
  R.G._hlSlipTalk=1; R.G.state='dialog';
  R.LXCam.x=R.LX_SHAFT.x; R.LXCam.y=R.LX_SHAFT.y; R.LXCam.z=1.4;
  ops.length=0; texts.length=0;
  R.drawLx();
}else if(SCENE==='slip2'){
  /* …and at the Stores porch after her second */
  R.devJumpHighLine();
  const F=R.G.flags;
  F.p2_hl_registered=true; F.p2_hl_chRenown=true; F.p2_hl_chWisdom=true;
  F.p2_hl_slip1=true; F.p2_hl_slip2=true;
  R.setLXM(null); R.G.map=R.G.maps.highline; R.G.mapName='highline';
  R.placeHeroes(R.G.maps.highline); R.lxSyncMode();
  const h4=R.LX_HUTS.find(h=>h.id==='h4');
  R.LXCam.x=h4.x; R.LXCam.y=h4.y; R.LXCam.z=1.4;
  ops.length=0; texts.length=0;
  R.drawLx();
}else if(SCENE==='greet'){
  /* Warmroost mid-welcome: standing square in front of the lead with the white talking-ring */
  R.devJumpHighLine();
  R.setLXM(null); R.G.map=R.G.maps.highline; R.G.mapName='highline';
  R.placeHeroes(R.G.maps.highline); R.lxSyncMode();
  const lead=R.G.finn;
  R.G._hlGreeting=true; R.G._hlGreetSpot={x:lead.x+30, y:lead.y+17};
  R.LXCam.x=R.LX_SHAFT.x; R.LXCam.y=R.LX_SHAFT.y; R.LXCam.z=1.4;
  ops.length=0; texts.length=0;
  R.drawLx();
}else if(SCENE==='greetout'){
  /* …and mid-walk-out, hurrying home toward the Long Perch */
  R.devJumpHighLine();
  R.setLXM(null); R.G.map=R.G.maps.highline; R.G.mapName='highline';
  R.placeHeroes(R.G.maps.highline); R.lxSyncMode();
  const lead=R.G.finn;
  R.G._hlGreeting=false;
  const s={x:lead.x+30, y:lead.y+17};
  const h2=R.LX_HUTS.find(h=>h.id==='h2');
  let dx=0, dy=1; if(h2){ dx=h2.x-s.x; dy=(h2.y+20)-s.y; }
  const m2=Math.hypot(dx,dy)||1; dx/=m2; dy/=m2;
  R.G._hlGreetOut={x:s.x+dx*1.7*20, y:s.y+dy*1.7*20, vx:dx*1.7, vy:dy*1.7, t:26, w:4.4,
                   f:(Math.abs(dx)>Math.abs(dy))?(dx<0?'left':'right'):(dy<0?'up':'down')};
  R.LXCam.x=R.LX_SHAFT.x; R.LXCam.y=R.LX_SHAFT.y; R.LXCam.z=1.4;
  ops.length=0; texts.length=0;
  R.drawLx();
}else if(SCENE==='nursery'){
  /* v5.10.17: the Nestwarden's with the babies, Downfeather, the hen and both boys - so the
     baby proportions can be LOOKED at against an adult and a child (an open device-test item) */
  R.devJumpHighLine();
  const map=R.G.maps.hlroom_h5; R.G.map=map; R.G.mapName='hlroom_h5';
  R.G.finn.x=4*16; R.G.finn.y=4*16; R.G.bram.x=5*16; R.G.bram.y=6*16;
  g.fillStyle='#241a10'; g.fillRect(0,0,map.w*16,map.h*16);
  for(let ty=0;ty<map.h;ty++)for(let tx=0;tx<map.w;tx++){
    const t=map.g[ty][tx];
    if(t==='hlwood'||t==='hlrug'||t==='shopfloor'){ g.fillStyle=(t==='hlrug')?'#9a4f3a':(ty%2)?'#8a6134':'#7d5730'; g.fillRect(tx*16,ty*16,16,16); } }
  const P={hlloom:R.drawHlLoom,hlnest:R.drawHlNest,hlhen:R.drawHlHen,hlperch:R.drawHlPerch,
    shelfx:R.drawShelfX,counter:R.drawCounter,register:R.drawRegister,stove:R.drawStove,
    worktop:R.drawWorktop,clothesrack:R.drawClothesRack,lowtable:R.drawLowTable,
    crate:R.drawHlCrate,barrel:R.drawHlBarrel};
  const os=map.objects.slice().sort((a,b)=>a.ty-b.ty);
  for(const o of os){ const sx=o.tx*16, sy=o.ty*16;
    if(o.kind==='hlape'){ R.drawHlApe(sx,sy,o); continue; }
    const fn=P[o.kind]; if(fn) try{ fn(sx,sy,o); }catch(e){} }
  R.G.time=40; R.drawNestwarden();
  try{ R.drawHero(R.G.finn.x,R.G.finn.y,'down',0,R.KIT.finn,{}); R.drawHero(R.G.bram.x,R.G.bram.y,'down',0,R.KIT.bram,{}); }catch(e){ console.error('hero draw: '+e.message); }
}else if(SCENE==='benhut'){
  /* v5.11.1: Old Ben's room with everything in it, the rocker mid-rock with Axel in it */
  R.devJumpHighLine(); const map=R.G.maps.hlroom_ben; R.G.map=map; R.G.mapName='hlroom_ben'; R.G.time=57;
  for(let ty=0;ty<map.h;ty++)for(let tx=0;tx<map.w;tx++){ const t=map.g[ty][tx]; try{ R.TILEFN[t](g,tx*16,ty*16,tx,ty); }catch(e){} }
  const rk=map.objects.find(o=>o.kind==='hlrocker'); R.G.hlRock={o:rk,h:R.G.bram,t:40,dur:300};
  { const P=map.objects.find(o=>o.kind==='hlparrot'); if(P){ P.say='Hello, boys!'; P.sayT=60; P.wing=0.6; P.head=-1; } }   // v5.11.3: mid-squawk, bubble up
  const P={hlparrot:R.drawHlParrot,hlironfire:R.drawHlIronFire,hlrocker:R.drawHlRocker,hlstool:R.drawHlStool,stove:R.drawStove,worktop:R.drawWorktop,shelfx:R.drawShelfX};
  const os=map.objects.slice().sort((a,b)=>(a.baseY||0)-(b.baseY||0));
  for(const o of os){ const sx=o.tx*16, sy=o.ty*16; if(o.kind==='hlape'){ R.drawHlApe(sx,sy,o); continue; } if(o.kind==='door'){ g.fillStyle='#241708'; g.fillRect(sx+2,sy,12,16); continue; } const fn=P[o.kind]; if(fn) try{ fn(sx,sy,o); }catch(e){ console.error(o.kind, e.message); } }
  R.G.finn.x=7*16; R.G.finn.y=8*16; try{ R.drawHero(R.G.finn.x,R.G.finn.y,'up',0,R.KIT.finn,{}); }catch(e){}
}else if(SCENE==='floor'){
  /* v5.11.1: the forest floor, the whole map, through the game's own painters */
  R.devJumpHighLine(); const map=R.G.maps.hlground; R.setLXM(null); R.G.map=map; R.G.mapName='hlground'; R.G.time=57;
  for(let ty=0;ty<map.h;ty++)for(let tx=0;tx<map.w;tx++){ const t=map.g[ty][tx]; try{ R.TILEFN[t](g,tx*16,ty*16,tx,ty); }catch(e){} }
  try{ R.drawHlGroundMap(map); }catch(e){ console.error('ground', e.message); }
  const os=map.objects.filter(o=>!o.gone).slice().sort((a,b)=>(a.baseY||0)-(b.baseY||0));
  for(const o of os){ const sx=o.tx*16, sy=o.ty*16; try{ if(o.kind==='tree') R.drawTree(sx,sy,o); else if(o.kind==='pipetorch'){ o.lit=true; R.drawPipeTorch(sx,sy,o); } else if(o.kind==='hlbenhut') R.drawHlBenHut(sx,sy,o); else if(o.kind==='hlcall') R.drawHlCallPost(sx,sy,o); else if(o.kind==='hlbeam') R.drawHlBeam(sx,sy,o); }catch(e){ console.error(o.kind, e.message); } }
  try{ R.drawHlGroundOverlay(); }catch(e){}
}else if(SCENE==='beamfloor'){
  /* the forest floor around the beam: gravel band, verge, and the beam at its object spot */
  g.fillStyle='#16280f'; g.fillRect(0,0,200,26);          // the forest north of the road
  g.fillStyle='#c4a03a'; g.fillRect(0,26,200,64);          // the road (row 24 starts mid-band in truth; a flat stand-in reads fine)
  const sx=40, sy=30;                                      // the object's screen spot in this crop
  R.drawHlBeam(sx,sy,{});
}else{
  g.fillStyle='#241a10'; g.fillRect(0,0,ROOM_W,ROOM_H);    // the roomwall behind everything
  R.drawHoistHouse();
  R.drawHlApe(7*16, 5*16, {kit:'strongknot', facing:'right', seed:11});
  if(F.p2_hl_moHere && !F.p2_hl_moGone){ R.drawNPC(3*16,3*16,0,R.KIT.mo,'up',false); R.drawNPCAcc(3*16,3*16,{pal:R.KIT.mo,acc:{overalls:true},facing:'up'}); }
}
console.log('painted '+ops.length+' ops, '+texts.length+' text ops ('+SCENE+')');

/* ---- rasterise (from hlv_render.js) ---- */
const buf=new Uint8Array(Wpx*Hpx*3).fill(16);
function parse(c){
  if(c&&c.__grad){ if(!c.__grad.length)return[0,0,0,0];
    let r=0,g2=0,b=0,a=0; for(const[,col]of c.__grad){const p=parse(col);r+=p[0];g2+=p[1];b+=p[2];a+=p[3];}
    const n=c.__grad.length; return[r/n,g2/n,b/n,a/n]; }
  if(typeof c!=='string')return[255,0,255,1];
  if(c[0]==='#'){ let h=c.slice(1); if(h.length===3)h=h.split('').map(x=>x+x).join('');
    return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),1]; }
  const m=c.match(/rgba?\(([^)]+)\)/);
  if(m){const p=m[1].split(',').map(Number);return[p[0],p[1],p[2],p.length>3?p[3]:1];}
  return[255,0,255,1];
}
function px(x,y,col,alpha){ x|=0;y|=0; if(x<0||y<0||x>=Wpx||y>=Hpx)return;
  const i=(y*Wpx+x)*3,a=Math.max(0,Math.min(1,alpha));
  buf[i]=buf[i]*(1-a)+col[0]*a; buf[i+1]=buf[i+1]*(1-a)+col[1]*a; buf[i+2]=buf[i+2]*(1-a)+col[2]*a; }
function fillPoly(pts,col,alpha){ let y0=1e9,y1=-1e9;
  for(const p of pts){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);}
  y0=Math.max(0,Math.floor(y0)); y1=Math.min(Hpx-1,Math.ceil(y1));
  for(let y=y0;y<=y1;y++){ const xs=[];
    for(let i=0;i<pts.length;i++){ const A=pts[i],B=pts[(i+1)%pts.length];
      if((A[1]<=y)===(B[1]<=y))continue; xs.push(A[0]+(y-A[1])/(B[1]-A[1])*(B[0]-A[0])); }
    xs.sort((a,b)=>a-b);
    for(let i=0;i+1<xs.length;i+=2)
      for(let x=Math.max(0,Math.ceil(xs[i]));x<=Math.min(Wpx-1,Math.floor(xs[i+1]));x++)px(x,y,col,alpha); } }
for(const o of ops){
  const[r,gg,b,ca]=parse(o.c),col=[r,gg,b],alpha=o.a*ca;
  if(o.k==='rect'){ const x0=Math.min(o.x,o.x+o.w),x1=Math.max(o.x,o.x+o.w);
    const y0=Math.min(o.y,o.y+o.h),y1=Math.max(o.y,o.y+o.h);
    for(let y=Math.max(0,y0|0);y<Math.min(Hpx,Math.ceil(y1));y++)
      for(let x=Math.max(0,x0|0);x<Math.min(Wpx,Math.ceil(x1));x++)px(x,y,col,alpha); }
  else if(o.k==='poly')fillPoly(o.pts,col,alpha);
  else if(o.k==='line'){ const w=Math.max(1,o.w);
    for(let i=0;i+1<o.pts.length;i++){ const A=o.pts[i],B=o.pts[i+1],L=Math.hypot(B[0]-A[0],B[1]-A[1]);
      const N=Math.max(1,Math.ceil(L));
      for(let k=0;k<=N;k++){ const X=A[0]+(B[0]-A[0])*k/N,Y=A[1]+(B[1]-A[1])*k/N;
        for(let dy=-w/2;dy<=w/2;dy+=0.5)for(let dx=-w/2;dx<=w/2;dx+=0.5)px(X+dx,Y+dy,col,alpha); } } }
}
fs.writeFileSync(OUT,Buffer.concat([Buffer.from(`P6\n${Wpx} ${Hpx}\n255\n`),Buffer.from(buf)]));
/* the text ops as an SVG overlay for the caller to composite */
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const svg=[`<svg xmlns="http://www.w3.org/2000/svg" width="${Wpx}" height="${Hpx}">`];
for(const t of texts) svg.push(`<text x="${t.x.toFixed(1)}" y="${t.y.toFixed(1)}" font-size="${t.sz.toFixed(1)}" fill="${typeof t.c==='string'?t.c:'#fff'}" fill-opacity="${t.a}" text-anchor="${t.al==='center'?'middle':'start'}" font-family="sans-serif">${esc(t.t)}</text>`);
svg.push('</svg>');
fs.writeFileSync(SVGOUT,svg.join('\n'));
console.log('wrote '+OUT+' and '+SVGOUT);
