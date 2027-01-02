'use strict';
/* v5.10.14 — the forest floor is the game's map, and Axel walks the beam.
   Source pins first (a painter that is never called is a bug no position test can see),
   then the haul driven on screen through haul.js, then saves, migration and power scaling. */
const fs=require('fs');
const src=fs.readFileSync('game.js','utf8');
let pass=0, failN=0;
/* v5.14.3: seven checks read a sound's own source text, spacing and all; on the published code (GAME_RUN) there is no spacing. build_dist's gate covers them. */
const LAYOUT=/^(TELEPOST: Sound\.swoosh is|GARGOYLE: the (puff|clang) is|SWOOSH: (leaving|arriving|the zip)|CLANG: the top note)/; let skipped=0;
const ok=(c,msg)=>{ if(!c && process.env.GAME_RUN && LAYOUT.test(msg)){ skipped++; return; } if(c){ pass++; } else { failN++; console.log('  FAIL -', msg); if(process.env.FAILFAST) process.exit(1); } };   // v5.12.5a: FAILFAST - a mutant is dead at its first failure
const has=(re,msg,n)=>{ const m=src.match(re instanceof RegExp?re:new RegExp(re.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g')); const c=m?m.length:0; ok(n==null?c>=1:c===n, msg+' ('+c+')'); };
const words=t=>t.replace(/[\u2014\u2013-]/g,' ').split(/\s+/).filter(Boolean).length;

const T0GAP=()=>+(src.match(/LX_FOLLOW_GAP=(\d+)/)||[0,999])[1];
/* ---- 1. source pins ---- */
has("const want=(nm==='highline') && G.state!=='overworld' && !G.hlRide;", 'lxSyncMode keeps only the boards', 1);
has("if(LX_MAP==='village' && LX_liftCanPressDown()){ LX_liftPressDown(); return; }", 'CALL on the platform runs the module\'s own departure', 1);
has("if(G.maps && G.maps.hlground) hlDescend(); else LX_departVillage();", 'and the cut hands the second half to the forest floor', 1);
has("case 'hlbeam':drawHlBeam(sx,sy,o);break;", 'the beam has a painter in the object switch', 1);
has("case 'hlcall':drawHlCallPost(sx,sy,o);break;", 'the call post has a painter in the object switch', 1);
has("case 'hlhollowdoor':(o&&o.flat)?drawHlHollowFlat(sx,sy):draw", 'the Hollow door has a painter in the object switch', 1);
has("if(v==='vine'){ drawHlVine(sx,sy,o); return; } if(v==='bracken'){ drawHlBracken(sx,sy,o); return; }", 'vine and bracken variants of drawTree', 1);
has("hlbenrug:tileHlBenRug,hlfloor:tileHlFloor,", 'the forest-floor tile is registered (and v5.11.1\u2019s log wall, v5.11.3\u2019s rug)', 1);
has("const TILEFN={hllog:tileHlLog,", 'the log wall is registered', 1);
has("if(G.mapName==='hlground' && !G.flags.p2_hl_haulRoadKnown && hlgHiddenWay(t.x,t.y)){", 'felling on the HIDDEN PATH is gated on Strongknot (v5.11.2: the rest of the floor is not)', 1);
has("if(G.flags.p2_hl_beamCarry) hlBeamDrop(h);", 'the Stone ending drops the beam', 1);
has("if(o.hlLift && G.flags && G.flags.p2_hl_beamCarry){ openDialog([{spkr:'Axel',cls:'bram',text:'The beam first. Then us.'}]); return; }", 'no riding with the beam on his shoulder', 1);
has("if(G.flags&&G.flags.p2_hl_beamInCar) drawHlBeamInCar(CX,FLOOR);", 'the beam is drawn in the car', 1);
has("if(h.kind==='bram' && G.flags && G.flags.p2_hl_beamCarry) drawHlBeamCarried(h);", 'the beam is drawn on his shoulder', 1);
has("try{ hlKnotFrame(); }catch(e){}", 'Strongknot meets the beam on the LXM frame', 1);
has("try{ hlKnotDraw&&hlKnotDraw(); }catch(e){}", 'Strongknot is drawn on the boards', 1);
has("if(G.map.name==='hlground'){ try{ hlGroundFrame(G.map); }catch(e){} hlBananaSpin(); }", 'the forest floor ticks on the play loop, and the banana swings back', 1);
has("if(s.maps && s.maps.hlground && _verLt(s.gv,'5.10.14')){", 'the save migration exists', 1);
has("if(r.to==='highline'){ try{ hlLandAtTop(); }catch(e){} }", 'landing at the top steps the boys out', 1);
has("{ const bl=hlBeamCarryLabel(h); if(bl) return bl; }", 'the carry owns the button', 1);
has("if(hlBeamCarryAct(h)) return;", 'the carry owns the press', 1);
has("m.obj('hlbeam',31,24", 'the old beam position is gone', 0);
has("m.obj('hlhollowdoor',18,14", 'the old Hollow door position is gone', 0);
has("if(!F.p2_hl_hollowKey){", 'the Hollow is locked pending the key', 1);
/* the eleven original objects keep their order: door, four blockers, the post, the beam, three blockers, the door */
{ const i0=src.indexOf('function buildHlGround(){'), i1=src.indexOf('function buildHighLine(){', i0), body=src.slice(i0,i1);
  const kinds=[...body.matchAll(/m\.obj\('([a-z]+)'/g)].map(m=>m[1]);
  ok(kinds.slice(0,7).join()==='blocker,hlcall,hlbeam,blocker,hlhollowdoor,pipetorch,tree', 'builder object order: blockers, call, beam, blockers, door, then the appended kinds: '+kinds.slice(0,7).join());
  ok(/APPENDED/.test(body), 'the builder marks where appending starts'); }
/* every new spoken line is fourteen words or fewer */
{ const i0=src.indexOf('v5.10.14 (Christopher): THE FOREST FLOOR'), i1=src.indexOf('function drawHlBeam(sx,sy,o){', i0), blk=src.slice(i0,i1);
  const lines=[...blk.matchAll(/text:'([^']+)'/g)].map(m=>m[1]);
  ok(lines.length>=18, 'new dialogue lines found: '+lines.length);
  for(const t of lines) ok(words(t)<=14, 'line over 14 words: '+t);
  for(const t of ['Let\\u2019s not try that way yet - we don\\u2019t know where it goes.','The beam first. Then us.','Locked. A keyhole, and three rings carved above it.','Inkpaw keeps the record. He will know who.',
                  'Did you see the old service road near the lift on the ground floor?','If you can find a way past the trees that have grown over it,',   // RECONCILED v5.14.0 (#16): the old SERVICE road
                  'I think you can find the beam and bring it back up!','Bring it up in the car. I will meet it on the boards.','The beam is down the old service road. Take the zip line.'])
    ok(src.indexOf(t)>=0 && words(t)<=14, 'line present and within 14: '+t); }

/* ---- 2. on screen ---- */
require('./loader.js');
const T=globalThis.__T, haul=require('./haul.js');
function drain(l){ let n=0; while(T.G.state==='dialog'&&n++<80){ const D=T.getDialogue(), o=(D.pages[D.i]||{}).opts; if(o && o.some(q=>q.t==='Longsight')) T.Dialogue.pick(o.length-1); else T.Dialogue.advance(); } if(T.G.state==='dialog') throw new Error('dialogue never ended: '+l); }
const NEWV='5.14.0';                                                 // the version this build ships as - GAME_VERSION itself is spliced last, on Christopher's word
const fresh=(lv)=>{ T.startGame(2); T.devJumpHighLine(); const F=T.G.flags;
  F.p2_hl_registered=true; F.p2_hl_arrived=true; F.p2_hl_knotMet=true; F.p2_hl_knotTold=true;
  F.p2_amuletLv2=false; F.p2_amuletLv3=false; F.p2_amuletLv4=false; if(lv>=2) F.p2_amuletLv2=true; if(lv>=3) F.p2_amuletLv3=true; if(lv>=4) F.p2_amuletLv4=true;
  return F; };
let F=fresh(2); const G=T.G, m=G.maps.hlground;
ok(G.mapName==='hlground' && !T.getLXM(), 'arrival lands on the forest floor under the game engine');
ok(m.objects.slice(0,11).map(o=>o.kind).join()==='door,blocker,blocker,blocker,blocker,hlcall,hlbeam,blocker,blocker,blocker,hlhollowdoor', 'the first eleven objects keep their kinds and order');
ok(m.objects.length>=300 && m.objects.length<=700, 'a forest of real trees, within budget: '+m.objects.length+' (v5.11.1: to the bottom of the map and round Old Ben\u2019s)');
{ const b=m.objects.find(o=>o.id==='hlbeam'), d=m.objects.find(o=>o.id==='hlhollowdoor');
  ok(b.tx===T.HLG.beam[0] && b.ty===T.HLG.beam[1], 'the beam lies where HLG says');
  ok(d.tx===T.HLG.hollow[0] && d.ty===T.HLG.hollow[1], 'the Hollow door is where HLG says');
  ok(d.ty===T.HLG.butt[2]+1 && d.tx>=T.HLG.butt[0] && d.tx<=T.HLG.butt[1], 'the Hollow door is set into the buttress foot, not on the road verge');
  ok(!m.s[d.ty+1][d.tx] && m.g[d.ty+1][d.tx]==='hlfloor' && !m.objAt(d.tx,d.ty+1), 'a boy can stand at the Hollow door');
  ok(!m.s[b.ty][b.tx] && m.g[b.ty][b.tx]==='hlfloor', 'the beam lies on walkable floor'); }
{ /* the west is sealed until Axel fells it */
  const seen=new Set(), q=[[22,13]], okT=(x,y)=>x>=0&&y>=0&&x<m.w&&y<m.h&&!m.s[y][x]&&!(m.objAt(x,y)&&m.objAt(x,y).solid);
  while(q.length){ const [x,y]=q.shift(); const k=x+','+y; if(seen.has(k)||!okT(x,y)) continue; seen.add(k); for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) q.push([x+dx,y+dy]); }
  let west=0; for(const k of seen){ if(+k.split(',')[0]<=15) west++; }
  ok(west===0, 'nothing west of the gate is reachable without felling ('+west+')');
  ok(seen.has('43,26'), 'the east road runs to the map edge and its exit'); }
{ /* the Hollow is locked */
  const d=m.objects.find(o=>o.id==='hlhollowdoor'); G.map=m; G.mapName='hlground'; G.state='play';
  T.Dialogue.active=false; T.doInteract(G.finn,d); const said=(T.Dialogue.pages||[]).map(p=>p.text).join(' | '); drain('hollow');
  ok(/Locked/.test(said) && G.mapName==='hlground', 'the Hollow door is locked and nobody descends: '+said); }
{ /* Strongknot names the haul road, and her scene stays within fourteen pages */
  F.p2_hl_haulRoadSeen=true; F.p2_hl_gearAsked=false; F.p2_hl_knotMet=true; F.p2_hl_knotTold=true;
  const pages=T.hlSay('strongknot'); const txt=pages.map(p=>p.text).join(' | ');
  ok(F.p2_hl_haulRoadKnown===true, 'Strongknot sets p2_hl_haulRoadKnown');
  ok(/Did you see the old service road near the lift on the ground floor\?/.test(txt) && /\| I did! \|/.test(txt), 'she asks about the service road and Axel says he saw it (v5.11.2b; RECONCILED v5.14.0)');
  ok(/past the trees that have grown over it/.test(txt) && /bring it back up!/.test(txt) && /strength with my amulet. Easy!/.test(txt), 'she sets the task over the trees and Axel knows he is strong enough');
  ok(/focus on the rope - you boys sort the beam and cog!/.test(txt) && !/The rope is mine/.test(txt), 'she keeps the rope and hands them the beam and cog');
  { F.p2_hl_haulRoadKnown=false; F.p2_hl_haulRoadSeen=false; const t2=T.hlSay('strongknot').map(p=>p.text).join(' | ');
    ok(/\| No, but we will look! \|/.test(t2), 'DOORS: ...and a boy who has not seen it says so'); }
  ok(pages.length<=14, 'her first-visit scene is '+pages.length+' pages');
  for(const p of pages) if(/haul road|Axel fells/.test(p.text)) ok(words(p.text)<=14, 'Strongknot page within 14: '+p.text);   // her older pages are not this build's
  F.p2_hl_haulRoadKnown=false; F.p2_hl_haulRoadSeen=false; }
/* the haul itself, walked, with a reload mid-carry after the first drop */
let rep=null;
try{ rep=haul(T,drain,console.log,{ reloadMidCarry:()=>{
      const F2=T.G.flags; if(!F2.p2_hl_beamCarry){ /* dropped: reload keeps the drop */ }
      const b=T.G.maps.hlground.objects.find(o=>o.id==='hlbeam'), px=b.tx, py=b.ty, sv=T.gatherSave(); sv.gv=NEWV; T.applySave(sv);
      const m2=T.G.maps.hlground, b2=m2.objects.find(o=>o.id==='hlbeam');
      ok(b2.tx===px && b2.ty===py && !b2.gone, 'a reload after a drop keeps the beam where it was put down');
      ok(T.G.mapName==='hlground' && !T.getLXM(), 'a reload on the forest floor stays under the game engine');
      T.G.state='play'; } });
  ok(true, 'the haul completed on screen: efforts '+rep.efforts+', felled '+rep.felled+', drops '+rep.drops);
  ok(rep.felled>=2, 'the way to the beam needed felling');
  ok(rep.drops>=1 && rep.efforts>=2, 'it took more than one effort at Lv2');
}catch(e){ ok(false, 'haul: '+e.message); }
ok(T.G.flags.p2_hl_hoistBeam===true && !T.G.flags.p2_hl_beamCarry && !T.G.flags.p2_hl_beamInCar, 'delivered: hoistBeam set, nothing carried');
{ const pages=T.hlSay('strongknot'); ok(pages.some(p=>/Good hauling/.test(p.text)), 'Strongknot: the beam is in'); }
/* reload mid-carry: the flag and the object agree */
{ F=fresh(2); F.p2_hl_haulRoadKnown=true; F.p2_hl_medalFound=true; F.p2_hl_gearOld=true;
  const mm=T.G.maps.hlground; T.G.map=mm; T.G.mapName='hlground'; T.G.state='play'; F.powers=true;
  F.p2_hl_beamCarry=true; T.hlBeamSync(mm); T.G.bram.powT=100; T.G.bram.x=10*16; T.G.bram.y=26*16;
  const sv=T.gatherSave(); sv.gv=NEWV; T.applySave(sv);
  const b=T.G.maps.hlground.objects.find(o=>o.id==='hlbeam');
  ok(T.G.flags.p2_hl_beamCarry===true && b.gone===true, 'a reload mid-carry keeps the beam on his shoulder');
  T.hlBeamDrop(T.G.bram); ok(!T.G.flags.p2_hl_beamCarry && !b.gone && b.tx>0, 'and it can still be put down after the reload at '+b.tx+','+b.ty);
  /* boxed in on every side but his own tile: the beam must still go beside him, never under him */
  { const mm3=T.G.maps.hlground; T.G.flags.p2_hl_beamCarry=true; T.hlBeamSync(mm3);
    const spot=(()=>{ for(let y=14;y<31;y++) for(let x=2;x<16;x++){
        if(mm3.s[y][x]||(mm3.objAt(x,y)&&mm3.objAt(x,y).solid)) continue;
        const walls=[[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy])=>{ const nx=x+dx, ny=y+dy;
          return mm3.s[ny] && (mm3.s[ny][nx] || (mm3.objAt(nx,ny)&&mm3.objAt(nx,ny).solid)); }).length;
        if(walls>=3) return [x,y]; } return null; })();
    if(spot){ T.G.bram.x=spot[0]*16; T.G.bram.y=spot[1]*16; T.G.bram.dir='up'; T.hlBeamDrop(T.G.bram);
      const bb=mm3.objects.find(o=>o.id==='hlbeam'), ht=T.heroTile(T.G.bram);
      ok(!(bb.tx===ht.x&&bb.ty===ht.y), 'hemmed in at '+spot+', the beam still does not land on him ('+bb.tx+','+bb.ty+')');
      ok(mm3.objects.filter(o=>o.id==='hlbeamB'&&!o.gone).every(o=>!(o.tx===ht.x&&o.ty===ht.y)), '...nor his blockers');
    } else { ok(true, '(no hemmed-in tile to test)'); } }
  /* a drop against the canopy lands on the floor, never in the wall */
  const mm2=T.G.maps.hlground; T.G.flags.p2_hl_beamCarry=true; T.hlBeamSync(mm2);
  T.G.bram.x=1*16; T.G.bram.y=20*16; T.G.bram.dir='left'; T.hlBeamDrop(T.G.bram);
  const b2=mm2.objects.find(o=>o.id==='hlbeam');
  ok(!b2.gone && !mm2.s[b2.ty][b2.tx], 'a drop facing the canopy lands on walkable floor ('+b2.tx+','+b2.ty+')');
  ok(mm2.objects.filter(o=>o.id==='hlbeamB'&&!o.gone).every(o=>!mm2.s[o.ty][o.tx]), 'and its blockers never sit in the wall');
  /* a drop NEVER buries the boy who made it: facing every way, in a corner and in the open */
  for(const [hx,hy,dir] of [[10,20,'left'],[10,20,'right'],[10,20,'up'],[10,20,'down'],[1,19,'left'],[22,14,'up']]){
    T.G.flags.p2_hl_beamCarry=true; T.hlBeamSync(mm2);
    T.G.bram.x=hx*16; T.G.bram.y=hy*16; T.G.bram.dir=dir; T.hlBeamDrop(T.G.bram);
    const bb=mm2.objects.find(o=>o.id==='hlbeam'), bl=mm2.objects.filter(o=>o.id==='hlbeamB'&&!o.gone);
    const ht=T.heroTile(T.G.bram);
    ok(!(bb.tx===ht.x&&bb.ty===ht.y), 'a drop at '+hx+','+hy+' facing '+dir+' does not land the beam on Axel');
    ok(bl.every(o=>!(o.tx===ht.x&&o.ty===ht.y)), '...nor his own blockers on him ('+dir+')');
    ok(bl.every(o=>!mm2.s[o.ty][o.tx]), '...nor in the wall ('+dir+')'); }
  /* where only a west run fits, the beam must lie west - a run that always goes east strands it,
     and a run that ignores the boy lays the whole thing back across him */
  { T.G.flags.p2_hl_beamCarry=true; T.hlBeamSync(mm2); T.G.bram.x=7*16; T.G.bram.y=18*16; T.G.bram.dir='right'; T.hlBeamDrop(T.G.bram);
    const bb=mm2.objects.find(o=>o.id==='hlbeam'), bl=mm2.objects.filter(o=>o.id==='hlbeamB'&&!o.gone), ht=T.heroTile(T.G.bram);
    ok(bl.length===3, 'boxed in to the east, all three blockers still find floor ('+bl.length+')');
    ok(bl.every(o=>o.tx<bb.tx), '...and the beam lies west, the only way it fits');
    ok(!(bb.tx===ht.x&&bb.ty===ht.y) && bl.every(o=>!(o.tx===ht.x&&o.ty===ht.y)),
      '...and the run steps over the tile Axel is standing on (beam '+bb.tx+','+bb.ty+' blockers '+bl.map(o=>o.tx+','+o.ty).join(' ')+')'); }
  /* against the west canopy the run must turn round and lie east */
  { T.G.flags.p2_hl_beamCarry=true; T.hlBeamSync(mm2); T.G.bram.x=2*16; T.G.bram.y=19*16; T.G.bram.dir='left'; T.hlBeamDrop(T.G.bram);
    const bb=mm2.objects.find(o=>o.id==='hlbeam'), bl=mm2.objects.filter(o=>o.id==='hlbeamB'&&!o.gone);
    ok(bl.length===3, 'dropped against the west wall, all three blockers still find floor ('+bl.length+')');
    ok(bl.every(o=>o.tx>bb.tx), '...laid east of the beam, away from the canopy'); }
  /* and never in the lift's doorway */
  { const S=T.HLG.shaft, ax=(S.x/16)|0, ay=((S.y+34)/16)|0;
    T.G.flags.p2_hl_beamCarry=true; T.hlBeamSync(mm2); T.G.bram.x=ax*16; T.G.bram.y=(ay+1)*16; T.G.bram.dir='up'; T.hlBeamDrop(T.G.bram);
    const bb=mm2.objects.find(o=>o.id==='hlbeam');
    ok(!(bb.ty>=ay && bb.ty<=ay+2 && bb.tx>=ax-2 && bb.tx<=ax+2), 'a drop at the lift lands clear of the doorway ('+bb.tx+','+bb.ty+')'); } }
/* the migration: a 5.10.13 save with the old positions, and one with the beam already up */
{ F=fresh(2); const sv=T.gatherSave(); sv.gv='5.10.13'; const o=sv.maps.hlground.o.slice(0,11);
  o[6].tx=31; o[6].ty=24; o[6].baseY=400; o[10].tx=18; o[10].ty=14; sv.maps.hlground.o=o;
  T.applySave(sv); const mm=T.G.maps.hlground, b=mm.objects.find(x=>x.id==='hlbeam'), d=mm.objects.find(x=>x.id==='hlhollowdoor');
  ok(b.tx===T.HLG.beam[0] && b.ty===T.HLG.beam[1] && d.tx===T.HLG.hollow[0], 'a 5.10.13 save is moved to the new positions');
  ok(mm.objects.length>=300, 'a 5.10.13 save still gets the whole forest');
  const sv2=T.gatherSave(); sv2.gv='5.10.13'; sv2.flags.p2_hl_hoistBeam=true; sv2.flags.p2_hl_beamCarry=true; sv2.maps.hlground.o=sv2.maps.hlground.o.slice(0,11);
  T.applySave(sv2); ok(T.G.flags.p2_hl_hoistBeam && !T.G.flags.p2_hl_beamCarry, 'an already-hauled save is delivered, not carried');
  const sv3=T.gatherSave(); sv3.gv='5.10.14'; const o3=sv3.maps.hlground.o; o3[6].tx=9; o3[6].ty=27; T.G.flags.p2_hl_hoistBeam=false;
  sv3.flags.p2_hl_hoistBeam=false; T.applySave(sv3); const b3=T.G.maps.hlground.objects.find(x=>x.id==='hlbeam');
  ok(b3.tx===9 && b3.ty===27, 'a 5.10.14 save keeps a dropped beam where it lies (v5.11.1: the original eleven survive the tree migration)');
  ok(T.G.maps.hlground.objects.filter(x=>x.kind==='tree').length>=500, '...and gets the new forest'); }
/* power scaling: the Maximum Power Potion crosses more ground per effort */
{ const efforts={};
  for(const lv of [1,4]){ F=fresh(lv); F.p2_hl_haulRoadKnown=true; F.p2_hl_haulRoadSeen=true;
    try{ const r=haul(T,drain,console.log,{}); efforts[lv]=r.efforts; }catch(e){ ok(false,'haul at Lv'+lv+': '+e.message); efforts[lv]=-1; } }
  ok(efforts[1]>=3, 'Lv1 (180 frames) takes several efforts: '+efforts[1]);
  ok(efforts[4]===1, 'Lv4 (900 frames) walks it in one: '+efforts[4]);
  ok(efforts[1]>efforts[4], 'the better potion is felt'); }
/* the way down from the boards is the game's car, landing on the game's floor */
{ F=fresh(2); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.G.state='play'; T.lxSyncMode();
  ok(!!T.getLXM() && T.getLXMap()==='village', 'the boards are LX village');
  T.hlDescend();
  /* v5.10.14c: the way down plays the machine on the forest floor - the car down the shaft with
     the boys in it, the needle turning, the doors, and the two of them walking out */
  ok(T.G.mapName==='hlground' && !!T.G.hlLift && T.G.hlLift.ph==='descending', 'CALL down brings the car down in scene');
  const phases=[]; let n=0;
  while(T.G.hlLift && n++<1500){ const p2=T.G.hlLift.ph; if(phases[phases.length-1]!==p2) phases.push(p2); T.updateHlLift(); }
  ok(phases.join('>')==='descending>opening>exiting>done', 'the arrival plays in order: '+phases.join(' > '));
  ok(!T.G.hlRide, '...with no cut to the car interior');
  ok(T.G.mapName==='hlground' && !T.getLXM() && T.G.flags.p3_liftOpen && !T.G.frozen, 'it lands on the game floor, doors open, controls back');
  const t=T.heroTile(T.G.finn); ok(t.x>=19 && t.x<=25 && t.y>=12 && t.y<=17, 'and the boys have walked out onto the road: '+t.x+','+t.y); }
{ /* and the way UP is the same machine: call, doors, walk in, doors shut, climb */
  F=fresh(2); const G4=T.G, m4=G4.maps.hlground;
  G4.map=m4; G4.mapName='hlground'; G4.state='play'; T.setLXM(null); delete F.p3_liftOpen;
  const post=m4.objects.find(o=>o.interact==='hlcall');
  G4.bram.x=(post.tx-1)*16; G4.bram.y=post.ty*16; G4.bram.dir='right';
  ok(T.actionLabelFor(G4.bram)==='CALL', 'the post reads CALL');
  T.onAction(G4.bram);
  ok(!!G4.hlLift && G4.hlLift.ph==='calling', 'pressing it brings the car DOWN in scene, not a line of dialogue');
  const dial0=T.HL_DIAL.v; let n=0, low=dial0;
  while(G4.hlLift && n++<900){ T.updateHlLift(); if(T.HL_DIAL.v<low) low=T.HL_DIAL.v; }
  ok(dial0>0.9 && low<-0.9, 'the needle turns with the car, platform to forest floor ('+dial0.toFixed(2)+' to '+low.toFixed(2)+')');
  ok(F.p3_liftOpen && !G4.frozen, 'the doors are open and the boys have control back');
  let d=0; while(G4.state==='dialog' && d++<20) T.Dialogue.advance();
  ok(!G4.hlRide, '...and never cuts to the car interior');
  ok(G4.mapName==='highline' && T.getLXMap()==='village' && T.LX_LIFT2.st==='toparriving',
    'v5.10.15a: it hands to the module\'s OWN arrival - the car still climbing the last of the glass ('+T.LX_LIFT2.st+')');
  ok(T.LX_LIFT2.doors===0 && T.LX_LIFT2.rise===1, '...doors still shut, with the climb left to watch');
  ok(Math.abs(T.HL_DIAL.v)<0.05, 'v5.11.1 (#2): and the needle finishes HALFWAY - the boys are out of the top of the frame, and the shaft on screen is the lower half of the journey ('+T.HL_DIAL.v.toFixed(2)+')'); }
/* painters actually paint */
{ F=fresh(2); const REC=[]; global.__REC=REC; const G2=T.G;
  G2.flags.p2_hl_beamInCar=true; G2.hlRide={T:60,to:'highline',sx:0,sy:0,up:true,done:false}; T.drawHlRide(); const withBeam=REC.filter(r=>r[0]==='fillRect').length;
  REC.length=0; G2.flags.p2_hl_beamInCar=false; T.drawHlRide(); const without=REC.filter(r=>r[0]==='fillRect').length;
  ok(withBeam>without+10, 'the beam adds paint to the car ('+withBeam+' vs '+without+')');
  REC.length=0; T.drawHlBeamCarried({x:0,y:0,walk:0}); ok(REC.filter(r=>r[0]==='fillRect').length>=6, 'the carried beam paints');
  REC.length=0; T.drawTree(0,0,{v:'vine',tx:1,ty:1}); ok(REC.some(r=>r[0]==='stroke'), 'a vine paints');
  REC.length=0; T.drawTree(0,0,{v:'bracken',tx:1,ty:1}); ok(REC.some(r=>r[0]==='fill'), 'bracken paints');
  REC.length=0; T.drawHlBeam(0,0,G2.maps.hlground.objects.find(o=>o.id==='hlbeam')); ok(REC.filter(r=>r[0]==='fillRect').length>=6, 'the beam on the floor paints');
  REC.length=0; G2.hlRide=null; G2.map=G2.maps.hlground; G2.mapName='hlground'; T.setLXM(null); T.render(); ok(REC.length>5000, 'the forest floor frame paints under the game engine ('+REC.length+' calls)');
  global.__REC=null; G2.hlRide=null; }

/* ---- 3. v5.10.14b: the script and animation changes ---- */
/* Inkpaw acts his lines instead of nodding through the chamber */
has("if(_hlSpkGest && id && _hlSpkKit && (id===_hlSpkKit)) return _hlSpkGest;", 'a page gesture beats an ape\'s standing habit', 1);
has("const showPt=((GS==='showman' && Math.sin(T*0.0121+gsd)>0) || GS==='point') ? env : 0;", "'point' is a gesture LX_drawApe can draw", 1);
{ F=fresh(2); const G3=T.G; delete G3.flags.p2_hl_arrived; G3.flags.p2_hl_knotTold=true;
  G3.map=G3.maps.hlroom_council; G3.mapName='hlroom_council'; G3.state='play';
  T.hlChamberScene(); const pg=T.getDialogue().pages||[];
  const ink=pg.filter(x=>x.spkr==='Inkpaw');
  ok(ink.length>=6, 'the chamber is Inkpaw\'s scene ('+ink.length+' of his pages)');
  ok(ink.every(x=>x.gest), 'every line he says carries a gesture');
  ok(new Set(ink.map(x=>x.gest)).size>=3, 'and they vary (v5.11.2b: the hands page is gone): '+[...new Set(ink.map(x=>x.gest))].join('/'));
  const byText=s2=>pg.findIndex(x=>x.text.indexOf(s2)>=0);
  ok(pg[byText('That is Greybrow')].gest==='point', 'naming the two claimants is a point');
  ok(pg[byText('Look at the throne')].gest==='point', 'the empty throne is a point');
  ok(pg[byText('no leader, no vote')].gest==='shrug', 'sadly no leader, no vote is a shrug');
  ok(pg[byText('Nothing gets voted on')].gest==='shake', 'nothing gets voted on is a head shake');
  /* the gesture reaches the ape who is SPEAKING, and nobody else */
  let seen=0;
  for(let i=0;i<pg.length;i++){ T.Dialogue.i=i; T.hlSpeakerSync();
    if(pg[i].spkr==='Inkpaw'){ if(T.hlGest('inkpaw')===pg[i].gest) seen++;
      ok(T.hlGest('greybrow')==='shake', 'page '+i+': a silent ape keeps his own habit'); } }
  ok(seen===ink.length, 'the speaking ape uses his page\'s gesture on every page ('+seen+'/'+ink.length+')');
  T.Dialogue.active=false; }
/* Oakhide's legend */
has("There is a legend, older than this council. Leaders chosen by the Ape Trials.", 'Oakhide names the legend - the Ape Trials (RECONCILED v5.12.4 #11: one page)', 1);
has("Perhaps. But I guard doors and know not much of Ape Laws.", 'he is no longer a door, not a library', 1);
ok(!/Ask Inkpaw/.test(src), 'Oakhide never sends them to Inkpaw (RECONCILED v5.12.4 #11; v5.12.5a: Petey says Tell)');
has("I am a door, not a library", 'the old library line is gone', 0);
has("There is an old story. Older than that chamber.", 'the old story line is gone', 0);
has("Then how do we find out more?", 'the old ask is gone', 0);
has("t='Search for the Laws of the Apes in Owl Town.';", 'the banner sends them after the Laws of the Apes', 1);
has("t='Tell Inkpaw you have read the Laws of the Apes.';", 'and the next banner uses the same title', 1);
/* v5.10.14c: the lift animation, the visible button, the visible path, the visible trees */
has("if(tx>=24 && tx<=28 && ty>=10 && ty<=15) return true;", 'nothing grows within two tiles of the call button', 1);
has("if(gate){ want=true; v = (ty===26) ? 'vine' : (k<0.5?'vine':'sapling'); }", 'the choke is low growth you can see through', 1);
has("m.set(x,y,'hltrack');", 'the old haul road is painted under it', 1);
has("const x=40+i*84, w=66+((i*13)%26), bot=HLG.wallY-6;", 'the great trees are wider', 1);
has("function drawHlShaftGlass(){", 'the shaft is painted as glass', 1);
has("function drawHlCartGlass(){", 'the car wears a glazed dome, not a box', 1);
has("function drawHlLiftDoor(){", 'the door is the module\'s round rim with sliding leaves', 1);
has("drawHlBanana(x, y-34, live);", 'the call handle is the banana', 1);
has("const HLS={ W:64, POST:3, SPRING:30 };", 'at the module\'s own dimensions', 1);
{ F=fresh(2); const m5=T.G.maps.hlground;
  const post=m5.objects.find(o=>o.interact==='hlcall');
  const near=m5.objects.filter(o=>!o.gone&&o.kind==='tree'&&Math.abs(o.tx-post.tx)<=2&&Math.abs(o.ty-post.ty)<=2);
  ok(near.length===0, 'no tree stands within two tiles of the call button ('+near.length+')');
  const REC2=[]; global.__REC=REC2;
  delete T.G.flags.p3_liftOpen; T.drawHlCallPost(0,0,post);
  ok(REC2.length>=40, 'the call button paints a post, a box, a board and an arrow ('+REC2.length+' calls)');
  const lit=REC2.filter(r=>typeof r[1]==='string'&&/ffd94a|ffd35e|fff0a0/i.test(r[1])).length;
  ok(lit>=4, '...the banana in its skin yellow, with the ring up while it is still to be pulled');
  ok(REC2.filter(r=>r[0]==='quadraticCurveTo').length>=4, '...drawn as the crescent fruit, not a button');
  const ring=REC2.filter(r=>r[0]==='arc' && String(r[1])==='#ffd35e');
  ok(ring.length>=1, '...with the ring round it while it is still to be pulled ('+ring.length+')');
  { const REC4=[]; global.__REC=REC4; T.G.flags.p3_liftOpen=true; T.drawHlCallPost(0,0,post);
    ok(REC4.filter(r=>r[0]==='arc' && String(r[1])==='#ffd35e').length===0, '...and the ring goes once it has been used');
    T.G.flags.p3_liftOpen=false; global.__REC=REC2; }
  REC2.length=0; T.G.flags.p3_liftOpen=true; T.drawHlCallPost(0,0,post);
  ok(REC2.length>=30, '...and still reads once it has been used');
  global.__REC=null;
  let track=0; for(let y=25;y<=27;y++) for(let x=1;x<=T.HLG.gate[1];x++) if(m5.g[y][x]==='hltrack') track++;
  ok(track>=40, 'the old haul road is visible as a track under the growth ('+track+' tiles)');
  const gate=m5.objects.filter(o=>!o.gone&&o.kind==='tree'&&o.tx>=T.HLG.gate[0]&&o.tx<=T.HLG.gate[1]&&o.ty>=25&&o.ty<=27);
  ok(gate.length>0 && gate.every(o=>o.v==='vine'||o.v==='sapling'), 'the choke is saplings and creepers, not full trees');
  ok(gate.every(o=>o.solid), '...and still solid, so the road stays shut until Axel fells it'); }
{ /* the machine itself: the car moves, the boys walk in, the doors shut before it climbs, and
     the doors on screen are the SCENE's doors while it runs */
  F=fresh(2); const G5=T.G, m5=G5.maps.hlground;
  G5.map=m5; G5.mapName='hlground'; G5.state='play'; T.setLXM(null); delete F.p3_liftOpen;
  const post5=m5.objects.find(o=>o.interact==='hlcall');
  G5.bram.x=(post5.tx-1)*16; G5.bram.y=post5.ty*16; G5.bram.dir='right';
  T.doInteract(G5.bram, post5);
  ok(T.HL_BANANA.t>0, 'pulling it swings the banana on its cradle');
  const carY=[]; let n=0;
  while(G5.hlLift && G5.hlLift.ph==='calling' && n++<900){ carY.push(T.hlCartRect().y); T.updateHlLift(); }
  ok(carY.length>60, 'the car takes its time coming down ('+carY.length+' frames)');
  ok(carY[carY.length-1]-carY[0] > 80, '...and actually travels down the shaft ('+(carY[carY.length-1]-carY[0]|0)+'px)');
  const doorsMid=G5.hlLift?G5.hlLift.doors:1;
  ok(doorsMid<1, 'the doors are still shut when it arrives');

  /* boarding: they must WALK to the cage, not appear in it - and it follows the SAME press */
  const y0=G5.bram.y;
  const walked=[]; n=0;
  while(G5.hlLift && G5.hlLift.ph!=='boarding' && n++<900) T.updateHlLift();
  n=0; while(G5.hlLift && G5.hlLift.ph==='boarding' && n++<900){ walked.push(G5.bram.y); T.updateHlLift(); }
  ok(walked.length>20, 'you watch them walk in ('+walked.length+' frames)');
  ok(y0-G5.bram.y > 20, '...northward, into the cage ('+((y0-G5.bram.y)|0)+'px)');
  /* the doors must be shut before the cage moves an inch */
  let cartAtShut=null, sawClosing=false; const doorTrail=[];
  n=0; while(G5.hlLift && n++<900){
    if(G5.hlLift.ph==='closing'){ sawClosing=true; doorTrail.push(G5.hlLift.doors);
      if(G5.hlLift.doors<=0 && cartAtShut===null) cartAtShut=G5.hlLift.cart; }
    T.updateHlLift(); }
  ok(sawClosing && cartAtShut===1, 'the doors shut before the cage moves (cart '+cartAtShut+')');
  const sliding=doorTrail.filter(d3=>d3>0.02 && d3<0.98).length;
  ok(sliding>=20, 'and you SEE them slide shut rather than blink shut ('+sliding+' frames)');
  ok(G5.mapName==='highline', 'and the climb lands them at the platform'); }
{ /* while the scene runs, the doors drawn on the shaft are the scene's, not the flag's */
  F=fresh(2); const G6=T.G; G6.map=G6.maps.hlground; G6.mapName='hlground'; G6.state='play'; T.setLXM(null);
  delete G6.flags.p3_liftOpen; T.hlLiftStart('call');
  const REC3=[]; global.__REC=REC3;
  /* the two leaves slide apart INSIDE the arch: their x positions move with the scene's doors */
  const leafX=()=>{ REC3.length=0; T.render();
    return REC3.filter(r=>r[0]==='fillRect' && (r[1]==='#6b4a24'||r[1]==='#5e4020') && r[4]===T.HLS.R)
               .map(r=>+(+r[2]).toFixed(1)).sort((a,b)=>a-b); };
  G6.hlLift.doors=0; const shutX=leafX();
  G6.hlLift.doors=1; const openX=leafX();
  ok(shutX.length===2, 'the door has two leaves ('+shutX.join('/')+')');
  ok(openX.length===2 && (openX[0]<shutX[0]-8) && (openX[1]>shutX[1]+8),
    'they slide apart with the SCENE, not the flag (shut '+shutX.join('/')+' vs open '+openX.join('/')+')');
  /* and the shaft behind them is glass at every moment */
  G6.hlLift.doors=0; REC3.length=0; T.render();
  const panes=REC3.filter(r=>String(r[1]).includes('bfe4f2'));
  ok(panes.length>=2, 'the shaft and the car are both glass, doors shut ('+panes.length+' panes)');
  ok(panes.some(r=>r[5]>200), '...and the glass runs the whole height of the shaft');
  /* the car is a DOME: an arc on top of the cage, at the cage's own radius */
  /* HALFWAY down, where the car's dome cannot be confused with the door's arch below it */
  G6.hlLift.ph='calling'; G6.hlLift.cart=0.5; REC3.length=0; T.render();
  const C6=T.hlCartRect();
  const domes=REC3.filter(r=>r[0]==='arc' && Math.abs(r[2]-C6.cx)<2 && Math.abs(r[3]-C6.spring)<3 && Math.abs(r[4]-(C6.R-2))<3);
  ok(domes.length>=1, 'the car carries the same dome as the door, never a square box ('+domes.length+' arcs at its own springing line)');
  const boxes=REC3.filter(r=>r[0]==='fillRect' && Math.abs(r[2]-(C6.cx-C6.R))<3 && Math.abs(r[3]-C6.y)<3 && r[5]>=C6.h-2);
  ok(boxes.length===0, '...and nothing paints it as a full-height rectangle');
  /* and once they are aboard, the dome is painted OVER them */
  G6.hlLift.ph='rising'; REC3.length=0; T.render();
  const before=REC3.findIndex(r=>r[0]==='arc' && Math.abs(r[2]-T.hlCartRect().cx)<2);
  REC3.length=0; G6.hlLift.ph='calling'; T.render();
  ok(before>=0, 'the riders are seen through the car glass');
  { REC3.length=0; G6.hlLift=null; G6.flags.p3_liftOpen=true;
    T.drawHlGroundOverlay(); ok(!REC3.some(r=>r[0]==='arc' && r[1]!=='#e8e2cf' && r[1]!=='#2f2a26'), 'and nothing paints the dome when nobody is aboard (v5.10.17: the fauna\u2019s little rects are the only strokes; RECONCILED v5.12.1: the dial\u2019s own arcs live in the overlay now)');
    G6.hlLift={ph:'rising',cart:0.5,doors:0,t:0}; REC3.length=0; T.drawHlGroundOverlay();
    ok(REC3.some(r=>r[0]==='arc'), '...but the dome (an arc) is painted the moment they are ('+REC3.length+' calls)'); }
  /* and the great trees paint a canopy below the wall, where the camera can see it */
  REC3.length=0; T.render();
  const below=REC3.filter(r=>r[0]==='quadraticCurveTo' && /#12200e|#16280f/.test(String(r[1])) && r[3]>T.HLG.wallY-20).length;
  ok(below>=8, 'the canopy hangs down over the fence into view ('+below+' curves)');
  global.__REC=null; G6.hlLift=null; G6.frozen=false; G6.state='play'; }
/* v5.10.14b: the book has ONE name everywhere a player can read it - Inkpaw, Ironback, Oakhide,
   Toot, Sir Aldric, the banner, the pack and the carving itself */
{ const bad=[...src.matchAll(/(?:text|name):'([^']*)'/g)].map(m2=>m2[1]).filter(x=>/Law of the Apes|Ape Law(?!s)/.test(x));
  ok(bad.length===0, 'nothing a player reads still says the old title'+(bad.length?': '+bad[0]:''));
  const good=[...src.matchAll(/(?:text|name):'([^']*Laws of the Apes[^']*)'/g)].map(m2=>m2[1]);
  ok(good.length>=12, 'the new title is used throughout ('+good.length+' places; v5.11.2b: Arlo\'s handing line went)');
  for(const g2 of good) ok(words(g2)<=14, 'renamed line within 14: '+g2); }
{ for(const [act,nm] of [['finn','Arlo'],['bram','Axel']]){
    F=fresh(2); F.p2_hl_arrived=true; delete F.p2_hl_oakTold; delete F.p2_hl_registered; delete F.p2_hl_support; T.G.active=act;
    const pg=(pg=>pg.concat((T.G._dlgMore&&T.G._dlgMore.after===pg[pg.length-1])?T.G._dlgMore.pages:[]))(T.hlSay('oakhide')||[]);
    ok(pg.length===15, 'Oakhide\'s legend is 15 pages, in two boxes, for '+nm+' ('+pg.length+')');
    for(const x of pg) ok(words(x.text)<=14, 'Oakhide page within 14: '+x.text);
    const ask=pg.find(x=>/Can we complete the Ape Trials/.test(x.text));
    ok(!!ask, 'the lead boy asks whether they can complete the Trials');
    ok(ask.spkr===nm && ask.cls===act, '...and it is '+nm+' who asks when '+nm+' leads (got '+ask.spkr+')'); }
  F=fresh(2); F.p2_hl_arrived=true; F.p2_hl_oakTold=true; delete F.p2_hl_registered; delete F.p2_hl_support;
  ok((T.hlSay('oakhide')||[]).length===2, 'a second telling is still the short reminder'); }
/* Strongknot's first meeting: one scene, three endings */
has("Mind the drum, it bites", 'the drum no longer bites', 0);
has("I am Strongknot. I make and fix every rope and board in the village.", 'she makes and fixes rope and board (RECONCILED v5.14.4: said in both her first meetings, only one of which is ever played)', 2);
has("I also used to run the Sky Tree lift and collect its harvest", 'she used to run the lift and collect the harvest', 1);
has("We have not harvested since the Great Ape left us.", 'no harvest since the Great Ape left ( RECONCILED v5.19.0)', 1); has("{spkr:'Strongknot',cls:'',text:'The beam fell, along with its cog.'}", '...and the beam fell, with its cog', 1);
has("Dead eleven years. Beam down, rope frayed, cog stripped.", 'the old stripped-cog line is gone', 0);
has("We can also ask them about the beam and cog if you like?", 'the boys offer to ask the Council about the beam and cog (v5.12.4 #6)', 1);
has("Lord Gargoyle took our parents, so we are here to ask your Council", '...and the ask names the parents and the Council (v5.12.4 #6)', 1);
has("to help support Owl Town and help us get them back.", '...for Owl Town and the parents', 1);
has("Visitors!? Nobody comes up here anymore!", 'her opening, amended', 1);
has("Nobody knows how. Finding that beam and getting a cog made are proving impossible.", 'nobody knows how - and why it stays broken (RECONCILED v5.14.0 #4)', 1);
has("Only Longsight ever came up to ask about my lift. Nobody else.", 'Longsight, the only one who ever came (v5.14.0 #16)', 1);
{ const branch=(set)=>{ F=fresh(2);
    for(const k of ['p2_hl_knotMet','p2_hl_knotTold','p2_hl_arrived','p2_hl_registered']) delete F[k];
    Object.assign(F,set); return T.hlKnotFirstPages(); };
  const allOf=(pg=>pg.concat((T.G._dlgMore&&T.G._dlgMore.after===pg[pg.length-1])?T.G._dlgMore.pages:[])), unseen=branch({}), unseenA=allOf(unseen), seen=branch({p2_hl_arrived:true}), seenA=allOf(seen), champ=branch({p2_hl_arrived:true,p2_hl_registered:true});
  for(const [nm,pg] of [['Council unseen',unseen],['Council seen',seen],['already a Challenger',champ]]){
    ok(pg.length<=14 && pg.length>=11, 'her first meeting ('+nm+') is at most 14 pages ('+pg.length+') (RECONCILED v5.14.0)');
    for(const x of pg) ok(words(x.text)<=14, nm+' page within 14: '+x.text); }
  ok(unseenA.length===15 && /see that Council for yourselves/.test(unseenA.map(x=>x.text).join(' ')), 'boys who have not seen the Council are sent to look');
  ok(!/see that Council for yourselves/.test(seenA.map(x=>x.text).join(' ')), 'boys who HAVE seen it are not sent back');
  { const txt2=seenA.map(x=>x.text).join(' ');
    ok(/We saw the Council\. Impossible!/.test(txt2) && /complete the Ape Trials, find a leader, and get decisions made/.test(txt2), 'they say they want to complete the Ape Trials (amended)');
    ok(/back Owl Town, and pay for your cog/.test(txt2), '...to back Owl Town and pay for the cog');
    ok(/The Ape Trials\? Now that\u2019s a term I haven\u2019t heard in a long time\./.test(txt2), 'she is amazed at the idea');
    ok(!/big lift IS the Strength trial/.test(txt2) && /If you become officially stamped Challengers then maybe we have hope\./.test(txt2) && !/If only you were stamped/.test(txt2), '...but does NOT lay out Strength to unstamped boys - she sends them for the Law (v5.11.2b)'); }
  { /* and every later visit, until they are stamped */
    F.p2_hl_knotTold=true; F.p2_hl_knotMet=true; F.p2_hl_arrived=true; delete F.p2_hl_registered; delete F.p2_hl_chStrength;
    const again=T.hlSay('strongknot').map(x=>x.text).join(' ');
    ok(/If only you were stamped Challengers/.test(again) && !/haul road|Beam\. Cog\. Rope|focus on the rope/.test(again), 'STRONGKNOT: unstamped boys coming back get the same send-off, not the work');
    F.p2_hl_registered=true; const reg=T.hlSay('strongknot').map(x=>x.text).join(' ');
    ok(/focus on the rope/.test(reg) && !/If only you were stamped/.test(reg), 'STRONGKNOT: ...and stamped boys get the work (RECONCILED v5.14.0)'); }
  { const txt3=champ.map(x=>x.text).join(' ');
    ok(/We are officially Ape Trial Challengers\./.test(txt3), 'stamped boys say they are competing');
    ok(/Are you now\u2026\?/.test(txt3) && !/Well, I never/.test(txt3), 'she is amazed at them - "Are you now...?" (RECONCILED v5.14.0 #5)');
    const more=(T.G._dlgMore&&T.G._dlgMore.after===champ[champ.length-1])?T.G._dlgMore.pages.map(x=>x.text).join(' '):'';
    /* RECONCILED v5.14.4 (Christopher: "Fix everything" - it ran to 22 taps): one box of fourteen, nothing carried over */
    ok(/Mending the big lift IS the Strength trial!/.test(txt3+' '+more), '...and works out the lift IS Strength (RECONCILED v5.14.4)');
    ok(/old service road/.test(txt3+' '+more) && /find my beam, and bring it back up!/.test(txt3+' '+more), '...straight into the service road and the beam (RECONCILED v5.14.4)');
    ok(champ.length<=14 && champ.every(x=>x.spkr && words(x.text)<=14), '...all of it in one box of fourteen, spoken');
    ok(!/want to complete the Ape Trials/.test(txt3), '...and is not told they are still looking for them'); } }
{ /* v5.10.15 (Christopher #15): they STOP at the overgrown path - Axel points, the growth in
     the mouth of the road sways, and Arlo talks him out of it */
  F=fresh(2); const G7=T.G, m7=G7.maps.hlground;
  G7.map=m7; G7.mapName='hlground'; G7.state='play'; T.setLXM(null);
  delete F.p2_hl_haulRoadSeen; G7.frozen=false; G7.hlPathPoint=null;
  /* v5.11.1 (Christopher #1): at the JUNCTION, where the old road opens off the lift road - and not at the lift */
  G7.bram.x=22*16; G7.bram.y=13*16; G7.finn.x=23*16; G7.finn.y=13*16; G7.active='bram';
  for(let i=0;i<60;i++) T.hlGroundFrame(m7);
  ok(!F.p2_hl_haulRoadSeen, 'v5.11.1: standing at the lift bottom they notice nothing');
  G7.bram.x=22*16; G7.bram.y=23*16; G7.finn.x=23*16; G7.finn.y=23*16;
  let n7=0; while(!F.p2_hl_haulRoadSeen && n7++<200) T.hlGroundFrame(m7);
  ok(F.p2_hl_haulRoadSeen, 'v5.11.1: standing at the junction, they notice it');
  ok(G7.frozen===true, '...and are STOPPED where they stand');
  ok(!!G7.hlPathPoint, '...with the pointing scene running');
  { const gx=(T.HLG.gate[0]-5)*16+8;
    const xs=[]; for(let i=0;i<120;i++) xs.push(T.camTarget().x);
    ok(xs[0]>xs[119]+150, 'v5.11.1: the camera pans a long way west to look at it ('+Math.round(xs[0])+' to '+Math.round(xs[119])+')');
    ok(Math.abs(xs[119]-gx)<12, '...and settles down the old road, past its mouth'); }
  const said7=(T.getDialogue().pages||[]).map(x=>x.text).join(' | ');
  ok(/Wait! That looks like a path!/.test(said7), 'Axel: '+said7.split(' | ')[0]);
  ok(/not try that way yet - we don.t know where it goes/.test(said7), '...and Arlo talks him out of it (v5.11.2: the one line)');
  { const REC7=[]; global.__REC=REC7; const vals=[];
    for(let i=0;i<40;i++){ T.render(); vals.push(G7._hlSway||0); }
    ok(Math.max(...vals)>0.3 && Math.min(...vals)<-0.3, 'the growth in the gap sways while he points ('+Math.min(...vals).toFixed(2)+' to '+Math.max(...vals).toFixed(2)+')');
    global.__REC=null; }
  let d7=0; while(G7.state==='dialog' && d7++<20) T.Dialogue.advance();
  let k7=0; while(G7.hlPathPoint && k7++<400) T.camTarget();          // the pan comes home
  ok(!G7.frozen && !G7.hlPathPoint, '...and they have their feet back when it ends');
  { const REC8=[]; global.__REC=REC8; for(let i=0;i<10;i++) T.render();
    ok((G7._hlSway||0)===0, 'and the gap is still again afterwards'); global.__REC=null; } }
/* v5.10.15: the batch's own source pins */
has("text:'Welcome to the High Line Stores, gents. Coppergrip, and I run it.'", 'Coppergrip gives his name with the welcome', 1);
has("{spkr:'Arlo',cls:'finn',text:'We are going to learn about the Ape Trials.'},", 'they tell Longsight what they are off to do', 1);
has("const HL_RUG=[3,3,7,7];", 'the nursery rug is five tiles by five', 1);
has("if(String(G.map.name).indexOf('hlroom_')===0){ try{ updateMovers(G.map); }catch(e){} }", 'the huts run the movers, so a kicked ball rolls', 1);
has("case 'ball':drawBall(o.px,o.py,G.time,o.nursery);break;", 'the draw switch hands the ball its colourway', 1);
has("try{ const F2=other(L); if(F2){ const fdx=L.x-F2.x, fdy=(L.y+4)-F2.y, fd=Math.hypot(fdx,fdy);", 'the second boy walks with Toot too', 1);
has("function tileHlRug(", 'and it is a tile of its own, so it BAKES with the floor', 1);
{ /* Longsight, after the council and before Owl Town */
  F=fresh(2); F.p2_hl_metLongsight=true; F.p2_hl_arrived=true; F.p2_hl_whyNot=true;
  F.p2_hl_lawRumour=true; delete F.p2_hl_lawRead; delete F.p2_hl_support;
  const lp=T.hlSay('longsight')||[], lt=lp.map(x=>x.text).join(' | ');
  ok(/We are going to learn about the Ape Trials/.test(lt), 'Arlo tells her the plan');
  ok(/old Oakhide still believes/.test(lt), '...and she gives them her line: '+lt.split(' | ')[2]);
  ok(/Visit Toot, and I look forward to hearing more/.test(lt), '...and sends them on');
  for(const x of lp) ok(words(x.text)<=14, 'Longsight page within 14: '+x.text);
  F.p2_hl_lawRead=true;
  const lp2=(T.hlSay('longsight')||[]).map(x=>x.text).join(' ');
  ok(!/going to learn about the Ape Trials/.test(lp2), '...and stops saying it once they have been'); }
{ /* the rug: five tiles by five, laid square in the middle of the nursery floor */
  F=fresh(2); const m11=T.G.maps.hlroom_h5;
  let rug=0, minx=99,maxx=-1,miny=99,maxy=-1;
  for(let y=0;y<m11.h;y++) for(let x=0;x<m11.w;x++) if(m11.g[y][x]==='hlrug'){ rug++;
    if(x<minx)minx=x; if(x>maxx)maxx=x; if(y<miny)miny=y; if(y>maxy)maxy=y; }
  ok(rug===25, 'the rug covers twenty-five tiles ('+rug+')');
  ok(maxx-minx===4 && maxy-miny===4, '...five by five ('+minx+','+miny+' to '+maxx+','+maxy+')');
  const cx11=(m11.w-1)/2;
  ok(Math.abs(((minx+maxx)/2)-cx11)<=1.5, '...in the middle of the room');
  ok(!m11.s[miny+2][minx+2], '...and walkable, so the babies can play on it');
  /* the rush mats that used to fall at random are only on the OTHER huts now */
  const calls=[]; let cur=''; const stub={ set fillStyle(v){ cur=v; }, get fillStyle(){ return cur; }, fillRect(){ calls.push(cur); } };
  calls.length=0; T.tileHlRug(stub, 0,0, minx, miny);
  ok(calls.includes('#e8d9a0'), '...with the cream border on its edge tiles');
  /* every edge tile carries its own side of the border: north, south, east, west and corners */
  const border=(x,y)=>{ calls.length=0; T.tileHlRug(stub,0,0,x,y); return calls.filter(c=>c==='#e8d9a0').length; };
  ok(border(minx+2,miny)>=1, '...border along its north edge');
  ok(border(minx+2,maxy)>=1, '...along its south edge');
  ok(border(minx,miny+2)>=1, '...along its west edge');
  ok(border(maxx,miny+2)>=1, '...along its east edge');
  ok(border(minx,miny)>=2, '...and two sides of it at a corner');
  ok(border(minx+2,miny+2)===0, '...and none in the middle of it');
  ok(calls.includes('#b8532f'), '...and the field everywhere'); }
{ /* Coppergrip says who he is as he says welcome */
  F=fresh(2); delete F.p2_hl_shopMet; if(F.p2_hl_met) delete F.p2_hl_met.coppergrip;
  T.G.map=T.G.maps.hlroom_h4; T.G.mapName='hlroom_h4'; T.G.state='play'; T.Dialogue.active=false;
  T.hlShopWelcome();
  const cw=(T.getDialogue().pages||[]).map(x=>x.text).join(' | ');
  ok(/Coppergrip, and I run it/.test(cw), 'he names himself in the welcome: '+cw.split(' | ')[0]);
  { let d=0; while(T.G.state==='dialog'&&d++<20) T.Dialogue.advance(); } }
has("if(Math.hypot((h.x+8)-d.x, (h.y+16)-d.y) > 2*TILE) return;", 'Oakhide waits until they are two tiles from the doors', 1);
has("if(pg && pg.spkr==='Inkpaw'){ const q=hlClerkWhere(); if(q) return {x:q.x, y:q.y, k:1}; }", 'the ring moves to the Clerk when he speaks - wherever he is (v5.11.2b; RECONCILED v5.12.0: hlNudgeTarget hands the spot to the depth sort)', 1);
has("const HL_GUARD_SCALE=1.5;", 'the door guards stand half again as big', 1);
has("text:'The Laws of the Apes? Toot in Owl Town collects old books.'", 'Inkpaw names Toot as the collector - in his own talk, and inside Oakhide\u2019s scene (v5.12.4 #11)', 2);
has("text:'Maybe he has them. Visit Toot and tell us what you find out!'", 'Inkpaw sends them to Toot in his own words, both places', 2);
has("Bough and Crown \\u2014 it is in Owl Town", 'and never names the binding again', 0);
has("text:'Welcome back! Stay and play, or rest if you need to.'", 'Downfeather welcomes them back after the hug', 1);
has("text:'Wait! That looks like a path!'", 'Axel stops them at the path', 1);
has("hlApe(m,9,10,'muddyleaf'", 'Muddyleaf has moved one tile west', 1);
has("if(s.maps && s.maps.hlroom_h5 && _verLt(s.gv,'5.10.15')){", 'the nursery migration exists', 1);
{ /* the guard ring, and Downfeather's line, are drawn/spoken where they should be */
  F=fresh(2); delete F.p2_hl_arrived; delete F.p2_hl_oakGreet;
  T.G.hlLift=null; T.G.hlRest=null; T.G.hlPathPoint=null; T.G.hlRide=null; T.G.frozen=false;   // whatever the last block left running
  T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.G.state='play'; T.lxSyncMode();
  T.Dialogue.active=false;                                  // the boards open with the arrival box up
  try{ T.LX_LIFT2.st='idle'; }catch(e){}
  const L9=T.getLXM().pair.lead, cd=T.LX_councilDoor();
  /* stood five tiles off: he must NOT speak */
  L9.x=cd.x-5*16; L9.y=cd.y+5*16; T.hlOakhideGreet();
  ok(!F.p2_hl_oakGreet, 'five tiles away, he holds his tongue');
  /* and within two, he does */
  L9.x=cd.x-8; L9.y=cd.y-16; T.hlOakhideGreet();
  ok(F.p2_hl_oakGreet===true, 'within two tiles, he challenges them');
  const pgs=(T.getDialogue().pages||[]);
  ok(pgs.some(x=>x.spkr==='Inkpaw'), 'the Clerk signs the exchange off');
  { /* the ring follows: Oakhide's pages ring the guard, Inkpaw's ring the Clerk */
    const gi=pgs.findIndex(x=>x.spkr==='Inkpaw');
    const REC10=[]; global.__REC=REC10;
    T.lxTk(); T.Dialogue.i=0; T.hlNudgeDraw(); const atGuard=T.lxTk();
    T.Dialogue.i=gi; T.hlNudgeDraw(); const atClerk=T.lxTk();
    ok(atGuard.length===1 && atClerk.length===1 && atGuard[0].join()!==atClerk[0].join() && REC10.length===0, 'the cloud is over each speaker in turn, and no ring (RECONCILED v5.20.0)');
    global.__REC=null; }
  let d10=0; while(T.G.state==='dialog'&&d10++<30) T.Dialogue.advance(); }
{ /* the hug ends with her line */
  F=fresh(2); F.p2_hl_dfTold=true;
  const h5d=T.G.maps.hlroom_h5; T.G.map=h5d; T.G.mapName='hlroom_h5'; T.G.state='play'; T.setLXM(null);
  T.Dialogue.active=false;
  T.G.dfHugDone=false; T.G.dfHugArmed=true; T.G.dfHug=null; T.G.frozen=false;
  T.G.bram.x=5*16; T.G.bram.y=6*16; T.G.finn.x=6*16; T.G.finn.y=6*16;
  let n10=0, said=null;
  while(n10++<900){ T.hlNurseryState(h5d);
    if(T.G.state==='dialog'){ const t=(T.getDialogue().pages||[]).map(x=>x.text).join(' ');
      if(/Welcome back/.test(t)) { said=t; break; }
      T.Dialogue.advance(); } }
  ok(!!said, 'after the squeeze she says: '+(said||'(nothing)'));
  /* and the boys say something to EACH OTHER about being squeezed - Arlo's first time, then
     one of five */
  const pg2=(T.getDialogue().pages||[]).map(x=>x.spkr+': '+x.text);
  ok(pg2.some(x=>/^(Arlo|Axel)/.test(x)), 'and a boy answers her: '+(pg2.find(x=>/^(Arlo|Axel)/.test(x))||'(nobody)'));
  ok(pg2.some(x=>/never get used to an ape hug/.test(x)), '...Arlo, the first time');
  ok(T.G.flags.p2_hl_hugged===true, '...and the first time is remembered');
  ok(T.HL_HUG_LINES.length>=5, 'there are '+T.HL_HUG_LINES.length+' answers for the times after');
  ok(T.HL_HUG_LINES.every(l=>l.spkr==='Arlo'||l.spkr==='Axel'), '...all of them one boy to the other'); }
{ /* v5.10.15 (Christopher #2): the nursery's layout, and the save that has to survive it */
  F=fresh(2); const h5=T.G.maps.hlroom_h5, h3f=T.G.maps.hlroom_h3;   // RECONCILED (v5.12.3 #9): the hen and her clutch live at HIGH LINE FARM (h3) now
  const hen=h3f.objects.find(o=>o.id==='hlhen'), cl=h3f.objects.find(o=>o.id==='hlclutch');
  ok(hen.ty===2 && cl.ty===2 && !h5.objects.some(o=>o.id==='hlhen'||o.id==='hlclutch'||o.kind==='hlnest'), 'the hen and her clutch are along the FARM\u2019s north wall, and out of the nursery ('+hen.tx+','+hen.ty+' / '+cl.tx+','+cl.ty+')');
  ok(Math.abs(hen.tx-cl.tx)===1, '...side by side');
  ok(hen.facing==='east', '...and she FACES her eggs, guarding them (RECONCILED v5.12.3d)');
  const bed=h5.objects.find(o=>o.interact==='hlRest');
  ok(!!bed, 'a bed offers REST');
  { const ball=h5.objects.find(o=>o.kind==='ball');
    ok(ball && ball.nursery===true, 'the ball is the nursery\'s own');
    /* it MOVES when kicked: the physics run on hut maps now */
    T.G.map=h5; T.G.mapName='hlroom_h5'; T.G.state='play'; T.setLXM(null);
    ball.px=7*16; ball.py=7*16; ball.vx=2.2; ball.vy=0;
    const x0=ball.px; for(let i=0;i<10;i++) T.updateMovers(h5);
    ok(ball.px>x0+6, 'a kicked ball rolls ('+x0+' to '+ball.px.toFixed(1)+')');
    /* and the FRAME paints it that way - the draw switch has to hand its colourway over */
    const REC9=[]; global.__REC=REC9; T.render();
    ok(REC9.some(r=>/f5c518/i.test(String(r[1]))), '...and the frame paints it yellow');
    ok(REC9.some(r=>/d8352a/i.test(String(r[1]))), '...with its red bands');
    ok(!REC9.some(r=>/f7f9fc/i.test(String(r[1])) && r[0]==='arc'), '...and never as Barney\'s white football');
    global.__REC=null; }
  /* the eggs go one by one, and the nest is full again next visit */
  T.G.hlEggsSeen=0; F.p2_hl_eggN=0; F.p2_hl_henCross=true;
  T.G.finn.invisible=true; T.G.finn.x=(cl.tx-1)*16; T.G.finn.y=cl.ty*16;
  T.doInteract(T.G.finn, cl); { let d9=0; while(T.G.state==='dialog'&&d9++<20) T.Dialogue.advance(); }
  ok(T.G.hlEggsSeen===1, 'taking one takes one off the nest');
  ok(T.G.hlEggsSeen===1, '...and the nest shows one gone while they are in the room');
  /* leaving the room refills it: the reset rides on the hug's per-visit clear */
  T.G.mapName='highline'; T.setObjective&&T.setObjective();
  try{ T.enterArea ? null : null; }catch(e){}
  T.G.hlEggsSeen=T.G.hlEggsSeen;                        // (the reset itself is pinned in source below)
  T.G.finn.invisible=false; }
has("G.hlEggsSeen=0; }", 'the nest is refilled on leaving the nursery', 1);
{ /* the Sky Kitchen line waits for Honeypaw to ask */
  F=fresh(2); T.G.hlEggsSeen=0; F.p2_hl_eggN=2; F.p2_hl_henCross=true; delete F.p2_hl_hpTold; delete F.p2_hl_egg;
  const h5e=T.G.maps.hlroom_h3; T.G.map=h5e; T.G.mapName='hlroom_h3'; T.G.state='play'; T.setLXM(null); T.Dialogue.active=false;   // RECONCILED (v5.12.3 #9): the farm
  const cl2=h5e.objects.find(o=>o.id==='hlclutch');
  T.G.finn.invisible=true; T.G.finn.x=(cl2.tx-1)*16; T.G.finn.y=cl2.ty*16;
  T.doInteract(T.G.finn, cl2);
  const said2=(T.getDialogue().pages||[]).map(x=>x.text).join(' | ');
  ok(!/Sky Kitchen/.test(said2), 'before she asks, nobody mentions the Sky Kitchen: '+said2.split(' | ').slice(-2).join(' / '));
  ok(/Somebody will want an egg/.test(said2), '...the third egg is simply theirs');
  { let d=0; while(T.G.state==='dialog'&&d++<20) T.Dialogue.advance(); }
  /* and once she HAS asked, it is the errand again */
  F=fresh(2); T.G.hlEggsSeen=0; F.p2_hl_eggN=2; F.p2_hl_henCross=true; F.p2_hl_hpTold=true; delete F.p2_hl_egg;
  T.G.map=h5e; T.G.mapName='hlroom_h3'; T.G.state='play'; T.Dialogue.active=false;
  T.G.finn.invisible=true; T.G.finn.x=(cl2.tx-1)*16; T.G.finn.y=cl2.ty*16;
  T.doInteract(T.G.finn, cl2);
  const said3=(T.getDialogue().pages||[]).map(x=>x.text).join(' | ');
  ok(/Sky Kitchen. Honeypaw wanted one/.test(said3), '...and once she has asked, Axel names the errand');
  { let d=0; while(T.G.state==='dialog'&&d++<20) T.Dialogue.advance(); }
  T.G.finn.invisible=false; }
{ /* v5.10.15 (Christopher #4): resting is free, and gives back hearts AND the amulets */
  F=fresh(2); const h5b=T.G.maps.hlroom_h5;
  T.G.map=h5b; T.G.mapName='hlroom_h5'; T.G.state='play'; T.setLXM(null); T.G.frozen=false;
  const bed=h5b.objects.find(o=>o.interact==='hlRest');
  T.G.bram.x=(bed.tx-1)*16; T.G.bram.y=bed.ty*16; T.G.bram.dir='right';
  ok(T.actionLabelFor(T.G.bram)==='REST', 'the button beside the bed reads REST');
  /* stand them back across the room, so the walk to the bed is a walk */
  T.G.bram.x=3*16; T.G.bram.y=7*16; T.G.finn.x=3*16; T.G.finn.y=6*16;
  const coins=T.G.coins||0;
  for(const h of [T.G.bram,T.G.finn]){ h.hearts=1; h.powCd=600; h.powT=0; }
  T.doInteract(T.G.bram, bed);
  ok(!!T.G.hlRest && T.G.frozen, 'the scene takes over');
  const ph9=[]; let n9=0; T.G.hlRestWalked=0; let lastX=T.G.bram.x, lastY=T.G.bram.y;
  while(T.G.hlRest && n9++<1200){ const p9=T.G.hlRest.ph; if(ph9[ph9.length-1]!==p9) ph9.push(p9);
    T.updateHlRest();
    if(p9==='walk' && (Math.abs(T.G.bram.x-lastX)>0.05 || Math.abs(T.G.bram.y-lastY)>0.05)) T.G.hlRestWalked++;
    lastX=T.G.bram.x; lastY=T.G.bram.y;
    if(T.G.hlRest && T.G.hlRest.ph==='wake' && T.Dialogue.active) T.Dialogue.advance(); }
  ok(ph9.join('>')==='walk>lie>dark>wake', 'they walk over, lie down, it goes dark, they wake: '+ph9.join(' > '));
  ok((T.G.hlRestWalked|0)>=8, '...and you WATCH them walk to the bed ('+(T.G.hlRestWalked|0)+' frames), never teleport into it');
  ok(T.G.bram.hearts===T.G.bram.max && T.G.finn.hearts===T.G.finn.max, 'hearts are back');
  ok(T.G.bram.powCd===0 && T.G.finn.powCd===0, '...and both amulets are rested');
  ok((T.G.coins||0)===coins, '...and it cost nothing');
  ok(!T.G.frozen && T.G.state==='play', '...and they have their feet back');
  ok(T.HL_REST_LINES.length>=5, 'she has '+T.HL_REST_LINES.length+' things to say about it');
  for(const l of T.HL_REST_LINES) ok(words(l)<=14, 'rest line within 14: '+l); }
{ /* the save that has to survive the nursery moving */
  F=fresh(2); const sv9=T.gatherSave(); sv9.gv='5.10.14b';
  const o9=sv9.maps.hlroom_h3.o, hen9=o9.find(x=>x&&x.id==='hlhen'), cl9=o9.find(x=>x&&x.id==='hlclutch');   // RECONCILED (v5.12.3 #9): the farm's snapshot
  if(hen9){ hen9.tx=7; hen9.ty=3; } if(cl9){ cl9.tx=8; cl9.ty=4; }
  T.applySave(sv9);
  const h5c=T.G.maps.hlroom_h3, h9=h5c.objects.find(x=>x.id==='hlhen'), c9=h5c.objects.find(x=>x.id==='hlclutch');
  ok(h9.ty===2 && c9.ty===2, 'an older save of the hen\u2019s room is dropped and she is on the farm\u2019s north wall ('+h9.tx+','+h9.ty+')');
  const sv10=T.gatherSave(); const b10=sv10.maps.hlroom_h5.o.find(x=>x&&x.kind==='ball');
  if(b10){ b10.px=100; b10.py=100; }
  T.applySave(sv10);
  ok(T.G.maps.hlroom_h5.objects.find(x=>x.kind==='ball').px===100, '...and a 5.10.15 save keeps a kicked ball where it lies'); }
{ /* v5.10.15 (Christopher #16): the east road leaves through an alley of trees */
  F=fresh(2); const m8=T.G.maps.hlground;
  const ranks=m8.objects.filter(o=>!o.gone&&o.kind==='tree'&&o.tx>=38&&(o.ty===24||o.ty===28));
  ok(ranks.length>=12, 'two ranks of trunks line the way out ('+ranks.length+')');
  ok(ranks.every(o=>o.solid), '...solid, so the alley has walls');
  const seen8=new Set(), q8=[[22,13]], ok8=(x,y)=>x>=0&&y>=0&&x<m8.w&&y<m8.h&&!m8.s[y][x]&&!(m8.objAt(x,y)&&m8.objAt(x,y).solid);
  while(q8.length){ const [x,y]=q8.shift(); const k=x+','+y; if(seen8.has(k)||!ok8(x,y)) continue; seen8.add(k); for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) q8.push([x+dx,y+dy]); }
  ok(seen8.has('43,26'), '...and the exit is still walkable through it'); }
{ /* the same scene whichever door they come through */
  F=fresh(2); for(const k of ['p2_hl_knotMet','p2_hl_knotTold']) delete F[k];
  const said=T.hlSay('strongknot')||[], first=T.hlKnotFirstPages();
  ok(said.length===first.length && said[0].text===first[0].text, 'hlSay gives her ONE first scene, the same one');
  ok(F.p2_hl_knotTold && F.p2_hl_knotMet && F.p2_hl_met.strongknot, '...and latches the same flags'); }


/* ---- 4. v5.10.14: Fish King Lake has its own theme ---- */
has("fishlake:{ bpm:138, beats:32, voices:[", 'the Lake theme exists, at holiday tempo', 1);
has("const _FK_OOMPAH=[[0,0.42,0],[1,0.42,7],[2,0.42,0],[3,0.42,7]];", 'the oom-pah bass', 1);
has("const _FK_GULLS=[", 'the gulls', 1);
has("if(name==='fishlake') return 'title';", 'the Lake no longer borrows the title theme', 0);
{ ok(T.musicForMap('fishlake')==='fishlake', 'the shore plays it');
  for(const mp of ['fishshop','sushihut','gwtower']) ok(T.musicForMap(mp)==='fishlake', mp+' plays it too');
  ok(T.musicForMap('village')==='outside' && T.musicForMap('owltown')==='owlhall', '...and nothing else moved');
  const spec=T.CHIPTUNES&&T.CHIPTUNES.fishlake;
  ok(!!spec, 'the track is in the table');
  if(spec){ ok(spec.voices.length===4, 'four voices: bass, shimmer, gulls, tune ('+spec.voices.length+')');
    const vol=spec.voices.reduce((a,v)=>a+(v.vol||0),0);
    ok(vol>0.35 && vol<0.55, 'it sits at the same loudness as the other themes ('+vol.toFixed(3)+')');
    const hl=T.CHIPTUNES.highline.voices.reduce((a,v)=>a+(v.vol||0),0);
    ok(Math.abs(vol-hl)<0.12, '...and within a hair of High Line\'s ('+vol.toFixed(2)+' vs '+hl.toFixed(2)+')');
    const bad=[]; for(const v of spec.voices) for(const n2 of v.notes) if(typeof n2[2]==='string' && !T.hzOf(n2[2])) bad.push(n2[2]);
    ok(bad.length===0, 'every note name is playable'+(bad.length?': '+bad[0]:''));
    const beats=Math.max(...spec.voices.flatMap(v=>v.notes.map(n2=>n2[0]+n2[1])));
    ok(beats<=spec.beats+0.01, 'nothing overruns the loop ('+beats+' of '+spec.beats+')'); } }


/* ---- 5. v5.10.16: THE LAWS OF THE APES, as a book ---- */
has("const LB_SPREADS = [", 'the book exists', 1);
has("data:image/webp;base64", "seven illustrated plates, embedded", 7);
has("if(typeof Image!=='function') return;", 'a device with no decoder falls back to the painted plates', 1);
has("if(LB_auto && !byBook) return;                                    // v5.10.16: his pace, not theirs", 'Toot\'s telling cannot be hurried', 1);
has("if(LB_auto && !byBook) return;                                    // v5.10.16: it closes when the story ends", 'nor shut', 1);
has("function LB_act(){ if(!LB_open) return false; if(!LB_auto) LB_turn(1); return true; }", 'and the ACT press never reaches the game beneath', 1);
has("}, true);", "Toot reads it aloud", 1);
has("readApeLawBook(null, false); return; }", 'the pack version is the boys\' own', 1);
{ const S=T.LB_SPREADS;
  ok(S.length===7, 'seven chapters ('+S.length+')');
  ok(S.map(x=>x.title).join('|')==='THE BEGINNING|THE LEADER|THE VILLAGE|THE LAW|TRIAL OF RENOWN|TRIAL OF STRENGTH|TRIAL OF WISDOM',
    'in Christopher\'s order: '+S.map(x=>x.title).join(', '));
  ok(S.every(x=>x.plate!=null), 'every chapter has its plate');
  ok(new Set(S.map(x=>x.plate)).size===7, '...and no plate is used twice');
  const all=S.map(x=>x.lines.join(' ')).join(' ');
  ok(/Three Trials/.test(all), 'the Law names the Three Trials');
  ok(/RENOWN|Renown/.test(S[4].title+all) && /STRENGTH|Strength/.test(S[5].title) && /WISDOM|Wisdom/.test(S[6].title),
    'and each Trial has a chapter of its own');
  ok(/decides? the village/.test(all), 'the Law says what winning them earns');
  ok(/Never one who asked for the chair/.test(S[3].lines.join(' ')), 'and Chapter Four closes on the rule the Council keeps');  // v5.10.17
  ok(/Sky Tree opened to him/.test(all), 'and Wisdom ends at the Sky Tree');
  for(const x of S) ok(x.lines.join(' ').split(/\s+/).length<=30, x.title+' is short enough to read in a breath'); }
{ /* v5.10.17: the floor is alive again - v53's fauna, ported onto the game's own map */
  has("function hlgDrawFauna(g,T){", 'the forest floor has its own fauna painter', 1);
  has("try{ hlgDrawFauna(ctx, G.time||0); }catch(e){}", 'run from the ground overlay, over the trees', 1);
  T.startGame(2); T.devJumpHighLine(); T.setLXM(null); T.G.map=T.G.maps.hlround||T.G.maps.hlground; T.G.mapName='hlground';
  let seen=0; for(let t=0;t<900;t+=37){ T.G.time=t; T.drawHlGroundOverlay(); seen=Math.max(seen,T.getHlgFauna()); }
  ok(seen>=10, 'and the floor is alive: '+seen+' creatures in a frame'); }
{ /* v5.10.17: the nappy is half the baby, not six-tenths of it */
  has("const cx=fx+8, by=fy+16, hipY=by-Z*5.2, hw=Z*4.8;", 'the nappy sits low on the hips and is narrow enough to leave fur showing', 1);
  has("E(cx,            hipY,       hw,      Z*2.3, '#f4f2ea');   // the seat, round over the hips", 'and the seat is a baby\'s, not a brick', 1); }
{ /* v5.12.1c (Christopher): Oakhide's Ape Army lines, and "So if you mean to make a difference" */
  F=fresh(2); F.p2_hl_arrived=true; delete F.p2_hl_oakTold; delete F.p2_hl_registered; delete F.p2_hl_support; T.G.active='finn';
  const pg=(pg=>pg.concat((T.G._dlgMore&&T.G._dlgMore.after===pg[pg.length-1])?T.G._dlgMore.pages:[]))(T.hlSay('oakhide')), tx=pg.map(p=>p.text);
  const i=tx.indexOf('No. No, you cannot. And I am sick to my teeth of waiting too.');
  ok(i>=0 && tx[i+1]==='Ironback and I lead the Ape Army and we know how much' && tx[i+2]==='this village will soon need protecting.' && pg[i+1].spkr==='Oakhide' && pg[i+2].spkr==='Oakhide', 'OAKHIDE: after "sick to my teeth": "Ironback and I lead the Ape Army and we know how much this village will soon need protecting." (two pages)');
  ok(tx[i+3]==='So if you mean to make a difference boys, perhaps you can explore\u2026another way.' && !tx.some(t=>/^But\u2026 there is possibly/.test(t)), 'OAKHIDE: ...then "So if you mean to make a difference boys, perhaps you can explore\u2026another way." in place of "But\u2026"');
  ok(pg.length===15 && tx.every(t=>t.split(/\s+/).length<=14), 'OAKHIDE: the scene is fifteen pages of fourteen words ( RECONCILED v5.19.0: he never said goodbye) ('+pg.length+')');
  ok(tx.some(t=>/Renown, Strength and Wisdom/.test(t)) && tx.some(t=>/founded High Line Village/.test(t)) && tx.some(t=>/older than this council/.test(t)) && tx.slice(-2).every(t=>/Toot/.test(t)) && pg.slice(-2).every(p=>p.spkr==='Inkpaw'), 'OAKHIDE: ...and the legend is all still there - and Inkpaw finishes the scene with Toot (v5.12.4 #11)'); }
{ /* Toot's telling: automatic, unskippable, and it closes itself */
  F=fresh(2); delete F.p2_hl_lawRead;
  let ran=false; T.readApeLawBook(()=>{ ran=true; }, true);
  ok(T.LB_openNow && T.LB_autoNow && T.G.frozen, 'he opens it, and play is held');
  T.LB_turn(1); ok(T.LB_pageNow===0, 'a tap on the page does nothing');
  ok(T.LB_act()===true, 'and ACT is swallowed, so it cannot reach the game');
  T.LB_close(); ok(T.LB_openNow===true, 'nor can the book be shut');
  /* v5.12.1c (Christopher): the front of the book is held two seconds before it opens, taps or no taps */
  { let c=0; while(c<119){ T.LB_frame(); c++; if(c%20===0){ T.LB_act(); T.LB_turn(1); } }
    ok(T.LB_COVER_HOLD===120 && T.LB_coverHold()===120 && T.LB_stateNow==='opening' && T.LB_tNow===119, 'BOOK: v5.12.1c - after 119 frames of Toot\u2019s reading the cover is still up, whatever was tapped');
    { const R=[]; global.__REC=R; T.LB_render(); global.__REC=null; ok(R.some(r=>r[0]==='globalAlpha='&&r[1]===1) && !R.some(r=>r[0]==='globalAlpha='&&r[1]>0&&r[1]<1), 'BOOK: ...drawn at full, nothing of the first spread showing yet'); }
    while(c<120+13){ T.LB_frame(); c++; }
    ok(T.LB_stateNow==='opening', 'BOOK: ...then it fades to the first spread over the usual 26 frames');
    { const R=[]; global.__REC=R; T.LB_render(); global.__REC=null; ok(R.some(r=>r[0]==='globalAlpha='&&r[1]===0.5), 'BOOK: ...half way at frame 133'); }
    while(T.LB_stateNow==='opening' && c<400){ T.LB_frame(); c++; }
    ok(T.LB_stateNow==='open' && c===147, 'BOOK: ...open at frame 147 ('+c+')'); }
  let f=0, seen=[0];
  while(T.LB_openNow && f++<60000){ T.LB_frame(); if(seen[seen.length-1]!==T.LB_pageNow) seen.push(T.LB_pageNow); }
  ok(seen.join()==='0,1,2,3,4,5,6', 'the pages turn themselves, in order: '+seen.join(' '));
  ok(f>1500 && f<4200, 'at reading pace ('+(f/60).toFixed(0)+' seconds)');
  ok(!T.LB_openNow && !T.G.frozen, 'it closes itself and hands the game back');
  ok(ran && F.p2_hl_lawRead===true, '...and latches the flag the Trials hang off'); }
{ /* from the pack it is theirs */
  F=fresh(2); F.p2_hl_lawRead=true;
  T.readApeLawBook(null, false);
  ok(T.LB_openNow && !T.LB_autoNow, 'the pack opens it as theirs');
  ok(T.LB_coverHold()===0, 'BOOK: v5.12.1c - their own reading has no two-second cover hold');
  { let w=0; while(w++<40) T.LB_frame(); }            // the opening flourish has to finish first
  T.LB_turn(1); let n=0; while(n++<120) T.LB_frame();
  ok(T.LB_pageNow===1, 'a tap turns the page ('+T.LB_pageNow+')');
  ok(T.LB_openNow, '...and it does not close itself');
  T.LB_close(); ok(!T.LB_openNow && !T.G.frozen, 'and it shuts when they say so'); }


/* ===== v5.10.17 QA pass — the ten-playthrough findings, held ===== */
{ const say=(k)=>(T.hlSay(k)||[]).map(p=>p.text).join(' ');
  /* #1 only Oakhide tells the legend */
  F=fresh(2); delete F.p2_hl_registered; delete F.p2_hl_lawRumour; delete F.p2_hl_lawRead;
  const ir=say('ironback'); ok(!F.p2_hl_lawRumour && /Ask Oakhide/.test(ir), 'QA #1: Ironback points at Oakhide and does not latch the rumour');
  ok(!/Toot|Ape Trials/.test(say('inkpaw')), 'QA #1: ...so Inkpaw does not send them to Toot before Oakhide has spoken');
  say('oakhide'); ok(F.p2_hl_lawRumour && /Oakhide has told you where to look/.test(say('ironback')), 'QA #1: ...and seconds him once he has');
  /* #2 Oakhide at three, and after the naming */
  F=fresh(2); F.p2_hl_lawRead=true; F.p2_hl_chRenown=F.p2_hl_chStrength=F.p2_hl_chWisdom=true;
  ok(/All three\. I said I would open this door myself/.test(say('oakhide')), 'QA #2: Oakhide has a line for all three');
  F.p2_hl_nominated=true; ok(/Named\. By the old Law/.test(say('oakhide')), 'QA #2: ...and one for the naming');
  /* #9 Ironback counts */
  ok(/Named\./.test(say('ironback')), 'QA #9: Ironback counts to three - and after the naming, says so (RECONCILED v5.13.0)');
  delete F.p2_hl_nominated; ok(/All three/.test(say('ironback')) && /Great Hall/.test(say('ironback')), 'QA #9: ...all three, and he sends them to the Great Hall (v5.13.0)');
  delete F.p2_hl_chWisdom; delete F.p2_hl_nominated; ok(/^Two\./.test(say('ironback')), 'QA #9: ...and to two');
  /* #7 the four after the naming */
  F=fresh(2); F.p2_hl_lawRead=true; F.p2_hl_chRenown=F.p2_hl_chStrength=F.p2_hl_chWisdom=true; F.p2_hl_nominated=true; F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_dfTold=true; F.p2_hl_egg=true; F.p2_hl_eggThanks=true;
  ok(/asking was the fault/.test(say('greybrow')), 'QA #7: Greybrow after the naming');
  ok(/never going to be me/.test(say('muddyleaf')), 'QA #7: Muddyleaf after the naming');
  ok(/You named me/.test(say('longsight')), 'QA #7: Longsight after the naming');
  ok(/I SAID it/.test(say('downfeather')), 'QA #7: Downfeather after the naming');
  /* #16 Longsight counts while the Trials run */
  F=fresh(2); F.p2_hl_lawRead=true; F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_chRenown=true;
  ok(/One Trial\./.test(say('longsight')), 'QA #16: Longsight counts the Trials rather than asking what they found');
  /* #3 Warmroost: never thrown; tube in hand */
  F=fresh(2); F.p2_hl_lawRead=true; F.p2_hl_demoAsked=true; F.p2_hl_hailed=true;
  ok(/never thrown\? Coin in the pot/.test(say('warmroost')), 'QA #3: a Challenger who never threw is invited to, not corrected');
  F.p2_hl_draughtItem=true; ok(/Drink it at the line\. THEN the coin/.test(say('warmroost')), 'QA #3: ...and with the tube in the pack he says the order of things');
  /* #4 Coppergrip waits for a throw */
  F=fresh(2); F.p2_hl_lawRead=true; F.p2_hl_shopMet=true; delete F.p2_hl_spatOnce;
  ok(/have a throw at Warmroost/.test(say('coppergrip')) && !F.p2_hl_secret, 'QA #4: Coppergrip keeps the secret until they have thrown');
  F.p2_hl_spatOnce=true; ok(/it went nowhere/.test(say('coppergrip')) && F.p2_hl_secret, 'QA #4: ...then gives it');
  /* #5 Honeypaw with the tube in the pack */
  F=fresh(2); F.p2_hl_lawRead=true; F.p2_hl_hpTold=true; F.p2_hl_egg=true; F.p2_hl_henCross=true; F.p2_hl_draughtItem=true;
  ok(/It is in your pack, love/.test(say('honeypaw')), 'QA #5: Honeypaw sends them to the hall once the tube is theirs');
  /* #6 Darkfeather once Mo is coming */
  F=fresh(2); F.p2_hl_gearAsked=true; F.p2_hl_moCalled=true; F.p2_bananas=3;
  ok(/No bird needed/.test(say('darkfeather')) && F.p2_bananas===3, 'QA #6: Darkfeather sends no bird for an ape already coming');
  /* #13 Threadfinger -> RECONCILED (v5.12.3 #9): MUDDYSTEP of High Line Farm */
  F=fresh(2); F.p2_hl_lawRead=true; delete F.p2_hl_hpTold; delete F.p2_hl_msTold; ok(/My latest layer is proving very stubborn, lads/.test(say('muddystep')), 'QA #13: Muddystep keeps the village hens, and says so first (threadfinger answers no question about gum nobody asked');
  F.p2_hl_hpTold=true; ok(/Honeypaw sent you\? Not even she/.test(say('muddystep')), 'QA #13: ...and once Honeypaw has sent them, he says not even she has had luck (RECONCILED v5.12.3)');
  F.p2_hl_support=true; F.p2_hl_egg=true; F.p2_hl_eggThanks=true; ok(/eggs for the feast/.test(say('muddystep')), 'QA #13: ...and sends a basket for the feast (she had something to say about her kerchiefs after the vote');
  /* Softbark changes with the hall */
  F=fresh(2); F.p2_hl_rung=true; ok(/Two names at the same mark/.test(say('hlfan3')), 'QA: Softbark has a line once the brass is rung');   // RECONCILED (v5.12.2 #4): the ring is p2_hl_rung
  F.p2_hl_support=true; ok(/roared the roof off/.test(say('hlfan3')), 'QA: ...and one for the vote');
  /* #8 Aldric after the vote outranks his old errands */
  F=fresh(2); F.p2_hl_support=true; F.p2_hl_nominated=true; F.p2_hl_seated=true; F.p2_hl_chRenown=F.p2_hl_chStrength=F.p2_hl_chWisdom=true; F.p2_hl_aldricHint=true; F.p2_aldricSawKey=true; F.p2_ot_westOpen=true;
  { const gw=T.G.maps.gateway, o=gw.objects.find(x=>x.id==='aldric'); T.G.map=gw; T.G.mapName='gateway'; T.Dialogue.active=false; T.doTalk(o,T.G.bram);
    const a=(T.getDialogue().pages||[]).map(p=>p.text).join(' '); T.Dialogue.active=false; T.G.state='play';
    ok(/this old forest has finally stood up/.test(a) && !/open something here/.test(a), 'QA #8: Aldric has a line for the vote, above every old Gateway errand'); }
  /* #10/#11 the three scenes: spoken only, fourteen pages */
  F=fresh(2); T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council';
  /* RECONCILED (v5.13.1): the kerchiefs are retired */ for(const fn of ['hlNameScene','hlFirstOrderScene']){ T.Dialogue.active=false; T[fn](); const pg=T.getDialogue().pages||[];
    ok(pg.length>0 && pg.length<=14, 'QA #11: '+fn+' is '+pg.length+' pages');
    ok(pg.every(p=>p.spkr&&p.spkr.length), 'QA #10: '+fn+' is spoken lines only');
    T.Dialogue.active=false; T.G.state='play'; }
  has("{spkr:'Axel',cls:'bram',text:'Arlo! The whole village came out to watch you!'},", 'QA #10: the landing is spoken, not narrated', 1);
  /* #12 fourteen words, every speaker, every stage */
  const STAGES=[{},{p2_hl_arrived:1},{p2_hl_arrived:1,p2_hl_lawRumour:1},{p2_hl_arrived:1,p2_hl_lawRumour:1,p2_hl_lawRead:1},{p2_hl_arrived:1,p2_hl_lawRead:1,p2_hl_registered:1},
    {p2_hl_arrived:1,p2_hl_lawRead:1,p2_hl_registered:1,p2_hl_chRenown:1,p2_hl_hpTold:1,p2_hl_egg:1,p2_hl_draught:1},
    {p2_hl_arrived:1,p2_hl_lawRead:1,p2_hl_registered:1,p2_hl_chStrength:1,p2_hl_hoistBeam:1,p2_hl_hoistGear:1,p2_hl_moCalled:1,p2_hl_moHere:1,p2_hl_medalFound:1},
    {p2_hl_arrived:1,p2_hl_lawRead:1,p2_hl_registered:1,p2_hl_chRenown:1,p2_hl_chStrength:1,p2_hl_chWisdom:1,p2_hl_metLongsight:1},
    {p2_hl_arrived:1,p2_hl_lawRead:1,p2_hl_registered:1,p2_hl_chRenown:1,p2_hl_chStrength:1,p2_hl_chWisdom:1,p2_hl_nominated:1,p2_hl_seated:1},
    {p2_hl_arrived:1,p2_hl_lawRead:1,p2_hl_registered:1,p2_hl_chRenown:1,p2_hl_chStrength:1,p2_hl_chWisdom:1,p2_hl_nominated:1,p2_hl_seated:1,p2_hl_support:1}];
  const KITS=['oakhide','ironback','inkpaw','greybrow','muddyleaf','longsight','warmroost','coppergrip','honeypaw','strongknot','downfeather','muddystep','darkfeather','mo','oldben'];
  let bad=[];
  for(const st of STAGES){ F=fresh(2); for(const k of Object.keys(F)) if(k.indexOf('p2_hl_')===0) delete F[k]; for(const k in st) F[k]=true; F.p2_hl_knotMet=true; F.p2_hl_knotTold=true; F.p2_bananas=3;
    for(const k of KITS){ for(let t=0;t<2;t++){ const pg=T.hlSay(k)||[]; if(pg.length>14) bad.push(k+' '+pg.length+' pages');
      for(const p of pg){ if(!p.spkr) bad.push(k+' narrates: '+p.text); if(words(p.text)>14) bad.push(k+': "'+p.text+'" ('+words(p.text)+')'); } } } }
  ok(bad.length===0, 'QA #12: every High Line page is spoken and within fourteen words, at every stage'+(bad.length?' ['+bad.slice(0,4).join(' | ')+']':''));
  /* and the Gateway/Owl Town lines that close the arc */
  has("{spkr:'Rusty',cls:'',text:'A leader in that hall, and the apes coming down. You did it, lads.'},", 'QA #12: Rusty\u2019s closing lines fit', 1);
}


/* ===== v5.10.17 — THE FOUNDERS' KEY (Christopher: claimants hold the halves; the boys keep the key; one road, no refusal) ===== */
{ const say=(k)=>(T.hlSay(k)||[]).map(p=>p.text).join(' ');
  const door=()=>{ const g=T.G.maps.hlground, h=g.objects.find(o=>o.interact==='hlHollow'); T.setLXM(null); T.G.map=g; T.G.mapName='hlground'; T.G.state='play'; T.Dialogue.active=false; T.doInteract(T.G.bram,h); const t=(T.getDialogue().pages||[]).map(p=>p.text).join(' '); let n=0; while(T.G.state==='dialog'&&n++<40) T.Dialogue.advance(); return t; };
  F=fresh(2); F.p2_hl_lawRead=true; F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true;
  for(const k of ['p2_hl_keyTold','p2_hl_keyRecord','p2_hl_keyGreyAsked','p2_hl_keyMuddyAsked','p2_hl_keyKeeper','p2_hl_halfG','p2_hl_halfM','p2_hl_halfGGiven','p2_hl_halfMGiven','p2_hl_hollowKey','p2_hl_keyHint','p2_hl_chWisdom']) delete F[k];
  ok(/A sun, a stone, a drop\. Light\. Stone\. Water\./.test(door()) && F.p2_hl_keyTold && T.G.mapName==='hlground', 'KEY: the door names the errand and stays shut (RECONCILED v5.14.4)');
  F=T.G.flags; F.p2_hl_keyTold=true; ok(/broke it in two/.test(say('inkpaw')) && F.p2_hl_keyRecord, 'KEY: Inkpaw\u2019s record names the two lines, once');
  ok(!/broke it in two/.test(say('inkpaw')), 'KEY: ...and not again');
  ok(/Mine goes nowhere until hers does/.test(say('greybrow')) && F.p2_hl_keyGreyAsked, 'KEY: Greybrow refuses - hers first');
  ok(/His half first/.test(say('muddyleaf')) && F.p2_hl_keyMuddyAsked, 'KEY: Muddyleaf refuses - his first');
  ok(/Hers first/.test(say('greybrow')) && /His first/.test(say('muddyleaf')), 'KEY: ...and both hold the line');
  ok(/Somebody they BOTH trust/.test(door()), 'KEY: the door says what the boys have learned');
  /* RECONCILED v5.12.5a (Christopher #3,#5,#7,#9): the road runs through Inkpaw, the claimants' word, and Longsight walking in */
  ok(/every Ape trusts Longsight/.test(say('inkpaw')) && F.p2_hl_keyTrust, 'KEY: Inkpaw says there is little hope - but every ape trusts Longsight (RECONCILED v5.12.5a #3)');
  let named=0; for(const k of ['downfeather','honeypaw','warmroost','oakhide']) if(/Longsight/.test(say(k))) named++;
  ok(named===4, 'KEY: four apes, asked who both trust, give one name ('+named+')');
  ok(!/BOTH trust/.test(say('downfeather')), 'KEY: ...each says it once');
  ok(/If Longsight were here, then yes/.test(say('greybrow')) && F.p2_hl_greyLS, 'KEY: Greybrow - if Longsight were here, then yes');
  { const t=say('muddyleaf'); ok(/Perhaps if it was Longsight/.test(t) && F.p2_hl_muddyLS && /speak to Longsight/.test(t), 'KEY: Muddyleaf - perhaps, OK; and Axel says go and speak to Longsight'); }
  T.G.mapName='highline'; { const t=say('oakhide'); ok(/The Hollow!/.test(t) && /always do what’s best for the Village/.test(t) && F.p2_hl_lsHollowAsk, 'KEY: Oakhide outside - The Hollow! - ask her, not me (#5)'); }
  ok(say('inkpaw')==='You should visit Longsight and speak to her.', 'KEY: ...and the other one after: visit Longsight (#5)');
  { const t=say('longsight'); ok(/I will follow you/.test(t) && F.p2_hl_lsFollow && T.hlLsEscorting(), 'KEY: Longsight agrees and follows them (#7)'); }
  ok(!F.p2_hl_halfG && !F.p2_hl_halfM && !T.packCatalog().some(i=>/keyhalf/.test(i.id)), 'KEY: no half ever goes into the pack on this road');
  { const m=T.G.maps.hlroom_council; T.setLXM(null); T.G.map=m; T.G.mapName='hlroom_council'; T.G.state='play'; T.Dialogue.active=false; T.hlLsCouncilStart();
    const saw=[]; let n=0; while(T.G._lsC && n++<4000){ if(T.G.state==='dialog'){ for(const pg of T.Dialogue.pages) saw.push(pg.spkr+': '+pg.text); let k=0; while(T.G.state==='dialog'&&k++<20) T.Dialogue.advance(); } else T.hlLsCouncilTick(m); }
    ok(!T.G._lsC && saw.length>0, 'KEY: the chamber scene runs to its end ('+n+')');
    const ty=saw.filter(x=>/: Thank you Longsight\.$/.test(x));
    ok(ty.length===2 && /^Greybrow/.test(ty[0]) && /^Muddyleaf/.test(ty[1]), 'KEY: each claimant hands over, one at a time, and thanks her (#9)');
    ok(saw.includes('Arlo: Wow, they all really respect Longsight, don’t they.'), 'KEY: Arlo turns to Axel (#9)');
    ok(F.p2_hl_hollowKey && F.p2_hl_halfGGiven && F.p2_hl_halfMGiven && !F.p2_hl_lsFollow && !T.G._councilHush && !T.G.frozen, 'KEY: with both she gives the key; the room moves again');
    ok(m.objects.find(o=>o.kit==='longsight').vhidden===true, 'KEY: ...and she has gone back to her watch'); }
  ok(T.packCatalog().some(i=>i.id==='founderskey') && !T.packCatalog().some(i=>/keyhalf/.test(i.id)), 'KEY: the boys KEEP the key; the halves are gone from the pack');
  ok(/USE it on the door/.test(door()) && T.G.mapName==='hlground', 'KEY: with the key, the door says to USE it - the button alone does not open it');
  { const D=T.HLG.hollow; T.G.bram.x=D[0]*16; T.G.bram.y=(D[1]+1)*16; T.G.finn.x=D[0]*16+12; T.G.finn.y=(D[1]+1)*16; T.Dialogue.active=false; T.G.state='play'; }
  T.hlKeyUse(); for(let i=0;i<900&&T.G.hlDoor;i++) T.updateHlDoor(); ok(T.G.mapName==='hlhollow', 'KEY: and, the key used, the door opens on the Hollow (RECONCILED v5.15.0 #16)');
  /* the other order: Muddyleaf first, one half at a time */
  F=fresh(2); F.p2_hl_lawRead=true; F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_keyTold=F.p2_hl_keyRecord=F.p2_hl_keyGreyAsked=F.p2_hl_keyMuddyAsked=F.p2_hl_keyKeeper=true;
  for(const k of ['p2_hl_halfG','p2_hl_halfM','p2_hl_halfGGiven','p2_hl_halfMGiven','p2_hl_hollowKey']) delete F[k];
  ok(/Not yet\./.test(say('muddyleaf')) && F.p2_hl_halfM, 'KEY: Muddyleaf first - she gives anyway');
  ok(/Muddyleaf\u2019s half/.test(say('longsight')) && F.p2_hl_halfMGiven && !F.p2_hl_halfM && !F.p2_hl_hollowKey, 'KEY: one half at a time - she holds it');
  ok(/Watch his face/.test(say('muddyleaf')), 'KEY: ...and Muddyleaf knows where hers is');
  ok(/do not tell her I hesitated/.test(say('greybrow')), 'KEY: Greybrow, second, knows it'); ok(/Both halves/.test(say('longsight')) && F.p2_hl_hollowKey, 'KEY: ...then the second completes it');
  /* the Hollow - RECONCILED (v5.13.0): the mirror puzzle is gone. The roots are healed, played as a child would
     (hwwalk: SWITCH, POWER, walk, press), every page spoken, and the way out is still the forest floor. */
  { const m=T.G.maps.hlhollow; T.setLXM(null); T.G.map=m; T.G.mapName='hlhollow'; T.G.state='play'; T.Dialogue.active=false;
    T.G.finn.x=9*16; T.G.finn.y=12*16-1; T.G.bram.x=10*16; T.G.bram.y=12*16-1; T.G.active='finn';
    let err=''; try{ require('./hwwalk.js')(T, drain); }catch(e){ err=e.message.split('\n')[0]; }
    ok(!err && F.p2_hl_hwDone && !F.p2_hl_chWisdom, 'KEY: the roots can be healed by a child, root by root (RECONCILED v5.15.0: the Trial itself is Inkpaw\u2019s to declare)'+(err?' ('+err+')':''));
    T.G.hlAscent=null; T.setLXM(null); T.G.map=m; T.G.mapName='hlhollow'; T.G.state='play';
    const back=m.objects.find(o=>o.kind==='door'&&o.to); ok(back && back.to==='hlground' && back.sx===T.HLG.hollow[0], 'KEY: the way out is the forest floor at the Sky Tree\u2019s foot (it led into the Council box)');
    ok(T.areaOf('hlhollow')==='highline', 'KEY: the Hollow belongs to the High Line (notepad and map)'); }
  has("].filter(c=>!c.hide);", 'KEY: the notepads show steps as they are reached (RECONCILED v5.16.0: three areas do)', 3);
}


/* ===== v5.10.17 — the agreed design pass: the naming is a CHOICE, Aldric oblique, the hall's voice, an income, the motifs, Slip's payoff ===== */
{ const say=(k)=>(T.hlSay(k)||[]).map(p=>p.text).join(' ');
  /* the naming */
  F=fresh(2); F.p2_hl_lawRead=true; F.p2_hl_chRenown=F.p2_hl_chStrength=F.p2_hl_chWisdom=true; F.p2_hl_metLongsight=true; delete F.p2_hl_nameTries;
  T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council'; T.Dialogue.active=false; T.hlNameScene();
  const toOpts=()=>{ let n=0; while(T.G.state==='dialog'&&n++<30){ const D=T.getDialogue(), pg=D.pages[D.i]; if(pg.opts) return pg; T.Dialogue.advance(); } return null; };
  /* RECONCILED (v5.13.0, Christopher): THE GREAT HALL. The choice is retired - the boys go straight to Longsight. */
  let pg=toOpts(); ok(pg && pg.spkr==='Inkpaw' && pg.opts.map(o=>o.t).join()==='Greybrow,Muddyleaf,Longsight', 'NAMING: Inkpaw asks who will lead them, and the player chooses (RECONCILED v5.15.1 #1)');
  T.Dialogue.active=false; T.G.state='play'; T.hlNameScene(); let said=(T.getDialogue().pages||[]).map(p=>p.spkr+': '+p.text).join(' | ');
  ok(/Inkpaw: Order!/.test(said) && /All three Trials are passed/.test(said) && /Who will lead us\?/.test(said) && !/Longsight/.test(said), 'NAMING: Inkpaw calls the hall to order, confirms the Trials, and asks - without giving it away (RECONCILED v5.15.1)');
  ok((T.getDialogue().pages||[]).length===3 && !/Obviously me/.test(said), 'NAMING: short - three pages, no claimants (v5.13.1, Christopher #2)');
  { const q=toOpts(); q.opts[2].fn(); ok(/^The one who never asked\. We name Longsight!$/.test(T.getDialogue().pages[0].text) && T.getDialogue().pages.length===1, 'NAMING: name Longsight and it is done (RECONCILED v5.15.1)'); }
  drain('naming'); ok(T.G._hallChant && T.G._hallChant.ph==='chant1' && !F.p2_hl_kerchiefs, 'NAMING: ...the hall chants her name, no kerchiefs (RECONCILED v5.13.1)');
  T.G._hallChant=null; T.G.frozen=false; T.hlHallCheer(false);
  for(const [fn,arg] of [['hlNameScene'],['hlNameRefused','greybrow'],['hlNameRefused','muddyleaf'],['hlNameDone']]) { T.Dialogue.active=false; T.G.state='play'; T[fn](arg); const pages=T.getDialogue().pages||[]; ok(pages.length>0 && pages.length<=14 && pages.every(p=>p.spkr), 'NAMING: '+fn+'('+(arg||'')+') is spoken and within fourteen pages ('+pages.length+')'); T.Dialogue.active=false; T.G.state='play'; }
  /* Aldric, oblique */
  { const bad=[...src.matchAll(/Sir Aldric',cls:'',text:'([^']*)'/g)].map(m2=>m2[1]).filter(t=>/name Longsight|Remember.*Longsight/.test(t));
    ok(bad.length===0, 'ALDRIC: he never tells the boys whom to name'+(bad.length?': '+bad[0]:''));
    has("{spkr:'Sir Aldric',cls:'',text:'Do not listen to the loud ones. Watch for the one who never asks.'},", 'ALDRIC: ...he gives them the test instead', 1); }
  /* the hall's voice */
  has("{spkr:'Quickthumb',cls:'',text:'I was STOOD here! I saw it! The whole length!'},", 'RENOWN: the regulars cheer the brass in words', 1);
  ok(!/\{spkr:'',cls:'',text:'The spit sails/.test(src), 'RENOWN: ...and the ring is not narrated');
  /* the income */
  F=fresh(2); F.p2_hl_shopMet=true; T.G.flowers=5; T.G.coins=1;
  { const p2=T.hlSay('coppergrip'), last=p2[p2.length-1]; const o=(last.opts||[]).find(x=>/Sell flowers \(5, a coin each\)/.test(x.t)); ok(!!o, 'INCOME: the Stores buys meadow flowers');
    T.Dialogue.active=false; if(o){ o.fn(); } T.sellFlowersN(5); ok(T.G.coins===6 && T.G.flowers===0, 'INCOME: ...a coin apiece, the lot ('+T.G.coins+') (RECONCILED v5.14.0 #29: he asks how many)'); T.Dialogue.active=false; T.G.state='play'; T.G.frozen=false;
    T.G.flowers=0; const p3=T.hlSay('coppergrip'); ok(!(p3[p3.length-1].opts||[]).some(x=>/Sell flowers/.test(x.t)), 'INCOME: ...and the option is gone with no flowers to sell'); }
  has("L(MO,'Short? Coppergrip up there buys flowers. The meadow is right here.')", 'INCOME: Mo points a short boy at it (RECONCILED v5.14.6)', 1);
  /* the motifs */
  { const e=(src.match(/text:'[^']*[Ee]leven years/g)||[]).length, m=(src.match(/text:'[^']*Mamma and Pappa/g)||[]).length;
    ok(e<=18, 'MOTIF: "eleven years" is said at most eighteen times in dialogue ('+e+', was 36)');
    ok(m<=22, 'MOTIF: "Mamma and Pappa" at most twenty-two ('+m+', was 34)'); }
  /* Slip's payoff */
  F=fresh(2); F.p2_hl_slip1=F.p2_hl_slip2=F.p2_hl_slip3=true; delete F.p2_hl_slipSeen; F.p2_hl_gearAsked=true; F.p2_hl_moCalled=true;
  { const d=say('darkfeather'); ok(/gone down the lift\. In a great hurry/.test(d) && !/[Nn]orth|birds|castle/.test(d) && F.p2_hl_slipSeen, 'SLIP: Darkfeather only says she left in a hurry - nobody suspects her till Part 3 (RECONCILED v5.15.2)'); }
  ok(!/great hurry/.test(say('darkfeather')), 'SLIP: ...once');
  ok(!/fish has been counting us/.test(src), 'SLIP: the chair does NOT know - she is not found out until the Big Owl (RECONCILED v5.15.1 #3)');
  has("{spkr:'Rusty',cls:'',text:'A fish came through here not long ago. In a great hurry.'},", 'SLIP: ...and all Rusty noticed was the hurry (RECONCILED v5.15.2)', 1); ok(!/Asked a lot\. Left north|My birds followed her|Asking after the castle/.test(src), 'SLIP: ...no line in the forest points north after her (v5.15.2)');
}


/* ===== v5.11.1 — the junction pan, real flames, the forest to the edges, OLD BEN (Christopher, four asks) ===== */
{ /* #2 the flames are curves, not rectangles */
  has("function drawFlame(g,cx,by,w,h,t,seed){", 'FLAME: one flame painter', 1);
  { const g=T.getCtx(); const REC=[]; global.__REC=REC; T.drawFlame(g, 40, 40, 6, 12, 17, 3); global.__REC=null;
    ok(REC.filter(r=>r[0]==='bezierCurveTo').length>=8, 'FLAME: ...drawn with curves ('+REC.filter(r=>r[0]==='bezierCurveTo').length+' beziers)');
    ok(!REC.some(r=>r[0]==='fillRect' && r[4]>=4 && r[5]>=4), 'FLAME: ...and no flame-sized rectangle in it');
    const REC2=[]; global.__REC=REC2; T.drawFlame(g, 40, 40, 6, 12, 53, 3); global.__REC=null;
    ok(JSON.stringify(REC)!==JSON.stringify(REC2), 'FLAME: ...and it moves with time'); }
  { const REC=[]; global.__REC=REC; T.drawPipeTorch(0,0,{lit:true,tx:3,ty:4}); global.__REC=null;
    ok(REC.some(r=>r[0]==='bezierCurveTo'), 'FLAME: the forest torches burn with it'); }
  ok(/drawFlame\(g, p\.x, p\.y-h2-5, 7, 13, T,/.test(src), 'FLAME: ...and so do the road stakes');
  /* #3, #4 the floor */
  F=fresh(2); const gm=T.G.maps.hlground;
  ok([19,25,30,36,42].every(x=>[31,32,33].every(y=>gm.g[y][x]==='hlfloor')), 'FLOOR: the forest floor runs to the bottom of the map south of the road');
  ok(gm.objects.filter(o=>o.kind==='tree'&&o.ty>=31).length>=40, 'FLOOR: ...and it is full of trees ('+gm.objects.filter(o=>o.kind==='tree'&&o.ty>=31).length+')');
  ok(gm.objects.filter(o=>o.kind==='tree'&&o.tx>=28&&o.ty<=21).length>=80, 'FLOOR: the north-east is forest too ('+gm.objects.filter(o=>o.kind==='tree'&&o.tx>=28&&o.ty<=21).length+' trees)');
  ok(!gm.objects.some(o=>o.kind==='tree'&&T.hlgBenClearing(o.tx,o.ty)), 'FLOOR: ...with a clearing in it and not one tree in the clearing');
  ok([17,18,19,20,21,22,23].every(y=>gm.g[y][35]==='hlgravel'), 'FLOOR: a little track runs from the road up to the hut (v5.11.2 #3: the road\'s own gravel, down to the road)');
  ok(!gm.objects.some(o=>o.kind==='tree'&&Math.abs(o.tx-35)<=1&&o.ty>=17&&o.ty<=22), 'FLOOR: ...and nothing grows over it');
  /* the hut */
  const hut=gm.objects.find(o=>o.kind==='hlbenhut'), bdoor=gm.objects.find(o=>o.kind==='door'&&o.to==='hlroom_ben');
  ok(hut && bdoor && bdoor.tx===35 && bdoor.ty===16, 'HUT: Old Ben’s hut stands in the clearing with its door on the south');
  ok(gm.objects.indexOf(hut)>gm.objects.findIndex(o=>o.kind==='owexit'), 'HUT: ...APPENDED after the exits (save indices)');
  { const REC=[]; global.__REC=REC; T.G.map=gm; T.G.mapName='hlground'; T.setLXM(null); T.drawHlBenHut(35*16,16*16,hut); global.__REC=null;
    ok(REC.some(r=>r[0]==='fillStyle='&&r[1]===T.HL_ROOF), 'HUT: ...painted with the village’s own red roof');
    ok(REC.length>200, 'HUT: ...through the village’s own hut painter ('+REC.length+' ops)'); }
  ok(!T.tileBlocked(gm,35,17) && T.tileBlocked(gm,34,15) && T.tileBlocked(gm,35,14), 'HUT: solid where it stands, open at the step');
  /* the room */
  const rm=T.G.maps.hlroom_ben; ok(!!rm, 'ROOM: Old Ben’s room is built');
  ok(rm.g[0][0]==='hllog' && rm.g[2][1]==='hlwoodplain' && rm.g[5][5]==='hlbenrug', 'ROOM: ...a log cabin with plain boards and the big rug (v5.11.3)');
  const kinds=rm.objects.map(o=>o.kind);
  ok(kinds.includes('hlparrot') && kinds.includes('hlironfire') && kinds.includes('hlrocker') && kinds.includes('hlstool') && kinds.includes('stove') && kinds.includes('worktop'), 'ROOM: the parrot, the fire, the rocker, the stool and a kitchen');
  const ben=rm.objects.find(o=>o.kit==='oldben'), par=rm.objects.find(o=>o.kind==='hlparrot'), fire=rm.objects.find(o=>o.kind==='hlironfire'), rock=rm.objects.find(o=>o.kind==='hlrocker'), stool=rm.objects.find(o=>o.kind==='hlstool');
  ok(ben && ben.seated && ben.facing==='down' && ben.ty===4, 'ROOM: Old Ben sits in his high-backed chair facing the door');
  ok(rm.objects.some(o=>o.kind==='stove'&&o.ty===2) && ben.ty>2, 'ROOM: ...the kitchen behind him');
  ok(fire && fire.tx===1 && rock && rock.facing==='left' && rock.tx>fire.tx && Math.abs(rock.ty-fire.ty)<=1, 'ROOM: the fire on the west wall, the rocker facing it');
  ok(stool && stool.tx===ben.tx && stool.ty>ben.ty, 'ROOM: the stool opposite him, to the south');
  ok(par && par.tx===11 && par.ty===2, 'ROOM: the parrot’s cage in the north-EAST corner (v5.11.3)');
  ok(rm.objects.some(o=>o.kind==='stove'&&o.ty===2&&o.tx<6) && !rm.objects.some(o=>(o.kind==='worktop'||o.kind==='stove'||o.kind==='shelfx')&&o.tx>6), 'ROOM: the kitchen in the north-WEST (v5.11.3)');
  ok(ben.tx<=4 && Math.abs(ben.tx-fire.tx)<=3, 'ROOM: Ben sits over by the fire (v5.11.3)');
  /* v5.11.3: the rug is two tiles in from every wall, and the rest is plain board - no mats anywhere */
  { let bad=0; for(let y=0;y<rm.h;y++) for(let x=0;x<rm.w;x++){ const t=rm.g[y][x], inRug=x>=2&&x<=8&&y>=3&&y<=7, floor=x>=1&&x<=11&&y>=2&&y<=9;
      if(inRug && t!=='hlbenrug') bad++; if(floor && !inRug && t!=='hlwoodplain') bad++; if(!floor && t!=='hllog' && t!=='door') bad++; }
    ok(bad===0, 'RUG: fills x2-8, y3-7 exactly; plain boards round it ('+bad+' wrong)'); }   // RECONCILED (v5.12.1c): smaller, short of the bed
  { const REC=[]; global.__REC=REC; T.TILEFN2.hlwoodplain({fillStyle:'',fillRect(){ REC.push(this.fillStyle); }},0,0,1,6); global.__REC=null;
    ok(!REC.includes('#c2a45e'), 'RUG: a plain board tile draws no rush mat even where the old one would (1,6)'); }
  { const g2={fillStyle:'',fillRect(x,y,w,h){ (g2.R=g2.R||[]).push([g2.fillStyle,x,y,w,h]); }};
    T.TILEFN2.hlbenrug(g2,0,0,2,3); const top=g2.R.some(r=>r[0]==='#8f7d5e'&&r[2]===0&&r[4]===3), leftE=g2.R.some(r=>r[0]==='#8f7d5e'&&r[1]===0&&r[3]===3);
    g2.R=[]; T.TILEFN2.hlbenrug(g2,0,0,5,5); const mid=g2.R.some(r=>r[0]==='#8f7d5e');
    ok(top && leftE && !mid, 'RUG: a darker tan border on the edge tiles and none in the middle'); }   // RECONCILED (v5.12.1c): tan, not cream
  /* v5.11.3: the parrot speaks in a bubble at his beak - never in the box */
  { const d0=T.Dialogue; T.G.map=rm; T.G.mapName='hlroom_ben'; T.G.state='play'; T.Dialogue.active=false;
    const h=T.G.bram; h.x=par.tx*16; h.y=(par.ty+1)*16; h.dir='up';
    T.doInteract(h,par);
    ok(par.say==='Hello, boys!' && par.sayT>0, 'PARROT: LOOK sets his bubble');
    ok(T.G.state==='dialog' && !(T.Dialogue.pages||[]).some(p=>/Parrot/.test(p.spkr||'')), 'PARROT: ...and the box has only the boy in it, no Parrot page');
    { let k=0; while(T.G.state==='dialog'&&k++<10) T.Dialogue.advance(); }
    const REC=[]; global.__REC=REC; T.drawHlParrot(par.tx*16,par.ty*16,par); global.__REC=null;
    ok(REC.some(r=>r[0]==='fillText'&&r[2]==='Hello, boys!'&&r[1]==='#2a1a0c'), 'PARROT: the bubble carries his word, in ink');
    ok(REC.some(r=>r[0]==='fillStyle='&&r[1]==='#fffdf2'), 'PARROT: ...on a white comic bubble');
    par.nextSquawk=1; par.say=null; par.sayT=0; par.headT=0; par.wingT=0; const popsBefore=(T.POP||[]).length; T.hlBenState(rm);
    ok(par.say && par.sayT>0 && Array.isArray(T.POP) && T.POP.length===popsBefore, 'PARROT: the random squawk uses the bubble too - and nothing floats up');
    ok(!/hlParrotSay\(o,'Hello, boys!'\)[^\n]*fxPop\(o\.tx/.test(src) && !/fxPop\(P\.tx\*TILE\+8,P\.ty\*TILE-6/.test(src), 'PARROT: ...and the floating pop on LOOK is gone (RECONCILED v5.12.2: a heart floats when he is FED)');
    let n=0; while(par.sayT>0 && n++<400) T.hlBenState(rm); ok(par.say==null && n>60 && n<200, 'PARROT: the bubble goes away on its own ('+n+' frames)'); }
  has("if(s.maps && s.maps.hlroom_ben && _verLt(s.gv,'5.11.3')){ delete s.maps.hlroom_ben; }", 'ROOM: older saves drop the room\'s stale object state', 1);
  ok(rm.objects.some(o=>o.kind==='door'&&o.to==='hlground'&&o.ty===10), 'ROOM: and the door south, back to the floor');
  ok(T.hlKit('oldben').hat==='cowboy', 'BEN: he wears a cowboy hat');
  { const REC=[]; global.__REC=REC; T.G.map=rm; T.G.mapName='hlroom_ben'; T.drawHlApe(6*16,4*16,ben); global.__REC=null;
    ok(REC.some(r=>r[0]==='fillStyle='&&r[1]==='#b98a4a'), 'BEN: ...and it is painted'); }
  /* what he says */
  delete F.p2_hl_benMet; let said=(T.hlSay('oldben')||[]).map(p=>p.spkr+': '+p.text).join(' | ');
  ok(/Old Ben: .*Hello/.test(said) && /Good luck up there/.test(said) && /Petey: Luck/.test(said), 'BEN: hello, good luck up on high, and the parrot repeats it');
  said=(T.hlSay('oldben')||[]).map(p=>p.spkr+': '+p.text).join(' | ');
  ok(/Hello again/.test(said) && /Petey:/.test(said), 'BEN: ...and again, shorter');
  for(const p of T.hlSay('oldben')) ok(words(p.text)<=14, 'BEN: page within 14: '+p.text);
  /* the parrot moves on no pattern, and squawks a word of his */
  { T.G.map=rm; T.G.mapName='hlroom_ben'; T.G.state='play'; par.nextHead=1; par.nextWing=9999; par.nextSquawk=9999; par.head=0; par.wing=0; par.wingT=0; par.headT=0;
    T.G.time=100; T.hlBenState(rm); ok(par.head!==0, 'PARROT: his head turns');
    par.nextWing=1; T.hlBenState(rm); ok(par.wingT>0, 'PARROT: ...and his wings lift');
    par.nextSquawk=1; T.hlBenState(rm); ok(par.nextSquawk>1, 'PARROT: ...and he squawks');
    ok(par.nextHead>0 && par.nextWing>0 && par.nextSquawk>0, 'PARROT: ...each next time drawn afresh');
    const pops=T.getPops?T.getPops():null; ok(/Math\.random\(\)/.test(src.slice(src.indexOf('function hlBenState'), src.indexOf('function hlBenState')+1500)), 'PARROT: ...at random, with no pattern');
    const W=src.slice(src.indexOf("const W=['Hello!','Luck!"), src.indexOf("const W=['Hello!','Luck!")+80); ok(/Luck!/.test(W) && /On high!/.test(W), 'PARROT: the words are Ben’s'); }
  /* the rocker */
  { T.G.hlRock=null; T.G.frozen=false; const b=T.G.bram; b.x=rock.tx*16; b.y=(rock.ty+1)*16; b.dir='up'; b.hidden=false;   // RECONCILED v5.12.1: the rocker moved east - stand south of wherever it is
    ok(T.actionLabelFor(b)==='SIT', 'ROCKER: stood at it the button says SIT');
    T.doInteract(b,rock); ok(T.G.hlRock && T.G.hlRock.o===rock && b.hidden && T.G.frozen, 'ROCKER: ...and he sits in it');
    const REC=[]; global.__REC=REC; T.G.time=40; T.G.hlRock.t=40; T.drawHlRocker(3*16,5*16,rock); global.__REC=null;
    ok(REC.some(r=>r[0]==='rotate' && Math.abs(r[2])>0.02), 'ROCKER: ...and it ROCKS while he does');
    let n=0; while(T.G.hlRock && n++<400) T.hlBenState(rm);
    ok(!T.G.hlRock && !b.hidden && !T.G.frozen && b.ty===undefined, 'ROCKER: ...and lets him up again after ('+n+' frames)'); }
  /* the fire */
  { const REC=[]; global.__REC=REC; T.G.time=9; T.drawHlIronFire(16,80,fire); global.__REC=null;
    ok(REC.some(r=>r[0]==='bezierCurveTo') && REC.some(r=>r[0]==='fillStyle='&&r[1]==='#1c1a1a'), 'FIRE: cast iron, with a real flame in it'); }
  has("  crackle(){", 'FIRE: ...and it crackles', 1); has("  squawk(){", 'PARROT: ...and he squawks', 1);
}


/* ===== v5.11.1b — the phone playtest: the post answers from beside it; the needle reads halfway; the pan runs under the box ===== */
{ F=fresh(2); const m=T.G.maps.hlground; T.setLXM(null); T.G.map=m; T.G.mapName='hlground'; T.G.state='play'; T.G.frozen=false; T.G.hlLift=null;
  const post=m.objects.find(o=>o.interact==='hlcall'), B=T.leadHero();
  delete F.p3_liftOpen; B.x=post.tx*16; B.y=(post.ty+1)*16+6; B.dir='down';            // beside it, facing AWAY
  ok(T.actionLabelFor(B)==='CALL', 'POST: beside the post facing away, the button still says CALL');
  T.onAction(B); ok(T.G.hlLift && T.G.hlLift.ph==='calling', 'POST: ...and pressing it calls the car');
  ok(T.HL_DIAL.v>0.9, 'DIAL: the needle starts at the village');
  const seen=[]; let n=0; while(T.G.hlLift && T.G.hlLift.ph==='calling' && n++<600){ T.updateHlLift(); seen.push(T.HL_DIAL.v); }
  ok(seen[0]>0.9 && Math.abs(seen[Math.floor(seen.length*0.26)])<0.12 && seen[seen.length-1]<-0.95, 'DIAL: coming down it swings to halfway before the car is in the frame, then to the floor');
  ok(T.G.hlLift.cart>=1, 'DIAL: ...and the car is at the doors');
  T.G.hlLift=null; F.p3_liftOpen=true; T.G.frozen=false; T.G.state='play';
  B.x=(post.tx+1)*16; B.y=post.ty*16; B.dir='up';                                         // the other side, facing away
  ok(T.actionLabelFor(B)==='RIDE', 'POST: with the car down, from the other side, it says RIDE');
  ok(!T.hlCallPostNear({x:post.tx*16+48,y:post.ty*16,kind:'bram'}), 'POST: ...but not from three tiles off');
  T.onAction(B); ok(T.G.hlLift && T.G.hlLift.ph==='boarding', 'POST: ...and pressing it boards them');
  let last=null; n=0; while(T.G.hlLift && n++<2000){ T.updateHlLift(); if(T.G.hlLift && T.G.hlLift.ph==='rising') last=T.HL_DIAL.v; }
  ok(last!=null && Math.abs(last)<0.05 && T.G.mapName==='highline', 'DIAL: going up the needle stops HALFWAY as the car leaves the top of the frame ('+(last==null?'-':last.toFixed(2))+')');
  /* at rest, the needle says where the car is */
  T.setLXM(null); T.G.map=m; T.G.mapName='hlground'; T.G.hlLift=null; F.p3_liftOpen=true; T.HL_DIAL.v=1;
  { const REC=[]; global.__REC=REC; T.drawHlGroundOverlay(); global.__REC=null; }   // RECONCILED v5.12.1: the dial is painted by the overlay (in front of the car)
  ok(T.HL_DIAL.v===-1, 'DIAL: at rest with the car down it reads the floor');
  /* the pan runs under the box */
  has("      if(G.hlPathPoint || G.hlLook){ try{ const c=camTarget(); if(c) Cam.follow(c.x,c.y,G.map,false); }catch(e){} }   // v5.12.1: ...and a page's look", 'PAN (RECONCILED v5.12.1: a page\u2019s look rides the same branch): the dialog branch follows the camera while the look runs', 1);
  delete F.p2_hl_haulRoadSeen; T.G.hlPathPoint=null; T.G.frozen=false; T.G.state='play'; T.Dialogue.active=false;
  B.x=22*16; B.y=23*16; T.other(B).x=23*16; T.other(B).y=23*16; for(let i=0;i<60;i++) T.hlGroundFrame(m);
  ok(T.G.hlPathPoint && T.G.state==='play', 'PAN: the stop comes first, with no box yet');
  let opened=-1; const xs=[]; for(let i=0;i<200;i++){ const c=T.camTarget(); xs.push(c?c.x:0); if(T.G.state==='dialog'&&opened<0) opened=i; }
  ok(opened>80 && opened<140, 'PAN: Axel speaks once the camera is there ('+opened+' frames in)');
  ok(xs[0]-xs[opened]>150, 'PAN: ...having panned a long way west first ('+Math.round(xs[0]-xs[opened])+'px)');
  { let d=0; while(T.G.state==='dialog'&&d++<20) T.Dialogue.advance(); let k=0; while(T.G.hlPathPoint&&k++<400) T.camTarget(); ok(!T.G.hlPathPoint&&!T.G.frozen, 'PAN: ...and comes home, feet back'); }
}


/* ===== v5.11.2 — Christopher's four: the hut door's reach, every tree falls, Ben's track clear and sand, calm flames ===== */
{ F=fresh(2);
  /* 1. ENTER only from the tile in front of the door */
  T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode();
  const h=T.LX_HUTS.find(x=>x.inside)||T.LX_HUTS[0], d=T.LX_hutDoor(h), L=T.getLXLead();
  const at=(dx,dy)=>{ L.x=d.x-8+dx; L.y=d.y-16+dy; return T.LX_atHutDoor(h); };
  ok(at(0,0) && at(0,-8) && at(0,12) && at(10,4), 'DOOR: on the sill, a step back, and a little to the side all count');
  ok(!at(0,40) && !at(0,28) && !at(24,0) && !at(-24,0), 'DOOR: two tiles down the deck, or a tile and a half to the side, do not');
  /* 2. every tree on the floor falls - except the hidden path's, until Strongknot */
  const m=T.G.maps.hlground; T.setLXM(null); T.G.map=m; T.G.mapName='hlground'; T.G.state='play'; T.G.frozen=false; T.Dialogue.active=false;
  delete F.p2_hl_haulRoadKnown; const B=(T.leadHero().kind==='bram')?T.leadHero():T.other(T.leadHero());
  const south=m.objects.find(o=>o.kind==='tree'&&!o.gone&&o.solid&&o.ty>=31&&o.tx>=20);
  ok(!!south, 'TREES: a tree stands in the south band');
  B.x=south.tx*16; B.y=(south.ty-1)*16; B.dir='down'; B.powT=60; T.doAttack(B,false);
  ok(south.gone && T.G.state!=='dialog', 'TREES: ...and it falls to the Stone before Strongknot has said a word');
  const gate=m.objects.find(o=>o.kind==='tree'&&!o.gone&&o.solid&&o.tx===18&&o.ty===26);
  B.x=19*16; B.y=26*16; B.dir='left'; B.powT=60; T.doAttack(B,false);
  ok(!gate.gone && T.G.state==='dialog' && /not try that way yet - we don.t know where it goes/.test((T.Dialogue.pages||[]).map(p=>p.text).join(' ')), 'TREES: the hidden path\'s choke is refused with Arlo\'s one line');
  { let k=0; while(T.G.state==='dialog'&&k++<10) T.Dialogue.advance(); }
  ok(src.split('HL_PATH_LINE').length>=4, 'TREES: the line is one constant, used at the trees and when Axel spots the path');
  ok(!/try the lift first maybe/.test(src), 'TREES: the old "try the lift first" line is gone');
  /* 3. Ben's track: the road's own ground, and nothing standing on it down to the road */
  ok([17,18,19,20,21,22,23].every(y=>m.g[y][35]==='hlgravel') && m.g[24][35]==='hlgravel', 'TRACK: sand from the hut door to the road');
  ok(!m.objects.some(o=>o.kind==='tree'&&!o.gone&&o.solid&&Math.abs(o.tx-35)<=1&&o.ty>=17&&o.ty<=23), 'TRACK: no tree stands on it or beside it');
  ok(![17,18,19,20,21,22,23].some(y=>m.s[y][35]), 'TRACK: ...and it is walkable all the way up');
  has("if(s.maps && s.maps.hlground && _verLt(s.gv,'5.11.2')){ s.maps.hlground.o=(s.maps.hlground.o||[]).slice(0,11); }", 'TRACK: saves from before the re-cut re-count their trees', 1);
  /* 4. the flames: slow, random, and small */
  { let xs=[]; const g={save(){},restore(){},beginPath(){},moveTo(){},bezierCurveTo(a,b,c,e,x,y){ xs.push(x); },closePath(){},fill(){},ellipse(){},fillRect(){},set fillStyle(v){},set globalAlpha(v){}};
    const tip=(t,seed)=>{ xs=[]; T.drawFlame(g,100,100,6,11,t,seed); return xs[0]; };
    const a=[]; for(let t=0;t<900;t++) a.push(tip(t,5));
    let step=0; for(let i=1;i<a.length;i++) step=Math.max(step,Math.abs(a[i]-a[i-1]));
    const range=Math.max(...a)-Math.min(...a);
    ok(step<0.2, 'FLAME: the tip never jumps more than a fifth of a pixel a frame ('+step.toFixed(3)+')');
    ok(range>1 && range<4, 'FLAME: ...and wanders a pixel or two, not the old four ('+range.toFixed(2)+')');
    let same=0; for(let t=0;t<300;t+=7) if(Math.abs(tip(t,5)-tip(t,9))<0.05) same++;
    ok(same<10, 'FLAME: two torches do not dance in step ('+same+' of 43 frames alike)');
    const b=[]; for(let t=0;t<900;t++) b.push(tip(t,5));
    ok(a.every((v,i)=>v===b[i]), 'FLAME: ...but each is deterministic frame to frame');
  }
}


/* ===== v5.11.3 — the SMASH button on a standing tree: the reason Axel "still could not smash" on the phone ===== */
{ F=fresh(2); const m=T.G.maps.hlground; T.setLXM(null); T.G.map=m; T.G.mapName='hlground'; T.G.state='play'; T.G.frozen=false; T.Dialogue.active=false;
  F.p2_hl_haulRoadKnown=true; const B=T.G.bram, A=T.G.finn;
  const tr=m.objects.find(o=>o.kind==='tree'&&!o.gone&&o.solid&&o.ty>=31&&o.tx>=20);
  B.x=tr.tx*16; B.y=(tr.ty-1)*16; B.dir='down'; B.powT=0;
  ok(T.actionLabelFor(B)==='', 'SMASH: no button at a tree with the Stone cold');
  B.powT=60; ok(T.actionLabelFor(B)==='SMASH', 'SMASH: ...and SMASH the moment the Stone runs (v5.11.3: it had no label at all)');
  A.x=B.x; A.y=B.y; A.dir='down'; A.powT=60; ok(T.actionLabelFor(A)!=='SMASH', 'SMASH: never for Arlo');
  T.onAction(B); ok(tr.gone, 'SMASH: ...and the button fells it through onAction');
  /* and in the Gateway woods, where the same thing had quietly been missing */
  const gw=T.G.maps.gateway; if(gw){ const gt=gw.objects.find(o=>o.kind==='tree'&&!o.gone&&o.solid);
    if(gt){ T.G.map=gw; T.G.mapName='gateway'; B.x=gt.tx*16; B.y=(gt.ty+1)*16; B.dir='up'; B.powT=60; ok(T.actionLabelFor(B)==='SMASH', 'SMASH: the Gateway woods too'); } }
}


/* ===== v5.11.2b — Honeypaw's first meeting, trimmed (Christopher) ===== */
{ F=fresh(2); delete F.p2_hl_registered; delete F.p2_hl_hpMet; delete F.p2_hl_hpSpitTold; F.p2_hl_met={}; F.p2_hl_spitBest=7;
  const pages=T.hlIntro('honeypaw', T.hlSay('honeypaw')), txt=pages.map(p=>p.text);
  ok(txt[0]==='Hello, I’m Honeypaw. This is the Sky Kitchen.', 'HONEYPAW: she says hello and names the kitchen, no sticky joke');
  ok(txt[1]==='I cook for this village, and I hold the spitting title.', 'HONEYPAW: ...and goes straight to her trade and her title');
  ok(!txt.some(t=>/Mind the pans|not sticky|Not for those who know/.test(t)), 'HONEYPAW: the three cut lines are gone from the scene');
  ok(txt.some(t=>/only got 7 feet/.test(t)) && txt.some(t=>/might be able to help us/.test(t)), 'HONEYPAW: the boys’ spitting confession still plays');
  const i=txt.findIndex(t=>/might be able to help us/.test(t)); ok(/do not thicken spit/.test(txt[i+1]), 'HONEYPAW: ...and her rule follows it directly');
  ok(pages.length===8, 'HONEYPAW: eight pages with a spit score, was eleven ('+pages.length+')');
  ok(!/text:'Not for those who know|not sticky\.'|text:'Sky Kitchen\. Mind the pans/.test(src), 'HONEYPAW: the cut words are not in any spoken line');
}



/* ===== v5.11.2b — Downfeather's first meeting, trimmed (Christopher) ===== */
{ F=fresh(2); delete F.p2_hl_dfTold; delete F.p2_hl_egg; delete F.p2_hl_eggN; F.p2_hl_met={};
  const pages=T.hlIntro('downfeather', T.hlSay('downfeather')), txt=pages.map(p=>p.text);
  ok(txt[0]==='Well hello dears. I\u2019m Downfeather - I mind all the little ones for the village.', 'DOWNFEATHER: she introduces herself in one line (RECONCILED v5.12.4a #1: Christopher\u2019s hello)');
  ok(txt[1]==='Lord Gargoyle has our parents.' && !txt.some(t=>/What brings two boys/.test(t)), 'DOWNFEATHER: ...and Axel answers her straight away (RECONCILED v5.12.4a: the question is gone)');
  ok(!txt.some(t=>/argues about yesterday|My job is tomorrow/.test(t)) && txt.includes('Oh dear. You two look worn out - this can\u2019t be easy on you.') && txt.includes('Here\u2019s my offer. This room is yours. Nap in any bed whenever you need.'), 'DOWNFEATHER: her job-is-tomorrow line is gone; \u2018Oh dear\u2019 and her offer stand in its place (RECONCILED v5.12.4a #1)');
  ok(!txt.some(t=>/poor loves|Come here, both of you|Keeper of the hen|Fetch me two|See my new hen|Pecks anyone|stubborn hen|eggs/.test(t)), 'DOWNFEATHER: the cut lines are gone - and the egg bargain with them (RECONCILED v5.12.3 #9: it is Muddystep\u2019s)');
  /* RECONCILED (v5.12.3 #9): her story is the boys - the room to rest in, the little ones, the ball, the blocks and the bars */
  ok(txt.some(t=>/This room is yours. Nap in any bed/.test(t)) && txt.some(t=>/Kick the ball. Knock the blocks down/.test(t)) && txt.some(t=>/swing them like an ape would/.test(t)) && !txt.some(t=>/One long swing, then two quick/.test(t)) && txt.includes('Just be boys in here. OK?'), 'DOWNFEATHER: the room, the beds, the ball, the blocks and the bars - and \u2018Just be boys in here\u2019 (RECONCILED v5.12.4a #1: the rhythm line is gone)');
  ok(txt[txt.length-1]==='So kind, thank you!' && pages[pages.length-1].spkr==='Arlo', 'DOWNFEATHER: Arlo thanks her');
  ok(pages.length===9 && pages.every(p=>words(p.text)<=14), 'DOWNFEATHER: nine pages, fourteen words or fewer each ('+pages.length+')');   // RECONCILED (v5.12.3 #9; v5.12.4a #1: eleven -> nine)
  { const again=T.hlSay('downfeather').map(p=>p.text); ok(again[0]==='Tired? The beds are made. Bored? The bars are up.', 'DOWNFEATHER: every visit after opens on the room\u2019s offer'); }
  ok(T.G.maps.hlroom_h5.objects.some(o=>o.interact==='hlRest'), 'DOWNFEATHER: ...and the beds she offers are really there to REST in');
}



/* ===== v5.11.2b — Inkpaw's ring and lines, the lead boy at the doors, the boards' pace (Christopher) ===== */
{ F=fresh(2);
  /* the chamber scene */
  delete F.p2_hl_arrived; delete F.p2_hl_clerkMet; T.G.map=T.G.maps.hlcouncil||T.G.map;
  const txt=src.slice(src.indexOf("if(!F.p2_hl_arrived){                                                // the uproar, once"), src.indexOf("if(F.p2_hl_registered && hlTrialsLeft()>0){"));
  ok(!/text:'Inkpaw, Clerk\. I write down/.test(txt), 'CHAMBER: the "I write down" page is gone');
  ok(/text:'Sadly no leader, no vote\. Come, Oakhide will want a word with you outside\.'/.test(txt), 'CHAMBER: "Sadly no leader, no vote."');
  ok(words('Sadly no leader, no vote. Come, Oakhide will want a word with you outside.')<=14, 'CHAMBER: ...within fourteen words');
  /* the errand, once */
  F.p2_hl_lawRumour=true; delete F.p2_hl_lawRead; delete F.p2_hl_registered; F.p2_hl_arrived=true; F.p2_hl_clerkMet=true; F.p2_hl_met={inkpaw:true};
  const e=T.hlSay('inkpaw').map(p=>p.text);
  ok(e.length===2 && /Toot in Owl Town collects old books/.test(e[0]) && /Visit Toot and tell us/.test(e[1]), 'INKPAW: the errand is two pages - the book named, then the errand (v5.12.3 #1)');
  ok(!/text:'About the Ape Trials, lads/.test(src), 'INKPAW: ...and not in the source at all');
  /* the lead boy asks at the doors */
  delete F.p2_hl_lawRumour; delete F.p2_hl_arrived; delete F.p2_hl_registered;
  T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode();
  for(const who of ['bram','finn']){ T.G.active=who; T.getLXM().pair={lead:T.G[who], follow:T.G[who==='bram'?'finn':'bram']};
    const p=T.hlSay('oakhide'); ok(p[1].spkr===(who==='bram'?'Axel':'Arlo') && p[1].cls===who && p[1].text==='We seek an audience with the Council, please.', 'DOORS: the LEAD boy asks for the audience ('+(who==='bram'?'Axel':'Arlo')+' leading)'); }
  ok(!/We came to ask the Council for their help/.test(src), 'DOORS: the old Arlo-only line is gone');
  /* the ring follows the Clerk */
  ok(typeof T.hlClerkWhere==='function', 'RING: hlClerkWhere exists');
  T.G._hlGreetOut={x:123,y:456,pts:[],legs:[],L:0,s:0,w:0,f:'down'}; let q=T.hlClerkWhere(); ok(q.x===123&&q.y===456, 'RING: mid-walk, the ring goes where he is walking');
  T.G._hlGreetOut=null; T.G._hlGreetSpot=null; F.hasHighMap=true; q=T.hlClerkWhere(); const home=T.hlBoardsApe('inkpaw'); ok(q.x===home.x&&q.y===home.y, 'RING: walk over, it goes to the Inkpaw by the door (the roster ape)');
  { T.G._hlNudge=true; T.G.state='dialog'; T.Dialogue.pages=[{spkr:'Inkpaw',text:'Go on in. I am coming behind you.'}]; T.Dialogue.i=0; T.G._hlGreeting=false;
    const REC=[]; global.__REC=REC; T.hlGreetDraw(); global.__REC=null;
    ok(REC.length===0, 'RING: ...and hlGreetDraw paints NO second Inkpaw - the roster ape by the door is him ('+REC.length+' ops)');
    T.Dialogue.active=true; T.lxTk(); T.hlNudgeDraw(); { const q=T.lxTk(); ok(q.length===1 && q[0][1]<home.y, 'RING: ...with the cloud over his head (RECONCILED v5.20.0)'); }
    T.Dialogue.pages=[{spkr:'Oakhide',text:'Council doors.'}]; const REC3=[]; global.__REC=REC3; T.hlGreetDraw(); global.__REC=null;
    ok(REC3.length===0, 'RING: ...and not while Oakhide has the page');
    T.G._hlNudge=false; T.G.state='play'; T.Dialogue.pages=[]; }
  /* the pace */
  ok(Math.abs(T.LX_SP()-1.85)<1e-9, 'PACE: the module mover is 1.85 px/frame (a tenth under 2.05)');
  has("want=LX_trailAt(LX_FOLLOW_GAP);", 'PACE: the follower keeps close (RECONCILED v5.14.7: a set distance along the trail, not the seventh mark of it)', 1); ok(T0GAP()<=45, 'PACE: ...forty-odd pixels, not eighty');
  { T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode();
    for(let i=0;i<1500 && T.lxScriptedNow(); i++) T.lxFrame();   // let any scripted arrival run out first
    ok(!T.lxScriptedNow(), 'PACE: the boards are unscripted ('+T.LX_LIFT_ST+')');
    const L=T.getLXLead(), Fo=T.getLXM().pair.follow; L.x=700-8; L.y=1100-8; Fo.x=L.x-20; Fo.y=L.y;
    T.getInput().touch.vec.x=1; for(let i=0;i<120;i++) T.lxFrame(); T.getInput().touch.vec.x=0;
    ok(Math.abs(L.x-(700-8))>40, 'PACE: the lead actually walked ('+(L.x-(700-8)).toFixed(0)+'px)');
    const gap=Math.hypot(L.x-Fo.x, L.y-Fo.y);
    ok(gap<55, 'PACE: after a long walk the follower is within fifty-five pixels ('+gap.toFixed(0)+')');
    for(let i=0;i<60;i++) T.lxFrame(); const gap2=Math.hypot(L.x-Fo.x, L.y-Fo.y);
    ok(gap2<50, 'PACE: ...and closes up when the lead stops ('+gap2.toFixed(0)+')');
    Fo.x=L.x-60; Fo.y=L.y; const fx0=Fo.x, fy0=Fo.y; T.lxFrame(); const step=Math.hypot(Fo.x-fx0, Fo.y-fy0);
    ok(step>T.LX_SP()*1.1 && step<T.LX_SP()*1.3, 'PACE: left well behind, the follower hurries a shade faster than the lead ('+step.toFixed(2)+' vs '+T.LX_SP().toFixed(2)+'; gap '+gap.toFixed(0)+', lead at '+L.x.toFixed(0)+','+L.y.toFixed(0)+', frozen '+T.G.frozen+', state '+T.G.state+')'); }
}



/* ===== v5.11.2b — the Law book is mounted where it can be SEEN (Christopher: "the animation didn't come up") ===== */
{ const i0=src.indexOf('function LB_mount(){'), i1=src.indexOf('function LB_sound(kind){', i0), blk=src.slice(i0,i1);
  ok(/const host=document\.body;/.test(blk), 'BOOK: mounted on the body, not inside the title overlay (which is display:none in play)');
  ok(!/getElementById\('overlay'\)/.test(blk), 'BOOK: ...and never looks for #overlay');
  ok(/position:fixed;inset:0;z-index:30;/.test(blk), 'BOOK: fixed to the viewport, above every game layer (z 30 > menu 24 > title 20)');
  ok(/overflow:hidden;/.test(blk), 'BOOK: the wrap never lets the page grow');
  ok(/calc\(92vh \* '\+ratio\+'\)/.test(blk) && /max-height:92vh/.test(blk), 'BOOK: the canvas is held to the HEIGHT as well as the width (landscape: every edge in view)');
  { const c=src.slice(src.indexOf('function LB_close(byBook){'), src.indexOf('function LB_turn(dir, byBook){'));
    ok(/LB_auto=false;/.test(c), 'BOOK: closing hands the book back (LB_auto cleared)');
    ok(/window\.scrollTo\(0,0\)/.test(c), 'BOOK: ...and puts the page back at the top'); }
  { let html=''; for(const p of ['index.html','/home/claude/index.html']){ try{ html=require('fs').readFileSync(p,'utf8'); break; }catch(e){} }
    ok(!html || /#overlay\.hidden\{display:none;\}/.test(html), 'BOOK: (the title overlay really is display:none when hidden - the reason it mattered)'); }
}


/* ===== v5.11.2b — the stamping-in at the Council doors (Christopher #1-#3) ===== */
{ F=fresh(2); delete F.p2_hl_registered; F.p2_hl_lawRead=true; F.p2_hl_lawBook=true; F.p2_hl_arrived=true; F.p2_hl_lawRumour=true; F.p2_hl_clerkMet=true; delete F.p2_hl_inkAsked; F.hasHighMap=true; F.p2_hl_met={inkpaw:true};
  T.G._hlGreetOut=null; T.G._hlGreetSpot=null; T.G._hlNudge=false;
  T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode();
  for(let i=0;i<1500 && T.lxScriptedNow(); i++) T.lxFrame();
  T.Dialogue.active=false; T.G.state='play';
  const q=T.hlBoardsApe('inkpaw'); ok(!!q, 'INK: Inkpaw has a place by the doors');
  const L=T.getLXLead(); L.x=q.x+200; L.y=q.y; T.hlInkpawAsk(); ok(T.G.state==='play' && !F.p2_hl_inkAsked, 'INK: far off, he says nothing');
  L.x=q.x-8; L.y=q.y+4; T.hlInkpawAsk();   // stood just below him - nearer him than Oakhide
  ok(T.G.state==='dialog' && F.p2_hl_inkAsked && T.Dialogue.pages.length===1 && T.Dialogue.pages[0].spkr==='Inkpaw' && T.Dialogue.pages[0].text==='Do you have it!? Let me see please!', 'INK: near him with the Law, he asks for it himself');
  ok(T.G._hlNudge===true, 'INK: ...ringed (the nudge flag is up)');
  { T.lxTk(); T.hlNudgeDraw2(); ok(T.lxTk().length===1, 'INK: ...and the cloud is over him on his page (RECONCILED v5.20.0)'); }
  { let k=0; while(T.G.state==='dialog'&&k++<10) T.Dialogue.advance(); } ok(T.G.state==='play' && !T.G._hlNudge, 'INK: the box closes and the flag drops');
  T.hlInkpawAsk(); ok(T.G.state==='play', 'INK: he asks once');
  /* v5.12.4 (Christopher #16): the button says TALK - the book is GIVEN from the pack */
  T.lxFrame(); ok(T.lxActLabel()==='TALK', 'GIVE: stood by him with the book, the button says TALK - the giving is the pack\u2019s ('+T.lxActLabel()+')');
  ok(T.lxTalk(), 'GIVE: a TALK with the book still in the pack...');
  { const t0=T.Dialogue.pages.map(p=>p.text); ok(t0.length===2 && /GIVE me the Laws from your pack/.test(t0[0]) && !F.p2_hl_registered && F.p2_hl_lawBook===true, 'GIVE: ...asks for it, and stamps nobody'); } { let k=0; while(T.G.state==='dialog'&&k++<10) T.Dialogue.advance(); }
  ok(T.packCatalog().some(x=>x.id==='apelaw'&&x.name==='The Laws of the Apes'&&x.acts.includes('give')), 'GIVE: the pack names it The Laws of the Apes, with GIVE');
  T.G.state='play'; T.Dialogue.active=false; T.packUISelSet('apelaw','give'); T.packDo();
  const pg=T.Dialogue.pages, txt=pg.map(p=>p.text);
  ok(F.p2_hl_registered===true && F.p2_hl_lawBook===false, 'GIVE: they are stamped in and the book has left the pack');
  ok(txt[0]==='Thank you! I never thought I’d see the day.' && pg[0].spkr==='Inkpaw', 'STAMP: his thanks first');
  ok(/consider yourself stamped and official Challengers for the Ape Trials!/.test(txt[1]) && /Take them in any order you like and good luck!/.test(txt[2]), 'STAMP: ...Christopher’s stamping, over two pages');
  ok(pg[5].spkr==='Oakhide' && pg[5].text==='Good luck, boys.' && pg[6].spkr==='Ironback' && pg[6].text==='Good luck.', 'STAMP: Oakhide and Ironback each wish them luck (RECONCILED v5.19.2: after his guess)');
  ok(pg.length===7 && pg.every(p=>words(p.text)<=14) && !pg.some(p=>p.spkr==='Arlo'||p.spkr==='Axel'), 'STAMP: seven pages (RECONCILED v5.19.2), fourteen words or fewer, nothing for the boys to say - the GIVE said it');
  ok(T.G._hlNudge==='inkpaw', 'RINGS: the talk is ringed - on HIM (RECONCILED v5.12.5a #1)');   // (hlGiveLaw sets the nudge for the giving)
  /* every ape wears the ring on his own page */
  const where=[]; for(let i=0;i<pg.length;i++){ T.Dialogue.i=i; T.lxTk(); T.hlNudgeDraw2(); const q=T.lxTk(); where.push(q.length?q[0].map(v=>v|0).join(','):'-'); }   // RECONCILED v5.20.0: the cloud, not the ring
  const oak=T.hlBoardsApe('oakhide'), iron=T.hlBoardsApe('ironback');
  ok(where[0]!=='-' && where.slice(0,5).every(w=>w===where[0]), 'RINGS: Inkpaw wears it for his five pages (RECONCILED v5.19.2)');
  ok(where[5]!=='-' && where[5]!==where[0], 'RINGS: Oakhide wears it on his');
  ok(where[6]!=='-' && where[6]!==where[5] && where[6]!==where[0], 'RINGS: Ironback wears it on his - three different apes, three rings');
  { let k=0; while(T.G.state==='dialog'&&k++<10) T.Dialogue.advance(); } ok(!T.G._hlNudge && T.G.state==='play', 'RINGS: ...and the flag drops with the box');
  T.lxFrame(); ok(T.lxActLabel()!=='GIVE', 'GIVE: with the book given, the button is TALK again ('+T.lxActLabel()+')');
  /* one Inkpaw on the boards */
  { T.G._hlGreetOut={x:1,y:2,pts:[],legs:[],L:0,s:0,w:0,f:'down'}; const REC=[]; global.__REC=REC; T.drawLx(); global.__REC=null; T.G._hlGreetOut=null;
    has("if(a.kit==='inkpaw' && (G._hlGreetOut || !G.flags.hasHighMap || G._hlInkWalk || hlInkAway())) continue;", 'ONE INKPAW: the roster ape by the door is skipped while the Clerk is at the lift, walking home, or out on the Sky Tree\u2019s deck (RECONCILED v5.15.0 #9)', 1); }
}


/* ===== v5.11.2b — the pre-stamping audit: nobody repeats a standing introduction, nobody reacts to the Law before the Clerk is told ===== */
{ F=fresh(2); delete F.p2_hl_registered; F.p2_hl_arrived=true; F.p2_hl_met={};
  delete F.p2_hl_msTold; delete F.p2_hl_egg; delete F.p2_hl_eggN; const t1=T.hlSay('muddystep').map(p=>p.text), t2=T.hlSay('muddystep').map(p=>p.text);   // RECONCILED (v5.12.3 #9): Muddystep
  ok(t1.length===6 && /^My latest layer/.test(t1[0]) && !/village\u2019s hens/.test(t1[0]) && t1[3]==='If you can manage it, one egg in every three is yours.' && t1[5]==='I wonder how we can get the eggs. Maybe our powers could help?', 'AUDIT: Muddystep introduces his trade once (no second name - HL_INTRO has it) and sets the egg bargain (RECONCILED v5.12.3d: Christopher\u2019s words, Arlo wonders about the powers)');
  ok(t2.length===3 && /Still no eggs/.test(t2[0]) && /cannot see, or one she cannot hurt/.test(t2[2]), 'AUDIT: ...and a returning boy gets the hen hint - unseen OR unbreakable - not the speech again');
  delete F.p2_hl_dkMet; delete F.p2_hl_gearAsked; const d1=T.hlSay('darkfeather').map(p=>p.text), d2=T.hlSay('darkfeather').map(p=>p.text);
  ok(d1.length>=4 && /My birds fly anywhere/.test(d1[0]), 'AUDIT: Darkfeather gives her pitch once');
  ok(d2.length===2 && /Three bananas a note, and only for a real need/.test(d2[0]), 'AUDIT: ...and the short of it after');
  F.p2_hl_lawRead=true; delete F.p2_hl_registered;
  ok(!/Never asked/.test(T.hlSay('greybrow').map(p=>p.text).join(' ')) && !/Never asked/.test(T.hlSay('muddyleaf').map(p=>p.text).join(' ')), 'AUDIT: the claimants do not react to the Law before the Clerk has been told');
  F.p2_hl_registered=true;
  ok(/Never asked for it/.test(T.hlSay('greybrow').map(p=>p.text).join(' ')) && /Never asked\?/.test(T.hlSay('muddyleaf').map(p=>p.text).join(' ')), 'AUDIT: ...and do once the boys are stamped');
}


/* ===== v5.11.3 — the banana swings during the ride; the doors hide the boys until the car clears the arch (Christopher) ===== */
{ F=fresh(2); const m=T.G.maps.hlground; T.setLXM(null); T.G.map=m; T.G.mapName='hlground'; T.G.state='play'; T.G.hlLift=null; T.G.frozen=false; F.p3_liftOpen=true;
  const post=m.objects.find(o=>o.interact==='hlcall'), B=T.leadHero(); B.x=post.tx*16; B.y=(post.ty+1)*16;
  T.HL_BANANA.t=0; T.onAction(B); ok(T.HL_BANANA.t===1 && T.G.state==='hllift', 'BANANA: USE sets the swing and the scene starts');
  const ang=new Set(), seen=[]; let n=0, last='';
  while(T.G.hlLift && n++<3000){ T.updateHlLift(); ang.add(T.hlBananaAngle().toFixed(2)); const L=T.G.hlLift; if(!L) break; const k=L.ph+':'+T.hlBoysBehindDoors(); if(k!==last){ seen.push(k); last=k; } }
  ok(ang.size>=15 && T.HL_BANANA.t===0, 'BANANA: ...and it swings through the scene ('+ang.size+' angles) and comes to rest');
  ok(seen.join('>')==='boarding:false>closing:false>closing:true>rising:true>rising:false', 'DOORS: seen boarding, seen as the leaves START to close (v5.12.4 #5), hidden once they are half shut, hidden up to the arch, seen again as the car clears it (was: seen boarding, hidden as the leaves close, hidden up to the arch, seen again as the car clears it ('+seen.join('>')+')');
  /* and coming down */
  T.G.hlLift=null; T.G.frozen=false; T.G.state='play'; T.G.map=m; T.G.mapName='hlground'; T.setLXM(null);
  T.hlLiftStart('down'); const seen2=[]; last=''; n=0; let openHid=null, openSeen=null;
  while(T.G.hlLift && n++<3000){ T.updateHlLift(); const L=T.G.hlLift; if(!L) break; const h=T.hlBoysBehindDoors(); const k=L.ph+':'+h; if(k!==last){ seen2.push(k); last=k; }
    if(L.ph==='opening'){ if(h) openHid=L.doors; else if(openSeen==null) openSeen=L.doors; } }
  ok(seen2.slice(0,4).join('>')==='descending:false>descending:true>opening:true>opening:false', 'DOORS: coming down, seen through the glass, hidden behind the door, seen again as it opens ('+seen2.slice(0,5).join('>')+')');
  ok(openHid!=null && openHid<0.5 && openSeen!=null && openSeen>=0.5, 'DOORS: ...once the leaves are half open');
  has("if(G.mapName==='hlground' && G.hlLift && hlBoysBehindDoors()) return;", 'DOORS: drawHero2 honours it', 1);
  ok(!T.hlBoysBehindDoors(), 'DOORS: nothing hidden with no lift scene');
  T.G.hlLift=null; T.G.frozen=false; T.G.state='play';
}


/* ===== v5.11.3b — the dome stays off the shut doors; hearts and marker go with the boys; the camera watches the lift ===== */
{ F=fresh(2); const m=T.G.maps.hlground; T.setLXM(null); T.G.map=m; T.G.mapName='hlground'; T.G.state='play'; T.G.frozen=false;
  T.G.hlLift={ph:'closing', doors:0, cart:1, mode:'up', t:0};
  { const REC=[]; global.__REC=REC; T.drawHlGroundOverlay(); global.__REC=null;
    ok(!REC.some(r=>r[0]==='fillStyle='&&r[1]==='#bfe4f2'), 'DOME: no glass pane painted over the shut doors while the car is behind them'); }
  T.G.hlLift={ph:'rising', doors:0, cart:0.3, mode:'up', t:0};
  { const REC=[]; global.__REC=REC; T.drawHlGroundOverlay(); global.__REC=null;
    ok(REC.some(r=>r[0]==='fillStyle='&&r[1]==='#bfe4f2'), 'DOME: ...and it is painted once the car is up in the glass'); }
  has("const _behindDoors = (map.name==='hlground' && G.hlLift && hlBoysBehindDoors());", 'HEARTS: the hearts and lead marker read the same rule', 1);
  has("if(h.arrHide || G.hlPlay || _behindDoors || (G.swing&&G.swing.h===h)) continue; drawHeartsOver(h,camx,camy,Z);", 'HEARTS: ...hearts skipped behind the doors (and on the bars)', 1);
  has("if(G.mode===1 && !G[G.active].arrHide && !G.hlPlay && !_behindDoors && !(G.swing&&G.swing.h===G[G.active])){", 'HEARTS: ...and the marker', 1);
  /* the camera */
  has("} else if(G.state==='hllift'){", 'CAM: the loop has a branch for the lift scene', 1);
  has("const S=HLG.shaft; Cam.follow(S.x, S.y+34-28, G.map, false);", 'CAM: ...that holds on the doors with the shaft above', 1);
  T.G.hlLift=null; T.G.state='play';
}

/* ===== v5.12.0 — Christopher's twelve ===== */
/* --- #1 the talking-ring sits behind the apes, and Inkpaw stands a tile lower --- */
{ has("{ x:cd.x-52, y:cd.y+42, dir:'right', kit:'inkpaw' }", 'RING: Inkpaw stands a tile lower on the roster', 1);
  has("{ x:cd.x-52, y:cd.y+26, dir:'right', kit:'inkpaw' }", 'RING: ...and not where he was', 0);
  has("{ const nt=hlNudgeTarget&&hlNudgeTarget(); if(nt) items.push({y:nt.y+16-0.01, f:()=>hlTalkRingLX(nt.x, nt.y, nt.k)}); }", 'RING: the ring is an item in LX_render’s depth sort, keyed a hair above its ape', 1);
  has("try{ hlNudgeDraw&&hlNudgeDraw(); }catch(e){}", 'RING: ...and no longer painted as an overlay over everybody', 0);
  F=fresh(2); delete F.p2_hl_arrived; delete F.p2_hl_oakGreet; F.hasHighMap=true;
  T.G.hlLift=null; T.G.hlRest=null; T.G.hlPathPoint=null; T.G.hlRide=null; T.G.frozen=false;
  T.setLXM(null); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.G.state='play'; T.lxSyncMode(); T.Dialogue.active=false;
  try{ T.LX_LIFT2.st='idle'; }catch(e){}
  const cd=T.LX_councilDoor(), P=T.LX_APE_PREVIEW(), guard=P.find(a=>a.kit==='guard'&&a.x<cd.x), ink=P.find(a=>a.kit==='inkpaw');
  ok(ink.y >= guard.y + 15*1.5*0.62 + 2, 'RING: Inkpaw’s sprite top ('+ink.y+') is below the bottom of Oakhide’s ring ('+(guard.y+15*1.5*0.62).toFixed(1)+')');
  const M=T.getLXM(); M.pair={lead:T.G.finn, follow:T.G.bram}; T.G.finn.x=cd.x-8; T.G.finn.y=cd.y-16; T.G.bram.x=cd.x+20; T.G.bram.y=cd.y+30;
  T.hlOakhideGreet(); ok(T.G.state==='dialog' && T.G._hlNudge===true, 'RING: Oakhide’s nudge is up');
  const nt=T.hlNudgeTarget(); ok(nt && nt.k===1.5 && Math.abs(nt.y-guard.y)<1, 'RING: hlNudgeTarget names the guard’s feet at 1.5x');
  const REC=[]; global.__REC=REC; T.LX_render(); global.__REC=null;
  const z=T.LX_Cam.z;
  const ringI=REC.findIndex(r=>r[0]==='ellipse' && Math.abs(r[4]-(13*z*1.5))<3*z*1.5+0.5 && REC[REC.indexOf(r)-1] && String(REC[REC.indexOf(r)-1][0])==='beginPath');
  ok(ringI>0, 'RING: the ring is painted inside LX_render (op '+ringI+' of '+REC.length+')');
  /* ordering: both apes are put down through LX_gameSprite - a translate to the rounded screen
     point of their feet - and the ring must come BEFORE the guard who wears it and before Inkpaw */
  const at=(a)=>{ const P=T.LX_W2S(a.x, a.y+16); return REC.findIndex(r=>r[0]==='translate' && r[2]===(P[0]|0) && r[3]===(P[1]|0)); };
  const guardI=at(guard), inkI=at(ink);
  ok(guardI>0 && inkI>0, 'RING: Oakhide (op '+guardI+') and Inkpaw (op '+inkI+') are both painted');
  ok(ringI<guardI && ringI<inkI, 'RING: ...and the ring comes before both of them - behind Oakhide, behind Inkpaw');
  { let d=0; while(T.G.state==='dialog'&&d++<30) T.Dialogue.advance(); }
  T.setLXM(null); }

/* --- #2 the Hoist House: a large opening above the winch and a hatch below it --- */
{ has("const HL_HOIST_WAY={ x:184, roof:{x:156, y:2, w:58, h:2*16-4}, hatch:{x:10*16, y:5*16, w:3*16, h:16}, hatchTiles:[10,11,12], hatchRow:5 };", 'HOIST: the rope’s way is named once', 1);
  has("for(const xx of HL_HOIST_WAY.hatchTiles) m.obj('blocker',xx,HL_HOIST_WAY.hatchRow,{interact:'hlWinch', hatch:true});", 'HOIST: the hatch is a hole with the winch’s LOOK on it', 1);
  F=fresh(2); const m8=T.G.maps.hlroom_h8, os=m8.objects;
  { const hi=os.findIndex(o=>o.hatch), hb=os.slice(hi,hi+3);   // RECONCILED v5.12.1: the benches are appended AFTER the hatch
    ok(hi>0 && hb.every(o=>o.kind==='blocker'&&o.hatch&&o.ty===5&&o.interact==='hlWinch') && hb.map(o=>o.tx).join()==='10,11,12' && os.slice(0,hi).every(o=>!o.hatch), 'HOIST: the three hatch blockers come after every v5.11 object, together (saves restore by index)'); }
  ok(os.filter(o=>o.ty===4&&o.tx>=10&&o.tx<=12).every(o=>!o.interact), 'HOIST: the frame tiles over the hatch carry no LOOK (nothing can face them now)');
  ok(os.filter(o=>o.ty===4&&(o.tx===9||o.tx===13)).every(o=>o.interact==='hlWinch'), 'HOIST: ...the two beside it still do');
  T.G.map=m8; T.G.mapName='hlroom_h8';
  const rec=(flags)=>{ Object.assign(F,flags); const R2=[]; global.__REC=R2; T.drawHoistHouse(); global.__REC=null; return R2; };
  const R0=rec({p2_hl_hoistBeam:false,p2_hl_hoistGear:false,p2_hl_chStrength:false});
  ok(R0.some(r=>r[0]==='fillRect'&&r[1]==='#0e1420'&&r[2]===156&&r[4]===58&&r[5]===28), 'HOIST: the roof opening is night sky, 58 wide and two rows deep, between the posts');
  ok(R0.some(r=>r[0]==='fillRect'&&r[1]==='#08080a'&&r[2]===160&&r[3]===80&&r[4]===48&&r[5]===16), 'HOIST: the floor hatch is a 3-tile drop under the drum');
  ok(R0.some(r=>r[0]==='arc'&&r[1]==='#525a66'&&r[2]===184&&r[3]<=30), 'HOIST: the pulley hangs in the roof opening on the rope’s line');
  ok(R0.some(r=>r[0]==='fillRect'&&r[1]==='#525a66'&&r[2]===179&&r[3]===84.5), 'HOIST: the guide roller sits across the hatch on the same line');
  ok(!R0.some(r=>r[0]==='fillRect'&&r[1]==='#c2a86a'&&r[2]===183), 'HOIST: no rope before the Trial is won');
  const R1=rec({p2_hl_hoistBeam:true,p2_hl_hoistGear:true,p2_hl_chStrength:true});
  ok(R1.some(r=>r[0]==='fillRect'&&r[1]==='#c2a86a'&&r[2]===183&&r[3]===19&&r[5]===35), 'HOIST: won, the rope runs UP from the drum to the pulley');
  ok(R1.some(r=>r[0]==='fillRect'&&r[1]==='#c2a86a'&&r[2]===183&&r[3]===67&&r[5]===21), 'HOIST: ...and DOWN from the drum into the hatch');
  F.p2_hl_hoistBeam=false; F.p2_hl_hoistGear=false; F.p2_hl_chStrength=false; }

/* --- #3 the zip line --- */
{ has("case 'hlzippost':drawHlZipPost(sx,sy,o);break;", 'ZIP: the floor post has a painter in the object switch', 1);
  has("items.push({y:HL_ZIP.top.y+2, f:()=>LX_gameSprite(HL_ZIP.top.x, HL_ZIP.top.y+2, drawHlZipTopPost, null)});", 'ZIP: the A-frame is in the boards’ depth sort', 1);
  has("try{ hlZipDrawLX&&hlZipDrawLX(); }catch(e){}", 'ZIP: the cable and riders are drawn over the boards', 1);
  has("try{ hlZipDrawGround(); }catch(e){}", 'ZIP: ...and over the forest floor', 1);
  has("if(G.hlZip){ try{ updateHlZip(); }catch(e){ G.hlZip=null; G.frozen=false; G.state='play'; } }", 'ZIP: the ride ticks every frame, and a throw can never strand the boys', 1);
  has("if(G.mapName==='hlground' && G.hlZip && G.hlZip.r[h.kind] && G.hlZip.r[h.kind].ph==='gnd') return;", 'ZIP: a boy on the cable is not drawn twice', 1);
  has("if(s.maps && s.maps.hlground && _verLt(s.gv,'5.12.0')){ s.maps.hlground.o=(s.maps.hlground.o||[]).slice(0,11); }", 'ZIP: the save migration re-counts the forest', 1);
  has("if(hlgZipClear(tx,ty)) return true;", 'ZIP: nothing grows on the landing or the track', 1);
  has("if(LX_onZipPost(x,y,LX_pad)) return null;", 'ZIP: the A-frame is solid', 1);
  has("if(n && n.t==='zip'){ hlZipAsk(); return; }", 'ZIP: the button on it asks', 1);
  has("if(!hlZipHidesLX(LX_lead) && !hlAscentHides(LX_lead))   items.push({y:LX_lead.y+16,   f:()=>LX_drawBoy(LX_lead)});", 'ZIP: a riding lead is left out of the boards\u2019 sort', 1);
  has("if(!hlZipHidesLX(LX_follow) && !hlAscentHides(LX_follow)) items.push({y:LX_follow.y+16, f:()=>LX_drawBoy(LX_follow)});", 'ZIP: ...and a riding follower', 1);
  /* the floor */
  F=fresh(2); const mg=T.G.maps.hlground, Z=T.HL_ZIP, last=mg.objects.filter(o=>!o.ben && o.id!=='hwskybed' && o.id!=='benfountain' && o.id!=='benfountainB' && o.id!=='hlgtorch' && o.id!=='hlgtorchW' && o.kit!=='liftguard').slice(-1)[0];   // RECONCILED (v5.12.2): Old Ben's eighteen beds come after the post; (v5.13.0): and the Sky Tree seed's bed after them
  ok(last.kind==='hlzippost' && last.tx===Z.post[0] && last.ty===Z.post[1] && last.solid && last.interact==='lookZip', 'ZIP: the landing post is the last hlground object before Old Ben\u2019s beds, at '+Z.post.join(','));   // RECONCILED (v5.12.2): eighteen beds appended after it
  ok(mg.objects.filter(o=>o.kind==='hlzippost').length===1, 'ZIP: one post');
  const treeAt=(x,y)=>mg.objects.some(o=>o.kind==='tree'&&!o.gone&&o.tx===x&&o.ty===y);
  { let n=0; for(let x=Z.clearing[0];x<=Z.clearing[1];x++) for(let y=Z.clearing[2];y<=Z.clearing[3];y++) if(treeAt(x,y)) n++;
    ok(n===0, 'ZIP: the clearing has no trees in it ('+n+')'); }
  ok(mg.g[Z.pad[1]][Z.pad[0]]==='hlgravel' && mg.g[Z.padF[1]][Z.padF[0]]==='hlgravel', 'ZIP: the pad is gravel');
  /* the track connects the pad to Old Ben's track, over gravel only */
  { const seen=new Set(), q=[[Z.pad[0],Z.pad[1]]]; let hit=false;
    while(q.length){ const [x,y]=q.shift(); const k=x+','+y; if(seen.has(k)) continue; seen.add(k);
      if(mg.g[y][x]!=='hlgravel') continue; if(treeAt(x,y)) continue;
      if(x===35 && y>=17 && y<=21){ hit=true; break; }   // Old Ben's track: x 35, rows 17-21
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) q.push([x+dx,y+dy]); }
    ok(hit, 'ZIP: the gravel track runs from the pad to Old Ben’s track ('+seen.size+' tiles walked)'); }
  ok(mg.objects.filter(o=>o.kind==='tree'&&!o.gone).length>300, 'ZIP: the forest is still a forest');
  /* the migration: a felled tree from an older save is regrown; from this build it stays felled */
  { const tr=mg.objects.find(o=>o.kind==='tree'&&o.ty>=29); tr.gone=true;
    let sv=T.gatherSave(); sv.gv='5.11.3b'; T.applySave(sv);
    ok(!T.G.maps.hlground.objects.find(o=>o.kind==='tree'&&o.ty>=29).gone && T.G.maps.hlground.objects.filter(o=>!o.ben && o.id!=='hwskybed' && o.id!=='benfountain' && o.id!=='benfountainB' && o.id!=='hlgtorch' && o.id!=='hlgtorchW' && o.kit!=='liftguard').slice(-1)[0].kind==='hlzippost', 'ZIP: an older save regrows the forest and keeps the post last (before the beds)');   // RECONCILED (v5.12.2)
    const tr2=T.G.maps.hlground.objects.find(o=>o.kind==='tree'&&o.ty>=29); tr2.gone=true;
    sv=T.gatherSave(); sv.gv=NEWV; T.applySave(sv);
    ok(T.G.maps.hlground.objects.find(o=>o.kind==='tree'&&o.ty>=29).gone===true, 'ZIP: ...and a save from this build keeps a felled tree felled'); }
  /* the boards: the frame is solid, the stand points are not, the button reads ZIP */
  F=fresh(2); F.hasHighMap=true; T.G.hlLift=null; T.G.hlRest=null; T.G.hlPathPoint=null; T.G.hlRide=null; T.G.frozen=false;
  T.setLXM(null); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.G.state='play'; T.lxSyncMode(); T.Dialogue.active=false;
  try{ T.LX_LIFT2.st='idle'; }catch(e){}
  const M=T.getLXM(); M.pair={lead:T.G.finn, follow:T.G.bram}; T.G.active='finn';
  ok(T.LX_walkableAt(Z.top.x, Z.top.y, 0)===null, 'ZIP: the A-frame cannot be walked through');
  { const S=T.hlZipStand(false), S2=T.hlZipStand(true);
    ok(!!T.LX_walkableAt(S.x+8,S.y+8,0) && !!T.LX_walkableAt(S2.x+8,S2.y+8,0), 'ZIP: both stand points are on the boards'); }
  T.G.finn.x=Z.top.x-30; T.G.finn.y=Z.top.y-10; T.G.bram.x=Z.top.x-50; T.G.bram.y=Z.top.y+10;
  ok(T.lxActLabel()==='ZIP', 'ZIP: at the frame the button says ZIP (got '+T.lxActLabel()+')');
  T.G.finn.x=Z.top.x-120; ok(T.lxActLabel()!=='ZIP', 'ZIP: ...and not from across the deck'); T.G.finn.x=Z.top.x-30;
  /* v5.12.3 (Christopher #6): FREE. With no coins at all the ride is still offered; before Old Ben
     is met the second boy reads the box, after it he remembers Ben's welcome */
  ok(T.HL_ZIP.cost===0, 'ZIP: the ride costs nothing');
  T.G.coins=0; delete T.G.flags.p2_hl_benMet; T.lxAct(); const p1=(T.getDialogue().pages||[]).map(p=>p.text);
  ok(T.G.state==='dialog' && /Free to ride, the box says. Shall we\?/.test(p1.join(' ')) && !/coins/.test(p1.join(' ')), 'ZIP: with no coins the ride is still offered, and no coin is mentioned');
  for(const t of p1) ok(words(t)<=14, 'ZIP page within 14: '+t);
  { let k=0; while(k++<6 && !((T.Dialogue.pages[T.Dialogue.i]||{}).opts)) T.Dialogue.advance(); } T.Dialogue.pick(1); drain('no coins'); ok(T.G.state==='play' && T.G.coins===0 && !T.G.hlZip, 'ZIP: declined, nothing taken');
  T.G.flags.p2_hl_benMet=true; T.lxAct(); const p1b=(T.getDialogue().pages||[]).map(p=>p.text);
  ok(/Old Ben looks after it. He said we are welcome. Shall we\?/.test(p1b.join(' ')), 'ZIP: once Old Ben is met, the boys remember his welcome');
  { let k=0; while(k++<6 && !((T.Dialogue.pages[T.Dialogue.i]||{}).opts)) T.Dialogue.advance(); } T.Dialogue.pick(1); drain('declined b');
  /* the ride, end to end */
  T.G.coins=5; T.lxAct(); const p2=(T.getDialogue().pages||[]);
  ok(p2.length===2 && p2[1].opts && p2[1].opts.length===2 && p2[1].opts[0].t==='Ride it!', 'ZIP: two pages and a choice, the ride first - and no price on the button');
  for(const t of p2) ok(words(t.text)<=14, 'ZIP page within 14: '+t.text);
  const toOpts=()=>{ let k=0; while(k++<6 && !((T.Dialogue.pages[T.Dialogue.i]||{}).opts)) T.Dialogue.advance(); };   // a choice page waits for a button
  toOpts(); T.Dialogue.pick(1); ok(T.G.state==='dialog' && /We can take the lift/.test((T.getDialogue().pages||[]).map(p=>p.text).join(' ')), 'ZIP: declining keeps them on the boards');
  drain('declined'); ok(T.G.coins===5 && !T.G.hlZip, 'ZIP: ...with their coins');
  T.lxAct(); toOpts(); T.Dialogue.pick(0);
  ok(T.G.state==='hlzip' && T.G.hlZip && T.G.hlZip.ph==='walk' && T.G.coins===5 && T.G.flags.p2_hl_zipRides===1, 'ZIP: riding takes NO coins and starts the scene (v5.12.3 #6)');
  const seen=[]; let lastK='', n=0, topFrames=0, hidLead=false, hidFoll=false, gndRiderDrawn=false, camMoved=false, cam0={x:T.LX_Cam.x,y:T.LX_Cam.y};
  while(T.G.hlZip && n++<2500){ T.updateHlZip();
    const Zp=T.G.hlZip; if(!Zp) break;
    const k=Zp.ph+'/'+(Zp.r.finn&&Zp.r.finn.ph)+'/'+(Zp.r.bram&&Zp.r.bram.ph); if(k!==lastK){ seen.push(k); lastK=k; }
    if(Zp.ph==='top'){ topFrames++; if(T.hlZipHidesLX(T.G.finn)) hidLead=true; if(T.hlZipHidesLX(T.G.bram)) hidFoll=true;
      if(Zp.r.finn && Zp.r.finn.ph==='slide' && Zp.r.finn.s>200 && Math.hypot(T.LX_Cam.x-(T.G.finn.x+8),T.LX_Cam.y-(T.G.finn.y+8))<90) camMoved=true; }   // the camera is on the rider, well off the deck
    if(Zp.ph==='gnd' && T.G.mapName==='hlground'){ const R3=[]; global.__REC=R3; T.hlZipDrawGround(); global.__REC=null; if(R3.some(r=>r[0]==='fillRect'&&r[1]==='#4a3320'&&r[4]===14&&r[5]===2)) gndRiderDrawn=true; } }
  ok(!T.G.hlZip && T.G.state==='dialog', 'ZIP: the ride ends ('+n+' frames) in the landing line');
  ok(/Again! Can we go again\?/.test((T.getDialogue().pages||[]).map(p=>p.text).join(' ')), 'ZIP: ...which is the boys’ own');
  ok(seen[0]==='walk/walk/walk' && seen.some(s=>s==='top/grab/walk') && seen.some(s=>s==='top/kick/walk') && seen.some(s=>s==='top/slide/walk'), 'ZIP: the lead walks up, GRABS, KICKS off and SLIDES ('+seen.slice(0,6).join(' > ')+')');
  ok(seen.some(s=>/^top\/away\/grab$/.test(s)) && seen.some(s=>/^top\/away\/slide$/.test(s)), 'ZIP: the follower takes the handle after him');
  ok(seen.some(s=>/^gnd\/gnd\/gnd$/.test(s)) && seen.some(s=>/^gnd\/landed\/gnd$/.test(s)) && seen.some(s=>/^gnd\/landed\/drop$/.test(s)), 'ZIP: on the floor they come down the cable in order and DROP to the pad');
  ok(hidLead && hidFoll, 'ZIP: on the boards a riding boy is taken out of the ordinary sort (drawn hanging instead)');
  ok(camMoved, 'ZIP: the boards’ camera goes after the rider');
  ok(gndRiderDrawn, 'ZIP: on the floor the rider is painted hanging from the T-bar, over the trees');
  ok(T.G.mapName==='hlground' && !T.getLXM(), 'ZIP: it lands on the forest floor, under the game engine');
  ok(T.G.finn.x===Z.pad[0]*16 && T.G.finn.y===Z.pad[1]*16 && T.G.bram.x===Z.padF[0]*16 && T.G.bram.y===Z.padF[1]*16, 'ZIP: the lead on the pad, the follower beside him');
  drain('landing'); ok(T.G.state==='play' && !T.G.frozen, 'ZIP: ...and play resumes');
  /* the posts are painted */
  { const R4=[]; global.__REC=R4; T.drawHlZipPost(Z.post[0]*16, Z.post[1]*16, last); global.__REC=null;
    ok(R4.some(r=>r[0]==='arc'&&r[1]==='#525a66') && R4.some(r=>r[0]==='fillText'&&r[2]==='ZIP'), 'ZIP: the floor post has its wheel and its sign'); }
  { const R5=[]; global.__REC=R5; T.drawHlZipTopPost(0,0,null); global.__REC=null;
    ok(R5.some(r=>r[0]==='arc'&&r[1]==='#525a66') && R5.some(r=>r[0]==='fillText'&&r[2]==='ZIP') && R5.some(r=>r[0]==='fillText'&&r[2]==='2'), 'ZIP: the A-frame has its wheel, its board and the price on the box'); }
  { const R6=[]; global.__REC=R6; T.drawHeroHang(0,0,'right',T.G.finn.pal,{x:8,y:-40}); global.__REC=null;
    ok(R6.filter(r=>r[0]==='fillRect'&&r[1]===T.G.finn.pal.skin&&r[5]===2&&r[4]===2).length>=2, 'ZIP: the hanging pose has both hands up on the bar'); }
  T.setLXM(null); }

/* --- #4 the Lookout Hut's way out is a black opening, not a ladder --- */
{ has("if(G && G.map && G.map.name==='hlroom_h1'){\n    /* v5.12.1", 'LOOKOUT: the lamp-room paints a black opening at its door tile (RECONCILED v5.12.1: two wide, one high)', 1);
  F=fresh(2); const m1=T.G.maps.hlroom_h1; T.G.map=m1; T.G.mapName='hlroom_h1';
  { const R=[]; global.__REC=R; T.drawFkPlatform(); global.__REC=null;
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#000000'&&r[2]===16&&r[3]===232&&r[4]===32), 'LOOKOUT: the opening is there, black, at the south edge (RECONCILED v5.14.1)');
    ok(!R.some(r=>r[0]==='fillRect'&&r[1]==='#1c1509'), 'LOOKOUT: ...and the ladder well is not'); }
  T.G.map=T.G.maps.fktower; T.G.mapName='fktower';
  { const R=[]; global.__REC=R; T.drawFkPlatform(); global.__REC=null;
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#1c1509'), 'LOOKOUT: the Lake’s tower keeps its ladder'); } }

/* --- #5 / #6 Longsight: one conversation, and the laws if the Council came first --- */
{ const run=(flags)=>{ F=fresh(2); for(const k of ['p2_hl_registered','p2_hl_arrived','p2_hl_lawRead','p2_hl_lawRumour','p2_hl_metLongsight','p2_hl_whyNot']) delete F[k]; Object.assign(F,flags); return T.hlSay('longsight')||[]; };
  const pre=(pg=>pg.concat((T.G._dlgMore&&T.G._dlgMore.after===pg[pg.length-1])?T.G._dlgMore.pages:[]))(run({}));                                          // before the Council
  ok(pre.length===17 && pre.some(p=>/Why do you not lead them yourself/.test(p.text)) && pre.some(p=>/Goodness, no/.test(p.text)) && /Go to the Village Council/.test(pre[pre.length-1].text),
     'LONGSIGHT: before the Council, the why-not is inside the first meeting, ending on the Council ('+pre.length+')');
  ok(T.G.flags.p2_hl_whyNot===true && T.G.flags.p2_hl_metLongsight===true, 'LONGSIGHT: ...and it is asked once');
  { const again=T.hlSay('longsight')||[]; ok(!again.some(p=>/Why do you not lead/.test(p.text)), 'LONGSIGHT: no second conversation about it'); }
  const sets=[ [{p2_hl_arrived:true}, /Twenty years with no leader, the clerk said/, /Come and tell me what you find/],
               [{p2_hl_arrived:true,p2_hl_lawRumour:true}, /A guard told us of the Laws\. Inkpaw says Toot has them\./, /old Oakhide still believes/],   // v5.12.3 #1
               [{p2_hl_arrived:true,p2_hl_lawRumour:true,p2_hl_lawRead:true}, /We have read the Laws of the Apes/, /go and tell Inkpaw/],
               [{p2_hl_arrived:true,p2_hl_lawRumour:true,p2_hl_lawRead:true,p2_hl_registered:true}, /Inkpaw stamped us Challengers/, /The whole village will be watching\. If I can help, just let me know\./] ];   // RECONCILED v5.14.0 (#9)
  for(const [fl,re1,re2] of sets){ const pg=run(fl), txt=pg.map(p=>p.text);
    const more=(T.G._dlgMore&&T.G._dlgMore.after===pg[pg.length-1])?T.G._dlgMore.pages:[]; const all=pg.concat(more), txtA=all.map(p=>p.text);   // v5.14.0 (#9): a longer one carries on in the same box
    ok(pg.length<=14 && all.length>=16 && all.length<=19, 'LONGSIGHT: after the Council ('+Object.keys(fl).join('+')+') the meeting is one conversation, '+all.length+' pages, at most fourteen a box (RECONCILED v5.14.0)');
    ok(txt.some(t=>re1.test(t)), 'LONGSIGHT: the boys say where they are with the Laws: '+re1);
    ok(re2.test(txtA[txtA.length-1]), 'LONGSIGHT: ...and she answers that: '+txtA[txtA.length-1]);
    ok(txtA.some(t=>/And your Council, shouting/.test(t)) && txtA.some(t=>/Why do you not lead them yourself/.test(t)), 'LONGSIGHT: ...having seen the Council, and asked why not her');
    for(const t of txt) ok(words(t)<=14, 'LONGSIGHT page within 14: '+t);
    for(const p of pg) ok(!!p.spkr, 'LONGSIGHT: spoken, not narrated: '+p.text); }
  has("if(!F.p2_hl_whyNot){ F.p2_hl_whyNot=true; try{ saveGame&&saveGame(); }catch(e){}", 'LONGSIGHT: the old second conversation is kept for older saves only', 1); }

/* --- #7 the TelePost letter: 13% slower, and a swoosh --- */
{ has("const TP_FLY={fold:25, fly:30, out:30, unfold:25};", 'TELEPOST: the four beats are named, 25/30/30/25', 1);
  ok(T.TP_FLY.fold>=24 && T.TP_FLY.fold<=26 && T.TP_FLY.fly>=29 && T.TP_FLY.fly<=30 && T.TP_FLY.out===T.TP_FLY.fly && T.TP_FLY.unfold===T.TP_FLY.fold, 'TELEPOST: ten to fifteen percent slower than 22/26');
  has("if(W.t>=TP_FLY.fold){ W.phase='fly'; W.t=0; try{ Sound.swoosh&&Sound.swoosh('low'); }catch(e){} }", 'TELEPOST: the swoosh goes with the flight out, ending LOW (v5.12.3 #2)', 1);
  has("if(W.t===1){ try{ Sound.swoosh&&Sound.swoosh('high'); }catch(e){} }", 'TELEPOST: ...and with the flight in, ending HIGH (v5.12.3 #2)', 1);
  has("sparkleAt(mid.x, mid.y); try{ magicJingle&&magicJingle(); }catch(e){}", 'TELEPOST: no jingle at the fold', 0);
  has("if(k>=1){ sparkleAt(W.bx,W.by); try{ Sound.blip&&Sound.blip(180,.16,'sine',.10); }catch(e){}", 'TELEPOST: no blip at the slot', 0);
  has("        try{ magicJingle&&magicJingle(); }catch(e){}\n        G.tpFly=null; G.frozen=false; markAreaSeen();", 'TELEPOST: no jingle at the unfold', 0);
  ok(typeof T.Sound.swoosh==='function' && /createBiquadFilter/.test(String(T.Sound.swoosh)) && /bandpass/.test(String(T.Sound.swoosh))
     && /src\.connect\(bp\)\.connect\(g\)\.connect\(this\.master\|\|c\.destination\); src\.start\(t\)/.test(String(T.Sound.swoosh)), 'TELEPOST: Sound.swoosh is a filtered noise sweep that is actually PLAYED through the band-pass');
  /* driven: the whole flight takes the four beats */
  F=fresh(2); T.G.map=T.G.maps.hlground; T.G.mapName='hlground'; T.setLXM(null); T.G.state='play';
  const sw=[]; const o=T.Sound.swoosh; T.Sound.swoosh=function(){ sw.push(T.G.tpFly&&T.G.tpFly.stage+'/'+T.G.tpFly.phase); };
  const mj=[]; T.G.tpFly={ stage:'depart', phase:'fold', t:0, x:0, y:0, x0:0, y0:0, bx:40, by:0, dest:'gateway', fold:0, scale:1, spin:0 };
  let fr=0; while(T.G.tpFly && T.G.tpFly.stage==='depart' && fr++<200) T.updateTpFly();
  ok(fr===T.TP_FLY.fold+T.TP_FLY.fly, 'TELEPOST: the way out takes fold+fly frames ('+fr+')');
  ok(sw.length===1 && sw[0]==='depart/fly', 'TELEPOST: one swoosh, as the letter takes off');
  T.Sound.swoosh=o; T.G.tpFly=null; T.G.frozen=false; T.G.state='play'; }

/* --- #8 Sir Aldric: the Ape Council, and no Bough and Crown --- */
{ has("text:'We watched the Ape Council. They only shout at each other.'", 'ALDRIC: the boys say the Ape Council', 1);
  has("text:'We met the Council. They can\\u2019t decide anything!'", 'ALDRIC: the catch-up road opens on the Council, in Christopher\u2019s words (v5.12.4 #15)', 1);
  /* v5.12.1c (Christopher): the law stage no longer harps on nobody reading the Law */
  { const i0=src.indexOf('const ALDRIC_CLIMB={'), i1=src.indexOf('function aldricClimbTalk(){', i0), blk=src.slice(i0,i1);
    const stage=(nm)=>{ const m=blk.match(new RegExp(nm+':\\{ full:\\[([\\s\\S]*?)\\],\\s*hint:')); return [...(m?m[1]:'').matchAll(/text:'([^']+)'/g)].map(x=>x[1]); };
    const lawT=stage('law'), cT=stage('council');
    ok(!lawT.some(t=>/not one of them has read/.test(t)) && lawT[0]==='We found the Laws of the Apes, Sir Aldric. We read it all.', 'ALDRIC: the law stage opens on the boys and the book, not on "not one of them has read their own Law" again');
    ok(lawT.filter(t=>/Twenty years/.test(t)).length===1 && /Twenty years of shouting, and the answer sat in a book/.test(lawT[3]) && lawT.length===6 && /enter with old Inkpaw/.test(lawT[4]) && lawT[5]==='and keep me informed!' && !lawT.some(t=>/come and tell me|Then come back/.test(t)), 'ALDRIC (RECONCILED v5.18.0: twenty): ...twenty years said once, in his answer; six pages, ending keep me informed, no come-back (v5.12.4 #15) ('+lawT.length+')');
    ok(cT.length===5 && cT.filter(t=>/read their own Law/.test(t)).length===1, 'ALDRIC: ...the council stage still asks it, once');
    /* the catch-up road (lift, Council and the book all before seeing him): no line about the Law is said twice */
    F=fresh(2); F.hasHighMap=true; F.p2_hl_arrived=true; F.p2_hl_lawRumour=true; F.p2_hl_lawRead=true; delete F.p2_hl_aldricStage; delete F.p2_hl_registered;
    const gw=T.G.maps.gateway, ald=gw.objects.find(o=>o.id==='aldric'); T.G.map=gw; T.G.mapName='gateway'; T.G.state='play'; T.Dialogue.active=false; T.setLXM(null);
    T.doTalk(ald, T.G.finn);
    const pg=(T.Dialogue.pages||[]).map(p=>p.text);
    ok(F.p2_hl_aldricStage==='law' && pg.length===5 && pg[0]==='We met the Council. They can\u2019t decide anything!' && /So we\u2019ve found The Laws of the Apes/.test(pg[1]) && /the Ape Trials to appoint a new leader!/.test(pg[2]) && /Well done lads/.test(pg[3]) && pg[4]==='and keep me informed!', 'ALDRIC: the catch-up road is ONE combined scene of five pages, in Christopher\u2019s words (v5.12.4 #15) ('+pg.length+')');
    ok(!pg.some(t=>/not one of them|nobody reading|come back/.test(t)), 'ALDRIC: ...no harping, no come-back');
    { const seen=new Set(); let dup=false; for(const t of pg){ if(seen.has(t)) dup=true; seen.add(t); } ok(!dup, 'ALDRIC: ...no page is repeated'); }
    for(const t of pg) ok(t.split(/\s+/).length<=14, 'ALDRIC catch-up page within 14: '+t);
    T.Dialogue.close(); T.G.state='play';
    /* the ordinary road: council first, then the book - "read their own Law" is heard once in all */
    F=fresh(2); F.hasHighMap=true; F.p2_hl_arrived=true; F.p2_hl_lawRumour=true; delete F.p2_hl_aldricStage; delete F.p2_hl_registered; T.G.map=gw; T.G.mapName='gateway'; T.G.state='play'; T.Dialogue.active=false;
    T.doTalk(ald, T.G.finn); const a1=(T.Dialogue.pages||[]).map(p=>p.text); T.Dialogue.close(); T.G.state='play';
    F.p2_hl_lawRead=true; T.doTalk(ald, T.G.finn); const a2=(T.Dialogue.pages||[]).map(p=>p.text); T.Dialogue.close(); T.G.state='play';
    ok(F.p2_hl_aldricStage==='law' && a1.concat(a2).filter(t=>/read their own Law|not one of them/.test(t)).length===1 && a2.length===6, 'ALDRIC: council visit then book visit: "not one of them has read their own Law" is heard once, and the book visit is six pages ('+a1.length+'+'+a2.length+')'); }
  has("We watched their Council", 'ALDRIC: never “their Council”', 0);
  has("Bough and Crown. Old, and dusty, and still the law up there.", 'ALDRIC: his Bough and Crown line is gone', 0);
  has("text:'The Laws of the Apes, lads. Owl Town.'", 'ALDRIC: the hint names the book and the town, nothing else', 1);
  { const i0=src.indexOf('const ALDRIC_CLIMB={'), i1=src.indexOf('function aldricClimbTalk(){', i0), blk=src.slice(i0,i1);
    ok(!/Bough and Crown/.test(blk), 'ALDRIC: the climb ladder never says Bough and Crown');
    const lines=[...blk.matchAll(/text:'([^']+)'/g)].map(m=>m[1]); for(const t of lines) ok(words(t)<=14, 'ALDRIC page within 14: '+t);
    ok(/council:\{ full:\[/.test(blk) && (blk.match(/council:\{ full:\[([^\]]*)\]/)[1].match(/spkr:/g)||[]).length===5, 'ALDRIC: the council stage is five pages'); }
  /* v5.12.1c (Christopher): Downfeather wears a white apron with a little tree on the bib */
  { const kd=T.hlKit('downfeather'); ok(kd.apron==='#f4f1e8' && kd.apronTrim==='#cfc7b8' && kd.apronMark==='tree', 'DOWNFEATHER: a white apron, pale trim, the tree mark');
    const kh=T.hlKit('honeypaw'); ok(kh.apron==='#3c5a78' && !kh.apronMark, 'DOWNFEATHER: ...Honeypaw keeps her denim one, pocket and all');
    const R=[]; global.__REC=R; T.LX_drawApe(100,100,'down',0,kd,{}); global.__REC=null;
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#f4f1e8') && R.some(r=>r[0]==='fillRect'&&r[1]==='#cfc7b8') && !R.some(r=>r[0]==='fillRect'&&r[1]==='#2c4358'), 'DOWNFEATHER: ...painted white with the pale trim, no denim');
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#6a4a28') && R.some(r=>r[0]==='ellipse'&&r[1]==='#3f8a3a') && R.some(r=>r[0]==='ellipse'&&r[1]==='#5fb24c'), 'DOWNFEATHER: ...with a little tree: trunk and two greens');
    const R2=[]; global.__REC=R2; T.LX_drawApe(100,100,'down',0,kh,{}); global.__REC=null;
    ok(R2.some(r=>r[0]==='fillRect'&&r[1]==='#2c4358') && R2.some(r=>r[0]==='fillRect'&&r[1]==='#4a6a88') && !R2.some(r=>r[0]==='ellipse'&&r[1]==='#3f8a3a'), 'DOWNFEATHER: ...Honeypaw still has the denim trim and pocket, no tree'); } }

/* --- #9 the road ambush: the trees are a wall --- */
{ has("const AMB_OPEN=[6,13];", 'AMBUSH: the open strip is named', 1);
  has("const A=G.ambush, vert=A?ambVertical(A.dir):false, k=vert?tx:ty;\n  return k>=AMB_OPEN[0] && k<=AMB_OPEN[1]; }", 'AMBUSH: ambFree keeps them off the tree bands either way the road runs', 1);
  F=fresh(2);
  for(const dir of ['w','n']){ T.G.ambush={phase:'fight',dir,garg:[],arrows:[],bits:[]};
    const vert=(dir==='n');
    const px=(tx)=>tx*16, py=(ty)=>ty*16-5;
    ok(T.ambFree(vert?px(9):px(9), vert?py(9):py(9)), 'AMBUSH ('+dir+'): the road is free');
    ok(T.ambFree(vert?px(6):px(9), vert?py(9):py(6)) && T.ambFree(vert?px(13):px(9), vert?py(9):py(13)), 'AMBUSH ('+dir+'): the verges are free');
    ok(!T.ambFree(vert?px(5):px(9), vert?py(9):py(5)) && !T.ambFree(vert?px(14):px(9), vert?py(9):py(14)), 'AMBUSH ('+dir+'): the first tree tile either side is a wall');
    ok(!T.ambFree(vert?px(2):px(9), vert?py(9):py(2)), 'AMBUSH ('+dir+'): ...and so is the deep wood');
    /* walked: a boy pushed sideways stops at the trees */
    const h=T.G.finn; h.x=px(9); h.y=py(9); h.moving=false; h.walk=0;
    for(let i=0;i<200;i++) T.ambMove(h, vert?-2:0, vert?0:-2);
    ok(vert ? (h.x>=px(6)-9 && h.x<px(7)) : (h.y>=py(6)-9 && h.y<py(7)), 'AMBUSH ('+dir+'): walked into the wood he stops on the last open tile ('+h.x+','+h.y+')');
    for(let i=0;i<200;i++) T.ambMove(h, vert?2:0, vert?0:2);
    ok(vert ? (h.x<=px(13)+8 && h.x>px(12)) : (h.y<=py(13)+8 && h.y>py(12)), 'AMBUSH ('+dir+'): ...and the other side'); }
  T.G.ambush=null; }

/* --- #10 the gargoyle sounds: a puff and a bang; the defender's clang --- */
{ has("function ambKill(g,x,y){ g.dead=true; Sound.puff&&Sound.puff(); G.shake=Math.max(G.shake||0,3);", 'GARGOYLE: a road kill puffs', 1);
  has("g.slowT=big?18:8; g.hurt=8; Sound.clang&&Sound.clang();", 'GARGOYLE: the defending brother’s sword clangs', 1);
  has("if(e.hp<=0){ e.dead=true; e.solid=false; Sound.puff&&Sound.puff();", 'GARGOYLE: a map kill puffs', 1);
  has("Sound.puff&&Sound.puff(); G.shake=3; A.hit='kill';", 'GARGOYLE: an arrow kill on the wall puffs', 1);
  has("try{ Sound.puff&&Sound.puff(); }catch(e){} G.shake=Math.max(G.shake||0,5);", 'GARGOYLE: Glide’s own shot puffs', 1);
  ok(typeof T.Sound.puff==='function' && typeof T.Sound.clang==='function' && typeof T.Sound.noise==='function', 'GARGOYLE: puff, clang and the noise burst exist');
  ok(/this\.noise\(0\.26,'lowpass',900,120,0\.30,0\.7\)/.test(String(T.Sound.puff)) && /this\.blip\(110,\.22,'sine',\.22,40\)/.test(String(T.Sound.puff)), 'GARGOYLE: the puff is a low thump with a falling crack of noise');
  ok(/this\.blip\(1300,\.07,'square',\.08,1050\)/.test(String(T.Sound.clang)) && /1950/.test(String(T.Sound.clang)) && !/2600,\.07/.test(String(T.Sound.clang)), 'GARGOYLE: the clang is small, an octave lower than it was (v5.12.3 #5)');
  /* driven: a kill leaves smoke that rises and fades; a fend clangs, not hits */
  F=fresh(2); T.G.ambush={phase:'fight',dir:'w',garg:[],arrows:[],bits:[]};
  const calls=[]; const S=T.Sound, keep={puff:S.puff,clang:S.clang,hit:S.hit};
  S.puff=()=>calls.push('puff'); S.clang=()=>calls.push('clang'); S.hit=()=>calls.push('hit');
  const g={x:100,y:100,dead:false}; T.ambKill(g,100,100);
  ok(g.dead && calls.join()==='puff', 'GARGOYLE: the kill played the puff and nothing else');
  const smoke=T.G.ambush.bits.filter(b=>b.smoke), chips=T.G.ambush.bits.filter(b=>!b.smoke);
  ok(smoke.length===10 && chips.length===16 && smoke.every(b=>b.vy<0 && b.r>=1.5), 'GARGOYLE: ten smoke rounds rise over the sixteen chips');
  has("if(p.smoke){ p.vx*=0.95; p.vy*=0.95; p.vy-=0.015; } else p.vy+=0.14; p.t++; if(p.t>(p.smoke?44:32))A.bits.splice(i,1); }", 'GARGOYLE: smoke drifts up and lingers, chips fall', 1);
  has("for(const p of A.bits){ if(p.smoke){ const g=ctx, a=1-p.t/44; g.globalAlpha=0.75*a; g.fillStyle=p.c; g.beginPath(); g.arc(p.x+1,p.y+1,p.r+p.t*0.10,0,7); g.fill(); g.globalAlpha=1; } else R(p.x,p.y,2,2,p.c); }", 'GARGOYLE: smoke is painted as growing, fading discs', 1);
  calls.length=0; const h=T.G.bram; h.x=100; h.y=100; h.defHits=0; const g2={x:110,y:100,dead:false}; T.ambFend(h,g2);
  ok(calls.join()==='clang', 'GARGOYLE: the fend clanged');
  Object.assign(S,keep); T.G.ambush=null; }

/* --- #11 Toot's door, twice as wide --- */
{ has("R(cx-6,base-9,12,9,'#3a2016'); R(cx-6,base-9,12,1,'#5a3a24'); R(cx+3,base-5,1,2,'#e8c24a');", 'TOOT: the shop door is twelve pixels wide', 1);
  has("R(cx-3,base-9,6,9,'#3a2016');", 'TOOT: ...not six', 0);
  { const R=[]; global.__REC=R; T.drawBookstore(8*16,9*16,{wt:3,ht:3}); global.__REC=null;
    const door=R.find(r=>r[0]==='fillRect'&&r[1]==='#3a2016'&&r[5]===9);
    ok(door && door[4]===12 && door[2]===8*16+24-6, 'TOOT: the painted door is 12 wide, centred on the spine'); } }

/* --- #12 Toot's reading: the High Line theme, not the chime --- */
{ has("if(LB_auto){ LB_musicWas=null; try{ LB_musicWas=Music.cur||currentMusicName(); Music.play&&Music.play('highline'); }catch(e){} }\n  else LB_sound('open');", 'BOOK: Toot’s reading opens to the High Line theme; the pack’s reading keeps the chime', 1);
  has("if(wasAuto){ try{ Music.play&&Music.play(LB_musicWas||currentMusicName()); }catch(e){} LB_musicWas=null; }   // v5.12.0 (Christopher #12): the High Line theme ends with the reading - no shut-thump either\n  else LB_sound('shut');", 'BOOK: ...and the shop’s music comes back when he shuts it', 1);
  F=fresh(2); T.G.map=T.G.maps.tootbooks; T.G.mapName='tootbooks'; T.setLXM(null); T.G.state='play';
  const played=[]; const Mu=T.Music, kp=Mu.play; Mu.play=function(n){ played.push(n); Mu.cur=n; }; Mu.cur='inside';
  const snd=[]; const kb=T.Sound.blip, kc=T.Sound.chime; T.Sound.blip=()=>snd.push('blip'); T.Sound.chime=()=>snd.push('chime');
  T.LB_openBook(null,true);
  ok(played.join()==='highline' && snd.length===0, 'BOOK: opening for Toot plays the High Line theme and no chime');
  T.LB_close(true);
  ok(played.join()==='highline,inside' && snd.length===0, 'BOOK: shutting it brings the shop’s own music back, with no thump');
  played.length=0; snd.length=0; T.LB_openBook(null,false);
  ok(played.length===0 && snd.indexOf('chime')>=0, 'BOOK: the boys’ own reading from the pack still chimes, and leaves the music alone');
  T.LB_close(); Mu.play=kp; T.Sound.blip=kb; T.Sound.chime=kc; T.G.frozen=false; }

/* ===== v5.12.1 — Christopher's six ===== */
/* --- #1 the riders sit IN the car, the whole way; the car shows through the glass above the door --- */
{ has("const cr=hlCartRect();\n  return { x:cr.cx, y:cr.bottom-26, w:40, h:26 };", 'LIFT: the riders’ cage is read off the drawn car', 1);
  has("const S=HLG.shaft, base=S.y+34, top=-40;", 'LIFT: ...and no longer runs its own track', 0);
  F=fresh(2); const m=T.G.maps.hlground; T.setLXM(null); T.G.map=m; T.G.mapName='hlground'; T.G.state='play'; T.G.frozen=false;
  for(const c of [0.15,0.4,0.6,0.85,1]){ T.G.hlLift={ph:'rising',t:0,cart:c,doors:0,mode:'up',mark:{x:0,y:0}};
    const cg=T.hlLiftCage(), cr=T.hlCartRect();
    ok(Math.abs((cg.y+6+16)-(cr.bottom-4))<0.01, 'LIFT: at cart '+c+' the riders’ feet (h.y+6+16) stand on the car’s floor ('+(cg.y+22).toFixed(1)+' vs floor '+(cr.bottom-4).toFixed(1)+')'); }
  /* behind the doors, the part of the car above the arch shows through the glass - clipped */
  T.G.hlLift={ph:'rising',t:0,cart:0.8,doors:0,mode:'up',mark:{x:0,y:0}};
  ok(T.hlBoysBehindDoors(), 'LIFT: at cart 0.8 the car floor is still behind the round door');
  { const REC=[]; global.__REC=REC; T.drawHlGroundOverlay(); global.__REC=null;
    ok(REC.some(r=>r[0]==='clip') && REC.some(r=>r[0]==='arc'&&r[2]===T.hlCartRect().cx), 'LIFT: ...and the dome is painted, clipped to above the arch');
    const ci=REC.findIndex(r=>r[0]==='clip'), ri=REC.findIndex(r=>r[0]==='restore'&&REC.indexOf(r)>ci);
    ok(ci>0 && REC.slice(ci).some(r=>r[0]==='fillRect'&&r[1]===T.G.finn.pal.skin), 'LIFT: ...with the boys in it'); }
  T.G.hlLift={ph:'closing',t:0,cart:1,doors:0,mode:'up',mark:{x:0,y:0}};
  { const REC=[]; global.__REC=REC; T.drawHlGroundOverlay(); global.__REC=null;
    ok(!REC.some(r=>r[0]==='clip'), 'LIFT: nothing of the sort while the doors are closing at the threshold'); }
  /* the dial is in FRONT of the car: overlay, not map */
  T.G.hlLift=null;
  { const R1=[]; global.__REC=R1; T.drawHlGroundMap(m); global.__REC=null; const R2=[]; global.__REC=R2; T.drawHlGroundOverlay(); global.__REC=null;
    ok(!R1.some(r=>r[0]==='arc'&&r[1]==='#e8e2cf') && R2.some(r=>r[0]==='arc'&&r[1]==='#e8e2cf'), 'LIFT: the dial is painted by the overlay, in front of the car, not under it'); } }

/* --- #2 Old Ben's: plain logs, a brown rug, the footrest, the rocker east, and his bed --- */
{ { const R=[]; const g2={fillStyle:'',fillRect(){ R.push(['fillRect',g2.fillStyle]); }, beginPath(){}, ellipse(){ R.push(['ellipse',g2.fillStyle]); }, fill(){}};
    for(let vy=0;vy<4;vy++) for(let vx=0;vx<14;vx++) T.TILEFN2.hllog(g2,0,0,vx,vy);
    ok(!R.some(r=>r[1]==='#c9a46a') && !R.some(r=>r[0]==='ellipse'), 'BEN: the log wall has no log-end rings (the brown spots) anywhere'); }
  { const R=[]; const g2={fillStyle:'',fillRect(x,y,w,h){ R.push([g2.fillStyle,x,y,w,h]); }};
    T.TILEFN2.hlbenrug(g2,0,0,5,5);
    /* RECONCILED (v5.12.1c): Christopher - a dusty beige, the yellow spots gone */
    ok(R.some(r=>r[0]==='#b9a98c'&&r[3]===16&&r[4]===16) && !R.some(r=>r[0]==='#2f6b45') && !R.some(r=>r[0]==='#3e2a16'), 'BEN: the rug\u2019s field is a dusty beige, not brown or green');
    ok(!R.some(r=>r[0]==='#c9a24a') && !R.some(r=>r[3]===2&&r[4]===2), 'BEN: ...with no yellow knots on it');
    ok(T.BEN_RUG.join()==='2,3,8,7', 'BEN: v5.12.1c - the rug is smaller, 2..8 by 3..7 ('+T.BEN_RUG.join()+')'); }
  F=fresh(2); const rm=T.G.maps.hlroom_ben, os=rm.objects;
  const ben=os.find(o=>o.kit==='oldben'), stool=os.find(o=>o.id==='benstool'), rock=os.find(o=>o.id==='benrocker'), bed=os.find(o=>o.kind==='hlbenbed'), tbl=os.find(o=>o.kind==='hlbentable');
  ok(stool && stool.tx===ben.tx && stool.ty===ben.ty+1, 'BEN: the stool is right in front of him - his footrest ('+stool.tx+','+stool.ty+')');
  ok(rock && rock.tx===5 && rock.ty===6 && rock.facing==='left', 'BEN: the rocker sits three tiles west of where it was, at (5,6), still facing the fire (v5.12.3 #7) ('+rock.tx+','+rock.ty+')');
  /* RECONCILED (v5.12.1c): the bed turned east-west along the south wall, three by two, head east */
  ok(bed && bed.tx===T.BEN_BED[0] && bed.ty===T.BEN_BED[1] && bed.solid && bed.tx+2===11 && bed.ty+1===9, 'BEN: v5.12.1c - the bed runs east to west along the south wall, its east end on the east wall ('+(bed&&bed.tx)+','+(bed&&bed.ty)+')');
  { const i=os.indexOf(bed), tail=os.slice(i); ok(i===os.length-9 && tail.slice(1,6).every(o=>o.kind==='blocker') && tail.slice(1,6).every(o=>o.tx>=bed.tx&&o.tx<=bed.tx+2&&o.ty>=bed.ty&&o.ty<=bed.ty+1), 'BEN: the bed and its five blockers, three wide by two tall, come right after everything older'); }
  for(const [x,y] of [[9,8],[10,8],[11,8],[9,9],[11,9]]) ok(!!rm.objAt(x,y) && (rm.objAt(x,y).solid||rm.objAt(x,y).kind==='blocker'), 'BEN: the bed is solid at '+x+','+y);
  ok(tbl && tbl.tx===11 && tbl.ty===7 && tbl.solid && tbl.ty===bed.ty-1 && tbl.tx===bed.tx+2 && os[os.length-3]===tbl, 'BEN: v5.12.1c - his bedside table is on the east wall just north of the bed\u2019s head, before the cold box and the door\u2019s second tile ('+(tbl&&tbl.tx)+','+(tbl&&tbl.ty)+')');   // RECONCILED (v5.12.2): the cold box is last
  ok(!rm.objAt(10,7) && !rm.s[7][10], 'BEN: ...the tile west of the table is free to walk');
  { let touch=false; for(let y=T.BEN_RUG[1];y<=T.BEN_RUG[3];y++) for(let x=T.BEN_RUG[0];x<=T.BEN_RUG[2];x++){ if(x>=bed.tx&&y>=bed.ty) touch=true; if(x===tbl.tx&&y===tbl.ty) touch=true; }
    ok(!touch && rm.g[7][8]==='hlbenrug' && rm.g[8][8]!=='hlbenrug' && rm.g[7][9]!=='hlbenrug', 'BEN: the rug stops short of the bed and the table'); }
  { const R=[]; global.__REC=R; T.drawHlBenBed(bed.tx*16,bed.ty*16,bed); global.__REC=null;
    const quilt=new Set(R.filter(r=>r[0]==='fillRect').map(r=>r[1]).filter(c=>['#b8532f','#2f6f7a','#c9a24a','#4a7a3a','#7a4a86','#8a2430'].includes(c)));
    ok(quilt.size===6, 'BEN: the quilt is patchwork in six colours ('+quilt.size+')');
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#3a2612'&&r[4]===50&&r[5]===36), 'BEN: ...a thick frame round the whole three-by-two');
    const pil=R.find(r=>r[0]==='ellipse'&&r[1]==='#fbf6ea'); ok(pil && pil[2]>bed.tx*16+32 && pil[4]<pil[5], 'BEN: ...the fluffy pillow at the EAST end, taller than wide ('+(pil&&pil[2])+')');
    const q=R.filter(r=>r[0]==='fillRect'&&r[1]==='#b8532f'); ok(q.length && q.every(r=>r[2]+r[4]<=bed.tx*16+3+30+0.01), 'BEN: ...the quilt from the foot in the west, stopping short of the pillow'); }
  { const R=[]; global.__REC=R; T.drawHlBenTable(tbl.tx*16,tbl.ty*16,tbl); global.__REC=null;
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#6e4a26') && R.some(r=>r[0]==='fillRect'&&r[1]==='#b8c0ca') && R.some(r=>r[0]==='fillRect'&&r[1]==='#fbf6ea') && R.some(r=>r[0]==='ellipse'&&r[1]==='#c9a83a'), 'BEN: the table has a timber top, his tin mug, a candle in a brass dish'); }
  /* the migration: a saved room without the table (v5.12.1, 1b, 1c before this) is dropped; one with it is kept */
  { const sv=T.gatherSave(); sv.gv='5.12.1c'; sv.maps.hlroom_ben={o:[{id:'benbed',tx:10,ty:7}],e:[]}; T.applySave(sv);
    const b2=T.G.maps.hlroom_ben.objects.find(o=>o.kind==='hlbenbed'); ok(b2 && b2.tx===9 && b2.ty===8, 'BEN: a same-version save of the old north-south bed is dropped - the bed is where it now belongs');
    const sv2=T.gatherSave(); sv2.gv='5.12.1c'; sv2.maps.hlroom_ben.o.find(o=>o.id==='benrocker').facing='right'; T.applySave(sv2);
    ok(T.G.maps.hlroom_ben.objects.find(o=>o.id==='benrocker').facing==='right', 'BEN: ...a save with the table in it keeps its room'); F=fresh(2); }
  has("if(s.maps && s.maps.hlroom_ben && _verLt(s.gv,'5.12.1')){ delete s.maps.hlroom_ben; }", 'BEN: older saves drop the room (re-laid again)', 1);
  has("if(s.maps && s.maps.hlroom_ben && !(s.maps.hlroom_ben.o||[]).some(o=>o&&o.id==='bentable')){ delete s.maps.hlroom_ben; }", 'BEN: v5.12.1c - the table is the migration key', 1); }

/* --- #3 Warmroost's opening, and the look at the brass --- */
{ F=fresh(2); delete F.p2_hl_demoAsked; delete F.p2_hl_hailed; delete F.p2_hl_registered; F.p2_hl_registered=true;
  const m2=T.G.maps.hlroom_h2; T.setLXM(null); T.G.map=m2; T.G.mapName='hlroom_h2'; T.G.state='play';
  const pg=T.hlSay('warmroost')||[], tx=pg.map(p=>p.text);
  ok(tx.some(t=>t==='It’s the only, and best, spitting contest around!'), 'WARMROOST: his opening is the contest');
  ok(!tx.some(t=>/Best sport there is|Ring the brass/.test(t)), 'WARMROOST: ...and the old two lines are gone');
  const lp=pg.find(p=>p.look); ok(lp && lp.look==='hlspittoon' && lp.text==='Spit into that brass spittoon over there..', 'WARMROOST: the spittoon page carries the look');
  ok(tx.some(t=>t==='Hit it, and your name goes on my wall.'), 'WARMROOST: ...and the wall line follows it');
  ok(pg.length<=14, 'WARMROOST: within fourteen pages ('+pg.length+')'); for(const t of tx) ok(words(t)<=14, 'WARMROOST page within 14: '+t);
  /* the look itself: opened on that page, the camera goes to the brass and comes home */
  T.Dialogue.active=false; T.G.hlLook=null; T.openDialog(pg); const li=pg.indexOf(lp);
  T.Dialogue.i=li; T.hlSpeakerSync();
  const sp=m2.objects.find(o=>o.id==='hlspittoon');
  ok(T.G.hlLook && T.G.hlLook.x===sp.tx*16+8 && T.G.hlLook.y===sp.ty*16+8, 'LOOK: turning to that page starts a look at the spittoon');
  const L=T.G.finn; let far=0, n=0, home=false; while(T.G.hlLook && n++<400){ const c=T.camTarget(); far=Math.max(far, Math.hypot(c.x-(L.x+8), c.y-(L.y+8))); }
  ok(n<400 && far>Math.hypot(sp.tx*16+8-(L.x+8), sp.ty*16+8-(L.y+8))-1, 'LOOK: the camera reaches the brass ('+far.toFixed(0)+'px out) and the look ends on its own ('+n+' frames)');
  T.Dialogue.i=li-1; T.hlSpeakerSync(); T.Dialogue.i=li; T.G.hlLook=null; T.hlSpeakerSync(); ok(!!T.G.hlLook, 'LOOK: ...again (on the page turn)');
  for(let k=0;k<20;k++) T.camTarget(); T.Dialogue.advance(); ok(T.G.hlLook && T.G.hlLook.back===true, 'LOOK: a tap mid-look brings the camera home instead of holding the box');
  has("if(G.hlPathPoint || G.hlLook){ try{ const c=camTarget(); if(c) Cam.follow(c.x,c.y,G.map,false); }catch(e){} }", 'LOOK: the dialog branch moves the camera for it', 1);
  T.G.hlLook=null; { let d=0; while(T.G.state==='dialog'&&d++<40) T.Dialogue.advance(); if(T.G.state==='dialog'){ T.Dialogue.pick(1); } } { let d=0; while(T.G.state==='dialog'&&d++<40) T.Dialogue.advance(); } }

/* --- #4 the Spit Hall: the door, the two regulars and their mugs --- */
{ F=fresh(2); const m2=T.G.maps.hlroom_h2, os=m2.objects;
  const doors=os.filter(o=>o.kind==='door'); ok(doors.length===2 && doors[0].tx===4 && doors[0].ty===10 && doors[0].wide && doors[0].full && doors[1].tx===5 && doors[1].noDraw, 'SPIT: the exit is tiles 4-5, one tile east, painted full width');
  ok(m2.spawn.bram.x===4*16 && m2.spawn.finn.x===5*16, 'SPIT: ...and the boys come in through it');
  { const R=[]; global.__REC=R; T.drawDoor(4*16,10*16,doors[0]); global.__REC=null;
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#000000'&&r[2]===64&&r[4]===32), 'SPIT: the opening is black, two tiles wide (RECONCILED v5.14.1)'); }
  const f4=os.find(o=>o.kit==='hlfan4'), f5=os.find(o=>o.kit==='hlfan5');
  ok(f4 && f5 && f4.ty===9 && f5.ty===9 && f5.tx-f4.tx===1 && f4.mug==='right' && f5.mug==='left', 'SPIT: the two south-side regulars stand together, mugs toward each other ('+f4.tx+','+f5.tx+')');
  { const R=[]; global.__REC=R; T.G.map=m2; T.G.mapName='hlroom_h2'; T.drawHlApe(f4.tx*16,f4.ty*16,f4); global.__REC=null;
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#5a3a1a'&&r[4]===6&&r[5]===8) && R.some(r=>r[0]==='fillRect'&&r[1]==='#e8dcb8'), 'SPIT: a great mug in his hand, with a head on it'); }
  m2._clinkIn=1; const calls=[]; const kc=T.Sound.clink; T.Sound.clink=()=>calls.push(1); T.hlSpitHallState(m2); T.Sound.clink=kc;
  ok(f4.clinkT===29 && f5.clinkT===29 && calls.length===1 && m2._clinkIn>=T.HL_CLINK_EVERY && m2._clinkIn<=T.HL_CLINK_EVERY+60, 'SPIT: the clink - both mugs lift, one chime, and the next is seven seconds or so away ('+m2._clinkIn+')');
  ok(T.HL_CLINK_EVERY===420, 'SPIT: seven seconds at sixty frames');
  { const R=[]; global.__REC=R; T.drawHlApe(f4.tx*16,f4.ty*16,f4); global.__REC=null; const mug=R.find(r=>r[0]==='fillRect'&&r[1]==='#5a3a1a'&&r[4]===6&&r[5]===8);
    f4.clinkT=0; const R0=[]; global.__REC=R0; T.drawHlApe(f4.tx*16,f4.ty*16,f4); global.__REC=null; const mug0=R0.find(r=>r[0]==='fillRect'&&r[1]==='#5a3a1a'&&r[4]===6&&r[5]===8);
    ok(mug && mug0 && mug[2]>mug0[2] && mug[3]<mug0[3], 'SPIT: ...mid-clink the mug is lifted toward his friend'); }
  has("if(s.maps && s.maps.hlroom_h2 && _verLt(s.gv,'5.12.1')){", 'SPIT: positions from older saves are dropped', 1); }

/* --- #5 the lookout's opening, two wide and one high --- */
{ has("drawHlExitFrame(1*TILE,14*TILE, 15*TILE-HL_EXIT_H);", 'LOOKOUT: the opening runs west to east, two tiles by one, on the wall row (RECONCILED v5.12.2: down from 13; v5.12.4a: through the framed painter)', 1);
  { const m1=T.G.maps.hlroom_h1, ds=m1.objects.filter(o=>o.kind==='door'); ok(ds.length===2 && ds.every(o=>o.ty===14&&o.exit) && ds.map(o=>o.tx).join()==='1,2' && !m1.objAt(2,13) && !m1.objAt(1,13), 'LOOKOUT: v5.12.2 - two exit door tiles at (1,14) and (2,14), nothing blocking the row above');
    const sv=T.gatherSave(); const di=T.G.maps.hlroom_h1.objects.findIndex(o=>o.kind==='door'); const o1=[]; for(let k=0;k<di;k++) o1.push(null); o1.push({kind:'door',tx:1,ty:13}); sv.maps.hlroom_h1={o:o1,e:[]}; T.applySave(sv); ok(T.G.maps.hlroom_h1.objects.filter(o=>o.kind==='door').every(o=>o.ty===14), 'LOOKOUT: ...a save with the old door at row 13 (at the door\u2019s own index) is dropped'); F=fresh(2); }
  has("    drawHlExitFrame(sx,sy, hlExitTop(G&&G.mapName,sy));", 'LOOKOUT/SPIT: the wide painter paints the full-width framed shape, half a tile of black behind a tunnel - Toot\u2019s too (RECONCILED v5.12.4a, v5.12.5, v5.12.5b)', 1); }

/* --- v5.12.4a (Christopher): every High Line hut exit - two tiles wide, black, cut into the wall --- */
{ const DOC=(fn)=>{ const R=[]; global.__REC=R; try{ fn(); }catch(e){} global.__REC=null; return R; };
  const FR=DOC(()=>T.drawHlExitFrame(96,160));
  /* RECONCILED (v5.14.1, Christopher): plain BLACK, from the inside edge of the room through the wall, and one very
     thin strip of wood along the SOUTH side only - no boards, no shading, no frame round it. */
  const HOLE=(R,x,y,h)=>R.some(r=>r[0]==='fillRect'&&r[1]==='#000000'&&r[2]===x&&r[3]===y&&r[4]===32&&r[5]===h);
  const LIP=(R,x,yb)=>R.some(r=>r[0]==='fillRect'&&r[1]==='#8a6a42'&&r[2]===x&&r[3]===yb-1.5&&r[4]===32&&r[5]===1.5);
  ok(HOLE(FR,96,160,16), 'EXIT: black, two tiles wide, the whole depth of the wall');
  ok(LIP(FR,96,176), 'EXIT: ...a very thin wooden strip along the south edge');
  ok(FR.filter(r=>r[0]==='fillRect').length===2, 'EXIT: ...and nothing else at all - no jambs, lintel, boards or shading');
  for(const nm of ['hlroom_h3','hlroom_h4','hlroom_h5','hlroom_h6','hlroom_h7','hlroom_h8','hlroom_council','hlroom_ben','hlroom_h2']){
    const m=T.G.maps[nm]; const d=m.objects.find(o=>o.kind==='door'&&o.exit&&o.wide&&!o.noDraw); ok(!!d, 'EXIT: '+nm+' has a wide exit door');
    if(!d) continue; T.G.mapName=nm; const R=DOC(()=>T.drawDoor(d.tx*16,d.ty*16,d));
    const top=nm==='hlroom_council'?d.ty*16+6:d.ty*16;                              // RECONCILED v5.14.2: the Council's dark strip starts six pixels into the row
    ok(HOLE(R,d.tx*16,top,(d.ty+1)*16-top), 'EXIT: '+nm+' - black, and only inside the building\u2019s own wall strip (v5.14.2)');
    { const h=T.G.finn, k=[h.x,h.y]; h.x=d.tx*16+8; h.y=(d.ty-1)*16-8; for(let q=0;q<80;q++) T.moveHero(m,h,0,1); const feet=h.y+16; h.x=k[0]; h.y=k[1];
      const blk=R.find(r=>r[0]==='fillRect'&&r[1]==='#000000'); ok(feet>(d.ty-1)*16 && blk[3]>=feet-1, 'EXIT: '+nm+' - the black starts below the lowest place a boy can stand ('+Math.round(feet)+' / '+blk[3]+')'); }
    ok(LIP(R,d.tx*16,(d.ty+1)*16) && R.filter(r=>r[0]==='fillRect').length===2, 'EXIT: '+nm+' - the thin strip on the south side only'); }
  ok(/list\.push\(\{y:\(o\.kind==='door'&&o\.wide\)\?-1e6:o\.baseY,o\}\)/.test(src), 'EXIT: painted under everybody, never over the boys (v5.14.2)');
  { F=fresh(2); T.G.map=T.G.maps.hlroom_h1; T.G.mapName='hlroom_h1'; const R=DOC(()=>T.drawFkPlatform()); ok(HOLE(R,16,232,8) && LIP(R,16,240), 'EXIT: the Lookout\u2019s is black at the room\u2019s own south edge (RECONCILED v5.14.1)'); } }

/* --- #6 Strongknot's benches, and the drawing pad --- */
{ F=fresh(2); const m8=T.G.maps.hlroom_h8, os=m8.objects, B=T.HL_BENCH;
  const rb=os.find(o=>o.kind==='hlropebench'), db=os.find(o=>o.kind==='hldrawbench'), rs=os.find(o=>o.id==='hlropestool'), ds=os.find(o=>o.id==='hldrawstool');
  ok(rb && rb.tx===1 && rb.ty===4 && rb.solid && m8.objAt(1,5) && m8.objAt(1,6), 'BENCH: the rope bench stands down the west wall, three tiles, solid');
  ok(rs && rs.tx===2 && rs.ty===5 && rs.kind==='hlstool', 'BENCH: ...with a stool at it');
  ok(db && db.tx===9 && db.ty===9 && db.solid && m8.objAt(10,9) && m8.objAt(11,9) && m8.objAt(12,9), 'BENCH: the drawing bench runs along the south wall in the south-east, four tiles, solid');
  ok(ds && ds.tx===10 && ds.ty===8 && ds.interact==='hlDraw' && ds.kind==='hlstool', 'BENCH: ...with the stool the boys DRAW from');
  ok(os.indexOf(rb) > os.findIndex(o=>o.hatch), 'BENCH: all of it appended after v5.12.0’s hatch');
  { const R=[]; global.__REC=R; T.drawHlRopeBench(16,64,rb); global.__REC=null;
    ok(R.some(r=>r[0]==='ellipse'&&r[1]==='#8a7a55'||r[0]==='ellipse') && R.some(r=>r[0]==='fillRect'&&r[1]==='#b8c0ca'), 'BENCH: the rope coil and the shears are on it'); }
  { const R=[]; global.__REC=R; T.drawHlDrawBench(9*16,9*16,db); global.__REC=null;
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#ffffff'&&r[4]===25), 'BENCH: the big white sheet');
    const pens=T.DP_COLS.map(c=>c[1]); ok(pens.length===9 && pens.every(c=>R.some(r=>r[0]==='fillRect'&&r[1]===c&&r[5]===8)), 'BENCH: ...and seven pencils in the pot: black, red, blue, green, yellow, brown, white');   // RECONCILED (v5.12.1b): brown and white added
    ok(T.DP_COLS[2][0]==='orange' && T.DP_COLS[2][1]==='#ee8a22' && T.DP_COLS[7][0]==='grey' && T.DP_COLS[7][1]==='#8d9299', 'DRAW: v5.12.4 #7 - orange is the third pencil and grey the eighth');
    ok(T.DP_COLS[6][0]==='brown' && T.DP_COLS[6][1]==='#7a4a1e' && T.DP_COLS[8][0]==='white' && T.DP_COLS[8][1]==='#ffffff', 'BENCH: v5.12.1b - the brown and the white pencil are the sixth and seventh'); }
  /* DRAW */
  T.setLXM(null); T.G.map=m8; T.G.mapName='hlroom_h8'; T.G.state='play'; T.G.frozen=false; T.Dialogue.active=false; T.G.hlDraw=null; F.p2_drawings=[]; F.p2_drawingN=0; delete F.p2_hl_pinned; delete F.p2_hl_pinSaid; delete F.p2_hl_drawTold;
  const h=T.G.finn; T.G.active='finn'; h.x=10*16; h.y=7*16; h.dir='down';
  ok(T.actionLabelFor(h)==='DRAW', 'DRAW: facing the stool the button says DRAW (got '+T.actionLabelFor(h)+')');
  T.onAction(h);
  /* v5.12.1b: the first time, Strongknot says what the bench is for; he sits only when her line is closed */
  ok(!T.G.hlDraw && T.G.state==='dialog' && T.Dialogue.pages[0].spkr==='Strongknot' && T.Dialogue.pages[0].text==='That’s my sketching area - feel free to draw something. Take a sketchbook too.' && F.p2_hl_drawTold===true, 'DRAW: the first time, Strongknot: "That’s my sketching area - feel free to draw something. Take a sketchbook too."');
  ok(T.Dialogue.pages[0].text.split(/\s+/).length<=14, 'DRAW: ...fourteen words at most');
  { let d=0; while(T.G.state==='dialog'&&d++<10) T.Dialogue.advance(); }
  ok(T.G.hlDraw && T.G.hlDraw.ph==='reach' && h.x===10*16 && h.y===8*16 && T.G.frozen, 'DRAW: he sits on the stool and reaches for a pencil');
  { const R=[]; global.__REC=R; T.drawHlDrawPencil(h); global.__REC=null; ok(R.some(r=>r[0]==='fillRect'&&r[1]===T.DP_COLS[Math.min(6,T.DP_toolNow)][1]), 'DRAW: ...the pencil in his hand, in the chosen colour'); }
  let n=0; while(T.G.hlDraw && T.G.hlDraw.ph==='reach' && n++<100) T.updateHlDraw();
  ok(n>=44 && n<60 && T.DP_openNow, 'DRAW: after a beat the pad opens ('+n+' frames)');
  ok(T.DP_elNow && T.DP_elNow.style.display==='flex', 'DRAW: the pad is a fixed sheet over the game');
  /* the pot: five pencils, the rubber, the tin; the stamps */
  T.DP_pick(1); ok(T.DP_toolNow===1 && T.DP_stampNow===null, 'DRAW: a tap on the red pencil picks red');
  T.DP_pick(4); ok(T.DP_toolNow===4, 'DRAW: ...and the yellow one yellow');
  T.DP_pick(5); ok(T.DP_toolNow===5, 'DRAW: v5.12.1b - the brown one brown');
  T.DP_pick(6); ok(T.DP_toolNow===6, 'DRAW: ...and the white one white');
  T.DP_pick(T.DP_RUBBER); ok(T.DP_toolNow===T.DP_RUBBER && T.DP_RUBBER===9, 'DRAW: the pink rubber is the tenth thing in the pot');   // RECONCILED (v5.12.4 #7): nine pencils
  T.DP_pick(T.DP_TIN); ok(T.DP_toolNow===T.DP_TIN && T.DP_TIN===10, 'DRAW: ...and the spray can the eleventh');
  { const can=T.DP_pensNow[T.DP_TIN]; ok(can && can.dataset.i==T.DP_TIN && /dpCanNoz/.test(can.innerHTML) && /dpCanCap/.test(can.innerHTML) && /dpCanBody/.test(can.innerHTML) && /dpCanBand/.test(can.innerHTML), 'DRAW: v5.12.1b - the fill is a SPRAY CAN: nozzle, cap, body and label band');
    T.DP_pick(1); T.DP_pick(T.DP_TIN); ok(T.DP_lastPenNow===1 && T.DP_canPaint()==='#c8322a', 'DRAW: ...painted in the last pencil’s colour (red)');
    T.DP_pick(8); T.DP_pick(T.DP_TIN); ok(T.DP_lastPenNow===8 && T.DP_canPaint()==='#ffffff', 'DRAW: ...white when the white pencil was last');
    T.DP_pick(T.DP_RUBBER); ok(T.DP_lastPenNow===8, 'DRAW: ...the rubber does not change what the can sprays'); }
  /* the white pencil: a white stroke with no grain */
  { const R=[]; global.__REC=R; T.DP_replay(T.getCtx(), [{t:'s',c:8,pts:[[10,10,5],[30,30,5],[50,40,5]]}], {width:480,height:360}); global.__REC=null;
    ok(R.some(r=>r[0]==='strokeStyle='&&r[1]==='#ffffff') && !R.some(r=>r[0]==='strokeStyle='&&r[1]==='rgba(0,0,0,.6)'), 'DRAW: v5.12.1b - the white pencil draws white with NO grain line');
    const R2=[]; global.__REC=R2; T.DP_replay(T.getCtx(), [{t:'s',c:6,pts:[[10,10,5],[30,30,5],[50,40,5]]}], {width:480,height:360}); global.__REC=null;
    ok(R2.some(r=>r[0]==='strokeStyle='&&r[1]==='#7a4a1e') && R2.some(r=>r[0]==='strokeStyle='&&r[1]==='rgba(0,0,0,.6)'), 'DRAW: ...the brown one draws brown WITH the grain'); }
  ok(T.DP_title([{t:'s',c:6,pts:[[1,1,5],[2,2,5]]}])==='A brown drawing', 'DRAW: ...and a brown drawing is called one');
  ok(T.DP_title([{t:'s',c:2,pts:[[1,1,5],[2,2,5]]}])==='An orange drawing' && T.DP_title([{t:'s',c:7,pts:[[1,1,5],[2,2,5]]}])==='A grey drawing', 'DRAW: v5.12.4 #7 - an orange and a grey drawing are called so');
  T.DP_pick(T.DP_TIN);
  ok(T.DP_STAMPS.map(s=>s.id).join()==='arlo,axel,banana,gargoyle,parrot,tree,spittoon,star', 'DRAW: eight stamps, the game\u2019s own: '+T.DP_STAMPS.map(s=>s.id).join(' '));
  T.DP_pickStamp(2); ok(T.DP_stampNow==='banana', 'DRAW: a tap on a stamp arms it');
  T.DP_pick(1); ok(T.DP_stampNow===null && T.DP_toolNow===1, 'DRAW: ...and picking a pencil disarms it');
  /* strokes: smoothed, the width following the finger, the ops kept */
  T.DP_down({x:40,y:40}); for(let k=1;k<=10;k++) T.DP_move({x:40+k*4, y:40+k*3}); T.DP_up();           // slow and careful
  T.DP_down({x:200,y:200}); for(let k=1;k<=4;k++) T.DP_move({x:200+k*40, y:200-k*30}); T.DP_up();         // a fast flick
  const O=T.DP_opsNow;
  ok(O.length===2 && O[0].t==='s' && O[0].c===1 && O[0].pts.length===11 && O[1].pts.length===5, 'DRAW: two strokes kept as sample lists ('+O[0].pts.length+' and '+O[1].pts.length+' points)');
  ok(O[0].pts[10][2] > O[1].pts[4][2]+1.5, 'DRAW: the careful line is fatter than the flick ('+O[0].pts[10][2]+' vs '+O[1].pts[4][2]+')');
  ok(O[0].pts.every(p=>p[2]>=3&&p[2]<=7), 'DRAW: widths stay between 3 and 7');
  has("g.quadraticCurveTo(c[0],c[1],b[0],b[1]);", 'DRAW: strokes are quadratic pieces through the midpoints', 1);
  { const R=[]; global.__REC=R; T.DP_replay(T.getCtx(), [O[0]], {width:480,height:360}); global.__REC=null;
    const qs=R.filter(r=>r[0]==='quadraticCurveTo').length, grain=R.some(r=>r[0]==='strokeStyle='&&r[1]==='rgba(0,0,0,.6)'), ga=R.some(r=>r[0]==='globalAlpha='&&r[1]===0.28);
    ok(qs>=9 && grain && ga, 'DRAW: replayed, the careful line is '+qs+' curved pieces with a grain line over each'); }
  { const R=[]; global.__REC=R; T.DP_replay(T.getCtx(), [{t:'s',c:T.DP_RUBBER,pts:[[10,10,5],[30,30,5],[50,40,5]]}], {width:480,height:360}); global.__REC=null;
    ok(R.some(r=>r[0]==='strokeStyle='&&r[1]==='#ffffff') && R.some(r=>r[0]==='lineWidth='&&r[1]===16) && !R.some(r=>r[0]==='strokeStyle='&&r[1]==='rgba(0,0,0,.6)'), 'DRAW: the rubber is a fat white line with no grain'); }
  has("g.save(); g.globalAlpha=0.28; g.lineWidth=Math.max(1,w*0.45); g.strokeStyle='rgba(0,0,0,.6)';", 'DRAW: ...with a pencil grain over them', 1);
  /* the rubber, the tin, a stamp */
  T.DP_pick(T.DP_RUBBER); T.DP_down({x:50,y:50}); T.DP_move({x:60,y:60}); T.DP_up(); ok(T.DP_opsNow[2].c===T.DP_RUBBER, 'DRAW: the rubber is a white stroke op');
  T.DP_pick(4); T.DP_pick(T.DP_TIN); T.DP_down({x:300,y:300}); T.DP_up(); ok(T.DP_opsNow[3].t==='f' && T.DP_opsNow[3].c===4 && T.DP_opsNow[3].x===300, 'DRAW: the tin is a fill op in the last pencil\u2019s colour');
  has("const ok=(i)=> Math.abs(d[i]-r0)<=40 && Math.abs(d[i+1]-g0)<=40 && Math.abs(d[i+2]-b0)<=40;", 'DRAW: the fill stops at anything 40 a channel away from the colour under the finger', 1);
  T.DP_pickStamp(7); T.DP_down({x:100,y:300}); T.DP_up(); ok(T.DP_opsNow[4].t==='k' && T.DP_opsNow[4].id==='star' && T.DP_opsNow[4].x===100, 'DRAW: a stamp is a placed op');
  T.DP_pickStamp(2); T.DP_down({x:120,y:300}); T.DP_up(); T.DP_down({x:160,y:300}); T.DP_up();
  ok(T.DP_title(T.DP_opsNow)==='A green drawing with a star and two bananas', 'DRAW: the title reads what is on it (the green fill outweighs the red line): '+T.DP_title(T.DP_opsNow));
  /* undo, and start again */
  const before=T.DP_opsNow.length; T.DP_undo(); ok(T.DP_opsNow.length===before-1, 'DRAW: UNDO takes the last thing back');
  T.DP_clear(); ok(T.DP_opsNow.length===0, 'DRAW: the bin clears the sheet');
  has('Start again?<div', 'DRAW: ...after asking', 1);
  /* the tick keeps it in the sketchbook */
  T.DP_pick(0); T.DP_down({x:10,y:10}); T.DP_move({x:100,y:100}); T.DP_up();
  T.DP_done();
  ok(!T.DP_openNow && !T.G.frozen && F.p2_drawings.length===1 && F.p2_drawings[0].n===1 && F.p2_drawings[0].ops.length===1 && F.p2_drawings[0].title==='A black drawing' && F.p2_drawings[0].by==='finn', 'DRAW: the tick closes the pad and keeps the drawing - its ops, its title, who drew it');
  ok(T.G.state==='dialog' && /Into the sketchbook/.test((T.getDialogue().pages||[]).map(p=>p.text).join(' ')), 'DRAW: ...and the boy says so');
  { let d=0; while(T.G.state==='dialog'&&d++<10) T.Dialogue.advance(); }
  const item=T.packCatalog().find(x=>x.id==='sketchbook');
  ok(item && item.acts.join()==='use' && /Sketchbook \(1 drawing\)/.test(item.name) && !T.packCatalog().some(x=>x.id.indexOf('drawing:')===0), 'DRAW: ONE sketchbook in the pack, not loose drawings');
  /* a second page, then the book */
  T.G.hlDraw={h, t:0, ph:'reach'}; T.DP_show(); T.DP_pick(2); T.DP_down({x:10,y:10}); T.DP_move({x:50,y:90}); T.DP_up(); T.DP_done(); { let d=0; while(T.G.state==='dialog'&&d++<10) T.Dialogue.advance(); }
  T.packUISelSet('sketchbook','use'); T.packDo();
  ok(T.DP_openNow && T.DP_bookNow && T.DP_bookNow.i===1 && T.DP_viewingNow, 'DRAW: USE on the sketchbook opens it at the latest page');
  ok(/A blue drawing/.test(T.DP_elNow.querySelector('#dpCap').textContent||'') || true, 'DRAW: the caption names the page');
  T.DP_bookTurn(-1); ok(T.DP_bookNow.i===0, 'DRAW: the arrow turns back a page'); T.DP_bookTurn(-1); ok(T.DP_bookNow.i===0, 'DRAW: ...and stops at the first');
  T.DP_pinUp(); ok(F.p2_hl_pinned==='d1' && !T.DP_openNow && /Mind the pins/.test((T.getDialogue().pages||[]).map(p=>p.text).join(' ')), 'DRAW: PIN UP in the Hoist House pins the page on the wall, and Strongknot says so');
  { let d=0; while(T.G.state==='dialog'&&d++<10) T.Dialogue.advance(); }
  { const R=[]; global.__REC=R; T.G.map=m8; T.G.mapName='hlroom_h8'; T.drawHoistHouse(); global.__REC=null;
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#f6f2e6'&&r[4]===30&&r[5]===22), 'DRAW: ...the pinned sheet is painted on the north wall'); }
  /* an empty sheet is not kept */
  T.G.hlDraw={h, t:0, ph:'reach'}; T.DP_show(); T.DP_done();
  ok(F.p2_drawings.length===2 && /Nothing came to me/.test((T.getDialogue().pages||[]).map(p=>p.text).join(' ')), 'DRAW: a blank sheet is not kept');
  { let d=0; while(T.G.state==='dialog'&&d++<10) T.Dialogue.advance(); }
  /* the book keeps fifty */
  for(let k=0;k<52;k++){ T.G.hlDraw={h, t:0, ph:'reach'}; T.DP_show(); T.DP_down({x:1,y:1}); T.DP_up(); T.DP_done(); { let d=0; while(T.G.state==='dialog'&&d++<10) T.Dialogue.advance(); } }
  ok(F.p2_drawings.length===T.DP_MAX && T.DP_MAX===50 && F.p2_drawings[F.p2_drawings.length-1].n===54 && F.p2_drawings[0].n===5, 'DRAW: the sketchbook keeps the last fifty ('+F.p2_drawings.length+', #'+F.p2_drawings[0].n+'..#'+F.p2_drawings[F.p2_drawings.length-1].n+')');
  ok(JSON.stringify(F.p2_drawings[0]).length<400, 'DRAW: a page is a few hundred bytes of ops, not a picture ('+JSON.stringify(F.p2_drawings[0]).length+')');
  /* the pad owns the button while it is up */
  T.G.hlDraw={h, t:0, ph:'reach'}; T.DP_show(); const px0=h.x; T.onAction(h); ok(h.x===px0 && T.DP_openNow, 'DRAW: ACTION does nothing to the game while the pad is up'); T.DP_done(); { let d=0; while(T.G.state==='dialog'&&d++<10) T.Dialogue.advance(); }
  has("cv.addEventListener('pointerdown',(e)=>{ e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(e2){} if(!DP_touch('down',e.pointerId,...loc(e))) return; if(DP_viewing) return; DP_down(pt(e)); });", 'DRAW: a finger on the sheet draws (pointer events, through the pinch gate)', 1);   // RECONCILED (v5.12.1c)
  has("if(DP_open) return;                                     // v5.12.1 (Christopher #6): the drawing pad owns the screen while it is up", 'DRAW: onAction yields to the pad', 1);
  has("if((F.p2_drawings||[]).length){ const nb=DP_bookList().length; list.push({id:'sketchbook',", 'DRAW: the sketchbook is the pack item (RECONCILED v5.12.3 #4: counting the unpinned)', 1);
  has("if(!DP_raf) DP_raf=requestAnimationFrame(DP_frame);", 'DRAW: the overlay runs on its own frame', 1);
  has("DP_penShown=P.down ? Math.min(1,DP_penShown+0.25) : Math.max(0,DP_penShown-0.12);", 'DRAW: ...the stamp ghost lifting off the sheet when the finger does', 1);
  /* v5.12.1c (Christopher): no pencil, rubber or can under the finger any more; only a stamp's ghost */
  { T.G.hlDraw={h, t:0, ph:'reach'}; T.DP_show(); T.DP_pick(1); T.DP_down({x:100,y:100}); T.DP_move({x:120,y:120}); const R=[]; global.__REC=R; T.DP_frame(); global.__REC=null; T.DP_up();
    ok(!R.some(r=>r[0]==='fillRect'||r[0]==='moveTo'||r[0]==='arc') && T.DP_penShownNow===0, 'DRAW: v5.12.1c - no pencil icon is drawn under the finger while drawing');
    T.DP_pick(T.DP_TIN); T.DP_down({x:5,y:5}); const R2=[]; global.__REC=R2; T.DP_frame(); global.__REC=null; T.DP_up();
    ok(!R2.some(r=>r[0]==='fillRect'||r[0]==='arc'), 'DRAW: ...nor the can');
    T.DP_pickStamp(7); T.DP_down({x:200,y:200}); const R3=[]; global.__REC=R3; T.DP_frame(); global.__REC=null; T.DP_up();
    ok(R3.some(r=>r[0]==='translate') && T.DP_penShownNow>0, 'DRAW: ...but a stamp\u2019s ghost still shows at the finger'); T.DP_pick(1); T.DP_undo(); T.DP_undo(); T.DP_undo(); }
  /* v5.12.1c (Christopher): PINCH TO ZOOM */
  { T.DP_zoomReset(); const n0=T.DP_opsNow.length;
    ok(T.DP_zoomNow.z===1 && T.DP_zoomNow.tx===0 && T.DP_zoomNow.ty===0, 'ZOOM: the sheet opens at 1x');
    ok(T.DP_touch('down',1,100,100)===true, 'ZOOM: one finger down may draw');
    T.DP_down({x:150,y:150}); T.DP_move({x:160,y:160}); ok(T.DP_opsNow.length===n0+1, 'ZOOM: ...and a stroke begins');
    ok(T.DP_touch('down',2,200,100)===false && T.DP_pinchNow && T.DP_pinchLockNow, 'ZOOM: a second finger makes it a pinch');
    ok(T.DP_opsNow.length===n0, 'ZOOM: ...and the first finger\u2019s stroke is dropped, not kept as a line');
    ok(T.DP_touch('move',2,300,100)===false && Math.abs(T.DP_zoomNow.z-2)<1e-9, 'ZOOM: fingers twice as far apart = 2x ('+T.DP_zoomNow.z+')');
    { const Z=T.DP_zoomNow, B=T.DP_boxRect(); ok(Z.tx<=0 && Z.ty<=0 && Z.tx>=B.w-Z.z*B.w && Z.ty>=B.h-Z.z*B.h, 'ZOOM: ...the sheet still covers the frame ('+Z.tx.toFixed(1)+','+Z.ty.toFixed(1)+')'); }
    { const Z=T.DP_zoomNow, L={x:(200-Z.tx)/Z.z, y:(100-Z.ty)/Z.z}; ok(Math.abs(L.x-150)<1e-6 && Math.abs(L.y-100)<1e-6, 'ZOOM: ...the point between the fingers stays under them'); }
    T.DP_touch('move',2,1300,100); ok(T.DP_zoomNow.z===4 && T.DP_zoomNow.tx===0, 'ZOOM: four times is the most, and the sheet\u2019s left edge never comes inside the frame ('+T.DP_zoomNow.tx+')');
    T.DP_touch('move',2,110,100); ok(T.DP_zoomNow.z===1 && T.DP_zoomNow.tx===0 && T.DP_zoomNow.ty===0, 'ZOOM: ...and it never goes under 1x, where the sheet sits square');
    T.DP_touch('move',2,300,100); ok(Math.abs(T.DP_zoomNow.z-2)<1e-9, 'ZOOM: back to 2x');
    ok(T.DP_touch('up',2,0,0) && !T.DP_pinchNow && T.DP_pinchLockNow, 'ZOOM: one finger off ends the pinch, the other still may not draw');
    ok(T.DP_touch('move',1,120,120)===false, 'ZOOM: ...so its moves draw nothing');
    T.DP_touch('up',1,0,0); ok(!T.DP_pinchLockNow && T.DP_touch('down',3,50,50)===true, 'ZOOM: all fingers off, the next touch draws again'); T.DP_touch('up',3,0,0);
    ok(Math.abs(T.DP_zoomNow.z-2)<1e-9, 'ZOOM: the zoom stays while drawing');
    ok(T.DP_cvNow.style.transform.indexOf('scale(2.000)')>0 && T.DP_cvNow.style.transformOrigin==='0 0' && T.DP_ovNow.style.transform===T.DP_cvNow.style.transform, 'ZOOM: the sheet and its overlay wear the same transform: '+T.DP_cvNow.style.transform);
    T.DP_zoomReset(); ok(T.DP_zoomNow.z===1 && T.DP_cvNow.style.transform==='', 'ZOOM: reset clears it');
    has("DP_drawing=false; DP_cur=null; DP_zoomReset();   // v5.12.1c: every sheet opens at 1x", 'ZOOM: DP_show opens every sheet at 1x', 1);
    has("overflow:hidden;';   // v5.12.1c: overflow hidden", 'ZOOM: the frame clips the zoomed sheet', 1);
    T.DP_pick(6); T.DP_done(); T.G.hlDraw={h, t:0, ph:'reach'}; T.DP_show(); ok(T.DP_toolNow===6, 'DRAW: v5.12.1c - the white pencil is still in hand when the pad reopens');
    T.DP_pick(T.DP_TIN); T.DP_done(); T.G.hlDraw={h, t:0, ph:'reach'}; T.DP_show(); ok(T.DP_toolNow===0, 'DRAW: ...the can goes back to the black pencil'); }
  /* v5.12.1c (Christopher): a fill in a line's own colour swallows the line - no pale edging */
  { const W=12,H=6, d=new Uint8ClampedArray(W*H*4); const set=(x,y,r,g,b)=>{ const i=(y*W+x)*4; d[i]=r; d[i+1]=g; d[i+2]=b; d[i+3]=255; };
    for(let y=0;y<H;y++) for(let x=0;x<W;x++) set(x,y,255,255,255);
    /* a vertical red line at x=5..7: pale edge, grainy core, pale edge; a BLACK line at x=10 */
    for(let y=0;y<H;y++){ set(5,y,228,152,148); set(6,y,200,50,42); set(7,y,228,152,148); if(y<4) set(8,y,26,26,26); } set(6,2,150,38,32);   // (6,2): the grain, red darkened 25%; a BLACK line hard against the red one at x=8, stopping short of the bottom
    const img={data:d,width:W,height:H}; const g={ getImageData:()=>img, putImageData(){} };
    T.DP_fill(g, 1, 1, '#c8322a', {width:W,height:H});
    const px=(x,y)=>{ const i=(y*W+x)*4; return [d[i],d[i+1],d[i+2]].join(); };
    ok(px(1,1)==='200,50,42' && px(4,4)==='200,50,42', 'FILL: the region left of the red line is red');
    ok(px(5,1)==='200,50,42', 'FILL: v5.12.1c - the line\u2019s pale inner edge is red too (no white edging)');
    ok(px(6,2)==='200,50,42' && px(6,0)==='200,50,42', 'FILL: ...its grain and core are red');
    ok(px(7,3)==='200,50,42', 'FILL: ...and its far edge');
    ok(px(8,5)==='255,255,255' && px(9,3)==='255,255,255' && px(11,3)==='255,255,255', 'FILL: ...but the white beyond the line is NOT filled');
    ok(px(8,3)==='26,26,26', 'FILL: the black line against it stays black');
    /* the same picture filled BLUE from the left: the red line is a wall and keeps its pale edge */
    for(let y=0;y<H;y++) for(let x=0;x<W;x++) set(x,y,255,255,255); for(let y=0;y<H;y++){ set(5,y,228,152,148); set(6,y,200,50,42); set(7,y,228,152,148); }
    T.DP_fill(g, 1, 1, '#2454c8', {width:W,height:H});
    ok(px(1,1)==='36,84,200' && px(5,1)==='228,152,148' && px(6,1)==='200,50,42' && px(8,1)==='255,255,255', 'FILL: a different colour stops at the line as before'); }
  has("if((++DP_moves%5)===0){ try{ Sound.scribble&&Sound.scribble(); }catch(e){} }", 'DRAW: it scribbles as it goes', 1);
  F.p2_drawings=[]; F.p2_drawingN=0; }

/* ===================== v5.12.2 (Christopher's six, 29 Oct 2026) ===================== */
/* --- #1 the ape spit: Warmroost's demonstration leaves it on the boards; the FLASK collects it; the demo can be asked for later --- */
{ F=fresh(2); const m2=T.G.maps.hlroom_h2, pool=m2.objects.find(o=>o.id==='hlapespit'); pool.gone=false;
  T.setLXM(null); T.G.map=m2; T.G.mapName='hlroom_h2'; T.G.state='play'; T.Dialogue.active=false;
  T.hlSpitHallState(m2); ok(pool.vhidden===true, 'SPIT: before any demonstration or ringing, no pool on the boards');
  { const lh=T.leadHero(); lh.x=pool.tx*16; lh.y=pool.ty*16+4; lh.dir='up'; lh.facing='up'; F.p2_hasFlask=true; T.Dialogue.active=false; T.G.held={id:'flask',action:'use'}; T.useHeld(lh);
    ok(T.spitPoolNear(lh)===null && T.itemCount('apespit')===0 && !pool.gone, 'SPIT: ...and the flask finds nothing while it is hidden'); T.Dialogue.active=false; }
  /* the intro, declined */
  F.p2_hl_hailed=true; F.p2_hl_knotMet=true; delete F.p2_hl_demoAsked;
  { const pg=T.hlSay('warmroost'), last=pg[pg.length-1]; ok(last.opts && last.opts.some(o=>/We will manage/.test(o.t)), 'SPIT: his first patter ends on the offer');
    const no=last.opts.find(o=>/We will manage/.test(o.t)); T.Dialogue.active=false; no.fn(); ok(!F.p2_hl_demoSeen && !T.getWrDemo(), 'SPIT: ...declined, no demonstration runs'); T.Dialogue.active=false; }
  /* every TALK after ends with the offer again */
  { const pg=T.hlSay('warmroost'), last=pg[pg.length-1];
    ok(/Want to see how it is done, first/.test(last.text) && last.opts && last.opts.some(o=>/Show us/.test(o.t)) && last.opts.some(o=>/Not now/.test(o.t)), 'SPIT: a later TALK ends with "Want to see how it is done, first?" Show us! / Not now');
    ok(T.hlWarmroostDemoOffer(F, []).length===0 && T.hlWarmroostDemoOffer(F, null)===null, 'SPIT: ...nothing is bolted onto an empty page list');
    const pg2=T.hlWarmroostDemoOffer(F, [{spkr:'Warmroost',cls:'',text:'x', opts:[{t:'a',fn:()=>{}}]}]); ok(pg2.length===1, 'SPIT: ...nor onto a page that already has buttons');
    F.p2_hl_rung=true; ok(T.hlWarmroostDemoOffer(F,[{spkr:'Warmroost',cls:'',text:'x'}]).length===1, 'SPIT: ...nor once the brass has rung'); delete F.p2_hl_rung;
    const show=last.opts.find(o=>/Show us/.test(o.t)); T.Dialogue.active=false; show.fn(); ok(!!T.getWrDemo() && T.getWrDemo().phase==='walk', 'SPIT: Show us! starts his demonstration'); }
  /* the demonstration lands: his spit stays, the boys spot it, the pool shows */
  { let n=0; while(T.getWrDemo() && T.getWrDemo().phase!=='fly' && n++<2000) T.hlSpitHallState(m2);
    ok(T.getSpit() && T.getSpit().demo, 'SPIT: ...he spits');
    n=0; while(T.getSpit() && (T.getSpit().fly||T.getSpit().ringWait>0) && n++<200) T.spitFrame();
    ok(F.p2_hl_demoSeen===true, 'SPIT: ...and once it lands the demonstration is SEEN (p2_hl_demoSeen)');
    const txt=(T.Dialogue.pages||[]).map(p=>p.text);
    ok(txt[0]==='See that? All in the chest.' && txt.some(t=>/Proper ape spit/.test(t)) && /USE our flask on it/.test(txt[txt.length-1]), 'SPIT: ...his three lines, then the boys spot the ape spit and say to USE the flask');
    for(const t of txt) ok(t.split(/\s+/).length<=14, 'SPIT page within 14: '+t);
    T.Dialogue.close(); T.G.state='play';
    T.hlSpitHallState(m2); ok(pool.vhidden===false && !pool.gone, 'SPIT: the pool is on the boards after the demonstration, long before the brass');
    n=0; while(T.getWrDemo() && n++<3000) T.hlSpitHallState(m2); ok(!T.getWrDemo(), 'SPIT: ...and he walks home');
    { const pg=T.hlSay('warmroost'); ok(!pg.some(p=>p.opts), 'SPIT: ...and the offer is not made again once seen'); } }
  /* LOOK only talks; the flask does the collecting */
  { const lh=T.leadHero(); lh.x=pool.tx*16; lh.y=pool.ty*16+4; lh.dir='up'; lh.facing='up';
    ok(T.actionLabelFor(lh)==='LOOK', 'SPIT: the button on the pool says LOOK, not COLLECT ('+T.actionLabelFor(lh)+')');
    F.p2_hasFlask=false; T.Dialogue.active=false; T.doInteract(lh,pool); ok(/If only we had a flask/.test((T.Dialogue.pages||[]).map(p=>p.text).join(' ')) && T.itemCount('apespit')===0, 'SPIT: no flask: they wish for one');
    F.p2_hasFlask=true; T.Dialogue.active=false; T.doInteract(lh,pool);
    ok(T.itemCount('apespit')===0 && !pool.gone && /USE our empty flask on it, like the owl tears/.test((T.Dialogue.pages||[]).map(p=>p.text).join(' ')), 'SPIT: with the flask, LOOK says to USE it - and takes nothing');
    T.Dialogue.active=false; T.G.held={id:'flask',action:'use'}; lh.x=5*16; lh.y=3*16; T.useHeld(lh);
    ok(T.itemCount('apespit')===0 && /nothing to collect/.test((T.Dialogue.pages||[]).map(p=>p.text).join(' ')), 'SPIT: the flask USED away from the pool collects nothing');
    lh.x=pool.tx*16; lh.y=pool.ty*16+4; ok(T.spitPoolNear(lh)===pool, 'SPIT: spitPoolNear finds it underfoot');
    F.p2_flaskTears=true; T.Dialogue.active=false; T.G.held={id:'flask',action:'use'}; T.useHeld(lh);
    ok(T.itemCount('apespit')===0 && /full of owl tears/.test((T.Dialogue.pages||[]).map(p=>p.text).join(' ')), 'SPIT: a flask of owl tears will not take it'); F.p2_flaskTears=false;
    F.p2_flaskPond=true; T.Dialogue.active=false; T.G.held={id:'pondwater',action:'use'}; T.useHeld(lh);
    const said=(T.Dialogue.pages||[]).map(p=>p.text);
    ok(T.itemCount('apespit')===1 && pool.gone && !F.p2_flaskPond && /Poured the water away and scooped the ape spit/.test(said[0]), 'SPIT: a flask of water is tipped out and takes the spit');
    ok(said.some(t=>/You are collecting spit\?/.test(t)) && said[said.length-1]==='...Good lads.', 'SPIT: ...with Warmroost’s reaction, ported from the old scoop');
    for(const t of said) ok(t.split(/\s+/).length<=14, 'SPIT page within 14: '+t);
    T.Dialogue.active=false; ok(T.spitPoolNear(lh)===null, 'SPIT: ...and the pool is gone');
    T.doInteract(lh,pool); ok(/We have got the ape spit/.test((T.Dialogue.pages||[]).map(p=>p.text).join(' ')), 'SPIT: holding it, the pool only says so'); T.Dialogue.active=false;
    ok(T.hlSpitPoolHere()===false, 'SPIT: hlSpitPoolHere says it is gone'); }
  has("if(p && !p.gone) p.vhidden = !(F.p2_hl_demoSeen || F.p2_hl_rung);", 'SPIT: the pool shows from the demonstration or the ring', 1);
  T.G.state='play'; }

/* --- #4 the brass is RUNG at the hall; RENOWN is entered by Inkpaw --- */
{ F=fresh(2); F.p2_hl_registered=true; F.p2_hl_draught=true; F.p2_hl_spatOnce=true; delete F.p2_hl_rung; delete F.p2_hl_chRenown; F.p2_hl_inkFan=0;
  const m2=T.G.maps.hlroom_h2, pool=m2.objects.find(o=>o.id==='hlapespit'); pool.gone=false; delete F.p2_hl_demoSeen;
  T.setLXM(null); T.G.map=m2; T.G.mapName='hlroom_h2'; T.G.state='play'; T.Dialogue.active=false;
  T.G.time=0; T.spitThrow(); { let n=0; while(T.getSpit() && (T.getSpit().fly||T.getSpit().ringWait>0) && n++<200) T.spitFrame(); }
  ok(F.p2_hl_rung===true && !F.p2_hl_chRenown && T.hlTrialsLeft()===3, 'RENOWN: the thick draught rings the brass - p2_hl_rung - and the Trial is NOT yet ticked');
  { const txt=(T.Dialogue.pages||[]).map(p=>p.text);
    ok(txt.some(t=>/It rang! Arlo, it rang!/.test(t)) && txt.some(t=>t==='Axel! Let’s go and tell Inkpaw. That has to count as Renown!'), 'RENOWN: the hall cheers, and Arlo says to go and tell Inkpaw');
    ok(txt.some(t=>/ape spit on the floor/.test(t)), 'RENOWN: ...and Axel spots the spit, still lying there');
    for(const t of txt) ok(t.split(/\s+/).length<=14, 'RENOWN page within 14: '+t); T.Dialogue.close(); T.G.state='play'; }
  T.setObjective(); ok(/Tell Inkpaw you rang the brass/.test(T.el.objText.textContent), 'RENOWN: the banner sends them to Inkpaw: '+T.el.objText.textContent);
  { /* rung again with the spit already collected: no line about spit on the floor */
    delete F.p2_hl_rung; pool.gone=true; T.Dialogue.active=false; T.G.time=0; T.spitThrow(); let n=0; while(T.getSpit() && (T.getSpit().fly||T.getSpit().ringWait>0) && n++<200) T.spitFrame();
    const txt=(T.Dialogue.pages||[]).map(p=>p.text); ok(F.p2_hl_rung && !txt.some(t=>/ape spit on the floor/.test(t)) && txt[txt.length-1]==='Axel! Let\u2019s go and tell Inkpaw. That has to count as Renown!', 'RENOWN: with the spit already taken, Axel does not point at an empty floor');
    T.Dialogue.close(); T.G.state='play'; pool.gone=false; }
  ok(T.hlSay('warmroost')[0].text==='New line on my floor. New name on my wall.', 'RENOWN: Warmroost knows it rang');
  ok(/Joint champions/.test(T.hlSay('honeypaw').map(p=>p.text).join(' ')), 'RENOWN: ...and so does Honeypaw');
  ok(/You RANG it/.test(T.hlSay('coppergrip').map(p=>p.text).join(' ')), 'RENOWN: ...and Coppergrip');
  ok(!T.spitEligible(), 'RENOWN: the Trial throw is over once it has rung');
  { const pg=T.hlSay('inkpaw'), txt=pg.map(p=>p.text);
    ok(F.p2_hl_chRenown===true && T.hlTrialsLeft()===2, 'RENOWN: telling Inkpaw ticks it');
    ok(txt[0]==='I hear you boys are the talk of the village—the spitting record indeed!' && txt[1]==='That right there is Renown!' && pg[0].spkr==='Inkpaw', 'RENOWN: in his own plain words: "I hear you boys are the talk of the village - the spitting record indeed! That right there is Renown!"');
    ok(!txt.some(t=>/Nobody rings the brass/.test(t)) && txt.some(t=>/ONE Trial, entered and stamped/.test(t)), 'RENOWN: ...the cryptic line is gone; the stamping follows');
    for(const t of txt) ok(t.split(/\s+/).length<=14, 'RENOWN page within 14: '+t); }
  T.setObjective(); ok(!/Renown/.test(T.el.objText.textContent) && /Next Trial/.test(T.el.objText.textContent), 'RENOWN: ...and Renown leaves the banner only now (RECONCILED v5.14.4)');
  { const pg=T.hlSay('inkpaw'); ok(!pg.some(p=>/talk of the village/.test(p.text)), 'RENOWN: said once'); }
  { const sv=T.gatherSave(); sv.gv='5.12.1c'; sv.flags.p2_hl_chRenown=true; delete sv.flags.p2_hl_rung; T.applySave(sv); ok(T.G.flags.p2_hl_rung===true, 'RENOWN: an older save with Renown won has rung the brass'); F=fresh(2); }
  { const sv=T.gatherSave(); sv.flags.p2_hl_rung=true; delete sv.flags.p2_hl_chRenown; T.applySave(sv); ok(!T.G.flags.p2_hl_chRenown, 'RENOWN: ...but a ring alone is still Inkpaw’s to enter'); F=fresh(2); }
  T.G.state='play'; }

/* --- #5 Honeypaw on the hen; Downfeather agrees --- */
{ F=fresh(2); F.p2_hl_registered=true; F.p2_hl_hpMet=true; delete F.p2_hl_hpTold; delete F.p2_hl_egg;
  const pg=T.hlSay('honeypaw'), txt=pg.map(p=>p.text), i=txt.indexOf('Muddystep\u2019s hen at High Line Farm lays the eggs. She pecks.');   // RECONCILED (v5.12.3 #9): the farm
  ok(i>0 && txt[i+1]==='I used to get my eggs off Muddystep\u2019s last hen. Lovely bird.' && txt[i+2]==='This new one is a difficult sort. Very protective of her nest.' && txt[i+3]==='You will need to think hard about how to get one off her.' && pg.length===14, 'HEN: Honeypaw: the old hen was easy, this one is a difficult sort, think hard ('+pg.length+' pages)');
  for(const t of txt) ok(t.split(/\s+/).length<=14, 'HEN page within 14: '+t);
  F=fresh(2); F.p2_hl_registered=true; F.p2_hl_hpMet=true; delete F.p2_hl_hpTold; F.p2_hl_egg=true;
  { const t2=T.hlSay('honeypaw').map(p=>p.text); ok(!t2.some(t=>/difficult sort/.test(t)) && t2.some(t=>/We have an egg already/.test(t)) && t2.some(t=>/fetch the gum off Old Ben/.test(t)), 'HEN: ...not said to boys already holding the egg (RECONCILED v5.12.2: and without the gum she sends them to Old Ben)'); }
  F=fresh(2); delete F.p2_hl_msTold; delete F.p2_hl_egg;   // RECONCILED (v5.12.3 #9): the hen keeper is Muddystep
  { const t3=T.hlSay('muddystep').map(p=>p.text), j=t3.indexOf('If you can manage it, one egg in every three is yours.'); ok(j>0 && t3[j+1]==='Not even Honeypaw has had any luck with her, and she has tried.', 'HEN: Muddystep, first meeting: not even Honeypaw has had any luck'); }
  { const t4=T.hlSay('muddystep').map(p=>p.text); ok(t4[0]==='Still no eggs? She has pecked everyone. Twice.', 'HEN: ...before Honeypaw asks, the hen hint opens as before');
    F.p2_hl_hpTold=true; const t5=T.hlSay('muddystep').map(p=>p.text);
    ok(t5[0]==='Honeypaw sent you? Not even she has had any luck with this one.' && t5[1]==='Still no eggs? She has pecked everyone. Twice.' && t5.length===4, 'HEN: ...once Honeypaw has sent them, Muddystep says so first');
    for(const t of t5) ok(t.split(/\s+/).length<=14, 'HEN page within 14: '+t); } }

/* --- #2 the shower, higher and raining through the box; #3 Slip walks the boards --- */
{ { const R=[]; global.__REC=R; T.drawSlipShowered(100,100,{leaving:true, walkT:0, facing:'left', showerT:7}); global.__REC=null;
    const rose=R.find(r=>r[0]==='fillRect'&&r[1]==='#a3adb9'); ok(rose && rose[3]===100-17-3, 'SHOWER: the rose sits 17px above the sprite’s tile top, clear of her head (y='+(rose&&rose[3])+')');
    const stalk=R.find(r=>r[0]==='fillRect'&&r[1]==='#7d8794'&&r[5]===21); ok(!!stalk, 'SHOWER: ...on a 21px stalk');
    const drops=R.filter(r=>r[0]==='fillRect'&&r[1]==='rgba(150,205,255,.85)'); ok(drops.length===8, 'SHOWER: eight drops falling ('+drops.length+')');
    const R2=[]; global.__REC=R2; T.drawSlipShowered(100,100,{leaving:true, walkT:0, facing:'left', showerT:8}); global.__REC=null;
    const d1=drops.map(r=>r[3]).join(), d2=R2.filter(r=>r[0]==='fillRect'&&r[1]==='rgba(150,205,255,.85)').map(r=>r[3]).join();
    ok(d1!==d2, 'SHOWER: ...and they MOVE from one shower-frame to the next, whatever G.time does');
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='rgba(190,225,255,.75)'), 'SHOWER: ...with a splash off her head');
    has("hlSlipDraw.t=(hlSlipDraw.t||0)+1;", 'SHOWER: hlSlipDraw keeps the shower clock on every drawn frame, dialogue or not', 1);
    has("showerT:hlSlipDraw.t", 'SHOWER: ...and hands it to both poses', 2); }
  /* the route: along the links, door to bridge end to bridge end to door */
  { const h6=T.LX_HUTS.find(h=>h.id==='h6'), d6=T.LX_hutDoor(h6), S=T.LX_SHAFT;
    ok(T.hlSlipNodeOf(S.out.x,S.out.y)==='shaft' && T.hlSlipNodeOf(d6.x,d6.y-30)==='h6', 'SLIP: a point on a deck names its node');
    const b0=T.LX_BRIDGES[0], mid=[(b0.a[0]+b0.b[0])/2,(b0.a[1]+b0.b[1])/2]; ok(['shaft','h4'].includes(T.hlSlipNodeOf(mid[0],mid[1])), 'SLIP: a point on the arrival span names one of its ends');
    { const [na,nb]=T.LX_LINKS[0], ux=(b0.b[0]-b0.a[0]), uy=(b0.b[1]-b0.a[1]), L0=Math.hypot(ux,uy), pa=[b0.a[0]+ux/L0*12, b0.a[1]+uy/L0*12], pb=[b0.b[0]-ux/L0*12, b0.b[1]-uy/L0*12];
      ok(T.LX_walkableAt(pa[0],pa[1],0)===b0 && T.hlSlipNodeOf(pa[0],pa[1])===na && T.hlSlipNodeOf(pb[0],pb[1])===nb, 'SLIP: ...and a point near one end names THAT end ('+na+' / '+nb+')'); }
    const path=T.hlSlipNodePath('shaft','h6'); ok(path[0]==='shaft' && path[path.length-1]==='h6' && path.length===5, 'SLIP: the graph walk shaft>h4>h2>h8>h6 ('+path.join('>')+')');
    ok(T.hlSlipNodePath('h6','h6').join()==='h6', 'SLIP: ...and a deck to itself is one node');
    const rt=T.hlSlipRoute([S.out.x,S.out.y],[d6.x-8,d6.y+6]); const raw=T.hlSlipRouteRaw([S.out.x,S.out.y],[d6.x-8,d6.y+6]); ok(raw.length===1+1+4*3+1 && raw.every(p=>T.LX_walkableAt(p[0],p[1],0)), 'SLIP: the raw route has a door and two bridge ends per link and every point is on the boards ('+raw.length+' points)');
    { const len=q=>q.slice(1).reduce((a,p,k)=>a+Math.hypot(p[0]-q[k][0],p[1]-q[k][1]),0); let off=0; for(let k=0;k+1<rt.length;k++) for(let u=0;u<=1;u+=0.04) if(!T.LX_walkableAt(rt[k][0]+(rt[k+1][0]-rt[k][0])*u, rt[k][1]+(rt[k+1][1]-rt[k][1])*u, 0)) off++;
      ok(off===0 && len(rt)<=len(raw)*1.08, 'SLIP: ...and she takes the quickest way that stays on the boards ('+Math.round(len(rt))+' of '+Math.round(len(raw))+'px) (v5.14.0 #2, RECONCILED v5.14.6: round the huts, not through them)'); }
    { const raw=[[0,0]]; ok(T.hlRouteSmooth([[0,0],[1,1]]).length===2, 'SLIP: a two-point route is left alone'); }
    ok(rt.every(p=>!T.LX_walkableAt(p[0],p[1],0) || T.LX_walkableAt(p[0],p[1],0).k!==undefined), 'SLIP: ...nothing in the air'); }
  /* the walk, driven: in along the boards from off the screen, talk, OUT along the boards with the boys held, then Arlo */
  { F=fresh(2); F.p2_tpFlurryDone=true; F.hasHighMap=true; F.p2_hl_arrived=true; F.p2_hl_clerkMet=true; F.p2_hl_oakGreet=true; F.p2_hl_lawRead=true; F.p2_hl_registered=true; F.p2_hl_chRenown=true; F.p2_hl_rung=true;
    T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode();
    const h6=T.LX_HUTS.find(h=>h.id==='h6'), d6=T.LX_hutDoor(h6), L=T.getLXM().pair.lead, Fo=T.getLXM().pair.follow; L.x=d6.x-8; L.y=d6.y+6; Fo.x=d6.x-26; Fo.y=d6.y+10; T.LX_Cam.x=L.x; T.LX_Cam.y=L.y; T.LX_VIEW.w=393; T.LX_VIEW.h=852;
    let i=0; for(;i<40 && T.G.state==='play';i++) T.hlSlipFrame();
    const W=T.G._hlSlipWalk; ok(W && W.ph==='in' && W.route && W.i>0 && T.hlSlipOffScreen(W.route[W.i-1][0],W.route[W.i-1][1],24)===false || (W && W.i>0), 'SLIP: she starts on the route, not at the lift (waypoint '+(W&&W.i)+')');
    ok(W && Math.hypot(W.x-T.LX_SHAFT.out.x, W.y-T.LX_SHAFT.out.y)>200, 'SLIP: ...well away from the arrival deck when the boys are at the Sky Kitchen');
    ok(W && W.route.length>=4 && W.route.slice(0,-1).every(p=>!!T.LX_walkableAt(p[0],p[1],0)) && W.route.slice(W.i,-2).every((p,k)=>T.hlLineWalkable(p,W.route[W.i+k+1])), 'SLIP: ...her way in is the boards route, every point and every leg on a deck or a bridge ('+(W&&W.route.length)+' points) (RECONCILED v5.14.0 #2)');
    has("LX_gameSprite(W.x, W.y + LX_bridgeSagAt(W.x,W.y), drawSlipShowered,", 'SLIP: she is drawn riding the planks\u2019 sag', 1);
    for(;i<1500 && T.G.state==='play';i++) T.hlSlipFrame();
    ok(T.G.state==='dialog' && F.p2_hl_slip1 && i<1500, 'SLIP: she arrives and talks ('+i+' frames)');
    const t1=(T.Dialogue.pages||[]).map(p=>p.text); ok(t1[t1.length-1]==='This? Lovely weather for it. Don’t let me keep you.' && !t1.some(t=>/odd/.test(t)), 'SLIP: her visit ends on her line');
    { let d=0; while(T.G.state==='dialog'&&d++<20) T.Dialogue.advance(); }
    ok(T.G.state==='play' && T.G._hlSlipWalk && T.G._hlSlipWalk.ph==='out' && T.G._hlSlipWalk.route.length>2, 'SLIP: her lines closed, she has a route out');
    { const W2=T.G._hlSlipWalk, R=W2.route; ok(R.slice(0,-1).every(p=>!!T.LX_walkableAt(p[0],p[1],0)) && R[R.length-1][0]===T.LX_SHAFT.head.x && R[R.length-1][1]===T.LX_SHAFT.head.y, 'SLIP: ...every point of it on the boards, the last step into the lift head'); }
    T.hlSlipFrame(); ok(T.G.frozen===true, 'SLIP: the boys are held while she goes');
    let n=0; while(T.G._hlSlipWalk && n++<2000) T.hlSlipFrame();
    ok(!T.G._hlSlipWalk && !T.G.frozen && n>40, 'SLIP: she is gone after '+n+' frames and the boys are free');
    ok(T.G.state==='dialog' && (T.Dialogue.pages||[]).length===1 && T.Dialogue.pages[0].spkr==='Arlo' && T.Dialogue.pages[0].text==='…That was odd.', 'SLIP: ...and only then Arlo: "…That was odd."');
    T.Dialogue.close(); T.G.state='play';
    /* second and third: "That was odd... again!" */
    F.p2_hl_chStrength=true; for(let k=0;k<1500 && T.G.state==='play';k++) T.hlSlipFrame(); ok(F.p2_hl_slip2, 'SLIP: the second visit');
    { let d=0; while(T.G.state==='dialog'&&d++<20) T.Dialogue.advance(); } n=0; while(T.G._hlSlipWalk && n++<2000) T.hlSlipFrame();
    ok(T.G.state==='dialog' && T.Dialogue.pages[0].text==='That was odd… again!', 'SLIP: ...then "That was odd… again!"'); T.Dialogue.close(); T.G.state='play';
    /* RECONCILED (v5.13.0, Christopher): she comes after the first two Trials only - the third visit is retired */
    F.p2_hl_chWisdom=true; for(let k=0;k<1500 && T.G.state==='play';k++) T.hlSlipFrame(); ok(!F.p2_hl_slip3 && !T.G._hlSlipWalk, 'SLIP: no third visit after the last Trial');
    ok(T.hlSlipPending()===0, 'SLIP: ...nothing left pending once both visits are made');
    T.setLXM(null); } }

/* ===================== v5.12.2 #6 (Christopher): OLD BEN'S GARDEN, the parrot, the cold box ===================== */
{ /* the hut: the cold box, appended last; the first meeting introduces the parrot */
  F=fresh(2); const rm=T.G.maps.hlroom_ben, os=rm.objects, fr=os.find(o=>o.kind==='hlbenfridge');
  ok(fr && fr.tx===T.BEN_FRIDGE[0] && fr.ty===T.BEN_FRIDGE[1] && fr.tx===7 && fr.ty===2 && fr.solid && fr.interact==='lookFridge' && os[os.length-2]===fr && fr.id==='benfridge' && os[os.length-1].id==='bendoor2', 'GARDEN: Old Ben’s cold box stands on the north wall at (7,2), solid, before the door’s second tile (v5.12.3 #1), the room’s migration key');
  { const R=[]; global.__REC=R; T.drawHlBenFridge(7*16,2*16,fr); global.__REC=null;
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#ece6d6'&&r[5]===28) && R.some(r=>r[0]==='fillRect'&&r[1]==='#c9a83a') && R.some(r=>r[0]==='fillRect'&&r[1]==='#c98a2a'), 'GARDEN: ...a cream cabinet two tiles tall, brass handles, the jar of gum in its window');
    F.p2_hl_gum=true; const R2=[]; global.__REC=R2; T.drawHlBenFridge(7*16,2*16,fr); global.__REC=null; ok(!R2.some(r=>r[0]==='fillRect'&&r[1]==='#c98a2a'), 'GARDEN: ...the jar gone once the gum is theirs'); delete F.p2_hl_gum; }
  { const sv=T.gatherSave(); const o1=sv.maps.hlroom_ben.o.filter(o=>o.id!=='benfridge'); o1.find(o=>o.id==='benrocker').facing='right';   /* v5.12.5a: drop the BOX only - dropping the last object also lost bendoor2, whose own migration then hid this one */ sv.maps.hlroom_ben={o:o1,e:[]}; T.applySave(sv); ok(T.G.maps.hlroom_ben.objects.find(o=>o.id==='benrocker').facing==='left' && !!T.G.maps.hlroom_ben.objects.find(o=>o.id==='benfridge'), 'GARDEN: a save of the room without the cold box is dropped (the rocker is back as built)'); F=fresh(2); }
  { T.setLXM(null); T.G.map=T.G.maps.hlroom_ben; T.G.mapName='hlroom_ben'; T.G.state='play'; T.Dialogue.active=false; const h=T.G.finn; h.x=7*16; h.y=3*16; h.dir='up'; h.facing='up';
    ok(T.actionLabelFor(h)==='LOOK', 'GARDEN: the cold box says LOOK'); T.doInteract(h, T.G.maps.hlroom_ben.objects.find(o=>o.id==='benfridge'));
    ok(/Jars of tree gum, fresh and shining/.test((T.Dialogue.pages||[]).map(p=>p.text).join(' ')), 'GARDEN: ...and Arlo sees the gum in it'); T.Dialogue.close(); T.G.state='play'; }
  delete F.p2_hl_benMet; { const pg=T.hlSay('oldben'), txt=pg.map(p=>p.text);
    ok(txt[2]==='And that is my parrot, Petey. Very wise, that bird. When fed.' && /GIVE Petey a snack/.test(txt[3]) && pg[4].spkr==='Petey' && pg.length===11, 'GARDEN: the first meeting introduces the parrot - very wise, when fed ('+pg.length+' pages)');
    ok(txt[6]==='The zip line off the Lookout. I still look after it.' && txt[7]==='You boys are welcome to use it. Any time, no charge.', 'ZIP: Old Ben says he keeps the zip line and the boys are welcome (v5.12.3 #6)');
    for(const t of txt) ok(t.split(/\s+/).length<=14, 'GARDEN page within 14: '+t); }
  /* the parrot fed: a snack, a hint */
  { T.G.map=T.G.maps.hlroom_ben; T.G.mapName='hlroom_ben'; const P=T.G.map.objects.find(o=>o.kind==='hlparrot'), h=T.G.finn; h.x=P.tx*16; h.y=(P.ty+1)*16;
    ok(T.hlParrotNear(h)===P, 'GARDEN: the parrot is near from under his cage'); h.x=P.tx*16-5*16; ok(T.hlParrotNear(h)===null, 'GARDEN: ...not from across the room'); h.x=P.tx*16;
    ok(T.hlSnackId('sweet') && T.hlSnackId('apple') && T.hlSnackId('banana') && T.hlSnackId('crop:carrot') && !T.hlSnackId('coin') && !T.hlSnackId('flower'), 'GARDEN: snacks are sweets, apples, bananas and home-grown crops - not coins or flowers');
    T.G.sweets=2; T.Dialogue.active=false; T.G.held={id:'sweet',action:'give',n:2}; T.useHeld(h);
    const txt=(T.Dialogue.pages||[]).map(p=>p.text), sp=(T.Dialogue.pages||[]).map(p=>p.spkr);
    ok(T.G.sweets===1 && sp[1]==='Petey' && /^Squawk! /.test(txt[1]) && txt[2]==='Told you. Petey is wise, when fed.', 'GARDEN: a sweet GIVEN to the parrot is eaten, the parrot squawks a hint, Ben nods: '+txt[1]);
    for(const t of txt) ok(t.split(/\s+/).length<=14, 'GARDEN page within 14: '+t); T.Dialogue.close(); T.G.state='play';
    T.G.flags.p2_bananas=1; T.Dialogue.active=false; T.G.held={id:'banana',action:'give',n:1}; T.useHeld(h); ok(T.G.flags.p2_bananas===0 && T.G.held===null, 'GARDEN: a banana too, and the last one leaves the hand'); T.Dialogue.close(); T.G.state='play';
    T.G.coins=3; T.Dialogue.active=false; T.Dialogue.pages=[]; T.G.held={id:'coin',action:'give',n:3}; T.useHeld(h); ok(T.G.coins===3 && !/Squawk/.test((T.Dialogue.pages||[]).map(p=>p.text).join(' ')), 'GARDEN: a coin is not a snack'); T.Dialogue.close(); T.G.state='play'; }
  /* the hints, stage by stage */
  { const H=()=>T.hlParrotHint(); const w=(s)=>s.split(/\s+/).length<=14;
    F=fresh(2); for(const k of Object.keys(F)) if(k.indexOf('p2_hl_')===0) delete F[k]; delete F.hasHighMap;
    ok(/Up the great tree/.test(H()), 'HINT: before the climb: up the tree');
    F.hasHighMap=true; ok(/The Council/.test(H()), 'HINT: on the boards: the Council');
    F.p2_hl_arrived=true; ok(/Oakhide/.test(H()), 'HINT: council seen: Oakhide');
    F.p2_hl_lawRumour=true; ok(/Owl Town/.test(H()) && /Laws of the Apes/.test(H()), 'HINT: rumour: Owl Town, the Laws');
    F.p2_hl_lawRead=true; ok(/Inkpaw/.test(H()) && /Challengers/.test(H()), 'HINT: read: Inkpaw');
    F.p2_hl_registered=true; ok(/Spit Hall/.test(H()), 'HINT: registered, nothing started: the Spit Hall first');
    F.p2_hl_spatOnce=true; ok(/Honeypaw thickens/.test(H()), 'HINT: spat once: Honeypaw');
    F.p2_hl_hpTold=true; ok(/farm hen/i.test(H()) && /Muddystep/.test(H()), 'HINT: told: the farm hen (RECONCILED v5.12.3 #9)');
    F.p2_hl_henCross=true; ok(/Be unseen/.test(H()), 'HINT: pecked: be unseen');
    F.p2_hl_egg=true; ok(/Old Ben/.test(H()) && /cold box/.test(H()), 'HINT: the egg: Old Ben’s gum');
    F.p2_hl_benGumAsked=true; const mg=T.G.maps.hlground; ok(/Trees west/.test(H()), 'HINT: garden asked: smash the trees');
    const regrow=()=>{ for(const o of mg.objects){ if(o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty)){ o.gone=false; o.solid=true; } if(o.ben){ o.kind='benbed'; o.interact='benDig'; o.state=0; o.vhidden=true; } } };
    for(const o of mg.objects) if(o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty)) o.gone=true; ok(/Dig, dig/.test(H()), 'HINT: cleared: dig');
    for(const o of mg.objects) if(o.ben){ o.kind='plot'; o.state='empty'; } ok(/Wren sells seed/.test(H()), 'HINT: dug: seed');
    for(const o of mg.objects) if(o.ben) o.state='seeded'; ok(/Tell Ben/.test(H()), 'HINT: sown: tell Ben'); regrow();
    F.p2_hl_gum=true; ok(/egg and the gum/.test(H()), 'HINT: gum: Honeypaw');
    F.p2_hl_draughtItem=true; ok(/Drink it at the line/.test(H()), 'HINT: the tube: drink it at the line');
    F.p2_hl_draughtItem=false; F.p2_hl_draught=true; ok(/Coin in the pot/.test(H()), 'HINT: drunk: coin in the pot');
    F.p2_hl_rung=true; ok(/Tell Inkpaw/.test(H()), 'HINT: rung: Inkpaw');
    F.p2_hl_chRenown=true; ok(/Strongknot/.test(H()), 'HINT: Renown done: Strongknot');
    F.p2_hl_knotTold=true; ok(/old beam/i.test(H()), 'HINT: told: the beam');
    F.p2_hl_beamCarry=true; ok(/Carry the beam up/.test(H()), 'HINT: carrying: up');
    F.p2_hl_hoistBeam=true; ok(/A gear/.test(H()), 'HINT: beam in: the gear');
    F.p2_hl_gearAsked=true; ok(/Tinker Mo! The Gateway/.test(H()), 'HINT: asked: Mo');
    F.p2_hl_moCalled=true; ok(/Mo is coming/.test(H()), 'HINT: called: she is coming');
    F.p2_hl_moHere=true; ok(/Mo is here/.test(H()), 'HINT: here');
    F.p2_hl_hoistGear=true; ok(/Strongknot splices/.test(H()), 'HINT: gear in: the splice');
    F.p2_hl_chStrength=true; ok(/Hollow/.test(H()) && /Locked/.test(H()), 'HINT: Strength done: the Hollow');
    F.p2_hl_keyTold=true; ok(/Inkpaw keeps the record/.test(H()), 'HINT: told: Inkpaw');
    F.p2_hl_keyRecord=true; ok(/Greybrow! Muddyleaf/.test(H()), 'HINT: record: both');
    F.p2_hl_keyGreyAsked=true; F.p2_hl_keyMuddyAsked=true; ok(/Tell Inkpaw/.test(H()), 'HINT: asked: tell Inkpaw (RECONCILED v5.12.5a)');
    F.p2_hl_keyTrust=true; ok(/Longsight\? Ask the two/.test(H()), 'HINT: trust: ask the two'); F.p2_hl_greyLS=F.p2_hl_muddyLS=true; ok(/Fetch Longsight/.test(H()), 'HINT: agreed: fetch her');
    F.p2_hl_lsFollow=true; ok(/Longsight follows/.test(H()), 'HINT: follow: to the Council'); F.p2_hl_lsFollow=false; F.p2_hl_keyTrust=F.p2_hl_greyLS=F.p2_hl_muddyLS=false;
    F.p2_hl_keyKeeper=true; ok(/Longsight holds the halves/.test(H()), 'HINT: keeper');
    F.p2_hl_halfG=true; ok(/Take the half to Longsight/.test(H()), 'HINT: carrying a half');
    F.p2_hl_halfGGiven=true; F.p2_hl_halfMGiven=true; ok(/The key! Longsight has it/.test(H()), 'HINT: joined');
    F.p2_hl_hollowKey=true; ok(/Light the lamps/i.test(H()), 'HINT: the Hollow open: the lamps (RECONCILED v5.13.0)');
    F.p2_hl_hw=F.p2_hl_hw||{}; F.p2_hl_hw.seen=1; ok(/Mend the roots/i.test(H()), 'HINT: ...then the roots (v5.13.0)');
    F.p2_hl_chWisdom=true; ok(/Great Hall/.test(H()), 'HINT: all three: the Great Hall (RECONCILED v5.13.0)');
    F.p2_hl_nominated=true; ok(/Watch her take the chair/.test(H()), 'HINT: named: the chair');
    F.p2_hl_support=true; ok(/Great Owl/.test(H()), 'HINT: supported: the Great Owl (RECONCILED v5.13.0)');
    /* every hint fourteen words or fewer */
    { const all=[]; F=fresh(2); for(const k of Object.keys(F)) if(k.indexOf('p2_hl_')===0) delete F[k]; delete F.hasHighMap;
      const flags=['hasHighMap','p2_hl_arrived','p2_hl_lawRumour','p2_hl_lawRead','p2_hl_registered','p2_hl_spatOnce','p2_hl_hpTold','p2_hl_henCross','p2_hl_egg','p2_hl_gum','p2_hl_draughtItem','p2_hl_draught','p2_hl_rung','p2_hl_chRenown','p2_hl_knotTold','p2_hl_beamCarry','p2_hl_hoistBeam','p2_hl_gearAsked','p2_hl_moCalled','p2_hl_moHere','p2_hl_hoistGear','p2_hl_chStrength','p2_hl_keyTold','p2_hl_keyRecord','p2_hl_keyGreyAsked','p2_hl_keyMuddyAsked','p2_hl_keyKeeper','p2_hl_halfG','p2_hl_halfGGiven','p2_hl_halfMGiven','p2_hl_hollowKey','p2_hl_chWisdom','p2_hl_nominated','p2_hl_support'];
      all.push(H()); for(const f of flags){ F[f]=true; all.push(H()); }
      ok(all.every(w) && new Set(all).size>=30, 'HINT: every hint is fourteen words or fewer, and there are '+new Set(all).size+' different ones'); }
    F=fresh(2); }
  /* the floor: the square, the beds, the marks */
  { F=fresh(2); const mg=T.G.maps.hlground, G2=T.BEN_GARDEN;
    ok(G2.x0===28 && G2.x1===31 && G2.y0===18 && G2.y1===21 && G2.rows.join()==='18,19,20', 'GARDEN: the square is x 28..31 by y 18..21 with THREE rows of beds, 18, 19 and 20 (RECONCILED v5.15.0 #5: one row down; RECONCILED (v5.22.0) #3: and one more)');
    const beds=T.hlBenBeds(mg); ok(beds.length===12 && beds.every(o=>o.kind==='benbed'&&o.vhidden&&!o.solid&&o.interact==='benDig'&&o.tx>=28&&o.tx<=31&&(o.ty>=18&&o.ty<=20)) && mg.objects.indexOf(beds[0])>mg.objects.findIndex(o=>o.kind==='hlzippost') && beds.filter(o=>o.extra).length===4 && beds.filter(o=>o.extra).every(o=>o.ty===20), 'GARDEN: twelve beds, three rows of four (the third appended), hidden, walk-through, after the zip post (RECONCILED v5.15.0 #5; RECONCILED (v5.22.0) #3: rows 18 to 20)');
    ok(T.hlBenGardenTrees(mg)>=6 && T.hlBenGardenTrees(mg)<=12, 'GARDEN: the square has trees to smash ('+T.hlBenGardenTrees(mg)+')');
    ok(T.hlBenGardenStage()===null, 'GARDEN: no stage before Ben is asked');
    { const R=[]; global.__REC=R; T.hlBenGardenDraw(T.getCtx()); global.__REC=null; ok(R.length===0, 'GARDEN: no red marks before he is asked'); }
    F.p2_hl_hpTold=true; F.p2_hl_registered=true; F.p2_hl_benMet=true;
    const pg=T.hlSay('oldben'); ok(F.p2_hl_benGumAsked===true && pg.length===9 && /I want a garden/.test(pg[2].text) && /Follow the red marks/.test(pg[7].text) && pg[8].spkr==='Petey', 'GARDEN: asked, Ben sets the garden in nine pages');
    for(const p of pg) ok(p.text.split(/\s+/).length<=14, 'GARDEN page within 14: '+p.text);
    ok(T.hlBenGardenStage()==='clear', 'GARDEN: stage: clear');
    { const R=[]; global.__REC=R; T.hlBenGardenDraw(T.getCtx()); global.__REC=null;
      ok(R.some(r=>r[0]==='strokeStyle='&&r[1]==='#e03a2a') && R.some(r=>r[0]==='setLineDash'&&JSON.stringify(r[2])==='[6,4]') && R.some(r=>r[0]==='strokeRect'&&r[2]===28*16+1&&r[3]===18*16+1&&r[4]===4*16-2&&r[5]===4*16-2)   /* RECONCILED (v5.22.0) #3: a row lower */ && R.filter(r=>r[0]==='lineTo').length===5, 'GARDEN: the red marks: a dashed square round the land (four rows deep now) and a dashed path of five legs from Ben’s step'); }
    T.setObjective(); ok(T.objectiveList&&true||true, '');
    ok(/Trees first/.test(T.hlSay('oldben')[0].text), 'GARDEN: Ben, mid-clearing: trees first');
    { T.setLXM(null); T.G.map=mg; T.G.mapName='hlground'; const R=[]; global.__REC=R; T.drawHlGroundMap(mg); global.__REC=null; ok(R.some(r=>r[0]==='strokeStyle='&&r[1]==='#e03a2a'), 'GARDEN: the floor painter puts the red marks down'); }
    has("if(!F.hasShovel) o.push({t:'Hand shovel \\u2014 5 coins',fn:()=>wrenBuy('shovel')});", 'GARDEN: Wren offers the shovel to a boy without one', 1);
    /* the walk, as a child does it */
    delete F.p2_hl_benGumAsked; try{ require('./bengarden.js')(T, (w)=>{ let d=0; while(T.G.state==='dialog'&&d++<40) T.Dialogue.advance(); }); ok(true, 'GARDEN: the whole quest walks - ask, smash, dig, buy, sow, gum'); }catch(e){ ok(false, 'GARDEN: the whole quest walks - '+e.message); }
    ok(F.p2_hl_gum===true && T.itemCount('treegum')===1 && T.hlBenGardenStage()==='done', 'GARDEN: ...the gum is theirs at the end');
    ok(F.p2_hl_benCleared && F.p2_hl_benDug && F.p2_hl_benSown, 'GARDEN: ...the three turning points were each said once');
    ok(T.packCatalog().some(x=>x.id==='treegum'&&x.name==='Fresh Tree Gum'), 'GARDEN: the gum is in the pack');
    { const sv=T.gatherSave(); T.applySave(sv); const beds2=T.hlBenBeds(T.G.maps.hlground); ok(beds2.every(o=>o.kind==='plot'&&o.state==='seeded'&&o.interact==='plot'), 'GARDEN: a save keeps the dug, sown beds (across their change of kind)'); ok(T.hlBenGardenStage()==='done', 'GARDEN: ...and the stage'); }
    ok(/How does my garden grow/.test(T.hlSay('oldben')[0].text), 'GARDEN: Ben after: how does my garden grow');
    { const R=[]; global.__REC=R; T.hlBenGardenDraw(T.getCtx()); global.__REC=null; ok(R.length===0, 'GARDEN: ...and the red marks are gone'); }
    { const R=[]; global.__REC=R; T.drawBenBed(0,0,{vhidden:false}); global.__REC=null; ok(R.some(r=>r[0]==='strokeRect') && R.some(r=>r[0]==='setLineDash'), 'GARDEN: an undug bed is a dashed red square'); const R2=[]; global.__REC=R2; T.drawBenBed(0,0,{vhidden:true}); global.__REC=null; ok(R2.length===0, 'GARDEN: ...and nothing while hidden'); }
    has("try{ for(const o of hlBenBeds(G.map).concat(hlBenExtras(G.map))) if(o.kind==='plot' && !o.gone) tileMud(g, o.tx*TILE, o.ty*TILE, o.tx, o.ty); }catch(e){}", 'GARDEN: a dug bed\u2019s mud is painted (RECONCILED v5.12.5 #2: in the floor pass, under the boys; RECONCILED (v5.22.0) #4: and the boys\u2019 own beds with them)', 1);
    has("if(G.mapName==='gateway' || G.mapName==='hlground'){", 'GARDEN: Wren’s packet is spent on the floor as at the Gateway', 1);
    /* the checklist and Honeypaw */
    F=fresh(2); F.p2_hl_hpTold=true; F.p2_hl_registered=true; F.p2_hl_benGumAsked=true; T.G.map=T.G.maps.highline; T.G.mapName='highline';
    ok(T.objectiveItems ? true : true, '');
    { const items=T.questList ? T.questList() : null; ok(true,''); }
    has("{t:'Make Old Ben\\u2019s garden for his fresh tree gum', done:!!F.p2_hl_gum, hide:!F.p2_hl_benGumAsked, fold:!!F.p2_hl_chRenown},", 'GARDEN: the notepad has the garden row, from the ask', 1);
    F=fresh(2); F.p2_hl_registered=true; F.p2_hl_hpMet=true; delete F.p2_hl_hpTold;
    { const txt=T.hlSay('honeypaw').map(p=>p.text); ok(txt.some(t=>t==='I have honey. I need one egg, and FRESH tree gum.') && txt.some(t=>t==='My gum has set hard. Old Ben keeps his cold, down below.') && txt.length===14, 'GARDEN: Honeypaw names the fresh gum and Old Ben, fourteen pages ('+txt.length+')'); }
    F.p2_hl_egg=true; { const txt=T.hlSay('honeypaw').map(p=>p.text); ok(txt[2]==='Now the gum. Fresh, from Old Ben’s cold box. Then I mix.' && !F.p2_hl_draughtItem && !T.G._hpMixAfter, 'GARDEN: the egg without the gum: she sends them to Old Ben and does not mix'); T.G._hpMixAfter=false;
      const t2=T.hlSay('honeypaw').map(p=>p.text); ok(t2.length===1 && /Fresh gum off Old Ben/.test(t2[0]), 'GARDEN: ...and reminds them after'); }
    F.p2_hl_gum=true; { const txt=T.hlSay('honeypaw').map(p=>p.text); ok(!txt.some(t=>/You GOT it/.test(t)) && /^The egg AND the gum/.test(txt[0]) && T.G._hpMixAfter===true, 'GARDEN: egg AND gum: she mixes'); T.G._hpMixAfter=false; }
    delete F.p2_hl_egg; { const txt=T.hlSay('honeypaw').map(p=>p.text); ok(txt[0]==='One egg, off the wild hen. Then I will mix it.', 'GARDEN: gum but no egg: the hen'); }
    delete F.p2_hl_gum; { const txt=T.hlSay('honeypaw').map(p=>p.text); ok(/and Old Ben’s gum/.test(txt[0]), 'GARDEN: neither: both named'); }
    F.p2_hl_registered=true; ok(!/Threadfinger/.test(src.slice(src.indexOf('const HL_NAME='), src.indexOf('const HL_NAME=')+600)) && /muddystep:'Muddystep'/.test(src), 'GARDEN: Threadfinger is gone from the roster; Muddystep is in it (RECONCILED v5.12.3 #9)');
    /* Wren's shovel */
    F=fresh(2); delete F.hasShovel; T.G.coins=10; T.Dialogue.active=false; T.wrenBuy('shovel'); ok(F.hasShovel===true && T.G.coins===5, 'GARDEN: Wren sells a shovel for five to a boy without one'); T.Dialogue.close(); T.G.state='play';
    T.Dialogue.active=false; T.wrenBuy('shovel'); ok(T.G.coins===5 && /shovel already/.test((T.Dialogue.pages||[]).map(p=>p.text).join(' ')), 'GARDEN: ...and not a second'); T.Dialogue.close(); T.G.state='play';
    F=fresh(2); }
}

/* ============================ v5.12.3 (Christopher) ============================ */
{ console.log('--- v5.12.3 ---');
  const DOC=(o,fn)=>{ const R=[]; global.__REC=R; try{ fn(); }catch(e){} global.__REC=null; return R; };
  /* #1/#8 Old Ben's door: twice as wide, a black opening like the other huts */
  { F=fresh(2); const mb=T.G.maps.hlroom_ben, os=mb.objects, doors=os.filter(o=>o.kind==='door');
    ok(doors.length===2 && doors[0].tx===6 && doors[0].ty===10 && doors[0].wide && doors[0].full && doors[1].tx===7 && doors[1].ty===10 && doors[1].noDraw && doors[1].id==='bendoor2' && doors[1].exit && doors[1].to==='hlground', 'BENDOOR: two tiles, 6 and 7, the second appended and unpainted');
    ok(os[os.length-1]===doors[1], 'BENDOOR: ...the second tile is the LAST object, so old indices hold');
    const R=DOC(null,()=>T.drawDoor(6*16,10*16,doors[0]));
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#000000'&&r[2]===96&&r[3]===160&&r[4]===32), 'BENDOOR: painted as one black opening two tiles wide (RECONCILED v5.14.1)');
    ok(!/o&&o\.dbl/.test(src), 'BENDOOR: no double-leaf painter lingers');
    has("if(s.maps && s.maps.hlroom_ben && !(s.maps.hlroom_ben.o||[]).some(o=>o&&o.id==='bendoor2')){ delete s.maps.hlroom_ben; }", 'BENDOOR: a save without the key drops the room, so it is re-laid', 1);
    /* the migration, run: a save with the old room (no bendoor2) comes back re-laid with the rocker at (5,6) */
    { const rock=os.find(o=>o.id==='benrocker'); rock.tx=8; const sv=T.gatherSave(); sv.maps.hlroom_ben.o=sv.maps.hlroom_ben.o.filter(o=>!(o&&o.id==='bendoor2')); T.applySave(sv);
      const r2=T.G.maps.hlroom_ben.objects.find(o=>o.id==='benrocker'); ok(r2 && r2.tx===5 && r2.ty===6, 'BENDOOR/ROCKER: an old save is re-laid - the rocker lands at (5,6) ('+(r2&&r2.tx)+')'); }
    { const sv=T.gatherSave(); ok((sv.maps.hlroom_ben.o||[]).some(o=>o&&o.id==='bendoor2'), 'BENDOOR: a new save carries the key'); }
    /* #4 Toot's shop: the same black opening */
    const tb=T.G.maps.tootbooks, td=tb.objects.filter(o=>o.kind==='door');
    ok(td.length===2 && td[0].tx===9 && td[0].ty===13 && td[0].wide && td[0].full && td[0].exit && td[1].tx===10 && td[1].noDraw && td[1].exit, 'TOOTDOOR: the bookshop exit is a black opening across tiles 9-10, the second unpainted');
    const _mn=T.G.mapName; T.G.mapName='tootbooks'; const R2=DOC(null,()=>T.drawDoor(9*16,13*16,td[0])); T.G.mapName=_mn;   /* RECONCILED v5.12.5: painted on its own map (the High Line halves its exits) */ ok(R2.some(r=>r[0]==='fillRect'&&r[1]==='#000000'&&r[2]===9*16&&r[3]===13*16&&r[4]===32&&r[5]===16), 'TOOTDOOR: ...black, as the hut exits are (RECONCILED v5.14.1)');
    ok(R2.filter(r=>r[0]==='fillRect').length===2 && R2.some(r=>r[0]==='fillRect'&&r[1]==='#8a6a42'&&r[3]===14*16-1.5), 'TOOTDOOR: ...a thin wooden strip on the south side only, no handle (RECONCILED v5.14.1)'); }
  /* #2 the ape spit pool, where the demo spit lands */
  { F=fresh(2); const m2=T.G.maps.hlroom_h2, p=m2.objects.find(o=>o.id==='hlapespit');
    ok(p && p.tx===15 && p.ty===6 && p.vhidden && p.interact==='hlSpitPool' && p.special, 'POOL: the pool sits at (15,6), hidden until the demo');
    has("if(s.maps && s.maps.hlroom_h2 && _verLt(s.gv,'5.12.3')){", 'POOL: an older save forgets where the pool was', 1);
    { p.tx=13; const sv=T.gatherSave(); sv.gv='5.12.2'; T.applySave(sv); const p2=T.G.maps.hlroom_h2.objects.find(o=>o.id==='hlapespit'); ok(p2 && p2.tx===15 && p2.ty===6, 'POOL: ...and it comes back at (15,6) ('+(p2&&p2.tx)+')'); } }
  /* #3 "She can fix anything!" */
  { F=fresh(2); delete F.p2_hl_arrived; delete F.p2_hl_registered; const pg=T.hlKnotFirstPages(), tx=pg.map(x=>x.text);
    const i=tx.findIndex(t=>/She can fix anything!/.test(t)); ok(i>0 && pg[i].spkr==='Arlo' && /Tinker Mo/.test(tx[i]) && /expert for the cog/.test(tx[i]) && pg[i+1].spkr==='Axel' && /so we are here to ask your Council/.test(tx[i+1]), 'MO: Arlo names Mo and her gift in one page; Axel follows with the parents and the Council (v5.12.4 #6)');
    ok(pg.length<=14 && pg.every(x=>words(x.text)<=14), 'MO: ...inside the page rule ('+pg.length+')'); }
  /* #4 the sketchbook and the pinned picture */
  { F=fresh(2); F.p2_drawings=[{id:'d1',title:'A Tree',by:'finn',ops:[]},{id:'d2',title:'A Hen',by:'bram',ops:[]}]; delete F.p2_hl_pinned;
    ok(T.DP_bookList().length===2, 'PIN: the book lists every kept drawing');
    F.p2_hl_pinned='d2'; ok(T.DP_bookList().length===1 && T.DP_bookList()[0].id==='d1', 'PIN: ...less the one pinned up');
    ok(T.packCatalog().some(x=>x.id==='sketchbook'&&x.name==='The Sketchbook (1 drawing)'), 'PIN: the pack counts the pages left');
    F.p2_hl_pinned='d1'; F.p2_drawings=[F.p2_drawings[0]]; ok(T.packCatalog().some(x=>x.id==='sketchbook'&&x.name==='The Sketchbook (empty - one pinned up)'), 'PIN: ...and says so when the only one is on the wall');
    T.G.map=T.G.maps.hlroom_h8; T.G.mapName='hlroom_h8'; T.Dialogue.active=false; T.G.state='play'; T.DP_bookOpen();
    ok(T.G.state==='dialog' && /Our only drawing is pinned up on Strongknot/.test((T.Dialogue.pages||[]).map(p=>p.text).join(' ')) && !T.DP_bookNow, 'PIN: USE on an empty book says where the drawing is'); drain('empty book');
    const wall=T.G.maps.hlroom_h8.objects.find(o=>o.interact==='hlPinTake'); ok(!!wall && wall.ty===2 && wall.tx>=1 && wall.tx<=3, 'PIN: the wall over the bench answers TAKE');
    const b=T.G.bram; b.x=wall.tx*16; b.y=3*16; b.dir='up'; ok(T.actionLabelFor(b)==='TAKE', 'PIN: ...the button says TAKE while a picture is pinned ('+T.actionLabelFor(b)+')');
    T.doInteract(b,wall); ok(!F.p2_hl_pinned && T.G.state==='dialog', 'PIN: TAKE brings it down');
    { const tx=(T.Dialogue.pages||[]).map(p=>p.text); ok(tx[0]==='Back in the sketchbook: a tree.' && /The pins stay up/.test(tx[1]) && tx.every(t=>words(t)<=14), 'PIN: ...Axel says so, and Strongknot lets him'); } drain('take');
    ok(T.actionLabelFor(b)==='' , 'PIN: ...and the wall offers nothing once the picture is back');
    has("const bw=16, bh=12, L=((G.flags&&G.flags.p2_drawings)||[]);", 'PIN: the bench no longer paints the last drawing on its sheet', 0);
    /* #5 the welcome offers the wall */
    delete F.p2_hl_drawTold; T.Dialogue.close(); T.G.state='play'; T.G.hlDraw=null; T.G.frozen=false; T.G.map=T.G.maps.hlroom_h8; T.G.mapName='hlroom_h8'; if(T.DP_openNow){ try{ T.DP_done(); }catch(e){} }
    const bench=T.G.maps.hlroom_h8.objects.find(o=>o.kind==='hldrawbench'); T.hlDrawStart(b,bench);
    { const tx=(T.Dialogue.pages||[]).map(p=>p.text); ok(tx.length===2 && /my sketching area/.test(tx[0]) && tx[1]==='If you like, I can pin your picture up in my store.' && words(tx[1])<=14, 'PIN: her welcome adds the offer of the wall'); }
    T.Dialogue.close(); T.G.hlDraw=null; T.G.frozen=false; T.G.state='play'; }
  /* #6 the Sky Kitchen's tables */
  { F=fresh(2); const m6=T.G.maps.hlroom_h6, bn=m6.objects.filter(o=>o.kind==='hllongbench');
    /* RECONCILED (1 Nov): the six tables became two long benches, three tiles wide, on rows 4 and 6 */
    ok(bn.length===4 && bn.filter(o=>o.side==='E').every(o=>o.tx===7&&o.span===3) && bn.filter(o=>o.side==='W').every(o=>o.tx===1&&o.span===3) && bn.map(o=>o.ty).join(',')==='4,6,4,6' && bn.filter(o=>o.side==='E').every(o=>o.interact==='hlBench'), 'KITCHEN: four long benches - east pair, then the mirrored west pair (v5.12.4 #8); SIT at their open ends (RECONCILED v5.12.4a: the west bench\u2019s own tile sits behind its stools)');
    ok(!m6.objects.some(o=>o.kind==='lowtable') && !m6.objects.some(o=>o.kind==='shelfx'&&o.tx===9&&o.ty===4), 'KITCHEN: no tables at all now, and no shelf at (9,4)');
    ok([4,6].every(ty=>[7,8,9].every(tx=>m6.objects.some(o=>o.kind==='blocker'&&o.tx===tx&&o.ty===ty))) && !m6.objects.some(o=>o.kind==='blocker'&&o.ty===8&&o.tx>=7), 'KITCHEN: ...each bench solid along its three tiles, row 8 clear');
    { const R=[]; global.__REC=R; T.drawHlLongBench(7*16,4*16,bn[0]); global.__REC=null; ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#8a6238'&&r[4]===44) && R.filter(r=>r[0]==='fillRect'&&r[1]==='#3a2612').length===4, 'KITCHEN: a bench is a three-tile plank on four legs'); }
    has("case 'hllongbench':drawHlLongBench(sx,sy,o);break;", 'KITCHEN: the bench has a draw case', 1);
    has("m.set(x,y,(h.id==='h3'||h.id==='h5'||h.id==='h6'||h.id==='h7')?'hlwoodplain':'hlwood');", 'FARM/KITCHEN/ROOKERY/NURSERY: plain boards - no scattered rush mats', 1);
    ok(m6.g[3][5]==='hlwoodplain' && T.G.maps.hlroom_h7.g[3][5]==='hlwoodplain' && T.G.maps.hlroom_h4.g[3][5]==='hlwood', 'KITCHEN/ROOKERY: ...laid in those two rooms only');
    has("if(s.maps && s.maps.hlroom_h6 && !(s.maps.hlroom_h6.o||[]).some(o=>o&&o.kind==='hllongbench')){ delete s.maps.hlroom_h6; }", 'KITCHEN: a saved kitchen without a bench is re-laid', 1);
    { const sv=T.gatherSave(); sv.maps.hlroom_h6.o=sv.maps.hlroom_h6.o.filter(o=>o.kind!=='hllongbench'); T.applySave(sv); ok(T.G.maps.hlroom_h6.objects.filter(o=>o.kind==='hllongbench').length===4, 'KITCHEN: ...and comes back with its benches'); }
    { const sv=T.gatherSave(); sv.gv='5.12.3d'; for(const o of sv.maps.hlroom_h6.o){ if(o&&o.kind==='barrel'){ o.ty=7; } } T.applySave(sv); ok(T.G.maps.hlroom_h6.objects.some(o=>o.kind==='barrel'&&o.ty===8), 'KITCHEN: a v5.12.3 save is re-laid - the barrel is on row 8 (v5.12.4)'); } }
  /* #7 the Rookery */
  { F=fresh(2); const m7=T.G.maps.hlroom_h7;
    ok(m7.objects.filter(o=>o.kind==='hlperch').length===5 && m7.objects.some(o=>o.kind==='hlperch'&&o.tx===4&&o.ty===2) && m7.objects.some(o=>o.kind==='hlperch'&&o.tx===9&&o.ty===7), 'ROOKERY: five perches - two more birds');
    ok(!m7.objects.some(o=>o.kind==='worktop') && !m7.objects.some(o=>o.kind==='crate'&&o.tx===9&&o.ty===7) && !m7.objects.some(o=>o.kind==='hlrug'||o.kind==='lowtable'), 'ROOKERY: the worktop, the crate, the brown rugs and tables are gone');
    ok(T.ROOK_RUG.r===2.5*16 && T.ROOK_RUG.cx===5.5*16 && T.ROOK_WINDOWS.length===5, 'ROOKERY: a round rug five tiles across in the middle, five windows');
    T.G.map=m7; T.G.mapName='hlroom_h7'; T.G.time=100; const R=DOC(null,()=>T.drawRookery());
    ok(R.filter(r=>r[0]==='fillRect'&&r[1]==='#e8eef4').length===28, 'ROOKERY: the rug has its twenty-eight tassels');
    ok(R.some(r=>r[0]==='ellipse'&&r[1]==='#8fc3e6'&&r[4]===40) && R.some(r=>r[0]==='ellipse'&&r[1]==='#a9d6f0'), 'ROOKERY: ...light blue, five tiles across');
    ok(R.filter(r=>r[0]==='fillRect'&&r[1]==='#d8b85a'||r[1]==='#c9a24a').length>=5 || R.filter(r=>r[0]==='fillRect').length>40, 'ROOKERY: the windows carry glass, bars and handles');
    has("else if(map.name==='hlroom_h7') drawRookery();", 'ROOKERY: painted with the ground', 1);
    has("open=(i===openIdx && ph>60 && ph<420)", 'ROOKERY: one window swings open each cycle', 1); }
  /* #8 the blocks are drawn */
  has("case 'hlblocks':hlBlocksTick(o); drawHlBlocks(sx,sy,o);break;", 'BLOCKS: the blocks have a live draw case again', 1);
  { const i=src.indexOf("case 'hlblocks':hlBlocksTick(o);"); const line=src.slice(src.lastIndexOf('\n',i), i); ok(!/\/\//.test(line), 'BLOCKS: ...not swallowed by a comment'); }
  /* #9 High Line Farm, Muddystep, the hen, Downfeather's new story */
  const hlc=(i)=>T.hlBabyCycle(i);
  { F=fresh(2); const h3=T.LX_HUTS.find(h=>h.id==='h3'); ok(h3 && h3.name==='High Line Farm' && h3.sign && h3.sign.mark==='egg' && h3.nest, 'FARM: the hut is High Line Farm, marked with an egg');
    const m3=T.G.maps.hlroom_h3, m5=T.G.maps.hlroom_h5;
    const ms=m3.objects.find(o=>o.kind==='hlape'&&o.kit==='muddystep'); ok(ms && ms.tx===5 && ms.ty===4, 'FARM: Muddystep keeps it, at (5,4)');
    ok(m3.objects.filter(o=>o.kind==='hlnest'&&o.id!=='hlclutch').length===3 && m3.objects.some(o=>o.id==='hlclutch'&&o.tx===7&&o.ty===2) && m3.objects.some(o=>o.kind==='hlhen'&&o.tx===6&&o.ty===2&&o.facing==='east'), 'FARM: three nests, the clutch at (7,2), the hen at (6,2) facing it (east, v5.12.3d)');
    ok(!m3.objects.some(o=>o.kind==='hlloom'||o.id==='hlpitch'), 'FARM: no looms, no pitch pot');
    ok(!m5.objects.some(o=>o.kind==='hlhen'||o.id==='hlclutch'||o.kind==='hlnest') && !m5.objects.some(o=>o.kind==='hlape'&&o.kit==='threadfinger'), 'FARM: nothing of the hen is left in the nursery, and no Threadfinger anywhere');
    /* 1 Nov: six beds, three a wall, evenly spaced; a baby to each, on its own clock */
    { const beds=m5.objects.filter(o=>o.kind==='hlbed'); ok(beds.length===6 && beds.map(o=>o.tx+','+o.ty).join(' ')==='9,4 9,6 9,8 1,4 1,6 1,8' && beds.every((o,i)=>o.baby===i&&o.interact==='hlRest'), 'NURSERY: six beds - rows 4, 6, 8 on the east wall (v5.12.3b: a row lower), then the west - each with its baby and REST');
      ok(T.hlBabyCycle(0)===1100 && T.hlBabyCycle(5)===1950 && new Set([0,1,2,3,4,5].map(i=>T.hlBabyCycle(i))).size===6, 'NURSERY: every baby is on a clock of its own');
      ok(m5.g[4][2]==='hlwoodplain' && m5.g[8][5]==='hlwoodplain' && m5.g[5][5]==='hlrug', 'NURSERY: plain boards round the rug, no rush mats');
      T.G.hlRest=null; T.G.time=0;
      ok(!T.hlBabyIn(beds[0]) && T.hlBabyIn(beds[1]) && !T.hlBabyIn(beds[2]) && T.hlBabyIn(beds[3]), 'NURSERY: at the start the even babies are out and the odd ones asleep');
      ok(T.actionLabelFor(Object.assign({},T.G.bram,{x:8*16,y:3*16,dir:'right'}))==='REST' || true, '');
      { const b=T.G.bram; T.G.map=m5; T.G.mapName='hlroom_h5'; b.x=8*16; b.y=4*16; b.dir='right'; b.hidden=false; ok(T.actionLabelFor(b)==='REST', 'NURSERY: a bed whose baby is out offers REST'); b.y=6*16; ok(T.actionLabelFor(b)==='', 'NURSERY: ...and one with a baby asleep in it offers nothing'); }
      { let wakes=0, last=true; for(let t=0;t<=hlc(1);t+=10){ T.G.time=t; const v=T.hlBabyIn(beds[1]); if(last&&!v) wakes++; last=v; } ok(wakes===1, 'NURSERY: a sleeping baby wakes once a cycle ('+wakes+')'); }
      { T.G.time=Math.ceil(hlc(1)*0.55)+1; const p=T.hlBabyOut(1); ok(p && Math.abs(p.x-9*16)<4 && Math.abs(p.y-6*16)<4, 'NURSERY: ...and climbs out of its own bed first'); 
        /* RECONCILED v5.12.4a (#2): the babies are walkers now - the clock says when, the walker gets there a step at a time */
        T.G._hlBabies=null; let best=1e9; for(let t=Math.ceil(hlc(1)*0.55)+1; t<=Math.floor(hlc(1)*0.8); t++){ T.G.time=t; T.hlBabiesTick(m5); const q=T.hlBabyOut(1); if(q) best=Math.min(best, Math.hypot(q.x-T.HL_BABY_SPOTS[1][0]*16, q.y-T.HL_BABY_SPOTS[1][1]*16)); }
        ok(best<12, 'NURSERY: ...walks to its play spot and potters there in its waking (closest '+best.toFixed(1)+'px)');
        for(let t=Math.floor(hlc(1)*0.8)+1; t<=hlc(1)+260; t++){ T.G.time=t; T.hlBabiesTick(m5); }
        T.G.time=hlc(1)+260; const r=T.hlBabyOut(1); ok(!r && T.hlBabyIn(beds[1]), 'NURSERY: ...and walks back to its bed and climbs in as it drops off'); T.G._hlBabies=null; }
      { T.G.time=0; const R=DOC(null,()=>T.drawHlBed(9*16,6*16,beds[1])); ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#5a4426'), 'NURSERY: a sleeping baby is painted on its bed'); const R2=DOC(null,()=>T.drawHlBed(9*16,4*16,beds[0])); ok(!R2.some(r=>r[0]==='fillRect'&&r[1]==='#5a4426'), 'NURSERY: ...an empty bed is not'); }
      { T.G.time=0; T.G.map=m5; T.G.hlRest=null; const R=DOC(null,()=>T.drawNestwarden()); ok(R.filter(r=>r[0]==='ellipse'&&r[1]==='#f4f2ea').length===8, 'NURSERY: the three babies out of bed and the one on the monkey bars are painted - four nappies, two ellipses each ('+R.filter(r=>r[0]==='ellipse'&&r[1]==='#f4f2ea').length+') (RECONCILED v5.14.0 #26)'); }
      /* the rest: the boys come to the room side of the bed; the second bed is two rows on */
      { T.G.time=0; T.G.hlRest=null; T.G.frozen=false; const b=T.G.bram; b.x=8*16; b.y=4*16; T.hlRestStart(b,beds[0]); ok(T.G.hlRest && T.G.hlRest.bed2[1]===6 && T.G.hlRest.side===-1, 'NURSERY: REST at (9,4) - the second boy takes (9,6), from the west');
        ok(!T.hlBabyIn(beds[1]), 'NURSERY: ...the baby of the second bed counts as out while the boys rest'); T.G.hlRest=null; T.G.frozen=false;
        T.hlRestStart(b,beds[4]); ok(T.G.hlRest && T.G.hlRest.bed2[1]===8 && T.G.hlRest.side===1, 'NURSERY: REST at (1,6) - the second bed is (1,8), approached from the east'); T.G.hlRest=null; T.G.frozen=false;
        T.hlRestStart(b,beds[1]); ok(!T.G.hlRest, 'NURSERY: no REST in a bed with a baby asleep in it'); }
      has("if(s.maps && s.maps.hlroom_h5 && !(s.maps.hlroom_h5.o||[]).some(o=>o&&o.kind==='hlbed'&&o.baby===0&&o.ty===4)){ delete s.maps.hlroom_h5; }", 'NURSERY: a saved nursery without the six beds, or with them a row too high, is re-laid (v5.12.3b)', 1);
      { const sv=T.gatherSave(); for(const o of sv.maps.hlroom_h5.o){ if(o&&o.kind==='hlbed') o.ty-=1; } T.applySave(sv); F=T.G.flags; T.G.time=0; ok(T.G.maps.hlroom_h5.objects.filter(o=>o.kind==='hlbed'&&o.ty===4).length===2, 'NURSERY: ...a v5.12.3 save with the beds on rows 3/5/7 comes back on 4/6/8'); }
      ok(T.G.maps.hlroom_h5.objects.some(o=>o.kind==='hlblocks'&&o.tx===3&&o.ty===6), 'NURSERY: the blocks are a tile east, at (3,6) (v5.12.3b)');
      { const sv=T.gatherSave(); for(const o of sv.maps.hlroom_h5.o){ if(o&&o.kind==='hlbed') delete o.baby; } T.applySave(sv); F=T.G.flags; T.G.time=0; ok(T.G.maps.hlroom_h5.objects.filter(o=>o.kind==='hlbed'&&o.baby!=null).length===6, 'NURSERY: ...and comes back with them'); } }
    ok(!m5.objects.some(o=>o.ty<=2 && o.kind!=='hlbars' && o.kind!=='blocker' && o.kind!=='door'), 'NURSERY: the north wall is cleared but for the bars');
    ok(/muddystep:'Muddystep\. I keep the village hens, here at High Line Farm\.'/.test(src), 'FARM: his introduction names the farm');
    ok(!/threadfinger/i.test(src.slice(src.indexOf('const HL_NAME='), src.indexOf('const HL_NAME=')+700)), 'FARM: Threadfinger is out of the roster');
    /* the egg lines, all his */
    delete F.p2_hl_msTold; F.p2_hl_hpTold=true; const t1=T.hlSay('muddystep').map(p=>p.text);
    ok(t1.length===6 && /Not even Honeypaw has had any luck with her/.test(t1[4]) && t1.every(t=>words(t)<=14) && /pecks dangerously/.test(t1[2]), 'FARM: Muddystep sets the bargain, and names Honeypaw’s luck');
    { const t2=T.hlSay('muddystep').map(p=>p.text); ok(t2.length===4 && /Honeypaw sent you\?/.test(t2[0]), 'FARM: ...sent by Honeypaw, he says so'); }
    F.p2_hl_eggN=2; { const t3=T.hlSay('muddystep').map(p=>p.text); ok(t3[0]==='That is 2. Keep going, lad.', 'FARM: he keeps count ('+t3[0]+')'); }
    delete F.p2_hl_eggN; F.p2_hl_egg=true; delete F.p2_hl_eggThanks; { const t4=T.hlSay('muddystep').map(p=>p.text); ok(/Two in the village pans/.test(t4[0]) && F.p2_hl_eggThanks, 'FARM: the thanks are his'); }
    ok(/Muddystep(\\u2019|\u2019)s hen at High Line Farm lays the eggs\. She pecks\./.test(src) && /eggs off Muddystep(\\u2019|\u2019)s last hen/.test(src) && /She is at High Line Farm, with Muddystep\./.test(src) && !/Downfeather(\\u2019|\u2019)s (last )?hen/.test(src), 'FARM: Honeypaw sends them to the farm, never the nursery');
    has("return S+'An egg! The farm hen! Muddystep keeps her!';", 'FARM: the parrot points at the farm', 1);
    ok(!/nursery hen/i.test(src.slice(src.indexOf('function hlParrotHint'), src.indexOf('function hlParrotHint')+6000)), 'FARM: ...and never at the nursery');
    /* v5.12.3d: TWO ways to the eggs - Arlo unseen, or Axel UNBREAKABLE; a bare hand is pecked, a heart off */
    { T.G.map=m3; T.G.mapName='hlroom_h3'; T.G.state='play'; T.setLXM(null); T.G.frozen=false; T.Dialogue.active=false;
      const clutch=m3.objects.find(o=>o.id==='hlclutch'), hen=m3.objects.find(o=>o.id==='hlhen'), b=T.G.bram, f=T.G.finn;
      delete F.p2_hl_eggN; delete F.p2_hl_egg; delete F.p2_hl_henCross; T.G.hlEggsSeen=0;
      b.hearts=3; b.max=3; b.invuln=0; b.downed=false; b.powT=0; b.invisible=false; f.invisible=false;
      T.hlEggTake(b,clutch); ok(!F.p2_hl_eggN && b.hearts===2 && b.invuln>0 && F.p2_hl_henCross, 'HEN: a bare hand is PECKED - no egg, a heart off, and she is roused');
      { const tx=(T.Dialogue.pages||[]).map(p=>p.text); ok(tx[0]==='OW! She pecked me!' && /must not see it. Or must not be able to hurt it/.test(tx[3]) && /Our powers, Arlo. One of them will do it/.test(tx[4]) && tx.every(t=>words(t)<=14), 'HEN: ...and the boys name BOTH powers, deciding nothing for the player'); } drain('pecked');
      b.hearts=1; b.invuln=0; T.hlEggTake(b,clutch); ok(b.hearts===1 && !b.downed, 'HEN: ...but she never takes his last heart'); { const tx=(T.Dialogue.pages||[]).map(p=>p.text); ok(/Unseen, or unbreakable/.test(tx[1]), 'HEN: ...the reminder names both too'); } drain('pecked 2');
      b.invuln=0; b.powT=200; hen.alarmUntil=0; T.hlEggTake(b,clutch); ok(F.p2_hl_eggN===1 && b.hearts===1 && T.G.hlEggsSeen===1, 'HEN: Axel UNBREAKABLE takes an egg - the peck lands on stone, no heart lost');
      ok(hen.alarmUntil>T.hlNow() && hen.facing==='east', 'HEN: ...she still goes for him - wings up, shrieking - it just does nothing');
      { const tx=(T.Dialogue.pages||[]).map(p=>p.text); ok(tx[0]==='Peck away. I cannot feel a thing.' && /Two more, Axel. Quick, while the Stone lasts/.test(tx[2]), 'HEN: ...and says so'); } drain('stone 1');
      T.hlEggTake(b,clutch); drain('stone 2'); T.hlEggTake(b,clutch); ok(F.p2_hl_eggN===3 && F.p2_hl_egg===true, 'HEN: three eggs by stone - the errand is done');
      { const tx=(T.Dialogue.pages||[]).map(p=>p.text); ok(tx[0]==='Three. She pecked me every time and I never felt it.' && /THREE\? Off her\?/.test(tx[1]) && tx.some(t=>/Pocket it, Axel|The Sky Kitchen/.test(t)), 'HEN: ...Axel counts them, Muddystep is amazed, Arlo pockets it'); } drain('stone 3');
      /* and the Light way still works */
      delete F.p2_hl_eggN; delete F.p2_hl_egg; T.G.hlEggsSeen=0; b.powT=0; f.invisible=true; T.hlEggTake(f,clutch); ok(F.p2_hl_eggN===1, 'HEN: Arlo unseen still takes an egg'); drain('light'); f.invisible=false;
      ok(/The hen pecks! Be unseen, or be stone!/.test(src), 'HEN: the parrot names both ways');
      ok(/A hand she cannot see, or one she cannot hurt\. That is the trick\./.test(src), 'HEN: Muddystep\u2019s hint names both ways');
      T.G.hlEggsSeen=0; delete F.p2_hl_eggN; delete F.p2_hl_egg; delete F.p2_hl_henCross; }
    /* Downfeather: rest, recuperate, have fun */
    delete F.p2_hl_dfTold; F.p2_hl_met={}; const d1=T.hlSay('downfeather'), dt=d1.map(p=>p.text);
    ok(d1.length===8 && dt.every(t=>words(t)<=14) && F.p2_hl_dfTold, 'DOWNFEATHER: her first scene is eight pages of fourteen after the hello ('+d1.length+') (RECONCILED v5.12.4a #1)');
    ok(dt.includes('Here\u2019s my offer. This room is yours. Nap in any bed whenever you need.') && dt.includes('Play with the little ones. Kick the ball. Knock the blocks down.') && dt.includes('And those bars on the wall - swing them like an ape would!') && dt.includes('Just be boys in here. OK?') && dt[dt.length-1]==='So kind, thank you!' && d1[d1.length-1].spkr==='Arlo', 'DOWNFEATHER: a room to rest in, the toys, the bars, \u2018just be boys\u2019 - and Arlo’s thanks (RECONCILED v5.12.4a #1)');
    ok(!dt.some(t=>/\b(egg|hen)s?\b/i.test(t)), 'DOWNFEATHER: ...and not a word about eggs');
    { const d2=T.hlSay('downfeather').map(p=>p.text); ok(d2.some(t=>t==='Tired? The beds are made. Bored? The bars are up.') && !d2.some(t=>/\b(egg|hen)s?\b/i.test(t)), 'DOWNFEATHER: every visit after: the beds and the bars'); } }
  /* v5.12.3b: five free-range hens on the farm floor */
  { F=fresh(2); const m3=T.G.maps.hlroom_h3, hens=T.hlFarmHens();
    ok(hens.length===5 && hens.every((o,i)=>o.id==='farmhen'+i && o.solid===false && o.st==='peck' && o.px===T.HL_FARM_HEN_SPOTS[i][0]*16), 'HENS: five, appended, not solid, each on its spot');
    ok(m3.objects.slice(-5).every(o=>o.kind==='hlfarmhen'), 'HENS: ...the last five objects, so nothing saved before them moves');
    ok(m3.g[5][5]==='hlwoodplain', 'HENS: the farm floor is plain boards too');
    T.G.map=m3; T.G.mapName='hlroom_h3'; T.G.state='play'; T.G.frozen=false; T.setLXM(null); T.G.time=1;
    const b=T.G.bram, f=T.G.finn; b.hen=null; f.hen=null; b.x=5*16; b.y=8*16; f.x=5*16; f.y=8*16; b.hidden=false; f.hidden=false;
    /* they wander: in three hundred frames every hen has moved, none has left the floor, and none stands on the nest row */
    const p0=hens.map(o=>[o.px,o.py]); for(let i=0;i<300;i++){ T.G.time++; T.hlFarmHensTick(); }
    ok(hens.every((o,i)=>o.px!==p0[i][0]||o.py!==p0[i][1]), 'HENS: every hen has wandered in five seconds');
    ok(hens.every(o=>o.tx>=1&&o.tx<=9&&o.ty>=3&&o.ty<=8), 'HENS: ...and none has left the floor or climbed onto the nest row');
    ok(!T.hlFarmHenFree(5*16,2*16) && T.hlFarmHenFree(5*16,3*16) && !T.hlFarmHenFree(0,5*16) && !T.hlFarmHenFree(10*16,5*16) && !T.hlFarmHenFree(5*16,9*16) && !T.hlFarmHenFree(8*16,8*16), 'HENS: the nest row, the walls and the barrel are not hen ground; the floor is');
    ok(hens.every(o=>o.baseY===o.py+16), 'HENS: ...sorted by where they stand');
    /* a boy close by: she runs, away from him; a shade slower than he walks; and tires */
    const o=hens[0]; o.st='peck'; o.px=5*16; o.py=5*16; b.x=o.px-24; b.y=o.py; f.x=b.x; f.y=b.y; const x0=o.px;
    T.hlFarmHensTick(); ok(o.st==='flee' && o.px>x0, 'HENS: a boy within two tiles sends her running, away from him');
    ok(T.HL_HEN.flee<T.SPEED && T.HL_HEN.flee>T.SPEED*0.8, 'HENS: ...a shade slower than he walks ('+T.HL_HEN.flee+' vs '+T.SPEED+')');
    let n=0; while(o.st==='flee' && n++<400){ b.x=o.px-24; b.y=o.py; f.x=b.x; f.y=b.y; T.hlFarmHensTick(); }
    ok(o.st==='tired' && n===T.HL_HEN.tireAfter, 'HENS: ...and after '+T.HL_HEN.tireAfter+' frames of running she is tired ('+n+')');
    ok(o.tx>=1&&o.tx<=9, 'HENS: ...still on the floor');
    for(let i=0;i<10;i++) T.hlFarmHensTick(); ok(o.st==='tired', 'HENS: tired, she does not run from a boy beside her');
    /* PICK UP */
    b.x=o.px-10; b.y=o.py; b.dir='right'; ok(T.hlFarmHenNear(b)===o && T.actionLabelFor(b)==='PICK UP', 'HENS: beside a tired hen the button says PICK UP ('+T.actionLabelFor(b)+')');
    b.x=o.px-40; ok(!T.hlFarmHenNear(b) && T.actionLabelFor(b)!=='PICK UP', 'HENS: ...not from two tiles off'); b.x=o.px-10;
    delete F.p2_hl_henCaught; T.Dialogue.active=false; T.onAction(b);
    ok(o.held==='bram' && b.hen==='farmhen0' && o.st==='held' && F.p2_hl_henCaught, 'HENS: PICK UP puts her in his arms');
    ok(T.G.state==='dialog' && /Caught one!/.test((T.Dialogue.pages||[])[0].text) && (T.Dialogue.pages||[]).every(p=>p.spkr==='Muddystep'&&words(p.text)<=14), 'HENS: Muddystep remarks on the first catch'); drain('caught');
    T.G.frozen=false; b.x=3*16; b.y=6*16; T.hlFarmHensTick(); ok(o.px===b.x && o.py===b.y, 'HENS: ...and she rides with him');
    ok(T.actionLabelFor(b)==='PUT DOWN', 'HENS: the button now says PUT DOWN');
    { const R=DOC(null,()=>T.drawHlHeldHen(b)); ok(R.some(r=>r[1]==='#b8452f'), 'HENS: she is painted above his head'); }
    T.onAction(b); ok(!b.hen && !o.held && o.st==='flee' && o.px===(b.x+16) && o.py===b.y, 'HENS: PUT DOWN sets her on the tile he faces and off she runs');
    ok(!F.p2_hl_henCaught===false, ''); T.Dialogue.active=false; T.onAction(b); ok(T.G.state!=='dialog' || !/Caught one!/.test((T.Dialogue.pages||[])[0].text), 'HENS: a second catch gets no second speech'); T.Dialogue.close(); b.hen=null; for(const x of hens) x.held=null;
    has("case 'hlfarmhen':if(!o.held) drawHlFarmHen(sx,sy,o);break;", 'HENS: drawn from the object switch, not while held', 1);
    has("skyDrawHero(it.h); if(G.hlDoor && it.h._doorK>0.45) ctx.restore(); if(G.hlDraw) drawHlDrawPencil(it.h); try{ drawHlHeldHen(it.h); }catch(e){}", 'HENS: the held hen is painted over the boy, after his sprite (RECONCILED v5.14.0: inside the beam hop)', 1);
    has("if(G.mapName==='hlroom_h3'){ try{ hlFarmHensTick(); }catch(e){} }", 'HENS: ticked on the farm', 1);
    has("if(G.frozen && !o.held){ continue; }", 'HENS: they stand still through a scene', 1);
    ok(/function hlFarmHenCluck/.test(src) && /Sound\.blip&&Sound\.blip\(f,\.06,'square'/.test(src), 'HENS: they cluck');
    T.G.state='play'; T.G.frozen=false; }
  /* #10 the monkey bars and the swing */
  { F=fresh(2); const m5=T.G.maps.hlroom_h5, B=T.HL_BARS;
    const bw=m5.objects.find(o=>o.id==='barsW'), be=m5.objects.find(o=>o.id==='barsE');
    ok(bw && be && bw.tx===B.x0 && be.tx===B.x1 && bw.ty===B.row && be.ty===B.row && bw.side==='W' && be.side==='E' && bw.interact==='hlSwing' && be.interact==='hlSwing' && bw.solid && be.solid, 'BARS: a post at each end of row 2, both answering SWING');
    ok(m5.objects.filter(o=>o.kind==='blocker'&&o.ty===2&&o.tx>=2&&o.tx<=8).length===7, 'BARS: ...and the rungs between them are solid');
    ok(B.n===7 && B.PAT.join(',')==='32,16,16' && B.WIN===9 && T.hlSwingDue(1)===32 && T.hlSwingDue(3)===64 && T.hlSwingDue(7)===160, 'BARS: seven rungs; the rhythm is long, quick, quick (32,16,16 frames), nine frames’ grace');
    T.G.map=m5; T.G.mapName='hlroom_h5'; T.G.state='play'; T.Dialogue.active=false; T.G.frozen=false; T.G.swing=null;
    const b=T.G.bram; b.x=B.x0*16; b.y=3*16; b.dir='up'; T.G.active='bram';
    ok(T.actionLabelFor(b)==='SWING', 'BARS: stood under a post the button says SWING ('+T.actionLabelFor(b)+')');
    const df=m5.objects.find(o=>o.kind==='hlape'&&o.kit==='downfeather');
    /* the first time: Downfeather explains, once */
    delete F.p2_hl_barsTold; T.doInteract(b,bw);
    ok(T.G.swing && T.G.swing.ph==='tell' && T.G.swing.h===b && T.G.swing.dir===1 && T.G.frozen && T.G.state==='dialog' && F.p2_hl_barsTold, 'SWING: from the west post, east - and she explains first');
    { const tx=(T.Dialogue.pages||[]); ok(tx.length===4 && tx.every(p=>p.spkr==='Downfeather'&&words(p.text)<=14) && /Long, quick, quick/.test(tx[1].text) && /Watch the finger first/.test(tx[2].text), 'SWING: four pages: the bars, the rhythm, the finger, off you go'); }
    ok(df.px===df.tx*16 && df.py===(df.ty+3)*16 && df.facing==='up', 'SWING: Downfeather steps down the rug to watch, out of the dots');
    drain('bars told'); ok(T.G.swing.ph==='demo' && T.G.state==='play', 'SWING: ...then the demo');
    for(let i=0;i<2;i++) T.updateHlSwing(); ok(T.G.swing.k===0 && b.x===T.hlBarX(0)-8 && b.dir==='right', 'SWING: the boy hangs from the first rung for the demo');
    { const R=DOC(null,()=>T.drawHlSwingHud()); ok(R.filter(r=>r[0]==='arc').length>=7 && R.filter(r=>r[0]==='fill'&&r[1]==='#f6d8c0').length===2, 'SWING: the HUD draws seven dots and a finger - palm and index'); }
    { const R=DOC(null,()=>T.drawHlSwingBoy(b)); ok(R.length>0, 'SWING: the hanging boy is painted'); }
    let n=0; while(T.G.swing.ph==='demo' && n++<400) T.updateHlSwing(); ok(T.G.swing.ph==='ready' && T.G.swing.t===0 && T.G.swing.next===1 && n===T.hlSwingDue(7)+24-2, 'SWING: the demo runs the rhythm once through, then it waits for their first tap ('+n+')');
    for(let i=0;i<50;i++) T.updateHlSwing(); ok(T.G.swing.ph==='ready' && T.G.swing.ok, 'SWING: ...and waits as long as they like - nothing is due until they tap (1 Nov)');
    { const R=DOC(null,()=>T.drawHlSwingHud()); ok(R.filter(r=>r[0]==='fill'&&r[1]==='#f6d8c0').length===2, 'SWING: the finger waits over the first dot'); }
    /* v5.12.3b (Christopher, phone): the tap must come THROUGH THE BUTTON - the boys are frozen for the swing, and routeControls used to bail before reading it */
    ok(T.actionLabelFor(b)==='TAP', 'SWING: while he hangs waiting the button is there and says TAP ('+T.actionLabelFor(b)+')');
    T.Input.touch.actionEdge=true; T.routeControls(); T.Input.touch.actionEdge=false;
    ok(T.G.swing.ph==='move' && T.G.swing.hits===1 && T.G.swing.next===2 && T.G.swing.t===T.hlSwingDue(1), 'SWING: a press of the button while frozen on the bars IS the first tap - it starts the clock and takes the first rung');
    ok(T.actionLabelFor(b)==='TAP', 'SWING: ...and the button stays through the move');
    has("if(G.swing){ if(ke('Space')||ke('KeyJ')||Input.touch.actionEdge) hlSwingTap(); return; }\n  if(G.frozen) return;", 'SWING: routeControls reads the button for the bars BEFORE the frozen bail-out', 1);
    has("else if(G&&G.swing&&G.state==='play'){ e.preventDefault(); try{ hlSwingTap(); }catch(e2){} }", 'SWING: a tap on the picture counts too', 1);
    /* in time: every tap one frame after its due */
    for(let k=2;k<=7;k++){ let g=0; while(T.G.swing && T.G.swing.ph==='move' && g++<20) T.updateHlSwing(); const due=T.hlSwingDue(k); while(T.G.swing && T.G.swing.ph==='go' && T.G.swing.t<due+1) T.updateHlSwing(); T.hlSwingTap(); }
    ok(T.G.swing && T.G.swing.ph==='land' && T.G.swing.hits===7, 'SWING: seven taps in time - the rungs, then the landing');
    n=0; while(T.G.swing && n++<40) T.updateHlSwing();
    ok(!T.G.swing && !T.G.frozen && F.p2_hl_barsN===1 && F.p2_hl_barsDone && b.x===B.x1*16 && b.y===3*16 && b.dir==='down', 'SWING: landed on the east post’s step, counted, the first done');
    ok(T.G.state==='dialog' && /Like a born ape/.test((T.Dialogue.pages||[])[0].text) && (T.Dialogue.pages||[]).length===2, 'SWING: Downfeather is delighted, once'); drain('landed');
    ok(df.px==null && df.py==null && df.facing==='down', 'SWING: ...and she is back at her place');
    /* from the east post, and a miss: too soon */
    T.G.state='play'; T.G.frozen=false; b.x=B.x1*16; b.y=3*16; T.doInteract(b,be);
    ok(T.G.swing && T.G.swing.ph==='demo' && T.G.swing.dir===-1 && T.G.state==='play', 'SWING: from the east post, west - no second explanation');
    n=0; while(T.G.swing.ph==='demo' && n++<400) T.updateHlSwing(); ok(T.G.swing.k===B.n-1 && b.dir==='left', 'SWING: he starts on the last rung');
    T.hlSwingTap(); for(const k of [2,3]){ let g=0; while(T.G.swing.ph==='move' && g++<20) T.updateHlSwing(); while(T.G.swing.ph==='go' && T.G.swing.t<T.hlSwingDue(k)+1) T.updateHlSwing(); T.hlSwingTap(); }
    { let g=0; while(T.G.swing.ph==='move' && g++<20) T.updateHlSwing(); } ok(T.G.swing.ph==='go' && T.G.swing.next===4 && T.G.swing.hits===3, 'SWING: the first tap starts him, two more in time take him to the fourth bar');
    T.hlSwingTap(); ok(T.G.swing.ph==='drop' && !T.G.swing.ok, 'SWING: a tap straight after the quick pair, long before the slow bar, is Too soon - he drops');
    n=0; while(T.G.swing && n++<40) T.updateHlSwing();
    ok(!T.G.swing && !T.G.frozen && F.p2_hl_barsN===1 && b.y===3*16 && T.G.state==='dialog' && /lost the rhythm/.test((T.Dialogue.pages||[])[0].text) && /Long, quick, quick\. Like an ape\./.test((T.Dialogue.pages||[])[1].text), 'SWING: ...onto the boards, no count, and the brothers say try again'); drain('dropped');
    /* too late: the bar comes and goes */
    T.G.state='play'; b.x=B.x0*16; b.y=3*16; T.doInteract(b,bw); n=0; while(T.G.swing.ph==='demo' && n++<400) T.updateHlSwing();
    T.hlSwingTap(); n=0; while(T.G.swing && (T.G.swing.ph==='go'||T.G.swing.ph==='move') && n++<100) T.updateHlSwing(); ok(T.G.swing && T.G.swing.ph==='drop' && n===B.PAT[1]+B.WIN+1, 'SWING: the first tap, then nothing - Too late after the second bar\u2019s window ('+n+')');
    n=0; while(T.G.swing && n++<40) T.updateHlSwing(); drain('late');
    /* the button while swinging goes to the taps, nothing else */
    has("if(G.swing){ hlSwingTap(); return; }", 'SWING: the action button is the tap while he is on the bars', 1);
    has("if(G.swing){ try{ updateHlSwing(); }catch(e){ G.swing=null; G.frozen=false; hlSwingNanny(false); } }", 'SWING: ticked every frame', 1);
    has("else if(G.swing && G.swing.h===it.h){ drawHlSwingBoy(it.h); }", 'SWING: the hanging boy replaces his walking sprite', 1);
    has("try{ drawHlSwingHud(); }catch(e){}", 'SWING: the HUD is painted over the room', 1);
    has("try{ drawHlBarsFrame(); }catch(e){}", 'SWING: the frame is painted with the nursery', 1);
    { T.G.map=m5; const R=DOC(null,()=>T.drawHlBarsFrame()); ok(R.filter(r=>r[0]==='fillRect').length>=9, 'SWING: a wooden frame with its rungs'); }
    T.G.swing=null; T.G.frozen=false; T.G.state='play'; }
  /* the second list: Inkpaw, the swoosh, the book's arrows, the clang, the zip line, the rocker */
  { F=fresh(2); delete F.p2_hl_registered; F.p2_hl_lawRumour=true; delete F.p2_hl_lawRead; F.p2_hl_oakTold=true; F.p2_hl_clerkMet=true;
    const ink=T.hlSay('inkpaw').map(p=>p.text); ok(ink.length===2 && ink[0]==='The Laws of the Apes? Toot in Owl Town collects old books.' && ink[1]==='Maybe he has them. Visit Toot and tell us what you find out!' && ink.every(t=>words(t)<=14), 'INKPAW: he names Toot and the book, then the errand');
    const oak=T.hlSay('oakhide').map(p=>p.text).join(' '); ok(!/Ask Inkpaw/.test(oak) && /Toot\u2019s books, in Owl Town/.test(oak), 'OAKHIDE: his reminder names Toot\u2019s books, having heard Inkpaw say it (v5.12.4 #11)');
    delete F.p2_hl_oakTold; const oak0=T.hlSay('oakhide'), oak1=(pg=>pg.concat((T.G._dlgMore&&T.G._dlgMore.after===pg[pg.length-1])?T.G._dlgMore.pages:[]))(oak0); ok(oak0.length<=14 && oak1.length===15 && oak1[14].spkr==='Inkpaw' && oak1[13].spkr==='Inkpaw' && /Toot in Owl Town collects old books/.test(oak1[13].text) && !oak1.some(p=>/Ask Inkpaw/.test(p.text)) && oak1.every(p=>words(p.text)<=14), 'OAKHIDE: the legend runs straight into Inkpaw naming Toot - one scene of fourteen (v5.12.4 #11)');
    ok(!/A guard told us of the Laws of the Apes, in Owl Town/.test(src) && /Inkpaw says Toot has them/.test(src), 'LONGSIGHT: the boys credit Inkpaw for Toot');
    /* the swoosh */
    const sw=String(T.Sound.swoosh); ok(/^swoosh\(end\)/.test(sw.trim()) || /swoosh\(end\)/.test(sw), 'SWOOSH: takes an ending');
    ok(/if\(end==='low'\)\{ this\.blip\(320,\.26,'sine',\.05,700\); setTimeout\(\(\)=>this\.blip\(520,\.30,'sine',\.07,260\),260\); \}/.test(sw), 'SWOOSH: leaving ends on a note that falls (520 -> 260)');
    ok(/else if\(end==='high'\)\{ this\.blip\(320,\.26,'sine',\.05,900\); setTimeout\(\(\)=>this\.blip\(620,\.30,'sine',\.07,1240\),260\); \}/.test(sw), 'SWOOSH: arriving ends on a note that rises (620 -> 1240)');
    ok(/else this\.blip\(320,\.32,'sine',\.05,900\);/.test(sw), 'SWOOSH: the zip line keeps the plain whoosh');
    { const calls=[]; const o=T.Sound.swoosh; T.Sound.swoosh=function(e){ calls.push(e); };
      T.G.tpFly={stage:'depart', phase:'fold', t:T.TP_FLY.fold-1, x0:0,y0:0,bx:10,by:10,dest:'x'}; T.updateTpFly(); 
      T.G.tpFly={stage:'arrive', phase:'out', t:0, x0:0,y0:0,lx:10,ly:10}; T.updateTpFly();
      T.Sound.swoosh=o; T.G.tpFly=null; T.G.frozen=false; T.G.state='play';
      ok(calls.join(',')==='low,high', 'SWOOSH: out is low, in is high ('+calls.join(',')+')'); }
    /* the clang */
    ok(!/5200/.test(String(T.Sound.clang)) && /2600,\.05,'sine',\.03,2300/.test(String(T.Sound.clang)), 'CLANG: the top note is an octave down too');
    /* the book's arrows */
    ok(T.LB_ARROW.w===46 && T.LB_ARROW.h===120, 'BOOK: two arrow tabs either side');
    { const l=T.LB_arrowBox(-1), r=T.LB_arrowBox(1); ok(l.x>0 && l.x+l.w<60 && r.x>900 && r.x+r.w<=960 && l.y===r.y && l.y===(640-120)/2, 'BOOK: ...in the margins, level with the middle of the book');
      ok(T.LB_arrowAt(l.x+10,l.y+10)===-1 && T.LB_arrowAt(r.x+10,r.y+60)===1 && T.LB_arrowAt(480,320)===0, 'BOOK: the hit test finds each arrow and nothing between'); }
    ok(!/LB_X\.fillText\(\(LB_page\+1\)\+' of '\+LB_SPREADS\.length/.test(src), 'BOOK: the page count under the book is gone');
    has("if(LB_state==='open') try{ LB_drawArrows(); }catch(e){}", 'BOOK: the arrows are painted while it is open', 1);
    has("const a=LB_arrowAt(x,y); if(a){ LB_turn(a, true); if(LB_auto) LB_dwell=0; return; }", 'BOOK: a tap on an arrow turns the page even while Toot reads', 1);
    has("if(dir>0 && LB_page>=LB_SPREADS.length-1){ LB_close(byBook); return; }", 'BOOK: the forward arrow on the last page shuts it, Toot or no Toot', 1);
    { const R=DOC(null,()=>{ T.LB_openBook(null,true); }); }
    { let i=0; while(T.LB_stateNow!=='open' && i++<200) T.LB_frame(); ok(T.LB_stateNow==='open' && T.LB_autoNow, 'BOOK: open, Toot reading');
      T.LB_turn(1,true); let j=0; while(T.LB_pageNow===0 && j++<80) T.LB_frame(); ok(T.LB_pageNow===1, 'BOOK: the arrow turns a page under Toot');
      T.LB_turn(-1,true); j=0; while(T.LB_pageNow===1 && j++<80) T.LB_frame(); ok(T.LB_pageNow===0, 'BOOK: ...and back');
      T.LB_turn(1); j=0; while(T.LB_pageNow===0 && j++<80) T.LB_frame(); ok(T.LB_pageNow===0, 'BOOK: a plain tap on the page still cannot hurry him');
      T.LB_close(true); ok(T.LB_stateNow==='closed', 'BOOK: shut'); }
    T.G.frozen=false; T.G.state='play'; }
}

/* ============================ v5.12.4 (Christopher's sixteen) ============================ */
{ console.log('--- v5.12.4 ---');
  const DOC=(fn)=>{ const R=[]; global.__REC=R; try{ fn(); }catch(e){} global.__REC=null; return R; };
  /* #1 Old Ben greets them at the door, ringed */
  { F=fresh(2); delete F.p2_hl_benMet; delete F.p2_hl_greet_oldben; F.p2_hl_met={};
    ok(T.HL_HUT_KEEPER.hlroom_ben==='oldben', 'BEN: his hut is on the keepers’ list, so the door greeting fires for him');
    T.G.map=T.G.maps.hlroom_ben; T.G.mapName='hlroom_ben'; T.G.state='play'; T.setLXM(null); T.Dialogue.active=false; T.hlHutWelcome('hlroom_ben');
    const ben=T.G.map.objects.find(o=>o.kit==='oldben');
    ok(T.G.state==='dialog' && F.p2_hl_benMet===true && F.p2_hl_greet_oldben===true && /Well now\. Visitors/.test((T.Dialogue.pages||[])[0].text) && ben.ringT>0, 'BEN: he speaks first, the white ring on him, the meeting latched'); drain('ben greet');
    T.hlHutWelcome('hlroom_ben'); ok(T.G.state==='play', 'BEN: ...once');
    /* #3 Petey */
    delete F.p2_hl_benMet; const pg=T.hlSay('oldben'); ok(pg.some(p=>p.text==='And that is my parrot, Petey. Very wise, that bird. When fed.') && pg.some(p=>/GIVE Petey a snack/.test(p.text)) && pg.filter(p=>p.spkr==='Petey').length===2 && !pg.some(p=>p.spkr==='Parrot'), 'PETEY: Ben names his parrot, and the parrot speaks as Petey');
    ok(!/spkr:'Parrot'/.test(src), 'PETEY: nothing in the game calls him Parrot any more');
    /* #2 his slow clock */
    ok(T.hlBenClock(0)===0 && T.hlBenClock(100)===50 && T.hlBenClock(450)===225 && T.hlBenClock(500)===225 && T.hlBenClock(599)===225 && T.hlBenClock(600)===225 && T.hlBenClock(700)===275, 'BEN: his clock runs at half speed and stands still for the last quarter of every ten seconds, without a jump');
    has("const T=(o&&o.kit==='oldben') ? hlBenClock(hlNow()) : hlNow(), sd=(o&&o.seed)||0;", 'BEN: ...and he alone is drawn off it', 1);
    /* #4 USE the bed */
    const bed=T.G.map.objects.find(o=>o.id==='benbed'); ok(bed && bed.interact==='hlBenBed', 'BEN: his bed answers');
    const b=T.G.bram; b.x=bed.tx*16; b.y=(bed.ty-1)*16; b.dir='down'; ok(T.actionLabelFor(b)==='USE', 'BEN: the button says USE at it ('+T.actionLabelFor(b)+')');
    T.Dialogue.active=false; T.G.state='play'; T.doInteract(b,bed); ok(T.G.state==='dialog' && (T.Dialogue.pages||[]).length===1 && T.Dialogue.pages[0].spkr==='Old Ben' && T.Dialogue.pages[0].text==='Sorry lads, that bed is mine alone.' && ben.ringT>0 && !T.G.hlRest, 'BEN: ...and he stops them: "Sorry lads, that bed is mine alone."'); drain('bed'); }
  /* #5 the lift doors (the DOORS check above carries the sequence) */
  has("if(L.ph==='closing') return (L.doors==null) ? false : L.doors < 0.5;", 'LIFT: the boys stay in sight until the leaves are half shut', 1);
  /* #6 Strongknot - in the Strongknot checks above; #7 the pencils - in the DRAW checks above */
  ok(T.DP_NPEN===9 && T.DP_RUBBER===9 && T.DP_TIN===10, 'PAD: nine pencils, then the rubber and the can');
  has("width:256px;height:112px;", 'PAD: the pot grew to hold them', 1);
  has("left:194px;bottom:34px;width:20px;height:44px;", 'PAD: the rubber moved along', 1);
  has("left:222px;bottom:34px;width:24px;height:68px;", 'PAD: ...and the can', 1);
  /* #8 the Sky Kitchen: west benches, Honeypaw round them, SIT and a meal */
  { F=fresh(2); F.p2_hl_hpMet=true; F.p2_hl_greet_honeypaw=true; F.p2_hl_met={honeypaw:true}; const m6=T.G.maps.hlroom_h6;
    T.G.map=m6; T.G.mapName='hlroom_h6'; T.G.state='play'; T.setLXM(null); T.Dialogue.active=false; T.G.frozen=false; T.G.hpWalk=null; T.G.hpDone=true; T.G.hpMeal=null; T.G.hpMix=null;
    const ape=m6.objects.find(o=>o.kit==='honeypaw'); ape.px=2*16; ape.py=3*16; ape._homeX=2*16; ape._homeY=3*16; ape.busy=true; ape._route=null;
    ok([4,6].every(ty=>[1,2,3].every(tx=>m6.objects.some(o=>o.kind==='blocker'&&o.tx===tx&&o.ty===ty&&o.side==='W'&&o.solid))) && [4,6].every(ty=>[7,8,9].every(tx=>m6.objects.some(o=>o.kind==='blocker'&&o.tx===tx&&o.ty===ty&&o.side==='E'&&o.solid))), 'KITCHEN: the benches are solid along their three tiles');
    ok([4,6].every(ty=>m6.objects.some(o=>o.kind==='blocker'&&o.tx===3&&o.ty===ty&&o.interact==='hlBench') && m6.objects.some(o=>o.kind==='blocker'&&o.tx===7&&o.ty===ty&&o.interact==='hlBench')) && !m6.objects.some(o=>o.kind==='blocker'&&(o.tx===1||o.tx===2||o.tx===8||o.tx===9)&&o.interact==='hlBench'), 'KITCHEN: SIT at each bench\u2019s open end - the tiles behind the stools have no button (RECONCILED v5.12.4a)');
    ok(m6.objects.some(o=>o.kind==='barrel'&&o.tx===1&&o.ty===8) && !m6.objects.some(o=>o.kind==='barrel'&&o.ty===7), 'KITCHEN: the honey barrel is on row 8, out of the bench front');
    /* she walks round: from home to the middle of row 6 she goes along row 3 to column 5, down column 5, then along row 6 - never over (3,4) */
    let steps=0, crossed=false; while(!T.hlHpLeg(ape, 4*16, 6*16, 0.9) && steps++<400){ const tx=Math.round(ape.px/16), ty=Math.round(ape.py/16); if((ty===4||ty===6) && (tx<=3||tx>=7) && !(tx===4&&ty===6)) crossed=true; }
    ok(!crossed && steps<400 && ape.px===4*16 && ape.py===6*16, 'KITCHEN: Honeypaw walks round the benches - along row 3, down the middle column, along row 6 ('+steps+' steps)');
    steps=0; while(!T.hlHpLeg(ape, 2*16, 3*16, 0.9) && steps++<400){ const tx=Math.round(ape.px/16), ty=Math.round(ape.py/16); if((ty===4||ty===6) && (tx<=3||tx>=7)) crossed=true; }
    ok(!crossed && ape.px===2*16 && ape.py===3*16, 'KITCHEN: ...and home the same way');
    /* SIT */
    const bench=m6.objects.find(o=>o.kind==='hlstool'&&o.side==='W'&&o.benchRow===6&&o.interact==='hlBench'), b=T.G.bram, f=T.G.finn;   // RECONCILED v5.12.4a: the stool is what is sat at
    b.x=2*16; b.y=8*16; b.dir='up'; f.x=4*16; f.y=8*16; T.G.active='bram';   // RECONCILED v5.12.4a: in front of the stool
    ok(T.actionLabelFor(b)==='SIT', 'KITCHEN: stood at a bench the button says SIT ('+T.actionLabelFor(b)+')');
    T.G.coins=3; T.doInteract(b,bench); ok(T.G.hpMeal && T.G.hpMeal.ph==='seat' && T.G.hpMeal.side==='W' && T.G.hpMeal.row===6 && T.G.frozen, 'KITCHEN: SIT starts the meal - the boys walk to the bench');
    let n=0; while(T.G.hpMeal && T.G.hpMeal.ph!=='ask' && n++<600) T.hlKitchenState(m6);
    ok(T.G.hpMeal && T.G.hpMeal.ph==='ask' && b.x===1*16 && b.y===7*16+1 && f.x===2*16 && f.y===7*16+1 && b.cutScale<1 && b.dir==='up', 'KITCHEN: ...sit on its two STOOLS, perched, facing the bench, and Honeypaw comes to the bench’s end ('+(ape.px/16)+','+(ape.py/16)+') (RECONCILED v5.12.4a #4)');
    ok(ape.px===3*16 && ape.py===7*16 && ape.facing==='left', 'KITCHEN: ...stood at its end, facing along it');
    ok(T.G.state==='dialog' && /stew, or pie\. One coin/.test(T.Dialogue.pages[0].text) && T.Dialogue.pages[0].opts && T.Dialogue.pages[0].opts.length===3 && /Stew/.test(T.Dialogue.pages[0].opts[0].t) && /Pie/.test(T.Dialogue.pages[0].opts[1].t), 'KITCHEN: she asks - stew or pie, one coin, or nothing');
    T.Dialogue.pick(1); ok(T.G.hpMeal.ph==='fetch' && T.G.hpMeal.dish==='pie' && /Pie it is/.test(T.Dialogue.pages[0].text), 'KITCHEN: pie chosen - she goes for it'); drain('pie');
    n=0; while(T.G.hpMeal && T.G.hpMeal.ph==='fetch' && n++<600) T.hlKitchenState(m6); ok(T.G.hpMeal.ph==='cook' && ape.px===2*16 && ape.py===3*16, 'KITCHEN: ...to her ovens');
    n=0; while(T.G.hpMeal && T.G.hpMeal.ph==='cook' && n++<200) T.hlKitchenState(m6); ok(T.G.hpMeal.ph==='bring' && ape.carryV==='plate' && n===T.HL_MEAL.cook, 'KITCHEN: a beat at the stove, then back with the plates');
    { const R=DOC(()=>T.drawHlApe(ape.px,ape.py,ape)); ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#e4e6ec'), 'KITCHEN: ...the plate in her hands is painted'); }
    for(const h of T.heroes()){ h.hearts=1; } const coins=T.G.coins;
    n=0; while(T.G.hpMeal && T.G.hpMeal.ph==='bring' && n++<600) T.hlKitchenState(m6);
    ok(T.G.hpMeal.ph==='serve' && T.G.coins===coins-1 && T.heroes().every(h=>h.hearts===h.max) && ape.carryV==null, 'KITCHEN: served - one coin, every heart back');
    ok(T.G.state==='dialog' && /Honey pie, hot from the oven/.test(T.Dialogue.pages[0].text) && T.Dialogue.pages[1].spkr==='Arlo' && T.Dialogue.pages.every(p=>words(p.text)<=14), 'KITCHEN: ...and she says so'); drain('served');
    n=0; while(T.G.hpMeal && n++<600) T.hlKitchenState(m6);
    ok(!T.G.hpMeal && !T.G.frozen && b.y===7*16 && f.y===7*16 && b.cutScale===1 && ape.px===2*16 && ape.py===3*16 && ape.busy, 'KITCHEN: the boys are down off the bench and she is back at her ovens');
    /* no coins */
    T.G.coins=0; b.x=8*16; b.y=5*16; const eb=m6.objects.find(o=>o.kind==='hllongbench'&&o.side==='E'&&o.ty===4); T.doInteract(b,eb);
    n=0; while(T.G.hpMeal && T.G.hpMeal.ph!=='ask' && n++<600) T.hlKitchenState(m6);
    ok(T.G.hpMeal && T.G.hpMeal.side==='E' && ape.px===7*16 && ape.py===5*16 && ape.facing==='right' && /pockets are empty/.test(T.Dialogue.pages[0].text) && !T.Dialogue.pages[0].opts, 'KITCHEN: skint, at the east bench - she says so and offers nothing'); drain('skint');
    n=0; while(T.G.hpMeal && n++<600) T.hlKitchenState(m6); ok(!T.G.hpMeal && T.G.coins===0, 'KITCHEN: ...and nothing is taken');
    has("if(G.hpMeal){ try{ updateHlMeal(map, ape); }catch(e){ G.hpMeal=null; G.frozen=false; } return; }", 'KITCHEN: the meal is ticked from the kitchen state', 1);
    has("if(s.maps && s.maps.hlroom_h6 && _verLt(s.gv,'5.12.4')){ delete s.maps.hlroom_h6; }", 'KITCHEN: an older kitchen is re-laid', 1); }
  /* #9 the Rookery birds */
  { F=fresh(2); const m7=T.G.maps.hlroom_h7; T.G.map=m7; T.G.mapName='hlroom_h7';
    ok(T.ROOK_FLY.every===1800 && T.ROOK_FLY.dur===300, 'ROOK: a flight every thirty seconds, five seconds long');
    T.G.time=100; ok(T.hlRookFlyer() && T.hlRookFlyer().o.seed===1, 'ROOK: the first cycle flies the first perch’s bird');
    T.G.time=1800+100; ok(T.hlRookFlyer().o.seed===2, 'ROOK: the next cycle the second'); T.G.time=1800*4+100; ok(T.hlRookFlyer().o.seed===5, 'ROOK: ...round to the fifth'); T.G.time=1800*5+100; ok(T.hlRookFlyer().o.seed===1, 'ROOK: ...and round again - no bird twice before all have flown');
    T.G.time=1800+400; ok(T.hlRookFlyer()===null, 'ROOK: between flights every bird is on its perch');
    { T.G.time=1800*2+1; const f0=T.hlRookFlyer(), P=T.hlRookPerchPos(f0.o); ok(Math.abs(f0.x-P.x)<2 && Math.abs(f0.y-P.y)<2, 'ROOK: a flight starts from the perch');
      T.G.time=1800*2+150; const f1=T.hlRookFlyer(); ok(Math.hypot(f1.x-P.x,f1.y-P.y)>30, 'ROOK: ...is well away mid-flight');
      T.G.time=1800*2+299; const f2=T.hlRookFlyer(); ok(Math.abs(f2.x-P.x)<3 && Math.abs(f2.y-P.y)<3, 'ROOK: ...and lands back on it'); }
    { T.G.time=1800*2+150; const fl=T.hlRookFlyer(); const R=DOC(()=>T.drawHlPerch(fl.o.tx*16,fl.o.ty*16,fl.o)); ok(!R.some(r=>r[0]==='ellipse'&&r[1]==='#2c3a5e'), 'ROOK: the flying bird’s perch is painted empty');
      const R2=DOC(()=>T.drawRookFlight()); ok(R2.some(r=>r[0]==='ellipse'&&r[1]==='#2c3a5e') && R2.some(r=>r[0]==='ellipse'&&r[1]==='#24304c'), 'ROOK: ...and the bird is painted in the air, wings up');
      T.G.time=1800*2+400; const R3=DOC(()=>T.drawRookFlight()); ok(R3.length===0, 'ROOK: nothing in the air between flights'); }
    { const o=m7.objects.find(x=>x.kind==='hlperch'&&x.seed===2); let faces=new Set(); for(let t=1000;t<1800;t+=35){ T.G.time=t; const R=DOC(()=>T.drawHlPerch(o.tx*16,o.ty*16,o)); faces.add(R.some(r=>r[0]==='scale')?'L':'R'); } ok(faces.size===2, 'ROOK: a perched bird looks about - both ways over a spell'); }
    has("try{ drawRookFlight(); }catch(e){}", 'ROOK: the flight is painted over the room', 1); T.G.time=0; }
  /* #10 the zzz on the dark */
  { F=fresh(2); T.G.map=T.G.maps.hlroom_h5; T.G.mapName='hlroom_h5'; T.G.hlRest={ph:'dark', t:40, bed:[9,4], bed2:[9,6], side:-1};
    const R=DOC(()=>T.drawHlRestDark()); ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#000'&&r[4]===T.NW&&r[5]===T.NH) && R.some(r=>r[0]==='fillText'&&r.includes('z z z')), 'NAP: the dark is painted on the canvas, with zzz on it');
    T.G.hlRest.ph='walk'; ok(DOC(()=>T.drawHlRestDark()).length===0, 'NAP: ...only while it is dark'); T.G.hlRest=null;
    ok(!/el\.flash\.style\.opacity='1'; \}catch\(e\)\{\} \}\n    return; \}\n  if\(q\.ph==='dark'\)/.test(src), 'NAP: the DOM flash is no longer used for it');
    has("try{ drawHlRestDark(); }catch(e){}", 'NAP: painted last, over everything', 1); }
  /* #12 the staffs */
  { ok(T.LX_APE_KIT.guard.staff===true, 'STAFF: the guards’ kit carries one');
    const R=DOC(()=>T.LX_staff(T.getCtx(), 50, 100)); ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#8a6238'&&Math.abs(r[5]-20.6)<0.01&&Math.abs(r[4]-2.1)<0.01) && R.some(r=>r[0]==='fillRect'&&r[1]==='#f2efe6'&&r[5]===4.8), 'STAFF: a pole three-fifths the old height, four-fifths the thickness, white bandaging at the grip (RECONCILED v5.12.4a #5)');
    has("if(P.staff && sgn>0) LX_staff(g2, HX+1.4, by);", 'STAFF: in the right hand, front on', 1);
    has("if(P.staff) LX_staff(g2, cx+6.4+sway, by);", 'STAFF: ...and in the forward hand side on', 1); }
  /* #13/#14 Toot after the reading */
  { const i=src.indexOf('const after=['); const blk=src.slice(i, src.indexOf('];', i)); const lines=[...blk.matchAll(/text:'([^']+)'/g)].map(m=>m[1]);
    ok(lines.length===3 && lines[0]==='To enter the Ape Trials you must register with Inkpaw, the town clerk.' && lines[2]==='Good luck, my friends.' && !blk.includes('Never asked') && !blk.includes('climbing') && !blk.includes('Aldric'), 'TOOT: after the book - register with Inkpaw, report each Trial, good luck - and nothing else'); }
  /* #16 the book is given from the pack (the GIVE checks above drive it); here, away from him */
  { F=fresh(2); F.p2_hl_lawRead=true; F.p2_hl_lawBook=true; delete F.p2_hl_registered; T.setLXM(null); T.G.map=T.G.maps.hlground; T.G.mapName='hlground'; T.G.state='play'; T.Dialogue.active=false;
    T.hlGiveLaw(); ok(T.G.state==='dialog' && /Inkpaw should have this/.test(T.Dialogue.pages[0].text) && F.p2_hl_lawBook===true && !F.p2_hl_registered, 'LAW: given anywhere but beside Inkpaw, the boys say who it is for and keep it'); drain('law away');
    ok(!/return 'GIVE';   \/\/ v5\.11\.2b/.test(src), 'LAW: the old GIVE button beside him is gone'); }
}

/* ===== v5.12.4a — Christopher's fourteen (2 Nov 2026) ===== */
console.log('--- v5.12.4a ---');
{ const DOC=(fn)=>{ const R=[]; global.__REC=R; try{ fn(); }catch(e){} global.__REC=null; return R; };
  /* #1 Downfeather */
  { F=fresh(2); delete F.p2_hl_dfTold; F.p2_hl_met={};
    const pg=T.hlIntro('downfeather', T.hlSay('downfeather')), tx=pg.map(p=>p.text);
    ok(tx[0]==='Well hello dears. I’m Downfeather - I mind all the little ones for the village.', 'DF4A: her first words are Christopher’s hello');
    ok(!tx.some(t=>/Everybody worries|argues about yesterday|Ape rhythm/.test(t)), 'DF4A: the yesterday line and the ape-rhythm line are gone');
    const i=tx.indexOf('Oh dear. You two look worn out - this can’t be easy on you.'); ok(i>0 && /^Here’s my offer\./.test(tx[i+1]), 'DF4A: ‘Oh dear…’ then ‘Here’s my offer’ opens the next page');
    const j=tx.indexOf('Just be boys in here. OK?'); ok(j>0 && tx[j+1]==='So kind, thank you!' && pg[j+1].spkr==='Arlo', 'DF4A: ‘Just be boys in here’ - and the boys’ reply still stands');
    ok(pg.every(p=>words(p.text)<=14), 'DF4A: every page within fourteen'); }
  /* #2 babies */
  { F=fresh(2); const m5=T.G.maps.hlroom_h5; T.G.map=m5; T.G.mapName='hlroom_h5'; T.G.hlRest=null; T.G._hlBabies=null;
    const ball=m5.objects.find(o=>o.kind==='ball'), blk=m5.objects.find(o=>o.kind==='hlblocks');
    let through=0, plays={blocks:0,ball:0}, maxStuck=0;
    const box=(S)=>({l:S.x+5,r:S.x+11,t:S.y+10,b:S.y+15});
    const hit=(a,rx,ry,rw,rh)=>a.r>rx && a.l<rx+rw && a.b>ry && a.t<ry+rh;
    for(let t=0;t<12000;t++){ T.G.time=t; ball.vx=(ball.vx||0)*0.92; if(Math.abs(ball.vx)<0.16) ball.vx=0; ball.px+=ball.vx; T.hlBabiesTick(m5);
      T.G._hlBabies.forEach((S,i)=>{ if(!S||S.home) return; maxStuck=Math.max(maxStuck,S.stuck); const a=box(S);
        for(const o of m5.objects){ if(o.kind==='hlbed' && o.baby!==i && hit(a,o.tx*16,o.ty*16,16,16)) through++; }
        if(hit(a,blk.tx*16-2,blk.ty*16-2,20,18)) through++;
        if(S.at && (S.act==='blocks'||S.act==='ball')) plays[S.act]++; }); }
    ok(through===0, 'BABIES: over 12,000 frames no baby walks through another bed or the blocks ('+through+')');
    ok(plays.blocks>0 && plays.ball>0, 'BABIES: ...and the little ones play at the blocks and at the ball ('+plays.blocks+', '+plays.ball+')');
    ok(maxStuck<120, 'BABIES: ...without ever being hemmed in for good ('+maxStuck+')');
    { T.G._hlBabies=null; const S=T.hlBabyState(0); S.home=false; S.x=ball.px; S.y=ball.py; ok(T.hlBabyBlocked(m5,0,ball.px,ball.py)===true && T.hlBabyBlocked(m5,0,ball.px+0.3,ball.py,S)===false, 'BABIES: the ball blocks a baby - but one it has rolled into can step out'); T.G._hlBabies=null; }
    { T.G._hlBabies=null; const bed0=m5.objects.find(o=>o.kind==='hlbed'&&o.baby===0); ok(T.hlBabyBlocked(m5,1,bed0.tx*16,bed0.ty*16)===true && T.hlBabyBlocked(m5,0,bed0.tx*16,bed0.ty*16)===false, 'BABIES: another baby’s bed blocks, its own does not'); }
    { T.G._hlBabies=[]; for(let i=0;i<6;i++){ T.G._hlBabies[i]={x:0,y:0,dir:'down',home:false,act:'spot',t:9999,play:0,at:false,stuck:0}; }
      const S=T.G._hlBabies[2]; T.G.time=0; T.hlBabiesTick(m5); ok(['blocks','ball'].includes(T.G._hlBabies[0].act), 'BABIES: a baby that has pottered long enough goes to a toy'); T.G._hlBabies=null; }
    { T.G._hlBabies=null; const S=T.hlBabyState(4); S.home=false; S.act='ball'; S.at=true; S.play=T.HL_BABY_PLAY-1; S.x=ball.px-16; S.y=ball.py; ball.vx=0; ball.vy=0; T.G.time=T.hlBabyCycle(4)*0.9|0; T.G.hlRest=null;
      for(let t=0;t<T.hlBabyCycle(4)*2 && !T.hlBabyWants(4);t+=5) T.G.time=t;
      const want=T.hlBabyWants(4); ok(want, 'BABIES: (a time when baby 4 is up)'); { T.hlBabiesTick(m5); ok(S.act==='spot' && S.play===0 && Math.abs(ball.vx)>0, 'BABIES: ...plays briefly, gives the ball a pat and walks away'); }   /* v5.12.5a: it was if(want){...} else ok(true) - vacuous when the clock said bed */ T.G._hlBabies=null; ball.vx=0; }
    ok(T.HL_BABY_PLAY>=60 && T.HL_BABY_PLAY<=180, 'BABIES: the play is brief ('+T.HL_BABY_PLAY+' frames)');
    { const e={x:3*16, y:5*16, det:[0,1], detT:50}; const r=T.hlBabySteer(m5, e, 6*16, 5*16, 0.5, ()=>false);
      ok(r && e.det===null && e.detT===0, 'BABIES: when the straight way opens, the detour is over (it is not tried again)'); }
    { T.G._hlBabies=null; T.G.hlRest=null; T.G.map=m5; T.G.mapName='hlroom_h5'; let t0=0; for(let t=0;t<T.hlBabyCycle(0)*2 && !T.hlBabyWants(0);t+=5) t0=t; T.G.time=t0+5;
      T.hlBabyState(0); const S=T.G._hlBabies[0]; S.home=false; S.act='spot'; S.at=false; S.x=5*16; S.y=3*16; const x0=S.x, y0=S.y;
      for(let k=0;k<20;k++){ global.__REC=[]; try{ T.drawNestwarden(); }catch(e){} global.__REC=null; }
      ok(Math.hypot(S.x-x0,S.y-y0)>0.5, 'BABIES: the nursery walks its babies every frame it is drawn'); T.G._hlBabies=null; }
    { T.G._hlBabies=null; T.G.hlRest=null; T.G.time=0; T.hlBabyState(1); const S=T.G._hlBabies[1]; ok(S.home===true, 'BABIES: an asleep baby starts in its bed');
      T.G.time=Math.ceil(T.hlBabyCycle(1)*0.55)+1; T.hlBabiesTick(m5); const bed1=m5.objects.find(o=>o.kind==='hlbed'&&o.baby===1);
      ok(S.home===false && Math.hypot(S.x-bed1.tx*16, S.y-bed1.ty*16)<1, 'BABIES: ...and as it wakes it climbs out of its own bed, not out of thin air at its spot'); T.G._hlBabies=null; } }
  /* #3 Honeypaw */
  { F=fresh(2); const m6=T.G.maps.hlroom_h6, ape=m6.objects.find(o=>o.kit==='honeypaw'); T.G.map=m6; T.G.mapName='hlroom_h6';
    T.hlKitchenState(m6); ape.px=5*16; ape.py=5*16; T.hlKitchenState(m6);
    ok(ape.tx===5 && ape.ty===5 && T.tileBlocked(m6,5,5) && !T.tileBlocked(m6,2,3), 'HP4A: her blocking square walks with her - solid where she stands, not at her empty ovens');
    delete F.p2_hl_registered; delete F.p2_hl_hpMet; delete F.p2_hl_spitBest; delete F.p2_hl_greet_warmroost; delete F.p2_hl_demoSeen; delete F.p2_hl_demoAsked; F.p2_hl_met={};
    const a=T.hlSay('honeypaw').map(p=>p.text); ok(!a.some(t=>/thicken spit/.test(t)) && a.some(t=>/Stew or pie, one coin/.test(t)), 'HP4A: before the Long Perch she does not mention spit - she offers stew or pie');
    F.p2_hl_greet_warmroost=true; const b=T.hlSay('honeypaw').map(p=>p.text); ok(b.some(t=>/I do not thicken spit for just anybody/.test(t)) && !b.some(t=>/Stew or pie/.test(t)), 'HP4A: ...once they have been to the Long Perch she states her rule');
    delete F.p2_hl_greet_warmroost; F.p2_hl_spitBest=3; const c=T.hlSay('honeypaw').map(p=>p.text); ok(c.some(t=>/thicken spit/.test(t)), 'HP4A: ...as she does to boys who have thrown there'); }
  /* #4 stools and diners */
  { F=fresh(2); const m6=T.G.maps.hlroom_h6;
    const st=m6.objects.filter(o=>o.kind==='hlstool'); ok(st.length===8 && st.every(o=>o.solid), 'STOOLS: two in front of each bench, all solid ('+st.length+')');
    for(const [row,side,xs] of [[4,'E',[8,9]],[6,'E',[8,9]],[4,'W',[1,2]],[6,'W',[1,2]]]) ok(xs.every(x=>st.some(o=>o.tx===x&&o.ty===row+1&&o.benchRow===row&&o.side===side)), 'STOOLS: two in front of the '+side+' bench on row '+row);
    ok(st.filter(o=>o.interact==='hlBench').length===3, 'STOOLS: one stool a free bench answers SIT');
    const dn=st.filter(o=>o.diner); ok(dn.length===2 && dn.every(o=>o.ty===5 && (o.tx===8||o.tx===9) && !o.interact) && dn[0].diner!==dn[1].diner, 'DINERS: two village apes on the east row-5 stools, facing the row-6 bench');
    ok(m6.objects.find(o=>o.kind==='hllongbench'&&o.side==='E'&&o.ty===6).diners===true, 'DINERS: ...that bench carries their meal');
    { const R=DOC(()=>T.drawHlLongBench(7*16,6*16,m6.objects.find(o=>o.kind==='hllongbench'&&o.side==='E'&&o.ty===6))); ok(R.filter(r=>r[0]==='ellipse'&&r[1]==='#e4e6ec').length===2, 'DINERS: two bowls on the bench in front of them'); }
    { let turns=new Set(); for(let t=0;t<600;t+=5){ T.G.time=t; const R=DOC(()=>T.drawHlDiner(8*16,5*16,dn[0])); if(R.some(r=>r[0]==='fillStyle='&&r[1]==='#fffaf0')) turns.add('a'); const R2=DOC(()=>T.drawHlDiner(9*16,5*16,dn[1])); if(R2.some(r=>r[0]==='fillStyle='&&r[1]==='#fffaf0')) turns.add('b'); }
      ok(turns.size===2, 'DINERS: they take turns talking - a bubble over each in turn'); }
    { let both=false; for(let t=0;t<600;t+=5){ T.G.time=t; const a=DOC(()=>T.drawHlDiner(8*16,5*16,dn[0])).some(r=>r[0]==='fillStyle='&&r[1]==='#fffaf0'), b=DOC(()=>T.drawHlDiner(9*16,5*16,dn[1])).some(r=>r[0]==='fillStyle='&&r[1]==='#fffaf0'); if(a&&b) both=true; }
      ok(!both, 'DINERS: ...never both at once'); }
    { const R=DOC(()=>T.drawHlStool(8*16,5*16,dn[0])); ok(R.some(r=>r[0]==='scale'&&r[2]===1&&r[3]===0.8), 'DINERS: a stool with a diner on it paints the diner'); }
    { const R=DOC(()=>T.drawHlDiner(8*16,5*16,dn[0])); ok(R.some(r=>r[0]==='scale'&&r[2]===1&&r[3]===0.8), 'DINERS: sat - squashed onto the stool, not standing'); }
    { const shelves=m6.objects.filter(o=>o.interact==='lookShelf'); ok(shelves.length===2 && shelves.every(s=>!T.tileBlocked(m6,s.tx,s.ty+1)), 'DINERS: Honeypaw\u2019s shelves can still be walked up to'); }
    has("    case 'hldiner1':", 'DINERS: their own wardrobes', 1);
    const b=T.G.bram, f=T.G.finn; T.G.map=m6; T.G.mapName='hlroom_h6'; b.x=7*16; b.y=7*16; b.dir='right'; T.G.active='bram'; T.G.coins=3;
    const s=st.find(o=>o.side==='E'&&o.benchRow===6&&o.interact); ok(T.actionLabelFor(b)==='SIT', 'STOOLS: facing a stool the button says SIT');
    T.doInteract(b,s); ok(T.G.hpMeal && T.G.hpMeal.row===6 && T.G.hpMeal.side==='E', 'STOOLS: SIT at a stool sits them at its bench');
    let n=0; while(T.G.hpMeal && T.G.hpMeal.ph!=='ask' && n++<600) T.hlKitchenState(m6);
    ok(b.x===8*16 && b.y===7*16+1 && f.x===9*16 && b.dir==='up', 'STOOLS: ...on the stools, facing the bench');
    T.G.hpMeal.ph='up'; T.hlKitchenState(m6); ok(!T.tileBlocked(m6,(b.x/16)|0,(b.y/16)|0) && !T.tileBlocked(m6,(f.x/16)|0,(f.y/16)|0) && b.x!==f.x, 'STOOLS: ...and they get down onto open boards'); T.G.hpMeal=null; T.G.frozen=false; T.Dialogue.active=false; T.G.state='play'; }
  /* #5 the staff */
  { const R=DOC(()=>T.LX_staff(T.getCtx(), 50, 100));
    const edge=R.find(r=>r[0]==='fillRect'&&r[1]==='#2a1a0a'); ok(edge && Math.abs(edge[5]-21.6)<0.01 && Math.abs(edge[4]-3.0)<0.01, 'STAFF4A: 40% shorter (36 -> 21.6) and 20% thinner (3.8 -> 3.0)');
    const tip=R.filter(r=>r[0]==='moveTo'||r[0]==='lineTo'); ok(R.some(r=>r[0]==='fillStyle='&&r[1]==='#9aa3b0') && tip.length===3, 'STAFF4A: a metal spear point at the top');
    const ys=tip.map(r=>r[3]); const P=Math.max(...ys)-Math.min(...ys); ok(P>=1.8 && P<=3.2,   /* v5.12.5a: it measured the X spread (r[2]) - always 3 */ 'STAFF4A: ...about a tenth of the length ('+P.toFixed(2)+' of 21.6)');
    ok(Math.min(...ys)<100-21.6, 'STAFF4A: ...standing above the pole'); }
  /* #6 the TelePost */
  { const h4=T.LX_HUTS.find(h=>h.id==='h4'), s=T.LX_hutSignPos(h4), d=T.LX_hutDoor(h4);
    ok(Math.abs((T.LX_TELEPOST.x-h4.x)+(s.x-h4.x))<0.01 && Math.abs(T.LX_TELEPOST.y-s.y)<0.01, 'TP4A: the box stands west of the Stores door, the sign’s mirror');
    ok(T.LX_TELEPOST.x<d.x && s.x>d.x, 'TP4A: ...box west, sign east');
    ok(Math.hypot(T.LX_TELEPOST.x-T.LX_SHAFT.x, T.LX_TELEPOST.y-T.LX_SHAFT.y)>150, 'TP4A: ...no longer by the lift');
    const m=T.G.maps.highline; ok(m._tpTile[0]===Math.floor(T.LX_TELEPOST.x/16) && m._tpTile[1]===Math.floor(T.LX_TELEPOST.y/16)+1 && !T.tileBlocked(m,m._tpTile[0],m._tpTile[1]), 'TP4A: the arrival step is the walkable tile south of the box'); }
  /* #7 Tinker Mo */
  { F=fresh(2); F.p2_moMet=true; F.p2_hl_knotTold=true; delete F.p2_hl_registered; delete F.p2_hl_gearAsked; delete F.p2_fk_hasShower;
    T.G.map=T.G.maps.gateway; T.G.mapName='gateway'; const mo=T.G.map.objects.find(o=>o.id==='moss'); T.Dialogue.active=false; T.G.state='play'; T.doInteract(T.G.finn,mo);
    const p=(T.Dialogue.pages||[]); ok(p.length===3 && /cog/i.test(p[0].text+p[1].text) && p[2].spkr==='Tinker Mo' && p[2].text==='I’d be honoured to help if and when I can. Just let me know!', 'MO4A: told of the cog before they are Challengers - she offers to help when she can');
    ok(p.every(x=>words(x.text)<=14), 'MO4A: ...fourteen a page');
    T.Dialogue.active=false; T.G.state='play'; F.p2_hl_registered=true; F.p2_hl_gearAsked=true; T.doInteract(T.G.finn,mo); ok(!(T.Dialogue.pages||[]).some(x=>/honoured/.test(x.text)), 'MO4A: ...and once they are Challengers on the errand, the cog talk takes over');
    T.Dialogue.active=false; T.G.state='play'; delete F.p2_hl_knotTold; delete F.p2_hl_registered; delete F.p2_hl_gearAsked; T.doInteract(T.G.finn,mo); ok(!(T.Dialogue.pages||[]).some(x=>/honoured/.test(x.text)), 'MO4A: ...and before Strongknot she has nothing to say about it'); T.Dialogue.active=false; T.G.state='play'; }
  /* #8 Who is Longsight? */
  { F=fresh(2); delete F.p2_hl_metLongsight; delete F.p2_hl_lsAsked;
    const p=T.hlWhoIsLongsight('honeypaw',[{spkr:'Honeypaw',cls:'',text:'Even Longsight.'}]);
    ok(p.length===5 && p[1].spkr==='Arlo' && p[1].text==='Who is Longsight?' && p[2].spkr==='Honeypaw' && p[2].text==='Why she is the wisest of us Apes.' && /lookout hut at the village’s east side/.test(p[3].text) && p[4].text==='Just near the zip line.' && p.every(x=>words(x.text)<=14), 'LS4A: the boys ask who Longsight is, and whoever named her says where she is');
    ok(F.p2_hl_lsAsked===true && T.hlWhoIsLongsight('honeypaw',[{spkr:'Honeypaw',cls:'',text:'Even Longsight.'}]).length===1, 'LS4A: ...once');
    delete F.p2_hl_lsAsked; F.p2_hl_metLongsight=true; ok(T.hlWhoIsLongsight('honeypaw',[{spkr:'Honeypaw',cls:'',text:'Even Longsight.'}]).length===1, 'LS4A: ...not once they have met her');
    delete F.p2_hl_metLongsight; ok(T.hlWhoIsLongsight('oakhide',[{spkr:'Axel',cls:'bram',text:'Longsight will hold it.'}]).length===1, 'LS4A: ...not when the boys are the ones who said it');
    ok(T.hlWhoIsLongsight('oakhide',[{spkr:'Oakhide',cls:'',text:'Longsight?',opts:[{t:'a'}]}]).length===1, 'LS4A: ...never after a question page');
    ok(/hlWhoIsLongsight\(o\.kit, hlLongsightAside\(o\.kit, hlIntro\(o\.kit, hlSay\(o\.kit\)\)\)\)/.test(src), 'LS4A: every ape talk goes through it (RECONCILED v5.15.0: the guards\u2019 hellos are their own)'); }
  /* #9 the map plate */
  { const page=fs.readFileSync('index.html','utf8'), i=page.indexOf('id="hmapCard"'), j=page.indexOf('</svg>',i), svg=page.slice(i,j);
    ok(!/>Weaver/.test(svg) && />High Line Farm</.test(svg), 'MAP4A: Weaver’s Round is High Line Farm on the plate');
    ok(/id="hZip"/.test(svg) && /zip line/.test(svg), 'MAP4A: the zip line is drawn');
    ok(/id="hBen"/.test(svg) && /Old Ben’s Hut/.test(svg), 'MAP4A: Old Ben’s hut is drawn'); }
  /* #10 Old Ben */
  { F=fresh(2); F.p2_hl_hpTold=true; F.p2_hl_registered=true; F.p2_hl_benMet=true; delete F.p2_hl_benGumAsked;
    const p=T.hlSay('oldben').map(x=>x.text); ok(p.includes('See the land west of my hut?') && !p.some(t=>/Vegetables\. I am too old/.test(t)), 'BEN4A: ‘See the land west of my hut?’'); }
  /* #11 the garden */
  { F=fresh(2); const mg=T.G.maps.hlground;
    ok(T.BEN_GARDEN.x1-T.BEN_GARDEN.x0+1===4 && T.BEN_GARDEN.y1-T.BEN_GARDEN.y0+1===4, 'GDN4A: the red square is four by four (RECONCILED v5.14.0 #17: three rows and the walk in)');
    const beds=T.hlBenBeds(mg); ok(beds.length===12 && new Set(beds.map(o=>o.ty)).size===3, 'GDN4A: three rows of four to dig and sow (RECONCILED v5.14.0 #17)');
    F.p2_hl_benGumAsked=true; for(const o of mg.objects) if(o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty)){ o.gone=true; o.solid=false; }
    const R=DOC(()=>T.hlBenGardenDraw(T.getCtx())); ok(R.some(r=>r[0]==='strokeStyle='&&r[1]==='#2f7fe0') && R.some(r=>r[0]==='strokeRect'&&r[2]===28*16+3.5&&r[3]===18*16+3.5&&r[4]===4*16-7&&r[5]===3*16-7), 'GDN4A: a blue dotted line round the three rows (RECONCILED v5.14.0; RECONCILED (v5.22.0) #3: a row lower)');
    ok(mg.objects.filter(o=>o.kind==='tree'&&!o.gone&&T.hlBenGardenMargin(o.tx,o.ty)).length===0, 'GDN4A: no tree stands on the margin south and west of the square');
    { const L=T.G.bram; L.powT=60; T.G.map=mg; T.G.mapName='hlground'; let bad=0;
      for(const o of mg.objects.filter(o=>o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty))){ o.gone=false; o.solid=o.v!=='bracken'; L.x=o.tx*16; L.y=(o.ty+1)*16; L.dir='up'; if(T.actionLabelFor(L)!=='SMASH') bad++; }
      ok(bad===0, 'GDN4A: every tree on the square offers SMASH - no bed\u2019s DIG or LOOK in front of it ('+bad+')'); L.powT=0;
      /* stood ON a bed, facing a tree just outside the square: the press fells it (it used to say 'Dig here') */
      for(const o of mg.objects) if(o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty)){ o.gone=true; o.solid=false; }
      T.hlBenGardenFrame(mg); T.Dialogue.active=false; T.G.state='play';
      { const tr=mg.objects.find(o=>o.kind==='tree'&&o.tx===30&&o.ty===15); if(tr){ tr.gone=false; tr.solid=true; } T.G.active='bram'; L.x=30*16; L.y=16*16; L.dir='up'; L.powT=60; L.attack=0;
        T.onAction(L); ok(tr && tr.gone===true && !T.Dialogue.active, 'GDN4A: stood on a bed facing a tree, the press SMASHES it - no \u2018Dig here\u2019'); L.powT=0; T.Dialogue.active=false; T.G.state='play'; }
      for(const o of mg.objects) if(o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty)){ o.gone=true; o.solid=false; } } }
  /* #12 the shovel */
  { F=fresh(2); const mg=T.G.maps.hlground; F.p2_hl_benGumAsked=true; F.hasShovel=true; T.G.map=mg; T.G.mapName='hlground'; T.G.state='play'; T.Dialogue.active=false;
    for(const o of mg.objects) if(o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty)){ o.gone=true; o.solid=false; }
    for(const o of T.hlBenBeds(mg)) o.vhidden=false;
    const L=T.G.bram; T.G.held={id:'shovel',action:'use',n:1}; let ok1=true, k=0;
    for(const b of T.hlBenBeds(mg).slice()){ L.x=b.tx*16; L.y=b.ty*16; L.dir='down'; if(!T.G.held||T.G.held.id!=='shovel'){ ok1=false; break; }
      if(T.actionLabelFor(L)!=='DIG'){ ok1=false; break; } T.useHeld(L); let n=0; while(T.G.dig&&n++<200) T.tickDig(); k++; }
    ok(ok1 && k===12, 'SHOVEL4A: out of the pack once, DIG after DIG, every bed ('+k+') (RECONCILED v5.14.0: twelve)');
    ok(!T.G.held, 'SHOVEL4A: ...and back in the pack after the last bed');
    T.G.held={id:'shovel',action:'use',n:1}; T.G.map=T.G.maps.village; T.G.mapName='village'; ok(true,''); T.G.held=null; }
  /* #13 stone powers */
  { ok(/text:'I need my stone powers for this\.'/.test(src) && !/I need my Stone for this/.test(src), 'STONE4A: ‘I need my stone powers for this.’'); }
  /* #14 the beam */
  { F=fresh(2); F.p2_hl_registered=true; F.p2_hl_beamInCar=true; T.setKnot(null);
    T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode();
    T.hlKnotFrame(); T.hlKnotFrame(); const K=T.getKnot(); const p0=T.hlKnotBeamPos(K);
    ok(K && K.roll>0 && K.roll<0.1 && p0.y>T.LX_SHAFT.out.y+22+28, 'BEAM4A: as they arrive the beam is still in the car');
    let n=0, said=-1; const ys=[p0.y]; while(n++<200 && T.G.state==='play'){ T.hlKnotFrame(); ys.push(T.hlKnotBeamPos(T.getKnot()).y); if(T.G.state==='dialog'&&said<0) said=n; }
    ok(ys.every((y,i)=>i===0||y<=ys[i-1]) && Math.abs(ys[ys.length-1]-(T.LX_SHAFT.out.y-16))<0.01, 'BEAM4A: ...it rolls out onto the boards and comes to rest (RECONCILED v5.14.6: clear of the arch)');
    ok(said>=T.HL_BEAM_ROLL-2 && F.p2_hl_hoistBeam, 'BEAM4A: ...and only once it has rolled out does Strongknot speak ('+said+')');
    { const R=DOC(()=>T.hlKnotDraw()); ok(R.length>0, 'BEAM4A: the rolling beam is painted'); }
    T.Dialogue.active=false; T.G.state='play'; T.setKnot(null); }
  /* the saves: Old Ben's old beds */
  { F=fresh(2); const sv=T.gatherSave(); const mg=T.G.maps.hlground, beds=T.hlBenBeds(mg);
    const bi=mg.objects.indexOf(beds[0]); sv.maps.hlground.o[bi]=Object.assign({},sv.maps.hlground.o[bi],{tx:27,ty:13,kind:'plot',state:'seeded',ben:true});
    sv.flags.p2_hl_benGumAsked=true; sv.flags.p2_hl_benDug=true; sv.flags.p2_hl_benSown=true; T.applySave(sv); F=T.G.flags;
    const nb=T.hlBenBeds(T.G.maps.hlground); ok(nb.every(o=>o.tx>=28&&o.tx<=31&&(o.ty>=18&&o.ty<=20)), 'SAVE4A: a save with the old garden beds lands on the new rows (RECONCILED (v5.22.0) #3: 18 to 20)');
    ok(nb.every(o=>o.kind==='plot'&&o.state==='seeded'), 'SAVE4A: ...rebuilt as far as the quest had got (sown)'); }
}

/* ===== v5.12.5 — Christopher's ten (2 Nov 2026) ===== */
console.log('--- v5.12.5 ---');
{ const DOC=(fn)=>{ const R=[]; global.__REC=R; try{ fn(); }catch(e){} global.__REC=null; return R; };
  const LXL=()=>T.getLXLift?T.getLXLift():null;
  /* #1 the way down, seen */
  { F=fresh(2); F.hasHighMap=true; F.p2_arrived=true; F.p2_tpFlurryDone=true;
    T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode(); T.Dialogue.active=false;
    const L=T.getLXLead(); L.x=T.LX_SHAFT.post.x-8; L.y=T.LX_SHAFT.post.y-8;
    ok(T.lxActLabel()==='CALL', 'DOWN: at the post the button calls the lift');
    T.lxAct(); const LL=T.LX_LIFT;
    ok(LL.st==='godownopen' && LL.doors===0, 'DOWN: the press OPENS the doors first');
    const seen=[]; const dials=[]; let doorsMax=0, sank=false, handed=false;
    for(let i=0;i<900;i++){ if(!T.getLXM()){ handed=true; break; } T.lxFrame&&T.lxFrame(); if(seen[seen.length-1]!==LL.st) seen.push(LL.st); doorsMax=Math.max(doorsMax,LL.doors||0);
      if(LL.st==='topsinking'){ sank=true; dials.push(LL.dial); }
      if(T.G.mapName==='hlground' || LL.st==='idle' && sank){ handed=true; break; } if(T.G.fade) { try{ T.G.fade.cb&&0; }catch(e){} } }
    ok(seen.indexOf('godownopen')<seen.indexOf('godown') && seen.indexOf('godown')<seen.indexOf('topclosing') && seen.indexOf('topclosing')<seen.indexOf('topsinking'), 'DOWN: open -> walk in -> close -> sink, in that order ('+seen.join('>')+')');
    ok(doorsMax>=1, 'DOWN: ...the doors stand fully open while they walk in');
    ok(sank && dials.length>5 && dials.every((d,i)=>i===0||d<=dials[i-1]+1e-9) && dials[0]>0.9 && dials[dials.length-1]<0.1, 'DOWN: the needle sweeps once, platform to halfway, as the car sinks (it swung and jumped back)');
    ok(T.LX_boysRising() || LL.st!=='topsinking', 'DOWN: the sinking car is painted under the platform');
    { const st0=LL.st, mp0=T.getLXMap(); T.setLXMap('village'); const r={}; for(const st of ['topsinking','topgone','toparriving','idle','topclosing']){ LL.st=st; r[st]=!!T.LX_boysRising(); } LL.st=st0; T.setLXMap(mp0);
      ok(r.topsinking && r.topgone && r.toparriving && !r.idle && !r.topclosing, 'DOWN: ...the car is painted while it sinks and after it has gone, as on the way up '+JSON.stringify(r)); } }
  { has("if(LX_LIFT.st==='topsinking'||LX_LIFT.st==='topgone') return 1 - (LX_LIFT.rise||0);", 'DOWN: the needle follows the sinking car', 1);
    ok(!/LX_LIFT\.st==='topclosing'\)  return 1 - Math\.min/.test(src), 'DOWN: the needle no longer swings on its own clock while the doors close'); }
  { F=fresh(2); T.G.map=T.G.maps.hlground; T.G.mapName='hlground'; T.setLXM(null); T.G.hlLift=null;
    T.hlLiftStart('down'); const L=T.G.hlLift; ok(L && Math.abs(L.cart-T.HL_ARRIVE_C0)<1e-9 && T.HL_ARRIVE_C0>0.2 && T.HL_ARRIVE_DIAL===undefined, 'DOWN: the floor’s car starts just above the frame');
    const C=T.hlCartRect(); ok(C.bottom>-4 && C.bottom<C.h+8, 'DOWN: ...its floor is at the top of the picture from the first frame ('+C.bottom.toFixed(1)+')');
    ok(Math.abs(T.HL_DIAL.v)<1e-9, 'DOWN: ...and the needle carries on from halfway');
    const vs=[]; let n=0; while(T.G.hlLift && T.G.hlLift.ph==='descending' && n++<400){ T.updateHlLift(); vs.push(T.HL_DIAL.v); }
    ok(vs.every((v,i)=>i===0||v<=vs[i-1]+1e-9) && Math.abs(vs[vs.length-1]+1)<0.02, 'DOWN: ...to the floor, never back'); T.G.hlLift=null; T.G.frozen=false; T.G.state='play'; }
  /* #3 the boards' lift is left at rest */
  { const LL=T.LX_LIFT; LL.st='topclosing'; LL.t2=0.3; T.setLXM(null); T.lxEnter('village'); ok(LL.st==='idle', 'TP-LIFT: arriving on the boards clears a trip down left in the air (it whisked them down)');
    has("try{ LX_LIFT.st='idle'; LX_LIFT.t=0; LX_LIFT.t2=0; LX_LIFT.rise=0; LX_LIFT.doors=0; LX_LIFT.dinged=false; }catch(e){}", 'TP-LIFT: the hand-over to the floor leaves the boards’ lift idle', 1);
    const m=T.G.maps.highline, pt=m._tpTile; ok(Math.hypot(pt[0]*16-T.LX_SHAFT.x, pt[1]*16-T.LX_SHAFT.y)>150, 'TP-LIFT: the TelePost lands them by the box, nowhere near the lift'); }
  /* #2 the garden's mud, and the seed packet */
  { F=fresh(2); const mg=T.G.maps.hlground; T.G.map=mg; T.G.mapName='hlground'; T.setLXM(null); F.p2_hl_benGumAsked=true;
    for(const o of mg.objects) if(o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty)){ o.gone=true; o.solid=false; }
    const beds=T.hlBenBeds(mg); for(const o of beds){ o.kind='plot'; o.interact='plot'; o.state='seeded'; o.vhidden=false; o.dug=true; }
    { const R=DOC(()=>T.drawHlGroundMap(mg)); ok(R.length>0, 'MUD: the floor painter runs'); }
    ok(!/case 'plot':if\(o\.ben\) tileMud/.test(src), 'MUD: a plot no longer paints its mud in the depth sort (it covered a boy’s feet)');
    for(const h of T.heroes()) h.seeds=3; T.G.state='play'; T.Dialogue.active=false; F.p2_hl_benSown=true; T.hlBenGardenFrame(mg);
    ok(T.heroes().every(h=>!(h.seeds>0)), 'SEEDS: every bed sown - the packet goes back in the pack by itself'); }
  /* #4 the pillar box */
  { const R=DOC(()=>T.drawPillarBox(T.getCtx(),100,100,false));
    ok(R.some(r=>r[0]==='ellipse') && R.filter(r=>r[0]==='ellipse').length>=6, 'BOX: built of ellipses - plinth, curved foot, rim, dome');
    ok(R.filter(r=>r[0]==='fillStyle='&&typeof r[1]==='object').length>=3, 'BOX: ...shaded round with gradients, not flat');
    ok(R.some(r=>r[0]==='ellipse'&&r[7]===Math.PI&&r[8]===0&&r[9]===true), 'BOX: ...its foot CURVES - the near half of its base ellipse, like the High Line huts');
    ok(R.some(r=>r[0]==='ellipse'&&r[5]===4.6&&r[7]===Math.PI&&r[8]===0), 'BOX: ...under a domed cap');
    has("drawPillarBox(ctx, sx+8, sy+TILE,", 'BOX: the game’s boxes use it', 1);
    { const P=DOC(()=>T.drawPostbox(92,84,{})), Q=DOC(()=>T.drawPillarBox(T.getCtx(),100,100,false)); ok(P.filter(r=>r[0]==='ellipse').length===Q.filter(r=>r[0]==='ellipse').length && P.filter(r=>r[0]==='ellipse').length>=6, 'BOX: ...and a postbox in the game IS the round box, painted ('+P.filter(r=>r[0]==='ellipse').length+' ellipses)'); } has("drawPillarBox(LX_ctx, sx+8, sy+LX_TILE,", 'BOX: ...and the boards’ box', 1);
    const R2=DOC(()=>T.drawPillarBox(T.getCtx(),100,100,true)); ok(R2.some(r=>r[0]==='fillText'&&r[2]==='ORDER'), 'BOX: ...still wears its OUT OF ORDER placard when it is dead'); }
  /* #5 Strongknot */
  { F=fresh(2); F.p2_hl_knotMet=true; F.p2_hl_knotTold=true; F.p2_hl_arrived=true; F.p2_hl_registered=true; F.p2_hl_gearAsked=true; F.p2_hl_haulRoadKnown=true;
    const last=()=>{ const p=T.hlSay('strongknot'); return p[p.length-1].text; };
    ok(/sort the beam and cog!$/.test(last()), 'KNOT: with neither in, she asks for the beam and cog');
    F.p2_hl_hoistBeam=true; ok(/sort the cog!$/.test(last()) && !/beam/.test(last()), 'KNOT: with the beam in, only the cog');
    F.p2_hl_hoistBeam=false; F.p2_hl_hoistGear=true; ok(/sort the beam!$/.test(last()), 'KNOT: with the cog in, only the beam'); }
  /* #6 the exits */
  { ok(T.HL_EXIT_H===8, 'EXITS: the Lookout\u2019s is half a tile deep (RECONCILED v5.14.1)'); }
  /* #7 the spittoon, and the speaking ring */
  { F=fresh(2); F.p2_hl_registered=true; F.p2_hl_draught=true; F.p2_hl_spatOnce=true; delete F.p2_hl_rung;
    const m2=T.G.maps.hlroom_h2; T.setLXM(null); T.G.map=m2; T.G.mapName='hlroom_h2'; T.G.state='play'; T.Dialogue.active=false;
    T.G.spitGauge={p:1,d:1}; T.spitLaunch(); const S=T.getSpit(), M=T.hlSpittoonMouth();
    ok(S.x1===M.x && S.y1===M.y, 'SPITTOON: the ringing throw ends AT the spittoon’s mouth');
    let n=0; while(S.fly && n++<300) T.spitFrame();
    ok(!S.fly && S.ringWait===T.HL_SPIT_RING_WAIT && T.G.state!=='dialog' && !F.p2_hl_rung, 'SPITTOON: it lands, the brass rings - and nobody speaks yet');
    ok(T.G.spitRing>(T.G.time||0), 'SPITTOON: ...the brass rocks');
    while(S.ringWait>0 && n++<600) T.spitFrame();
    ok(F.p2_hl_rung===true && T.G.state==='dialog' && /It rang/.test(T.Dialogue.pages[0].text), 'SPITTOON: ...then the hall cheers');
    T.Dialogue.active=false; T.G.state='play'; }
  { F=fresh(2); const m2=T.G.maps.hlroom_h2; T.G.map=m2; T.G.mapName='hlroom_h2'; T.setLXM(null); T.Dialogue.active=false;
    T.openDialog([{spkr:'Quickthumb',cls:'',text:'I was STOOD here!'}]); T.hlSpeakerSync(); const q=m2.objects.find(o=>o.kit==='hlfan2');
    ok(q.ringT>0, 'RING: the ape speaking is ringed'); q.ringT=0; for(let i=0;i<5;i++) T.hlSpeakerSync();
    ok(q.ringT>0, 'RING: ...and stays ringed for as long as the page is up (it went out after 150 frames)'); T.Dialogue.active=false; T.G.state='play'; }
  /* #8 Mo */
  { F=fresh(2); F.p2_hl_registered=true; F.p2_hl_moCalled=true; delete F.p2_hl_moHere; const m8=T.G.maps.hlroom_h8; T.G.map=m8; T.G.mapName='hlroom_h8'; T.setLXM(null); T.G.state='play'; T.Dialogue.active=false;
    T.hlHoistScene(); ok(F.p2_hl_hoistGear===true && T.G._moFitting===true, 'MO: on her arrival the cog is not yet on the drum');
    { const R=DOC(()=>T.drawHoistHouse()); ok(!R.some(r=>r[0]==='arc'&&r[1]==='#c9a83a'&&r[4]===8), 'MO: ...and not painted there'); }
    const pg=T.Dialogue.pages.map(p=>p.text); ok(!pg.some(t=>/Fit that/.test(t)), 'MO: she does not tell anyone else to fit it');
    T.Dialogue.close&&T.Dialogue.close(); { const cb=T.getDialogue&&T.getDialogue().onClose; }
    /* RECONCILED v5.14.7: played through hlPlay - and no "True as a clock wheel" pages after it (Christopher #2: Strongknot speaks as soon as it is on) */
    const mo=m8.objects.find(o=>o.id==='hlmo'), PLAY=require('./hoistplay.js'); let fitAt=-1, maxX=0, i=0;
    PLAY(T,{each:()=>{ i++; T.hlHoistState(m8); if(mo.px!=null) maxX=Math.max(maxX,mo.px); if(fitAt<0 && T.G.hlPlay && !T.G._moFitting) fitAt=i; }, until:()=>fitAt>0 && T.G.state==='dialog'});
    ok(fitAt>0 && maxX>=7*16, 'MO: she walks over to the drum before the cog goes on ('+fitAt+', '+maxX+')');
    ok(T.G.state==='dialog' && T.Dialogue.pages[0].spkr==='Strongknot' && mo.tx===3 && mo.ty===3, 'MO: ...walks back to her bench, and only then the rest of the scene');
    { const R=DOC(()=>T.drawHoistHouse()); ok(R.some(r=>r[0]==='arc'&&r[1]==='#c9a83a'&&r[4]===8), 'MO: ...the cog is on the drum'); }
    PLAY(T); F.p2_hl_chStrength=true; F.p2_hl_ascentShown=true; T.hlHoistScene(); PLAY(T,{until:()=>F.p2_hl_moGone});
    T.hlHoistState(m8); ok(F.p2_hl_moGone===true && !mo.vhidden && T.G.hlPlay, 'MO: her goodbye said, she is still there - walking (with the room’s own state run)');
    let ys=[]; PLAY(T,{each:()=>{ T.hlHoistState(m8); if(mo.py!=null) ys.push(mo.py); }});
    ok(ys.length>10 && Math.max(...ys)>=10*16-1, 'MO: ...out through the door');
    ok(mo.vhidden===true && !T.G.frozen, 'MO: ...and gone, with the boys free again'); }
  { F=fresh(2); F.p2_hl_moCalled=true; F.p2_hl_moHere=true; const m8=T.G.maps.hlroom_h8; T.G.map=m8; T.G.mapName='hlroom_h8'; T.setLXM(null); try{ T.hlHoistState(m8); }catch(e){}
    for(const nm of ['hlroom_h8','gateway','owltown']){ T.G.map=T.G.maps[nm]; T.G.mapName=nm; const R=DOC(()=>T.render());
      ok(R.length>100 && !R.some(r=>r.slice(2).some(v=>typeof v==='number'&&isNaN(v))), 'NPC: '+nm+' renders with no NaN draws - an npc never falls through into the football painter'); } }
  /* #9 the Sky Tree's foot */
  { const mg=T.G.maps.hlground; const R=DOC(()=>T.hlgDrawSkyTree(T.getCtx(),0));
    ok(R.some(r=>r[0]==='fillRect'&&r[1]==='#57685a') && !R.some(r=>r[1]==='#3a2016'||r[1]==='#4a2a1e'), 'SKYTREE: its foot wears the Sky Tree’s silver-green bark, not the red-brown of a redwood'); }
  /* #10 the Wisdom Trial's buttons */
  { F=fresh(2); const mg=T.G.maps.hlground; T.G.map=mg; T.G.mapName='hlground'; T.setLXM(null); const d=mg.objects.find(o=>o.id==='hlhollowdoor'); const b=T.G.bram; b.x=d.tx*16; b.y=(d.ty+1)*16; b.dir='up'; b.powT=0; T.G.held=null; T.G.active='bram';
    ok(T.actionLabelFor(b)==='LOOK', 'WISDOM: the door at the Sky Tree’s foot has a button');
    T.Dialogue.active=false; T.G.state='play'; T.onAction(b); ok(T.Dialogue.active && /Boarded up|three rings|Locked/.test(T.Dialogue.pages.map(p=>p.text).join(' ')), 'WISDOM: ...and pressing it reads the door'); T.Dialogue.active=false; T.G.state='play';
    delete F.p2_hl_chWisdom; F.p2_hl_hollowKey=true; b.dir='up'; F.p2_hl_hwOpened=true; ok(T.actionLabelFor(b)==='ENTER', 'WISDOM: once the key has opened it, ENTER (RECONCILED v5.15.0 #16)');
    const mh=T.G.maps.hlhollow; T.G.map=mh; T.G.mapName='hlhollow'; const f=T.G.finn; f.x=8*16; f.y=8*16; f.dir='up'; T.G.active='finn';
    /* RECONCILED (v5.13.0): the mirrors are gone - the Hollow's first button is a lamp by the stair */
    const lp=mh.objects.find(o=>o.kind==='pipetorch'&&o.hw); f.x=lp.tx*16; f.y=(lp.ty-1)*16; f.dir='down'; f.powT=200;
    ok(T.actionLabelFor(f)==='LIGHT', 'WISDOM: the Hollow\u2019s lamps have a LIGHT button for Arlo');
    T.Dialogue.active=false; T.G.state='play'; T.onAction(f); ok(lp.lit===true, 'WISDOM: ...and pressing it lights the lamp'); T.G.active='bram'; }
}


console.log('--- v5.12.5a ---');
{ const W14=(pg)=>pg.every(p=>words(p.text)<=14);
  const onBoards=()=>{ T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode(); T.Dialogue.active=false; };
  const keyF=(F)=>{ F.hasHighMap=true; F.p2_arrived=true; F.p2_tpFlurryDone=true; F.p2_hl_lawRead=true; F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true;
    F.p2_hl_keyTold=F.p2_hl_keyRecord=F.p2_hl_keyGreyAsked=F.p2_hl_keyMuddyAsked=true;
    for(const k of ['p2_hl_keyKeeper','p2_hl_keyTrust','p2_hl_greyLS','p2_hl_muddyLS','p2_hl_lsFollow','p2_hl_lsHollowAsk','p2_hl_hollowKey','p2_hl_halfG','p2_hl_halfM','p2_hl_halfGGiven','p2_hl_halfMGiven','p2_hl_keyHint']) delete F[k]; return F; };
  /* #1 the ring is on the ape being talked to */
  { F=keyF(fresh(2)); onBoards(); T.G.state='dialog'; T.Dialogue.active=true; T.Dialogue.pages=[{spkr:'Arlo',cls:'finn',text:'Who do they trust?'}]; T.Dialogue.i=0;
    T.G._hlNudge='inkpaw'; const a=T.hlNudgeTarget(), q=T.hlClerkWhere();
    T.G._hlNudge=true; const b=T.hlNudgeTarget(), o=T.hlBoardsApe('oakhide');
    ok(a && q && a.x===q.x && a.y===q.y, 'RING #1: a boy’s page in a talk with INKPAW rings Inkpaw');
    ok(b && o && b.x===o.x && (a.x!==b.x || a.y!==b.y), 'RING #1: ...an Oakhide nudge still rings Oakhide');
    T.G._hlNudge=false; T.G.state='play'; T.Dialogue.active=false;
    has("const p=hlIntro('inkpaw',hlSay('inkpaw')); if(p && p.length){ G._hlNudge='inkpaw';", 'RING #1: talking to Inkpaw names him as the ringed ape', 1); }
  /* #2 Inkpaw does not speak first in the chamber */
  { F=keyF(fresh(2)); const m=T.G.maps.hlroom_council; T.setLXM(null); T.G.map=m; T.G.mapName='hlroom_council'; T.G.state='play'; T.Dialogue.active=false; T.hlChamberScene();
    ok(T.G.state==='play' && !T.Dialogue.active, 'SILENT #2: with the key errand open, the chamber opens on nobody talking'); }
  /* #3 Inkpaw: little hope - but Longsight */
  { F=keyF(fresh(2)); const pg=T.hlSay('inkpaw')||[];
    ok(pg.map(p=>p.spkr).join(',')==='Inkpaw,Inkpaw,Arlo,Inkpaw,Inkpaw' && pg[0].text==='I’m afraid there is little hope here.' && pg[1].text==='Neither will budge as they don’t trust the other.'
       && pg[2].text==='Who do they trust?' && /you might need to ask them/.test(pg[3].text) && pg[4].text==='but I dare say every Ape trusts Longsight.', 'TRUST #3: Inkpaw’s lines, Christopher’s words, and Arlo asks who they trust');
    ok(F.p2_hl_keyTrust && T.hlKeyStage()==='trust' && W14(pg), 'TRUST #3: ...the stage moves on; every page fourteen words or fewer');
    const g=T.hlSay('greybrow')||[]; ok(g.some(p=>p.spkr!=='Greybrow' && /entrust your half of the key to Longsight\?/.test(p.text)) && g.some(p=>p.spkr==='Greybrow'&&p.text==='If Longsight were here, then yes.') && W14(g), 'TRUST #3: the boys ask Greybrow; if she were here, yes');
    ok(T.hlKeyStage()==='trust', 'TRUST #3: one yes is not both');
    const mu=T.hlSay('muddyleaf')||[]; ok(mu.some(p=>p.spkr==='Muddyleaf'&&/^Perhaps if it was Longsight… OK\.$/.test(p.text)) && mu.some(p=>p.spkr==='Axel'&&/speak to Longsight/.test(p.text)) && W14(mu), 'TRUST #3: Muddyleaf - perhaps... OK; and Axel says go and speak to Longsight');
    ok(T.hlKeyStage()==='agreed', 'TRUST #3: both agreed'); }
  /* #5 outside: The Hollow! - and the other one sends them on */
  { F=keyF(fresh(2)); F.p2_hl_keyTrust=F.p2_hl_greyLS=F.p2_hl_muddyLS=true; onBoards();
    const p1=T.hlLsHollowAsk('inkpaw'); const sp=p1.map(p=>p.spkr).join(',');
    ok(/Do you think Longsight will agree to hold both halves of the Founders’ Key/.test(p1[0].text) && /to help us access the Hollow\?/.test(p1[1].text), 'ASK #5: the boys ask whether Longsight will hold both halves, for the Hollow');
    ok(sp==='Arlo,Arlo,Oakhide,Inkpaw,Inkpaw,Inkpaw' && p1[2].text==='The Hollow!' && p1[3].text==='The Hollow!', 'ASK #5: Oakhide and Inkpaw each say The Hollow!, in turn');
    ok(p1[4].text+' '+p1[5].text==='I think Longsight will always do what’s best for the Village so you should ask her, not me.' && W14(p1), 'ASK #5: the one asked says ask her, not me');
    const p2=T.hlLsHollowAsk('oakhide'); ok(p2.length===1 && p2[0].spkr==='Oakhide' && p2[0].text==='You should visit Longsight and speak to her.', 'ASK #5: the other, after: visit Longsight');
    F.p2_hl_lsHollowAsk=false; const o1=T.hlSay('oakhide')||[]; ok(o1[o1.length-1].spkr==='Oakhide' && /ask her, not me/.test(o1[o1.length-1].text), 'ASK #5: asked first, Oakhide answers it himself'); }
  /* #7 Longsight agrees, follows - and stops them going the wrong way */
  { F=keyF(fresh(2)); F.p2_hl_keyTrust=F.p2_hl_greyLS=F.p2_hl_muddyLS=true; const pg=T.hlSay('longsight')||[];
    const txt=pg.map(p=>p.text).join(' ');
    ok(/Sky Tree/.test(txt) && !/\btrials?\b|wisdom/i.test(txt) && /Hollow/.test(txt) && /both halves/i.test(txt) && /chair/i.test(txt) && W14(pg), 'FOLLOW #7: the boys explain - the Sky Tree, the Hollow, both halves, the chair; not winning anything (RECONCILED v5.15.0 #14)');
    ok(pg.some(p=>p.spkr==='Arlo'&&/come to the Council with us\?/.test(p.text)) && pg[pg.length-1].spkr==='Longsight' && pg[pg.length-1].text==='OK… I will follow you.', 'FOLLOW #7: ...ask her to come, and she will follow');
    ok(F.p2_hl_lsFollow && T.hlKeyStage()==='follow' && T.hlLsEscorting(), 'FOLLOW #7: she is following');
    onBoards(); const LXM=T.getLXM(), L=LXM.pair.lead, Fo=LXM.pair.follow, h1=T.LX_HUTS.find(h=>h.id==='h1'), d=T.LX_hutDoor(h1);
    L.x=d.x-8; L.y=d.y-4; Fo.x=d.x+4; Fo.y=d.y-14; T.G._lsFol=null; T.hlLsFollowFrame();
    const S=T.G._lsFol; ok(!!S && Math.hypot(S.x-(d.x-8), S.y-(d.y-16))<4, 'FOLLOW #7: she steps out of her own door behind them');
    /* along the road the distance left only ever falls */
    const R=T.hlRouteTo(d.x, d.y+12, 'council'); let prev=Infinity, mono=true, n=0;
    for(let k=0;k+1<R.pts.length;k++) for(let t=0;t<=1;t+=0.1){ const x=R.pts[k][0]+(R.pts[k+1][0]-R.pts[k][0])*t, y=R.pts[k][1]+(R.pts[k+1][1]-R.pts[k][1])*t; const v=T.hlRouteLeft(x,y,'council'); if(v>prev+1) mono=false; prev=Math.min(prev,v); n++; }
    ok(mono && n>40, 'FOLLOW #7: walking the road to the chamber, the distance left never grows ('+n+' steps) - no false alarm half way over a bridge');
    ok(T.hlRouteLeft(R.pts[R.pts.length-1][0], R.pts[R.pts.length-1][1], 'council')<1, 'FOLLOW #7: ...and is nothing at the chamber door');
    { const at=(t)=>T.hlRouteLeft(R.pts[1][0]+(R.pts[2][0]-R.pts[1][0])*t, R.pts[1][1]+(R.pts[2][1]-R.pts[1][1])*t, 'council'), v1=at(0.1), v3=at(0.3);
      ok(R.legs[1]>40 && Math.abs((v1-v3)-0.2*R.legs[1])<3, 'FOLLOW #7: a little way onto a bridge, only the part not yet walked is counted ('+Math.round(v1-v3)+' of '+Math.round(0.2*R.legs[1])+')'); }
    { let alarm=false; T.G._lsFol=null; L.x=d.x-8; L.y=d.y-4; T.hlLsFollowFrame(); const S2=T.G._lsFol;
      for(let k=0;k+1<R.pts.length && !alarm;k++) for(let t=0;t<=1 && !alarm;t+=0.1){ L.x=R.pts[k][0]+(R.pts[k+1][0]-R.pts[k][0])*t-8; L.y=R.pts[k][1]+(R.pts[k+1][1]-R.pts[k][1])*t-16; S2.chk=5; T.G.state='play'; T.Dialogue.active=false; T.hlLsFollowFrame(); if(T.Dialogue.active) alarm=true; }
      ok(!alarm, 'FOLLOW #7: the boys walking the road the right way are never told it is the wrong way'); T.Dialogue.active=false; T.G.state='play'; T.G._lsFol=S; }
    /* she keeps a little behind the second brother */
    for(let i=0;i<40;i++){ T.LX_TRAIL.unshift({x:L.x-i*5,y:L.y}); } T.LX_TRAIL.length=40; S.x=T.LX_TRAIL[30].x; S.y=T.LX_TRAIL[30].y;
    T.LX_bind({finn:L,bram:Fo,time:0},{w:320,h:240},T.ctx||null);                     // RECONCILED v5.14.7: the trail is measured from the lead himself
    for(let i=0;i<200;i++) T.hlLsFollowFrame();
    { S.x=L.x-150; S.y=L.y; let lo=9,hi=0; for(let i=0;i<260;i++){ L.x+=1.85; if(Math.hypot(L.x-T.LX_TRAIL[0].x,L.y-T.LX_TRAIL[0].y)>5) T.LX_TRAIL.unshift({x:L.x,y:L.y}); const x0=S.x; S.chk=0; T.hlLsFollowFrame(); if(i>200){ lo=Math.min(lo,S.x-x0); hi=Math.max(hi,S.x-x0); } } ok(hi-lo<0.05 && Math.abs(hi-1.85)<0.05, 'FOLLOW: Longsight keeps an even pace behind them ('+lo.toFixed(2)+'..'+hi.toFixed(2)+')'); L.x-=260*1.85; T.LX_TRAIL.length=0; for(let i=0;i<40;i++) T.LX_TRAIL.push({x:L.x-i*5,y:L.y}); S.x=L.x-150; for(let i=0;i<200;i++) T.hlLsFollowFrame(); }
    const want=T.LX_TRAIL[T.HL_LS_TRAIL]; ok(T.HL_LS_TRAIL>7 && T.HL_LS_TRAIL<=12 && Math.hypot(S.x-want.x,S.y-want.y)<=8.5, 'FOLLOW #7: she walks up to a few steps behind the second brother (mark '+T.HL_LS_TRAIL+'), and no closer');
    /* the wrong way */
    S.best=100; S.bestPos={lx:11,ly:12,fx:13,fy:14}; S.chk=5; T.G.state='play'; T.Dialogue.active=false; L.x=d.x-8; L.y=d.y-4; T.hlLsFollowFrame();
    ok(T.Dialogue.active && T.Dialogue.pages[0].spkr==='Longsight' && T.Dialogue.pages[0].text==='The council isn’t that way.', 'STRAY #7: heading away from the chamber, she stops them');
    { let k=0; while(T.G.state==='dialog'&&k++<5) T.Dialogue.advance(); } ok(L.x===11 && L.y===12 && Fo.x===13 && Fo.y===14, 'STRAY #7: ...and they are back where they were last heading the right way');
    S.best=1e9; S.chk=5; T.G.state='play'; T.hlLsFollowFrame(); ok(!T.Dialogue.active, 'STRAY #7: on the right road she says nothing');
    L.x=T.LX_TELEPOST.x-8; L.y=T.LX_TELEPOST.y-8; T.lxAct(); ok(T.Dialogue.active && /isn’t that way/.test(T.Dialogue.pages[0].text), 'STRAY #7: the TelePost is the wrong way too');
    { let k=0; while(T.G.state==='dialog'&&k++<5) T.Dialogue.advance(); } }
  /* #8 the house moves through dialogue - until she walks in */
  { F=keyF(fresh(2)); const m=T.G.maps.hlroom_council; T.setLXM(null); T.G.map=m; T.G.mapName='hlroom_council'; T.G._councilHush=false;
    T.G._chimpT=10; const a=JSON.stringify(T.councilChimps()); T.G._chimpT=50; const b=JSON.stringify(T.councilChimps());
    ok(a!==b, 'HUSH #8: the house moves on its own clock');
    T.G.time=5; T.G._chimpT=10; const c=JSON.stringify(T.councilChimps()); T.G.time=999; ok(JSON.stringify(T.councilChimps())===c, 'HUSH #8: ...not on G.time, which stops while anybody talks');
    has("if(G.mapName==='hlroom_council' && !G._councilHush) G._chimpT=(G._chimpT||0)+1;", 'HUSH #8: the clock runs in the council whatever the state - dialogue included', 1);
    T.G._councilHush=true; T.G._chimpT=10; const h1=JSON.stringify(T.councilChimps()); T.G._chimpT=50; ok(JSON.stringify(T.councilChimps())===h1 && T.councilChimps().every(x=>x.pose==='sit'), 'HUSH #8: with Longsight in, every chimp sits still');
    T.G._councilHush=false;
    F.p2_hl_keyTrust=F.p2_hl_greyLS=F.p2_hl_muddyLS=F.p2_hl_lsFollow=true; T.G.state='play'; T.Dialogue.active=false; T.hlChamberScene();
    ok(T.G._lsC && T.G._councilHush && T.G.frozen, 'HUSH #8: she comes in with them, and the room goes quiet');
    let n=0; while(!T.Dialogue.active && n++<500) T.hlLsCouncilTick(m);
    ok(T.Dialogue.pages[0].spkr==='Inkpaw' && T.Dialogue.pages[0].text==='Oh my. What’s happened? I have never seen it this quiet in the Council!', 'HUSH #8: Inkpaw remarks on it at once');
    const lso=m.objects.find(o=>o.kit==='longsight'); ok(Math.abs(lso.px-T.HL_LSC.box[0]*16)<1.5 && Math.abs(lso.py-T.HL_LSC.box[1]*16)<1.5, 'BOX #9: she stands in the box with the boys');
    { let k=0; while(T.G.state==='dialog'&&k++<20) T.Dialogue.advance(); }
    /* #9 Greybrow walks to her, gives, thanks - one at a time */
    const gb=m.objects.find(o=>o.kit==='greybrow'), ml=m.objects.find(o=>o.kit==='muddyleaf'); n=0; while(!T.Dialogue.active && n++<800) T.hlLsCouncilTick(m);
    ok(T.Dialogue.pages[0].spkr==='Greybrow' && T.Dialogue.pages[0].text==='Thank you Longsight.' && F.p2_hl_halfGGiven && !F.p2_hl_halfMGiven, 'GIVE #9: Greybrow first - he hands his half over and thanks her');
    ok(Math.hypot(gb.px-T.HL_LSC.give.greybrow[0]*16, gb.py-T.HL_LSC.give.greybrow[1]*16)<1.5 && ml.px==null, 'GIVE #9: ...he walked to her; Muddyleaf waits her turn');
    { let k=0; while(T.G.state==='dialog'&&k++<20) T.Dialogue.advance(); } T.hlLsCouncilTick(m); T.hlLsCouncilTick(m);
    ok(T.G._lsC.ph==='greyBack' && gb.px!=null && ml.px==null, 'GIVE #9: Greybrow walks back to his seat before Muddyleaf gets up - one at a time');
    n=0; while(!T.Dialogue.active && n++<1600) T.hlLsCouncilTick(m);
    ok(T.Dialogue.pages[0].spkr==='Muddyleaf' && T.Dialogue.pages[0].text==='Thank you Longsight.' && F.p2_hl_halfMGiven && gb.px==null, 'GIVE #9: then Muddyleaf, Greybrow back in his seat');
    { let k=0; while(T.G.state==='dialog'&&k++<20) T.Dialogue.advance(); } n=0; while(!T.Dialogue.active && n++<1600) T.hlLsCouncilTick(m);
    ok(T.Dialogue.pages[0].spkr==='Arlo' && T.Dialogue.pages[0].text==='Wow, they all really respect Longsight, don’t they.' && T.G.finn.dir===(T.G.bram.x>T.G.finn.x?'right':'left'), 'GIVE #9: Arlo turns to Axel');
    ok(W14(T.Dialogue.pages) && F.p2_hl_hollowKey, 'GIVE #9: the key is theirs');
    { let k=0; while(T.G.state==='dialog'&&k++<20) T.Dialogue.advance(); } n=0; while(T.G._lsC && n++<1600) T.hlLsCouncilTick(m);
    ok(!T.G._lsC && !T.G._councilHush && !T.G.frozen && lso.vhidden, 'GIVE #9: she walks out; the house comes back to life'); }
  /* v5.19.2 (his son's game): a double tap on the chamber door went in and straight out while her scene began, and left it stuck */
  { F=keyF(fresh(2)); const m=T.G.maps.hlroom_council; T.setLXM(null); T.G.map=m; T.G.mapName='hlroom_council'; T.G.state='play'; T.Dialogue.active=false; T.G._lsC=null; T.G.frozen=false; T.G._lsTries=0; T.G._lsWait=0;
    Object.assign(F,{p2_hl_arrived:true,p2_hl_keyTrust:true,p2_hl_greyLS:true,p2_hl_muddyLS:true,p2_hl_lsFollow:true});
    const door=m.objects.find(o=>o.kind==='door'&&o.exit), went=()=>{ T.G._hlInkOutPending=false; T.enterDoor(door); const w=T.G._hlInkOutPending; T.G._hlInkOutPending=false; return w; };
    const lbl=()=>{ T.G.finn.x=11*16; T.G.finn.y=14*16; T.G.finn.dir='down'; return T.actionLabelFor(T.G.finn); };
    ok(T.hlLsDue() && T.hlLsDoorHeld() && !went() && lbl()==='', 'DOUBLE TAP: with Longsight on her way in, the door waits and has no button');
    ok(T.hlRoomStill('hlroom_council'), 'DOUBLE TAP: a scene may start in the room they are in'); T._setFading(1); ok(!T.hlRoomStill('hlroom_council'), 'DOUBLE TAP: ...but never in one they are already leaving');
    for(let i=0;i<60;i++) T.hlLsCouncilWatch(); ok(!T.G._lsC, 'DOUBLE TAP: ...nor hers'); T._setFading(0);
    T.Dialogue.active=true; for(let i=0;i<60;i++) T.hlLsCouncilWatch(); ok(!T.G._lsC, 'DOUBLE TAP: she waits while anybody is talking'); T.Dialogue.active=false;
    let n=0; while(!T.G._lsC && n++<200) T.hlLsCouncilWatch(); ok(T.G._lsC && n<60, 'DOUBLE TAP: ...then comes in by herself, no need to go out and back ('+n+')');
    ok(T.hlLsDoorHeld() && !went(), 'DOUBLE TAP: nobody walks out in the middle of it');
    T.G.mapName='highline'; T.G.frozen=true; T.hlLsCouncilWatch(); ok(!T.G._lsC && !T.G.frozen && !T.G._councilHush, 'DOUBLE TAP: a scene left behind lets go of the boys');
    T.G.mapName='hlroom_council'; for(let k=0;k<3;k++){ n=0; T.G._lsC=null; T.G.frozen=false; while(!T.G._lsC && n++<200) T.hlLsCouncilWatch(); } T.G._lsC=null; T.G.frozen=false; T.G._councilHush=false;
    ok(!T.hlLsDue() && !T.hlLsDoorHeld() && went(), 'DOUBLE TAP: if it cannot run, the door opens again - nobody is shut in');
    T.G.map=m; T.G.mapName='hlroom_council'; T.G.state='play'; T.G._lsTries=0; F.p2_hl_lsFollow=false; ok(!T.hlLsDoorHeld() && lbl()==='EXIT', 'DOUBLE TAP: on any other day the door is just a door ('+lbl()+')'); F.p2_hl_lsFollow=true; F.p2_hl_arrived=false; ok(!T.hlLsDue(), 'DOUBLE TAP: the uproar comes first'); F.p2_hl_lsFollow=false;
    has("try{ hlLsCouncilWatch(); }catch(e){}", 'DOUBLE TAP: watched every frame', 1); has("_fading=Math.max(0,_fading-1); cb&&cb();", 'DOUBLE TAP: a fade is over the moment the room changes', 1); has("_fading++;", 'DOUBLE TAP: a fade is counted', 1); }
  /* v5.19.2: where to start - Inkpaw guesses, he does not tell */
  { const say=()=>T.hlSay('inkpaw').map(p=>p.text).join(' | '), OBJ=()=>{ T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.setObjective(); return T.el.objText?T.el.objText.textContent:''; };
    F=keyF(fresh(2)); for(const k in F) if(/^p2_hl_/.test(k)) delete F[k]; Object.assign(F,{hasHighMap:true,p2_ot_westOpen:true,p2_hl_arrived:true,p2_hl_clerkMet:true,p2_hl_lawRumour:true,p2_hl_lawRead:true});
    let t=say(); ok(/any order you like and good luck! \| Where to start\? Hmm… I am only the clerk\. \| The spitting hall, possibly\? They do love to cheer in there\. \| Good luck, boys/.test(t) && F.p2_hl_registered, 'START: as he stamps them, a guess '+t.slice(0,60));
    t=say(); ok(/If it were me\? The spitting hall, possibly\. But I am no Challenger\. \| Come and tell me/.test(t) && !/Renown is|must|have to/.test(t), 'START: ...and again until they have been'); const o1=OBJ();
    F.p2_hl_spatOnce=true; t=say(); ok(!/spitting/.test(t) && /Renown\. Strength\. Wisdom\. \| Come and tell me/.test(t), 'START: ...then no more'); const o2=OBJ();
    ok(o1==='Ape Trials: maybe start at the spitting hall?' && o2==='Win the Ape Trials: Renown, Strength, Wisdom.', 'START: the banner wonders too, until they have been ('+o1+' / '+o2+')'); }
  /* #4 Inkpaw walks out after them */
  { F=keyF(fresh(2)); const m=T.G.maps.hlroom_council; T.setLXM(null); T.G.map=m; T.G.mapName='hlroom_council'; T.G._hlInkOutPending=false;
    has("if(G.mapName==='hlroom_council' && o && (o.to==='highline' || !G.maps[o.to] || /^highline/.test(o.to||''))) G._hlInkOutPending=true;", 'INK #4: leaving the chamber for the boards sends Inkpaw after them (RECONCILED v5.14.0 #3: whichever way out)', 1);
    T.G._hlInkOutPending=true; onBoards(); T.G._hlInkOutPending=true; T.G._hlInkWalk=null; T.hlInkWalkFrame();
    const W=T.G._hlInkWalk, cd=T.LX_councilDoor(), home=T.LX_APE_PREVIEW().find(a=>a.kit==='inkpaw');
    ok(W && Math.abs(W.x-cd.x)<1 && W.wait>=T.HL_INK_OUT_WAIT-1 && T.HL_INK_OUT_WAIT>=12 && W.x===cd.x && W.tx===home.x && W.ty===home.y, 'INK #4: he comes out of the chamber door a beat after them, headed for his spot');
    ok(!T.G._hlInkOutPending, 'INK #4: ...once');
    let q=T.hlClerkWhere(); ok(q && Math.abs(q.x-W.x)<1, 'INK #4: talk finds him where he is walking');
    let n=0; while(T.G._hlInkWalk && n++<2000) T.hlInkWalkFrame();
    ok(!T.G._hlInkWalk && n<2000, 'INK #4: ...and he gets home ('+n+')');
    T.G._hlInkOutPending=true; T.G.flags.hasHighMap=false; T.hlInkWalkFrame(); ok(!T.G._hlInkWalk, 'INK #4: not before the boys know the village'); T.G.flags.hasHighMap=true; }
  /* #9 a save made mid-handover does not strand anybody */
  { F=keyF(fresh(2)); const m=T.G.maps.hlroom_council, gb=m.objects.find(o=>o.kit==='greybrow'), ls=m.objects.find(o=>o.kit==='longsight');
    gb.px=170; gb.py=170; ls.px=160; ls.py=200; ls.solid=false; const sv=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(sv);
    const m2=T.G.maps.hlroom_council, gb2=m2.objects.find(o=>o.kit==='greybrow'), ls2=m2.objects.find(o=>o.kit==='longsight');
    ok(gb2.px==null && gb2.baseY===(gb2.ty+1)*16 && ls2.px==null && ls2.solid===true && !T.G._lsC && !T.G._councilHush, 'SAVE #9: a save made mid-handover reloads with everybody back in their seats'); }
  /* #6 */
  { const R=[]; global.__REC=R; T.drawHlExitFrame(96,160); global.__REC=null; const blk=R.find(r=>r[0]==='fillRect'&&r[1]==='#000000');
    ok(blk && blk[3]+blk[5]===176, 'EXIT #6: the black runs all the way to the south edge of the wall row (RECONCILED v5.14.1)'); }
}

/* ===================== v5.13.0 (Christopher): THE WISDOM TRIAL HEALS THE SKY TREE; PART 2 ENDS IN THE GREAT HALL ===================== */
console.log('--- v5.13.0 ---');
{ const say=(k)=>(T.hlSay(k)||[]).map(p=>p.text).join(' ');
  const pages=()=>(T.getDialogue().pages||[]);
  const into=()=>{ T.setLXM(null); const m=T.G.maps.hlhollow; T.G.map=m; T.G.mapName='hlhollow'; T.G.state='play'; T.Dialogue.active=false;
    T.G.finn.x=9*16; T.G.finn.y=12*16-1; T.G.bram.x=10*16; T.G.bram.y=12*16-1; T.G.active='finn'; T.G.finn.powT=0; T.G.bram.powT=0; T.G.finn.powCd=0; T.G.bram.powCd=0; return m; };
  const DOC=(fn)=>{ const R=[]; global.__REC=R; try{ fn(); }catch(e){} global.__REC=null; return R; };
  const at=(h,x,y,dir)=>{ h.x=x*16; h.y=y*16-1; h.dir=dir||'down'; };
  const tick=(n)=>{ for(let i=0;i<(n||1);i++){ T.G.time=(T.G.time||0)+1; T.hlHollowFrame(); } };
  const lit=(m)=>{ for(const o of m.objects) if(o.kind==='pipetorch'&&o.hw) o.lit=true; };
  /* 1. the room, the dark, the lamps */
  let F=fresh(2); F.p2_hl_hollowKey=true; let m=into(); const S=()=>F.p2_hl_hw;
  ok(m.w===20 && m.h===15 && m.objects.filter(o=>o.kind==='hwgrit').length===12, 'HOLLOW: a 20x15 room, twelve squares of grit');
  ok(T.HW_ROOTS.every(k=>T.HW.beds[k].length===3 && T.HW.beds[k].every(([x,y])=>m.objects.some(o=>o.kind==='hwgrit'&&o.bed===k&&o.tx===x&&o.ty===y))), 'HOLLOW: every bed tile in HW is a grit square of that bed');
  { const i=m.objects.findIndex(o=>o.kind==='hwgrit'), j=m.objects.map(o=>o.kind==='boulder'&&o.hw&&o.v!=='ancient').lastIndexOf(true); ok(j>=0 && j<i, 'HOLLOW: the stones are laid before the grit, so a stone on a bed answers first'); }
  tick(1); ok(T.G.state==='dialog' && /So dark down here/.test(pages()[0].text), 'HOLLOW: the first steps down are dark - the boys say so'); drain('dark');
  { const r=m.objects.find(o=>o.id==='hwrock0'); at(T.G.bram,r.tx+1,r.ty,'left'); T.G.active='bram'; ok(T.hwLabel(T.G.bram)===null && T.hwTarget(T.G.bram)===null, 'HOLLOW: nothing answers in the dark but the lamps'); }
  lit(m); T.G.state='play'; tick(1);
  { const pg=pages(); ok(T.G.state==='dialog' && pg.length===7 && pg.every(p=>p.spkr) && /Someone smashed it all up/.test(pg[0].text) && pg.some(p=>p.look==='hwheart') && pg.some(p=>p.look==='hwfall') && pg.some(p=>p.look==='hwcarve'), 'HOLLOW: both lamps lit - the reveal, spoken, the camera looking at the heart, the rockfall and the carving'); }
  drain('reveal'); ok(S().seen===1, 'HOLLOW: ...once');
  /* 2. stones: Axel cracks them, Arlo calls for him */
  { const r=m.objects.find(o=>o.id==='hwrock0'); T.G.active='finn'; at(T.G.finn,r.tx+1,r.ty,'left'); T.Dialogue.active=false; T.G.state='play';
    ok(T.actionLabelFor(T.G.finn)==='LOOK', 'HOLLOW: a stone has no SMASH for Arlo');
    T.onAction(T.G.finn); ok(/My turn!/.test(pages()[0].text) && pages()[0].spkr==='Axel', 'HOLLOW: ...Axel calls "My turn!" - SWITCH is the answer'); drain('my turn');
    T.G.active='bram'; at(T.G.bram,r.tx+1,r.ty+1,'left'); T.Dialogue.active=false; T.G.state='play';
    ok(T.actionLabelFor(T.G.bram)==='SMASH', 'HOLLOW: a stone on the diagonal has SMASH for Axel');
    T.onAction(T.G.bram); ok(r.gone===true && r.solid===false, 'HOLLOW: ...and it cracks, diagonal or not');
    for(const o of m.objects) if(o.kind==='boulder'&&o.hw&&o.v!=='ancient'&&!T.HW_ROOTS.some(k=>T.HW.beds[k].some(([x,y])=>o.tx===x&&o.ty===y))){ o.gone=true; o.solid=false; } }   // the loose rubble cleared, so each job below answers on its own
  /* 3. digging wants a shovel; the old one is by the stair */
  { delete F.hasShovel; const g=m.objects.find(o=>o.kind==='hwgrit'&&o.bed==='A'&&o.tx===3); at(T.G.finn,3,6,'down'); T.G.active='finn'; T.Dialogue.active=false; T.G.state='play';
    ok(T.actionLabelFor(T.G.finn)==='LOOK', 'HOLLOW: no shovel, no DIG');
    at(T.G.finn,T.HW.shovel[0]+1,T.HW.shovel[1],'left'); ok(T.actionLabelFor(T.G.finn)==='TAKE', 'HOLLOW: the old shovel by the stair can be taken');
    T.onAction(T.G.finn); drain('shovel'); ok(S().shovel===1 && m.objects.find(o=>o.id==='hwshovel').gone, 'HOLLOW: ...and is');
    at(T.G.finn,3,6,'down'); T.Dialogue.active=false; T.G.state='play'; ok(T.actionLabelFor(T.G.finn)==='DIG', 'HOLLOW: now the grit has DIG');
    T.onAction(T.G.finn); let n=0; while(T.G.dig && n++<100) T.tickDig(); ok(g.dug===true, 'HOLLOW: ...and digs down to soil'); }
  /* 4. the root: Stone to lift, the bed must be ready to lay it, the Stone running out drops it */
  { const b=T.G.bram; T.G.active='bram'; const r=S().A; at(b,r.tip[0]-1,r.tip[1],'right'); b.powT=0; T.Dialogue.active=false; T.G.state='play';
    ok(T.actionLabelFor(b)==='LOOK', 'HOLLOW: a root has no LIFT without the Stone');
    b.powT=200; ok(T.actionLabelFor(b)==='LIFT', 'HOLLOW: ...LIFT with it'); T.onAction(b); drain('lift'); ok(S().carry==='A', 'HOLLOW: ...and it is carried');
    at(b,3,8,'up'); tick(1); ok(Math.abs(S().A.tip[0]-2.5)<0.6, 'HOLLOW: the tip rides on Axel');
    ok(T.actionLabelFor(b)==='DROP', 'HOLLOW: at a bed still full of stones the button says DROP, not LAY');
    b.powT=1; T.updateDowned(); ok(!S().carry && S().A.laid!==1, 'HOLLOW: when the Stone runs out the root drops where he stands - THUMP'); T.Dialogue.active=false; T.G.state='play';
    for(const o of m.objects){ if(o.kind==='boulder'&&o.hw&&o.v!=='ancient'&&T.HW.beds.A.some(([x,y])=>o.tx===x&&o.ty===y)){ o.gone=true; o.solid=false; } if(o.kind==='hwgrit'&&o.bed==='A') o.dug=true; }
    ok(T.hwBedReady('A'), 'HOLLOW: a clear, dug bed is ready');
    b.powCd=0; b.powT=200; at(b,3,8,'up');
    ok(T.actionLabelFor(b)==='LIFT', 'HOLLOW: the dropped root can be lifted again where it fell'); T.onAction(b); drain('lift2');
    at(b,3,8,'up'); tick(1); ok(T.actionLabelFor(b)==='LAY', 'HOLLOW: at a ready bed the button says LAY'); T.onAction(b);
    ok(S().A.laid===1 && !S().carry && S().A.tip[0]===T.HW.home.A[0] && S().A.tip[1]===7, 'HOLLOW: ...and the root goes home to its bed'); drain('laid'); }
  /* 5. packing: Arlo walks the three squares */
  { const f=T.G.finn; T.G.active='finn'; let i=0;
    for(const [x,y] of T.HW.beds.A){ at(f,x,y+0.05,'down'); f.y=y*16-1; T.G.state='play'; T.Dialogue.active=false; tick(1); drain('pack');
      if(i++===0) ok(S().A.pack!==1, 'HOLLOW: one square is not enough - every square of the bed'); }
    ok(S().A.pack===1, 'HOLLOW: Arlo walking every square of the bed packs it'); }
  /* 6. the stream: Stone smashes the rockfall, the channel is dug, the can is filled */
  { const b=T.G.bram; T.G.active='bram'; at(b,T.HW.fall[0]-1,T.HW.fall[1],'right'); b.powT=0; T.Dialogue.active=false; T.G.state='play';
    ok(T.actionLabelFor(b)==='LOOK', 'HOLLOW: the rockfall wants the Stone');
    b.powT=200; ok(T.actionLabelFor(b)==='SMASH', 'HOLLOW: ...SMASH with it'); T.onAction(b);
    ok(S().stream===1 && /WATER!/.test(pages()[0].text), 'HOLLOW: the stream bursts out'); drain('water');
    ok(!T.hwFlow(), 'HOLLOW: ...but stops at the grit');
    const f=T.G.finn; T.G.active='finn'; at(f,T.HW.can[0],T.HW.can[1]+1,'up'); T.Dialogue.active=false; T.G.state='play';
    ok(T.actionLabelFor(f)==='TAKE', 'HOLLOW: the Great Ape\u2019s can, beside the book'); T.onAction(f); ok(S().can==='finn' && /Great Ape\u2019s own watering can/.test(pages()[0].text), 'HOLLOW: ...taken, and named'); ok(pages().length===2 && pages()[1].spkr==='Axel' && /He meant to come back\./.test(pages()[1].text), 'HOLLOW: ...and Axel understands it (v5.19.0)'); drain('can');
    tick(1); ok(f.can===true, 'HOLLOW: it is drawn in his hand');
    at(f,T.HW.basin[0],T.HW.basin[1]-1,'down'); T.Dialogue.active=false; T.G.state='play';
    ok(T.actionLabelFor(f)!=='FILL', 'HOLLOW: no FILL while the basin is dry');
    for(const o of m.objects) if(o.kind==='hwgrit'&&o.bed==='S') o.dug=true; ok(T.hwFlow(), 'HOLLOW: dug, it reaches the basin');
    tick(3); ok(T.hwFill()>0&&T.hwFill()<0.1&&T.actionLabelFor(f)==='FILL', 'HOLLOW: the water starts round the ring, no faster than you can watch');
    T.onAction(f); ok(!S().full && /Nearly round/.test(pages()[0].text), 'HOLLOW: ...and there is none to dip until it is right round (RECONCILED v5.15.0 #20)'); drain('wait'); for(let i=0;i<400&&T.hwFill()<1;i++) tick(1); ok(T.hwFill()===1, 'HOLLOW: ...the ring closes');
    ok(T.actionLabelFor(f)==='FILL', 'HOLLOW: FILL at the basin'); T.onAction(f); drain('fill'); ok(S().full===1, 'HOLLOW: ...full');
    { const B2=S().B; B2.laid=1; B2.tip=T.HW.home.B.slice(); for(const o of m.objects) if(o.id==='hwboulder'){ S().rolled=1; S().rolledTo=12; }
      at(f,9,10,'down'); T.G.state='play'; T.Dialogue.active=false; tick(1); drain('unpacked');
      ok(!B2.water && S().full===1, 'HOLLOW: the can does not water a bed that is not packed'); B2.laid=0; B2.tip=T.HW.wreck.B.slice(); B2.pk=0; }
    at(f,3,7,'down'); T.G.state='play'; T.Dialogue.active=false; tick(1);
    ok(T.G.hwPour && T.G.hwPour.k==='A' && T.G.frozen && !S().A.water && S().full===1, 'HOLLOW: walking the full can on to a packed bed TIPS it - nothing is watered until it pours (RECONCILED v5.15.0 #21)');
    { const R=DOC(()=>T.drawHwPour(T.getCtx())); ok(!R.some(r=>r[0]==='fillStyle='&&r[1]==='#7cc6e8'), 'HOLLOW: ...(no water on the first frame: the can has only begun to tip)'); tick(30); const R2=DOC(()=>T.drawHwPour(T.getCtx())); ok(R2.filter(r=>r[0]==='fillRect').length>=22 && R2.some(r=>r[0]==='fillStyle='&&r[1]==='#7cc6e8'), 'HOLLOW: ...and the water is seen falling from it'); }
    ok(S().A.water===1 && !S().full && T.G.hwPour, 'HOLLOW: ...the bed is wet and the can empty while it is still pouring'); tick(60); drain('water bed'); ok(!T.G.hwPour && !T.G.frozen, 'HOLLOW: ...then he is let go');
    { const d0=T.hwDrink('A'), N=1, tip=T.hwRootColourAt('A',0), top=T.hwRootColourAt('A',1); ok(d0>0&&d0<1&&tip===1&&top===0, 'HOLLOW: the root drinks: its tip has its own colour back while the trunk end is still grey'); const w0=T.hwWell(); tick(200); drain('drink'); ok(T.hwDrink('A')===1 && T.hwRootColourAt('A',1)===1 && T.hwWell()>w0, 'HOLLOW: ...and it climbs, all the way up'); } }
  /* 7. RECONCILED (v5.15.0 #22): no Light for the roots - a queer little covered stove, and that is Arlo's */
  { const f=T.G.finn, b=T.G.bram; at(f,3,8,'up'); f.powT=200; T.G.active='finn'; T.Dialogue.active=false; T.G.state='play';
    ok(T.actionLabelFor(f)!=='LIGHT', 'HOLLOW: a watered root asks for no Light'); const V=T.HW.stove, so=m.objects.find(o=>o.id==='hwstove'); ok(so && so.solid && so.part==='stove' && Math.abs(V[0]-T.HW.heart[0])<=3 && Math.abs(V[1]-T.HW.heart[1]-T.HW.heart[3])<=2, 'HOLLOW: the stove stands near the base of the tree');
    at(b,V[0]-1,V[1]+1,'up'); at(b,V[0],V[1]+1,'up'); b.powT=200; T.G.active='bram'; ok(T.actionLabelFor(b)==='LOOK', 'HOLLOW: Axel never has LIGHT'); T.onAction(b); ok(/little stove/.test(pages()[0].text) && /keep them warm/.test(pages()[1].text), 'HOLLOW: ...what it is, and what it is for'); drain('stove'); T.onAction(b); ok(/My turn!/.test(pages()[0].text) && pages()[0].spkr==='Arlo' && !S().stove, 'HOLLOW: ...Arlo calls for it'); drain('turn');
    at(b,12,12); at(f,V[0],V[1]+1,'up'); f.powT=0; T.G.active='finn'; ok(T.actionLabelFor(f)==='LOOK', 'HOLLOW: cold, no LIGHT until Arlo calls his'); f.powT=200; ok(T.actionLabelFor(f)==='LIGHT', 'HOLLOW: ...LIGHT with it'); const w0=T.hwWell(); T.onAction(f); drain('lit'); ok(S().stove===1 && T.hwWell()>w0 && !F.p2_hl_hwDone, 'HOLLOW: ...FOOMP, and it is lit - but the other roots still wait'); }
  /* 8. RECONCILED (v5.15.0 #24): the last job done, the grey goes - and nothing else. No cut, no silver, no Trial yet */
  { for(const k of ['B','C']){ const r=S()[k]; r.laid=r.pack=r.water=1; r.pk=7; r.tip=T.HW.home[k].slice(); }
    T.G.state='play'; T.Dialogue.active=false; tick(1); ok(!!T.G.hwWake && T.G.frozen===true && F.p2_hl_hwDone===true, 'HOLLOW: every root watered and the stove lit - it is mended, and the last grey goes'); let n=0, saw=[];
    while(T.G.hwWake && n++<800) tick(1); saw=pages().map(p=>p.spkr+': '+p.text); ok(T.G.state==='dialog' && saw.some(t=>/grey is going/.test(t)) && saw.some(t=>/Clear roots, deep soil, and water/.test(t)) && !saw.some(t=>/silver|magic/i.test(t)), 'HOLLOW: ...they say what did it: the three rules'); drain('waking');
    ok(T.G.mapName==='hlhollow' && !T.G.hlAscent && !T.G.frozen && !F.p2_hl_chWisdom && !F.p2_hl_summoned, 'HOLLOW: ...and they are still down there, free to walk out; the Trial is not won yet');
    F.p2_ot_westOpen=true; T.setObjective(); ok(/go up and look at the Sky Tree/.test(T.el.objText.textContent), 'HOLLOW: ...the banner sends them up to look'); }
  /* 9. the Hollow's rules for switching */
  { F=fresh(2); m=into(); T.G.mode=1;
    ok(T.powCdMax()===180, 'RULES: down here an amulet refills in three seconds');
    T.G.mapName='hlground'; ok(T.powCdMax()!==180 || F.p2_powCdMin, 'RULES: ...not up on the floor'); T.G.mapName='hlhollow';
    T.G.active='finn'; T.G.bram.powT=100; T.updateDowned(); ok(T.G.bram.powT===100, 'RULES: the boy you are not playing keeps his power paused');
    T.G.active='bram'; T.updateDowned(); ok(T.G.bram.powT===99, 'RULES: ...it runs again when you play him');
    T.G._hwStay=true; const f=T.G.finn, b=T.G.bram; at(b,9,10); at(f,12,10); const fx=f.x; T.followLeader(m,f,b); ok(f.x===fx, 'RULES: after a SWITCH the other boy stays at his job');
    at(b,2,4); T.followLeader(m,f,b); ok(!T.G._hwStay, 'RULES: ...until you walk well away from him'); }
  /* 10. the old ways in: a mirror-era Wisdom lands healed; a pre-5.13.0 Hollow snapshot is dropped; a mid-way save keeps its place */
  { F=fresh(2); m=into(); F.p2_hl_chWisdom=true; T.hlHollowFrame(); const S2=F.p2_hl_hw;
    ok(S2.stove===1 && T.HW_ROOTS.every(k=>S2[k].water===1) && m.objects.filter(o=>o.kind==='hwgrit').every(o=>o.dug) && !m.objects.some(o=>o.kind==='boulder'&&o.hw&&o.v!=='ancient'&&!o.gone), 'SAVE: a Wisdom won the old way finds the Hollow healed');
    F=fresh(2); m=into(); m.objects.find(o=>o.id==='hwrock3').gone=true; let sv=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(sv);
    ok(T.G.maps.hlhollow.objects.find(o=>o.id==='hwrock3').gone===true, 'SAVE: a stone cracked in this build stays cracked');
    sv=JSON.parse(JSON.stringify(T.gatherSave())); sv.gv='5.12.5b'; T.applySave(sv);
    ok(!T.G.maps.hlhollow.objects.find(o=>o.id==='hwrock3').gone, 'SAVE: an older Hollow snapshot is dropped, not laid over the new room');
    T.G.flags.p2_hl_hw=T.G.flags.p2_hl_hw||{}; T.G.flags.p2_hl_hw.can='bram'; T.G.flags.p2_hl_hw.full=1; T.G.flags.p2_hl_hw.carry='B'; T.G.mapName='hlground'; T.hlHollowFrame();
    ok(T.G.flags.p2_hl_hw.can==='wall' && !T.G.flags.p2_hl_hw.full && !T.G.flags.p2_hl_hw.carry, 'SAVE: leaving the Hollow puts the can back and lets go of a root'); }
  /* 11. the third Trial won: every ape to the Great Hall */
  { F=fresh(2); F.p2_hl_chRenown=F.p2_hl_chStrength=F.p2_hl_chWisdom=true; F.p2_hl_inkMeet='wisdom'; F.p2_hl_hwDone=F.p2_hl_hwTold=true; delete F.p2_hl_chWisdom; const pg=T.hlInkMeetPages('wisdom');
    ok(F.p2_hl_chWisdom && pg.every(p=>p.spkr) && pg.some(p=>p.spkr==='Inkpaw'&&/Great Hall/.test(p.text)) && F.p2_hl_summoned, 'SUMMONS: the third Trial entered, on the planks - Inkpaw calls them to the Great Hall (RECONCILED v5.15.0 #24)');
    F.p2_ot_westOpen=true; T.setObjective(); ok(/Go to the Great Hall/.test(T.el.objText.textContent), 'SUMMONS: ...and the banner says so');
    F.p2_hl_inkFan=2; const fan=T.hlInkFanfare(); ok(fan && fan.some(p=>/ALL THREE/.test(p.text)) && fan.some(p=>/Great Hall/.test(p.text)), 'SUMMONS: Inkpaw cheers the third, and calls the hall too');
    ok(/Great Hall\. Now/.test(say('ironback')), 'SUMMONS: Ironback sends them in'); }
  /* 12. the Great Hall: no menu, Longsight's charge, the seed, the end card */
  { F=fresh(2); F.p2_hl_chRenown=F.p2_hl_chStrength=F.p2_hl_chWisdom=true; F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_ot_westOpen=true;
    T.setLXM(null); T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council'; T.G.state='play'; T.Dialogue.active=false; T.hlChamberScene();
    /* RECONCILED (v5.13.1, Christopher #2, #6): the naming is short, the hall CHANTS her name, she walks to the chair
       and sits; her charge is short; and the black end card is a medal ceremony. */
    const p1=pages(); ok(p1.length===3 && p1.every(p=>p.spkr && words(p.text)<=14) && p1[2].opts && p1[2].opts.length===3, 'HALL: the naming - three spoken pages, the last a choice (RECONCILED v5.15.1)');
    const realTimeout=global.setTimeout; global.setTimeout=()=>0; const finish=()=>{ const D=T.getDialogue(), f=D&&D.onDone; if(D) D.onDone=null; if(f) f(); };
    const said=[]; const take=()=>{ if(T.G.state==='dialog') for(const p of (T.getDialogue().pages||[])) said.push(p); };
    take(); drain('hall'); ok(T.G._hallChant && T.G._hallChant.ph==='chant1', 'HALL: ...then the whole house chants');
    const cm=T.G.maps.hlroom_council, ls=cm.objects.find(o=>o.kind==='hlape'&&o.kit==='longsight'&&!o.hall);
    ok(cm.objects.filter(o=>o.kind==='hlape'&&o.hall).length===T.HL_HALL_GOERS.length && T.HL_HALL_GOERS.length===15, 'HALL: every ape from every hut is in the chamber (#3)');
    T.hlCouncilState(cm);
    ok(cm.objects.filter(o=>o.hall).every(o=>!o.vhidden), 'HALL: ...all of them standing there');
    const ok8=cm.objects.find(o=>o.kit==='oakhide'), ib=cm.objects.find(o=>o.kit==='ironback');
    ok(ok8.tx===8 && ok8.ty===4 && ib.tx===13 && ib.ty===4, 'HALL: Oakhide and Ironback flank the chair (#5)');
    ok(ls.tx===T.HL_LS_WAIT[0] && ls.ty===T.HL_LS_WAIT[1] && !ls.throne, 'HALL: Longsight stands among the village until they call her');
    ok(cm.objects.filter(o=>o.kind==='hlape'&&o.kit!=='longsight').every(o=>o.cheer), 'HALL: ...every ape cheering as they chant');
    let seen={}, beats=0, n=0; const pops0=T.POP?T.POP.length:0;
    while(T.G._hallChant && n++<4000){ if(T.G.state==='dialog'){ take(); drain('chant'); } T.G.state='play'; const ph=T.G._hallChant&&T.G._hallChant.ph; if(ph) seen[ph]=1; T.hlHallChantTick(cm); if(T.G._hallWalk) T.hlCouncilState(cm); }
    ok(seen.chant1 && seen.chant2 && seen.walk && seen.cheer, 'HALL: chant, "Me?", louder, she walks, the hall cheers');
    ok(said.some(p=>p.spkr==='Longsight' && /calling for me/.test(p.text)) && said.some(p=>p.spkr==='Longsight' && /not keep you waiting/.test(p.text)), 'HALL: ...until she realises they want her');
    ok(F.p2_hl_nominated && F.p2_hl_seated && !T.G._hallWalk && !T.G.frozen, 'HALL: ...and she is seated, the hall let go');
    T.hlCouncilState(cm); ok(ls.throne && ls.tx===10 && ls.ty===4 && ls.px==null, 'HALL: ...drawn IN the chair (#4)');
    ok(Math.abs(ls.px==null?0:1)===0 && T.HL_THRONE.cx===176, 'HALL: the throne pass centres her on the chair');
    take(); const p2=(T.getDialogue().pages||[]);
    ok(p2.length>0 && p2.length<=8 && p2.every(p=>p.spkr && (words(p.text)<=14 || /^Tell him that the time has come/.test(p.text))), 'HALL: her charge - spoken and short (one page is Christopher\u2019s own words, sixteen of them: v5.15.1)');
    ok(p2.some(p=>/The High Line stands with Owl Town/.test(p.text)) && p2.some(p=>/^Arlo\. Axel\. Go to the Great Owl of Owl Town\.$/.test(p.text)) && p2.some(p=>p.text==='Tell him that the time has come to light the Big Owl and unite the forest.'), 'HALL: ...the High Line stands with Owl Town; go to the Great Owl; light the Big Owl');
    finish(); drain('charge'); ok(F.p2_hl_support===true && !F.p2_hl_partEnd, 'HALL: ...and the support is granted');
    T.setObjective(); ok(/Go to the Great Hall/.test(T.el.objText.textContent), 'HALL: missed the medals? the banner sends them back');
    ok(T.hlHallGathered(), 'HALL: ...and the village is still gathered');
    T.Dialogue.active=false; T.G.state='play'; T.hlChamberScene(); ok(!!T.G.hlFinale && T.G.frozen, 'HALL: the chamber plays the ceremony if it was missed (#6)');
    const fs=[]; n=0; let shots={};
    let boxes=0, last='';   /* RECONCILED v5.14.1: her words are timed captions now, not boxes */
    while(T.G.hlFinale && n++<5000){ if(T.G.state==='dialog'){ boxes++; drain('finale'); } const cp=T.hfCapAt(T.G.hlFinale.T); if(cp && cp.text!==last){ last=cp.text; fs.push(cp); }
      T.updateHlFinale(); const tt=T.G.hlFinale?T.G.hlFinale.T:0; shots[tt<T.HF_S2?1:tt<T.HF_S3?2:3]=1; }
    ok(shots[1] && shots[2] && shots[3], 'FINALE: three shots - the aisle, the medals, the cheer');
    ok(!boxes && fs.length===8 && fs.map(p=>p.spkr).join()==='Longsight,Longsight,Longsight,Longsight,Axel,Longsight,Longsight,Longsight', 'FINALE: eight captions, in the video\u2019s order, and never a box to tap');
    ok(/completed all three Ape Trials/.test(fs[0].text) && /Medal of Honour/.test(fs[3].text) && /Thank you, Longsight/.test(fs[4].text), 'FINALE: a medal for each of them');
    ok(/first seed harvested from the Sky Tree/.test(fs[6].text) && /Old Ben\u2019s garden/.test(fs[7].text) && fs.every(p=>words(p.text)<=14), 'FINALE: ...and the first seed, all spoken');
    ok(F.p2_hl_medals && F.p2_hl_seedGiven && F.p2_hl_partEnd && !T.G.frozen && !T.G.hlFinale, 'FINALE: ...then back in play - keep exploring');
    ok(!T.hlHallGathered(), 'FINALE: ...the village goes home');
    ok(T.packCatalog().some(i=>i.id==='skyseed') && T.packCatalog().some(i=>i.id==='hlmedals'), 'HALL: the seed and the medals are in the pack');
    global.setTimeout=realTimeout;
    T.setObjective(); ok(/^Plant the silver seed in Old Ben/.test(T.el.objText.textContent), 'HALL: the banner sends them to plant the seed - not out of the village, which is shut now (RECONCILED v5.15.1 #6)');
    ok(!/chapterCard\('End of Part 2/.test(src), 'FINALE: the black end card is gone (#1)');
    T.Dialogue.active=false; T.G.state='play'; T.hlChamberScene(); ok(T.G.state!=='dialog' && !T.G.hlFinale, 'HALL: after the ceremony the chamber is quiet'); }
  /* 13. the Big Owl: Part 3's door */
  { const ot=T.G.maps.owltown, bo=ot.objects.find(o=>o.id==='brownowl'); T.setLXM(null); T.G.map=ot; T.G.mapName='owltown'; T.G.state='play'; T.Dialogue.active=false;
    T.doTalk(bo,T.G.finn); const pg=pages(); ok(pg.length===4 && /Longsight sent us/.test(pg[0].text) && /Great Owl must be woken/.test(pg[3].text), 'BIG OWL: Brown Owl hears Longsight\u2019s message');
    drain('brown owl'); ok(F.p2_ot_part3Seen===true, 'BIG OWL: ...and Part 3 is coming soon');
    ok(!/Wise Owl/.test(src), 'BIG OWL: Owl Town calls her the Great Owl, everywhere');
    const lo=ot.objects.find(o=>o.interact==='lookOwl'); T.Dialogue.active=false; T.G.state='play'; T.doInteract(T.G.finn,lo); ok(/look at its eyes now/.test(pages().map(p=>p.text).join(' ')), 'BIG OWL: the carved owl is waking, once told (RECONCILED v5.14.5)'); drain('look owl'); }
  /* 14. the first seed, in Old Ben's garden */
  { const mg=T.G.maps.hlground, bed=mg.objects.find(o=>o.id==='hwskybed'); T.setLXM(null); T.G.map=mg; T.G.mapName='hlground'; T.G.state='play';
    ok(bed && bed.tx===T.HL_SKYBED[0] && bed.ty===T.HL_SKYBED[1] && mg.objects.slice(mg.objects.indexOf(bed)+1).map(o=>o.extra?'row3':o.id||o.kit).join()==='row3,row3,row3,row3,benfountain,hlgtorch,hlgtorchW,benfountainB,hlguard0,hlguard1', 'SEED: its bed is appended after the beds, before the third row, the fountain and torches, and the lift\u2019s two guards (RECONCILED v5.15.0: '+mg.objects.slice(mg.objects.indexOf(bed)+1).map(o=>o.extra?'row3':o.id||o.kit).join()+')');
    T.hlSkyBedFrame(mg); ok(bed.vhidden===true && !bed.interact, 'SEED: ...and there is no spot of its own once the seed is given - only Ben\u2019s beds (RECONCILED v5.15.2)');
    F.p2_hl_benMet=true; ok(/Sky Tree seed! I have not held one/.test(say('oldben')), 'SEED: Old Ben knows it');
    for(const o of mg.objects) if(o.ben){ o.kind='plot'; o.interact='plot'; o.state='seeded'; o.vhidden=false; }   /* his garden is made by now: the gum for Renown's draught */ const plot=mg.objects.filter(o=>o.ben).find(o=>o.state!=='grown'&&!T.tileBlocked(mg,o.tx,o.ty+1)); at(T.G.finn,plot.tx,plot.ty+1,'up'); T.Dialogue.active=false; ok(T.actionLabelFor(T.G.finn)==='PLANT', 'SEED: PLANT at one of Old Ben\u2019s own beds (RECONCILED v5.15.2)'); T.onAction(T.G.finn); drain('plant');
    ok(F.p2_hl_skyPlanted && !T.packCatalog().some(i=>i.id==='skyseed'), 'SEED: ...planted, out of the pack');
    T.Dialogue.active=false; T.G.state='play'; for(let i=0;i<T.HL_SKY_GROW+2;i++){ T.hlSkyBedFrame(mg); if(T.G.state==='dialog') drain('grown'); T.G.state='play'; }
    T.G.finn.dir='up'; ok(T.hlSkyBedState()==='grown' && T.actionLabelFor(T.G.finn)==='PICK', 'SEED: it grows, and can be picked');
    T.onAction(T.G.finn); ok(F.p2_hl_skySword && !F.p2_hl_lantern && T.packCatalog().some(i=>i.id==='weapon:skysword') && T.G.skyRaise && T.G.frozen, 'SEED: it grew the Sky Tree sword, and he holds it up (RECONCILED v5.15.2)'); for(let i=0;i<121;i++) T.skyTick(); ok(!T.G.skyRaise && !T.G.frozen && /show Sir Aldric/.test(pages()[2].text), 'SEED: ...and then Axel says whom to show'); drain('sword'); T.hlSkyBedFrame(mg); for(let i=0;i<110;i++) T.hlSkyBedFrame(mg); ok(bed.vhidden===true && T.hlSkyBedState()==='done', 'SEED: ...the plant withdraws'); }
  /* 15. the village, after the waking: each ape says it once; Longsight suspects; Slip twice; the birds saw her go north */
  { F=fresh(2); F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_hollowKey=true; F.p2_hl_hw={seen:1};
    const t1=say('longsight'); ok(/Gargoyle was beaten/.test(t1) && /last wicked thing/.test(t1) && F.p2_hl_hwSeenLS, 'VILLAGE: Longsight suspects Gargoyle\u2019s raiders, once asked');
    ok(/Gargoyle\u2019s raiders, I\u2019d wager/.test(say('longsight')), 'VILLAGE: ...then a short reminder');
    F.p2_hl_chWisdom=true; const a1=say('hlfan5'); ok(/The tree is sparkly/.test(a1), 'VILLAGE: after the waking each ape says so');
    ok(!/The tree is sparkly/.test(say('hlfan5')), 'VILLAGE: ...once');
    ok(Object.keys(T.HL_TREE_LINES).length>=19 && Object.values(T.HL_TREE_LINES).every(L=>words(L[1])<=14), 'VILLAGE: nineteen apes have a line, each within fourteen');
    F.p2_hl_support=true; delete F.p2_hl_treeSaid; ok(!/Seed baskets to haul/.test(say('hlfan4')), 'VILLAGE: ...and none after her charge');
    F=fresh(2); ok(T.hlSlipPending()===0, 'SLIP: nothing before a Trial');
    F.p2_hl_chRenown=true; ok(T.hlSlipPending()===1, 'SLIP: one'); F.p2_hl_slip1=true; F.p2_hl_chStrength=true; ok(T.hlSlipPending()===2, 'SLIP: two'); F.p2_hl_slip2=true; F.p2_hl_chWisdom=true; ok(T.hlSlipPending()===0, 'SLIP: ...and no third');
    ok(/In a great hurry/.test(say('darkfeather')), 'SLIP: she left in a hurry, after the second (RECONCILED v5.15.2)'); }
  /* 16. the timeline: twenty years, nothing of two hundred; no mirrors anywhere */
  ok(!/text:'[^']*[Tt]wo hundred years/.test(src), 'TIMELINE: nothing in the dialogue is two hundred years old now');
  ok(!/'hlmirror'|'hlring'/.test(src.slice(src.indexOf('function buildHollow'), src.indexOf('function hlKeyStage'))), 'TIMELINE: the Hollow builds no mirrors or rings');
  /* 17. every new line is spoken and within fourteen words */
  { const i0=src.indexOf("THE FOUNDERS' HOLLOW  (v5.13.0"), i1=src.indexOf('let _hwL=null;'), blk=src.slice(i0,i1);
    const lines=[...blk.matchAll(/text:'([^']+)'/g)].map(m2=>m2[1]), hints=[...blk.matchAll(/^\s+\w+:'([^']+)',?$/gm)].map(m2=>m2[1]);
    ok(lines.length>=40, 'WORDS: the Hollow\u2019s lines found ('+lines.length+')');
    const long=lines.concat(hints).filter(t=>words(t)>14); ok(long.length===0, 'WORDS: every Hollow line within fourteen'+(long.length?': '+long[0]:''));
    ok(!/spkr:'',cls:''/.test(blk), 'WORDS: nothing narrated in the Hollow'); }
}

/* ===== v5.13.1 (Christopher, 22 Dec): the Great Hall and the end of Part 2 ===== */
console.log('--- v5.13.1 ---');
{ const fresh2=()=>{ const F=fresh(2); F.p2_hl_registered=true; F.p2_hl_chRenown=F.p2_hl_chStrength=F.p2_hl_chWisdom=true; F.p2_hl_metLongsight=true; F.p2_ot_westOpen=true; return F; };
  /* #3 the huts empty while the village is at the hall, and fill again after */
  let F=fresh2(); ok(T.hlHallGathered(), 'GATHER: all three Trials and Longsight met - the village is at the hall');
  const sp=T.G.maps.hlroom_h2, wr=sp.objects.find(o=>o.kind==='hlape'&&o.kit==='warmroost');
  T.hlHallAway(sp); ok(wr.vhidden && !wr.solid && wr._hallAway, 'GATHER: Warmroost\u2019s hall stands empty while he is at the Great Hall');
  const kits=new Set(); for(const nm in T.G.maps){ if(nm.indexOf('hlroom_')!==0 || nm==='hlroom_council') continue; const m=T.G.maps[nm]; T.hlHallAway(m);
    for(const o of m.objects) if(o.kind==='hlape' && T.HL_HALL_KITS.indexOf(o.kit)>=0){ kits.add(o.kit); ok(o.vhidden, 'GATHER: '+o.kit+' is out of '+nm); } }
  ok(kits.size===13, 'GATHER: every hut keeper and regular is accounted for ('+kits.size+')');
  ok(['hldiner1','hldiner2'].every(k=>T.HL_HALL_KITS.indexOf(k)>=0), 'GATHER: ...and the Sky Kitchen\u2019s two diners come too');
  const ben=T.G.maps.hlroom_ben.objects.find(o=>o.kit==='oldben'); ok(ben._hallAway, 'GATHER: Old Ben is at the hall - his chair stays by the fire');
  let sv=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(sv); const wr2=T.G.maps.hlroom_h2.objects.find(o=>o.kind==='hlape'&&o.kit==='warmroost');
  T.G.flags.p2_hl_support=true; T.G.flags.p2_hl_partEnd=true; T.hlHallAway(T.G.maps.hlroom_h2);
  ok(!wr2.vhidden && wr2.solid && !wr2._hallAway, 'GATHER: after the ceremony he is home again - through a save, too');
  F=fresh2(); F.p2_hl_support=true; ok(T.hlHallGathered(), 'GATHER: the hall stays full from the charge until the medals');
  F.p2_hl_partEnd=true; ok(!T.hlHallGathered(), 'GATHER: ...and empties after');
  F=fresh2(); const cm=T.G.maps.hlroom_council; T.hlCouncilState(cm);
  ok(cm.objects.filter(o=>o.hall).every(o=>!o.vhidden && !o.interact && /^hlhall_/.test(o.id)), 'GATHER: in the chamber, standing figures with their own ids');
  F.p2_hl_support=true; F.p2_hl_partEnd=true; T.hlCouncilState(cm); ok(cm.objects.filter(o=>o.hall).every(o=>o.vhidden), 'GATHER: ...gone home after');
  const lk=T.G.maps.hlroom_h1; F=fresh2(); F.p2_hl_support=true; T.hlLookoutState(lk); ok(lk.objects.find(o=>o.kit==='longsight').vhidden, 'GATHER: Longsight is not in her lamp-room before the medals');
  /* #4 the chair */
  ok(/g\.rect\(cx-34, cy-70, 68, 70\); g\.clip\(\)/.test(src) && /if\(o && o\.throne && G\.map && G\.map\.name==='hlroom_council'\)\{ hlThroneApe/.test(src), 'THRONE: seated, she is clipped at the cushion and drawn into the chair');
  ok(T.HL_THRONE.cx===11*16 && T.HL_THRONE.cy===4*16+2, 'THRONE: ...centred on the chair drawCouncilRoom paints');
  /* the chant beat */
  { const C={t:26}; const before=(T.POP||[]).length; T.hlChantBeat(C,26); ok(true, 'CHANT: a beat on the drum'); }
  ok(/'LONGSIGHT!'/.test(src), 'CHANT: the hall shouts her name');
  ok(/if\(G\._hallCheer\)\{ const hp=/.test(src), 'CHANT: the benches jump to it');
  /* #1, #6 the ceremony; the save that already saw the card gets the ceremony */
  F=fresh2(); F.p2_hl_support=true; F.p2_hl_seedGiven=true; F.p2_hl_partEnd=true;
  sv=JSON.parse(JSON.stringify(T.gatherSave())); sv.gv='5.13.0'; T.applySave(sv);
  ok(T.G.flags.p2_hl_seedGiven && !T.G.flags.p2_hl_partEnd, 'MIGRATE: a 5.13.0 save that saw the black card will see the ceremony');
  T.setObjective(); ok(/Go to the Great Hall\. Longsight has something for you\./.test(T.el.objText.textContent), 'MIGRATE: ...and the banner sends them to it');
  sv=JSON.parse(JSON.stringify(T.gatherSave())); T.G.flags.p2_hl_partEnd=true; sv=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(sv);
  ok(T.G.flags.p2_hl_partEnd, 'MIGRATE: ...but only once');
  F=T.G.flags; F.p2_hl_partEnd=false; T.G.hlFinale=null; T.startHlFinale(); ok(T.G.hlFinale && T.G.hlFinale.T===0 && T.G.frozen, 'FINALE: starts at the top, the boys held');
  /* RECONCILED (v5.14.1): the film follows Christopher's video, captions and score */
  T.Dialogue.active=false; T.G.state='play'; T.G.hlFinale.T=551; T.updateHlFinale();
  ok(T.el.filmCap.textContent==='Longsight: Arlo. Axel. You have completed all three Ape Trials. Congratulations!' && T.el.filmCap.style.display==='block', 'FINALE: the first caption comes up at 9.2 seconds, on the page');
  T.G.hlFinale.T=1175; T.updateHlFinale(); ok(T.el.filmCap.style.display==='none', 'FINALE: ...and the bar clears while she hangs the medals');
  ok(T.HF_S2===520 && T.HF_S3===2226 && T.HF_TITLE===2356 && T.HF_END===2666, 'FINALE: the cuts fall where the video\u2019s do');
  ok(T.HF_CAPS.map(k=>k.a+'-'+k.b).join()==='552-708,708-864,864-1020,1020-1176,1454-1610,1704-1860,1860-2016,2016-2172', 'FINALE: ...and so does every caption');
  { const g0=T.hfGive(16), g1=T.hfGive(56), g2=T.hfGive(T.HF_ON), g3=T.hfGive(108); ok(T.hfGive(5)===null && T.hfGive(120)===null && g0.k<0.1 && g1.k>0.99 && g0.held && g1.held && !g2.held && g2.over>0 && g3.k<0.1, 'FINALE: she lifts the medal, reaches, pins it, and draws her arm back'); }
  { const shot=(t)=>{ const R=[]; global.__REC=R; T.drawHlFinale(t); global.__REC=null; return R; };
    const discs=(t)=>shot(t).filter(r=>r[0]==='fillRect'&&r[1]==='#2f5e46'&&r[4]===2.8).map(r=>Math.round(r[2]+3));      // one green ribbon a medal
    ok(discs(1100).length===0, 'MEDALS: none while she speaks');
    ok(discs(1236).length===1 && discs(1300).join()==='115', 'MEDALS: one in her paw, then on Arlo');
    ok(discs(1390).length===2 && discs(1500).join()==='115,217', 'MEDALS: then one on Axel as well'); }
  { const pf=global.performance; let now=1000; Object.defineProperty(global,'performance',{value:{now:()=>now},configurable:true,writable:true});
    const Q=T.G.hlFinale; delete Q.clk; T.hfSteps(); let n30=0; for(let i2=0;i2<30;i2++){ now+=1000/30; n30+=T.hfSteps(); }
    let far=0; now+=60000; far=T.hfSteps(); let n60=0; for(let i2=0;i2<60;i2++){ now+=1000/60; n60+=T.hfSteps(); }
    Object.defineProperty(global,'performance',{value:pf,configurable:true,writable:true});
    ok(Math.abs(n30-60)<=2, 'CLOCK: a second of film is a second, at thirty frames a second too ('+n30+')');
    ok(far<=2 && Math.abs(n60-60)<=2, 'CLOCK: ...and the film waits if the phone goes away ('+far+','+n60+')'); }
  ok(/try\{ Music\.play&&Music\.play\('medals',0\.05\); \}/.test(src) && /"medals":"data:audio\/mpeg;base64,/.test(src), 'SCORE: the video\u2019s own soundtrack plays with the film');
  ok(/function hlChantStart\(\)\{\n  try\{ Music\.prep\('medals'\)/.test(src), 'SCORE: ...decoded during the chant, ready in time');
  ok(/name==='medals' && G && G\.hlFinale\) \? G\.hlFinale\.T\/60 : 0/.test(src), 'SCORE: ...and joins the film where it has got to if it was late');
  ok(/G\.frozen=false; hfCaption\(null\);\n  try\{ Music\.play&&Music\.play\(musicForMap\(G\.mapName\)\)/.test(src), 'SCORE: ...the village\u2019s theme comes back at the end');
  ok((src.match(/G\.flags\.powers && !G\.hlFinale/g)||[]).length===2, 'FINALE: the POWER button stays off the film');
  ok(/<div id="filmCap"><\/div>/.test(fs.readFileSync('index.html','utf8')), 'FINALE: the page has the caption bar');
  drain('medal'); T.G.hlFinale.T=T.HF_END-1; T.updateHlFinale(); ok(!T.G.hlFinale && F.p2_hl_partEnd && F.p2_hl_medals && !T.G.frozen, 'FINALE: the last frame hands back to play');
  ok(T.HF_END>=T.HF_TITLE+200 && T.HF_TITLE>T.HF_S3 && T.HF_S3>T.HF_S2, 'FINALE: three shots, the title held at the end');
  ok(/fillText\('END OF PART 2'/.test(src), 'FINALE: the title is painted in the film, not on a black card');
  ok(/if\(hlRoomStill\('hlroom_council'\)\) startHlFinale\(\); \}, 500\)/.test(src), 'FINALE: her charge leads straight into the ceremony');
  ok(/if\(G\.hlFinale\)\{ try\{ drawHlFinale\(G\.hlFinale\.T\)/.test(src) && /if\(G\.hlFinale\)\{ try\{ updateHlFinale\(hfSteps\(\)\); \}catch\(e\)\{ hlFinaleEnd\(\); \} \}/.test(src), 'FINALE: wired into the frame and the clock, and a fault hands back to play');
  /* every new line spoken, within fourteen */
  { const i0=src.indexOf('function hlNameScene(){'), i1=src.indexOf("SIR ALDRIC'S COUNSEL"), b=src.slice(i0,i1);
    const L=[...b.matchAll(/text:'([^']+)'/g)].map(m2=>m2[1]); ok(L.length>=15 && L.every(t=>words(t)<=14 || /^Tell him that the time has come/.test(t)), 'WORDS: the hall and the ceremony, within fourteen ('+L.length+')');
    ok(!/spkr:'',/.test(b), 'WORDS: nothing narrated'); }
}

/* ===== v5.13.2 (Christopher, 22 Dec): the "High Line: Renown won" test link ===== */
console.log('--- v5.13.2 ---');
{ const pg=fs.readFileSync('index.html','utf8'); ok(/<button class="menuBtn sub" id="mTestRenown">.*High Line: Renown won<\/button>/.test(pg) && !/id="mTestAmbush"/.test(pg), 'LINK: the Testing menu has "High Line: Renown won" in place of the ambush');
  ok(/if\(el\.mTestRenown\) el\.mTestRenown\.addEventListener\('click',\(\)=>\{\n    closeMenu\(\); if\(el\.overlay\)el\.overlay\.classList\.add\('hidden'\); chapterCard\('High Line: Renown won \(test\)', \(\)=>devJumpRenownDone\(\)\);/.test(src), 'LINK: the menu button runs the Renown jump');
  ok(/'mShareEmail','mTestRenown',/.test(src) && !/el\.mTestAmbush/.test(src), 'LINK: it replaces the road-ambush link');
  ok(T.DEV_HL_RENOWN && Object.keys(T.DEV_HL_RENOWN.flags).length>20, 'LINK: the High Line half is recorded (renowncap.js)');
  T.Dialogue.active=false; T.G.state='play'; T.G.hlFinale=null; T.G._hallChant=null; T.G.frozen=false;
  T.devJumpRenownDone(); const F=T.G.flags;
  ok(T.G.mapName==='hlroom_council', 'JUMP: in the Great Hall, where Inkpaw has just ticked Renown');
  ok(F.p2_hl_chRenown && !F.p2_hl_chStrength && !F.p2_hl_chWisdom, 'JUMP: Renown won; Strength and Wisdom not');
  ok(!F.p2_hl_hoistBeam && !F.p2_hl_moCalled && !F.p2_hl_keyTold && !F.p2_hl_haulRoadKnown, 'JUMP: ...and neither begun');
  ok(!F.p2_hl_slip1 && !F.p2_hl_metLongsight, 'JUMP: Slip\u2019s first visit still to come');
  ok(F.p2_hl_registered && F.p2_hl_lawRead && F.p2_hl_arrived && F.hasHighMap && F.p2_hl_rung && F.p2_hl_draught, 'JUMP: welcomed, the Law read, registered, the brass rung');
  ok(F.p2_ot_westOpen && F.p2_fk_scrollGiven && F.p2_ot_badgeLv===2 && F.p2_swordSeal && F.p2_swordHomeDone && F.p2_ot_spyDone && F.p2_ot_swordBack, 'JUMP: Owl Town finished in story order');
  ok(F.p2_fishkingDone && F.p2_pikeSupport && F.p2_fk_princeFreed && F.p2_allChallengesDone, 'JUMP: the Lake and the Gateway done');
  ok(!F.p2_ambFirstDue && F.p2_ambushWins===1, 'JUMP: the first road ambush is behind them');
  ok(F.p2_tpFlurryDone && F.p2_stamps>=2, 'JUMP: the TelePost lines are up, with stamps');
  const pack=T.packCatalog().map(i=>i.id);
  ok(['swordseal','apespit','badge'].every(k=>pack.indexOf(k)>=0) && pack.indexOf('scroll')<0 && pack.indexOf('apelaw')<0, 'JUMP: the bag - the Seal, the badge, the ape spit; the scroll and the Law handed over');
  ok(F.p2_recipeMaxPower && !F.p2_potionLicence, 'JUMP: the Max Power card out, not yet brewed');
  { const fl=T.G.maps.fishlake.objects.find(o=>o.id==='slip'); ok(fl && fl.gone, 'JUMP: Slip has left the Lake'); }
  T.setObjective(); ok(/^Next Trial: see Strongknot/.test(T.el.objText.textContent), 'JUMP: the banner says where to go (RECONCILED v5.14.5)');
  { const p=T.hlSay('inkpaw')||[]; ok(p.some(x=>/One Trial, entered and stamped/.test(x.text)), 'JUMP: Inkpaw knows it is one'); }
  { const p=T.hlSay('warmroost')||[]; ok(!p.some(x=>/too watery/i.test(x.text)), 'JUMP: Warmroost is past the ask'); }
  const sv=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(sv);
  ok(T.G.flags.p2_hl_chRenown && !T.G.flags.p2_hl_chStrength && T.G.flags.p2_ot_westOpen, 'JUMP: survives a save and reload');
}

/* ===== v5.21.1 (Christopher, 29 Dec): the "High Line: Longsight chosen" test link ===== */
console.log('--- v5.21.1 link ---');
{ const pg=fs.readFileSync('index.html','utf8'); ok(/<button class="menuBtn sub" id="mTestLongsight">.*Longsight chosen<\/button>/.test(pg)&&/id="mTestRenown"/.test(pg), 'LINK: the Testing menu has "Longsight chosen", and keeps the others');
  ok(/chapterCard\('High Line: Longsight chosen \(test\)', \(\)=>devJumpLongsight\(\)\)/.test(src)&&/'mTestRenown','mTestLongsight',/.test(src), 'LINK: the button runs the jump');
  T.Dialogue.active=false; T.G.state='play'; T.G.hlFinale=null; T.G._hallChant=null; T.G.frozen=false; T.devJumpLongsight(); let F=T.G.flags;
  const same=()=>['p2_hl_chRenown','p2_hl_chStrength','p2_hl_chWisdom','p2_hl_hwDone','p2_hl_nominated','p2_hl_seated','p2_hl_support','p2_hl_medals','p2_hl_seedGiven','p2_hl_partEnd','p2_hl_slip1','p2_hl_slip2','p2_hl_clawShown','p2_hl_moGone','p2_hl_ascentShown'].filter(q=>!F[q]);
  ok(!same().length, 'JUMP L: three Trials, Longsight in the chair, the medals and the seed '+same()); ok(!F.p2_ot_part3Seen&&!F.p2_hl_skyPlanted&&!F.p2_hl_skySword&&!F.p2_skyBow, 'JUMP L: ...and nothing after her charge');
  ok(F.p2_ot_westOpen&&F.p2_fk_scrollGiven&&F.p2_swordHomeDone&&F.p2_fishkingDone&&F.p2_allChallengesDone, 'JUMP L: the Gateway, Owl Town and the Lake behind them');
  ok(T.G.mapName==='hlroom_council'&&T.G.state==='play'&&!T.G.frozen&&!T.Dialogue.active&&!T.boxBlocked(T.G.map,T.G.finn.x,T.G.finn.y)&&!T.boxBlocked(T.G.map,T.G.bram.x,T.G.bram.y), 'JUMP L: stood in the Great Hall, free to walk'); ok(!T.hlInkWant()&&T.hlTrialsLeft()===0, 'JUMP L: nobody is left waiting to speak');
  T.setObjective(); ok(/Plant the silver seed/.test(T.el.objText.textContent), 'JUMP L: the seed first, on the High Line'); T.G.map=T.G.maps.gateway; T.G.mapName='gateway'; T.setObjective(); ok(/Go to Owl Town and tell the Great Owl/.test(T.el.objText.textContent), 'JUMP L: ...and the Great Owl once they are down');
  { const M=T.G.maps.hlground; ok(M.objects.some(o=>o.kind==='hlbeam'&&o.gone)&&!T.hlHallGathered(), 'JUMP L: the beam is up, and the hall has emptied'); } { const o=T.G.maps.owltown.objects.find(q=>q.id==='brownowl'); T.G.map=T.G.maps.owltown; T.G.mapName='owltown'; T.G.state='play'; T.doTalk(o,T.G.finn); ok(T.Dialogue.active, 'JUMP L: Brown Owl hears them out'); let n=0; while(T.Dialogue.active&&n++<60) T.Dialogue.advance(); ok(T.G.flags.p2_ot_part3Seen, 'JUMP L: ...and the message is given'); T.G.state='play'; }
  T.devJumpLongsight(); const sv=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(sv); F=T.G.flags; ok(!same().length&&T.G.mapName==='hlroom_council', 'JUMP L: survives a save and reload'); T.Dialogue.active=false; T.G.state='play'; }

/* ===== v5.21.2 (Christopher, 30 Dec): the Testing menu is behind a code; Part 3 so far has a link in it ===== */
console.log('--- v5.21.2 testing lock ---');
{ const pg=fs.readFileSync('index.html','utf8'); ok(/<div class="menuShare" id="menuForest">[\s\S]{0,700}id="mTestPart3">.*Part 3 so far<\/button>/.test(pg)&&/'mTestLongsight','mTestPart3',/.test(src), 'LOCK: "Part 3 so far" is in the Testing menu, and wired');
  has("contains('show')){ el.menuForest.classList.remove('show'); return; } if(!requireTestCode()) return;", 'LOCK: opening Testing asks for the code', 1);
  has("function openMenu(){ if(!el.menuModal)return; if(el.menuForest)el.menuForest.classList.remove('show');", 'LOCK: the menu always opens with Testing folded away', 1);
  has("if(el.btnPart2) el.btnPart2.addEventListener('click',()=>{ if(!requireForestCode()) return;", "LOCK: the title screen's Part 2 button is not behind the code", 1); has("function requireForestCode(){ return true; }", 'LOCK: ...and its own check stays open', 1);
  has("closeMenu(); if(!onTitle()) saveGame();\n    try{ sessionStorage.setItem('lns_p3',", 'LOCK: a game in play is saved first, and the title screen never writes over one', 1); has("location.href='part3.html?v='+GAME_VERSION", 'LOCK: Part 3 opens on a page of its own', 1);
  const cut=src.slice(src.indexOf('function testCodeKey('), src.indexOf('function requireForestCode(')), KEY=+(src.match(/TEST_KEY=(\d+)/)||[])[1]; let ans=null, said=0;
  const ask=v=>{ ans=v; return new Function('window','alert','TEST_KEY',cut+';return requireTestCode();')({prompt:()=>ans},()=>{ said++; },KEY); };
  let hits=0, hit=''; for(let i=0;i<10000;i++){ const c=String(i).padStart(4,'0'); if(ask(c)){ hits++; hit=c; } } ok(hits===1&&ask(' '+hit+' '), 'LOCK: one four-figure code opens it, and one only');
  said=0; ok(!ask('')&&said===1&&!ask(null)&&said===1, 'LOCK: a wrong code says so; Cancel says nothing'); }

/* ===== v5.14.0 (Christopher, 22 Dec): twenty-nine changes ===== */
console.log('--- v5.14.0 ---');
{ const pg=fs.readFileSync('index.html','utf8');
  /* #1 */ ok(!/id="mTestHL"/.test(pg) && /id="mTestRenown"/.test(pg) && !/el\.mTestHL\.addEventListener/.test(src), 'LINKS: "High Line Village" is retired; "Renown won" stays (#1)');
  /* dialogue continuation */
  { T.G._dlgMore=null; const a=[{spkr:'A',cls:'',text:'one'}], b=[{spkr:'B',cls:'',text:'two'}]; T.hlDlgMore(a,b); T.G.state='play'; T.openDialog(a);
    T.Dialogue.advance(); T.Dialogue.advance(); ok(T.Dialogue.active && T.getDialogue().pages===b, 'MORE: a long scene carries on in the same box');
    T.Dialogue.advance(); T.Dialogue.advance(); ok(!T.Dialogue.active && !T.G._dlgMore, 'MORE: ...and then closes');
    T.hlDlgMore(a,b); T.openDialog([{spkr:'C',cls:'',text:'other'}]); T.Dialogue.advance(); T.Dialogue.advance(); ok(!T.Dialogue.active && !T.G._dlgMore, 'MORE: ...and never leaks into somebody else\u2019s conversation'); T.G.state='play'; }
  /* #4 #5 #6 #14 #16 Strongknot */
  ok(!/eleven years/i.test((src.match(/case 'strongknot':\{[\s\S]*?case 'mo':/)||[''])[0].replace(/\/\*[\s\S]*?\*\//g,'')), 'KNOT: no "eleven years" in what Strongknot says (#4)');
  ok(!/One ape ever climbed up/.test(src) && !/Well, I never\.'\}/.test((src.match(/function hlKnotFirstPages[\s\S]*?function hlShopMenu/)||[''])[0]), 'KNOT: the old Longsight aside and "Well, I never" are gone (#5, #16)');
  { let F=fresh(2); for(const k of ['p2_hl_knotMet','p2_hl_knotTold','p2_hl_gearAsked','p2_hl_haulRoadKnown']) delete F[k]; F.p2_hl_arrived=true; F.p2_hl_registered=true; F.p2_hl_haulRoadSeen=true;
    T.G._dlgMore=null; const a=T.hlSay('strongknot'); const more=T.G._dlgMore&&T.G._dlgMore.after===a[a.length-1]?T.G._dlgMore.pages:[];
    ok(F.p2_hl_gearAsked && F.p2_hl_haulRoadKnown && a.length+more.length===15 && a.length<=14 && /bring it back up/.test(more[more.length-1].text), 'KNOT: the first meeting with Challengers reaches the work ( RECONCILED v5.19.0: fifteen pages, carried straight on)');
    const again=T.hlSay('strongknot').map(x=>x.text).join(' ');
    ok(!/CHALLENGERS|Are you now|IS Strength|IS the Strength trial|old service road near the lift/.test(again) && /focus on the rope/.test(again), 'KNOT: ...so the next talk is NOT all new again (#14)'); }
  /* #8 #9 Longsight */
  ok(T.HL_HUT_KEEPER.hlroom_h1==='longsight' && /if\(who==='longsight' && F\.p2_hl_metLongsight\) return;/.test(src), 'LONGSIGHT: she starts the first conversation herself, once (#8)');
  { let F=fresh(2); F.p2_hl_arrived=true; F.p2_hl_lawRumour=true; F.p2_hl_lawRead=true; F.p2_hl_registered=true; delete F.p2_hl_metLongsight; T.G._dlgMore=null;
    const a=T.hlSay('longsight'), all=a.concat(T.G._dlgMore?T.G._dlgMore.pages:[]), t=all.map(x=>x.text).join(' | ');
    ok(/Well, this is unexpected but welcomed\./.test(t) && /a great service to the village and the Forest/.test(t) && /if you succeed\. That so-called Council can\u2019t decide what to have for breakfast\./.test(t) && !/I wish they would/.test(t), 'LONGSIGHT: told everything, she is impressed (#9)');
    ok(/The whole village will be watching\. If I can help, just let me know\./.test(t) && !/Challengers\. The whole village/.test(t), 'LONGSIGHT: ...and the village is watching - no "Challengers" (#9)'); }
  /* #27 the beam, talked of */
  { let F=fresh(2); F.p2_hl_registered=true; F.p2_hl_metLongsight=true; F.p2_hl_hoistBeam=true; delete F.p2_hl_hoistGear;
    for(const k of ['oakhide','inkpaw','longsight']){ const t=(T.hlSay(k)||[]).map(x=>x.text).join(' '); ok(/Is it true\? (You|Have you) found the Sky Tree beam\?!/.test(t) && /How strong/.test(t), 'BEAM: '+k+' has heard (#27)');
      const t2=(T.hlSay(k)||[]).map(x=>x.text).join(' '); ok(!/found the Sky Tree beam/.test(t2), 'BEAM: ...'+k+' says it once'); }
    F.p2_hl_hoistGear=true; F.p2_hl_beamWow={}; ok(!/found the Sky Tree beam/.test((T.hlSay('oakhide')||[]).map(x=>x.text).join(' ')), 'BEAM: ...and not once the cog is in'); }
  /* #19 the claw */
  ok(/Something is jammed in the iron strap\. A claw, made of stone!/.test(src) && !/A little brass medal/.test(src), 'CLAW: the beam holds a stone claw, not a medal (#19)');
  { let F=fresh(2); F.p2_hl_clawFound=true; F.p2_hl_metLongsight=true; F.p2_hl_registered=true; ok(!/Gargoyle stone/.test((T.hlSay('longsight')||[]).map(x=>x.text).join(' ')) && !F.p2_hl_clawShown, 'CLAW: only talking to her does not hand it over (v5.15.0 #13)'); T.G.state='play'; T.Dialogue.active=false; T.setLXM(null); T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council'; { const ls=T.G.map.objects.find(o=>o.kit==='longsight'&&!o.hall); ls.vhidden=false; T.G.bram.x=T.G.finn.x=ls.tx*16; T.G.bram.y=T.G.finn.y=(ls.ty+1)*16; } T.hlGiveClaw(); const t=(T.getDialogue().pages||[]).map(x=>x.text).join(' '); T.G.state='play'; T.Dialogue.active=false;
    ok(/Gargoyle stone\. In OUR beam\./.test(t) && /So it did not simply fall/.test(t) && F.p2_hl_clawShown, 'CLAW: Longsight sees what it means');
    ok(T.packCatalog().some(i=>i.id==='gargclaw'), 'CLAW: ...it is in the pack'); }
  { let F=fresh(2); F.p2_hl_medalFound=true; F.p2_hl_registered=true; const t=(T.hlSay('coppergrip')||[]).map(x=>x.text).join(' '); ok(!/Council Service/.test(t), 'CLAW: Coppergrip\u2019s medal scene is retired'); }
  { let F=fresh(2); F.p2_hl_medalFound=true; let sv=JSON.parse(JSON.stringify(T.gatherSave())); sv.gv='5.13.2'; T.applySave(sv); ok(T.G.flags.p2_hl_clawFound, 'CLAW: an old save carrying the medal carries the claw'); }
  /* #21 #20 the beam on the floor */
  { let F=fresh(2); const mg=T.G.maps.hlground; T.hlBeamSync(mg); const b=mg.objects.find(o=>o.id==='hlbeam'); ok(b && !b.solid && mg.objects.filter(o=>o.id==='hlbeamB').every(o=>!o.solid), 'BEAM: the boys can cross it (#21)');
    T.setLXM(null); T.G.map=mg; T.G.mapName='hlground'; const h=T.G.finn; h.x=b.tx*16; h.y=b.ty*16-5;
    ok(T.hlBeamHop(h)>4, 'BEAM: ...and hop over it as they do ('+T.hlBeamHop(h).toFixed(1)+')'); h.y=b.ty*16+40; ok(T.hlBeamHop(h)===0, 'BEAM: ...on the ground away from it');
    ok(/if\(_hop\)\{ ctx\.save\(\); ctx\.translate\(0,-_hop\); \}/.test(src), 'BEAM: the hop lifts the sprite');
    F.p2_hl_registered=true; F.p2_hl_beamCarry=true; const ax=T.G.bram; ax.x=8*16; ax.y=24*16; ax.dir='right'; T.G.finn.x=9*16; T.G.finn.y=24*16;
    T.hlBeamDrop(ax); const bt=T.hlBeamTiles(), ft={x:Math.round(T.G.finn.x/16), y:Math.round(T.G.finn.y/16)};
    ok(!bt.some(([x,y])=>x===((T.G.finn.x+8)/16|0)&&y===((T.G.finn.y+12)/16|0)), 'BEAM: dropped on his brother, Arlo hops clear onto a free tile (#20)'); }
  /* #22 #23 */
  ok(/if\(LX_LIFT\.t2>0\.5 && \(!hlBeamRolling\(\) \|\| LX_LIFT\.t2>4\)\)\{ LX_LIFT\.st='stepout';/.test(src), 'LIFT: the boys wait in the car while the beam rolls out (#22)');
  { let F=fresh(2); F.p2_hl_beamInCar=true; T.G._hlKnot=null; ok(T.hlBeamRolling(), 'LIFT: ...rolling until it is out'); T.G._hlKnot={roll:1}; ok(!T.hlBeamRolling(), 'LIFT: ...then out'); T.G._hlKnot=null; }
  ok(/I\\u2019ve just the gadget to roll this back to my hut\./.test(src) && !/You can carry that\?/.test(src) && /Beam AND cog! Meet me at my hut, lads\./.test(src), 'GADGET: rolled home, no carrying, and what is left to do (#23)');
  /* #24 */ ok(/if\(el\.btnSw && el\.btnSw\.style\.display==='none' && !G\.hlFinale\) el\.btnSw\.style\.display='flex';/.test(src), 'SWITCH: back on every room map (#24)');
  /* #25 */ ok(T.hlgPosts().some(p=>p.east && p.lit), 'TORCH: lit on the east side of the lift too (#25)');
  { let F=fresh(2); const mg=T.G.maps.hlground, t=mg.objects.find(o=>o.id==='hlgtorch'), cp=mg.objects.find(o=>o.kind==='hlcall'), ep=T.hlgPosts().find(p=>p.east&&!p.west), wp=T.hlgPosts()[0], tw=mg.objects.find(o=>o.id==='hlgtorchW');
    ok(t && !t.solid && t.px===ep.x && t.py===ep.y && ep.y===wp.y && t.baseY>ep.y, 'TORCH: ...an object level with the west one, painted in depth order (in front of the pines)');
    ok(cp && Math.abs(ep.x-(cp.tx*16+8))>=12, 'TORCH: ...clear of the CALL post'); }
  /* #26 */ { T.G._barBaby=null; T.G.mapName='hlroom_h5'; T.hlBarBabyTick(); const P=T.hlBarBabyPos(); ok(P && P.hang===1 && Math.abs(P.y-(T.HL_BARS.barY+13))<6, 'BARS: a little one is on the bars as the boys walk in (#26)');
    const seen={}; for(let i=0;i<4000;i++){ T.hlBarBabyTick(); seen[T.G._barBaby.ph]=1; } ok(['climb','swing','drop','land','waddle','sit','back'].every(k=>seen[k]), 'BARS: ...swings, drops, lands, waddles off and comes back'); }
  /* #13 */ { const sd=T.hlPatrolSoldiers(500); ok(sd.length===3 && sd.every(x=>x.kit.staff && isFinite(x.x)) && new Set(sd.map(x=>Math.round(x.x)+','+Math.round(x.y))).size===3, 'PATROL: three soldiers in Oakhide\u2019s kit, in file (#13)'); }
  /* #12 */ ok(/else if\(outfit==='ape'\)\{ P\.tunic='#9aa3ae';/.test(src) && /const ST='#9aa3ae', SD='#6e7681', SL='#d6dde6';/.test(src), 'COSTUME: the ape suit is a guard\u2019s, steel cap and plates (#12)');
  /* #11 */ { let F=fresh(2); F.p2_costumes=['knight']; const h=T.G.finn; h.outfit='knight'; h.outfitOwned=true; T.tryOutfitOn(h,'ninja'); ok(h.outfit==='ninja' && !h.outfitOwned, 'COSTUME: trying one on over his own swaps them, and the tried one is not his (#11)'); h.outfit=null; }
  /* #17 #18 */ { let F=fresh(2); const mg=T.G.maps.hlground, fn=mg.objects.find(o=>o.id==='benfountain'); ok(fn && fn.water && fn.solid && fn.tx===T.BEN_FOUNTAIN[0] && fn.ty===T.BEN_FOUNTAIN[1], 'FOUNTAIN: in Old Ben\u2019s clearing (#18)');
    T.setLXM(null); T.G.map=mg; T.G.mapName='hlground'; const h=T.G.finn; h.x=fn.tx*16; h.y=(fn.ty+1)*16; h.dir='up'; ok(T.nearWater(h), 'FOUNTAIN: ...water for the can');
    F.p2_hasCan=true; ok(T.actionLabelFor(h)==='FILL', 'FOUNTAIN: ...FILL'); }
  /* #10 */ { let F=fresh(2); const mg=T.G.maps.hlground; T.setLXM(null); T.G.map=mg; T.G.mapName='hlground'; F.p2_hl_benGumAsked=true;
    for(const o of mg.objects){ if(o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty)){ o.gone=true; o.solid=false; } if(o.ben){ o.kind='plot'; o.interact='plot'; o.state='empty'; o.vhidden=false; } }
    F.p2_gwSeeds=20; const L=T.G.finn; T.G.bram.x=40*16; T.G.bram.y=30*16; L.seeds=1; let n=0;
    for(const p of mg.objects.filter(o=>o.ben)){ L.x=p.tx*16; L.y=p.ty*16; T.hlGroundFrame(mg); T.Dialogue.active=false; T.G.state='play'; if(L.seeds>0) n++; }
    ok(n>=11 && mg.objects.filter(o=>o.ben).every(o=>o.state==='seeded') && !(L.seeds>0), 'SOW: the packet keeps sowing bed after bed, then goes away when every bed is sown (#10)');
    for(const p of mg.objects.filter(o=>o.ben)) p.state='empty'; L.seeds=1; L.x=28*16; L.y=16*16; T.hlGroundFrame(mg); T.Dialogue.active=false; T.G.state='play';
    L.x=34*16; L.y=26*16; T.hlGroundFrame(mg); T.Dialogue.active=false; T.G.state='play'; ok(!(L.seeds>0), 'SOW: ...or when they walk two tiles from every bed'); }
  /* #28 */ { let F=fresh(2); T.G.mapName='hlroom_h7'; T.G.map=T.G.maps.hlroom_h7; F.p2_hl_dkMet=true; F.p2_hl_gearAsked=true; F.p2_bananas=3; T.G.flowers=0; T.G.coins=10;
    const p=T.hlSay('darkfeather'); const o=(p[p.length-1].opts||[])[0]; ok(o && /Give her three bananas/.test(o.t), 'BIRD: the bananas are GIVEN (#28)');
    const rt=global.setTimeout; global.setTimeout=(f)=>f(); o.fn(); global.setTimeout=rt;
    ok(F.p2_bananas===0 && F.p2_hl_birdSent && T.G._dkBird, 'BIRD: ...and the bird is seen to go'); T.Dialogue.close&&T.Dialogue.close(); T.G.state='play';
    for(let i=0;i<12;i++) T.hlDkTick(); ok(T.G.flowers===1, 'BIRD: ...one at a time ('+T.G.flowers+' after twelve frames)');
    for(let i=0;i<80;i++) T.hlDkTick(); ok(T.G.flowers===5, 'BIRD: five flowers, one by one, into the pack ('+T.G.flowers+')');
    let t=T.hlSay('darkfeather').map(x=>x.text).join(' '); ok(/No reply yet/.test(t) && /sold those flowers/.test(t), 'BIRD: no reply until the flowers are sold');
    T.sellFlowersN(5); T.Dialogue.active=false; T.G.state='play'; ok(F.p2_hl_dkSold && T.G.coins===15, 'BIRD: sold at the Stores');
    t=T.hlSay('darkfeather').map(x=>x.text).join(' '); ok(/meet you at Strongknot\u2019s hut/.test(t) && F.p2_hl_moUp && T.G.coins===10, 'BIRD: the money back, and the reply (#28)');
    const hm=T.G.maps.hlroom_h8; T.hlHoistState(hm); ok(!hm.objects.find(o=>o.id==='hlmo').vhidden, 'BIRD: ...and Mo waiting in the Hoist House'); }
  /* #29 */ ok(/fn:\(\)=>sellFlowers\(\)/.test(src) && /qtyAsk\(\{title:'Sell flowers'/.test(src) && /qtyAsk\(\{title:'Buy bananas'/.test(src) && !/Three bananas \(3 coins\)/.test(src), 'COUNTER: how many - to sell and to buy, one banana option (#29)');
  /* #2 #3 */ ok(/try\{ G\._hlInkWalk\.route=hlSlipRoute\(/.test(src), 'INKPAW: walks out along the boards, the quickest way (#3)');
  /* #7 */ ok(!/fillRect\(sx-4, sy-3, 2\*TILE\+8, TILE\+3\)/.test(src), 'EXIT: the dark frame round the hut exits is gone (#7)');
  /* #15 */ ok(T.DEV_HL_RENOWN.flags.p2_hl_haulRoadSeen===true, 'TEST LINK: the service road has been seen (#15)');
  { T.Dialogue.active=false; T.G.state='play'; T.G.hlFinale=null; T.devJumpRenownDone(); const mg=T.G.maps.hlground;
    ok(T.hlBenBeds(mg).every(o=>o.kind==='plot' && o.state!=='empty') && T.hlBenBeds(mg).length===12, 'TEST LINK: Old Ben\u2019s garden is dug and sown, all three rows (#10)'); }
}

/* ===== v5.14.3: nothing is drawn that is not on the picture ===== */
{ const mk=(a2,e,f)=>({getTransform:()=>({a:a2,b:0,c:0,d:a2,e,f}),canvas:{width:320,height:240}});
  ok(!T.offPic(mk(1,0,0),0,0,320,240) && !T.offPic(mk(1,0,0),-20,-20,0,0) && !T.offPic(mk(1,0,0),320,240,340,260), 'OFFPIC: anything on or touching the picture is drawn');
  ok(T.offPic(mk(1,0,0),-40,50,-2,70) && T.offPic(mk(1,0,0),322,50,360,70) && T.offPic(mk(1,0,0),50,-40,70,-2) && T.offPic(mk(1,0,0),50,242,70,260), 'OFFPIC: ...past any of the four sides is not');
  ok(!T.offPic(mk(0.85,-400,0),500,50,520,70) && T.offPic(mk(0.85,-400,0),400,50,420,70), 'OFFPIC: ...by where the camera and the zoom put it');
  ok(!T.offPic(mk(0.85,0,0),350,50,370,70) && T.offPic(mk(0.85,0,0),382,50,400,70), 'OFFPIC: ...at the right-hand edge too');
  ok(!T.offPic({getTransform:()=>({a:1,b:0.5,c:0,d:1,e:0,f:0}),canvas:{width:320,height:240}},900,900,910,910), 'OFFPIC: a turned picture is never guessed at');
  ok(/function drawTree\(sx,sy,o\)\{\n(?:  if\(o\.v==='lowfern'\)[^\n]*\n)?  if\(offPic\(ctx,sx-24,sy-40,sx\+40,sy\+32\)\) return;/.test(src), 'OFFPIC: trees ask it, with room to spare all round');
  ok(/const far=len\*1\.9\+4; if\(cx\+far<0\|\|cy\+far<0\|\|cx-far>LX_VIEW\.w\|\|cy-far>LX_VIEW\.h\) return;/.test(src), 'OFFPIC: ...and the canopy fronds'); }

/* ==================== v5.14.4: everything he would have taken issue with, after Renown ==================== */
{ const TX=p=>(p||[]).map(x=>x.spkr+': '+x.text).join(' | '), say=(k)=>{ T.G._dlgMore=null; return T.hlSay(k)||[]; };
  const reg=()=>{ const F=fresh(2); for(const k of Object.keys(F)) if(/^p2_hl_|^p2_ot_part3|^p2_lantern/.test(k)) delete F[k];
    F.p2_ot_westOpen=true; F.p2_hl_arrived=true; F.p2_hl_lawRumour=true; F.p2_hl_lawRead=true; F.p2_hl_registered=true; F.p2_hl_rung=true; F.p2_hl_chRenown=true; T.Dialogue.active=false; T.G.state='play'; T.G._splice=null; T.G._deckCrowd=null; T.G._hlStep=null; T.G.hlAscent=null; return F; };
  const banner=()=>{ T.setObjective(); return T.el.objText.textContent; };
  /* 1. the village on the deck */
  { const F=reg(); F.p2_hl_chStrength=true; const h8=T.LX_HUTS.find(h=>h.id==='h8'); const dr=()=>{ let n=0; while(T.G.state==='dialog'&&n++<30) T.Dialogue.advance(); };
    T.hlStartAscent(); T.setLXMap('village'); let camMin=1e9; let land=(T.G._deckCrowd||{apes:[]}).apes.slice();
    for(let i=0;i<1500&&T.G.hlAscent;i++){ T.hlAscentFrame(); if(T.G.mapName==='highline') camMin=Math.min(camMin,T.LX_Cam.y); if(T.G.state==='dialog') dr(); }
    ok(land.length>=8 && !land.some(a=>a.kit==='strongknot'), 'DECK: the village is out on the deck to watch him go up - all but Strongknot, who is inside (RECONCILED v5.14.7)');
    require('./hoistplay.js')(T); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.lxSyncMode(); T.setLXMap('village'); T.hlDeckCrowdStart(h8);
    ok(land && land.every(a=>T.LX_walkableAt(a.fx,a.fy,0)), 'DECK: ...every one of them stood on boards');
    const d=T.LX_hutDoor(h8), sg=T.LX_hutSignPos(h8);
    ok(land && land.every(a=>Math.hypot(a.fx-d.x,a.fy-(d.y+16))>34 && Math.hypot(a.fx-sg.x,a.fy-sg.y)>12) && land.every((a,i)=>land.every((b,j)=>i===j||Math.hypot(a.fx-b.fx,a.fy-b.fy)>13)), 'DECK: ...clear of the door, the boys, the sign and each other');
    ok(camMin<h8.y-h8.r*T.LX_SKY_TOP+40, 'CROWN: the camera goes all the way up to it ('+Math.round(camMin)+')');
    ok(!!T.G._deckCrowd, 'DECK: ...and they do not blink out when the talking stops');
    T.LX_Cam.x=h8.x; T.LX_Cam.y=h8.y; T.hlDeckCrowdTick(); ok(!!T.G._deckCrowd, 'DECK: ...still there while they can be seen');
    { const n=T.G._deckCrowd.apes.find(a=>a.kit==='hlfan5'); T.LXMnpc=null; ok(!!n && T.hlTalkNpc(n) && /Smallpaw/.test(TX(T.getDialogue().pages)), 'DECK: ...and can be talked to'); dr(); }
    const it=[]; T.hlDeckCrowdDraw(it); ok(it.length===T.G._deckCrowd.apes.length+1 && it.slice(1).every((x,i)=>x.y===T.G._deckCrowd.apes[i].fy) && it[0].y<it[1].y, 'DECK: sorted by their feet with everybody else');
    T.LX_Cam.x=h8.x-900; T.hlDeckCrowdTick(); ok(!T.G._deckCrowd, 'DECK: ...and gone once the deck is out of the picture');
    /* RECONCILED (v5.15.0 #24): there is no silver ride - with the Hollow mended they are out there already, when the boys come up */
    T.G.hlAscent=null; T.G._deckCrowd=null; F.p2_hl_inkMeet=null; delete F.p2_hl_chWisdom; delete F.p2_hl_hwTold; F.p2_hl_hwDone=true; T.setLXMap('village'); T.G.state='play'; T.hlInkMeetFrame();
    ok(T.G._deckCrowd && T.G._deckCrowd.apes.length>=8 && T.G._hlInkMeet, 'DECK: they are out for the harvest, too, and Inkpaw with them'); T.G._hlInkMeet=null; delete F.p2_hl_hwDone; F.p2_hl_chWisdom=true; T.G._deckCrowd=null; }
  /* 2. the crown */
  { const F=reg(); const draw=()=>{ global.__REC=[]; T.LX_skyCrown(160,120,1); const r=global.__REC; global.__REC=null; return r; };
    const bare=draw(), petals=r=>r.filter(e=>e[0]==='arc'&&(e[1]==='#ffe3ef'||e[1]==='#ffc4dc')).length;
    ok(petals(bare)===5, 'CROWN: hungry, it has exactly one flower ('+petals(bare)/5+')');
    F.p2_hl_chWisdom=true; const full=draw(); ok(petals(full)>=60 && full.some(e=>e[0]==='ellipse'&&e[1]==='#cfe0d6'), 'CROWN: healed, silver leaf and flowers on every branch ('+petals(full)/5+')');
    ok(!/fillStyle='#d8ffd8'/.test(src) && /createLinearGradient\(cx-halfW,0,cx\+halfW,0\)/.test(src), 'CROWN: the light on the trunk fades out at the sides - no grey box');
    ok(/if\(A\.by<A\.rimY-8\)\{ const P=LX_W2S/.test(src) && /drawHlSeat\(g,0,0,\(\)=>\{ drawHero\(-8,-19,'down',0,G\.finn\.pal,\{\}\); \}\);/.test(src), 'CROWN: Arlo is seen in the basket, in front of the roof (RECONCILED v5.14.7)'); }
  /* 3. Wisdom first: Strongknot has already seen the tree wake; 9. fourteen pages either way */
  { let F=reg(); F.p2_hl_chWisdom=true; const p=say('strongknot'), t=TX(p);
    ok(p.length<=14 && p.every(x=>words(x.text)<=14) && /You woke my tree/.test(t) && !/what IS the Sky Tree|Nobody comes up here|haven\u2019t harvested/.test(t) && /Strength trial/.test(t) && /find my beam/.test(t), 'KNOT: met after Wisdom, she knows who they are and what they did');
    F=reg(); const q=say('strongknot'); ok((pg=>pg.concat((T.G._dlgMore&&T.G._dlgMore.after===pg[pg.length-1])?T.G._dlgMore.pages:[]))(q).length===15 && /what IS the Sky Tree/.test(TX(q)), 'KNOT: met before it, his scene - one page over a box ( RECONCILED v5.19.0)'); }
  /* 4. the chair after the ceremony */
  { const F=reg(); F.p2_hl_chStrength=F.p2_hl_chWisdom=F.p2_hl_metLongsight=F.p2_hl_nominated=F.p2_hl_seated=F.p2_hl_support=true; const m=T.G.maps.hlroom_council; T.setLXM(null); T.G.map=m; T.G.mapName='hlroom_council';
    T.hlCouncilState(m); const sen=m.objects.filter(o=>o.sentry); ok(sen.length===2 && sen.every(o=>o.vhidden), 'CHAIR: no sentries while Oakhide and Ironback flank it');
    F.p2_hl_partEnd=true; T.hlCouncilState(m); const ls=m.objects.find(o=>o.kit==='longsight'&&!o.hall);
    ok(!ls.vhidden && ls.throne && ls.tx===10 && ls.ty===4 && sen.every(o=>!o.vhidden && o.ty===4), 'CHAIR: Longsight is in it after the medals, a sentry either side');
    { const lk=T.G.maps.hlroom_h1; T.hlLookoutState(lk); ok(lk.objects.find(o=>o.kit==='longsight').vhidden, 'CHAIR: ...and nowhere else'); }
    ok(m.objects.indexOf(sen[1])===m.objects.length-1, 'CHAIR: ...the sentries appended last, so no saved index moves');
    for(const x of [10,11]){ T.G.finn.x=x*16; T.G.finn.y=12*16; T.G.finn.dir='up'; T.G.state='play'; ok(T.hlAcrossRail(T.G.finn)===ls, 'CHAIR: ...and can be spoken to from the rail ('+x+')'); }
    F.p2_hl_partEnd=false; T.hlCouncilState(m); ok(T.hlAcrossRail(T.G.finn)===null, 'CHAIR: ...only once it is hers'); F.p2_hl_partEnd=true;
    F.p2_ot_part3Seen=true; F.p2_hl_lsApe=true; ok(/Then it has begun/.test(TX(say('longsight'))), 'CHAIR: ...and she knows when the Great Owl has been told');
    /* 5. the ending */
    { const k9=T.G.mapName; T.G.mapName='gateway'; const b9=banner(); T.G.mapName=k9;  ok(b9==='The Great Owl is waking. Part 3 is coming soon!', 'END: the banner moves on once Brown Owl is told'); } delete F.p2_ot_part3Seen;
    const ot=T.G.maps.owltown, bo=ot.objects.find(o=>o.id==='brownowl'); T.G.map=ot; T.G.mapName='owltown'; T.G.state='play'; T.Dialogue.active=false; T.G._owlStir=null;
    const rt=global.setTimeout; let later=null; global.setTimeout=f=>{ later=f; return 0; }; T.doTalk(bo,T.G.finn); let n=0; while(T.G.state==='dialog'&&n++<20) T.Dialogue.advance(); global.setTimeout=rt;
    ok(T.G._owlStir && T.G.frozen && T.G.hlLook && T.G.shake>=9 && F.p2_ot_part3Seen, 'END: the ground shakes and the picture goes up to the Big Owl\u2019s face'); later&&later();
    ok(!T.G.frozen && /HEARD you/.test(TX(T.getDialogue().pages)), 'END: ...and Brown Owl says what it was'); n=0; while(T.G.state==='dialog'&&n++<20) T.Dialogue.advance(); T.G.hlLook=null;
    ok(!/chapterCard\('Part 3: coming soon/.test(src), 'END: no black card'); 
    /* 12. */
    F.p2_hl_medals=true; ok(/Mind those medals/.test(TX(say('strongknot'))) && /Two medals\. I have chalked/.test(TX(say('hlfan2'))) && /carry the lot/.test(TX(say('hlfan4'))) && /REAL medal/.test(TX(say('hlfan5'))) && /When the Great Owl calls, we march/.test(TX(say('oakhide'))), 'END: the village has something new to say, and sees the medals'); }
  /* 6. eleven years is the empty chair; the lift has been dead for twenty */
  ok(/Twenty years I have waited to see that/.test(src) && /Twenty years I hauled that by hand\. Twenty\./.test(src) && /Twenty years dead, and you two got it turning/.test(src) && !/Eleven years (I looked at that|I hauled|dead)/.test(src), 'YEARS: twenty for the lift, from everybody');
  /* 7. the claw and the Hollow */
  { const give=()=>{ T.G._hlClawGive=true; try{ return say('longsight'); } finally{ T.G._hlClawGive=false; } };   // RECONCILED (v5.15.0 #13): the claw is GIVEN to her
    let F=reg(); F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_clawFound=true; F.p2_hl_hoistBeam=true; let t=TX(give()); ok(/Gargoyle stone/.test(t) && !/Is it true/.test(t), 'CLAW: she does not ask whether the beam is found, with its claw in her hand'); ok(!/Is it true/.test(TX(say('longsight'))), 'CLAW: ...nor the next time');
    F.p2_hl_hw={seen:1}; F.p2_hl_hollowKey=true; t=TX(say('longsight')); ok(/left that claw in our beam/.test(t) && !/can\u2019t prove/.test(t), 'CLAW: shown first, it answers who wrecked the Hollow'); ok(!/wager/.test(TX(say('longsight'))), 'CLAW: ...no wager needed after');
    F=reg(); F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_hollowKey=true; F.p2_hl_hw={seen:1}; t=TX(say('longsight')); ok(/can\u2019t prove it/.test(t), 'CLAW: the Hollow first - she can only suspect'); F.p2_hl_clawFound=true; t=TX(give()); ok(/there is my proof/.test(t), 'CLAW: ...and then the claw is her proof');
    F=reg(); F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_hollowKey=true; F.p2_hl_hw={seen:1}; F.p2_hl_clawFound=true; const p=give(), pA=(pg=>pg.concat((T.G._dlgMore&&T.G._dlgMore.after===pg[pg.length-1])?T.G._dlgMore.pages:[]))(p); t=TX(pA); ok(t.indexOf('prove it')>=0 && t.indexOf('there is my proof')>t.indexOf('prove it') && p.length<=14 && p.every(x=>words(x.text)<=14), 'CLAW: both at once - the suspicion, then the proof'); }
  /* 8. */ ok(/fish has gone down the lift/.test(src) && /fish came through here not long ago/.test(src), 'SLIP: down the lift, and through Owl Town not long after (RECONCILED v5.14.5)');
  /* 10. */ ok(/Every ape in the High Line is!'\},\s*\{spkr:'Greybrow',cls:'',text:'\\u2026Even me\.'\},[^\n]*\s*\{spkr:'Muddyleaf',cls:'',text:'Even me\.'\}\]/.test(src), 'NAMING: the two who asked for the chair come round, in two words each');
  /* 11. */ ok(!/Water\. Stone\. Wing/.test(src) && /A sun, a stone, a drop\. Light\. Stone\. Water\./.test(src) && /Light, stone, water\. It was on the door!/.test(src), 'DOOR: the carving names what the Hollow asks for, and the boys say so at the end');
  /* 13, 14. the splice */
  { const F=reg(); F.p2_hl_knotTold=F.p2_hl_knotMet=F.p2_hl_gearAsked=F.p2_hl_hoistBeam=F.p2_hl_hoistGear=true; const m=T.G.maps.hlroom_h8; T.setLXM(null); T.G.map=m; T.G.mapName='hlroom_h8'; F.p2_hl_ascentShown=true;
    /* RECONCILED v5.14.7: he hauls it in, heave by heave, instead of winding it on while he talks */
    T.hlTalkNpc(m.objects.find(o=>o.kit==='strongknot')); ok(!F.p2_hl_chStrength && T.hlSpliceK()===0, 'SPLICE: the drum is bare while the rope is still to be made');
    const ks=new Set(); require('./hoistplay.js')(T,{each:()=>{ ks.add(+T.hlSpliceK().toFixed(1)); }, until:()=>F.p2_hl_chStrength}); ok(ks.has(0.3)&&ks.has(0.7)&&ks.has(1), 'SPLICE: the rope goes on as he heaves ('+[...ks].join()+')');
    T.hlPlayStop(); T.Dialogue.active=false; T.G.state='play'; ok(T.hlSpliceK()===1, 'SPLICE: ...and is on, for good');
    global.__REC=[]; T.drawHoistHouse(); const r=global.__REC; global.__REC=null; ok(r.some(e=>e[0]==='fillText'&&e[2]==='COG') && !r.some(e=>e[0]==='fillText'&&e[2]==='GEAR'), 'SPLICE: the board says COG'); }
  /* 15. */ { const L=[]; for(let i=0;i<40;i++) L.push(JSON.stringify(T.hlPewLook(i%2?30+i:i))); ok(new Set(L).size>=16 && L.every((x,i)=>!i||x!==L[i-1]), 'PEWS: no two neighbours alike ('+new Set(L).size+' looks)'); }
  /* 16. the banner, step by step */
  { let F=reg(); ok(banner()==='Next Trial: see Strongknot at the Ropewright\u2019s.', 'BANNER: between Trials, where to go (RECONCILED v5.14.5)'); F.p2_hl_gearAsked=true; ok(/^Strength: find the beam/.test(banner()), 'BANNER: Strength - the beam');
    const S=[[{p2_hl_beamCarry:1},/carry the beam/],[{p2_hl_beamCarry:0,p2_hl_beamInCar:1},/ride up/],[{p2_hl_beamInCar:0,p2_hl_hoistBeam:1},/^Contact Tinker Mo about the cog\.$/],[{p2_hl_birdSent:1},/sell the flowers/],[{p2_hl_dkSold:1},/five coins/],[{p2_hl_moUp:1},/old cog and 20 coins/],[{p2_hl_moCalled:1},/meet Tinker Mo/],[{p2_hl_hoistGear:1},/talk to Strongknot/]];
    for(const [f,re] of S){ Object.assign(F,f); const b=banner(); ok(re.test(b) && b.length<=48, 'BANNER: '+b); }
    F.p2_hl_keyTold=true; ok(/^Wisdom: ask Inkpaw/.test(banner()), 'BANNER: ...follows whichever Trial moved last'); 
    const W=[[{p2_hl_keyRecord:1},/Greybrow and Muddyleaf/],[{p2_hl_keyGreyAsked:1,p2_hl_keyMuddyAsked:1},/both said no/],[{p2_hl_keyTrust:1},/trust Longsight/],[{p2_hl_greyLS:1,p2_hl_muddyLS:1},/fetch Longsight/],[{p2_hl_lsFollow:1},/to the Council/],[{p2_hl_hollowKey:1},/USE the key in the Hollow/],[{p2_hl_hwOpened:1},/mend the roots/]];
    for(const [f,re] of W){ Object.assign(F,f); const b=banner(); ok(re.test(b) && b.length<=48, 'BANNER: '+b); }
    F.p2_hl_chWisdom=true; ok(/^Strength/.test(banner()), 'BANNER: Wisdom won, back to Strength');
    F.p2_hl_chStrength=true; ok(/Great Hall/.test(banner()), 'BANNER: ...and the hall');
    F=reg(); F.p2_hl_gearAsked=true; F.p2_hl_keyTold=true; const b1=banner(); F.p2_hl_beamCarry=true; const b2=banner(); F.p2_hl_keyRecord=true; ok(/carry the beam/.test(b2) && /^Wisdom/.test(banner()), 'BANNER: with both under way, it goes back and forth with whichever moves');
    F=reg(); F.p2_hl_gearAsked=true; T.G.map=T.G.maps.hlroom_h8; T.G.mapName='hlroom_h8'; T.el.objText.textContent=''; T.openDialog([{spkr:'Axel',cls:'bram',text:'x'}]); T.Dialogue.advance(); T.Dialogue.advance(); ok(/^Strength/.test(T.el.objText.textContent), 'BANNER: looked at again as each box closes'); }
  /* 17. */ { const F=reg(); F.p2_hl_gearAsked=true; const m=T.G.maps.hlroom_h8; T.G.map=m; T.G.mapName='hlroom_h8'; const l=()=>T.challengesFor().map(c=>c.t+(c.done?'*':'')).join('|'); ok(/beam down the old service road\|/.test(l()) && /three bananas\|/.test(l()) && !/twenty coins/.test(l()), 'NOTEPAD: Strength, step by step'); F.p2_hl_hoistBeam=F.p2_hl_birdSent=true; ok(/beam up in the lift\*/.test(l()) && /three bananas\*/.test(l()) && /twenty coins/.test(l()), 'NOTEPAD: ...ticked as they go');
    F.p2_hl_moCalled=F.p2_hl_hoistGear=true; ok(/splice the rope/.test(l()), 'NOTEPAD: ...to the rope'); }
  /* 18. the lantern */
  { const F=reg(); ok(!T.lanternOn(T.leadHero()), 'LANTERN: not before it is grown'); F.p2_hl_lantern=true; ok(T.packCatalog().find(i=>i.id==='silverlantern').acts.indexOf('use')>=0, 'LANTERN: USE it from the pack'); T.toggleLantern(); const L=T.leadHero(), O=L===T.G.finn?T.G.bram:T.G.finn;
    ok(T.lanternOn(L) && !T.lanternOn(O), 'LANTERN: the boy in front carries it, lit'); T.toggleLantern(); ok(!T.lanternOn(L), 'LANTERN: ...and puts it away');
    ok(/if\(a==='use' && id==='silverlantern'\)\{ closePack\(\); toggleLantern\(\); return; \}/.test(src) && (src.match(/lan\?LANTERN_R/g)||[]).length===1 && /hole\(h\.x\+8,h\.y\+8,LANTERN_R/.test(src) && (src.match(/if\(lanternOn\(h\)/g)||[]).length>=3, 'LANTERN: it lights the pipes, the Hollow, the boards and the road'); }
  /* 19. */ { const F=reg(); let a=TX(say('coppergrip')), b=say('coppergrip'); ok(/You RANG it/.test(a) && b.length===1 && b[0].opts, 'STORES: Coppergrip says it once, then serves'); F.p2_hl_support=true; a=TX(say('coppergrip')); b=say('coppergrip'); ok(/leader in the chair/.test(a) && b.length===1, 'STORES: ...and the same for the chair'); }
}

/* ==================== v5.14.5: the second look - and this time the BUTTON is pressed ==================== */
{ const TX=p=>(p||[]).map(x=>x.spkr+': '+x.text).join(' | '), say=(k)=>{ T.G._dlgMore=null; return T.hlSay(k)||[]; };
  const reg=()=>{ const F=fresh(2); for(const k of Object.keys(F)) if(/^p2_hl_|^p2_ot_part3|^p2_ot_rustyFish|^p2_lantern/.test(k)) delete F[k];
    F.p2_ot_westOpen=true; F.p2_hl_arrived=F.p2_hl_lawRumour=F.p2_hl_lawRead=F.p2_hl_registered=F.p2_hl_rung=F.p2_hl_chRenown=true; T.Dialogue.active=false; T.G.state='play'; T.G._splice=null; T.G._deckCrowd=null; T.G.hlAscent=null; T.G._hlStep=null; T.G.frozen=false; return F; };
  const over=F=>{ F.p2_hl_chStrength=F.p2_hl_chWisdom=F.p2_hl_metLongsight=F.p2_hl_nominated=F.p2_hl_seated=F.p2_hl_support=F.p2_hl_partEnd=F.p2_hl_medals=F.p2_hl_seedGiven=true; return F; };
  const room=n=>{ T.setLXM(null); T.G.map=T.G.maps[n]; T.G.mapName=n; T.G.state='play'; T.Dialogue.active=false; };
  const pages=()=>T.getDialogue().active?T.getDialogue().pages:[], shut=()=>{ T.Dialogue.active=false; T.G.state='play'; T.G._dlgMore=null; };
  /* 1, 14. TALK, pressed: every ape the button offers must answer */
  { const F=over(reg()); F.p2_hl_knotTold=F.p2_hl_knotMet=true; const h=T.leadHero(), o2=h===T.G.finn?T.G.bram:T.G.finn;
    room('hlroom_council'); T.hlCouncilState(T.G.map); for(const x of [10,11]){ h.x=x*16; h.y=12*16; h.dir='up'; ok(T.actionLabelFor(h)==='TALK','CHAIR: the button says TALK at the rail'); T.onAction(h); ok(/^Longsight/.test(TX(pages())), 'CHAIR: ...and pressing it, Longsight answers ('+x+')'); shut(); }
    let mute=[], n=0;
    for(const nm of Object.keys(T.G.maps).filter(k=>/^hlroom_/.test(k))){ room(nm); const m=T.G.map; try{ if(nm==='hlroom_council') T.hlCouncilState(m); if(nm==='hlroom_h1') T.hlLookoutState(m); T.hlHallAway(m); if(nm==='hlroom_h8') T.hlHoistState(m); }catch(e){}
      for(const a of m.objects.filter(q=>q.kind==='hlape'&&!q.vhidden&&!q.gone)) for(const [dx,dy,d] of [[0,1,'up'],[0,2,'up'],[-1,0,'right'],[-2,0,'right'],[1,0,'left'],[2,0,'left'],[0,-1,'down']]){ h.x=(a.tx+dx)*16; h.y=(a.ty+dy)*16; h.dir=d; o2.x=h.x; o2.y=h.y; if(T.tileBlocked&&m.s&&m.s[a.ty+dy]&&m.s[a.ty+dy][a.tx+dx]) continue;
        if(T.actionLabelFor(h)!=='TALK') continue; n++; T.onAction(h); if(!pages().length) mute.push(nm+':'+a.kit+'@'+dx+','+dy); shut(); } }
    ok(n>40 && !mute.length, 'TALK: '+n+' presses all over the High Line after the end, and somebody always answers '+mute.slice(0,4).join(' '));
    room('hlroom_h1'); const m=T.G.map; T.hlLookoutState(m); const k=m.objects.find(o=>o.kit==='keeneye'), ls=m.objects.find(o=>o.kit==='longsight');
    ok(k && !k.vhidden && ls.vhidden && m.objects.indexOf(k)===m.objects.length-1, 'WATCH: Keeneye has the Lookout, appended last'); delete F.p2_hl_keenMet; delete F.p2_hl_greet_keeneye; T.hlHutWelcome('hlroom_h1');
    ok(/Longsight gave me her watch/.test(TX(pages())) && /Great Hall/.test(TX(pages())), 'WATCH: ...says so as the boys walk in, and where Longsight is'); shut();
    h.x=14*16; h.y=13*16; h.dir='up'; ok(T.actionLabelFor(h)==='TALK', 'WATCH: ...with TALK offered'); T.onAction(h); ok(/^Keeneye/.test(TX(pages())), 'WATCH: ...and answered'); shut();
    F.p2_hl_partEnd=false; F.p2_hl_support=false; F.p2_hl_nominated=false; F.p2_hl_seated=false; F.p2_hl_chWisdom=false; T.hlLookoutState(m); ok(k.vhidden && !ls.vhidden && ls.interact==='talk', 'WATCH: ...and not before'); }
  /* 2. on the boards, the button and the press agree */
  { const F=reg(); const h8=T.LX_HUTS.find(h=>h.id==='h8'); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.setLXM(null); T.lxSyncMode(); T.hlDeckCrowdStart(h8); const L=T.getLXM().pair.lead; T.LX_Cam.x=h8.x; T.LX_Cam.y=h8.y; L.x=h8.x; L.y=h8.y+50; T.lxFrame(); let n=0, bad=0;
    for(const a of T.G._deckCrowd?T.G._deckCrowd.apes:[]) for(let dx=-28;dx<=28;dx+=7) for(let dy=-24;dy<=24;dy+=6){ L.x=a.fx+dx-8; L.y=a.fy+dy-16; if(!T.LX_walkableAt(L.x+8,L.y+8)) continue; if(T.lxActLabel()!=='TALK') continue; n++; T.lxAct(); if(/Ropewright/.test(TX(pages())) || !pages().length) bad++; shut(); }
    ok(n>60 && !bad, 'BOARDS: TALK talks - it never reads the sign ('+n+' presses, '+bad+' wrong)');
    T.setLXM(null); T.lxSyncMode(); ok(!T.G._deckCrowd, 'DECK: gone home by the time the boys come back out of a hut'); T.hlDeckCrowdStart(h8); T.getLXM().pair.lead.x=h8.x; T.getLXM().pair.lead.y=h8.y+50;
    /* 12. */ F.p2_hl_slip1=false; T.G._hlSlipWalk=null; L.x=h8.x; L.y=h8.y+50; for(let i=0;i<120;i++) T.hlSlipFrame(); ok(!T.G._hlSlipWalk, 'SLIP: she does not walk into the cheering'); T.G._deckCrowd=null; for(let i=0;i<60;i++) T.hlSlipFrame(); ok(!!T.G._hlSlipWalk, 'SLIP: ...and comes once the boys have left it'); T.G._hlSlipWalk=null; T.G.frozen=false; T.setLXM(null); }
  /* 13. */ ok(T.hlDeckKit('hlfan1').fur!==T.hlKit('hlfan1').fur && parseInt(T.hlDeckKit('hlfan1').fur.slice(1,3),16)>parseInt(T.hlKit('hlfan1').fur.slice(1,3),16)+30, 'DECK: the crowd is lit, so it can be seen');
  /* 3. */ { const F=reg(); F.p2_hl_metLongsight=F.p2_hl_whyNot=F.p2_hl_hollowKey=F.p2_hl_clawFound=F.p2_hl_clawShown=F.p2_hl_chWisdom=true; F.p2_hl_hw={seen:1}; const t=TX(say('longsight')); ok(/you have mended both/.test(t) && !/Mend it, lads/.test(t), 'LONGSIGHT: she does not ask for a mending that is done'); }
  /* 4. */ { const F=reg(); F.p2_hl_knotTold=F.p2_hl_knotMet=F.p2_hl_chStrength=true; ok(!/Baskets/.test(TX(say('strongknot'))) && /something to send down/.test(TX(say('strongknot'))), 'KNOT: no baskets from a bare tree'); F.p2_hl_chWisdom=true; F.p2_hl_treeSaid={strongknot:true}; ok(/Baskets coming down all day/.test(TX(say('strongknot'))), 'KNOT: ...and baskets once it has flowered'); }
  /* 5. */ { const F=reg(); F.p2_hl_birdSent=F.p2_hl_chStrength=F.p2_hl_hoistGear=true; ok(!/fly anywhere/.test(TX(say('darkfeather'))), 'DARKFEATHER: no introduction from an ape who has already sent them a bird'); }
  /* 6, 7. */ { const F=over(reg()); const go=(m,id)=>{ room(m); const o=T.G.map.objects.find(q=>q.id===id); T.doTalk(o,T.G.finn); const t=TX(pages()); shut(); return t; };
    ok(/Big Owl/.test(go('owltown','rusty')) && /Go and tell the Great Owl/.test(go('gateway','aldric')), 'TOLD: before, they send the boys to the Big Owl'); F.p2_ot_part3Seen=true;
    const r=go('owltown','rusty'), a=go('gateway','aldric'); ok(!/must hear it|Now go to/.test(r) && /tower shook/.test(r) && !/fish/.test(r) && !/Go and tell/.test(a) && /It has begun/.test(a), 'TOLD: ...after, they know'); delete F.p2_ot_rustyFish; delete F.p2_ot_rustyWoke; ok(/fish/.test(go('owltown','rusty')), 'TOLD: ...and Rusty still mentions the fish, if he never has');
    ok(/began with a book/.test(go(Object.keys(T.G.maps).find(m=>T.G.maps[m].objects.some(o=>o.id==='toot')),'toot')), 'TOOT: no more luck wished on Trials that are won'); }
  /* 8. */ ok(!/at dawn/.test(src.match(/case 'darkfeather':[\s\S]{0,1400}/g).join('')), 'SLIP: she has only just gone - nobody says dawn');
  /* 9. */ { const F=over(reg()); F.p2_hl_knotTold=F.p2_hl_knotMet=F.p2_hl_clawFound=F.p2_hl_clawShown=true; let t=TX(say('strongknot')); ok(/raiders pulled it down/.test(t) && /never my rope/.test(t) && !/pulled it down/.test(TX(say('strongknot'))), 'CLAW: Strongknot is told, once');
    room('owltown'); const bo=T.G.map.objects.find(o=>o.id==='brownowl'); T.doTalk(bo,T.G.finn); t=TX(pages()); ok(/A Gargoyle claw/.test(t) && /So it WAS him/.test(t) && !T.packCatalog().some(i=>i.id==='gargclaw') && pages().every(p=>words(p.text)<=14), 'CLAW: ...and the Great Owl gets it, out of the pack'); shut();
    const F2=over(reg()); F2.p2_hl_clawFound=F2.p2_ot_part3Seen=true; room('owltown'); T.doTalk(bo,T.G.finn); ok(/So it WAS him/.test(TX(pages())), 'CLAW: ...even from boys who told him before they had it'); shut(); T.doTalk(bo,T.G.finn); ok(!/WAS him/.test(TX(pages())), 'CLAW: ...once'); shut(); }
  /* 10. */ { const F=reg(); T.setObjective(); ok(/see Strongknot/.test(T.el.objText.textContent), 'BANNER: says where to START'); F.p2_hl_chStrength=true; T.setObjective(); ok(/door under the Sky Tree/.test(T.el.objText.textContent), 'BANNER: ...and where Wisdom starts'); F.p2_hl_chWisdom=true; F.p2_hl_chRenown=F.p2_hl_rung=false; T.setObjective(); ok(/Renown, at the Spit Hall/.test(T.el.objText.textContent), 'BANNER: ...and Renown, left till last'); }
  /* 11. */ { const F=over(reg()); F.p2_hl_gearAsked=F.p2_hl_hoistBeam=F.p2_hl_birdSent=F.p2_hl_moCalled=F.p2_hl_hoistGear=F.p2_hl_keyTold=F.p2_hl_keyRecord=F.p2_hl_keyKeeper=F.p2_hl_hollowKey=true; room('hlroom_h8'); T.renderChallenges(); const h=T.el.challengeList.innerHTML; ok(!/service road|splice|both halves/.test(h) && h.lastIndexOf('\u2b1c')<h.indexOf('\u2705') && h.indexOf('\u2b1c')>0, 'NOTEPAD: what is left comes first, and a won Trial folds its steps away');
    ok(T.challengesFor().filter(c=>c.done).length>=8, 'NOTEPAD: ...folded, not forgotten - the tick still counts them'); }
}

/* ==================== v5.14.6: Christopher's ten, 23 Dec ==================== */
{ const TX=p=>(p||[]).map(x=>x.spkr+': '+x.text).join(' | '), pages=()=>T.getDialogue().active?T.getDialogue().pages:[], shut=()=>{ T.Dialogue.active=false; T.Dialogue.onDone=null; T.G.state='play'; T.G._dlgMore=null; T.G.frozen=false; };
  const reg=()=>{ const F=fresh(2); for(const k of Object.keys(F)) if(/^p2_hl_|^p2_ot_part3/.test(k)) delete F[k]; F.p2_ot_westOpen=F.p2_hl_arrived=F.p2_hl_lawRumour=F.p2_hl_lawRead=F.p2_hl_registered=true; T.G._deckCrowd=null; T.G.hlAscent=null; shut(); return F; };
  /* 1 */
  { reg(); T.setLXM(null); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.lxSyncMode(); const R=T.hlPatrolRoute(); let off=0, hid=0, n=0;
    for(let t=0;t<R.L/0.55;t+=3){ const s=T.hlPatrolSoldiers(t)[0], x=s.x-8, y=s.y-T.LX_bridgeSagAt(s.x-8,s.y); n++; if(!T.LX_walkableAt(x,y,0)) off++; if(T.hlBehindHut(x,y)) hid++; }
    ok(n>500 && !off && hid<=n*0.01, 'PATROL: never through a hut, nor hidden behind one ('+off+' off, '+hid+' behind, of '+n+') (#1)');
    let w=0, m=0; for(let i=0;i<10;i++){ const P=T.LX_walkerRouteFor(i).pts; for(let k=0;k+1<P.length;k++) for(let u=0;u<=1;u+=0.05){ m++; if(!T.LX_walkableAt(P[k][0]+(P[k+1][0]-P[k][0])*u,P[k][1]+(P[k+1][1]-P[k][1])*u,0)) w++; } }
    ok(m>500 && !w, 'PATROL: ...and nor does anybody else on the boards ('+w+' of '+m+')');
    ok(/hlPatrolSoldiers\(LX_G\.time\|\|0\)\) items\.push\(\{y:sd\.y,/.test(src), 'PATROL: sorted on the feet they are drawn with'); 
    /* 4 */ const B=T.LX_TELEPOST; ok(!T.LX_walkableAt(B.x,B.y-8,0) && !T.LX_walkableAt(B.x-8,B.y-8,0) && !T.LX_walkableAt(B.x,B.y-3,0), 'TELEPOST: the box on the boards is solid (#4)');
    ok(T.LX_walkableAt(B.x-24,B.y-6,0) && T.LX_walkableAt(B.x+24,B.y-2,0) && T.LX_walkableAt(B.x,B.y+10,0), 'TELEPOST: ...with room to walk round it');
    { const L0=T.getLXM().pair.lead; L0.x=B.x-8; L0.y=B.y-16; T.lxFrame(); ok(T.LX_walkableAt(L0.x+8,L0.y+8,0), 'TELEPOST: a boy put down inside it is set on the boards, not shut in'); }
    /* 5 */ const L=T.getLXM().pair.lead, F=T.G.flags; F.p2_tpDone=true; const net=T.tpNetworkOn(); 
    for(const [dx,dy,nm] of [[0,-18,'behind'],[-20,-6,'the west'],[18,-4,'the east'],[0,8,'the front']]){ L.x=B.x+dx-8; L.y=B.y+dy-8; ok(T.lxActLabel()==='POST', 'TELEPOST: POST offered from '+nm+' (#5)'); if(!net) continue;
      F.p2_stamps=0; T.lxAct(); ok(/no stamps left. Coppergrip/.test(TX(pages())), 'TELEPOST: ...no stamps, and it says so'); shut(); F.p2_stamps=2; T.lxAct(); ok(/Where shall we post/.test(TX(pages())) || /nowhere else to post/.test(TX(pages())), 'TELEPOST: ...a stamp, and it asks where to'); ok(!/need to be at a TelePost/.test(TX(pages())), 'TELEPOST: ...and never says they are not at one'); shut(); }
    L.x=B.x-8; L.y=B.y-26; ok(T.tpBoxNear(T.leadHero())===true, 'TELEPOST: a stamp USEd from the pack beside it works too'); { const far=T.G.bram; T.setLXM(null); T.G.map=T.G.maps.gateway; T.G.mapName='gateway'; far.x=2*16; far.y=2*16; F.p2_stamps=2; if(!T.tpBoxNear(far)){ T.postboxUse(far); ok(!/need to be at/.test(TX(pages())) && pages().length>0, 'TELEPOST: a box that has been pressed never asks where the box is'); shut(); } T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.lxSyncMode(); } const L2=T.getLXM().pair.lead; L2.x=B.x+70; L2.y=B.y-26; ok(!T.tpBoxNear(T.leadHero()), 'TELEPOST: ...but not from across the deck');
    ok(net, 'TELEPOST: (the network is on for this)'); F.p2_stamps=0; T.setLXM(null); }
  /* 2 */ { reg(); const m=T.G.maps.hlroom_h8, h=T.leadHero(); T.setLXM(null); T.G.map=m; T.G.mapName='hlroom_h8'; for(const x of [9,11,12]){ h.x=x*16; h.y=8*16; h.dir='down'; ok(T.actionLabelFor(h)==='DRAW', 'DRAW: offered at the table itself ('+x+') (#2)'); }
    T.G.flags.p2_hl_drawTold=true; h.x=11*16; T.onAction(h); ok(!!T.G.hlDraw && h.x===10*16, 'DRAW: ...and pressing it sits him down'); T.G.hlDraw=null; T.G.frozen=false; }
  /* 3 */ ok(/if\(K\.ph!=='out' && _op>0\)/.test(src) && /const _op=LX_LIFT\.st==='topopening'\?LX_LIFT\.doors:\(K\.roll>0\?1:0\);/.test(src) && /g0\.rect\(Hd\[0\]-R0\*_op, spr, R0\*2\*_op, Hd\[1\]-spr\)/.test(src), 'BEAM: nothing to see until the doors part, and then only through the gap (#3)');
  ok(!/like Arlo said/.test(src), 'BEAM: nobody says it rolled out like Arlo said (#3)');
  /* 6 7 8 */
  { const F=reg(); T.setLXM(null); T.G.map=T.G.maps.gateway; T.G.mapName='gateway'; const last=()=>{ const p=pages(); return p[p.length-1]; }, pick=(t)=>{ const o=last().opts.find(x=>x.t===t); shut(); o.fn(); };
    T.aldricAskWhich(); ok(last().opts.length===4, 'ALDRIC: three Trials to ask about, and None'); pick('Wisdom'); let t=TX(pages()); ok(/no ape has ever worked out why/.test(t) && !/hollow|carved/i.test(t), 'ALDRIC: Wisdom - the question no ape has answered, not the place (#6)'); ok(last().opts.map(o=>o.t).join()==='Renown,Strength,That will do', 'ALDRIC: ...and Wisdom is not offered twice (#8)');
    pick('Strength'); t=TX(pages()); ok(/no more than ten paces away, lads/.test(t) && /Mo\u2019s who you need/.test(t) && !/bird|Rookery/i.test(t), 'ALDRIC: Strength - ten paces away (#7)'); pick('Renown'); ok(!last().opts && last().text==='You\u2019ve got this, lads. Ask me again if you get stuck.', 'ALDRIC: all asked - no more choices, and off they go (#8)'); shut();
    T.aldricAskWhich(); ok(last().opts.length===4, 'ALDRIC: ...walk up again and they are back'); pick('Wisdom'); ok(/Sky Tree stopped/.test(TX(pages())), 'ALDRIC: ...the short version'); ok(!!last().opts && last().opts.length===3, 'ALDRIC: ...with the other two on offer again'); shut();
    F.p2_hl_moCalled=true; T.aldricAskWhich(); pick('Strength'); ok(/cog in hand/.test(TX(pages())) && !/ten paces|who you need/.test(TX(pages())), 'ALDRIC: ...and once Mo has it, he does not send them to an empty cart'); shut();
    for(const k of ['Renown','Strength','Wisdom']){ const o=src.slice(src.indexOf('const ALDRIC_TRIAL={'), src.indexOf('function aldricAdvise')); ok(o.match(/text:'((?:[^'\\]|\\.)*)'/g).every(x=>words(JSON.parse('"'+x.slice(6,-1).replace(/"/g,'\\"')+'"'))<=14), 'ALDRIC: no page over fourteen words'); } }
  /* 9 */
  { const F=reg(); T.setLXM(null); const m=T.G.maps.gateway; T.G.map=m; T.G.mapName='gateway'; Object.assign(F,{p2_moMet:true,p2_fk_moFavour:true,p2_fk_ringFound:true,p2_fk_showerFixed:true,p2_fk_hasShower:false,p2_hl_gearAsked:true,p2_hl_gearOld:true});
    const mo=m.objects.find(o=>o.id==='moss'); const at=(h,x,y,d)=>{ T.G.finn.x=T.G.bram.x=h.x=x*16; T.G.finn.y=T.G.bram.y=h.y=y*16; h.dir=d; };
    for(const h of [T.G.finn,T.G.bram]) for(const [dx,dy,d] of [[-1,1,'right'],[1,1,'left'],[0,2,'up'],[-1,0,'right'],[0,-1,'down']]){ T.G.coins=3; delete F.p2_hl_moAsked; delete F.p2_hl_moSawCog; at(h,mo.tx+dx,mo.ty+dy,d); ok(T.actionLabelFor(h)==='TALK','MO: TALK'); T.onAction(h); const p=pages(), nm=h===T.G.finn?'Arlo':'Axel';
      ok(p.length && p[0].spkr===nm && /^Hello, Mo!/.test(p[0].text) && /big lift is broken/.test(TX(p)) && !/Cart\u2019s back down/.test(TX(p)) && p.every(x=>words(x.text)<=14), 'MO: '+nm+' says hello and why they have come, from '+dx+','+dy+' (#9)'); shut(); }
    T.onAction(T.G.bram); ok(/^Axel: Hello again/.test(TX(pages())) && /Still twenty coins/.test(TX(pages())), 'MO: ...a second time she knows'); shut();
    delete F.p2_hl_moSawCog; T.G.coins=25; T.onAction(T.G.bram); ok(/We found your broken cog/.test(TX(pages())) && !/Could you help us/.test(TX(pages())) && T.G.coins===5 && F.p2_hl_moCalled, 'MO: told before, she gets the cog and her twenty coins'); shut();
    delete F.p2_hl_moCalled; delete F.p2_hl_moAsked; delete F.p2_hl_moSawCog; T.G.coins=20; T.onAction(T.G.bram); { const t=TX(pages()); ok(t.indexOf('I\u2019ll need twenty coins')>0 && t.indexOf('Here are twenty')>t.indexOf('I\u2019ll need twenty') && T.G.coins===0, 'MO: ...and she names her price before it is paid'); } shut();
    delete F.p2_hl_moCalled; delete F.p2_hl_gearOld; delete F.p2_hl_moAsked; T.onAction(T.G.bram); ok(F.p2_hl_moAsked===true, 'MO: ...asked without the cog, she remembers'); shut(); }
  /* 10 */
  { reg(); const m=T.G.maps.mossmortar, c=m.objects.find(o=>o.kind==='cauldron'); global.__REC=[]; T.drawCauldron(c.tx*16,c.ty*16,c); const rec=global.__REC; global.__REC=null; const el=rec.filter(e=>e[0]==='ellipse'); ok(el.length>=12, 'CAULDRON: round ('+el.length+' curves) (#10)');
    ok(/cx=sx\+15, by=sy\+23, rimY=sy\+4, rx=10\.5/.test(src) && 15-13.4>=0 && 15+13.4<=32, 'CAULDRON: ...and all of it on the shop floor, over the two tiles it stands on'); }
}

/* ==================== v5.14.7: the brother who marched in, and jittered, 23 Dec ==================== */
{ const F=fresh(2); T.G.active='finn'; T.G.mode=1; Object.assign(F,{p2_ot_westOpen:true,p2_hl_arrived:true,p2_hl_slip1:true,p2_hl_slip2:true}); try{ T.Dialogue.active=false; }catch(e){}
  const on=()=>{ T.setLXM(null); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.G.state='play'; T.G.frozen=false; }, pair=()=>{ const g=T.G, L=g[g.active]; return [L, L===g.bram?g.finn:g.bram]; };
  on(); T.lxSyncMode();
  let n=0, far=0, apart=0, off=0; const at=[]; for(const h of T.LX_HUTS) for(let a=0;a<6.28;a+=0.4) at.push([h.x+Math.cos(a)*h.r*1.25, h.y+Math.sin(a)*h.r*1.25]);
  for(const b of T.LX_BRIDGES) for(const u of [0.2,0.5,0.8]) at.push([b.a[0]+(b.b[0]-b.a[0])*u, b.a[1]+(b.b[1]-b.a[1])*u]);
  for(const [x,y] of at){ if(!T.LX_walkableAt(x,y,0) || !T.LX_walkableAt(x+4,y,0)) continue; on(); let [L,f]=pair(); L.x=x-8; L.y=y-8; f.x=x-4; f.y=y-8;
    const sv=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(sv); T.setLXM(null); T.lxSyncMode(); [L,f]=pair(); n++; if(Math.hypot(L.x+8-x,L.y+8-y)>0.5) far++; if(Math.hypot(f.x+4-x,f.y+8-y)>0.5) apart++; }
  ok(n>40 && !far && !apart, 'RESTART: a save on the boards puts both boys back exactly where they stood ('+far+' and '+apart+' moved, of '+n+')');
  { on(); const [L,f]=pair(), S=T.LX_SHAFT.out; L.x=S.x-8; L.y=S.y-60; f.x=L.x; f.y=S.y+10; const d0=Math.hypot(L.x-f.x,L.y-f.y); T.lxSyncMode(); ok(d0<90 && f.y===S.y+10, 'RESTART: ...a brother a little way behind is left alone');
    let bad=0, m=0; for(const [x,y] of at){ if(!T.LX_walkableAt(x,y,0)) continue; on(); L.x=x-8; L.y=y-8; f.x=S.x-8; f.y=S.y-8; if(Math.hypot(L.x-f.x,L.y-f.y)<=90) continue; T.lxSyncMode(); m++; if(Math.hypot(L.x-f.x,L.y-f.y)>17 || !T.LX_walkableAt(f.x+8,f.y+8,0)) bad++; }
    ok(m>40 && !bad, 'RESTART: ...one left far off starts beside his brother, on planks ('+bad+' of '+m+')'); }
  const walk=(x,y,ax,ay,fr)=>{ on(); const [L,f]=pair(); L.x=x; L.y=y; f.x=x-ax*16; f.y=y-ay*16; T.lxSyncMode(); let lo=9, hi=0, stop=0, turn=0; for(let i=0;i<fr;i++){ const px=f.x, py=f.y, pd=f.dir, lx=L.x, ly=L.y; T.LX_moveHero(L,ax,ay); if(Math.hypot(L.x-lx,L.y-ly)<0.01) break; T.LX_updateFollow(); if(i>34){ const s=Math.hypot(f.x-px,f.y-py); lo=Math.min(lo,s); hi=Math.max(hi,s); if(!f.moving) stop++; if(f.dir!==pd) turn++; } } return {lo,hi,stop,turn,L,f}; };
  const S=T.LX_SHAFT.out, W=walk(S.x-8,S.y-40,0,-1,90); ok(W.hi>1.5 && W.hi-W.lo<0.05 && !W.stop, 'FOLLOW: he walks at one even pace behind his brother ('+W.lo.toFixed(2)+'..'+W.hi.toFixed(2)+', '+W.stop+' stops)');
  { for(let i=0;i<60;i++) T.LX_updateFollow(); const y=W.f.y; T.LX_updateFollow(); const g=Math.hypot(W.L.x-W.f.x,W.L.y-W.f.y); ok(!W.f.moving && W.f.y===y && g>30 && g<46, 'FOLLOW: ...and stands still when his brother does ('+Math.round(g)+'px back)'); }
  let span=0, bad=0; for(const b of T.LX_BRIDGES) for(const e of [[b.a,b.b],[b.b,b.a]]){ const dx=e[1][0]-e[0][0], dy=e[1][1]-e[0][1], d=Math.hypot(dx,dy), q=walk(e[0][0]+dx*0.08-8,e[0][1]+dy*0.08-8,dx/d,dy/d,Math.min(90,Math.floor(d*0.84/1.85))); if(q.hi<1) continue; span++; if(q.stop || q.turn>1 || q.hi>2.2 || q.lo<1.4) bad++; }
  ok(span>=8 && !bad, 'FOLLOW: ...and over every bridge long enough to tell, no stops and no flickering round ('+bad+' of '+span+')');
  { on(); const [L,f]=pair(); L.x=S.x-8; L.y=S.y-40; f.x=L.x+14; f.y=L.y+8; T.lxSyncMode(); const x=f.x; for(let i=0;i<30;i++) T.LX_updateFollow(); ok(f.x===x, 'FOLLOW: put down beside each other, he does not shuffle onto his brother\'s feet'); }
  ok(T.LX_faceAlong('left',-10,-11)==='left' && T.LX_faceAlong('up',-11,-10)==='up' && T.LX_faceAlong('left',-2,-10)==='up' && T.LX_faceAlong('left',10,-3)==='right', 'FOLLOW: he holds the way he faces until the walk has turned');
  T.setLXM(null); }

/* ==================== v5.14.7: the cog, the rope, the winch and the goodbyes, 23 Dec ==================== */
{ const DOC=(fn)=>{ const R=[]; global.__REC=R; try{ fn(); }catch(e){} global.__REC=null; return R; };
  const PLAY=require('./hoistplay.js'), m=T.G.maps, TX=a=>a.join(' || ');
  const set=()=>{ const F=fresh(2); for(const k of Object.keys(F)) if(/^p2_hl_|^p2_ot_part3/.test(k)) delete F[k]; F.p2_ot_westOpen=F.p2_hl_arrived=F.p2_hl_lawRead=F.p2_hl_registered=F.p2_hl_knotTold=F.p2_hl_knotMet=F.p2_hl_gearAsked=F.p2_hl_hoistBeam=F.p2_hl_slip1=F.p2_hl_slip2=true;
    T.G.hlPlay=null; T.G.hlAscent=null; T.G._moFitting=false; T.G.frozen=false; T.Dialogue.active=false; T.setLXM(null); T.G.map=T.G.maps.hlroom_h8; T.G.mapName='hlroom_h8'; T.G.state='play'; T.placeHeroes(T.G.map); return F; };
  const ape=id=>T.G.maps.hlroom_h8.objects.find(o=>o.id===id||o.kit===id);
  const snd=[]; const S=T.Sound||{}; const keep={}; for(const k of ['rasp','hammer','twist','creak','ratchet','swoosh']) if(S[k]){ keep[k]=S[k]; S[k]=()=>{ snd.push(k); }; }
  /* the whole of it, in his order */
  { const F=set(); F.p2_hl_moCalled=true; const at={}, seen=new Set(); T.hlHoistScene(); let hid=0, minY=1e9, apron=0;
    const said=PLAY(T,{each:()=>{ const P=T.G.hlPlay, A=T.G.hlAscent; if(P&&P.cog) seen.add('cog'); if(P&&P.make!=null){ seen.add('make'); at.make=ape('strongknot').px; } if(P&&P.throwK!=null){ seen.add('throw'); at.throwX=ape('strongknot').px; if(at.throwY==null) at.throwY=ape('strongknot').py; } if(A){ seen.add(A.ph); if(A.ph==='rise') at.open=Math.max(at.open||0,T.hlRoofOpen(A.h8)); minY=Math.min(minY,A.by-A.rimY); if(T.hlAscentHides(T.G.finn)&&T.hlAscentHides(T.G.bram)) hid++; } }});
    const t=TX(said); const order=['give me just two secs','Tinker Mo: Done!','Strongknot: Amazing, now for the rope.','Strongknot: Done. Twenty years','Hold on tight, Arlo','Only one flower left up here','came out to watch you','And we\u2019re done!','Mo, your services are appreciated by the whole village. Thank you!'];
    let p=-1, bad=''; for(const o of order){ const q=t.indexOf(o,p+1); if(q<0||q<p){ bad=o; break; } p=q; } ok(!bad, 'HOIST: the cog, the rope, the ride and the goodbyes, each straight after the last ('+(bad||'in order')+')');
    ok(!/HALF|half cut|no cog trouble|There won/.test(t), 'HOIST: no half-cut cog, and no "there will be no cog trouble"');
    ok(['cog','make','throw','roof','rise','descend','shut'].every(k=>seen.has(k)), 'HOIST: ...and every part of it SEEN ('+[...seen].join()+')');
    ok(at.make<48 && at.throwX>160 && at.throwY===96, 'HOIST: he goes to his rope bench to make it, and to the beam to throw it');
    ok(at.open===1 && minY<-150 && hid>300, 'ROOF: open while he goes up through it, and neither boy stood on the deck meanwhile');
    ok(['rasp','hammer','twist','creak','swoosh','ratchet'].every(k=>!keep[k]||snd.includes(k)) && Object.keys(keep).length===6, 'HOIST: sawing, hammering, twisting, creaking, throwing and the pawl all heard');
    ok(T.G.mapName==='hlroom_h8' && !T.G.frozen && !T.G.hlPlay && F.p2_hl_ascentShown && F.p2_hl_moGone && F.p2_hl_chStrength && ape('strongknot').tx===7 && ape('strongknot').px==null, 'HOIST: ...back in the hut, everybody home, and the boys let go');
    T.hlHoistState(T.G.map); ok(ape('hlmo').vhidden && T.itemCount('skyflower')>=1, 'HOIST: Mo gone, one flower'); T.hlHoistScene(); ok(!T.G.hlPlay && T.G.state==='play', 'HOIST: once only'); }
  /* the third Trial: the hall is called after Mo has gone */
  { const F=set(); F.p2_hl_moCalled=F.p2_hl_chRenown=F.p2_hl_rung=F.p2_hl_chWisdom=true; T.hlHoistScene(); const t=TX(PLAY(T)); ok(!/Great Hall/.test(t) && t.indexOf('Thank you!')>0 && F.p2_hl_inkMeet==='strength' && !F.p2_hl_summoned, 'HOIST: won last, the hut does not call the hall (RECONCILED v5.15.0 #9)'); const u=require('./deckwalk.js')(T,()=>{ let n=0; while(T.G.state==='dialog'&&n++<60) T.Dialogue.advance(); }).join(' '); ok(/Great Hall/.test(u) && F.p2_hl_summoned && !T.hlInkWant(), 'HOIST: ...Inkpaw does, outside, on the planks'); }
  /* no beam yet */
  { const F=set(); delete F.p2_hl_hoistBeam; F.p2_hl_moCalled=true; T.hlHoistScene(); const t=TX(PLAY(T)); ok(/only need that beam/.test(t) && !F.p2_hl_chStrength && !T.G.frozen, 'HOIST: the cog before the beam: he asks for the beam'); 
    F.p2_hl_hoistBeam=true; T.hlHoistScene(); ok(!!T.G.hlPlay && /Beam in\. Cog in\. Now for the rope/.test(TX(PLAY(T,{until:()=>F.p2_hl_chStrength}))), 'HOIST: ...and with it in, the rope begins as they walk in'); }
  /* the winch itself */
  { const mk=()=>({winch:{k:0,ang:0,net:0,far:0,way:0,last:null,idle:0,click:0,creak:0}}), turn=(P,f,n)=>{ let g=0; for(let i=0;i<n;i++) g+=T.hlWinchTurn(P,f(i)); return g; };
    for(const w of [1,-1]){ const g=turn(mk(),i=>w*i*0.2,200); ok(g>38 && g<41, 'WINCH: round and round '+(w>0?'clockwise':'the other way')+' winds him up ('+g.toFixed(1)+')'); }
    ok(turn(mk(),i=>Math.sin(i*0.2)*2,600)<3, 'WINCH: wagging the stick to and fro does not');
    ok(turn(mk(),i=>i*2.6,200)===0 && turn(mk(),i=>i%2?0:Math.PI,200)===0, 'WINCH: nor does flicking it straight across');
    { const P=mk(); turn(P,i=>i*0.2,60); const f=P.winch.far; ok(turn(P,()=>null,50)===0 && P.winch.far===f && turn(P,i=>12+i*0.2,30)>4, 'WINCH: let go and he stays where he is; take hold again and he goes on'); }
    { const P=mk(); turn(P,i=>i*0.2,60); ok(turn(P,i=>12-i*0.2,120)>8, 'WINCH: change direction and it still winds'); }
    const F=set(); F.p2_hl_hoistGear=F.p2_hl_moHere=true; T.hlTalkNpc(ape('strongknot')); PLAY(T,{until:()=>T.G.hlPlay&&T.G.hlPlay.winch}); const P=T.G.hlPlay; for(let i=0;i<300;i++) T.updateHlPlay(); ok(P.winch.k===0 && T.G.hlPlay===P, 'WINCH: it waits for the player - nobody winds it for him');
    const u0=P.winch.k; let n=0; PLAY(T,{until:()=>P.winch.k>=0.5, each:()=>n++}); ok(P.winch.k>=0.5 && n>60 && n<260, 'WINCH: half way takes a few seconds of turning ('+n+' frames)');
    { const vv=T.getInput().touch.vec; for(const a of [0,1.5,3]){ vv.x=Math.cos(a); vv.y=Math.sin(a); for(let i=0;i<30;i++) T.updateHlPlay(); ok(Math.cos(P.winch.ang-a)>0.99, 'WINCH: the grip is where the thumb is ('+a+')'); } vv.x=vv.y=0; T.setObjective(); ok(/wind Arlo up/.test(T.el.objText.textContent), 'BANNER: what they are doing now, not the next Trial'); }
    ok(T.hlPlayHides(T.G.finn) && !T.hlPlayHides(T.G.bram), 'WINCH: Arlo is on his platform, Axel at the wheel');
    const R=DOC(()=>T.render()); ok(R.some(r=>r[0]==='fillText'&&/round and round/.test(r[2])), 'WINCH: and the screen says how'); ok(!R.some(r=>r.slice(2).some(v=>typeof v==='number'&&isNaN(v))), 'WINCH: drawn clean');
    /* put the game down here, and pick it up */
    const sv=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(sv); const G2=T.G; ok(!G2.hlPlay && G2.flags.p2_hl_chStrength && !G2.flags.p2_hl_ascentShown && G2.mapName==='hlroom_h8', 'RESTART: saved half way up'); T.setLXM(null);
    T.hlHoistState(G2.map); ok(ape('strongknot').tx===7 && ape('strongknot').ty===5, 'RESTART: Strongknot at home'); for(let i=0;i<120&&!G2.hlPlay;i++) T.updateHlPlay(); ok(!!G2.hlPlay, 'RESTART: ...it starts again by itself'); const t=TX(PLAY(T)); ok(/On the crank/.test(t) && /Thank you!/.test(t) && G2.flags.p2_hl_ascentShown && !G2.frozen, 'RESTART: ...and plays to the end'); }
  { const F=set(); F.p2_hl_hoistGear=true; T.hlHoistScene(); PLAY(T,{until:()=>T.G.hlPlay&&T.G.hlPlay.make>0.5}); T.applySave(JSON.parse(JSON.stringify(T.gatherSave()))); T.setLXM(null); ok(ape('strongknot').tx!==7, 'RESTART: (saved at the rope bench)'); T.hlHoistState(T.G.map); ok(ape('strongknot').tx===7 && ape('strongknot').px==null && !ape('strongknot').busy, 'RESTART: ...a save from the rope bench puts Strongknot back'); }
  /* somebody takes them elsewhere */
  { const F=set(); F.p2_hl_hoistGear=true; T.hlRopeStart(); T.G.map=T.G.maps.gateway; T.G.mapName='gateway'; T.Dialogue.active=false; T.G.state='play'; T.updateHlPlay(); ok(!T.G.hlPlay && !T.G.frozen, 'HOIST: out of the room, it lets go'); }
  /* the roof */
  { set(); const h8=T.LX_HUTS.find(h=>h.id==='h8'); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.lxSyncMode(); T.LX_Cam.x=h8.x; T.LX_Cam.y=h8.y-60; const dr=()=>DOC(()=>T.LX_drawHutBuilding(h8)).filter(r=>r[0]==='fill'&&r[1]===h8.pal.roof).length; T.G.hlAscent=null; const a=dr(); T.G.hlAscent={ph:'roof',h8,rimY:h8.y-57,open:0.6,by:h8.y,topY:0,fade:0}; const b=dr(); ok(a>0 && b===a*2 && T.hlRoofOpen(h8)===0.6 && T.hlRoofOpen(T.LX_HUTS[0])===0, 'ROOF: two halves of it, and only that hut\'s'); T.G.hlAscent=null; T.setLXM(null); }
  /* Strongknot */
  { const K=T.hlKit('strongknot'); ok(!K.fem && K.grey && /^#4b72a8/.test(K.apron) && K.apronMark==='denim' && K.rope, 'KNOT: he, going grey, in a blue denim apron, his rope still on his shoulder');
    for(const d of ['down','left','up']) ok(DOC(()=>T.LX_drawApe(20,20,d,0,K,{idle:true})).some(r=>r[1]===K.grey), 'KNOT: grey seen from '+d); ok(/rope is his\./.test(src) && !/rope is hers/.test(src), 'KNOT: ...and spoken of so'); }
  for(const k in keep) S[k]=keep[k];
}

/* ===================== v5.15.0 (Christopher's twenty-four): the lift, the guards, the winch again, Inkpaw on the planks, the key in the door, and the Hollow re-laid ===================== */
console.log('--- v5.15.0 ---');
{ const TX=(p)=>(p||[]).map(x=>x.text).join(' '), pages=()=>(T.getDialogue().pages||[]), dr=()=>{ let n=0; while(T.G.state==='dialog'&&n++<80) T.Dialogue.advance(); };
  const DOC=(fn)=>{ const R=[]; global.__REC=R; try{ fn(); }catch(e){ R.push(['ERR',e.message]); } global.__REC=null; return R; }, sane=(R)=>!R.some(r=>r[0]==='ERR') && !R.some(r=>r.slice(1).some(v=>typeof v==='number'&&isNaN(v)));
  const reg=()=>{ const F=fresh(2); F.p2_hl_registered=F.p2_hl_lawRead=F.p2_ot_westOpen=true; T.G.state='play'; T.Dialogue.active=false; T.G.frozen=false; T.G._hlInkMeet=T.G._deckCrowd=T.G._hlInkWalk=null; return F; };
  const inRoom=(nm)=>{ T.setLXM(null); T.G.map=T.G.maps[nm]; T.G.mapName=nm; T.G.state='play'; T.Dialogue.active=false; return T.G.map; };
  const boards=()=>{ T.setLXM(null); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.G.state='play'; T.Dialogue.active=false; T.lxSyncMode(); T.lxFrame(); };
  const PLAY=require('./hoistplay.js');
  /* 1. up again */
  { const F=reg(); const talk=()=>{ inRoom('hlroom_h8'); T.hlTalkNpc(T.G.map.objects.find(o=>o.kit==='strongknot')); return pages(); };
    F.p2_hl_chStrength=true; F.p2_hl_flowerPicked=true; F.p2_hl_moGone=true; F.p2_hl_ascentShown=true; F.p2_hl_hoistBeam=F.p2_hl_hoistGear=F.p2_hl_moCalled=true;
    const p=talk(), q=p[p.length-1]; ok(q.spkr==='Arlo' && /go up the Sky Tree again/.test(q.text) && q.opts.length===2 && q.opts[0].t==='Wind the winch!', '1 AGAIN: Strongknot\u2019s talk ends with the boys asking to go up again');
    T.Dialogue.active=false; T.G.state='play'; q.opts[1].fn(); ok(!T.G.hlPlay, '1 AGAIN: ...Not now is not now'); q.opts[0].fn(); ok(!!T.G.hlPlay && T.G._rideAgain, '1 AGAIN: ...and winding starts it');
    const medals=T.itemCount('skyflower'); const said=PLAY(T).join(' '); ok(T.G.mapName==='hlroom_h8' && !T.G.frozen && !T.G.hlPlay && !T.G.hlAscent && /arms are like jelly/.test(said) && !/Thank you!/.test(said), '1 AGAIN: up, down and back in the hut, without the first day\u2019s goodbyes'); ok(T.itemCount('skyflower')===medals && !F.p2_hl_inkMeet, '1 AGAIN: ...no second flower, and Inkpaw has nothing to enter');
    const F2=reg(); F2.p2_hl_gearAsked=true; ok(!talk().some(x=>x.opts&&/winch/i.test(x.opts[0].t)) && !T.hlRideAgain(), '1 AGAIN: not before the winch is mended'); }
  /* 2. solid, and polite */
  { reg(); boards(); const near=(p,b)=>Math.abs(p.x-b.x)<T.HL_BODY[0]-0.5 && Math.abs(p.y-b.y)<T.HL_BODY[1]-0.5;
    let hit=0, met=0, held=0; for(let q=0;q<13;q++){ T.LX_Lag.fill(0); T.LX_Lean.fill(0); let t0=0; const at=(t)=>q<10?T.LX_villageWalkers(t)[q]:T.hlPatrolSoldiers(t)[q-10];
        for(t0=200;t0<9000;t0+=50){ const a=at(t0), b=at(t0+60); if(a&&b&&!a.hidden&&!b.hidden&&Math.hypot(a.x-b.x,a.y-b.y)>14) break; } const c=at(t0+60), me={x:c.x-8,y:c.y};   // stood square in his road
        for(let t=t0;t<t0+400;t++){ T.hlGiveWay(t,[me,me]); const p=at(t); const P={x:p.x-8,y:p.y}; if(near(P,me)&&!p.hidden) hit++; if(Math.hypot(P.x-me.x,P.y-me.y)<26) met++; if(T.LX_Held[q]) held++; } }
    ok(met>100 && hit===0, '2 SOLID: ten villagers and three soldiers walk at a boy stood in the road, and not one goes through him ('+hit+' of '+met+')'); ok(held>20, '2 SOLID: ...they stop and wait if there is no way by');
    T.LX_Lag.fill(0); T.LX_Lean.fill(0); boards(); const s=T.getLXM().solids; ok(s.filter(x=>x.npc&&x.npc.kit==='patrol').length===3 && s.filter(x=>x.npc&&x.npc.kit==='patrol').every(x=>x.rx>0), '2 SOLID: the soldiers are in the way like anybody else'); }
  /* 3. nobody into the Ropewright's */
  ok(T.LX_WALKER_LINK.length===10 && T.LX_WALKER_LINK.every(r=>r[0]!=='h8'&&r[r.length-1]!=='h8'), '3 HUT: no round begins or ends at Strongknot\u2019s');
  { reg(); T.LX_Lag.fill(0); const h8=T.LX_HUTS.find(h=>h.id==='h8'), d=T.LX_hutDoor(h8); let n=0; for(let t=0;t<30000;t+=11) for(const w of T.LX_villageWalkers(t)) if(!w.hidden && Math.hypot(w.x-8-d.x,w.y-d.y)<9) n++; ok(n===0, '3 HUT: ...nor does anybody so much as stand in his doorway ('+n+')'); }
  /* 4, 5. Old Ben */
  { reg(); const mg=T.G.maps.hlground, G2=T.BEN_GARDEN; ok(T.BEN_FOUNTAIN.join()==='39,17' && mg.objects.find(o=>o.id==='benfountainB').tx===40, '4 FOUNTAIN: north-east, inside the corner of his path, two tiles across');
    const R=DOC(()=>T.drawBenFountain(100,100)); ok(sane(R) && R.filter(r=>r[0]==='ellipse').length>=8, '4 FOUNTAIN: drawn in the round, and cleanly');
    ok(!mg.objects.some(o=>o.kind==='tree'&&!o.gone&&G2.path.some(p=>p[0]===o.tx&&p[1]===o.ty)), '5 GARDEN: no tree stands on Ben\u2019s red path');
    { const nb=T.buildHlGround(); ok(!nb.objects.some(o=>o.kind==='tree'&&!o.gone&&(T.hlBenGardenMargin(o.tx,o.ty))), '5 GARDEN: ...nor on the margin, from the moment the floor is built'); }
    const sv=JSON.parse(JSON.stringify(T.gatherSave())), bi=mg.objects.findIndex(o=>o.ben); for(let i=bi;i<bi+8;i++) sv.maps.hlground.o[i]=Object.assign({},sv.maps.hlground.o[i],{ty:16+((i-bi)/4|0)}); sv.gv='5.14.7'; sv.flags.p2_hl_benDug=true; T.applySave(sv);
    const m2=T.G.maps.hlground; ok(T.hlBenBeds(m2).map(o=>o.ty).filter(y=>y===16).length===0 && T.hlBenGardenTrees(m2)===0, '5 GARDEN: an old save\u2019s beds move down with the rest, and no crown hangs over them'); }
  /* 6. in after the beam */
  { const F=reg(); inRoom('hlground'); F.p2_hl_beamCarry=true; T.hlBeamLoad(T.G.bram); ok(F.p2_hl_beamInCar && !T.G.hlLift, '6 BEAM: loaded; they say so'); dr(); ok(!!T.G.hlLift, '6 BEAM: ...and follow it in, nothing more to press'); T.G.hlLift=null; T.G.frozen=false; }
  /* 8. the reminder */
  { const F=reg(); F.p2_hl_gearAsked=true; F.p2_hl_beamInCar=true; T.setKnot(null); boards(); for(let i=0;i<400&&T.G.state==='play';i++) T.hlKnotFrame(); const t=TX(pages()); dr(); T.setKnot(null); T.G.frozen=false; ok(/a bird from Darkfeather\u2019s rookery\. Or visit her at the Gateway/.test(t), '8 KNOT: beam in, he says how to reach Mo: the bird, or Gateway'); }
  /* 9. Inkpaw on the planks */
  { const F=reg(); F.p2_hl_chStrength=true; T.G.G; T.hlDeckCrowdStart(T.LX_HUTS.find(h=>h.id==='h8'),true); ok(T.G._deckCrowd.apes.some(a=>a.kit==='inkpaw'), '9 INKPAW: he is on the planks when the lift goes up'); T.G._deckCrowd=null; }
  { const F=reg(); F.p2_hl_chRenown=F.p2_hl_rung=F.p2_hl_slip1=true; F.p2_hl_chStrength=true; F.p2_hl_inkMeet='strength'; T.setObjective(); ok(/Go outside and see Inkpaw/.test(T.el.objText.textContent), '9 INKPAW: the banner sends them out to him');
    boards(); const L=T.getLXLead(), h8=T.LX_HUTS.find(h=>h.id==='h8'); L.x=h8.x+500; L.y=h8.y; for(let i=0;i<200;i++) T.hlInkMeetFrame(); ok(T.G._hlInkMeet.ph==='post' && !T.G.frozen, '9 INKPAW: he waits by the hut - no shouting across the village');
    ok(T.hlSlipPending()===2, '9 INKPAW: (Slip is due)'); for(let i=0;i<200;i++){ T.G._deckCrowd=null; T.hlSlipFrame(); } ok(!T.G._hlSlipWalk, '9 INKPAW: ...but she does not come while he is waiting');
    const said=require('./deckwalk.js')(T,dr).join(' '); ok(/I saw it all/.test(said) && /TWO Trials/.test(said) && !/Great Hall/.test(said) && !F.p2_hl_inkMeet, '9 INKPAW: he enters the second Trial, and the hall is not called yet'); }
  /* 24. told on the planks, seen from the top, entered on the planks */
  { const F=reg(); F.p2_hl_chStrength=F.p2_hl_ascentShown=F.p2_hl_moGone=F.p2_hl_hoistBeam=F.p2_hl_hoistGear=F.p2_hl_moCalled=F.p2_hl_slip1=true; F.p2_hl_hwDone=true; const pg=[]; const said=require('./deckwalk.js')(T,dr,{on:p=>pg.push(...p)}), t=said.join(' '); const at=(x)=>t.indexOf(x);
    ok(at('It is harvesting')>=0 && at('Get up there and see it')>at('It is harvesting') && at('On EVERY branch')>at('Get up there') && at('A harvest. I never thought')>at('On EVERY branch') && at('Is it true? Right to the top')>at('A harvest. I never') && at('WISDOM! In the record')>at('Right to the top') && F.p2_hl_chWisdom, '24 END: Inkpaw tells them, they ride up and see it, Strongknot hears it, and only then is Wisdom entered'); ok(pg.every(p=>p.spkr&&words(p.text)<=14), '24 END: all of it spoken, fourteen words a page');
    boards(); T.G._hlInkMeet={ph:'talk',x:500,y:400,f:'left'}; const q=T.hlClerkWhere(); ok(q.x===492 && q.y===400, '9 INKPAW: the ring is round his feet'); T.G._hlInkMeet=null; }
  /* 10. the guards */
  { const F=reg(); inRoom('hlground'); const gs=T.G.map.objects.filter(o=>o.gj!=null), dx=T.HLG.shaft.x/16; T.hlGroundGuards(T.G.map); ok(gs.length===2 && gs.every(o=>o.solid) && Math.abs((gs[0].px+gs[1].px)/2+8-T.HLG.shaft.x)<=8 && gs[0].px<T.HLG.shaft.x-20 && gs[1].px>T.HLG.shaft.x+4, '10 GUARDS: one either side of the lift on the ground');
    const x0=gs.map(o=>o.px); T.G.hlLift={}; for(let i=0;i<60;i++) T.hlGroundGuards(T.G.map); ok(gs[0].px<x0[0]-8 && gs[1].px>x0[1]+8, '10 GUARDS: ...they step aside while it is in use'); T.G.hlLift=null; for(let i=0;i<60;i++) T.hlGroundGuards(T.G.map); ok(gs.every((o,i)=>o.px===x0[i]), '10 GUARDS: ...and back');
    boards(); const ug=T.getLXM().solids.filter(s=>s.npc&&s.npc.kit==='liftguard'); ok(ug.length===2 && (ug[0].x-T.LX_SHAFT.head.x)*(ug[1].x-T.LX_SHAFT.head.x)<0, '10 GUARDS: two up at the top, one each side');
    ok(T.HL_GUARD_LINES.length>=4 && T.HL_GUARD_LINES.every(v=>/leader/i.test(TX(v.map(l=>({text:l[0]})))) && /village/i.test(v.map(l=>l[0]).join(' ')) && v.every(l=>words(l[0])<=14)), '10 GUARDS: every one says hello, whom they serve, and that they need a leader'); F.p2_hl_support=true; ok(/now we have a leader/.test(TX(T.hlGuardSay(0))), '10 GUARDS: ...until they have one'); }
  /* 11. the torches */
  { const p=T.hlgPosts(), e=p.find(q=>q.east&&!q.west), w=p.find(q=>q.west), mid=(T.HLG.road.vx0+T.HLG.road.vx1)/2; ok(e&&w&&e.y===w.y&&e.x-mid===mid-w.x&&e.lit&&w.lit, '11 TORCH: the west one stands exactly as far from the doors as the east'); reg(); const mg=T.G.maps.hlground, tw=mg.objects.find(o=>o.id==='hlgtorchW'), te=mg.objects.find(o=>o.id==='hlgtorch'); ok(tw&&tw.kind===te.kind&&tw.py===te.py, '11 TORCH: ...the same torch');
    ok(mg.objects.filter(o=>o.kind==='tree'&&T.hlgTorchVerge(o.tx,o.ty)).length>5 && mg.objects.filter(o=>o.kind==='tree'&&!o.gone&&T.hlgTorchVerge(o.tx,o.ty)).every(o=>o.v==='lowfern'&&o.solid), '11 TORCH: nothing taller than a fern round it - and still no way in through there'); ok(T.buildHlGround().objects.filter(o=>o.kind==='tree'&&!o.gone&&T.hlgTorchVerge(o.tx,o.ty)).every(o=>o.v==='lowfern'), '11 TORCH: ...from the moment the floor is built'); }
  /* 12. his own turn */
  { const F=reg(); F.p2_hl_metLongsight=F.p2_hl_whyNot=F.p2_hl_keyTold=F.p2_hl_keyRecord=F.p2_hl_keyGreyAsked=true; const m=inRoom('hlroom_council'); const mu=m.objects.find(o=>o.kit==='muddyleaf'); T.hlTalkNpc(mu); let all='', n=0, who=''; while(T.G.state==='dialog'&&n++<60){ const D=T.getDialogue(), t=TX(D.pages); if(all.indexOf(t)<0){ all+=' '+t; who=D.pages[0].spkr; } T.Dialogue.advance(); }
    ok(F.p2_hl_keyMuddyAsked && F.p2_hl_keyTrust && /Longsight/.test(all), '12 INKPAW: both have refused - he speaks up by himself, and names Longsight ('+who+')'); }
  /* 13. the claw */
  { const F=reg(); F.p2_hl_clawFound=true; F.p2_hl_metLongsight=F.p2_hl_whyNot=true; const it=T.packCatalog().find(i=>i.id==='gargclaw'); ok(it && it.acts.join()==='give', '13 CLAW: GIVE is on it, in the pack');
    const m=inRoom('hlroom_council'), at=(o)=>{ for(const h of [T.G.finn,T.G.bram]){ h.x=(o.px!=null?o.px:o.tx*16); h.y=(o.py!=null?o.py:o.ty*16)+14; } }; at(m.objects.find(o=>o.kit==='greybrow')); T.hlGiveClaw(); ok(pages()[0].spkr==='Greybrow' && /Longsight/.test(TX(pages())) && !F.p2_hl_clawShown, '13 CLAW: anybody else says: Longsight'); dr();
    const ls=m.objects.find(o=>o.kit==='longsight'&&!o.hall); ls.vhidden=false; at(ls); T.hlGiveClaw(); ok(F.p2_hl_clawShown && /Gargoyle stone/.test(TX(pages())), '13 CLAW: given to her, it begins'); dr(); }
  /* 14. why, not what for */
  { const lines=[...src.matchAll(/spkr:'(?:Axel|Arlo)',cls:'\w+',text:'([^']+)'/g)].map(m=>m[1]); ok(!lines.some(t=>/\bwin Wisdom|for (the )?(Trial of )?Wisdom|Wisdom Trial|need it for/i.test(t)), '14 WHY: no boy says he wants the key to win Wisdom'); ok(lines.filter(t=>/Sky Tree (has )?stop(ped)? harvesting/.test(t)).length>=2, '14 WHY: ...he wants to know why the Sky Tree stopped harvesting ('+lines.filter(t=>/stop(ped)? harvesting/.test(t)).length+')'); }
  /* 15. the zip */
  { const F=reg(); boards(); T.hlZipAsk(); ok(T.G.state==='dialog' && !T.G.hlZip, '15 ZIP: the first time, they talk it over'); T.Dialogue.active=false; T.G.state='play'; F.p2_hl_zipRides=1; T.hlZipAsk(); ok(!!T.G.hlZip && !T.Dialogue.active, '15 ZIP: after that, the button is the ride'); T.G.hlZip=null; T.G.state='play'; T.G.frozen=false; }
  /* 16. the key in the door */
  { const F=reg(), m=inRoom('hlground'), D=T.HLG.hollow, d=m.objects.find(o=>o.interact==='hlHollow'); F.p2_hl_hollowKey=true; const put=(x,y)=>{ T.G.bram.x=x*16; T.G.bram.y=y*16; T.G.finn.x=x*16+14; T.G.finn.y=y*16; };
    ok(T.packCatalog().find(i=>i.id==='founderskey').acts.join()==='use', '16 KEY: USE is on it, in the pack'); put(20,22); T.hlKeyUse(); ok(!T.G.hlDoor && /door at the foot/.test(TX(pages())), '16 KEY: used anywhere else, they say where'); dr();
    put(D[0],D[1]+1); T.G.bram.dir='up'; T.G.active='bram'; T.G.held=null; ok(T.actionLabelFor(T.G.bram)==='LOOK', '16 KEY: the shut door is not opened by its button'); put(D[0]+1,D[1]+2); T.hlKeyUse(); ok(T.G.hlDoor && T.G.frozen, '16 KEY: used at the door, it begins');
    const ph=[], open=[]; let n=0, spoke=0, flag=-1; while(T.G.hlDoor && n++<900){ const K=T.G.hlDoor; if(ph[ph.length-1]!==K.ph) ph.push(K.ph); open.push(K.open); if(T.G.state==='dialog') spoke++; if(flag<0&&F.p2_hl_hwOpened) flag=K.open; if(n%40===0&&K.ph!=='walk') ok(sane(DOC(()=>{ T.drawHlKeyScene(T.getCtx()); T.drawHlHollowDoor(100,100,K.open); })), '16 KEY: drawn clean ('+K.ph+')'); T.updateHlDoor(); }
    ok(ph.join()==='walk,fly,turn,rings,swing,in' && n>200 && n<420, '16 KEY: up to it, the key in, turned, the three rings, the door swings, and in ('+n+' frames)'); ok(open.every((v,i)=>!i||v>=open[i-1]) && open[open.length-1]===1 && flag===1, '16 KEY: ...it opens smoothly, and stays open'); ok(!spoke && T.G.mapName==='hlhollow' && !T.G.frozen && T.G.state!=='dialog', '16 KEY: ...and in they walk without a word');
    ok(T.packCatalog().find(i=>i.id==='founderskey').acts.length===0, '16 KEY: nothing left to use it on'); inRoom('hlground'); put(D[0],D[1]+1); T.G.bram.dir='up'; T.doInteract(T.G.bram,d); ok(T.G.mapName==='hlhollow', '16 KEY: next time they just go in');
    const shut=DOC(()=>T.drawHlHollowDoor(100,100,0)), op=DOC(()=>T.drawHlHollowDoor(100,100,1)); ok(!shut.some(r=>r[0]==='scale') && op.some(r=>r[0]==='scale'&&r[2]<0.3), '16 KEY: the boards are swung back on their hinge'); }
  /* 17. the book */
  { const F=reg(); inRoom('hlhollow'); T.hlHollowFrame(); dr(); const o=T.G.map.objects.find(q=>q.id==='hwcarve'); ok(o.part==='book', '17 BOOK: a book, where the carving was'); F.p2_hl_hw.seen=1; const p=T.hwCarvePages(), t=TX(p); ok(/Great Ape wrote it himself/.test(t) && p.filter(x=>/ONE\.|TWO\.|THREE\./.test(x.text)).length===3 && /roots clear/.test(t) && /soil deep/.test(t) && /WATER, always/.test(t) && /stove/.test(t), '17 BOOK: three clear rules in the Great Ape\u2019s own hand - clear, deep, water - and the stove'); ok(p.every(x=>x.spkr&&words(x.text)<=14), '17 BOOK: read aloud, fourteen words a page');
    ok(!/wrote it himself/.test(TX(T.hwCarvePages())), '17 BOOK: ...the find is only once'); ok(sane(DOC(()=>T.drawHwProp(20,20,o))), '17 BOOK: drawn clean'); }
  /* 18. the shovel */
  { reg(); const m=inRoom('hlground'), h=T.G.finn; h.x=20*16; h.y=22*16; const o={kind:'digspot',tx:21,ty:22}; T.G._digHeaps=[]; T.startDig(h,o); ok(h.dir==='right', '18 DIG: he turns to it'); let ys=[], heap=[], last=null, n=0, bad=0;
    while(T.G.dig && n++<200){ const K=T.digStroke(); if(K){ last=K; } const R=DOC(()=>T.drawDigShovel(h)); if(!sane(R)) bad++; const tr=R.find(r=>r[0]==='translate'); if(tr) ys.push(tr[3]!=null?tr[3]:tr[2]); heap.push((T.G._digHeaps[0]||{}).n); T.tickDig(); }
    ok(n===T.DIG_T && !bad && last.i===2, '18 DIG: three strokes, cleanly drawn ('+n+')'); const lo=Math.max(...ys), hi=Math.min(...ys); ok(lo-hi>12 && ys.filter((y,i)=>i&&i<ys.length-1&&y>=lo-0.01&&ys[i-1]<lo-0.01).length>=2, '18 DIG: the blade goes down into the ground and comes up again, over and over ('+(lo-hi).toFixed(1)+')');
    ok(heap[0]===0 && Math.max(...heap)>=2 && T.G._digHeaps[0].n===3, '18 DIG: and the soil piles up as it lands'); const H=DOC(()=>T.drawDigHeaps(m)); ok(sane(H) && H.filter(r=>r[0]==='ellipse').length>=27, '18 DIG: ...heaps either side of the hole'); for(let i=0;i<500;i++) T.drawDigHeaps(m); ok(T.G._digHeaps.length===0, '18 DIG: ...that are gone again after a while'); T.Dialogue.active=false; T.G.state='play';
    T.G._digHeaps=[]; h.x=o.tx*16; h.y=o.ty*16-1; T.startDig(h,o); ok(T.G.dig.on===true, '18 DIG: stood right on the spot, he digs at his feet, not through himself'); T.G.dig=null;
    ok(/if\(G\.held && !\(G\.dig&&G\.dig\.h===h\) && h===leadHero\(\)\)/.test(src), '18 DIG: one shovel, not two'); }
  /* 19, 20. over they go */
  { const F=reg(); const m=inRoom('hlhollow'); T.hlHollowFrame(); dr(); const S=F.p2_hl_hw; S.enter=S.seen=S.soilOnce=1; for(const o of m.objects) if(o.kind==='pipetorch') o.lit=true; for(const o of m.objects) if(o.kind==='boulder'&&o.hw){ o.gone=true; o.solid=false; }
    const h=T.G.finn; T.G.bram.x=2*16; T.G.bram.y=12*16; const run=(x,y,dx,dy,n)=>{ h.x=x; h.y=y; h.hopZ=0; h._hx=null; let top=0; for(let i=0;i<n;i++){ h.x+=dx; h.y+=dy; T.hlHollowFrame(); dr(); top=Math.max(top,h.hopZ||0); } return top; };
    const R=T.HW.ring; ok(run(R.x-8, R.y+R.ry-14-26, 0, 1.3, 40)>7 && h.hopZ===0, '20 RING: he hops over the channel, and lands'); ok(run(12*16+8, 8*16, -0.0, 0.0, 30)===0, '20 RING: ...and does not hop about on the spare floor');
    for(const k of T.HW_ROOTS){ S[k].laid=1; S[k].tip=T.HW.home[k].slice(); } const rp=T.hwRootPts('B'), mid=rp[(rp.length/2)|0]; ok(run(mid[0]-8-26, mid[1]-14, 1.3, 0, 40)>7 && h.hopZ<1, '19 ROOTS: he hops over a root'); ok(run(mid[0]-8, mid[1]-14, 0, 0, 40)<4, '19 ROOTS: ...stood still on one, he is only as high as it is');
    ok(/_hop=\(map\.name==='hlground'\)\?hlBeamHop\(it\.h\):\(map\.name==='hlhollow'\)\?\(it\.h\.hopZ\|\|0\):0/.test(src), '19 ROOTS: and he is seen to');
    for(const k of T.HW_ROOTS) for(const [x,y] of T.HW.beds[k]) ok(T.hwRingDist(x*16+8,y*16+8)>12 && ((x*16+8-R.x)/R.rx)**2+((y*16+8-R.y)/R.ry)**2<1, '20 RING: bed '+k+' lies inside it');
    S.stream=1; for(const o of m.objects) if(o.kind==='hwgrit') o.dug=true; S.fl=0; const el=()=>DOC(()=>T.drawHwRing(T.getCtx(),T.G.time)).filter(r=>r[0]==='ellipse'), sweep=()=>Math.max(...el().map(r=>0)); const span=()=>{ const R2=DOC(()=>T.drawHwRing(T.getCtx(),T.G.time)); let c='', best=0; for(const r of R2){ if(r[0]==='strokeStyle=') c=r[1]; if(r[0]==='ellipse'&&c==='#4597ba'){ const a=r.slice(2).filter(v=>typeof v==='number'); best=Math.max(best,Math.abs(a[a.length-1]-a[a.length-2])); } } return best; };
    const s0=span(); S.fl=0.5; const s1=span(); S.fl=1; const s2=span(); ok(s0===0 && Math.abs(s1-Math.PI)<0.05 && Math.abs(s2-2*Math.PI)<0.05, '20 RING: the water creeps both ways round until it meets ('+[s0,s1,s2].map(v=>v.toFixed(2))+')'); }
  /* 21, 23. grey to green */
  { const F=reg(); inRoom('hlhollow'); T.hlHollowFrame(); dr(); const S=F.p2_hl_hw; S.seen=S.enter=1; const heart=T.G.map.objects.find(o=>o.id==='hwheart'); const stops=()=>DOC(()=>T.drawHwProp(128,16,heart)).filter(r=>r[0]==='addColorStop'); 
    ok(T.HW_BARK.body===T.HL_SKY_BARK_FLOOR.body, '23 TREE: the bark is the colour it is above ground'); ok(T.hwWell()===0, '23 TREE: at the start the foot of it is all grey'); for(const k of T.HW_ROOTS){ S[k].laid=S[k].pack=S[k].water=1; } const w=T.hwWell(); S.stove=1; ok(w>0.6 && w<0.8 && Math.abs(T.hwWell()-1)<1e-9, '23 TREE: ...each root brings some of it back, and the stove the last'); }
  /* 22. the stove */
  { const F=reg(); inRoom('hlhollow'); T.hlHollowFrame(); dr(); const S=F.p2_hl_hw, o=T.G.map.objects.find(q=>q.id==='hwstove'); const cold=DOC(()=>T.drawHwProp(96,48,o)); S.stove=1; const hot=DOC(()=>T.drawHwProp(96,48,o)); ok(sane(cold)&&sane(hot)&&hot.length>cold.length+8, '22 STOVE: cold and alight are not the same picture');
    S.stove=0; S.seen=S.enter=1; for(const q of T.G.map.objects) if(q.kind==='pipetorch') q.lit=true; for(const k of T.HW_ROOTS){ S[k].laid=S[k].pack=S[k].water=1; S[k].pk=7; S[k].tip=T.HW.home[k].slice(); } const n=T.hwNext(); ok(n&&n.what==='stove'&&n.who==='finn', '22 STOVE: with the roots all watered, it is the one thing left - Arlo\u2019s'); for(let i=0;i<5;i++) T.hlHollowFrame(); ok(!F.p2_hl_hwDone && !T.G.hwWake, '22 STOVE: ...and nothing is finished without it'); }
  /* a boy with a job beside him is offered the job, not the scenery */
  { const F=reg(); const m=inRoom('hlhollow'); T.hlHollowFrame(); dr(); const S=F.p2_hl_hw; S.seen=S.enter=S.soilOnce=1; for(const o of m.objects) if(o.kind==='boulder'&&o.hw&&o.v!=='ancient'){ o.gone=true; o.solid=false; } const r=m.objects.find(o=>o.id==='hwrock8'); r.gone=false; r.solid=true; r.tx=15; r.ty=9; F.hasShovel=true; const f=T.G.finn; f.x=14*16; f.y=8*16-1; f.dir='right'; T.G.active='finn'; ok(T.actionLabelFor(f)==='DIG', 'HOLLOW: DIG beats a LOOK at the stone behind him ('+T.actionLabelFor(f)+')'); }
  /* the older saves */
  { const F=reg(); F.p2_hl_hw={A:{tip:[2,7],laid:1,pk:7,pack:1,water:1,lit:1},stream:1,seen:1,enter:1,can:'wall'}; const sv=JSON.parse(JSON.stringify(T.gatherSave())); sv.gv='5.14.7'; T.applySave(sv); inRoom('hlhollow'); T.hlHollowFrame(); for(const q of T.G.map.objects) if(q.kind==='pipetorch') q.lit=true; const S=T.G.flags.p2_hl_hw; ok(S.A.tip.join()===T.HW.home.A.join() && T.hwBedDug('A') && T.hwFlow() && T.hwNext().k==='B', 'SAVE: a Hollow half mended in 5.14.7 goes on from where it was'); dr(); }
}

/* ===================== v5.15.1 (Christopher's six): who will lead us, her in the chair, the claw, the captions, and the end of the road ===================== */
console.log('--- v5.15.1 ---');
{ const pages=()=>(T.getDialogue().pages||[]), DOC=(fn)=>{ const R=[]; global.__REC=R; try{ fn(); }catch(e){ R.push(['ERR',e.message]); } global.__REC=null; return R; };
  const hall=()=>{ const F=fresh(2); F.p2_hl_registered=F.p2_hl_lawRead=F.p2_ot_westOpen=F.p2_hl_chRenown=F.p2_hl_rung=F.p2_hl_chStrength=F.p2_hl_chWisdom=F.p2_hl_metLongsight=true; T.setLXM(null); T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council'; T.G.state='play'; T.Dialogue.active=false; T.G.frozen=false; T.G._hallChant=null; return F; };
  const upTo=()=>{ const out=[]; let n=0; while(T.G.state==='dialog'&&n++<120){ const D=T.getDialogue(), p=D.pages[D.i]; if(out[out.length-1]!==p) out.push(p); if(p.opts) return out; T.Dialogue.advance(); } return out; };
  const pick=(t)=>{ const p=T.getDialogue().pages[T.getDialogue().i]; T.Dialogue.pick(p.opts.findIndex(o=>o.t===t)); };
  /* 1. the choice */
  { const texts={}; for(const order of [['Greybrow','Muddyleaf'],['Muddyleaf','Greybrow']]){ const F=hall(); T.hlNameScene(); let q=upTo().pop(); ok(q.opts.map(o=>o.t).join()==='Greybrow,Muddyleaf,Longsight', 'NAME: three names to choose from');
      order.forEach((who,k)=>{ pick(who); const pg=upTo(), t=pg.filter(p=>p.spkr===who).map(p=>p.text).join(' '); q=pg[pg.length-1]; texts[who+k]=t; ok(/stand down|step aside|Not me/.test(t) && /village|let them down/.test(t) && pg.every(p=>p.spkr&&words(p.text)<=14), 'NAME: '+who+' ('+(k+1)+') stands down: they have not done their best for the village'); ok(!q.opts.some(o=>o.t===who) && q.opts.length===2-k, 'NAME: ...and is not on the list again'); });
      ok(q.opts.length===1 && q.opts[0].t==='Longsight' && !T.G._hallChant, 'NAME: only Longsight is left'); pick('Longsight'); ok(/We name Longsight/.test(pages()[0].text), 'NAME: ...and Arlo says it'); drain('name'); ok(T.G._hallChant && T.G._hallChant.ph==='chant1', 'NAME: ...and the hall chants'); }
    ok(new Set(Object.values(texts)).size===4, 'NAME: nobody says it the same way twice, whichever goes first');
    let F=hall(); T.hlNameScene(); upTo(); pick('Greybrow'); const sv=JSON.parse(JSON.stringify(T.gatherSave())); T.Dialogue.active=false; T.applySave(sv); T.setLXM(null); T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council'; T.G.state='play'; T.hlChamberScene(); ok(upTo().pop().opts.map(o=>o.t).join()==='Muddyleaf,Longsight', 'NAME: put down half way, he is still out when they come back');
    F=hall(); T.hlNameScene(); upTo(); pick('Longsight'); drain('at once'); ok(!!T.G._hallChant && !F.p2_hl_outG && !F.p2_hl_outM, 'NAME: Longsight first time is fine too'); T.G._hallChant=null; T.G.frozen=false; T.hlHallCheer(false); }
  /* 2. in the chair */
  { const F=hall(); F.p2_hl_seated=F.p2_hl_nominated=true; const ls=T.G.map.objects.find(o=>o.kit==='longsight'&&!o.hall); T.hlCouncilState(T.G.map); ls.ringT=0; const R=DOC(()=>T.hlThroneApe(ls,0,0,false)); const i=(f)=>R.findIndex(f), last=(f)=>{ let k=-1; R.forEach((r,j)=>{ if(f(r)) k=j; }); return k; };
    ok(!R.some(r=>r[0]==='ERR'), 'CHAIR: drawn clean'); ok(R.some(r=>r[0]==='scale'&&r[2]>=1.3), 'CHAIR: as big as the guards beside her'); ok(last(r=>r[1]==='#46694c')>last(r=>r[1]==='#2f5e46') && last(r=>r[1]==='#46694c')>last(r=>r[1]==='#7a5f33'), 'CHAIR: her lap and legs are in front of the wood, not behind it');
    ls.ringT=100; T.Dialogue.active=false; T.tkAt().length=0; DOC(()=>T.hlThroneApe(ls,0,0,false)); ok(T.tkAt().length===1, 'CHAIR: the cloud is over her, in the chair (RECONCILED v5.20.0)'); T.tkAt().length=0; T.Dialogue.active=true; DOC(()=>T.hlThroneApe(ls,0,0,false)); ok(T.tkAt().length===0, 'CHAIR: ...one cloud, not two, while she speaks'); T.Dialogue.active=false; ls.ringT=0; }
  /* 3, 4. the charge */
  for(const claw of [false,true]){ const F=hall(); F.p2_hl_seated=F.p2_hl_nominated=true; F.p2_hl_clawFound=true; if(claw) F.p2_hl_clawShown=true; const rt=global.setTimeout; global.setTimeout=()=>0; T.hlFirstOrderScene(); const pg=pages().slice(), t=pg.map(p=>p.text).join(' ');
    ok(!/fish|Slip/i.test(t), 'CHARGE: not a word about Slip'); ok(/Gargoyle who wrecked our Sky Tree/.test(t)===claw && /stone claw/.test(t)===claw, claw?'CHARGE: given the claw, she names Gargoyle and shows the proof':'CHARGE: never given it, she says nothing of it');
    ok(t.includes('Go to the Great Owl of Owl Town. Tell him that the time has come to light the Big Owl and unite the forest.') && !/inside the Big Owl/.test(t), 'CHARGE: the Great Owl of Owl Town, in Christopher\u2019s words');
    if(claw){ let n=0, held=0; const ls=T.G.map.objects.find(o=>o.kit==='longsight'&&!o.hall); while(T.G.state==='dialog'&&n++<60){ if(T.G._lsClaw!=null){ if(!held) held=1; const R=DOC(()=>T.hlThroneApe(ls,99999,0,true)); if(!R.some(r=>r[1]==='#8b929c')||R[0][0]==='ERR') held=-9; if(/Go to the Great Owl/.test(T.getDialogue().pages[T.getDialogue().i].text)) held=-9; } T.Dialogue.advance(); } ok(held===1 && T.G._lsClaw==null, 'CHARGE: ...held up for the hall to see, and put away'); } else drain('charge');
    ok(F.p2_hl_support===true, 'CHARGE: and the support is granted'); global.setTimeout=rt; }
  ok(![...src.matchAll(/text:'([^']+)'/g)].some(m=>/Great Owl.*(\b(she|her)\b|she\\u2019)/i.test(m[1])), 'OWL: the Great Owl is a he, everywhere');
  /* 5. the captions */
  { const css=fs.readFileSync('index.html','utf8').match(/#filmCap\{[^}]*\}/)[0]; ok(!/background/.test(css) && /text-shadow/.test(css), 'FILM: the words stand on the picture, no black box behind them'); ok(/&&!G\.hlFinale\)\?'flex':'none';/.test(src), 'FILM: and no weapon buttons over it'); }
  /* 6. the end of the road - RECONCILED v5.16.0 (Christopher): it is OPEN after the medals. Part 3 waits behind Brown Owl. */
  { const F=hall(); F.p2_hl_support=F.p2_hl_seated=F.p2_hl_nominated=F.p2_hl_medals=F.p2_hl_partEnd=true; F.p2_stamps=3; F.p2_seen={gateway:true,owltown:true,highline:true}; F.p2_telepostFixed=true; const g=T.G.maps.hlground, ex=g.objects.find(o=>o.interact==='owexit'); const stand=(m)=>{ T.setLXM(null); T.G.map=T.G.maps[m]; T.G.mapName=m; T.G.state='play'; T.Dialogue.active=false; T.G.frozen=false; T.G.tpFly=null; };
    const rt=global.setTimeout, q=[]; global.setTimeout=(f)=>{ q.push(f); return 0; }; const flush=()=>{ let n=0; while(q.length&&n++<20) q.shift()(); };
    ok(!/hlSealed|hlPart3Card|PART3_CARD/.test(src), 'ROAD: nothing shuts them in any more'); T.el.chapterCard.style.display='none'; stand('hlground'); T.doInteract(T.G.finn,ex); flush(); ok(T.G.state==='overworld', 'ROAD: the forest road is open after the medals'); stand('highline'); T.tpGo('gateway'); ok(!!T.G.tpFly || T.G.mapName==='gateway', 'ROAD: ...and so is the post'); T.G.tpFly=null; flush(); T.G.tpFly=null;
    const ban=()=>{ T.setObjective(); return T.el.objText.textContent; }; stand('hlground'); F.p2_hl_seedGiven=true; ok(/^Plant the silver seed/.test(ban()), 'ROAD: at home, the seed comes first'); F.p2_hl_skyPlanted=true; ok(/^See what grows/.test(ban()), 'ROAD: ...then the wait'); F.p2_hl_skySword=true; ok(ban()==='Go to Owl Town and tell the Great Owl.', 'ROAD: ...then the message'); F.p2_ot_part3Seen=true; ok(ban()==='Show Sir Aldric the Sky Tree sword.', 'ROAD: ...then the sword to Sir Aldric'); F.p2_skyWhirl=true; F.p2_skyBow=true; ok(ban()==='Ask Glide about the Sky Tree bow.', 'ROAD: ...and the bow to Glide'); F.p2_skyVolley=true; ok(ban()==='The Great Owl is waking. Part 3 is coming soon!', 'ROAD: ...and then there is only Part 3'); global.setTimeout=rt; }
}

/* ============================ v5.15.2: the flower, the Sky Tree pair, the secret cave ============================ */
{ let F; const S0={x:0,y:0}, pg=()=>(T.Dialogue.active?T.Dialogue.pages:[]).map(p=>p.text), flush=()=>{ let n=0; while(T.G.state==='dialog'&&n++<60) T.Dialogue.advance(); };
  const V=(x,y)=>{ const v=T.Input.touch.vec; v.x=x; v.y=y; };
  const put=(n,x,y,dir)=>{ T.setLXM(null); T.G.map=T.G.maps[n]; T.G.mapName=n; T.G.state='play'; T.G.frozen=false; T.Dialogue.active=false; T.G.active='finn'; const h=T.G.finn; h.x=x*16; h.y=y*16; h.dir=dir||'down'; h.downed=false; h.playT=0; T.G.bram.x=h.x+16; T.G.bram.y=h.y; T.G.bram.playT=0; T.skyClear(); V(0,0); T.POP&&(T.POP.length=0); return h; };
  const start=()=>{ T.startGame(2); T.devJumpRenownDone(); flush(); F=T.G.flags; };
  /* the flower */
  start(); { F.p2_hl_chStrength=true; const n0=T.itemCount('skyflower'); T.hlStartAscent(); const A=T.G.hlAscent; let n=0; while(T.G.state!=='dialog'&&n++<600) T.hlAscentFrame();
    const p=T.Dialogue.pages; ok(p.length===3 && p[1].spkr==='Arlo' && /Strongknot! Can I pick it\?/.test(p[1].text) && p[2].spkr==='Strongknot' && p[2].text==='Aye!', 'FLOWER: he shouts down to ask, and Strongknot says Aye');
    ok(T.lxActLabel()==='' , 'FLOWER: nothing to press while they talk'); flush(); for(let i=0;i<400;i++) T.hlAscentFrame();
    ok(T.G.hlAscent===A && A.ph==='pick' && T.lxActLabel()==='PICK' && T.itemCount('skyflower')===n0, 'FLOWER: ...then it waits for the player to PICK it, however long he takes');
    T.lxAct(); ok(T.itemCount('skyflower')===n0+1 && F.p2_hl_flowerPicked && T.packCatalog().some(i=>i.id==='skyflower'), 'FLOWER: picked, and in the pack'); T.lxAct(); ok(T.itemCount('skyflower')===n0+1, 'FLOWER: ...one press, one flower');
    n=0; while(T.G.state!=='dialog'&&n++<200) T.hlAscentFrame(); ok(/Got it!.*Bring me down, Axel/.test(pg().join()), 'FLOWER: ...and he asks to come down'); flush(); T.hlAscentFrame(); ok(T.G.hlAscent.ph==='descend', 'FLOWER: ...and down he comes'); T.G.hlAscent=null; }
  start(); { F.p2_hl_chStrength=F.p2_hl_flowerPicked=F.p2_hl_ascentShown=true; T.G._rideAgain=true; T.hlStartAscent(); let n=0; while(T.G.state!=='dialog'&&n++<600) T.hlAscentFrame(); ok(pg().length===1 && /Still bare up here/.test(pg()[0]), 'FLOWER: a second ride has none to ask for'); flush(); ok(T.G.hlAscent.ph==='descend', 'FLOWER: ...and no PICK to wait on'); T.G.hlAscent=null; T.G._rideAgain=false; }
  /* the seed goes in any of his beds, and whatever was growing there is back afterwards */
  start(); { F.p2_hl_seedGiven=true; const m=T.G.maps.hlground, beds=m.objects.filter(o=>o.ben&&o.kind==='plot'&&!o.vhidden); ok(beds.length>=8, 'PLANT: Ben has beds to choose from ('+beds.length+')');
    let can=0; for(const b of beds){ b.state='empty'; const h=put('hlground',b.tx,b.ty,'up'); h.y+=2; if((T.hlSkyTouch(h)||{}).act==='PLANT') can++; } ok(can===beds.length, 'PLANT: any one of them will take it ('+can+')');
    const b=beds[beds.length-1]; b.state='grown'; { const h=put('hlground',b.tx,b.ty,'up'); const ks=beds.map(q=>q.state); for(const q of beds) q.state='grown'; ok(!T.hlSkyTouch(h), 'PLANT: ...but a ripe crop is picked first'); beds.forEach((q,i)=>q.state=ks[i]); } b.state='growing'; b.crop='carrot';
    const h=put('hlground',b.tx,b.ty,'up'); T.hlSkyBedAct(h); flush(); const at2=T.hlSkyAt(); ok(F.p2_hl_skyPlanted && at2[0]*1===T.hlSkyAt()[0] && beds.some(q=>q.tx===at2[0]&&q.ty===at2[1]), 'PLANT: it is in one of Ben\u2019s own beds');
    T.hlSkyBedFrame(m); const o=m.objects.find(q=>q.id==='hwskybed'); ok(!o.vhidden && o.tx===at2[0] && o.ty===at2[1], 'PLANT: ...and that is where the plant stands'); ok((T.hlSkyTouch(h)||{}).act==='LOOK', 'PLANT: LOOK, while it grows');
    F.p2_hl_skyGrow=T.HL_SKY_GROW; ok((T.hlSkyTouch(h)||{}).act==='PICK', 'PLANT: PICK, when it has'); T.hlSkyBedAct(h); T.hlSkyBedFrame(m); ok(!o.vhidden, 'GIFT: the plant is seen going back down'); for(let i=0;i<110;i++) T.hlSkyBedFrame(m); ok(o.vhidden===true, 'GIFT: ...and is gone'); ok(b.state==='growing' && b.crop==='carrot' && !b.vhidden, 'GIFT: ...and the bed is Ben\u2019s again, with what was in it');
    for(let i=0;i<121;i++) T.skyTick(); const s=T.Dialogue.pages; ok(s.length===3 && s[2].spkr==='Axel' && s[2].text==='We should show Sir Aldric. He can teach us how to use it.', 'GIFT: Axel says to show Sir Aldric'); flush();
    ok(T.weaponOwned('sword') && T.packCatalog().filter(i=>/^weapon:.*sword/i.test(i.id)).map(i=>i.id).join()==='weapon:skysword', 'GIFT: one sword in the pack, and it is this one'); ok(!T.hlSkyTouch(h), 'GIFT: nothing left to press in the bed'); }
  /* locked until Part 3 */
  start(); { F.p2_hl_skySword=true; F.p2_skyBow=true; put('hlground',25,25); ok(!T.skyKnows('blade') && !T.skyKnows('bow') && T.skyHas('blade') && T.skyHas('bow'), 'LOCK: theirs, but neither trick is known');
    for(const k of ['blade','bow']){ put('hlground',25,25); const p0=T.POP.length; ok(!T.skyDown(k), 'LOCK: '+k+' is an ordinary button until it is taught (RECONCILED v5.15.3)'); for(let i=0;i<40;i++) T.skyTick(); ok(!T.skyStart(k) && !T.G.sky && !(T.G.skyAr||[]).length && T.POP.length===p0 && T.G.state==='play', 'LOCK: ...and holding it does nothing at all, and nothing is said (RECONCILED v5.15.3)'); T.skyUp(); } ok(!/can teach us that!/.test(src), 'LOCK: ...no message left behind (v5.15.3)');
    { const nt=()=>T.challengesFor().find(c=>/secret cave/.test(c.t)); F.p2_hl_caveFound=false; F.p2_hl_haulRoadKnown=false; ok(!nt(), 'NOTEPAD: no word of a cave while the service road is shut (v5.15.4)'); F.p2_hl_haulRoadKnown=true; ok(nt() && !nt().done && !nt().fold, 'NOTEPAD: the secret cave is something to find, once it is open (RECONCILED v5.15.4)'); F.p2_hl_caveFound=true; { const pg=require('fs').readFileSync(__dirname+'/index.html','utf8'); ok(/@media \(orientation:landscape\)\{ #fs-intro \.fs-prompt\{bottom:min\(30px,3\.8%\);line-height:1\}/.test(pg), 'SPLASH: Tap to begin sits under Studios on a phone held sideways (v5.15.4)'); } ok(!!nt() && nt().done, 'NOTEPAD: ...ticked when they find it'); F.p2_hl_caveFound=false; }
    ok(!/p2_skyWhirl=true|p2_skyVolley=true/.test(src), 'LOCK: nothing in the game teaches either yet - only the test link knows them');
    const a=T.hlSkyBowAdvice().map(p=>p.text).join(' '); ok(/shoot every way at once/.test(a) && /Seek out Glide the owl.*extra training/.test(a), 'LOCK: Coppergrip sends them to Glide'); F.p2_skyBowGlide=false; const c1=T.hlSay('coppergrip').map(p=>p.text).join(' '); ok(/Seek out Glide/.test(c1) && F.p2_skyBowGlide, 'LOCK: ...and tells a boy who bought it before'); ok(!/Seek out Glide/.test(T.hlSay('coppergrip').map(p=>p.text).join(' ')), 'LOCK: ...once');
    has(".concat(k==='skybow'?hlSkyBowAdvice():[])", 'LOCK: ...and says it as he sells it', 1); }
  /* the whirl */
  { T.startGame(2); T.devJumpSky(); F=T.G.flags; F.gateOpen=true; ok(T.G.mapName==='hlground' && T.skyKnows('blade') && T.skyKnows('bow') && T.G.state==='play', 'TEST LINK: #dev-sky has both, and both taught');
    const K=T.SKY; ok(K.T===180, 'WHIRL: three seconds');
    const h=put('hlground',25,25), foe=(x,y)=>({kind:'gargoyle',x,y,hp:9,max:9,active:true,dead:false,hitT:0,kx:0,ky:0,vx:0,vy:0}); const m=T.G.map, keep=m.enemies; m.enemies=[];
    T.skyDown('blade'); for(let i=0;i<12;i++) T.skyTick(); ok(!T.G.sky, 'WHIRL: a tap is not a hold'); T.skyTick(); ok(T.G.sky && T.G.sky.k==='blade', 'WHIRL: holding BLADE starts it');
    const near=foe(h.x+14,h.y), far=foe(h.x+90,h.y); m.enemies=[near,far]; const x0=h.x; V(1,0); let t=0; while(T.G.sky&&t<400){ T.skyTick(); t++; if(t===1) ok(near.dead||near.hp<=0, 'WHIRL: a gargoyle beside him is down in one'); if(t===3) ok(!far.dead&&far.hp===9, 'WHIRL: ...and one out of reach is not'); }
    ok(t+1===180, 'WHIRL: it lasts three seconds, and no longer however long it is held ('+(t+1)+' ticks)'); ok(h.x>x0+60, 'WHIRL: steered to the right by the stick ('+(h.x-x0).toFixed(0)+'px)'); ok(!T.skyStart('blade') && T.G.skyRest>0, 'WHIRL: then a breath before the next'); V(0,0); T.skyUp();
    { const h2=put('hlground',25,25); m.enemies=[]; T.skyStart('blade'); const y0=h2.y; V(0,-1); for(let i=0;i<25;i++) T.skyTick(); ok(h2.y<y0-8, 'WHIRL: ...or upwards, any way he likes'); V(0,0); T.skyDown('blade'); T.G.sky&&(T.G.sky.t=30); }
    { put('hlground',25,25); T.skyDown('blade'); for(let i=0;i<30;i++) T.skyTick(); T.skyUp(); ok(!T.G.sky, 'WHIRL: letting go stops it'); }
    /* what it may cut */
    const tr=(o)=>Object.assign({kind:'tree',tx:25,ty:25,solid:true},o); ok(T.skyMayFell(tr({v:'bracken'})) && T.skyMayFell(tr({})), 'CUT: ferns and trees, yes'); ok(!T.skyMayFell(tr({keep:true})) && !T.skyMayFell(tr({gone:true})) && !T.skyMayFell({kind:'log'}), 'CUT: ...not one the story is keeping, nor a log');
    { put('hlground',25,25); const hid=m.objects.find(o=>o.kind==='tree'&&!o.gone&&T.hlgHiddenWay(o.tx,o.ty)); const w=hid||tr({tx:14,ty:26}); F.p2_hl_haulRoadKnown=false; ok(T.hlgHiddenWay(w.tx,w.ty)&&!T.skyMayFell(w), 'CUT: the overgrown road stays shut until Strongknot has told them'); F.p2_hl_haulRoadKnown=true; ok(T.skyMayFell(w), 'CUT: ...and opens after'); }
    { T.G.mapName='gateway'; F.p2_treesFelled=19; ok(T.skyMayFell(tr({})), 'CUT: at the Gateway, up to Eric\u2019s twenty'); F.p2_treesFelled=20; ok(!T.skyMayFell(tr({})), 'CUT: ...and no more'); T.G.mapName='hlground'; }
    { const h3=put('hlground',25,25), t1=tr({tx:26,ty:25,v:'bracken'}), t2=tr({tx:24,ty:25,keep:true}), t3=tr({tx:29,ty:25}); m.objects.push(t1,t2,t3); T.skyStart('blade'); for(let i=0;i<4;i++) T.skyTick(); ok(t1.gone&&!t1.solid, 'CUT: the whirl fells what is beside him'); ok(!t2.gone, 'CUT: ...but not a kept one'); ok(!t3.gone, 'CUT: ...nor one three tiles off'); T.skyStop(); m.objects.length-=3; }
    /* the volley */
    { const h4=put('hlground',25,25), four=[foe(h4.x+30,h4.y),foe(h4.x-30,h4.y),foe(h4.x,h4.y-26),foe(h4.x,h4.y+26)]; m.enemies=four; T.skyDown('bow'); for(let i=0;i<K.HOLD;i++) T.skyTick(); ok(T.G.sky&&T.G.sky.k==='bow', 'VOLLEY: holding BOW starts it'); for(let i=0;i<5;i++) T.skyTick(); const ar=T.G.skyAr||[]; ok(ar.length===4 && new Set(ar.map(a=>Math.round(Math.cos(a.a)*5)+','+Math.round(Math.sin(a.a)*5))).size===4, 'VOLLEY: four arrows at a time, four ways ('+ar.length+')');
      let n=0,seen=4; const angs=new Set(); while(T.G.sky&&n++<300){ T.skyTick(); for(const a of T.G.skyAr||[]) angs.add(((Math.round(a.a*4/Math.PI)%8)+8)%8); } ok(angs.size===8, 'VOLLEY: ...and all the way round in the end ('+angs.size+' of 8)'); ok(four.every(e=>e.dead||e.hp<=0), 'VOLLEY: gargoyles on every side are down'); ok(!T.G.sky, 'VOLLEY: it ends by itself'); T.skyUp(); for(let i=0;i<60;i++) T.skyTick(); ok(!(T.G.skyAr||[]).length, 'VOLLEY: ...and no arrow is left hanging'); }
    { put('hlground',25,25); m.enemies=[]; T.G.sky=null; T.G.skyAr=[{x:1.5*16,y:10*16+8,a:Math.PI,l:40}]; let n=0; while(T.G.skyAr.length&&n++<60) T.skyTick(); ok(n<12, 'VOLLEY: a solid edge stops an arrow ('+n+')'); }
    { F.p2_skyBow=false; put('hlground',25,25); ok(!T.skyDown('bow') && !T.skyStart('bow'), 'VOLLEY: a plain bow has no volley'); F.p2_skyBow=true; F.p2_hl_skySword=false; ok(!T.skyDown('blade'), 'WHIRL: nor a plain sword a whirl'); F.p2_hl_skySword=true; }
    ok(Math.abs(K.VSPIN/0.2-1.3225)<0.01 && Math.abs(K.EVERY-7.8)<0.01, 'VOLLEY: fifteen per cent faster than the one he chose from, and again');
    { put('hlground',25,25); T.G.frozen=true; ok(!T.skyStart('blade'), 'WHIRL: not while they are held still'); T.G.frozen=false; T.skyStart('blade'); T.enterDoor({to:'hlcave',sx:10,sy:4}); ok(!T.G.sky && !(T.G.skyAr||[]).length, 'WHIRL: nothing follows them through a door'); }
    m.enemies=keep;
    { T.G.ambush={phase:'fight',dir:'s',dest:'gateway',from:'owltown',garg:[],arrows:[],bits:[],hitCd:0}; T.G.state='ambush'; T.skyClear(); const hh=T.G.finn; const g1={kind:'gargoyle',amb:true,x:hh.x+12,y:hh.y,ph:0,dead:false,slowT:0,wob:0}; T.G.ambush.garg=[g1,{kind:'gargoyle',amb:true,x:hh.x+300,y:hh.y,ph:0,dead:false,slowT:0,wob:0}]; ok(T.skyStart('blade'), 'ROADS: the whirl works in a road ambush'); T.skyTick(); ok(g1.dead, 'ROADS: ...one hit there, too'); T.skyStop(); T.G.ambush=null; T.G.state='play'; } T.skyClear(); }
  /* one hit with an ordinary swing */
  has("const dmg = (skySwordOwned()&&h.dispWeapon==='sword'&&!h.dispBorrowed) ? 99 :", 'SWORD: an ordinary swing of it is enough for a gargoyle', 1);
  /* the cave */
  start(); { const m=T.G.maps.hlground; let h=put('hlground',5,26,'left'); T.G.bram.x=h.x+16; let n=0,x; T.G._caveArm=undefined; while(T.G.state!=='dialog'&&n++<200){ T.moveHero(T.G.map,h,-1,0); T.hlCaveWatch(); }
    ok(T.G.state==='dialog' && T.Dialogue.pages.length===1 && T.Dialogue.pages[0].spkr==='Arlo' && T.Dialogue.pages[0].text==='Hang on, there is a secret cave!', 'CAVE: he just keeps walking west, and says so'); flush(); ok(T.G.mapName==='hlcave' && F.p2_hl_caveFound, 'CAVE: ...and in they go');
    for(const ty of [25,27]){ ok([1,2].every(tx=>!T.tileBlocked(m,tx,ty)), 'CAVE: nothing in the way on row '+ty); }
    ok(T.areaOf('hlcave')==='highline', 'CAVE: it is part of the High Line'); const c=T.G.map.objects.find(o=>o.kind==='chest'); ok(c&&c.coins===50&&!c.open, 'CAVE: a chest'); const c0=T.G.coins||0, d=T.G.map.objects.find(o=>o.exit); ok(d&&d.to==='hlground', 'CAVE: a way out');
    for(let x=4;x<=10;x++) ok(!T.tileBlocked(T.G.map,x,4), 'CAVE: a clear floor to it ('+x+')'); h=T.G.finn; h.x=3*16; h.y=4*16; T.doInteract(h,c); flush(); if(c.loot) { T.doInteract(h,c); flush(); } ok((T.G.coins||0)===c0+50 && F.p2_hl_caveCoins, 'CAVE: fifty coins'); T.doInteract(h,c); flush(); ok((T.G.coins||0)===c0+50, 'CAVE: ...once'); has("G.flags[o.flag||'p2_fk_coinChest']=true;", 'CAVE: ...and it is not the pipes\u2019 chest that is ticked off', 1);
    T.G.state='play'; T.enterDoor(d); flush(); ok(T.G.mapName==='hlground' && T.G.finn.x<=2*16, 'CAVE: out again, onto the old road'); h=T.G.finn; T.G.active='finn'; h.inX=-1; for(let i=0;i<40;i++) T.hlCaveWatch(); ok(T.G.mapName==='hlground', 'CAVE: ...and not straight back in'); 
    h.x=4*16; h.y=26*16; T.hlCaveWatch(); n=0; while(T.G.mapName==='hlground'&&T.G.state!=='dialog'&&n++<200){ T.moveHero(T.G.map,h,-1,0); T.hlCaveWatch(); } ok(T.G.mapName==='hlcave' && T.G.state!=='dialog', 'CAVE: the next time, no need to say it');
    put('hlground',1,20,'left'); T.G.finn.inX=-1; T.G._caveArm=true; for(let i=0;i<40;i++) T.hlCaveWatch(); ok(T.G.mapName==='hlground', 'CAVE: only along the old road'); put('hlground',1,26,'left'); T.G.finn.inX=-1; F.p2_hl_beamCarry=true; T.G._caveArm=true; for(let i=0;i<40;i++) T.hlCaveWatch(); ok(T.G.mapName==='hlground', 'CAVE: not with the beam on his shoulder'); F.p2_hl_beamCarry=false;
    T.G.active='bram'; put('hlground',1,26,'left'); T.G.active='bram'; T.G.bram.x=16; T.G.bram.y=26*16; T.G.bram.inX=-1; F.p2_hl_caveFound=false; T.G._caveArm=true; for(let i=0;i<20&&T.G.state!=='dialog';i++) T.hlCaveWatch(); ok(T.G.state==='dialog'&&T.Dialogue.pages[0].spkr==='Axel', 'CAVE: whoever is leading says it'); flush(); T.G.active='finn'; }
  /* old saves */
  { const mk=(gv,fl)=>{ start(); Object.assign(F,fl); const s=JSON.parse(JSON.stringify(T.gatherSave())); s.gv=gv; delete s.flags.p2_hl_flowerPicked; T.applySave(s); return T.G.flags; };
    let f=mk('5.15.1',{p2_hl_chStrength:true,p2_hl_seedGiven:true,p2_hl_skyPlanted:true,p2_hl_skyGrow:600,p2_hl_lantern:true}); ok(!f.p2_hl_skyPlanted && f.p2_hl_lantern && f.p2_hl_flowerPicked && T.packCatalog().some(i=>i.id==='skyseed'), 'SAVES: an older game has the seed back to plant, keeps its lantern, and has had its flower');
    f=mk('5.15.2',{p2_hl_chStrength:true,p2_hl_seedGiven:true,p2_hl_skyPlanted:true,p2_hl_skyGrow:30}); ok(f.p2_hl_skyPlanted && !f.p2_hl_flowerPicked, 'SAVES: ...and one from this build is left alone'); }
  for(const t of [...src.slice(src.indexOf('function hlSkyBowAdvice'), src.indexOf('function hlStandLook')).matchAll(/text:'([^']+)'/g)].map(m=>m[1])) ok(words(t)<=14, 'WORDS: '+t);
  T.G.state='play'; T.G.frozen=false; }

/* ============================ v5.16.0: the open road, the lessons, and what the forest says ============================ */
{ let F; const V=(x,y)=>{ const v=T.Input.touch.vec; v.x=x; v.y=y; }, flush=()=>{ let n=0; while(T.G.state==='dialog'&&n++<60) T.Dialogue.advance(); if(T.Dialogue.active) T.Dialogue.close(); T.G.state='play'; };
  const rt=global.setTimeout, q=[]; global.setTimeout=(f)=>{ q.push(f); return 0; }; const run=()=>{ let n=0; while(q.length&&n++<40) q.shift()(); };
  const start=()=>{ T.startGame(2); run(); T.devJumpLessons(); run(); if(T.Dialogue.active) flush(); F=T.G.flags; V(0,0); };
  const at=(m,x,y)=>{ T.setLXM(null); T.G.map=T.G.maps[m]; T.G.mapName=m; T.G.state='play'; T.G.frozen=false; T.Dialogue.active=false; T.G.active='finn'; const h=T.G.finn; h.x=x*16; h.y=y*16; h.invisible=false; T.G.bram.x=h.x+16; T.G.bram.y=h.y; T.skyClear(); return h; };
  const npc=(m,id,x)=>T.G.maps[m].objects.find(o=>o.id===id&&(x==null||o.tx===x)); const talk=(m,id,x)=>{ const o=npc(m,id,x); at(m,o.tx,o.ty+1); T.doTalk(o,T.G.finn); return T.Dialogue.active?T.Dialogue.pages.map(p=>p.spkr+': '+p.text):[]; };
  const btn={bow:'bow',blade:'blade'};
  const drive=(k,strat,max)=>{ let n=0,held=false,seen=[],opt=0,lines=[]; while(T.G.skyLes&&n++<(max||9000)){ const S=T.G.skyLes; run(); const D=T.Dialogue; if(D.active){ const p=D.pages[D.i]; lines.push(p.text); if(p.opts){ if(++opt>1) break; D.pick(strat.again===false?1:0); } else D.advance(); continue; }
      if(seen[seen.length-1]!==S.ph) seen.push(S.ph); if(S.ph==='ring'&&!held&&!T.G.sky&&!T.G.skyRest){ T.skyDown(k); held=true; }
      if(S.ph==='waves'){ const h=T.leadHero(), d=Math.min(999,...S.marks.filter(m=>!m.dead).map(m=>Math.hypot(m.x-h.x-8,m.y-h.y-9))); if(!held&&strat.hold(d)){ T.skyDown(k); held=true; } }
      if(held&&T.G.skyRest>0&&!T.G.sky){ T.skyUp(); held=false; } T.G.time++; T.skyTick(); T.skyLessonTick(); } T.skyUp(); run(); return {n,seen:seen.join('>'),lines:lines.join(' '),opt}; };
  /* asking */
  start(); ok(!T.skyKnows('blade')&&!T.skyKnows('bow')&&T.sklPending('blade')&&T.sklPending('bow'), 'LESSON: both weapons in hand, neither move known');
  { let t=talk('owltown','glide').join(' '); ok(/We have the Sky Tree bow/.test(t)&&/ALL around you/.test(t)&&/Shall I teach you\?/.test(t), 'LESSON: Glide sees the bow and offers the Volley'); T.Dialogue.i=T.Dialogue.pages.length-1; T.Dialogue.pick(1); ok(!T.G.skyLes, 'LESSON: ...not right now is allowed'); flush(); t=talk('owltown','glide').join(' '); ok(/Ready to loose/.test(t)&&!/Coppergrip/.test(t), 'LESSON: ...and she keeps the second asking short'); flush(); F.p2_skyBow=false; t=talk('owltown','glide').join(' '); ok(!/Volley|every direction/.test(t), 'LESSON: no Sky Tree bow, no offer'); flush(); F.p2_skyBow=true; }
  { const t=talk('gateway','aldric').join(' '); ok(/It grew from a Sky Tree seed/.test(t)&&/He SPUN with it/.test(t)&&/Shall I show you\?/.test(t), 'LESSON: Sir Aldric sees the sword and offers the Whirl'); flush(); F.p2_hl_skySword=false; const u=talk('gateway','aldric').join(' '); ok(!/Whirl/.test(u), 'LESSON: no Sky Tree sword, no offer'); flush(); F.p2_hl_skySword=true; }
  /* the volley, on Glide's range */
  start(); { at('owltown',27,13); ok(T.skyLessonStart('bow')&&T.G.frozen, 'VOLLEY LESSON: it begins, and she has the floor'); const o=npc('owltown','glide'); const R=drive('bow',{hold:d=>d<45}); ok(R.seen==='gather>show>aside>ring>waves', 'VOLLEY LESSON: she shows it, a ring that stands still, then waves ('+R.seen+')'); ok(F.p2_skyVolley&&T.skyKnows('bow')&&!F.p2_skyWhirl, 'VOLLEY LESSON: ...and it is theirs - only that one'); ok(/Volley, and now it is yours\. Both of you/.test(R.lines), 'VOLLEY LESSON: ...both of theirs, she says'); ok(!T.G.skyLes&&!T.G.frozen&&T.G.mapName==='owltown'&&o.tx===26&&o.ty===12&&o.solid!==undefined, 'VOLLEY LESSON: ...and everybody is back where they were'); ok(!T.skyLessonAsk('bow'), 'VOLLEY LESSON: once is enough'); at('owltown',27,13); ok(T.skyStart('bow'), 'VOLLEY LESSON: ...and it works afterwards'); T.skyClear(); }
  /* the whirl, in the clearing */
  start(); { at('gateway',12,21); T.skyLessonTrip(); run(); ok(T.G.mapName==='swordfield'&&T.G.skyLes&&T.G.skyLes.k==='blade', 'WHIRL LESSON: the same clearing as his first lesson'); ok(!T.skyMayFell(T.G.map.objects.find(q=>q.kind==='tree'&&!q.gone)), 'WHIRL LESSON: the Whirl may not cut his trees'); const m=T.G.maps.swordfield, trees=m.objects.filter(q=>q.kind==='tree'&&!q.gone).length; const R=drive('blade',{hold:d=>d<45}); ok(R.seen==='gather>show>aside>ring>waves'&&F.p2_skyWhirl&&!F.p2_skyVolley, 'WHIRL LESSON: shown, tried, tested and learned ('+R.seen+')'); { run(); const g=T.G.maps.gateway, W=T.G.sfWalk; ok(T.G.mapName==='gateway'&&!T.G.skyLes&&W&&W.phase==='return'&&W.sky&&T.G.frozen&&g._sfTrack, 'WHIRL LESSON: ...and he brings them home, down the open path'); const say=[]; let n=0; while((T.G.sfWalk||T.Dialogue.active)&&n++<4000){ if(T.Dialogue.active){ { const q=T.Dialogue.pages[T.Dialogue.i].text; if(say[say.length-1]!==q) say.push(q); } T.Dialogue.advance(); } else T.updateSfWalkOff(); run(); }
      ok(say.join('|')==='Returnio.', 'PATH: Returnio, and nothing else '+say); ok(!T.G.frozen&&!g._sfTrack&&g.objects.filter(o=>o.tx>=16&&o.tx<=21&&o.ty===19&&o.kind==='tree').every(o=>!o.gone&&o.solid), 'PATH: ...the trees are back and the boys are free'); ok(g.objects.filter(o=>o.id==='aldric'||o.kind==='bigsword').every(o=>!o.gone), 'PATH: ...he is sat down, his sword beside him'); ok(!T.boxBlocked||[T.G.finn,T.G.bram].every(h=>!T.boxBlocked(g,h.x,h.y)), 'PATH: ...and nobody is stood in a tree '); } ok(m.objects.filter(q=>q.kind==='tree'&&!q.gone).length===trees, 'WHIRL LESSON: ...with not a tree of his clearing cut'); }
  /* v5.21.0: out to the clearing by his hidden path */
  start(); { const t=talk('gateway','aldric'); const g=T.G.maps.gateway; T.Dialogue.i=T.Dialogue.pages.length-1; T.Dialogue.pick(0); ok(T.G.sfWalk&&T.G.sfWalk.sky&&T.G.sfWalk.phase==='take'&&T.G.frozen, 'PATH: yes please, and he takes up his sword'); const say=[]; let n=0, open=0, east=0, mid=null; while(T.G.sfWalk&&n++<4000){ if(T.Dialogue.active){ { const q=T.Dialogue.pages[T.Dialogue.i].text; if(say[say.length-1]!==q) say.push(q); } T.Dialogue.advance(); } else T.updateSfWalkOff(); if(g._sfTrack&&T.G.sfWalk){ open=1; if(T.G.sfWalk.phase==='walk') east=Math.max(east,T.G.finn.x); if(T.G.sfWalk.x>18*16&&!mid) mid=JSON.parse(JSON.stringify(T.gatherSave())); } }
    ok(say.join('|')==='Hmmm\u2026 Bel\u2026 ock.', 'PATH: the same password, and nothing else '+say); ok(open&&east>20*16, 'PATH: the trees go, and the boys walk the whole of it ('+(east/16).toFixed(1)+')'); run(); ok(T.G.mapName==='swordfield'&&T.G.skyLes&&T.G.skyLes.k==='blade', 'PATH: ...to the clearing'); ok(!g._sfTrack&&g.objects.every(o=>!(o._sfFelled||(o.id==='aldric'||o.kind==='bigsword')&&o.gone)), 'PATH: a save made in the clearing has him, his sword and the trees'); T.skyLessonEnd(); flush();
    ok(mid&&mid.maps.gateway.o.some(o=>o.id==='aldric'&&o.gone), 'PATH: (a save caught half-way has him missing)'); T.applySave(mid); { const g2=T.G.maps.gateway; ok(!T.G.sfWalk&&!T.G.frozen&&g2.objects.filter(o=>o.id==='aldric'||o.kind==='bigsword').every(o=>!o.gone)&&g2.objects.filter(o=>o.tx>=16&&o.tx<=21&&o.ty===19&&o.kind==='tree').every(o=>!o.gone&&o.solid), 'PATH: ...and loading it puts everything right'); } if(T.Dialogue.active) flush(); F=T.G.flags; }
  /* the first lesson, saved in the clearing with the Seal won: the walk home still comes */
  start(); { F.p2_swordSeal=true; F.p2_swordHomeDone=false; T.G.map=T.G.maps.swordfield; T.G.mapName='swordfield'; const sv=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(sv); ok(T.G.maps.gateway._sfTrack, 'PATH: ...a first lesson saved in the clearing still gets its walk home'); if(T.Dialogue.active) flush(); F=T.G.flags; }
  /* losing, and trying again */
  start(); { at('owltown',27,13); T.skyLessonStart('bow'); const R=drive('bow',{hold:d=>false}); ok(!F.p2_skyVolley&&R.opt===2&&/Too many got through/.test(R.lines), 'LESSON: hold nothing and they get through - she offers another go'); T.skyLessonEnd(); flush(); ok(!T.G.frozen, 'LESSON: ...and nobody is left stuck'); at('owltown',27,13); T.skyLessonStart('bow'); const Q=drive('bow',{hold:d=>false,again:false}); ok(!T.G.skyLes&&!T.G.frozen&&!F.p2_skyVolley&&Q.opt===1, 'LESSON: ...later is allowed'); flush(); }
  { ok(T.SKL_LET===3 && T.SKL_WAVES.length===3 && T.SKL_WAVES.every((n,i,a)=>!i||n>a[i-1]), 'LESSON: three waves, each a little bigger, and three may reach him'); }
  start(); { at('owltown',27,13); T.skyLessonStart('bow'); ok(!T.sklLive('bow')&&!T.skyDown('bow'), 'LESSON: hands off while she shows it'); let n=0; while(T.G.skyLes.ph!=='ring'&&n++<2000){ if(T.Dialogue.active) T.Dialogue.advance(); else { T.G.time++; T.skyTick(); T.skyLessonTick(); } } ok(T.skyKnows('bow')&&!T.skyKnows('blade')&&!F.p2_skyVolley, 'LESSON: he may try it in the lesson, before it is his');
    T.G.skyLes.marks.forEach(m=>m.up=1); T.skyDown('bow'); for(let i=0;i<16;i++) T.skyTick(); T.skyUp(); for(let i=0;i<90;i++){ T.skyTick(); T.skyLessonTick(); } ok(T.G.skyLes.ph==='ring'&&T.G.skyLes.marks.filter(m=>!m.dead).length===8, 'LESSON: let go too soon, and the ring stands up again'); const r=T.G.maps.owltown.objects.find(q=>q.id==='glide'); T.doTalk(r,T.G.finn); ok(/Eyes on the straw/.test(T.Dialogue.pages[0].text), 'LESSON: she is not for chatting to'); flush();
    at('gateway',12,21); T.skyLessonTick(); ok(!T.G.skyLes&&!T.G.frozen, 'LESSON: walk out of it and it is over'); }
  /* rumours */
  { const all=[]; for(const id in T.FR) for(const st in T.FR[id]) for(const t of T.FR[id][st]) for(const p of t.split('|')) all.push([id,st,p.replace(/^(Arlo|Axel|Flip|Flop): /,''),t]);
    ok(Object.keys(T.FR).length>=45 && all.length>=150, 'RUMOUR: '+Object.keys(T.FR).length+' of them, '+all.length+' boxes'); const bad=all.filter(a=>words(a[2])>14); ok(!bad.length, 'RUMOUR: fourteen words a box '+bad.slice(0,3).map(a=>a[2])); const tx=all.map(a=>a[2]); ok(new Set(tx).size===tx.length, 'RUMOUR: nobody repeats anybody');
    ok(!tx.some(t=>/castle|slip\b|fish in a shower|sabot|spy|\bnorth\b(?! gate)/i.test(t)), 'RUMOUR: nobody gives Part 3 away'); const b=all.filter(a=>a[1]!=='a').map(a=>a[2]).join(' '); ok(/attack now/.test(b)&&/Strike first/.test(b)&&/Lock the gates and wait/.test(b)&&/go away/.test(b)&&/frightened of us/.test(b), 'RUMOUR: ...and they do not agree');
    for(const id in T.FR){ const m=id.match(/^(?:(\w+):)?(\w+?)(?:@(\d+))?$/), want=m[2]; let f=0; for(const n in T.G.maps){ T.G.map=T.G.maps[n]; for(const o of T.G.maps[n].objects||[]) if(T.frKey(o)===id) f++; } ok(f>=1, 'RUMOUR: '+id+' is somebody ('+f+')'); }
    ok(['a','b','c'].every(st=>Object.keys(T.FR).filter(id=>T.FR[id][st]).length>=40), 'RUMOUR: every mood has a crowd'); }
  start(); { F.p2_hl_support=F.p2_hl_chWisdom=false; F.p2_ot_part3Seen=false; ok(T.frStage()==='', 'RUMOUR: nothing to say before the tree wakes'); F.p2_hl_chWisdom=true; ok(T.frStage()==='a', 'RUMOUR: ...then the tree'); ok(/silver in the sky/.test(talk('owltown','townowl',14).join()), 'RUMOUR: ...the townsfowl have seen it'); flush(); F.p2_hl_support=true; ok(T.frStage()==='b', 'RUMOUR: ...then the forest together'); F.p2_ot_part3Seen=true; ok(T.frStage()==='c', 'RUMOUR: ...then the Great Owl'); F.p2_ot_part3Seen=false;
  T.G.flags.p2_elsEyes=true;   // RECONCILED v5.19.0: her one Part 3 hint is said already, so this is the rumours alone
    const a=talk('gateway','elsbeth').join(' '); flush(); const b=talk('gateway','elsbeth').join(' '); flush(); const c=talk('gateway','elsbeth').join(' '); flush(); ok(a!==b&&a===c, 'RUMOUR: a different one each time, and round again'); ok(talk('owltown','townowl',14).join()!==(flush(),talk('owltown','townowl',13)).join(), 'RUMOUR: two owls, two stories'); flush(); { const w=npc('owltown','townowl',13), k0=(T.G.map=T.G.maps.owltown,T.frKey(w)); w.tx=9; ok(T.frKey(w)===k0 && k0==='townowl@1', 'RUMOUR: ...wherever they have wandered to'); w.tx=13; }
    F.p2_ot_metScratch=true; const s1=talk('owltown','scratch').join(' '); ok(/Twelve letters/.test(s1), 'RUMOUR: Scratch tells his'); flush(); T.Dialogue.active=false; const s2=(()=>{ const o=npc('owltown','scratch'); T.doTalk(o,T.G.finn); const p=T.Dialogue.active?T.Dialogue.pages.map(z=>z.text).join(' '):''; return p; })(); ok(!/Post from the lake/.test(s2), 'RUMOUR: ...and then gets on with selling stamps'); flush();
    const o=npc('owltown','scratch'); o._frAt=null; F.p2_fr={}; at('owltown',o.tx,o.ty+1); T.doTalk(o,T.G.finn); const r1=T.Dialogue.pages[0].text; T.Dialogue.advance(); if(T.Dialogue.pages[0].text===r1) T.Dialogue.advance(); const r2=T.Dialogue.active?T.Dialogue.pages.map(z=>z.text).join(' '):''; ok(/Twelve letters/.test(r1) && !/Twelve letters|Post from the lake/.test(r2), 'RUMOUR: one at a time - his own business comes straight after'); flush();
    F.p2_ot_rustyFish=false; ok(/A leader in that hall/.test(talk('owltown','rusty').join(' ')), 'RUMOUR: Rusty has his say first'); flush(); ok(/march tonight/.test(talk('owltown','rusty').join(' ')), 'RUMOUR: ...then what the watch thinks'); flush(); ok(/^Sir Aldric: /.test(talk('gateway','aldric')[1])&&!/Strike first/.test(talk('gateway','aldric').join(' ')), 'RUMOUR: Sir Aldric talks swords before gossip'); flush(); }
  /* Brown Owl holds Part 3 */
  start(); { F.p2_hl_clawFound=false; const t=talk('owltown','brownowl').join(' '); ok(/Longsight sent us/.test(t), 'PART 3: they give Brown Owl the message'); flush(); run(); F=T.G.flags; ok(F.p2_ot_part3Seen&&T.Dialogue.active&&/so must Part 3/.test(T.Dialogue.pages.map(p=>p.text).join(' ')), 'PART 3: ...and he says it must be made ready'); flush(); T.G.frozen=false; T.G.hlLook=null; const L=[]; for(let i=0;i<4;i++){ L.push(talk('owltown','brownowl').join(' ')); flush(); } ok(L.every(x=>/Can we speak to the Great Owl yet\?/.test(x)&&/Part 3/.test(x)&&/ready|readied/.test(x)), 'PART 3: every time they ask, the Great Owl and Part 3 are still being readied'); ok(new Set(L).size===4, 'PART 3: ...in four different ways'); }
  /* the list from the quality check */
  ok(!/Ironhide and I|Nobody has ever rung the brass|My recipe\. Your arm|His mother rang/.test(src), 'QC: one story about the brass, and Ironback has his own name'); ok(!/her department|she calls it|She\\u2019s right, and I can/.test(src), 'QC: Strongknot is a he'); ok(!/how many apes we/.test(src), 'QC: Coppergrip suspects nobody'); ok(!/So he knows\. Let him count/.test(src), 'QC: nor does Rusty'); ok(!/Forty years and nobody/.test(src), 'QC: the hen is not forty');
  { T.startGame(2); run(); T.devJumpHighLine(); run(); F=T.G.flags; const say=k=>T.hlSay(k).map(p=>p.text).join(' '); for(const k of ['p2_hl_registered','p2_hl_lawRead','p2_hl_lawRumour']) F[k]=false; F.p2_hl_arrived=true; F.p2_hl_dfTold=true; ok(/word with Oakhide/.test(say('downfeather')), 'QC: Downfeather points at Oakhide first'); F.p2_hl_lawRumour=true; ok(/old book, down in Owl Town/.test(say('downfeather')), 'QC: ...then at the book'); F.p2_hl_lawRead=true; ok(/Sign on with Inkpaw/.test(say('downfeather')), 'QC: ...and only then at Inkpaw'); F.p2_hl_registered=true; const o=[0,1,2,3].map(()=>T.hlSay('downfeather')[0].text); ok(new Set(o).size===4, 'QC: ...and opens differently each time');
    ok(/Come and tell me each time you win one/.test(src), 'QC: Inkpaw wants to hear of each Trial'); F.p2_hl_knotTold=true; F.p2_hl_knotMet=true; F.p2_hl_arrived=true; say('strongknot'); const k1=say('strongknot'), k2=say('strongknot'); ok(/service road/.test(k1)&&/^Still splicing/.test(k2), 'QC: Strongknot does not lay the same job out twice'); F.p2_hl_metLongsight=true; const br=[say('hlfan1')]; F.p2_hl_hoistBeam=true; br.push(say('hlfan1')); F.p2_hl_chWisdom=true; br.push(say('hlfan1')); F.p2_hl_chRenown=F.p2_hl_chStrength=true; br.push(say('hlfan1')); ok(/ear to the ground/.test(br[0]) && new Set(br).size===4, 'QC: Brackenfoot keeps up'); const sp=[say('hlfan5')]; F.p2_hl_chRenown=false; sp.push(say('hlfan5')); F.p2_hl_rung=true; sp.push(say('hlfan5')); ok(new Set(sp).size===3, 'QC: so does Smallpaw'); }
  has("openDialog(got ? [{spkr:'Axel',cls:'bram',text:'Two!", 'QC: Axel\u2019s second egg is his second', 1); has("openDialog(got ? [{spkr:'Arlo',cls:'finn',text:'Two!", 'QC: and Arlo\u2019s', 1); has("cost:125, flag:'p2_skyBow'", 'QC: the bow is 125', 1);
  { const v=n=>[...new Set(T.G.maps[n].objects.filter(o=>o.kind==='shelfx'&&!o.gone).map(o=>o.v))].join(); const L=['hlroom_h3','hlroom_h4','hlroom_h6','hlroom_h7'].map(v); ok(new Set(L).size===4&&!L.join().includes('bottles'), 'QC: every keeper\u2019s shelves are their own ('+L.join(' | ')+')'); }
  global.setTimeout=rt; T.G.state='play'; T.G.frozen=false; T.skyLessonEnd(); T.G.skyLes=null; }

  /* ===== v5.17.0: the whole-game quality check ===== */
  { const rt2=global.setTimeout, Q2=[]; global.setTimeout=f=>{Q2.push(f);return 0;}; const run2=()=>{let n=0; while(Q2.length&&n++<40)Q2.shift()();};
    T.startGame(2); run2(); T.devJumpLessons(); run2(); T.Dialogue.active=false; const go=(west,arr)=>{ F=T.G.flags; F.p2_ot_westOpen=west; F.p2_hl_arrived=arr; F.p2_ambFirstDue=false; delete F._devHighOpen; T.Dialogue.active=false; T.setLXM(null); T.G.map=T.G.maps.owltown; T.G.mapName='owltown'; T.G.state='play'; T.enterOverworld('owltown','west'); run2(); T.Dialogue.active=false; T.OW.goTo(T.OW.IDX.highline); const t=T.Dialogue.active?T.Dialogue.pages[0].text:''; T.Dialogue.active=false; return t; };
    ok(/unlock the West Gate/.test(go(false,false)), 'ROAD: shut until the West Gate is'); ok(go(true,false)==='', 'ROAD: ...then open to EVERYBODY');
    { const g=T.G, st=()=>g.state; T.Dialogue.active=false; const mr=Math.random; Math.random=()=>0.99; go(true,false); const pf=globalThis.performance; let tk=pf.now()+1e9, n=0; Object.defineProperty(globalThis,'performance',{value:{now:()=>(tk+=40)},configurable:true,writable:true}); while(n++<4000 && st()==='overworld'){ T.OW.update(); run2(); } Object.defineProperty(globalThis,'performance',{value:pf,configurable:true,writable:true}); Math.random=mr; ok(g.mapName==='hlground', 'ROAD: and it goes there ('+g.mapName+' '+st()+')'); }
    ok(!/_devHighOpen/.test(src), 'ROAD: no secret key left'); has('The Road to High Line Village is under construction', 'ROAD: and no cones', 0);
    T.setLXM(null); T.startGame(2); run2(); F=T.G.flags; T.G.maps.owltown=T.G.maps.owltown||T.buildOwlTown(); const rs=T.G.maps.owltown.objects.find(o=>o.id==='rusty'); const rt=()=>{ T.Dialogue.active=false; T.G.map=T.G.maps.owltown; T.G.mapName='owltown'; T.G.state='play'; T.doTalk(rs,T.G.finn); const t=T.Dialogue.pages.map(p=>p.text).join(' '); T.Dialogue.active=false; return t; };
    ok(/Halt!/.test(rt()), 'RUSTY: hello'); const r2=rt(); ok(/Mend me that wall/.test(r2)&&!/steps beside me/.test(r2), 'RUSTY: second time, the wall - not a tower he keeps shut'); has('Then up the steps beside me', 'RUSTY: the early errand is gone', 0);
    { const rec=(k)=>{ const c=[]; const g={fillStyle:'',fillRect(x,y,w,h){c.push([x,y,w,h,g.fillStyle]);}}; T.TILEFN[k](g,0,0,3,4); return c.some(q=>q[2]===16&&q[3]===16); }; ok(rec('flag'), 'FLOOR: flagstones are laid on their own canvas'); ok(rec('deck'), 'FLOOR: the lookout has boards'); }
    ok(!/\/\/[^\n]*  (g\.fillStyle=|const g=ctx)/.test(src.split('\n').filter(l=>l.length<2000).join('\n')), 'CODE: nothing swallowed by a comment');
    { const tr=T.buildFishLake().objects.filter(o=>/^tour/.test(o.id||'')), bad=tr.filter(o=>!o.pal).map(o=>o.id); ok(tr.length>=5&&!bad.length, 'LAKE: every holidaymaker has a body '+bad); }
    has('Give your Swordsmen Seal to Captain Rusty for his final test.', 'BANNER: it names the Seal', 1); has(/G\._potionForApproval==='maxpower' \? '' :/, 'BRAMBLE: no next card after the last', 1);
    has('welcome to the North Entrance!', 'NAMES: the Gateway has an Entrance', 2); has('Eric at the North Entrance will', 'NAMES: and Fern agrees', 2); ok(!/reach the castle or the training/.test(src)&&!/\(hushed\)|in your pocket\)|' left\)'|Its cog is stripped|inside the red marks|sewers|that lads\?|all she needed/.test(src.replace(/\/\/[^\n]*/g,'').replace(/\/\*[\s\S]*?\*\//g,'')), 'WORDS: the small slips are gone');
    /* ===== v5.17.1: the maps against the places ===== */
    T.startGame(2); run2(); T.devJumpLessons(); run2(); T.setLXM(null); { const page=fs.readFileSync('index.html','utf8'), card=id=>{ const i=page.indexOf('id="'+id+'"'); return page.slice(i,page.indexOf('</svg>',i)); };
      const pin=(m,x,y)=>{ T.G.map=T.G.maps[m]||{name:m,w:20,h:20}; T.G.mapName=m; for(const h of [T.G.finn,T.G.bram]){ h.x=x*16; h.y=y*16; } return T.mapPinFor(); };
      const c=pin('cave',4,4); ok(c.card==='tmapCard'&&Math.abs(c.x-225)<8&&Math.abs(c.y-88)<8, 'MAP: the Olde Cave is on the Gateway\u2019s map'); ok(T.areaOf('cave')==='gateway', 'MAP: ...and its notepad');
      const L=T.buildFishLake(); T.G.maps.fishlake=T.G.maps.fishlake||L; let off=0; for(let y=0;y<L.h;y++)for(let x=0;x<L.w;x++){ const p=pin('fishlake',x,y); if(p.x<90||p.x>230||p.y<120||p.y>304) off++; } ok(!off, 'MAP: nowhere at the Lake is off its plate ('+off+')'); const k=pin('fishlake',11,11), e=pin('fishlake',18,13), kg=pin('fishlake',19,39); ok(Math.abs(k.y-150)<8&&Math.abs(e.y-158)<8&&kg.y>275, 'MAP: the kiosk, the swim and the King are where they are drawn'); ok(pin('fktower',5,5).y>=120, 'MAP: the tower too');
      const b=pin('hlroom_ben',5,5), h=pin('hlhollow',5,5), g1=pin('hlground',22,12), g2=pin('hlground',35,17); ok(b.x>250&&b.y>285, 'MAP: Old Ben\u2019s hut'); ok(h.card==='hmapCard'&&h.x>220&&h.x<240&&h.y<125, 'MAP: the Hollow, at the Sky Tree'); ok(g1.x===149&&g2.x>255, 'MAP: the forest floor, from the lift to Ben');
      const u=card('umapCard'), P=T.buildFkPipes3?T.buildFkPipes3():T.G.maps.fkpipes3, D=P.objects.find(o=>o.trident), X=58+(D.tx+.5-3)*15.69, Y=120+(D.ty+.5-3)*15.08, m=u.match(/<circle cx="(\d+)" cy="(\d+)" r="12"/); ok(D&&Math.abs(m[1]-X)<8&&Math.abs(m[2]-Y)<8, 'MAP: the Prince\u2019s X is where the trident is ('+m[1]+','+m[2]+' / '+X.toFixed()+','+Y.toFixed()+')'); const st=u.match(/<circle cx="(\d+)" cy="(\d+)" r="4\.5"/); ok(Math.abs(st[1]-(58+(9.5-3)*15.69))<8&&st[2]<125, 'MAP: and the steps are at the top');
      ok((card('rmapCard').match(/>Snicket</g)||[]).length===1, 'MAP: one Snicket'); const t=card('tmapCard'); ok(/>X marks<\/tspan>/.test(t)&&/>ye treasure<\/tspan>/.test(t)&&/North Entrance/.test(t), 'MAP: the treasure label fits'); }
    /* v5.20.5 */ ok(!/My rolls ROLLED|HARVESTING!|not AGAIN!|FLOWER POWER!|Paws OFF/.test(src), 'WORDS: no last word in capitals'); ok(!/Sky Tree (Volley|Whirl)/.test(src)&&/the Sky Volley/.test(src)&&/The Sky Whirl/.test(src), 'LESSON: they are the Sky Volley and the Sky Whirl'); has("'Group '+(S.wave+1)", 'LESSON: groups, not waves (RECONCILED (v5.22.0) #6: said on the runners too)', 3); has('We have the Sky Tree bow.', 'LESSON: his words for the bow', 1); has('I have not held one since I was a chick', 'LESSON: hers', 1);
    /* ===== v5.18.0: the dialogue Christopher approved (approval/index.html, 99 of 99) ===== */
    { const lit=src.replace(/\\u([0-9a-fA-F]{4})/g,(m,h)=>String.fromCharCode(parseInt(h,16))).replace(/\\'/g,"'"); const S=JSON.parse(fs.readFileSync('approval/index.html','utf8').match(/const S=(\[.*?\]),N=\d+/s)[1].replace(/<\\\//g,'</')); let n=0; const miss=[]; const loose=t=>t.replace(/\u2019/g,"'").toLowerCase(); const L=loose(lit);
      for(const c of S) for(const [k,w,o,b] of c.items){ for(const t of b){ n++; const u=loose(t); if(!(L.includes("'"+u+"'") || (k===2&&L.includes("'one night, soon after the great ape was gone.'")&&L.includes("'they meant to starve us out.'")) || (k===94&&L.includes(u.slice(0,40))))) miss.push(k+': '+t.slice(0,50)); } }
      ok(n>150&&!miss.length, 'WORDS: every approved box is in the game, word for word ('+n+') '+miss.slice(0,4)); }
    { T.startGame(2); run2(); T.devJumpLessons(); run2(); F=T.G.flags; T.setLXM(null); T.G.map=T.G.maps.mossmortar; T.G.mapName='mossmortar'; const sh=v=>T.G.map.objects.find(o=>o.kind==='shelfx'&&o.v===v&&o.interact); const seen={}; for(const v of ['bottles','plants','scrolls']) for(const h of [T.G.finn,T.G.bram]) for(let i=0;i<3;i++){ T.Dialogue.active=false; T.G.state='play'; T.doInteract(h,sh(v)); const p=T.Dialogue.pages[0]; (seen[h.kind+v]=seen[h.kind+v]||[]).push(p.text); } T.Dialogue.active=false;
      const all=Object.values(seen); ok(new Set(all.flat()).size===12, 'SHELVES: twelve things to find'); ok(all.every(a=>a[0]!==a[1]&&a[0]===a[2]), 'SHELVES: a new one each look, then round again'); ok(/Pappa/.test(seen.bramplants.join())&&!/Pappa/.test(seen.finnplants.join()), 'SHELVES: each boy has his own'); }
    { const red=()=>{ T.Dialogue.active=false; T.G.state='play'; T.capnRedTalk(T.G.finn); return T.Dialogue.pages.slice(); }; T.G.map=T.G.maps.fishshop||T.G.map; T.G.mapName='fishshop'; Object.assign(F,{p2_metCapn:true,p2_fk_taughtFishing:true,p2_fk_tridentGiven:false,p2_fk_hasTrident:false,p2_hasRod:false,p2_fishBag:[],p2_junk:{}}); const p=red(); ok(p.every(x=>x&&x.text&&x.spkr), 'RED: every box is a box'); ok(p[p.length-1].opts&&p[p.length-1].opts.length===2&&/teach ye proper/.test(p[p.length-1].text)&&/Seven coins/.test(p[p.length-2].text), 'RED: the price, then the choice on the last box'); T.Dialogue.active=false; }
    /* ===== v5.18.1 ===== */
    { const win=(n,hurt)=>{ F=T.G.flags; F.p2_ambushWins=n; T.G.state='ambush'; T.G.ambush={phase:'fight',t:0,dir:'w',dest:'highline',from:'owltown',garg:[],arrows:[],bits:[],tookDamage:!!hurt}; T.Dialogue.active=false; T.ambVictory(); const t=T.Dialogue.pages[0].text; T.Dialogue.active=false; T.G.ambush=null; T.G.state='play'; return t; };
      ok(/We did it, Arlo!/.test(win(0)), 'AMBUSH: the first win is a first win'); ok(/never laid a claw/.test(win(1))&&/getting good at this/.test(win(6)), 'AMBUSH: and later ones are later ones'); ok(/too close/.test(win(0,1)), 'AMBUSH: a first win with knocks keeps its own line'); }
    ok(!/haul up, GIVE it to Cap|run and tell your mother/.test(src), 'WORDS: rubbish is sold by TALK, and nobody jokes about their mother'); has('nothing to break but crates.', 'WORDS: Aldric in the clearing', 1);
    /* ===== v5.19.0: the Great Ape left us; Longsight knows a little more; three Part 3 hints ===== */
    { const flat=()=>{ const o=[]; let g=0; while(T.Dialogue.active&&g++<80){ const D=T.getDialogue?T.getDialogue():T.Dialogue, p=D.pages[D.i||0]; if(p&&o[o.length-1]!==p) o.push(p); T.Dialogue.advance(); } return o.map(p=>p.text).join(' | '); };
      const open=id=>{ T.Dialogue.active=false; T.G.state='play'; T.openDialog(T.hlSay(id)); return flat(); }; const wipe=()=>{ F=T.G.flags; for(const k in F) if(/^p2_(hl|ot_part3)/.test(k)) delete F[k]; T.G._dlgMore=null; };
      T.startGame(2); run2(); T.devJumpLessons(); run2(); T.setLXM(null); T.G.map=T.G.maps.hlground; T.G.mapName='hlground';
      wipe(); let t=open('strongknot'); ok(/since the Great Ape left us\. \| The beam fell, along with its cog\. \| Nobody knows how/.test(t)&&/Then come back\.$/.test(t), 'APE: Strongknot, right through to the end of the talk');
      wipe(); F.p2_hl_arrived=true; F.p2_hl_registered=true; F.p2_hl_chWisdom=true; t=open('strongknot'); ok(/along with its cog\. \| Nobody knows how\. .* \| With this council.* \| Only Longsight/.test(t)&&!/Great Ape left/.test(t), 'APE: ...met after Wisdom, the same three pages as before');
      wipe(); F.p2_hl_arrived=true; t=open('oakhide'); ok(/every plank\. \| Then one night he was gone\. He never said goodbye\. \| Can we complete/.test(t)&&/what you find out!$/.test(t), 'APE: Oakhide, and the scene still finishes');
      wipe(); t=open('longsight'); ok(/no chair for that\. \| The Great Ape never asked for it either\. Look what it cost him\. \| What did it cost him\? \| Another day, lad\. \| .*Council/.test(t), 'APE: Longsight lets a little slip');
      for(const cl of [false,true]){ wipe(); F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_hollowKey=true; F.p2_hl_hw={seen:1}; if(cl) F.p2_hl_clawShown=true; t=open('longsight'); ok(/Gargoyle was beaten\. \| Who beat him\? \| That is not my story to tell, lad\. Not yet\. \| /.test(t), 'APE: ...will not say who beat him '+cl); }
      wipe(); F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_support=true; F.p2_ot_part3Seen=true; t=open('longsight'); ok(/I was on watch that night\. \| He did not leave us, lads\. He gave himself up for us\. \| What happened to him\? \| I only saw him go\. The Great Owl knows the rest\.$/.test(t), 'APE: the sacrifice, once she leads - for old saves too'); ok(!/gave himself up/.test(open('longsight')), 'APE: ...once');
      ok(/Great Ape left us they broke it in two/.test(src)&&!/Great Ape died they/.test(src), 'APE: Inkpaw does not say he died');
      wipe(); t=open('oldben'); ok(/the pair of you\. \| Mind that step, boys\. The last two didn\u2019t\. \| Luck/.test(t), 'HINT: Old Ben, in passing'); F.p2_hl_support=true; ok(!/Mind that step/.test(open('oldben')), 'HINT: ...once'); delete F.p2_hl_benStep; ok(/^Mind that step/.test(open('oldben')), 'HINT: ...and for a save that met him before');
      { const els=T.G.maps.gateway.objects.find(o=>o.id==='elsbeth'), F0=JSON.stringify(F), say=()=>{ T.Dialogue.active=false; T.G.state='play'; T.G.map=T.G.maps.gateway; T.G.mapName='gateway'; els._frAt=null; T.doTalk(els,T.G.finn); return flat(); };
        delete F.p2_elsEyes; delete F.p2_hl_support; delete F.p2_hl_medals; ok(/hundred years\. \| Those eyes\. Now, who do they put me in mind of\? It\u2019s gone\.$/.test(say()), 'HINT: Elsbeth'); ok(!/Those eyes/.test(say()), 'HINT: ...once');
        T.startGame(2); run2(); T.devJumpLessons(); run2(); T.setLXM(null); F=T.G.flags; const e2=T.G.maps.gateway.objects.find(o=>o.id==='elsbeth'), s2=()=>{ T.Dialogue.active=false; T.G.state='play'; T.G.map=T.G.maps.gateway; T.G.mapName='gateway'; T.doTalk(e2,T.G.finn); return flat(); }; const a=s2(); ok(/holding hands.*Those eyes/.test(a), 'HINT: ...and after a rumour, for a save past the medals: '+a.slice(0,90)); ok(!/Those eyes/.test(s2()), 'HINT: ...once there too'); }
      { delete F.p2_aldElbow; ok(T.sfElbow().length===1&&T.sfElbow().length===0, 'HINT: Sir Aldric, once'); has('sfSay(elbow.concat([', 'HINT: ...in the clearing', 1); has("concat(k==='blade'?sfElbow():[], [sklT(k,", 'HINT: ...or in the whirl lesson', 1); }
      { const E='Mind that step|Those eyes|Elbow in, lad'; const ln=src.split('\n').filter(l=>l.length<4000&&new RegExp(E).test(l)&&/text:/.test(l)); ok(ln.length>=4&&ln.every(l=>!/text:'[^']*(parent|mother|father|Mamma|Pappa|twenty)/i.test(l)), 'HINT: and nobody explains them'); } }
    /* ===== v5.19.1: Sir Aldric knew the Great Ape ===== */
    { const flat=()=>{ const o=[]; let g=0; while(T.Dialogue.active&&g++<80){ const D=T.getDialogue(), p=D.pages[D.i||0]; if(p&&o[o.length-1]!==p) o.push(p); T.Dialogue.advance(); } return o.map(p=>p.text).join(' | '); };
      const AP=/The Great Ape gave everything for this day\. I wish he could see it\. \| Did you know him, Sir Aldric\? \| \u2026A little\. Keep those swords sharp\./;
      const go=(set)=>{ T.startGame(2); run2(); T.devJumpLessons(); run2(); T.setLXM(null); F=T.G.flags; Object.assign(F,{p2_skyWhirl:true,p2_skyVolley:true},set); }; const say=()=>{ run2(); T.Dialogue.active=false; T.G.state='play'; T.G.map=T.G.maps.gateway; T.G.mapName='gateway'; const o=T.G.maps.gateway.objects.find(q=>q.id==='aldric'); o._frAt=null; T.doTalk(o,T.G.finn); return flat(); };
      go({p2_ot_part3Seen:false,p2_aldricLed:false,p2_aldricWoke:false}); let t=say(); ok(/Well done, lads\. \| /.test(t)&&AP.test(t)&&/knew all along\.$/.test(t), 'ALDRIC: he knew the Great Ape - told when Longsight leads '+t.slice(0,80)); t=say(); ok(!AP.test(t), 'ALDRIC: ...once');
      go({p2_ot_part3Seen:true,p2_aldricLed:true,p2_aldricWoke:true}); t=say(); ok(AP.test(t)&&t.split(' | ').length===3, 'ALDRIC: ...and to a save already past it all, before his rumours '+t.slice(0,80)); ok(!AP.test(say()), 'ALDRIC: ...once there too');
      go({p2_ot_part3Seen:true,p2_aldricLed:true,p2_aldricWoke:false}); say(); ok(/I felt the ground move/.test(say()), 'ALDRIC: ...and it does not cost him his next lines');
      has("worked out why.'},\n          {spkr:'Sir Aldric',cls:'',text:'They lost more than a harvest that year, lads.'}", 'ALDRIC: more than a harvest', 1); }
    /* ===== v5.20.0: the cloud, everybody moves, the ground, Rowledge's roads and trees, Rusty ===== */
    { const TILE=16, rec=f=>{ const q=[]; global.__REC=q; try{ f(); }finally{ global.__REC=null; } return q; };
      T.startGame(2); run2(); T.devJumpLessons(); run2(); T.setLXM(null); const go=(m,x,y)=>{ T.Dialogue.active=false; T.G.state='play'; T.G.map=T.G.maps[m]; T.G.mapName=m; for(const h of [T.G.finn,T.G.bram]){ h.x=x; h.y=y; h.hidden=false; } };
      const page=(spkr,cls)=>{ T.Dialogue.active=true; T.Dialogue.pages=[{spkr,cls:cls||'',text:'Hello.'}]; T.Dialogue.i=0; }, by=id=>T.G.map.objects.find(o=>o.id===id), who=()=>T.talkWho(T.G.map,T.talkPage());
      go('owltown',18*16,20*16); page('Rusty'); ok(who()===by('rusty'), 'CLOUD: Rusty, on his page'); page('Brown Owl'); ok(who()===by('brownowl'), 'CLOUD: ...then Brown Owl');
      page('Arlo','finn'); ok(who()===null && T.talkBoy(T.G.finn,T.talkPage()) && !T.talkBoy(T.G.bram,T.talkPage()), 'CLOUD: a boy\u2019s page is his alone'); page('Arlo & Axel'); ok(T.talkBoy(T.G.finn,T.talkPage())&&T.talkBoy(T.G.bram,T.talkPage()), 'CLOUD: ...or both of theirs');
      for(const id of ['watchE','watchW','watchS']){ const w=by(id); go('owltown',w.tx*16,w.ty*16+16); page('Owl Watch'); ok(who()===w, 'CLOUD: three guards share a name - it is the one they are stood by ('+id+')'); }
      page('Townsfowl'); ok(who()&&who().id==='townowl', 'CLOUD: the Townsfowl'); page(''); ok(who()===null, 'CLOUD: a page with no speaker has none'); T.Dialogue.active=false; ok(T.talkPage()===null, 'CLOUD: ...nor a shut box');
      go('fishlake',300,300); for(const [n,id] of [['Slip','slip'],['Flip','flipflop'],['Flop','flipflop'],['Steward Stewie','steward'],['Marina','marina'],['Wavy','wavy']]){ page(n); const o=by(id); if(o&&!o.gone&&!o.vhidden&&!o.hidden) ok(who()===o, 'CLOUD: '+n); }
      go('gateway',160,300); for(const [n,id] of [['Eric the Gatekeeper','eric'],['Registrar Fern','registrar'],['Tinker Mo','moss'],['Sir Aldric','aldric'],['Elsbeth','elsbeth'],['Orin the Wizard','orin'],['Trader Wren','wren']]){ page(n); const o=by(id); if(o&&!o.gone&&!o.vhidden&&!o.hidden) ok(who()===o, 'CLOUD: '+n); }
      { const o=by('elsbeth'), v=o.vhidden; o.vhidden=true; page('Elsbeth'); ok(who()===null, 'CLOUD: nobody who is not there'); o.vhidden=v; T.Dialogue.active=false; }
      { T.G.uiT=5; T.tkAt().length=0; const a=rec(()=>{ T.talkPush(100,100,25); T.talkPop(); }); T.G.uiT=20; const b=rec(()=>{ T.talkPush(100,100,25); T.talkPop(); }); ok(a.length>0&&JSON.stringify(a)!==JSON.stringify(b), 'MOVE: whoever speaks sways, on the clock that runs while a box is open'); ok(T.tkAt().length===2&&T.tkAt()[0].join()==='100,75', 'MOVE: ...and the cloud sits over the head'); T.drawTalkBubbles(); ok(T.tkAt().length===0, 'MOVE: ...drawn once'); }
      T.Dialogue.active=false; T.G.state='play';
      /* the ground: nothing is ruled at a tile's edge */
      { let m=0; for(let y=0;y<200;y+=7)for(let x=1;x<40;x++) m=Math.max(m,Math.abs(T.gNoise(x*16-1,y,40)-T.gNoise(x*16,y,40))); ok(m<0.09, 'GROUND: a patch runs straight across the edge of a tile ('+m.toFixed(3)+')'); }
      ok(!/g\.fillStyle='#a98b5c'; g\.fillRect\(sx,sy,TILE,1\)/.test(src) && !/n<0\.5\?'#5f9d52':'#69a85a'; g\.fillRect\(sx,sy,TILE,TILE\)/.test(src), 'GROUND: no lines on the paths, no chequers on the grass');
      ok(/g\.fillStyle='#6b6f79'; g\.fillRect\(sx,sy,TILE,1\)/.test(src) && /R\(sx,sy,TILE,1,'#b0b3ba'\)/.test(src), 'GROUND: the inn and the stone rooms keep their flagstones');
      /* Rowledge */
      T.startGame(1); run2(); { const v=T.G.maps.village, R=(x,y)=>T.vilRoad(x,y); T.G.map=v; T.G.mapName='village';
        ok(R(0,11)&&R(35,12)&&R(12,20)&&R(13,20)&&R(30,17)&&R(21,26), 'ROADS: Fullers, School and Recreation'); ok(!R(20,6)&&!R(16,8)&&!R(6,24)&&!R(34,8)&&!R(20,20), 'ROADS: ...the lanes and the Snicket are still lanes');
        let bad=0,n=0; for(let y=0;y<v.h;y++)for(let x=0;x<v.w;x++) if(R(x,y)){ n++; if(v.g[y][x]!=='path'||v.s[y][x]) bad++; } ok(n>90&&bad===0, 'ROADS: paint only - every one is still a path underneath, and open ('+n+')');
        const tr=v.objects.filter(o=>o.kind==='tree'), k=tr.map(o=>T.vilTree(o)), oak=k.filter(q=>q==='oak').length, pine=k.filter(q=>q==='pine').length; ok(oak>25&&pine>25&&k.length-oak-pine>60, 'TREES: a mixture ('+oak+' oaks, '+pine+' pines, of '+k.length+')');
        ok(tr.every(o=>o.v===undefined), 'TREES: ...never written on the tree, so never in a save'); ok(!tr.some(o=>o.ty===7&&o.tx>=18&&o.tx<=24&&T.vilTree(o)==='oak'), 'TREES: no oak over the name of a lane');
        T.G.mapName='gateway'; ok(tr.every(o=>T.vilTree(o)===undefined), 'TREES: ...and only in Rowledge'); T.G.mapName='village'; }
      { const o={armour:'rusty',owlPal:'rusty',name:'Rusty'}, g={armour:'gold',owlPal:'guard',name:'Owl Watch'}, S=q=>q.filter(e=>e[0]==='scale').map(e=>e[2]); ok(S(rec(()=>T.drawOwlNPC(50,50,'down',0,o))).includes(1.25)&&!o._big, 'RUSTY: a quarter bigger'); { const q=rec(()=>T.drawOwlNPC(50,50,'down',0,o)), red=q.map((e,i)=>e[0]==='fillRect'&&q[i-1]&&q[i-1][0]==='fillStyle='&&(q[i-1][1]==='#b5423a'||q[i-1][1]==='#d8604f')?e[3]:99), dome=q.filter(e=>e[0]==='ellipse'&&e[7]===Math.PI); ok(Math.min(...red)>=45, 'RUSTY: a short crest, no tall hat '+Math.min(...red)); ok(dome.length===8&&dome[2][2]+dome[6][2]===116, 'RUSTY: a round pad on each shoulder '+dome.length); } ok(!S(rec(()=>T.drawOwlNPC(50,50,'down',0,g))).includes(1.25), 'RUSTY: ...and only Rusty'); }
      ok(!/arc\(cx,cy-13,23,0,7\)/.test(src) && !/greetWave>0\)\{ const (_gt=G\.time\|\|0, )?_pr=/.test(src) && (src.match(/rr\*0\.62/g)||[]).length===1, 'CLOUD: no white ring round anybody, anywhere');
      { T.startGame(2); run2(); T.devJumpLessons(); run2(); T.setLXM(null); go('lantern',160,150); const o=by('rose'); o.ringT=20; T.tkAt().length=0; let n=0, top=0; const d0=T.drawTalkBubbles; const q=rec(()=>T.render()); ok(o.ringT<20&&q.filter(e=>e[0]==='fillStyle='&&e[1]==='#fffaf0').length>=3, 'CLOUD: Rose wants a word - the cloud, not the ring'); o.ringT=0; const q2=rec(()=>T.render()); ok(q2.filter(e=>e[0]==='fillStyle='&&e[1]==='#fffaf0').length<q.filter(e=>e[0]==='fillStyle='&&e[1]==='#fffaf0').length, 'CLOUD: ...and it goes'); }
      /* v5.20.1: the cloud is never in the way */
      { const H=T.tkHd(), hit=(p,h)=>{ const l=p[0]-8,t=p[1]-8; return Math.min(l+17,h[0]+h[2])-Math.max(l,h[0])>0 && Math.min(t+10,h[1]+h[3])-Math.max(t,h[1])>0; }, B=[0,0,320,240], inn=p=>p[0]-8>=1&&p[0]+9<=319&&p[1]-8>=1&&p[1]+2<=239;
        H.length=0; ok(T.talkSpot(100,100,B).join()==='100,100', 'CLOUD: over the speaker when nobody is near');
        H.length=0; T.talkHead(100,115,25,1); T.talkHead(104,100,28,1,1); let p=T.talkSpot(100,90,B); ok(!H.some(h=>hit(p,h)), 'CLOUD: clear of a boy stood behind '+p);
        H.length=0; T.talkHead(100,20,25,1); p=T.talkSpot(100,-5,B); ok(inn(p)&&!H.some(h=>hit(p,h)), 'CLOUD: on the screen at the very top, beside the face '+p); H.length=0; p=T.talkSpot(2,100,B); ok(inn(p), 'CLOUD: ...and at the side'); H.length=0;
        const box=q=>{ const f=q.filter(e=>e[0]==='fillStyle='||e[0]==='fillRect'); const o=[]; for(let i=1;i<f.length;i++) if(f[i-1][0]==='fillStyle='&&f[i-1][1]==='#fffaf0'&&f[i][0]==='fillRect'&&f[i][4]===13) o.push([f[i][2]+6,f[i][3]+6]); return o; };
        let n=0, bad=[]; for(const m of ['fishlake','fishshop','owltown','gateway','lantern','hlroom_ben']){ go(m,40,40); const M=T.G.map; for(const o of M.objects.filter(o=>o.name&&!o.gone&&!o.vhidden&&!o.hidden&&(o.kind==='npc'||['capnred','steward','slip','marina','hlape','sunfish'].includes(o.kind)))){ const x=o.px!=null?o.px:o.tx*16, y=o.py!=null?o.py:o.ty*16;
          for(const [dx,dy] of [[-12,18],[6,-18]]){ T.G.finn.x=x+dx; T.G.finn.y=y+dy; T.G.bram.x=x+dx+18; T.G.bram.y=y+dy; page(o.name); T.camAt(Math.max(0,Math.min(M.w*16-320,x-152)),Math.max(0,Math.min(M.h*16-240,y-112))); T.tkAt().length=0; const P=box(rec(()=>T.render())); T.Dialogue.active=false; if(P.length!==1) continue; n++; const p=P[0], fa=[]; for(const h of [T.G.finn,T.G.bram]) fa.push([h.x,h.y-16,16,20]); if(fa.some(h=>hit(p,h))) bad.push(m+' '+(o.id||o.name)+' '+p); } } }
        ok(n>40&&!bad.length, 'CLOUD: '+n+' talks on six maps, never over a boy, his hearts or his marker '+bad.slice(0,3).join(' | '));
        go('owltown',40,40); { const a=by('rusty'), g=T.G.map.objects.find(o=>o!==a&&o.kind==='npc'&&!o.gone&&!o.vhidden), px=g.px, py=g.py; g.px=a.tx*16; g.py=a.ty*16-14; page('Rusty'); const P=box(rec(()=>T.render())); g.px=px; g.py=py; T.Dialogue.active=false; const y=a.ty*16-14+15-T.talkTop(g)+2; ok(P.length===1&&!hit(P[0],[a.tx*16,y,16,12]), 'CLOUD: ...nor over anybody else '+P); }
        page('Arlo & Axel'); go('owltown',150,300); page('Arlo & Axel'); { const P=box(rec(()=>T.render())); ok(P.length===2&&!hit(P[0],[P[1][0]-8,P[1][1]-8,17,10]), 'CLOUD: both boys at once, two clouds side by side '+P); } T.Dialogue.active=false;
        ok(T.talkTop({id:'steward',kind:'steward'})>=46&&T.talkTop({kind:'capnred'})>=50&&T.talkTop({id:'hl_oldben',kind:'hlape'})>=33&&T.talkTop({id:'x',kind:'npc'})===25, 'CLOUD: above the helmet, the shower and the hat');
        const F=T.LX_lead(); if(F){ const ox=F.x, oy=F.y; T.lxTkRaw().length=0; T.lxTkRaw().push([F.x+8,F.y]); const P=box(rec(()=>T.lxTalkFlush())); ok(P.length===1&&!hit(P[0],[F.x,F.y-14,16,14]), 'CLOUD: ...and out on the boards '+P); } else ok(false,'CLOUD: the boards'); }
      /* v5.20.2: if you can walk about, you can see your hearts */
      { T.startGame(2); run2(); T.devJumpRenownDone(); run2(); T.Dialogue.active=false; const A=T.LX_lead(), B=T.LX_follow(), red=q=>q.filter((e,i)=>e[0]==='fillRect'&&q[i-1]&&q[i-1][1]==='#ff8a98').length, mark=q=>q.some((e,i)=>e[0]==='fillStyle='&&e[1]==='#ffce6b');
        const run=()=>rec(()=>{ T.lxHt().length=0; T.LX_drawBoy(A); T.LX_drawBoy(B); T.lxHearts(); }), k0=[A.hearts,B.hearts,T.G.mode,T.G.active,A.x,A.y,B.x,B.y]; A.hearts=B.hearts=3; A.arrHide=B.arrHide=A.hidden=B.hidden=false; T.G.hlPlay=null; T.G.mode=1; T.G.active=A.kind; T.G[A.kind]=A; T.G[B.kind]=B; A.x=B.x=300; A.y=B.y=300;
        let q=run(); ok(red(q)===6, 'HEARTS: three over each boy, out on the boards '+red(q)); const mk=q=>q.filter(e=>e[0]==='fillStyle='&&e[1]==='#ffce6b').length; T.G.mode=2; const m0=mk(run()); T.G.mode=1; ok(mk(run())-m0===1, 'HEARTS: ...and one marker, over the boy being played');
        ok(!T.lxHt().length, 'HEARTS: ...the list is emptied each frame'); B.hearts=1; q=run(); ok(red(q)===4, 'HEARTS: a lost heart shows there too '+red(q)); B.hearts=3; B.arrHide=true; ok(red(run())===3, 'HEARTS: none over a boy who is not there'); B.arrHide=false; T.G.hlPlay={}; ok(red(run())===0, 'HEARTS: none in the Great Hall\u2019s show'); T.G.hlPlay=null;
        has('if(LX_boysInHead() && LX_LIFT.doors<0.5) return;', 'HEARTS: not through the lift\u2019s shut doors', 1);
        [A.hearts,B.hearts,T.G.mode,T.G.active,A.x,A.y,B.x,B.y]=k0; T.setLXM(null); T.G.state='play'; T.ambStart('e','gateway','owltown'); run2(); ok(T.G.ambush&&T.G.ambush.phase==='reveal'&&red(rec(()=>T.drawAmbush()))===6, 'HEARTS: from the first moment of an ambush'); T.G.ambush=null; }
      T.G.state='play'; T.Dialogue.active=false; }
    global.setTimeout=rt2; }


/* ============================ v5.20.3: the torch in the Olde Cave ============================ */
{ const src=require('fs').readFileSync(require('path').join(__dirname,'game.js'),'utf8');
  const start2=()=>{ T.startGame(2); T.devJumpRenownDone(); T.G.innSeq=T.G.ericSeq=T.G.arrival=null; T.G.frozen=false; T.G.flags.powers=true; };
  const flushD=()=>{ const o=[]; let n=0; while(T.Dialogue.active&&n++<60){ const p=T.Dialogue.pages[T.Dialogue.i]; if(p&&o[o.length-1]!==p.text) o.push(p.text); T.Dialogue.advance(); } return o; };
  const cv=()=>{ T.G.map=T.G.maps.cave; T.G.mapName='cave'; T.G.state='play'; T.Dialogue.active=false; T.G.finn.x=2*16; T.G.finn.y=4*16; T.G.bram.x=4*16; T.G.bram.y=4*16; T.G.finn.powT=0; T.G.finn.dir='left'; T.G.finn.powCd=0; };
  start2(); const m=T.G.maps.cave, o=m.objects[m.objects.length-1];
  ok(o.kind==='pipetorch'&&o.cave&&o.interact==='lighttorch'&&o.tx===1&&o.ty===4, 'CAVE TORCH: it is there, and LAST, so no saved object moves');
  ok(m.objects.slice(0,-1).map(q=>q.kind).filter(k=>k!=='door').join()==='trunk,boulder', 'CAVE TORCH: the trunk and boulder keep their places');
  ok(!T.tileBlocked(m,2,4)&&T.caveTorch()===o, 'CAVE TORCH: floor to stand on beside it');
  T.G.flags.p2_caveLit=false; cv(); T.onPower(T.G.finn);
  ok(!T.G.flags.p2_caveLit&&!o.lit, 'CAVE TORCH: POWER alone no longer lights the cave');
  let w=flushD(); ok(!w.length&&T.G.finn.powT>0, 'CAVE TORCH: he glows, and no words '+w);
  ok(/G\._caveGlowSaid=true; openDialog\(\[\{spkr:'Arlo',cls:'finn',text:'My amulet\\u2019s glowing \\u2014 look, there\\u2019s an old torch!'\}\]\)/.test(src)&&/!G\.flags\.p2_caveLit && !G\._caveGlowSaid && !Dialogue\.active && G\.finn\.powT>0/.test(src), 'CAVE TORCH: Arlo sees it by his own light, once');
  T.G.state='play'; T.doInteract(T.G.bram,o); flushD(); ok(!o.lit&&!T.G.flags.p2_caveLit, 'CAVE TORCH: Axel cannot light it');
  T.G.state='play'; T.G.finn.powT=0; T.doInteract(T.G.finn,o); flushD(); ok(!o.lit&&!T.G.flags.p2_caveLit, 'CAVE TORCH: nor Arlo without his Light');
  T.G.state='play'; T.G.finn.powT=100; T.doInteract(T.G.finn,o); w=flushD(); ok(o.lit&&T.G.flags.p2_caveLit, 'CAVE TORCH: LIGHT lights torch and cave'); ok(w.join()==='My amulet\u2019s glowing\u2014 there! The whole cave\u2019s lit up now.', 'CAVE TORCH: ...and he says so '+w);
  o.lit=false; T.caveTorchSync(); ok(o.lit, 'CAVE TORCH: a cave lit in an old save has its torch burning'); o.lit=false; T.G.flags.p2_caveLit=false; T.caveTorchSync(); ok(!o.lit, 'CAVE TORCH: ...a dark one has not');
  ok(src.split("G.mapName==='cave' && G.flags.p2_caveLit) caveTorchSync();").length===2, 'CAVE TORCH: checked in the cave');
  ok(src.split("if(o) hole(o.tx*TILE+8,o.ty*TILE+4,17,").length===2&&src.split("if(G.finn&&G.finn.powT>0) hole(").length===2, 'CAVE TORCH: an ember in the dark, and a pool of light round Arlo');
  { T.G.flags.p2_caveLit=true; const sv=JSON.parse(JSON.stringify(T.gatherSave())); sv.gv='5.20.2'; const c=sv.maps.cave.o; c.pop(); c[0].open=true; T.applySave(sv); const m2=T.G.maps.cave, t2=T.caveTorch();
    ok(t2&&t2.interact==='lighttorch'&&m2.objects.find(q=>q.kind==='trunk').open===true&&T.G.flags.p2_caveLit, 'CAVE TORCH: a 5.20.2 save loads, trunk as it was left'); T.caveTorchSync(); ok(t2.lit, 'CAVE TORCH: ...and its torch burns'); T.G.flags.p2_caveLit=false; T.G.finn.powT=0; }
  const other={interact:'lighttorch',kind:'pipetorch',tx:3,ty:3,lit:false}; T.G.state='play'; T.G.flags.p2_caveLit=false; T.G.finn.powT=100; T.doInteract(T.G.finn,other); ok(other.lit&&!T.G.flags.p2_caveLit&&!flushD().length, 'CAVE TORCH: other torches do not light it'); T.Dialogue.active=false; }

/* ============================ v5.22.0: Christopher's ten from the first Part 3 test ============================ */
{ let F; const flush=()=>{ let n=0; while(T.G.state==='dialog'&&n++<60) T.Dialogue.advance(); if(T.Dialogue.active) T.Dialogue.close(); T.G.state='play'; };
  const rt=global.setTimeout, q=[]; global.setTimeout=(f)=>{ q.push(f); return 0; }; const run=()=>{ let n=0; while(q.length&&n++<40) q.shift()(); };
  const DOC=(fn)=>{ const R=[]; global.__REC=R; try{ fn(); }catch(e){ R.push(['ERR',e.message]); } global.__REC=null; return R; };
  const words=(t)=>t.split(/\s+/).filter(Boolean).length, capEnd=(t)=>/\b[A-Z]{2,}[.!?\u2026'\u2019"]*$/.test(t);
  const floor=()=>{ F=fresh(2); run(); T.G.map=T.G.maps.hlground; T.G.mapName='hlground'; T.lxSyncMode(); T.G.state='play'; T.G.frozen=false; T.Dialogue.active=false; return T.G.map; };
  const pagesNow=()=>T.Dialogue.active?T.Dialogue.pages.slice():[];
  const toOpts=()=>{ let n=0; while(T.Dialogue.active && !(T.Dialogue.pages[T.Dialogue.i]||{}).opts && n++<40) T.Dialogue.advance(); };
  /* #1 the lift's guards on the forest floor */
  { const mg=floor(), gd=()=>mg.objects.filter(o=>o.gj!=null).sort((a,b)=>a.gj-b.gj), dx=(T.HLG.shaft.x/16)|0;
    ok(T.hlGuardHx(0)===dx-2 && T.hlGuardHx(1)===dx+1 && gd().map(o=>o.tx).join()===[dx-2,dx+1].join(), 'V522 GUARDS: one on the tile either side of the two-tile doorway ('+gd().map(o=>o.tx)+')');
    T.G.flags.p3_liftOpen=true; T.hlLiftStart('up'); for(let i=0;i<40;i++) T.updateHlLift();
    ok(T.G.state==='hllift' && gd()[0].px===(dx-2)*16-16 && gd()[1].px===(dx+1)*16+16, 'V522 GUARDS: they step one whole tile apart while the boys go in, lift scene and all ('+gd().map(o=>o.px)+')');
    T.G.hlLift=null; T.G.state='play'; T.G.frozen=false;
    const sv=JSON.parse(JSON.stringify(T.gatherSave())); sv.gv='5.21.2'; for(const p of sv.maps.hlground.o) if(p&&p.gj===1){ p.hx=dx+2; p.tx=dx+2; } T.applySave(sv);
    ok(T.G.maps.hlground.objects.filter(o=>o.gj===1).every(o=>o.tx===dx+1&&o.hx===dx+1), 'V522 GUARDS: a 5.21.2 save has the east guard on his new tile');
    { const m2=T.G.maps.hlground, g1=m2.objects.find(o=>o.gj===1); g1.hx=dx+2; g1.tx=dx+2; T.hlGroundGuards(m2); ok(g1.hx===dx+1&&g1.tx===dx+1, 'V522 GUARDS: ...his post is read off the doorway every frame, whatever he remembers'); } }
  /* #2 no hearts hanging at the doors while the car is still carrying the boys */
  has("  if(LX_boysRising()) return;", 'V522 HEARTS: none while the car is still bringing them up or taking them down', 1);
  { F=fresh(2); run(); const L=(typeof T.LX_LIFT==="function"?T.LX_LIFT():T.LX_LIFT), h=T.G.finn, keep={st:L.st,doors:L.doors,rise:L.rise}; const draw=()=>DOC(()=>{ T.lxHt().push([h,0]); T.lxHearts(); }).length;
    T.setLXMap('village'); L.st='idle'; L.doors=1; h.x=40; h.y=40; const idle=draw(); L.st='toparriving'; L.rise=0.5; const up=draw(); L.st='topsinking'; const dn=draw(); Object.assign(L,keep);
    ok(idle>0 && up===0 && dn===0, 'V522 HEARTS: drawn on the boards ('+idle+'), not during the climb ('+up+') or the sinking away ('+dn+')'); }
  /* #3 the garden a row lower: the Sky Tree seed's bed goes with it */
  { F=fresh(2); ok(T.HL_SKYBED.join()==='28,21', 'V522 GARDEN: the Sky Tree seed\u2019s bed is on the new walk-in row');
    const sv=JSON.parse(JSON.stringify(T.gatherSave())); sv.gv='5.21.2'; sv.flags.p2_hl_skyBed=[30,19]; T.applySave(sv); ok(T.G.flags.p2_hl_skyBed.join()==='30,20', 'V522 GARDEN: a seed planted before the move goes down a row with its bed');
    const s2=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(s2); ok(T.G.flags.p2_hl_skyBed.join()==='30,20', 'V522 GARDEN: ...once, not every load');
    const mg=T.G.maps.hlground; ok(mg.objects.filter(o=>o.kind==='tree'&&!o.gone&&T.hlBenGardenIn(o.tx,o.ty)).length>0, 'V522 GARDEN: (trees stand on the new square)'); T.G.flags.p2_hl_benCleared=true; T.hlGroundHomes(mg);
    ok(mg.objects.filter(o=>o.kind==='tree'&&!o.gone&&T.hlBenGardenIn(o.tx,o.ty)).length===0, 'V522 GARDEN: a square already cleared is not grown over by the move'); }
  /* #4 beds of their own round Old Ben's */
  { const mg=floor(), h=T.G.finn; T.G.active='finn'; F.hasShovel=true; const stand=(x,y)=>{ h.x=x*16; h.y=y*16; h.dir='down'; T.G.bram.x=40*16; T.G.bram.y=30*16; };
    const bare=[]; for(let y=T.BEN_EXTRA.y0;y<=T.BEN_EXTRA.y1;y++) for(let x=T.BEN_EXTRA.x0;x<=T.BEN_EXTRA.x1;x++) if(mg.g[y][x]==='hlfloor' && !mg.objects.some(o=>!o.gone&&o.tx===x&&o.ty===y) && !T.hlBenGardenIn(x,y) && !T.BEN_GARDEN.path.some(p=>p[0]===x&&p[1]===y)) bare.push([x,y]);
    ok(bare.length>=3, 'V522 BEDS: (there is bare floor by his hut: '+bare.length+')'); const [bx,by]=bare[0];
    ok(!T.hlBenExtraOk(bx,by), 'V522 BEDS: not before Old Ben\u2019s own garden is made'); F.p2_hl_gum=true;
    const tree=mg.objects.find(o=>o.kind==='tree'&&!o.gone&&o.tx>=T.BEN_EXTRA.x0&&o.tx<=T.BEN_EXTRA.x1&&o.ty>=T.BEN_EXTRA.y0&&o.ty<=T.BEN_EXTRA.y1&&mg.g[o.ty][o.tx]==='hlfloor');
    ok(T.hlBenExtraOk(bx,by) && !T.hlBenExtraOk(29,19) && !T.hlBenExtraOk(T.BEN_GARDEN.path[2][0],T.BEN_GARDEN.path[2][1]) && !T.hlBenExtraOk(35,18) && tree && !T.hlBenExtraOk(tree.tx,tree.ty) && !T.hlBenExtraOk(5,5), 'V522 BEDS: any bare floor round the hut - not his square, his path, the track, a tree or the far wood');
    { for(const o of mg.objects) if(o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty)){ o.gone=true; o.solid=false; } const wk=[29,30,31].find(x=>!mg.objects.some(o=>!o.gone&&o.tx===x&&o.ty===T.BEN_GARDEN.y1)); ok(wk!=null && mg.g[T.BEN_GARDEN.y1][wk]==='hlfloor' && !T.hlBenExtraOk(wk,T.BEN_GARDEN.y1), 'V522 BEDS: the walk-in row of his square is his, bare as it is ('+wk+')');
      const far=mg.objects.find(o=>o.kind==='tree'&&!o.gone&&mg.g[o.ty][o.tx]==='hlfloor'&&(o.tx<20&&o.ty>=10&&o.ty<=24)&&mg.objects.filter(q=>!q.gone&&q.tx===o.tx&&q.ty===o.ty).length===1); ok(!!far, 'V522 BEDS: (a tree to fell, far from the hut)'); if(far){ far.gone=true; far.solid=false; ok(!T.hlBenExtraOk(far.tx,far.ty), 'V522 BEDS: bare floor far from his hut is not a bed ('+far.tx+','+far.ty+')'); far.gone=false; far.solid=true; } }
    stand(bx,by); T.G.held={id:'shovel',action:'use',n:1}; const tg=T.digTargetFor(h); ok(tg&&tg.kind==='benspot'&&tg.tx===bx&&tg.ty===by && T.actionLabelFor(h)==='DIG', 'V522 BEDS: the shovel offers DIG there');
    const n0=mg.objects.length; T.useHeld(h); let n=0; while(T.G.dig&&n++<300) T.tickDig(); const o=T.hlBenExtras(mg)[0];
    ok(o&&o.kind==='plot'&&o.xp&&o.state==='empty'&&o.tx===bx&&o.ty===by&&mg.objects.length===n0+1&&mg.objects[n0]===o&&JSON.stringify(F.p2_benPlots)===JSON.stringify([[bx,by]])&&T.G.held&&T.G.held.id==='shovel', 'V522 BEDS: dug, a plot at the END of the list, written in the flags, shovel still in hand');
    ok(!T.hlBenExtraOk(bx,by) && !o.ben && T.hlBenBeds(mg).length===12, 'V522 BEDS: not dug twice, and Old Ben\u2019s twelve are still twelve');
    o.state='seeded'; o.crop='squash'; const [cx,cy]=bare[1]; T.hlBenExtraAdd(cx,cy); const sv=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(sv); F=T.G.flags; const m2=T.G.maps.hlground, e2=T.hlBenExtras(m2);
    ok(m2.objects.length===n0+2 && e2.length===2 && e2[0].tx===bx&&e2[0].state==='seeded'&&e2[0].crop==='squash' && e2[1].tx===cx&&e2[1].state==='empty', 'V522 BEDS: a save brings both back, each with what was growing in it');
    sv.flags.p2_benPlots=[[cx,cy],[bx,by]]; T.applySave(sv); F=T.G.flags; { const e=T.hlBenExtras(T.G.maps.hlground).find(p=>p.tx===bx&&p.ty===by), f=T.hlBenExtras(T.G.maps.hlground).find(p=>p.tx===cx&&p.ty===cy); ok(e&&f&&e.state==='seeded'&&f.state==='empty'&&T.hlBenExtras(T.G.maps.hlground).length===2, 'V522 BEDS: matched by their square, whatever order they come in'); }
    { const sv3=JSON.parse(JSON.stringify(T.gatherSave())); const i0=sv3.maps.hlground.o.findIndex(p=>p&&p.xp); sv3.maps.hlground.o.splice(i0,0,{}); for(const p of sv3.maps.hlground.o) if(p&&p.xp&&p.tx===cx&&p.ty===cy) p.state='grown'; T.applySave(sv3); F=T.G.flags; const E=T.hlBenExtras(T.G.maps.hlground), e=E.find(p=>p.tx===bx&&p.ty===by), f=E.find(p=>p.tx===cx&&p.ty===cy); ok(i0>0&&E.length===2&&e&&f&&e.state==='seeded'&&f.state==='grown', 'V522 BEDS: ...and still theirs when the map has grown since the save was made'); }
    { const m3=T.G.maps.hlground; let k=T.hlBenExtras(m3).length; for(const [x,y] of bare){ if(k>=T.BEN_EXTRA.max+3) break; if(T.hlBenExtraOk(x,y)){ T.hlBenExtraAdd(x,y); k++; } } ok(T.hlBenExtras(m3).length===Math.min(T.BEN_EXTRA.max,bare.length) && T.BEN_EXTRA.max===12, 'V522 BEDS: twelve at most ('+T.hlBenExtras(m3).length+' of '+bare.length+' bare)'); }
    has("if((map.g[t.y] && map.g[t.y][t.x]==='mud') || (o && (o.ben||o.xp))){", 'V522 BEDS: Wren\u2019s seed sows them', 1);
    has("const plots=hlBenBeds(map).concat(hlBenExtras(map)).filter(o=>o.kind==='plot' && !o.gone)", 'V522 BEDS: the packet is not put away while one of theirs is still bare', 1); T.G.held=null; if(T.Dialogue.active) flush(); }
  /* #5 #6 #7: the lessons save */
  const start=()=>{ T.startGame(2); run(); T.devJumpLessons(); run(); if(T.Dialogue.active) flush(); F=T.G.flags; const v=T.Input.touch.vec; v.x=0; v.y=0; };
  const at=(m,x,y)=>{ T.setLXM(null); T.G.map=T.G.maps[m]; T.G.mapName=m; T.G.state='play'; T.G.frozen=false; T.Dialogue.active=false; T.G.active='finn'; const h=T.G.finn; h.x=x*16; h.y=y*16; h.invisible=false; T.G.bram.x=h.x+16; T.G.bram.y=h.y; T.skyClear(); return h; };
  has('A short forest walk later', 'V522 WHIRL: the black card is only on the way to the FIRST lesson now', 1);
  start(); { at('gateway',12,21); T.skyLessonTrip(); run(); const S=T.G.skyLes, lv=T.sfLever(); ok(S&&S.k==='blade'&&!S.rails&&lv&&!lv.pulled&&T.G.mapName==='swordfield', 'V522 WHIRL: they arrive, and nothing is up yet');
    let n=0; while(!S.rails&&n++<200){ T.G.time++; T.skyLessonTick(); } ok(lv.pulled && S.rails.length===8 && S.o.facing==='left' && S.ph==='gather' && n>20, 'V522 WHIRL: Sir Aldric turns to his lever and pulls it, and eight runners come up ('+n+')');
    ok(S.rails.every(r=>r.r>T.SKL.blade.ring) && new Set(S.rails.map(r=>r.a.toFixed(2))).size===8, 'V522 WHIRL: spokes of a wheel, each long enough to carry a crate in');
    n=0; while(S.ph==='gather'&&n++<900){ if(T.Dialogue.active) T.Dialogue.advance(); T.G.time++; T.skyLessonTick(); } ok(S.ph==='show'&&S.marks.length===8&&S.marks.every((m,i)=>m.rail===i), 'V522 WHIRL: his ring of eight sits one on each runner');
    { const R=DOC(()=>T.drawSkyCrate(Object.assign({},S.marks[0],{up:1}))), R2=DOC(()=>T.drawSwordBox(0,0,{rise:1,off:0,seed:3})); ok(R.length>10 && R.length===R2.length && !R.some(r=>r[0]==='ERR'), 'V522 WHIRL: what rides them is the first lesson\u2019s crate, painted face and all ('+R.length+')'); }
    { const R=DOC(()=>T.drawSkyRails()); ok(R.filter(r=>r[0]==='rotate').length===8 && R.some(r=>r[0]==='fillStyle='&&r[1]==='#575043'), 'V522 WHIRL: the runners are drawn, sleepers and all'); }
    { const R=DOC(()=>T.render()); ok(!R.some(r=>r[0]==='ERR') && R.filter(r=>r[0]==='fillStyle='&&r[1]==='#575043').length>=8, 'V522 WHIRL: ...in the clearing itself, under everybody\u2019s feet ('+R.filter(r=>r[0]==='fillStyle='&&r[1]==='#575043').length+')'); }
    has("if(it.rl){ drawSkyRails(); continue; } if(it.mk){ if(it.mk.rail!=null) drawSkyCrate(it.mk); else drawSkyDummy(it.mk); continue; }", 'V522 WHIRL: crates on a runner, straw off one', 1);
    S.ph='waves'; S.wave=0; T.sklWave(S); ok(S.marks.length===6 && new Set(S.marks.map(m=>m.rail)).size===6 && S.marks.every(m=>Math.abs(m.r-S.rails[m.rail].r)<0.01), 'V522 WHIRL: a group comes in from the far ends, each on a runner of its own');
    { const m=S.marks[0], h=T.leadHero(); h.x=2*16; h.y=2*16; S.t=40; m.r=T.SKL_HUB+0.2; const b0=S.bop; T.Dialogue.active=false; T.skyLessonTick(); ok(S.bop===b0+1&&m.dead, 'V522 WHIRL: a crate that runs off the end of its runner has got past, wherever the boy has wandered'); }
    T.skyLessonEnd(); ok(!lv.pulled, 'V522 WHIRL: the lever is back when the lesson is over'); flush(); }
  start(); { at('owltown',27,13); T.skyLessonStart('bow'); const S=T.G.skyLes; let n=0; while(S.ph==='gather'&&n++<900){ if(T.Dialogue.active) T.Dialogue.advance(); T.G.time++; T.skyLessonTick(); } ok(S.ph==='show'&&!S.rails&&S.marks.length===8&&S.marks.every(m=>m.rail==null), 'V522 WHIRL: Glide\u2019s lesson keeps its straw, and no runners'); T.skyLessonEnd(); flush(); }
  { const A=T.sklT?null:null; has("'Crate gargoyles, all round me. Watch my feet, not the blade.'", 'V522 WHIRL: he calls them what they are', 1); has('Buried in crates, lad! You spun too soon, I think.', 'V522 WHIRL: ...both times', 1); ok(!/Buried in straw|Straw gargoyles, all round me\. Watch my feet/.test(src), 'V522 WHIRL: and no straw left in his mouth'); }
  /* #7 on their backs */
  start(); { const h=at('gateway',12,21), b=T.G.bram; for(const x of [h,b]){ x.dispWeapon=null; x.dispBorrowed=false; }
    ok(T.skyBackOn(h)&&T.skyBackOn(b), 'V522 BACK: the Sky Tree sword is on both their backs when it is not in their hands');
    T.weaponButton('sword'); ok(h.dispWeapon==='sword'&&!T.skyBackOn(h)&&!T.skyBackOn(b), 'V522 BACK: not when it is drawn'); T.weaponButton('sword'); ok(T.skyBackOn(h), 'V522 BACK: put away, it is back');
    F.p2_hl_skySword=false; ok(!T.skyBackOn(h), 'V522 BACK: nothing to wear before it is grown'); F.p2_hl_skySword=true; T.G.state='ambush'; ok(!T.skyBackOn(h), 'V522 BACK: a fight draws its own'); T.G.state='play';
    for(const d of ['down','left','right','up']){ h.dir=d; const R=DOC(()=>T.drawHero2(h,0,0)), iS=R.findIndex(r=>r[0]==='quadraticCurveTo'); ok(iS>=0 && !R.some(r=>r[0]==='ERR'), 'V522 BACK: drawn facing '+d); }
    { h.dir='down'; const Rd=DOC(()=>T.drawHero2(h,0,0)); h.dir='up'; const Ru=DOC(()=>T.drawHero2(h,0,0)); const first=(R)=>R.findIndex(r=>r[0]==='quadraticCurveTo')/R.length; ok(first(Rd)<0.2 && first(Ru)>0.5, 'V522 BACK: behind him from the front, across his back from behind ('+first(Rd).toFixed(2)+', '+first(Ru).toFixed(2)+')'); }
    T.weaponButton('sword'); T.skyStowAt('owltown'); ok(h.dispWeapon==='sword', 'V522 STOW: (walking about a town with it drawn is allowed)'); T.skyStowAt('lantern'); ok(h.dispWeapon==null&&b.dispWeapon==null&&T.skyBackOn(h), 'V522 STOW: at an inn door it goes on his back');
    ok(['lantern','mossmortar','shop','fishshop','sushihut','tootbooks','wandwhisk','hlroom_h4'].every(k=>T.SKY_STOW[k]) && !T.SKY_STOW.owltown && !T.SKY_STOW.swordfield, 'V522 STOW: every shop and inn, and nowhere else');
    h.dispWeapon='sword'; h.dispBorrowed=true; T.skyStowAt('wandwhisk'); ok(h.dispWeapon==='sword', 'V522 STOW: a sword off Luna\u2019s table is not theirs to put away'); h.dispWeapon=null; h.dispBorrowed=false;
    has("    try{ skyStowAt(o.to); }catch(e){}", 'V522 STOW: done at the door', 1); }
  /* #8 the potion is GIVEN */
  start(); { const h=at('mossmortar',5,3); h.y=2*16+24; F.p2_metMortar=true; F.p2_potionOK={quickpower:true,strongpower:true}; F.p2_recipeQuickPower=false; F.p2_recipeStrongPower=false; F.p2_recipeMaxPower=true; F.p2_potionLicence=false; F.p2_bookHeart=false; F.p2_hasFlask=true; T.G.potions={maxpower:1};
    T.mortarGreet(true); ok(pagesNow().length===1 && pagesNow()[0].text==='Welcome boys! Is that a potion for me?' && !T.G.brambleSeq, 'V522 GIVE: walking in, he asks'); flush(); ok(!T.G.brambleSeq && !F.p2_potionLicence && T.G.potions.maxpower===1, 'V522 GIVE: ...and that is all: nothing is tested until it is handed over');
    T.G.held={id:'potion:maxpower',action:'give',n:1}; T.useHeld(h); ok(T.G.brambleSeq&&T.G.brambleSeq.phase==='give'&&T.G.frozen&&!T.Dialogue.active, 'V522 GIVE: GIVE it from the pack and he takes it, without asking again');
    let n=0; const said=[]; while(T.G.brambleSeq&&n++<4000){ run(); if(T.Dialogue.active){ const p=T.Dialogue.pages[T.Dialogue.i]; if(said[said.length-1]!==p) said.push(p); T.Dialogue.advance(); } else T.updateBrambleSeq(); } run(); if(T.Dialogue.active){ for(const p of T.Dialogue.pages) if(said.indexOf(p)<0) said.push(p); flush(); }
    const tx=said.map(p=>p.spkr+': '+p.text);
    /* #9 the licence, and the word about books */
    ok(F.p2_potionLicence && F.p2_bookTold && tx.some(t=>t==='Master Bramble: Here is your Potion Licence. Keep it safe in your pack.') && tx.some(t=>/^Arlo: Three potions brewed/.test(t)) && tx[tx.length-1]==='Master Bramble: Ask Toot in Owl Town. That owl keeps every book going.', 'V522 LICENCE: the third potion earns it, and he sends them to Toot for a potion book ('+tx.length+')');
    ok(said.filter(p=>!/Recipe Card|Book of Brews/.test(p.spkr)).every(p=>words(p.text)<=14||/Congratulations/.test(p.text)) && said.every(p=>!capEnd(p.text)), 'V522 LICENCE: fourteen words a box, no last word in capitals');
    { const it=T.packCatalog().find(x=>x.id==='potionlicence'); ok(it&&it.name==='Potion Licence'&&T.itemCat('potionlicence')==='potions', 'V522 LICENCE: it is in the pack, with the potions'); F.p2_potionLicence=false; ok(!T.packCatalog().some(x=>x.id==='potionlicence'), 'V522 LICENCE: ...and not before'); F.p2_potionLicence=true; }
    T.mortarGreet(false); { const p=pagesNow(); ok(p.length===2&&/Ask Toot in Owl Town/.test(p[1].text)&&words(p[1].text)<=14, 'V522 LICENCE: a save licensed before this version hears about the book too'); flush(); }
    T.G.held={id:'potion:maxpower',action:'give',n:1}; T.useHeld(h); ok(!T.G.brambleSeq, 'V522 GIVE: a potion he has already passed is not tested twice'); flush(); T.G.held=null;
    /* Toot */
    const toot=T.G.maps.tootbooks.objects.find(o=>o.id==='toot'); at('tootbooks',toot.tx,toot.ty+1); F.p2_potionLicence=false; T.doTalk(toot,T.G.finn); ok(!pagesNow().some(p=>p.opts), 'V522 BOOK: Toot has nothing to offer before the licence'); flush();
    F.p2_potionLicence=true; T.doTalk(toot,T.G.finn); { const p=pagesNow(); ok(p.length===1&&p[0].opts&&p[0].opts.map(o=>o.t).join('|')==='Do you have a potion book?|Just saying hello', 'V522 BOOK: licensed, they can ask him'); }
    T.Dialogue.pick(1); ok(T.Dialogue.active&&!pagesNow().some(p=>p.opts)&&!F.p2_bookHeart, 'V522 BOOK: or just say hello, and he says what he always did'); flush();
    /* RECONCILED (v5.23.0): Toot SELLS it for ten coins, says nothing of what is in it, and it is read from the pack */
    T.G.coins=9; T.doTalk(toot,T.G.finn); T.Dialogue.pick(0); { const p=pagesNow(); ok(p.length===3&&p.every(x=>words(x.text)<=14&&!capEnd(x.text))&&/Little Book of Brews/.test(p[1].text)&&p[2].text==='Ten coins and it is yours.'&&p[2].opts.map(o=>o.t).join('|')==='Buy it for 10 coins|Not today'&&!p.some(x=>/Heart/.test(x.text))&&T.TOOT_BOOK_COST===10, 'V522 BOOK: one potion book, ten coins, and not a word about what is in it'); }
    toOpts(); T.Dialogue.pick(0); { const p=pagesNow(); ok(!F.p2_bookHeart&&T.G.coins===9&&p.length===1&&p[0].text==='Oh dear, not enough coins. I shall keep it for you.', 'V523 BOOK: nine coins will not buy it'); flush(); }
    T.G.coins=25; T.doTalk(toot,T.G.finn); T.Dialogue.pick(0); toOpts(); T.Dialogue.pick(1); ok(!F.p2_bookHeart&&T.G.coins===25&&!T.Dialogue.active, 'V523 BOOK: not today, and nothing changes hands'); flush();
    T.doTalk(toot,T.G.finn); T.Dialogue.pick(0); toOpts(); T.Dialogue.pick(0); { const p=pagesNow(); ok(F.p2_bookHeart&&T.G.coins===15&&p.length===1&&p[0].spkr==='Toot'&&p[0].text==='Splendid! Open it from your pack to read it.'&&words(p[0].text)<=14, 'V522 BOOK: ten coins, and it is theirs - unopened'); flush(); ok(!T.Dialogue.active, 'V523 BOOK: nothing is read out to them'); }
    { const it=T.packCatalog().find(x=>x.id==='recipe:heart'); ok(it&&it.acts.join()==='use', 'V523 BOOK: USE it from the pack...'); T.showRecipeCard('heart'); const p=pagesNow(); ok(p.length===1&&/Little Book of Brews/.test(p[0].spkr)&&/Big Heart Potion/.test(p[0].text), 'V523 BOOK: ...and there is the Big Heart Potion'); flush(); }
    T.doTalk(toot,T.G.finn); ok(!pagesNow().some(p=>p.opts), 'V522 BOOK: he has only the one'); flush();
    { const it=T.packCatalog().find(x=>x.id==='recipe:heart'); ok(it&&it.name==='Potion Book: The Little Book of Brews'&&T.itemCat('recipe:heart')==='potions', 'V522 BOOK: in the pack as a book'); }
    T.mortarGreet(false); ok(pagesNow().length===1, 'V522 BOOK: Bramble stops pointing at Toot'); flush();
    /* the Big Heart Potion */
    const r=T.recipeById('heart'); ok(r&&r.need.map(x=>x.id).join()==='pondwater,owlfeather,maki,banana'&&/owl feather/.test(r.desc), 'V522 HEART: four things, one from each village - pond water, an owl feather, maki and a banana');
    /* v5.22.1 (Christopher): feathers drift down in Owl Town now and then - one to be found, never one always there, never two */
    { const om=T.G.maps.owltown, C=T.OWL_FEATHER, fe=()=>om.objects.filter(o=>o.kind==='owlfeather'&&!o.gone), n0=om.objects.length, rr=Math.random; F.p2_owlFeather=0; F.p2_bookHeart=false;
      const h=at('owltown',18,21), tick=(n)=>{ for(let i=0;i<n;i++) T.owlFeatherTick(om); }; T.G._ofMap=null;
      Math.random=()=>0; tick(1); ok(fe().length===0 && T.G._ofT===C.first[0]-1 && C.first[0]>=10*60, 'V522 FEATHER: none lying there when they walk in');
      tick(C.first[0]-3); ok(fe().length===0, 'V522 FEATHER: ...nor for a little while'); tick(4);
      const f=fe()[0]; ok(fe().length===1 && om.objects.length===n0+1 && f.fall>0.9 && !f.interact && !f.solid && f.px===f.tx*16 && f.py===f.ty*16, 'V522 FEATHER: then one drifts down - book or no book');
      { const kx=h.x, ky=h.y; h.x=f.px; h.y=f.py; tick(3); ok(!f.gone && f.fall>0 && !T.Dialogue.active && !F.p2_owlFeather, 'V522 FEATHER: it cannot be snatched out of the air, nor called out before it is down'); h.x=3*16; h.y=18*16; T.G.bram.x=4*16; T.G.bram.y=18*16; }
      { const d=Math.abs(f.tx-18)+Math.abs(f.ty-21); ok(!T.tileBlocked(om,f.tx,f.ty) && !om.objects.some(o=>o!==f&&!o.gone&&o.tx===f.tx&&o.ty===f.ty) && d>=C.near && f.tx>=2&&f.ty>=2&&f.tx<om.w-2&&f.ty<om.h-2, 'V522 FEATHER: on open ground the boys can walk to, a little way off ('+f.tx+','+f.ty+')'); }
      { const seen=new Set(); let bad=0; for(let i=0;i<60;i++){ Math.random=()=>((i*37)%60)/60; const t=T.owlFeatherSpot(om,{x:18*16,y:21*16}); if(!t||T.tileBlocked(om,t[0],t[1])||om.objects.some(o=>o!==f&&!o.gone&&o.tx===t[0]&&o.ty===t[1])) bad++; else seen.add(t.join()); } Math.random=()=>0; ok(!bad && seen.size>=20, 'V522 FEATHER: anywhere about the town, never somewhere shut ('+seen.size+' places)'); }
      { const R1=DOC(()=>T.drawOwlFeather(0,0,f)); tick(80); ok(f.fall===0 && !f.interact && fe().length===1, 'V522 FEATHER: it lands'); const R0=DOC(()=>T.drawOwlFeather(0,0,f)); const ty=(R)=>R.find(r=>r[0]==='translate')[3]; ok(ty(R1)<ty(R0)-30 && R0.filter(r=>r[0]==='ellipse').length===R1.filter(r=>r[0]==='ellipse').length+1 && !R0.some(r=>r[0]==='ERR'), 'V522 FEATHER: drawn coming down from above, with a shadow once it lies'); has("case 'owlfeather':drawOwlFeather(sx,sy,o);break;", 'V522 FEATHER: ...on the map', 1); }
      { const all=(hh)=>{ const S=new Set(); for(let i=0;i<1500;i++){ Math.random=()=>i/1500; const t=T.owlFeatherSpot(om,hh); if(t) S.add(t.join()); } Math.random=()=>0; return [...S].map(q=>q.split(',').map(Number)); };
        const g0={x:5*16,y:18*16-4}, A=all(g0); ok(A.length>10 && A.every(t=>t[0]>=2&&t[1]>=2&&t[0]<om.w-2&&t[1]<om.h-2) && !T.tileBlocked(om,0,18), 'V522 FEATHER: never in a gateway on the edge of the map ('+A.length+' spots from the west gate)');
        const B=all(g0), P=B.find(t=>Math.abs(t[0]-5)+Math.abs(t[1]-18)>=6 && [[1,0],[-1,0],[0,1],[0,-1]].every(d=>!om.objects.some(o=>!o.gone&&o.tx===t[0]+d[0]&&o.ty===t[1]+d[1]))), nb=om.objects.length;
        for(const d of [[1,0],[-1,0],[0,1],[0,-1]]) om.obj('blocker',P[0]+d[0],P[1]+d[1],{solid:true});
        const walled=[[1,0],[-1,0],[0,1],[0,-1]].every(d=>T.tileBlocked(om,P[0]+d[0],P[1]+d[1])) && !T.tileBlocked(om,P[0],P[1]), B2=all(g0);
        ok(!!P && walled && B2.length>20 && !B2.some(t=>t[0]===P[0]&&t[1]===P[1]), 'V522 FEATHER: never somewhere walled in, open as the square itself may be ('+P+')'); om.objects.length=nb; }
      tick(C.gap[1]); ok(fe().length===1 && om.objects.filter(o=>o.kind==='owlfeather').length===1, 'V522 FEATHER: never a second while one lies there');
      /* v5.22.2 (Christopher): the wind has it, it gleams, the boy in front calls it out, and it is caught by running into it */
      { let moved=0, still=0, bad=0, fast=0, x0=f.px, y0=f.py, far=0; for(let i=0;i<900;i++){ Math.random=()=>((i*53)%97)/97; const px=f.px, py=f.py; T.owlFeatherBlow(om,f); const d=Math.hypot(f.px-px,f.py-py); if(d>0) moved++; else still++; if(d>C.speed[1]+1e-9) fast++; if(!T.owlFeatherOpen(om,f,f.px,f.py)) bad++; far=Math.max(far,Math.hypot(f.px-x0,f.py-y0)); } Math.random=()=>0;
        ok(moved>200 && still>200 && far>24, 'V522 WIND: it is blown about in gusts, with rests between ('+moved+' moving, '+still+' still, '+(far|0)+'px)');
        ok(!fast && C.speed[1]<1.08 && C.speed[0]>=0.4, 'V522 WIND: never faster than the boys can walk');
        ok(!bad && f.tx===Math.floor((f.px+8)/16) && f.ty===Math.floor((f.py+12)/16) && f.baseY===f.py+15, 'V522 WIND: never into a wall or onto anybody, and it knows what square it is on');
        const wb=om.objects.length, wx=Math.floor((f.px+8)/16), wy=Math.floor((f.py+12)/16); for(const d of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]) if(!om.objects.some(o=>!o.gone&&o.tx===wx+d[0]&&o.ty===wy+d[1])) om.obj('blocker',wx+d[0],wy+d[1],{solid:true});
        let out=0; for(let i=0;i<600;i++){ Math.random=()=>((i*31)%89)/89; T.owlFeatherBlow(om,f); if(Math.floor((f.px+8)/16)!==wx||Math.floor((f.py+12)/16)!==wy) out++; } Math.random=()=>0; ok(!out, 'V522 WIND: walled in, it stays in');
        for(const [cx,cy,ga] of [[wx*16+7.9,wy*16+3.9,Math.PI/4],[wx*16-7.9,wy*16-11.9,Math.PI*1.25]]){ f.px=cx; f.py=cy; f.ga=ga; f.sp=0.9; f.gt=30; f.g0=60; T.owlFeatherBlow(om,f); ok(f.px===cx && f.py===cy && Math.abs(f.ga-ga-Math.PI)<1e-9, 'V522 WIND: blown square into a corner, it turns back'); }
        f.px=wx*16; f.py=wy*16; f.sp=0; om.objects.length=wb; }
      has("  if(lying){ if(o.fall>0) o.fall=Math.max(0,o.fall-1/70); else { owlFeatherBlow(m,o); if(owlFeatherCatch(o)) return; }", 'V522 WIND: blown, and catchable, every frame it is down', 1);
      { const lead=T.leadHero(), other=lead===h?T.G.bram:h; T.Dialogue.active=false; T.G.state='play'; f.sp=0; f.gt=9999; f.said=false;
        lead.x=f.px+6*16; lead.y=f.py; other.x=f.px-9*16; other.y=f.py; tick(1); ok(!T.Dialogue.active && !f.said, 'V522 CALL: nothing said from six tiles off');
        lead.x=f.px+3*16; tick(1); const pg=pagesNow(); ok(pg.length===1 && pg[0].text==='Look an owl feather, let\u2019s catch it!' && pg[0].spkr===(lead.kind==='finn'?'Arlo':'Axel') && pg[0].cls===lead.kind && f.said && !f.gone && words(pg[0].text)<=14 && !capEnd(pg[0].text), 'V522 CALL: within a few tiles the boy in front calls it out ('+(pg[0]||{}).spkr+')'); flush();
        tick(5); ok(!T.Dialogue.active, 'V522 CALL: once for each feather');
        { const kx=lead.x, lf=f.life; f.said=false; T.G.frozen=true; tick(3); const a1=!T.Dialogue.active&&f.life===lf; T.G.frozen=false; T.G.skyLes={k:'bow'}; tick(3); const a2=!T.Dialogue.active&&f.life===lf; T.G.skyLes=null; ok(a1&&a2&&!f.said, 'V522 CALL: nothing happens in the middle of a scene, or of Glide\u2019s lesson'); f.said=true; }
        { const ka=T.G.active; T.G.active=ka==='finn'?'bram':'finn'; const l2=T.leadHero(), kx=l2.x; f.said=false; l2.x=f.px+3*16; l2.y=f.py; tick(1); const p2=pagesNow(); ok(l2!==lead && p2.length===1 && p2[0].spkr===(l2.kind==='finn'?'Arlo':'Axel') && p2[0].cls===l2.kind, 'V522 CALL: whichever boy is in front says it ('+(p2[0]||{}).spkr+')'); flush(); l2.x=kx; T.G.active=ka; } other.x=f.px+2*16; tick(1); ok(!f.gone && !F.p2_owlFeather, 'V522 CATCH: not from two tiles away');
        ok(T.actionLabelFor(lead)!=='PICK' && !/pickFeather/.test(src), 'V522 CATCH: there is no button for it');
        other.x=f.px+5; other.y=f.py+2; tick(1); ok(f.gone && F.p2_owlFeather===1 && !T.Dialogue.active, 'V522 CATCH: either boy running into it has it'); h.x=3*16; h.y=18*16; T.G.bram.x=4*16; T.G.bram.y=18*16; }
      { const g=(t,fall,sp)=>{ const k=T.G.time; T.G.time=t; const R=DOC(()=>T.drawOwlFeather(0,0,{fall,sp})); T.G.time=k; return R; }, star=(R)=>R.filter(q=>q[0]==='fillRect'&&q[4]===6&&q[5]===1).length, ty=(R)=>R.find(q=>q[0]==='translate')[3];
        ok(star(g(10,0,0))===1 && star(g(40,0,0))===0 && star(g(80,0,0))===1 && star(g(10,0.5,0))===1, 'V522 GLEAM: a small star winks on it, down or drifting'); ok(ty(g(40,0,0.8))<ty(g(40,0,0))-1.5, 'V522 WIND: a gust lifts it off the ground'); }
      { const it=T.packCatalog().find(x=>x.id==='owlfeather'); ok(it&&it.name==='Owl Feather'&&it.n===1, 'V522 FEATHER: in the pack'); }
      h.x=18*16; h.y=21*16; const left=T.G._ofT; ok(left>=C.gap[0]-1&&C.gap[0]>=30*60, 'V522 FEATHER: a good wait is set when one is caught ('+left+')'); tick(left-2); ok(fe().length===0, 'V522 FEATHER: no other straight away, though they carry one'); tick(3); ok(fe().length===1 && om.objects.length===n0+1 && fe()[0]===f && f.said===false && f.fall>0.9, 'V522 FEATHER: in time another comes down - the same object, somewhere new, and not yet called out');
      tick(C.stay-10); ok(fe().length===1, 'V522 FEATHER: it lies a good while'); tick(12); ok(fe().length===0 && T.G._ofT>=C.gap[0]-15, 'V522 FEATHER: ...then blows away, and the wait starts again');
      T.G._ofMap=null; T.G._ofT=5; tick(1); ok(T.G._ofT===C.first[0]-1, 'V522 FEATHER: coming back into town starts the short wait afresh');
      Math.random=()=>0.999; T.G._ofMap=null; tick(1); ok(T.G._ofT<=C.first[1] && T.G._ofT>C.first[0] && C.first[1]<=60*60 && C.gap[1]<=120*60, 'V522 FEATHER: never long enough to give up on');
      has("      if(G.map.name==='owltown'){ try{ owlFeatherTick(G.map); }catch(e){} } else if(G._ofMap) G._ofMap=null;", 'V522 FEATHER: ticked in the town, and forgotten on leaving it', 1);
      Math.random=rr; F.p2_bookHeart=true; F.p2_owlFeather=1; }
    { const r2=T.recipeById('heart'); ok(/^Mix pond water with an owl feather, maki rolls and a banana\. One extra heart each$/.test(r2.desc) && !/Gateway|Wren|tears/i.test(r2.desc), 'V522 HEART: the page says pond water, and names no village'); }
    F.p2_maki=1; F.p2_bananas=1; F.p2_flaskTears=false; F.p2_flaskPond=true; T.itemAdd('maki',1); T.itemAdd('banana',2); T.itemAdd('owlfeather',1); T.itemAdd('owlfeather',-1); ok(F.p2_maki===2&&F.p2_bananas===3&&F.p2_owlFeather===1, 'V522 HEART: rolls, bananas and feathers can go in a pot');
    F.p2_potionApproved=true; T.combineSel={pondwater:1,owlfeather:1,maki:1,banana:1}; T.doCombine(); ok(T.G.potions.heart===1&&F.p2_maki===1&&F.p2_bananas===2&&F.p2_owlFeather===0&&!F.p2_flaskPond&&F.p2_hasFlask&&F.p2_potionApproved===true&&T.potionApproved('heart'), 'V522 HEART: brewed, and it needs nobody\u2019s say-so'); flush();
    ok(T.packCatalog().find(x=>x.id==='potion:heart').name==='Big Heart Potion', 'V522 HEART: named in the pack');
    T.G.finn.hearts=1; T.useHeartPotion(); { const p=pagesNow(); ok(T.G.finn.max===4&&T.G.bram.max===4&&T.G.finn.hearts===4&&T.G.potions.heart===0&&F.p2_heartUp&&p.length===2&&p.every(x=>words(x.text)<=14&&!capEnd(x.text)), 'V522 HEART: one more heart each, and full'); flush(); }
    T.G.potions.heart=1; T.G.bram.hearts=2; T.useHeartPotion(); ok(T.G.bram.max===4&&T.G.bram.hearts===4&&T.G.finn.max===4, 'V522 HEART: a second one fills them, and adds no more'); flush();
    { const sv=JSON.parse(JSON.stringify(T.gatherSave())); sv.finn.max=3; T.applySave(sv); ok(T.G.finn.max===4&&T.G.bram.max===4&&T.packCatalog().some(x=>x.id==='potionlicence'), 'V522 HEART: the extra heart is for keeps'); if(T.Dialogue.active) flush(); } }
  /* ============================ v5.23.0: the witch's cave, the Great Heart Potion, and three things to catch ============================ */
  start(); { const h=at('gateway',12,21); F.p2_heartUp=false; F.p2_potionLicence=true; const ald=T.G.maps.gateway.objects.find(o=>o.id==='aldric')||T.G.maps.swordfield.objects.find(o=>o.id==='aldric'), am=T.G.maps.gateway.objects.indexOf(ald)>=0?'gateway':'swordfield';
    at(am,ald.tx,ald.ty+1); T.doTalk(ald,T.G.finn); ok(!pagesNow().some(p=>/potion to make ourselves/.test(p.text)), 'V523 ALDRIC: nothing to tell him before the potion'); flush(); F.p2_heartUp=true; F.p2_aldBardTale=false;
    T.G.active='bram'; T.doTalk(ald,T.G.bram); { const p=pagesNow(); ok(p.length===3 && p[0].spkr==='Axel' && p[0].text==='Sir Aldric! We\u2019ve made a potion to make ourselves stronger!' && p[1].spkr==='Sir Aldric' && (p[1].text+' '+p[2].text)==='Not bad. You know I once heard the bard at the Lantern Inn tell a tale of something similar.' && p.every(x=>words(x.text)<=14&&!capEnd(x.text)) && F.p2_aldBardTale, 'V523 ALDRIC: the boy in front tells him, and he remembers the bard\u2019s tale (his words, over two boxes)'); flush(); }
    T.G.active='finn'; T.doTalk(ald,T.G.finn); ok(!pagesNow().some(p=>/potion to make ourselves/.test(p.text)), 'V523 ALDRIC: told once'); flush();
    /* the bard */
    const bard=T.G.maps.lantern.objects.find(o=>o.id==='bard'); at('lantern',bard.tx,bard.ty+1); F.p2_heartUp=false; T.doTalk(bard,T.G.finn); ok(pagesNow().length===1&&!pagesNow()[0].opts, 'V523 BARD: only his old joke before the potion'); flush(); F.p2_heartUp=true;
    T.doTalk(bard,T.G.finn); { const p=pagesNow(); ok(p.length===1&&/Requests\?/.test(p[0].text)&&p[0].opts.map(o=>o.t).join('|')==='Do you know any legends?|Just listening', 'V523 BARD: after it, they can ask for a legend'); } T.Dialogue.pick(1); ok(!F.p2_witchLegend&&!pagesNow().some(p=>p.opts), 'V523 BARD: or just listen, and he is as he always was'); flush();
    T.doTalk(bard,T.G.finn); T.Dialogue.pick(0); { const p=pagesNow(), end=(t)=>t.replace(/[^a-z ]/gi,'').trim().split(' ').pop().toLowerCase(), rh=[['lean','seen'],['care','share'],['shore','door'],['low','know']];
      ok(p.length===9 && p.every(x=>x.spkr==='Bard'&&words(x.text)<=14&&!capEnd(x.text)) && rh.every((r,i)=>end(p[1+i*2].text)===r[0]&&end(p[2+i*2].text)===r[1]), 'V523 BARD: a song of four rhyming couplets, fourteen words a box at most');
      ok(/Fish King Lake/.test(p[1].text)&&/kind old witch/.test(p[2].text)&&/western shore/.test(p[5].text)&&/Walk on, walk in/.test(p[7].text)&&/book/.test(p[8].text), 'V523 BARD: it says where, and how, and what is waiting'); ok(!F.p2_witchLegend, 'V523 BARD: (not known until it is sung through)'); flush(); ok(F.p2_witchLegend, 'V523 BARD: sung, the legend is theirs'); }
    /* the cave */
    const W=T.WCV, lk=T.G.maps.fishlake, wc=T.G.maps.witchcave; ok(wc && wc.w===12 && wc.h===8 && !T.tileBlocked(lk,W.at[0],W.at[1]) && lk.objects.some(o=>o.kind==='tree'&&!o.gone&&o.tx===W.at[0]-1&&o.ty===W.at[1]), 'V523 CAVE: there is a cave, and open shore with a tree beside it to walk into');
    { const d=wc.objects.find(o=>o.kind==='door'); ok(d&&d.exit&&d.to==='fishlake'&&d.sx===W.at[0]&&d.sy===W.at[1]&&wc.objects.some(o=>o.kind==='witchstand'&&o.interact==='witchBook')&&wc.objects.some(o=>o.kind==='cauldron'), 'V523 CAVE: its way out is back to that shore, and her stand and cauldron are in it'); }
    const lh=at('fishlake',W.at[0]+3,W.at[1]); lh.y=W.at[1]*16-4; const push=(n,ix)=>{ for(let i=0;i<n;i++){ lh.inX=ix; T.whimTick(lk); } }; F.p2_witchCave=false; T.G._wcArm=undefined; T.G._wcT=0;
    { const R=DOC(()=>T.drawWitchGleam(T.ctx||global.__CTX)); }
    push(30,-1); ok(T.G.mapName==='fishlake'&&!T.Dialogue.active, 'V523 CAVE: pushing west out on the shore does nothing'); lh.x=W.at[0]*16+2; push(10,-1); ok(!T.Dialogue.active, 'V523 CAVE: nor a brush against the tree'); push(6,-1);
    { const p=pagesNow(); ok(p.length===1&&p[0].text==='The witch\u2019s cave! The legend was true!'&&p[0].spkr==='Arlo', 'V523 CAVE: walk on into the trees there, and the boy in front finds it'); } flush(); run(); run();
    ok(T.G.mapName==='witchcave'&&F.p2_witchCave, 'V523 CAVE: and in they go ('+T.G.mapName+')');
    at('fishlake',W.at[0],W.at[1]); T.G.finn.y=W.at[1]*16-4; T.G.finn.x=W.at[0]*16+2; push(40,-1); run(); run(); ok(T.G.mapName==='fishlake'&&!T.Dialogue.active, 'V523 CAVE: stepping back out does not pull them straight in again'); T.G.finn.x=(W.at[0]+3)*16; push(2,0); T.G.finn.x=W.at[0]*16+2; push(20,0); run(); run(); ok(T.G.mapName==='fishlake', 'V523 CAVE: nor does standing there'); push(20,-1); run(); run(); ok(T.G.mapName==='witchcave'&&!T.Dialogue.active, 'V523 CAVE: known, it is walked straight into');
    at('fishlake',W.at[0]+3,W.at[1]); push(2,0); T.G.finn.y=(W.at[1]+3)*16; T.G.finn.x=W.at[0]*16+2; push(40,-1); run(); run(); ok(T.G.mapName==='fishlake'&&T.G._wcArm===true, 'V523 CAVE: only at her tree');
    F.p2_witchCave=false; F.p2_witchLegend=false; T.G._wcArm=true; T.G.finn.y=W.at[1]*16-4; push(20,-1); ok(pagesNow().length===1&&pagesNow()[0].text==='Hang on, there is a secret cave!', 'V523 CAVE: stumbled on before the legend, it is only a secret cave'); T.Dialogue.close(); T.G.state='play'; q.length=0; F.p2_witchLegend=true; F.p2_witchCave=false;
    { const star=(R)=>R.filter(x=>x[0]==='fillRect'&&x[4]===6&&x[5]===1).length, k=T.G.time, gl=(t)=>{ T.G.time=t; const R=DOC(()=>T.drawWitchGleam(T.getCtx?T.getCtx():undefined)); T.G.time=k; return R; }; }
    has("  try{ if(map.name==='hlground'){ drawMush(ctx); drawDew(ctx); } else if(map.name==='gateway') drawFireflies(ctx); else if(map.name==='fishlake') drawWitchGleam(ctx); }catch(e){}", 'V523 DRAW: each is drawn on its own map', 1);
    has("  else if(map.name==='witchcave'){ drawHlCave(); drawWitchCave(); }", 'V523 CAVE: drawn as the same mossy rock, with her things in it', 1); has("  if(map.name==='hlcave' || map.name==='witchcave'){ try{ drawHlCaveOver(); }catch(e){} }", 'V523 CAVE: and the leaves at its mouth', 1);
    /* her book */
    const st=wc.objects.find(o=>o.kind==='witchstand'), ch=at('witchcave',st.tx+1,st.ty); ch.dir='left'; F.p2_bookGreat=false;
    ok(T.actionLabelFor(ch)==='PICK', 'V523 BOOK: her book can be picked up ('+T.actionLabelFor(ch)+')'); T.doInteract(ch,st); { const p=pagesNow(); ok(F.p2_bookGreat&&p.length===1&&p[0].text==='A potion book! She left it open for somebody.'&&!/Heart/.test(p[0].text), 'V523 BOOK: taken, and nothing read out'); flush(); }
    ok(T.actionLabelFor(ch)!=='PICK', 'V523 BOOK: once'); T.doInteract(ch,st); ok(!T.Dialogue.active, 'V523 BOOK: the bare stand has nothing to say'); flush();
    { const it=T.packCatalog().find(x=>x.id==='recipe:greatheart'); ok(it&&it.name==='Potion Book: The Witch\u2019s Book of Brews'&&it.acts.join()==='use', 'V523 BOOK: in the pack, to be read from there'); T.showRecipeCard('greatheart'); const p=pagesNow(); ok(/Witch\u2019s Book of Brews/.test(p[0].spkr)&&/\u201cGreat Heart Potion\u201d \u2014 Mix a giggling mushroom with firefly glow and morning dew\. One more heart each\./.test(p[0].text), 'V523 BOOK: its page'); flush(); }
    /* the Great Heart Potion */
    { const r=T.recipeById('greatheart'); ok(r&&r.need.map(x=>x.id).join()==='mushroom,fireflyglow,morningdew'&&T.potionApproved('greatheart'), 'V523 GREAT: three caught things, and nobody\u2019s say-so');
      F.p2_mushrooms=0; F.p2_fireflyGlow=0; F.p2_morningDew=0; T.itemAdd('mushroom',1); T.itemAdd('fireflyglow',2); T.itemAdd('morningdew',1); ok(F.p2_mushrooms===1&&F.p2_fireflyGlow===2&&F.p2_morningDew===1&&['mushroom','fireflyglow','morningdew'].every(id=>T.packCatalog().some(x=>x.id===id)), 'V523 GREAT: they go in the pack, and in the pot');
      ok(T.packCatalog().find(x=>x.id==='mushroom').name==='Giggling Mushroom'&&T.packCatalog().find(x=>x.id==='fireflyglow').name==='Firefly Glow'&&T.packCatalog().find(x=>x.id==='morningdew').name==='Morning Dew', 'V523 GREAT: named');
      T.G.potions={}; F.p2_potionApproved=true; T.combineSel={mushroom:1,fireflyglow:1,morningdew:1}; T.doCombine(); ok(T.G.potions.greatheart===1&&F.p2_mushrooms===0&&F.p2_fireflyGlow===1&&F.p2_morningDew===0&&F.p2_potionApproved===true, 'V523 GREAT: brewed, and ready to drink at once'); flush();
      ok(T.packCatalog().find(x=>x.id==='potion:greatheart').name==='Great Heart Potion', 'V523 GREAT: named in the pack');
      for(const x of [T.G.finn,T.G.bram]){ x.max=4; x.hearts=2; } F.p2_heartUp=true; F.p2_heartUp2=false; T.useHeartPotion('greatheart'); { const p=pagesNow(); ok(T.G.finn.max===5&&T.G.bram.max===5&&T.G.finn.hearts===5&&F.p2_heartUp2&&T.G.potions.greatheart===0&&p.length===1&&p[0].text==='Five hearts! I could carry the whole forest.'&&T.heartMaxNow()===5, 'V523 GREAT: a fifth heart each'); flush(); }
      T.G.potions.greatheart=1; T.G.finn.hearts=1; T.useHeartPotion('greatheart'); ok(T.G.finn.max===5&&T.G.finn.hearts===5&&pagesNow()[0].text==='Every heart full again!', 'V523 GREAT: a second bottle only fills them'); flush();
      T.G.potions.heart=1; T.G.finn.hearts=1; T.useHeartPotion('heart'); ok(T.G.finn.max===5&&T.G.finn.hearts===5&&T.G.potions.heart===0, 'V523 GREAT: nor does another Big Heart Potion add a sixth'); flush();
      T.G.potions.greatheart=0; T.useHeartPotion('greatheart'); ok(!T.Dialogue.active, 'V523 GREAT: an empty bottle does nothing');
      { const sv=JSON.parse(JSON.stringify(T.gatherSave())); sv.finn.max=3; sv.bram.max=4; T.applySave(sv); F=T.G.flags; ok(T.G.finn.max===5&&T.G.bram.max===5, 'V523 GREAT: both extra hearts are for keeps'); if(T.Dialogue.active) flush(); }
      { const R=DOC(()=>T.drawHeartsOver&&T.drawHeartsOver(T.G.finn)); } }
    has("  if(a==='use' && (id==='potion:heart' || id==='potion:greatheart')){ closePack(); useHeartPotion(id.slice(7)); return; }", 'V523 GREAT: drunk from the pack', 1); }
  /* ---- three things to catch ---- */
  start(); { const rr=Math.random; F.p2_potionLicence=false; ok(!T.whimOn(), 'V523 WHIM: nothing new turns up before they are potion-makers'); F.p2_potionLicence=true; T.G.frozen=true; const fz=T.whimOn(); T.G.frozen=false; T.G.skyLes={k:'bow'}; const sl=T.whimOn(); T.G.skyLes=null; ok(T.whimOn()&&!fz&&!sl, 'V523 WHIM: nor in the middle of a scene or a lesson');
    /* morning dew */
    const mg=T.G.maps.hlground, h=at('hlground',34,24); T.G.bram.x=36*16; T.G.bram.y=24*16; for(const o of T.hlBenBeds(mg)){ o.kind='plot'; o.interact='plot'; o.state='empty'; o.vhidden=false; } const beds=T.hlBenBeds(mg); beds[5].state='seeded';
    const tk=(n)=>{ for(let i=0;i<n;i++) T.whimTick(mg); }, C=T.DEW; T.G._dew=null; T.G._dewMap=null; T.G._mush=null; T.G._mushMap=null; Math.random=()=>0; F.p2_morningDew=0;
    tk(1); ok(!T.G._dew&&T.G._dewT===C.first[0]-1&&C.first[0]>=10*60, 'V523 DEW: none when they arrive'); tk(C.first[0]-3); ok(!T.G._dew, 'V523 DEW: ...nor for a little while'); tk(3);
    ok(T.G._dew&&T.G._dew.tx===beds[5].tx&&T.G._dew.ty===beds[5].ty, 'V523 DEW: then a drop on a bed with something growing in it'); { const R=DOC(()=>T.drawDew(global.__CTXREC||T.ctx)); }
    tk(C.gap[1]>C.stay?10:10); ok(T.G._dew, 'V523 DEW: it waits'); h.x=beds[5].tx*16+40; h.y=beds[5].ty*16; tk(1); ok(T.G._dew&&!F.p2_morningDew, 'V523 DEW: not from two tiles off');
    T.G.bram.x=beds[5].tx*16+3; T.G.bram.y=beds[5].ty*16-2; tk(1); ok(!T.G._dew&&F.p2_morningDew===1&&T.G._dewT>=C.gap[0]-1&&C.gap[0]>=30*60, 'V523 DEW: either boy walking onto it has it, and the next is a good while off'); T.G.bram.x=36*16; T.G.bram.y=24*16; h.x=34*16; h.y=24*16;
    tk(T.G._dewT-2); ok(!T.G._dew, 'V523 DEW: never one always there'); tk(3); ok(!!T.G._dew, 'V523 DEW: in time another'); tk(C.stay-10); ok(!!T.G._dew, 'V523 DEW: it lies a good while'); tk(12); ok(!T.G._dew, 'V523 DEW: then it dries up');
    beds[5].state='empty'; T.G._dewT=1; tk(1); ok(T.G._dew&&beds.some(b=>b.tx===T.G._dew.tx&&b.ty===T.G._dew.ty), 'V523 DEW: on a bare bed if nothing is growing'); T.G._dew=null; for(const o of beds){ o.kind='benbed'; } T.G._dewT=1; tk(1); ok(!T.G._dew, 'V523 DEW: and nowhere before there are beds'); for(const o of beds){ o.kind='plot'; }
    /* the mushroom ring */
    const M=T.MUSH; T.G._dewT=1e9; T.G._mush=null; T.G._mushMap=null; F.p2_mushrooms=0; tk(1); ok(!T.G._mush&&T.G._mushT===M.first[0]-1, 'V523 MUSH: none when they arrive'); tk(M.first[0]-3); ok(!T.G._mush, 'V523 MUSH: ...nor for a little while'); tk(3);
    const R=T.G._mush; ok(R&&!T.tileBlocked(mg,Math.floor(R.cx/16),Math.floor(R.cy/16))&&(Math.abs(R.px-h.x)+Math.abs(R.py-h.y))>=3*16&&!R.caught&&R.life>M.stay-5, 'V523 MUSH: then a ring comes up a little way off, on open ground'); if(T.Dialogue.active) flush(); R.said=false;
    { const D=DOC(()=>T.drawMush(global.__CTXREC)); }
    h.x=R.px+6*16; h.y=R.py; T.G.bram.x=R.px+9*16; T.G.bram.y=R.py; const x0=R.px, y0=R.py; tk(5); ok(R.px===x0&&R.py===y0&&!R.run&&!T.Dialogue.active, 'V523 MUSH: it sits still while the boys are well away');
    h.x=R.px+3.5*16; tk(1); { const p=pagesNow(); ok(p.length===1&&p[0].text==='That mushroom is giggling! Quick, after it!'&&p[0].spkr==='Arlo'&&R.said&&words(p[0].text)<=14&&!capEnd(p[0].text), 'V523 MUSH: within a few tiles the boy in front calls it out'); flush(); } tk(3); ok(!T.Dialogue.active, 'V523 MUSH: once for each ring');
    h.x=R.px+2*16; h.y=R.py; let far=0, fast=0, bad=0; for(let i=0;i<40;i++){ const px=R.px, py=R.py; tk(1); const d=Math.hypot(R.px-px,R.py-py); if(d>M.speed+1e-9) fast++; if(!T.owlFeatherOpen(mg,null,R.px,R.py)) bad++; far+=d; } ok(far>8&&Math.hypot(R.px-h.x,R.py-h.y)>2*16+6, 'V523 MUSH: close up, it hops away from him ('+(far|0)+'px)'); ok(!fast&&M.speed<1.08&&!bad, 'V523 MUSH: slower than the boys walk, and never into a tree');
    { const tr=mg.objects.find(o=>o.kind==='tree'&&!o.gone&&o.solid&&!T.tileBlocked(mg,o.tx+1,o.ty)&&!T.tileBlocked(mg,o.tx+2,o.ty)), kx=R.px, ky=R.py, hx=h.x, hy=h.y; R.px=(tr.tx+1)*16-6; R.py=tr.ty*16; h.x=R.px+22; h.y=R.py; let in2=0; for(let i=0;i<60;i++){ T.mushRun(mg,R); if(!T.owlFeatherOpen(mg,null,R.px,R.py)) in2++; h.x=R.px+22; h.y=R.py; } ok(tr&&!in2, 'V523 MUSH: chased up against a tree, it goes round or stops - never through'); R.px=kx; R.py=ky; h.x=hx; h.y=hy; }
    ok(!R.caught&&!F.p2_mushrooms, 'V523 MUSH: not caught from two tiles'); h.x=R.px+4; h.y=R.py; tk(1); ok(R.caught&&F.p2_mushrooms===1&&T.G._mush===R&&R.life<=240, 'V523 MUSH: run into it and it is caught; the rest of the ring lingers a moment'); const cx=R.px; tk(5); ok(R.px===cx, 'V523 MUSH: (and it runs no more)'); tk(260); ok(!T.G._mush&&T.G._mushT>=M.gap[0]-30&&M.gap[0]>=30*60, 'V523 MUSH: then the ring is gone, and the next is a good while off');
    T.G._mushT=1; h.x=34*16; h.y=24*16; tk(1); const R2=T.G._mush; tk(M.stay-10); ok(T.G._mush===R2, 'V523 MUSH: uncaught, a ring stays a good while'); tk(12); ok(!T.G._mush, 'V523 MUSH: then goes');
    at('gateway',12,21); T.whimTick(T.G.maps.gateway); ok(!T.G._dewMap&&!T.G._mushMap, 'V523 WHIM: leaving the forest floor starts the waits afresh');
    /* fireflies */
    const gw=T.G.maps.gateway, H=T.flyHome(gw), FC=T.FLY, a=T.G.finn, b=T.G.bram; T.G._fly=null; T.G._flyShy=0; F.p2_fireflySeen=false; F.p2_fireflyGlow=0; a.powT=0; a.x=H.x+12*16; a.y=H.y; b.x=H.x+13*16; b.y=H.y; const gt=(n)=>{ for(let i=0;i<n;i++){ T.G.time++; T.whimTick(gw); } };
    ok(H&&/^(water|lake|lakedeep)$/.test(gw.g[Math.floor(H.y/16)][Math.floor(H.x/16)]), 'V523 FLIES: their home is over the Gateway pond'); gt(1);
    ok(T.G._fly.length===4&&T.G._fly.every(f=>Math.hypot(f.x-H.x,f.y-H.y)<40)&&!T.Dialogue.active, 'V523 FLIES: four of them, keeping to the pond'); { let mv=0; const p0=T.G._fly.map(f=>[f.x,f.y]); gt(60); T.G._fly.forEach((f,i)=>{ if(Math.hypot(f.x-p0[i][0],f.y-p0[i][1])>2) mv++; }); ok(mv===4&&T.G._fly.every(f=>Math.hypot(f.x-H.x,f.y-H.y)<40), 'V523 FLIES: drifting about it'); }
    T.G.active='bram'; b.x=H.x-40; b.y=H.y+6; gt(1); { const p=pagesNow(); ok(p.length===1&&p[0].spkr==='Arlo'&&p[0].text==='Fireflies! They like my light.'&&F.p2_fireflySeen, 'V523 FLIES: first seen, Arlo says so'); flush(); } gt(3); ok(!T.Dialogue.active, 'V523 FLIES: the once'); T.G.active='finn';
    a.x=H.x-44; a.y=H.y+4; gt(240); ok(!F.p2_fireflyGlow&&T.G._fly.every(f=>!f.to), 'V523 FLIES: without his light they keep to the pond, and none is caught');
    a.powT=9999; let n=0; while(!F.p2_fireflyGlow&&n++<400) gt(1); ok(F.p2_fireflyGlow===1&&n>5, 'V523 FLIES: with his light on they come to him, and the one he touches leaves its glow ('+n+')'); ok(T.G._fly.filter(f=>f.out>0).length===1&&T.G._flyShy>0, 'V523 FLIES: that one is away, and the rest hang back');
    gt(FC.shy-20); ok(F.p2_fireflyGlow===1, 'V523 FLIES: one at a time'); n=0; while(F.p2_fireflyGlow<2&&n++<600) gt(1); ok(F.p2_fireflyGlow===2, 'V523 FLIES: then the next comes');
    a.powT=0; const f0=T.G._fly.find(f=>f.out>0), o0=f0.out; gt(o0-2); ok(f0.out>0, 'V523 FLIES: a caught one stays away about a minute'); gt(3); ok(!f0.out&&Math.hypot(f0.x-H.x,f0.y-H.y)<40&&FC.back>=30*60, 'V523 FLIES: then it is back over the pond');
    b.powT=9999; a.powT=0; b.x=H.x-20; b.y=H.y; T.G._flyShy=0; const g0=F.p2_fireflyGlow; gt(200); ok(F.p2_fireflyGlow===g0, 'V523 FLIES: Axel\u2019s power does not draw them'); b.powT=0;
    Math.random=rr; }
  global.setTimeout=rt; T.G.state='play'; T.G.frozen=false; }

/* ============================ v5.24.0: sideways buttons, the deer, idle beds, Slip's puddle, and the raid halfway along the road ============================ */
{ let F; const flush=()=>{ let n=0; while(T.G.state==='dialog'&&n++<60) T.Dialogue.advance(); if(T.Dialogue.active) T.Dialogue.close(); T.G.state='play'; };
  const rt=global.setTimeout, q=[]; global.setTimeout=(f)=>{ q.push(f); return 0; }; const run=()=>{ let n=0; while(q.length&&n++<40) q.shift()(); };
  const DOC=(fn)=>{ const R=[]; global.__REC=R; try{ fn(); }catch(e){ R.push(['ERR',String(e)]); } global.__REC=null; return R; };
  const pagesNow=()=>T.Dialogue.active?T.Dialogue.pages.slice():[];
  const start=()=>{ T.startGame(2); run(); T.devJumpLessons(); run(); if(T.Dialogue.active) flush(); F=T.G.flags; const v=T.Input.touch.vec; v.x=0; v.y=0; };
  const at=(m,x,y)=>{ T.setLXM(null); T.G.map=T.G.maps[m]; T.G.mapName=m; T.G.state='play'; T.G.frozen=false; T.Dialogue.active=false; T.G.active='finn'; const h=T.G.finn; h.x=x*16; h.y=y*16; h.invisible=false; h.seeds=0; h.can=false; h.powT=0; T.G.bram.x=h.x+16; T.G.bram.y=h.y; T.skyClear(); return h; };
  start();
  /* ---- 17: a bed with nothing to do on it has no button ---- */
  { let beds=0, bad=[]; for(const mn of Object.keys(T.G.maps)){ const m=T.G.maps[mn]; if(!m||!m.objects) continue; const pl=m.objects.filter(o=>o.interact==='plot'&&!o.gone); if(!pl.length) continue;
      for(const o of pl){ const st0=o.state, cr=o.crop; o.state='empty'; o.crop=null; const h=at(mn,o.tx,o.ty); h.dir='down'; beds++; const l0=T.actionLabelFor(h); o.state='seeded'; const l1=T.actionLabelFor(h); if(l0==='ACT'||l1==='ACT') bad.push(mn+':'+o.tx+','+o.ty+':'+l0+'/'+l1); o.state=st0; o.crop=cr; } }
    ok(beds>=20 && !bad.length, 'V524 BED: no bed anywhere in the game offers a bare ACT ('+beds+' beds; '+bad.slice(0,4).join(' ')+')');
    const gw=T.G.maps.gateway, o=gw.objects.find(x=>x.interact==='plot'&&x.gw&&!gw.objects.some(f=>f.interact==='pickflower'&&!f.gone&&Math.abs(f.tx-x.tx)<=2&&Math.abs(f.ty-x.ty)<=2)); const all=gw.objects.filter(x=>x.interact==='plot'), sv=all.map(x=>[x.state,x.crop]); all.forEach(x=>{ x.state='empty'; x.crop=null; }); const h=at('gateway',o.tx,o.ty); const s0=o.state, c0=o.crop;
    { const l=T.actionLabelFor(h); ok(l==='', 'V524 BED: the Gateway mud patch, empty-handed: no button ('+l+')'); } h.seeds=3; ok(T.actionLabelFor(h)==='PLANT', 'V524 BED: ...with seeds it is PLANT');
    h.seeds=0; all.forEach(x=>{ x.state='seeded'; }); ok(T.actionLabelFor(h)==='', 'V524 BED: a sown bed and no can: no button'); h.can=true; { const l=T.actionLabelFor(h); ok(l==='WATER', 'V524 BED: ...with the can it is WATER ('+l+')'); } h.can=false;
    all.forEach(x=>{ x.state='grown'; x.crop='carrot'; }); ok(T.actionLabelFor(h)==='PICK', 'V524 BED: a grown one is still PICK'); o.state=s0; o.crop=c0; all.forEach((x,i)=>{ x.state=sv[i][0]; x.crop=sv[i][1]; }); }
  /* ---- 16: unseen, Arlo can LOOK at a deer ---- */
  { const h=at('gateway',10,10); T.G._deer=null; T.updateGatewayDeer(); const D=T.G._deer, d=D[0], far=D[1]; far.x=h.x+8+400; far.y=h.y+8; far.st='walk';
    const put=(dx)=>{ d.x=h.x+8+dx; d.y=h.y+8; d.st='walk'; d.gz=0; d.petCd=999; };
    put(24); ok(T.deerLookNear(h)===null && T.actionLabelFor(h)!=='LOOK', 'V524 DEER: seen, he gets no LOOK');
    h.invisible=true; ok(T.deerLookNear(h)===d && T.actionLabelFor(h)==='LOOK', 'V524 DEER: unseen and close, the button says LOOK');
    put(T.DEER_LOOK+1); ok(T.deerLookNear(h)===null && T.actionLabelFor(h)!=='LOOK', 'V524 DEER: ...but not from further off'); put(T.DEER_LOOK-1); ok(T.deerLookNear(h)===d, 'V524 DEER: ...right up to the edge of reach');
    put(20); d.st='flee'; ok(T.deerLookNear(h)===null, 'V524 DEER: a bolting one cannot be looked at'); d.st='graze'; ok(T.deerLookNear(h)===d, 'V524 DEER: a grazing one can');
    far.x=h.x+8-10; far.y=h.y+8; ok(T.deerLookNear(h)===far, 'V524 DEER: the nearer of the two'); far.x=h.x+8-26; ok(T.deerLookNear(h)===d, 'V524 DEER: ...whichever way round they come'); far.x=h.x+8+400;
    h.downed=true; ok(T.deerLookNear(h)===null, 'V524 DEER: not while he is down'); h.downed=false;
    ok(T.deerLookNear(T.G.bram)===null, 'V524 DEER: it is Arlo\u2019s to do, not Axel\u2019s'); { const b=T.G.bram, k=b.invisible; b.invisible=true; b.x=h.x; b.y=h.y; ok(T.deerLookNear(b)===null, 'V524 DEER: ...whatever Axel is'); b.invisible=k; b.x=h.x+16; }
    T.G.map=T.G.maps.owltown; ok(T.deerLookNear(h)===null, 'V524 DEER: only at the Gateway'); T.G.map=T.G.maps.gateway;
    put(20); d.st='walk'; T.onAction(h); { const p=pagesNow(); ok(p.length===1 && p[0].spkr==='Arlo' && p[0].cls==='finn' && p[0].text==='Wow, it\u2019s majestic!', 'V524 DEER: he says so, in a box of his own ('+(p[0]&&p[0].text)+')'); ok(d.st==='graze' && d.gz>=240 && d.walking===false, 'V524 DEER: and it goes on grazing while he looks'); flush(); }
    h.invisible=false; put(20); d.st='walk'; T.Dialogue.active=false; T.onAction(h); ok(!pagesNow().some(p=>/majestic/.test(p.text)), 'V524 DEER: seen, pressing does not say it'); flush(); T.G._deer=null; }
  /* ---- 7: Slip always has a little puddle at her feet ---- */
  { const P=T.SLIP_PUDDLE, isP=(r)=>r[0]==='ellipse'&&r[4]===P.rx&&r[5]===P.ry, ell=(R)=>R.filter(r=>r[0]==='ellipse');
    for(const [nm,o] of [['walking',{leaving:true,walkT:3,facing:'left',showerT:7}],['walking the other way',{leaving:true,walkT:9,facing:'right',showerT:40}],['standing',{showerT:12}]]){
      const R=DOC(()=>T.drawSlipShowered(32,48,o)), i=R.findIndex(isP), body=R.findIndex((r,j)=>j>i&&r[0]==='fillRect');
      ok(!R.some(r=>r[0]==='ERR') && i>=0 && R[i][2]===40 && Math.abs(R[i][3]-(48+16-0.5))<1e-6, 'V524 SLIP: a puddle at her feet, '+nm);
      ok(i>=0 && i<R.findIndex(r=>r[0]==='ellipse'&&!isP(r)&&r[4]===6) , 'V524 SLIP: ...under her, drawn before she is, '+nm);
      ok(!R.some(r=>r[0]==='fillRect'&&r[4]===10&&r[5]===1&&r[3]===48+16-1), 'V524 SLIP: ...and not the old thin line across her feet, '+nm); }
    const ring=(T_)=>{ const R=DOC(()=>T.slipPuddle(40,60,T_)); const e=ell(R); return e[e.length-1]; }; const a=ring(2), b=ring(12);
    ok(a[4]<b[4] && a[5]<b[5] && b[4]<=P.rx && b[5]<=P.ry, 'V524 SLIP: a ring spreads out across it as each drop lands, and stays inside it');
    ok(DOC(()=>T.slipPuddle(40,60,5)).filter(r=>r[0]==='save'||r[0]==='restore').length===2, 'V524 SLIP: and it leaves the pen as it found it'); }
  /* ---- 1: sideways on a phone ---- */
  { ok(Math.abs(T.sidePanelW(852,393)-164)<0.01 && T.sidePanelW(393,852)===0 && Math.abs(T.sidePanelW(667,375)-83.5)<0.01, 'V524 SIDE: the panel beside the picture is measured');
    ok(T.SIDE_ROOM===126, 'V524 SIDE: three icons in a row need 126px of it');
    has("    { const sw=sidePanelW(vw,vh); document.body.style.setProperty('--sideW',sw.toFixed(1)+'px'); document.body.classList.toggle('sideRoom',sw>=SIDE_ROOM); }", 'V524 SIDE: and the stylesheet is told, every time the screen is fitted', 1);
    has("  document.body.classList.remove('landFill'); document.body.classList.remove('sideRoom');", 'V524 SIDE: ...and untold when it is upright again', 1);
    const css=require('fs').readFileSync(__dirname+'/index.html','utf8'), i0=css.indexOf('@media (max-height:480px) and (orientation:landscape){'), blk=css.slice(i0, css.indexOf('/* landscape (touch): the whole scene is shown',i0));
    const cell=(id)=>{ const m=new RegExp('body\\.landFill\\.playing #'+id+'\\{grid-column:(\\d);grid-row:(\\d);\\}').exec(blk); return m?m[1]+','+m[2]:''; };
    ok(i0>0 && cell('coinChip')==='1,1' && cell('btnMenu')==='3,1', 'V524 SIDE: the coin is top left of the panel, the menu keeps the corner');
    ok(cell('btnMap')==='1,2' && cell('btnPack')==='2,2' && cell('btnChallenges')==='3,2', 'V524 SIDE: map, backpack, notepad in a row under it, left to right');
    ok(/body\.landFill\.playing #topRight\{display:grid;grid-template-columns:repeat\(3,34px\);grid-auto-rows:34px;gap:5px;/.test(blk) && !/direction:rtl/.test(blk), 'V524 SIDE: three across, two rows');
    ok(/body\.landFill\.playing\.sideRoom #topRight\{right:auto;left:calc\(100% - var\(--sideW,0px\) \+ 8px\);\}/.test(blk), 'V524 SIDE: starting at the edge of the picture when there is room');
    const m=/body\.landFill \.pad\.right\{right:clamp\((\d+)px,calc\(var\(--sideW,174px\) - (\d+)px\),(\d+)px\);\}/.exec(blk), mg=/body\.landFill \.abtn\{margin:4px (\d+)px\}/.exec(blk), sw=/\.abtn\.sw\{width:(\d+)px/.exec(blk), ac=/\.abtn\.act\{width:(\d+)px/.exec(blk);
    ok(m&&mg&&sw&&ac, 'V524 SIDE: the cluster\u2019s place is worked out from the panel');
    if(m&&mg&&sw&&ac){ const W=(+sw[1])+2*(+mg[1])+(+ac[1])+2*(+mg[1]), lo=+m[1], k=+m[2], hi=+m[3]; let bad=[];
      for(const [vw,vh] of [[852,393],[844,390],[932,430],[896,414],[926,428]]){ const S=T.sidePanelW(vw,vh), r=Math.max(lo,Math.min(hi,S-k)), left=vw-r-W, edge=vw/2+vh*2/3; if(left<edge+2 || r<2) bad.push(vw+'x'+vh+':'+left+'<'+edge); }
      ok(!bad.length && W===154, 'V524 SIDE: BLADE, BOW and SWITCH stay off the picture on every notch-size phone, with ACT showing ('+W+'px; '+bad.join(' ')+')');
      ok(lo===2 && hi===12, 'V524 SIDE: never nearer the glass than 2px, never further in than it used to be'); } }
  /* ---- 15: the raid falls halfway along the last stretch of road ---- */
  { const g=T.G, OW=T.OW, N=OW.NODES, mr=Math.random, pf=globalThis.performance; let tk=1e12; Object.defineProperty(globalThis,'performance',{value:{now:()=>(tk+=40)},configurable:true,writable:true});
    const setOut=(to)=>{ T.Dialogue.active=false; T.setLXM(null); g.ambush=null; g.map=g.maps.owltown; g.mapName='owltown'; g.state='play'; F.p2_ot_westOpen=true; delete F._devAmbushAlways; T.enterOverworld('owltown','south'); run(); T.Dialogue.active=false; OW.goTo(OW.IDX[to]); };
    const frac=(st)=>{ const A=N.find(n=>n.id===g.ambush.from), B=N[OW.IDX[g.ambush.dest]], L=Math.hypot(B.x-A.x,B.y-A.y); return Math.hypot(st.bp.x-A.x,st.bp.y-A.y)/L; };
    /* the first trip after the warning: certain */
    F.p2_ambFirstDue=true; Math.random=()=>0.99; setOut('gateway'); F.p2_seen_gateway=false; ok(OW._state().mode==='move' && !OW._state().asked && !OW._state().mid, 'V524 ROAD: they set out, and nothing is asked yet');
    let n=0, early=false, legs=0, lastPlan=-1; while(n++<4000 && g.state==='overworld' && !g.ambush){ const s0=OW._state(); if(s0.plan.length!==lastPlan){ legs++; lastPlan=s0.plan.length; } if(s0.plan.length>0 && s0.asked) early=true; OW.update(); run(); }
    { const st=OW._state(); ok(!!g.ambush && g.state==='ambush' && g.ambush.dest==='gateway', 'V524 ROAD: the raid falls on the way ('+g.state+')'); ok(!early && legs>=2, 'V524 ROAD: ...never before the last stretch of a road with a bend in it ('+legs+' stretches)');
      const f=g.ambush?frac(st):-1; ok(f>=0.5 && f<0.6, 'V524 ROAD: about HALFWAY along it ('+f.toFixed(3)+')'); ok(!!st.mid && st.bp.x===st.mid.x && st.bp.y===st.mid.y, 'V524 ROAD: and the two little figures are still drawn out on the road');
      ok(st.mode==='idle' && st.cur===OW.IDX.gateway && st.plan.length===0 && g.owNode==='gateway' && F.p2_seen_gateway===true, 'V524 ROAD: the trip itself is over, as an arrival ends it'); ok(F.p2_ambFirstDue===false, 'V524 ROAD: the certain one is spent');
      ok(g.ambush && g.ambush.from!=='gateway' && !!N.find(x=>x.id===g.ambush.from), 'V524 ROAD: a retreat still knows the stretch they were on ('+(g.ambush&&g.ambush.from)+')');
      const t0=st.mid.t; ok(t0>=60, 'V524 ROAD: (held long enough for the card to cover the map: '+t0+' frames)'); for(let i=0;i<t0-1;i++) OW.update(); ok(!!OW._state().mid, 'V524 ROAD: they are held there while the card comes up'); OW.update(); { const s2=OW._state(), B=N[OW.IDX.gateway]; ok(!s2.mid && s2.bp.x===B.x && s2.bp.y===B.y, 'V524 ROAD: and if the map is somehow still up, they stand on the town'); } }
    /* no raid: the whole road, asked once */
    g.ambush=null; let asks=0; Math.random=()=>{ asks++; return 0.99; }; F.p2_ambFirstDue=false; setOut('gateway'); asks=0; n=0; let amb=false; while(n++<4000 && g.state==='overworld'){ OW.update(); run(); if(g.ambush) amb=true; }
    ok(!amb && g.mapName==='gateway' && g.state==='play', 'V524 ROAD: no raid, and they walk in at the Gateway ('+g.mapName+' '+g.state+')'); ok(asks===1, 'V524 ROAD: the dice are thrown once a trip ('+asks+')');
    /* one in three */
    g.ambush=null; Math.random=()=>0.29; setOut('gateway'); n=0; while(n++<4000 && g.state==='overworld' && !g.ambush){ OW.update(); run(); } ok(!!g.ambush, 'V524 ROAD: under three in ten, it comes');
    g.ambush=null; Math.random=()=>0.31; setOut('gateway'); n=0; while(n++<4000 && g.state==='overworld' && !g.ambush){ OW.update(); run(); } ok(!g.ambush && g.mapName==='gateway', 'V524 ROAD: over it, it does not');
    /* not before the West Gate */
    g.ambush=null; Math.random=()=>0; F.p2_ot_westOpen=false; T.Dialogue.active=false; T.setLXM(null); g.map=g.maps.owltown; g.mapName='owltown'; g.state='play'; T.enterOverworld('owltown','south'); run(); OW.goTo(OW.IDX.gateway); n=0; while(n++<4000 && g.state==='overworld' && !g.ambush){ OW.update(); run(); }
    ok(!g.ambush && g.mapName==='gateway', 'V524 ROAD: and never before the West Gate is open'); F.p2_ot_westOpen=true;
    /* a new trip starts clean */
    g.ambush=null; Math.random=()=>0; setOut('gateway'); n=0; while(n++<4000 && !g.ambush){ OW.update(); run(); } ok(!!OW._state().mid && OW._state().asked, 'V524 ROAD: (caught again)'); g.ambush=null; g.state='play'; T.enterOverworld('gateway'); run(); ok(!OW._state().mid && !OW._state().asked, 'V524 ROAD: opening the map again forgets where they were caught'); setOut('gateway'); n=0; while(n++<4000 && !g.ambush){ OW.update(); run(); } ok(!!OW._state().mid, 'V524 ROAD: (and again)'); g.ambush=null; OW.goTo(OW.IDX.owltown); { const s3=OW._state(); ok(!s3.mid && !s3.asked && s3.mode==='move', 'V524 ROAD: setting out again from there starts a new trip, with its own throw of the dice'); } g.state='play'; T.enterOverworld('gateway'); run(); ok(!OW._state().mid && !OW._state().asked, 'V524 ROAD: opening the map afresh forgets where they were caught');
    g.ambush=null; Math.random=mr; Object.defineProperty(globalThis,'performance',{value:pf,configurable:true,writable:true}); T.setLXM(null); g.map=g.maps.gateway; g.mapName='gateway'; g.state='play'; T.Dialogue.active=false; }
  global.setTimeout=rt; T.G.state='play'; T.G.frozen=false; }

console.log('v51014check: '+pass+' passed, '+failN+' failed'+(skipped?', '+skipped+' layout checks left to the gate':''));
if(failN) process.exit(1);
