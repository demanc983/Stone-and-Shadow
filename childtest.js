/* childtest.js — two playthroughs AS A CHILD WOULD PLAY: mistakes, wrong things, wandering
   off, mashing buttons, forgetting the objective and reading the banner to remember.
   Answers Christopher's four questions with evidence:
     1. does the game get you there anyway?
     2. is it child-proof (no wedges, no deadlocks, nothing breaks when mashed)?
     3. is the banner logical and RIGHT at every stage?
     4. is there a High Line challenges list?
   Boots exactly as hlsweep does. LOGS findings; changes nothing. */
'use strict';
const fs=require('fs');
globalThis.require=require;
let src=fs.readFileSync('harness.js','utf8');
const rl=console.log, re=console.error; console.log=()=>{}; console.error=()=>{};
let bootErr=null; try{ (0,eval)(src.replace(/^'use strict';/,'')); }catch(e){ bootErr=e; }
console.log=rl; console.error=re;
const T=globalThis.__T;
const haul=require('./haul.js');   // v5.10.14: the on-screen haul
if(!T){ console.log('BOOT FAILED: '+(bootErr&&bootErr.message)); process.exit(1); }

const FINDINGS=[]; const log=(sev,area,msg)=>FINDINGS.push({sev,area,msg});
const NOTES=[];
const F=()=>T.G.flags;
const drain=(why)=>{ let g=0; while(T.G.state==='dialog' && g++<300){ const D=T.getDialogue(); const pg=(D.pages||[])[D.i||0]||{};
    /* v5.10.17: an options page (the naming) - a drain DECLINES: the last option, Longsight */
    if(pg.opts&&pg.opts.length){ const b=D.i; T.Dialogue.advance(); if(T.G.state==='dialog'&&T.getDialogue().i===b&&T.getDialogue().pages===D.pages){ try{ T.Dialogue.pick(pg.opts.length-1); }catch(e){ T.Dialogue.active=false; } } continue; }
    T.Dialogue.advance(); }
  if(T.G.state==='dialog'){ log('FAIL','deadlock','dialogue never ended: '+why); T.G.state='play'; } };
const resetHL=()=>{ for(const k of Object.keys(T.G.flags)) if(k.indexOf('p2_hl_')===0) delete T.G.flags[k];
  T.G.flags.p2_apeSpit=0; T.G.flags.p2_skyFlowers=0;
  delete T.G.flags.hasHighMap; delete T.G._hlGreeting; T.G._hlGreetOut=null; T.G._hlGreetSpot=null; T.G._hlSlipTalk=0; T.G._hlNudge=false;
  { const p=T.G.maps.hlroom_h2.objects.find(o=>o.id==='hlapespit'); if(p) p.gone=false; } };
const banner=()=>{ T.setObjective(); const e=globalThis.document.getElementById('objText'); return (e&&e.textContent)||''; };

/* ---------- QUESTION 3: THE BANNER, state by state ---------- */
const EXPECT=[
  [{}, 'Obtain the support of the High Village Council.'],
  [{p2_hl_arrived:1}, 'Obtain the support of the High Village Council.'],
  [{p2_hl_arrived:1,p2_hl_lawRumour:1}, 'Search for the Laws of the Apes in Owl Town.'],
  [{p2_hl_arrived:1,p2_hl_lawRumour:1,p2_hl_lawRead:1}, 'Tell Inkpaw you have read the Laws of the Apes.'],
  [{p2_hl_arrived:1,p2_hl_lawRumour:1,p2_hl_lawRead:1,p2_hl_registered:1}, /maybe start at the spitting hall/],
  [{p2_hl_arrived:1,p2_hl_lawRumour:1,p2_hl_lawRead:1,p2_hl_registered:1,p2_hl_spatOnce:1}, /Win the Ape Trials/],
  [{p2_hl_arrived:1,p2_hl_lawRumour:1,p2_hl_lawRead:1,p2_hl_registered:1,p2_hl_chRenown:1}, /^Next Trial: see Strongknot/],   // RECONCILED (v5.14.4)
  [{p2_hl_arrived:1,p2_hl_lawRumour:1,p2_hl_lawRead:1,p2_hl_registered:1,p2_hl_chRenown:1,p2_hl_chStrength:1,p2_hl_chWisdom:1}, 'Go to the Great Hall for the announcement.'],   // RECONCILED (v5.13.0)
  [{p2_hl_arrived:1,p2_hl_lawRumour:1,p2_hl_lawRead:1,p2_hl_registered:1,p2_hl_chRenown:1,p2_hl_chStrength:1,p2_hl_chWisdom:1,p2_hl_metLongsight:1,p2_hl_nominated:1,p2_hl_seated:1,p2_hl_support:1}, null],  // what DOES it say once support is won?
];
resetHL(); F().p2_ot_westOpen=true;
for(const [flags,want] of EXPECT){
  resetHL(); F().p2_ot_westOpen=true;
  for(const k of Object.keys(flags)) F()[k]=true;
  const b=banner();
  if(!b) log('FAIL','banner','BLANK banner at '+JSON.stringify(flags));
  if(want===null){ NOTES.push('banner after support is won: "'+b+'"');
    if(/Obtain the support/.test(b)) log('FAIL','banner','after support is WON the banner still demands it \u2014 stale, and confusing for a child who just did the thing'); }
  else if(want instanceof RegExp ? !want.test(b) : b!==want)
    log('FAIL','banner','at '+JSON.stringify(flags)+' expected '+want+' got "'+b+'"');
}
NOTES.push('banner ladder walked: 8 states');

/* ---------- QUESTION 4: THE CHALLENGES LIST up top ---------- */
{ resetHL(); F().p2_ot_westOpen=true;
  const k={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.highline; T.G.mapName='highline';
  const ch=T.challengesFor ? T.challengesFor() : null;
  if(!ch) log('WARN','notepad','challengesFor not exposed - checked by source instead');
  else { const txt=ch.map(c=>c.t).join(' | ');
    NOTES.push('notepad on the High Line reads: '+txt.slice(0,120)+'\u2026');
    if(/Gateway|allotment|Wren|Aldric/i.test(txt) || !/High Line|Ape|Trial|Council/i.test(txt))
      log('FAIL','notepad','the High Line has NO challenges list of its own \u2014 the notepad shows another area\u2019s'); }
  T.G.map=k.m; T.G.mapName=k.n; }

/* ---------- QUESTION 2a: WEDGE CHECKS at every new solid ---------- */
function wedgeCheck(mapName, tx, ty, label){
  /* the game's contract is PREVENTION + REPAIR. Collision is the FEET BAND (y+11..15), so
     the legal stop shoving up at a solid row ty is y = ty*16+5 - inside means feet in the
     row, y <= ty*16+4. And the shove must start from a genuinely free tile below. */
  const map=T.G.maps[mapName], h=T.G.bram;
  /* v5.10.5: the check aims at a tile BY COORDINATE, and a coordinate can go stale the moment
     furniture moves. Two of these "failures" ran for several versions against hlroom_h4 (6,5) -
     an empty square of floor next to the Stores counter - where a boy walks through freely and
     freeUpHero correctly does nothing. A wedge check pointed at open floor is not a bug in the
     game, so it is now an error in its own right rather than a quiet false alarm. */
  if(!map){ log('FAIL','movement','wedge check names a map that does not exist: '+mapName); return; }
  if(!T.tileBlocked(map,tx,ty)){
    log('FAIL','movement','wedge check for '+label+' aims at open floor ('+mapName+' '+tx+','+ty+')');
    return; }
  const keep={m:T.G.map,n:T.G.mapName,x:h.x,y:h.y,p:h.powT};
  T.G.map=map; T.G.mapName=mapName; h.powT=0; h.downed=false; h.diveT=0; h.climbT=0;
  let sy=ty+1; while(sy<map.h-1 && T.tileBlocked(map,tx,sy)) sy++;
  if(sy>=map.h-1){ log('WARN','movement','no free approach below '+label+' - skipped'); }
  else {
    h.x=tx*16; h.y=sy*16+2;
    for(let i2=0;i2<100;i2++) T.moveHero(map,h,0,-1);
    if(h.y <= ty*16+4) log('FAIL','movement','shoving got a boy\u2019s feet INSIDE '+label);
    const yBefore=h.y;
    for(let i2=0;i2<30;i2++) T.moveHero(map,h,0,1);
    if(h.y<=yBefore+8) log('FAIL','movement','after shoving at '+label+' the boy is STUCK to it');
  }
  h.x=tx*16; h.y=ty*16;
  const freed=T.freeUpHero(map,h);
  const t2={x:(h.x+8)/16|0, y:(h.y+13)/16|0};
  if(!freed || (t2.x===tx && t2.y===ty))
    log('FAIL','movement','a Continue wedged in '+label+' does not hop free');
  T.G.map=keep.m; T.G.mapName=keep.n; h.x=keep.x; h.y=keep.y; h.powT=keep.p;
}


wedgeCheck('hlroom_council',10,11,'Muddyleaf at the rail');
wedgeCheck('hlroom_council',12,11,'Greybrow at the rail');
wedgeCheck('hlroom_h3',1,2,'the west loom');
wedgeCheck('hlroom_h4',7,5,'the Stores counter');   // v5.10.5: was (6,5) - open floor beside it
wedgeCheck('hlroom_h5',6,2,'the hen');   // v5.10.15: she sits along the north wall now
wedgeCheck('hlroom_h6',1,2,'the stove');
wedgeCheck('hlroom_h7',2,2,'a rookery perch');
wedgeCheck('hlground',T.HLG.beam[0]+1,T.HLG.beam[1],'the fallen beam');   // v5.10.14: it lies out west now
NOTES.push('wedge checks: 8 new solids, a boy dropped inside each must walk free');

/* ---------- THE TWO CHILD RUNS ---------- */
const onBoards=()=>{ T.setLXM(null); T.G.state='play';
  T.G.map=T.G.maps.highline; T.G.mapName='highline';
  T.placeHeroes(T.G.maps.highline); T.lxSyncMode(); T.lxFrame(); };
const say=(kit,n)=>{ let out=''; for(let i=0;i<(n||1);i++){ const p=T.hlSay(kit);
  if(p==null||!p.length){ log('FAIL','dialogue',kit+' went silent on talk '+(i+1)); return out; }
  out=p.map(x=>x.text).join(' '); } return out; };
const mash=(map,o,times,label)=>{ for(let i=0;i<times;i++){ T.Dialogue.active=false;
  try{ T.doInteract(T.G.bram,o); }catch(e){ log('FAIL','mash',label+' THREW when mashed: '+e.message); return; }
  drain('mash '+label); } };
const seenBanners=new Set();
const glance=(why)=>{ const b=banner(); seenBanners.add(b);
  if(!b) log('FAIL','banner','blank banner when the child glanced ('+why+')'); return b; };

function childRun(n, cfg){
  resetHL(); T.G.state='play'; T.G.coins=2;                       // pocket money, not enough for a stamp
  const label='child run '+n;
  /* she arrives, gets welcomed, then IGNORES the welcome and wanders */
  onBoards();
  for(let i=0;i<40 && T.G.state==='play';i++) T.hlGreetFrame();
  drain('welcome'); glance('after the welcome');
  /* wanders into every hut and gabbles at everyone, three times each */
  for(const kit of ['warmroost','coppergrip','honeypaw','muddystep','downfeather','darkfeather','longsight']) say(kit,3);
  /* tries to buy a stamp she cannot afford */
  { F().p2_ot_westOpen=true; F().p2_hl_draught=true;
    const pages=T.hlSay('coppergrip'), last=pages[pages.length-1];
    const stampOpt=last&&last.opts&&last.opts.find(o=>/stamp/i.test(o.t));
    if(stampOpt){ T.G.coins=2; T.Dialogue.active=false; stampOpt.fn();
      const said=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
      if(T.G.coins!==2) log('FAIL','economy',label+': the shop took coins she did not have');
      if(!/come back when/.test(said)) log('WARN','economy',label+': no kind refusal for an empty pocket');
      drain('refused'); }
    delete F().p2_hl_draught; }
  /* mashes the spit line before knowing the rules, with the wrong boy leading */
  { const m2=T.G.maps.hlroom_h2, line=m2.objects.find(o=>o.id==='hlline');
    const k={m:T.G.map,n:T.G.mapName}; T.G.map=m2; T.G.mapName='hlroom_h2';
    mash(m2,line,4,'the spit line, unregistered');
    if(F().p2_hl_chRenown) log('FAIL','order',label+': Renown fell to an unregistered child');
    T.G.map=k.m; T.G.mapName=k.n; }
  /* shoves at the beam with the wrong boy, then the right one, still unregistered */
  T.hlBeamHaul(T.G.finn); drain('beam, Arlo'); T.hlBeamHaul(T.G.bram); drain('beam, unregistered');
  if(F().p2_hl_hoistBeam) log('FAIL','order',label+': the beam moved before they were Challengers');
  /* forgets everything; the banner must carry her to the chamber story */
  glance('lost, week one');
  F().p2_hl_arrived=true; say(cfg.rumour,2); if(cfg.rumour!=='oakhide') say('oakhide',2); glance('after the rumour');   // v5.10.17 (QA #1): only Oakhide tells the legend; the other guard points at him
  if(!/Laws of the Apes in Owl Town/.test(banner())) log('FAIL','banner',label+': the banner did not send her to the book');
  F().p2_hl_lawRead=true; glance('book read');
  if(!/Tell Inkpaw/.test(banner())) log('FAIL','banner',label+': the banner did not send her back to Inkpaw');
  say('inkpaw',2); glance('registered');
  if(!F().p2_hl_registered){ log('FAIL','order',label+': registration failed'); return; }
  /* the trials, in her muddled way */
  for(const step of cfg.order){
    if(step==='renown'){
      say('warmroost',1);                                          // rules first, by accident
      const m2=T.G.maps.hlroom_h2;
      const k={m:T.G.map,n:T.G.mapName}; T.G.map=m2; T.G.mapName='hlroom_h2';
      T.spitThrow(); for(let i=0;i<200 && T.getSpit() && (T.getSpit().fly||T.getSpit().ringWait>0);i++) T.spitFrame();   // thin spit: falls short
      drain('thin spit');
      if(F().p2_hl_chRenown) log('FAIL','order',label+': thin spit rang the brass');
      T.G.map=k.m; T.G.mapName=k.n;
      say('coppergrip',2); say('honeypaw',2); say('muddystep',2); say('downfeather',2);
      /* v5.10.5: the trail is Honeypaw, the hen, and back. A child tries the hen the wrong
         way first - wrong brother, then the right brother in plain sight - and only then
         thinks of the Light. All three attempts are played here, in that order. */
      { const h5=T.G.maps.hlroom_h3, hen=h5.objects.find(o=>o.id==='hlclutch');   // RECONCILED (v5.12.3 #9): the hen lives at High Line Farm now
        const g={m:T.G.map,n:T.G.mapName}; T.G.map=h5; T.G.mapName='hlroom_h3';
        const fin=T.G.finn, bra=T.G.bram;
        for(const b of [bra,fin]){ b.x=hen.tx*16; b.y=(hen.ty+1)*16; b.invisible=false; b.downed=false; }
        T.Dialogue.active=false; T.doInteract(bra,hen); drain('Axel tries the hen');
        T.Dialogue.active=false; T.doInteract(fin,hen); drain('Arlo tries the hen');
        if(F().p2_hl_egg) log('FAIL','order',label+': a boy she could SEE walked off with the egg');
        if(!F().p2_hl_henCross) log('FAIL','order',label+': the hen never turned on anybody');
        for(let e=0;e<3;e++){ fin.invisible=true; T.Dialogue.active=false; T.doInteract(fin,hen); drain('Arlo unseen '+e); }
        fin.invisible=false; T.G.map=g.m; T.G.mapName=g.n; }
      if(!F().p2_hl_egg){ log('FAIL','order',label+': the hen never gave up her egg'); return; }
      /* RECONCILED (v5.12.2 #6): Old Ben's garden for the fresh gum, as a child would */
      say('honeypaw',1);
      try{ require('./bengarden.js')(T, drain); }catch(e){ log('FAIL','order',label+': Old Ben\u2019s garden: '+e.message); F().p2_hl_gum=true; }
      say('honeypaw',2);
      /* v5.10.9: drink it at the hall, coin in the pot */
      { const h2=T.G.maps.hlroom_h2; const g={m:T.G.map,n:T.G.mapName}; T.G.map=h2; T.G.mapName='hlroom_h2';
        T.Dialogue.active=false; T.useSpitDrink(); drain('the drink');
        const pot=h2.objects.find(o=>o.id==='hlpot'); T.G.coins=Math.max(T.G.coins||0,2);
        T.Dialogue.active=false; T.hlPayPot(T.G.bram,pot); drain('the pot');
        T.G.map=g.m; T.G.mapName=g.n; }
      if(!F().p2_hl_draught) log('FAIL','order',label+': the drink was never drunk');
      T.G.map=m2; T.G.mapName='hlroom_h2';
      T.spitThrow(); for(let i=0;i<200 && T.getSpit() && (T.getSpit().fly||T.getSpit().ringWait>0);i++) T.spitFrame();
      drain('the ringing throw');
      if(!F().p2_hl_rung){ log('FAIL','order',label+': the thick draught did not ring'); return; }   // RECONCILED (v5.12.2 #4): the ring is p2_hl_rung
      const p=m2.objects.find(o=>o.id==='hlapespit'); F().p2_hasFlask=true; T.hlSpitHallState(m2);
      mash(m2,p,3,'the spit pool');                                // she presses and presses - it only TALKS (v5.12.2 #1)
      if((F().p2_apeSpit||0)!==0) log('FAIL','order',label+': mashing the pool gave '+(F().p2_apeSpit||0)+' spit - the flask must be USED');
      /* RECONCILED (v5.12.2 #1): she USES the flask from the pack beside it, then mashes again */
      { const lh=T.leadHero(); lh.x=p.tx*16; lh.y=p.ty*16+4; lh.dir='up'; lh.facing='up'; T.Dialogue.active=false; T.G.held={id:'flask',action:'use'}; T.useHeld(lh); drain('the flask at the pool'); }
      mash(m2,p,3,'the spit pool again');
      if((F().p2_apeSpit||0)!==1) log('FAIL','order',label+': the flask at the pool gave '+(F().p2_apeSpit||0)+' spit, not exactly 1');
      /* RECONCILED (v5.12.2 #4): Renown is entered by Inkpaw */
      T.Dialogue.active=false; T.hlSay('inkpaw'); drain('Inkpaw, the brass rung');
      if(!F().p2_hl_chRenown) log('FAIL','order',label+': Inkpaw did not tick Renown');
      T.G.map=k.m; T.G.mapName=k.n;
    }
    if(step==='strength'){
      say('strongknot',2);
      T.hlBeamHaul(T.G.finn); drain('Arlo tries again');           // wrong boy first, every time
      /* v5.10.14: then the real thing, walked - she is refused at the trees until Strongknot names the
         road, fells her way in, lifts, drops it when the Stone runs out, and rides it up */
      try{ const r=haul(T,drain,log,{ sayStrongknot:()=>say('strongknot',1) });
        log('NOTE','order',label+': hauled on screen - efforts '+r.efforts+', felled '+r.felled+', drops '+r.drops); }
      catch(e){ log('FAIL','order',label+': the beam would not haul: '+e.message); return; }
      if(!F().p2_hl_hoistBeam){ log('FAIL','order',label+': the beam would not haul'); return; }
      say('darkfeather',1);                                        // she sends the bird either way; children do
      /* v5.9.13: the bird carries WORD only - Mo will not cut a gear she has not counted, so
         the broken one has to go down the tree in the boys' own hands. A child following the
         banner ends up at her cart, which is the whole point of the errand. */
      if(!F().p2_hl_gearOld) log('FAIL','order',label+': the broken gear never came up with the beam');
      { const g={m:T.G.map,n:T.G.mapName}, gw=T.G.maps.gateway, mo=gw.objects.find(o=>o.id==='moss');
        T.G.map=gw; T.G.mapName='gateway'; T.G.flags.p2_moMet=true;
        /* v5.10.13: TWENTY COINS for the parts and tools. A child with pocket money is sent away
           with the price in her ears, comes back funded, and the twenty must actually move. */
        T.G.coins=2; T.Dialogue.active=false; T.doTalk(mo, T.G.bram);
        { const said=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
          if(!/twenty coins/i.test(said)) log('FAIL','order',label+': Mo never named her price to a child with two coins'); }
        drain('mo, unpaid');
        if(F().p2_hl_moCalled || T.G.coins!==2) log('FAIL','order',label+': Mo cut the cog for a child who could not pay');
        T.G.coins=20; T.Dialogue.active=false; T.doTalk(mo, T.G.bram); drain('mo at her cart');
        if(T.G.coins!==0) log('FAIL','order',label+': Mo took the wrong fee ('+(20-T.G.coins)+' coins)');
        T.G.map=g.m; T.G.mapName=g.n; }
      if(!F().p2_hl_moCalled) log('FAIL','order',label+': Mo never agreed to come up');
      const k={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_h8; T.G.mapName='hlroom_h8';
      T.hlHoistScene(); require('./hoistplay.js')(T); T.hlHoistScene();     // she walks straight back in (RECONCILED v5.14.7: played)
      require('./hoistplay.js')(T); if(T.G.frozen) log('FAIL','order',label+': the Hoist House never let them go');
      try{ require('./deckwalk.js')(T, drain); }catch(e){ log('FAIL','order',label+': Strength: '+e.message); }     // v5.15.0: Inkpaw is waiting outside
      T.setLXM(null); T.G.map=k.m; T.G.mapName=k.n;
      say('strongknot',1);
      if(!F().p2_hl_chStrength){ log('FAIL','order',label+': the splice never came'); return; }
      say('strongknot',2);                                         // and she keeps talking after
    }
    if(step==='wisdom'){ try{ require('./wiswalk.js')(T, drain, { askers:['warmroost','honeypaw'] }); }catch(e){ log('FAIL','order',label+': Wisdom: '+e.message); F().p2_hl_chWisdom=true; } }   // v5.10.17: walked
    /* between trials she wanders off and forgets; Slip finds her when she comes back */
    onBoards(); for(let i=0;i<40 && T.G.state==='play';i++) T.hlSlipFrame(); drain('slip');
    glance('back from wandering');
    if(cfg.saveMid && 3-T.hlTrialsLeft()===2){
      const sv=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(sv); T.G.state='play';
      if(3-T.hlTrialsLeft()!==2) log('FAIL','save',label+': the mid-muddle save lost a Trial'); }
  }
  if(T.hlTrialsLeft()!==0){ log('FAIL','order',label+': trials incomplete'); return; }
  glance('all three done');
  if(!/Great Hall/.test(banner())) log('FAIL','banner',label+': the banner does not send them to the Great Hall');   // RECONCILED (v5.13.0)
  /* she goes to the chamber WITHOUT having met Longsight - does the room guide her? */
  { const k={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council';
    T.Dialogue.active=false; T.hlChamberScene();
    const said=(T.getDialogue().pages||[]).map(p=>p.text+' '+(p.opts||[]).map(o=>o.t).join(' ')).join(' ');
    NOTES.push(label+': the chamber, three trials won'+(F().p2_hl_metLongsight?' (Longsight met on the key road)':', Longsight unmet')+', says: "'+said.slice(0,180)+'\u2026"');
    /* v5.10.17: Wisdom is won through Longsight, so she is always met by now and the chamber offers her as a CHOICE */
    if(!/Longsight|Lookout|watch/i.test(said))
      log('FAIL','guidance',label+': three trials won, and NOBODY tells her Longsight exists or where to find her');
    drain('the chamber, unready');
    T.G.map=k.m; T.G.mapName=k.n; }
  say('longsight',2); F().p2_hl_metLongsight=true;
  { const k={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council';
    T.hlChamberScene(); drain('the naming');
    /* v5.13.1: the hall chants, she walks to the chair, her charge, then the medal ceremony - each on its own clock */
    { let g=0; while(g++<8000){ if(T.G.state==='dialog'){ drain('the great hall'); continue; } T.G.state='play'; if(T.G._hallChant) T.hlHallChantTick(T.G.map); else if(T.G.hlFinale) T.updateHlFinale(); else break; } drain('after the medals');
      if(T.G._hallChant||T.G.hlFinale||T.G.frozen) log('FAIL','order',label+': the Great Hall never let the boys go');
      if(!F().p2_hl_partEnd||!F().p2_hl_medals) log('FAIL','order',label+': the medals were never given'); }
    T.G.map=k.m; T.G.mapName=k.n; }
  if(!F().p2_hl_support){ log('FAIL','order',label+': the support never completed'); return; }
  glance('after the vote');
  NOTES.push(label+' ['+cfg.rumour+' / '+cfg.order.join('>')+']: COMPLETE despite everything \u2014 spit '+(F().p2_apeSpit||0)+', flowers '+(F().p2_skyFlowers||0));
}
childRun(1,{rumour:'oakhide', order:['strength','renown','wisdom'], gear:'bird', saveMid:false});
childRun(2,{rumour:'ironback', order:['renown','wisdom','strength'], gear:'bird', saveMid:true});

/* ---------- THE REPORT ---------- */
console.log('\n=========== CHILD-MODE SWEEP: FINDINGS ===========');
if(!FINDINGS.length) console.log('  (none)');
for(const f of FINDINGS) console.log('  ['+f.sev+'] ('+f.area+') '+f.msg);
console.log('\n=========== NOTES & EVIDENCE ===========');
for(const nn of NOTES) console.log('  \u00b7 '+nn);
console.log('\n  banners a lost child actually saw: '+[...seenBanners].map(b=>'"'+b+'"').join('  '));
