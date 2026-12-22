'use strict';
/* renowncap.js (v5.13.2) - RECORDS the High Line half of the "High Line: Renown won" test link.
   From devJumpRenownDone(true) - everything before the High Line done - it plays the High Line
   the way a child does, through the game's own talks and actions, up to Inkpaw ticking Renown,
   then writes what changed (flags, bag, coins, room objects) into game.js as DEV_HL_RENOWN.
   node renowncap.js          -> record and write game.js
   node renowncap.js --check  -> record and compare with what game.js holds (exit 1 if stale)   */
const fs=require('fs');
globalThis.require=require;
let src=fs.readFileSync('harness.js','utf8');
const rl=console.log, re=console.error; console.log=()=>{}; console.error=()=>{};
let bootErr=null; try{ (0,eval)(src.replace(/^'use strict';/,'')); }catch(e){ bootErr=e; }
console.log=rl; console.error=re;
const T=globalThis.__T; if(!T){ console.log('BOOT FAILED: '+(bootErr&&bootErr.message)); process.exit(1); }
const fail=m=>{ console.log('RENOWNCAP FAIL: '+m); process.exit(1); };
const F=()=>T.G.flags, TILE=16;
const SAID=[];
const drain=(why)=>{ let g=0; while((T.G.state==='dialog'||T.Dialogue.active) && g++<300){ const D=T.getDialogue(); const pg=(D.pages||[])[D.i||0]||{};
    if(pg.text && !pg._seen){ pg._seen=1; SAID.push((pg.spkr||'(narr)')+': '+pg.text); }
    if(pg.opts&&pg.opts.length){ const b=D.i; T.Dialogue.advance(); if(T.G.state==='dialog'&&T.getDialogue().i===b&&T.getDialogue().pages===D.pages){ try{ T.Dialogue.pick(pg.opts.length-1); }catch(e){ T.Dialogue.active=false; } } continue; }
    T.Dialogue.advance(); }
  if(T.G.state==='dialog') fail('dialogue never drained: '+why); T.G.state='play'; };
const setMap=nm=>{ T.setLXM&&T.setLXM(null); T.G.map=T.G.maps[nm]; T.G.mapName=nm; T.G.state='play'; T.G.frozen=false; T.Dialogue.active=false; };
const onBoards=()=>{ T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode(); };
const roomApe=k=>{ for(const nm in T.G.maps){ if(nm.indexOf('hlroom_')!==0) continue; const o=T.G.maps[nm].objects.find(o=>o.kind==='hlape'&&o.kit===k&&!o.hall); if(o) return [nm,o]; } return null; };
/* a talk: in their room through hlTalkNpc (the TALK button), or on the boards through hlSay */
const talk=(k,why)=>{ const r=roomApe(k);
  if(r){ setMap(r[0]); const L=T.leadHero(); L.x=r[1].tx*TILE; L.y=(r[1].ty+1)*TILE; L.dir='up'; L.facing='up';
    T.hlCouncilState&&r[0]==='hlroom_council'&&T.hlCouncilState(T.G.map);
    T.hlTalkNpc(r[1]); }
  else { onBoards(); const p=T.hlSay(k)||[]; if(p.length) T.openDialog(p); }
  drain(why||k); };

T.devJumpRenownDone(true); T.G.state='play';
const S0=JSON.parse(JSON.stringify(T.gatherSave()));
if(!F().p2_ot_westOpen || !F().p2_fk_scrollGiven || F().p2_ot_badgeLv!==2 || !F().p2_swordSeal) fail('the road before the High Line is not done');

/* 1. up the lift and onto the boards: the Village Clerk and his plate */
onBoards(); for(let i=0;i<60 && T.G.state==='play';i++) T.hlGreetFrame(); drain('the welcome');
if(!F().hasHighMap) fail('no map plate');
/* 2. into the Great Hall: the uproar, Inkpaw introduces himself */
setMap('hlroom_council'); T.G.finn.x=10*TILE; T.G.finn.y=13*TILE; T.G.bram.x=11*TILE; T.G.bram.y=13*TILE;
T.hlChamberScene(); drain('the uproar');
if(!F().p2_hl_arrived) fail('the uproar never happened');
/* 3. outside, Oakhide: the Ape Law and its Trials */
talk('oakhide','the rumour'); if(!F().p2_hl_lawRumour) fail('no rumour');
/* 4. down to Owl Town: Toot's shelf, the Law read to them */
{ let nm=null, toot=null; for(const k in T.G.maps){ const o=T.G.maps[k].objects.find(o=>o.id==='toot'); if(o){ nm=k; toot=o; break; } }
  if(!toot) fail('no Toot'); setMap(nm); T.tootAtShelf(toot);
  for(let i=0;i<40 && !F().p2_hl_lawRead;i++){ drain('Toot'); try{ if(T.LB_close) T.LB_close(); }catch(e){} }
  drain('Toot, after the book'); }
if(!F().p2_hl_lawRead) fail('the Law was never read');
/* 5. back up to Inkpaw to register */
talk('inkpaw','he asks for the Law');
/* GIVE it from the pack, on the boards by him (hlGiveLaw's own path) */
{ onBoards(); T.G._hlLawGive=true; let p=null; try{ p=(T.hlIntro?T.hlIntro('inkpaw',T.hlSay('inkpaw')):T.hlSay('inkpaw')); } finally { T.G._hlLawGive=false; }
  if(p&&p.length) T.openDialog(p); drain('the Law given'); }
if(!F().p2_hl_registered){ console.log(SAID.slice(-12).join('\n')); console.log(JSON.stringify({rum:F().p2_hl_lawRumour,read:F().p2_hl_lawRead,arr:F().p2_hl_arrived,clerk:F().p2_hl_clerkMet,book:F().p2_hl_lawBook})); fail('not registered'); }
/* 6. THE TRIAL OF RENOWN, as hlsweep plays it but through the real TALK button */
talk('warmroost','too watery'); talk('honeypaw','the ask'); talk('muddystep','the hen'); talk('coppergrip','the hall');
{ const h=T.G.maps.hlroom_h3, hen=h.objects.find(o=>o.id==='hlclutch'); setMap('hlroom_h3');
  const fin=T.G.finn; fin.x=hen.tx*TILE; fin.y=(hen.ty+1)*TILE; fin.downed=false;
  for(let e=0;e<3;e++){ fin.invisible=true; T.Dialogue.active=false; T.doInteract(fin,hen); drain('the hen'); }
  fin.invisible=false; }
if(!F().p2_hl_egg) fail('no egg');
talk('downfeather','the eggs');
talk('honeypaw','the egg, no gum');
require('./bengarden.js')(T, drain);
if(!F().p2_hl_gum) fail('no gum');
talk('honeypaw','mix');
{ setMap('hlroom_h6'); const h6=T.G.map, fin=T.G.finn, br=T.G.bram; fin.x=6*TILE; fin.y=6*TILE; br.x=7*TILE; br.y=6*TILE;
  let n=0; while(!F().p2_hl_draughtItem && n++<3000){ T.hlKitchenState(h6); if(T.G.state==='dialog') drain('the draught'); }
  n=0; while(T.G.hpMix && n++<600){ T.hlKitchenState(h6); if(T.G.state==='dialog') drain('the draught, after'); }
  T.G.frozen=false; }
if(!F().p2_hl_draughtItem) fail('no draught');
{ setMap('hlroom_h2'); const h2=T.G.map; T.hlSpitHallState(h2);
  T.useSpitDrink(); drain('drunk');
  const pot=h2.objects.find(o=>o.id==='hlpot'); T.Dialogue.active=false; T.hlPayPot(T.G.bram,pot); drain('the pot');
  T.spitThrow(); for(let n=0;n<300 && T.getSpit() && (T.getSpit().fly||T.getSpit().ringWait>0);n++){ T.spitFrame(); if(T.G.state==='dialog') drain('the throw'); }
  drain('the ring');
  T.hlSpitHallState(h2); const p=h2.objects.find(o=>o.id==='hlapespit'); const lh=T.leadHero(); lh.x=p.tx*TILE; lh.y=p.ty*TILE+4; lh.facing='up'; lh.dir='up';
  T.doInteract(lh,p); drain('the pool'); T.Dialogue.active=false; T.G.held={id:'flask',action:'use'}; T.useHeld(lh); drain('the flask'); T.G.held=null; }
if(!F().p2_hl_rung) fail('the brass never rang');
if(T.itemCount('apespit')<1) fail('the flask took no ape spit');
talk('warmroost','after the ring');
talk('inkpaw','Renown entered');
if(!F().p2_hl_chRenown) fail('Inkpaw did not tick Renown');
if(F().p2_hl_chStrength || F().p2_hl_chWisdom || F().p2_hl_slip1) fail('went past Renown');
/* v5.14.0 (Christopher #10, #15): the third row dug and sown as well - a child with seed left over
   finishes the patch - and the boys have SEEN the old service road (walked past it off the lift) */
{ const M=T.G.maps.hlground; setMap('hlground'); const L=T.leadHero(); T.G.held={id:'shovel',action:'use',n:1};
  for(const b of M.objects.filter(o=>o.extra && o.kind==='benbed')){ b.vhidden=false; L.x=b.tx*TILE; L.y=b.ty*TILE; L.dir='down'; T.Dialogue.active=false;
    if(!T.G.held) T.G.held={id:'shovel',action:'use',n:1}; T.useHeld(L); let n=0; while(T.G.dig && n++<200) T.tickDig(); if(b.kind!=='plot') fail('the third row would not dig'); }
  T.G.held=null; if((F().p2_gwSeeds||0)<4){ T.G.coins=Math.max(T.G.coins|0,3); T.wrenBuy('seeds'); drain('Wren, more seed'); }
  setMap('hlground'); T.useGwSeeds(); T.G.state='play';
  for(const p of M.objects.filter(o=>o.extra && o.kind==='plot' && o.state==='empty')){ L.x=p.tx*TILE; L.y=p.ty*TILE; T.hlGroundFrame(M); if(T.G.state==='dialog') drain('sowing the third row'); }
  for(const hh of T.heroes()) hh.seeds=0;
  if(M.objects.some(o=>o.ben && (o.kind!=='plot' || o.state==='empty'))) fail('Old Ben\u2019s garden is not all dug and sown');
  F().p2_hl_haulRoadSeen=true; }
T.G.state='play'; T.G.frozen=false;
const S1=JSON.parse(JSON.stringify(T.gatherSave()));

/* ---- what changed ---- */
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const R={flags:{}, g:{}, objs:{}};
for(const k of new Set(Object.keys(S0.flags).concat(Object.keys(S1.flags)))){
  if(!(k in S1.flags)) R.flags[k]=null; else if(!eq(S0.flags[k],S1.flags[k])) R.flags[k]=S1.flags[k]; }
for(const k of ['coins','sweets','catfood','flowers','apples','flowerCols','crops','shopBought','potions']) if(!eq(S0[k],S1[k])) R.g[k]=S1[k];
const NOISE=/^(ringT|walk|walkPh|sayT|anim|t|tick|blinkT|bob|ph|wait|waitT|rWait|ri|leading|talkT|cheer|seed)$/;
for(const nm in S1.maps){ const a=(S0.maps[nm]||{o:[]}).o, b=S1.maps[nm].o;
  b.forEach((o,i)=>{ const p=a[i]||{}; const d={}; let any=false;
    for(const k of new Set(Object.keys(p).concat(Object.keys(o)))){ if(NOISE.test(k)) continue; if(!eq(p[k],o[k])){ d[k]=(k in o)?o[k]:null; any=true; } }
    if(any){ d.kind=o.kind; (R.objs[nm]=R.objs[nm]||{})[i]=d; } }); }
const json=JSON.stringify(R);
const line='const DEV_HL_RENOWN='+json+';   /* @@RECORDED@@ by renowncap.js - do not edit by hand */';
const g=fs.readFileSync('game.js','utf8'), re2=/const DEV_HL_RENOWN=.*?\/\* @@RECORDED@@[^\n]*\*\//;
if(!re2.test(g)) fail('no DEV_HL_RENOWN line in game.js');
const cur=g.match(re2)[0];
console.log('renowncap: '+Object.keys(R.flags).length+' flags, '+Object.keys(R.g).length+' bag fields, '+Object.values(R.objs).reduce((n,m)=>n+Object.keys(m).length,0)+' objects in '+Object.keys(R.objs).length+' maps; '+SAID.length+' lines said');
if(process.argv.includes('--said')) console.log(SAID.join('\n'));
if(process.argv.includes('--check')){ if(cur!==line){ console.log('renowncap: game.js is STALE - run node renowncap.js'); process.exit(1); } console.log('renowncap: game.js is up to date'); process.exit(0); }
fs.writeFileSync('game.js', g.replace(re2, ()=>line));
console.log('renowncap: wrote DEV_HL_RENOWN ('+json.length+' chars)');
