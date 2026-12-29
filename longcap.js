'use strict';
/* longcap.js (v5.21.1) - RECORDS the "Longsight chosen" test link, on top of "Renown won". From
   devJumpRenownDone() it plays Slip on the boards, the Trials of Strength and Wisdom, the naming in the
   Great Hall, Longsight's charge and the medals, through the game's own talks and scenes, then writes what
   changed into game.js as DEV_HL_LONGSIGHT. Run it AFTER renowncap.js, whose recording it stands on.
   node longcap.js          -> record and write game.js
   node longcap.js --check  -> record and compare with what game.js holds (exit 1 if stale)   */
{ let r=20261229; Math.random=()=>{ r=(r*1103515245+12345)&0x7fffffff; return r/0x7fffffff; }; }      // the same recording every time
const fs=require('fs');
globalThis.require=require;
let src=fs.readFileSync('harness.js','utf8');
const rl=console.log, re=console.error; console.log=()=>{}; console.error=()=>{};
let bootErr=null; try{ (0,eval)(src.replace(/^'use strict';/,'')); }catch(e){ bootErr=e; }
console.log=rl; console.error=re;
const T=globalThis.__T; if(!T){ console.log('BOOT FAILED: '+(bootErr&&bootErr.message)); process.exit(1); }
const fail=m=>{ console.log('LONGCAP FAIL: '+m); process.exit(1); };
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

const later=()=>{};      // harness runs every timer straight away
T.devJumpRenownDone(); if(T.Dialogue.active) drain('the landing'); later(); T.G.state='play'; T.G.frozen=false;
const S0=JSON.parse(JSON.stringify(T.gatherSave()));
if(!F().p2_hl_chRenown || F().p2_hl_chStrength || F().p2_hl_chWisdom) fail('not at Renown won');
const slip=()=>{ onBoards(); for(let i=0;i<1200&&T.G.state==='play';i++) T.hlSlipFrame(); if(T.G.state==='dialog') drain('Slip'); for(let i=0;i<1200&&T.G._hlSlipWalk;i++) T.hlSlipFrame(); drain('Slip goes'); };
/* 1. Slip hurries by, the first time */
slip(); if(!F().p2_hl_slip1) fail('no Slip after Renown');
/* 2. STRENGTH: Strongknot, the beam down the old haul road, Mo and the cog, the winch, up the Sky Tree */
talk('strongknot','the big lift'); talk('strongknot','and again');
require('./haul.js')(T,drain,()=>{},{sayStrongknot:()=>talk('strongknot','names the road')});
talk('coppergrip','what was in the beam');
if((F().p2_bananas|0)<3) F().p2_bananas=3; talk('darkfeather','a bird to Mo');
{ const gw=T.G.maps.gateway, mo=gw.objects.find(o=>o.id==='moss'); T.G.coins=Math.max(T.G.coins|0,40); setMap('gateway'); T.doTalk(mo,T.G.bram); drain('Mo and the cog'); }
if(!F().p2_hl_moCalled) fail('Mo never agreed');
talk('strongknot','the cog is on its way');
setMap('hlroom_h8'); T.hlHoistScene(); require('./hoistplay.js')(T,{way:1,on:p=>p.forEach(x=>SAID.push(x.spkr+': '+x.text))}); if(T.G.frozen||T.G.hlPlay) fail('the Hoist House never let them go');
talk('strongknot','the splice'); if(!F().p2_hl_chStrength) fail('Strength not won');
if(!F().p2_hl_ascentShown){ T.hlStartAscent(); require('./hoistplay.js')(T,{on:p=>p.forEach(x=>SAID.push(x.spkr+': '+x.text))}); }
require('./deckwalk.js')(T,drain,{on:p=>p.forEach(x=>SAID.push(x.spkr+': '+x.text))}); later();
slip(); if(!F().p2_hl_slip2) fail('no Slip after Strength');
/* 3. WISDOM: the halves, the Hollow, the roots, the harvest */
T.setLXM(null); require('./wiswalk.js')(T,drain,{on:p=>p.forEach(x=>SAID.push(x.spkr+': '+x.text))}); later(); if(T.hlTrialsLeft()!==0) fail('a Trial is missing');
/* 4. the stone claw, shown to Longsight, and the hall called */
if(F().p2_hl_clawFound && !F().p2_hl_clawShown){ T.G._hlClawGive=true; talk('longsight','the claw'); T.G._hlClawGive=false; }
talk('longsight','before the hall');
/* 5. THE GREAT HALL: the boys name Longsight, the hall chants, she sits, her charge, the medals */
setMap('hlroom_council'); T.G.finn.x=10*TILE; T.G.finn.y=13*TILE; T.G.bram.x=11*TILE; T.G.bram.y=13*TILE; T.hlChamberScene();
{ let n=0; while(!F().p2_hl_partEnd && n++<40000){ if(T.G.state==='dialog'||T.Dialogue.active) drain('the Great Hall'); else if(T.G.hlFinale) T.updateHlFinale(1); else if(T.G._hallChant) T.hlHallChantTick(T.G.map); else { T.G.time++; if(T.hlCouncilState) T.hlCouncilState(T.G.map); if(n%500===0) T.hlChamberScene(); } } }
if(!F().p2_hl_nominated||!F().p2_hl_support||!F().p2_hl_seated||!F().p2_hl_medals||!F().p2_hl_seedGiven) fail('the Great Hall did not finish: '+JSON.stringify(Object.keys(F()).filter(k=>/nomin|supp|seat|medal|seed|partEnd/.test(k)))+' '+SAID.slice(-4).join(' | '));
later(); drain('the medals');
if(F().p2_hl_skyPlanted||F().p2_ot_part3Seen||F().p2_hl_skySword) fail('went past the charge');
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
const line='const DEV_HL_LONGSIGHT='+json+';   /* @@RECORDED-L@@ by longcap.js - do not edit by hand */';
const g=fs.readFileSync('game.js','utf8'), re2=/const DEV_HL_LONGSIGHT=.*?\/\* @@RECORDED-L@@[^\n]*\*\//;
if(!re2.test(g)) fail('no DEV_HL_LONGSIGHT line in game.js');
const cur=g.match(re2)[0];
console.log('longcap: '+Object.keys(R.flags).length+' flags, '+Object.keys(R.g).length+' bag fields, '+Object.values(R.objs).reduce((n,m)=>n+Object.keys(m).length,0)+' objects in '+Object.keys(R.objs).length+' maps; '+SAID.length+' lines said');
if(process.argv.includes('--said')) console.log(SAID.join('\n'));
if(process.argv.includes('--check')){ if(cur!==line){ console.log('longcap: game.js is STALE - run node longcap.js'); process.exit(1); } console.log('longcap: game.js is up to date'); process.exit(0); }
fs.writeFileSync('game.js', g.replace(re2, ()=>line));
console.log('longcap: wrote DEV_HL_LONGSIGHT ('+json.length+' chars)');
