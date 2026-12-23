/* play10.js — ten varied High Line playthroughs (v5.10.17 QA). Randomised talk order, Trial
   order, side actions and inventory; logs every anomaly plus a transcript per run. */
'use strict';
const fs=require('fs');
globalThis.require=require;
let src=fs.readFileSync('harness.js','utf8');
const rl=console.log, re=console.error; console.log=()=>{}; console.error=()=>{};
try{ (0,eval)(src.replace(/^'use strict';/,'')); }catch(e){}
console.log=rl; console.error=re;
const T=globalThis.__T, haul=require('./haul.js');
const SEED=+(process.argv[2]||1); let rs=SEED*9301+49297; const rnd=()=>{ rs=(rs*9301+49297)%233280; return rs/233280; };
const pick=a=>a[Math.floor(rnd()*a.length)]; const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const F=()=>T.G.flags; const ISS=[]; const issue=(m)=>ISS.push(m); const TR=[];
const drain=(why)=>{ let g=0; while(T.G.state==='dialog' && g++<200){ const D=T.getDialogue(); const pi=D.i||0, pg=(D.pages||[])[pi]||{};
    if(pg.opts&&pg.opts.length){ const b=D.i; T.Dialogue.advance(); if(T.G.state==='dialog'&&T.getDialogue().i===b){ try{ T.Dialogue.pick(pg.opts.length-1); }catch(e){ T.Dialogue.active=false; } } continue; }
    T.Dialogue.advance(); }
  if(T.G.state==='dialog'){ issue('dialogue never drained: '+why); T.G.state='play'; } };
const check=(who,pages,ctx)=>{ if(!pages||!pages.length){ issue('SILENT: '+who+' ['+ctx+']'); return ''; }
  if(pages.length>14) issue('>14 pages: '+who+' ('+pages.length+') ['+ctx+']');
  for(const p of pages){ const w=(p.text||'').replace(/[\u2014\u2013-]/g,' ').split(/\s+/).filter(Boolean).length; if(w>14 && !/^Tell him that the time has come/.test(p.text)) issue('>14 words: '+who+' "'+p.text+'" ('+w+') ['+ctx+']'); }
  const t=pages.map(p=>(p.spkr||'?')+': '+p.text).join(' | '); TR.push('['+ctx+'] '+who+': '+t); return t; };
const say=(k,ctx)=>{ let p; try{ p=T.hlSay(k); }catch(e){ issue('THREW: '+k+' '+e.message+' ['+ctx+']'); return ''; } return check(k,p,ctx); };
const onBoards=()=>{ T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode(); };
const slipBeat=(ctx)=>{ onBoards(); for(let i=0;i<1200&&T.G.state==='play';i++) T.hlSlipFrame(); if(T.G.state==='dialog'){ check('slip',T.getDialogue().pages,ctx); drain('slip'); } for(let i=0;i<1200&&T.G._hlSlipWalk;i++) T.hlSlipFrame(); if(T.G.state==='dialog'){ check('slip (Arlo, after she has gone)',T.getDialogue().pages,ctx); drain('slip after'); } };   // RECONCILED (v5.12.2 #3): Arlo's line comes once she is off the boards
const banner=()=>{ try{ T.setObjective(); return (T.el&&T.el.objText&&T.el.objText.textContent)||''; }catch(e){ return '?'; } };
const KITS=['oakhide','ironback','inkpaw','greybrow','muddyleaf','longsight','warmroost','coppergrip','honeypaw','strongknot','downfeather','muddystep','darkfeather','hlfan1','hlfan2','hlfan3','hlfan4','hlfan5'];
const LAST={}; const STALE={};
const talkRound=(ctx,subset)=>{ for(const k of shuffle(subset||KITS)){ const t=say(k,ctx); if(LAST[k]===t) STALE[k]=(STALE[k]||0)+1; else STALE[k]=0; LAST[k]=t; } };
const BANNERS=[]; const noteBanner=()=>{ const b=banner(); if(!b) issue('EMPTY banner'); if(BANNERS.length && BANNERS.indexOf(b)>=0 && BANNERS[BANNERS.length-1]!==b) issue('banner went BACKWARDS to "'+b+'"'); BANNERS.push(b); TR.push('banner: '+b); };
const resetHL=()=>{ for(const k of Object.keys(F())) if(k.indexOf('p2_hl_')===0) delete F()[k]; F().p2_apeSpit=0; F().p2_skyFlowers=0; delete F().hasHighMap; delete T.G._hlGreeting; T.G._hlGreetOut=null; T.G._hlGreetSpot=null; T.G._hlSlipTalk=0; T.G._hlNudge=false;
  const p=T.G.maps.hlroom_h2.objects.find(o=>o.id==='hlapespit'); if(p) p.gone=false; };

/* --- the run --- */
T.startGame(2); T.devJumpHighLine(); resetHL(); T.G.state='play';
const coins0=pick([0,2,5,25,60]); T.G.coins=coins0; F().p2_bananas=pick([0,0,3]); F().p2_hasFlask=rnd()<0.5; F().p2_ot_westOpen=true;
const order=shuffle(['renown','strength','wisdom']); const moRoute=pick(['bird','walk']); const rumourVia=pick(['oakhide','ironback']);
const label='run '+SEED+' ['+order.join('>')+' / mo by '+moRoute+' / coins '+coins0+' / bananas '+F().p2_bananas+' / flask '+F().p2_hasFlask+']';
TR.push('===== '+label+' =====');
// welcome
onBoards(); for(let i=0;i<40&&T.G.state==='play';i++) T.hlGreetFrame(); check('clerk-welcome',T.getDialogue().pages,'arrival'); drain('welcome');
noteBanner();
/* ---- LEVEL DESIGN: every hut door both ways, every sign, the TelePost, the Stores, the bridges ---- */
{ onBoards(); T.lxFrame();
  for(const h of T.LX_HUTS){ const d=T.LX_hutDoor(h); if(!d) continue; onBoards(); const L=T.getLXLead(); L.x=d.x-8; L.y=d.y-8;
    if(T.lxActLabel()!=='ENTER'){ issue('hut '+h.id+': door offers '+T.lxActLabel()+' not ENTER'); continue; }
    T.Dialogue.active=false; T.lxAct(); const room=T.G.mapName; if(T.G.state==='dialog'){ check('welcome in '+room,T.getDialogue().pages,'entering '+h.id); drain('hut welcome'); }
    if(room==='highline'){ issue('hut '+h.id+': ENTER went nowhere'); continue; }
    const m=T.G.maps[room]; const back=(m.objects||[]).find(o=>o.kind==='door'&&o.to==='highline'&&!o.gone);
    if(!back){ issue(room+': no way back out'); continue; }
    T.Dialogue.active=false; T.enterDoor(back); T.lxSyncMode();
    if(T.G.mapName!=='highline'||!T.getLXM()) issue(room+': the way out did not land on the boards');
    else { const L2=T.getLXLead(); if(!T.LX_walkableAt(L2.x+8,L2.y+8,0)) issue(room+': the way out stood the boys in mid-air'); }
    const sp=T.LX_hutSignPos&&T.LX_hutSignPos(h); if(sp){ const L3=T.getLXLead(); L3.x=sp.x-8; L3.y=sp.y; if(T.lxActLabel()!=='READ') issue('hut '+h.id+': sign offers '+T.lxActLabel()); else { T.Dialogue.active=false; T.lxAct(); const pg=(T.getDialogue().pages||[])[0]||{}; if(!pg.text||/It says/.test(pg.text)) issue('hut '+h.id+': sign reads "'+pg.text+'"'); T.Dialogue.active=false; T.G.state='play'; } } }
  onBoards(); { const L=T.getLXLead(); L.x=T.LX_TELEPOST.x-8; L.y=T.LX_TELEPOST.y-8; if(T.lxActLabel()!=='POST') issue('TelePost offers '+T.lxActLabel()); T.Dialogue.active=false; T.lxAct(); check('telepost',T.getDialogue().pages,'level'); drain('telepost'); }
  for(const B of T.HL_BRIDGES||[]) for(const e of [B.a,B.b]){ if(T.tileBlocked(T.G.maps.highline,(e[0]/16)|0,(e[1]/16)|0)) issue('bridge '+B.from+'-'+B.to+' sealed at an end'); }
  /* the Stores: with and without coins */
  { const c=T.G.coins; T.G.coins=0; let pg=T.hlSay('coppergrip'); let last=pg[pg.length-1]; const opts=(last.opts||[]).map(o=>o.t); TR.push('[stores, broke] '+opts.join(' / '));
    if(opts.some(o=>/Three bananas \(3 coins\)/.test(o))) issue('Stores offers three bananas to a boy with no coins');
    const one=(last.opts||[]).find(o=>/banana/i.test(o.t)); if(one){ const b4=F().p2_bananas|0; T.Dialogue.active=false; one.fn(); if(T.G.state==='dialog'){ check('stores (no coin)',T.getDialogue().pages,'level'); drain('stores'); } if((F().p2_bananas|0)!==b4 && !F().p2_hl_medalGiven) issue('a banana for no coin'); }
    T.G.coins=5; pg=T.hlSay('coppergrip'); last=pg[pg.length-1]; const o1=(last.opts||[]).find(o=>/Buy a banana/.test(o.t)); if(o1){ const b4=F().p2_bananas|0; T.Dialogue.active=false; o1.fn(); drain('buy'); if((F().p2_bananas|0)!==b4+1||T.G.coins!==4) issue('one banana moved the wrong coins/bananas'); }
    T.G.coins=c; }
  /* the nursery: REST, the ball, the blocks */
  { const h5=T.G.maps.hlroom_h5; T.setLXM(null); T.G.map=h5; T.G.mapName='hlroom_h5'; T.G.state='play';
    const bed=h5.objects.find(o=>o.interact==='hlRest'); if(bed){ const b=T.G.bram; b.x=(bed.tx-1)*16; b.y=bed.ty*16; b.dir='right'; if(T.actionLabelFor(b)!=='REST') issue('the free bed offers '+T.actionLabelFor(b)); else { T.doInteract(b,bed); let n=0; while(T.G.hlRest&&n++<900){ try{ T.updateHlRest&&T.updateHlRest(); }catch(e){ break; } if(T.G.state==='dialog'){ check('downfeather (after the rest)',T.getDialogue().pages,'rest'); drain('rest'); } } if(T.G.hlRest) issue('REST never ended'); if(T.G.frozen) issue('REST left the boys frozen'); } }
    const bl=h5.objects.find(o=>o.kind==='hlblocks'); if(bl){ const st0=bl.st; bl.st='falling'; bl.t=0; let n=0; while(bl.st!=='down'&&n++<100) T.hlBlocksTick&&T.hlBlocksTick(bl); if(bl.st!=='down') issue('the blocks never land'); bl.st='building'; bl.t=0; n=0; while(bl.st!=='up'&&n++<200) T.hlBlocksTick&&T.hlBlocksTick(bl); if(bl.st!=='up') issue('the blocks never stack again'); }
    if(!h5.objects.some(o=>o.kind==='ball')) issue('no ball in the nursery'); }
  /* v5.11.1: Old Ben's hut - in, say hello, sit in the rocker, out */
  { const gnd=T.G.maps.hlground, bd=gnd.objects.find(o=>o.kind==='door'&&o.to==='hlroom_ben'); T.setLXM(null); T.G.map=gnd; T.G.mapName='hlground'; T.G.state='play';
    if(!bd) issue('no door to Old Ben\'s'); else { const B=T.leadHero(); B.x=bd.tx*16; B.y=(bd.ty+1)*16; B.dir='up';
      if(T.actionLabelFor(B)!=='ENTER') issue('Old Ben\'s door offers '+T.actionLabelFor(B)); T.Dialogue.active=false; T.enterDoor(bd);
      if(T.G.mapName!=='hlroom_ben') issue('Old Ben\'s door led to '+T.G.mapName); else { const rm=T.G.map;
        const ben=rm.objects.find(o=>o.kit==='oldben'); say('oldben','Old Ben'); say('oldben','Old Ben again');
        const rock=rm.objects.find(o=>o.kind==='hlrocker'); const b=T.G.bram; b.x=rock.tx*16; b.y=(rock.ty+1)*16; b.dir='up'; b.hidden=false; T.G.hlRock=null;   // v5.12.1: south of wherever the rocker stands (it moved east)
        if(T.actionLabelFor(b)!=='SIT') issue('the rocker offers '+T.actionLabelFor(b)); else { T.doInteract(b,rock); let n=0; while(T.G.hlRock&&n++<400) T.hlBenState(rm); if(T.G.hlRock||b.hidden||T.G.frozen) issue('the rocker kept him'); }
        for(let i=0;i<600;i++) T.hlBenState(rm);
        const back=rm.objects.find(o=>o.kind==='door'&&o.to==='hlground'); T.Dialogue.active=false; T.enterDoor(back); if(T.G.mapName!=='hlground') issue('Old Ben\'s way out led to '+T.G.mapName); } } }
  /* the Hollow is locked, the lift rides both ways */
  { const gnd=T.G.maps.hlground, hol=gnd.objects.find(o=>o.interact==='hlHollow'); T.setLXM(null); T.G.map=gnd; T.G.mapName='hlground'; T.G.state='play'; T.Dialogue.active=false; T.doInteract(T.G.bram,hol); drain('hollow'); if(T.G.mapName!=='hlground') issue('the Hollow opened without the key'); }
  { onBoards(); T.G.frozen=false; T.Dialogue.active=false; T.G.state='play'; T.LX_LIFT.st='idle'; const L=T.getLXLead(), Fo=T.getLXM().pair.follow; L.x=T.LX_SHAFT.post.x-8; L.y=T.LX_SHAFT.post.y-8; Fo.x=L.x-16; Fo.y=L.y+8;
    if(T.lxActLabel()!=='CALL') issue('platform post offers '+T.lxActLabel()); else { T.getInput().touch.actionEdge=1; T.lxFrame(); T.getInput().touch.actionEdge=0; if(T.LX_LIFT.st!=='godownopen') issue('CALL at the platform did not start the lift (st='+T.LX_LIFT.st+', state='+T.G.state+', frozen='+T.G.frozen+')');
      let f=0; for(;f<2600&&!T.G.hlLift&&T.G.mapName!=='hlground';f++){ try{ T.lxFrame(); }catch(e){ if(T.getLXM()) throw e; } }
      let n=0; while(T.G.hlLift&&n++<1500) T.updateHlLift(); if(T.G.mapName!=='hlground'||T.G.hlLift||T.G.state!=='play') issue('the descent did not land ('+T.G.mapName+'/'+T.G.state+')');
      const door=T.G.maps.hlground.objects.find(o=>o.kind==='door'&&o.hlLift); const B=T.leadHero(); B.x=door.tx*16; B.y=(door.ty+1)*16; B.dir='up'; T.Dialogue.active=false; T.enterDoor(door);
      n=0; while(T.G.hlLift&&n++<1500) T.updateHlLift(); n=0; while(T.G.hlRide&&n++<600) T.updateHlRide();
      f=0; while(f++<4000&&!(T.getLXMap()==='village'&&T.LX_LIFT.st==='idle')) T.lxFrame();
      if(T.G.mapName!=='highline'||T.LX_LIFT.st!=='idle') issue('the climb did not land ('+T.G.mapName+'/'+T.LX_LIFT.st+')'); } }
  onBoards(); }
if(rnd()<0.5) talkRound('before the chamber');                              // some players talk to everyone first
// chamber
{ T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council'; T.setLXM(null); T.Dialogue.active=false; T.hlChamberScene(); check('uproar',T.getDialogue().pages,'chamber'); drain('uproar'); }
noteBanner(); if(!F().p2_hl_arrived) issue('the uproar did not set arrived');
if(rnd()<0.5) talkRound('after the chamber, before the rumour');
say(rumourVia,'rumour'); if(!F().p2_hl_lawRumour) issue('rumour not set by '+rumourVia);
noteBanner();
if(rnd()<0.5) talkRound('hunting the Law');
F().p2_hl_lawRead=true; noteBanner();
if(rnd()<0.6) talkRound('law read, not yet registered');
say('inkpaw','registration 1'); say('inkpaw','registration 2'); if(!F().p2_hl_registered) issue('registration failed');
noteBanner(); slipBeat('too early');
if(F().p2_hl_slip1) issue('Slip appeared before any Trial');
const win={
  renown:()=>{ const seq=shuffle(['warmroost','honeypaw','muddystep','coppergrip']); for(const k of seq) say(k,'renown prelude');
    const h5=T.G.maps.hlroom_h3, hen=h5.objects.find(o=>o.id==='hlclutch'); const k={m:T.G.map,n:T.G.mapName}; T.setLXM(null); T.G.map=h5; T.G.mapName='hlroom_h3';   // RECONCILED (v5.12.3 #9): the hen is at High Line Farm
    const fin=T.G.finn; fin.x=hen.tx*16; fin.y=(hen.ty+1)*16; fin.downed=false; fin.invisible=false;
    T.Dialogue.active=false; T.doInteract(fin,hen); check('hen (seen)',T.getDialogue().pages,'the hen'); drain('hen seen');
    if(F().p2_hl_egg) issue('hen gave an egg to a seen boy');
    if(!F().p2_hl_hpTold){ fin.invisible=true; T.Dialogue.active=false; T.doInteract(fin,hen); check('hen (unseen, before Honeypaw asked)',T.getDialogue().pages,'the hen'); drain('hen early'); if(F().p2_hl_egg) issue('egg taken before Honeypaw asked for one'); say('honeypaw','asking for the egg'); }
    for(let e=0;e<3;e++){ fin.invisible=true; T.Dialogue.active=false; T.doInteract(fin,hen); check('hen (unseen) '+e,T.getDialogue().pages,'the hen'); drain('egg'); }
    fin.invisible=false; T.G.map=k.m; T.G.mapName=k.n; if(!F().p2_hl_egg) issue('no egg');
    say('downfeather','after the eggs');
    /* RECONCILED (v5.12.2 #6): the recipe wants Old Ben's FRESH gum too - his garden, walked */
    say('honeypaw','the egg, no gum'); if(F().p2_hl_draughtItem) issue('Honeypaw mixed without the gum');
    try{ require('./bengarden.js')(T, drain, { say:(kk)=>{ T.Dialogue.active=false; const p=T.hlSay(kk)||[]; check(kk,p,'ben garden'); return p; } }); }catch(e){ issue('ben garden: '+e.message); F().p2_hl_gum=true; }
    say('honeypaw','mix');
    { const h6=T.G.maps.hlroom_h6; const k={m:T.G.map,n:T.G.mapName}; T.G.map=h6; T.G.mapName='hlroom_h6'; T.G.state='play'; T.Dialogue.active=false; T.G.finn.x=96; T.G.finn.y=96; T.G.bram.x=112; T.G.bram.y=96;
      let n=0; while(!F().p2_hl_draughtItem && n++<3000) T.hlKitchenState(h6); if(T.G.state==='dialog'){ check('honeypaw (handing over)',T.getDialogue().pages,'kitchen'); drain('kitchen'); } n=0; while(T.G.hpMix&&n++<600) T.hlKitchenState(h6); T.G.map=k.m; T.G.mapName=k.n; }
    if(!F().p2_hl_draughtItem) issue('no draught item');
    say('honeypaw','holding the drink'); say('warmroost','holding the drink');
    const h2=T.G.maps.hlroom_h2; const k2={m:T.G.map,n:T.G.mapName}; T.G.map=h2; T.G.mapName='hlroom_h2';
    const pot=h2.objects.find(o=>o.id==='hlpot');
    if(rnd()<0.5){ T.Dialogue.active=false; T.hlPayPot(T.G.bram,pot); if(T.G.state==='dialog'){ check('pot before drinking',T.getDialogue().pages,'hall'); drain('pot'); } T.G.potCoin=null; T.G.spitCredit=0; }
    T.Dialogue.active=false; T.useSpitDrink(); check('drink',T.getDialogue().pages,'hall'); drain('drink');
    T.G.coins=Math.max(T.G.coins|0,1); T.Dialogue.active=false; T.hlPayPot(T.G.bram,pot); drain('pot'); T.G.potCoin=null;
    T.spitThrow(); for(let n=0;n<200&&T.getSpit()&&(T.getSpit().fly||T.getSpit().ringWait>0);n++) T.spitFrame();
    if(!F().p2_hl_rung) issue('thick draught did not ring');   // RECONCILED (v5.12.2 #4): the ring is p2_hl_rung; Renown is Inkpaw's to tick
    if(F().p2_hl_chRenown) issue('Renown ticked at the brass, before Inkpaw');
    const p=h2.objects.find(o=>o.id==='hlapespit'); T.hlSpitHallState(h2); const lh=T.leadHero(); lh.x=p.tx*16; lh.y=p.ty*16+4; lh.dir='up'; lh.facing='up';
    const lbl=T.actionLabelFor(lh); TR.push('[hall] pool button: '+lbl+' (flask '+!!F().p2_hasFlask+')');
    T.Dialogue.active=false; T.doInteract(lh,p); check('pool',T.getDialogue().pages,'hall'); drain('pool');
    if(T.itemCount('apespit')>0) issue('ape spit scooped by LOOKING at it (v5.12.2 #1: the flask must be USED)');
    /* RECONCILED (v5.12.2 #1): the flask is USED at the pool */
    if(F().p2_hasFlask){ T.Dialogue.active=false; T.G.held={id:'flask',action:'use'}; T.useHeld(lh); check('flask at the pool',T.getDialogue().pages,'hall'); drain('flask'); }
    if(F().p2_hasFlask && T.itemCount('apespit')<1) issue('flask held but no ape spit'); if(!F().p2_hasFlask && T.itemCount('apespit')>0) issue('ape spit without a flask');
    T.G.map=k2.m; T.G.mapName=k2.n;
    /* RECONCILED (v5.12.2 #4): and Inkpaw enters it */
    say('inkpaw','the brass rung'); if(!F().p2_hl_chRenown) issue('Inkpaw did not tick Renown after the brass'); },
  strength:()=>{ if(rnd()<0.5){ say('darkfeather','bird before asking Strongknot'); }
    const gw=T.G.maps.gateway, mo=gw.objects.find(o=>o.id==='moss');
    const atMo=(ctx)=>{ const k={m:T.G.map,n:T.G.mapName}; T.G.map=gw; T.G.mapName='gateway'; F().p2_moMet=true; T.Dialogue.active=false; T.doTalk(mo,T.G.bram); const t=check('mo@cart',T.getDialogue().pages,ctx); drain('mo'); T.G.map=k.m; T.G.mapName=k.n; return t; };
    if(rnd()<0.4) atMo('Mo before anything');
    say('strongknot','first'); say('strongknot','second'); if(rnd()<0.5) say('strongknot','third');
    if(rnd()<0.5){ T.hlWinchLook(); check('winch',T.getDialogue().pages,'hoist'); drain('winch'); }
    if(rnd()<0.4) atMo('Mo asked before the cog');
    try{ const r=haul(T,drain,()=>{},{sayStrongknot:()=>say('strongknot','names the road')}); TR.push('[haul] efforts '+r.efforts+' felled '+r.felled+' drops '+r.drops); }catch(e){ issue('haul: '+e.message); }
    say('coppergrip','with the medal');
    if(moRoute==='bird'){ say('darkfeather','bird with bananas='+F().p2_bananas); if(F().p2_bananas<3 && !F().p2_hl_moWord){ F().p2_bananas=3; say('darkfeather','bird, funded'); } }
    const c=T.G.coins|0; const t=atMo('Mo with cog, coins='+c); if(c<20 && F().p2_hl_moCalled) issue('Mo took a cog for less than twenty'); if(c<20){ T.G.coins=20; atMo('Mo, funded'); }
    if(!F().p2_hl_moCalled) issue('Mo never agreed');
    say('strongknot','cog on its way'); say('darkfeather','after Mo agreed');
    { const k={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_h8; T.G.mapName='hlroom_h8'; T.hlHoistScene(); require('./hoistplay.js')(T,{way:rnd()<0.5?1:-1,on:p=>check('hoist house',p,'hoist')}); if(T.G.frozen||T.G.hlPlay) issue('the Hoist House never let them go'); say('mo','at the bench'); T.G.map=k.m; T.G.mapName=k.n; }
    const s=say('strongknot','splice'); if(!F().p2_hl_chStrength) issue('splice did not win');
    if(!F().p2_hl_ascentShown){ T.hlStartAscent(); require('./hoistplay.js')(T,{on:p=>check('ascent',p,'ascent')}); }
    say('mo','after the win'); { const k={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_h8; T.G.mapName='hlroom_h8'; if(!F().p2_hl_moGone) issue('Mo never said goodbye'); T.hlHoistScene(); if(T.G.hlPlay||T.G.state==='dialog') issue('the Hoist House plays twice'); T.G.map=k.m; T.G.mapName=k.n; }
    { const k={m:T.G.map,n:T.G.mapName}; try{ require('./deckwalk.js')(T,drain,{on:p=>check('Inkpaw on the deck',p,'deck')}); }catch(e){ issue('Strength: '+e.message); } T.setLXM(null); T.G.map=k.m; T.G.mapName=k.n; T.G.state='play'; }   // v5.15.0
    atMo('Mo home again'); },
  wisdom:()=>{ const gnd=T.G.maps.hlground, hol=gnd.objects.find(o=>o.interact==='hlHollow'); const k={m:T.G.map,n:T.G.mapName}; T.setLXM(null); T.G.map=gnd; T.G.mapName='hlground'; T.G.state='play';
    T.Dialogue.active=false; T.doInteract(T.G.bram,hol); check('hollow door',T.getDialogue().pages,'hollow'); drain('hollow'); if(T.G.mapName==='hlhollow') issue('hollow opened without the key');
    const order=shuffle(['greybrow','muddyleaf']), askers=shuffle(['downfeather','honeypaw','warmroost','oakhide']).slice(0,1+Math.floor(rnd()*4));
    try{ require('./wiswalk.js')(T, drain, { say:(kk)=>{ const p=T.hlSay(kk)||[]; check(kk,p,'the key'); return p; }, order, on:p=>check('Inkpaw on the deck',p,'deck'), give:shuffle(order), askers, oneAtATime:rnd()<0.5 }); }catch(e){ issue('Wisdom: '+e.message); F().p2_hl_chWisdom=true; }
    TR.push('[key] order '+order.join('>')+' askers '+askers.join(','));
    T.G.map=k.m; T.G.mapName=k.n; }
};
let n=0;
for(const step of order){ TR.push('--- '+step+' ---'); win[step](); n++; noteBanner(); slipBeat('after '+step);
  if(rnd()<0.7) talkRound('after '+n+' won ('+step+')');
  { const before=JSON.stringify(Object.keys(F()).filter(k=>k.indexOf('p2_hl_')===0).sort().map(k=>[k,F()[k]]));
    const sv=JSON.parse(JSON.stringify(T.gatherSave())); T.applySave(sv); T.G.state='play';
    const after=JSON.stringify(Object.keys(F()).filter(k=>k.indexOf('p2_hl_')===0).sort().map(k=>[k,F()[k]]));
    if(before!==after) issue('save/reload changed the High Line flags after '+step); if(3-T.hlTrialsLeft()!==n) issue('save/reload lost a Trial after '+step); }
  { /* Slip must not appear indoors */ T.setLXM(null); T.G.map=T.G.maps.hlroom_h4; T.G.mapName='hlroom_h4'; T.G.state='play'; for(let i=0;i<300&&T.G.state==='play';i++) T.hlSlipFrame(); if(T.G.state==='dialog') issue('Slip accosted the boys INDOORS'); } }
for(const k in STALE) if(STALE[k]>=3) TR.push('[stale?] '+k+' said the same thing at '+(STALE[k]+1)+' consecutive rounds: '+(LAST[k]||'').slice(0,90));
if(!F().p2_hl_slip1||!F().p2_hl_slip2||F().p2_hl_slip3) issue('Slip visits '+[!!F().p2_hl_slip1,!!F().p2_hl_slip2,!!F().p2_hl_slip3]);   // RECONCILED (v5.13.0): two visits, the third retired
if(T.hlTrialsLeft()!==0) issue('trials incomplete');
// ending
if(rnd()<0.5 && !F().p2_hl_metLongsight){ TR.push('--- back to the chamber WITHOUT meeting Longsight ---'); T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council'; T.setLXM(null); T.Dialogue.active=false; T.hlChamberScene(); check('chamber, stranger',T.getDialogue().pages,'ending'); drain('chamber'); if(F().p2_hl_nominated) issue('named a stranger'); }
say('longsight','meeting her'); F().p2_hl_metLongsight=true; noteBanner();
if(rnd()<0.5) talkRound('all three won, Longsight met');
{ T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council'; T.setLXM(null); T.Dialogue.active=false; T.hlChamberScene(); check('the naming',T.getDialogue().pages,'ending');
  /* RECONCILED (v5.13.0, Christopher): the Great Hall - (v5.15.1): asked, and any answer ends at Longsight */
  { let n=0, opts=0; while(T.G.state==='dialog'&&n++<60){ const D=T.getDialogue(), pg=D.pages[D.i]; if(pg.opts){ opts++; T.Dialogue.pick(Math.floor(rnd()*pg.opts.length)); check('the naming',(T.getDialogue().pages||[]),'ending'); continue; } T.Dialogue.advance(); }
    if(opts<1||opts>3) issue('the naming asked '+opts+' times'); }
  drain('naming');
  const realTimeout=global.setTimeout; global.setTimeout=()=>0; const finish=()=>{ const D=T.getDialogue(), f=D&&D.onDone; if(D) D.onDone=null; if(f) f(); };
  for(const fn of ['hlKerchiefScene','hlFirstOrderScene','hlSeedScene']){ if(T[fn]){ T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council'; T.Dialogue.active=false; T[fn](); check(fn,T.getDialogue().pages,'ending'); drain(fn); finish(); } }
  global.setTimeout=realTimeout; }
noteBanner(); if(!F().p2_hl_support) issue('support never granted');
talkRound('after the vote'); slipBeat('after the vote');
// outside world after
for(const [m,id] of [['gateway','aldric'],['owltown','rusty']]){ try{ const mm=T.G.maps[m], o=mm.objects.find(x=>x.id===id); const k={m:T.G.map,n:T.G.mapName}; T.G.map=mm; T.G.mapName=m; T.Dialogue.active=false; T.doTalk(o,T.G.bram); check(id,T.getDialogue().pages,'after the vote'); drain(id); T.G.map=k.m; T.G.mapName=k.n; }catch(e){ issue(id+' threw: '+e.message); } }
fs.writeFileSync('/tmp/play10_'+SEED+'.txt', TR.join('\n'));
console.log(label+' => '+(ISS.length?ISS.length+' issue(s)':'clean')); for(const i of ISS) console.log('  ! '+i);
