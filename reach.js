'use strict';
const fs=require('fs');
let raw=fs.readFileSync(process.env.GAME_RUN||'game.js','utf8');   // v5.14.3: GAME_RUN=dist/game.min.js runs the suite on the published code; source pins still read game.js
const exposure = `;globalThis.__T={
  get G(){return G;}, startGame, Dialogue, Input, onAction, doInteract, doTalk, enterDoor,
  buyItem, openShop, closeShop, petCat, catNear, heroTile, facingTile, actionLabelFor,
  setObjective, pingX, tickDig, useHeld, render, heroes:()=>heroes(), other, leadHero, updateCutscene, areaOf,
  updateMovers, updateTraffic, updateCrossing, updateRoadEdges, updateCats, feedCat, onPower, doAttack, updateDowned, tileBlocked, carHitEvent, updateHit, npcNear, ballNear, restartAfterHit, buildWorld, updateExitWalk, updateForestFence, updateRosemaryTree, updateBirds, followLeader, updateCatsHome, startForestIntro, isGate, theGate, gateOpenTarget, breakForestGate, liftCrystal, startWakeIntro, finishWakeIntro, startPortalEnding, updatePortalEndClock, startPart2, devCarry, gatherSave, applySave, digTargetFor, updateAncientBoulder, tilepx, challengesFor, checkChallengeProgress, roseOffer, innOrder, innBed, updateInnSeq, updateInn, mortarGreet, updateMossMortar, updateGatewayDeer, updateCloakShop, lunaGreet, onAction, actionLabelFor, updateGatewayGarden, doPlot, heroTile, openWrenShop, startEricGate, updateEricSeq, startAmuletLevelUp, startP2Arrival, updateP2Arrival, endP2Arrival, chapterLabel, setCardHold:(v)=>{_cardHold=v;}, _afterSleep, updateTod, innBed, boxBlocked, tickGreet, Sound, el, get POW_DUR(){return POW_DUR;}, get POW_DUR_LV2(){return POW_DUR_LV2;}, get POW_CD(){return POW_CD;}, packCatalog, packSetAct, packCombineStep, doCombine, giveRecipeCard, itemAdd, recipeMatches, hasTearRecipe, get RECIPES(){return RECIPES;}, set combineSel(v){packCombineSel=v;}, get combineSel(){return packCombineSel;}, OW, autoOpenAreaMap, enterOverworld, devGatewayComplete, startArchery, updateArchery, archeryAct, fireArrow, resolveArchery, openEastGate, get ARCH(){return ARCH;}, fountainNear, startWish, updateWish, potionTakeToBramble, updateStats, itemCat, tellScratchJokes,
brambleApprovePotion, updateBrambleSeq, swapRecipeToStrongPower, pondNear, packCatalog, RECIPES, breachNear, interactableAt, BREACH, segSpot, pushWallSeg, readJokeBook, JOKE_BOOK_NTH, gatherSave, applySave, startAmuletLevelUp, doCombine, itemAdd, usePotionLevelUp, powCdMax, weaponWallTake, buyWeapon, weaponButton, weaponDrawn, syncWeaponButtons, mortarGreet, registrarIntro, musicForMap, currentMusicName, onOverworld, CHIPTUNES, Music, doInteract, lookoutTap, updateLookout, lookSpotted, lookRack, lookBehindLine, lookGargs, get LOOK_SAFE(){return LOOK_SAFE;}, pushWallSeg, wallGaps, isGap, segSpot, unstick, dropTimber, get BREACH(){return BREACH;}, get GALE(){return GALE;}, bakeMap, startLookoutDefence, lookDefendReady, lookMarchers, updateLookoutGargs, resolveArchery, archeryRoaming,
  devJumpHighLine, buildFishLake, fklLake, fklFishN, FKL, devFishLakeReady, devJumpLake, placeHeroes, itemAdd, challengesFor, musicForMap, bakeMap, newMap,
  tileLake, tileLakeDeep, drawLakeSurface, lakeWaterPath, TILEFN
};`;
function CK_ONCE(src){ return (src.match(/const CK=0\.56, CPY=base-92;/g)||[]).length===1; }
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


/* ---------- Reachability audit ---------- */
T.startGame();
T.startPart2(T.devCarry());                 // into the Forest Gateway
T.devGatewayComplete&&T.devGatewayComplete();   // stamp Gateway progress so Owl Town + interiors exist

function auditMap(m,label){
  if(!m||!m.objects||!m.spawn) return;
  const W=m.w, H=m.h;
  // Axel's Stone power smashes trees, so treat a tree as passable — otherwise the
  // woodland paths he opens up look like sealed pockets.
  const walk=(x,y)=>{ if(x<0||y<0||x>=W||y>=H) return false;
    const o=m.objAt(x,y); if(o && (o.kind==='tree'||o.smashGate)) return true;
    try{ return !T.tileBlocked(m, x, y); }catch(e){ return false; } };
  const starts=[];
  for(const k of ['bram','finn']){ const s=m.spawn[k]; if(s) starts.push([(s.x/16)|0,(s.y/16)|0]); }
  if(!starts.length){ console.log('--- '+label+': no spawn, skipped'); return; }
  const seen=new Set(), q=[];
  for(const s of starts){ seen.add(s[0]+','+s[1]); q.push(s); }
  while(q.length){ const [x,y]=q.shift();
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy, k=nx+','+ny;
      if(seen.has(k)||!walk(nx,ny)) continue; seen.add(k); q.push([nx,ny]); } }
  const bad=[];
  for(const o of m.objects){
    if(o.gone) continue;
    if(!(o.interact || o.kind==='npc')) continue;
    const ow=o.w||o.wt||1, oh=o.h||o.ht||1;   // objects can span several tiles
    let ok=false;
    for(let ax=o.tx; ax<o.tx+ow && !ok; ax++) for(let ay=o.ty; ay<o.ty+oh && !ok; ay++){
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) if(seen.has((ax+dx)+','+(ay+dy))){ ok=true; break; } }
    /* v5.9.13: the boys can TALK ACROSS a fixed obstacle - Coppergrip over his counter, and the
       two claimants over the guests' rail (hlAcrossCounter / hlAcrossRail in game.js). Standing
       nose to nose is not the only way to reach somebody, so an ape is reachable if a boy can
       stand two tiles off with exactly one blocked tile between them. Apes only: this is a real
       game rule, not a licence to leave anything else stranded behind scenery. */
    if(!ok && o.kind==='hlape'){
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const bx=o.tx+dx, by=o.ty+dy;            // the counter or rail between them
        const sx=o.tx+dx*2, sy=o.ty+dy*2;        // where the boy stands
        if(!walk(bx,by) && seen.has(sx+','+sy)){ ok=true; break; } }
    }
    if(!ok) bad.push((o.id||o.kind)+' @('+o.tx+','+o.ty+')'+(o.interact?' ['+o.interact+']':''));
  }
  console.log('--- '+label+'  ('+W+'x'+H+', '+seen.size+' tiles reachable)');
  if(bad.length){ for(const b of bad) console.log('    UNREACHABLE: '+b); FAILURES+=bad.length; }
  else console.log('    ok');
}
let FAILURES=0;
const maps=T.G.maps||{};
console.log('MAPS: '+Object.keys(maps).join(', ')+'\n');
for(const name of Object.keys(maps)) auditMap(maps[name], name);

if(FAILURES){ console.error('\nREACHABILITY FAILED: '+FAILURES+' interactable(s) cannot be reached.'); process.exit(1); }
console.log('\nALL MAPS REACHABLE — every NPC, door and interactable can be walked up to.');
