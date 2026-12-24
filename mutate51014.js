/* mutate51014.js — mutation test for v51014check.js. Each mutant reverts or breaks one piece of
   the v5.10.14 work; the suite must fail on every one, or the assertion guarding it is weak. */
'use strict';
const fs = require('fs'), cp = require('child_process'), path = require('path');
const DIR = process.env.MUTDIR || '/tmp/mut51014';   // v5.12.0: MUTDIR lets two slices run side by side without clobbering each other's game.js
fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR, { recursive: true });
for (const f of ['loader.js', 'v51014check.js', 'haul.js', 'bengarden.js']) fs.copyFileSync(f, path.join(DIR, f));
for (const f of ['index.html', 'wiswalk.js', 'hwwalk.js', 'hoistplay.js', 'deckwalk.js']) if (fs.existsSync(f)) fs.copyFileSync(f, path.join(DIR, f));   // v5.13.0: the Hollow walk too - without it the clean run dies of ENOENT and every mutant 'dies' with it   // v5.12.5a: the suite reads the page (the map plate) - without it every mutant 'died' of ENOENT   // v5.12.2: the suite walks Old Ben's garden through bengarden.js
const GAME = fs.readFileSync('game.js', 'utf8');

const M = [
  ['the forest floor goes back under the LX module', "const want=(nm==='highline') && G.state!=='overworld' && !G.hlRide;", "const want=(nm==='highline'||nm==='hlground') && G.state!=='overworld' && !G.hlRide;"],
  ['the platform stops playing its own departure', "  if(LX_MAP==='village' && LX_liftCanPressDown()){ LX_liftPressDown(); return; }", "  "],
  ['the cut never reaches the forest floor', "      if(G.maps && G.maps.hlground) hlDescend(); else LX_departVillage(); }", "      LX_departVillage(); }"],
  ['felling is no longer gated on Strongknot', "if(G.mapName==='hlground' && !G.flags.p2_hl_haulRoadKnown && hlgHiddenWay(t.x,t.y)){", "if(false){"],
  /* v5.11.2 */
  ['every tree waits for Strongknot again', "if(G.mapName==='hlground' && !G.flags.p2_hl_haulRoadKnown && hlgHiddenWay(t.x,t.y)){", "if(G.mapName==='hlground' && !G.flags.p2_hl_haulRoadKnown){"],
  ['the hidden path is just the choke', "  return tx<=HLG.gate[1];\n}", "  return tx>=HLG.gate[0] && tx<=HLG.gate[1] && ty>=25 && ty<=27 && false;\n}"],
  ['the hut door reaches down the deck again', "  return Math.abs(fx-d.x)<=14 && fy>=d.y-12 && fy<=d.y+18;", "  return Math.hypot(fx-d.x, fy-8-d.y) < 34;"],
  ['the hut door answers from the side', "  return Math.abs(fx-d.x)<=14 && fy>=d.y-12 && fy<=d.y+18;", "  return Math.abs(fx-d.x)<=30 && fy>=d.y-12 && fy<=d.y+18;"],
  ["Ben's track is dark again", "for(let y=BEN.path[1]; y<=BEN.path[2]+2; y++) m.set(BEN.path[0],y,'hlgravel');", "for(let y=BEN.path[1]; y<=BEN.path[2]+2; y++) m.set(BEN.path[0],y,'hltrack');"],
  ["Ben's track stops short of the road", "for(let y=BEN.path[1]; y<=BEN.path[2]+2; y++) m.set(BEN.path[0],y,'hlgravel');", "for(let y=BEN.path[1]; y<=BEN.path[2]; y++) m.set(BEN.path[0],y,'hlgravel');"],
  ["trees stand across the foot of Ben's track", "(Math.abs(tx-BEN.path[0])<=1 && ty>=BEN.path[1] && ty<=BEN.path[2]+2)) return true;", "(Math.abs(tx-BEN.path[0])<=1 && ty>=BEN.path[1] && ty<=BEN.path[2]+1)) return true;"],
  ['old saves keep the old tree count', "_verLt(s.gv,'5.11.2')){ s.maps.hlground.o=", "_verLt(s.gv,'5.11.1')){ s.maps.hlground.o="],
  ['the flames swing like a metronome again', "  const sw=wob(1,40)*1.1 + Math.sin(t*0.037+seed)*0.25 + Math.sin(t*0.061+seed*1.7)*0.15;", "  const sw=Math.sin(t*0.21+seed)*0.9+Math.sin(t*0.53+seed*1.7)*0.5;"],
  ['the flames all dance together', "  const sw=wob(1,40)*1.1 + Math.sin(t*0.037+seed)*0.25 + Math.sin(t*0.061+seed*1.7)*0.15;", "  const sw=wob(1,40)*0 + Math.sin(t*0.037)*0.25 + Math.sin(t*0.061)*0.15;"],
  ['the flames are vigorous again', "tipX=cx+ox+sw*hh*0.22, tipY=by+oy-hh;", "tipX=cx+ox+sw*hh*0.6, tipY=by+oy-hh;"],
  ["Arlo's old line comes back at the path", "              {spkr:'Arlo',cls:'finn',text:HL_PATH_LINE}],", "              {spkr:'Arlo',cls:'finn',text:'Hmmm it does. But let us try the lift first maybe?'}],"],
  ['the Stone ending no longer drops the beam', "          if(G.flags.p2_hl_beamCarry) hlBeamDrop(h);", "  "],
  ['LIFT delivers the beam instantly again', "  F.p2_hl_beamCarry=true;\n  if(first){", "  F.p2_hl_hoistBeam=true;\n  if(first){"],
  ['LIFT no longer needs the Stone', "  if(h.powT<=0){ openDialog([{spkr:'Axel',cls:'bram',text:'I need my stone powers for this.'}]); return; }", "  "],   // re-aimed v5.12.4a
  ["the medal and cog stop coming up", "  if(first){ F.p2_hl_medalFound=true; F.p2_hl_clawFound=true; F.p2_hl_gearOld=true; }", "  "],   // re-aimed v5.14.0
  ["the beam is spliced out when lifted", "    if(o.id==='hlbeam'){ o.gone=held; o.carried=!!F.p2_hl_beamCarry; o.solid=false; }", "    if(o.id==='hlbeam'){ o.gone=held; o.carried=!!F.p2_hl_beamCarry; o.solid=false; if(held){ const i=map.objects.indexOf(o); if(i>=0) map.objects.splice(i,1); } }"],   // re-aimed v5.14.0
  ['a drop puts the beam on a wall tile', "  const ok=(x,y)=> x>=0&&y>=0&&x<m.w&&y<m.h && !m.s[y][x] && !m.objAt(x,y) && !apron(x,y);", "  const ok=(x,y)=> x>=0&&y>=0&&x<m.w&&y<m.h;"],
  ['a drop buries the boy in his own blockers again', "  const free=(x,y)=> ok(x,y) && !(x===t.x && y===t.y);", "  const free=(x,y)=> ok(x,y);"],
  ['…and the run always goes east', "    if(run(x,y,-1)){ spot=[x,y]; dir=-1; break; }", "  "],
  ['a drop blocks the lift doorway again', "  const apron=(x,y)=> y>=ay && y<=ay+2 && x>=ax-2 && x<=ax+2;", "  const apron=(x,y)=> false;"],
  ['LOAD stops putting it in the car', "  F.p2_hl_beamCarry=false; F.p2_hl_beamInCar=true;", "  F.p2_hl_beamCarry=false;"],
  ['Arlo stops saying it will roll out', "{spkr:'Arlo',cls:'finn',text:'That will roll straight out when the doors open up top.'}", "{spkr:'Arlo',cls:'finn',text:'In it goes.'}"],
  ['the carry no longer owns the button', "  { const bl=hlBeamCarryLabel(h); if(bl) return bl; }", "  "],
  ['the carry no longer owns the press', "  if(hlBeamCarryAct(h)) return;", "  "],
  ['Strongknot stops meeting the beam', "  F.p2_hl_beamInCar=false; F.p2_hl_hoistBeam=true;\n  try{ hlBeamSync(G.maps.hlground); }catch(e){}", "  try{ hlBeamSync(G.maps.hlground); }catch(e){}"],
  ['…she is not drawn while she speaks', "    G._hlKnot={ph:'wait', t:0, x:s.x, y:s.y, f:'down', w:0, s:0, tx:far[0], ty:far[1]+10, roll:0}; return; }", "    G._hlKnot={ph:'wait', t:0, x:s.x, y:s.y, f:'down', w:0, s:0, tx:far[0], ty:far[1]+10, roll:0}; }\n  if(K&&K.ph==='talk'){ G._hlKnot=null; return; }"],   // re-aimed v5.12.4a
  ['…and she never leaves', "    if(d<2 || K.s>150){ G._hlKnot=null; }", "    if(false){ G._hlKnot=null; }"],
  ['the migration is lost', "if(s.maps && s.maps.hlground && _verLt(s.gv,'5.10.14')){", "if(false){"],
  ['…and an already-hauled save carries again', "    if(G.flags.p2_hl_hoistBeam){ delete G.flags.p2_hl_beamCarry; delete G.flags.p2_hl_beamInCar; } }", "  }"],
  ['the migration eats every save', "if(s.maps && s.maps.hlground && _verLt(s.gv,'5.10.14')){", "if(s.maps && s.maps.hlground){"],
  ['the choke at the haul road goes soft', "    if(gate){ want=true; v = (ty===26) ? 'vine' : (k<0.5?'vine':'sapling'); }", "    if(gate){ want=k<0.5; v='bracken'; }"],
  ['the forest edge opens beside the road', "    else if(front || (west && ty<=10)){ want=true;", "    else if(front || (west && ty<=10)){ want=n<0.5;"],
  ['the beam goes back to the east road', "            beam:[4,19],", "            beam:[31,24],"],
  ['the Hollow door goes back to the road verge', "            hollow:[5,13],", "            hollow:[18,14],"],
  ['the east road stops at the old edge', "hy0:392,hy1:456,hx1:704},", "hy0:392,hy1:456,hx1:672},"],
  ['the forest floor stops ticking', "if(G.map.name==='hlground'){ try{ hlGroundFrame(G.map); }catch(e){} hlBananaSpin(); }", "if(false){}"],
  ['Axel stops noticing the path', "{spkr:'Axel',cls:'bram',text:'Wait! That looks like a path!'},", "{spkr:'Axel',cls:'bram',text:'Nice trees.'},"],
  ['the boys walk on past the path', "  G.frozen=true; G.hlPathPoint={t:0, look:0, said:false};", "  "],
  ['…and nothing sways in the gap', "  G._hlSway=hlPathSway();", "  "],
  ['Strongknot stops naming the haul road', "      if(!F.p2_hl_haulRoadKnown){ F.p2_hl_haulRoadKnown=true; saveGame&&saveGame();", "      if(!F.p2_hl_haulRoadKnown){ saveGame&&saveGame();"],
  ["\u2026and her line runs long", "    {spkr:'Strongknot',cls:'',text:'Did you see the old service road near the lift on the ground floor?'},", "    {spkr:'Strongknot',cls:'',text:'Did you happen to see the old service road near the elevator on the ground floor?'},"],   // re-aimed v5.14.0
  ['the beam stops riding in the car', "  if(G.flags&&G.flags.p2_hl_beamInCar) drawHlBeamInCar(CX,FLOOR);", "  "],
  ['the beam stops showing on his shoulder', "  if(h.kind==='bram' && G.flags && G.flags.p2_hl_beamCarry) drawHlBeamCarried(h);", "  "],
  ['the car lands at the top without stepping out', "      if(r.to==='highline'){ try{ hlLandAtTop(); }catch(e){} } else { try{ lxSyncMode(); }catch(e){} }", "  "],
  ['the descent skips the shaft and drops them on the road', "    hlLiftStart('down');", "    G.bram.x=352; G.bram.y=216;"],
  ['the walk-in trees stop being trees', "  for(const t of hlgTreeSpots()){ const o=m.obj('tree',t.x,t.y,", "  for(const t of []){ const o=m.obj('tree',t.x,t.y,"],   // re-aimed v5.12.4a
  ['the appended objects jump ahead of the door', "  for(const [tx,ty] of hlgTorchSpots()) m.obj('pipetorch',tx,ty,{interact:'lighttorch',lit:false,solid:false,baseY:(ty+1)*TILE});   // Arlo's Light marks the way back", "  "],
  ['riding with the beam on his shoulder is allowed', "  if(o.hlLift && G.flags && G.flags.p2_hl_beamCarry){ openDialog([{spkr:'Axel',cls:'bram',text:'The beam first. Then us.'}]); return; }   // v5.10.14", "  "],
  /* v5.10.14b — the script and animation changes */
  ['Inkpaw nods through the chamber again', "  if(_hlSpkGest && id && _hlSpkKit && (id===_hlSpkKit)) return _hlSpkGest;", "  "],
  ['…the page gesture leaks to every ape in the room', "if(_hlSpkGest && id && _hlSpkKit && (id===_hlSpkKit)) return _hlSpkGest;", "if(_hlSpkGest) return _hlSpkGest;"],
  ['…and the gesture never changes page to page', "    try{ const p=(Dialogue.pages||[])[pg]; _hlSpkGest=(pg>=0 && p && p.gest) ? p.gest : null;", "    try{ const p=(Dialogue.pages||[])[pg]; _hlSpkGest=null;"],   // v5.12.1: re-aimed (the look shares the try)
  ['pointing goes back to being the showman\'s alone', "const showPt=((GS==='showman' && Math.sin(T*0.0121+gsd)>0) || GS==='point') ? env : 0;", "const showPt=(GS==='showman' && Math.sin(T*0.0121+gsd)>0) ? env : 0;"],
  ['the empty throne stops being a point', "{spkr:'Inkpaw',cls:'',text:'Look at the throne. See anybody on it?', gest:'point'},", "{spkr:'Inkpaw',cls:'',text:'Look at the throne. See anybody on it?'},"],
  ['the vote stops being a shrug', "text:'Sadly no leader, no vote. Come, Oakhide will want a word with you outside.', gest:'shrug'}", "text:'Sadly no leader, no vote. Come, Oakhide will want a word with you outside.', gest:'nod'}"],
  ['Oakhide is a door, not a library again', "{spkr:'Oakhide',cls:'',text:'Perhaps. But I guard doors and know not much of Ape Laws.'},", "{spkr:'Oakhide',cls:'',text:'Not from me. I am a door, not a library.'},"],
  ['…Toot is nameless again', "text:'The Laws of the Apes? Toot in Owl Town collects old books.'},\n            {spkr:'Inkpaw',cls:'',text:'Maybe he has them.", "text:'The Laws of the Apes? Somebody in Owl Town collects old books.'},\n            {spkr:'Inkpaw',cls:'',text:'Maybe he has them."],   // re-aimed v5.12.4 #11 (Inkpaw's pages inside Oakhide's scene)
  ['…the legend goes back to an old story', "{spkr:'Oakhide',cls:'',text:'There is a legend, older than this council. Leaders chosen by the Ape Trials.'},", "{spkr:'Oakhide',cls:'',text:'\\u2026There is an old story. Older than that chamber.'},"],   // re-aimed v5.12.4 #11
  ['…and the ask is Axel\'s whoever is leading', "{spkr:ln,cls:lk,text:'Can we complete the Ape Trials and choose a leader?'},", "{spkr:'Axel',cls:'bram',text:'Can we complete the Ape Trials and choose a leader?'},"],
  ['the banner sends them after the old title', "      t='Search for the Laws of the Apes in Owl Town.';", "      t='Find the Ape Law in Owl Town.';"],
  ['the second banner keeps the old title', "      t='Tell Inkpaw you have read the Laws of the Apes.';", "      t='Tell Inkpaw you have read the Ape Law.';"],
  ['Toot hands over a differently-named book', "text:'To enter the Ape Trials you must register with Inkpaw, the town clerk.'", "text:'To enter the Ape Trials you must register with the town clerk.'"],   // re-aimed v5.12.4 #13
  ['the pack still calls it the Ape Law', "name:'The Laws of the Apes',emoji:'\\uD83D\\uDCD6',n:1,acts:['use','give']", "name:'Bough and Crown (the Ape Law)',emoji:'\\uD83D\\uDCD6',n:1,acts:['use','give']"],   // re-aimed v5.12.4 #16
  ['Sir Aldric uses the old title', "text:'The Laws of the Apes, lads. Owl Town.'", "text:'The Law of the Apes, lads. Owl Town.'"],   // v5.12.0: his Bough-and-Crown wording is gone
  ['the drum bites again', "    {spkr:'Strongknot',cls:'',text:'Visitors!? Nobody comes up here anymore!'},", "    {spkr:'Strongknot',cls:'',text:'Visitors! Nobody comes up here. Mind the drum, it bites.'},"],
  ['…she splices rope on a ridge again', "    {spkr:'Strongknot',cls:'',text:'I am Strongknot. I make and fix every rope and board in the village.'},", "    {spkr:'Strongknot',cls:'',text:'Strongknot. I splice every rope on this ridge.'},"],
  ["\u2026the beam never fell to the forest floor", "    {spkr:'Strongknot',cls:'',text:'We haven\\u2019t harvested it for twenty years. The beam fell, along with its cog.'},", "    {spkr:'Strongknot',cls:'',text:'Dead twenty years. Beam down, rope frayed, cog stripped.'},"],   // re-aimed v5.14.0
  ['…and the beam and cog are dropped from the boys’ offer', "    {spkr:'Axel',cls:'bram',text:'We can also ask them about the beam and cog if you like?'},\n", ""],   // re-aimed v5.12.4 #6
  ['boys who saw the Council are sent back to look', "  if(F.p2_hl_arrived) return p.concat([", "  if(false) return p.concat(["],
  ["\u2026and Challengers are treated like strangers", "  if(F.p2_hl_registered){\n    /* v5.14.4: one box", "  if(false){\n    /* v5.14.4: one box"],   // RE-AIMED (v5.14.4)
  ["\u2026she never works out the lift is Strength", "Wait. Mending the big lift IS the Strength trial!'}],", "Well. Good luck to you.'}],"],   // RE-AIMED (v5.14.4)
  /* v5.10.14c — the lift animation, and the three visibility fixes */
  ['CALL goes back to being a line of dialogue', "    if(G.mapName==='hlground' && hlLiftStart('call')) return;", "  "],
  ['the boys must walk themselves into the lift again', "      L.ph='boarding'; L.t=0; }", "      G.hlLift=null; G.frozen=false; G.state='play'; return; }"],
  ['the car never comes down', "  if(L.ph==='calling'){\n    L.cart=hlCartDown(L.t);", "  if(L.ph==='calling'){\n    L.cart=1;"],
  ['the needle stops following the car', "    L.cart=1-p; HL_DIAL.v=-L.cart;", "    L.cart=1-p;"],
  ['the boys stop walking into the cage', "    const stage2 = L.t>36 || Math.hypot(L.mark.x-lead.x, L.mark.y-lead.y)<5;", "    const stage2 = true; L.ph='closing';"],
  ['the doors stop closing before it moves', "    L.doors=Math.max(0, 1 - L.t/HLL.SHUT);", "    L.doors=0;"],
  ['the way down stops playing the machine', "    hlLiftStart('down');", "  "],
  ['…and the arrival never opens the doors', "      if(L.mode==='down'){ L.ph='exiting'; L.t=0; return; }", "  "],
  ['the shaft stops being glass', "  hlGlassPane(C.x, C.top, C.w, C.foot-C.top, 0.13);", "  "],
  ['the car loses its dome and goes back to a box', "  hlGlassArch(C.cx, C.spring, C.R-2, C.bottom-6, 0.22);\n  g.strokeStyle='#5a4327'; g.lineWidth=2.4;\n  hlArchPath(C.cx, C.spring, C.R-2, C.bottom-6); g.stroke();", "  g.fillStyle='rgba(190,214,232,.26)'; g.fillRect(C.cx-C.R, C.y, C.R*2, C.h);"],
  ['the car glass stops being painted over the riders', "  if((hlBoysInCar() || hlBoysInDoorway()) && !hlBoysBehindDoors()) drawHlCartGlass();", "  "],
  ['the doors ignore the scene again', "  const doors=G.hlLift ? G.hlLift.doors : ((G.flags&&G.flags.p3_liftOpen)?1:0);\n  const slide=doors*R;", "  const slide=((G.flags&&G.flags.p3_liftOpen)?1:0)*R;"],
  ['the door leaves stop sliding', "    const x=S.x+sgn*slide;", "    const x=S.x;"],
  ['trees grow over the call button again', "  if(tx>=24 && tx<=28 && ty>=10 && ty<=15) return true;", "  "],
  ['the banana is replaced by something else', "  drawHlBanana(x, y-34, live);", "  ctx.fillStyle='#8a2a1a'; ctx.beginPath(); ctx.arc(x, y-34, 5, 0, 7); ctx.fill();"],
  ['the banana loses its ring', "  if(live){ const pu=0.5+0.5*Math.sin(T*0.09);\n    g.globalAlpha=0.20+0.18*pu; g.strokeStyle='#ffd35e'; g.lineWidth=2;", "  if(false){ const pu=0.5+0.5*Math.sin(T*0.09);\n    g.globalAlpha=0.20+0.18*pu; g.strokeStyle='#ffd35e'; g.lineWidth=2;"],
  ['the haul road stops showing under the growth', "  for(let y=25;y<=27;y++) for(let x=1;x<=HLG.gate[1];x++) if(m.g[y][x]==='hlfloor') m.set(x,y,'hltrack');", "  "],
  ['the choke goes back to solid trees', "    if(gate){ want=true; v = (ty===26) ? 'vine' : (k<0.5?'vine':'sapling'); }", "    if(gate){ want=true; v = k<0.5?'':'pine'; }"],
  ['the great trees shrink back behind the wall', "    const x=40+i*84, w=66+((i*13)%26), bot=HLG.wallY-6;", "    const x=40+i*84, w=54+((i*13)%22), bot=HLG.wallY-6;"],
  ['…and their canopy no longer hangs over the fence', "  for(let i=0;i<9;i++){\n    const cx0=-10+i*84, dip=26+((i*17)%18);", "  for(let i=0;i<0;i++){\n    const cx0=-10+i*84, dip=26+((i*17)%18);"],
  /* v5.10.14 — Fish King Lake's theme */
  ['the Lake borrows the title theme again', "  if(name==='fishlake'||name==='fishshop'||name==='sushihut') return 'fishlake';   // v5.10.14: the Lake has its own theme at last - the shore and the two huts on it", "  if(name==='fishlake') return 'title';"],
  ['…the huts fall back to the inside theme', "||name==='fishshop'||name==='sushihut'", "  "],
  ['…the tower looks out over a different tune', "  if(name==='gwtower') return 'fishlake';                                          // ...and the tower that looks out over it", "  "],
  ['the gulls fly off', "{ wave:'triangle', vol:0.055, atk:0.006, rel:0.09, legato:0.85, notes:_FK_GULLS },   // the gulls", "  "],
  ['the holiday slows to a dirge', "  fishlake:{ bpm:138, beats:32, voices:[", "  fishlake:{ bpm:74, beats:32, voices:["],
  ['the Lake theme is mixed far too loud', "{ wave:'sine', vol:0.17, atk:0.003, rel:0.05, decay:0.30, legato:1.0, notes:_FK_TUNE }", "{ wave:'sine', vol:0.62, atk:0.003, rel:0.05, decay:0.30, legato:1.0, notes:_FK_TUNE }"],
  /* v5.10.15 — the batch */
  ['the Sky Kitchen line is assumed again', "        F.p2_hl_hpTold ? [{spkr:'Axel',cls:'bram',text:'The Sky Kitchen. Honeypaw wanted one.'},", "        true ? [{spkr:'Axel',cls:'bram',text:'The Sky Kitchen. Honeypaw wanted one.'},"],
  ['Coppergrip forgets his name', "text:'Welcome to the High Line Stores, gents. Coppergrip, and I run it.'}", "text:'Welcome to the High Line Stores, gents. I run it, such as it is.'}"],
  ['Oakhide shouts from across the boards again', "  if(Math.hypot((h.x+8)-d.x, (h.y+16)-d.y) > 2*TILE) return;", "  if(Math.hypot((h.x+8)-d.x, (h.y+16)-d.y) > 46) return;"],
  ['the ring stays on Oakhide while the Clerk talks', "    if(pg && pg.spkr==='Inkpaw'){ const q=hlClerkWhere(); if(q) return {x:q.x, y:q.y, k:1}; }", "  "],   // v5.12.0: re-aimed at hlNudgeTarget
  ['Muddyleaf stands where she was', "hlApe(m,9,10,'muddyleaf',{facing:'down', seed:5});", "hlApe(m,10,10,'muddyleaf',{facing:'down', seed:5});"],
  ['the guards shrink back to everyone else\'s size', "const HL_GUARD_SCALE=1.5;", "const HL_GUARD_SCALE=1;"],
  ['Inkpaw goes back to naming the binding', "      return [{spkr:'Inkpaw',cls:'',text:'The Laws of the Apes? Toot in Owl Town collects old books.'},", "      return [{spkr:'Inkpaw',cls:'',text:'He is right. Bough and Crown \\u2014 it is in Owl Town.'},"],   // re-aimed v5.12.3 #1
  ['Longsight has nothing to say about the Trials', "    if(F.p2_hl_lawRumour && !F.p2_hl_lawRead)\n      return [{spkr:'Longsight',cls:'',text:'Still watching. It is what I am for.'},\n              {spkr:'Arlo',cls:'finn',text:'We are going to learn about the Ape Trials.'},", "    if(false)\n      return [{spkr:'Longsight',cls:'',text:'Still watching. It is what I am for.'},\n              {spkr:'Arlo',cls:'finn',text:'We are going to learn about the Ape Trials.'},"],
  ['the nursery ball stops moving again', "      if(String(G.map.name).indexOf('hlroom_')===0){ try{ updateMovers(G.map); }catch(e){} }", "  "],
  ['…and goes back to being a football', "case 'ball':drawBall(o.px,o.py,G.time,o.nursery);break;", "case 'ball':drawBall(o.px,o.py,G.time);break;"],
  ['the hen goes back to the middle of the room', "    fx('hlhen',6,2,{id:'hlhen', interact:'hlHen', facing:'east'});", "    fx('hlhen',7,3,{id:'hlhen', interact:'hlHen', facing:'east'});"],   // re-aimed v5.12.3d
  ['the eggs stop leaving the nest', "    G.hlEggsSeen=Math.min(3,(G.hlEggsSeen|0)+1);", "  "],
  ['the nest never fills again', "    G.hlEggsSeen=0; }", "  }"],
  ['the nursery loses its rug', "    for(let ry=HL_RUG[1]; ry<=HL_RUG[3]; ry++) for(let rx=HL_RUG[0]; rx<=HL_RUG[2]; rx++) m.set(rx,ry,'hlrug');", "  "],
  ['…and it shrinks to a mat', "const HL_RUG=[3,3,7,7];", "const HL_RUG=[4,4,5,5];"],
  ['…and loses its border', "  if(vy===HL_RUG[1]) g.fillRect(sx,sy,TILE,3);", "  "],
  ['Downfeather says nothing after the hug', "      openDialog([{spkr:'Downfeather',cls:'',text:'Welcome back! Stay and play, or rest if you need to.'},\n                  after]); } }", "      } }"],
  ['…and the boys say nothing to each other', "        ? {spkr:'Arlo',cls:'finn',text:'I will never get used to an ape hug!'}\n        : HL_HUG_LINES[(Math.random()*HL_HUG_LINES.length)|0];", "        ? {spkr:'Downfeather',cls:'',text:'There.'}\n        : {spkr:'Downfeather',cls:'',text:'There.'};"],
  ['the beds stop offering REST', "    HL_BEDS.forEach(([bx,by],i)=>fx('hlbed',bx,by,{baby:i, seed:i*3+2, interact:'hlRest'}));", "    HL_BEDS.forEach(([bx,by],i)=>fx('hlbed',bx,by,{baby:i, seed:i*3+2, interact:null}));"],   // re-aimed 1 Nov
  ['resting stops giving the amulets back', "      for(const x of heroes()){ x.hearts=x.max; x.downed=false; x.downT=0; x.powCd=0; x.powT=0; x.cutScale=1; }", "      for(const x of heroes()){ x.hearts=x.max; x.downed=false; x.downT=0; x.cutScale=1; }"],
  ['…and they teleport into bed instead of walking', "  if(q.ph==='walk'){", "  if(q.ph==='walk'){ q.ph='lie'; q.t=0; return; }\n  if(false){"],
  ['the nursery save migration is lost', "  if(s.maps && s.maps.hlroom_h5 && _verLt(s.gv,'5.10.15')){", "  if(false){"],
  ['the alley at the east entrance is felled', "  for(const ax of [38,39,40,41,42,43]){\n    m.obj('tree',ax,24,{v:(ax%2)?'':'pine', solid:true, baseY:25*TILE});", "  for(const ax of []){\n    m.obj('tree',ax,24,{v:(ax%2)?'':'pine', solid:true, baseY:25*TILE});"],
  ['only the lead boy follows Toot again', "            try{ const F2=other(L); if(F2){ const fdx=L.x-F2.x, fdy=(L.y+4)-F2.y, fd=Math.hypot(fdx,fdy);", "            try{ const F2=null; if(F2){ const fdx=L.x-F2.x, fdy=(L.y+4)-F2.y, fd=Math.hypot(fdx,fdy);"],
  /* v5.10.16 — the book */
  ['Toot\'s telling can be skipped again', "  if(LB_auto && !byBook) return;                                    // v5.10.16: his pace, not theirs", "  "],
  ['…and shut', "  if(LB_auto && !byBook) return;                                    // v5.10.16: it closes when the story ends", "  "],
  ['…and the ACT press leaks into the game', "function LB_act(){ if(!LB_open) return false; if(!LB_auto) LB_turn(1); return true; }", "function LB_act(){ return false; }"],
  ['the pages stop turning themselves', "      LB_turn(1, true);", "  "],
  ['…and it never closes itself', "      if(LB_page>=LB_SPREADS.length-1){ LB_close(true); return; }", "      if(LB_page>=LB_SPREADS.length-1){ return; }"],   // re-aimed v5.12.3: LB_turn's own last-page close now shuts it too, so the mutant must stall instead
  ['the book stops latching the flag', "    if(!F.p2_hl_lawRead){ F.p2_hl_lawRead=true;", "    if(false){ F.p2_hl_lawRead=true;"],
  ['Toot stops reading it aloud', "    }, true);", "    });"],
  ['the pack opens it in read-aloud mode', "readApeLawBook(null, false); return; }", "readApeLawBook(null, true); return; }"],
  ['a chapter loses its plate', "  { chapter:'CHAPTER FIVE', title:'TRIAL OF RENOWN', initial:'L', plate:6,", "  { chapter:'CHAPTER FIVE', title:'TRIAL OF RENOWN', initial:'L',"],
  ['the Law stops naming the Trials', "'Whoever shows his traits in the Three'", "'Whoever shows his traits in the many'"],   // v5.10.17: Chapter Four re-cut for the chair rule
  ['Wisdom goes back to naming a leader', "'and the Sky Tree opened to him.'", "'and you may name a leader.'"],
  /* v5.10.17 QA pass */
  ['Ironback latches the rumour again', "    if(!F.p2_hl_lawRumour)\n      return [{spkr:'Ironback',cls:'',text:'Saw it, then. Every day, that.'},", "    if(!F.p2_hl_lawRumour){ hlLearnTrials();\n      return [{spkr:'Ironback',cls:'',text:'Saw it, then. Every day, that.'},"],
  ['Oakhide forgets three again', "      if(n>=3) return [{spkr:'Oakhide',cls:'',text:'All three. I said I would open this door myself.'},", "      if(n>=4) return [{spkr:'Oakhide',cls:'',text:'All three. I said I would open this door myself.'},"],
  ['Warmroost corrects a throw that never happened', "    return [{spkr:'Warmroost',cls:'',text:'Challengers, and never thrown? Coin in the pot, then.'},", "    return [{spkr:'Warmroost',cls:'',text:'Your spit is right. It is too watery, that is all.'},"],
  ['Coppergrip gives the secret before a throw', "    if(!F.p2_hl_spatOnce) return [{spkr:'Coppergrip',cls:'',text:'Challengers. Then go and have a throw at Warmroost\\u2019s.'},", "    if(false) return [{spkr:'Coppergrip',cls:'',text:'Challengers. Then go and have a throw at Warmroost\\u2019s.'},"],
  ['Honeypaw gives the hen hint with the tube in their pack', "    if(F.p2_hl_draughtItem)\n      return [{spkr:'Honeypaw',cls:'',text:'It is in your pack, love. Take it to the hall.'},", "    if(false)\n      return [{spkr:'Honeypaw',cls:'',text:'It is in your pack, love. Take it to the hall.'},"],
  ['Darkfeather sends a bird for an ape already coming', "    if(F.p2_hl_moCalled && !F.p2_hl_hoistGear)\n      return [{spkr:'Darkfeather',cls:'',text:'Tinker Mo is coming. The whole forest heard her say so.'},", "    if(false)\n      return [{spkr:'Darkfeather',cls:'',text:'Tinker Mo is coming. The whole forest heard her say so.'},"],
  ['Longsight asks them to name somebody after they named her', "    if(F.p2_hl_nominated) return [{spkr:'Longsight',cls:'',text:'Me. You named ME.'},", "    if(false) return [{spkr:'Longsight',cls:'',text:'Me. You named ME.'},"],
  ['Muddystep answers the Honeypaw question nobody asked', "      return (F.p2_hl_hpTold ? [{spkr:'Muddystep',cls:'',text:'Honeypaw sent you? Not even she has had any luck with this one.'}] : []).concat([", "      return (true ? [{spkr:'Muddystep',cls:'',text:'Honeypaw sent you? Not even she has had any luck with this one.'}] : []).concat(["],   // re-aimed v5.12.3 #9
  ["Aldric falls through to the dug key after the vote", "    if(F.p2_hl_support){\n      if(!F.p2_ot_part3Seen) F.p2_aldricLed=true;", "    if(false){\n      if(!F.p2_ot_part3Seen) F.p2_aldricLed=true;"],   // re-aimed v5.16.0
  ["the landing narrates again", "text:'Arlo! The whole village came out to watch you!'", "text:'The whole village has come out onto the deck.'"],   // RE-AIMED (v5.14.7)
  ['Rusty runs long again', "{spkr:'Rusty',cls:'',text:'A leader in that hall, and the apes coming down. You did it, lads.'},", "{spkr:'Rusty',cls:'',text:'A leader in that hall at last, and the apes coming down with you. You did it, lads.'},"],
  ['Softbark goes quiet about the brass', "    if(F.p2_hl_rung) return [{spkr:'Softbark',cls:'',text:'Two names at the same mark. I never thought I would see it.'},", "    if(false) return [{spkr:'Softbark',cls:'',text:'Two names at the same mark. I never thought I would see it.'},"],   // re-aimed v5.12.2
  /* v5.10.17 — the Founders' Key */
  ['the door gives without the key', "    if(!F.p2_hl_hollowKey){\n      if(!F.p2_hl_keyTold){", "    if(false){\n      if(!F.p2_hl_keyTold){"],
  ['Inkpaw holds the key himself', "      if(F.p2_hl_keyTold && !F.p2_hl_keyRecord){ F.p2_hl_keyRecord=true;", "      if(F.p2_hl_keyTold && !F.p2_hl_keyRecord){ F.p2_hl_keyRecord=true; F.p2_hl_hollowKey=true;"],
  ['Greybrow hands over before Longsight is keeper', "      if((K==='keeper'||K==='carrying') && !F.p2_hl_halfG && !F.p2_hl_halfGGiven){", "      if(!F.p2_hl_halfG && !F.p2_hl_halfGGiven){"],
  ['Muddyleaf never refuses', "      if((K==='record'||K==='asked') && !F.p2_hl_keyMuddyAsked){ F.p2_hl_keyMuddyAsked=true;", "      if(false){ F.p2_hl_keyMuddyAsked=true;"],
  ['Longsight joins the halves with only one', "      if(K==='joined'||(K==='carrying' && (F.p2_hl_halfG||F.p2_hl_halfGGiven) && (F.p2_hl_halfM||F.p2_hl_halfMGiven))){", "      if(K==='joined'||K==='carrying'){"],
  ['the boys lose the key once the door is open', "        F.p2_hl_hollowKey=true;", "        F.p2_hl_hollowKey=true; setTimeout(()=>{ F.p2_hl_hollowKey=false; },0);"],
  ['the village forgets her name', "      return [{spkr:'Arlo',cls:'finn',text:'Who do Greybrow and Muddyleaf BOTH trust?'}, {spkr:'Oakhide',cls:'',text:'Greybrow AND Muddyleaf? One ape. Longsight. She never asked.'}]; }", "      return [{spkr:'Arlo',cls:'finn',text:'Who do Greybrow and Muddyleaf BOTH trust?'}, {spkr:'Oakhide',cls:'',text:'Greybrow AND Muddyleaf? One ape. Nobody. They trust nobody.'}]; }"],
  ['the Hollow exits into the Council box again', "  const d=addDoor(m,HW.door[0],HW.door[1],'hlground',HLG.hollow[0],HLG.hollow[1]+2); d.exit=true;", "  const d=addDoor(m,HW.door[0],HW.door[1],'hlroom_council',9,13); d.exit=true;"],   // re-aimed v5.13.0
  ['the Hollow leaves the High Line', "name==='hlhollow'||name.indexOf('hlroom_')===0) return 'highline';", "name.indexOf('hlroom_')===0) return 'highline';"],
  ['the notepad shows every key step from the start', "    ].filter(c=>!c.hide);", "    ];"],
  ["the Hollow win narrates again", "{spkr:'Axel',cls:'bram',text:'The grey is going! Look, right up the trunk!'}", "{spkr:'',cls:'',text:'The grey is going.'}"],   // re-aimed v5.15.0
  /* v5.10.17 — the design pass */
  /* RETIRED (v5.13.0): the naming menu is gone - hlNameChoice/hlNameRefused are dead code now. Was: he Law lets a claimant be named', "    {spkr:'Inkpaw',cls... */
  /* RETIRED (v5.13.0): the naming menu is gone - hlNameChoice/hlNameRefused are dead code now. Was: aming a claimant ends the naming', "    {spkr:'Arlo',cls:... */
  /* RETIRED (v5.13.0): the naming menu is gone - hlNameChoice/hlNameRefused are dead code now. Was: ongsight stops being the last choice', "          {t:'Mud... */
  ['Aldric names her again', "        {spkr:'Sir Aldric',cls:'',text:'Do not listen to the loud ones. Watch for the one who never asks.'},", "        {spkr:'Sir Aldric',cls:'',text:'Do not listen to the loud ones. Name Longsight.'},"],
  ['the hall falls silent at the brass', "      {spkr:'Quickthumb',cls:'',text:'I was STOOD here! I saw it! The whole length!'},", "      {spkr:'',cls:'',text:'The spit sails the length of the hall and rings the brass.'},"],
  ['the Stores stops buying flowers', "  if((G.flowers||0)>0) opts.push({t:'Sell flowers ('+G.flowers+', a coin each)', fn:()=>sellFlowers()});", "  if(false) opts.push({t:'Sell flowers ('+G.flowers+', a coin each)', fn:()=>sellFlowers()});"],
  ["flowers sell for nothing", "  G.flowers=(G.flowers||0)-n; if(Array.isArray(G.flowerCols)) G.flowerCols.splice(0,n);\n  G.coins=(G.coins||0)+n;", "  G.flowers=(G.flowers||0)-n; if(Array.isArray(G.flowerCols)) G.flowerCols.splice(0,n);\n  G.coins=(G.coins||0);"],   // re-aimed v5.14.0
  ['the birds lose the fish', "    if((F.p2_hl_slip2||F.p2_hl_slip3) && !F.p2_hl_slipSeen){ F.p2_hl_slipSeen=true; saveGame&&saveGame();", "    if(false){ F.p2_hl_slipSeen=true; saveGame&&saveGame();"],   // re-aimed v5.13.0
  /* v5.11.1 — Old Ben, the flames, the floor, the pan */
  ['the pan goes back to the lift', "  if(t.x<19||t.x>24||t.y<21||t.y>28){ hlGroundFrame.t=0; return; }", "  if(t.x<18||t.x>26||t.y<10||t.y>15){ hlGroundFrame.t=0; return; }"],
  ['the pan stops short at the mouth', "  const g=HLG.gate, gx=(g[0]-5)*TILE+8, gy=26*TILE+8;", "  const g=HLG.gate, gx=((g[0]+g[1])/2)*TILE+8, gy=26*TILE+8;"],
  ['the flames go back to rectangles', "    drawFlame(ctx, bx+1, by-7, 6, 11, t, o.tx*3+o.ty*7); }", "    R(bx-2,by-9,6,6,'#ff8a2a'); }"],
  ['the stakes go back to rectangles', "      drawFlame(g, p.x, p.y-h2-5, 7, 13, T, (p.x*0.07+p.y*0.03));", "      g.fillStyle='#c9541e'; g.fillRect(p.x-3.5,p.y-h2-11,7,6);"],
  ['the forest stops short of the bottom', "  if(tx>=19 && tx<=43 && ty>=29 && ty<=33) return true;", "  if(tx>=19 && tx<=42 && ty>=29 && ty<=30) return true;"],
  ['the north-east goes dark again', "  if(tx>=28 && tx<=43 && ty>=8 && ty<=21) return true;", "  if(false) return true;"],
  ['trees grow in the clearing', "  if(hlgBenClearing(tx,ty) || (Math.abs(tx-BEN.path[0])<=1 && ty>=BEN.path[1] && ty<=BEN.path[2]+2)) return true;", "  if((Math.abs(tx-BEN.path[0])<=1 && ty>=BEN.path[1] && ty<=BEN.path[2]+2)) return true;"],
  ['the hut loses its door', "    const bd=addDoor(m,D[0],D[1],'hlroom_ben',6,9); bd.noDraw=true; }", "    }"],
  ['Old Ben stands up', "  hlApe(m,4,4,'oldben',{facing:'down', seated:true});", "  hlApe(m,4,4,'oldben',{facing:'down'});"],
  ['the parrot sits still', "    if(--P.nextHead<=0){ P.head=(Math.random()<0.5?-1:1); P.headT=20+(Math.random()*50|0); P.nextHead=60+(Math.random()*260|0); }", "    if(false){ P.head=(Math.random()<0.5?-1:1); P.headT=20+(Math.random()*50|0); P.nextHead=60+(Math.random()*260|0); }"],
  ['the rocker never lets him up', "    if(R.t>=R.dur){ const h=R.h; if(h){ h.hidden=false;", "    if(false){ const h=R.h; if(h){ h.hidden=false;"],
  ['the rocker does not rock', "  const ang = rocking ? Math.sin(R.t*0.085)*0.16*Math.min(1,R.t/30) : 0;", "  const ang = 0;"],
  ['Ben forgets to wish them luck', "              {spkr:'Old Ben',cls:'',text:'Good luck up there, the pair of you.'},", "              {spkr:'Old Ben',cls:'',text:'Mind the step on the way out.'},"],
  ['the tree migration forgets the beam', "  if(s.maps && s.maps.hlground && _verLt(s.gv,'5.11.2')){ s.maps.hlground.o=(s.maps.hlground.o||[]).slice(0,11); }", "  if(s.maps && s.maps.hlground && _verLt(s.gv,'5.11.2')){ delete s.maps.hlground; }"],
  /* v5.11.1b — the phone playtest */
  ['the post wants to be faced again', "  return (Math.hypot((h.x+8)-(p.tx*TILE+8), (h.y+8)-(p.ty*TILE+8))<26) ? p : null;", "  return null;"],
  ['the needle runs to the end going up', "    L.cart=1-p; HL_DIAL.v=-L.cart;", "    L.cart=1-p; HL_DIAL.v=-1+2*p;"],
  ['the needle starts at the floor coming down', "    L.cart=hlCartDown(L.t);\n    HL_DIAL.v = -L.cart;                                   // the needle IS the car, all the way down", "    L.cart=Math.min(1, L.t/HLL.DOWN);\n    HL_DIAL.v = -L.cart;"],
  ['the needle forgets where the car rests', "  if(!G.hlLift && G.mapName==='hlground') HL_DIAL.v=(G.flags&&G.flags.p3_liftOpen)?-1:1;", "  "],
  ['the box opens before the camera has looked', "    if(P.look>=1){ P.at=(P.at||0)+1; if(P.at===24 && !P.said){ P.said=true; try{ hlPathSpeak(); }catch(e){ P.back=true; } } } }", "    if(!P.said){ P.said=true; try{ hlPathSpeak(); }catch(e){ P.back=true; } } }"],
  ['the camera stands still under the box', "      if(G.hlPathPoint || G.hlLook){ try{ const c=camTarget(); if(c) Cam.follow(c.x,c.y,G.map,false); }catch(e){} }   // v5.12.1: ...and a page's look", "      "],   // v5.12.1: re-aimed
  /* v5.11.3 */
  ['a standing tree has no button again', "  { const lo=map.objAt(ft.x,ft.y); if(lo&&lo.kind==='tree'&&!lo.gone&&h.kind==='bram'&&h.powT>0) return 'SMASH'; }", "  "],
  ['Arlo gets a SMASH button', "  { const lo=map.objAt(ft.x,ft.y); if(lo&&lo.kind==='tree'&&!lo.gone&&h.kind==='bram'&&h.powT>0) return 'SMASH'; }", "  { const lo=map.objAt(ft.x,ft.y); if(lo&&lo.kind==='tree'&&!lo.gone&&h.powT>0) return 'SMASH'; }"],
  ['the mats come back on the plain boards', "  if(!plain && (vx*7+vy*13+3)%11===0){", "  if((vx*7+vy*13+3)%11===0){"],
  ['the rug shrinks', "const BEN_RUG=[2,3,8,7];", "const BEN_RUG=[3,4,7,6];"],   // re-aimed v5.12.1c
  ['the rug loses its border', "  if(vy===BEN_RUG[1]) g.fillRect(sx,sy,TILE,3);", "  "],
  ['the parrot goes back in the north-west', "  m.obj('hlparrot',11,2,{id:'benparrot',", "  m.obj('hlparrot',1,2,{id:'benparrot',"],
  ['the kitchen goes back east', "  m.obj('worktop',2,2,{}); m.obj('stove',3,2,{}); m.obj('worktop',4,2,{}); m.obj('worktop',5,2,{});", "  m.obj('worktop',7,2,{}); m.obj('stove',9,2,{}); m.obj('worktop',8,2,{}); m.obj('worktop',10,2,{});"],
  ['Ben sits in the middle again', "  hlApe(m,4,4,'oldben',{facing:'down', seated:true});", "  hlApe(m,6,4,'oldben',{facing:'down', seated:true});"],
  ['the parrot speaks in the box', "    try{ hlParrotSay(o,'Hello, boys!'); }catch(e){}                              // v5.11.3: the parrot answers in his bubble, not in the box\n    openDialog([{spkr:nm,cls:h.kind,text:'A parrot! Green and red and yellow. He is looking at me.'}]); return; }", "    openDialog([{spkr:nm,cls:h.kind,text:'A parrot! Green and red and yellow. He is looking at me.'},{spkr:'Parrot',cls:'',text:'Hello, boys!'}]); return; }"],
  ['the bubble never shows', "  if(o.say && o.sayT>0){", "  if(false){"],
  ['the bubble never goes', "    if(P.sayT>0){ P.sayT--; if(P.sayT===0) P.say=null; }", "    "],
  ['the squawk is a pop again', "      hlParrotSay(P,w); }", "      P.say=w; P.sayT=110; try{ fxPop(P.tx*TILE+8, P.ty*TILE-20, w, '#e8c22a'); }catch(e){} }"],
  ["Ben's room keeps stale saves", "  if(s.maps && s.maps.hlroom_ben && _verLt(s.gv,'5.11.3')){ delete s.maps.hlroom_ben; }", "  "],
  /* v5.11.2b */
  ['the sticky joke comes back', "  honeypaw:'Hello, I\\u2019m Honeypaw. This is the Sky Kitchen.',", "  honeypaw:'Hello, I\\u2019m Honeypaw. This is the Sky Kitchen \\u2014 sit anywhere that is not sticky.',"],
  ['she names the kitchen twice again', "        out.push({spkr:'Honeypaw',cls:'',text:'I cook for this village, and I hold the spitting title.'},", "        out.push({spkr:'Honeypaw',cls:'',text:'Sky Kitchen. Mind the pans, they are hot the whole day.'},{spkr:'Honeypaw',cls:'',text:'I cook for this village, and I hold the spitting title.'},"],
  ['her brush-off comes back', "                 {spkr:nm,cls:h.kind,text:'We hear you might be able to help us.'}); }", "                 {spkr:nm,cls:h.kind,text:'We hear you might be able to help us.'},{spkr:'Honeypaw',cls:'',text:'Not for those who know.'}); }"],
  ['Downfeather names the hen again', "  downfeather:'Well hello dears. I\\u2019m Downfeather - I mind all the little ones for the village.',", "  downfeather:'Downfeather. Nestwarden. Keeper of the hen.',"],   // re-aimed v5.12.4a
  ['the hug line comes back', "              {spkr:'Downfeather',cls:'',text:'Play with the little ones. Kick the ball. Knock the blocks down.'},", "              {spkr:'Downfeather',cls:'',text:'Play with the little ones. Kick the ball. Knock the blocks down.'},{spkr:'Downfeather',cls:'',text:'\\u2026Oh, you poor loves. Come here, both of you.'},"],   // re-aimed v5.12.3 #9
  ['the beds are not offered', "              {spkr:'Downfeather',cls:'',text:'Here\\u2019s my offer. This room is yours. Nap in any bed whenever you need.'},\n", ""],   // re-aimed v5.12.4a   // re-aimed v5.12.3 #9
  ['Arlo says Fair again', "              {spkr:'Arlo',cls:'finn',text:'So kind, thank you!'}]; }", "              {spkr:'Arlo',cls:'finn',text:'Fair!'}]; }"],
  ['the ring goes back to the lift post', "  if(G._hlGreetSpot && !G.flags.hasHighMap) return G._hlGreetSpot;\n  return hlBoardsApe('inkpaw') || hlClerkHome();      // v5.11.2b: home IS the roster ape by the door", "  return hlGreetPost();"],   // re-aimed v5.12.5a
  ['the I-write-down page comes back', "      {spkr:'Inkpaw',cls:'',text:'That is Greybrow. That is Muddyleaf. Both want the chair.', gest:'point'},   // v5.11.2b", "      {spkr:'Inkpaw',cls:'',text:'Inkpaw, Clerk. I write down whatever we decide.', gest:'hands'},{spkr:'Inkpaw',cls:'',text:'That is Greybrow. That is Muddyleaf. Both want the chair.', gest:'point'},   // v5.11.2b"],
  ['no leader no vote loses its sadly', "text:'Sadly no leader, no vote. Come", "text:'No leader, no vote. Come"],
  ['the Ape Trials page comes back', "              {spkr:'Inkpaw',cls:'',text:'Maybe he has them. Visit Toot and tell us what you find out!', gest:'point'}];", "              {spkr:'Inkpaw',cls:'',text:'Maybe he has them. Visit Toot and tell us what you find out!', gest:'point'},{spkr:'Inkpaw',cls:'',text:'About the Ape Trials, lads. I will be waiting.', gest:'hands'}];"],   // re-aimed v5.12.3 #1
  ['Arlo always asks at the doors', "      const ln=(lk==='bram')?'Axel':'Arlo';", "      const ln='Arlo'; lk='finn';"],
  ['the boards are back to full pace', "const LX_SP=()=> LX_wideMode?2.7:1.85;", "const LX_SP=()=> LX_wideMode?3.0:2.05;"],
  ["the follower hangs back again", "LX_FOLLOW_GAP=42", "LX_FOLLOW_GAP=88"],
  ["the follower cannot catch up", "const sp=Math.min(LX_SP()*1.18, d);", "const sp=Math.min(LX_SP()*0.8, d);"],   // RE-AIMED (v5.14.7)
  ['the book hides in the title overlay again', "  const host=document.body;\n  const wrap=document.createElement('div'); wrap.id='lawBook';", "  const host=document.getElementById('overlay') || document.body;\n  const wrap=document.createElement('div'); wrap.id='lawBook';"],
  ['the book sits under the menu', "wrap.style.cssText='position:fixed;inset:0;z-index:30;display:none;", "wrap.style.cssText='position:absolute;inset:0;z-index:16;display:none;"],
  ['the book is sized by width alone again', "cv.style.cssText='width:min(96vw,900px,calc(92vh * '+ratio+'));max-width:96vw;max-height:92vh;height:auto;", "cv.style.cssText='width:min(96vw,900px);height:auto;"],
  ['a closed book keeps his pace', "  LB_auto=false;                                      // v5.11.2b", "  "],
  /* v5.11.2b - the stamping-in */
  ['Inkpaw never asks for the book', "  if(Math.hypot((h.x+8)-q.x, (h.y+16)-q.y) > 3*TILE) return;\n  F.p2_hl_inkAsked=true;", "  return;\n  F.p2_hl_inkAsked=true;"],
  ['Inkpaw asks from across the boards', "  if(Math.hypot((h.x+8)-q.x, (h.y+16)-q.y) > 3*TILE) return;", "  if(Math.hypot((h.x+8)-q.x, (h.y+16)-q.y) > 30*TILE) return;"],
  ['Inkpaw asks every time', "  F.p2_hl_inkAsked=true; try{ saveGame&&saveGame(); }catch(e){}", "  try{ saveGame&&saveGame(); }catch(e){}"],
  ['the ask is not ringed', "  G._hlNudge=true;\n  openDialog([{spkr:'Inkpaw',cls:'',text:'Do you have it!? Let me see please!', gest:'hands'}],", "  openDialog([{spkr:'Inkpaw',cls:'',text:'Do you have it!? Let me see please!', gest:'hands'}],"],
  ['the button says GIVE again', "    if(npc && (!hd || lxNpcHere.d < lxDoorDist(hd))) return 'TALK';", "    if(npc && npc.kit==='inkpaw' && G.flags && G.flags.p2_hl_lawRead && !G.flags.p2_hl_registered) return 'GIVE';\n    if(npc && (!hd || lxNpcHere.d < lxDoorDist(hd))) return 'TALK';"],   // re-aimed v5.12.4 #16
  ['a TALK with the book stamps them anyway', "    if(F.p2_hl_lawRead && F.p2_hl_lawBook && !G._hlLawGive)", "    if(false)"],   // re-aimed v5.12.4 #16
  ['the Inkpaw talk is not ringed', "G._hlNudge='inkpaw'; openDialog(p, ()=>{ G._hlNudge=false; }); return true; } }   // v5.10.9 (#1); v5.11.2b", "openDialog(p); return true; } }   // v5.10.9 (#1); v5.11.2b"],   // re-aimed v5.12.5a
  ['Oakhide keeps quiet at the stamping', "              {spkr:'Oakhide',cls:'',text:'Good luck, boys.'},\n              {spkr:'Ironback',cls:'',text:'Good luck.'}]; }", "              {spkr:'Ironback',cls:'',text:'Good luck.'}]; }"],
  ['the guards are not ringed on their pages', "    if(pg && (pg.spkr==='Oakhide'||pg.spkr==='Ironback')){ const q=hlBoardsApe(pg.spkr==='Oakhide'?'oakhide':'ironback'); if(q) return {x:q.x, y:q.y, k:q.k}; }", "    "],   // v5.12.0: re-aimed at hlNudgeTarget
  ['Ironback rings as Oakhide', "if(kit==='ironback' && a.kit==='guard' && a.x>cd.x) return {x:a.x-8, y:a.y, k:HL_GUARD_SCALE};", "if(kit==='ironback' && a.kit==='guard' && a.x<cd.x) return {x:a.x-8, y:a.y, k:HL_GUARD_SCALE};"],
  ["two Inkpaws on the boards", "if(a.kit==='inkpaw' && (G._hlGreetOut || !G.flags.hasHighMap || G._hlInkWalk || hlInkAway())) continue;", ""],   // re-aimed v5.15.0
  ["Strongknot tells instead of asking", "        out.push({spkr:'Strongknot',cls:'',text:'Did you see the old service road near the lift on the ground floor?'},", "        out.push({spkr:'Strongknot',cls:'',text:'West of the lift there is an old service road.'},"],   // re-aimed v5.14.0
  ['Axel always saw the road', "{spkr:'Axel',cls:'bram',text: F.p2_hl_haulRoadSeen ? 'I did!' : 'No, but we will look!'},", "{spkr:'Axel',cls:'bram',text:'I did!'},"],
  ["Axel doubts his amulet", "                 {spkr:'Axel',cls:'bram',text:'I have the strength with my amulet. Easy!'},\n                 {spkr:'Strongknot',cls:'',text:'Take the zip", "                 {spkr:'Strongknot',cls:'',text:'Take the zip"],   // re-aimed v5.14.0
  ["the rope line goes back", "text:'I\\u2019ll focus on the rope - you boys sort '+need+'!'});", "text:'The rope is mine. Bring me the rest.'});"],   // re-aimed v5.16.0
  ['Strongknot lays out Strength to unstamped boys', "    {spkr:'Strongknot',cls:'',text:'If you become officially stamped Challengers then maybe we have hope.'}]);", "    {spkr:'Strongknot',cls:'',text:'\\u2026Wait. I have an idea! Mending the big lift IS the Strength trial!'}]);"],   // re-aimed 1 Nov
  ['unstamped boys get the work on a second visit', "    if(!F.p2_hl_registered)\n      return [{spkr:'Strongknot',cls:'',text:'If only you were stamped Challengers. That would be something.'},", "    if(false)\n      return [{spkr:'Strongknot',cls:'',text:'If only you were stamped Challengers. That would be something.'},"],
  ['Muddystep gives his speech every visit', "    if(!F.p2_hl_msTold){\n      F.p2_hl_msTold=true; saveGame&&saveGame();", "    if(!F.p2_hl_msTold){\n      saveGame&&saveGame();"],   // re-aimed v5.12.3 #9
  ['Darkfeather pitches every visit', "    F.p2_hl_dkMet=true; saveGame&&saveGame();\n    return [{spkr:'Darkfeather',cls:'',text:'My birds fly anywhere in the forest.'},", "    saveGame&&saveGame();\n    return [{spkr:'Darkfeather',cls:'',text:'My birds fly anywhere in the forest.'},"],
  ['Greybrow reacts to the Law early again', "    if(F.p2_hl_registered) return [{spkr:'Greybrow',cls:'',text:'Never asked for it? Everyone asks for it!'},", "    if(F.p2_hl_lawRead) return [{spkr:'Greybrow',cls:'',text:'Never asked for it? Everyone asks for it!'},"],
  ['Muddyleaf reacts to the Law early again', "    if(F.p2_hl_registered) return [{spkr:'Muddyleaf',cls:'',text:'Never asked? Nobody who never asked would be any good!'},", "    if(F.p2_hl_lawRead) return [{spkr:'Muddyleaf',cls:'',text:'Never asked? Nobody who never asked would be any good!'},"],
  /* v5.11.3 */
  ['the banana freezes during the ride', "  L.t++;\n  hlBananaSpin();", "  L.t++;"],
  ['the boys vanish as the leaves begin to close', "  if(L.ph==='closing') return (L.doors==null) ? false : L.doors < 0.5;", "  if(L.ph==='closing') return true;"],   // re-aimed v5.12.4 #5
  ['the boys stay hidden all the way up', "  if(L.ph==='rising'){ const cg=hlLiftCage(); return cg.y+cg.h > archTop; }", "  if(L.ph==='rising'){ return true; }"],
  ['the boys show behind the door coming down', "  if(L.ph==='descending'){ const cg=hlLiftCage(); return cg.y+cg.h > archTop; }", "  if(L.ph==='descending'){ return false; }"],
  ['the boys show before the doors are half open', "  if(L.ph==='opening' && L.mode==='down') return (L.doors||0) < 0.5;", "  if(L.ph==='opening' && L.mode==='down') return false;"],
  ['drawHero2 ignores the doors', "  if(G.mapName==='hlground' && G.hlLift && hlBoysBehindDoors()) return;   // v5.11.3: behind the shut lift doors", "  "],
  /* v5.11.3b */
  ['the dome washes out the shut doors again', "  if((hlBoysInCar() || hlBoysInDoorway()) && !hlBoysBehindDoors()) drawHlCartGlass();", "  if(hlBoysInCar() || hlBoysInDoorway()) drawHlCartGlass();"],
  ["the hearts float over the shut doors", "if(h.arrHide || G.hlPlay || _behindDoors ||", "if(h.arrHide || G.hlPlay ||"],   // RE-AIMED (v5.14.7)
  ['the camera ignores the lift', "      const S=HLG.shaft; Cam.follow(S.x, S.y+34-28, G.map, false);\n    } else if(G.state==='dialog'){", "    } else if(G.state==='dialog'){"],
  ['the forest floor goes dead again', "  try{ hlgDrawFauna(ctx, G.time||0); }catch(e){}", "  "],   // v5.10.17
  ['the nappy swells back to a white blob', "const cx=fx+8, by=fy+16, hipY=by-Z*5.2, hw=Z*4.8;", "const cx=fx+8, by=fy+16, hipY=by-Z*7.2, hw=Z*7.0;"],   // v5.10.17
  ['the book forgets the rule about the chair', "'Never one who asked for the chair.'", "'And so the village was content.'"],   // v5.10.17  /* ===== v5.12.0 (Christopher's twelve) ===== */
  ['Inkpaw stands inside the ring again', "{ x:cd.x-52, y:cd.y+42, dir:'right', kit:'inkpaw' }", "{ x:cd.x-52, y:cd.y+26, dir:'right', kit:'inkpaw' }"],
  ['the ring is an overlay over everybody again', "{ const nt=hlNudgeTarget&&hlNudgeTarget(); if(nt) items.push({y:nt.y+16-0.01, f:()=>hlTalkRingLX(nt.x, nt.y, nt.k)}); }", "  "],
  ['the ring sorts OVER the ape who wears it', "items.push({y:nt.y+16-0.01, f:()=>hlTalkRingLX(nt.x, nt.y, nt.k)});", "items.push({y:nt.y+16+0.01, f:()=>hlTalkRingLX(nt.x, nt.y, nt.k)});"],
  ['the ring sorts to the very end', "items.push({y:nt.y+16-0.01, f:()=>hlTalkRingLX(nt.x, nt.y, nt.k)});", "items.push({y:1e9, f:()=>hlTalkRingLX(nt.x, nt.y, nt.k)});"],
  ['the hatch is open floor', "for(const xx of HL_HOIST_WAY.hatchTiles) m.obj('blocker',xx,HL_HOIST_WAY.hatchRow,{interact:'hlWinch', hatch:true});", "  "],
  ['the roof opening shrinks back to a slot', "roof:{x:156, y:2, w:58, h:2*16-4}", "roof:{x:166, y:2, w:20, h:14}"],
  ['no rope runs down the hatch', "g.fillRect(fx-1, drumY+drumH-1, 2, HL_HOIST_WAY.hatch.y+HL_HOIST_WAY.hatch.h/2-drumY-drumH+1);", "  "],
  ['the frame tiles behind the hatch keep an unreachable LOOK', "(xx>=HL_HOIST_WAY.hatchTiles[0] && xx<=HL_HOIST_WAY.hatchTiles[2]) ? {} : {interact:'hlWinch'}", "{interact:'hlWinch'}"],
  ['the zip line costs again', "  cost:0,   // v5.12.3 (Christopher #6)", "  cost:2,   // v5.12.3 (Christopher #6)"],   // re-aimed v5.12.3 #6
  ['the ride takes coins at no cost', "  if(HL_ZIP.cost){ G.coins-=HL_ZIP.cost; try{ updateStats&&updateStats(); Sound.coin&&Sound.coin(); }catch(e){} }", "  if(true){ G.coins-=2; try{ updateStats&&updateStats(); Sound.coin&&Sound.coin(); }catch(e){} }"],   // re-aimed v5.12.3 #6
  ['the landing post is not built', "    m.obj('hlzippost',Zp[0],Zp[1],{id:'hlzippost', solid:true, interact:'lookZip', baseY:(Zp[1]+1)*TILE}); }", "    }"],
  ['trees grow across the landing', "  if(hlgZipClear(tx,ty)) return true;   // v5.12.0 (Christopher #3): the zip line's landing clearing and its track", "  if(false) return true;   // v5.12.0 (Christopher #3): the zip line's landing clearing and its track"],
  ['the forest is not re-counted for older saves', "  if(s.maps && s.maps.hlground && _verLt(s.gv,'5.12.0')){ s.maps.hlground.o=(s.maps.hlground.o||[]).slice(0,11); }", "  "],
  ['the follower never takes the handle', "if(h===fol && (R[lead.kind].ph==='slide'||R[lead.kind].ph==='away') && R[lead.kind].t>HL_ZIP.T.gap){", "if(false){"],
  ['the A-frame can be walked through', "    if(LX_onZipPost(x,y,LX_pad)) return null;                           // v5.12.0: and so is the zip line's A-frame", "  "],
  ['the button never says ZIP', "  if(n.t==='zip') return 'ZIP';                                        // v5.12.0 (Christopher #3)", "  "],
  ['a boy on the cable is drawn twice', "  if(G.mapName==='hlground' && G.hlZip && G.hlZip.r[h.kind] && G.hlZip.r[h.kind].ph==='gnd') return;   // v5.12.0: on the zip line - hlZipDrawGround paints him hanging, over the trees", "  "],
  ["the riding lead stays in the boards sort", "if(!hlZipHidesLX(LX_lead) && !hlAscentHides(LX_lead))", "if(!hlAscentHides(LX_lead))"],   // RE-AIMED (v5.14.7)
  ['the camera stays on the deck', "    try{ LX_Cam.x+=((camOn.x+8)-LX_Cam.x)*0.14; LX_Cam.y+=((camOn.y+8)-LX_Cam.y)*0.14; }catch(e){}", "  "],
  ['both boys land on the one tile', "const pad=r.isF?HL_ZIP.padF:HL_ZIP.pad;", "const pad=HL_ZIP.pad;"],
  ['the cable is not drawn on the floor', "  try{ hlZipDrawGround(); }catch(e){}                        // v5.12.0 (Christopher #3): the zip line's cable, and the riders coming down it", "  "],
  ['the rider is not painted hanging on the floor', "    if(r.ph==='gnd'){ const c=hlZipGndCable(r.s); drawHeroHang(h.x, h.y, 'right', h.pal, c); drawHlZipTrolley(c.x, c.y); }", "    if(r.ph==='gnd'){ const c=hlZipGndCable(r.s); drawHlZipTrolley(c.x, c.y); }"],
  ['the lookout gets its ladder back', "  if(G && G.map && G.map.name==='hlroom_h1'){\n    /* v5.12.1", "  if(false){\n    /* v5.12.1"],   // v5.12.1: re-aimed (the opening's shape changed)
  ['the why-not is a second conversation again', "      F.p2_hl_whyNot=true; saveGame&&saveGame();\n      const A=!!F.p2_hl_arrived;", "      saveGame&&saveGame();\n      const A=!!F.p2_hl_arrived;"],
  ['Challengers do not say so to Longsight', "        if(F.p2_hl_registered)    first.push({spkr:'Arlo',cls:'finn',text:'We read the Laws of the Apes. Inkpaw stamped us Challengers.'});", "        if(false)    first.push({spkr:'Arlo',cls:'finn',text:'We read the Laws of the Apes. Inkpaw stamped us Challengers.'});"],
  ['Longsight runs to fifteen pages', "        first.push({spkr:'Longsight',cls:'',text:'I wish they would. But that lot cannot decide what to have for breakfast.'});", "        first.push({spkr:'Longsight',cls:'',text:'I wish they would.'},{spkr:'Longsight',cls:'',text:'But that lot cannot decide what to have for breakfast.'});"],
  ['she never asks about the Council they saw', "              A ? {spkr:'Axel',cls:'bram',text:'Everything. The whole forest. And your Council, shouting.'}\n                : {spkr:'Axel',cls:'bram',text:'Everything. The whole forest.'},", "              {spkr:'Axel',cls:'bram',text:'Everything. The whole forest.'},"],
  ['the letter is quick again', "const TP_FLY={fold:25, fly:30, out:30, unfold:25};", "const TP_FLY={fold:22, fly:26, out:26, unfold:22};"],
  ['no swoosh on the way out', "if(W.t>=TP_FLY.fold){ W.phase='fly'; W.t=0; try{ Sound.swoosh&&Sound.swoosh('low'); }catch(e){} }", "if(W.t>=TP_FLY.fold){ W.phase='fly'; W.t=0; }"],   // re-aimed v5.12.3 #2
  ['the spell-jingle is back on the fold', "  sparkleAt(mid.x, mid.y);                                        // v5.12.0 (Christopher #7): no jingle - the swoosh comes with the flight", "  sparkleAt(mid.x, mid.y); try{ magicJingle&&magicJingle(); }catch(e){}"],
  ['the swoosh is a plain blip', "      src.connect(bp).connect(g).connect(this.master||c.destination); src.start(t); src.stop(t+dur+.02);\n      if(end==='low')", "      if(end==='low')"],   // re-aimed v5.12.3 #2
  ['the boys say their Council again', "text:'We watched the Ape Council. They only shout at each other.'", "text:'We watched their Council. They only shout at each other.'"],
  ['Aldric says Bough and Crown again', "                  {spkr:'Sir Aldric',cls:'',text:'Find it. Read every word before you climb again.'}],", "                  {spkr:'Sir Aldric',cls:'',text:'Bough and Crown. Old, and dusty, and still the law up there.'},\n                  {spkr:'Sir Aldric',cls:'',text:'Find it. Read every word before you climb again.'}],"],
  ['the ambush trees are open again', "  return k>=AMB_OPEN[0] && k<=AMB_OPEN[1]; }", "  return true; }"],
  ['the ambush wall only knows one way round', "const A=G.ambush, vert=A?ambVertical(A.dir):false, k=vert?tx:ty;", "const A=G.ambush, vert=false, k=vert?tx:ty;"],
  ['a road kill hits instead of puffing', "function ambKill(g,x,y){ g.dead=true; Sound.puff&&Sound.puff();", "function ambKill(g,x,y){ g.dead=true; Sound.hit&&Sound.hit();"],
  ['the fend hits instead of clanging', "g.slowT=big?18:8; g.hurt=8; Sound.clang&&Sound.clang();", "g.slowT=big?18:8; g.hurt=8; Sound.hit&&Sound.hit();"],
  ['no smoke on a road kill', "  ambSmoke(x,y); }\nfunction ambSmoke(x,y){", "  }\nfunction ambSmoke(x,y){"],
  ['a map kill smashes instead of puffing', "if(e.hp<=0){ e.dead=true; e.solid=false; Sound.puff&&Sound.puff();", "if(e.hp<=0){ e.dead=true; e.solid=false; Sound.smash();"],
  ['the puff loses its thump', "    this.blip(110,.22,'sine',.22,40);\n    this.noise(0.26,'lowpass',900,120,0.30,0.7);", "    this.noise(0.26,'lowpass',900,120,0.30,0.7);"],
  ["Toot's door is narrow again", "R(cx-6,base-9,12,9,'#3a2016'); R(cx-6,base-9,12,1,'#5a3a24'); R(cx+3,base-5,1,2,'#e8c24a');", "R(cx-3,base-9,6,9,'#3a2016'); R(cx-3,base-9,6,1,'#5a3a24'); R(cx+1,base-5,1,2,'#e8c24a');"],
  ["Toot's reading chimes again", "  if(LB_auto){ LB_musicWas=null; try{ LB_musicWas=Music.cur||currentMusicName(); Music.play&&Music.play('highline'); }catch(e){} }\n  else LB_sound('open');", "  LB_sound('open');"],
  ["the shop's music never comes back after the reading", "  if(wasAuto){ try{ Music.play&&Music.play(LB_musicWas||currentMusicName()); }catch(e){} LB_musicWas=null; }", "  if(wasAuto){ LB_musicWas=null; }"],  /* ===== v5.12.1 (Christopher's six) ===== */
  ['the riders ride below the car again', "  const cr=hlCartRect();\n  return { x:cr.cx, y:cr.bottom-26, w:40, h:26 };", "  const S=HLG.shaft, base=S.y+34, top=-40; const L=G.hlLift; const c=L?L.cart:0;\n  return { x:S.x, y:top+(base-30-top)*c, w:40, h:34 };"],
  ['the car vanishes behind the doors until it has cleared the arch', "  else if(hlBoysInCar() && hlBoysBehindDoors() && G.hlLift && G.hlLift.ph!=='closing'){", "  else if(false){"],
  ['the clipped car shows while the doors close too', "  else if(hlBoysInCar() && hlBoysBehindDoors() && G.hlLift && G.hlLift.ph!=='closing'){", "  else if(hlBoysInCar() && hlBoysBehindDoors() && G.hlLift){"],
  ['the dial is under the car again', "  { const S=HLG.shaft, R=HLS.R, base=S.y+34, spring=base-HLS.SPRING; hlDial(S.x, spring-R-11, 11); }   // v5.12.1 (#1): the dial on the shaft's face, in front of the car", "  "],
  ['the log-end rings are back', "    /* v5.12.1 (Christopher #2): the log-end rings are gone - round the room they read as brown\n       spots on the walls rather than as timber. Plain stacked logs. */ }", "    if((vx*7+vy*5+i)%9===0){ g.fillStyle='#c9a46a'; g.beginPath(); g.ellipse(sx+4,y+2.5,2.6,2.1,0,0,7); g.fill(); } }"],
  ['the rug is green again', "  g.fillStyle='#b9a98c'; g.fillRect(sx,sy,TILE,TILE);                           // the field - v5.12.1c (Christopher): a dusty beige (was dark brown, was green)", "  g.fillStyle='#2f6b45'; g.fillRect(sx,sy,TILE,TILE);"],
  ['the stool goes back to the south', "  m.obj('hlstool',4,5,{id:'benstool', solid:true});", "  m.obj('hlstool',4,7,{id:'benstool', solid:true});"],
  ['the rocker goes back east', "  m.obj('hlrocker',5,6,{id:'benrocker', solid:true, interact:'hlRock', facing:'left', baseY:7*TILE});", "  m.obj('hlrocker',8,6,{id:'benrocker', solid:true, interact:'hlRock', facing:'left', baseY:7*TILE});"],   // re-aimed v5.12.3 #7
  ['the bed has no body', "    for(let y=B[1];y<B[1]+2;y++) for(let x=B[0];x<B[0]+3;x++) if(!(x===B[0]&&y===B[1])) m.obj('blocker',x,y,{});\n", "\n"],   // re-aimed v5.12.1c
  ['the quilt is one colour', "g.fillStyle=cols[(r*4+c)%cols.length];", "g.fillStyle=cols[0];"],   // re-aimed v5.12.1c
  ["Ben's room is kept from older saves", "  if(s.maps && s.maps.hlroom_ben && _verLt(s.gv,'5.12.1')){ delete s.maps.hlroom_ben; }   // v5.12.1 (Christopher #2): re-laid again (stool, rocker, the bed) - same answer", "  "],
  ["Warmroost's old opening is back", "{spkr:'Warmroost',cls:'',text:'It\\u2019s the only, and best, spitting contest around!'},", "{spkr:'Warmroost',cls:'',text:'Spitting hall! Best sport there is.'},"],
  ['the spittoon page has no look', "{spkr:'Warmroost',cls:'',text:'Spit into that brass spittoon over there..', look:'hlspittoon'},", "{spkr:'Warmroost',cls:'',text:'Spit into that brass spittoon over there..'},"],
  ['a look never starts', "        if(o) G.hlLook={ x:o.tx*TILE+8, y:o.ty*TILE+8, look:0, hold:0, back:false }; }", "        }"],
  ['the look never comes home', "    if(P.look>=1){ P.hold++; if(P.hold>=40) P.back=true; } }", "    if(P.look>=1){ P.hold++; } }"],
  ['a tap mid-look is ignored', "if(typeof G!=='undefined' && G && G.hlLook && !G.hlLook.back){ G.hlLook.back=true; }", ""],
  ['the dialog branch ignores the look', "      if(G.hlPathPoint || G.hlLook){ try{ const c=camTarget(); if(c) Cam.follow(c.x,c.y,G.map,false); }catch(e){} }   // v5.12.1: ...and a page's look", "      if(G.hlPathPoint){ try{ const c=camTarget(); if(c) Cam.follow(c.x,c.y,G.map,false); }catch(e){} }"],
  ['the Spit Hall door goes back west', "    const d=addDoor(m,4,10,'highline',(h.x/TILE)|0, ((foot0/TILE)|0)+1); d.exit=true; d.wide=true; d.full=true;   // v5.9.14 (Christopher #7)\n    { const d2=addDoor(m,5,10,", "    const d=addDoor(m,3,10,'highline',(h.x/TILE)|0, ((foot0/TILE)|0)+1); d.exit=true; d.wide=true; d.full=true;   // v5.9.14 (Christopher #7)\n    { const d2=addDoor(m,4,10,"],
  ['the Spit Hall door is one tile wide again', "d.exit=true; d.wide=true; d.full=true;   // v5.9.14 (Christopher #7)", "d.exit=true; d.wide=true;   // v5.9.14 (Christopher #7)"],
  ['the wide opening is painted one tile wide again', "    drawHlExitFrame(sx,sy, hlExitTop(G&&G.mapName,sy));", "    g.fillStyle='#000000'; g.fillRect(sx+TILE/2, sy, TILE, TILE);"],   // re-aimed v5.14.1
  ['the west regular stays by himself', "    hlApe(m,13,9,'hlfan4',{facing:'up',   seed:13, mug:'right'});", "    hlApe(m,7,9,'hlfan4',{facing:'up',   seed:13, mug:'right'});"],
  ['no mugs', "  if(o && o.mug){\n    /* v5.12.1 (Christopher #4)", "  if(false){\n    /* v5.12.1 (Christopher #4)"],
  ['the mugs never clink', "      for(const o of map.objects) if(o.mug) o.clinkT=30;", "      "],
  ['the clink is a minute apart', "const HL_CLINK_EVERY=420;", "const HL_CLINK_EVERY=3600;"],
  ['the mug does not lift mid-clink', "    const k=(o.clinkT>0)?Math.sin((o.clinkT/30)*Math.PI):0, s=(o.mug==='right')?1:-1;", "    const k=0, s=(o.mug==='right')?1:-1;"],
  ["the Spit Hall's old positions come back from saves", "  if(s.maps && s.maps.hlroom_h2 && _verLt(s.gv,'5.12.1')){\n    for(const o of (s.maps.hlroom_h2.o||[])){ if(!o) continue; delete o.tx; delete o.ty; delete o.px; delete o.py; delete o.baseY; delete o._homeX; delete o._homeY; } }", "  "],
  ["the lookout's opening is tall again", "    drawHlExitFrame(1*TILE,14*TILE, 15*TILE-HL_EXIT_H);", "    drawHlExitFrame(1*TILE,14*TILE);"],   // re-aimed v5.14.1
  ['the rope bench is not built', "      m.obj('hlropebench',B.rope.x,B.rope.y0,{id:'hlropebench', solid:true, baseY:(B.rope.y1+1)*TILE});", "      "],
  ['the drawing bench is not built', "      m.obj('hldrawbench',B.draw.x0,B.draw.y,{id:'hldrawbench', solid:true, baseY:(B.draw.y+1)*TILE});", "      "],
  ["the drawing stool cannot be used", "{id:'hldrawstool', solid:true, interact:'hlDraw'});", "{id:'hldrawstool', solid:true, interact:''});"],   // RE-AIMED (v5.14.6)
  ['the button never says DRAW', "    if(o.interact==='hlDraw') return 'DRAW';                 // v5.12.1 (Christopher #6): the drawing bench's stool", "  "],
  ['no pencil in his hand', "  const D=G.hlDraw; if(!D || D.h!==h || D.ph!=='reach') return;", "  return;"],
  ['the pad opens at once', "  if(D.ph==='reach' && D.t>=44){ D.ph='fade'; fadeTo(()=>{ DP_show(); }); }", "  if(D.ph==='reach' && D.t>=1){ D.ph='fade'; fadeTo(()=>{ DP_show(); }); }"],
  ['the pencil pick does nothing', '  DP_tool=Math.max(0, Math.min(DP_TIN, i|0)); if(DP_tool<DP_NPEN) DP_lastPen=DP_tool; DP_stamp=null;', '  DP_stamp=null;'],   // re-aimed v5.12.1b   // v5.12.1: re-aimed at the finished pad
  ['a stroke is not counted', "  DP_drawing=true; DP_cur={t:'s', c:DP_tool, pts:[[Math.round(p.x),Math.round(p.y),5]]}; DP_ops.push(DP_cur);", "  DP_drawing=true; DP_cur={t:'s', c:DP_tool, pts:[[Math.round(p.x),Math.round(p.y),5]]};"],   // v5.12.1: re-aimed at the finished pad
  ['the tick keeps nothing', "    F.p2_drawings.push(rec);", "    "],
  ['the pack keeps every drawing', '    while(F.p2_drawings.length>DP_MAX){ const old=F.p2_drawings.shift(); delete DP_thumbCache[old.id]; }   // the sketchbook keeps the last fifty', '    '],   // v5.12.1: re-aimed at the finished pad
  ['a blank sheet is kept', '  if(!wasViewing && DP_ops.length>0){', '  if(!wasViewing){'],   // v5.12.1: re-aimed at the finished pad
  ['drawings are not in the pack', "  if((F.p2_drawings||[]).length){ const nb=DP_bookList().length; list.push({id:'sketchbook',", "  if(false){ const nb=DP_bookList().length; list.push({id:'sketchbook',"],   // re-aimed v5.12.3 #4
  ['USE on a drawing does nothing', "  if(a==='use' && id==='sketchbook'){ closePack(); DP_bookOpen(); return; }                           // v5.12.1 (Christopher #6): the sketchbook, latest page first", '  '],   // v5.12.1: re-aimed at the finished pad
  ['the game takes the button under the pad', "  if(DP_open) return;                                     // v5.12.1 (Christopher #6): the drawing pad owns the screen while it is up", "  "],
  ['the pencils are not on the bench', "  for(let i=0;i<DP_NPEN;i++){ g.fillStyle=DP_COLS[i][1]; g.fillRect(px+i*1.5-1.5, py-6+((i%2)?1:0), 1.3, 8); }", "  "],   // re-aimed v5.12.1b  /* v5.12.1 - the finished pad: smoothing, grain, width, rubber, tin, stamps, undo, the sketchbook, pin up */
  ['strokes are straight lines again', "if(c) g.quadraticCurveTo(c[0],c[1],b[0],b[1]); else g.lineTo(b[0],b[1]); g.stroke();\n    if(grain){", "g.lineTo(b[0],b[1]); g.stroke();\n    if(grain){"],
  ['the pencil has no grain', "    if(grain){ g.save(); g.globalAlpha=0.28; g.lineWidth=Math.max(1,w*0.45); g.strokeStyle='rgba(0,0,0,.6)';", "    if(false){ g.save(); g.globalAlpha=0.28; g.lineWidth=Math.max(1,w*0.45); g.strokeStyle='rgba(0,0,0,.6)';"],
  ['the width ignores the finger', "  const target=Math.max(3, Math.min(7, 7-d*0.22)), w=+(L[2]*0.6+target*0.4).toFixed(1);", "  const target=5, w=5;"],
  ['the rubber draws black', "function DP_toolCol(c){ return c===DP_RUBBER ? '#ffffff' : (DP_COLS[c]||DP_COLS[0])[1]; }", "function DP_toolCol(c){ return (DP_COLS[c]||DP_COLS[0])[1]; }"],
  ['the can draws a stroke', "  if(DP_tool===DP_TIN){ const op={t:'f', c:Math.min(DP_NPEN-1,DP_lastPen), x:p.x|0, y:p.y|0}; DP_ops.push(op);", "  if(false){ const op={t:'f', c:Math.min(DP_NPEN-1,DP_lastPen), x:p.x|0, y:p.y|0}; DP_ops.push(op);"],
  ['the fill bleeds through every line', "  const ok=(i)=> Math.abs(d[i]-r0)<=40 && Math.abs(d[i+1]-g0)<=40 && Math.abs(d[i+2]-b0)<=40;", "  const ok=(i)=> true;"],
  ['a stamp is not placed', "  if(DP_stamp!=null){ DP_place(p.x,p.y); DP_pen={x:p.x,y:p.y,t:0,down:true}; return; }", "  if(DP_stamp!=null){ DP_pen={x:p.x,y:p.y,t:0,down:true}; return; }"],
  ['picking a pencil leaves the stamp armed', "  DP_tool=Math.max(0, Math.min(DP_TIN, i|0)); if(DP_tool<DP_NPEN) DP_lastPen=DP_tool; DP_stamp=null;", "  DP_tool=Math.max(0, Math.min(DP_TIN, i|0)); if(DP_tool<DP_NPEN) DP_lastPen=DP_tool;"],
  ['the stamps lose the star', "{id:'spittoon',name:'spittoon'}, {id:'star',name:'star'} ];", "{id:'spittoon',name:'spittoon'} ];"],
  ['UNDO takes nothing back', "function DP_undo(){ if(DP_viewing) return; if(!DP_ops.length) return; DP_ops.pop(); DP_redraw();", "function DP_undo(){ if(DP_viewing) return; if(!DP_ops.length) return; DP_redraw();"],
  ['the bin leaves the sheet as it was', "function DP_clear(){ DP_ops=[]; DP_marks=0; DP_redraw();", "function DP_clear(){ DP_redraw();"],
  ['the title never names a colour', "  if(main && list) return art+main+' drawing with '+list;\n  if(main) return art+main+' drawing';", "  if(list) return 'A drawing with '+list;"],   // re-aimed v5.12.4 #7
  ['the drawing is kept without its title', "    const rec={ id:'d'+F.p2_drawingN, n:F.p2_drawingN, ops:DP_ops, title:DP_title(DP_ops), ts:Date.now(), by };", "    const rec={ id:'d'+F.p2_drawingN, n:F.p2_drawingN, ops:DP_ops, ts:Date.now(), by };"],
  ['the sketchbook opens at the first page', "  DP_book={ i: Math.max(0, Math.min(L.length-1, (i==null)?L.length-1:i)) };", "  DP_book={ i: 0 };"],
  ['the arrows turn past the ends', "const j=DP_book.i+d; if(j<0||j>=L.length) return; DP_book.i=j;", "const j=DP_book.i+d; DP_book.i=j;"],
  ['PIN UP pins nothing', "  F.p2_hl_pinned=rec.id; delete DP_thumbCache['pin'];", "  "],
  ['the pinned sheet is not on the wall', "  try{ drawHlPinned(); }catch(e){}   // v5.12.1 (Christopher #6): a drawing PINNED UP from the sketchbook, on the north wall over the bench", "  "],
  ['the fifty-cap is twelve', "const DP_W=480, DP_H=360, DP_MAX=50;", "const DP_W=480, DP_H=360, DP_MAX=12;"],
  ['the pencil in the hand never lifts', "DP_penShown=P.down ? Math.min(1,DP_penShown+0.25) : Math.max(0,DP_penShown-0.12);", "DP_penShown=1;"],
  ['no scribble', "  if((++DP_moves%5)===0){ try{ Sound.scribble&&Sound.scribble(); }catch(e){} }", "  "],
  /* v5.12.1b - brown and white pencils, the spray can, Strongknot's welcome */
  ['the brown and white pencils are gone', "['yellow','#e8c21a'],['brown','#7a4a1e'],['grey','#8d9299'],['white','#ffffff']];", "['yellow','#e8c21a'],['grey','#8d9299']];"],   // re-aimed v5.12.4 #7
  ['the brown pencil is grey', "['brown','#7a4a1e']", "['brown','#8a8a8a']"],
  ['the white pencil is cream', "['white','#ffffff']]", "['white','#fff8e0']]"],
  ['the rubber and the can keep their old slots', "const DP_RUBBER=DP_NPEN, DP_TIN=DP_NPEN+1;", "const DP_RUBBER=5, DP_TIN=6;"],
  ['the white pencil has grain', "grain=!rub && col!=='#ffffff', pts=op.pts", "grain=!rub, pts=op.pts"],
  ['the brown pencil lost its grain', "grain=!rub && col!=='#ffffff', pts=op.pts", "grain=!rub && col!=='#ffffff' && col!=='#7a4a1e', pts=op.pts"],
  ['the can is a tin again (no nozzle)', "'<div class=\"dpCanNoz\" style=\"position:absolute;left:9px;top:0;width:6px;height:6px;background:#1a1a1a;border-radius:2px 2px 0 0\"></div>'+", ""],
  ['the can lost its label band', "'<div class=\"dpCanBand\" style=\"position:absolute;left:0;top:34px;width:24px;height:14px;background:rgba(255,255,255,.85)\"></div>'+", ""],
  ['the can is always yellow', "const b=DP_el&&DP_el.querySelector('#dpCan'); if(!b) return; const col=DP_toolCol(DP_lastPen);", "const b=DP_el&&DP_el.querySelector('#dpCan'); if(!b) return; const col='#e8c21a';"],
  ['the rubber recolours the can', "if(DP_tool<DP_NPEN) DP_lastPen=DP_tool; DP_stamp=null;\n  for(let k=0;", "if(DP_tool<=DP_RUBBER) DP_lastPen=DP_tool; DP_stamp=null;\n  for(let k=0;"],
  ['a brown drawing is called a black one', "  let main=''; let best=0; for(let i=0;i<DP_NPEN;i++) if(cnt[i]>best){ best=cnt[i]; main=DP_COLS[i][0]; }", "  let main=''; let best=0; for(let i=0;i<5;i++) if(cnt[i]>best){ best=cnt[i]; main=DP_COLS[i][0]; }"],
  ['Strongknot never says what the bench is for', "  { const F=G.flags; if(F && !F.p2_hl_drawTold){ F.p2_hl_drawTold=true;", "  { const F=G.flags; if(false){ F.p2_hl_drawTold=true;"],
  ['Strongknot says it every time', "  { const F=G.flags; if(F && !F.p2_hl_drawTold){ F.p2_hl_drawTold=true;", "  { const F=G.flags; if(F && !F.p2_hl_drawTold){"],
  ['Strongknot says something else', "text:'That’s my sketching area - feel free to draw something. Take a sketchbook too.'", "text:'That’s my sketching area - feel free to draw something. Take a sketchbook too, and the pencils as well.'"],
  ['he sits before her line is closed', "                  {spkr:'Strongknot',cls:'',text:'If you like, I can pin your picture up in my store.'}], ()=>{ hlDrawStart(h,o); }); return; } }", "                  {spkr:'Strongknot',cls:'',text:'If you like, I can pin your picture up in my store.'}]); } }"],   // re-aimed v5.12.3 #5
  /* v5.12.1c - no pencil under the finger, pinch to zoom, a fill swallows its own colour's lines */
  ['the pencil icon is back under the finger', "if(DP_pen && !DP_viewing && DP_stamp!=null){ const P=DP_pen;", "if(DP_pen && !DP_viewing){ const P=DP_pen;"],
  ['the stamp ghost is gone too', "if(DP_penShown>0){ const lift=(1-DP_penShown)*10, x=P.x, y=P.y-lift;", "if(false){ const lift=(1-DP_penShown)*10, x=P.x, y=P.y-lift;"],
  ['the pad does not open at 1x', "DP_drawing=false; DP_cur=null; DP_zoomReset();   // v5.12.1c: every sheet opens at 1x", "DP_drawing=false; DP_cur=null;"],
  ['the frame no longer clips the zoomed sheet', "background:#fff;overflow:hidden;';   // v5.12.1c: overflow hidden", "background:#fff;';   // v5.12.1c: overflow hidden"],
  ['a second finger just draws', "    if(DP_ptrs.size===2){\n      if(DP_drawing && DP_cur)", "    if(false){\n      if(DP_drawing && DP_cur)"],
  ['the first finger’s stroke is kept through the pinch', "if(DP_drawing && DP_cur){ const k=DP_ops.lastIndexOf(DP_cur); if(k>=0) DP_ops.splice(k,1); DP_drawing=false;", "if(DP_drawing && DP_cur){ DP_drawing=false;"],
  ['the zoom ignores the fingers’ spread', "const z=Math.max(1, Math.min(DP_ZOOM_MAX, DP_pinch.z0*d/DP_pinch.d0));", "const z=Math.max(1, Math.min(DP_ZOOM_MAX, DP_pinch.z0*2));"],
  ['the zoom has no ceiling', "const DP_ZOOM_MAX=4;", "const DP_ZOOM_MAX=40;"],
  ['the sheet can shrink below the frame', "const z=Math.max(1, Math.min(DP_ZOOM_MAX, DP_pinch.z0*d/DP_pinch.d0));", "const z=Math.max(0.25, Math.min(DP_ZOOM_MAX, DP_pinch.z0*d/DP_pinch.d0));"],
  ['the sheet slides off the frame', "tx=Math.min(0, Math.max(B.w-z*B.w, tx)); ty=Math.min(0, Math.max(B.h-z*B.h, ty));", ""],
  ['the point between the fingers drifts', "let tx=mx-z*DP_pinch.L.x, ty=my-z*DP_pinch.L.y;", "let tx=mx-DP_pinch.L.x, ty=my-DP_pinch.L.y;"],
  ['the leftover finger draws after a pinch', "if(!DP_ptrs.size) DP_pinchLock=false; return true; }", "DP_pinchLock=false; return true; }"],
  ['a pinch never ends', "if(DP_pinch && DP_ptrs.size<2) DP_pinch=null;", ""],
  ['the overlay is not zoomed with the sheet', "for(const c of [DP_cv,DP_ov]) if(c&&c.style){ c.style.transformOrigin='0 0'; c.style.transform=s; }", "for(const c of [DP_cv]) if(c&&c.style){ c.style.transformOrigin='0 0'; c.style.transform=s; }"],
  ['the zoom scales from the middle', "c.style.transformOrigin='0 0';", "c.style.transformOrigin='50% 50%';"],
  ['reset leaves the transform on', "function DP_zoomReset(){ DP_zoom={z:1,tx:0,ty:0}; DP_ptrs.clear(); DP_pinch=null; DP_pinchLock=false; DP_applyZoom(); }", "function DP_zoomReset(){ DP_zoom={z:1,tx:0,ty:0}; DP_ptrs.clear(); DP_pinch=null; DP_pinchLock=false; }"],
  ['the pointer handlers skip the pinch gate', "if(!DP_touch('down',e.pointerId,...loc(e))) return; if(DP_viewing) return; DP_down(pt(e)); });", "if(DP_viewing) return; DP_down(pt(e)); });"],
  ['the fill leaves the pale edge', "  const own=(i)=> !ok(i) && (blend(i,r0,g0,b0,fr,fg,fb,1) || blend(i,fr,fg,fb,0,0,0,0.4));", "  const own=(i)=> false;"],
  ['the fill skips the grain', "  const own=(i)=> !ok(i) && (blend(i,r0,g0,b0,fr,fg,fb,1) || blend(i,fr,fg,fb,0,0,0,0.4));", "  const own=(i)=> !ok(i) && blend(i,r0,g0,b0,fr,fg,fb,1);"],
  ['the fill walks through black lines', "  const own=(i)=> !ok(i) && (blend(i,r0,g0,b0,fr,fg,fb,1) || blend(i,fr,fg,fb,0,0,0,0.4));", "  const own=(i)=> !ok(i) && (blend(i,r0,g0,b0,fr,fg,fb,1) || blend(i,fr,fg,fb,0,0,0,1));"],
  ['the fill crosses its own line into the white beyond', "  const own=(i)=> !ok(i) && (blend(i,r0,g0,b0,fr,fg,fb,1) || blend(i,fr,fg,fb,0,0,0,0.4));", "  const own=(i)=> blend(i,r0,g0,b0,fr,fg,fb,1) || blend(i,fr,fg,fb,0,0,0,0.4);"],
  ['the second pass is loose enough to take other colours', "const ex=ar+vx*t-d[i], ey=ag+vy*t-d[i+1], ez=ab+vz*t-d[i+2]; return ex*ex+ey*ey+ez*ez<=1600; };", "const ex=ar+vx*t-d[i], ey=ag+vy*t-d[i+1], ez=ab+vz*t-d[i+2]; return ex*ex+ey*ey+ez*ez<=40000; };"],
  ['the second pass starts nowhere', "    if(px>0&&!filled[p-1]) st2.push(p-1); if(px<W-1&&!filled[p+1]) st2.push(p+1); if(py>0&&!filled[p-W]) st2.push(p-W); if(py<H-1&&!filled[p+W]) st2.push(p+W); }", "  }"],
  ['the second pass does not spread', "    if(px>0) st2.push(p-1); if(px<W-1) st2.push(p+1); if(py>0) st2.push(p-W); if(py<H-1) st2.push(p+W); }", "  }"],
  ['a pencil is forgotten when the pad reopens', "DP_pick(DP_tool>=DP_NPEN?0:DP_tool); }   // v5.12.1c", "DP_pick(DP_tool>4?0:DP_tool); }   // v5.12.1c"],
  /* v5.12.1c - Old Ben's bed turned, his bedside table, the smaller beige rug */
  ['the rug reaches the bed again', "const BEN_RUG=[2,3,8,7];", "const BEN_RUG=[2,3,10,8];"],
  ['the rug keeps its knots', "  /* v5.12.1c (Christopher): no knots - the yellow spots are gone */", "  g.fillStyle='#c9a24a'; for(let i=0;i<2;i++) g.fillRect(sx+3+i*8,sy+1+((vx+vy)%2)*8,2,2);"],
  ['the rug border is cream again', "  g.fillStyle='#8f7d5e';                                                        // a darker tan border", "  g.fillStyle='#e8d9a0';                                                        // a darker tan border"],
  ['the bed stands north-south again', "const BEN_BED=[9,8];", "const BEN_BED=[10,7];"],
  ['the bed is two by three again', "for(let y=B[1];y<B[1]+2;y++) for(let x=B[0];x<B[0]+3;x++) if(!(x===B[0]&&y===B[1])) m.obj('blocker',x,y,{});", "for(let y=B[1];y<B[1]+2;y++) for(let x=B[0];x<B[0]+2;x++) if(!(x===B[0]&&y===B[1])) m.obj('blocker',x,y,{});"],
  ['the table is gone', "    m.obj('hlbentable',BEN_TABLE[0],BEN_TABLE[1],{id:'bentable', solid:true, baseY:(BEN_TABLE[1]+1)*TILE});\n", "\n"],   // re-aimed v5.12.2 (the cold box follows it)
  ['the table is west of the head', "const BEN_TABLE=[11,7];", "const BEN_TABLE=[10,7];"],
  ['the table has no mug', "  g.fillStyle='#b8c0ca'; g.fillRect(x+3,y+1,4,4.5); g.fillStyle='#8a8f95'; g.fillRect(x+6.5,y+2,1.4,2.5);   // his tin mug, handle east", "  "],
  ['the table has no candle', "  g.fillStyle='#fbf6ea'; g.fillRect(x+10,y+1,2,4.5);                                      // the candle", "  "],
  ['the frame is still two by three', "  const g=ctx, x=sx, y=sy, W=3*TILE, H=2*TILE;", "  const g=ctx, x=sx, y=sy, W=2*TILE, H=3*TILE;"],
  ['the pillow is at the foot', "  g.fillStyle='#fbf6ea'; g.beginPath(); g.ellipse(x+W-8, y+H/2-1.5, 3.8, (H-10)/2, 0,0,7); g.fill();", "  g.fillStyle='#fbf6ea'; g.beginPath(); g.ellipse(x+8, y+H/2-1.5, 3.8, (H-10)/2, 0,0,7); g.fill();"],
  ['the quilt runs under the pillow', "  const qx=x+3, qw=W-18, cols=", "  const qx=x+3, qw=W-6, cols="],
  ['the old bed stays in same-version saves', "  if(s.maps && s.maps.hlroom_ben && !(s.maps.hlroom_ben.o||[]).some(o=>o&&o.id==='bentable')){ delete s.maps.hlroom_ben; }", "  "],
  ['every save of the room is dropped', "  if(s.maps && s.maps.hlroom_ben && !(s.maps.hlroom_ben.o||[]).some(o=>o&&o.id==='bentable')){ delete s.maps.hlroom_ben; }", "  if(s.maps && s.maps.hlroom_ben){ delete s.maps.hlroom_ben; }"],
  /* v5.12.1c - Oakhide's Ape Army, the book's cover hold */
  ["the Ape Army line is gone", "            {spkr:'Oakhide',cls:'',text:'Ironback and I lead the Ape Army and we know how much'},\n            {spkr:'Oakhide',cls:'',text:'this village will soon need protecting.'},\n", ""],   // re-aimed v5.16.0
  ["Ironback has the wrong name again", "text:'Ironback and I lead the Ape Army", "text:'Ironhide and I lead the Ape Army"],   // re-aimed v5.16.0
  ['the "But..." page is back', "text:'So if you mean to make a difference boys, perhaps you can explore\\u2026another way.'", "text:'But\\u2026 there is possibly a way.'"],
  ['the legend lost the Great Ape', "            {spkr:'Oakhide',cls:'',text:'The Great Ape had all three. He founded High Line Village, every plank.'},\n", ""],
  ['the cover is not held', "const LB_COVER_HOLD=120;", "const LB_COVER_HOLD=0;"],
  ['the cover is held a second only', "const LB_COVER_HOLD=120;", "const LB_COVER_HOLD=60;"],
  ['the cover is held for the pack too', "function LB_coverHold(){ return LB_auto ? LB_COVER_HOLD : 0; }", "function LB_coverHold(){ return LB_COVER_HOLD; }"],
  ['the cover fades through the hold', "    const k=Math.min(1, Math.max(0, LB_t-LB_coverHold())/26);", "    const k=Math.min(1, LB_t/(26+LB_coverHold()));"],
  ['the hold is not waited for', "if(LB_t>LB_coverHold()+26){ LB_state='open'; LB_t=0; } }", "if(LB_t>26){ LB_state='open'; LB_t=0; } }"],
  /* v5.12.1c - Aldric tidied, Downfeather's apron */
  ['the law stage harps on the Law again', "              {spkr:'Arlo',cls:'finn',text:'We found the Laws of the Apes, Sir Aldric. We read it all.'},\n              {spkr:'Axel',cls:'bram',text:'Three Trials. Renown, Strength and Wisdom.'},", "              {spkr:'Sir Aldric',cls:'',text:'Eleven years, and not one of them has read their own Law.'},\n              {spkr:'Arlo',cls:'finn',text:'We found the Laws of the Apes, Sir Aldric. We read it all.'},\n              {spkr:'Axel',cls:'bram',text:'Three Trials. Renown, Strength and Wisdom.'},"],
  ['his answer lost the eleven years', "text:'Eleven years of shouting, and the answer sat in a book.'", "text:'And the answer sat in a book.'"],   // re-aimed v5.12.4 #15
  ['the catch-up asks it a third time', "           {spkr:'Sir Aldric',cls:'',text:'and keep me informed!'}];", "           {spkr:'Sir Aldric',cls:'',text:'and keep me informed!'},\n           {spkr:'Sir Aldric',cls:'',text:'And not one of them has read their own Law?'}];"],   // re-aimed v5.12.4 #15
  ['the catch-up is gone', "  if(first && st==='law' && prev!=='council')\n    pages=[", "  if(false)\n    pages=["],
  ['Downfeather has no apron', "apron:'#f4f1e8', apronTrim:'#cfc7b8', apronMark:'tree'});", "});"],
  ['her apron is denim', "apron:'#f4f1e8', apronTrim:'#cfc7b8', apronMark:'tree'});", "apron:'#3c5a78', apronTrim:'#cfc7b8', apronMark:'tree'});"],
  ['her apron trim is denim', "    const tr=P.apronTrim||'#2c4358';", "    const tr='#2c4358';"],
  ['no tree on the bib', "    if(P.apronMark==='tree'){", "    if(false){"],
  ['the tree has no trunk', "      LX_R(cx-0.5, shY+3.6, 1.0, 1.6, '#6a4a28');\n", ""],
  ['Honeypaw gets the tree too', "    if(P.apronMark==='tree'){", "    if(P.apron){"],
  /* v5.12.2 - the ape spit by flask, the demo offer, Renown by Inkpaw, the hen, the shower, Slip on the boards */
  ['the pool shows from the start', "if(p && !p.gone) p.vhidden = !(F.p2_hl_demoSeen || F.p2_hl_rung);", "if(p && !p.gone) p.vhidden = false;"],
  ['the pool waits for the brass again', "if(p && !p.gone) p.vhidden = !(F.p2_hl_demoSeen || F.p2_hl_rung);", "if(p && !p.gone) p.vhidden = !F.p2_hl_rung;"],
  ['the demonstration is never SEEN', "    F.p2_hl_demoSeen=true; try{ saveGame&&saveGame(); }catch(e){}\n    const pg=[", "    const pg=["],
  ['the boys do not spot the spit after the demo', "    if(!(F.p2_apeSpit>0)) pg.push({spkr:'Axel',cls:'bram',text:'Look at that on the boards! Proper ape spit.'},", "    if(false) pg.push({spkr:'Axel',cls:'bram',text:'Look at that on the boards! Proper ape spit.'},"],
  ['LOOK scoops the spit again', "    return openDialog([\n      {spkr:'Arlo',cls:'finn',text:'Ape spit, thick as rope. Just what the potion wants.'},\n      {spkr:'Axel',cls:'bram',text:'Let\\u2019s USE our empty flask on it, like the owl tears.'}]);", "    try{ itemAdd('apespit',1); }catch(e){} o.gone=true; return openDialog([\n      {spkr:'Arlo',cls:'finn',text:'Ape spit, thick as rope. Just what the potion wants.'},\n      {spkr:'Axel',cls:'bram',text:'Let\\u2019s USE our empty flask on it, like the owl tears.'}]);"],
  ['the pool button says COLLECT', "    if(o.interact==='hlSpitPool') return 'LOOK';   // v5.12.2 #1", "    if(o.interact==='hlSpitPool') return 'COLLECT';   // v5.12.2 #1"],
  ['the flask ignores the pool', "      { const pool=spitPoolNear(h);\n        if(pool){", "      { const pool=null;\n        if(pool){"],
  ['a flask of tears takes the spit too', "          if(G.flags.p2_flaskTears){ G.held=null; openDialog([{spkr:nm,cls:h.kind,text:'The flask is full of owl tears. We cannot put spit in with those.'}]); return; }", ""],
  ['the water stays in the flask with the spit', "          const _sw3=!!G.flags.p2_flaskPond; G.held=null; G.flags.p2_flaskPond=false;", "          const _sw3=!!G.flags.p2_flaskPond; G.held=null;"],
  ['the pool is not emptied by the flask', "          pool.gone=true; Sound.pickup&&Sound.pickup(); fxBurst&&fxBurst(pool.tx*TILE+8,pool.ty*TILE+8,12,['#9ad27a','#c8e89a','#ffffff'],{up:.4,grav:.03,max:28});", "          Sound.pickup&&Sound.pickup();"],
  ['Warmroost says nothing about collecting spit', "                      {spkr:'Warmroost',cls:'',text:'You are collecting SPIT?'},\n                      {spkr:'Axel',cls:'bram',text:'Yes.'},\n                      {spkr:'Warmroost',cls:'',text:'...Good lads.'}]);", "                      ]);"],
  ['spitPoolNear finds a hidden pool', "  const ok=o=>o&&o.kind==='hlapespit'&&!o.gone&&!o.vhidden;", "  const ok=o=>o&&o.kind==='hlapespit'&&!o.gone;"],
  ['spitPoolNear only looks underfoot', "  for(const o of map.objects){ if(ok(o) && Math.abs(o.tx-ct.x)<=1 && Math.abs(o.ty-ct.y)<=1) return o; }\n  return null;\n}\nfunction tearsNear(h){", "  return null;\n}\nfunction tearsNear(h){"],
  ['the demo offer is never made again', "  if(!pages || !pages.length || F.p2_hl_demoSeen || !F.p2_hl_demoAsked || F.p2_hl_rung || F.p2_hl_support) return pages;", "  return pages;"],
  ['the demo offer is made after the ring too', "  if(!pages || !pages.length || F.p2_hl_demoSeen || !F.p2_hl_demoAsked || F.p2_hl_rung || F.p2_hl_support) return pages;", "  if(!pages || !pages.length || F.p2_hl_demoSeen || !F.p2_hl_demoAsked || F.p2_hl_support) return pages;"],
  ['the demo offer is bolted onto a page with buttons', "  if(pages.some(p=>p.opts)) return pages;\n  if(G.wrDemo) return pages;", "  if(G.wrDemo) return pages;"],
  ['Show us! does nothing later', "    opts:[{t:'Show us!', fn:()=>hlSpitDemo()}, {t:'Not now', fn:()=>{}}]}]);", "    opts:[{t:'Show us!', fn:()=>{}}, {t:'Not now', fn:()=>{}}]}]);"],
  ['the ring ticks Renown itself', "    F.p2_hl_rung=true;\n    G.hlCheer=(G.time||0)+900;", "    F.p2_hl_rung=true; F.p2_hl_chRenown=true;\n    G.hlCheer=(G.time||0)+900;"],
  ['the ring sets nothing', "    F.p2_hl_rung=true;\n    G.hlCheer=(G.time||0)+900;", "    G.hlCheer=(G.time||0)+900;"],
  ['Arlo still calls it a completed Trial', "text:'Axel! Let\\u2019s go and tell Inkpaw. That has to count as Renown!'}", "text:'Axel! Renown \\u2014 we have completed a Trial. Let\\u2019s go and see Inkpaw!'}"],
  ['Axel spots spit that is not there', "    ].concat(((F.p2_apeSpit>0) || !hlSpitPoolHere()) ? [] : [", "    ].concat(false ? [] : ["],
  ['Inkpaw never ticks Renown', "      if(F.p2_hl_rung && !F.p2_hl_chRenown){ F.p2_hl_chRenown=true; try{ setObjective&&setObjective(); saveGame&&saveGame(); }catch(e){} }", ""],
  ['Inkpaw keeps the cryptic line', "text:'I hear you boys are the talk of the village\\u2014the spitting record indeed!'},   // v5.12.2 (Christopher #4): plain words, his\n                                {spkr:'Inkpaw',cls:'',text:'That right there is Renown!'},", "text:'RENOWN! You rang Warmroost\\u2019s brass? Nobody rings the brass!'},"],
  ['the banner never sends them to Inkpaw', "        : (F.p2_hl_rung && !F.p2_hl_chRenown) ? 'Tell Inkpaw you rang the brass.'   // v5.12.2 #4: the record is his\n", ""],
  ['the Trial throw outlives the ring', "  return (G.spitCredit|0)>0 || !!F.p2_hl_freeGo || (F.p2_hl_registered && F.p2_hl_spatOnce && !F.p2_hl_rung);", "  return (G.spitCredit|0)>0 || !!F.p2_hl_freeGo || (F.p2_hl_registered && F.p2_hl_spatOnce && !F.p2_hl_chRenown);"],
  ['Warmroost waits for Inkpaw to know it rang', "    if(F.p2_hl_rung) return [{spkr:'Warmroost',cls:'',text:'New line on my floor. New name on my wall.'},   // v5.12.2 #4: rung", "    if(F.p2_hl_chRenown) return [{spkr:'Warmroost',cls:'',text:'New line on my floor. New name on my wall.'},   // v5.12.2 #4: rung"],
  ['Honeypaw waits for Inkpaw', "    if(F.p2_hl_rung) return [{spkr:'Honeypaw',cls:'',text:'You equalled it! Nobody has ever equalled it!'},", "    if(F.p2_hl_chRenown) return [{spkr:'Honeypaw',cls:'',text:'You equalled it! Nobody has ever equalled it!'},"],
  ["Coppergrip waits for Inkpaw", "    if(F.p2_hl_rung) return hlStampOffer([{spkr:'Coppergrip',cls:'',text:'You RANG it! I heard", "    if(F.p2_hl_chRenown) return hlStampOffer([{spkr:'Coppergrip',cls:'',text:'You RANG it! I heard"],   // re-aimed v5.16.0
  ['an old Renown save never rang', "  if(G.flags.p2_hl_chRenown && !G.flags.p2_hl_rung) G.flags.p2_hl_rung=true;   // v5.12.2 #4", ""],
  ['a ring in a save is a Renown', "  if(G.flags.p2_hl_chRenown && !G.flags.p2_hl_rung) G.flags.p2_hl_rung=true;   // v5.12.2 #4", "  if(G.flags.p2_hl_chRenown && !G.flags.p2_hl_rung) G.flags.p2_hl_rung=true; if(G.flags.p2_hl_rung) G.flags.p2_hl_chRenown=true;   // v5.12.2 #4"],
  ['Honeypaw says nothing of the difficult hen', "             .concat(F.p2_hl_egg ? [] : [\n               {spkr:'Honeypaw',cls:'',text:'I used to get my eggs off Muddystep\\u2019s last hen. Lovely bird.'},", "             .concat(true ? [] : [\n               {spkr:'Honeypaw',cls:'',text:'I used to get my eggs off Muddystep\\u2019s last hen. Lovely bird.'},"],   // re-aimed v5.12.3 #9
  ['...and says it to boys holding the egg', "             .concat(F.p2_hl_egg ? [] : [\n               {spkr:'Honeypaw',cls:'',text:'I used to get my eggs off Muddystep\\u2019s last hen. Lovely bird.'},", "             .concat(false ? [] : [\n               {spkr:'Honeypaw',cls:'',text:'I used to get my eggs off Muddystep\\u2019s last hen. Lovely bird.'},"],   // re-aimed v5.12.3 #9
  ['the think-hard line is gone', "               {spkr:'Honeypaw',cls:'',text:'You will need to think hard about how to get one off her.'}])", "               ])"],
  ['Muddystep does not mention Honeypaw at the first meeting', "              {spkr:'Muddystep',cls:'',text:'Not even Honeypaw has had any luck with her, and she has tried.'},\n", ""],   // re-aimed v5.12.3 #9
  ['Muddystep does not mention Honeypaw sending them', "      return (F.p2_hl_hpTold ? [{spkr:'Muddystep',cls:'',text:'Honeypaw sent you? Not even she has had any luck with this one.'}] : []).concat([", "      return ([]).concat(["],   // re-aimed v5.12.3 #9
  ['the rose is back on her head', "  const g=ctx, cx=sx+8, top=sy-17, T=(o&&o.showerT!=null)?o.showerT:((G&&G.time)||0);", "  const g=ctx, cx=sx+8, top=sy-6, T=(o&&o.showerT!=null)?o.showerT:((G&&G.time)||0);"],
  ['the shower runs on G.time again', "  const g=ctx, cx=sx+8, top=sy-17, T=(o&&o.showerT!=null)?o.showerT:((G&&G.time)||0);", "  const g=ctx, cx=sx+8, top=sy-17, T=(G&&G.time)||0;"],
  ['five drops again', "  for(let i=0;i<8;i++){ const ph=((T*0.45)+i*1.7)%fall; g.fillRect(cx-4.5+i*1.25, top+1+ph, 1, 2.2); }", "  for(let i=0;i<5;i++){ const ph=((T*0.45)+i*1.7)%fall; g.fillRect(cx-4.5+i*1.25, top+1+ph, 1, 2.2); }"],
  ['the drops do not fall', "  for(let i=0;i<8;i++){ const ph=((T*0.45)+i*1.7)%fall; g.fillRect(cx-4.5+i*1.25, top+1+ph, 1, 2.2); }", "  for(let i=0;i<8;i++){ const ph=(i*1.7)%fall; g.fillRect(cx-4.5+i*1.25, top+1+ph, 1, 2.2); }"],
  ['no splash', "  for(let i=0;i<3;i++){ const k=((T*0.25)+i*2.3)%6; g.fillRect(cx-5+i*4+k*0.3, headTop-1-k*0.5, 1, 1); }   // the splash off her head", ""],
  ['the shower clock stops', "  hlSlipDraw.t=(hlSlipDraw.t||0)+1;", "  hlSlipDraw.t=0;"],
  ['Slip walks in a straight line again', "    const route=hlSlipRoute([s.x,s.y], tgt);", "    const route=[[s.x,s.y],tgt];"],
  ['Slip starts at the lift however far', "      for(let s2=0; s2<=L2; s2+=8){ const x=a[0]+(b[0]-a[0])*(L2?s2/L2:0), y=a[1]+(b[1]-a[1])*(L2?s2/L2:0); if(hlSlipOffScreen(x,y,24)){ start=k+1; sx=x; sy=y; } } }", "      }"],
  ['the walk off goes straight', "  W.route=hlSlipRoute([W.x,W.y],[LX_SHAFT.head.x, LX_SHAFT.head.y]); W.i=1;", "  W.route=[[W.x,W.y],[LX_SHAFT.head.x, LX_SHAFT.head.y]]; W.i=1;"],
  ['the boys are not held while she goes', "    W.t++; G.frozen=true;", "    W.t++;"],
  ['Arlo never speaks after she has gone', "      const after=W.after; if(after && after.length) openDialog(after); }", "      }"],
  ['Arlo speaks before she has gone', "      ()=>{ G._hlSlipTalk=0; hlSlipLeave([{spkr:'Arlo',cls:'finn',text:'\\u2026That was odd.'}]); }); return; }   // v5.12.2 #3: said once she has gone", "      ()=>{ G._hlSlipTalk=0; openDialog([{spkr:'Arlo',cls:'finn',text:'\\u2026That was odd.'}]); hlSlipLeave(); }); return; }   // v5.12.2 #3: said once she has gone"],
  ['the second visit still says also odd', "      ()=>{ G._hlSlipTalk=0; hlSlipLeave([{spkr:'Arlo',cls:'finn',text:'That was odd\\u2026 again!'}]); }); return; }   // v5.12.2 #3", "      ()=>{ G._hlSlipTalk=0; hlSlipLeave([{spkr:'Arlo',cls:'finn',text:'\\u2026That was also odd.'}]); }); return; }   // v5.12.2 #3"],
  ['the graph walk goes nowhere', "  if(!(b in prev)) return [a,b];\n  const out=[]; for(let n=b; n!=null; n=prev[n]) out.unshift(n); return out;", "  return [a,b];"],
  ['the route skips the doors', "      pts.push(hlSlipDoorPt(path[k+1]));\n    }", "    }"],
  ['the route skips the bridge ends', "      pts.push([e1[0],e1[1]],[e2[0],e2[1]]);\n", ""],
  ['a bridge point names the wrong end', "      return (Math.hypot(x-A.x,y-A.y)<=Math.hypot(x-B.x,y-B.y))?a:b; } }", "      return b; } }"],
  ['she never counts as off the screen', "  return P[0]< -mg || P[1]< -mg || P[0]>LX_VIEW.w+mg || P[1]>LX_VIEW.h+mg;", "  return false;"],
  ['she does not ride the sag', "  LX_gameSprite(W.x, W.y + LX_bridgeSagAt(W.x,W.y), drawSlipShowered,", "  LX_gameSprite(W.x, W.y, drawSlipShowered,"],
  /* v5.12.2 #6 - Old Ben's garden, the parrot's hints, the cold box, the lookout door */
  ['the lookout door is back at row 13', "    { const d=addDoor(m,1,14,'highline',(h.x/TILE)|0, ((foot0/TILE)|0)+1); d.exit=true; d.noDraw=true;\n      const d2=addDoor(m,2,14,", "    { const d=addDoor(m,1,13,'highline',(h.x/TILE)|0, ((foot0/TILE)|0)+1); d.exit=true; d.noDraw=true;\n      const d2=addDoor(m,2,14,"],
  ['the lookout opening paints at row 13', "    drawHlExitFrame(1*TILE,14*TILE, 15*TILE-HL_EXIT_H);", "    drawHlExitFrame(1*TILE,13*TILE, 14*TILE-HL_EXIT_H);"],   // re-aimed v5.14.1
  ['an old lookout save is kept', "  if(s.maps && s.maps.hlroom_h1 && (s.maps.hlroom_h1.o||[]).some(o=>o&&o.kind==='door'&&o.ty===13)){ delete s.maps.hlroom_h1; }", ""],
  ['the cold box is gone', "    m.obj('hlbenfridge',BEN_FRIDGE[0],BEN_FRIDGE[1],{id:'benfridge', solid:true, interact:'lookFridge', baseY:(BEN_FRIDGE[1]+1)*TILE}); }", "  }"],
  ['the cold box is not the migration key', "  if(s.maps && s.maps.hlroom_ben && !(s.maps.hlroom_ben.o||[]).some(o=>o&&o.id==='benfridge')){ delete s.maps.hlroom_ben; }", ""],
  ['the jar never leaves the window', "  if(!F.p2_hl_gum){ g.fillStyle='#c98a2a';", "  if(true){ g.fillStyle='#c98a2a';"],
  ['Ben does not introduce the parrot', "              {spkr:'Old Ben',cls:'',text:'And that is my parrot, Petey. Very wise, that bird. When fed.'},   // v5.12.4 (Christopher #3): Petey\n              {spkr:'Old Ben',cls:'',text:'GIVE Petey a snack and he will tell you something worth hearing.'},\n              {spkr:'Petey',cls:'',text:'Fed! Wise! Fed!'},\n", ""],   // re-aimed v5.12.4 #3
  ['Ben never sets the garden', "    if(F.p2_hl_hpTold && !F.p2_hl_gum){\n      const st=hlBenGardenStage();", "    if(false){\n      const st=hlBenGardenStage();"],
  ['the ask does not latch', "      if(!st){ F.p2_hl_benGumAsked=true;", "      if(!st){"],
  ['Ben hands the gum over before the sowing', "      if(st==='sow') return [{spkr:'Old Ben',cls:'',text:'Rows dug. Now seed in every one. Wren sells it, at the Gateway.'},\n                             {spkr:'Petey',cls:'',text:'Seed! Seed!'}];\n", ""],   // re-aimed v5.12.4 #3
  ['the gum is never given', "      F.p2_hl_gum=true; try{ Sound.chime&&Sound.chime(); setObjective&&setObjective(); saveGame&&saveGame(); }catch(e){}", ""],
  ['the square stage ignores the trees', "  if(hlBenGardenTrees()>0) return 'clear';", ""],
  ['undug beds count as dug', "  if(beds.some(o=>o.kind==='benbed')) return 'dig';", ""],
  ['empty plots count as sown', "  if(beds.some(o=>o.kind==='plot'&&o.state==='empty')) return 'sow';", ""],
  ['the beds never show', "  for(const o of hlBenBeds(map)) if(o.kind==='benbed') o.vhidden = (st==='clear');", "  for(const o of hlBenBeds(map)) if(o.kind==='benbed') o.vhidden = true;"],
  ['the floor never sows', "  if(st!=='clear') try{ updateGatewayGarden(map); }catch(e){}", ""],
  ['the clearing is never remarked on', "  if(st==='dig' && !F.p2_hl_benCleared){ F.p2_hl_benCleared=true;", "  if(false){ F.p2_hl_benCleared=true;"],
  ['the sowing is never remarked on', "  if(st==='sown' && !F.p2_hl_benSown){ F.p2_hl_benSown=true;", "  if(false){ F.p2_hl_benSown=true;"],
  ['no red marks', "  const st=hlBenGardenStage(); if(!st || st==='done') return;\n  const B=BEN_GARDEN, T=(G.time||0);", "  return;\n  const B=BEN_GARDEN, T=(G.time||0);"],
  ['the marks stay after the garden is done', "  const st=hlBenGardenStage(); if(!st || st==='done') return;", "  const st=hlBenGardenStage(); if(!st) return;"],
  ['the square is drawn somewhere else', "  g.strokeRect(B.x0*TILE+1, B.y0*TILE+1, (B.x1-B.x0+1)*TILE-2, (B.y1-B.y0+1)*TILE-2);", "  g.strokeRect(B.x0*TILE+1, B.y0*TILE+1, (B.x1-B.x0+1)*TILE-2, (B.y1-B.y0)*TILE-2);"],
  ['the marks are not dashed', "  g.save(); g.strokeStyle='#e03a2a'; g.lineWidth=2; g.setLineDash([6,4]);", "  g.save(); g.strokeStyle='#e03a2a'; g.lineWidth=2;"],
  ['the path is not drawn', "  g.beginPath(); const P=B.path; g.moveTo(P[0][0]*TILE+8, P[0][1]*TILE+8); for(let i=1;i<P.length;i++) g.lineTo(P[i][0]*TILE+8, P[i][1]*TILE+8);\n  g.lineTo(B.x1*TILE+TILE, P[P.length-1][1]*TILE+8); g.stroke();", ""],
  ['a hidden bed is drawn', "  if(o.vhidden) return;\n  const g=ctx; g.save(); g.strokeStyle='#e03a2a'; g.lineWidth=1.2; g.setLineDash([3,2]);", "  const g=ctx; g.save(); g.strokeStyle='#e03a2a'; g.lineWidth=1.2; g.setLineDash([3,2]);"],
  ["the beds are not appended", "  for(const by of BEN_GARDEN.req) for(let bx=BEN_GARDEN.x0; bx<=BEN_GARDEN.x1; bx++)", "  for(const by of []) for(let bx=BEN_GARDEN.x0; bx<=BEN_GARDEN.x1; bx++)"],   // re-aimed v5.14.0
  ["the beds are solid", "    m.obj('benbed',bx,by,{ben:true, req:true, interact:'benDig', solid:false,", "    m.obj('benbed',bx,by,{ben:true, req:true, interact:'benDig', solid:true,"],   // re-aimed v5.14.0
  ['the garden has no frame', "  try{ hlBenGardenFrame(map); }catch(e){}   // v5.12.2 (Christopher): Old Ben's garden", ""],
  ['the marks are not painted', "  try{ hlBenGardenDraw(g); }catch(e){}                    // v5.12.2 (Christopher): the red marks for Old Ben's garden, on the ground under everything", ""],
  ['Ben\'s plots paint no mud', "  try{ for(const o of hlBenBeds(G.map)) if(o.kind==='plot' && !o.gone) tileMud(g, o.tx*TILE, o.ty*TILE, o.tx, o.ty); }catch(e){}", ""],   // re-aimed v5.12.5
  ['the shovel ignores the beds', "  const ok=o=>o&&((o.kind==='benbed'&&!o.vhidden) || (o.kind==='hwgrit'&&!o.dug) || (o.kind==='digX'", "  const ok=o=>o&&((false) || (o.kind==='hwgrit'&&!o.dug) || (o.kind==='digX'"],   // re-aimed v5.13.0
  ['a dug bed stays a bed', "  if(G.dig.t<=0 && G.dig.o.kind==='benbed'){ const o=G.dig.o;   // v5.12.2 (Christopher): a garden bed dug - it is a PLOT now, ready for seed\n    o.kind='plot'; o.interact='plot';", "  if(G.dig.t<=0 && G.dig.o.kind==='benbed'){ const o=G.dig.o;   // v5.12.2 (Christopher): a garden bed dug - it is a PLOT now, ready for seed\n    o.interact='plot';"],
  ['the seed packet is not spent on the floor', "  if(G.mapName==='gateway' || G.mapName==='hlground'){", "  if(G.mapName==='gateway'){"],
  ["Ben's beds are not mud enough to sow", "      if((map.g[t.y] && map.g[t.y][t.x]==='mud') || (o && o.ben)){", "      if((map.g[t.y] && map.g[t.y][t.x]==='mud')){"],
  ['a dug bed does not restore', "if(o && (p.kind==null || o.kind===p.kind || (o.ben && p.ben))) _applyObj(o,p); });", "if(o && (p.kind==null || o.kind===p.kind)) _applyObj(o,p); });"],
  ['Wren sells no shovel', "  if(!F.hasShovel) o.push({t:'Hand shovel \\u2014 5 coins',fn:()=>wrenBuy('shovel')});   // v5.12.2 (Christopher): Old Ben's garden wants digging\n", ""],
  ['the shovel is free', "    G.coins-=5; F.hasShovel=true; updateStats&&updateStats(); Sound.coin&&Sound.coin(); saveGame&&saveGame();\n    if(L) fxPop(L.x+8,L.y-12,'Hand shovel','#cdd6e6');", "    F.hasShovel=true; updateStats&&updateStats(); Sound.coin&&Sound.coin(); saveGame&&saveGame();\n    if(L) fxPop(L.x+8,L.y-12,'Hand shovel','#cdd6e6');"],
  ['the gum is not in the pack', "  if(F.p2_hl_gum && !F.p2_hl_draughtItem && !F.p2_hl_draught) list.push({id:'treegum',name:'Fresh Tree Gum',emoji:'\\uD83C\\uDF6F',n:1,acts:[]});   // v5.12.2: Old Ben's, for Honeypaw\n", ""],
  ["the notepad lost the garden row", "      {t:'Make Old Ben\\u2019s garden for his fresh tree gum', done:!!F.p2_hl_gum, hide:!F.p2_hl_benGumAsked, fold:!!F.p2_hl_chRenown},   // v5.12.2 (Christopher)\n", ""],   // RE-AIMED (v5.14.5)
  ['Honeypaw mixes without the gum', "    if(F.p2_hl_egg && F.p2_hl_gum && F.p2_hl_hpTold && !F.p2_hl_draughtItem && !F.p2_hl_draught && !G.hpMix){   // v5.12.2: the egg AND the fresh gum", "    if(F.p2_hl_egg && F.p2_hl_hpTold && !F.p2_hl_draughtItem && !F.p2_hl_draught && !G.hpMix){   // v5.12.2: the egg AND the fresh gum"],
  ['Honeypaw never sends them to Ben with the egg', "    if(F.p2_hl_egg && !F.p2_hl_gum && F.p2_hl_hpTold && !F.p2_hl_draughtItem && !F.p2_hl_draught){\n      if(!F.p2_hl_hpEggSeen){", "    if(false){\n      if(!F.p2_hl_hpEggSeen){"],
  ['Honeypaw never names the gum', "              {spkr:'Honeypaw',cls:'',text:'I have honey. I need one egg, and FRESH tree gum.'},\n              {spkr:'Honeypaw',cls:'',text:'My gum has set hard. Old Ben keeps his cold, down below.'},", "              {spkr:'Honeypaw',cls:'',text:'I have honey. I have tree gum. I want one egg.'},\n              {spkr:'Honeypaw',cls:'',text:'Have you heard of my gum? Everyone likes my gum, down below.'},"],
  ['with an egg in hand she mixes without the gum', "             .concat(F.p2_hl_egg ? (F.p2_hl_gum ? (G._hpMixAfter=true,", "             .concat(F.p2_hl_egg ? (true ? (G._hpMixAfter=true,"],
  ['Muddystep loses count', "      return [{spkr:'Muddystep',cls:'',text:'That is '+(F.p2_hl_eggN|0)+'. Keep going, lad.'},", "      return [{spkr:'Muddystep',cls:'',text:'That is one. Keep going, lad.'},"],   // re-aimed v5.12.3 #9 (the gum lines went with Threadfinger)
  ['the parrot eats nothing', "    if(P && hlSnackId(hd.id)){ hd.n=Math.max(0,hd.n-1); hlSnackTake(hd.id);", "    if(P && hlSnackId(hd.id)){ hd.n=Math.max(0,hd.n-1);"],
  ['the parrot takes coins', "function hlSnackId(id){ return id==='sweet' || id==='apple' || id==='banana' || (typeof id==='string' && id.indexOf('crop:')===0); }", "function hlSnackId(id){ return true; }"],
  ['the parrot is never near', "  return (Math.hypot((h.x+8)-(P.tx*TILE+8), (h.y+8)-(P.ty*TILE+8)) < 2.2*TILE) ? P : null;", "  return null;"],
  ['the parrot is near from across the room', "  return (Math.hypot((h.x+8)-(P.tx*TILE+8), (h.y+8)-(P.ty*TILE+8)) < 2.2*TILE) ? P : null;", "  return P;"],
  ['the hint ignores the garden', "  const gst=(F.p2_hl_hpTold && !F.p2_hl_gum) ? hlBenGardenStage() : null;", "  const gst=null;"],
  ['the hint ignores the road to the Trials', "  if(!F.p2_hl_arrived)   return S+'The Council! Go and watch them shout!';\n  if(!F.p2_hl_lawRumour) return S+'Oakhide at the doors! He knows a way!';\n  if(!F.p2_hl_lawRead)   return S+'Owl Town! Toot\\u2019s books! The Laws of the Apes!';\n  if(!F.p2_hl_registered) return S+'Inkpaw! Names in his book! Challengers!';", ""],
  ['the hint always picks Renown', "    const pick = renOn?'renown' : strOn?'strength' : wisOn?'wisdom' : ren?'renown' : str?'strength' : 'wisdom';", "    const pick = 'renown';"],
  ['the Renown hints stop at the hen', "      if(F.p2_hl_hpTold){ if(F.p2_hl_henCross) return S+'The hen pecks! Be unseen, or be stone!';   // v5.12.3d\n                          return S+'An egg! The farm hen! Muddystep keeps her!'; }", "      if(F.p2_hl_hpTold){ return S+'An egg! The farm hen! Muddystep keeps her!'; }"],   // re-aimed v5.12.3d
  ["the Strength hints skip Mo", "      if(!F.p2_hl_hoistGear){ if(F.p2_hl_moHere||F.p2_hl_moUp) return S+'Tinker Mo is here! The Hoist House!';", "      if(!F.p2_hl_hoistGear){"],   // re-aimed v5.14.0
  ['the Wisdom hints skip the keeper', "    if(ks==='keeper')   return S+'Longsight holds the halves! Tell the claimants!';\n", ""],
  ['the naming hints are gone', "  if(!F.p2_hl_nominated) return S+'The Great Hall! Everybody! Go, go!';\n  if(!F.p2_hl_support)   return S+'Back to the Great Hall! Watch her take the chair!';", ""],   // re-aimed v5.13.0
  ['Ben does not nod after the hint', "                  {spkr:'Old Ben',cls:'',text:'Told you. Petey is wise, when fed.'}]);   // v5.12.4 (Christopher #3)", "                  ]);"],   // re-aimed v5.12.4 #3
  /* v5.12.3 - Ben's door and Toot's, the pool, Mo, the sketchbook, the kitchen, the Rookery, the farm, the bars, the second list */
  ['Ben’s door is one tile again', "  { const d2=addDoor(m,7,10,'hlground',BEN.door[0],BEN.door[1]+1); d2.exit=true; d2.noDraw=true; d2.id='bendoor2'; }", ""],
  ['Ben’s second tile is painted too', "d2.exit=true; d2.noDraw=true; d2.id='bendoor2'; }", "d2.exit=true; d2.id='bendoor2'; }"],
  ['Ben’s door is a wooden door', "d.exit=true; d.wide=true; d.full=true;   // v5.12.3 (Christopher #1, #8)", "d.exit=true;   // v5.12.3 (Christopher #1, #8)"],
  ['Ben’s door is a letterbox', "d.exit=true; d.wide=true; d.full=true;   // v5.12.3 (Christopher #1, #8)", "d.exit=true; d.wide=true;   // v5.12.3 (Christopher #1, #8)"],
  ['an old Ben room is kept', "  if(s.maps && s.maps.hlroom_ben && !(s.maps.hlroom_ben.o||[]).some(o=>o&&o.id==='bendoor2')){ delete s.maps.hlroom_ben; }", ""],
  ['Toot’s door is wooden again', "    d1.wide=true; d1.full=true; d2.noDraw=true; }", "    d2.noDraw=true; }"],
  ['Toot’s second door tile is painted', "    d1.wide=true; d1.full=true; d2.noDraw=true; }", "    d1.wide=true; d1.full=true; }"],
  ['the pool is back on the old row', "    m.obj('hlapespit',15,6,{id:'hlapespit',", "    m.obj('hlapespit',13,6,{id:'hlapespit',"],
  ['the pool is seen before the demo', "    m.obj('hlapespit',15,6,{id:'hlapespit', interact:'hlSpitPool', special:true, vhidden:true});", "    m.obj('hlapespit',15,6,{id:'hlapespit', interact:'hlSpitPool', special:true});"],
  ['an old save keeps the pool where it was', "  if(s.maps && s.maps.hlroom_h2 && _verLt(s.gv,'5.12.3')){ for(const o of (s.maps.hlroom_h2.o||[])){ if(o && o.id==='hlapespit'){ delete o.tx; delete o.ty; delete o.px; delete o.py; } } }", ""],
  ['Arlo does not say she can fix anything', "    {spkr:'Arlo',cls:'finn',text:'We know an expert for the cog! Tinker Mo. She can fix anything!'},", "    {spkr:'Arlo',cls:'finn',text:'We know an expert for the cog! Tinker Mo.'},"],   // re-aimed v5.12.4 #6
  ['Axel says it instead', "    {spkr:'Arlo',cls:'finn',text:'We know an expert for the cog! Tinker Mo. She can fix anything!'},", "    {spkr:'Axel',cls:'bram',text:'We know an expert for the cog! Tinker Mo. She can fix anything!'},"],   // re-aimed v5.12.4 #6
  ['the pinned drawing stays in the book', "  const F=G.flags||{}; return (F.p2_drawings||[]).filter(r=>r.id!==F.p2_hl_pinned);", "  const F=G.flags||{}; return (F.p2_drawings||[]).slice();"],
  ['the empty book says nothing', "  if(!L.length){ if(F.p2_hl_pinned){ try{ closePack&&closePack(); }catch(e){} openDialog([{spkr:'Arlo',cls:'finn',text:'Our only drawing is pinned up on Strongknot’s wall.'}]); } return; }", "  if(!L.length){ return; }"],
  ['the pack miscounts a pinned-only book', "name:'The Sketchbook ('+(nb===0?'empty - one pinned up':nb+(nb===1?' drawing':' drawings'))+')'", "name:'The Sketchbook ('+(nb+(nb===1?' drawing':' drawings'))+')'"],
  ['the wall never offers TAKE', "    if(o.interact==='hlPinTake') return (G.flags&&G.flags.p2_hl_pinned)?'TAKE':'';", "    if(o.interact==='hlPinTake') return '';"],
  ['the wall offers TAKE with nothing on it', "    if(o.interact==='hlPinTake') return (G.flags&&G.flags.p2_hl_pinned)?'TAKE':'';", "    if(o.interact==='hlPinTake') return 'TAKE';"],
  ['TAKE does nothing', "  if(o.interact==='hlPinTake'){ hlPinTake(h); return; }", "  if(o.interact==='hlPinTake'){ return; }"],
  ['TAKE leaves it pinned', "  delete F.p2_hl_pinned; delete DP_thumbCache['pin']; try{ Sound.pickup&&Sound.pickup(); saveGame&&saveGame(); }catch(e){}", "  delete DP_thumbCache['pin']; try{ Sound.pickup&&Sound.pickup(); saveGame&&saveGame(); }catch(e){}"],
  ['the wall is not the blockers over the bench', "    for(const o of m.objects) if(o.kind==='blocker' && o.ty===2 && o.tx>=1 && o.tx<=3) o.interact='hlPinTake';", ""],
  ['Strongknot does not offer her wall', "                  {spkr:'Strongknot',cls:'',text:'If you like, I can pin your picture up in my store.'}], ()=>{ hlDrawStart(h,o); }); return; } }", "                  ], ()=>{ hlDrawStart(h,o); }); return; } }"],
  ['the kitchen keeps one bench', "    for(const ty of [4,6]){ m.obj('hllongbench',7,ty,{span:3, interact:'hlBench', side:'E'}); for(let bx=7;bx<=9;bx++) m.obj('blocker',bx,ty,(bx===7)?{interact:'hlBench', side:'E'}:{side:'E'}); }", "    for(const ty of [4]){ m.obj('hllongbench',7,ty,{span:3, interact:'hlBench', side:'E'}); for(let bx=7;bx<=9;bx++) m.obj('blocker',bx,ty,(bx===7)?{interact:'hlBench', side:'E'}:{side:'E'}); }"],   // re-aimed v5.12.4a
  ['the benches are two tiles wide', "    for(const ty of [4,6]){ m.obj('hllongbench',7,ty,{span:3, interact:'hlBench', side:'E'}); for(let bx=7;bx<=9;bx++) m.obj('blocker',bx,ty,(bx===7)?{interact:'hlBench', side:'E'}:{side:'E'}); }", "    for(const ty of [4,6]){ m.obj('hllongbench',8,ty,{span:2, interact:'hlBench', side:'E'}); for(let bx=8;bx<=9;bx++) m.obj('blocker',bx,ty,(bx===8)?{interact:'hlBench', side:'E'}:{side:'E'}); }"],   // re-aimed v5.12.4a
  ['the benches can be walked through', "    for(const ty of [4,6]){ m.obj('hllongbench',7,ty,{span:3, interact:'hlBench', side:'E'}); for(let bx=7;bx<=9;bx++) m.obj('blocker',bx,ty,(bx===7)?{interact:'hlBench', side:'E'}:{side:'E'}); }", "    for(const ty of [4,6]){ m.obj('hllongbench',7,ty,{span:3, interact:'hlBench', side:'E'}); }"],   // re-aimed v5.12.4a
  ['the bench has no draw case', "case 'hllongbench':drawHlLongBench(sx,sy,o);break;", ""],
  ['the bench stands on two legs', "  g.fillRect(sx+(w/2|0)-5,by-8,3,8); g.fillRect(sx+(w/2|0)+2,by-8,3,8);                             // the middle pair\n", ""],
  ['the rush mats are back in the kitchen', "m.set(x,y,(h.id==='h3'||h.id==='h5'||h.id==='h6'||h.id==='h7')?'hlwoodplain':'hlwood');", "m.set(x,y,'hlwood');"],
  ['every hut loses its mats', "m.set(x,y,(h.id==='h3'||h.id==='h5'||h.id==='h6'||h.id==='h7')?'hlwoodplain':'hlwood');", "m.set(x,y,'hlwoodplain');"],
  ['a saved kitchen keeps its tables', "  if(s.maps && s.maps.hlroom_h6 && !(s.maps.hlroom_h6.o||[]).some(o=>o&&o.kind==='hllongbench')){ delete s.maps.hlroom_h6; }", ""],
  ['the Rookery has three perches', "    fx('hlperch',4,2,{seed:4}); fx('hlperch',9,7,{seed:5});     // v5.12.3: two more birds", ""],
  ['the Rookery rug is small', "const ROOK_RUG={cx:5.5*TILE, cy:5.5*TILE, r:2.5*TILE};", "const ROOK_RUG={cx:5.5*TILE, cy:5.5*TILE, r:1.5*TILE};"],
  ['the Rookery has three windows', "const ROOK_WINDOWS=[1,3,5,7,9];", "const ROOK_WINDOWS=[1,5,9];"],
  ['the Rookery rug has no tassels', "    for(let i=0;i<28;i++){ const a=i/28*Math.PI*2, x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r*0.82; g.fillRect(x-0.8+Math.cos(a)*1.5, y-0.8+Math.sin(a)*1.5, 1.6, 3); } }", "  }"],
  ['the Rookery is not painted', "else if(map.name==='hlroom_h7') drawRookery();", ""],
  ['no window ever opens', "open=(i===openIdx && ph>60 && ph<420)", "open=false"],
  ['the blocks vanish again', "case 'hlblocks':hlBlocksTick(o); drawHlBlocks(sx,sy,o);break;", ""],
  ['the farm is still the Round', "'High Line Farm'", "'Weaver\\u2019s Round'"],
  ['Muddystep is not at the farm', "hlApe(m,5,4,'muddystep'", "hlApe(m,5,5,'muddystep'"],
  ['the hen turns her back on her eggs', "    fx('hlhen',6,2,{id:'hlhen', interact:'hlHen', facing:'east'});", "    fx('hlhen',6,2,{id:'hlhen', interact:'hlHen', facing:'west'});"],   // re-aimed v5.12.3d
  ['the old rooms are kept by an old save', "  if(_verLt(s.gv,'5.12.3') && s.maps){ for(const k of ['hlroom_h3','hlroom_h5','hlroom_h6','hlroom_h7']) delete s.maps[k]; }", ""],
  ['Muddystep introduces nothing of the farm', "muddystep:'Muddystep. I keep the village hens, here at High Line Farm.'", "muddystep:'Muddystep. I keep the village hens.'"],
  ['the parrot still names the nursery', "return S+'An egg! The farm hen! Muddystep keeps her!';", "return S+'An egg! The nursery hen! Downfeather minds her!';"],
  ['Downfeather forgets the bars', "              {spkr:'Downfeather',cls:'',text:'And those bars on the wall - swing them like an ape would!'},\n", ""],
  ['Downfeather forgets just be boys', "              {spkr:'Downfeather',cls:'',text:'Just be boys in here. OK?'},\n", ""],   // re-aimed v5.12.4a
  ['Arlo does not thank her', "              {spkr:'Arlo',cls:'finn',text:'So kind, thank you!'}]; }", "              ]; }"],
  ["Downfeather always says the same first", "(F.p2_hl_dfN-1)%4]", "0]"],   // re-aimed v5.16.0
  ['the bars answer PLAY', "    if(o.interact==='hlSwing') return 'SWING';", "    if(o.interact==='hlSwing') return 'PLAY';"],
  ['the east post is missing', "    m.obj('hlbars',HL_BARS.x1,HL_BARS.row,{id:'barsE', side:'E', interact:'hlSwing', solid:true, baseY:(HL_BARS.row+1)*TILE});", ""],
  ['the rungs are walked through', "    for(let bx=HL_BARS.x0+1; bx<HL_BARS.x1; bx++) m.obj('blocker',bx,HL_BARS.row,{});\n", ""],
  ['the rhythm is even', "PAT:[32,16,16], WIN:9", "PAT:[16,16,16], WIN:9"],
  ['the window is a whole second', "PAT:[32,16,16], WIN:9", "PAT:[32,16,16], WIN:60"],
  ['SWING does nothing', "  if(o.interact==='hlSwing'){ hlSwingStart(h,o); return; }", "  if(o.interact==='hlSwing'){ return; }"],
  ['the east post sends him east', "const b=h||leadHero()||G.finn, dir=(o&&o.side==='E')?-1:1;", "const b=h||leadHero()||G.finn, dir=1;"],
  ['Downfeather explains every time', "  if(!F.p2_hl_barsTold){ F.p2_hl_barsTold=true; try{ saveGame&&saveGame(); }catch(e){}", "  if(true){ F.p2_hl_barsTold=true; try{ saveGame&&saveGame(); }catch(e){}"],
  ['Downfeather never explains', "  if(!F.p2_hl_barsTold){ F.p2_hl_barsTold=true; try{ saveGame&&saveGame(); }catch(e){}", "  if(false){ F.p2_hl_barsTold=true; try{ saveGame&&saveGame(); }catch(e){}"],
  ['Downfeather stays in the dots', "  G.swing=S; G.frozen=true; b.moving=false; b.walk=0;\n  hlSwingNanny(true);", "  G.swing=S; G.frozen=true; b.moving=false; b.walk=0;"],
  ['Downfeather never comes back', "    if(k>=1){ G.swing=null; G.frozen=false; hlSwingNanny(false); h.x=to.x; h.y=to.y; h.dir='down';", "    if(k>=1){ G.swing=null; G.frozen=false; h.x=to.x; h.y=to.y; h.dir='down';"],
  ['the demo never ends', "    if(S.t>=total){ S.ph='ready'; S.t=0; S.next=1; S.taps=[];", "    if(false){ S.ph='ready'; S.t=0; S.next=1; S.taps=[];"],
  ['the demo is cut short', "    const total=hlSwingDue(B.n)+24;", "    const total=hlSwingDue(B.n);"],
  ['he never drops for being late', "    if(S.t>due+B.WIN){ hlSwingFail(S,'Too late!'); }", ""],
  ['every tap is in time', "  if(Math.abs(off)<=B.WIN){", "  if(true){"],
  ['no tap is ever in time', "  if(Math.abs(off)<=B.WIN){", "  if(false){"],
  ['the last rung does not land him', "    if(S.next>=B.n){ S.ph='land'; S.t2=0; return; }", ""],
  ['the landing is not counted', "      const F=G.flags; F.p2_hl_barsN=(F.p2_hl_barsN|0)+1;", "      const F=G.flags;"],
  ['the drop never ends', "    if(S.t>=18){ G.swing=null; G.frozen=false; hlSwingNanny(false); h.y=(B.row+1)*TILE; h.dir='down';", "    if(false){ G.swing=null; G.frozen=false; hlSwingNanny(false); h.y=(B.row+1)*TILE; h.dir='down';"],
  ['the button walks instead of tapping', "if(G.swing){ hlSwingTap(); return; }", ""],
  ['the swing is never ticked', "    if(G.swing){ try{ updateHlSwing(); }catch(e){ G.swing=null; G.frozen=false; hlSwingNanny(false); } }", ""],
  ['the boy walks while hanging', "else if(G.swing && G.swing.h===it.h){ drawHlSwingBoy(it.h); }", ""],
  ['the HUD is not painted', "try{ drawHlSwingHud(); }catch(e){}", ""],
  ['the frame is not painted', "try{ drawHlBarsFrame(); }catch(e){}", ""],
  ['the finger is gone', "    g.fillStyle='#f6d8c0'; g.beginPath(); g.roundRect ? g.roundRect(fx-4,fy-11,8,13,3) : g.rect(fx-4,fy-11,8,13); g.fill();", ""],
  ["the hearts float over the hanging boy", "|| _behindDoors || (G.swing&&G.swing.h===h)) continue; drawHeartsOver", "|| _behindDoors) continue; drawHeartsOver"],   // RE-AIMED (v5.14.7)
  ['Oakhide names Toot himself', "            /* v5.12.4 (Christopher #11): Inkpaw is stood right there, and simply carries on */\n            {spkr:'Inkpaw',cls:'',text:'The Laws of the Apes? Toot in Owl Town collects old books.'},", "            {spkr:'Oakhide',cls:'',text:'The Laws of the Apes? Toot in Owl Town collects old books.'},"],   // re-aimed v5.12.4 #11
  ['Oakhide’s reminder sends them to Inkpaw again', "      return [{spkr:'Oakhide',cls:'',text:'The Laws of the Apes, lad. Toot\\u2019s books, in Owl Town.'},   // v5.12.4 (#11): he heard Inkpaw say it", "      return [{spkr:'Oakhide',cls:'',text:'The Laws of the Apes, lad. Ask Inkpaw.'},"],   // re-aimed v5.12.4 #11
  ['Inkpaw does not name Toot', "      return [{spkr:'Inkpaw',cls:'',text:'The Laws of the Apes? Toot in Owl Town collects old books.'},\n", "      return ["],
  ['Arlo credits the guard for Toot', "text:'A guard told us of the Laws. Inkpaw says Toot has them.'", "text:'A guard told us of the Laws of the Apes, in Owl Town.'"],
  ['the swoosh ignores its ending', "  swoosh(end){", "  swoosh(){"],
  ['leaving ends high', "      if(end==='low'){ this.blip(320,.26,'sine',.05,700); setTimeout(()=>this.blip(520,.30,'sine',.07,260),260); }", "      if(end==='low'){ this.blip(320,.26,'sine',.05,700); setTimeout(()=>this.blip(520,.30,'sine',.07,1040),260); }"],
  ['arriving ends low', "      else if(end==='high'){ this.blip(320,.26,'sine',.05,900); setTimeout(()=>this.blip(620,.30,'sine',.07,1240),260); }", "      else if(end==='high'){ this.blip(320,.26,'sine',.05,900); setTimeout(()=>this.blip(620,.30,'sine',.07,310),260); }"],
  ['the zip line loses its whoosh', "      else this.blip(320,.32,'sine',.05,900);", "      else {}"],
  ['the flight in ends low', "if(W.t===1){ try{ Sound.swoosh&&Sound.swoosh('high'); }catch(e){} }", "if(W.t===1){ try{ Sound.swoosh&&Sound.swoosh('low'); }catch(e){} }"],
  ['the clang is shrill again', "    this.blip(1300,.07,'square',.08,1050); this.blip(1950,.11,'triangle',.06,1650);\n    setTimeout(()=>this.blip(2600,.05,'sine',.03,2300),20); },", "    this.blip(2600,.07,'square',.08,2100); this.blip(3900,.11,'triangle',.06,3300);\n    setTimeout(()=>this.blip(5200,.05,'sine',.03,4600),20); },"],
  ['the book’s arrows are tiny', "const LB_ARROW={w:46, h:120};", "const LB_ARROW={w:16, h:30};"],
  ['the arrows sit over the page', "function LB_arrowBox(dir){ const bw=840, bx=(LB_W-bw)/2, m=(bx-LB_ARROW.w)/2; return {x: dir<0 ? m : LB_W-m-LB_ARROW.w, y:(LB_H-LB_ARROW.h)/2, w:LB_ARROW.w, h:LB_ARROW.h}; }", "function LB_arrowBox(dir){ return {x: dir<0 ? 200 : 700, y:(LB_H-LB_ARROW.h)/2, w:LB_ARROW.w, h:LB_ARROW.h}; }"],
  ['the hit test finds nothing', "function LB_arrowAt(x,y){ for(const d of [-1,1]){ const b=LB_arrowBox(d); if(x>=b.x-8 && x<=b.x+b.w+8 && y>=b.y-10 && y<=b.y+b.h+10) return d; } return 0; }", "function LB_arrowAt(x,y){ return 0; }"],
  ['the page count is back', "  if(LB_state==='open') try{ LB_drawArrows(); }catch(e){}", "  if(LB_state==='open') try{ LB_drawArrows(); }catch(e){}\n  LB_X.fillText((LB_page+1)+' of '+LB_SPREADS.length, LB_W/2, LB_H-16);"],
  ['the arrows are not painted', "  if(LB_state==='open') try{ LB_drawArrows(); }catch(e){}\n", ""],
  ['an arrow tap is swallowed while Toot reads', "    const a=LB_arrowAt(x,y); if(a){ LB_turn(a, true); if(LB_auto) LB_dwell=0; return; }", "    const a=LB_arrowAt(x,y); if(a){ LB_turn(a); return; }"],
  ['the forward arrow cannot shut Toot’s book', "  if(dir>0 && LB_page>=LB_SPREADS.length-1){ LB_close(byBook); return; }", "  if(dir>0 && LB_page>=LB_SPREADS.length-1){ LB_close(); return; }"],
  ['the rocker is on the rug’s east edge still', "  m.obj('hlrocker',5,6,{id:'benrocker',", "  m.obj('hlrocker',6,6,{id:'benrocker',"],
  ['Ben keeps the zip line quiet', "              {spkr:'Old Ben',cls:'',text:'The zip line off the Lookout. I still look after it.'},\n              {spkr:'Old Ben',cls:'',text:'You boys are welcome to use it. Any time, no charge.'},\n", ""],
  ['the boys forget Ben at the zip line', "text: ben ? 'Old Ben looks after it. He said we are welcome. Shall we?' : 'Free to ride, the box says. Shall we?',", "text: 'Free to ride, the box says. Shall we?',"],
  ['the ride still has a price on the button', "opts:[{t:'Ride it!', fn:()=>hlZipStart()},", "opts:[{t:'Ride it! (2 coins)', fn:()=>hlZipStart()},"],
  /* 1 Nov - the nursery's six beds and their babies; the swing waits for the first tap */
  ['the nursery keeps its rush mats', "m.set(x,y,(h.id==='h3'||h.id==='h5'||h.id==='h6'||h.id==='h7')?'hlwoodplain':'hlwood');", "m.set(x,y,(h.id==='h3'||h.id==='h6'||h.id==='h7')?'hlwoodplain':'hlwood');"],
  ['the farm keeps its rush mats', "m.set(x,y,(h.id==='h3'||h.id==='h5'||h.id==='h6'||h.id==='h7')?'hlwoodplain':'hlwood');", "m.set(x,y,(h.id==='h5'||h.id==='h6'||h.id==='h7')?'hlwoodplain':'hlwood');"],
  ['four beds again', "const HL_BEDS=[[9,4],[9,6],[9,8],[1,4],[1,6],[1,8]];", "const HL_BEDS=[[9,4],[9,6],[9,8],[1,4]];"],
  ['the beds crowd the east wall', "const HL_BEDS=[[9,4],[9,6],[9,8],[1,4],[1,6],[1,8]];", "const HL_BEDS=[[9,4],[9,5],[9,6],[1,4],[1,5],[1,6]];"],
  ['the beds are back a row up', "const HL_BEDS=[[9,4],[9,6],[9,8],[1,4],[1,6],[1,8]];", "const HL_BEDS=[[9,3],[9,5],[9,7],[1,3],[1,5],[1,7]];"],
  ['the blocks are back west', "    m.obj('hlblocks',3,6,{id:'hlblocks',", "    m.obj('hlblocks',2,6,{id:'hlblocks',"],
  ['the babies never sleep', "  return hlBabyState(o.baby).home;", "  return false;"],   // re-aimed v5.12.4a
  ['the babies never wake', "  return hlBabyPhase(i)>=HL_BABY_SLEEP;", "  return false;"],   // re-aimed v5.12.4a
  ['every baby is on the same clock', "function hlBabyCycle(i){ return 1100+i*170; }", "function hlBabyCycle(i){ return 1100; }"],
  ['every baby starts asleep', "off=(i%2===0)?Math.floor(C*HL_BABY_SLEEP)+30:0;", "off=0;"],
  ['a waking baby appears at its spot', "S.home=false; S.x=bx; S.y=by; S.act='spot';", "S.home=false; S.x=HL_BABY_SPOTS[i][0]*TILE; S.y=HL_BABY_SPOTS[i][1]*TILE; S.act='spot';"],   // re-aimed v5.12.4a
  ['the boys rest with a baby in the bed', "  if(hlBabyIn(o)) return;                                                   // v5.12.3 (1 Nov): a baby is in it\n", ""],
  ['the baby sleeps on under the resting boys', "  if(bed && q && ((q.bed[0]===bed.tx&&q.bed[1]===bed.ty)||(q.bed2[0]===bed.tx&&q.bed2[1]===bed.ty))) return true;\n", ""],   // re-aimed v5.12.4a
  ['REST is offered over a sleeping baby', "    if(o.interact==='hlRest') return hlBabyIn(o)?'':'REST';", "    if(o.interact==='hlRest') return 'REST';"],
  ['the second bed is the next row', "  const second=(by>=8)?by-2:by+2;", "  const second=(by>=8)?by-1:by+1;"],
  ['the boys stand in the west wall', "  const side=(bx<=1)?1:-1;", "  const side=-1;"],
  ['a sleeping baby is not painted', "  if(o&&(o.sleeper || hlBabyIn(o))){", "  if(o&&o.sleeper){"],
  ['the babies out of bed are not painted', "  for(let i=0;i<HL_BABY_SPOTS.length;i++){ const p=hlBabyOut(i); if(p) drawHlBabyApe(p.x, p.y, p.seed, p.dir, p.play); }", ""],   // re-aimed v5.12.4a
  ['a saved nursery keeps its four beds', "  if(s.maps && s.maps.hlroom_h5 && !(s.maps.hlroom_h5.o||[]).some(o=>o&&o.kind==='hlbed'&&o.baby===0&&o.ty===4)){ delete s.maps.hlroom_h5; }", ""],
  ['a saved nursery keeps its beds a row up', "  if(s.maps && s.maps.hlroom_h5 && !(s.maps.hlroom_h5.o||[]).some(o=>o&&o.kind==='hlbed'&&o.baby===0&&o.ty===4)){ delete s.maps.hlroom_h5; }", "  if(s.maps && s.maps.hlroom_h5 && !(s.maps.hlroom_h5.o||[]).some(o=>o&&o.kind==='hlbed'&&o.baby===0)){ delete s.maps.hlroom_h5; }"],
  ['the rhythm starts without them', "    if(S.t>=total){ S.ph='ready'; S.t=0; S.next=1; S.taps=[];", "    if(S.t>=total){ S.ph='go'; S.t=0; S.next=1; S.taps=[];"],
  ['the first tap is not the first bar', "  if(S.ph==='ready'){ S.ph='go'; S.t=hlSwingDue(1); }", "  if(S.ph==='ready'){ S.ph='go'; S.t=0; }"],
  ['the first tap is ignored', "  if(S.ph==='ready'){ S.ph='go'; S.t=hlSwingDue(1); }", ""],
  ['the wait times out', "  if(S.ph==='ready'){ S.sway=Math.sin(S.t*Math.PI/32)*5; return; }", "  if(S.ph==='ready'){ S.sway=Math.sin(S.t*Math.PI/32)*5; if(S.t>40) hlSwingFail(S,'Too late!'); return; }"],
  ['no finger while they wait', "  else if(S.ph==='ready'){ fx=dotX(1); press=0.3+0.3*Math.sin(G.time*0.2); }", ""],
  /* v5.12.3b - the farm hens */
  ['four hens', "    for(let i=0;i<5;i++){ const sp=HL_FARM_HEN_SPOTS[i];", "    for(let i=0;i<4;i++){ const sp=HL_FARM_HEN_SPOTS[i];"],
  ['the hens are solid', "{id:'farmhen'+i, seed:i*11+5, solid:false,", "{id:'farmhen'+i, seed:i*11+5, solid:true,"],
  ['the hens never wander', "    else if(o.st==='peck'){ if(o.t<=0){ o.st='walk';", "    else if(o.st==='peck'){ if(false){ o.st='walk';"],
  ['the hens climb onto the nest row', "  if(tx<1||tx>9||ty<3||ty>8) return false;", "  if(tx<1||tx>9||ty<2||ty>8) return false;"],
  ['the hens walk through the walls', "  if(tx<1||tx>9||ty<3||ty>8) return false;", ""],
  ['the hens are not sorted as they move', "o.baseY=o.py+TILE;\n  }\n}", "\n  }\n}"],
  ['the hens never run', "    if(nb.h && nb.d<HL_HEN.near && o.st!=='tired'){", "    if(false){"],
  ['the hens run while tired', "    if(nb.h && nb.d<HL_HEN.near && o.st!=='tired'){", "    if(nb.h && nb.d<HL_HEN.near){"],
  ['the hens run faster than the boys', "const HL_HEN={ walk:0.42, flee:0.95,", "const HL_HEN={ walk:0.42, flee:1.4,"],
  ['the hens run towards the boys', "      let vx=dx/d*HL_HEN.flee, vy=dy/d*HL_HEN.flee;", "      let vx=-dx/d*HL_HEN.flee, vy=-dy/d*HL_HEN.flee;"],
  ['the hens never tire', "o.ran=(o.ran|0)+1; if(o.ran>HL_HEN.tireAfter){ o.st='tired'; o.t=HL_HEN.rest;", "o.ran=(o.ran|0)+1; if(false){ o.st='tired'; o.t=HL_HEN.rest;"],
  ['PICK UP from across the room', "if(d<HL_HEN.pick+6 && d<bd){ bd=d; best=o; }", "if(d<bd){ bd=d; best=o; }"],
  ['no PICK UP button', "  if(G.mapName==='hlroom_h3' && hlFarmHenNear(h)) return 'PICK UP';\n", ""],
  ['no PUT DOWN button', "  if(h.hen) return 'PUT DOWN';                                     // v5.12.3b (Christopher): a hen in his arms\n", ""],
  ['the button does not pick her up', "  if(G.mapName==='hlroom_h3'){ const fh=hlFarmHenNear(h); if(fh){ hlFarmHenPickUp(h,fh); return; } }", ""],
  ['the button does not put her down', "  if(h.hen){ hlFarmHenPutDown(h); return; }             // v5.12.3b (Christopher): the hen goes down where he faces\n", ""],
  ['she does not ride with him', "    if(o.held){ const h=G[o.held]; if(h){ o.px=h.x; o.py=h.y; o.baseY=h.y+TILE+1; } continue; }", "    if(o.held){ continue; }"],
  ['Muddystep says nothing of the catch', "  const F=G.flags; if(!F.p2_hl_henCaught){ F.p2_hl_henCaught=true; try{ saveGame&&saveGame(); }catch(e){}\n    openDialog(", "  const F=G.flags; if(!F.p2_hl_henCaught){ F.p2_hl_henCaught=true; try{ saveGame&&saveGame(); }catch(e){}\n    if(false) openDialog("],
  ['Muddystep remarks on every catch', "  const F=G.flags; if(!F.p2_hl_henCaught){ F.p2_hl_henCaught=true;", "  const F=G.flags; if(true){ F.p2_hl_henCaught=true;"],
  ['she is put down under his feet', "  o.held=null; o.px=x; o.py=y; o.st='flee';", "  o.held=null; o.px=h.x; o.py=h.y; o.st='flee';"],
  ['she is put down and stays', "  o.held=null; o.px=x; o.py=y; o.st='flee';", "  o.held=null; o.px=x; o.py=y; o.st='peck';"],
  ['the hen in his arms is not painted', "try{ drawHlHeldHen(it.h); }catch(e){}", ""],
  ['the hens are not ticked', "    if(G.mapName==='hlroom_h3'){ try{ hlFarmHensTick(); }catch(e){} }   // v5.12.3b: the free-range hens", ""],
  ['the hens run about during a scene', "    if(G.frozen && !o.held){ continue; }                                      // a scene has the room: the hens stand\n", ""],
  ['the hens are painted while held', "case 'hlfarmhen':if(!o.held) drawHlFarmHen(sx,sy,o);break;", "case 'hlfarmhen':drawHlFarmHen(sx,sy,o);break;"],
  /* v5.12.3b - the tap reaches the bars */
  ['the frozen boys swallow the tap', "  if(G.swing){ if(ke('Space')||ke('KeyJ')||Input.touch.actionEdge) hlSwingTap(); return; }\n  if(G.frozen) return;", "  if(G.frozen) return;"],
  ['no button on the bars', "  if(G.swing) return (G.swing.ph==='ready'||G.swing.ph==='go'||G.swing.ph==='move') ? 'TAP' : '';", ""],
  ['a tap on the picture is ignored on the bars', "    else if(G&&G.swing&&G.state==='play'){ e.preventDefault(); try{ hlSwingTap(); }catch(e2){} }   // v5.12.3b: a tap on the picture counts on the bars too\n", ""],
  /* v5.12.3d - the stubborn layer: Christopher's words, the peck, unseen OR unbreakable */
  ['Muddystep forgets the dangerous peck', "              {spkr:'Muddystep',cls:'',text:'And she pecks dangerously!'},\n", ""],
  ['Arlo does not wonder about the powers', "              {spkr:'Arlo',cls:'finn',text:'I wonder how we can get the eggs. Maybe our powers could help?'}]; }", "              ]; }"],
  ["the bargain is two in three", "one egg in every three is yours", "two eggs in every three are yours"],   // re-aimed v5.16.0
  ['stone does not get past her', "  const unseen=(her.kind==='finn' && her.invisible), stone=(her.kind==='bram' && her.powT>0);", "  const unseen=(her.kind==='finn' && her.invisible), stone=false;"],
  ['stone gets past her unpowered', "  const unseen=(her.kind==='finn' && her.invisible), stone=(her.kind==='bram' && her.powT>0);", "  const unseen=(her.kind==='finn' && her.invisible), stone=(her.kind==='bram');"],
  ['light no longer gets past her', "  if(unseen || stone){", "  if(stone){"],
  ['she does not rouse at stone', "  if(stone){ hlHenAlarm(hen, her); try{ fxPop(her.x+8,her.y-2,'CLANG!','#ffce6b'); }catch(e){} }", ""],
  ['the peck costs nothing', "  if(her.invuln<=0 && !her.downed){ her.hearts=Math.max(1,(her.hearts|0)-1); her.invuln=INVULN;", "  if(false){ her.hearts=Math.max(1,(her.hearts|0)-1); her.invuln=INVULN;"],
  ['the peck takes his last heart', "her.hearts=Math.max(1,(her.hearts|0)-1);", "her.hearts=Math.max(0,(her.hearts|0)-1);"],
  ['the boys prescribe the Light again', "                {spkr:'Axel',cls:'bram',text:'Our powers, Arlo. One of them will do it.'}]);   // v5.12.3d: the choice is theirs", "                {spkr:'Axel',cls:'bram',text:'The Light, Arlo. Use the Light.'}]);"],
  ['the reminder names one power', "              {spkr:'Axel',cls:'bram',text:'Unseen, or unbreakable. One of our powers, Arlo.'}]);", "              {spkr:'Axel',cls:'bram',text:'She has to not SEE you, Arlo.'}]);"],
  ['Axel does not count the third', "      openDialog([stone ? {spkr:'Axel',cls:'bram',text:'Three. She pecked me every time and I never felt it.'}\n                        : {spkr:'Arlo',cls:'finn',text:'Three. She never looked up once.'},", "      openDialog([{spkr:'Arlo',cls:'finn',text:'Three. She never looked up once.'},"],
  ["the stone way has no words", "    else if(stone)\n      openDialog(got ? [", "    else if(stone)\n      (()=>{})(got ? ["],   // re-aimed v5.16.0
  ['Muddystep hints at one power', "              {spkr:'Muddystep',cls:'',text:'A hand she cannot see, or one she cannot hurt. That is the trick.'}]);", "              {spkr:'Muddystep',cls:'',text:'Get near her unseen and she will never know.'}]);"],
  ['the parrot hints at one power', "return S+'The hen pecks! Be unseen, or be stone!';   // v5.12.3d", "return S+'The hen sees you! Be unseen, unseen!';"],
  /* v5.12.4 - Christopher's sixteen */
  ['Old Ben waits to be spoken to', "const HL_HUT_KEEPER={ hlroom_ben:'oldben',      // v5.12.4 (Christopher #1): Old Ben speaks first when the boys walk in, ringed\n                      hlroom_h2:'warmroost',", "const HL_HUT_KEEPER={ hlroom_h2:'warmroost',"],
  ['Old Ben moves at full speed', "  const T=(o&&o.kit==='oldben') ? hlBenClock(hlNow()) : hlNow(), sd=(o&&o.seed)||0;", "  const T=hlNow(), sd=(o&&o.seed)||0;"],
  ['Old Ben never stands still', "  const C=600, RUN=450, c=Math.floor(T/C), ph=T%C; return (c*RUN + Math.min(ph,RUN))*0.5;", "  return T*0.5;"],
  ['Old Ben\u2019s clock jumps at the cycle end', "  const C=600, RUN=450, c=Math.floor(T/C), ph=T%C; return (c*RUN + Math.min(ph,RUN))*0.5;", "  const C=600, RUN=450, c=Math.floor(T/C), ph=T%C; return (c*C + Math.min(ph,RUN))*0.5;"],
  ['the parrot is nameless again', "text:'And that is my parrot, Petey. Very wise, that bird. When fed.'", "text:'And that is my parrot. Very wise, that bird. When fed.'"],
  ['the parrot speaks as Parrot', "{spkr:'Petey',cls:'',text:'Fed! Wise! Fed!'},", "{spkr:'Parrot',cls:'',text:'Fed! Wise! Fed!'},"],
  ['Ben\u2019s bed is just a bed', "m.obj('hlbenbed',B[0],B[1],{id:'benbed', solid:true, interact:'hlBenBed', baseY:(B[1]+2)*TILE});", "m.obj('hlbenbed',B[0],B[1],{id:'benbed', solid:true, baseY:(B[1]+2)*TILE});"],
  ['Ben\u2019s bed has no button', "    if(o.interact==='hlBenBed') return 'USE';", ""],
  ['Ben says nothing at his bed', "  if(o.interact==='hlBenBed'){ try{ hlRingObj('hl_oldben'); }catch(e){} openDialog([{spkr:'Old Ben',cls:'',text:'Sorry lads, that bed is mine alone.'}]); return; }", "  if(o.interact==='hlBenBed'){ return; }"],
  ['Ben lets them sleep in it', "  if(o.interact==='hlBenBed'){ try{ hlRingObj('hl_oldben'); }catch(e){} openDialog([{spkr:'Old Ben',cls:'',text:'Sorry lads, that bed is mine alone.'}]); return; }", "  if(o.interact==='hlBenBed'){ hlRestStart(h,o); return; }"],
  ['the boys do not name Owl Town to Strongknot', "    {spkr:'Axel',cls:'bram',text:'to help support Owl Town and help us get them back.'},\n", ""],
  ['orange is gone from the pot', "['red','#c8322a'],['orange','#ee8a22'],['blue','#2454c8']", "['red','#c8322a'],['blue','#2454c8']"],
  ['grey is gone from the pot', "['brown','#7a4a1e'],['grey','#8d9299'],['white','#ffffff']", "['brown','#7a4a1e'],['white','#ffffff']"],
  ['the pot did not grow', "width:256px;height:112px;", "width:216px;height:112px;"],
  ['the rubber stays where the grey pencil is', "left:194px;bottom:34px;width:20px;height:44px;", "left:154px;bottom:34px;width:20px;height:44px;"],
  ['an orange drawing is A orange drawing', "  const art=/^[aeiou]/.test(main)?'An ':'A ';", "  const art='A ';"],
  ['the west benches are missing', "    for(const ty of [4,6]){ m.obj('hllongbench',1,ty,{span:3, side:'W'}); for(let bx=1;bx<=3;bx++) m.obj('blocker',bx,ty,(bx===3)?{interact:'hlBench', side:'W'}:{side:'W'}); }", ""],   // re-aimed v5.12.4a
  ['the west benches are walked through', "    for(const ty of [4,6]){ m.obj('hllongbench',1,ty,{span:3, side:'W'}); for(let bx=1;bx<=3;bx++) m.obj('blocker',bx,ty,(bx===3)?{interact:'hlBench', side:'W'}:{side:'W'}); }", "    for(const ty of [4,6]){ m.obj('hllongbench',1,ty,{span:3, side:'W'}); }"],   // re-aimed v5.12.4a
  ['the bench ends do not answer SIT', "(bx===3)?{interact:'hlBench', side:'W'}:{side:'W'}", "{side:'W'}"],   // re-aimed v5.12.4a
  ['the barrel is back in the bench front', "    fx('barrel',1,8,{});", "    fx('barrel',1,7,{});"],
  ['Honeypaw cuts through the benches', "    if(Math.abs(ape.py-wy)>1){ if(Math.abs(ape.px-MX)>1) pts.push([MX, ape.py]); pts.push([MX, wy]); }\n    pts.push([wx, wy]);", "    pts.push([wx, wy]);"],
  ['Honeypaw goes down the wrong column', "  const MX=5*TILE;\n  if(!ape._route", "  const MX=3*TILE;\n  if(!ape._route"],
  ['no SIT button at the benches', "    if(o.interact==='hlBench') return 'SIT';", ""],
  ['SIT does nothing', "  if(o.interact==='hlBench'){ hlBenchSit(h,o); return; }", "  if(o.interact==='hlBench'){ return; }"],
  ['the meal is never ticked', "  if(G.hpMeal){ try{ updateHlMeal(map, ape); }catch(e){ G.hpMeal=null; G.frozen=false; } return; }", ""],
  ['the boys never sit on the bench', "      for(const h of [b,f]){ h.dir='up'; h.moving=false; h.walk=0; h.cutScale=0.92; }", "      for(const h of [b,f]){ h.dir='up'; h.moving=false; h.walk=0; }"],   // re-aimed v5.12.4a
  ['Honeypaw serves from the middle of the bench', "serve:[ (side==='W')?3:7, row+1 ] };", "serve:[ (side==='W')?2:8, row+1 ] };"],
  ['she asks for two coins', "const HL_MEAL={ cost:1, cook:60 };", "const HL_MEAL={ cost:2, cook:60 };"],
  ['she never goes to the stove', "    if(hlHpLeg(ape, ape._homeX, ape._homeY, 1.0)){ ape.facing='up'; ape.busy=true; q.ph='cook'; q.t=0; }", "    { ape.facing='up'; ape.busy=true; q.ph='cook'; q.t=0; }"],
  ['the plates are not carried', "    if(q.t>=HL_MEAL.cook){ q.ph='bring'; q.t=0; ape.busy=false; ape.carryV='plate'; }", "    if(q.t>=HL_MEAL.cook){ q.ph='bring'; q.t=0; ape.busy=false; }"],
  ['the plates are not painted', "  if(o && o.carryV){ try{ drawCarryTray(sx, sy+1, o.carryV); }catch(e){} }   // v5.12.4 (Christopher #8): Honeypaw's plates\n", ""],
  ['the meal is free', "      G.coins=Math.max(0,(G.coins||0)-HL_MEAL.cost); try{ updateStats&&updateStats(); Sound.coin&&Sound.coin(); }catch(e){}\n      for(const h of heroes()){ h.hearts=h.max; h.downed=false; h.downT=0; }", "      for(const h of heroes()){ h.hearts=h.max; h.downed=false; h.downT=0; }"],
  ['the meal heals nothing', "      for(const h of heroes()){ h.hearts=h.max; h.downed=false; h.downT=0; }\n      try{ updateStats&&updateStats(); Sound.chime&&Sound.chime(); fxPop(b.x+8,b.y-8", "      try{ updateStats&&updateStats(); Sound.chime&&Sound.chime(); fxPop(b.x+8,b.y-8"],
  ['the boys stay on the bench', "    b.x=ex*TILE; b.y=(q.row+1)*TILE; f.x=ex2*TILE; f.y=(q.row+1)*TILE;\n    for(const h of [b,f]){ h.cutScale=1; h.dir='down'; }", ""],   // re-aimed v5.12.4a
  ['she serves the skint', "      const skint=(G.coins||0)<HL_MEAL.cost;", "      const skint=false;"],
  ['pie is stew', "  q.dish=dish; q.ph='fetch'; q.t=0;", "  q.dish='stew'; q.ph='fetch'; q.t=0;"],
  ['an old kitchen keeps its barrel in the way', "  if(s.maps && s.maps.hlroom_h6 && _verLt(s.gv,'5.12.4')){ delete s.maps.hlroom_h6; }", ""],
  ['the birds fly every ten seconds', "const ROOK_FLY={ every:1800, dur:300 };", "const ROOK_FLY={ every:600, dur:300 };"],
  ['the same bird flies every time', "  const o=perches[Math.floor(T/ROOK_FLY.every)%perches.length], P=hlRookPerchPos(o), k=ph/ROOK_FLY.dur;", "  const o=perches[0], P=hlRookPerchPos(o), k=ph/ROOK_FLY.dur;"],
  ['the bird is always in the air', "  const T=G.time||0, ph=T%ROOK_FLY.every; if(ph>=ROOK_FLY.dur) return null;", "  const T=G.time||0, ph=T%ROOK_FLY.dur;"],
  ['the bird never leaves the perch', "  const w=Math.min(1, k/0.12, (1-k)/0.12);", "  const w=0;"],
  ['the bird does not come back', "  const w=Math.min(1, k/0.12, (1-k)/0.12);", "  const w=Math.min(1, k/0.12);"],
  ['two birds on one perch', "  const fl=hlRookFlyer(); if(fl && fl.o===o) return;                                   // v5.12.4: this one is in the air\n", ""],
  ['the perched birds never look about', "  const look=((Math.floor(T/70)+sd*3)%5===0) ? -1 : 1;", "  const look=1;"],
  ["the flying bird is not painted", "  try{ drawRookFlight(); }catch(e){}\n", ""],   // re-aimed v5.14.0
  ['no wings on the flyer', "  if(flap){ g.fillStyle='#24304c'; g.beginPath(); g.ellipse(bx+0.4,by-1.2-Math.abs(flap),2.2,1.2,0,0,7); g.fill(); }\n", ""],
  ['the dark is not painted', "  try{ drawHlRestDark(); }catch(e){}                                   // v5.12.4 (Christopher #10): Nestwarden's nap - black, with zzz drifting up it\n", ""],
  ['no zzz on the dark', "    g.fillText('z z z', NW*0.5+(i-1)*34, NH*0.5-k*60-i*8); }", "    }"],
  ['the dark stays after waking', "  const q=G.hlRest; if(!q || q.ph!=='dark') return;", "  const q=G.hlRest; if(!q) return;"],
  ['Inkpaw does not carry the scene on', "            {spkr:'Inkpaw',cls:'',text:'The Laws of the Apes? Toot in Owl Town collects old books.'},\n            {spkr:'Inkpaw',cls:'',text:'Maybe he has them. Visit Toot and tell us what you find out!'}]; }", "            ]; }"],
  ['the guards have no staffs', "  guard: { hunch:true, staff:true, fur:'#514027',", "  guard: { hunch:true, fur:'#514027',"],
  ['the staff has no bandaging', "  g2.fillStyle='#f2efe6'; g2.fillRect(x-1.7, by-12.6, 3.4, 4.8);                         // the bandaging at the grip\n", ""],   // re-aimed v5.12.4a
  ['no staff front on', "    if(P.staff && sgn>0) LX_staff(g2, HX+1.4, by);                             // v5.12.4 (Christopher #12): in the right hand\n", ""],
  ['no staff side on', "    if(P.staff) LX_staff(g2, cx+6.4+sway, by);                                 // v5.12.4 (Christopher #12)\n", ""],
  ['Toot keeps the climbing line', "    {spkr:'Toot',cls:'',text:'Good luck, my friends.'}];", "    {spkr:'Toot',cls:'',text:'Good luck, my friends.'},{spkr:'Toot',cls:'',text:'Take the Laws of the Apes. You have some climbing to do, my friends.'}];"],
  ['Toot does not name the clerk', "    {spkr:'Toot',cls:'',text:'To enter the Ape Trials you must register with Inkpaw, the town clerk.'},\n", ""],
  ['Aldric asks to be told again', "           {spkr:'Sir Aldric',cls:'',text:'and keep me informed!'}];", "           {spkr:'Sir Aldric',cls:'',text:'and keep me informed!'},{spkr:'Sir Aldric',cls:'',text:'Then come back to me.'}];"],
  ['the combined scene is the old catch-up', "    pages=[{spkr:'Arlo',cls:'finn',text:'We met the Council. They can\\u2019t decide anything!'},", "    pages=[{spkr:'Arlo',cls:'finn',text:'Sir Aldric! We rode the lift. There is a village up there.'},"],
  ['the law stage keeps the come-back line', "              {spkr:'Sir Aldric',cls:'',text:'and keep me informed!'}],\n       hint:[{spkr:'Sir Aldric',cls:'',text:'Back up to old Inkpaw, lads. And keep me informed!'}]}", "              {spkr:'Sir Aldric',cls:'',text:'and keep me informed!'},{spkr:'Sir Aldric',cls:'',text:'Then come and tell me, and I shall tell you something worth knowing.'}],\n       hint:[{spkr:'Sir Aldric',cls:'',text:'Back up to old Inkpaw, lads. And keep me informed!'}]}"],
  ['the book has no GIVE in the pack', "name:'The Laws of the Apes',emoji:'\\uD83D\\uDCD6',n:1,acts:['use','give']", "name:'The Laws of the Apes',emoji:'\\uD83D\\uDCD6',n:1,acts:['use']"],
  ['GIVE from the pack does nothing', "  if(a==='give' && id==='apelaw'){ closePack(); hlGiveLaw(); return; }", "  if(a==='give' && id==='apelaw'){ closePack(); return; }"],
  ['the book is given to anyone', "  if(npc && npc.kit==='inkpaw' && G.flags.p2_hl_lawRead && !G.flags.p2_hl_registered){", "  if(G.flags.p2_hl_lawRead && !G.flags.p2_hl_registered){"],
  ['the giving is not ringed', "    if(p && p.length){ hlFaceBoys(npc); G._hlNudge='inkpaw'; openDialog(p, ()=>{ G._hlNudge=false; }); }", "    if(p && p.length){ hlFaceBoys(npc); openDialog(p); }"],   // re-aimed v5.12.5a
  /* v5.12.4a: the framed hut exits */
  /* RETIRED (v5.14.0 #7): the hut exit has no frame, no tunnel - the frame is painted over the opening */
  /* RETIRED (v5.14.0 #7): the hut exit has no frame, no tunnel - the frame does not stand past the opening */
  /* RETIRED (v5.14.0 #7): the hut exit has no frame, no tunnel - the frame has no lit lintel */
  /* RETIRED (v5.14.0 #7): the hut exit has no frame, no tunnel - the frame has one jamb */
  /* RETIRED (v5.14.0 #7): the hut exit has no frame, no tunnel - the opening is one tile wide */
  /* RETIRED (v5.14.0 #7): the hut exit has no frame, no tunnel - there is no threshold plank */
  ['the lookout opening has no strip', "    drawHlExitFrame(1*TILE,14*TILE, 15*TILE-HL_EXIT_H);", "    R(1*TILE,15*TILE-8,2*TILE,8,'#000000');"],   // re-aimed v5.14.1
  ['a TALK stamps them with the book still in the pack', "      return [{spkr:'Inkpaw',cls:'',text:'You found it? Then GIVE me the Laws from your pack, lads.'},\n              {spkr:'Inkpaw',cls:'',text:'Into my hands, and I will stamp you Challengers.', gest:'hands'}];\n", "      ;\n"],
  /* v5.12.4a: Christopher's fourteen */
  ['DF: the old hello', "  downfeather:'Well hello dears. I\\u2019m Downfeather - I mind all the little ones for the village.',", "  downfeather:'I\\u2019m Downfeather the Nestwarden. I mind the little ones.',"],
  ['DF: the yesterday line is back', "              {spkr:'Downfeather',cls:'',text:'Oh dear. You two look worn out - this can\\u2019t be easy on you.'},", "              {spkr:'Downfeather',cls:'',text:'Everybody worries about tomorrow.'},{spkr:'Downfeather',cls:'',text:'Oh dear. You two look worn out - this can\\u2019t be easy on you.'},"],
  ['DF: the rhythm line is back', "              {spkr:'Downfeather',cls:'',text:'Just be boys in here. OK?'},", "              {spkr:'Downfeather',cls:'',text:'Ape rhythm, loves. One long swing, then two quick.'},"],
  ['DF: no offer page', "              {spkr:'Downfeather',cls:'',text:'Here\\u2019s my offer. This room is yours. Nap in any bed whenever you need.'},", "              {spkr:'Downfeather',cls:'',text:'This room is yours. Nap in any bed whenever you need.'},"],
  ['babies walk through other beds', "    if(own && o.tx===own.tx && o.ty===own.ty && o.kind!=='ball') continue;                 // its own bed, and the bed's blocker", "    if(o.kind!=='ball' && (m.objects||[]).some(q=>q.kind==='hlbed'&&q.tx===o.tx&&q.ty===o.ty)) continue;"],   /* re-aimed v5.12.5a: skipping only the hlbed was equivalent - each bed has a solid blocker on its tile */
  ['babies walk through the blocks', "    else if(o.kind==='hlblocks'){ rx=o.tx*TILE-2;", "    else if(o.kind==='hlblocks'){ continue; rx=o.tx*TILE-2;"],
  ['babies walk through the ball', "    else if(o.kind==='ball'){ rx=", "    else if(o.kind==='ball'){ continue; rx="],
  ['a baby cannot leave its own bed', "    if(own && o.tx===own.tx && o.ty===own.ty && o.kind!=='ball') continue;", "    "],
  ['a baby the ball rolled into is trapped', "    if(S && cr>rx && cl<rx+rw && cb>ry && ct<ry+rh) continue;", "    "],
  ['the babies never go to a toy', "          if(!taken && hlBabyToySpot(m,toy)){ S.act=toy;", "          if(false){ S.act=toy;"],
  ['the babies never leave a toy', "            if(S.play>=HL_BABY_PLAY){", "            if(false){"],
  ['the babies play forever-ish', "const HL_BABY_SPEED=0.42, HL_BABY_PLAY=110;", "const HL_BABY_SPEED=0.42, HL_BABY_PLAY=1100;"],
  ['the ball is never patted', "              if(S.act==='ball' && p.o){ p.o.vx=(p.o.px<5*TILE)?0.9:-0.9;", "              if(false){ p.o.vx=(p.o.px<5*TILE)?0.9:-0.9;"],
  ['the babies are never ticked', "  try{ hlBabiesTick(G.map); }catch(e){}", "  "],
  ['the babies never climb back in', "      if(S.act==='bed'){ S.home=true; } }", "      } }"],
  ['the detour never ends', "      if(cands[k]===S){ e.det=null; e.detT=0; }", "      if(false){ }"],
  ['Honeypaw stays solid at her ovens', "  ape.tx=Math.round(ape.px/TILE); ape.ty=Math.round(ape.py/TILE);\n  const F=G.flags;", "  const F=G.flags;"],
  ['Honeypaw states the spit rule to anybody', "      if(perch) out.push({spkr:'Honeypaw',cls:'',text:'I do not thicken spit for just anybody.'},", "      if(true) out.push({spkr:'Honeypaw',cls:'',text:'I do not thicken spit for just anybody.'},"],
  ['Honeypaw never states the spit rule', "      const perch=!!(F.p2_hl_greet_warmroost ||", "      const perch=false&&!!(F.p2_hl_greet_warmroost ||"],
  ['the spit score does not count as the Long Perch', " || (F.p2_hl_spitBest>0) ||", " ||"],
  ['no stools', "      for(const sx of xs){ const o={id:'hlstool_'+side+row+'_'+sx,", "      for(const sx of []){ const o={id:'hlstool_'+side+row+'_'+sx,"],
  ['the stools do not answer SIT', "else if(sx===inner) o.interact='hlBench';", ""],   // re-aimed v5.12.4a
  ['no diners', "        if(dine) o.diner=(sx===8)?'hldiner1':'hldiner2'; else if(sx===inner) o.interact='hlBench';", "        if(sx===inner) o.interact='hlBench';"],
  ['no meal on the diners bench', "if(bE6) bE6.diners=true;", "if(bE6) bE6.diners=false;"],
  ['the diners sit on row 3 again', "const xs=(side==='W')?[1,2]:[8,9], inner=(side==='W')?2:8, dine=(side==='E'&&row===4);", "const xs=(side==='W')?[1,2]:[8,9], inner=(side==='W')?2:8, dine=false; if(side==='E'&&row===4){ for(const sx of xs) m.obj('hlstool',sx,3,{solid:true,diner:(sx===8)?'hldiner1':'hldiner2'}); continue; }"],
  ['the diner is not drawn', "  if(o && o.diner) drawHlDiner(sx,sy,o);", "  "],
  ['the diners stand', "g.translate(sx+8, sy+TILE); g.scale(1,0.8);", "g.translate(sx+8, sy+TILE); g.scale(1,1);"],
  ['the diners never talk', "  const turn=Math.floor(T/150)%2, talking=(turn===ix) && (T%150)<70;", "  const turn=Math.floor(T/150)%2, talking=false;"],
  ['the diners talk at once', "  const turn=Math.floor(T/150)%2, talking=(turn===ix) && (T%150)<70;", "  const turn=Math.floor(T/150)%2, talking=(T%150)<70;"],
  ['the boys sit on the bench top again', "b.x=q.seats[0][0]*TILE; b.y=(q.row+1)*TILE+1; f.x=q.seats[1][0]*TILE; f.y=(q.row+1)*TILE+1;", "b.x=q.seats[0][0]*TILE; b.y=q.row*TILE; f.x=q.seats[1][0]*TILE; f.y=q.row*TILE;"],
  ['the boys get down onto the stools', "    const ex=(q.side==='W')?4:6, ex2=5;", "    const ex=(q.side==='W')?1:8, ex2=(q.side==='W')?2:9;"],
  ['the staff is full height', "  const H=21.6, W=3.0, P=H*0.11;", "  const H=36, W=3.0, P=H*0.11;"],
  ['the staff is full thickness', "  const H=21.6, W=3.0, P=H*0.11;", "  const H=21.6, W=3.8, P=H*0.11;"],
  ['no spear point', "  g2.fillStyle='#9aa3b0'; g2.beginPath(); g2.moveTo(x, by-H-P-0.6);", "  g2.fillStyle='#9aa3b0'; g2.beginPath(); if(0) g2.moveTo(x, by-H-P-0.6);"],
  ['a long spear point', "  const H=21.6, W=3.0, P=H*0.11;", "  const H=21.6, W=3.0, P=H*0.4;"],
  ['the TelePost is east of the door', "return {x: h.x-(s.x-h.x), y: s.y}; })();", "return {x: s.x+10, y: s.y}; })();"],
  ['the TelePost arrival step is by the lift', "  m._tpTile=[Math.floor(LX_TELEPOST.x/TILE), Math.floor(LX_TELEPOST.y/TILE)+1];", "  m._tpTile=[40,73];"],
  ['Mo says nothing of the cog', "    if(F.p2_hl_knotTold && !F.p2_hl_registered && !F.p2_hl_gearAsked && !F.p2_hl_hoistGear){", "    if(false){"],
  ['Mo speaks of it before Strongknot', "    if(F.p2_hl_knotTold && !F.p2_hl_registered && !F.p2_hl_gearAsked && !F.p2_hl_hoistGear){", "    if(!F.p2_hl_registered && !F.p2_hl_gearAsked && !F.p2_hl_hoistGear){"],
  ['Mo is offhand', "        {spkr:'Tinker Mo',cls:'',text:'I\\u2019d be honoured to help if and when I can. Just let me know!'}", "        {spkr:'Tinker Mo',cls:'',text:'Maybe.'}"],
  ["nobody asks who Longsight is", "  let pages=hlWhoIsLongsight(o.kit, hlLongsightAside(o.kit, hlIntro(o.kit, hlSay(o.kit))));", "  let pages=hlLongsightAside(o.kit, hlIntro(o.kit, hlSay(o.kit)));"],   // re-aimed v5.15.0
  ['they ask every time', "  if(F.p2_hl_metLongsight || F.p2_hl_lsAsked) return pages;", "  if(F.p2_hl_metLongsight) return pages;"],
  ['they ask after meeting her', "  if(F.p2_hl_metLongsight || F.p2_hl_lsAsked) return pages;", "  if(F.p2_hl_lsAsked) return pages;"],
  ['they ask when they named her themselves', "  if(!pages.some(p=>p.spkr!=='Arlo' && p.spkr!=='Axel' && /Longsight/.test(p.text||''))) return pages;", "  if(!pages.some(p=>/Longsight/.test(p.text||''))) return pages;"],
  ['the answer goes past a question page', "  const last=pages[pages.length-1]; if(last.opts) return pages;", "  const last=pages[pages.length-1];"],
  ['Ben says the old line', "                {spkr:'Old Ben',cls:'',text:'See the land west of my hut?'},", "                {spkr:'Old Ben',cls:'',text:'West of my hut. Vegetables. I am too old to clear it.'},"],
  ["the garden is the old size", "const BEN_GARDEN={ x0:28,", "const BEN_GARDEN={ x0:25,"],   // re-aimed v5.15.0
  ["one row of beds", "rows:[17,18,19], req:[17,18],", "rows:[17,18,19], req:[17],"],   // re-aimed v5.15.0
  ['no blue dots', "  g.strokeStyle='#2f7fe0'; g.lineWidth=1.6;", "  g.strokeStyle='#e03a2a'; g.lineWidth=1.6;"],
  ["trees stand on the margin", "if(hlBenGardenMargin(t.x,t.y) || hlCaveWay(t.x,t.y)){", "if(hlCaveWay(t.x,t.y)){"],   // re-aimed v5.15.2
  ['a press at a tree talks to the bed underfoot', "    if(h.kind==='bram'){ const tr=map.objAt(ft.x,ft.y); if(tr && (tr.kind==='tree'||tr.kind==='fallentree') && !tr.gone){ doAttack(h,false); return; } }", "    "],
  ['the shovel goes back after one bed', "      if(tgt){ if(tgt.kind!=='benbed' && tgt.kind!=='hwgrit') G.held=null; startDig(h,tgt); return; }", "      if(tgt){ G.held=null; startDig(h,tgt); return; }"],   // re-aimed v5.13.0
  ['the shovel stays out after the last bed', "    if(G.held && G.held.id==='shovel' && !(G.map.objects||[]).some(x=>x.kind==='benbed'&&!x.gone)) G.held=null;", "    "],
  ['Axel needs his Stone again', "text:'I need my stone powers for this.'}]); return; }   // v5.12.4a (Christopher #13)", "text:'I need my Stone for this.'}]); return; }"],
  ["the beam is already out", "  if(K.roll<1 && _doorsOpen){ K.roll=Math.min(1, K.roll+1/HL_BEAM_ROLL);", "  if(K.roll<1 && _doorsOpen){ K.roll=1;"],   // re-aimed v5.14.0
  ['Strongknot speaks before it has rolled', "  K.t++; if(K.t<30 || K.roll<1) return;", "  K.t++; if(K.t<30) return;"],
  ["the beam rolls the wrong way", "(1-e)*70 };", "-(1-e)*70 };"],   // RE-AIMED (v5.14.6)
  ["old garden saves are kept", "  if(s.maps && s.maps.hlground && (s.maps.hlground.o||[]).some(p=>p&&p.ben&&", "  if(false && (s.maps.hlground.o||[]).some(p=>p&&p.ben&&"],   // re-aimed v5.15.0
  ['old garden saves lose the sowing', "o.state=(F.p2_hl_benSown||F.p2_hl_gum)?'seeded':'empty';", "o.state='empty';"],
  /* v5.12.5: Christopher's ten */
  ['the doors do not open for the walk down', "  LX_LIFT.st='godownopen'; LX_LIFT.t=0; LX_LIFT.t2=0; LX_LIFT.dinged=false;", "  LX_LIFT.st='godown'; LX_LIFT.t=0; LX_LIFT.t2=0; LX_LIFT.dinged=false;"],
  ['the car never sinks at the top', "      LX_LIFT.st='topsinking'; LX_LIFT.t=0; LX_LIFT.rise=0; Sound.step&&Sound.step(); }", "      if(G.maps && G.maps.hlground) hlDescend(); }"],
  ['the needle swings on its own clock again', "    if(LX_LIFT.st==='topsinking'||LX_LIFT.st==='topgone') return 1 - (LX_LIFT.rise||0);", "    if(LX_LIFT.st==='topclosing') return 1 - Math.min(1,(LX_LIFT.t2||0)/0.5);"],
  ['the sinking car is not painted', "(LX_LIFT.st==='toparriving' || LX_LIFT.st==='topsinking' || LX_LIFT.st==='topgone')", "(LX_LIFT.st==='toparriving')"],
  ['the floor car starts far above the frame', "    G.hlLift.cart=HL_ARRIVE_C0;", "    G.hlLift.cart=-1;"],
  ['the floor needle starts at the platform', "  if(arriving){ HL_DIAL.v=0;", "  if(arriving){ HL_DIAL.v=1;"],
  ['the floor needle runs backwards', "    HL_DIAL.v = -k;", "    HL_DIAL.v = k;"],
  ['the hand-over leaves the boards lift mid-trip', "    try{ LX_LIFT.st='idle'; LX_LIFT.t=0; LX_LIFT.t2=0; LX_LIFT.rise=0; LX_LIFT.doors=0; LX_LIFT.dinged=false; }catch(e){}", ""],
  ['a trip down left in the air resumes on the boards', "  try{ if(/^(godownopen|godown|topclosing|topsinking|topgone)$/.test(LX_LIFT.st)){", "  try{ if(false){"],
  ['the boards frame runs on after the hand-over', "  if(!LXM) return;   // v5.12.5", "  //"],
  ["the seed packet stays out", "for(const hh of heroes()) hh.seeds=0;", "for(const hh of []) hh.seeds=0;"],   // re-aimed v5.14.0
  ['the box is flat again', "  drawPillarBox(ctx, sx+8, sy+TILE, ", "  ctx.fillStyle='#b3261d'; ctx.fillRect(sx+3,sy+1,10,15); if(0) drawPillarBox(ctx, sx+8, sy+TILE, "],
  ['the box has a square foot', "g.ellipse(cx,foot,rx,ry,0,Math.PI,0,true); g.lineTo(cx+rx,top);", "g.lineTo(cx+rx,foot); g.lineTo(cx+rx,top);"],
  ['the box has no dome', "  g.beginPath(); g.ellipse(cx,top-0.6,rx,4.6,0,Math.PI,0); g.closePath(); g.fill();", ""],
  ['the box drum is flat red', "  g.fillStyle=drum(cx-rx,cx+rx,'#6e150f','#c2342a','#e8645a','#b3261d','#5a110c');", "  g.fillStyle='#b3261d';"],
  ['Strongknot asks for the beam she has', "const need=(!F.p2_hl_hoistBeam && !F.p2_hl_hoistGear) ? 'the beam and cog' : (!F.p2_hl_hoistBeam ? 'the beam' : 'the cog');", "const need='the beam and cog';"],
  ['the exits are a whole tile deep again', "const HL_EXIT_H=8;", "const HL_EXIT_H=16;"],
  ['the spit lands past the spittoon again', "function hlSpitAimMouth(S){ if(S && S.land>=21){", "function hlSpitAimMouth(S){ if(false){"],
  ['the cheer comes on the hit', "  if(S.land>=21){ G.spitRing=(G.time||0)+48; S.ringWait=HL_SPIT_RING_WAIT;", "  if(false){ G.spitRing=(G.time||0)+48; S.ringWait=HL_SPIT_RING_WAIT;"],
  ['the brass does not rock', "G.spitRing=(G.time||0)+48; S.ringWait=HL_SPIT_RING_WAIT;", "S.ringWait=HL_SPIT_RING_WAIT;"],
  ['the cheer never comes', "  if(!S.fly){ if(S.ringWait>0 && --S.ringWait===0) spitLanded(S); return; }", "  if(!S.fly){ return; }"],
  ['the speaking ring goes out mid-page', "o.ringT=Math.max(o.ringT||0, 40);", ""],
  ["Mo does not walk to the drum", "    hlStepGo(mo,px(HL_MO_FIT.to),HL_MO_SP,'right'),\n", ""],   // RE-AIMED (v5.14.7)
  ["the cog is on the drum before she brings it", "    G._moFitting=true;                                                   //", "    //"],   // RE-AIMED (v5.14.7)
  ["the cog is painted while she carries it", "if(GEAR && !(G._moFitting && (G.hlPlay || G.moWalk || (Dialogue && Dialogue.active)))){", "if(GEAR){"],   // RE-AIMED (v5.14.7)
  ['Mo vanishes as she says goodbye', "(!!F.p2_hl_moGone && !G._moLeaving)", "!!F.p2_hl_moGone"],
  ["Mo never walks out", "    hlStepGo(mo,out,HL_MO_SP),\n", ""],   // RE-AIMED (v5.14.7)
  ['an npc falls through into the football', "/* v5.12.5 (Christopher #8): Tinker Mo, walking in the Hoist House */ else if(o.rest==='sit'", "// v5.12.5 broken else if(o.rest==='sit'"],
  ['the Sky Tree foot is red-brown again', "const HL_SKY_BARK_FLOOR={ body:'#57685a',", "const HL_SKY_BARK_FLOOR={ body:'#4a2a1e',"],
  ['the Hollow door has no button', "    if(o.interact==='hlHollow') return (", "    if(o.interact==='hlHollowX') return ("],
  ["the Hollow door never says OPEN", "(G.flags&&G.flags.p2_hl_hwOpened)?'ENTER':'LOOK'", "'LOOK'"],   // re-aimed v5.15.0
  ['the Hollow\'s lamps have no button', "  for(const [x,y] of HW.lamps) m.obj('pipetorch',x,y,{interact:'lighttorch', lit:false, hw:true});", "  for(const [x,y] of HW.lamps) m.obj('pipetorch',x,y,{lit:false, hw:true});"],   // re-aimed v5.13.0: the mirrors are gone
  /* ---- v5.12.5a ---- */
  ['a boy\'s page rings Oakhide again', "    if(G._hlNudge==='inkpaw'){ const q=hlClerkWhere(); if(q) return {x:q.x, y:q.y, k:1}; }", ""],
  ['Inkpaw speaks first in the chamber again', "  if(F.p2_hl_keyTold && !F.p2_hl_hollowKey) return;", ""],
  ['Inkpaw never says every ape trusts Longsight', "but I dare say every Ape trusts Longsight.", "but I could not say."],
  ['the trust stage is never reached', "if(F.p2_hl_keyTrust) return 'trust';", ""],
  ['Greybrow never says yes', "If Longsight were here, then yes.", "No."],
  ['Muddyleaf\'s yes is not remembered', "F.p2_hl_muddyLS=true", "F.p2_hl_muddyLSx=true"],
  ['Oakhide and Inkpaw do not both say The Hollow', "            {spkr:'Inkpaw',cls:'',text:'The Hollow!'},\n", ""],
  ['the other one never sends them on', "  return [{spkr:nm,cls:'',text:'You should visit Longsight and speak to her.'}];\n}", "  return null;\n}"],
  ['Longsight never follows', "I will follow you.", "I will stay here."],
  ['she follows from too far back', "const HL_LS_TRAIL=12;", "const HL_LS_TRAIL=22;"],
  ['she treads on the second brother', "const HL_LS_TRAIL=12;", "const HL_LS_TRAIL=7;"],
  ['the road looks longer half way over a bridge', "    try{ L=hlRouteLeft(lead.x+8, lead.y+16, 'council'); }catch(e){}", "    try{ const r=hlRouteTo(lead.x+8, lead.y+16, 'council'); L=r?r.L:null; }catch(e){}"],
  ['the distance left is measured from the nearest deck\'s door only', "  const P=r.pts; let best=Infinity, tail=r.L;\n  for(let k=0;k+1<P.length;k++){", "  const P=r.pts; let best=Infinity, tail=r.L;\n  for(let k=0;k+1<P.length && k<1;k++){"],   /* v5.12.5a: (off + lg + tail) was an equivalent mutant on a straight road */
  ['she never stops them', "      else if(L>S.best+HL_LS_STRAY && !Dialogue.active) hlLsWrongWay(); } }", "      } }"],
  ['she stops them but leaves them there', "if(P&&L){ L.lead.x=P.lx; L.lead.y=P.ly; L.follow.x=P.fx; L.follow.y=P.fy; LX_TRAIL.length=0; }", ""],
  ['the TelePost is not the wrong way', "if((n0 && (n0.t==='tp'||n0.t==='zip'||n0.t==='hut'))", "if((n0 && (n0.t==='zip'||n0.t==='hut'))"],
  ['the house runs on G.time again', "const T=G._chimpT||0, out=[], W=22*16, hush=!!G._councilHush;", "const T=G.time||0, out=[], W=22*16, hush=!!G._councilHush;"],
  ['the house never hushes', "const T=G._chimpT||0, out=[], W=22*16, hush=!!G._councilHush;", "const T=G._chimpT||0, out=[], W=22*16, hush=false;"],
  ['the house clock never runs', "if(G.mapName==='hlroom_council' && !G._councilHush) G._chimpT=(G._chimpT||0)+1;", ""],
  ['Inkpaw says nothing of the quiet', "Oh my. What’s happened? I have never seen it this quiet in the Council!", "Hello."],
  ['she never reaches the box', "  if(C.ph==='in'){ if(walk(ls, HL_LSC.box[0], HL_LSC.box[1], 0.8)){", "  if(C.ph==='in'){ if(walk(ls, HL_LSC.door[0], HL_LSC.door[1], 0.8)){"],
  ['Greybrow does not thank her', "      openDialog([{spkr:'Greybrow',cls:'',text:'Thank you Longsight.'}]); } return; }", "      } return; }"],
  ['both hand over at once', "if(walk(gb, HL_LSC.home.greybrow[0], HL_LSC.home.greybrow[1], 0.7)){ home(gb); C.ph='muddy'; }", "home(gb); C.ph='muddy';"],
  ['Arlo does not turn to Axel', "if(a&&x){ a.dir=(x.x>a.x)?'right':'left'; x.dir=(a.x>x.x)?'right':'left'; }", ""],
  ['the room stays hushed after', "G._lsC=null; G._councilHush=false; G.frozen=false; for(const h of [G.finn,G.bram])", "G._lsC=null; G.frozen=false; for(const h of [G.finn,G.bram])"],
  ["Inkpaw stays in the chamber", "  if(G.mapName==='hlroom_council' && o && (o.to==='highline' || !G.maps[o.to] || /^highline/.test(o.to||''))) G._hlInkOutPending=true;", ""],   // re-aimed v5.14.0
  ['Inkpaw comes out with no beat', "const HL_INK_OUT_WAIT=24;", "const HL_INK_OUT_WAIT=0;"],
  ['Inkpaw never gets home', "  if(d<1){ G._hlInkWalk=null; return; }", "  if(d<0){ G._hlInkWalk=null; return; }"],
  ['talk looks for Inkpaw at home while he walks', "  if(G._hlInkWalk) return {x:G._hlInkWalk.x, y:G._hlInkWalk.y};   // v5.12.5a (#4)", ""],
  /* RETIRED (v5.14.0 #7): the hut exit has no frame, no tunnel - the black is the inner half again */
  ['a mid-handover save strands the claimants', "&& o.px!=null){\n      o.px=null; o.py=null; o.baseY=(o.ty+1)*TILE; o.facing='down';", "&& o.px!=null){\n      o.facing='down';"],
  /* RETIRED (v5.14.1): the exits have no tunnel - Toot's door has no tunnel again */
  /* RETIRED (v5.14.0 #7): the hut exit has no frame, no tunnel - there is no tunnel */
  /* ---- v5.13.0 (Christopher): the Wisdom Trial heals the Sky Tree; Part 2 ends in the Great Hall ---- */
  ['the Hollow is the old size', "const HOLLOW_W=20, HOLLOW_H=15;", "const HOLLOW_W=16, HOLLOW_H=15;"],
  ['the channel has no grit', "  HW.chan.forEach(([x,y])=>m.obj('hwgrit',x,y,{bed:'S', solid:false, dug:false}));", ""],
  ['the grit is laid before the stones', "  HW.rocks.forEach(([x,y],i)=>m.obj('boulder',x,y,{id:'hwrock'+i, hw:true}));\n  /* the grit: every bed tile, and the choked channel - dug with a shovel */\n  for(const k of HW_ROOTS) HW.beds[k].forEach(([x,y])=>m.obj('hwgrit',x,y,{bed:k, solid:false, dug:false}));", "  for(const k of HW_ROOTS) HW.beds[k].forEach(([x,y])=>m.obj('hwgrit',x,y,{bed:k, solid:false, dug:false}));\n  HW.rocks.forEach(([x,y],i)=>m.obj('boulder',x,y,{id:'hwrock'+i, hw:true}));"],
  ['the first steps down say nothing', "  if(!S.enter){ S.enter=1;", "  if(false){ S.enter=1;"],
  ['the jobs answer in the dark', "if(!m || G.mapName!=='hlhollow' || !S.seen) return null;   // the lamps first", "if(!m || G.mapName!=='hlhollow') return null;   // the lamps first"],
  ["the reveal never looks at the carving", "Somebody left it open.', look:'hwcarve'}", "Somebody left it open.'}"],   // re-aimed v5.15.0
  ['the reveal plays every time', "  if(!S.seen && m.objects.filter(o=>o.kind==='pipetorch'&&o.hw).every(o=>o.lit)){ S.seen=1;", "  if(m.objects.filter(o=>o.kind==='pipetorch'&&o.hw).every(o=>o.lit)){ S.seen=1;"],
  ['Arlo can crack stones', "      else add(o.tx,o.ty, B?'SMASH':'LOOK', {t:'rock',o}, 1); }", "      else add(o.tx,o.ty, 'SMASH', {t:'rock',o}, 1); }"],
  ['nobody calls for the other boy', "    if(!B){ hwTurn(h,'bram'); return true; }\n    hwCrack(h,a.o); return true; }", "    hwCrack(h,a.o); return true; }"],
  ['the diagonal stone will not crack', "  o.gone=true; o.solid=false; Sound.smash();\n  fxBurst(o.tx*TILE+8,o.ty*TILE+8,18", "  Sound.smash();\n  fxBurst(o.tx*TILE+8,o.ty*TILE+8,18"],
  ['the old shovel is never there', "  m.obj('hwprop',HW.shovel[0],HW.shovel[1],{id:'hwshovel', part:'shovel', solid:false});", ""],
  ['grit digs without a shovel', "add(o.tx,o.ty, hwHasShovel()?'DIG':'LOOK', {t:'grit',o}, 3);", "add(o.tx,o.ty, 'DIG', {t:'grit',o}, 3);"],
  ['a dug square stays grit', "    o.dug=true; G.dig=null; Sound.pickup(); fxPop(o.tx*TILE+8,o.ty*TILE,o.bed==='S'?'Clear!':'Soil!','#c9a24a');", "    G.dig=null; Sound.pickup(); fxPop(o.tx*TILE+8,o.ty*TILE,o.bed==='S'?'Clear!':'Soil!','#c9a24a');"],
  ['a root lifts without the Stone', "      C.push({x:r.tip[0],y:r.tip[1], label:(B&&pow&&!pinned)?'LIFT':'LOOK', act:{t:'root',k,pinned}, pri:2}); }", "      C.push({x:r.tip[0],y:r.tip[1], label:(B&&!pinned)?'LIFT':'LOOK', act:{t:'root',k,pinned}, pri:2}); }"],
  ['the tip stays on the floor while carried', "  if(S.carry && G.bram){ const r=S[S.carry]; r.tip=[(G.bram.x+8)/TILE-0.5, (G.bram.y+12)/TILE-0.5]; }", ""],
  ['LAY on a bed full of stones', "  return hwBedReady(k) && Math.hypot(cx-(H[0]+0.5), cy-(H[1]+0.5)) <= 2.2; }", "  return Math.hypot(cx-(H[0]+0.5), cy-(H[1]+0.5)) <= 2.2; }"],
  ['the Stone ending keeps the root up', "          if(G.mapName==='hlhollow'){ try{ if(hwS().carry) hwDropRoot(h,true); }catch(e){} }", ""],
  ['a laid root stays where it was carried', "  const S=hwS(), r=S[k]; r.laid=1; r.tip=HW.home[k].slice(); S.carry=null;", "  const S=hwS(), r=S[k]; r.laid=1; S.carry=null;"],
  ['packing wants only one square', "        if((r.pk&7)===7){ r.pack=1;", "        if((r.pk&1)===1){ r.pack=1;"],
  ['the rockfall cracks without the Stone', "    if(o.id==='hwfall' && !S.stream) add(o.tx,o.ty, B?(pow?'SMASH':'LOOK'):'LOOK', {t:'fall',o}, 1);", "    if(o.id==='hwfall' && !S.stream) add(o.tx,o.ty, B?'SMASH':'LOOK', {t:'fall',o}, 1);"],
  ['the water runs straight past the grit', "function hwFlow(){ const S=hwS(); return !!S.stream && hwBedDug('S'); }", "function hwFlow(){ const S=hwS(); return !!S.stream; }"],
  ["the can is not named", "It\\u2019s the Great Ape\\u2019s own watering can. For the third rule!", "A can."],   // re-aimed v5.15.0
  ['the can is never drawn', "  for(const h of [G.finn,G.bram]){ if(!h) continue; const has=(S.can===h.kind); h.can=has; h._hwCan=has; }", ""],
  ['FILL from a dry basin', "add(o.tx+dx,o.ty, (S.can===h.kind && hwFlow() && !S.full)?'FILL':'LOOK', {t:'basin',o}, 4);", "add(o.tx+dx,o.ty, (S.can===h.kind && !S.full)?'FILL':'LOOK', {t:'basin',o}, 4);"],
  ["the can waters an unpacked bed", "if(hwOnBed(hh,k)>=0 && r.laid && r.pack && !r.water)", "if(hwOnBed(hh,k)>=0 && r.laid && !r.water)"],   // re-aimed v5.15.0
  ["the can never empties", "r.water=1; S.full=0; (G._hwDrink", "r.water=1; (G._hwDrink"],   // re-aimed v5.15.0
  ["the roots light without his Light", "(!S.stove&&!B&&pow)?'LIGHT':'LOOK'", "(!S.stove&&!B)?'LIGHT':'LOOK'"],   // re-aimed v5.15.0
  /* v5.15.0: retired - the heart lights before the roots are well (an unwatered root has drunk nothing, so the next check stops it too) */
  ["the heart wins nothing", "const F=G.flags; F.p2_hl_hwDone=true;", "const F=G.flags;"],   // re-aimed v5.15.0
  /* v5.15.0: retired - the roots never say magic again (Christopher #24: no silver, no magic line) */
  /* v5.15.0: retired - the waking stays in the cellar (it does, now, by design (#24)) */
  /* v5.15.0: retired - the silver ride is a basket ride (there is no silver ride (#24)) */
  ["Strongknot is not on the deck", "{spkr:'Strongknot',cls:'',text:'A harvest. I never thought I would hear those words again.'},", ""],   // re-aimed v5.15.0
  ['an amulet refills slowly in the Hollow', "if(G.mapName==='hlhollow') return 180;   /* v5.13.0", "if(false) return 180;   /* v5.13.0"],
  ['the boy you are not playing runs down', "      if(!(G.mapName==='hlhollow' && G.mode===1 && h!==G[G.active])) h.powT--;", "      h.powT--;"],
  ['the other boy follows straight after a SWITCH', "    if(Math.hypot(lead.x-f.x, lead.y-f.y) < TILE*6){ f.walk=0; f.moving=false; return; }", ""],
  ['he never follows again', "    G._hwStay=false; }\n", "    f.walk=0; f.moving=false; return; }\n"],
  ["a mirror-era Wisdom finds a wreck", "    S.stove=1; S.seen=1; S.carry=null; }", "    S.seen=1; S.carry=null; }"],   // re-aimed v5.15.0
  ["the old Hollow snapshot is laid over the new room", "if(s.maps && s.maps.hlhollow && _verLt(s.gv,'5.15.0')){ delete s.maps.hlhollow; }", ""],   // re-aimed v5.15.0
  ['the can goes home with the boys', "    if(S.can!=='wall'){ S.can='wall'; S.full=0; }", ""],
  ['the third Trial calls nobody', "  const F=G.flags; F.p2_hl_summoned=true; try{ setObjective&&setObjective(); }catch(e){}\n  return [{spkr:who,cls:'',text:'Wait. That makes all three Trials!'},", "  const F=G.flags; try{ setObjective&&setObjective(); }catch(e){}\n  return [{spkr:who,cls:'',text:'Wait. That makes all three Trials!'},"],
  ["the banner still says name a leader", ": left===0 ? 'Go to the Great Hall for the announcement.'", ": left===0 ? 'Name a leader of the High Line.'"],   // re-aimed v5.15.0
  ['Inkpaw does not cheer the third', "  if(n===3 && !F.p2_hl_nominated){ F.p2_hl_summoned=true;", "  if(false){ F.p2_hl_summoned=true;"],
  /* v5.15.1: retired - the naming is a menu again (it is, by design: Christopher #1) */
  ["Arlo never names her", "text:'The one who never asked. We name Longsight!'}], ()=>", "text:'Her!'}], ()=>"],   // re-aimed v5.15.1
  ["her charge forgets the Great Owl", "Arlo. Axel. Go to the Great Owl of Owl Town.", "Arlo. Axel. Go home."],   // re-aimed v5.15.1
  ['the medals are never picked up again', "  if(F.p2_hl_support){ if(!F.p2_hl_partEnd) startHlFinale(); return; }", "  if(F.p2_hl_support) return;"],   // RE-AIMED (v5.13.1)
  ['the ceremony never ends Part 2', "  F.p2_hl_medals=true; F.p2_hl_seedGiven=true; F.p2_hl_partEnd=true;", "  F.p2_hl_medals=true; F.p2_hl_seedGiven=true;"],   // RE-AIMED (v5.13.1)
  ['the seed is not in the pack', "  if(F.p2_hl_seedGiven && !F.p2_hl_skyPlanted) list.push({id:'skyseed'", "  if(false) list.push({id:'skyseed'"],
  ["the banner forgets her charge", "? 'Go to Owl Town and tell the Great Owl.'", "? 'Return to Owl Town and tell Rusty.'"],   // RE-AIMED (v5.14.4)
  ['Brown Owl never hears it', "  if(o.id==='brownowl' && F.p2_hl_support){", "  if(o.id==='brownowl' && false){"],
  ['Owl Town calls her the Wise Owl again', "The Library is CLOSED. The Great Owl sleeps", "The Library is CLOSED. The Wise Owl sleeps"],
  ['the carved owl does not point at the door', "text:'The Great Owl is in there. Brown Owl keeps the door.'}", "text:'A big owl.'}"],
  ["the seed bed is not last", "  m.obj('hwskybed',HL_SKYBED[0],HL_SKYBED[1],{id:'hwskybed', interact:'hlSkyBed', solid:false, vhidden:true, baseY:(HL_SKYBED[1]+1)*TILE});\n", ""],   // re-aimed v5.14.0
  ["the plant is never seen", "o.vhidden=!(st==='growing'||st==='grown'||G._skyAway);", "o.vhidden=true;"],   // re-aimed v5.15.2
  ["Old Ben does not know the seed", "A Sky Tree seed! I have not held one in twenty years.", "A seed."],   // re-aimed v5.16.0
  ['the seed never grows', "    F.p2_hl_skyGrow=(F.p2_hl_skyGrow|0)+1;", ""],
  ["it grows no sword", "  F.p2_hl_skySword=true; G._skyAway={t:0};", "  G._skyAway={t:0};"],   // re-aimed v5.15.2
  ['Longsight suspects nobody', "              {spkr:'Longsight',cls:'',text:'I always thought his raiders did one last wicked thing.'},", ""],
  ['Longsight says it every time', "    if(F.p2_hl_hwSeenLS!==true && F.p2_hl_hw && F.p2_hl_hw.seen && !F.p2_hl_support){ F.p2_hl_hwSeenLS=true;", "    if(F.p2_hl_hw && F.p2_hl_hw.seen && !F.p2_hl_support){ F.p2_hl_hwSeenLS=true;"],
  ['the tree line every time', "  F.p2_hl_treeSaid[id]=true;\n  return [{spkr:L[0],cls:'',text:L[1]}].concat(out);", "  return [{spkr:L[0],cls:'',text:L[1]}].concat(out);"],
  ["the tree line after her charge", "  if(!out || !out.length || !hlTreeWell() || F.p2_hl_support) return out;", "  if(!out || !out.length || !hlTreeWell()) return out;"],   // re-aimed v5.15.0
  ['Slip comes a third time', "     waking roots and the Great Hall. She leaves the village after the second; next seen at the Big Owl (Part 3). */\n", "     waking roots and the Great Hall. She leaves the village after the second; next seen at the Big Owl (Part 3). */\n  if(n>=3 && !F.p2_hl_slip3) return 3;\n"],
  ["the birds follow her north again", "Your fish has gone down the lift. In a great hurry.", "Your fish has gone. My birds followed her. North."],   // re-aimed v5.15.2
  ['two hundred years again', "          {spkr:'Arlo',cls:'finn',text:'Twenty years shut, and somebody still has the key.'},", "          {spkr:'Arlo',cls:'finn',text:'Two hundred years shut, and somebody still has the key.'},"],
  ["a long line in the Hollow", "text:'Then let\\u2019s read it!'", "text:'Then let\\u2019s read it, all of it, every page, from the very first word to the very last one!'"],   // re-aimed v5.15.0
  ['the Hollow narrates', "    openDialog([{spkr:'Arlo',cls:'finn',text:'So dark down here. I can hardly see my feet.'},", "    openDialog([{spkr:'',cls:'',text:'So dark down here. I can hardly see my feet.'},"],
  /* ---- v5.13.1 (Christopher, 22 Dec): the Great Hall and the end of Part 2 ---- */
  ['the naming runs long again', "    {spkr:'Inkpaw',cls:'',text:'Arlo. Axel. By the Law, you name our leader.', gest:'point'},\n", "    {spkr:'Inkpaw',cls:'',text:'Arlo. Axel. By the Law, you name our leader.', gest:'point'},\n    {spkr:'Greybrow',cls:'',text:'Obviously me.'},\n"],
  ["the naming leads to no chant", "We name Longsight!'}], ()=>{ hlChantStart(); });", "We name Longsight!'}], ()=>{ });"],   // re-aimed v5.15.1
  ['nobody cheers in the chant', "  for(const o of m.objects) if(o.kind==='hlape' && o.kit!=='longsight') o.cheer=!!on;", ""],
  ['the chant never asks her', "    if(C.t>=HL_CHANT1){ C.ph='ask';", "    if(C.t>=HL_CHANT1*99){ C.ph='ask';"],
  ['she never realises', "      openDialog([{spkr:'Longsight',cls:'',text:'Me? You are calling for me?'},", "      openDialog([{spkr:'Longsight',cls:'',text:'Hm.'},"],
  ['she never walks to the chair', "    if(hlWalkLeg(ls, L[0]*TILE, L[1]*TILE, 0.75)) C.leg++;", ""],
  ['she never sits', "      G._hallWalk=null; ls.walkPh=0; F.p2_hl_nominated=true; F.p2_hl_seated=true; G._crestT=0;", "      G._hallWalk=null; ls.walkPh=0; F.p2_hl_nominated=true; G._crestT=0;"],
  ['the boys stay frozen after the chant', "    if(C.t>=HL_CHEER_T){ hlHallCheer(false); G._hallChant=null; G.frozen=false; hlFirstOrderScene(); }", "    if(C.t>=HL_CHEER_T){ hlHallCheer(false); G._hallChant=null; hlFirstOrderScene(); }"],
  ['no charge after the cheer', "    if(C.t>=HL_CHEER_T){ hlHallCheer(false); G._hallChant=null; G.frozen=false; hlFirstOrderScene(); }", "    if(C.t>=HL_CHEER_T){ hlHallCheer(false); G._hallChant=null; G.frozen=false; }"],
  ['the hall stays empty', "    for(const [k,x,y,f] of HL_HALL_GOERS)\n      hlApe(", "    for(const [k,x,y,f] of [])\n      hlApe("],
  ['a hut keeper stays home', "  ['coppergrip',15,4,'left'], ", ""],
  ['the visitors share the huts\u2019 ids', "{id:'hlhall_'+k, facing:f,", "{facing:f,"],
  ['the visitors never show', "  for(const o of map.objects) if(o.kind==='hlape' && o.hall) o.vhidden=!full;", ""],
  ['the huts never empty', "    if(away && !o._hallAway){ o._hallAway=true;", "    if(false && !o._hallAway){ o._hallAway=true;"],
  ['the huts never fill again', "    else if(!away && o._hallAway){ o._hallAway=false; o.vhidden=false;", "    else if(false){ o._hallAway=false; o.vhidden=false;"],
  ['the hall empties at her charge', "  return hlCeremonyNow() || (!!F.p2_hl_support && !F.p2_hl_partEnd);", "  return hlCeremonyNow();"],
  ['the hall never empties', "  return hlCeremonyNow() || (!!F.p2_hl_support && !F.p2_hl_partEnd);", "  return hlCeremonyNow() || !!F.p2_hl_support;"],
  ['the guards stay down the floor', "      const tx=(k==='oakhide')?8:13;\n      if(o.tx!==tx || o.ty!==4){", "      const tx=(k==='oakhide')?5:16;\n      if(o.tx!==tx || o.ty!==4){"],
  ['she starts on the chair', "      const tx=o.throne?10:HL_LS_WAIT[0], ty=o.throne?4:HL_LS_WAIT[1];", "      const tx=10, ty=4;"],
  ["she is never drawn in the chair", "o.throne=!!(F.p2_hl_seated||F.p2_hl_partEnd);", "o.throne=false;"],   // RE-AIMED (v5.14.4)
  ['the throne pass is skipped', "  if(o && o.throne && G.map && G.map.name==='hlroom_council'){ hlThroneApe(", "  if(false){ hlThroneApe("],
  ["her legs are not clipped at the seat", "g.beginPath(); g.rect(cx-34, cy-70, 68, 70); g.clip();", "g.beginPath();"],   // re-aimed v5.15.1
  ["the lamp-room has her back before the medals", "o.vhidden=hlHallGathered() || !!", "o.vhidden=hlCeremonyNow() || !!"],   // RE-AIMED (v5.14.4)
  ['the benches do not jump', "      if(G._hallCheer){ const hp=", "      if(false){ const hp="],
  ['the hall shouts nothing', "fxPop(x, y, 'LONGSIGHT!',", "fxPop(x, y, 'HOORAY!',"],
  ['an old save keeps the black card', "  if(_verLt(s.gv,'5.13.1') && s.flags && s.flags.p2_hl_partEnd){ s.flags.p2_hl_partEnd=false; G.flags.p2_hl_partEnd=false; }", ""],
  ['the banner does not send them back for the medals', "        : 'Go to the Great Hall. Longsight has something for you.';", "        : 'The apes are coming! Go to Owl Town and tell the Great Owl.';"],
  ['no medals in the pack', "  if(F.p2_hl_medals) list.push({id:'hlmedals'", "  if(false) list.push({id:'hlmedals'"],
  ['no ceremony after her charge', "           setTimeout(()=>{ if(hlRoomStill('hlroom_council')) startHlFinale(); }, 500); });", "           });"],
  ['the ceremony does not hold the boys', "  G.hlFinale={T:0}; G.frozen=true;", "  G.hlFinale={T:0};"],
  /* RETIRED (v5.14.1): captions, not boxes - the film no longer stops for words */
  ['no medal for Arlo', "  if(T>=HF_GIVE_A+HF_ON) hfMedal(115,192.6,t,true);", ""],   // re-aimed v5.14.1
  ['no seed in the ceremony', "text:'The very first seed harvested from the Sky Tree.'", "text:'And there we are, then.'"],   // re-aimed v5.14.1
  ['the ceremony never ends', "    if(T>=HF_END){ hlFinaleEnd(); return; }", ""],   // re-aimed v5.14.1
  ['the end leaves them frozen', "  const F=G.flags; G.hlFinale=null; G.frozen=false;", "  const F=G.flags; G.hlFinale=null;"],
  ['no medals given', "  F.p2_hl_medals=true; F.p2_hl_seedGiven=true; F.p2_hl_partEnd=true;", "  F.p2_hl_seedGiven=true; F.p2_hl_partEnd=true;"],
  ['the film is never drawn', "  if(G.hlFinale){ try{ drawHlFinale(G.hlFinale.T); }", "  if(false){ try{ drawHlFinale(G.hlFinale.T); }"],
  ['the title says nothing', "ctx.fillText('END OF PART 2',160,44);", "ctx.fillText('',160,44);"],
  /* v5.15.1: retired - the charge forgets Slip (it must: nobody has found her out yet, Christopher #3) */
  ["a long line in the hall", "text:'Every ape in the High Line is!'}", "text:'Every single ape in the whole of the High Line is calling for you right now!'}"],   // RE-AIMED (v5.14.4)
  ['the chant narrates', "      openDialog([{spkr:'Longsight',cls:'',text:'All of you. Truly.'},", "      openDialog([{spkr:'',cls:'',text:'All of you. Truly.'},"],
  /* ---- v5.13.2 (Christopher, 22 Dec): the "High Line: Renown won" test link ---- */
  ['the menu button runs the ambush again', "chapterCard('High Line: Renown won (test)', ()=>devJumpRenownDone());", "chapterCard('High Line: Renown won (test)', ()=>devJumpAmbush());"],
  ['the button is never wired', "'mShareEmail','mTestRenown',", "'mShareEmail','mTestAmbush',"],
  ['the recording is never applied', "  try{ devApplyRecorded(DEV_HL_RENOWN); }catch(e){}", ""],
  ['recorded flags are ignored', "  for(const k in (R.flags||{})){ const v=R.flags[k];", "  for(const k in {}){ const v=R.flags[k];"],
  ['the jump lands on the forest floor', "  const m=G.maps&&G.maps.hlroom_council;\n  if(m){ G.map=m; G.mapName='hlroom_council';", "  const m=G.maps&&G.maps.hlground;\n  if(m){ G.map=m; G.mapName='hlground';"],
  ['Owl Town is left unfinished', "  try{ devOwlTownComplete(); }catch(e){}", "  try{ devFishLakeComplete(); }catch(e){}"],
  ['the scroll is still in hand', "    p2_fk_scrollGiven:true, p2_fk_hasScroll:false,", "    p2_fk_scrollGiven:false, p2_fk_hasScroll:true,"],
  ['no Level Two', "    p2_ot_lv2Done:true, p2_ot_badgeLv:2,", "    p2_ot_lv2Done:true, p2_ot_badgeLv:1,"],
  ['no Seal', "    p2_swordSeal:true, p2_swordHomeDone:true, p2_ownSword:true,", "    p2_swordHomeDone:true, p2_ownSword:true,"],
  /* RETIRED (v5.13.2): redundant code removed - the Seal is not in the bag */
  ['the watch is not kept', "    p2_ot_spyAsked:true, p2_ot_spyTasked:true, p2_ot_spyBriefed:true, p2_ot_spyDone:true,", "    p2_ot_spyAsked:true,"],
  ['the West Gate stays shut', "    p2_ot_swordBack:true, p2_ot_westOpen:true,", "    p2_ot_swordBack:true,"],
  ['the first ambush is still due', "    p2_ambFirstDue:false, p2_ambushCount:1, p2_ambushWins:1,", "    p2_ambFirstDue:true,"],
  ['the TelePost lines are down', "p2_tpFlurryDone:true, p2_tpSaidFlip:true,", "p2_tpSaidFlip:true,"],
  ['no stamps', "  F.p2_stamps=Math.max(F.p2_stamps||0,2);", ""],
  /* RETIRED (v5.13.2): redundant code removed - the Max Power card is not out */
  ['Slip still waits at the Lake', "if(sl) sl.gone=true; }   // Slip left the Lake", "if(sl) sl.gone=false; }   // Slip left the Lake"],
  /* ===== v5.14.0 (Christopher, 22 Dec): one mutant per new check ===== */
  ["EXIT: the hut exit is framed again (#7)", "  g.fillStyle='#000000'; g.fillRect(sx, y0, W2, sy+TILE-y0);", "  g.fillStyle='#2a1a0a'; g.fillRect(sx-4, y0-3, W2+8, TILE+3); g.fillStyle='#000000'; g.fillRect(sx, y0, W2, sy+TILE-y0);"],   // re-aimed v5.14.1
  ["KNOT: the first meeting stops before the work (#14)", "      hlKnotWorkPages()); }", "      []); }"],   // RE-AIMED (v5.14.4)
  ["LONGSIGHT: the auto-greet is every time (#8)", "if(who==='longsight' && F.p2_hl_metLongsight) return;", "if(false) return;"],
  ["LONGSIGHT: her old shrug (#9)", "Well, this is unexpected but welcomed.", "Hm. I wish they would."],
  ["LONGSIGHT: Challengers is back (#9)", "The whole village will be watching. If I can help, just let me know.", "Challengers. The whole village will be watching."],
  ["CLAW: a medal in the beam again (#19)", "Something is jammed in the iron strap. A claw, made of stone!", "A little brass medal is jammed in the iron strap!"],
  ["CLAW: an old save loses it", "s.flags.p2_hl_clawFound=true; G.flags.p2_hl_clawFound=true;", "s.flags.p2_hl_clawFound=false;"],
  ["BEAM: no hop (#21)", "if(_hop){ ctx.save(); ctx.translate(0,-_hop); }", "if(false){ ctx.save(); ctx.translate(0,-_hop); }"],
  ["LIFT: they step out before the beam is out (#22)", "if(LX_LIFT.t2>0.5 && (!hlBeamRolling() || LX_LIFT.t2>4)){ LX_LIFT.st='stepout';", "if(LX_LIFT.t2>0.5){ LX_LIFT.st='stepout';"],
  ["GADGET: he carries it again (#23)", "I\\u2019ve just the gadget to roll this back to my hut.", "You can carry that? Then I will walk it home."],
  ["SWITCH: stays hidden (#24)", "if(el.btnSw && el.btnSw.style.display==='none' && !G.hlFinale) el.btnSw.style.display='flex';", ""],
  ["COSTUME: plain ape suit (#12)", "else if(outfit==='ape'){ P.tunic='#9aa3ae';", "else if(outfit==='ape'){ P.tunic='#7a5a3a';"],
  ["COUNTER: the old three-banana option (#29)", "qtyAsk({title:'Buy bananas'", "qtyAsk({title:'Bananas'"],
  ["INKPAW: straight-line walk out (#3)", "try{ G._hlInkWalk.route=hlSlipRoute(", "try{ G._hlInkWalk.route=null&&hlSlipRoute("],
  ["MORE: the continuation never comes", "      if(last===mo.after){ const cb0=this.onDone; this.onDone=null; this.open(mo.pages, cb0); return; } }", "      if(false){ } }"],
  ["MORE: it leaks into any conversation", "      if(last===mo.after){", "      if(true){"],
  ["KNOT: the work pages do not latch (#14)", "F.p2_hl_gearAsked=true; F.p2_hl_haulRoadKnown=true; try{ saveGame&&saveGame(); }catch(e){}\n  try{ setObjective", "try{ setObjective"],   // RE-AIMED (v5.14.4)
  ["BEAM: nobody has heard (#27)", "    if(!F.p2_hl_beamWow[id]){ F.p2_hl_beamWow[id]=true; out=HL_BEAM_WOW[id].concat(out); } }", "    } }"],
  ["BEAM: they say it every time (#27)", "F.p2_hl_beamWow[id]=true; out=", "out="],
  ["CLAW: Longsight shrugs it off", "if(id==='longsight' && G._hlClawGive && F.p2_hl_clawFound", "if(false && id==='longsight' && G._hlClawGive && F.p2_hl_clawFound"],   // re-aimed v5.15.0
  ["BEAM: the beam is solid again (#21)", "    if(o.id==='hlbeam'){ o.gone=held; o.carried=!!F.p2_hl_beamCarry; o.solid=false; }", "    if(o.id==='hlbeam'){ o.gone=held; o.carried=!!F.p2_hl_beamCarry; o.solid=true; }"],
  ["TORCH: no east torch (#25)", "  if(R.vx1!=null) out.push({x:R.vx1+OFF+15, y:R.vy0+STEP, lit:true, east:true});", ""],
  ["BARS: nobody on the bars when they walk in (#26)", "S=G._barBaby={map:G.mapName, ph:'swing', t:8, k:1}; }", "S=G._barBaby={map:G.mapName, ph:'back', t:0, k:0}; }"],
  ["BARS: the swing never ends (#26)", "if(S.k>=B.n-1){ S.ph='drop'; }", "if(false){ S.ph='drop'; }"],
  ["PATROL: no soldiers (#13)", "  for(let j=0;j<HL_PATROL_N;j++){", "  for(let j=0;j<0;j++){"],
  ["PATROL: they march in a heap (#13)", "T*HL_PATROL_SPEED - j*HL_PATROL_GAP", "T*HL_PATROL_SPEED"],
  ["COSTUME: tried-on one kept (#11)", "  h.outfitOwned = !same && outfitIsOwned(outfit);", "  h.outfitOwned = !same;"],
  ["FOUNTAIN: no water (#18)", "{id:'benfountain', water:true, solid:true,", "{id:'benfountain', solid:true,"],
  ["FOUNTAIN: gone (#18)", "  m.obj('benfountain',BEN_FOUNTAIN[0],BEN_FOUNTAIN[1],", "  if(0) m.obj('benfountain',BEN_FOUNTAIN[0],BEN_FOUNTAIN[1],"],
  ["BIRD: bananas kept (#28)", "  F.p2_bananas-=3; F.p2_hl_birdSent=true;", "  F.p2_hl_birdSent=true;"],
  ["BIRD: the bird is not seen (#28)", "  G._dkBird={t:0,", "  G._dkBirdX={t:0,"],
  ["BIRD: no flowers (#28)", "()=>{ G._dkGift={n:0,t:0}; }); }, 900);", "()=>{ }); }, 900);"],
  ["BIRD: all five at once (#28)", "if(Gf.t%10===0 && Gf.n<5){ Gf.n++;", "if(Gf.n<5){ Gf.n++;"],
  ["BIRD: a reply without the money (#28)", "        if(F.p2_hl_dkSold && (G.coins|0)>=5){", "        if((G.coins|0)>=5){"],
  ["BIRD: the coins are not taken (#28)", "          G.coins=(G.coins|0)-5; F.p2_hl_dkPaid=true;", "          F.p2_hl_dkPaid=true;"],
  ["BIRD: selling does not count (#28)", "  if(G.flags.p2_hl_dkFlowers && !G.flags.p2_hl_dkSold){ G.flags.p2_hl_dkSold=true; }", ""],
  ["TEST LINK: service road unseen (#15)", "haulRoadSeen\":true}", "haulRoadSeen\":false}"],
  ["SOW: the packet goes away while beds are open nearby (#10)", "const onBen=plots.length>0 && (open.length===0 || !near);", "const onBen=plots.length>0;"],
  ["SOW: walks off with the packet (#10)", "const onBen=plots.length>0 && (open.length===0 || !near);", "const onBen=plots.length>0 && (open.length===0);"],
  ["KNOT: eleven years again (#4)", "We haven\\u2019t harvested it for twenty years.", "We haven\\u2019t harvested it for eleven years."],
  ["BEAM: Arlo stays under the beam (#20)", "        if(best){ oh.x=best[0]*TILE; oh.y=best[1]*TILE; oh.moving=false;", "        if(false){ oh.x=best[0]*TILE; oh.y=best[1]*TILE; oh.moving=false;"],
  ["TORCH: drawn on the ground under the pines (#25)", "{ const ep=hlgPosts().find(p=>p.east&&!p.west); if(ep)", "{ const ep=null; if(ep)"],   // re-aimed v5.15.0
  ["TORCH: on top of the call post (#25)", "x:R.vx1+OFF+15, y:R.vy0+STEP", "x:R.vx1+OFF, y:R.vy0+STEP"],
  /* v5.14.1 (Christopher): the ceremony from his video; the black exits */
  ["EXIT: brown boards again", "g.fillStyle='#000000'; g.fillRect(sx, y0,", "g.fillStyle='#3a2612'; g.fillRect(sx, y0,"],
  ["EXIT: no strip", "  g.fillStyle='#8a6a42'; g.fillRect(sx, sy+TILE-1.5, W2, 1.5);", ""],
  ["EXIT: a thick strip", "g.fillRect(sx, sy+TILE-1.5, W2, 1.5);", "g.fillRect(sx, sy+TILE-3, W2, 3);"],
  ["EXIT: a lintel on the room's side", "  g.fillStyle='#8a6a42'; g.fillRect(sx, sy+TILE-1.5,", "  g.fillStyle='#8a6a42'; g.fillRect(sx,y0-2,W2,2); g.fillRect(sx, sy+TILE-1.5,"],
  ["EXIT: the Council's black climbs out of its wall strip", "const HL_EXIT_WALL={hlroom_council:6};", "const HL_EXIT_WALL={hlroom_council:-10};"],   // re-aimed v5.14.2
  ["EXIT: painted over the boys", "(o.kind==='door'&&o.wide)?-1e6:o.baseY,o}", "o.baseY,o}"],
  ["EXIT: the huts' black climbs into the room", "return sy+(HL_EXIT_WALL[name]||0);", "return sy-4+(HL_EXIT_WALL[name]||4);"],
  ["FILM: the walk is short again", "const HF_S2=520,", "const HF_S2=300,"],
  ["FILM: a caption missing", "  {a:864,  b:1020, spkr:'Longsight', text:'That will never be forgotten.'},\n", ""],
  ["FILM: captions late", "  {a:552,  b:708, ", "  {a:600,  b:708, "],
  ["FILM: the caption bar never clears", "  e.style.display=t?'block':'none';", "  e.style.display='block';"],
  ["FILM: the caption is never written", "  if(e.textContent!==t) e.textContent=t;", ""],
  ["FILM: no medal for Axel", "  if(T>=HF_GIVE_B+HF_ON) hfMedal(217.3,194.6,t+20,true);", ""],
  ["FILM: her paw is empty", "    if(g.held) hfMedal(px+side*3.6,py+3.3,t,false);", ""],
  ["FILM: she never draws back", "return {k:out*(1-back),", "return {k:out,"],
  ["FILM: she never lets go", "held:u<HF_ON}", "held:true}"],
  ["FILM: a frame is a frame, however slow", "const want=Math.floor((now-Q.clk)*0.06), n=Math.max(0,Math.min(6,want-Q.done));", "const want=0, n=1;"],
  ["FILM: the film runs on while the phone is away", "  if(now-_hfLast>400) Q.clk+=(now-_hfLast);", ""],
  ["SCORE: silence", "  try{ Music.play&&Music.play('medals',0.05); }catch(e){}", ""],
  ["SCORE: not ready", "  try{ Music.prep('medals'); }catch(e){}", ""],
  ["SCORE: starts from the top however late", "(name==='medals' && G && G.hlFinale) ? G.hlFinale.T/60 : 0", "0"],
  ["SCORE: the theme never comes back", "  try{ Music.play&&Music.play(musicForMap(G.mapName)); }catch(e){}\n  if(_hfHud)", "  if(_hfHud)"],
  ["FILM: POWER over the film", "const pd=(G.flags.powers && !G.hlFinale)", "const pd=(G.flags.powers)"],
  ["FILM: the clock takes single frames", "updateHlFinale(hfSteps());", "updateHlFinale();"],
  ["OFFPIC: trees at the left edge vanish", "return M.a*x1+M.e<-1 ||", "return M.a*x0+M.e<-1 ||"],
  ["OFFPIC: the zoom is ignored", "M.a*x0+M.e>C.width+1", "x0+M.e>C.width+1"],
  ["OFFPIC: the bottom is forgotten", " || M.d*y0+M.f>C.height+1", ""],
  ["OFFPIC: a turned picture is guessed at", "||M.b||M.c) return false;", ") return false;"],
  ["OFFPIC: trees never ask", "  if(offPic(ctx,sx-24,sy-40,sx+40,sy+32)) return;", ""],
  ["OFFPIC: fronds cut close", "const far=len*1.9+4;", "const far=len*0.5;"],
  /* v5.14.4 */
  ["DECK: nobody comes out for the basket", "  hlDeckCrowdStart(h8,true);\n", ""],   // RE-AIMED (v5.14.7)
  ["DECK: nobody comes out for the silver", "hlDeckCrowdStart(h8,'meet'); }", "}"],   // re-aimed v5.15.0
  ["DECK: one stands off the boards", "['hlfan1',78,16,'left']", "['hlfan1',118,16,'left']"],
  ["DECK: one stands in the doorway", "['strongknot',-49,49,'right']", "['strongknot',-9,40,'right']"],
  ["DECK: two in one place", "['hlfan3',-81,17,'right']", "['hlfan3',-68,34,'right']"],
  ["DECK: they vanish while watched", "  if(C.apes.every(a=>Math.abs(a.fx-LX_Cam.x)>W || Math.abs(a.fy-LX_Cam.y)>H)) G._deckCrowd=null;", "  G._deckCrowd=null;"],
  ["DECK: they never go home", "  if(C.apes.every(a=>Math.abs(a.fx-LX_Cam.x)>W || Math.abs(a.fy-LX_Cam.y)>H)) G._deckCrowd=null;", ""],
  ["DECK: painted over everybody", "for(const a of C.apes) items.push({y:a.fy,", "for(const a of C.apes) items.push({y:1e6,"],
  ["CROWN: the camera stops short", "const HL_CROWN_CAM=2;", "const HL_CROWN_CAM=90;"],
  ["CROWN: no flower left at all", "LX_skyFlower(24, 12, 1.5, 0.3);", ";"],
  ["CROWN: healed, but bare", "const fed=!!(F.p2_hl_chWisdom||F.p2_hl_hwDone), tips=[];", "const fed=false, tips=[];"],   // re-aimed v5.15.0
  ["CROWN: Arlo rides behind the roof", "  if(A.by<A.rimY-8){ const P=LX_W2S(A.h8.x, A.by);", "  if(false){ const P=LX_W2S(A.h8.x, A.by);"],   // RE-AIMED (v5.14.7)
  ["KNOT: she forgets the tree woke", "    const start=F.p2_hl_chWisdom ? [", "    const start=false ? ["],
  ["KNOT: fifteen taps", "      {spkr:'Axel',cls:'bram',text:'We are officially Ape Trial Challengers.'},\n", "      {spkr:'Axel',cls:'bram',text:'We are officially Ape Trial Challengers.'},\n      {spkr:'Axel',cls:'bram',text:'Truly.'},\n"],
  ["CHAIR: empty after the medals", "o.vhidden=!full && !(k==='longsight' && F.p2_hl_partEnd);", "o.vhidden=!full;"],
  ["CHAIR: two Longsights", "hlHallGathered() || !!(G.flags||{}).p2_hl_partEnd;", "hlHallGathered();"],
  ["CHAIR: no sentries", "o.sentry) o.vhidden=!F.p2_hl_partEnd;", "o.sentry) o.vhidden=true;"],
  ["CHAIR: the sentries come early", "o.sentry) o.vhidden=!F.p2_hl_partEnd;", "o.sentry) o.vhidden=false;"],
  ["CHAIR: she cannot be spoken to", "if((G.flags||{}).p2_hl_partEnd && (ft.x===10||ft.x===11))", "if(false)"],
  ["CHAIR: spoken to before it is hers", "if((G.flags||{}).p2_hl_partEnd && (ft.x===10||ft.x===11))", "if((ft.x===10||ft.x===11))"],
  ["CHAIR: she never hears the news", "if(F.p2_hl_support && F.p2_ot_part3Seen) return", "if(false) return"],
  ["END: the banner sends them back for ever", "        : F.p2_ot_part3Seen ? 'The Great Owl is waking. Part 3 is coming soon!'", "        : false ? ''"],   // re-aimed v5.15.1
  ["END: nothing happens at the Big Owl", "G._owlStir={t0:hlNow()}; G.frozen=true; G.hlLook=", "G.hlLook0="],
  ["END: the boys are left frozen", "setTimeout(()=>{ G.frozen=false; try{ if(G.mapName!=='owltown'", "setTimeout(()=>{ try{ if(G.mapName!=='owltown'"],
  ["END: nobody sees the medals", "text:F.p2_hl_medals?'Mind those medals near my ropes, lads.':", "text:false?'':"],
  ["END: Quickthumb is stuck on the brass", "    if(F.p2_hl_support) return [{spkr:'Quickthumb'", "    if(false) return [{spkr:'Quickthumb'"],
  ["END: Mosstooth is stuck on the drum", "    if(F.p2_hl_support) return [{spkr:'Mosstooth'", "    if(false) return [{spkr:'Mosstooth'"],
  ["END: Oakhide says they are leaving now", "When the Great Owl calls, we march. Every one of us.", "You heard her. Down the lift, all of us."],
  ["YEARS: Mosstooth says eleven", "Twenty years I hauled that by hand. Twenty.", "Eleven years I hauled that by hand. Eleven."],
  ["CLAW: she asks about the beam anyway", "G._hlClawGive || F.p2_hl_clawShown)", "G._hlClawGive)"],   // re-aimed v5.15.0
  ["CLAW: shown first, the Hollow is still a wager", "      if(F.p2_hl_clawShown) return [", "      if(false) return ["],
  ["CLAW: she never joins the two", "const known=!!F.p2_hl_hwSeenLS,", "const known=false,"],
  ["CLAW: the proof before the suspicion", "out = now2 ? out.concat(claw) :", "out = false ? out :"],
  ["CLAW: a wager after the proof", "text:F.p2_hl_clawShown?'Gargoyle\\u2019s raiders. Mend it, and he loses twice.':", "text:false?'':"],
  ["SLIP: two different nights", "A fish came through here not long ago.", "A fish came through here last night."],   // RE-AIMED (v5.14.5)
  ["NAMING: the two of them say nothing", "{spkr:'Greybrow',cls:'',text:'\\u2026Even me.'},", ""],
  ["DOOR: the carving pays off nowhere", "And warm feet! Light, stone, water. It was on the door!", "And warm feet!"],   // re-aimed v5.15.0
  ["SPLICE: the rope is there already", "if(G.hlPlay && G.hlPlay.rope!=null) return G.hlPlay.rope;\n  return (G.flags||{}).p2_hl_chStrength ? 1 : 0;", "return 1;"],   // RE-AIMED (v5.14.7)
  ["SPLICE: the rope never winds", "  if(G.hlPlay && G.hlPlay.rope!=null) return G.hlPlay.rope;\n", ""],   // RE-AIMED (v5.14.7)
  ["SPLICE: it never finishes", "return (G.flags||{}).p2_hl_chStrength ? 1 : 0;", "return 0;"],   // RE-AIMED (v5.14.7)
  ["SPLICE: the board says GEAR", "word('COG',", "word('GEAR',"],
  ["PEWS: all alike", "  const f=HL_PEW_FUR[(sd*5+((sd/7)|0))%HL_PEW_FUR.length];", "  sd=1; const f=HL_PEW_FUR[(sd*5+((sd/7)|0))%HL_PEW_FUR.length];"],
  ["BANNER: Strength gives no steps", "  if(s!==K.s){ K.s=s; if(s) K.on='s'; }", "  if(s!==K.s){ K.s=s; if(s) K.on='w'; }"],
  ["BANNER: it does not follow Wisdom", "if(w) K.on='w'; }", "}"],
  ["BANNER: the flowers are forgotten", "F.p2_hl_dkSold ? 'Strength: take Darkfeather her five coins.' : 'Strength: sell the flowers at the Stores.'", "'Strength: take Darkfeather her five coins.'"],
  ["BANNER: only looked at now and then", "F.p2_hl_registered && !F.p2_hl_support) setObjective(); }catch(e){} }\n};", "false) setObjective(); }catch(e){} }\n};"],
  ["BANNER: Renown left till last, and nothing said", "'Next Trial: Renown, at the Spit Hall.'", "''"],
  ["NOTEPAD: no steps for Strength", "{t:'Find the big lift\\u2019s beam down the old service road', done:!!(F.p2_hl_beamCarry||F.p2_hl_beamInCar||F.p2_hl_hoistBeam), hide:!F.p2_hl_gearAsked, fold:!!F.p2_hl_chStrength},", ""],   // RE-AIMED (v5.14.5)
  ["NOTEPAD: Mo's price shown too soon", "hide:!(F.p2_hl_birdSent||F.p2_hl_moWord||F.p2_hl_moCalled), fold", "hide:false, fold"],   // RE-AIMED (v5.14.5)
  ["NOTEPAD: the rope is not a step", "{t:'Watch Strongknot splice the rope', done:!!F.p2_hl_chStrength, hide:!(F.p2_hl_hoistBeam&&F.p2_hl_hoistGear), fold:!!F.p2_hl_chStrength},", ""],   // RE-AIMED (v5.14.5)
  ["LANTERN: no use", "n:1,acts:['use']});   // v5.14.4: USE to carry", "n:1,acts:[]});   // v5.14.4: USE to carry"],
  ["LANTERN: it never lights", "F.p2_lanternLit=!F.p2_lanternLit;", ""],
  ["LANTERN: both boys carry it", "F.p2_lanternLit && h && h===leadHero());", "F.p2_lanternLit && h);"],
  ["LANTERN: dark in the pipes", "r=(lan?LANTERN_R:arlo?", "r=(arlo?"],
  ["STORES: he says it every time", "    if(F.p2_hl_support ? F.p2_hl_cgSaid.support : (F.p2_hl_rung && F.p2_hl_cgSaid.rung))", "    if(false)"],
  ["STORES: he never says it", "F.p2_hl_cgSaid[F.p2_hl_support?'support':F.p2_hl_rung?'rung':'none']=true;\n    if(F.p2_hl_support) return", "F.p2_hl_cgSaid[F.p2_hl_support?'support':F.p2_hl_rung?'rung':'none']=true;\n    if(false) return"],
  /* v5.14.5 */
  ["5.14.5 CHAIR: TALK is mute", "o.interact=F.p2_hl_partEnd?'talk':null; ", "o.interact=null; "],
  ["5.14.5 BOARDS: the sign wins", "    const n=LX_nearThing();\n    /* the TelePost is the game's own", "    const n=null;\n    /* the TelePost is the game's own"],
  ["5.14.5 LONGSIGHT: mend it, mended", "text:hlTreeWell()?'But you have mended both. So he loses twice.':", "text:false?'':"],   // re-aimed v5.15.0
  ["5.14.5 KNOT: baskets from a bare tree", "if(F.p2_hl_chStrength && !hlTreeWell()) return", "if(false) return"],   // re-aimed v5.15.0
  ["5.14.5 DARKFEATHER: introduced again", "if(F.p2_hl_dkMet || F.p2_hl_birdSent || F.p2_hl_moWord) return", "if(F.p2_hl_dkMet) return"],
  ["5.14.5 RUSTY: sends them back", "F.p2_hl_support && F.p2_ot_part3Seen){          // v5.14.5", "false){          // v5.14.5"],
  ["5.14.5 RUSTY: the fish is lost", ".concat(F.p2_ot_rustyFish?[]:[", ".concat(true?[]:["],
  ["5.14.5 ALDRIC: sends them back", "      if(F.p2_ot_part3Seen){ openDialog([{spkr:'Sir Aldric'", "      if(false){ openDialog([{spkr:'Sir Aldric'"],
  ["5.14.5 TOOT: luck for ever", "    if(G.flags.p2_hl_support){ G.flags.p2_tootLed=true;", "    if(false){ G.flags.p2_tootLed=true;"],   // re-aimed v5.16.0
  ["5.14.5 CLAW: Strongknot never told", "&& F.p2_hl_knotTold && !F.p2_hl_knotClaw &&", "&& false &&"],
  ["5.14.5 CLAW: told every time", "F.p2_hl_knotClaw=true;", ""],
  ["5.14.5 CLAW: never handed in", "const clawPg=(F.p2_hl_clawFound && !F.p2_hl_clawGiven) ?", "const clawPg=false ?"],
  ["5.14.5 CLAW: still in the pack", "if(clawPg.length) F.p2_hl_clawGiven=true;", ""],
  ["5.14.5 BANNER: no start for Strength", "!F.p2_hl_chStrength ? 'Next Trial: see", "false ? 'Next Trial: see"],
  ["5.14.5 BANNER: no start for Wisdom", "!F.p2_hl_chWisdom ? 'Next Trial: find", "false ? 'Next Trial: find"],
  ["5.14.5 NOTEPAD: done first", "  items.sort((a,b)=>(a.done?1:0)-(b.done?1:0));\n", ""],
  ["5.14.5 NOTEPAD: nothing folds", "challengesFor().filter(c=>!c.fold)", "challengesFor()"],
  ["5.14.5 SLIP: through the cheering", "  if(G._deckCrowd && !G._hlSlipWalk){ hlSlipFrame.t=0; return; }", ""],
  ["5.14.5 WATCH: nobody in the Lookout", "kn.vhidden=!on; kn.interact=on?'talk':null;", "kn.vhidden=true;"],
  ["5.14.5 WATCH: Keeneye is mute", "kn.interact=on?'talk':null;", "kn.interact=null;"],
  ["5.14.5 WATCH: no welcome", "if(who==='longsight' && F.p2_hl_partEnd) who='keeneye';", ""],
  ["5.14.5 DECK: the crowd in the dark", "P[f]=warm(P[f],by);", ";"],
  ["5.14.5 DECK: two Strongknots", "  G._deckCrowd=null;                                                    // v5.14.5", ""],
  /* v5.14.6 */
  ["5.14.6 PATROL: through the huts", "function hlSlipRoute(from, to){ return hlRouteRound(hlRouteSmooth(hlSlipRouteRaw(from,to))); }", "function hlSlipRoute(from, to){ return hlRouteSmooth(hlSlipRouteRaw(from,to)); }"],
  ["5.14.6 PATROL: round the back, out of sight", "*(hlBehindHut(p[0],p[1])?5:1)", "*(hlBehindHut(p[0],p[1])?0.2:1)"],
  ["5.14.6 PATROL: the villagers still go through", "  const pts=hlRouteRound(raw);", "  const pts=raw;"],   // re-aimed v5.15.0
  ["5.14.6 PATROL: painted over the walls", "items.push({y:sd.y,", "items.push({y:sd.y+16,"],
  ["5.14.6 DRAW: only the stool", "o.tx!==B.drawStool[0]) o.interact='hlDraw'; }", "false) o.interact='hlDraw'; }"],
  ["5.14.6 BEAM: seen on the way up", "const _op=LX_LIFT.st==='topopening'?LX_LIFT.doors:(K.roll>0?1:0);", "const _op=1;"],
  ["5.14.6 TELEPOST: walked through", "    if(LX_onTelePost(x,y,LX_pad)) return null; ", "    "],
  ["5.14.6 TELEPOST: a wall of it", "dx=(x-LX_TELEPOST.x)/(12+p), dy=(y-(LX_TELEPOST.y-8))/(8+p)", "dx=(x-LX_TELEPOST.x)/(30+p), dy=(y-(LX_TELEPOST.y-8))/(8+p)"],
  ["5.14.6 TELEPOST: not at a TelePost box, at a TelePost box", "  useTravelStamp(h, true);", "  useTravelStamp(h);"],
  ["5.14.6 ALDRIC: the hollow again", "text:'Twenty years, and no ape has ever worked out why.'", "text:'There is a hollow under it they will not go down.'"],
  ["5.14.6 ALDRIC: a bird for Mo", "text:'Your answer is no more than ten paces away, lads.'", "text:'Ask the Rookery to send her a bird.'"],
  ["5.14.6 ALDRIC: round and round", "const more=aldricTrialsLeft().filter(x=>!asked[x]);", "const more=aldricTrialsLeft().filter(x=>x!==name);"],
  ["5.14.6 ALDRIC: never again", "  G._aldricAsked={};  ", "  "],
  ["5.14.6 ALDRIC: an empty cart", "(T.late && F.p2_hl_moCalled)?T.late:", "false?T.late:"],
  ["5.14.6 MO: the cart answers for her", "&&!x.gone); if(_mo){ doInteract(h,_mo); return; }\n      openDialog([{spkr:h.kind", "&&!x.gone); if(false){ doInteract(h,_mo); return; }\n      openDialog([{spkr:h.kind"],
  ["5.14.6 MO: Axel always speaks", "const lead={spkr:nm,cls:cls},", "const lead={spkr:'Axel',cls:'bram'},"],
  ["5.14.6 MO: no reason given", "L(mate,'The apes\\u2019 big lift is broken. Mending it is one of our Trials.'),", ""],
  ["5.14.6 MO: a stranger every time", "F.p2_hl_moSawCog=F.p2_hl_moAsked=true;", "F.p2_hl_moAsked=true;"],
  ["5.14.6 MO: she forgets being asked", "      F.p2_hl_moAsked=true;                                                // v5.14.6", "      // v5.14.6"],
  ["5.14.6 MO: paid before the price", "(saw||knew)?[]:[L(MO,'I\\u2019ll need twenty coins", "true?[]:[L(MO,'I\\u2019ll need twenty coins"],
  ["5.14.6 CAULDRON: over the wall again", "const g=ctx, T=(G&&G.time)||0, cx=sx+15, by=sy+23", "const g=ctx, T=(G&&G.time)||0, cx=sx+8, by=sy+23"],
  ["5.14.6 TELEPOST: shut in the box", "if(h && LX_onTelePost(h.x+8,h.y+8)) h.y=LX_TELEPOST.y+1-8;", ";"],
  ["5.14.6 TELEPOST: a stamp from the pack will not work beside it", "return !!(n && n.t==='tp'); }   // v5.14.6", "return false; }   // v5.14.6"],
  ["5.14.7 RESTART: the tile map has its say", "if(G.mapName!=='highline') for(const h of [G.bram,G.finn])", "for(const h of [G.bram,G.finn])"],
  ["5.14.7 RESTART: he marches in from afar", "if(!ok(fol) || Math.hypot(fol.x-lead.x,fol.y-lead.y)>LX_FOLLOW_FAR){", "if(!ok(fol)){"],
  ["5.14.7 RESTART: put down off the planks", "find(p=>LX_walkableAt(lead.x+p[0]+8,lead.y+p[1]+8,0))||[0,0]", "find(p=>true)||[0,0]"],
  ["5.14.7 RESTART: snatched up when he is only just behind", "LX_FOLLOW_FAR=90", "LX_FOLLOW_FAR=40"],
  ["5.14.7 FOLLOW: mark to mark again", "return {x:x+(m.x-x)*left/L, y:y+(m.y-y)*left/L, short:false};", "return {x:m.x, y:m.y, short:false};"],
  ["5.14.7 FOLLOW: surges and sags", "const sp=Math.min(LX_SP()*1.18, d);", "const sp=Math.min(LX_SP()*1.18, d*0.16);"],
  ["5.14.7 FOLLOW: onto his brother's feet", "if(d<0.05 || (want.short && Math.hypot(LX_lead.x-f.x,LX_lead.y-f.y)<=LX_FOLLOW_NEAR))", "if(d<0.05)"],
  ["5.14.7 FOLLOW: flickers round", "if(dir===h && ax>ay*0.7) return h;", ""],
  ["5.14.7 FOLLOW: Longsight surges", "let want=LX_trailAt(HL_LS_TRAIL*5.5);", "let want=LX_TRAIL[Math.min(LX_TRAIL.length-1,HL_LS_TRAIL)]||fol;"],
  ["5.14.7 HOIST: she still says it is half cut", "text:'Absolutely \\u2014 give me just two secs\\u2026'", "text:'Cut it? HALF cut it.'"],
  ["5.14.7 HOIST: no Done", "hlStepSay([{spkr:'Tinker Mo',cls:'',text:'Done!'}]),", ""],
  ["5.14.7 HOIST: the cog is not cut", "hlStepWatch(), hlMoWork, hlStepDo(", "hlStepWatch(), hlStepDo("],
  ["5.14.7 HOIST: Strongknot waits to be asked", "hlRopeReady() ? hlRopeSteps('Amazing, now for the rope.')", "false ? []"],
  ["5.14.7 HOIST: the rope is not made", "0,'left'), hlRopeMake,", "0,'left'),"],
  ["5.14.7 HOIST: nor thrown", "0,'up'), hlRopeThrow, hlRopePull,", "0,'up'), hlRopePull,"],
  ["5.14.7 HOIST: no trouble again", "text:'Mo, your services are appreciated by the whole village. Thank you!'", "text:'There will be no cog trouble.'"],
  ["5.14.7 HOIST: he throws it from the bench", ",HL_ROPE_AT],0,'up'), hlRopeThrow", "],0,'up'), hlRopeThrow"],
  ["5.14.7 HOIST: the ride is never marked seen", "      F.p2_hl_ascentShown=true; hlFlowerGive();", "      hlFlowerGive();"],   // re-aimed v5.15.2
  /* v5.15.0: retired - 5.14.7 HOIST: the hall is called over Mo's head (the hall is Inkpaw's to call, outside (#9)) */
  ["5.14.7 HOIST: the beam is not asked for", "'Amazing! Now we only need that beam.'", "'Amazing.'"],
  ["5.14.7 HOIST: the room keeps hold of them", "  if(G.mapName!=='hlroom_h8'){ hlPlayStop(); return; }                    //", "  if(false){ hlPlayStop(); return; }                    //"],
  ["5.14.7 HOIST: silent saw", "try{ Sound.rasp(); }catch(e){}", ""],
  ["5.14.7 HOIST: silent hammer", "{ try{ Sound.hammer(); }catch(e){} G.shake", "{ G.shake"],
  ["5.14.7 WINCH: one way only", "  W.net+=d; if(!W.way && Math.abs(W.net)>Math.PI/2){ W.way=W.net>0?1:-1;", "  W.net+=d; if(!W.way && Math.abs(W.net)>Math.PI/2){ W.way=1;"],
  ["5.14.7 WINCH: wagging winds it", "  if(f<=W.far) return 0;\n  const g=f-W.far; W.far=f;", "  if(d*W.way<=0) return 0;\n  const g=d*W.way; W.far=f;"],
  ["5.14.7 WINCH: straight across counts", "  if(Math.abs(d)>2.4) return 0; ", "  "],
  ["5.14.7 WINCH: he drops when you let go", "  if(a==null){ W.last=null; return 0; }", "  if(a==null){ W.last=null; W.far=0; return 0; }"],
  ["5.14.7 WINCH: stuck if you change direction", "  if(f<W.far-Math.PI*1.5){ W.way=-W.way; W.net=0; W.far=0; return 0; }", ""],
  ["5.14.7 WINCH: it winds itself", "  const W=P.winch, g=hlWinchTurn(P,hlWinchFeel());", "  const W=P.winch, g=0.2;"],
  ["5.14.7 WINCH: it takes for ever", "const HL_WINCH={ turns:8,", "const HL_WINCH={ turns:40,"],
  ["5.14.7 WINCH: two Arlos", "return !!(G.hlPlay && G.hlPlay.winch && h===G.finn);", "return false;"],
  ["5.14.7 WINCH: nobody says how", "    if(!W.down) drawHlWinchFace(g,W); }", "    }"],
  ["5.14.7 RESTART: the winch is forgotten", "if((G._hoistIdle=(G._hoistIdle|0)+1)>90){", "if(false){"],
  ["5.14.7 RESTART: Strongknot stranded", "  if(!G.hlPlay && !G.moWalk && !G._moFitting) hlHomeApes();", ""],
  ["5.14.7 ROOF: it never opens", "if(op>0) LX_openRoof", "if(false) LX_openRoof"],
  ["5.14.7 ROOF: the boys stand on the deck too", "return !!(A && A.mode!=='wake'); }      // one", "return false; }      // one"],
  ["5.14.7 ROOF: Strongknot in two places", "(knotIn && c[0]==='strongknot')?", "(false)?"],   // re-aimed v5.15.0
  ["5.14.7 KNOT: a she again", "return kp({rope:true, mouth:'smile', grey:", "return kp({rope:true, fem:true, mouth:'smile', grey:"],
  ["5.14.7 KNOT: not a grey hair", "    if(P.grey){ E(cx-3.5,hy+0.4,", "    if(false){ E(cx-3.5,hy+0.4,"],
  ["5.14.7 KNOT: the rope is hers", "the rope is his.'", "the rope is hers.'"],
  ["5.14.7 BANNER: on to the next Trial already", "  if(G.hlPlay && hlWinchDue()) return 'Strength: wind Arlo up the Sky Tree!';", ""],
  ["5.14.7 WINCH: the grip a quarter turn from the thumb", "let d=W.last-W.ang; d-=", "let d=W.last-1.57-W.ang; d-="],
  ["5.15.0 1 AGAIN: never offered", "  if(o.kit==='strongknot' && G.mapName==='hlroom_h8') pages=hlRideOffer(pages);", ""],
  ["5.15.0 1 AGAIN: offered before it is mended", "if(!F.p2_hl_chStrength || !F.p2_hl_ascentShown || !pages", "if(!pages"],
  ["5.15.0 1 AGAIN: winds unmended", "|| G.hlPlay || !G.flags.p2_hl_chStrength) return false;", "|| G.hlPlay) return false;"],
  ["5.15.0 2 SOLID: they walk through", "if(boys.some(b=>near(to,b) &&", "if(false && boys.some(b=>near(to,b) &&"],
  ["5.15.0 2 SOLID: they lean into him", "if(boys.some(b=>near(hlLean(now,LX_Lean[q]),b))) LX_Lean[q]=ln;", ""],
  ["5.15.0 2 SOLID: the soldiers are ghosts", "for(const w of hlPatrolSoldiers(G.time||0)) mover(w,", "for(const w of []) mover(w,"],
  ["5.15.0 3 HUT: they call on Strongknot", "['h2','h8','h6'],['h6','h8','h2'],['h6','h7']", "['h2','h8'],['h6','h8','h2'],['h6','h7']"],
  ["5.15.0 4 FOUNTAIN: where it was", "const BEN_FOUNTAIN=[39,17]", "const BEN_FOUNTAIN=[37,18]"],
  ["5.15.0 4 FOUNTAIN: one tile of it", "(o.id==='benfountainB'?1:0)", "0"],
  ["5.15.0 5 GARDEN: a tree on the red path", "|| g.path.some(p=>p[0]===tx&&p[1]===ty)", ""],
  ["5.15.0 5 GARDEN: old saves keep the old rows", "  try{ hlGroundHomes(); }catch(e){}", ""],
  ["5.15.0 5 GARDEN: crowns over an old save's beds", "(hlBenGardenIn(o.tx,o.ty) && ((G.flags||{}).p2_hl_benDug||(G.flags||{}).p2_hl_gum))", "false"],
  ["5.15.0 6 BEAM: they stay outside", "if(G.mapName==='hlground' && G.flags.p2_hl_beamInCar) hlLiftStart('up');", ""],
  ["5.15.0 7 BANNER: ask Darkfeather", "return 'Contact Tinker Mo about the cog.';", "return 'Strength: ask Darkfeather to send a bird.';"],
  ["5.15.0 8 KNOT: does not say how", "Send her a bird from Darkfeather\\u2019s rookery. Or visit her at the Gateway.", "That will be a job and a half."],
  ["5.15.0 9 INKPAW: not on the planks", "(knotIn==='meet'?null:['inkpaw'].concat(c.slice(1)))", "(knotIn==='meet'?null:c)"],
  ["5.15.0 9 INKPAW: shouts across the village", ">132 || G._hlSlipWalk", ">9132 || G._hlSlipWalk"],
  ["5.15.0 9 INKPAW: Slip barges in", "(hlInkWant()||G._hlInkMeet||G._hlInkWalk)?0:hlSlipPending()", "hlSlipPending()"],
  ["5.15.0 9 INKPAW: in two places", "|| hlInkAway())) continue;", ")) continue;"],
  ["5.15.0 9 INKPAW: he never comes", "if(!again) F.p2_hl_inkMeet='strength'; else", "if(again)"],
  ["5.15.0 9 INKPAW: no banner", "t = F.p2_hl_inkMeet ? 'Go outside and see Inkpaw.'", "t = false ? ''"],
  ["5.15.0 10 GUARDS: rooted to the spot", "const busy=!!(G.hlLift||G.hlRide);", "const busy=false;"],
  ["5.15.0 10 GUARDS: nobody up top", "      for(const w of hlLiftGuards()) solids.push(", "      for(const w of []) solids.push("],
  ["5.15.0 10 GUARDS: still wanting a leader after", "  if(F.p2_hl_support) return [{spkr:'Soldier',cls:'',text:'Hello, lads!'}", "  if(false) return [{spkr:'Soldier',cls:'',text:'Hello, lads!'}"],
  ["5.15.0 11 TORCH: not a mirror", "out[0]={x:R.vx0-OFF-15,", "out[0]={x:R.vx0-OFF,"],
  ["5.15.0 11 TORCH: trees over it", "    if(hlgTorchVerge(t.x,t.y)) o.v='lowfern'; }", "    }"],
  ["5.15.0 12 INKPAW: he waits to be asked", "if((o.kit==='greybrow'||o.kit==='muddyleaf') && hlKeyStage()==='asked'", "if(false"],
  ["5.15.0 13 CLAW: talking is enough", "if(id==='longsight' && G._hlClawGive && F.p2_hl_clawFound", "if(id==='longsight' && F.p2_hl_clawFound"],
  ["5.15.0 13 CLAW: she asks about the beam with the claw in her hand", "(!metLS || G._hlClawGive || F.p2_hl_clawShown)", "(!metLS)"],
  ["5.15.0 13 CLAW: anybody will do", "if(o && o.kit==='longsight'){ let p=null;", "if(o){ let p=null;"],
  ["5.15.0 14 WHY: to win", "we want to know why the Sky Tree stopped harvesting.", "we need it for the Trial of Wisdom."],
  ["5.15.0 15 ZIP: asks every time", "if((G.flags.p2_hl_zipRides||0)>0){ hlZipStart(); return; }", ""],
  ["5.15.0 16 KEY: no USE", "acts:F.p2_hl_hwOpened?[]:['use']", "acts:[]"],
  ["5.15.0 16 KEY: used for ever", "acts:F.p2_hl_hwOpened?[]:['use']", "acts:['use']"],
  ["5.15.0 16 KEY: works from anywhere", "h.y-(D[1]*TILE+14))>52)", "h.y-(D[1]*TILE+14))>9952)"],
  ["5.15.0 16 KEY: never opens", "K.open=u*u*(3-2*u);", ""],
  ["5.15.0 16 KEY: forgets it was opened", "F.p2_hl_hwOpened=true; try{ setObjective(); saveGame(); Sound.kick(); }catch(e){}", ""],
  ["5.15.0 16 KEY: they stay on the step", "try{ enterDoor({to:'hlhollow', sx:HW.door[0], sy:HW.door[1]-1}); }catch(e){}", ""],
  ["5.15.0 16 KEY: the rings stay dark", "next('rings'); return; }", "next('swing'); return; }"],
  ["5.15.0 16 KEY: painted shut", "g.scale(Math.max(0.16,1-op*0.86),1);", ""],
  ["5.15.0 16 KEY: the button says OPEN", "(G.flags&&G.flags.p2_hl_hwOpened)?'ENTER':'LOOK'", "(G.flags&&G.flags.p2_hl_hollowKey)?'ENTER':'LOOK'"],
  ["5.15.0 17 BOOK: still a carving", "{id:'hwcarve', part:'book',", "{id:'hwcarve', part:'carve',"],
  ["5.15.0 17 BOOK: only two rules", "    P('THREE. Give her WATER, always. Let the stream run all the way round her.',0),\n", ""],
  ["5.15.0 17 BOOK: nobody reads it", "const P=(t,i)=>({spkr:i%2?'Axel':'Arlo'", "const P=(t,i)=>({spkr:''"],
  ["5.15.0 18 DIG: one stroke", "const DIG_T=78, DIG_N=3;", "const DIG_T=78, DIG_N=1;"],
  ["5.15.0 18 DIG: the soil never lands", "if(q&&n>q.n) q.n=n;", ""],
  ["5.15.0 18 DIG: heaps for ever", "q.left--;", ""],
  ["5.15.0 18 DIG: two shovels", "if(G.held && !(G.dig&&G.dig.h===h) && h===leadHero())", "if(G.held && h===leadHero())"],
  ["5.15.0 18 DIG: through himself", "on:Math.hypot(o.tx*TILE-h.x,o.ty*TILE-1-h.y)<9", "on:false"],
  ["5.15.0 18 DIG: with his back to it", "h.dir=Math.abs(dx)>=Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down'); }\n  G._digHeaps", "}\n  G._digHeaps"],
  ["5.15.0 19 ROOTS: through them", "for(const k of HW_ROOTS){ if(S.carry===k) continue; const p=hwRootPts(k)", "for(const k of []){ const p=hwRootPts(k)"],
  ["5.15.0 19 ROOTS: floats on one", "(across>0.35) ?", "(true) ?"],
  ["5.15.0 19 ROOTS: hops unseen", "(map.name==='hlhollow')?(it.h.hopZ||0):0", "0"],
  ["5.15.0 20 RING: wades it", "if(y>HW.heart[3]*TILE+TILE+6){ const d=hwRingDist(x,y);", "if(false){ const d=hwRingDist(x,y);"],
  ["5.15.0 20 RING: full at once", "S.fl=Math.min(1,(S.fl||0)+1/190)", "S.fl=1"],
  ["5.15.0 20 RING: never fills", "S.fl=Math.min(1,(S.fl||0)+1/190)", "S.fl=0.1"],
  ["5.15.0 20 RING: dipped before it is round", "if(hwFill()<1){ hwSay(h,'Here it comes! Nearly round.'); return true; }", ""],
  ["5.15.0 20 RING: drawn full", "const f=hwFill(); if(f>0){", "const f=1; if(f>0){"],
  ["5.15.0 21 POUR: no can tipped", "hwPourStart(k,hh); return; }", "r.water=1; S.full=0; return; }"],
  ["5.15.0 21 POUR: no water", "  if(P.t>12 && P.t<HW_POUR-10){", "  if(false){"],
  ["5.15.0 21 POUR: the root is well at once", "(G._hwDrink=G._hwDrink||{})[P.k]=0;", ""],
  ["5.15.0 21 POUR: he is never let go", "if(P.t>=HW_POUR){ G.hwPour=null; G.frozen=false;", "if(P.t>=HW_POUR){ G.hwPour=null;"],
  ["5.15.0 22 STOVE: Axel lights it", "    if(B){ hwTurn(h,'finn'); return true; }\n    if(!pow){ hwSay(h,'Stone cold.", "    if(!pow){ hwSay(h,'Stone cold."],
  ["5.15.0 22 STOVE: does not matter", "||G.hwPour||!S.stove||", "||G.hwPour||"],
  ["5.15.0 22 STOVE: nobody is told", "return S.stove ? null : {who:'finn'", "return true ? null : {who:'finn'"],
  ["5.15.0 22 STOVE: lit from the start", "on=hwS().stove||hwHealed(), fl=", "on=true, fl="],
  ["5.15.0 23 TREE: some other tree", "const HW_BARK={body:'#57685a'", "const HW_BARK={body:'#7a5434'"],
  ["5.15.0 23 TREE: grey to the last", "/3*0.72 + (hwS().stove?0.28:0)", "/3*0"],
  ["5.15.0 9 INKPAW: ringed beside his feet", "return {x:G._hlInkMeet.x-8, y:G._hlInkMeet.y};", "return {x:G._hlInkMeet.x-16, y:G._hlInkMeet.y};"],
  ["5.15.0 24 END: the Trial won underground", "const F=G.flags; F.p2_hl_hwDone=true;", "const F=G.flags; F.p2_hl_hwDone=true; F.p2_hl_chWisdom=true;"],
  ["5.15.0 24 END: nobody out for it", "if(F.p2_hl_hwDone && !F.p2_hl_chWisdom) return F.p2_hl_hwTold ? 'wait' : 'harvest';", ""],
  ["5.15.0 24 END: no banner", "t = F.p2_hl_inkMeet ? 'Go outside", "t = true ? '' : F.p2_hl_inkMeet ? 'Go outside"],
  ["5.15.0 24 END: they are kept down there", "  G.hwWake=null; G.frozen=false; setObjective&&setObjective();", "  G.hwWake=null; setObjective&&setObjective();"],
  ["5.15.0 HOLLOW: LOOK beats DIG", "pri:(pri||5)+(label==='LOOK'?4:0)", "pri:(pri||5)"],
  ["5.15.0 SAVE: a half-mended Hollow forgets", "  for(const k of HW_ROOTS){ const r=S[k]; if(!r.laid) continue; r.tip=HW.home[k].slice();", "  for(const k of []){ const r=S[k]; if(!r.laid) continue; r.tip=HW.home[k].slice();"],
  ["5.15.1 NAME: he will not stand down", "  if(g) F.p2_hl_outG=true; else F.p2_hl_outM=true;", ""],
  ["5.15.1 NAME: both go at once", "  if(g) F.p2_hl_outG=true; else F.p2_hl_outM=true;", "  F.p2_hl_outG=F.p2_hl_outM=true;"],
  ["5.15.1 NAME: always the same words", "second=!!(g?F.p2_hl_outM:F.p2_hl_outG);", "second=false;"],
  ["5.15.1 NAME: no Longsight", "  opts.push({t:'Longsight', fn:()=>hlNameDone()});", "  if(opts.length<2) opts.push({t:'Longsight', fn:()=>hlNameDone()});"],
  ["5.15.1 NAME: asked nobody", "    hlNameChoice()\n  ]);\n}\nfunction hlHallCheer", "    {spkr:'Arlo',cls:'finn',text:'Longsight.'}\n  ]);\n}\nfunction hlHallCheer"],
  ["5.15.1 CHAIR: small again", "const HL_SIT={k:1.4,", "const HL_SIT={k:1,"],
  ["5.15.1 CHAIR: no lap", "E(cx+q*4.8, cy, 5.2, 4.2, hlLapTone(P,-1)); E(cx+q*4.8, cy-0.8, 4.3, 3.1, hlLapTone(P,0)); }", "}"],
  ["5.15.1 CHAIR: half a ring", "  if(o.ringT>0){ g.save(); g.globalAlpha", "  if(false){ g.save(); g.globalAlpha"],
  ["5.15.1 CHARGE: names him without the claw", "  ].concat(F.p2_hl_clawShown ? [", "  ].concat(true ? ["],
  ["5.15.1 CHARGE: keeps the proof to herself", "  ].concat(F.p2_hl_clawShown ? [", "  ].concat(false ? ["],
  ["5.15.1 CHARGE: empty-handed", "onShow:()=>{ G._lsClaw=hlNow();", "onShow:()=>{"],
  ["5.15.1 CHARGE: never puts it down", "text:'Arlo. Axel. Go to the Great Owl of Owl Town.', onShow:()=>{ G._lsClaw=null; }}", "text:'Arlo. Axel. Go to the Great Owl of Owl Town.'}"],
  ["5.15.1 CHARGE: the claw is not drawn", "  if(G._lsClaw!=null) hlThroneClaw(cx, cy, T);", ""],
  ["5.15.1 CHARGE: other words", "light the Big Owl and unite the forest.", "light the Big Owl."],
  ["5.15.1 OWL: a she again", "he\\u2019s resting.'})]); return; }", "she\\u2019s resting.'})]); return; }"],
  ["5.15.1 FILM: weapons over the film", "&&!G.hlFinale)?'flex':'none';", ")?'flex':'none';"],
  ["5.15.2 FLOWER: he does not ask", "{spkr:'Strongknot',cls:'',text:'Aye!'}], ()=>", "], ()=>"],
  ["5.15.2 FLOWER: picks itself", "  else if(A.ph==='pick'){ /* waits", "  else if(A.ph==='pick'){ hlFlowerPick(); /* waits"],
  ["5.15.2 FLOWER: no button", "return (G.hlAscent.ph==='pick' && !Dialogue.active)?'PICK':'';", "return '';"],
  ["5.15.2 FLOWER: not in the pack", "F.p2_hl_flowerPicked=true; try{ itemAdd('skyflower',1);", "F.p2_hl_flowerPicked=true; try{"],
  ["5.15.2 FLOWER: again and again", "if(F.p2_hl_flowerPicked) return; F.p2_hl_flowerPicked=true;", "F.p2_hl_flowerPicked=true;"],
  ["5.15.2 FLOWER: asks on every ride", "if(F.p2_hl_flowerPicked) openDialog([first], down);", "if(false) openDialog([first], down);"],
  ["5.15.2 PLANT: only one bed", "{ if(o.state!=='grown') return {act:'PLANT',tx:t.x,ty:t.y}; continue; }", "{ if(o.state!=='grown'&&o.tx===28) return {act:'PLANT',tx:t.x,ty:t.y}; continue; }"],
  ["5.15.2 PLANT: over a ripe crop", "{ if(o.state!=='grown') return", "{ if(true) return"],
  ["5.15.2 PLANT: stands where it always did", "if(o.tx!==a[0]||o.ty!==a[1]){", "if(false){"],
  ["5.15.2 GIFT: the plant stays", "++G._skyAway.t>100", "++G._skyAway.t>1e9"],
  ["5.15.2 GIFT: the plant blinks out", "G._skyAway={t:0}; h.dir='down';", "h.dir='down';"],
  ["5.15.2 GIFT: no word of Sir Aldric", "We should show Sir Aldric. He can teach us how to use it.", "Let us go and try it."],
  ["5.15.2 GIFT: held up for good", "--G.skyRaise.t<=0", "--G.skyRaise.t<=-900"],
  ["5.15.2 GIFT: the pack does not have it", "  if(F.p2_hl_skySword) list.push(", "  if(false) list.push("],
  ["5.15.2 GIFT: not counted as theirs", "!!(F.p2_ownSword||F.p2_hl_skySword)", "!!(F.p2_ownSwordX)"],
  ["5.15.2 LOCK: known at once", "(sklLive(k) || !!(k==='blade'?F.p2_skyWhirl:F.p2_skyVolley))", "true"],   // re-aimed v5.16.0
  ["5.15.3 LOCK: a hold is caught before it is taught", "function skyDown(k){ if(!skyKnows(k) ||", "function skyDown(k){ if(!skyHas(k) ||"],
  ["5.15.3 LOCK: starts untaught", "const h=leadHero(); if(!skyKnows(k) || !skyCan(h)) return false;", "const h=leadHero(); if(!skyHas(k) || !skyCan(h)) return false;"],
  ["5.15.3 NOTEPAD: no cave", "      {t:'Find the secret cave down on the forest floor', done:!!F.p2_hl_caveFound, hide:!(F.p2_hl_haulRoadKnown||F.p2_hl_caveFound)},", ""],   // re-aimed v5.15.4
  ["5.15.4 NOTEPAD: a cave before the road", "hide:!(F.p2_hl_haulRoadKnown||F.p2_hl_caveFound)}", "hide:false}"],
  ["5.15.3 NOTEPAD: never ticked", "done:!!F.p2_hl_caveFound, hide", "done:false, hide"],   // the v5.15.2 'says nothing' and 'teachers swapped' mutants retired: the message is gone
  ["5.15.2 LOCK: Coppergrip forgets Glide", "Seek out Glide the owl. Ask for some extra training.", "Practise with it."],
  ["5.15.2 LOCK: earlier buyers never hear", "if(F.p2_skyBow && !F.p2_skyBowGlide){", "if(false){"],
  ["5.15.2 LOCK: Coppergrip never stops", "  G.flags.p2_skyBowGlide=true;\n", "\n"],
  ["5.15.2 LOCK: nothing at the till", ".concat(k==='skybow'?hlSkyBowAdvice():[])", ""],
  ["5.15.2 WHIRL: four seconds", "const SKY={T:180", "const SKY={T:240"],
  ["5.15.2 WHIRL: a tap sets it off", "HOLD:13,", "HOLD:3,"],
  ["5.15.2 WHIRL: cannot be steered", "else moveHero(G.map,h,S.vx,S.vy);", "else {}"],
  ["5.15.2 WHIRL: a tap on a gargoyle", "()=>hurtEnemy(e,99,leadHero())", "()=>hurtEnemy(e,1,leadHero())"],
  ["5.15.2 WHIRL: reaches the whole road", "*1.3)<SKY.R+6)", "*1.3)<SKY.R+90)"],
  ["5.15.2 WHIRL: no rest after", "G.sky=null; G.skyRest=SKY.REST;", "G.sky=null; G.skyRest=0;"],
  ["5.15.2 WHIRL: goes on when he lets go", "if(H.used) skyStop(); return; }", "return; }"],
  ["5.15.2 WHIRL: through the door", "function skyClear(){ G.sky=null;", "function skyClear(){"],
  ["5.15.2 WHIRL: while held still", "G.state==='play' && !G.frozen && !LXM && !G.archery", "G.state==='play' && !LXM && !G.archery"],
  ["5.15.2 CUT: takes a kept tree", "|| o.gone || o.keep) return false;", "|| o.gone) return false;"],
  ["5.15.2 CUT: opens the hidden road", "!F.p2_hl_haulRoadKnown && hlgHiddenWay(o.tx,o.ty)) return false;", "false) return false;"],
  ["5.15.2 CUT: past Eric's twenty", "(F.p2_treesFelled||0)>=20) return false;\n  if(G.mapName==='swordfield')", "false) return false;\n  if(G.mapName==='swordfield')"],   // re-aimed v5.16.0
  ["5.15.2 CUT: fells nothing", "if(!amb) skyFell(h.x+8,h.y+10,SKY.R+4); }", "}"],
  ["5.15.2 CUT: fells half the wood", "skyFell(h.x+8,h.y+10,SKY.R+4)", "skyFell(h.x+8,h.y+10,SKY.R+80)"],
  ["5.15.2 VOLLEY: one arrow at a time", "for(let i=0;i<4;i++){ const a=S.a+i*1.5708;", "for(let i=0;i<1;i++){ const a=S.a+i*1.5708;"],
  ["5.15.2 VOLLEY: never turns", "else { S.a+=SKY.VSPIN;", "else {"],
  ["5.15.2 VOLLEY: arrows pass through", "a.l=0; foes[i][2]();", "a.l=0;"],
  ["5.15.2 VOLLEY: arrows go through walls", "if(tileBlocked(G.map,tx,ty)){ a.l=0;", "if(false){ a.l=0;"],
  ["5.15.2 VOLLEY: slower again", "VSPIN:0.2645", "VSPIN:0.23"],
  ["5.15.2 VOLLEY: a plain bow does it", "function skyBowOwned(){ const F=G.flags||{}; return !!F.p2_skyBow; }", "function skyBowOwned(){ return true; }"],
  ["5.15.2 ROADS: no whirl in an ambush", "return !!(G.ambush && G.ambush.phase==='fight');\n  return G.state==='play'", "return false;\n  return G.state==='play'"],
  ["5.15.2 SWORD: an ordinary swing is ordinary", "!h.dispBorrowed) ? 99 :", "!h.dispBorrowed) ? 2 :"],
  ["5.15.2 CAVE: nobody says it", "text:'Hang on, there is a secret cave!'", "text:'A cave.'"],
  ["5.15.2 CAVE: said every time", "  if(F.p2_hl_caveFound){ go(); return; }\n", ""],
  ["5.15.2 CAVE: trees in the way", "function hlCaveWay(tx,ty){ return tx<=2", "function hlCaveWay(tx,ty){ return tx<=-2"],
  ["5.15.2 CAVE: anywhere on the west edge", "&& ty>=25 && ty<=27 && (h.inX", "&& (h.inX"],
  ["5.15.2 CAVE: straight back in", "G._caveArm!==false && !F.p2_hl_beamCarry", "!F.p2_hl_beamCarry"],
  ["5.15.2 CAVE: with the beam", "G._caveArm!==false && !F.p2_hl_beamCarry;", "G._caveArm!==false;"],
  ["5.15.2 CAVE: always Arlo", "text:'Hang on, there is a secret cave!'}], go);", "text:'Hang on, there is a secret cave!'}].map(p=>(p.spkr='Arlo',p)), go);"],
  ["5.15.2 CAVE: five coins", "solid:true,coins:50,noHole:true", "solid:true,coins:5,noHole:true"],
  ["5.15.2 CAVE: ticks off the pipes\u2019 chest", "G.flags[o.flag||'p2_fk_coinChest']=true;", "G.flags.p2_fk_coinChest=true;"],
  ["5.15.2 CAVE: no way home", "addDoor(m,HLC.door[0],HLC.door[1],'hlground',1,26)", "addDoor(m,HLC.door[0],HLC.door[1],'highline',1,26)"],
  ["5.15.2 SAVES: the seed is lost", "if(F.p2_hl_skyPlanted){ F.p2_hl_skyPlanted=false; F.p2_hl_skyGrow=0; }", ""],
  ["5.15.2 SAVES: a second flower", "if(F.p2_hl_chStrength) F.p2_hl_flowerPicked=true; }", "}"],
  ["5.15.2 SAVES: every load digs it up", "if(_verLt(s.gv,'5.15.2')){ const F=G.flags;", "if(true){ const F=G.flags;"],
  ["5.15.2 OBJ: nothing about the plant", "(inHL && F.p2_hl_partEnd && F.p2_hl_skyPlanted && !F.p2_hl_skySword) ? 'See what", "false ? 'See what"],   // re-aimed v5.16.0
  ["5.16.0 ROAD: the banner forgets the seed", "(inHL && F.p2_hl_partEnd && F.p2_hl_seedGiven && !F.p2_hl_skyPlanted) ? 'Plant", "false ? 'Plant"],
  ["5.16.0 ROAD: the banner forgets Sir Aldric", "(F.p2_ot_part3Seen && F.p2_hl_skySword && !F.p2_skyWhirl) ?", "false ?"],
  ["5.16.0 ROAD: the banner forgets Glide", "(F.p2_ot_part3Seen && F.p2_skyBow && !F.p2_skyVolley) ?", "false ?"],
  ["5.16.0 PART 3: Brown Owl does not say why", "B('So is Part 3! Come back soon, boys.')", "B('Come back soon, boys.')"],
  ["5.16.0 PART 3: always the same answer", "][(n-1)%4])); return; }", "][0])); return; }"],
  ["5.16.0 PART 3: not a word at the first telling", "But he must be made ready, and so must Part 3.", "But he must be made ready."],
  ["5.16.0 LESSON: Glide never offers", "    if(skyLessonAsk('bow')) return;", ""],
  ["5.16.0 LESSON: Sir Aldric never offers", "    if(skyLessonAsk('blade')) return;", ""],
  ["5.16.0 LESSON: offered without the weapon", "(!!F.p2_skyBow && !F.p2_skyVolley)", "(!F.p2_skyVolley)"],
  ["5.16.0 LESSON: sword lesson without the sword", "(!!F.p2_hl_skySword && !F.p2_skyWhirl)", "(!F.p2_skyWhirl)"],
  ["5.16.0 LESSON: long speech every time", "again=!!(F.p2_sklMet||{})[k]", "again=false"],
  ["5.16.0 LESSON: learns nothing", "F[SKL[k].flag]=true; try{ saveGame", "try{ saveGame"],
  ["5.16.0 LESSON: learns both at once", "F[SKL[k].flag]=true;", "F.p2_skyWhirl=F.p2_skyVolley=true;"],
  ["5.16.0 LESSON: cannot try it", "return !!(S && S.k===k && (S.ph==='ring'||S.ph==='waves'));", "return false;"],
  ["5.16.0 LESSON: hands on during the show", "(S.ph==='ring'||S.ph==='waves'));", "true);"],
  ["5.16.0 LESSON: straw cannot be hit", "if(m.dead) return; m.dead=true; m.fall=0;", "return;"],
  ["5.16.0 LESSON: nobody loses", "if(S.bop>SKL_LET){", "if(false){"],
  ["5.16.0 LESSON: nothing ever reaches him", "if(d<11){ m.dead=true; m.bop=true; S.bop++;", "if(d<11){ m.dead=true; m.bop=true;"],
  ["5.16.0 LESSON: the ring stays down", "fxPop(h.x+8,h.y-16,'Hold it for longer!','#ffe39a'); sklRing(S); S.t=0;", "S.t=0;"],
  ["5.16.0 LESSON: left frozen", "S.o.facing=C.face; } G.frozen=false; skyClear(); }", "S.o.facing=C.face; } skyClear(); }"],
  ["5.16.0 LESSON: follows them out of the door", "if(G.mapName!==C.map){ skyLessonEnd(); return; }", ""],
  ["5.16.0 LESSON: no way home", "skyLessonEnd(); if(k==='blade') skyLessonHome();", "skyLessonEnd();"],
  ["5.16.0 LESSON: the clearing loses its trees", "  if(G.mapName==='swordfield') return false;", ""],
  ["5.16.0 LESSON: no whirl in the clearing", "(G.mapName!=='swordfield' || !!G.skyLes)", "G.mapName!=='swordfield'"],
  ["5.16.0 LESSON: chats through it", "  if(G.skyLes && o.id===SKL[G.skyLes.k].id){", "  if(false){"],
  ["5.16.0 RUMOUR: silence", "  if(frTalk(o,h)) return; ", "  "],
  ["5.16.0 RUMOUR: the same one for ever", "M[1]=(M[1]+1)%(chat?L.length*50:999);", "M[1]=0;"],
  ["5.16.0 RUMOUR: never past the tree", "if(F.p2_hl_support) return 'b'; return F.p2_hl_chWisdom", "return F.p2_hl_chWisdom"],
  ["5.16.0 RUMOUR: before the tree wakes", "return F.p2_hl_chWisdom?'a':''; }", "return 'a'; }"],
  ["5.16.0 RUMOUR: the Great Owl goes unnoticed", "if(F.p2_ot_part3Seen) return 'c'; ", ""],
  ["5.16.0 RUMOUR: two owls, one story", "o.id+'@'+frTwin(o) :", "o.id+'@0' :"],
  ["5.16.0 RUMOUR: the counter never opens", "if(!chat && (M[1]>=L.length || (o._frAt!=null && now-o._frAt<1800))) return false;", ""],
  ["5.16.0 RUMOUR: Rusty gossips first", "if(id==='rusty') return st==='b'?!!F.p2_ot_rustyFish:!!F.p2_ot_rustyWoke;", ""],
  ["5.16.0 RUMOUR: Sir Aldric gossips first", "return !sklPending('blade') && (st==='b'?!!F.p2_aldricLed:!!F.p2_aldricWoke);", "return true;"],
  ["5.16.0 QC: the second egg is One again", "openDialog(got ? [{spkr:'Arlo'", "openDialog(false ? [{spkr:'Arlo'"],
  ["5.16.0 QC: she gasps at the egg twice", "(((G.flags||{}).p2_hl_hpEggSeen) ?", "(false ?"],
  ["5.16.0 QC: sign on before the Laws", "if(!F.p2_hl_registered && !F.p2_hl_lawRead && !F.p2_hl_lawRumour) return", "if(false) return"],
  ["5.16.0 QC: sign on before the book", "if(!F.p2_hl_registered && !F.p2_hl_lawRead) return [rest", "if(false) return [rest"],
  ["5.16.0 QC: the same job twice", "if(!first && F.p2_hl_knotSig===sig)", "if(false)"],
  ["5.16.0 QC: every shelf the same", "{v:shV[(shN++)%shV.length],", "{v:'bottles',"],
  ["5.16.0 QC: the old price", "cost:125, flag:'p2_skyBow'", "cost:100, flag:'p2_skyBow'"],
  ["5.16.0 QC: Brackenfoot stands still", "if(F.p2_hl_registered) return [{spkr:'Brackenfoot'", "if(false) return [{spkr:'Brackenfoot'"],
  ["5.16.0 QC: Smallpaw stands still", "if(F.p2_hl_rung) return [{spkr:'Smallpaw'", "if(false) return [{spkr:'Smallpaw'"],
];

let bad = 0;
/* v5.10.15: the suite is big enough now that the whole set overruns a single run. SLICE=n/m
   runs the nth slice of m, so the set can be walked in pieces; no argument runs the lot. */
const SL=(process.env.SLICE||'').split('/').map(Number);
const FROM=+(process.env.MUT_FROM||0);   // v5.12.0: MUT_FROM=n runs only mutants n.. (for checking a new batch before the full run)
const M2=((SL.length===2 && SL[0]>0) ? M.filter((_,i)=> i%SL[1]===(SL[0]-1) && i>=FROM) : M.filter((_,i)=>i>=FROM));
if(process.env.MUT_ONLY){ const W=process.env.MUT_ONLY.split(',').map(Number); M2.length=0; M.forEach((m,i)=>{ if(W.includes(i)) M2.push(m); }); }   // v5.12.5a: re-run named mutants
if(process.env.MUT_LIST){ M.forEach((m,i)=>console.log(i, m[0])); process.exit(0); }
if(process.env.MUT_ANCHORS){ let miss=0; for(const [l,f] of M) if(GAME.split(f).length-1<1){ console.log('  MISSING anchor:', l); miss++; } console.log(miss?miss+' missing':'all '+M.length+' anchors present'); process.exit(miss?1:0); }   // v5.12.3: a dry anchor check
for (const [label, from, to] of M2) {
  if (GAME.split(from).length - 1 < 1) { console.log('  SKIP (anchor not found):', label); bad++; continue; }
  fs.writeFileSync(path.join(DIR, 'game.js'), GAME.split(from).join(to));
  const r = cp.spawnSync('node', ['v51014check.js'], { cwd: DIR, encoding: 'utf8', env: Object.assign({}, process.env, {FAILFAST:'1'}) });
  if (r.status === 0) { console.log('  SURVIVED (assertion is weak):', label); bad++; }
  else console.log('  killed -', label);
}
fs.writeFileSync(path.join(DIR, 'game.js'), GAME);
const clean = cp.spawnSync('node', ['v51014check.js'], { cwd: DIR, encoding: 'utf8' });
if (clean.status !== 0) { console.log('\nCLEAN RUN FAILED - the suite does not pass on the real file'); process.exit(1); }
console.log(bad ? `\n${bad} MUTANT(S) SURVIVED` : `\nALL ${M2.length} MUTANTS KILLED${M2.length!==M.length?' (slice '+(process.env.SLICE)+' of '+M.length+')':''}`);
process.exit(bad ? 1 : 0);
