'use strict';
const fs=require('fs');
let raw=fs.readFileSync('game.js','utf8');
const exposure = `;globalThis.__T={
  get G(){return G;}, startGame, Dialogue, Input, onAction, doInteract, doTalk, enterDoor,
  buyItem, openShop, closeShop, petCat, catNear, heroTile, facingTile, actionLabelFor,
  setObjective, pingX, tickDig, useHeld, render, heroes:()=>heroes(), other, leadHero, updateCutscene, areaOf,
  updateMovers, updateTraffic, updateCrossing, updateRoadEdges, updateCats, feedCat, onPower, doAttack, updateDowned, tileBlocked, carHitEvent, updateHit, npcNear, ballNear, restartAfterHit, buildWorld, updateExitWalk, updateForestFence, updateRosemaryTree, updateBirds, followLeader, updateCatsHome, startForestIntro, isGate, theGate, gateOpenTarget, breakForestGate, liftCrystal, startWakeIntro, finishWakeIntro, startPortalEnding, updatePortalEndClock, startPart2, devCarry, gatherSave, applySave, digTargetFor, updateAncientBoulder, tilepx, challengesFor, checkChallengeProgress, roseOffer, innOrder, innBed, updateInnSeq, updateInn, mortarGreet, updateMossMortar, updateGatewayDeer, updateCloakShop, lunaGreet, onAction, actionLabelFor, updateGatewayGarden, doPlot, heroTile, openWrenShop, startEricGate, updateEricSeq, startAmuletLevelUp, startP2Arrival, updateP2Arrival, endP2Arrival, chapterLabel, setCardHold:(v)=>{_cardHold=v;}, _afterSleep, updateTod, innBed, boxBlocked, tickGreet, Sound, el, get POW_DUR(){return POW_DUR;}, get POW_DUR_LV2(){return POW_DUR_LV2;}, get POW_CD(){return POW_CD;}, packCatalog, packSetAct, packCombineStep, doCombine, giveRecipeCard, itemAdd, recipeMatches, hasTearRecipe, get RECIPES(){return RECIPES;}, set combineSel(v){packCombineSel=v;}, get combineSel(){return packCombineSel;}, OW, autoOpenAreaMap, enterOverworld, devGatewayComplete, startArchery, updateArchery, archeryAct, fireArrow, resolveArchery, openEastGate, get ARCH(){return ARCH;}, fountainNear, startWish, updateWish, potionTakeToBramble, updateStats, itemCat, tellScratchJokes,
brambleApprovePotion, usePotionLevelUp, powCdMax, weaponWallTake, buyWeapon, weaponButton, weaponDrawn, syncWeaponButtons, mortarGreet, registrarIntro, musicForMap, currentMusicName, CHIPTUNES, Music, doInteract, lookoutTap, updateLookout, lookSpotted, lookRack, lookBehindLine, lookGargs, get LOOK_SAFE(){return LOOK_SAFE;}, pushWallSeg, wallGaps, isGap, segSpot, unstick, dropTimber, get BREACH(){return BREACH;}, get GALE(){return GALE;}, bakeMap, startLookoutDefence, lookDefendReady, lookMarchers, updateLookoutGargs, resolveArchery, archeryRoaming
};`;
const idx=raw.lastIndexOf('})();');
raw = raw.slice(0,idx) + exposure + raw.slice(idx);

const noopCtx = new Proxy({}, { get:(t,k)=>{
  if(k==='canvas') return {width:0,height:0};
  if(k==='createRadialGradient'||k==='createLinearGradient') return ()=>({addColorStop(){}});
  if(k==='measureText') return ()=>({width:0});
  return ()=>{};
}});
function makeEl(){ const e={ style:{}, _t:'', dataset:{}, children:[],
  classList:{ _s:new Set(), add(c){this._s.add(c);}, remove(c){this._s.delete(c);}, toggle(c){this._s.has(c)?this._s.delete(c):this._s.add(c);}, contains(c){return this._s.has(c);} },
  set textContent(v){this._t=v;}, get textContent(){return this._t;},
  set innerHTML(v){this._h=v;}, get innerHTML(){return this._h;},
  addEventListener(){}, removeEventListener(){}, appendChild(c){this.children.push(c);return c;},
  querySelector(){return makeEl();}, querySelectorAll(){return Object.assign([],{forEach:Array.prototype.forEach});},
  getContext(){return noopCtx;}, focus(){}, getBoundingClientRect(){return {left:0,top:0,width:320,height:240};},
  setAttribute(){}, getAttribute(){return null;} };
  return e; }
const els={};
const documentStub={ getElementById(id){ return els[id]||(els[id]=makeEl()); },
  createElement(){ return makeEl(); }, querySelector(){ return makeEl(); },
  querySelectorAll(){ return Object.assign([],{forEach:Array.prototype.forEach}); },
  addEventListener(){}, body:makeEl() };
const Audio=function(){ return { createOscillator:()=>({connect:()=>({connect:()=>({})}),frequency:{setValueAtTime(){},exponentialRampToValueAtTime(){}},type:'',start(){},stop(){}}), createGain:()=>({gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect:()=>({})}), destination:{}, currentTime:0 }; };
const windowStub={ addEventListener(){}, removeEventListener(){}, innerWidth:393, innerHeight:852, devicePixelRatio:3, AudioContext:Audio };
global.window=windowStub; global.document=documentStub; Object.defineProperty(global,'navigator',{value:{maxTouchPoints:0,userAgent:'node'},configurable:true});
global.performance={now:()=>Date.now()}; global.requestAnimationFrame=()=>0; global.cancelAnimationFrame=()=>{};
global.setTimeout=(fn)=>{ try{fn();}catch(e){} return 0; }; global.clearTimeout=()=>{}; global.AudioContext=Audio;

try{ (0,eval)(raw); }catch(e){ console.error('RUNTIME ERROR while loading game:', e); process.exit(1); }
const T=globalThis.__T;

function drain(label){ let n=0; while(T.G.state==='dialog' && n<80){ T.Dialogue.advance(); n++; }
  if(T.G.state==='dialog'){ throw new Error('dialogue never ended: '+label); } }
function assert(c,msg){ if(!c){ console.error('ASSERT FAIL:', msg); process.exit(1);} else { console.log('  ok -', msg); } }

T.startGame(); T.startPart2(T.devCarry()); T.devGatewayComplete&&T.devGatewayComplete();
const G=T.G, F=G.flags, gw=G.maps.gateway, tw=G.maps.gwtower, vis=G.maps.visitor, inn=G.maps.lantern;
const say=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
const talk=(o,h)=>{ T.Dialogue.active=false; T.Dialogue.pages=[]; T.doTalk(o, h||T.leadHero()); return say(); };
const look=(o,h)=>{ T.Dialogue.active=false; T.Dialogue.pages=[]; T.doInteract(h||T.leadHero(), o); return say(); };
const drain2=()=>{ let g=0; while(T.Dialogue.active && g++<30) T.Dialogue.advance(); };

const VER=(require('fs').readFileSync('game.js','utf8').match(/GAME_VERSION='([^']+)'/)||[])[1];
console.log('   VERSION  '+VER);
/* v5.10.4: game.js now carries the real version (it is recovered from the shipped
   index.html rather than kept as an unbumped source copy), so pinning one literal here
   just means a failing checker every release. Assert the SHAPE instead. */
assert(/^\d+\.\d+\.\d+[a-z]?$/.test(VER),'   0. the version line is well formed ('+VER+')');

// 1 ---------------------------------------------------------------
F.p2_registered=false; T.G.map=gw; T.G.mapName='gateway';
T.Dialogue.active=false; T.Dialogue.pages=[]; T.registrarIntro();
{ const t=say();
  assert(!/charging at HIM/i.test(t),'   1. Fern no longer says "don\u2019t go charging at him"');
  assert(/you may wish to speak to the old Knight Sir Aldric behind me/.test(t),'      \u2026she points them at Sir Aldric instead');
  assert(/FOREST GATEWAY/.test(t) && /OWL TOWN/.test(t) && /welcome purse/.test(t),'      \u2026and still explains everything else'); drain2(); }

// 2 ---------------------------------------------------------------
const ald=gw.objects.find(o=>o.id==='aldric');
F.p2_treasureMap=false; F.hasMap=false;
// v5.7.14: Sir Aldric is a priority ladder now - clear every rung above his opening
for(const k of ['p2_swordSeal','p2_aldricLessonCalled','p2_aldricSwordSent','p2_ownSword','p2_ot_sealAsked',
  'p2_ownBow','p2_aldricSawBow','p2_glideWantsOwnBow','p2_ot_archeryCert','p2_aldricBadgePraise',
  'p2_pikeSupport','p2_fk_scrollGiven','p2_fk_hasScroll','p2_aldricLakeReport','p2_fk_metPrince',
  'p2_fk_princeFreed','p2_pikeAsked','p2_metCapn','p2_aldricPostGlide','p2_ot_metGlide',
  'p2_amuletLv2','p2_aldricSawUpgrade','p2_chestOpen','p2_aldricSawKey','p2_dug']) F[k]=false;
{ const t=talk(ald);
  assert(!/formidable adversary/i.test(t),'   2. Aldric drops the "formidable adversary" line');
  assert(/joint quest/.test(t) && /these knees are old/.test(t) && /heroes yet/.test(t),'      \u2026and says his knees are old, but they may be heroes yet');
  assert(/Ha, stout hearts! Tap the map icon \u2014 X marks the spot!/.test(t),'      \u2026and signs off on the map icon'); drain2(); }

// 3 ---------------------------------------------------------------
{ const box=gw.objects.find(o=>o.kind==='postbox'&&o.interact==='postbox');
  assert(/It says \u201COut of Order\u201D\./.test(look(box)),'   3. the Gateway TelePost box reads "Out of Order"'); drain2(); }

// 4 ---------------------------------------------------------------
{ const src=require('fs').readFileSync('game.js','utf8');
  const hits=(src.match(/FISHKING|Fishking/g)||[]);
  assert(hits.length===0,'   4. not one "Fishking" left in the game ('+hits.length+' found)');
  assert(/FISH KING LAKE/.test(src),'      \u2026it is FISH KING LAKE now');
  assert(/p2_fishkingDone/.test(src),'      \u2026and the save flag token is untouched');
  assert(T.OW.NODES.some(n=>n.id==='fishlake'&&n.name==='FISH KING LAKE'),'      \u2026including on the forest map'); }

// 5 ---------------------------------------------------------------
{ const sw=gw.objects.find(o=>o.interact==='lookSword');
  const t=look(sw);
  assert(/You\u2019re not worthy of that yet, lads!/.test(t),'   5. LOOK at the sword: Aldric warns them off it');
  assert(/Sir Aldric/.test((T.Dialogue.pages||[]).map(p=>p.spkr).join(' ')),'      \u2026and it is Aldric who says it'); drain2(); }

// 6 ---------------------------------------------------------------
F.p2_metMortar=false; G.map=G.maps.mossmortar; G.mapName='mossmortar';
T.Dialogue.active=false; T.Dialogue.pages=[]; T.mortarGreet(false);
{ const t=say();
  assert(!/Buy anything\? Ah/.test(t),'   6. Bramble drops "Buy anything? Ah\u2026"');
  assert(/you must have a Potion Licence\. Those are the rules\./.test(t),'      \u2026and states the licence rule straight');
  assert((t.match(/flask/gi)||[]).length<=1,'      \u2026and only mentions a flask once'); }

// 7 ---------------------------------------------------------------
{ const bk=vis.objects.find(o=>o.bookText&&/DRAGON HILL/.test(o.bookText));
  assert(/former castle for the Forest Queen/.test(bk.bookText) && /now home to Lord Gargoyle/.test(bk.bookText)
      && /settled there for good/.test(bk.bookText),'   7. the Dragon Hill book is rewritten'); }

// 9 ---------------------------------------------------------------
for(const bx of [8,9,10,11]) assert(T.tileBlocked(tw,bx,12)===true,'   9. the receiver\u2019s legs are solid at ('+bx+',12)');
{ const h=T.leadHero(); G.map=tw; G.mapName='gwtower'; h.x=10*16; h.y=13*16; h.dir='up'; h.bow=null; G.held=null;
  assert(T.actionLabelFor(h)==='LOOK','      \u2026and you can still LOOK at it from the front'); }

// 10 --------------------------------------------------------------
G.map=gw; G.mapName='gateway';
// the REAL state at that moment: chest opened, key in hand, cave trunk NOT yet opened, so no amulets yet
Object.assign(F,{p2_chestOpen:true, p2_aldricSawKey:true, p2_trunkOpen:false, p2_amuletLv2:false,
                 p2_ownBow:false, p2_ot_archeryCert:false, p2_cdRestocked:true});
assert(/It must open something here, surely! Look hard, boys!/.test(talk(ald)),'  10. with the fish key in hand, Aldric keeps them hunting for its lock'); drain2();

// 11 --------------------------------------------------------------
{ const fl=gw.objects.filter(o=>o.kind==='pickflower'&&!o.gone);
  assert(fl.length>=10 && fl.every(o=>o.interact==='pickflower'),'  11. every Gateway wildflower is pickable ('+fl.length+' of them)');
  const h=T.leadHero(); G.map=gw; G.mapName='gateway'; G.flags.hasPack=true;
  h.x=fl[0].tx*16; h.y=fl[0].ty*16; h.dir='down';
  assert(T.actionLabelFor(h)==='PICK','      \u2026and the ACT button reads PICK, as in the village'); }

// 12 --------------------------------------------------------------
{ const door=gw.objects.find(o=>o.kind==='door'&&o.to==='gwtower');
  F.p2_ericTower=false; F.p2_lightFixed=true; F.p2_ericMet=true; F.p2_ericThanked=true; F.p2_doorOpen=true;
  const eric=gw.objects.find(o=>o.id==='eric');
  assert(!/receiving tower/i.test(talk(eric)),'  12. chatting to Eric never tells the tower story now'); drain2();
  const t=look(door);
  assert(/Oh, that, lads\? That\u2019s just the old receiving tower/.test(t),'      \u2026it fires the moment they try the door');
  assert(F.p2_ericTower===true,'      \u2026once'); drain2();
  T.Dialogue.active=false; T.Dialogue.pages=[]; T.doInteract(T.leadHero(), door);
  assert(!T.Dialogue.active,'      \u2026and after that they just walk in'); }

// 13 --------------------------------------------------------------
{ G.map=gw; G.mapName='gateway'; G.state='play'; G.frozen=false; G.ericSeq=null;
  const eric=gw.objects.find(o=>o.id==='eric'), gate=gw.objects.find(o=>o.kind==='ovaldoor'&&o.interact==='forestdoor');
  eric.px=eric.tx*16; eric.py=eric.ty*16; gate.open=false; F.p2_doorOpen=false; F.p2_lightFixed=true;
  G.bram.x=10*16; G.bram.y=2*16; G.finn.x=11*16; G.finn.y=2*16;
  T.Dialogue.active=false; T.Dialogue.pages=[]; T.startEricGate();
  assert(/Stand back \u2014 gate\u2019s opening!/.test(say()),'  13. Eric shouts "Stand back \u2014 gate\u2019s opening!"');
  assert(G.frozen===true && G.ericSeq.phase==='back','      \u2026and the boys are put on rails');
  let s=0; while(G.ericSeq && s++<800) T.updateEricSeq();
  assert(G.bram.y>=5*16 && G.finn.y>=5*16,'      \u2026they end up well south of the door, watching him do it');
  assert(gate.open===true && G.frozen===false,'      \u2026the gate swings wide, and they get their legs back'); }

console.log('\nALL THIRTEEN GATEWAY CHANGES ARE IN (still, at v4.9.11).');
