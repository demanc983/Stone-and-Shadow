/* hlsweep.js — the QA sweep Christopher asked for. NO code changes: it walks the built
   High Line arc and LOGS findings. Three parts:
     A. the dialogue matrix — every speaker, twice, at every stage of the arc
        (nulls and never-changing speakers are automatic findings; the full
        transcript goes to /tmp/hl_dialogue.txt for the eyeball pass)
     B. three full playtests — different rumour routes, trial orders and gear
        routes, with Slip's beats and a save/reload mid-run in the third
     C. the interiors table — objects and furniture per interior, High Line
        huts beside Gateway / Fish King Lake / Owl Town rooms
   Boots the game exactly as harness.js does (it IS harness.js, silenced). */
'use strict';
const fs=require('fs');
globalThis.require=require;                                     // the harness evals at global scope and needs it there
let src=fs.readFileSync('harness.js','utf8');
const rl=console.log, re=console.error; console.log=()=>{}; console.error=()=>{};
let bootErr=null; try{ (0,eval)(src.replace(/^'use strict';/,'')); }catch(e){ bootErr=e; }
console.log=rl; console.error=re;
const T=globalThis.__T;
const haul=require('./haul.js');   // v5.10.14: the on-screen haul
if(!T){ console.log('BOOT FAILED: '+(bootErr&&bootErr.message)); process.exit(1); }

const FINDINGS=[]; const log=(sev,area,msg)=>FINDINGS.push({sev,area,msg});
const OUT=[];
const drain=(why)=>{ let g=0; while(T.G.state==='dialog' && g++<200){ const D=T.getDialogue(); const pg=(D.pages||[])[D.i||0]||{};
    /* v5.10.17: an options page (the naming) - a drain DECLINES: the last option, Longsight */
    if(pg.opts&&pg.opts.length){ const b=D.i; T.Dialogue.advance(); if(T.G.state==='dialog'&&T.getDialogue().i===b&&T.getDialogue().pages===D.pages){ try{ T.Dialogue.pick(pg.opts.length-1); }catch(e){ T.Dialogue.active=false; } } continue; }
    T.Dialogue.advance(); }
  if(T.G.state==='dialog'){ log('FAIL','engine','dialogue never drained: '+why); T.G.state='play'; } };
const F=()=>T.G.flags;
const resetHL=()=>{ for(const k of Object.keys(T.G.flags)) if(k.indexOf('p2_hl_')===0) delete T.G.flags[k];
  T.G.flags.p2_apeSpit=0; T.G.flags.p2_skyFlowers=0;
  delete T.G.flags.hasHighMap; delete T.G._hlGreeting; T.G._hlGreetOut=null; T.G._hlGreetSpot=null; T.G._hlSlipTalk=0; T.G._hlNudge=false;                 // v5.9.10 QA: the welcome resets with the arc
  { const p=T.G.maps.hlroom_h2&&T.G.maps.hlroom_h2.objects.find(o=>o.id==='hlapespit'); if(p) p.gone=false; } };

/* ================= PART A — THE DIALOGUE MATRIX ================= */
const KITS=['oakhide','ironback','inkpaw','greybrow','muddyleaf','longsight','warmroost',
            'coppergrip','honeypaw','strongknot','downfeather','muddystep','darkfeather','mo','oldben'];
const STAGES=[
  ['fresh',       ()=>{ resetHL(); }],
  ['arrived',     ()=>{ F().p2_hl_arrived=true; }],
  ['rumour',      ()=>{ F().p2_hl_lawRumour=true; }],
  ['lawRead',     ()=>{ F().p2_hl_lawRead=true; }],
  ['registered',  ()=>{ F().p2_hl_registered=true; }],
  ['renown won',  ()=>{ F().p2_hl_secret=true; F().p2_hl_honey=true; F().p2_hl_resin=true; F().p2_hl_egg=true; F().p2_hl_gum=true; F().p2_hl_hpTold=true;   // v5.12.2: the gum too
                        F().p2_hl_draught=true; F().p2_hl_spatOnce=true; F().p2_hl_chRenown=true; }],
  ['beam in',     ()=>{ F().p2_hl_gearAsked=true; F().p2_hl_hoistBeam=true; F().p2_hl_medalFound=true; }],
  ['mo called',   ()=>{ F().p2_hl_moCalled=true; }],
  ['mo here',     ()=>{ F().p2_hl_moHere=true; F().p2_hl_hoistGear=true; }],
  ['strength won',()=>{ F().p2_hl_chStrength=true; }],
  ['wisdom won',  ()=>{ F().p2_hl_turnedOne=true; F().p2_hl_chWisdom=true; }],
  ['met Longsight',()=>{ F().p2_hl_metLongsight=true; }],
  ['nominated',   ()=>{ F().p2_hl_nominated=true; }],
  ['seated',      ()=>{ F().p2_hl_seated=true; }],
  ['support',     ()=>{ F().p2_hl_support=true; }],
];
const seenByKit={}; for(const k of KITS) seenByKit[k]=new Set();
OUT.push('==================== THE DIALOGUE MATRIX ====================');
for(const [stage,setup] of STAGES){
  setup();
  OUT.push('\n----- stage: '+stage+' -----');
  for(const k of KITS){
    const before=JSON.stringify(Object.keys(F()).filter(x=>x.indexOf('p2_hl_')===0).sort().map(x=>[x,F()[x]]));
    let p1,p2;
    try{ p1=T.hlSay(k); }catch(e){ log('FAIL','dialogue',k+' THREW at "'+stage+'": '+e.message); continue; }
    try{ p2=T.hlSay(k); }catch(e){ log('FAIL','dialogue',k+' THREW on repeat at "'+stage+'": '+e.message); continue; }
    if(p1==null || !p1.length){ log('FAIL','dialogue',k+' has NOTHING to say at "'+stage+'" (null/empty)'); continue; }
    if(p2==null || !p2.length){ log('FAIL','dialogue',k+' goes SILENT on a second talk at "'+stage+'"'); }
    const t1=p1.map(p=>(p.spkr||'')+': '+p.text).join(' | ');
    const t2=(p2||[]).map(p=>(p.spkr||'')+': '+p.text).join(' | ');
    seenByKit[k].add(t1);
    OUT.push('['+k+'] '+t1);
    if(t2!==t1) OUT.push('['+k+'] (again) '+t2);
    const after=JSON.stringify(Object.keys(F()).filter(x=>x.indexOf('p2_hl_')===0).sort().map(x=>[x,F()[x]]));
    if(before!==after) OUT.push('['+k+'] (talk advanced the story here)');
  }
}
for(const k of KITS){
  if(seenByKit[k].size<=1) log('WARN','dialogue',k+' says the SAME thing at every stage of the arc ('+seenByKit[k].size+' distinct)');
  else OUT.push('\n'+k+': '+seenByKit[k].size+' distinct speeches across the arc');
}
fs.writeFileSync('/tmp/hl_dialogue.txt', OUT.join('\n'));

/* ================= PART B — THREE PLAYTESTS ================= */
const onBoards=()=>{ T.setLXM(null); T.G.state='play';
  T.G.map=T.G.maps.highline; T.G.mapName='highline';
  T.placeHeroes(T.G.maps.highline); T.lxSyncMode(); };
/* v5.10.13: Slip WALKS in from the arrival deck at 1.3px a frame, talks, and walks off again - the
   old forty-frame beat never saw her arrive. Run her in, drain the talk, and run her out. */
const slipBeat=()=>{ onBoards();
  for(let i=0;i<1200 && T.G.state==='play';i++) T.hlSlipFrame();
  if(T.G.state==='dialog') drain('slip beat');
  for(let i=0;i<1200 && T.G._hlSlipWalk;i++) T.hlSlipFrame();
  if(T.G.state==='dialog') drain('slip (Arlo, after she has gone)'); };   // RECONCILED (v5.12.2 #3)
const say=(k,why)=>{ const p=T.hlSay(k);
  if(p==null||!p.length){ log('FAIL','playtest','SILENT: '+k+' ('+why+')'); return ''; }
  return p.map(x=>x.text).join(' '); };
const winRenown=()=>{ say('warmroost','too watery'); say('honeypaw','the ask');
  say('muddystep','the hen'); say('coppergrip','the hall');
  /* v5.10.5: ONE puzzle. She pecks whoever she can see; Arlo unseen takes the egg. */
  { const h5=T.G.maps.hlroom_h3, hen=h5.objects.find(o=>o.id==='hlclutch');   // RECONCILED (v5.12.3 #9): the hen lives at High Line Farm now
    const k={m:T.G.map,n:T.G.mapName}; T.setLXM&&T.setLXM(null); T.G.map=h5; T.G.mapName='hlroom_h3';
    const fin=T.G.finn; fin.x=hen.tx*16; fin.y=(hen.ty+1)*16; fin.downed=false; fin.invisible=false;
    T.Dialogue.active=false; T.doInteract(fin,hen);
    let n=0; while(T.Dialogue.active && n++<60) T.Dialogue.advance();
    if(F().p2_hl_egg) log('FAIL','playtest','the hen gave her egg to a boy she could see');
    /* v5.10.8a: Downfeather's bargain is THREE - two for her babies, one the boys keep */
    for(let e=0;e<3;e++){ fin.invisible=true; T.Dialogue.active=false; T.doInteract(fin,hen);
      n=0; while(T.Dialogue.active && n++<60) T.Dialogue.advance(); }
    fin.invisible=false; T.G.map=k.m; T.G.mapName=k.n; }
  if(!F().p2_hl_egg) log('FAIL','playtest','Arlo could not take the egg unseen');
  /* RECONCILED (v5.12.2 #6): Old Ben's garden for the fresh gum first */
  say('honeypaw','the egg, no gum');
  try{ require('./bengarden.js')(T, drain); }catch(e){ log('FAIL','playtest','Old Ben\u2019s garden: '+e.message); F().p2_hl_gum=true; }
  say('honeypaw','mix');
  /* v5.10.12: she MAKES it - the talk only arms G._hpMixAfter; hlKitchenState walks her to the
     ovens, mixes, and brings the tube back. The sweep has to run her kitchen frames, as play does. */
  { const h6=T.G.maps.hlroom_h6; const k={m:T.G.map,n:T.G.mapName}; T.setLXM&&T.setLXM(null);
    T.G.map=h6; T.G.mapName='hlroom_h6'; T.G.state='play'; T.Dialogue.active=false;
    const fin=T.G.finn, br=T.G.bram; fin.x=6*16; fin.y=6*16; br.x=7*16; br.y=6*16;
    let n=0; while(!F().p2_hl_draughtItem && n++<3000){ T.hlKitchenState(h6); }
    if(T.G.state==='dialog') drain('the draught handed over');
    n=0; while(T.G.hpMix && n++<600) T.hlKitchenState(h6);
    if(T.G.frozen) log('FAIL','playtest','Honeypaw left the boys frozen after the draught');
    T.G.map=k.m; T.G.mapName=k.n; }
  /* v5.10.9: the drink is an item - drunk at the hall, then a coin in the pot */
  if(!F().p2_hl_draughtItem) log('FAIL','playtest','Honeypaw did not hand the drink over');
  { const h2=T.G.maps.hlroom_h2; const k={m:T.G.map,n:T.G.mapName}; T.G.map=h2; T.G.mapName='hlroom_h2';
    T.Dialogue.active=false; T.useSpitDrink(); let n=0; while(T.Dialogue.active&&n++<20) T.Dialogue.advance();
    const pot=h2.objects.find(o=>o.id==='hlpot'); T.G.coins=Math.max(T.G.coins||0,2);
    T.Dialogue.active=false; T.hlPayPot(T.G.bram,pot); n=0; while(T.Dialogue.active&&n++<20) T.Dialogue.advance();
    T.G.map=k.m; T.G.mapName=k.n; }
  if(!F().p2_hl_draught) log('FAIL','playtest','the drink was not drunk');
  T.spitThrow(); for(let n=0;n<200 && T.getSpit() && (T.getSpit().fly||T.getSpit().ringWait>0);n++) T.spitFrame();   // the ringing throw, the harness's own way
  if(!F().p2_hl_rung) log('FAIL','playtest','the thick draught did not ring the brass');   // RECONCILED (v5.12.2 #4): the ring is p2_hl_rung; Inkpaw ticks Renown
  { const m=T.G.maps.hlroom_h2, p=m.objects.find(o=>o.id==='hlapespit');                  // and the flask, through the BUTTON this time (QA B1)
    F().p2_hasFlask=true; const k={m:T.G.map,n:T.G.mapName};
    T.setLXM&&T.setLXM(null); T.G.map=m; T.G.mapName='hlroom_h2'; T.hlSpitHallState(m);
    const lh=T.leadHero(); lh.x=p.tx*16; lh.y=p.ty*16+4; lh.facing='up'; lh.dir='up';
    if(T.actionLabelFor(lh)!=='LOOK') log('FAIL','playtest','the spit pool shows no button');   // RECONCILED (v5.12.2 #1): LOOK - the flask is USED
    T.doInteract(lh, p); drain('the pool, looked at');
    T.Dialogue.active=false; T.G.held={id:'flask',action:'use'}; T.useHeld(lh); drain('the flask at the pool');
    if(T.itemCount('apespit')<1) log('FAIL','playtest','the flask at the pool took no ape spit');
    T.G.map=k.m; T.G.mapName=k.n; }
  T.Dialogue.active=false; say('inkpaw','the brass rung');   // RECONCILED (v5.12.2 #4): Renown is entered by Inkpaw
  if(!F().p2_hl_chRenown) log('FAIL','playtest','Inkpaw did not tick Renown after the brass'); };
const winStrength=(route)=>{ say('strongknot','the ask');
  /* v5.10.14: the beam is WALKED - down the felled haul road, lifted, carried east, into the car,
     and met by Strongknot on the boards. Driven on screen by haul.js, never by hlBeamHaul(). */
  try{ const r=haul(T,drain,log,{ sayStrongknot:()=>say('strongknot','the haul road') });
    log('NOTE','playtest','the haul walked: efforts '+r.efforts+', felled '+r.felled+', drops '+r.drops); }
  catch(e){ log('FAIL','playtest','the beam could not be walked up: '+e.message); }
  /* v5.9.14: the bird carries WORD only - Mo will not cut a gear she has not counted - so the
     broken one goes down the tree in the boys' own hands either way. */
  if(route==='bird') say('darkfeather','bird');
  { const gw=T.G.maps.gateway, mo=gw.objects.find(o=>o.id==='moss');
    const k={m:T.G.map,n:T.G.mapName}; T.G.map=gw; T.G.mapName='gateway';
    /* v5.10.13: she cuts the cog for TWENTY COINS, paid at the cart with the broken one in hand.
       The boys are funded here as a player would be (the Stores and the pot are driven elsewhere),
       and the sweep insists the twenty actually moved. */
    const c0=Math.max(T.G.coins|0,20); T.G.coins=c0;
    F().p2_moMet=true; T.doTalk(mo, T.G.bram); drain('mo at her cart'); T.G.map=k.m; T.G.mapName=k.n;
    if(!F().p2_hl_moCalled) log('FAIL','playtest','Mo never agreed to cut the cog');
    else if(T.G.coins!==c0-20) log('FAIL','playtest','Mo took the wrong fee ('+(c0-T.G.coins)+' coins)'); }
  { const k={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_h8; T.G.mapName='hlroom_h8';
    T.hlHoistScene(); const all=require('./hoistplay.js')(T).join(' | '); try{ require('./deckwalk.js')(T, drain); }catch(e){ log('FAIL','playtest','Strength: '+e.message); } T.G.map=k.m; T.G.mapName=k.n; T.setLXM(null);   // RECONCILED v5.14.7: the cog, the rope, the winch and the goodbyes, played
    if(!/Hold on tight/.test(all)) log('WARN','playtest','the splice did not end at the crank'); }
  const s=say('strongknot','splice');
  /* v5.9.10b: the ride itself - start it, run it through, and prove it lands clean */
  if(F().p2_hl_chStrength && !F().p2_hl_ascentShown){
    T.hlStartAscent(); require('./hoistplay.js')(T);
    if(T.G.hlAscent){ log('FAIL','playtest','the first ascent never landed'); T.G.hlAscent=null; }
    if(!F().p2_hl_ascentShown) log('FAIL','playtest','the ascent latch never set'); } };
const wiswalk=require('./wiswalk.js');   // v5.10.17: the Founders' Key, walked
const winWisdom=()=>{ try{ wiswalk(T, drain, { say:(k)=>{ const p=T.hlSay(k); return p||[]; }, order:['muddyleaf','greybrow'], oneAtATime:true }); }catch(e){ log('FAIL','playtest','Wisdom: '+e.message); F().p2_hl_chWisdom=true; } };
const act3=()=>{ say('longsight','meeting her'); F().p2_hl_metLongsight=true;
  const k={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council';
  T.hlChamberScene(); drain('act 3');
  { let g=0; while(g++<8000){ if(T.G.state==='dialog'){ drain('the great hall'); continue; } T.G.state='play'; if(T.G._hallChant) T.hlHallChantTick(T.G.map); else if(T.G.hlFinale) T.updateHlFinale(); else break; } drain('after the medals');   // v5.13.1
    if(T.G._hallChant||T.G.hlFinale||T.G.frozen) log('FAIL','playtest','the Great Hall never let the boys go'); }
  T.G.map=k.m; T.G.mapName=k.n; };
function playtest(n, rumourVia, order, gearRoute, withSaveReload){
  resetHL(); T.G.state='play';
  const label='playtest '+n+' ['+rumourVia+' / '+order.join('>')+' / mo by '+gearRoute+']';
  /* the STORES sells stamps (QA F1): buy one mid-run, through the real menu */
  if(n===2){ F().p2_ot_westOpen=true; F().p2_hl_draught=true;
    const pages=T.hlSay('coppergrip'), last=pages[pages.length-1];
    const stampOpt=last&&last.opts&&last.opts.find(o=>/stamp/i.test(o.t));
    if(!stampOpt) log('FAIL','playtest',label+': the Stores has no stamp menu');
    else { T.G.coins=5; const b4=(F().p2_stamps||0); T.Dialogue.active=false; stampOpt.fn();
      if(!(T.G.coins===2&&(F().p2_stamps||0)===b4+1)) log('FAIL','playtest',label+': the stamp purchase moved the wrong coins');
      drain('stamp'); }
    delete F().p2_hl_draught; }
  /* the WELCOME first - the Village Clerk and his plate, before anything else can happen */
  onBoards();
  for(let i=0;i<40 && T.G.state==='play';i++) T.hlGreetFrame();
  { const said=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
    if(!/have my map of the village/.test(said)) log('FAIL','playtest',label+': the Village Clerk never welcomed the boys');
    if(!F().hasHighMap) log('FAIL','playtest',label+': the plate was never handed over'); }
  drain('the welcome');
  if(!T.currentAreaMapHeld||!(()=>{const k={m:T.G.map,n:T.G.mapName};T.G.map=T.G.maps.highline;T.G.mapName='highline';const r=T.currentAreaMapHeld();T.G.map=k.m;T.G.mapName=k.n;return r;})())
    log('FAIL','playtest',label+': the map icon does not know the plate is held');
  /* arrival + the rumour, by one of the three routes */
  F().p2_hl_arrived=true;
  /* v5.10.17 (QA #1): the legend is Oakhide's alone now. A child who asks Ironback first is
     pointed at Oakhide (no latch), and only Oakhide sets the rumour. */
  if(rumourVia==='ironback'){ say('ironback','asked first'); if(F().p2_hl_lawRumour) log('FAIL','playtest',label+': Ironback set the rumour himself'); }
  say('oakhide','the rumour');
  if(!F().p2_hl_lawRumour) log('FAIL','playtest',label+': the '+rumourVia+' route never taught the Trials');
  F().p2_hl_lawRead=true;                                        // Bough and Crown, read in Owl Town
  /* v5.9.14: since v5.9.13 the clerk INTRODUCES himself first - who he is, the two claimants,
     the deadlock - and stamps them in on the next talk. Two visits, as a player would make. */
  say('inkpaw','the clerk introduces himself');
  say('inkpaw','registration');
  if(!F().p2_hl_registered){ log('FAIL','playtest',label+': registration failed'); return; }
  slipBeat();                                                    // too early - she must NOT appear
  if(F().p2_hl_slip1) log('FAIL','playtest',label+': Slip appeared before any Trial');
  const win={renown:winRenown, strength:()=>winStrength(gearRoute), wisdom:winWisdom};
  let visits=0;
  for(const step of order){ win[step](); slipBeat(); visits++;
    if(process.env.DBG) log('NOTE','playtest',label+' flags: '+['p2_hl_haulRoadKnown','p2_hl_hoistBeam','p2_hl_hoistGear','p2_hl_gearOld','p2_hl_medalFound','p2_hl_knotTold','p2_hl_arrived','p2_moUp','p2_hl_moAgreed'].map(k=>k+'='+F()[k]).join(' '));
    if(process.env.DBG) log('NOTE','playtest',label+' after '+step+': ch='+[!!F().p2_hl_chRenown,!!F().p2_hl_chStrength,!!F().p2_hl_chWisdom].join()+' slip='+[!!F().p2_hl_slip1,!!F().p2_hl_slip2,!!F().p2_hl_slip3].join()+' state='+T.G.state+' left='+T.hlTrialsLeft());
    if(withSaveReload && visits===2){
      const sv=JSON.parse(JSON.stringify(T.gatherSave()));
      T.applySave(sv); T.G.state='play';
      if(3-T.hlTrialsLeft()!==2) log('FAIL','playtest',label+': the save/reload lost a Trial');
    } }
  /* RECONCILED (v5.13.0, Christopher): two visits - after the first two Trials; the third is retired */
  if(!F().p2_hl_slip1||!F().p2_hl_slip2||F().p2_hl_slip3) log('FAIL','playtest',label+': Slip visits wrong ('+[!!F().p2_hl_slip1,!!F().p2_hl_slip2,!!F().p2_hl_slip3].join(',')+')');
  if(T.hlTrialsLeft()!==0){ log('FAIL','playtest',label+': trials incomplete'); return; }
  act3();
  if(!F().p2_hl_support) log('FAIL','playtest',label+': the objective never completed');
  say('coppergrip','the medal'); say('coppergrip','slip payoff');
  if(!F().p2_hl_slipNoted) log('WARN','playtest',label+': Coppergrip never paid Slip off (medal may outrank in one talk - fine if reachable next talk)');
  const flowers=(F().p2_skyFlowers||0), spit=(F().p2_apeSpit||0);
  if(flowers<1||spit<1) log('FAIL','playtest',label+': potion ingredients short (flowers '+flowers+', spit '+spit+')');
  OUT2.push(label+': COMPLETE - support won, ingredients in hand, '+(3-T.hlTrialsLeft())+'/3 trials');
}
const OUT2=[];
playtest(1,'oakhide', ['renown','strength','wisdom'], 'bird',   false);
playtest(2,'ironback',['wisdom','strength','renown'], 'gateway',false);
playtest(3,'ironback',  ['strength','wisdom','renown'], 'bird',   true);

/* ================= PART C — THE INTERIORS TABLE ================= */
const rooms=['hlroom_h1','hlroom_h2','hlroom_h3','hlroom_h4','hlroom_h5','hlroom_h6','hlroom_h7','hlroom_h8',
             'hlroom_council','hlhollow','tootbooks','wandwhisk','lantern','mossmortar','sushihut','fishshop','gwtower','cave'];
const OUT3=['map                 size      objects  kinds'];
for(const r of rooms){ const m=T.G.maps[r]; if(!m){ OUT3.push(r+'  (unbuilt)'); continue; }
  const kinds={}; for(const o of m.objects) kinds[o.kind]=(kinds[o.kind]||0)+1;
  OUT3.push((r+'                    ').slice(0,20)+(m.w+'x'+m.h+'      ').slice(0,10)+
    (''+m.objects.length+'        ').slice(0,9)+Object.entries(kinds).map(([k,n])=>k+(n>1?'\u00d7'+n:'')).join(' ')); }

/* ================= THE REPORT ================= */
console.log('\n=========== HL SWEEP: FINDINGS ===========');
if(!FINDINGS.length) console.log('  (no automatic findings)');
for(const f of FINDINGS) console.log('  ['+f.sev+'] ('+f.area+') '+f.msg);
console.log('\n=========== PLAYTESTS ===========');
for(const l of OUT2) console.log('  '+l);
console.log('\n=========== INTERIORS ===========');
for(const l of OUT3) console.log('  '+l);
console.log('\nfull dialogue transcript: /tmp/hl_dialogue.txt ('+OUT.length+' lines)');
