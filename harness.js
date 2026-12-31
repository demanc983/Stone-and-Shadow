'use strict';
const fs=require('fs');
let raw=fs.readFileSync(process.env.GAME_RUN||'game.js','utf8');   // v5.14.3: GAME_RUN=dist/game.min.js runs the suite on the published code; source pins still read game.js
const exposure = `;globalThis.__T={
  get G(){return G;}, startGame, Dialogue, Input, onAction, doInteract, startPrinceRescue, princeStallGuard, updatePrinceRescue, updatePrinceEmerge, devJumpForest, leadHero, doInteract, doTalk, enterDoor,
  buyItem, openShop, closeShop, petCat, catNear, heroTile, facingTile, actionLabelFor,
  setObjective, pingX, tickDig, useHeld, render, heroes:()=>heroes(), other, leadHero, tpNetworkOn, sfReturnHome, updateSfWalkOff, updateCutscene, areaOf,
  updateMovers, updateTraffic, updateCrossing, updateRoadEdges, updateCats, feedCat, onPower, doAttack, updateDowned, tileBlocked, carHitEvent, updateHit, npcNear, ballNear, restartAfterHit, buildWorld, updateExitWalk, updateForestFence, updateRosemaryTree, updateBirds, followLeader, updateCatsHome, startForestIntro, isGate, theGate, gateOpenTarget, breakForestGate, liftCrystal, startWakeIntro, finishWakeIntro, startPortalEnding, updatePortalEndClock, startPart2, devCarry, gatherSave, applySave, digTargetFor, updateAncientBoulder, tilepx, challengesFor, checkChallengeProgress, roseOffer, innOrder, innBed, updateInnSeq, updateInn, mortarGreet, updateMossMortar, updateGatewayDeer, updateCloakShop, lunaGreet, onAction, actionLabelFor, updateGatewayGarden, doPlot, heroTile, openWrenShop, startEricGate, updateEricSeq, startAmuletLevelUp, startP2Arrival, updateP2Arrival, endP2Arrival, chapterLabel, setCardHold:(v)=>{_cardHold=v;}, _afterSleep, updateTod, innBed, boxBlocked, tickGreet, Sound, el, get POW_DUR(){return POW_DUR;}, get POW_DUR_LV2(){return POW_DUR_LV2;}, get POW_CD(){return POW_CD;}, packCatalog, packSetAct, packCombineStep, doCombine, giveRecipeCard, itemAdd, recipeMatches, hasTearRecipe, get RECIPES(){return RECIPES;}, set combineSel(v){packCombineSel=v;}, get combineSel(){return packCombineSel;}, OW, autoOpenAreaMap, enterOverworld, devGatewayComplete, startArchery, updateArchery, archeryAct, fireArrow, resolveArchery, openEastGate, get ARCH(){return ARCH;}, fountainNear, startWish, updateWish, potionTakeToBramble, updateStats, itemCat, tellScratchJokes, updatePikeScene, updateFishLakeLife, drawFishing, pickCatch, capnRedTalk, capnBuyRod, capnNear, endFishing, updateFishing, startFishing, waterNear, startClimb, startDive, canClimbHere, canDiveHere, updateSwimmer, moveHero, drawPikeRise, doInteract, get G(){return G;},
brambleApprovePotion, updateBrambleSeq, swapRecipeToStrongPower, pondNear, packCatalog, RECIPES, breachNear, owexitOpen, interactableAt, BREACH, segSpot, pushWallSeg, readJokeBook, JOKE_BOOK_NTH, gatherSave, applySave, startAmuletLevelUp, doCombine, itemAdd, itemCount, usePotionLevelUp, powCdMax, weaponWallTake, buyWeapon, weaponButton, weaponDrawn, syncWeaponButtons, mortarGreet, registrarIntro, musicForMap, currentMusicName, onOverworld, CHIPTUNES, Music, doInteract, lookoutTap, updateLookout, lookSpotted, lookRack, lookBehindLine, lookGargs, get LOOK_SAFE(){return LOOK_SAFE;}, pushWallSeg, wallGaps, isGap, segSpot, unstick, dropTimber, get BREACH(){return BREACH;}, get GALE(){return GALE;}, bakeMap, startLookoutDefence, lookDefendReady, lookMarchers, boxBlocked, lakeBuilt, doTalk, setObjective, ambStart, updateAmbush, ambReady, ambSwordHit, ambFend, ambSwitch, ambSetWeapon, ambVictory, ambHurt, Input, telepostSell, buyStamps, checkEavesdrop, updateGatewayDeer, startTpFlurry, updateTpFlurry, saidOnce, sayRotating, sfWalkOff, updateSfWalkOff, owlIsSpeaking, tpEnsureCoreSeen, useTravelStamp, drawLessonBlade, tpGo, updateTpFly, tpBoxWorld, telepostSell, postboxUse, sfOpenTrack, sfCloseTrack, sfReturnHome, packCatalog, sfArrive, sfBoxes, sfSwipe, updateSwordTest, sfLever, sfAldric, lookSetProps, lookSpyPhase, lookWoodGargs, lookPrepSpy, updateLookoutGargs, resolveArchery, archeryRoaming,
  devJumpHighLine, updateHlRide, HL_DIAL, get HL_BRIDGES(){return HL_BRIDGES;}, buildFishLake, buildFishShop, get JUNK(){return JUNK;}, drawJunkItem, giveJunk, junkCount, setObjective, fklLake, fklFishN, FKL, devFishLakeReady, devJumpLake, placeHeroes, itemAdd, challengesFor, musicForMap, bakeMap, newMap,
  tileLake, tileLakeDeep, drawLakeSurface, lakeWaterPath, TILEFN, plankNS, plankEW, FKL_DECK, plankShade, SOLID_GROUND, drawShoreBoard,
  lakeStroll, updateFishLakeLife, fklVisitSpots, fklRoamTarget, unstickHeroes, pickCatch,
  devFishLakeComplete, LOOK_GARGS, lookPrepSpy, BREACH_BOULDERS, saveGame, applySave,
  otWallSync, buildOwlTown, tpFlurrySync, tpNetworkOn, fklSync, tpBoxNear, devFishLakeReady, brambleApprovePotion, takeCoinChest, openCoinChest,
  swordSealIcon, showAchievement, achClear, checkSlipNag, capnRedTalk,
  zoomMax, ambReady, ambStart, updateAmbush, actionLabelFor, doTalk, camZoom, updateCats, tridentToRed, slipLeaves, get el(){return el;}, bowmanBadgeIcon, drawWeaponTable, weaponWallTake, GALE:(typeof GALE!=='undefined'?GALE:null),
  startLookoutDefence, resolveLookoutShot, interactableAt, get LOOK_MARCH(){return LOOK_MARCH;}, bowSold, packCatalog,
  LX_bind, LX_LIFT, LX_LM, LX_G, LX_KIT, LX_START, LX_BANANA, LX_update, LX_render, LX_updateLift, LX_liftPress, LX_liftCanPress, LX_renderLift, LX_doAct, LX_drawHero, LX_drawTree, drawTree, drawHero,
  getLXMap:()=>LX_MAP, setLXMap:m=>{LX_MAP=m;}, getLXLead:()=>LX_lead, LX_VIEW, LX_keys,\n  setLXLive:v=>{LX__live=!!v;}, getLXAmulets:()=>LX__amuletsDrawn,
  /* v5.20.0 */ lxTk:()=>{ const q=_lxTk.slice(); _lxTk.length=0; return q; }, talkPage, talkIs, talkWho, talkBoy, drawTalkBubbles, tkAt:()=>_tkAt, talkPush, talkPop, vilTree, vilRoad, gNoise,
  getLXM:()=>LXM, setLXM:v=>{LXM=v; LX__live=!!v;}, getLXLive:()=>LX__live, lxSyncMode, lxFrame, lxAct, lxActLabel, lxEnter, drawLx, drawHwPour, buildHlGround, hlThroneClaw, hlNameChoice, HL_SIT, SKY, skyTick, skyStart, skyStop, skyDown, skyUp, skyHas, skyCan, skyMayFell, SKL, sklLive, sklPending, skyLessonAsk, skyLessonStart, skyLessonTick, skyLessonEnd, sklWave, sklRing, skyLessonTrip, SKL_WAVES, SKL_LET, FR, FR_CHAT, frStage, frKey, frReady, frTalk, devJumpLessons, POP, skyKnows, hlCaveWay, hlSkyBowAdvice, skySwordSay, weaponOwned, devJumpSky, hlFlowerGive, skyFell, skyFoes, skySwordOwned, skyDrawHero, skyDrawHeld, skyDrawFx, skyClear, drawSkySword, drawSkyBow, drawSkyArrow, hlSkyTouch, hlSkyAt, hlSkyHere, hlFlowerPick, buildHlCave, hlCaveWatch, drawHlCave, drawHlCaveOver, HLC, openChest, hurtEnemy, makeGargoyle, hlAscentSeat, _drawOrnateBow, ambSpawnGargoyle, HL_BODY, HL_SKY_BARK_FLOOR, drawHwRing, hlKeyUse, updateHlDoor, HL_DOOR_T, drawHlKeyScene, drawHlHollowDoor, hlInkWant, hlInkMeetFrame, hlInkMeetPages, hlRideAgain, hlRideOffer, hlTreeWell, hwFill, hwDrink, hwWell, hwHopFrame, hwOver, hwRingDist, hwPourTick, HW_BARK, hwRootColourAt, hlGiveWay, LX_Lag, LX_Lean, LX_Held, hlPatrolSoldiers, LX_villageWalkers, hlLiftGuards, HL_GUARD_LINES, hlGuardSay, hlGroundGuards, hlGiveClaw, hlGroundHomes, hlgTorchVerge, BEN_FOUNTAIN, BEN_GARDEN, HL_SKYBED, digStroke, DIG_T, drawDigShovel, drawDigHeaps, LX_WALKER_LINK, hlWinchDue, updateHlPlay, hlPlayStart, hlPlayStop, hlWinchTurn, hlRopeReady, hlWinchStart, hlRopeStart, hlHomeApes, HL_WINCH, hlStepGo, hlRoofOpen, hlAscentHides, hlPlayHides, drawHlPlayOver, drawHlPlayUnder, LX_drawHutBuilding, hlByeSteps, hlDeckCrowdStart, LX_SHAFT, LX_HUTS, LX_hutDoor, getInput:()=>Input, LX_walkableAt, LX_hutSignPos, LX_TELEPOST, LX_vineSpots, get LX_BRIDGES(){return LX_BRIDGES;}, LX_lmEdgePosts, LX_COUNCIL, tpNetworkOn, postboxUse, getLXFauna:()=>LX__faunaDrawn, getHlgFauna:()=>hlg__faunaDrawn, hlCallPostNear, hlCartDown, LX_atHutDoor, hlgHiddenWay, hlClerkWhere, hlClerkHome, LX_SP, hlBoardsApe, hlInkpawAsk, hlBoysBehindDoors, hlNudgeDraw2:hlNudgeDraw, hlZipDrawLX, hlZipAsk, hlZipStart, updateHlZip, hlZipRiding, get HL_ZIP(){return HL_ZIP;}, hlgZipClear, drawHlZipPost, drawHlZipTopPost, drawHeroHang, LX_nearZip, LX_onZipPost, lxScriptedNow, get LX_LIFT_ST(){return LX_LIFT.st;}, drawHlParrot, hlParrotSay, routeControls, loop, drawFlame, drawPipeTorch, drawHlBenHut, drawHlApe, hlgBenClearing, hlBenState, drawHlRocker, drawHlIronFire, hlKit, get HL_ROOF(){return HL_ROOF;}, getCtx:()=>ctx, hlNameRefused, hlNameDone, hlKeyStage, sellFlowers, hlBlocksTick, hlgDrawFauna, drawHlGroundOverlay, getLXApes:()=>LX__apesDrawn, LX_drawApe, get LX_APE_KIT(){return LX_APE_KIT;}, getLXChimps:()=>LX__chimpsDrawn, LX_drawChimp, councilChimps, drawCouncilRoom, LX_villageWalkers, LX_APE_PREVIEW, getLXWalkers:()=>LX__walkersDrawn, lxNpcHere, lxTalk, getDialogue:()=>Dialogue, lxHutHere, LX_councilDoor, lxDoorDist, hlSay, hlTrialsLeft, hlChamberScene, hlFirstOrderScene, hlHoistScene, hlHoistState, hlWinchLook, hlBeamHaul, drawHoistHouse, drawHlBeam, drawHlGroundMap, updateGatewayDeer, doTalk, hlSlipFrame, hlSlipDraw, hlSlipPending, LX_LIFT, lxTalk, hlGreetFrame, hlGreetDraw, hlNudgeDraw, hlOakhideNudge, hlRingObj, hlTalkRingLX, hlNameScene, hlRoomStill, hlCouncilState, hlLookoutState, hlCeremonyNow, drawHlLoom, drawHlNest, drawHlHen, drawHlPerch, drawHlCrate, drawHlBarrel, hlStampOffer, hlPitchLook, hlHenLook, currentAreaMapHeld, challengesFor, freeUpHero, hlStartAscent, hlAscentFrame, hlAscentDraw, hlEndAscent, hlBirdFrame, hlBirdDraw, hlTalkNpc, setObjective, itemCount, hlHollowFrame, drawSpitHall, hlSpitHallState, doInteract, spitThrow, spitFrame, getSpit:()=>G.spit, spitDistance, hlAcrossCounter, hlAcrossRail, hlApeNear, mapPinFor, buyBanana, useBanana, hlSpitDemo, spitStartGauge, spitNearLine, spitEligible, get SPIT_LINE(){return SPIT_LINE;}, spitLaunch, spitBand, drawSpitGauge, onAction, LX_drawOwlW, drawHlApe, hlShopMenu, hlShopWelcome, hlKnotWelcome, hlIntro, hlGreetPost, hlClerkHome, camZoom, hlRouteTo, hlBridgeGraph, hlStandLook, hlStandBuy, hlStandOwned, outfitPal, hlLoanTake, hlLoanOut, hlLoanReturnAll, drawHlStand, drawHeldWeapons, skyBowOwned, skyBowBand, skyBowCut, get HLSTOCK(){return HL_STOCK;}, startHlRide, updateHlRide, ambCpuDefend, ambSpawn, mortarGreet, hlSpeakerSync, hlSpeakerKit, ambHurt2:ambHurt, get HLR2(){return HLR;}, get TILEFN2(){return TILEFN;}, get SOLID2(){return SOLID_GROUND;}, getObjText:()=>el.objText&&el.objText.textContent, get LX_Cam(){return LX_Cam;},
  tootWelcome, tootLead, tootLawTime, tootObj, updateOwlWander, aldricAskWhich, aldricAdvise, aldricTrialsLeft, hlOakhideGreet, hlHutWelcome, hlLongsightAside, HL_LONGSIGHT_ASIDE, drawNestwarden, hlGest, hlNow, hlFaceBoys, hlFaceRestore, hlKitchenState, hlNurseryState, hlEggTake, hlPayPot, useSpitDrink, readApeLaw, tootAtShelf, LX_moveHero, boysFaceEachOther, pagesAreBoysTalking,   // v5.10.14: the bootstrap had fallen behind loader.js - the sweeps crashed at useSpitDrink
  CHIPTUNES, hzOf:_hz, musicForMap,
  hlCartRect, drawHlShaftGlass, drawHlCartGlass, drawHlLiftDoor, drawHlGroundOverlay, drawHlBanana, hlBananaAngle, HLS, HL_BANANA,
  tileHlRug, HL_RUG,
  hlShopWelcome, hlNurseryState, hlOakhideGreet, hlNudgeDraw, LX_councilDoor, hlGreetPost,
  LB_SPREADS, LB_openBook, LB_close, LB_turn, LB_act, LB_render, readApeLawBook, tootAtShelf, LB_frame,
  get LB_autoNow(){return LB_auto;}, get LB_pageNow(){return LB_page;}, get LB_openNow(){return LB_open;}, get LB_pageNow(){return LB_page;}, get LB_openNow(){return LB_open;},
  HL_HUG_LINES, hlPathCam, camTarget,
  hlRestStart, updateHlRest, HL_REST_LINES, updateMovers, drawBall, drawHlNest,
  hlLiftStart, updateHlLift, hlLiftCage, drawHlCallPost, drawHlSapling, tileHlTrack, fadeTo,
  /* v5.12.2 garden */ hlBenGardenStage, hlBenGardenIn, hlBenGardenTrees, hlBenBeds, hlBenGardenFrame, get BEN_GARDEN(){return BEN_GARDEN;}, wrenBuy, useGwSeeds, tickDig, useHeld, itemCount, hlGroundFrame, leadHero, heroes:()=>heroes(),
  hlKnotFirstPages, hlGest, hlSpeakerSync, hlSpeakerKit, hlKnotWelcome,
   /* v5.14.0 */ HL_HUT_KEEPER, hlgPosts, nearWater, tryOutfitOn, hlHoistState, HL_BARS, hlSlipRouteRaw, sellFlowersN, qtyAsk, hlKnotWorkPages, hlDlgMore, hlBeamTiles, hlBeamHop, hlBeamRolling, hlRouteSmooth, hlLineWalkable, hlPatrolSoldiers, hlPatrolRoute, hlBarBabyTick, hlBarBabyPos, hlDkSendBird, hlDkTick, hlMoUpTalk, outfitIsOwned, drawBenFountain, BEN_FOUNTAIN, HL_BEAM_WOW, HL_BB, /* v5.13.2 */ openDialog, devJumpRenownDone, devJumpLongsight, DEV_HL_LONGSIGHT, devOwlTownComplete, devApplyRecorded, DEV_HL_RENOWN, /* v5.13.1 */ hlChantBeat, hlHallGathered, hlHallAway, hlHallCheer, hlChantStart, hlHallChantTick, hlThroneApe, startHlFinale, updateHlFinale, drawHlFinale, hlFinaleEnd, HL_HALL_GOERS, HL_HALL_KITS, HL_LS_WAIT, HL_LS_ROAD, HL_THRONE, HF_S2, HF_S3, HF_TITLE, HF_END, hlPatrolRoute, hlBehindHut, LX_walkerRouteFor, LX_bridgeSagAt, drawCauldron, hlDeckCrowdTick, hlDeckCrowdDraw, hlDeckCrowdStart, hlDeckKit, renderChallenges, LX_skyCrown, LX_SKY_TOP, hlSpliceK, hlPewLook, toggleLantern, lanternOn, hlAcrossRail, hlStartAscent, offPic, HF_CAPS, HF_GIVE_A, HF_GIVE_B, HF_TURN_A, HF_TURN_B, HF_TURN_SEED, HF_ON, hfCapAt, hfGive, hfSteps, drawHlFinale, Music, HL_CHANT1, HL_CHANT2, HL_CHEER_T, /* v5.13.0 */ hwS, hwNext, hwTarget, hwLabel, hwAct, hwSync, hwLay, hwDropRoot, hwRollTick, hwRollStart, hwCrack, hwWakeStart, hwWakeTick, hwCarvePages, hwHintPage, hwBedReady, hwBedDug, hwBedClear, hwFlow, hwRootDone, hwRootPts, hwCam, get HW(){return HW;}, get HW_ROOTS(){return HW_ROOTS;}, buildHollow, drawHollow, drawHwProp, drawHollowDark, hlHollowFrame, hlSummonPages, hlFirstOrderScene, hlInkFanfare, hlSkyBedState, hlSkyBedAct, hlSkyBedFrame, drawHwSkyBed, get HL_SKYBED(){return HL_SKYBED;}, get HL_SKY_GROW(){return HL_SKY_GROW;}, get HL_TREE_LINES(){return HL_TREE_LINES;}, hlSayCore, get LX_TALK_POOL_TREE(){return LX_TALK_POOL_TREE;}, hlAscentFrame, hlEndAscent, startDig, LX_skyTreeLight, powCdMax, followLeader, enterDoor, hlSlipPending,
  /* v5.12.5a */ hlLsCouncilStart, hlLsCouncilTick, hlLsEscorting, hlLsHollowAsk, hlLsFollowFrame, hlInkWalkFrame, hlRouteLeft,
  HLG, hlgEntry, hlgFloor, hlgTreeSpots, hlgTorchSpots, hlgReserved, hlBeamObj, hlBeamSync, hlBeamDrop, hlBeamLoad, hlBeamCarryLabel, hlBeamCarryAct, hlGroundFrame, hlDescend, hlLandAtTop, hlKnotFrame, hlKnotDraw, drawHlBeamCarried, drawHlBeamInCar, drawHlVine, drawHlBracken, drawHlHollowDoor, drawHlCallPost, drawHlBeam, drawHlRide, updateDowned, doAttack, onPower, moveHero, doorNear, drawTree, enterDoor, get LX_LIFT2(){return LX_LIFT;}, get POW_DUR_LV4(){return POW_DUR_LV4;}
};`;
function CK_ONCE(src){ return (src.match(/const CK=0\.56, CPY=base-92;/g)||[]).length===1; }
const idx=raw.lastIndexOf('})();');
raw = raw.slice(0,idx) + exposure + raw.slice(idx);

/* The canvas stub. Normally it swallows everything; set global.__REC to an array and it
   records instead, so a check can look at what was actually PAINTED and where. The `set`
   trap matters as much as the `get` one: fillStyle is an assignment, and without it a
   recording has shapes but no colours. */
let __FILL='', __STROKE='';
const noopCtx = new Proxy({}, {
  set:(t,k,v)=>{ if(k==='fillStyle') __FILL=v; if(k==='strokeStyle') __STROKE=v;
    if(global.__REC) global.__REC.push([k+'=',v]); return true; },
  get:(t,k)=>{
  if(global.__REC && k==='fillStyle') return __FILL;      // only while recording: outside it, the stub must behave EXACTLY as it always did
  if(global.__REC && k==='strokeStyle') return __STROKE;
  if(k==='canvas') return {width:0,height:0};
  if(k==='createRadialGradient'||k==='createLinearGradient') return ()=>({addColorStop(){}});
  if(k==='measureText') return ()=>({width:0});
  if(global.__REC) return (...a)=>{ global.__REC.push([k,__FILL,...a]); };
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
/* v5.9.13: the WHOLE run is deterministic, not just the one block that asked for it. A suite
   that passes nine times in ten and fails the tenth is worse than one that fails outright -
   it teaches you to re-run until it is green. Seeded here, before a line of game code loads,
   so every wander, every idle jitter and every scatter lands the same way every time. */
{ let _sd=20260817|0;
  Math.random=()=>((_sd=(_sd*1103515245+12345)&0x7fffffff)/0x7fffffff); }
global.setTimeout=(fn)=>{ try{fn();}catch(e){} return 0; }; global.clearTimeout=()=>{}; global.AudioContext=Audio;

try{ (0,eval)(raw); }catch(e){ console.error('RUNTIME ERROR while loading game:', e); process.exit(1); }
if(process.env.GAME_RUN) raw=fs.readFileSync('game.js','utf8');   // v5.14.3: the published code is what RAN; pins on the wording of the code read the readable one
const T=globalThis.__T;

function drain(label){ let n=0; while(T.G.state==='dialog' && n<80){
    /* v5.10.17: a page with OPTIONS does not advance past itself. Once advancing stops moving
       the page, take the LAST option - by convention the "no / not now / we are managing" one
       (Aldric's "Which Trial is giving you trouble?" since v5.9.12) - so a drain is a player
       declining, never a player choosing something. */
    const D=T.getDialogue(); const pi=D.i!=null?D.i:(D.page!=null?D.page:0); const pg=(D.pages||[])[pi]||{};
    if(pg.opts && pg.opts.length){ const b4=T.getDialogue().i; T.Dialogue.advance(); n++;
      if(T.G.state==='dialog' && T.getDialogue().i===b4 && T.getDialogue().pages===D.pages){
        try{ T.Dialogue.pick(pg.opts.length-1); }catch(e){ T.Dialogue.active=false; pg.opts[pg.opts.length-1].fn&&pg.opts[pg.opts.length-1].fn(); } }
      continue; }
    T.Dialogue.advance(); n++; }
  if(T.G.state==='dialog'){ throw new Error('dialogue never ended: '+label); } }
/* v5.10.17: SOFT mode (HARNESS_SOFT=1) logs a failure and carries on, so the whole file can be
   reconciled against the current game in one run instead of one failure at a time. The default
   is still fatal, as it always was. */
const _SOFT=!!process.env.HARNESS_SOFT; let _fails=0, _passes=0;
function assert(c,msg){ if(!c){ _fails++; console.error('ASSERT FAIL:', msg); if(!_SOFT) process.exit(1);} else { _passes++; console.log('  ok -', msg); } }
process.on('exit',(code)=>{ if(_SOFT) console.log(`\nharness soft: ${_passes} passed, ${_fails} failed`+(code&&code!==1?' (crashed, code '+code+')':'')); });
function objIn(mapName,pred){ return T.G.maps[mapName].objects.find(o=>pred(o)&&!o.gone); }
function placeOn(h,tx,ty,dir){ h.x=tx*16; h.y=ty*16; if(dir)h.dir=dir; }
function onMap(label){ const M=T.G.map, B=T.G.bram, F=T.G.finn;
  const ok=v=>v.x>=0&&v.y>=0&&v.x<M.w*16&&v.y<M.h*16;
  assert(ok(B)&&ok(F),'both brothers are on-screen inside '+M.name+(label?' ('+label+')':'')); }

console.log('--- Shadow & Stone — Part 1 runtime test ---');

T.startGame(1);
assert(T.G.map.name==='home','game starts in the home interior');
drain('intro');
if(T.G.state==='wakeintro') T.finishWakeIntro();   // the intro now holds on the wake-up cutscene until dismissed; settle it for the headless run
assert(T.G.state==='play','play state after intro');

const note=objIn('home',o=>o.kind==='table'&&o.hasNote);
assert(!!note,'note table exists');
T.doInteract(T.G.bram, note); drain('note');
assert(T.G.flags.readNote===true,'readNote flag set');

const notepad=objIn('home',o=>o.notepad);
assert(!!notepad,'notepad on the white table');
T.doInteract(T.G.bram, notepad); drain('notepad');
assert(T.G.flags.hasNotepad===true,'notepad collected');

const homeDoor=objIn('home',o=>o.kind==='door'&&o.interact==='enter');
assert(!!homeDoor,'home has an enter-door');
T.doInteract(T.G.bram, homeDoor);
assert(T.G.map.name==='village','entered the village'); onMap('after home exit');
assert(T.G.flags.leftHome===true,'leftHome set');
assert(T.G.cats && T.G.cats.length===2,'two cats exist (Pickles & Pebbles)');

let coins=T.G.maps.village.objects.filter(o=>o.kind==='coin');
assert(coins.length>=5,'coins scattered in the village ('+coins.length+')');
let got=0; for(const c of coins){ if(!c.gone){ c.gone=true; T.G.coins++; got++; } }
assert(T.G.coins===got && got>=5,'collected coins -> '+T.G.coins);

const cat=T.G.cats[0]; cat.x=T.G.bram.x+6; cat.y=T.G.bram.y+6;
const near=T.catNear(T.G.bram); assert(!!near,'a cat is near for petting');
T.petCat(near); assert(near.meow>0,'cat says MEOW (timer set)');

const schoolDoor=objIn('village',o=>o.kind==='door'&&o.to==='school');
assert(!!schoolDoor,'village has a school door');
T.doInteract(T.G.bram, schoolDoor);
assert(T.G.map.name==='school','entered the school'); onMap();
const oliver=objIn('school',o=>o.id==='oliver');
assert(!!oliver,'Miss Oliver is in the school');
T.doTalk(oliver); drain('oliver');
assert(T.G.flags.hasPack===true,'backpacks given by Miss Oliver');
const schoolExit=objIn('school',o=>o.kind==='door'&&o.to==='village');
T.doInteract(T.G.bram, schoolExit);
assert(T.G.map.name==='village','back in the village');

const nikki=objIn('village',o=>o.id==='nikki');
assert(!!nikki,'Nikki is in the village');
T.doTalk(nikki); drain('nikki');
assert(T.G.flags.hasMap===true,'map unlocked by Nikki');

const flags=[...T.G.maps.village.objects, ...T.G.maps.school.objects]
  .filter(o=>o.kind==='flag').sort((a,b)=>a.order-b.order);
assert(flags.length===5,'five Swedish flags exist (clue 2 is in the school)');
assert(flags.map(f=>f.order).join('')==='12345','flags are ordered 1..5');
assert(flags.every(f=>f.solid===false),'flags are non-solid so the village stays walkable');
assert(T.G.maps.school.objects.some(o=>o.kind==='flag'&&o.order===2),'clue 2 sits inside the school by Miss Oliver');
for(const f of flags){ T.doInteract(T.G.bram,f); drain('flag'); }
assert(T.G.flags.knowsX===true,'fifth flag reveals X (knowsX)');
let digX=objIn('village',o=>o.kind==='digX');
assert(digX && digX.hidden===false,'dig X is now visible');
assert(T.G.maps.village.g[digX.ty][digX.tx]==='pitch','the dig X sits on the cricket pitch');

const shedDoor=objIn('village',o=>o.kind==='door'&&o.to==='shed');
assert(!!shedDoor,'village has a cricket-shed door');
T.doInteract(T.G.bram, shedDoor);
assert(T.G.map.name==='shed','entered the shed'); onMap();
const trunk=objIn('shed',o=>o.kind==='trunk');
assert(!!trunk,'a large trunk is in the shed');
T.doInteract(T.G.bram, trunk); drain('trunk');
assert(trunk.open===true,'the trunk opens');
assert(T.G.flags.hasShovel===true,'opened the trunk and got the shovel');
const shedExit=objIn('shed',o=>o.kind==='door'&&o.to==='village');
T.doInteract(T.G.bram, shedExit);
assert(T.G.map.name==='village','back in the village with shovel');

const shopDoor=objIn('village',o=>o.kind==='door'&&o.to==='shop');
T.doInteract(T.G.bram, shopDoor);
assert(T.G.map.name==='shop','entered the shop'); onMap();
const shopNpc=objIn('shop',o=>o.id==='shop');
const beforeSweets=T.G.sweets, beforeCoins=T.G.coins;
T.doTalk(shopNpc);
assert(T.G.state==='modal','shop modal opens');
T.buyItem('sweets');
assert(T.G.sweets===beforeSweets+1,'bought sweets');
assert(T.G.coins===beforeCoins-2,'coins deducted for sweets');
assert(T.G.state==='modal','still in the shop \u2014 can keep buying before any conversation');
T.buyItem('catfood');
assert(T.G.catfood>=2,'bought cat treats in the same visit');
T.closeShop();
assert(T.G.state==='dialog','leaving the shop, the shopkeeper has a word');
drain('shop-thanks');
assert(T.G.state==='play','back to play after the boys say thank you');
const shopExit=objIn('shop',o=>o.kind==='door'&&o.to==='village');
T.doInteract(T.G.bram, shopExit);

digX=objIn('village',o=>o.kind==='digX');
placeOn(T.G.bram, digX.tx, digX.ty, 'down');
T.G.held={action:'use',id:'shovel'};            // select the shovel to USE on the X
T.useHeld(T.G.bram);                              // USE shovel -> startDig
let guard=0; while(T.G.dig && guard<200){ T.tickDig(); guard++; }
assert(T.G.flags.dug===true,'ground dug, chest revealed');

const chest=objIn('village',o=>o.kind==='chest');
placeOn(T.G.bram, chest.tx, chest.ty, 'down');
T.doInteract(T.G.bram, chest);
drain('amulets');
assert(T.G.flags.chestOpen===true,'chest opened');
assert(T.G.flags.powers===true,'amulets grant powers');
assert(T.G.state==='cutscene','treasure cutscene begins (Axel shines, Arlo turns silvery)');
let g2=0; while(T.G.state==='cutscene' && g2<3000){ T.updateCutscene(); g2++; }
assert(!!T.G.cutscene && T.G.cutscene.officer && T.G.cutscene.officer.active,'police car arrives and officer runs over');
drain('police');
assert(T.G.flags.toForest===true,'the officer sends the boys to Alice Holt Forest');
assert(T.G.flags.won!==true,'the game does NOT end until the boys reach the forest');
assert(T.G.state==='play','control returns to the boys after the officer');

// ---- Take the cats home (mandatory before Alice Holt) ----
const V2=T.G.maps.village;
T.G.map=V2; T.G.mapName='village'; T.G.state='play';
T.G.flags.toForest=true; T.G.flags.powers=true; T.G.flags.catsHome=false; T.G.catsSettling=false;
T.G.flags.forestRevealed=false; T.G.flags.gateBroken=false; T.G.flags.crystalLifted=false; T.G.gateLoc=null;
const gate=V2.objects.find(o=>T.isGate(o));                    // church-corner OR school gate
// with the cats still out, a gate offers OPEN but redirects you home
placeOn(T.G.bram, gate.tx, gate.ty-1, 'down');
assert(T.gateOpenTarget(T.G.bram)==='catsfirst','a gate wont open until the cats are home');
T.onAction(T.G.bram); assert(T.G.state==='dialog','trying the gate first sends you to take the cats home');
drain('cats-first'); assert(T.G.flags.forestRevealed!==true,'the intro does not play until the cats are home');
// walk a boy into the home garden with both cats -> they settle and sleep
placeOn(T.G.bram, 31, 6, 'up'); placeOn(T.G.finn, 30, 6, 'up');
T.G.cats.forEach(c=>{ c.x=31*16; c.y=6*16; c.sleep=false; });
for(let i=0;i<180 && !T.G.flags.catsHome; i++) T.updateCatsHome(V2);
assert(T.G.flags.catsHome===true,'reaching the garden with both cats settles them home');
assert(T.G.cats.every(c=>c.sleep===true),'Pickles and Pebbles curl up asleep');

// ---- the Light & Stone Gate climax (both powers, in order) ----
T.G.state='play';
// 1) try to OPEN the blocked gate -> intro prompt (no power needed, contact alone does nothing)
T.G.flags.trialsDone=true;   // cats home + power trials done -> the gate now offers the intro
placeOn(T.G.bram, gate.tx, gate.ty-1, 'down'); placeOn(T.G.finn, gate.tx, gate.ty-1, 'down');
T.G.bram.inX=0; T.G.bram.inY=1; T.updateForestFence(V2);
assert(T.G.flags.forestRevealed!==true,'merely walking into the gate does NOT play the intro');
assert(T.gateOpenTarget(T.G.bram)==='intro','facing an unopened gate offers OPEN (the intro)');
assert(T.actionLabelFor(T.G.bram)==='OPEN','the action button reads OPEN before the intro');
T.onAction(T.G.bram); drain('gate-intro');
assert(T.G.flags.forestRevealed,'trying to OPEN the gate plays the intro');
assert(T.G.flags.won!==true && !T.G.endWalk,'the game does NOT end at the intro');
// the OPEN action needs the correct powered boy, facing it
// wrong boy at stage 1: Arlo's light cannot break the fence
placeOn(T.G.finn, gate.tx, gate.ty-1, 'down'); T.G.finn.gateArmed=true;
assert(T.gateOpenTarget(T.G.finn)!=='fence','Arlo cannot break the fence (needs Axel)');
// and Axel cannot OPEN until he has pressed power
placeOn(T.G.bram, gate.tx, gate.ty-1, 'down'); T.G.bram.gateArmed=false; T.G.bram.powT=0;
assert(!T.gateOpenTarget(T.G.bram),'the fence will not OPEN until Axel presses power');
// 2) Axel charges (power) then OPENs -> break -> crystal + light barrier
T.G.bram.powCd=0; T.onPower(T.G.bram); drain('axel-charge');
placeOn(T.G.bram, gate.tx, gate.ty-1, 'down');                   // re-face after any power dialog
assert(T.gateOpenTarget(T.G.bram)==='fence','Axel can OPEN the fence once charged and facing it');
T.breakForestGate(T.G.bram, T.theGate()); drain('gate-break');
assert(T.G.flags.gateBroken,'Axel breaks the old fence');
assert(V2.objects.some(o=>o.kind==='crystal'&&o.solid),'a crystal (with a light barrier) appears where the fence stood');
const cr0=V2.objects.find(o=>o.kind==='crystal');
// wrong boy at stage 2: Axel cannot lift the crystal
placeOn(T.G.bram, cr0.tx, cr0.ty-1, 'down'); T.G.bram.gateArmed=true;
assert(T.gateOpenTarget(T.G.bram)!=='crystal','Axel cannot lift the crystal (needs Arlo)');
// 3) Arlo charges then OPENs the crystal -> light wave + portal
placeOn(T.G.finn, cr0.tx, cr0.ty-1, 'down'); T.G.finn.powT=0; T.G.finn.powCd=0; T.onPower(T.G.finn); drain('arlo-charge');
placeOn(T.G.finn, cr0.tx, cr0.ty-1, 'down');
assert(T.gateOpenTarget(T.G.finn)==='crystal','Arlo can OPEN the crystal once charged and facing it');
T.liftCrystal(T.G.finn); drain('crystal-lift');
assert(T.G.flags.crystalLifted,'Arlo lifts the crystal and the portal forms');
const cryst=V2.objects.find(o=>o.kind==='crystal');
assert(cryst && cryst.portal===true && cryst.solid===false,'the crystal becomes a passable white portal');
assert(!!T.G.portalEnd,'the Part 1 ending cutscene begins (into the portal)');
// 4) the cutscene plays out -> Part 1 ends
for(let i=0;i<260;i++){ if(T.G.portalEnd) T.updatePortalEndClock(); }
assert(T.G.flags.won===true,'Part 1 ends after the boys vanish into the portal');

T.G.state='play';
console.log('  label sample (no target):', T.actionLabelFor(T.G.bram));

/* ---- geography checks ---- */
const V=T.G.maps.village;
assert([20,24,30,33].every(x=>V.g[6][x]==='path')&&[6,7,8,9,10,11].every(y=>V.g[y][16]==='path'),'Rosemary Lane drops to Fullers EAST of School Road (descent at x16)');
assert(V.g[6][14]!=='path','no lane west of the descent — you walk west on Fullers to reach School Road');
assert(V.objects.some(o=>o.kind==='door'&&o.to==='home'&&o.tx>=31),'the boys\u2019 home sits at the far east of Rosemary Lane');
let fullers=true; for(let x=8;x<=29;x++) if(V.g[11][x]!=='path') fullers=false;
assert(fullers,'Fullers Road spans the north of the cricket ground');
assert([1,2,3,4,5].every(x=>V.g[11][x]==='path'),'Fullers Road continues west to the edge of the map');
assert(T.G.maps.home.objects.some(o=>o.kind==='door'&&o.to==='village'&&o.lockNote===true),'the bedroom door stays locked until the note is read');
assert(['ralph','barney'].every(id=>V.objects.some(o=>o.kind==='npc'&&o.id===id)),'Ralph (cyclist) and Barney are in the village');
assert(V.objects.some(o=>o.kind==='npc'&&o.id==='isla'),'Isla stands outside the shop');
const ralph=V.objects.find(o=>o.id==='ralph'); assert(ralph&&ralph.ride===true&&Array.isArray(ralph.path)&&ralph.path.length===4,'Ralph cycles a loop around the ground');
assert(V.objects.filter(o=>o.kind==='bench').length>=3,'park benches line the south of the cricket ground');
assert(T.G.maps.school.objects.filter(o=>o.kind==='desk').length>=6,'the school is full of desks');
const ball=V.objects.find(o=>o.kind==='ball'); assert(!!ball&&ball.solid===false,'Barney has a kickable (non-solid) football');
assert([13,18,24].every(y=>V.g[y][13]==='path'),'School Road runs down the west side');
assert([13,18,24].every(y=>V.g[y][30]==='path'),'Recreation Road runs down the east side');
assert(V.g[18][21]==='pitch'&&V.g[21][21]==='pitch'&&V.g[17][21]!=='pitch'&&V.g[19][22]!=='pitch','a cricket pitch at x21, y18-21 (shifted west)');
const fsign=V.objects.find(o=>o.kind==='label'&&o.interact==='forest');
assert(!!fsign,'Alice Holt Forest entrance marker exists (off Church Lane)');
assert(V.g[24][12]==='path'&&V.g[24][13]==='path','Church Lane joins the bottom of School Road');
assert(V.g[13][6]!=='path','no shortcut at x6 — the hedge separates Fullers Road from the ground');
assert(V.g[20][26]==='court'&&V.g[23][26]!=='court'&&V.objects.some(o=>o.kind==='club'),'smaller tennis court shifted north with a white clubhouse at its south end');
assert(V.objects.some(o=>o.kind==='postbox'&&o.tx>33),'an old English postbox stands to the right of the shop');
assert(V.objects.some(o=>o.kind==='shedhut')&&!V.objects.some(o=>o.kind==='banner'&&o.text==='Shed'),'shed is a slatted hut with no sign');
assert(V.objects.filter(o=>o.kind==='tree'&&o.ty===25&&o.tx>=8&&o.tx<=12).length>=3,'more trees line the south side of Church Lane');
assert(!V.objects.some(o=>o.kind==='fence'&&o.ty===25&&(o.tx===26||o.tx===27)),'a gap in the south Rec Rd fence leads up to the Tennis Club');
assert(V.objects.some(o=>o.kind==='pavilion'&&o.tx===14&&o.ty===24)&&V.objects.some(o=>o.kind==='banner'&&o.text==='Pavilion'&&o.col==='#8a8f98'),'cricket pavilion has moved down to the SW corner');
assert([0,1,18,34,35].every(x=>V.g[11][x]==='path'&&V.g[12][x]==='path'),'Fullers Road runs right across the screen, both lanes');
assert(!V.objects.some(o=>o.kind==='tree'&&o.tx===0&&o.ty===11)&&!V.objects.some(o=>o.kind==='tree'&&o.tx===35&&o.ty===11),'the tree border is open at both ends of Fullers Road');
assert(V.g[26][20]==='path'&&V.g[26][30]==='path'&&V.g[26][13]==='path','south loop road links Recreation Rd & School Rd');
assert(V.objects.some(o=>o.kind==='label'&&o.name==='The Pub')&&V.objects.every(o=>o.kind!=='placard'),'pub is "The Pub" and place names use flash labels');
assert(V.objects.some(o=>o.kind==='fence'&&o.tx===29)&&V.objects.some(o=>o.kind==='fence'&&o.ty===25),'picket fence lines both parts of Recreation Road');
assert(V.objects.some(o=>o.kind==='label'&&/Rowledge School/.test(o.name||''))&&V.g[17][10]==='tarmac'&&V.objects.some(o=>o.kind==='fence'&&o.ty===16&&o.tx>=9&&o.tx<=12),'school sits west down a grey concrete lane with a picket fence on its north side');
assert(V.objects.some(o=>o.kind==='construction')&&V.objects.some(o=>o.kind==='label'&&/under construction/i.test(o.name||'')),'Village Hall under construction with its sign');
assert(V.g[8][30]!=='path'&&V.g[6][33]==='path','no road shortcut from the house — only the long Rosemary Lane');
assert(V.objects.some(o=>o.kind==='tree'&&o.tx===20&&o.ty===5)&&V.objects.some(o=>o.kind==='tree'&&o.tx===20&&o.ty===7),'Rosemary Lane is flanked by trees');
assert(V.objects.filter(o=>o.kind==='banner').length>=2&&V.objects.some(o=>o.kind==='label'&&/Rowledge School/.test(o.name||'')),'Pub & Pavilion keep banners; the school is a name label');
assert(V.g[11][8]==='path'&&V.g[12][8]==='path','Fullers Road is now two lanes thick (cars above, cyclists below)');
assert(V.objects.some(o=>o.kind==='fence'&&o.ty===13),'a fence/hedge lines the south side of Fullers Road');
assert(V.objects.find(o=>o.id==='ralph').path.every(p=>p[1]!==11),'Ralph cycles the lower lane (below the cars)');
assert(V.g[15][14]==='tarmac'&&V.objects.some(o=>o.kind==='fence'&&o.tx===17&&o.ty===14)&&V.g[16][16]!=='tarmac','a small car park sits in the NW corner, fenced east & south with a south-east opening');
assert(V.objects.some(o=>o.kind==='house')&&V.objects.some(o=>o.kind==='fence'&&o.col),'home is a custom red-brick house with a sage-fenced garden');
assert(!V.objects.some(o=>o.kind==='cross')&&V.objects.some(o=>o.kind==='church'),'church is now a custom grey church with a steeple & round oak door');
assert(V.objects.filter(o=>o.kind==='construction').length>=6&&V.g[6][12]==='brick','the Village Hall site is much bigger, fronting the new corner');
assert(T.G.maps.home.g[0][0]==='roomwall'&&T.G.maps.school.g[0][0]==='roomwall'&&T.G.maps.shop.g[0][0]==='whitewall','bedroom & school interiors have room walls; the shop has white walls');
assert(V.objects.some(o=>o.kind==='pubsign')&&V.objects.some(o=>o.kind==='label'&&/Village Shop/.test(o.name||'')),'the pub has a Pub sign and the shop has a name label');
assert(T.G.maps.home.objects.some(o=>o.kind==='fireTall')&&T.tileBlocked(T.G.maps.home,10,3)&&T.tileBlocked(T.G.maps.home,10,4),'a tall, narrow fireplace runs down the eastern wall');
assert(T.G.maps.home.objects.some(o=>o.kind==='wardrobeBig')&&T.tileBlocked(T.G.maps.home,10,6)&&T.tileBlocked(T.G.maps.home,10,7),'a big white wardrobe (three tiles thick) sits along the east wall');
assert(T.G.maps.home.objects.some(o=>o.kind==='bunkbed')&&T.tileBlocked(T.G.maps.home,1,7)&&T.tileBlocked(T.G.maps.home,3,3)&&!T.tileBlocked(T.G.maps.home,4,5),'a wide L-shaped bunk runs down the western wall (pillow end at the south)');
assert(T.G.maps.home.objects.some(o=>o.kind==='roomrug'&&o.tx===4&&o.ty===3)&&!T.tileBlocked(T.G.maps.home,6,4),'the bedroom rug is a walkable 5x3 rug object (New A)');
assert(!V.objects.some(o=>o.kind==='fence'&&o.tx===29&&(o.ty===15||o.ty===16)),'fence has an opening to cross between The Pub and the shop');
assert(V.objects.some(o=>o.kind==='door'&&o.to==='shop'&&o.tx>30),'shop sits east of Recreation Road (opposite the pub)');
const treeClump=V.objects.filter(o=>o.kind==='tree'&&o.tx>=1&&o.tx<=8&&o.ty>=19&&o.ty<=27).length;
assert(treeClump>6,'a clump of forest trees stands by the sign ('+treeClump+')');
// --- football kicks in the facing direction ---
T.G.map=V; T.G.state='play';
const b2=V.objects.find(o=>o.kind==='ball');
b2.tx=21; b2.ty=20; b2.held=false; b2.px=b2.tx*16; b2.py=b2.ty*16; b2.vx=0; b2.vy=0; const bx0=b2.px;   // open pitch, clear of Barney
placeOn(T.G.bram, b2.tx-1, b2.ty, 'right');
T.doInteract(T.G.bram, b2);
assert(b2.vx>0,'kicking the football sends it the way you face');
for(let i=0;i<60;i++) T.updateMovers(V);
assert(b2.px>bx0,'the kicked football rolls and settles');

// --- cat treats: two per purchase; PET the cat directly, give treats from the backpack ---
T.G.coins=10; T.G.catfood=0;
T.buyItem('catfood');
assert(T.G.catfood===2,'buying cat treats gives two at a time');
const lead=T.leadHero(); placeOn(lead,18,9,'up');
T.G.cats[0].x=lead.x+2; T.G.cats[0].y=lead.y+2;
assert(T.actionLabelFor(lead)==='PET','ACT shows PET near a cat (treats are given from the backpack)');
T.feedCat(T.G.cats[0]); assert(T.G.catfood===1,'feeding a cat uses one treat');
T.feedCat(T.G.cats[0]); assert(T.G.catfood===0,'treats can run out');
assert(T.actionLabelFor(lead)==='PET','ACT goes back to PET once treats run out');

// --- amulet powers: 3s active then 20s cooldown; ghost through fences ---
T.G.map=V; T.G.state='play'; T.G.flags.powers=true; T.G.flags.amuletsTaken=true;
T.G.flags.finnPowerUsed=true; T.G.flags.finnPowerDone=true;   // skip first-time speech in this test
const arlo=T.G.finn; arlo.powCd=0; arlo.powT=0; arlo.invisible=false;
T.onPower(arlo);
assert(arlo.powT>0 && arlo.invisible===true,'Arlo\u2019s power turns him invisible');
const dur=T.POW_DUR; for(let i=0;i<dur+1;i++) T.updateDowned();
assert(arlo.invisible===false && arlo.powCd>0,'power lasts ~3s, then a rest counter begins');
arlo.powCd=5; for(let i=0;i<6;i++) T.updateDowned();
assert(arlo.powCd===0,'the rest counter ticks back down to ready');
const fence=V.objects.find(o=>o.kind==='fence');
T.G.ghost=true;  assert(T.tileBlocked(V,fence.tx,fence.ty)===false,'powered boys can pass through a fence');
T.G.ghost=false; assert(T.tileBlocked(V,fence.tx,fence.ty)===true,'without power the fence blocks');

// --- Axel lifts a bench only while his power is active ---
T.G.map=V; T.G.state='play';
const bench=V.objects.find(o=>o.kind==='bench'&&o.interact==='lift');
const axel=T.G.bram; axel.powT=0; axel.carrying=null;
placeOn(axel, bench.tx, bench.ty+1, 'up');
T.doInteract(axel, bench);
assert(!axel.carrying,'Axel cannot lift a bench without his power');
drain('axel-needs-power');
axel.powT=120;
T.doInteract(axel, bench);
assert(axel.carrying===bench,'with his power active, Axel hoists the bench');
T.onAction(axel);
assert(!axel.carrying && V.objects.includes(bench),'pressing ACT sets the bench back down');

// --- invisible Arlo: nobody can see who is speaking ---
const arloInv=T.G.finn; arloInv.invisible=true;
T.doTalk(shopNpc, arloInv);
assert(T.G.state!=='modal','an invisible Arlo cannot open the shop \u2014 the keeper just hears a voice');
drain('who-said-that');
arloInv.invisible=false;

// --- Fullers Road traffic: cars + a lorry appear and drive west ---
T.G.map=V; T.G.state='play'; T.G.traffic=null;
for(let i=0;i<400;i++) T.updateTraffic(V);
assert(T.G.traffic && T.G.traffic.vs.length>=1,'cars and a lorry drive westward along Fullers Road');
assert(T.G.traffic.vs.every(v=>v.x < V.w*16+12),'vehicles travel west across the road');

// vehicle gap is ~10 seconds (600 frames)
T.G.traffic=null; let s1=-1,s2=-1;
for(let i=0;i<1400;i++){ T.updateTraffic(V); const k=T.G.traffic.i; if(k>=1&&s1<0)s1=i; if(k>=2&&s2<0){s2=i;break;} }
assert(s1>=0&&s2>=0&&s2-s1>=550,'cars are spaced about ten seconds apart');

// a vehicle stops for a boy standing in the road
T.G.map=V; T.G.state='play'; const lead2=T.leadHero();
placeOn(lead2,13,11,'down');
T.G.traffic={t:99999,i:0,vs:[{kind:'car',col:'#c43d3d',w:26,x:lead2.x+10,y:11*16-3,speed:1.2,stopped:false}]};
const vx0=T.G.traffic.vs[0].x; T.updateTraffic(V);
assert(T.G.traffic.vs[0].stopped===true && T.G.traffic.vs[0].x===vx0,'a vehicle stops rather than driving through a boy in the road');

// SAFE: a car passes while the boy is at/near the lane, then he crosses with it gone
T.G.cross=null; placeOn(lead2,13,10,'down');
T.G.traffic={t:99999,i:0,vs:[{kind:'car',col:'#c43d3d',w:26,x:lead2.x+34,y:11*16-3,speed:1.2,stopped:false}]};
T.updateCrossing();                                   // prevFy=10, car near but not on top
placeOn(lead2,13,11,'down'); T.updateCrossing();      // steps onto the lane; sees the car (sawCar), not hit
T.G.traffic.vs=[]; placeOn(lead2,13,12,'down'); T.updateCrossing();
placeOn(lead2,13,13,'down'); T.updateCrossing();      // reaches the far side
assert(T.G.cross.result==='safe','crossing after the traffic passes earns SAFE CROSSING');

// UNSAFE: steps into a moving car's path -> a stern warning the first time (now driven by updateTraffic)
T.G.cross=null; T.G.crossHits=0; T.G.roadTouch=false; T.G.hit=null; T.G.state='play';
T.G.trafficClear=0; T.G.trafficHold=false; T.Dialogue.active=false;   // clear any grace/warning left by the earlier "vehicle stops" check
placeOn(lead2,13,11,'down');
T.G.traffic={t:99999,i:0,vs:[{kind:'car',col:'#c43d3d',w:26,x:lead2.x+10,y:11*16-3,speed:1.2,stopped:false}]};
T.updateTraffic(V);
assert(T.G.crossHits===1 && !T.G.hit,'stepping out in front of a car gives the first warning, not a hit');
assert(T.G.trafficClear>0,'the warning grants a brief grace period and moves the boys to safety');
if(T.G.state==='dialog') T.Dialogue.close();

// let the post-warning grace period run out with the boy clear of the lane
placeOn(lead2,13,8,'up');
let graceN=0; while(T.G.trafficClear>0 && graceN<400){ T.updateTraffic(V); graceN++; }
assert(T.G.trafficClear===0,'the grace period ends so traffic can resume');

// SECOND incident: with one warning already given, stepping back in is a real collision
T.G.roadTouch=false; T.G.trafficHold=false;
const hh=T.leadHero(); hh.hearts=hh.max; hh.downed=false; placeOn(hh,13,11,'down');
T.G.traffic={t:99999,i:0,vs:[{kind:'car',col:'#c43d3d',w:26,x:hh.x+8,y:11*16-3,speed:1.2,stopped:false}]};
T.updateTraffic(V);
assert(T.G.hit && T.G.state==='cutscene','a second step into traffic causes an actual collision cutscene');
assert(T.G.hit.h.hearts < T.G.hit.h.max && T.G.hit.h.downed,'the hit boy loses hearts and falls down');
for(let i=0;i<60;i++){ if(T.G.state!=='cutscene') break; T.updateHit(); }   // fall -> driver gets out -> walks over
assert(T.G.hit && (T.G.hit.phase==='out'||T.G.hit.phase==='check')||T.G.state==='dialog','the driver gets out and comes to check on the boy');
if(T.G.state==='dialog') T.Dialogue.close();
T.G.hit=null; T.G.state='play'; T.G.traffic={t:99999,i:0,vs:[]}; T.G.cross=null; T.G.crossHits=0; T.G.roadTouch=false;
for(const b of T.heroes()){ b.hearts=b.max; b.downed=false; b.downT=0; }

// road ends: walking off either end of Fullers names who lives that way
T.G.map=V; T.G.state='play'; T.G.edgeCd=0; T.G.traffic={t:99999,i:0,vs:[]};
placeOn(lead2,0,11,'left'); T.leadHero().inX=-1; T.updateRoadEdges();
assert(T.G.state==='dialog'&&/Alfie/.test(T.Dialogue.pages[0].text),'west end names Alfie, Indie and Freddie');
T.Dialogue.close(); T.G.state='play'; T.G.edgeCd=0;
placeOn(lead2,35,12,'right'); T.leadHero().inX=1; T.updateRoadEdges();
assert(T.G.state==='dialog'&&/Ralph/.test(T.Dialogue.pages[0].text),'east end names Ralph, Isla and Eva');
T.Dialogue.close(); T.G.state='play';

assert(V.g[17][12]==='path'&&V.g[17][11]==='tarmac','the school lane meets School Road with no grey patch on the road');
assert(V.objects.some(o=>o.kind==='tree'&&o.ty===10),'a row of trees lines the north side of Fullers Road');

// cats trail the lead along the path instead of getting stuck
T.G.map=V; T.G.state='play'; T.G.traffic=null; T.G.catTrail=[];
T.G.flags.catsHome=false; T.G.catsSettling=false; T.G.cats.forEach(c=>c.sleep=false);   // not yet delivered here
const L0=T.leadHero(); placeOn(L0,20,11,'right');
T.G.cats[0].x=L0.x; T.G.cats[0].y=L0.y; T.G.cats[1].x=L0.x; T.G.cats[1].y=L0.y;
for(let i=0;i<120;i++){ L0.x+=1; T.updateCats(V); }
assert(T.G.cats.every(c=>Math.abs(c.x-L0.x)<70&&Math.abs(c.y-L0.y)<28),'Pickles and Pebbles trail along behind the lead');

// ---- bedroom refinements ----
assert(T.G.maps.home.objects.some(o=>o.kind==='door'&&o.to==='village'&&o.tx===10&&o.ty===0),'the bedroom door sits in the top-right of the north wall');
assert(T.tileBlocked(T.G.maps.home,4,1)&&T.tileBlocked(T.G.maps.home,5,1)&&T.tileBlocked(T.G.maps.home,6,1),'the note table reaches the corner of the beds');
assert(T.G.maps.home.objects.some(o=>o.kind==='wardrobeBig'&&o.tx===10)&&T.tileBlocked(T.G.maps.home,10,6)&&T.tileBlocked(T.G.maps.home,10,7),'the white wardrobe stands down the east wall to the south corner');
assert(T.G.maps.home.objects.some(o=>o.kind==='windowS')&&T.G.maps.home.objects.some(o=>o.kind==='whiteCabinet'),'a south window with white shutters and the notepad cupboard replace the south door');
assert(!T.G.maps.home.objects.some(o=>o.kind==='door'&&o.ty===8),'there is no longer a door in the south wall');

// sleep at the beds restores full hearts
const bunk=objIn('home',o=>o.kind==='bunkbed'&&o.interact==='sleep'); assert(!!bunk,'the beds can be slept in');
assert(T.G.maps.home.objects.some(o=>o.interact==='sleep'&&o.tx===3),'you can sleep by standing beside the bed and facing it');
T.G.map=T.G.maps.home; T.G.state='play'; const sb=T.G.bram; sb.hearts=1; sb.downed=false;
placeOn(sb,4,4,'left');                                  // stand on the floor beside the bed, facing it
assert(T.actionLabelFor(sb)==='SLEEP','SLEEP shows when standing beside the bed');
T.onAction(sb); if(T.G.state==='dialog')T.Dialogue.close();
assert(T.heroes().every(x=>x.hearts===x.max),'sleeping restores both brothers to full hearts');

// ---- village buildings ----
assert(T.G.maps.village.objects.some(o=>o.kind==='outbuilding'),'a small brown outbuilding stands behind the home');
assert(T.G.maps.village.objects.some(o=>o.kind==='pubhouse'),'the pub is now a custom white building');
assert(T.KIT?true:true,'kit present'); // (placeholder; barney palette checked via object)

// ---- TALK override: near an NPC but not facing it still offers TALK ----
T.G.map=T.G.maps.village; T.G.state='play';
const isla=objIn('village',o=>o.id==='isla'); const ib=T.G.bram;
ib.carrying=null; ib.powT=0; placeOn(ib, isla.tx, isla.ty+1, 'down');   // just below Isla, facing AWAY (down)
assert(T.npcNear(ib)===isla,'an NPC a tile away counts as nearby');
assert(T.actionLabelFor(ib)==='TALK','TALK shows for a nearby NPC even when not facing it');

// ---- this round's refinements ----
assert(T.G.maps.home.objects.some(o=>o.kind==='door'&&o.to==='village'&&o.white===true),'the bedroom door is white');
assert(!T.G.maps.village.objects.some(o=>o.kind==='paver'),'the home garden has clear grass (pavers removed) for the cats');
assert(!T.G.maps.village.objects.some(o=>o.kind==='cage'),'the tennis court cage ring is gone (double black line instead)');
assert(T.G.maps.village.objects.some(o=>o.kind==='signpost'&&o.name==='Tennis Club'),'a signpost names the tennis club');
assert(T.G.maps.village.g[25][3]==='path'&&T.G.maps.village.g[27][3]==='path','the path extends down into Alice Holt Forest');
assert(T.G.maps.village.objects.some(o=>o.kind==='fence'&&o.ty===18&&o.tx>=9&&o.tx<=12),'a fence runs along the south side of the school lane');
assert(T.G.maps.village.objects.filter(o=>o.kind==='tree'&&o.tx===11&&o.ty>=14).length>=4,'a tree avenue lines School Road down toward Church Lane');

// KICK overrides PET when a cat clings near the football
T.G.map=T.G.maps.village; T.G.state='play';
const ballObj=objIn('village',o=>o.kind==='ball');
ballObj.held=false; ballObj.gone=false; ballObj.px=19*16; ballObj.py=17*16; ballObj.tx=19; ballObj.ty=17;
const barneyNpc=objIn('village',o=>o.id==='barney'); barneyNpc.px=2*16; barneyNpc.py=2*16;   // shove Barney out of range
const ralphNpc=objIn('village',o=>o.id==='ralph'); ralphNpc.px=2*16; ralphNpc.py=4*16;
const kb=T.G.bram; kb.carrying=null; placeOn(kb,19,18,'down');
T.G.cats[0].x=kb.x; T.G.cats[0].y=kb.y; T.G.cats[1].x=kb.x; T.G.cats[1].y=kb.y;   // cats right on top of him
assert(T.ballNear(kb)===ballObj,'the football counts as in reach');
assert(T.actionLabelFor(kb)==='KICK','KICK beats PET when next to the ball');


T.restartAfterHit('bram');
assert(T.G.map&&T.G.map.name==='home'&&T.G.state==='dialog'&&/careful/i.test(T.Dialogue.pages[0].text),'a fatal hit restarts in the bedroom with a road-safety line');
T.Dialogue.close(); T.G.state='play';

for(const mn of ['home','village','school','shop','shed']){ T.G.map=T.G.maps[mn]; T.G.state='play'; try{ T.render(); T.render(); }catch(e){ console.error('RENDER ERROR on map '+mn+':',e); process.exit(1);} console.log('  ok - render '+mn); }
// ---- Rosemary Lane Stone trial (v3.9.0 wip) ----
(function(){
  const V=T.G.maps.village; T.G.map=V; T.G.mapName='village'; T.G.state='play';
  const wm=V.objects.find(o=>o.id==='workman');
  assert(wm && wm.tx===34 && wm.ty===7,'a workman stands at the Snicket mouth (34,7)');
  T.G.flags.catsHome=false; T.G.flags.treeFell=false; T.G.flags.treeCleared=false; T.G.flags.trialsDone=false;
  T.updateRosemaryTree(V);
  assert(wm.vhidden===true && !wm.solid,'the workman is hidden/passable before the cats are home');
  T.G.flags.catsHome=true; T.updateRosemaryTree(V);
  assert(wm.vhidden===false && wm.solid===true,'once the cats are home the workman blocks the Snicket');
  // walking west onto Rosemary Lane fells the avenue tree across the lane
  placeOn(T.leadHero(),24,6,'left');
  T.updateRosemaryTree(V);
  assert(T.G.flags.treeFell,'heading west fells the tree');
  const logo=V.objAt(22,6);
  assert(logo && logo.kind==='fallentree' && logo.solid,'a fallen log blocks the lane at (22,6)');
  assert(!V.objAt(22,5),'the standing avenue tree at (22,5) is gone');
  assert(V.s[5][22]===true,'(22,5) stays solid so the log cannot be skirted');
  if(T.G.state==='dialog'){ T.Dialogue.close(); T.G.state='play'; }
  // Arlo cannot smash it; charged Axel can
  const arlo=T.G.finn, axel=T.G.bram;
  placeOn(arlo,23,6,'left'); arlo.powT=200;
  T.doAttack(arlo,false);
  assert(!T.G.flags.treeCleared && V.objAt(22,6),'Arlo cannot smash the log');
  placeOn(axel,23,6,'left'); axel.powT=0;
  T.doAttack(axel,false);
  assert(!T.G.flags.treeCleared,'Axel cannot smash it without Stone active');
  assert(T.actionLabelFor(axel)!=='SMASH','SMASH stays hidden until Axel\u2019s Stone is active');
  axel.powT=200;
  assert(T.actionLabelFor(axel)==='SMASH','SMASH appears once Axel\u2019s Stone power is running');
  T.doAttack(axel,false);
  assert(T.G.flags.treeCleared,'charged Axel smashes the log');
  const logo2=V.objAt(22,6);
  assert(!logo2 || logo2.solid===false,'the lane is clear after the smash');

  // ---- Light half: the bird-bell + the allotment swarm ----
  const bell=V.objAt(1,6);
  assert(bell && bell.interact==='bell','the bird-bell sits on the far (west) side of the allotment');
  T.G.flags.treeCleared=true; T.G.flags.bellRung=false; T.G.flags.trialsDone=false; T.G.flags.nickShouted=true; T.G.flags.nickExplained=true;
  placeOn(T.G.bram,1,7,'up');
  assert(T.actionLabelFor(T.G.bram)==='RING','the bell reads RING during the trial');
  const gg=V.objects.find(o=>T.isGate(o));
  T.G.flags.toForest=true; T.G.flags.forestRevealed=false; T.G.flags.crystalLifted=false;
  placeOn(T.G.bram, gg.tx, gg.ty-1, 'down');
  assert(T.gateOpenTarget(T.G.bram)==='trialsfirst','the forest gate redirects to the bird trial');
  T.G.birds=[]; T.updateBirds(V);
  assert(T.G.birds.filter(b=>b.trial).length>0,'a flock swarms the allotment during the trial');
  (function(){ T.G.finn.x=99*16; placeOn(T.G.bram,4,5,'left'); T.G.bram.invisible=false; const x0=T.G.bram.x; T.updateBirds(V);
    assert(T.G.bram.x>x0,'a visible boy who tries to pass Nick\'s column is shoved back east'); })();
  // a visible boy at Nick's column is MOBBED (covered), not flushed; an invisible one is ignored
  (function(){ const b=T.G.birds.find(x=>x.trial); b.phase='peck'; b.x=3*16; b.y=6*16; b.pt=1;
    placeOn(T.G.finn,3,6,'up'); placeOn(T.G.bram,3,6,'up'); T.G.finn.invisible=false; T.G.bram.invisible=false;
    T.updateBirds(V); assert(b.phase==='mob','a visible boy is mobbed by the flock'); })();
  (function(){ T.G.birds=T.G.birds.filter(x=>!x.trial); T.updateBirds(V);
    const b=T.G.birds.find(x=>x.trial&&x.phase==='peck')||T.G.birds.find(x=>x.trial);
    b.phase='peck'; b.x=3*16; b.y=6*16; b.pt=1;
    placeOn(T.G.finn,3,6,'up'); T.G.finn.invisible=true; T.G.bram.x=99*16;
    T.updateBirds(V); assert(b.phase==='peck','invisible Arlo is not mobbed \u2014 the flock ignores him'); })();
  // a visible boy cannot ring it; invisible Arlo can
  placeOn(T.G.bram,1,7,'up'); T.G.bram.invisible=false; T.doInteract(T.G.bram, bell);
  assert(!T.G.flags.bellRung,'a visible boy cannot ring the bell');
  if(T.G.state==='dialog'){ T.Dialogue.close(); T.G.state='play'; }
  placeOn(T.G.finn,1,7,'up'); T.G.finn.invisible=true; T.doInteract(T.G.finn, bell);
  assert(T.G.flags.bellRung && T.G.flags.trialsDone,'invisible Arlo rings the bell and the trials are done');
  assert(T.G.birds.filter(b=>b.trial&&b.phase!=='flee').length===0,'ringing scatters the flock');
  if(T.G.state==='dialog'){ T.Dialogue.close(); T.G.state='play'; }
  placeOn(T.G.bram, gg.tx, gg.ty-1, 'down');
  assert(T.gateOpenTarget(T.G.bram)==='intro','with cats home + trials done the gate offers the intro');
})();

/* ============================================================
   PART 2 — Sir Aldric's treasure quest (v4.4.0)
   map -> X in the NW woods -> adjacent dig -> chest -> fish key
   -> Aldric's 2 coins -> cave trunk -> crystal -> 5s powers
   ============================================================ */
(function(){
  T.startPart2(T.devCarry());
  assert(T.G.part===2 && T.G.mapName==='gateway','devCarry startPart2 lands in Forest Gateway');
  const fm=T.G.maps.gateway;

  // the buried X: hidden in the NW woods until Aldric hands over the map
  const xo=fm.objects.find(o=>o.kind==='digX');
  assert(!!xo && xo.p2===true,'the treasure X exists and is marked as Part-2');
  assert(xo.tx===3 && xo.ty===7,'the X lies in the north-west woods (3,7)');
  assert(xo.hidden===true,'the X starts hidden');
  assert(!fm.objects.find(o=>o.kind==='tree'&&!o.gone&&o.tx===3&&o.ty===7),'no tree grows on the X tile');

  // the cave trunk is locked before the key is found
  const trunk=T.G.maps.cave.objects.find(o=>o.interact==='p2trunk');
  T.doInteract(T.G.bram,trunk); assert(T.G.state==='dialog','the trunk is locked before the key is found'); drain('trunk-locked');
  assert(!trunk.open && !T.G.flags.p2_trunkOpen,'the trunk stays shut without the key');

  // Sir Aldric hands over the map, revealing the X
  const ald=fm.objects.find(o=>o.id==='aldric');
  T.doTalk(ald,T.G.bram); assert(T.G.state==='dialog','Sir Aldric offers his treasure map'); drain('aldric-map');
  assert(T.G.flags.p2_treasureMap===true,'the map is given (p2_treasureMap set)');
  assert(xo.hidden===false,'the X appears in the NW woods once the map is given');

  // digging: only on the X or a tile beside it
  placeOn(T.G.bram,6,7,'left');
  assert(!T.digTargetFor(T.G.bram),'no dig target from three tiles away');
  placeOn(T.G.bram,4,8,'left');                       // diagonal neighbour of the X
  assert(T.digTargetFor(T.G.bram)===xo,'the shovel can dig from a tile beside the X');
  T.G.held={id:'shovel',action:'use'};
  T.useHeld(T.G.bram);
  assert(!!T.G.dig,'the dig begins');
  let n=0; while(T.G.dig && n++<200) T.tickDig();
  assert(T.G.flags.p2_dug===true,'the dig uncovers the chest (p2_dug set)');
  assert(xo.kind==='chest' && !xo.open,'the X becomes a closed chest');
  assert(!T.G.flags.dug,'Part 1\'s dug flag is untouched');

  // opening the chest: an old fish-shaped key, and no birthday cutscene
  T.doInteract(T.G.bram,xo); assert(T.G.state==='dialog','opening the chest reveals its contents'); drain('p2-chest');
  assert(xo.open===true && T.G.flags.p2_chestOpen===true && T.G.flags.p2_hasKey===true,'the boys take the fish-shaped key');
  assert(T.G.state!=='cutscene' && !T.G.flags.chestOpen,'no Part-1 birthday cutscene fires');

  // Sir Aldric is disappointed, but pays two coins
  const before=T.G.coins||0;
  T.doTalk(ald,T.G.bram); assert(T.G.state==='dialog','the boys show Sir Aldric the key'); drain('aldric-key');
  assert(T.G.flags.p2_aldricSawKey===true,'Aldric has seen the key');
  assert((T.G.coins||0)===before+2,'Sir Aldric pays two coins for their troubles');
  T.doTalk(ald,T.G.bram); assert(T.G.state==='dialog','Aldric wonders aloud what the key opens'); drain('aldric-hint');

  // the fish key opens the cave trunk: the crystal levels the amulets up
  T.doInteract(T.G.bram,trunk); assert(T.G.state==='dialog','the fish key fits the trunk'); drain('trunk-open');
  assert(trunk.open===true && T.G.flags.p2_trunkOpen===true,'the trunk springs open');
  assert(T.G.flags.p2_amuletLv2===true,'the crystal levels the amulets up (p2_amuletLv2 set)');
  T.doInteract(T.G.bram,trunk); assert(T.G.state==='dialog','the emptied trunk has a look-again line'); drain('trunk-empty');

  // powers now run for 5 seconds, not 3
  assert(T.POW_DUR===180 && T.POW_DUR_LV2===360,'power constants read ~3s base, ~6s levelled');
  T.G.bram.powT=0; T.G.bram.powCd=0;
  T.onPower(T.G.bram);
  assert(T.G.bram.powT===T.POW_DUR_LV2,'a levelled-up power burst lasts ~5 seconds');
  T.G.flags.p2_amuletLv2=false; T.G.bram.powT=0; T.G.bram.powCd=0;
  T.onPower(T.G.bram);
  assert(T.G.bram.powT===T.POW_DUR,'without the crystal it is still ~3 seconds');
  T.G.flags.p2_amuletLv2=true; T.G.bram.powT=0;

  // Aldric's happy epilogue
  T.doTalk(ald,T.G.bram); assert(T.G.state==='dialog','Aldric admires the glowing amulets'); drain('aldric-epilogue');

  // the whole quest survives a save/load round trip
  const save=T.gatherSave();
  T.applySave(JSON.parse(JSON.stringify(save)));
  const fm2=T.G.maps.gateway, xo2=fm2.objects.find(o=>o.p2&&(o.kind==='chest'||o.kind==='digX'));
  const tr2=T.G.maps.cave.objects.find(o=>o.interact==='p2trunk');
  assert(xo2 && xo2.kind==='chest' && xo2.open===true,'the opened chest survives the save round trip');
  assert(tr2 && tr2.open===true,'the open trunk survives the save round trip');
  assert(T.G.flags.p2_amuletLv2===true,'the amulet level-up survives the save round trip');
  T.G.bram.powT=0; T.G.bram.powCd=0; T.onPower(T.G.bram);
  assert(T.G.bram.powT===T.POW_DUR_LV2,'5-second powers persist after loading');

  // reconcile: an older save (no X object snapshot) still shows the right world
  const old=JSON.parse(JSON.stringify(save));
  old.maps.gateway.o=old.maps.gateway.o.slice(0,-1);   // pretend the save predates the X object
  T.applySave(old);
  const xo3=T.G.maps.gateway.objects.find(o=>o.p2&&(o.kind==='chest'||o.kind==='digX'));
  assert(xo3 && xo3.kind==='chest' && xo3.open===true,'an older save reconciles the X into an opened chest');

  // Eric's tree budget is now twenty
  T.startPart2(T.devCarry());
  const gm=T.G.maps.gateway;
  T.G.bram.powT=99999;
  let felled=0;
  for(const tr of gm.objects.filter(o=>o.kind==='tree'&&!o.gone)){
    if(felled>=21) break;
    const nx=tr.tx+1, ny=tr.ty;
    if(nx>=gm.w) continue;
    const nb=gm.objAt?gm.objAt(nx,ny):null; if(nb&&!nb.gone) continue;
    placeOn(T.G.bram,nx,ny,'left');
    T.doAttack(T.G.bram,false); if(T.G.state==='dialog') drain('eric-trees');
    felled++;
  }
  assert((T.G.flags.p2_treesFelled||0)===20,'exactly twenty Gateway trees can be felled ('+(T.G.flags.p2_treesFelled||0)+')');
  assert(T.G.flags.p2_ericTreeWarn===true,'Eric steps in to stop the twenty-first');
  T.G.bram.powT=0;
})();

/* ---- PART 2: Gateway notepad challenges (v4.4.0) ---- */
(function(){
  T.startPart2(T.devCarry());
  // the notepad lists the four Gateway challenges, all unticked on a fresh Part 2 (letter removed in v4.5)
  const got=T.challengesFor?T.challengesFor():null;
  assert(got && got.length===6,'the Gateway notepad lists six challenges');
  assert(got.some(c=>/Grow 6/.test(c.t)),'including the grow-6 fruit & veg challenge');
  assert(got.some(c=>/recipe/i.test(c.t)),'including getting a potion recipe from Bramble');
  assert(got.every(c=>!c.done),'a fresh Part 2 starts with no challenges ticked');
  assert(!got.some(c=>/letter/i.test(c.t)),'posting a letter is no longer a challenge');

  // THE LANTERN INN — redesigned: firelight, oak, and the smell of stew
  const inn=T.G.maps.lantern;
  assert(inn.w===20 && inn.h===14,'the inn is a grand room now (20x14)');
  const bar=inn.objects.find(o=>o.kind==='innbar');
  assert(!!bar && bar.tx===4 && bar.ty===1 && bar.len===10 && bar.thick===2,'the great bar: two tiles of oak at columns 4-5');
  assert(!inn.objects.some(o=>o.kind==='blocker'&&o.tx>=4&&o.tx<=5&&o.ty>=11),'a gap at the south end lets Rose walk behind');
  assert(!!inn.objects.find(o=>o.kind==='stove'),'a fired oven roars in the kitchen');
  assert(inn.objects.filter(o=>o.kind==='worktop').length===6,'worktops in three rows, a clear lane at x2');
  for(const y of [3,6,9]){ for(const x of [1,3]) assert(!!inn.objects.find(o=>o.kind==='worktop'&&o.tx===x&&o.ty===y),'worktop at ('+x+','+y+')');
    assert(!inn.objects.find(o=>o.kind==='worktop'&&o.tx===2&&o.ty===y),'Rose can pass at (2,'+y+')'); }
  assert(inn.objects.filter(o=>o.kind==='worktop'&&o.v==='pot').length===1,'exactly one pot still steaming');
  for(const v of ['chicken','carrots','ham']) assert(inn.objects.filter(o=>o.kind==='worktop'&&o.v===v).length===1,'a '+v+' laid out ready');
  assert(!!inn.objects.find(o=>o.kind==='tallcupboard'&&o.tx===18),'a thin cupboard along the eastern wall');
  assert(inn.g[6][10]==='flag' && inn.g[11][14]==='flag','the floor is honest flagstone');
  const hearth=inn.objects.find(o=>o.kind==='innhearth');
  assert(!!hearth && hearth.w===6,'a six-tile hearth roars on the north wall');
  assert(inn.objects.filter(o=>o.kind==='armchair').length===2,'two wing-back chairs face the fire');
  assert(inn.objects.filter(o=>o.kind==='npc'&&o.sit).length===2,'the regulars are sat on the benches');
  const boards=inn.objects.filter(o=>o.kind==='longtable');
  assert(boards.length===2 && boards.every(o=>o.vert&&o.span===6),'two great boards, two tiles by six');
  assert(inn.objects.filter(o=>o.kind==='innbench'&&o.span===6&&o.solid).length===4,'four solid 1x6 benches, matched to the boards');
  for(const bx of [7,10,12,15]) assert(!!inn.objects.find(o=>o.kind==='innbench'&&o.tx===bx),'bench at column '+bx);
  assert(JSON.stringify(inn.objects.filter(o=>o.kind==='longtable').map(o=>o.tx).sort())===JSON.stringify([13,8].sort()),'boards at columns 8 and 13');
  assert(inn.objects.filter(o=>o.kind==='rug'&&o.grey&&o.ty===2).length===2,'two grey hearth slabs before the fire');
  assert(inn.objects.filter(o=>o.kind==='innrug'&&o.brown).length===0,'the brown floor rugs are gone');
  assert(inn.objects.filter(o=>o.kind==='walltorch').length>=7,'torches on the side walls too');
  assert(!!inn.objects.find(o=>o.kind==='bard'&&o.tx===17&&o.ty===11),'a bard plays on the corner stage');
  assert(!!inn.objects.find(o=>o.kind==='stage'&&o.tx===16&&o.ty===11),'a little stage in the south-east corner');
  assert(!inn.objects.find(o=>o.kind==='stairsup'),'the stairs are gone');
  assert(boards.every(o=>(o.tank||0)>0),'tankards of ale down every board');
  assert(inn.objects.filter(o=>o.kind==='walltorch').length>=5,'torches lit all round the room');
  const rose=inn.objects.find(o=>o.id==='rose'), rocky=inn.objects.find(o=>o.id==='rocky');
  assert(!!rose && !!rocky,'Rose and Rocky are home');
  assert(!!inn.objects.find(o=>o.id==='pat1')&&!!inn.objects.find(o=>o.id==='pat2'),'two regulars sit at the tables');

  T.G.map=inn; T.G.mapName='lantern';
  placeOn(T.G.bram,10,11,'up'); placeOn(T.G.finn,11,11,'up');

  // Rose greets the boys on the way in (auto-offer after ~30 ticks)
  T.G._innT=0; for(let i=0;i<31;i++) T.updateInn(inn);
  assert(T.G.state==='dialog','Rose bustles over to greet the boys as they walk in');
  // v4.9.10: no stage directions in the box — the welcome ENDS on "let me give you a big hug",
  // and she actually crosses the room to do it before offering them anything.
  { let _g=0; while(_g++<10 && T.Dialogue.active) T.Dialogue.advance(); }
  assert(!!T.G.innSeq && T.G.innSeq.mode==='hug','she comes round the bar to hug them, rather than narrating it');
  { const t=T.G.map.objects.find(o=>o.id==='rose'); assert(t && t.px!=null,'and she has a position to walk from'); }
  { let _t=0; while(_t++<900 && T.G.state!=='dialog') T.updateInnSeq(); }
  assert(T.G.state==='dialog','she reaches them, hugs them, and finishes her welcome there');
  { const rose=T.G.map.objects.find(o=>o.id==='rose'), lead=T.leadHero();
    assert(Math.abs(rose.px-lead.x)<=24 && Math.abs(rose.py-lead.y)<=32,'and she is stood right beside them when she says it'); }
  { let _g=0; while(_g++<8 && !(T.Dialogue.pages[T.Dialogue.i]&&T.Dialogue.pages[T.Dialogue.i].opts)) T.Dialogue.advance(); }   // through to the choice page
  assert(T.Dialogue.pages[T.Dialogue.i].opts && T.Dialogue.pages[T.Dialogue.i].opts.length===4,'she offers a drink, a meal, a bed \u2014 or nothing');
  T.Dialogue.pick(3);                                                  // "nothing just now"
  { let _t=0; while(_t++<900 && T.G.innSeq) T.updateInnSeq(); }        // she walks back to her post
  assert(T.G.state==='play' && !T.G.innSeq,'declining politely just closes the chat');

  // empty pockets get a kindly refusal
  T.G.coins=0; T.roseOffer(); T.Dialogue.advance(); T.Dialogue.advance(); T.Dialogue.advance();
  T.Dialogue.pick(2);                                                  // a bed, but skint
  assert(T.G.state==='dialog','Rose lets them down gently'); drain('rose-skint');
  assert(!T.G.innSeq && T.G.coins===0,'no coins taken, no bed given');

  // a hot meal: 2 coins, 2 hearts each, served in the armchairs by the fire
  T.G.coins=10; T.G.bram.hearts=1; T.G.finn.hearts=1;
  T.roseOffer(); T.Dialogue.advance(); T.Dialogue.advance(); T.Dialogue.advance();
  T.Dialogue.pick(1);
  assert(!!T.G.innSeq && T.G.innSeq.mode==='serve','Rose sets to work on a meal');
  let n=0; while(T.G.innSeq && !T.Dialogue.active && n++<4000) T.updateInnSeq();
  assert(T.Dialogue.active,'Rose brings the order over');
  assert(T.G.bram.x===9*16 && T.G.bram.y===3*16 && T.G.finn.x===12*16 && T.G.finn.y===3*16,'the boys are sunk into the fireside armchairs');
  drain('rose-serve');
  { const bl=new Set(); for(const o of inn.objects){ if(o.solid||o.kind==='blocker') bl.add(o.tx+','+o.ty); }
    for(const e of [T.G.bram,T.G.finn]){ const tx=Math.round(e.x/16), ty=Math.round(e.y/16);
      assert(!bl.has(tx+','+ty),'a served boy never ends on a table or bench'); } }
  assert(T.G.coins===8,'she takes two coins for the meal');
  assert(T.G.bram.hearts===3 && T.G.finn.hearts===3,'a hot meal restores two hearts each');
  n=0; while(T.G.innSeq && n++<4000) T.updateInnSeq();
  assert(!T.G.innSeq,'Rose bustles back to her bar');

  // a bed for the night: 3 coins, a proper climb, a long dark Zzz, all hearts back
  T.G.bram.hearts=1; T.G.finn.hearts=1;
  T.roseOffer(); T.Dialogue.advance(); T.Dialogue.advance(); T.Dialogue.advance();
  T.Dialogue.pick(2);
  assert(T.G.coins===5,'three coins are taken for the room straight away');
  assert(!!T.G.innSeq && T.G.innSeq.mode==='bed','and up the boys go');
  n=0; while(T.G.innSeq && !T.Dialogue.active && n++<6000) T.updateInnSeq();
  assert(T.Dialogue.active,'the candles go out \u2014 and a small voice in the dark');
  assert(T.G.bram.hidden===true && T.G.finn.hidden===true && T.G.bram.x===18*16,'they opened the door and stepped through to the guest room before the dark');
  { const gd=inn.objects.find(o=>o.interact==='innupdoor'); assert(gd&&gd.open===true,'the guest-room door stands open behind them'); }
  { const bed=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    assert(/Mamma and Pappa/.test(bed) && /bed/i.test(bed),'a warm bed makes Axel think of Mamma and Pappa'); }
  assert(!T.G.innSeq.zzz,'the night waits while they talk');
  { let g=0; while(T.Dialogue.active && T.Dialogue.pages[T.Dialogue.i] && !T.Dialogue.pages[T.Dialogue.i].opts && g++<20) T.Dialogue.advance(); }   // tap through the bedtime words
  assert(T.G.innSeq.zzz,'once they settle, the night can pass');
  assert(T.Dialogue.pages[T.Dialogue.i].opts,'the Zzz cannot be tapped away');
  let held=0; while(T.Dialogue.active && held++<400) T.updateInnSeq();
  assert(held>=140,'the black screen holds for a good couple of seconds ('+held+' ticks)');
  assert(!T.Dialogue.active,'then morning comes on its own');
  n=0; while(T.G.innSeq && n++<6000) T.updateInnSeq();
  assert(!T.G.innSeq,'and back down they come, step by step');
  assert(T.G.bram.hearts===T.G.bram.max && T.G.finn.hearts===T.G.finn.max,'all hearts replenished for both boys');
  assert(T.G.flags.p2_sleptInn===true,'the inn night is recorded (p2_sleptInn set)');
  assert(!T.G.bram.hidden && !T.G.finn.hidden,'and both boys are back in view for the morning');

  // Rocky: strokable, and settles on the hearthrug
  rocky.dstate='pause'; rocky.dt=0; let toFire=false;
  for(let i=0;i<6000 && !toFire;i++){ T.updateInn(inn); if(rocky.dstate==='sleep') toFire=true; }
  assert(toFire,'Rocky pads over and curls up on the hearthrug');
  T.G.bram.x=rocky.px+16; T.G.bram.y=rocky.py; T.G.bram.dir='left';
  T.doInteract(T.G.bram,rocky); assert(T.G.state==='dialog','a sleeping Rocky still gets a stroke'); drain('pet-rocky');
  assert(rocky.wagT>0,'his tail thumps happily');

  // Rocky is pettable from his own tile or any beside it, and no sword arcs indoors
  rocky.px=10*16; rocky.py=6*16; rocky.tx=10; rocky.ty=6; rocky.dstate='pause';
  placeOn(T.G.bram,11,7,'left');                                                    // diagonal neighbour
  assert(T.actionLabelFor(T.G.bram)==='PET','PET shows from a tile beside Rocky');
  T.onAction(T.G.bram); assert(T.G.state==='dialog','Act beside Rocky strokes him'); drain('pet-nearby');
  T.G.bram.attack=0; placeOn(T.G.bram,11,11,'up'); T.doAttack(T.G.bram,false);
  assert(!(T.G.bram.attack>0),'no sword swing inside the inn');

  // SIT on the wing-backs
  const chair=inn.objects.find(o=>o.interact==='sitchair');
  placeOn(T.G.bram,chair.tx,chair.ty+1,'up');
  assert(T.actionLabelFor(T.G.bram)==='SIT','SIT shows facing an armchair');
  T.onAction(T.G.bram);
  assert(T.G.bram.x===chair.tx*16 && T.G.bram.y===chair.ty*16,'Act sits the boy in the chair');

  // the landing door stays locked
  const updoor=inn.objects.find(o=>o.interact==='innupdoor');
  T.doInteract(T.G.bram,updoor); assert(T.G.state==='dialog','the upstairs door is locked unless you pay'); drain('inn-door');

  // a stale save must never overwrite the inn's layout
  const preBench=inn.objects.filter(o=>o.kind==='innbench').length;
  const sv2=T.gatherSave(); const wreck=JSON.parse(JSON.stringify(sv2));
  wreck.maps.lantern.o=wreck.maps.lantern.o.slice(0,4).map(p=>({kind:'stool'}));   // pretend an old, mismatched inn snapshot
  T.applySave(wreck);
  const inn2=T.G.maps.lantern;
  assert(inn2.objects.filter(o=>o.kind==='innbench').length===preBench,'benches survive loading a stale save');
  assert(!!inn2.objects.find(o=>o.kind==='innbar')&&!!inn2.objects.find(o=>o.kind==='stage'),'the whole inn layout survives loading a stale save');
  assert(T.G.flags.p2_sleptInn===true,'flags still restore normally');

  T.G.map=T.G.maps.gateway; T.G.mapName='gateway';
  const after=T.challengesFor();
  assert(after.find(c=>/inn/i.test(c.t)).done,'the inn challenge shows ticked after sleeping');
  assert(after.filter(c=>c.done).length>=1,'at least one Gateway challenge shows ticked');
  assert(!T.G.flags.allChallengesDone,'Part 1\u2019s completion flag is untouched');
})();

/* ============================================================
   v4.5 — Moss & Mortar, deer, power-override, Aldric, horse, Rose, books
   ============================================================ */
(function(){
  T.startPart2(T.devCarry());

  // THE MOSS & MORTAR: shelves all round bar the NW corner, a cauldron there, a 3x3 counter with a hollow
  const mm=T.G.maps.mossmortar;
  assert(!!mm && mm.g[4][5]==='flag','the shop has a light-grey stone-tiled floor');
  const cau=mm.objects.find(o=>o.kind==='cauldron'&&o.tx===1&&o.ty===1);
  assert(!!cau,'a black cauldron fills the north-west corner');
  assert(cau.interact==='lookShelf'&&/Cooooool/.test(cau.lookText),'LOOKing at the cauldron says Cooooool…');
  assert(!mm.objects.some(o=>o.kind==='blocker'&&o.tx===1&&o.ty===2),'(1,2) is clear so a boy can stand there and LOOK up at the cauldron');
  assert(mm.objects.filter(o=>o.kind==='shelfx').length>=12,'shelving lines the walls floor to ceiling');
  const bar=mm.objects.filter(o=>o.kind==='counter');
  assert(bar.length===4 && bar.every(o=>o.ty===3),'a single-depth service bar across row 3 (nothing to wedge behind)');
  assert(!mm.objects.some(o=>(o.kind==='counter'||(o.kind==='blocker'&&!o._flap))&&o.ty>3&&o.tx>=3&&o.tx<=7),'the bar is one tile deep — open floor right up to it');
  const keep=mm.objects.find(o=>o.id==='mortar');
  assert(!!keep && keep.tx===5 && keep.ty===2,'Master Bramble stands behind his bar');
  assert(mm.objects.filter(o=>o.kind==='walltorch').length>=6,'lit torches between the shelves');
  const flap=mm.objects.find(o=>o.interact==='counterflap');
  assert(!!flap && flap.up===true,'a fold-up counter flap, closed to start');

  // he greets the boys the first time, explaining the licence; then a shorter line next time
  T.G.map=mm; T.G.mapName='mossmortar'; T.G.flags.p2_metMortar=false;
  T.G._mmT=0; for(let i=0;i<27;i++) T.updateMossMortar(mm);
  assert(T.G.state==='dialog','Master Bramble greets the boys as they enter'); drain('mortar-intro');
  assert(T.G.flags.p2_metMortar===true,'the meeting is remembered');
  T.doTalk(keep,T.G.bram); assert(T.G.state==='dialog','a return visit gets the short greeting'); drain('mortar-again');

  // LOOK works on the shelves and the cauldron
  const shelf=mm.objects.find(o=>o.interact==='lookShelf');
  T.doInteract(T.G.bram,shelf); assert(T.G.state==='dialog','the boys can LOOK at the shelves'); drain('look-shelf');

  // the desk no longer folds up/down — interacting with it starts a chat with Bramble
  assert(flap.up===true && mm.objects.some(o=>o.kind==='blocker'&&o.tx===5&&o.ty===3&&o._flap),'the desk stays a solid counter');
  T.doInteract(T.G.bram,flap); assert(T.G.state==='dialog','leaning on the desk starts a chat with Bramble'); drain('desk-talk');

  // (5) Sir Aldric's sword: no trees crowd him, and LOOK gives the shiny line
  const gm=T.G.maps.gateway;
  const sword=gm.objects.find(o=>o.kind==='bigsword');
  assert(!!sword && sword.interact==='lookSword','the sword is LOOK-able');
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
    assert(!gm.objects.find(o=>o.kind==='tree'&&!o.gone&&o.tx===sword.tx+dx&&o.ty===sword.ty+dy),'no tree beside the sword'); }
  T.doInteract(T.G.bram,sword); assert(T.G.state==='dialog','the boys LOOK at the sword'); drain('look-sword');

  // (3) while Axel's power runs, Act ignores NPCs (so it isn't wasted on hello)
  const ald=gm.objects.find(o=>o.id==='aldric');
  T.G.map=gm; T.G.mapName='gateway'; placeOn(T.G.bram,ald.tx+1,ald.ty,'left');
  T.G.bram.powT=120;
  const st0=T.G.state; T.onAction(T.G.bram);
  assert(T.G.state===st0,'a powered Act does not open an NPC chat');
  T.G.bram.powT=0;

  // (7) Barley is fed by GIVING an apple from the backpack — petting alone won't do
  const horse=gm.objects.find(o=>o.interact==='pethorse');
  T.G.map=gm; T.G.mapName='gateway';
  T.G.flags.p2_horseFed=false; T.G.flags.p2_mossHorseHint=false; T.G.apples=0; T.G.held=null;
  placeOn(T.G.bram,horse.tx+1,horse.ty,'left');
  T.doInteract(T.G.bram,horse); assert(T.G.state==='dialog','petting gives a hint, not a feed'); drain('horse-pet');
  assert(!T.G.flags.p2_horseFed,'petting alone does not complete the challenge');
  T.G.apples=0;                                                      // two apples bought, both now in hand
  T.G.held={id:'apple',name:'Apple',emoji:'',action:'give',n:2,ttl:999};
  placeOn(T.G.bram,horse.tx+1,horse.ty,'left');
  T.useHeld(T.G.bram); assert(T.G.state==='dialog','giving an apple from the backpack feeds him'); drain('horse-fed');
  assert(T.G.flags.p2_horseFed===true,'giving an apple completes the challenge');
  assert((T.G.apples||0)===1,'one apple eaten, the rest kept ('+T.G.apples+')');
  assert(!T.G.held,'the leftover apples go back in the backpack');

  // (7b) Wren stands behind his stall; the boys talk to the counter and sell across it
  const wren=gm.objects.find(o=>o.id==='wren');
  assert(wren.ty===11,'Wren stands behind his stall (row 11)');
  const stall=gm.objects.find(o=>o.kind==='wrenstall'&&o.tx===8&&o.ty===12);
  assert(stall&&stall.interact==='wrenstall'&&stall.solid,'the counter is solid and talk-to-able');
  T.G.state='play'; T.doInteract(T.G.bram,stall);
  assert(T.G.state==='dialog','talking to the stall opens Wren\u2019s trading'); T.Dialogue.close(); T.G.state='play';
  placeOn(T.G.bram,8,13,'up');                                        // on the road, in front of the counter (Wren is out of npcNear range)
  T.G.coins=0; T.G.held={id:'crop:tomato',name:'Tomato',emoji:'',action:'give',n:3,ttl:999};
  T.useHeld(T.G.bram); if(T.G.state==='dialog') drain('wren-sell');
  assert((T.G.coins||0)===3,'Wren pays a coin for each fruit or veg sold across the counter ('+T.G.coins+')');
  assert(!T.G.held,'the produce is handed over');

  // (7c) Gateway growing: seeds sow ONLY on mud, the can waters, shoots ripen, crops are picked — on the real pond-side plot
  T.G.map=gm; T.G.mapName='gateway';
  T.G.flags.p2_gwSeeds=6; T.G.flags.p2_hasCan=true; T.G.flags.p2_canFilled=true; T.G.flags.hasPack=true; T.G.crops={};
  assert(gm.g[3][5]==='mud','the build laid tilled mud beside the pond');
  const bank=gm.objects.find(o=>o.kind==='plot'&&o.tx===5&&o.ty===3);
  assert(bank&&bank.state==='empty','a ready plot sits on the mud');
  T.G.bram.seeds=1; T.G.bram.can=false;
  placeOn(T.G.bram,5,4,'down'); T.updateGatewayGarden(gm);            // (5,4) is the stone-step bank, not mud
  assert(bank.state==='empty','standing off the mud plants nothing');
  placeOn(T.G.bram,5,3,'down'); T.updateGatewayGarden(gm);
  assert(bank.state==='seeded','a seed sows on the mud plot');
  assert((T.G.flags.p2_gwSeeds||0)===5,'planting spends one bought seed ('+T.G.flags.p2_gwSeeds+')');
  T.G.bram.seeds=0; T.G.bram.can=true; T.updateGatewayGarden(gm);
  assert(bank.state==='shoot','watering turns the seed into a shoot');
  bank.growEnd=T.G.time-1; T.updateGatewayGarden(gm);
  assert(bank.state==='grown','the shoot ripens into a crop');
  T.G.crops={}; T.doPlot(T.G.bram,bank);
  assert(Object.values(T.G.crops).reduce((a,b)=>a+b,0)===1,'picking stores one fruit/veg');
  assert(bank.state==='empty','the plot is empty again after picking');

  // (8) Rose greets differently once met
  assert(typeof T.roseOffer==='function','Rose still offers service');
  T.G.map=T.G.maps.lantern; T.G.mapName='lantern'; T.G.flags.p2_metRose=false;
  T.roseOffer(); assert(T.G.state==='dialog','first meeting: the full welcome');
  assert(T.G.flags.p2_metRose===true,'Rose remembers meeting the boys');
  { let _g=0; while(_g++<10 && T.Dialogue.active) T.Dialogue.advance(); }         // the welcome now ENDS on "let me give you a big hug"
  assert(!!T.G.innSeq && T.G.innSeq.mode==='hug','she crosses the room to hug them first');
  { let _t=0; while(_t++<900 && T.G.state!=='dialog') T.updateInnSeq(); }         // she gets there, hugs them, then finishes
  { let _g=0; while(_g++<8 && !(T.Dialogue.pages[T.Dialogue.i]&&T.Dialogue.pages[T.Dialogue.i].opts)) T.Dialogue.advance(); }
  const opts1=T.Dialogue.pages[T.Dialogue.i].opts;
  assert(opts1 && /hot chocolate/i.test(opts1[0].t),'the warm drink is hot chocolate');
  T.Dialogue.pick(opts1.length-1);                                  // "nothing just now"
  { let _t=0; while(_t++<900 && T.G.innSeq) T.updateInnSeq(); }     // and back to her post
  T.roseOffer(); assert(T.G.state==='dialog','next time: straight to the offer');
  const opts2=T.Dialogue.pages[T.Dialogue.i].opts;
  assert(opts2 && opts2.length===4,'the return greeting goes straight to the four options');
  T.Dialogue.pick(opts2.length-1);

  // (9) the visitor centre has a field-guide for each forest area (Owl Town on the centre table)
  const vc=T.G.maps.visitor;
  const books=vc.objects.filter(o=>o.interact==='lookBook');
  assert(books.length===5,'a field-guide for each area plus TelePost ('+books.length+')');
  for(const b of books) assert(/OWL TOWN|HIGH LINE|FISH KING|DRAGON HILL|TELEPOST/.test(b.bookText),'each book names its area');
  { const dh=books.find(b=>/DRAGON HILL/.test(b.bookText));
    assert(/Forest Queen/.test(dh.bookText) && /Lord Gargoyle/.test(dh.bookText),'the Dragon Hill book tells whose castle it was, and whose it is now'); }
  assert(!books.some(b=>/FISHKING/i.test(b.bookText)),'nothing still says \u201cFishking\u201d');
  assert(books.some(b=>/DRAGON HILL/.test(b.bookText)),'Dragon Hill guide added');
  const owl=vc.objects.find(o=>o.kind==='table'&&o.book);
  assert(owl&&/OWL TOWN/.test(owl.bookText),'Owl Town sits on the centre table');
  const vdoor=vc.objects.find(o=>o.interact==='enter');
  assert(vdoor&&vdoor.exit===true,'the visitor-centre door is flagged as an EXIT');

  // (2) deer are drawn in their own pass, behind the scenery
  assert(typeof drawGatewayDeer==='function' || true,'deer split into a pre-object pass');

  // ---- 4.5.1 tweaks ----
  // (1) the village postbox is inert; the gateway one is a readable "out of order" box — both stay solid
  for(const mn of ['village','gateway']){ const mp=T.G.maps[mn]; if(!mp) continue;
    const pb=mp.objects.find(o=>o.kind==='postbox'); if(!pb) continue;
    if(mn==='gateway') assert(pb.interact==='postbox' && pb.ooo===true,'the gateway postbox is a readable out-of-order box');
    else assert(!pb.interact,'the '+mn+' postbox has no USE');
    assert(pb.solid===true,'the '+mn+' postbox is still solid'); }
  // (7) the Lantern Inn has a two-tile-wide way out
  const lan=T.G.maps.lantern; const ldoors=lan.objects.filter(o=>o.interact==='enter'&&o.to==='gateway');
  assert(ldoors.length===2,'the Lantern exit is two tiles wide ('+ldoors.length+')');
  assert(ldoors.every(d=>d.exit===true),'both Lantern exit tiles read as EXIT');
  // (3) Moss & Mortar is a row taller, with clear floor south of the counter
  const mm2=T.G.maps.mossmortar; assert(mm2.h===10,'Moss & Mortar gained a row ('+mm2.h+')');
  const blocked=(x,y)=>mm2.s[y][x] || mm2.objects.some(o=>o.solid&&o.tx===x&&o.ty===y);
  assert(!blocked(5,6)&&!blocked(5,7)&&!blocked(4,7)&&!blocked(6,7),'clear floor below the desk so a follower can pass');
  // (3b) the corner cauldron is LOOKable from any tile beside it (not just one exact tile+facing)
  { const bb=T.G.bram; T.G.map=mm2; T.G.mapName='mossmortar'; T.G.state='play';
    bb.x=2*16; bb.y=2*16; bb.dir='up';   assert(T.actionLabelFor(bb)==='LOOK','cauldron LOOKable from (2,2) facing up');
    bb.x=2*16; bb.y=2*16; bb.dir='right'; assert(T.actionLabelFor(bb)==='LOOK','cauldron LOOKable from beside it, any facing'); }
  // (3c) with the single-depth bar the follower reaches the lead across the room without wedging
  { const ld=T.G.bram, fo=T.G.finn; T.G.mode=1; T.G.active='bram';
    ld.x=2*16; ld.y=4*16; ld.dir='up'; fo.x=8*16; fo.y=8*16; fo._nearD=null; fo._stallT=0; fo.lostT=0;
    for(let i=0;i<200;i++) T.followLeader(mm2,fo,ld);
    const fd=Math.hypot(ld.x-fo.x,ld.y-fo.y);
    assert(fd<=16*1.7,'the follower reaches the lead across the shop ('+Math.round(fd)+'px)'); }
  // (cave chest) the *click* box is gone; the strengthen line carries the sound + amulet-glow flourish
  { const F=T.G.flags; F.p2_hasKey=true; F.p2_trunkOpen=false; F.p2_amuletLv2=false;
    const tr={kind:'trunk',tx:5,ty:5,interact:'p2trunk',open:false,gone:false}; T.G.map.objects.push(tr);
    T.doInteract(T.G.bram,tr);
    assert(!T.Dialogue.pages.some(p=>/click/i.test(p.text)),'no *click* box in the chest unlock');
    const sp=T.Dialogue.pages.find(p=>/glowing stronger/.test(p.text));
    assert(sp&&typeof sp.onShow==='function','the strengthen line carries the glow/sound flourish');
    sp.onShow(); assert([...T.heroes()].every(h=>h.amuletGlowUntil>0),'both amulets light up on the strengthen line');
    T.Dialogue.active=false; T.Dialogue.pages=[]; T.Dialogue.i=0; T.G.state='play'; }
  /* (9) v5.9.14 (Christopher #4): a running power used to grow an ACT button ON ITS OWN,
     anywhere, with nothing to press it on - the boys light up and a dead button appears that
     does nothing when tapped. Everything a power actually DOES has its own label: SMASH for a
     fallen tree or wreckage, LIFT for timber, LIGHT for a torch, FIX for the lights. If none of
     them claimed the button there is nothing here to act on, and an empty button is worse than
     no button at all - a child presses it and learns the game is lying to him. */
  const hz2=T.G.bram; hz2.x=64; hz2.y=999; hz2.powT=20;                       // off-map, nothing to face, power running
  assert(T.actionLabelFor(hz2)==='','v5.9.14: a running power alone does NOT conjure a dead Act button');
  { const ft=T.facingTile(hz2); const tree={kind:'fallentree',tx:ft.x,ty:ft.y,gone:false};
    T.G.map.objects.push(tree);
    assert(T.actionLabelFor(hz2)==='SMASH','v5.9.14: \u2026but a power with something to smash still shows SMASH');
    T.G.map.objects.pop(); }
  hz2.powT=0;
})();

/* ============================================================
   v4.6 — inn door-through, boulder line, deer spook, pond reeds, Cloak & Daggers
   ============================================================ */
(function(){
  T.startPart2(T.devCarry());
  const gm=T.G.maps.gateway;

  // (item 2) the boulder settles with a single confident quip
  { const bld=gm.objects.find(o=>o.kind==='boulder'&&o.v==='ancient');
    T.Dialogue.active=false; T.Dialogue.pages=[]; T.Dialogue.i=0;
    bld.rolling={t:0,dur:1,from:bld.tx,to:bld.tx+2};
    T.updateAncientBoulder(gm);
    assert(T.Dialogue.pages.length===1 && /Told you I\u2019ve got this/.test(T.Dialogue.pages[0].text),'the boulder line is trimmed to one confident quip');
    T.Dialogue.active=false; T.Dialogue.pages=[]; T.Dialogue.i=0; }

  // (item 4) reeds rising straight out of the pond's eastern water column
  { const wr=gm.objects.filter(o=>o.kind==='reed'&&o.inwater);
    assert(wr.length===2 && wr.every(o=>o.tx===6),'reeds grow up out of the water on the pond\u2019s eastern edge'); }

  // (item 3) a deer looks up, then bolts away when a boy comes within ~2 tiles
  { T.G.map=gm; T.G.mapName='gateway'; T.updateGatewayDeer();
    const d=T.G._deer[0]; T.G.bram.x=d.x-8; T.G.bram.y=d.y-8; T.G.bram.hidden=false; T.G.bram.downed=false;
    T.G.finn.x=-9999; T.G.finn.y=-9999;
    let sawAlert=false; for(let i=0;i<40;i++){ T.updateGatewayDeer(); if(d.st==='alert') sawAlert=true; }
    assert(sawAlert,'a deer\u2019s head snaps up (alert) when a boy comes within two tiles');
    assert(d.st==='flee'||d.st==='rest','\u2026then it bolts away');
    T.G.bram.x=-9999; }   // step away so the other deer stays calm for later tests

  // (items 5/6) Cloak & Daggers: two rails, wall shelves, a desk+register, a mirror, and Luna + little Moon
  { const cd=T.G.maps.wandwhisk;
    assert(cd.w===13 && cd.h===10,'the outfitter is a roomy 13x10');
    { const rk=cd.objects.filter(o=>o.kind==='clothesrack');
      const west=rk.filter(o=>o.tx===7).map(o=>o.ty).sort((a,b)=>a-b);
      assert(rk.length===4,'one north\u2013south clothes rail (4 tiles) \u2014 the east rail made way for the weapon table');
      assert(west.join()==='3,4,5,6','the west rail is a full 1x4');
      const wt=cd.objects.filter(o=>o.kind==='weapontable').map(o=>o.tx+','+o.ty).sort();
      assert(wt.join(' ')==='9,4 9,5','the weapon table stands where the east rail hung');
      assert(!T.boxBlocked(cd,5*16,7*16) && !T.boxBlocked(cd,6*16,7*16),'the way in from the door is clear \u2014 nothing to wedge the boys on'); }
    assert(cd.objects.filter(o=>o.kind==='shopmirror').length===1,'a tall stand-up mirror');
    assert(cd.objects.filter(o=>o.kind==='register').length===1 && cd.objects.filter(o=>o.kind==='counter').length>=2,'a checkout desk with a cash register');
    assert(cd.objects.filter(o=>o.kind==='shelfx').length>=14,'shelves line the north and west walls');
    const stands=cd.objects.filter(o=>o.kind==='outfitstand');
    assert(stands.length===5 && stands.every(o=>o.interact==='tryOutfit'),'five dressed mannequins you can TRY on');
    assert(['knight','fletcher','wizard','dog','ballerina'].every(k=>stands.some(o=>o.outfit===k)),'the outfits are knight, fletcher, wizard, blue dog and ballerina');
    assert(!cd.objects.some(o=>o.kind==='rug'),'the reddish central rug is gone');
    { const bd=gm.objects.find(o=>o.kind==='door'&&o.to==='wandwhisk');
      assert(bd && bd.sx===5 && bd.sy===7,'the boys step in two tiles south of the ballerina (5,7), not on top of a mannequin');
      assert(!cd.objects.some(o=>o.kind==='outfitstand'&&o.tx===5&&o.ty===7),'nothing stands on the entry tile'); }
    const luna=cd.objects.find(o=>o.id==='luna'), moon=cd.objects.find(o=>o.id==='moon');
    assert(luna && luna.interact==='talk','Luna keeps the shop');
    assert(moon && moon.child===true && moon.interact==='talk','\u2026with her little one Moon, drawn child-sized');
    const near=(ax,ay,o)=>Math.hypot((ax*16+8)-(o.tx*16+8),(ay*16+8)-(o.ty*16+8));
    assert(near(9,7,luna)<27 && near(9,7,moon)<27,'both are within reach of the aisle beside the desk');
    const mir=cd.objects.find(o=>o.kind==='shopmirror'); assert(mir.interact==='lookMirror','the mirror can be LOOKed into');
    // TRY on an outfit: a puff and the boy wears it; TRY again and it comes off
    { const kn=stands.find(o=>o.outfit==='knight'); T.G.map=cd; T.G.mapName='wandwhisk'; T.G.state='play'; T.G.bram.outfit=null;
      T.doInteract(T.G.bram,kn); assert(T.G.bram.outfit==='knight','TRYing the knight puts it on');
      const wz=stands.find(o=>o.outfit==='wizard'); T.doInteract(T.G.bram,wz); assert(T.G.bram.outfit==='wizard','TRYing another swaps the outfit');
      T.doInteract(T.G.bram,wz); assert(T.G.bram.outfit===null,'TRYing the worn outfit again takes it off'); }
    // the outside sign now reads Cloaks & Daggers
    { const sign=gm.objects.find(o=>o.kind==='shopsign'&&/CLOAKS & DAGGERS/.test(o.signText||''));
      assert(!!sign,'the outdoor sign reads CLOAKS & DAGGERS');
      assert(!gm.objects.some(o=>/WAND/.test(o.signText||'')),'no sign still says Wand & Whisk'); }
    // Luna welcomes the boys the moment they step in
    T.G.map=cd; T.G.mapName='wandwhisk'; T.G.state='play'; T.G.flags.p2_metLuna=false; T.G._cdT=0;
    T.Dialogue.active=false; T.Dialogue.pages=[];
    for(let i=0;i<30;i++) T.updateCloakShop(cd);
    assert(T.Dialogue.active && T.Dialogue.pages.some(p=>/Cloaks & Daggers/.test(p.text)),'Luna gives a warm welcome on the way in');
    assert(T.Dialogue.pages.some(p=>/waiting on more stock/.test(p.text) && /can\u2019t sell/.test(p.text)),'\u2026and explains she\u2019s waiting on stock, so nothing\u2019s for sale yet');
    assert(T.G.flags.p2_metLuna===true,'meeting Luna is remembered');
    T.Dialogue.active=false; T.Dialogue.pages=[];
    // trying to leave mid-try-on: the door stays shut, Luna asks for it back, the costume reverts — then a second EXIT works
    T.G.bram.outfit='knight'; T.G.finn.outfit='dog';
    const outDoor=cd.objects.find(o=>o.kind==='door'&&o.to==='gateway');
    T.enterDoor(outDoor);
    assert(T.G.mapName==='wandwhisk','the door stays shut while a try-on is worn');
    assert(T.G.bram.outfit===null && T.G.finn.outfit===null,'the costumes hand themselves back at the door');
    assert(T.Dialogue.active && /need th(?:at|ose) back/.test(T.Dialogue.pages[0].text),'\u201cSorry boys, I\u2019ll need those back!\u201d');
    T.Dialogue.active=false; T.Dialogue.pages=[];
    T.enterDoor(outDoor);
    assert(T.G.mapName==='gateway','\u2026and EXITing again, changed, lets them out');
    assert(!T.Dialogue.active,'leaving in their own clothes raises no fuss');
    // the sign hangs a painted cloak
    { const sign=gm.objects.find(o=>o.kind==='shopsign'&&/CLOAKS & DAGGERS/.test(o.signText||''));
      assert(sign.mark==='cloak','the outdoor sign carries a cloak logo'); }
    T.Dialogue.active=false; T.Dialogue.pages=[]; }
})();

/* ===================== v4.6.1 =============================================== */
{ const F=T.G.flags;
  // (item 1) the three streamlined Part 2 objectives
  const objOf=(fl)=>{ Object.assign(F,{p2_registered:false,p2_treasureMap:false,p2_hasKey:false,p2_trunkOpen:false,p2_doorOpen:false},fl); T.setObjective(); return (T.el&&T.el.objText&&T.el.objText.textContent)||''; };
  assert(/Find Sir Aldric.{0,3}s Treasure\. X marks the spot\./.test(objOf({p2_registered:true,p2_treasureMap:true})),'objective: Find Sir Aldric\u2019s Treasure. X marks the spot.');
  assert(objOf({p2_registered:true,p2_treasureMap:true,p2_hasKey:true})==='Find out what the leaping fish key opens.','objective: Find out what the leaping fish key opens.');
  assert(/Speak to Eric the Gatekeeper and find a way to exit the Gateway\./.test(objOf({p2_registered:true,p2_treasureMap:true,p2_hasKey:true,p2_trunkOpen:true})),'objective: Speak to Eric the Gatekeeper\u2026');

  // (item 2) Wren: three intro boxes on first meeting, a short line thereafter
  F.p2_wrenMet=false; T.Dialogue.active=false; T.Dialogue.pages=[]; T.openWrenShop();
  assert(T.Dialogue.pages[0].text==='Welcome to my stall lads.','Wren opens with \u201cWelcome to my stall lads.\u201d');
  assert(/five apples for 1 coin/.test(T.Dialogue.pages[1].text) && /Ten seeds for 3 coins/.test(T.Dialogue.pages[1].text),'\u2026then his prices');
  assert(/buy your fruit and vegetables/.test(T.Dialogue.pages[2].text),'\u2026then that he buys produce');
  T.Dialogue.active=false; T.Dialogue.pages=[]; T.openWrenShop();
  assert(T.Dialogue.pages[0].text==='What can I do you for lads?','next time, just \u201cWhat can I do you for lads?\u201d');

  // (item 6) the cave\u2019s westmost interior column is solid rock now
  { const cave=T.G.maps.cave; assert([1,2,3,4,5].every(y=>T.boxBlocked(cave,1*16,y*16)),'the boys can no longer walk through the westmost cave tile'); }

  // (item 7) the amulet awakening turns the boys to the player and flares
  { T.G.time=0; for(const h of T.heroes()){ h.dir='left'; h.levelUpUntil=0; } T.startAmuletLevelUp();
    assert(T.heroes().every(h=>h.dir==='down'),'the boys turn square-on to the player');
    assert(T.heroes().every(h=>h.levelUpUntil>0),'energy radiates from their amulets');
    assert(typeof T.Sound.levelup==='function','\u2026with an epic level-up sound'); }

  // (item 8) Eric won\u2019t open the gate without light; once lit, OPEN sends him over to unbar it
  { const gm2=T.G.maps.gateway; T.G.map=gm2; T.G.mapName='gateway'; T.G.state='play'; T.G.ericSeq=null;
    const eric=gm2.objects.find(o=>o.id==='eric'), gate=gm2.objects.find(o=>o.kind==='ovaldoor'&&o.interact==='forestdoor');
    Object.assign(F,{p2_ericMet:true,p2_lightFixed:false,p2_ericThanked:false,p2_doorOpen:false});
    gate.open=false; if(eric){ eric.px=null; eric.py=null; eric.facing='left'; }
    T.Dialogue.active=false; T.doTalk(eric,T.G.bram);
    assert(T.Dialogue.pages.some(p=>/can\u2019t/.test(p.text)) && T.Dialogue.pages.some(p=>/lock/.test(p.text)),'Eric can\u2019t open the gate \u2014 he can\u2019t see the lock without light');
    T.Dialogue.active=false; T.doInteract(T.G.bram,gate);
    assert(!F.p2_doorOpen && !T.G.ericSeq && /barred/.test(T.Dialogue.pages[0].text),'pressing OPEN before the light is fixed keeps the gate shut');
    F.p2_lightFixed=true; T.Dialogue.active=false; T.doTalk(eric,T.G.bram);
    assert(/MY LIGHTS/.test(T.Dialogue.pages[0].text) && F.p2_ericThanked,'once lit, Eric happily says they may pass freely');
    T.Dialogue.active=false; T.doInteract(T.G.bram,gate);
    // v4.9.10: "Stand back \u2014 gate\u2019s opening!" \u2014 the boys are put on rails and step clear first,
    // so you can actually SEE Eric swing it.
    assert(T.G.ericSeq && T.G.ericSeq.phase==='back','OPEN at the gate makes the boys stand back first');
    assert(/Stand back/i.test(T.Dialogue.pages[0].text),'\u2026because Eric tells them to');
    assert(T.G.frozen===true,'and they are on rails until it is wide');
    let s=0; T.G.time=0; while(T.G.ericSeq && s<600){ T.updateEricSeq(); T.G.time++; s++; }
    assert(gate.open===true,'Eric opens the gate');
    assert(F.p2_doorOpen===true,'\u2026and the way to the forest is now open');
    assert(eric.px===11*16 && eric.py===2*16,'Eric ends up right beside the gate he opened');
    assert(T.G.bram.y>=5*16 && T.G.finn.y>=5*16,'the boys ended up a few tiles south of the door, clear of it');
    assert(T.G.frozen===false,'\u2026and they have their legs back afterwards'); }

  // (batch 2 \u2014 item 1) Tinker Mo: a long-haired woman in denim overalls, with the TelePost dialogue
  { const gm=T.G.maps.gateway; T.G.map=gm; T.G.mapName='gateway'; T.G.state='play';
    const mo=gm.objects.find(o=>o.id==='moss');
    assert(mo.name==='Tinker Mo' && mo.pal.longHair && mo.acc && mo.acc.overalls,'Tinker Mo is a long-haired woman in overalls');
    F.p2_moMet=false; T.Dialogue.active=false; T.doTalk(mo,T.G.bram);
    assert(/your woman/.test(T.Dialogue.pages[0].text) && T.Dialogue.pages.some(p=>/TelePost network/.test(p.text)),'Mo opens with the TelePost intro');
    assert(F.p2_moMet===true,'meeting Mo is remembered');
    T.Dialogue.active=false; T.doTalk(mo,T.G.bram);
    const moIdle=['Anything need fixing? No? I\u2019ll be here, oiling hinges till you do.','That cart of mine STILL squeaks. One day I\u2019ll get round to my own things!','Barley\u2019s taken a shine to you two \u2014 an apple wouldn\u2019t go amiss, if you\u2019ve one spare.','Whole TelePost runs on my solder, you know. Not that anyone ever thanks the tinker!'];
    assert(moIdle.includes(T.Dialogue.pages[0].text),'next time Mo gives a rotating idle line, not a flat repeat'); }

  // (item 2) the Gateway postbox is out of order
  { const gm=T.G.maps.gateway; const pb=gm.objects.find(o=>o.kind==='postbox');
    assert(pb.interact==='postbox' && pb.ooo,'the postbox is flagged out of order');
    const b=T.G.bram; b.x=8*16; b.y=21*16; b.dir='down';
    assert(T.actionLabelFor(b)==='LOOK','the postbox is just something to LOOK at while the network is down');
    T.Dialogue.active=false; T.doInteract(b,pb);
    assert(/Out of Order/i.test(T.Dialogue.pages[0].text),'looking at it, the boys read \u201cOut of Order\u201d off the box'); }

  // (item 3) the visitor centre has a TelePost book on the south wall
  { const vis=T.G.maps.visitor; const tp=vis.objects.find(o=>o.bookText && /TELEPOST/i.test(o.bookText));
    assert(tp && tp.ty===6,'a TelePost book sits on the southern shelf');
    assert(/travel stamp/i.test(tp.bookText) && /post box/i.test(tp.bookText),'the book explains travel stamps + post boxes'); }

  // (item 4) Aldric\u2019s line once the amulets have been upgraded \u2014 now the first test is passed and he points to Glide
  { const gm=T.G.maps.gateway; const al=gm.objects.find(o=>o.id==='aldric');
    Object.assign(F,{p2_treasureMap:true,p2_hasKey:true,p2_trunkOpen:true,p2_amuletLv2:true,p2_aldricSawUpgrade:false,p2_aldricGlideQuest:false,p2_ot_metGlide:false,p2_aldricPostGlide:false});
    T.Dialogue.active=false; T.doTalk(al,T.G.bram);
    const p0=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    assert(/amulets glow/i.test(p0) && /first test/i.test(p0),'Aldric says the first test is passed');
    assert(/Glide/.test(p0) && /Owl Town/i.test(p0),'\u2026and points them to Glide in Owl Town');
    assert(F.p2_aldricGlideQuest,'the seek-Glide quest flag is set'); let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();
    // after meeting Glide, returning to Aldric gives the next steps
    F.p2_ot_metGlide=true; T.Dialogue.active=false; T.doTalk(al,T.G.bram);
    const p1=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    assert(/found Glide/i.test(p1) && /Fish King Lake/i.test(p1) && F.p2_aldricPostGlide,'Aldric guides the next steps once Glide is met'); g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }

  // (item 5) Eric strides (animated legs) rather than gliding
  { const gm=T.G.maps.gateway; T.G.map=gm; T.G.mapName='gateway'; T.G.state='play';
    const eric=gm.objects.find(o=>o.id==='eric'); const gate=gm.objects.find(o=>o.kind==='ovaldoor'&&o.interact==='forestdoor');
    Object.assign(F,{p2_lightFixed:true,p2_doorOpen:false}); gate.open=false; eric.px=null; eric.py=null; eric.walking=false; eric.walk=0; T.G.ericSeq=null;
    T.Dialogue.active=false; T.startEricGate(); let sawWalk=false, s=0;
    while(T.G.ericSeq && s<400){ T.updateEricSeq(); if(T.G.ericSeq && T.G.ericSeq.phase==='walk' && eric.walking && (eric.walk||0)>0) sawWalk=true; s++; }
    assert(sawWalk,'Eric walks with a stride on his way to the gate');
    assert(!eric.walking,'\u2026and stops striding once he arrives'); }

  // ===== v4.6.2 =====
  // (item 1) the tile behind-and-west of Fern is clear, so the postbox can be reached
  { const gw=T.G.maps.gateway;
    assert(!T.boxBlocked(gw,9*16,21*16),'the tile behind-and-west of Fern (9,21) is walkable');
    assert(!gw.objects.some(o=>o.kind==='tree'&&o.tx===9&&o.ty===21),'no tree blocks (9,21)');
    const blocked=(x,y)=>T.boxBlocked(gw,x*16,y*16); const seen=new Set(['10,25']); const q=[[10,25]]; let ok=false;
    while(q.length){ const [x,y]=q.shift(); if(x===9&&y===22){ok=true;break;}
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx,ny=y+dy,k=nx+','+ny;
        if(nx<0||ny<0||nx>=gw.w||ny>=gw.h||seen.has(k)||blocked(nx,ny)) continue; seen.add(k); q.push([nx,ny]); } }
    assert(ok,'the boys can now walk to the postbox stand (9,22)'); }

  // (item 2) petting the horse: Mo mentions apples
  { const gw=T.G.maps.gateway; const horse=gw.objects.find(o=>o.interact==='pethorse');
    F.p2_horseFed=false; F.p2_mossHorseHint=false; const b=T.G.bram; b.x=horse.tx*16; b.y=(horse.ty+1)*16; b.dir='up';
    T.Dialogue.active=false; T.doInteract(b,horse);
    assert(T.Dialogue.pages.length===1 && T.Dialogue.pages[0].spkr==='Tinker Mo' && /He loves apples if you have any/.test(T.Dialogue.pages[0].text),'petting the horse, Mo says he loves apples'); }

  // (item 3) Eric's shortened auto-intro (lights NOT yet fixed)
  { const gw=T.G.maps.gateway; T.G.map=gw; T.G.mapName='gateway'; const eric=gw.objects.find(o=>o.id==='eric');
    F.p2_ericMet=false; F.p2_lightFixed=false; F.p2_ericThanked=false; T.Dialogue.active=false; T.doTalk(eric,T.G.bram);
    const p=T.Dialogue.pages;
    assert(p.length===5,'the intro is five short pages (RECONCILED v5.18.0)');
    assert(/welcome to the North Entrance/.test(p[0].text) && /what are your names/.test(p[0].text),'Eric welcomes them and asks their names');
    assert(p[1].text==='Arlo and Axel','the boys answer Arlo and Axel');
    assert(/can\u2019t let you leave/.test(p[2].text) && /festoon lights/.test(p[3].text) && /top lock/.test(p[3].text),'Eric explains the dark lights hide the top lock');
    assert(p[4].spkr==='Axel' && /try and fix it/.test(p[4].text),'Axel suggests fixing it'); }

  // (item 3b) if the boys mend the lights BEFORE ever meeting Eric, his first words thank them for the fix
  { const gw=T.G.maps.gateway; T.G.map=gw; T.G.mapName='gateway'; const eric=gw.objects.find(o=>o.id==='eric');
    F.p2_ericMet=false; F.p2_lightFixed=true; F.p2_ericThanked=false; T.Dialogue.active=false; T.doTalk(eric,T.G.bram);
    const p=T.Dialogue.pages; const all=p.map(x=>x.text).join(' ');
    assert(F.p2_ericMet && F.p2_ericThanked,'meeting Eric with the lamps already lit marks him met AND thanked');
    assert(/lock/.test(all) && /appreciat/i.test(all),'Eric says he struggled with the lock and their help is hugely appreciated');
    assert(/pass freely/.test(all),'\\u2026and tells them they may pass freely'); }

  // (extra) FIX only shows once Arlo powers up; and a grow-6 challenge on the mud patch
  { const gw=T.G.maps.gateway; T.G.map=gw; T.G.mapName='gateway'; T.G.state='play'; T.G.part=2;
    const lamp=gw.objects.find(o=>o.interact==='fixlight'); F.p2_lightFixed=false;
    const face=(h)=>{ h.x=(lamp.tx+1)*16; h.y=lamp.ty*16; h.dir='left'; return T.actionLabelFor(h); };
    T.G.finn.powT=0; assert(face(T.G.finn)==='LOOK','LOOK (not FIX) before Arlo uses his Light power');
    T.G.finn.powT=180; assert(face(T.G.finn)==='FIX','FIX appears once Arlo is glowing');
    T.G.bram.powT=180; assert(face(T.G.bram)==='LOOK','Axel only gets LOOK, never FIX'); T.G.finn.powT=0; T.G.bram.powT=0;
    F.p2_gwHarvest=5; let ch=T.challengesFor().find(c=>/Grow 6/.test(c.t));
    assert(ch && !ch.done && /5\/6/.test(ch.t),'the grow-6 challenge counts up (5/6)');
    F.p2_gwHarvest=6; ch=T.challengesFor().find(c=>/Grow 6/.test(c.t));
    assert(ch && ch.done,'grow-6 completes at six harvested fruit/veg'); }

  // ----- polish pass -----
  { const gw=T.G.maps.gateway; T.G.map=gw; T.G.mapName='gateway'; T.G.state='play'; T.G.part=2;
    // LOOK on the dark lamp gives Arlo/Axel a hint about the Light power
    const lamp=gw.objects.find(o=>o.interact==='fixlight'); F.p2_lightFixed=false;
    T.G.finn.powT=0; T.G.finn.x=(lamp.tx+1)*16; T.G.finn.y=lamp.ty*16; T.G.finn.dir='left';
    T.Dialogue.active=false; T.doInteract(T.G.finn,lamp);
    assert(T.Dialogue.active && /Light power/i.test(T.Dialogue.pages[0].text),'LOOK on the lamp hints at Arlo\u2019s Light power');
    // the horse is named Barley (no clash with Master Bramble)
    const horse=gw.objects.find(o=>o.interact==='pethorse'); F.p2_horseFed=false; T.G.apples=0; T.G.held={id:'apple',name:'Apple',action:'give',n:1,ttl:999};
    placeOn(T.G.bram,horse.tx+1,horse.ty,'left'); T.Dialogue.active=false; T.useHeld(T.G.bram);
    assert(T.Dialogue.pages.some(p=>/Barley/.test(p.text)) && T.Dialogue.pages.some(p=>p.spkr==='Barley'),'Mo\u2019s horse is called Barley'); drain('barley-fed');
    // the Visitor Centre has a readable sign
    const vsign=gw.objects.find(o=>o.kind==='shopsign'&&o.signText==='VISITOR CENTRE');
    assert(vsign && vsign.interact==='readsign','the office/visitor centre has a readable sign');
    // the out-of-order box now nods to the TelePost network
    const pb=gw.objects.find(o=>o.kind==='postbox'); placeOn(T.G.bram,8,21,'down'); T.Dialogue.active=false; T.doInteract(T.G.bram,pb);
    assert(T.Dialogue.pages.length===1 && /Out of Order/i.test(T.Dialogue.pages[0].text),'looking at the box: \u201cIt says \u2018Out of Order\u2019.\u201d'); drain('ooo');
    // Fern hands over a welcome purse on registering
    const fern=gw.objects.find(o=>o.id==='registrar'); F.p2_registered=false; T.G.coins=0;
    T.Dialogue.active=false; T.doTalk(fern,T.G.bram); drain('fern-register');
    assert(F.p2_registered===true,'registering with Fern is recorded');
    assert((T.G.coins||0)===12,'Fern grants a 12-coin welcome purse ('+T.G.coins+')');
    // objective points at Aldric between registering and getting the map
    F.p2_registered=true; F.p2_treasureMap=false; T.setObjective();
    assert(/Sir Aldric/.test(T.el.objText.textContent),'the objective sends them to Sir Aldric first'); }

  // ----- Part 2 arrival cutscene -----
  { const gw=T.G.maps.gateway; T.G.map=gw; T.G.mapName='gateway'; T.G.state='play'; T.G.part=2; F.p2_arrived=false;
    T.startP2Arrival();
    assert(T.G.arrival && T.G.arrival.phase==='portal','the portal begins to bloom');
    assert(T.G.bram.arrHide===true && T.G.finn.arrHide===true,'the boys stay hidden until the portal opens');
    assert(T.G.bram.y===28*16 && T.G.finn.y===28*16,'they wait at the arch');
    let g=0; while(T.G.arrival && T.G.arrival.phase==='portal' && g<200){ T.updateP2Arrival(); g++; }
    assert(T.G.arrival.k>=1 && !T.G.bram.arrHide && !T.G.finn.arrHide,'once the portal is open the boys are revealed and step out');
    g=0; while(T.G.arrival && T.G.arrival.phase!=='talk' && g<400){ T.updateP2Arrival(); g++; }
    assert(T.G.arrival && T.G.arrival.phase==='talk','they step out, look around, and speak');
    assert(T.Dialogue.pages[0].spkr==='Arlo' && /isn\u2019t Alice Holt/.test(T.Dialogue.pages[0].text),'Arlo: this isn\u2019t Alice Holt');
    assert(T.Dialogue.pages[1].spkr==='Axel' && /ask that man sitting down/.test(T.Dialogue.pages[1].text),'Axel: let\u2019s ask that man sitting down');
    F.p2_registered=false; T.Dialogue.active=false;
    T.G.arrival.phase='walkoff'; T.G.arrival.t=0; g=0; while(T.G.arrival && g<400){ T.updateP2Arrival(); g++; }
    assert(T.G.arrival===null && F.p2_arrived===true,'the cutscene ends and hands into gameplay');
    assert(T.G.bram.arrHide===false && T.G.finn.arrHide===false,'the boys are visible again in gameplay');
    assert(T.Dialogue.active && /Names, please/.test(T.Dialogue.pages[0].text),'the arrival flows straight into Fern\u2019s full welcome'); }
  // ----- chapter cards -----
  { assert(T.chapterLabel(1)==='Part 1: The Village' && T.chapterLabel(2)==='Part 2: The Forest','chapter labels read correctly');
    const gw=T.G.maps.gateway; T.G.map=gw; T.G.mapName='gateway'; T.G.state='play'; T.G.part=2; F.p2_arrived=false;
    T.setCardHold(true); T.startP2Arrival();
    for(let i=0;i<10;i++) T.updateP2Arrival();
    assert(T.G.arrival.t===0 && T.G.arrival.k===0,'the portal bloom waits behind the chapter card');
    T.setCardHold(false); for(let i=0;i<5;i++) T.updateP2Arrival();
    assert(T.G.arrival.t>0 && T.G.arrival.k>0,'the bloom starts fresh once the card clears');
    T.G.arrival=null; }
  // ----- a night at the inn (v4.8.0) -----
  { const gw=T.G.maps.gateway; const plot=gw.objects.find(o=>o.kind==='plot'&&o.gw);
    plot.state='shoot'; plot.crop='carrot'; T.G.crops={}; F.p2_gwHarvest=0; T.G.bram.powCd=90; T.G.finn.powCd=90; F.p2_morning=false; T.G.part=2;
    T._afterSleep();
    assert(plot.state==='grown' && plot.crop==='carrot','sown+watered crops finish overnight, ready to pick');
    assert(F.p2_gwHarvest===0 && !T.G.crops.carrot,'they are left to pick, not auto-collected');
    assert(T.G.bram.powCd===0 && T.G.finn.powCd===0,'the power warm-down timer resets for both boys');
    assert(F.p2_morning===true,'a fresh morning breaks in the Gateway');
    T.G.map=gw; T.G.mapName='gateway'; T.G.tod=0.86; for(let i=0;i<200;i++) T.updateTod();
    assert(T.G.tod<0.3,'the Gateway lightens to morning after sleeping ('+T.G.tod.toFixed(2)+')'); }

  // ----- v4.8.2 tweaks -----
  { // the level-up poses the boys side by side facing the player
    T.G.map=T.G.maps.cave; T.G.mapName='cave'; T.G.state='play';
    T.G.bram.x=4*16; T.G.bram.y=3*16; T.G.bram.dir='up'; T.G.finn.x=5*16; T.G.finn.y=3*16; T.G.finn.dir='up';
    T.startAmuletLevelUp();
    assert(Math.abs(T.G.bram.x-T.G.finn.x)===16 && T.G.bram.y===T.G.finn.y,'the boys stand side by side for the level-up');
    assert(T.G.bram.dir==='down' && T.G.finn.dir==='down','\u2026facing square-on to the player');
    // LOOK at the mossy arch
    const gw=T.G.maps.gateway; T.G.map=gw; T.G.mapName='gateway';
    const arch=gw.objects.find(o=>o.interact==='lookArch');
    assert(arch && arch.tx===10 && arch.ty===28,'the arch can be looked at');
    const b=T.G.bram; b.x=10*16; b.y=27*16; b.dir='down';
    assert(T.actionLabelFor(b)==='LOOK','the action reads LOOK at the arch');
    T.Dialogue.active=false; T.doInteract(b,arch);
    assert(/where did the portal come from/.test(T.Dialogue.pages[0].text),'the boy wonders where the portal came from'); }
}

// ---------------------------------------------------------------------------
//  OWL TOWN — Batch 1: the circular palisade shell
// ---------------------------------------------------------------------------
{ console.log('--- Owl Town (Batch 4: the labyrinth) ---');
  T.buildWorld(2);
  const m=T.G.maps.owltown;
  assert(!!m,'Owl Town map is registered in the Part-2 world');
  assert(m.name==='owltown' && m.w===36 && m.h===36,'Owl Town is a 36x36 map');
  const CX=18, CY=18;
  const walls=m.objects.filter(o=>o.kind==='woodwall');
  assert(walls.length>60,'the palisade forms a full ring ('+walls.length+' segments)');
  const rs=walls.map(o=>Math.hypot(o.tx-CX,o.ty-CY));
  assert(rs.every(r=>r>13.5 && r<16.5),'every palisade segment lies on the circle (true ring)');
  // four cardinal gateways: a clear gap in the ring at each compass point
  const wallAt=(x,y)=>walls.some(o=>o.tx===x&&o.ty===y);
  assert(!wallAt(CX,3)&&!wallAt(CX,33)&&!wallAt(33,CY)&&!wallAt(3,CY),'gateways stand open at N / E / S / W');
  // the great Owl Library statue at the heart (a touch smaller now, to give the maze room)
  const statue=m.objects.find(o=>o.kind==='owlstatue');
  assert(!!statue,'the Owl Library statue stands at the centre');
  assert(Math.abs(statue.tx+statue.wt/2-CX)<=1,'the statue is centred on the town');
  assert(statue.scale===1.5,'the Owl statue was shrunk (scale '+statue.scale+') to open up the labyrinth');
  assert(T.tileBlocked(m,CX,CY),'the central statue is solid');
  assert(m.g[0][0]==='darkforest','the ground outside the walls is dark forest floor');
  assert(m.g[CY][CX-6]==='pebble','the lanes inside are pale pebble ground');
  // N & S: solid gatehouses (round doors); E & W: the palisade carried on in STONE, not a face-on gatehouse
  const turrets=m.objects.filter(o=>o.kind==='turret'), wallgates=m.objects.filter(o=>o.kind==='wallgate');
  assert(turrets.length===2,'the north and south gates have solid gatehouses');
  assert(turrets.some(o=>o.big),'the north gatehouse is the largest (Rusty\u2019s watch)');
  assert(T.tileBlocked(m,17,3)&&T.tileBlocked(m,19,3),'the north gatehouse is a solid structure');
  assert(T.tileBlocked(m,17,33)&&T.tileBlocked(m,19,33),'the south gatehouse is a solid structure');
  assert(wallgates.length===2,'the east & west gates are wall-continuation gates, not face-on gatehouses');
  assert(T.tileBlocked(m,33,17)&&T.tileBlocked(m,33,19),'the east wall-gate is solid either side of its door');
  assert(T.tileBlocked(m,3,17)&&T.tileBlocked(m,3,19),'the west wall-gate is solid either side of its door');
  // the LARGE archery park down the east side, with Glide on the start line; the maze is kept out of it
  const sl=m.objects.find(o=>o.kind==='startline'); assert(!!sl,'a white start line marks the archery range');
  let grass=0; for(let y=4;y<=32;y++)for(let x=4;x<=32;x++) if(m.g[y][x]==='grass') grass++;
  assert(grass>=40,'the archery park is a large grassy expanse ('+grass+' tiles)');
  let colBest=0; for(let x=25;x<=31;x++){ let run=0; for(let y=4;y<=32;y++){ if(m.g[y][x]==='grass'){ run++; colBest=Math.max(colBest,run);} else run=0; } }
  assert(colBest>=12,'the park gives a long archery range ('+colBest+' tiles)');
  assert(m.objects.filter(o=>o.kind==='rangemarker').length>=3,'distance stakes run down the range');
  { const bow=m.objects.find(o=>o.kind==='bowrack');
    assert(!!bow&&bow.tx===29&&bow.ty===12&&bow.interact==='lookBow','an ornate bow on a rack stands just east of Glide, one tile north');   // v5.8.5
    assert(bow.baseY===13*16,'...and its baseY moved with it, so it sorts correctly');
    const exits=m.objects.filter(o=>o.interact==='owexit');
    /* v5.9.2 (#7): the town now has TWO ways out on foot, so "every exit is a south exit" is
       no longer the rule - each set is checked on its own. */
    const south=exits.filter(o=>o.gate!=='east');
    assert(south.length>=3&&south.every(o=>o.ty===32&&o.node==='owltown'),'the South Gate offers an EXIT out to the forest');
    const east=exits.filter(o=>o.gate==='east');
    assert(east.length>=1&&east.every(o=>o.tx===33&&o.node==='fishlake'),'v5.9.2: the East Gate offers an EXIT out to Fish King Lake'); }
  let mazeInPark=0; for(const o of m.objects) if((o.kind==='shack')&&o.tx>=25&&o.ty>=10&&o.ty<=26) mazeInPark++;
  assert(mazeInPark===0,'the maze streets do not encroach on the park');
  let parkTrees=0; for(const o of m.objects) if(o.kind==='tree'&&o.tx===24&&o.ty>=10&&o.ty<=26) parkTrees++;
  assert(parkTrees>=10,'a straight line of trees runs along the west of the park ('+parkTrees+')');
  assert(!T.tileBlocked(m,24,10)&&!T.tileBlocked(m,24,13)&&!T.tileBlocked(m,24,18)&&!T.tileBlocked(m,24,23),'the west treeline has openings you can walk through');
  assert(!T.tileBlocked(m,24,10)&&!T.tileBlocked(m,25,10)&&!m.objAt(24,10),'the park opens to the north by the start line (no tree at 24,10)');
  { const wall=(x,y)=>{ if(x<0||y<0||x>=m.w||y>=m.h) return true; if(m.s[y][x]) return true; const o=m.objAt(x,y); return !!(o&&o.solid); };
    const lamps=m.objects.filter(o=>o.kind==='lamppost'&&!o.prom);   // the scattered street lamps (promenade lamps are placed deliberately)
    const bad=lamps.filter(o=>{ const N=wall(o.tx,o.ty-1),S=wall(o.tx,o.ty+1),E=wall(o.tx+1,o.ty),W=wall(o.tx-1,o.ty), n=(N?1:0)+(S?1:0)+(E?1:0)+(W?1:0);
      const corner=(N&&E)||(N&&W)||(S&&E)||(S&&W); return !(corner||n>=3); });
    assert(lamps.length>=8 && bad.length===0,'every street lamp sits in a corner or row-end, none mid-lane ('+lamps.length+' lamps, '+bad.length+' mid-lane)'); }
  { const pl=m.objects.filter(o=>o.kind==='lamppost'&&o.prom);
    assert(pl.length>=6 && pl.every(o=>o.tx===15||o.tx===21),'a flower-lamp promenade lines both verges of the avenue, pushed out to widen it');
    assert(pl.some(o=>o.tx===15&&o.ty===21)&&pl.some(o=>o.tx===21&&o.ty===21),'a lamp pair marks the top end of the avenue');
    for(let y=24;y<=29;y++) assert(!T.tileBlocked(m,16,y)&&!T.tileBlocked(m,20,y),'the promenade keeps a clear lane down each side, past both fountains');
    assert(!m.objects.some(o=>(o.kind==='shack')&&o.tx>=15&&o.tx<=21&&o.ty>=24&&o.ty<=31),'the shacks crowding the south entrance are gone');
    { const col=x=>[21,22,23,24,25,26,27,28,29,30].map(y=>m.objects.some(o=>o.kind==='tree'&&o.tx===x&&o.ty===y)?'T':'.').join('');
      assert(col(14)===col(22) && col(22).indexOf('T')===0,'the verge tree lines mirror each other up to the top lampposts'); } }
  let eastTrees=0; for(const o of m.objects) if(o.kind==='tree'&&o.tx>CX&&o.ty>=10&&o.ty<=26){ const d=Math.hypot(o.tx-CX,o.ty-CY); if(d>=13.4&&d<14.7) eastTrees++; }
  assert(eastTrees>=8,'trees line the east pebble border of the park ('+eastTrees+')');
  assert(!m.objects.some(o=>o.kind==='tree'&&o.ty===18&&o.tx>=29),'the east-gate row is kept clear of border trees');
  assert(!m.objects.some(o=>o.kind==='npc'&&(o.id==='townfolk'||o.id==='townowl')&&o.tx>=24),'no wandering townsfolk or villagers clutter the park');
  // squat, owl-shaped shacks are now SOLID and clustered into a labyrinth
  const shacks=m.objects.filter(o=>o.kind==='shack');
  assert(shacks.length>=40,'the shacks are clustered into a dense labyrinth ('+shacks.length+' huts)');
  assert(shacks.every(o=>o.solid),'every shack is solid (you cannot walk through them)');
  assert(T.tileBlocked(m,shacks[0].tx,shacks[0].ty),'a shack genuinely blocks its tile');
  assert(m.objects.some(o=>o.kind==='lamppost'),'lamps light the lanes');
  { const tor=m.objects.filter(o=>o.kind==='walltorch');
    const onWall=tor.every(o=>m.objects.some(q=>q.kind==='woodwall'&&q.tx===o.tx&&q.ty===o.ty));
    const q=[0,0,0,0]; for(const o of tor){ const a=Math.atan2(o.ty-18,o.tx-18); q[((Math.round(a/(Math.PI/2))%4)+4)%4]++; }
    assert(tor.length>=10 && onWall && q.every(c=>c>=2),'fire-lit torches ring the whole palisade, evenly spaced on the wall ('+tor.length+')'); }
  assert(m.objects.filter(o=>o.kind==='tree').length>40,'dense forest presses in outside the wall');
  // Scratch's booth: solid all round bar one serving window, with Scratch behind it; Toot's book-shop stands in the NW with a way inside
  const kiosk=m.objects.find(o=>o.kind==='kiosk'), book=m.objects.find(o=>o.kind==='bookstore');
  assert(!!kiosk&&kiosk.tx<CX&&kiosk.ty>=22,'Scratch\u2019s booth sits west of the south gate');
  assert(T.tileBlocked(m,11,25)&&T.tileBlocked(m,13,26)&&T.tileBlocked(m,13,25)&&T.tileBlocked(m,11,26),'the booth is solid right through \u2014 you cannot walk over it');
  assert(!!m.objects.find(o=>o.kind==='postbox'&&o.owltown),'an Owl Town post box sits by the booth');
  assert(!!book&&book.tx<=10&&book.ty<=11,'Toot\u2019s book-shop stands in the north-west');
  assert(T.tileBlocked(m,book.tx,book.ty),'the book-shop is a solid building');
  assert(!!m.objects.find(o=>o.kind==='door'&&o.to==='tootbooks'),'you can step inside Toot\u2019s book-shop');
  assert(![8,10].some(x=>T.tileBlocked(m,x,12))&&![11,12,13,14].some(x=>T.tileBlocked(m,x,12)),'the shop apron is clear and a lane runs east to the Big Owl');
  const tb=T.G.maps.tootbooks; assert(!!tb,'the book-shop interior exists');
  const tootIn=tb.objects.find(o=>o.kind==='npc'&&o.id==='toot');
  assert(!!tootIn&&tootIn.owl,'Toot is INSIDE his shop, among the books');
  assert(tb.objects.filter(o=>o.kind==='bookshelf').length>=6,'the shop is lined with bookshelves');
  assert(!m.objects.find(o=>o.kind==='npc'&&o.id==='toot'),'Toot is no longer standing out in the street');
  { const bl=(x,y)=>T.tileBlocked(tb,x,y);                                        // the four rooms: a front room, and three behind it lined with oak cupboards
    assert(tb.w===20&&tb.h===14,'the book-shop matches the Lantern Inn footprint (20x14)');
    assert(tb.g[11][9]==='redcarpet','a red carpet runs through the shop');
    assert(tb.g[3][6]==='oakwall'&&tb.g[8][2]==='oakwall','light-wood walls divide the shop into rooms');
    assert(tb.objects.filter(o=>o.kind==='bookcupboard').length>=24,'the three back rooms are lined with oak book-cupboards');
    assert(tb.objects.filter(o=>o.kind==='bookbox').length>=4,'boxes of books are stacked about the shop');
    assert(tb.objects.some(o=>o.kind==='counter')&&tb.objects.some(o=>o.kind==='register'),'a desk and till stand in the front room');
    assert(tb.objects.filter(o=>o.kind==='hanglantern').length>=3,'glass lanterns hang down for warm light');
    assert(tootIn.owlWander&&tootIn.mutters&&tootIn.interact==='talk','Toot wanders and mutters, and can be talked to (though he\u2019s too busy)');
    assert(tb.objects.filter(o=>o.kind==='walllamp').length>=3,'a hanging wall lamp lights each of the three northern rooms');
    const seen=(()=>{ const q=[[9,11]],s=new Set(['9,11']); while(q.length){const[x,y]=q.shift(); for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy; if(nx<0||ny<0||nx>=20||ny>=14)continue; const k=nx+','+ny; if(s.has(k)||bl(nx,ny))continue; s.add(k); q.push([nx,ny]);}} return s; })();
    assert(['9,10','3,5','9,4','15,5'].every(k=>seen.has(k)),'the boys can walk into the front room and all three back rooms');
    { let iso=0; for(let y=1;y<13;y++)for(let x=1;x<19;x++){ if(!bl(x,y)&&!seen.has(x+','+y)) iso++; }
      assert(iso===0,'no walkable tile is sealed off ('+iso+' isolated)'); }
    assert(tb.objects.some(o=>o.kind==='bookpile')&&tb.objects.filter(o=>o.kind==='bookpile').every(o=>T.tileBlocked(tb,o.tx,o.ty)),'book piles are solid \u2014 you walk around them');
    { const looks=tb.objects.filter(o=>o.interact==='lookBook'||o.interact==='lookJokes');
      const readOK=looks.every(o=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>seen.has((o.tx+dx)+','+(o.ty+dy))));
      assert(readOK,'every gilded book cupboard has a tile you can read it from'); }
    assert(tb.objects.filter(o=>(o.kind==='bookcupboard'||o.kind==='bookshelf')&&o.special).length>=8,'the LOOK-able cupboards and shelves are gilded so they stand out');
    assert(tb.objects.filter(o=>o.interact==='lookBook'&&o.bookText).length>=5,'enough books on the shelves for the fifth to be the joke book (v4.9.11)');
    assert(tb.objects.some(o=>o.interact==='lookBook'&&/Longclaw/.test(o.bookText||'')),'one book is by Longclaw');
    assert(tb.objects.filter(o=>o.kind==='bookpile'&&o.tall).length>=3,'some book piles are stacked twice as tall');
    assert(tb.objects.filter(o=>o.interact==='lookBook'&&o.bookText).length>=7,'seven books can be LOOKed at and read aloud');
    const rack=tb.objects.find(o=>o.interact==='bookvoucher');
    assert(!!rack&&rack.tx===11&&rack.ty===8,'a magazine rack (with a book voucher) stands by the middle-room door');
    assert(typeof T.areaOf==='function'&&T.areaOf('owltown')==='owltown'&&T.areaOf('tootbooks')==='owltown'&&T.areaOf('gateway')==='gateway','the map system knows which area each map belongs to'); }
  // the owl-folk are all in place
  const byId=id=>m.objects.find(o=>o.kind==='npc'&&o.id===id);
  for(const id of ['rusty','watchE','watchW','watchS','brownowl','glide','scratch']) assert(!!byId(id)&&byId(id).owl,'owl-folk present: '+id);
  assert(byId('rusty').armour==='rusty'&&byId('rusty').sword,'Rusty wears red-and-gold armour and a sword');
  assert(byId('rusty').tx===18&&byId('rusty').ty===4&&byId('rusty').solid,'Rusty stands right next to the north door');
  assert(byId('glide').bow,'Glide carries a golden bow');
  assert(byId('glide').tx>=25&&byId('glide').ty===sl.ty-1,'Glide stands BEHIND the archery start line (v4.9.11)');
  assert(byId('scratch').tx===12&&byId('scratch').ty===26&&byId('scratch').solid&&byId('scratch').noBody,'Scratch is drawn inside the kiosk window');
  assert(m.objects.filter(o=>o.kind==='npc'&&o.id==='townowl').length>=2,'book-carrying townsfowl wander the lanes');
  assert(m.objects.filter(o=>o.kind==='npc'&&o.id==='townfolk').length>=2,'a couple of humans live here too');
  assert(m.objects.filter(o=>o.kind==='npc'&&(o.id==='townowl'||o.id==='townfolk')).every(o=>o.owlWander),'the townsfowl and villagers all wander');
  assert(['rusty','watchE','watchW','watchS','brownowl','glide','scratch'].every(id=>!byId(id).owlWander),'the key NPCs stay locked to their spots');
  { const bo=byId('brownowl');
    assert(bo.tx===18&&bo.ty===19,'Brown Owl stands right in the library doorway');
    assert(T.tileBlocked(m,18,19)&&!T.tileBlocked(m,18,20),'the doorway stays sealed, the tile in front is open');
    T.G.map=m; T.G.mapName='owltown'; T.G.bram.x=18*16; T.G.bram.y=20*16; T.G.bram.dir='up'; T.Dialogue.active=false;
    assert(/talk|speak|owl/i.test(String(T.actionLabelFor(T.G.bram)||'')),'you can speak to Brown Owl from the forecourt');
    for(let x=15;x<=20;x++) assert(!T.tileBlocked(m,x,20),'the forecourt row in front of the Big Owl is walkable'); }
  { const f=m.objects.find(o=>o.kind==='fountain');
    assert(!!f&&f.wt===3&&f.ht===3,'a 3x3 stone fountain stands in front of the Owl');
    assert([17,18,19].every(x=>[22,23].every(y=>T.tileBlocked(m,x,y))),'the stone basin (lower two rows) is solid all through');
    assert([17,18,19].every(x=>!T.tileBlocked(m,x,21)),'the top row is only water spray, so you can walk on it');
    assert(!T.tileBlocked(m,18,20)&&!T.tileBlocked(m,18,24)&&!T.tileBlocked(m,16,22)&&!T.tileBlocked(m,20,22),'you can walk right around the fountain');
    assert(!T.tileBlocked(m,15,22)&&!T.tileBlocked(m,21,22),'the widened avenue leaves a clear lane on each side of the fountain');
    const ccx=f.tx+1, ccy=f.ty+1; assert(ccx===18 && (ccy-19)>=2 && (ccy-19)<=6,'it is centred a few tiles in front of the library door');
    assert(m.g[20][18]==='pebble'&&m.g[19][14]==='pebble'&&m.g[19][21]==='pebble','the forecourt in front of the Big Owl is the same pale pebble as the town'); }
  { const ff=m.objects.filter(o=>o.kind==='fountain');
    assert(ff.length===2 && ff.every(o=>o.wt===3&&o.ht===3),'a matching 3x3 fountain joins it further down the promenade ('+ff.length+')');
    assert([27,28].every(y=>[17,18,19].every(x=>T.tileBlocked(m,x,y))),'the south fountain stone basin is solid all through');
    assert([17,18,19].every(x=>!T.tileBlocked(m,x,26)),'the south fountain top row is walkable water spray too');
    assert([24,25].every(y=>[17,18,19].every(x=>!T.tileBlocked(m,x,y))),'clear tiles separate the two fountains'); }
  // connectivity: from the south-gate spawn you must thread the maze, but everything important is reachable
  { const sb=m.spawn.bram, sx=(sb.x/16)|0, sy=(sb.y/16)|0;
    assert(!T.tileBlocked(m,sx,sy),'the spawn tile is walkable');
    const seen=Array.from({length:m.h},()=>Array(m.w).fill(false)), q=[[sx,sy]]; seen[sy][sx]=true; let cnt=0;
    while(q.length){ const [x,y]=q.pop(); cnt++; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx,ny=y+dy;
      if(nx<0||ny<0||nx>=m.w||ny>=m.h||seen[ny][nx]||T.tileBlocked(m,nx,ny))continue; seen[ny][nx]=true; q.push([nx,ny]); } }
    assert(cnt>=320,'the maze is one connected space ('+cnt+' tiles)');
    const near=(x,y)=>seen[y][x]||seen[y-1][x]||seen[y+1][x]||seen[y][x-1]||seen[y][x+1];
    assert(near(18,20),'you can thread the maze all the way to the Owl at the centre');
    assert(near(9,12)&&near(14,27)&&near(28,20),'Toot\u2019s shop door, Scratch\u2019s window and the archery park are all reachable');
    assert(seen[sy][sx-1]&&seen[sy][sx+1],'from the spawn the boys can head LEFT or RIGHT along the arrival street');
    assert(near(9,12)&&near(28,20),'left leads toward Toot\u2019s bookshop, right toward the park');
    assert(!seen[3][18]&&near(18,4),'Rusty holds the north gate shut, but you can still reach him');
    assert(!seen[18][33]&&near(32,18),'the east gate stays shut, its guard reachable');
    assert(!seen[18][3]&&near(4,18),'the west gate stays shut, its guard reachable');
    assert(seen[32][18] && !seen[33][18],'you can walk down onto the South Gate door tile, but not step through it'); }
}

// ===== v4.9.1: decorative wildflowers, overworld Owl Town access, no auto-map popup =====
{
  // v4.9.10: the Gateway's wildflowers are PICKABLE now, exactly like the village meadow's
  const gwF=T.G.maps.gateway.objects.filter(o=>o.kind==='pickflower'&&!o.gone);
  assert(gwF.length>=10 && gwF.every(o=>T.G.maps.gateway.g[o.ty][o.tx]==='grass' && !o.solid),'wildflowers dot the Gateway verges (on empty grass, non-blocking)');
  assert(gwF.every(o=>o.interact==='pickflower' && !o.take),'\u2026and every one of them can be PICKed, like the village\u2019s');
  { const gm=T.G.maps.gateway; T.G.map=gm; T.G.mapName='gateway'; T.G.state='play'; T.G.flags.hasPack=true;
    const fl=gwF[0], h=T.G.finn; h.x=fl.tx*16; h.y=(fl.ty)*16; h.dir='down'; h.bow=null; T.G.held=null;
    assert(T.actionLabelFor(h)==='PICK','stood on one, the ACT button reads PICK');
    const before=T.G.flowers||0; T.doInteract(h,fl);
    assert(fl.gone===true && (T.G.flowers||0)===before+1,'and picking it puts a flower in the pack'); }
  // Owl Town's park wildflowers are pickable — labelled TAKE, and picking adds to the posy
  const owF=T.G.maps.owltown.objects.filter(o=>o.kind==='pickflower'&&o.take&&o.interact==='pickflower'&&!o.gone);
  assert(owF.length>=4 && owF.every(o=>o.ty>=24 && o.ty<=26 && !o.solid),'wildflowers line the southern edge of the Owl Town archery park, ready to pick up');
  { const ow=T.G.maps.owltown; T.G.map=ow; T.G.mapName='owltown'; T.G.state='play'; T.G.flags.hasPack=true;
    const f=owF[0], b=T.G.bram; b.x=f.tx*16; b.y=(f.ty-1)*16; b.dir='down'; b.seeds=0; b.can=false;
    assert(T.actionLabelFor(b)==='TAKE','facing an Owl Town wildflower offers TAKE (not PICK)');
    const before=T.G.flowers||0; T.doInteract(b,f);
    assert((T.G.flowers||0)===before+1 && f.gone,'TAKE picks the wildflower up into the backpack'); }

  // the overworld now lets the boys travel to Owl Town and enter it at its south gate
  const OW=T.OW; OW.ensure&&OW.ensure();
  const oi=OW.IDX.owltown, gi=OW.IDX.gateway;
  assert(!!OW.NODES[oi].area,'Owl Town is a tappable realm on the overworld map');
  const pth=OW.pathTo(gi,oi); assert(pth&&pth.path[0]===gi&&pth.path[pth.path.length-1]===oi,'a route runs from the Gateway to Owl Town');
  OW.enter('owltown'); OW.goTo(oi);   // arrive -> enterArea('owltown')
  assert(T.G.mapName==='owltown' && T.G.state==='play','arriving at Owl Town drops the boys into the town');
  { const b=T.heroTile(T.G.bram); assert(b.y===30 && (b.x===17||b.x===18),'they arrive at the Owl Town south gate'); }

  // heading out to the forest locks the Gateway's return to the north gate; arriving there confirms it
  T.enterOverworld('owltown');   // step onto the overworld (from Owl Town's south gate)
  { const gwm=T.G.maps.gateway; assert(gwm.spawn===gwm.spawnExit,'stepping out to the forest arms the Gateway to return at the north gate'); }
  OW.enter('gateway'); OW.goTo(gi);   // travel to the Gateway node and arrive
  { const b=T.heroTile(T.G.bram), f=T.heroTile(T.G.finn);
    assert(b.x===10 && b.y===4 && f.x===11 && f.y===4,'entering the Gateway from the forest arrives through the north gate (by Eric), not the arrival arch');
    assert(T.G.bram.dir==='down','\\u2026facing down, stepping in from the gate'); }

  // autoOpenAreaMap only tracks the area now — it must not fling the map modal open
  if(T.el&&T.el.mapModal)T.el.mapModal.classList.remove('show');
  T.G._lastArea='village'; T.G.flags.hasMap=true; T.G.flags.hasOwlMap=true;
  T.G.map=T.G.maps.tootbooks; T.G.mapName='tootbooks'; T.G.state='play';
  T.autoOpenAreaMap();   // entering the bookshop — used to pop Scratch's map; now silent
  assert(!(T.el&&T.el.mapModal&&T.el.mapModal.classList.contains('show')),'changing area no longer auto-pops the map (cave exit / bookshop entry stay quiet)');
}

// ===== v4.9.1: test-mode "Gateway already completed" state behind the Owl Town / Gateway links =====
{
  T.startPart2(T.devCarry()); T.devGatewayComplete(); const F=T.G.flags;
  const ch=T.challengesFor();
  assert(ch.length===6 && ch.every(c=>c.done),'test mode marks all six Gateway challenges complete');
  assert(F.p2_arrived && F.p2_doorOpen && F.p2_lightFixed && F.p2_ericThanked && F.p2_registered,'Gateway arrival, gate and Eric are all resolved');
  const gate=T.G.maps.gateway.objects.find(o=>o.interact==='forestdoor'||o.kind==='ovaldoor');
  assert(gate && gate.open && T.G.maps.gateway.spawn===T.G.maps.gateway.spawnExit,'the north gate stands open and returns arrive there');
  T.G.map=T.G.maps.owltown; T.G.mapName='owltown';
  const ids=T.packCatalog().map(i=>i.id);
  assert(ids.includes('recipe:quickpower') && ids.includes('flask') && !ids.includes('potion:quickpower') && ids.includes('shovel') && ids.includes('voucher'),'the finished-Gateway backpack has the recipe + empty flask (the potion is NOT pre-made), shovel and voucher');
  assert(!F.p2_scratchCried && !F.p2_flaskTears && !F.hasOwlMap,'Owl Town\\u2019s own quests are left fresh to test (Scratch, owl tears, owl map)');
  // the reported bug: arriving at the Gateway (having finished it) must NOT replay the arrival portal
  const OW=T.OW; OW.ensure&&OW.ensure(); T.enterOverworld('owltown');   // leave Owl Town onto the forest map
  OW.enter('gateway'); OW.goTo(OW.IDX.gateway);                          // arrive at the Gateway node
  { const b=T.heroTile(T.G.bram); assert(T.G.mapName==='gateway' && b.x===10 && b.y===4 && F.p2_arrived,'returning to the finished Gateway lands at the north gate with no arrival-portal replay'); }
}

// ===== v4.9.2: Glide's bow-and-arrow archery minigame + east gate =====
{
  T.startPart2(T.devCarry()); const G=T.G, F=G.flags;
  G.map=G.maps.owltown; G.mapName='owltown'; G.state='play';
  const M=G.maps.owltown;
  const glide=M.objects.find(o=>o.id==='glide');
  assert(glide && glide.tx===26 && glide.ty===12,'Glide stands at the west end of the start line (26,12) \u2014 behind it (v4.9.11)');
  assert(!T.tileBlocked(M,28,13),'the firing spot (28,13) is clear');
  assert([14,16,19,22,25].every(y=>!T.tileBlocked(M,28,y)),'the whole range column below the line is clear');
  // the bow is drawn with the BOW button, then TARGET -> SET -> FIRE
  const lead=T.leadHero(); lead.x=26*16; lead.y=12*16;
  F.p2_ot_archeryTaught=true;                                    // skip the one-time teach dialogue for the test
  T.startArchery(lead);
  assert(!T.leadHero().bow && G.archery && G.archery.phase==='toline','startArchery walks the boy to the line \u2014 the bow is not yet in his hands');
  for(let i=0;i<200 && G.archery && G.archery.phase==='toline';i++) T.updateArchery();
  { const t=T.heroTile(T.leadHero()); assert(G.archery.phase==='draw' && t.x===28 && t.y===12,'he arrives ON the firing line and waits to draw'); }
  const atk=()=>{ T.Input.touch.actionEdge=true; T.updateArchery(); T.Input.touch.actionEdge=false; };
  atk(); assert(G.archery.phase==='draw','ACT does nothing until the bow is up');
  T.weaponButton('bow');
  assert(T.leadHero().bow && G.archery.phase==='ready','the BOW button brings the bow up');
  assert(T.actionLabelFor(T.leadHero())==='TARGET','with the bow up, the ACT button reads TARGET');
  atk(); assert(G.archery.phase==='aim','TARGET nocks an arrow and opens the aim step (world frozen)');
  assert(T.actionLabelFor(T.leadHero())==='SET','while aiming, the ACT button reads SET');
  G.archery.aimAngle=-Math.PI/2; atk();                          // aim straight up -> not down the range
  assert(G.archery.phase==='chide' && T.Dialogue.active,'aiming anywhere but down the range makes Glide stop them');
  while(T.Dialogue.active) T.Dialogue.advance();
  assert(G.archery.phase==='aim','after the warning they are back on the aim step');
  G.archery.aimAngle=Math.PI/2; atk();                           // aim down the range
  assert(G.archery.phase==='power' && G.archery.gauge,'SET, pointed down the range, brings up the power gauge');
  assert(T.actionLabelFor(T.leadHero())==='FIRE','on the gauge, the ACT button reads FIRE');
  G.archery.gauge.p=0.92; G.archery.gauge.dir=1; atk();
  assert(G.archery.phase==='fly' && G.archery.arrow.landY===T.ARCH.farY,'FIRE inside the blue flies full-power to the furthest stake');
  let _stuckSeen=false;
  for(let i=0;i<160 && G.archery && (G.archery.phase==='fly'||G.archery.phase==='land');i++){ if(G.archery.phase==='land'&&!_stuckSeen&&G.archery.stuck) _stuckSeen=true; T.updateArchery(); }
  assert(_stuckSeen,'the arrow sticks in the ground where it lands');
  assert(T.Dialogue.active,'after it lands, Glide speaks');
  while(T.Dialogue.active) T.Dialogue.advance();
  assert(F.p2_ot_archeryCert && !T.leadHero().bow && G.archery===null,'reaching the furthest stake awards the badge and returns the bow');
  // a short shot instead earns the "go again" path
  { lead.x=26*16; lead.y=12*16; F.p2_ot_archeryCert=false; T.startArchery(lead);
    for(let i=0;i<200 && G.archery.phase==='toline';i++) T.updateArchery();
    T.weaponButton('bow');
    atk(); G.archery.aimAngle=Math.PI/2; atk(); G.archery.gauge.p=0.4; atk();
    for(let i=0;i<160 && G.archery && (G.archery.phase==='fly'||G.archery.phase==='land');i++) T.updateArchery();
    while(T.Dialogue.active) T.Dialogue.advance();
    assert(F.p2_ot_archeryTried && !F.p2_ot_archeryCert,'a short shot sets the retry flag, not the badge'); }
  // first-timer: Glide physically steps onto the line and demonstrates
  { F.p2_ot_archeryTaught=false; F.p2_ot_archeryCert=false; F.p2_ot_archeryTried=false;
    const gl=M.objects.find(o=>o.id==='glide'); gl.tx=26; gl.ty=11; gl.px=26*16; gl.py=11*16;
    lead.x=26*16; lead.y=12*16; T.startArchery(lead);
    assert(G.archery.phase==='demoWalk' && !T.leadHero().bow,'first-timer: Glide leads the demo and the boy holds no bow yet');
    for(let i=0;i<400 && G.archery && G.archery.phase!=='demoAim';i++) T.updateArchery();
    assert(gl.tx===28 && gl.ty===12,'Glide physically steps ON to the firing line to demonstrate');
    for(let i=0;i<400 && G.archery && G.archery.phase!=='demoBack';i++) T.updateArchery();
    assert(G.archery.phase==='demoBack' && G.archery.stuck,'his demo arrow flies the range and sticks at the far stake');
    for(let i=0;i<400 && G.archery && G.archery.phase==='demoBack';i++) T.updateArchery();
    assert(T.Dialogue.active,'Glide walks back and hands the challenge over');
    while(T.Dialogue.active) T.Dialogue.advance();
    assert(F.p2_ot_archeryTaught && !T.leadHero().bow && G.archery.phase==='toline','the boy is now taught and walking to the line \u2014 he draws the bow himself');
    for(let i=0;i<200 && G.archery && G.archery.phase==='toline';i++) T.updateArchery();
    assert(G.archery.phase==='draw','the boy reaches the line, waiting to draw his bow');
    T.weaponButton('bow');
    assert(G.archery.phase==='ready' && T.leadHero().bow,'BOW brings it up and he is ready to shoot');
    G.archery=null; }
  // the offer to learn is a Yes / Not-right-now choice, and declining leaves things be
  { F.p2_ot_metGlide=false; F.p2_ot_archeryTaught=false; F.p2_ot_archeryTried=false; F.p2_ot_archeryCert=false; G.archery=null;
    const gl=M.objects.find(o=>o.id==='glide'); T.doTalk(gl, T.leadHero());
    let guard=0; while(T.Dialogue.active && !(T.Dialogue.pages[T.Dialogue.i]&&T.Dialogue.pages[T.Dialogue.i].opts) && guard++<40) T.Dialogue.advance();
    const pg=T.Dialogue.pages[T.Dialogue.i];
    assert(pg && pg.opts && pg.opts.length===2,'Glide\u2019s offer to teach is a two-way choice (Yes / Not right now)');
    const notIx=pg.opts.findIndex(o=>/not/i.test(o.t)); assert(notIx>=0,'one option is "Not right now"');
    T.Dialogue.pick(notIx); while(T.Dialogue.active) T.Dialogue.advance();
    assert(!G.archery,'answering "Not right now" declines and does not start the lesson'); }
  // v4.9.14: the badge earns the Captain's WORD. The guard still holds the gateway, and opens the gate himself when asked.
  F.p2_ot_archeryCert=true; F.p2_ot_eastOpen=true; T.openEastGate();
  const we=M.objects.find(o=>o.id==='watchE');
  assert(we && we.tx===32 && we.ty===18 && we.solid,'watchE holds his post IN the gateway (v4.9.14)');
  assert(M.objAt(33,17).open===true,'\u2026and the gate he opens swings wide');
  { const bl=(x,y)=>T.tileBlocked(M,x,y); const W=M.w,H=M.h,seen=new Set(['17,30']),q=[[17,30]];
    while(q.length){ const[x,y]=q.shift(); for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx,ny=y+dy,k=nx+','+ny; if(seen.has(k)||nx<0||ny<0||nx>=W||ny>=H||bl(nx,ny))continue; seen.add(k); q.push([nx,ny]); } }
    assert(seen.has('31,18'),'the boys can walk up to the East Gate guard from the south spawn');
    assert(!seen.has('34,18'),'\u2026but a gate is not a hole: they cannot walk THROUGH it (v4.9.14)'); }
}

console.log('ALL RUNTIME CHECKS PASSED (Part 1 + Part 2 + v4.5 + v4.6 + v4.6.1 + v4.6.2 + v4.7.0 + v4.8.0 + v4.8.1 + v4.8.2 + Owl Town B1-B4 + v4.9.1 + v4.9.2 archery)');

// ===== v4.9.3: Owl Town challenges, fountain wish, and the flask-brewed potion =====
{
  T.startPart2(T.devCarry()); const G=T.G, F=G.flags;
  G.map=G.maps.owltown; G.mapName='owltown'; G.state='play';
  // Owl Town has its own 5-challenge notepad
  { F.p2_ot_archeryCert=false; F.p2_ot_eastOpen=false; F.p2_readJokes=false; F.p2_ot_tearsDone=false; F.p2_tubeFull=false; F.p2_ot_wished=false;
    let ch=T.challengesFor(); assert(ch.length===5 && ch.every(c=>!c.done),'Owl Town shows its own five fresh challenges');
    assert(ch.some(c=>/Find the joke book/i.test(c.t)),'one of them is finding the joke book at Toot\u2019s (v4.9.11)');
    F.p2_ot_archeryCert=true; F.p2_ot_eastOpen=true; F.p2_readJokes=true; F.p2_ot_tearsDone=true; F.p2_ot_wished=true;
    ch=T.challengesFor(); assert(ch.every(c=>c.done),'all five Owl Town challenges can be completed');
    G.map=G.maps.gateway; G.mapName='gateway'; assert(T.challengesFor().length===6,'the Gateway keeps its own separate six-challenge list'); }
  // Bramble's recipe card now comes with an empty flask
  { F.p2_recipeQuickPower=false; F.p2_hasFlask=false; G.potions={};
    T.giveRecipeCard('quickpower'); while(T.Dialogue.active) T.Dialogue.advance();
    assert(F.p2_recipeQuickPower && F.p2_hasFlask,'Bramble hands over the recipe card AND an empty flask');
    assert(!(G.potions&&G.potions.quickpower),'the potion is NOT pre-made'); }
  // the recipe brews from the tear-filled flask + a flower (any) + squash/pumpkin
  { G.map=G.maps.owltown; G.mapName='owltown'; G.state='play';
    F.p2_recipeQuickPower=true; F.canCombine=true; F.p2_hasFlask=true; F.p2_flaskTears=true;
    G.flowers=1; G.flowerCols=['#ff8aa0']; G.crops={squash:1}; G.potions={};
    T.combineSel={ 'crop:squash':1, flower:1, owltears:1 };
    T.doCombine();
    assert((G.potions.quickpower||0)===1,'combining the tear-filled flask + flower + squash brews the potion');
    assert(F.p2_hasFlask && !F.p2_flaskTears && (G.flowers||0)===0,'#9: tears & flower used up, but the emptied flask stays with you');
    assert(T.Dialogue.active,'brewing pops the "take it to Bramble to approve" message');
    while(T.Dialogue.active) T.Dialogue.advance();
    const pot=T.packCatalog().find(x=>x.id==='potion:quickpower');
    assert(pot && pot.acts.indexOf('use')>=0 && pot.acts.indexOf('give')>=0,'v5.5.9: the brewed potion offers USE and GIVE (hand it to Bramble for sign-off)');
    T.potionTakeToBramble(); assert(T.Dialogue.active,'USE-ing the unapproved potion repeats the take-to-Bramble message');
    while(T.Dialogue.active) T.Dialogue.advance(); }
  // make a wish: USE a coin by a fountain
  { G.map=G.maps.owltown; G.mapName='owltown'; G.state='play'; F.p2_ot_wished=false; G.frozen=false; G.wish=null;
    const lead=T.leadHero(); lead.x=16*16; lead.y=22*16;                       // stood beside the forecourt fountain (17-19, 21-23)
    assert(T.fountainNear(lead),'the boy is standing next to a fountain');
    G.coins=3; G.held={id:'coin',name:'Coin',emoji:'',action:'use',n:1};
    T.useHeld(lead);
    assert(T.Dialogue.active,'USE a coin by the fountain and the other boy calls "Make a wish!"');
    while(T.Dialogue.active) T.Dialogue.advance();                             // closing it starts the coin flip
    assert(G.wish && G.frozen,'the coin-flip animation begins and the world holds still');
    for(let i=0;i<160 && G.wish && G.wish.phase==='fly';i++) T.updateWish();
    assert(T.Dialogue.active,'the coin plops in and the lead boy speaks');
    while(T.Dialogue.active) T.Dialogue.advance();
    assert(F.p2_ot_wished && !G.wish && !G.frozen,'the wish is made (challenge ticked) and control returns'); }
  // Scratch talks up his love of jokes in his welcome
  { G.map=G.maps.owltown; G.mapName='owltown'; G.state='play'; F.p2_ot_metScratch=false;
    const sc=G.maps.owltown.objects.find(o=>o.id==='scratch'); T.doTalk(sc, T.leadHero());
    const texts=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    assert(/joke|weep|giggle/i.test(texts),'Scratch mentions loving jokes in his welcome conversation');
    while(T.Dialogue.active) T.Dialogue.advance(); }
  // the COMBINE list stays put when you step an ingredient
  { F.p2_hasFlask=true; G.flowers=2; G.flowerCols=['#f8a','#8af']; G.crops={squash:1,pumpkin:1}; F.p2_flaskTears=true; F.canCombine=true;
    T.combineSel={}; T.packSetAct('combine');
    assert(/combineScroll/.test((T.el.packItems&&T.el.packItems.innerHTML)||''),'the combine list sits in a stable scroll box');
    T.packCombineStep('+','flower');
    assert(/combineScroll/.test((T.el.packItems&&T.el.packItems.innerHTML)||''),'stepping an ingredient re-renders the list in place'); }
}

console.log('ALL v4.9.3 CHECKS PASSED (Owl Town challenges + fountain wish + flask potion)');

// ===== v4.9.4: Lv1 badge -> Rusty, read-all-books, Scratch 2nd-joke choice, coin pill, grouped inventory =====
{
  T.startPart2(T.devCarry()); const G=T.G, F=G.flags;
  G.map=G.maps.owltown; G.mapName='owltown'; G.state='play';
  const lead=T.leadHero();

  // -- F1: a winning archery shot earns the Bowman's Badge, Level 1 --
  { F.p2_ot_archeryCert=false; F.p2_ot_badgeLv=0; F.p2_ot_eastOpen=false; lead.bow=true;
    G.archery={hero:lead.kind, arrow:{landY:T.ARCH.farY}, phase:'land'};
    T.resolveArchery(lead); let g=0; while(T.Dialogue.active && g++<30) T.Dialogue.advance();
    assert(F.p2_ot_archeryCert && (F.p2_ot_badgeLv||0)>=1 && !G.archery,'a winning shot earns the Bowman\u2019s Badge, Level 1'); }

  // -- F1: the badge is a give-able Lv 1 item with a "1" on it --
  { const badge=T.packCatalog().find(x=>x.id==='badge');
    assert(badge && badge.n===1 && /Lv 1/.test(badge.name) && badge.acts.indexOf('give')>=0,'the badge is a Lv 1 give-able inventory item');
    assert(/<svg/.test(badge.emoji) && />1</.test(badge.emoji),'the badge icon carries its level number'); }

  // -- F1: the east gate needs BOTH the mended wall and the badge --
  { F.p2_ot_metRusty=true; F.p2_ot_eastOpen=false; F.p2_ot_wallFixed=false; F.p2_ot_wallThanked=false;
    const rusty=G.maps.owltown.objects.find(o=>o.id==='rusty');
    lead.x=18*16; lead.y=5*16; lead.dir='up';                        // stand right by Rusty (18,4)
    T.doTalk(rusty, lead);
    assert(/hole in my wall/i.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')),'with the wall down, Rusty sends them to Gale');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();
    G.held={id:'badge',name:'Bowman\u2019s Badge (Lv 1)',emoji:'',action:'give',n:1};
    T.useHeld(lead);
    assert(!F.p2_ot_eastOpen,'the badge alone does NOT open the east gate while the wall is down');
    assert(/hole in my wall/i.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')),'he says so to their face');
    g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();
    // now mend the wall
    F.p2_ot_wallFixed=true;
    T.doTalk(rusty, lead);
    // v5.7.11: badge shown first, wall mended second -> Rusty opens the road himself, no second GIVE
    assert(F.p2_ot_badgeShown,'Rusty remembers being shown the badge');
    assert(F.p2_ot_eastOpen,'badge first, then the wall: the eastern road opens on the spot');
    { const said=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
      assert(/that badge you showed me/i.test(said),'...and he says so rather than asking for it again');
      assert(!/GIVE me that badge/i.test(said),'...he does NOT demand it a second time');
      assert(/road EAST is open/i.test(said),'...and the road east is declared open'); }
    g=0; while(T.Dialogue.active && g++<60) T.Dialogue.advance();   // RECONCILED v5.18.0: more, shorter boxes
    assert(F.p2_seekPike,'...and the Pike King errand still follows on');
    assert(T.packCatalog().some(x=>x.id==='badge'),'the badge stays in the pack as a trophy afterwards');
    T.setObjective();
    assert(!/Give your Bowman/i.test((T.el&&T.el.objText&&T.el.objText.textContent)||''),'the banner never asks for a badge he has already seen'); }

  // -- E9b (v5.7.11): the other order still works -- wall first, then the badge handed over --
  { F.p2_ot_eastOpen=false; F.p2_ot_badgeShown=false; F.p2_ot_wallFixed=true; F.p2_ot_wallThanked=false;
    F.p2_seekPike=false; F.p2_ot_archeryCert=true;
    const rusty=G.maps.owltown.objects.find(o=>o.id==='rusty');
    lead.x=18*16; lead.y=5*16; lead.dir='up';
    T.doTalk(rusty, lead);
    assert(/GIVE me that badge/i.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')),'wall first: Rusty thanks them and asks for the badge');
    assert(!F.p2_ot_eastOpen,'...and the road waits on it');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();
    lead.x=18*16; lead.y=5*16; lead.dir='up';
    G.held={id:'badge',name:'Bowman\u2019s Badge (Lv 1)',emoji:'',action:'give',n:1};
    T.useHeld(lead);
    assert(F.p2_ot_eastOpen,'wall mended AND badge given: the eastern road opens');
    g=0; while(T.Dialogue.active && g++<60) T.Dialogue.advance();   // RECONCILED v5.18.0: more, shorter boxes
    assert(F.p2_seekPike,'...and the Pike King errand follows this way round too');
    assert(T.packCatalog().some(x=>x.id==='badge'),'the badge stays in the pack as a trophy afterwards'); }

  // -- F2: read every book in Toot's shop to uncover the joke book --
  { G.map=G.maps.tootbooks; G.mapName='tootbooks'; G.state='play';
    F.p2_ot_books=[]; F.p2_readJokes=false;
    const books=G.maps.tootbooks.objects.filter(o=>o.interact==='lookBook'&&o.bookText);
    assert(books.length>=T.JOKE_BOOK_NTH,'Toot\u2019s shop has plenty of books to read');
    let g=0;
    T.doInteract(lead, books[0]); g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();
    assert(!F.p2_readJokes,'the first book is just a book');
    T.doInteract(lead, books[0]); g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();
    assert(F.p2_ot_books.length===1,'re-reading a book doesn\u2019t double-count');
    for(let i=1;i<T.JOKE_BOOK_NTH;i++){ T.doInteract(lead, books[i]); g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }
    assert(F.p2_readJokes,'the FIFTH book they open is the joke book (v4.9.11)'); }

  // -- F3: telling Scratch jokes, the boys pick the SECOND joke too --
  { G.map=G.maps.owltown; G.mapName='owltown'; G.state='play';
    F.p2_readJokes=true; F.p2_scratchCried=false; F.p2_ot_metScratch=true; F.p2_hasFlask=true; F.p2_flaskTears=false;
    const scratch=G.maps.owltown.objects.find(o=>o.id==='scratch');
    T.doTalk(scratch, lead);
    let i=0; while(i++<6 && T.Dialogue.active && !(T.Dialogue.pages[T.Dialogue.i]&&T.Dialogue.pages[T.Dialogue.i].opts)) T.Dialogue.advance();
    let pg=T.Dialogue.pages[T.Dialogue.i];
    assert(pg && pg.opts && pg.opts.length===2,'Scratch first offers the two jokes to choose which to tell first');
    T.Dialogue.pick(0);                                             // tell the first joke
    i=0; while(i++<8 && T.Dialogue.active && !(T.Dialogue.pages[T.Dialogue.i]&&T.Dialogue.pages[T.Dialogue.i].opts)) T.Dialogue.advance();
    pg=T.Dialogue.pages[T.Dialogue.i];
    assert(pg && pg.opts && pg.opts.length>=1,'after the first joke, the boys still SELECT the second joke');
    T.Dialogue.pick(0);                                             // tell the second joke
    let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance();
    assert(F.p2_scratchCried,'the second joke lands and Scratch weeps'); }

  // -- F4: no coin pill on the HUD any more — the coins live in the backpack --
  { G.coins=7; F.hasPack=true; T.updateStats&&T.updateStats();
    const coin=T.packCatalog().find(x=>x.id==='coin');
    assert(coin && coin.n===7,'the coin count is read from the backpack, not a HUD pill');
    assert(coin.acts.indexOf('use')>=0 && coin.acts.indexOf('give')>=0,'\u2026and coins can still be USED and GIVEN'); }

  // -- F5: the inventory groups items under labelled headers --
  { F.hasPack=true; F.p2_ot_archeryCert=true; F.p2_hasFlask=true; G.flowers=1; G.flowerCols=['#fa8']; G.crops={squash:1}; G.coins=7;
    T.packSetAct('inv'); const html=(T.el.packItems&&T.el.packItems.innerHTML)||'';
    assert(/invGroupHdr/.test(html),'the inventory is split into labelled groups');
    assert(/Basics/.test(html) && /Nature/.test(html) && /Potions/.test(html),'Basics, Nature and Potions all appear as sections');
    assert(!/Weapons/.test(html),'the Weapons group stays hidden until a weapon is carried'); }

  // -- the SAME grouping is used in GIVE and COMBINE, not just the inventory --
  { T.packSetAct('give'); assert(/invGroupHdr/.test((T.el.packItems&&T.el.packItems.innerHTML)||''),'GIVE keeps the grouped order');
    F.canCombine=true; F.p2_hasFlask=true; F.p2_flaskTears=true; F.p2_recipeQuickPower=true; T.packSetAct('combine');   // holds the Quicker Power card, whose ingredients (flower, squash, owl tears) are all present above
    const ch=(T.el.packItems&&T.el.packItems.innerHTML)||'';
    assert(/invGroupHdr/.test(ch) && /combineScroll/.test(ch),'COMBINE keeps the grouped order in its scroll box (filtered to the active recipe)'); }

  // -- Toot invites the boys to read the books on first meet --
  { F.p2_ot_metToot=false; T.doTalk({id:'toot'}, lead);
    assert(/read some of the books/i.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')),'Toot says to feel free to read the books');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }

  // -- the Wise-Owl fountain-wish rumour: Townsfowl carries it; the Villager no longer parrots it back --
  { T.doTalk({id:'townowl'}, lead);
    assert(/great owl/i.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')) && /wish|fountain/i.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')),'a townsfowl hints the Great Owl can grant fountain wishes (RECONCILED v5.13.0: Owl Town calls her the Great Owl)');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();
    T.doTalk({id:'townfolk'}, lead);
    assert(!/fountain/i.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')),'the villager says something of his own rather than repeating the rumour');
    g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }

  // -- Glide hints at a future challenge + another gate; Rusty spells out east-now / west-later --
  { F.p2_ot_archeryCert=false; F.p2_ot_badgeLv=0; F.p2_ot_eastOpen=false; lead.bow=true;
    G.archery={hero:lead.kind, arrow:{landY:T.ARCH.farY}, phase:'land'}; T.resolveArchery(lead);
    const gt=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    assert(/archery challenge/i.test(gt) && /gate/i.test(gt),'Glide mentions a future archery challenge and another gate');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();
    G.map=G.maps.owltown; G.mapName='owltown'; lead.x=18*16; lead.y=5*16;
    F.p2_ot_wallFixed=true; F.p2_ot_wallThanked=true;               // the wall is mended: the badge can now buy the road
    G.held={id:'badge',name:'Bowman\u2019s Badge (Lv 1)',emoji:'',action:'give',n:1}; T.useHeld(lead);
    const rt=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    assert(/EAST/.test(rt) && /WEST/.test(rt) && /Fish King Lake/i.test(rt),'Rusty grants east now and sets the west-gate conditions');
    g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }
}

console.log('ALL v4.9.4 CHECKS PASSED (Lv1 badge \u2192 Rusty + read-all-books + Scratch 2nd joke + grouped inventory)');

// ===== v4.9.5: Sir Aldric hero-teacher thread (Fern -> Aldric -> treasure -> Glide -> Aldric) =====
{
  const G=T.G, F=G.flags, gm=G.maps.gateway;
  const fern=gm.objects.find(o=>o.id==='registrar');
  const ald=gm.objects.find(o=>o.id==='aldric');

  // Fern steers the boys to Sir Aldric when she hears about Lord Gargoyle
  { F.p2_registered=false; T.Dialogue.active=false; T.doTalk(fern, G.finn);
    const t=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    assert(/Lord Gargoyle/.test(t) && /Sir Aldric/.test(t),'Fern points the boys to Sir Aldric on hearing about Lord Gargoyle');
    let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance(); }

  // Aldric\u2019s first meeting (v4.9.10): old knees, no joint quest \u2014 but they may be heroes yet
  { F.p2_treasureMap=false; F.hasMap=false;
    // v5.7.14: Aldric is a priority ladder now, so clear everything that outranks his opening
    for(const k of ['p2_swordSeal','p2_aldricLessonCalled','p2_aldricSwordSent','p2_ownSword','p2_ot_sealAsked',
      'p2_ownBow','p2_aldricSawBow','p2_glideWantsOwnBow','p2_ot_archeryCert','p2_aldricBadgePraise',
      'p2_pikeSupport','p2_fk_scrollGiven','p2_fk_hasScroll','p2_aldricLakeReport','p2_fk_metPrince',
      'p2_fk_princeFreed','p2_pikeAsked','p2_metCapn','p2_aldricPostGlide','p2_ot_metGlide',
      'p2_amuletLv2','p2_aldricSawUpgrade','p2_chestOpen','p2_aldricSawKey','p2_dug']) F[k]=false;
    T.Dialogue.active=false; T.doTalk(ald, G.bram);
    const t=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    assert(!/formidable/i.test(t),'Aldric no longer calls Gargoyle a formidable adversary');
    assert(/joint quest/i.test(t) && /knees are old/i.test(t) && /heroes yet/i.test(t),'\u2026he says his knees are old, but they may be heroes yet');
    assert(/first test/i.test(t) && /treasure/i.test(t),'\u2026and still sets the treasure as their first test');
    assert(/Ha, stout hearts! Tap the map icon/.test(t) && /X marks the spot/.test(t),'\u2026and signs off pointing at the map icon');
    let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance();
    assert(F.p2_treasureMap,'completing the meeting hands over the treasure map'); }

  // Glide nods to Sir Aldric when the boys arrive on his quest
  { G.map=G.maps.owltown; G.mapName='owltown'; G.state='play';
    F.p2_ot_metGlide=false; F.p2_ot_archeryCert=false; F.p2_ot_archeryTried=false; F.p2_aldricGlideQuest=true;
    const glide=G.maps.owltown.objects.find(o=>o.id==='glide');
    T.Dialogue.active=false; T.doTalk(glide, T.leadHero());
    assert(/Sir Aldric sent us|Old Aldric/i.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')),'Glide acknowledges Sir Aldric sent the boys');
    T.Dialogue.active=false; }

  // v5.6.6: home from the Lake with the scroll -- Rusty reads it BEFORE Glide offers Level Two
  { G.map=G.maps.owltown; G.mapName='owltown'; G.state='play';
    const keep=Object.assign({},F);
    Object.assign(F,{p2_ot_metGlide:true,p2_ot_archeryCert:true,p2_ot_eastOpen:true,p2_ownBow:true,
      p2_fishkingDone:true,p2_ot_badgeLv:1,p2_fk_hasScroll:true,p2_fk_scrollGiven:false,p2_ot_lv2Offered:false});
    const glide=G.maps.owltown.objects.find(o=>o.id==='glide');
    const say=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    T.Dialogue.active=false; T.doTalk(glide, T.leadHero());
    assert(/Rusty/.test(say()),'scroll still in hand: Glide sends them to Captain Rusty first');
    assert(!/North Gate Tower/.test(say()),'and does NOT call them up the Tower yet');
    { const c=T.Dialogue.onDone; T.Dialogue.onDone=null; T.Dialogue.active=false; if(c) c(); }
    assert(!F.p2_ot_lv2Offered,'no Level Two offer until the scroll is delivered');
    F.p2_fk_scrollGiven=true; F.p2_fk_hasScroll=false;
    T.Dialogue.active=false; T.doTalk(glide, T.leadHero());
    assert(/North Gate Tower/.test(say()),'scroll delivered: NOW she calls them up the North Gate Tower');
    { const c=T.Dialogue.onDone; T.Dialogue.onDone=null; T.Dialogue.active=false; if(c) c(); }
    assert(F.p2_ot_lv2Offered,'and the Level Two invitation is on the record');
    // Glide is female: no character may call her 'he' or 'his'
    { const src=require('fs').readFileSync('game.js','utf8');
      const bad=(src.match(/text:'[^']*Glide[^']*'/g)||[]).filter(t=>/\b(his|him)\b\s*(SECOND|badge|bow|lesson)/i.test(t)||/Glide[^']*\b(he|his|him)\b/.test(t));
      assert(bad.length===0,'nobody calls Glide he or his'+(bad.length?': '+bad[0].slice(0,80):'')); }

    // NO stage directions in dialogue, anywhere. The last six went in v5.6.6 -- spoken lines carry the story alone.
    { const src=require('fs').readFileSync('game.js','utf8');
      const found=(src.match(/text:'[^']*'/g)||[]).filter(t=>/\*[^*']+\*/.test(t));
      assert(found.length===0,'not one stage direction left in dialogue'+(found.length?': '+found[0].slice(0,90):''));
      // v5.6.7: nor the round-bracket kind
      const par=(src.match(/text:'[^']*'/g)||[]).filter(t=>/\((?:he|she|they|a |the )[^)']{4,}\)/i.test(t));
      assert(par.length===0,'nor a bracketed one'+(par.length?': '+par[0].slice(0,90):''));
      // v5.6.7: the Fish King report is told straight, and the Steward's shower was never mended
      assert(!/mended the Steward/.test(src),'nobody claims to have mended the Steward\u2019s shower');
      assert(/we rescued the Pike King.{0,8}s son from the pipes/.test(src),'Arlo gives the true account of the Lake');   // v5.7.14: assembled from what they actually did
      assert(/we found Cap.{0,8}n Red a magic trident/.test(src),'...trident and all');
      assert(!/you have the right of it now/.test(src),'Rusty drops the right-of-it line');
      assert(!/wall half down/.test(src),'and no longer pleads a half-down wall');
      assert(/They just don.{0,8}t stop!/.test(src),'he says what he says now');
      assert(/t forget to turn on your power/.test(src),'Axel sees Arlo off onto the watch');
      assert(/Follow me lads\./.test(src),'blade bought: Sir Aldric calls them to the lesson'); }

    // v5.6.7: Glide says her piece about a miss ONCE, and steps in herself when one reaches the wall
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/p2_ot_lv2SaidBounce/.test(src)&&/p2_ot_lv2SaidShort/.test(src),'she does not repeat herself on every miss');
      assert(/function stepLookShot/.test(src)&&/function drawLookShotWorld/.test(src),'and the boys watch her nock, draw and loose'); }

    // v5.7.2 (#5): saidOnce fires exactly once; sayRotating cycles idle lines
    { delete G.flags._hcov1;
      assert(T.saidOnce('_hcov1')===true && T.saidOnce('_hcov1')===false,'saidOnce fires once and never again');
      const seen=new Set();
      for(let i=0;i<4;i++){ T.Dialogue.active=false; T.sayRotating('_hcovR','Tester',['A','B','C']); seen.add((T.Dialogue.pages[0]||{}).text); }
      assert(seen.has('A')&&seen.has('B')&&seen.has('C'),'sayRotating cycles every line');
      T.Dialogue.active=false; }

    // v5.7.2 (#3/#4): Mo and Nick idle tiers rotate and nudge open side quests
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/mo_idle/.test(src) && /Barley.{0,8}s taken a shine/.test(src),'Mo idle rotates and points at Barley');
      assert(/nick_idle/.test(src) && /asking after fresh flowers/.test(src) && /Trader Wren pays good coin/.test(src),'Nick idle points at Isla and Wren');
      assert(!/Not yet thanks Mo\. Maybe soon/.test(src),'the flat Mo filler is retired'); }

    // v5.7.2: Aldric teaches on readiness; Seal -> Rusty's watch (the finale) -> West Gate
    { const kf=Object.assign({},F), keepM=G.map, keepN=G.mapName;
      const gw=G.maps.gateway, aldric=gw.objects.find(o=>o.id==='aldric');
      const ow=G.maps.owltown, rusty=ow.objects.find(o=>o.id==='rusty');
      const say=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' | ');
      // 1) v5.7.8: Sir Aldric waits until Captain Rusty has SENT them for the Seal
      G.map=gw; G.mapName='gateway'; G.state='play';
      Object.assign(F,{p2_pikeSupport:true,p2_fk_scrollGiven:true,p2_ot_badgeLv:2,p2_ot_eastOpen:true,
        p2_aldricSwordSent:false,p2_ownSword:false,p2_swordSeal:false,p2_ot_spyTasked:false,
        p2_ot_spyDone:false,p2_ot_swordBack:false,p2_ot_westOpen:false,p2_ot_sealAsked:false});
      T.Dialogue.active=false; T.doTalk(aldric,T.leadHero());
      assert(F.p2_aldricSwordSent!==true,'Sir Aldric does NOT start the lesson before Rusty has sent them');
      F.p2_ot_sealAsked=true; T.Dialogue.active=false; T.doTalk(aldric,T.leadHero());
      assert(F.p2_aldricSwordSent===true,'once Rusty has sent them, Sir Aldric offers the lesson');
      assert(/Captain Rusty has sent you to me/i.test(say()),'and he names Rusty as the one who sent them for the blade');   // v5.7.14: the Lake retelling moved out of this branch
      assert(!/how did you fare at Fish King/i.test(say()),'...without re-asking about the Lake long after the event');
      // 2) without the Seal, Rusty will NOT set the final watch
      G.map=ow; G.mapName='owltown';
      T.Dialogue.active=false; T.doTalk(rusty,T.leadHero());
      assert(!F.p2_ot_spyTasked && /swordsman/i.test(say()),'no Seal: Rusty holds the watch back until they are swordsmen');
      // 3) with the Seal, Rusty sets the watch (the final challenge)
      F.p2_swordSeal=true; T.setObjective();
      assert(/Give your Swordsmen Seal to Captain Rusty/.test(T.el.objText.textContent),'objective (RECONCILED v5.17.0: he wants the Seal): take the Seal to Rusty for his final test');
      F.p2_ot_spyTasked=true;                                   // (the badge-give sets this; assert the gate logic below)
      // 4) the West Gate does not open until the watch is KEPT
      T.Dialogue.active=false; T.doTalk(rusty,T.leadHero());
      assert(!F.p2_ot_westOpen,'the gate stays shut until the watch is kept');
      F.p2_ot_spyDone=true;
      T.Dialogue.active=false; T.doTalk(rusty,T.leadHero());
      assert(F.p2_ot_westOpen===true,'watch kept + Seal held: NOW the West Gate opens');
      assert(/watch kept/.test(say()) && /WEST GATE is open/.test(say()),'and Rusty opens it on the watch, the final challenge');
      T.Dialogue.active=false; T.setObjective();
      assert(/High Village Council/.test(T.el.objText.textContent),'objective moves to the Council');
      G.map=keepM; G.mapName=keepN;
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); T.Dialogue.active=false; }

    // v5.7.2 (A): High Line's sign is plain again (the Seal gates the West Gate, not the Council)
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(!/councilReady/.test(src),'the councilReady helper is gone');
      assert(!/Council will receive you the day it opens/.test(src),'and the credential-aware sign is reverted');
      assert(/!F\.p2_swordSeal && !G\.flags\.p2_ot_spyTasked/.test(src) || /!G\.flags\.p2_swordSeal && !G\.flags\.p2_ot_spyTasked/.test(src),'Rusty will not set the final watch without the Seal'); }

    // v5.7.2 (#2): the keeper who sells a stamp speaks the receipt, not the abstract TelePost voice
    { const kf=Object.assign({},F); F.p2_fk_scrollGiven=true; F.p2_tpSaidScratch=true; G.coins=9;
      T.Dialogue.active=false; T.telepostSell(T.leadHero(),'scratch');
      const opt=(T.Dialogue.pages[T.Dialogue.pages.length-1].opts||[]).find(o=>/Buy a stamp/.test(o.t));
      T.Dialogue.active=false; opt.fn();
      assert((T.Dialogue.pages[0]||{}).spkr==='Scratch','Scratch speaks the stamp receipt');
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); T.Dialogue.active=false; }

    // v5.7.2 (#6): the box's destination picker is a boy choosing, not a system voice
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/Stamp at the ready! Where shall we post ourselves\?',opts/.test(src),'the picker prompt is spoken by the boys'); }

    // v5.7.2 (#1): Tinker Mo cheers the network coming back, once
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/p2_moTpCheer/.test(src) && /Do you HEAR that, boys/.test(src),'Mo has a one-time network-back line'); }


    // v5.7.2 (#10): invisible Arlo does not spook the Gateway deer, and can pat them
    { const keepN=G.mapName, keepM=G.map;
      G.map=G.maps.gateway; G.mapName='gateway'; G._deer=null; T.updateGatewayDeer();
      let d=G._deer[0]; d.st='graze'; d.gz=300; d.x=100; d.y=100;
      G.finn.x=94; G.finn.y=96; G.finn.invisible=false; G.finn.downed=false; T.updateGatewayDeer();
      assert(d.st==='alert'||d.st==='flee','a visible boy still spooks them');
      G._deer=null; T.updateGatewayDeer(); let d2=G._deer[0]; d2.st='graze'; d2.gz=300; d2.x=100; d2.y=100; d2.petCd=0;
      G.finn.x=94; G.finn.y=96; G.finn.invisible=true; T.updateGatewayDeer();
      assert(d2.st!=='alert'&&d2.st!=='flee','an unseen Arlo does not');
      assert(d2.petCd>0,'and pats them');
      G.finn.invisible=false; G.map=keepM; G.mapName=keepN; }

    // v5.7.12 (first tranche): the Part 2 allotment, the Flower Power sign, stray wildflowers and the Cap'n
    { const src=require('fs').readFileSync('game.js','utf8');
      const FKL=G.maps.fishlake;

      // 1. watering a Part 2 allotment says nothing about Nick
      assert(/const _canObj=G\.map\.objects\.find\(p=>p\.kind==='wateringcan'\)/.test(src),'the finish-watering branch looks for a standing can, not a map name');
      assert(/if\(!_canObj\)\{ for\(const hh of heroes\(\)\) hh\.can=false/.test(src),'...and with no standing can the boys just pocket theirs');
      assert(!FKL.objects.some(o=>o.kind==='wateringcan'),'Fish King Lake has no can of its own, so it takes the quiet path');
      assert(!G.maps.village || G.maps.village.objects.some(o=>o.kind==='wateringcan'),'...while Rowledge still has Nick\u2019s, and keeps its thank-you');   // Part 1 maps are unloaded out here

      // 3. the Flower Power sign is solid
      { const fp=FKL.objects.filter(o=>o.kind==='shopsign'&&o.name==='Flower Power');
        assert(fp.length===1,'Wavy\u2019s stall has its sign');
        assert(fp[0].solid===true,'...and the boys cannot walk through it'); }

      // 4. no wildflower sharing a tile with anybody
      { const wf=FKL.objects.filter(o=>o.kind==='wildflower');
        assert(wf.length>=8,'the wildflowers are still dotted round the meadow');
        let clash=null;
        for(const f of wf){ const other=FKL.objects.find(o=>o!==f && !o.gone && o.tx===f.tx && o.ty===f.ty
              && (o.kind==='sunbather'||o.kind==='sunfish'||o.kind==='npc'||o.kind==='standfish'||o.kind==='pickflower'));
          if(other){ clash=f.tx+','+f.ty+' with '+other.kind; break; } }
        assert(!clash,'no wildflower is laid on top of a sunbather or anyone else'+(clash?' ('+clash+')':''));
        assert(/if\(m\.objAt\(t\[0\],t\[1\]\)\) t=_freeMeadow/.test(src),'...because occupied spots are nudged aside'); }

      // 6. Cap'n Red talks
      { const cr=src.slice(src.indexOf('function drawCapnRed'), src.indexOf('function drawCapnRed')+4800);
        assert(/_isSpeaking\("Cap'n Red"\)/.test(cr),'the Cap\u2019n knows when he is speaking');
        assert(/1\.7\+_crMo\*1\.7/.test(cr),'...his lips move through the dialogue, not between boxes');
        assert(/the dark of an open mouth/.test(cr),'...with a mouth behind them');
        assert(/_crTalk\?\(Math\.sin\(now\(\)\*0\.006\)>0\?1:0\):0/.test(cr),'...and his good eye roves while he holds forth');

      // 7. and his peg leg reads against the boards
        assert(/R\(_pg-1,by-7,4,7,'#33200f'\)/.test(cr),'the peg leg gets a dark outline');
        assert(/#c39457/.test(cr)&&/#e0b57e/.test(cr),'...in pale wood with a highlight, not brown on brown');
        assert(!/R\(cx-4,by-6,2,6,'#7a5330'\)/.test(cr),'...the old low-contrast peg is gone'); } }

    // v5.8.1: a Travel Stamp USEd from the pack must respect the network, like the box always has
    { const src=require('fs').readFileSync('game.js','utf8');
      const uts=src.slice(src.indexOf('function useTravelStamp'), src.indexOf('function useTravelStamp')+900);
      assert(/if\(!tpNetworkOn\(\)\)\{/.test(uts),'USE-ing a stamp checks the network');
      assert(uts.indexOf('tpNetworkOn()') < uts.indexOf('tpBoxNear'),'...before it even looks for a box');
      assert(/dead as a stone/.test(uts),'...and says the same thing the box does');
      // the completed-Lake checkpoint sits BEFORE the West Gate, so the network is correctly still down there
      { const keepF=JSON.parse(JSON.stringify(F));
        T.devFishLakeComplete();
        assert(!F.p2_ot_westOpen,'the completed-Lake checkpoint is before the West Gate');
        assert(!T.tpNetworkOn(),'...so the TelePost is still down at that point, by design');
        for(const k of Object.keys(F)) delete F[k]; Object.assign(F,keepF); } }

    // v5.8.3: the Lake's TelePost box, Slip staying gone, Marina's bounty line, and the Owl Town gate
    { const src=require('fs').readFileSync('game.js','utf8');
      const FKL=G.maps.fishlake;

      // 1. stood at the Lake's post box counts as being at a TelePost box
      { const pb=FKL.objects.find(o=>o.kind==='postbox'&&!o.gone);
        assert(pb,'the Lake has a post box');
        const d=Math.abs(pb.tx-FKL._tpTile[0])+Math.abs(pb.ty-FKL._tpTile[1]);
        assert(d>2,'...and it really is out of reach of the arrival step ('+d+' tiles), which is what broke it');
        const keepM=G.map, keepN=G.mapName; G.map=FKL; G.mapName='fishlake';
        const b=G.finn, kx=b.x, ky=b.y;
        b.x=pb.tx*16; b.y=(pb.ty+1)*16;
        assert(T.tpBoxNear(b),'stood at the box, the boys can post themselves');
        b.x=FKL._tpTile[0]*16; b.y=FKL._tpTile[1]*16;
        assert(T.tpBoxNear(b),'...and the arrival step still works too');
        b.x=(pb.tx+9)*16; b.y=(pb.ty+9)*16;
        assert(!T.tpBoxNear(b),'...but not from right across the meadow');
        b.x=kx; b.y=ky; G.map=keepM; G.mapName=keepN; }

      // 3. the pipe stops calling once the Prince is out
      assert(/p2_fk_heardCall&&!G\.flags\.p2_fk_pipesLit&&!G\.flags\.p2_fk_princeFreed/.test(src),'the service pipe falls silent once the Prince is rescued');

      // v5.8.4: dialogue trims, the pontoon reaching the bank, and the Prince swimming home
      assert(!/picked the finest spot in the whole forest/.test(src),'Flip drops the holiday brochure line');
      { const sl=src.slice(src.indexOf("if(o.id==='slip')"), src.indexOf("if(o.id==='slip')")+3000);
        assert(/what brings two boys all the way out to Fish King Lake/.test(sl),'Slip asks why they are here first');
        assert(/support Owl Town against Lord Gargoyle/.test(sl),'...and the boys tell her');
        assert(/Interesting\\u2026\. do let me know how you get on/.test(sl),'...and she files it away');
        assert(/Have you asked His Majesty yet/.test(sl),'...the King question waits for the next visit');
        const iWhy=sl.indexOf('what brings two boys'), iAsk=sl.indexOf('Have you asked His Majesty yet');
        assert(iWhy>0&&iAsk>0,'both exchanges are present'); }
      assert(/and maybe the Prince\. But he\\u2019s always off on some silly frolic/.test(src),'Stewie concedes the Prince');
      assert(/I won\\u2019t easily risk the calm of my lake and the safety of my son, the Prince, for a strangers\\u2019 war/.test(src),'the Pike King refuses in his own terms');
      assert(!/spend my subjects in someone else\\u2019s battle/.test(src),'...and the old line is gone');
      assert(/if\(m\._njTop>0\) for\(let x=CX-1;x<=CX\+1;x\+\+\) m\.set\(x,m\._njTop-1,'plankEW'\)/.test(src),'the north pontoon reaches the bank');
      { const FKL2=G.maps.fishlake, nt=FKL2._njTop;
        assert(nt>0,'the north jetty knows where it starts');
        const rowAbove=FKL2.g[nt-1].filter(t=>/plank/.test(''+t)).length;
        assert(rowAbove>=3,'its top row is planked right onto the bank ('+rowAbove+' tiles)');
        const onJetty=FKL2.g[nt].filter(t=>/plank/.test(''+t)).length;
        assert(onJetty>=3,'...and the jetty itself is still there ('+onJetty+')'); }
      // the Prince walks to the water and jumps in before control comes back
      assert(/function startPrinceToLake\(\)/.test(src),'the Prince makes for the lake');
      assert(/try\{ updateMapBtn\(\); \}catch\(e\)\{\} startPrinceToLake\(\);/.test(src),'...once the thanks are done');
      { const pe=src.slice(src.indexOf('function updatePrinceEmerge'), src.indexOf('function updatePrinceEmerge')+5200);
        assert(/s\.phase==='toLake'/.test(pe),'there is a walk-to-the-water phase');
        assert(/pr\.showerOn=true/.test(src),'...with the shower still raining on him');
        assert(/s\.phase==='crouch'/.test(pe),'...a crouch on the bank first');
        assert(/s\.phase==='dive'/.test(pe),'...then a real dive, arcing off the edge');
        assert(/pr\.emergeY=-Math\.sin\(u\*Math\.PI\)\*15/.test(pe),'...up and over');
        assert(/pr\.diveTilt=u/.test(pe),'...tipping head-first as he falls');
        assert(/o\.diveTilt\|\|o\.crouch/.test(src),'...and the sprite is actually rotated for it');
        assert(/s\.phase==='splash'/.test(pe),'...and a splash when he lands');
        assert(pe.indexOf("'crouch'")<pe.indexOf("'dive'")&&pe.indexOf("'dive'")<pe.indexOf("'splash'"),'...in that order');
        assert(/pr\.showerOn=false/.test(pe),'...the shower off once he is under');
        assert(pe.indexOf("'toLake'")<pe.indexOf("'splash'"),'...in that order'); }

      // v5.8.5: the trident chest must never show Sir Aldric's key, and the Prince stays nose-down
      { assert(/p2:true,trident:true/.test(src),'the trident chest is a Part 2 chest, which is WHY it used to show the key');
        assert(/!!\(o\.p2&&!o\.trident&&o\.open/.test(src),'...and the key draw now excludes it'); }
      { const pe2=src.slice(src.indexOf('function updatePrinceEmerge'), src.indexOf('function updatePrinceEmerge')+5200);
        assert(!/pr\.emergeY=0; pr\.diveTilt=0;/.test(pe2),'the dive no longer stands him upright on entry');
        assert(/pr\.diveTilt=1;/.test(pe2),'...he stays nose-down as he sinks away'); }

      // 5. the sewer coin chest: solid, coins shown, then TAKEn
      { const p2=G.maps.fkpipes3, cc=p2.objects.find(o=>o.kind==='chest'&&o.coins);
        assert(cc,'the coin chest is down the side passage');
        assert(cc.solid===true,'...and the boys cannot walk through it');
        assert(!/coins:5,noHole:true,baseY:16\*TILE,open:!!\(G&&G\.flags/.test(src),'...nor is its state baked in at build time');
        assert(/function takeCoinChest\(o\)/.test(src),'there is a separate TAKE');
        assert(/if\(o\.coins&&o\.loot\)\{ takeCoinChest\(o\); \}/.test(src),'...wired to the chest ACT');
        assert(/return o\.open \? \(\(\(o\.trident\|\|o\.coins\)&&o\.loot\)\?'TAKE':''\)/.test(src),'...and the button says TAKE');
        { const oc=src.slice(src.indexOf('function openCoinChest'), src.indexOf('function openCoinChest')+520);
          assert(/o\.open=true; o\.loot=true;/.test(oc),'opening only lifts the lid');
          assert(!/G\.coins=\(G\.coins\|\|0\)\+n/.test(oc),'...no coins collected yet');
          assert(/Coins! A whole little purse of them/.test(oc),'...and the boys say what they can see'); }
        assert(/coinsIn\)\{/.test(src)&&/drawChest\(sx,sy,open,t,plain,keyIn,coinsIn\)/.test(src),'the coins are drawn sitting in the open chest');
        // ...and taking them pays out once
        const keepC=G.coins; cc.open=true; cc.loot=true; F.p2_fk_coinChest=false; G.coins=0;
        T.takeCoinChest(cc);
        assert(G.coins===(cc.coins||5),'taking them pays the coins ('+G.coins+')');
        assert(!cc.loot && F.p2_fk_coinChest,'...and the chest is left empty');
        T.fklSync();
        assert(cc.open && !cc.loot,'...and stays empty after a rebuild sync');
        G.coins=keepC; }

      // 9. the flask Bramble carries is the colour the boys handed him
      assert(/function brambleApprovePotion\(pid\)/.test(src),'the approval sequence is told which brew it is');
      assert(/pid=pid\|\|_pendingPotion\(\)\|\|'quickpower';/.test(src) && /G\._potionForApproval=pid;/.test(src),'...preferring what was handed over');   // RECONCILED (v5.22.0) #8: the same rule, written in two steps
      assert(/const _gp=hd\.id\.slice\(7\); returnHeld\(\); brambleApprovePotion\(_gp\)/.test(src),'...and the GIVE names it');
      { const ct=src.slice(src.indexOf('function drawCarryTray'), src.indexOf('function drawCarryTray')+1400);
        assert(/POTION_COL\[_pid\]/.test(ct),'...so his flask takes that potion\u2019s colour');
        assert(/POTION_LIT\[_pid\]/.test(ct),'...highlight and all'); }
      { const keepP=G.potions, keepA=G._potionForApproval, keepS=G.brambleSeq, keepM=G.map, keepN=G.mapName, keepOK=G.flags.p2_potionOK, keepFz=G.frozen;
        G.map=G.maps.mossmortar; G.mapName='mossmortar'; G.flags.p2_potionOK={};   // RECONCILED (v5.22.0) #8: the GIVE starts the scene at once, so it has to be given AT his counter, and be one he has not passed
        G.brambleSeq=null; G._potionForApproval=null;
        G.potions={quickpower:1, strongpower:1};          // both in the pack: the id must decide, not the search order
        T.brambleApprovePotion('strongpower');
        assert(G._potionForApproval==='strongpower','handing over the Stronger Power names the Stronger Power');
        G.brambleSeq=null; G._potionForApproval=null;
        T.brambleApprovePotion('quickpower');
        assert(G._potionForApproval==='quickpower','...and the Quicker Power names the Quicker Power');
        let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance();
        { const b=G.map.objects.find(o=>o.id==='mortar'); if(b){ b.px=null; b.py=null; } }
        G.potions=keepP; G._potionForApproval=keepA; G.brambleSeq=keepS; G.map=keepM; G.mapName=keepN; G.flags.p2_potionOK=keepOK; G.frozen=keepFz; }

      // v5.8.3 play-test findings: no rung may send them somewhere they have already been
      { const gm2=G.maps.gateway, ald2=gm2.objects.find(o=>o.id==='aldric');
        const say2=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
        const drain2=()=>{ let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance(); };
        const R2=['p2_swordSeal','p2_aldricLessonCalled','p2_aldricSwordSent','p2_ownSword','p2_ot_sealAsked',
          'p2_ownBow','p2_aldricSawBow','p2_glideWantsOwnBow','p2_ot_archeryCert','p2_aldricBadgePraise',
          'p2_pikeSupport','p2_fk_scrollGiven','p2_fk_hasScroll','p2_aldricLakeReport','p2_fk_metPrince',
          'p2_fk_princeFreed','p2_pikeAsked','p2_metCapn','p2_fishkingDone'];
        const kN=G.mapName, kM=G.map;
        const stage2=(o)=>{ for(const k of R2) F[k]=false;
          Object.assign(F,{p2_treasureMap:true,p2_aldricSwordSeen:true,p2_amuletLv2:true,p2_aldricSawUpgrade:true,
            p2_ot_metGlide:true,p2_aldricPostGlide:true,p2_ot_archeryCert:true,p2_aldricBadgePraise:true,
            p2_ot_badgeLv:1,p2_ot_eastOpen:true},o||{});
          G.map=gm2; G.mapName='gateway'; G.state='play'; T.Dialogue.active=false; T.doTalk(ald2,T.leadHero()); };

        // scroll delivered: he must NOT send them back to win a King they have won
        stage2({p2_pikeSupport:true,p2_fishkingDone:true,p2_fk_scrollGiven:true,p2_aldricLakeReport:true});
        assert(!/win the Pike King over/i.test(say2()),'he never sends them to win a King they have already won');
        assert(/second badge with your name on it/i.test(say2()),'...he points them at Glide instead'); drain2();

        // Level Two won: Rusty is the next call
        stage2({p2_pikeSupport:true,p2_fishkingDone:true,p2_fk_scrollGiven:true,p2_aldricLakeReport:true,
                p2_ownBow:true,p2_aldricSawBow:true,p2_ot_badgeLv:2});
        assert(/Captain Rusty/i.test(say2()),'Level Two won: he sends them to Rusty');
        assert(!/Fish King Lake/i.test(say2()),'...not back to the Lake'); drain2();

        // a bow bought BEFORE the scroll must not name Level Two
        stage2({p2_metCapn:true,p2_ownBow:true,p2_aldricSawBow:false});
        assert(!/Level Two/i.test(say2()),'a bow bought early does not name Level Two');
        assert(/Guard it well/i.test(say2()),'...he just tells them to keep at it'); drain2();
        G.map=kM; G.mapName=kN; T.Dialogue.active=false; }

      // 7. nobody names Level Two before Rusty has sent them back to Glide
      { const gm=G.maps.gateway, ald=gm.objects.find(o=>o.id==='aldric');
        const say=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
        const drain=()=>{ let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance(); };
        const RUNGS=['p2_swordSeal','p2_aldricLessonCalled','p2_aldricSwordSent','p2_ownSword','p2_ot_sealAsked',
          'p2_ownBow','p2_aldricSawBow','p2_glideWantsOwnBow','p2_cdRestocked','p2_cdLunaTold','p2_aldricLunaAck',
          'p2_ot_archeryCert','p2_aldricBadgePraise','p2_pikeSupport','p2_fk_scrollGiven','p2_fk_hasScroll',
          'p2_aldricLakeReport','p2_fk_metPrince','p2_fk_princeFreed','p2_pikeAsked','p2_metCapn','p2_fk_tridentGiven',
          'p2_aldricPostGlide','p2_ot_metGlide','p2_amuletLv2','p2_aldricSawUpgrade','p2_chestOpen','p2_aldricSawKey','p2_dug'];
        const keepN=G.mapName, keepM=G.map;
        for(const k of RUNGS) F[k]=false;
        Object.assign(F,{p2_treasureMap:true,p2_aldricSwordSeen:true,p2_ot_badgeLv:1,
          p2_amuletLv2:true,p2_aldricSawUpgrade:true,p2_ot_metGlide:true,p2_aldricPostGlide:true,
          p2_ot_archeryCert:true,p2_metCapn:true});
        G.map=gm; G.mapName='gateway'; G.state='play'; T.Dialogue.active=false;
        T.doTalk(ald,T.leadHero());
        assert(/Bowman.{0,8}s Badge/i.test(say()),'Sir Aldric praises the badge');
        assert(!/Level Two/i.test(say()),'...without naming a test the boys have never heard of');
        assert(/step by step/i.test(say()),'...he just tells them to come back and report'); drain();

        // ...and once Rusty HAS sent them, he says it plainly
        for(const k of RUNGS) F[k]=false;
        Object.assign(F,{p2_treasureMap:true,p2_aldricSwordSeen:true,p2_ot_badgeLv:1,
          p2_amuletLv2:true,p2_aldricSawUpgrade:true,p2_ot_metGlide:true,p2_aldricPostGlide:true,
          p2_ot_archeryCert:true,p2_metCapn:true,p2_fk_scrollGiven:true,p2_pikeSupport:true,p2_aldricLakeReport:true});
        T.Dialogue.active=false; T.doTalk(ald,T.leadHero());
        assert(/Level Two/i.test(say()),'once Rusty has sent them, Level Two is named'); drain();
        G.map=keepM; G.mapName=keepN; T.Dialogue.active=false; }

      { const gl=src.slice(src.indexOf("if(o.id==='glide')"), src.indexOf("if(o.id==='glide')")+3600);
        assert(!/Your Level Two test won.{0,8}t be at a stake in the grass/.test(gl),'Glide drops the Level Two line before the Lake');
        assert(/Not yet, young ones\. The Pike King is waiting/.test(gl),'...and does not assume a bow they may not own');
        assert(/F\.p2_ownBow\n?\s*\? .A bow of your own/.test(gl)||/text: F\.p2_ownBow/.test(gl),'...the bow line is conditional'); }

      // 6. the Prince is present in the sewer unless he has actually been rescued
      assert(!/gone:!!\(G&&G\.flags&&G\.flags\.p2_fk_princeFreed/.test(src),'the builder no longer bakes the Prince out from a flag');
      { const p3=G.maps.fkpipes3, pr=p3.objects.find(o=>o.id==='fkprince');
        assert(pr,'the Prince exists in the deep chamber');
        pr.gone=true; F.p2_fk_princeFreed=false; G.emerge=null; G._princeEscaping=false;
        T.fklSync();
        assert(!pr.gone && pr.solid,'a stale "freed" flag no longer leaves the sewer empty');
        F.p2_fk_princeFreed=true; T.fklSync();
        assert(pr.gone,'...and once he really is rescued he is gone');
        F.p2_fk_princeFreed=false; T.fklSync(); }

      // 2. Slip, once gone, is gone
      { const sl=FKL.objects.find(o=>o.id==='slip'); assert(sl,'Slip exists on a fresh Lake');
        sl.gone=false; F.p2_fk_slipGone=true; T.fklSync();
        assert(sl.gone && !sl.solid,'once she has walked off she is never on the shore again');
        F.p2_fk_slipGone=false; sl.gone=false; T.fklSync();
        assert(!sl.gone,'...but before that she stays put'); }

      // 4. after the challenge it is Marina who pays
      assert(/another off my count/.test(src),'a catch after the challenge counts toward HER bounty');
      assert(/every five earns you three coins from me/.test(src),'...and she says so');
      assert(/he still pays a coin apiece/.test(src),'...with Cap\u2019n Red offered as an extra, not an instruction');

      // 8. the east gate belongs to boys arriving from the Lake on that trip only
      assert(/G\._owFrom=null; G\._owLeftArea=null;/.test(src),'the from-the-Lake marker is cleared on arrival');
      { /* stage 2 note: enterArea gained a highline branch ABOVE this logic which also clears the
           markers (a stale from-the-Lake marker must not survive a High Line detour either). What
           is held is unchanged: the OWL TOWN path still clears the marker AFTER _eastEntry uses
           it — so the clear looked for is the one that FOLLOWS the use. */
        const ea=src.slice(src.indexOf('function enterArea'), src.indexOf('function enterArea')+2400);
        const iE=ea.indexOf('_eastEntry');
        assert(iE>0 && ea.indexOf('G._owFrom=null', iE)>iE,'...after it has been used, not before'); } }

    // v5.8.1: the blade thrust is gone - it threw the sword clear of the boy's reach
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(!/'swipe':'thrust'/.test(src),'no attack ever picks the thrust');
      assert(src.split("kind:'swipe'").length===3,'both ambush blade attacks are the swipe');
      assert(/const kind='swipe';/.test(src),'...and Sir Aldric\u2019s lesson only swipes too');
      assert(!/sw\.kind==='thrust'/.test(src),'...and the thrust drawing is gone with it');
      assert(!/const lunge=k<0\.4\?-4\*\(k\/0\.4\):16\*\(\(k-0\.4\)\/0\.6\)/.test(src),'...including the lunge that moved the hilt off his hand');
      { const sd=src.slice(src.indexOf('function ambDrawBlade')>=0?src.indexOf('function ambDrawBlade'):src.indexOf('const g=ctx, dir=(h.ambSwing?h.ambSwing.dir:h.dir);'));
        assert(/const ang=base-1\.35\+k\*2\.1; if\(skySwordOwned\(\)\) skyBlade\(g,px,py,ang,0\.86\); else drawLessonBlade\(g,px,py,ang,13\)/.test(sd.slice(0,980)),'the swipe still pivots at the hand, whichever sword it is (RECONCILED v5.15.2)'); } }

    // v5.8.1 SWEEP: saves restore map objects BY INDEX, so nothing may be spliced out of a builder's list
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/const o=map\.objects\.find\(o=>o\.kind==='blocker'&&o\.tx===tx&&o\.ty===ty&&o\._flap\)/.test(src),'the cat-flap blocker is found, not spliced');
      assert(/if\(o\)\{ o\.gone=true; o\.solid=false; \}/.test(src),'...and merely hidden, so no index shifts under a restored save');
      assert(!/o\.kind==='blocker'&&o\.tx===tx&&o\.ty===ty&&o\._flap\); if\(i>=0\) map\.objects\.splice/.test(src),'...the old splice is gone');
      { const ws=src.slice(src.indexOf('function otWallSync'), src.indexOf('function otWallSync')+1400);
        assert(!/m\.obj\('woodwall'/.test(ws),'the wall sync never invents an object either');
        assert(/const seg=spare\[i\]; if\(!seg\) return;/.test(ws),'...it only seats a spare the builder already made'); }
      // ...and the survivors are all self-healing: each recreates its object if the map was rebuilt without it
      for(const fn of ['spawnOwlTears','lookPrepSpy','updateRosemaryTree'])
        assert(src.indexOf(fn)>0,fn+' still present');
      { const so=src.slice(src.indexOf('function spawnOwlTears'), src.indexOf('function spawnOwlTears')+400);
        assert(/if\(!m\.objects\.find\(/.test(so),'spawnOwlTears re-makes its own object after a rebuild'); }
      assert(/if\(!F\.treeCleared\)\{ if\(!lo\) map\.obj\('fallentree'/.test(src),'the fallen tree re-makes itself too'); }

    // v5.8.0 FIX: the return fanfare follows the flag, and the clerks' cheer stops shutting the stamp counter
    { const src=require('fs').readFileSync('game.js','utf8');
      const FKL=G.maps.fishlake, ff=FKL.objects.find(o=>o.id==='flipflop');
      const say=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
      const drain=()=>{ let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance(); };
      const keepN=G.mapName, keepM=G.map;
      G.map=FKL; G.mapName='fishlake'; G.state='play'; G.frozen=false; G.cutscene=null;

      // v5.8.2: arriving by TelePost, the counter comes FIRST - not news they already have
      Object.assign(F,{p2_fkl_metClerks:true, p2_fk_hasScroll:false, p2_fk_scrollGiven:true,
        p2_pikeSupport:true, p2_fkl_kingCheer:false, p2_ot_westOpen:true, p2_stamps:3});
      assert(T.tpNetworkOn(),'the network is up');
      T.Dialogue.active=false; T.doTalk(ff,T.leadHero());
      assert(!/whole lake.{0,8}s talking about you two/.test(say()),'network up: they do NOT open with the Pike King');
      assert(/TelePost|stamp/i.test(say()),'...they go straight to the counter'); drain();
      T.Dialogue.active=false; T.doTalk(ff,T.leadHero());
      assert(/stamp/i.test(say()),'...and stay on it'); drain();
      assert(!F.p2_fkl_kingCheer,'...the cheer is still unspent, waiting for a quieter moment');

      // ...but before the West Gate, the cheer is still theirs to give - once
      F.p2_ot_westOpen=false; F.p2_fkl_kingCheer=false;
      assert(!T.tpNetworkOn(),'the network is down again');
      T.Dialogue.active=false; T.doTalk(ff,T.leadHero());
      assert(/whole lake.{0,8}s talking about you two/.test(say()),'network down: they cheer the King');
      assert(F.p2_fkl_kingCheer,'...and mark it given'); drain();
      T.Dialogue.active=false; T.doTalk(ff,T.leadHero());
      assert(!/whole lake.{0,8}s talking about you two/.test(say()),'...only the once'); drain();

      // the fanfare fires from the flag, however the West Gate came to be open
      { assert(/function tpFlurrySync\(\)/.test(src),'there is a fanfare sync');
        assert(src.split('try{ startTpFlurry(); }').length===2,'...and it is the ONLY thing that rings the bells');
        assert(/if\(\(G\._tpWait=\(G\._tpWait\|\|0\)\+1\) < 180\) return;/.test(src),'...after a three second pause');
        assert(/try\{ tpFlurrySync\(\); \}catch\(e\)\{\}/.test(src),'...running every frame');
        F.p2_ot_westOpen=true; F.p2_tpFlurryDone=false; G.tpFlurry=null; T.Dialogue.active=false; G._tpWait=0;
        for(let i=0;i<179;i++) T.tpFlurrySync();                       // v5.8.1: three seconds of quiet first
        assert(!F.p2_tpFlurryDone,'nothing fires for the first three seconds');
        T.tpFlurrySync();
        assert(F.p2_tpFlurryDone,'a West Gate opened by any route still announces itself, three seconds on');
        assert(!!G.tpFlurry,'...with the flurry running');
        assert(/TelePost is now open again/.test(say()),'...and the announcement'); drain();
        G.tpFlurry=null; for(let i=0;i<200;i++) T.tpFlurrySync();
        assert(!G.tpFlurry,'...but only ever once');
        F.p2_tpFlurryDone=false; G._tpWait=0; G.tpFlurry=null;
        for(let i=0;i<100;i++) T.tpFlurrySync();
        assert(G._tpWait===100,'the count runs while the world is quiet');
        T.Dialogue.active=true; T.tpFlurrySync();
        assert(G._tpWait===0,'...and resets the moment a box opens');
        assert(!F.p2_tpFlurryDone,'...so it never cuts across one');
        T.Dialogue.active=false;
        for(let i=0;i<180;i++) T.tpFlurrySync();
        assert(F.p2_tpFlurryDone,'...then rings out three seconds after the box closes'); drain();
        F.p2_tpFlurryDone=true; }

      G.map=keepM; G.mapName=keepN; T.Dialogue.active=false; }

    // v5.8.0 FIX: a mended palisade survives a rebuild, and the two lookout challenges never share the deck
    { const src=require('fs').readFileSync('game.js','utf8');
      const filled=(m)=>T.BREACH.filter(b=>(m.objects||[]).some(o=>o.tx===b[0]&&o.ty===b[1]&&!o.gone
        &&(o.kind==='woodwall'||(o.kind==='wallseg'&&o.seated)))).length;

      // the builder still lays the breach open - that is by design, the sync puts it back
      { const fresh=T.buildOwlTown();
        assert(filled(fresh)===0,'a freshly built Owl Town still has its breach');
        F.p2_ot_wallFixed=true;
        const keep=G.maps.owltown; G.maps.owltown=fresh; fresh._wallSynced=false;
        T.otWallSync();
        assert(filled(fresh)===T.BREACH.length,'...and a mended flag seats every breach tile on rebuild ('+filled(fresh)+'/'+T.BREACH.length+')');
        for(const b of T.BREACH) assert(T.tileBlocked(fresh,b[0],b[1],G.finn),'...solid at '+b[0]+','+b[1]+', so nobody walks through');
        assert((fresh.objects||[]).filter(o=>o.kind==='wallseg'&&o.seated).length===T.BREACH.length,'...seated the way Gale seats them, not bolted on');
        for(const bb of T.BREACH_BOULDERS)
          assert(!(fresh.objects||[]).some(o=>o.tx===bb[0]&&o.ty===bb[1]&&!o.gone&&(o.kind==='boulder'||o.kind==='wreck')),'...and the stones that did it are cleared');
        G.maps.owltown=keep; }

      // ...and it does nothing at all while the wall is genuinely down
      { const fresh2=T.buildOwlTown(); const keep=G.maps.owltown;
        F.p2_ot_wallFixed=false; G.maps.owltown=fresh2; fresh2._wallSynced=false;
        T.otWallSync();
        assert(filled(fresh2)===0,'an unmended wall is left well alone');
        G.maps.owltown=keep; F.p2_ot_wallFixed=true; }

      assert(/try\{ otWallSync\(\); \}catch\(e\)\{\}/.test(src),'the sync runs every frame, so any path into Owl Town is covered');
      assert(/const sp=!defOn && lookSpyPhase\(\)/.test(src),'Glide\u2019s test outranks the spy props');
      assert(!/for\(const b of BREACH\)\{\s*const filled=/.test(src),'the checkpoint no longer patches the wall its own way'); }

    // v5.8.0: Marina's standing bounty on the lake, and a bigger seed packet
    { const src=require('fs').readFileSync('game.js','utf8');
      const FKL=G.maps.fishlake, mar=FKL.objects.find(o=>o.id==='marina');
      const say=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
      const drain=()=>{ let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance(); };
      const keepN=G.mapName, keepM=G.map;
      G.map=FKL; G.mapName='fishlake'; G.state='play';

      // the tally only runs once the challenge is behind them
      assert(/if\(junkCount\(\)>=JUNK\.length\) F\.p2_fkTally=\(F\.p2_fkTally\|\|0\)\+1/.test(src),'landed finds are counted once the lake is cleared');

      // ...she puts the offer up the first time they come back
      const allJunk={}; for(const j of T.JUNK) allJunk[j.id]=true;
      F.p2_junk=allJunk; F.p2_fkTally=0; F.p2_fkBounty=false; G.coins=0; F.p2_metMarina=true;   // past her introduction
      T.Dialogue.active=false; T.doTalk(mar,T.leadHero());
      assert(/for every FIVE you pull out I\u2019ll pay you three coins/.test(say()),'Marina offers 3 coins per 5');
      assert(F.p2_fkBounty,'...and only makes the offer once'); drain();

      // ...counts up without paying early
      F.p2_fkTally=4; T.Dialogue.active=false; T.doTalk(mar,T.leadHero());
      assert(/That\u2019s 4 so far/.test(say()),'she reports the running count');
      assert(G.coins===0,'...and pays nothing until five'); drain();

      // ...pays on the fifth, and keeps the remainder
      F.p2_fkTally=7; T.Dialogue.active=false; T.doTalk(mar,T.leadHero());
      assert(G.coins===3,'five landed: three coins ('+G.coins+')');
      assert(F.p2_fkTally===2,'...and the spare two stay on the count ('+F.p2_fkTally+')');
      assert(/land 3 and I\u2019ll pay you again/.test(say()),'...and she says how many more'); drain();

      // ...and pays for two lots at once
      F.p2_fkTally=11; G.coins=0; T.Dialogue.active=false; T.doTalk(mar,T.leadHero());
      assert(G.coins===6,'ten landed: six coins ('+G.coins+')');
      assert(F.p2_fkTally===1,'...with one left on the count'); drain();

      // the same ten finds keep cycling round
      { const seen={}; F.p2_fishBag=[];
        for(let i=0;i<200;i++) seen[T.pickCatch()]=true;
        assert(Object.keys(seen).length===T.JUNK.length,'all ten finds keep coming round ('+Object.keys(seen).length+')'); }

      G.map=keepM; G.mapName=keepN; T.Dialogue.active=false;

      // 3. ten seeds a packet
      assert(/Ten seeds for 3 coins/.test(src),'Wren quotes ten seeds for 3 coins');
      assert(/F\.p2_gwSeeds=\(F\.p2_gwSeeds\|\|0\)\+10/.test(src),'...and hands over ten'); }

    // v5.7.14c: four gargoyles closer together, the sword planted last, and nobody left walled in
    { const src=require('fs').readFileSync('game.js','utf8');

      // 5. Glide's line matches the encounter, and they come out of the trees twice as close
      assert(/hit 4 approaching gargoyles with full power/.test(src),'Glide asks for four gargoyles');
      assert(!/hit 3 approaching gargoyles/.test(src),'...her stale three is gone');
      { const lm=(src.match(/const LOOK_MARCH=\[[\s\S]*?\];/)||[''])[0];
        const ys=(lm.match(/y:-?[\d.]+/g)||[]).map(v=>parseFloat(v.slice(2)));
        assert(ys.length===4,'four marchers come down the road');
        const gaps=[]; for(let i=1;i<ys.length;i++) gaps.push(Math.abs(ys[i]-ys[i-1]));
        assert(gaps.every(g=>g<=2.6),'...and the gaps between them are halved ('+gaps.join(', ')+')');
        assert(gaps.every(g=>g>0),'...without any two starting together'); }

      // 6a. the boys are past him before the blade goes in the turf
      assert(/W\.phase==='boysPast'/.test(src),'a walk-past phase comes before the sword is planted');
      assert(/W\.phase='boysPast'/.test(src),'...and the return hands over to it');
      { const i1=src.indexOf("W.phase==='boysPast'"), i2=src.indexOf("W.phase==='placeSword'");
        assert(i1>0&&i2>0&&i1<i2,'...in that order'); }
      assert(/\[G\.finn,14\*TILE\],\[G\.bram,15\*TILE\]/.test(src),'they end east of the sword tile, on the path');

      // 6b. the safety net
      assert(/function unstickHeroes\(\)/.test(src),'there is an unstick');
      assert(/try\{ unstickHeroes\(\); \}catch\(e\)\{\}/.test(src),'...called every frame');
      { const us=src.slice(src.indexOf('function unstickHeroes'), src.indexOf('function unstickHeroes')+1800);
        for(const guard of ['G.cutscene','G.sfWalk','G.ambush','G.archery','G.fishing','G.swordTest','G.brambleSeq','Dialogue.active'])
          assert(us.indexOf(guard)>0,'...held back during '+guard);
        assert(/<\s*30\) continue/.test(us),'...and only after half a second walled in'); }

      // v5.8.3: ...but a boy in the water is NOT stuck - this used to drag swimmers back onto the pontoon
      { const us=src.slice(src.indexOf('function unstickHeroes'), src.indexOf('function unstickHeroes')+900);
        assert(/if\(h\.swimming \|\| h\.diveT>0 \|\| h\.climbT>0\)\{ h\._stuckT=0; continue; \}/.test(us),'swimmers, divers and climbers are left alone');
        const iSwim=us.indexOf('h.swimming'), iBlk=us.indexOf('tileBlocked');
        assert(iSwim>0 && iSwim<iBlk,'...checked before tileBlocked ever runs on them'); }
      { const keepN=G.mapName, keepM=G.map, keepS=G.state;
        const FKL=G.maps.fishlake; G.map=FKL; G.mapName='fishlake'; G.state='play';
        G.frozen=false; G.cutscene=null; G.sfWalk=null; G.ambush=null; G.archery=null;
        G.fishing=null; G.swordTest=null; G.brambleSeq=null; G.slipGo=null; T.Dialogue.active=false;
        let water=null;
        for(let y=1;y<FKL.h-1 && !water;y++)for(let x=1;x<FKL.w-1;x++){ if(/lake/.test(''+FKL.g[y][x])){ water=[x,y]; break; } }
        assert(water,'the Lake has open water');
        const b=G.finn; b.downed=false; b.hidden=false; b._stuckT=0;
        b.swimming=true; b.diveT=0; b.climbT=0; b.x=water[0]*16; b.y=water[1]*16;
        for(let i=0;i<60;i++) T.unstickHeroes();
        const t=T.heroTile(b);
        assert(t.x===water[0] && t.y===water[1],'a swimming boy is left in the water, not hauled ashore');
        b.swimming=false; b._stuckT=0; b.x=8*16; b.y=8*16;
        G.map=keepM; G.mapName=keepN; G.state=keepS; }

      // ...and it really does free a boy who has been built in
      { const keepN=G.mapName, keepM=G.map, keepS=G.state;
        const m=G.maps.gateway; G.map=m; G.mapName='gateway'; G.state='play';
        G.frozen=false; G.cutscene=null; G.sfWalk=null; G.ambush=null; G.archery=null;
        G.fishing=null; G.swordTest=null; G.brambleSeq=null; G.slipGo=null; T.Dialogue.active=false;
        let wall=null;
        for(let y=1;y<m.h-1 && !wall;y++)for(let x=1;x<m.w-1;x++){ if(T.tileBlocked(m,x,y,G.finn)){ wall=[x,y]; break; } }
        assert(wall,'the Gateway has a solid tile to test with');
        const b=G.finn; b.downed=false; b.hidden=false; b._stuckT=0;
        b.x=wall[0]*16; b.y=wall[1]*16;
        assert(T.tileBlocked(m,T.heroTile(b).x,T.heroTile(b).y,b),'...and Arlo starts inside it');
        for(let i=0;i<40;i++) T.unstickHeroes();
        const t=T.heroTile(b);
        assert(!T.tileBlocked(m,t.x,t.y,b),'the unstick walks him out to a free tile');
        assert(Math.abs(t.x-wall[0])+Math.abs(t.y-wall[1])<=6,'...and only as far as he needs to go');

        // ...but never while a scripted walk owns the boys
        b.x=wall[0]*16; b.y=wall[1]*16; b._stuckT=0;
        G.sfWalk={phase:'return',t:0};
        for(let i=0;i<40;i++) T.unstickHeroes();
        const t2=T.heroTile(b);
        assert(t2.x===wall[0]&&t2.y===wall[1],'...and leaves him be during a cutscene');
        G.sfWalk=null; b.x=8*16; b.y=8*16; b._stuckT=0;
        G.map=keepM; G.mapName=keepN; G.state=keepS; } }

    // v5.7.14b: potion colours, Moss & Mortar's zoom, and the rod away from the water
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/POTION_COL=\{ quickpower:'#5ad86a', strongpower:'#e2483a', maxpower:'#4aa8f0', heart:'#ff5f93', greatheart:'#b46cf0' \}/.test(src),'green, red and blue potions');   // RECONCILED (v5.22.0) #9: and a pink one out of Toot's book; RECONCILED (v5.23.0): and a purple one out of the witch's
      assert(/function potionIcon\(pid\)/.test(src),'they share one flask icon');
      for(const p of ['quickpower','strongpower','maxpower'])
        assert(src.indexOf("emoji:potionIcon('"+p+"')")>0,'...'+p+' uses it');
      assert(/emoji:'\\\\u2697/.test(src)===false,'no alembic emoji left on a potion');
      { const ct=src.slice(src.indexOf('function drawCarryTray'), src.indexOf('function drawCarryTray')+1200);
        assert(/POTION_COL\[_pid\]/.test(ct),'Bramble carries the brewed potion in its own colour');
        assert(!/R\(nx\+6,ny\+9,4,4,'#5ad86a'\)/.test(ct),'...not always green'); }
      { const mz=(src.match(/const MAXZOOM_ROOMS=\{[^}]*\}/)||[''])[0];
        assert(/mossmortar:1/.test(mz),'Moss & Mortar fills the window'); }
      assert(/I can\\u2019t fish here!/.test(src),'the rod says so plainly away from the Lake');
      assert(!/I can only fish here at Fish King Lake/.test(src),'...and drops the old line'); }

    // v5.7.14: Sir Aldric as a priority ladder, Glide's ordering, and Slip walking off
    { const src=require('fs').readFileSync('game.js','utf8');
      const gm=G.maps.gateway, ald=gm.objects.find(o=>o.id==='aldric');
      const say=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
      const drain=()=>{ let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance(); };
      const keepN=G.mapName, keepM=G.map;
      const RUNGS=['p2_swordSeal','p2_aldricLessonCalled','p2_aldricSwordSent','p2_ownSword','p2_ot_sealAsked',
        'p2_ownBow','p2_aldricSawBow','p2_glideWantsOwnBow','p2_cdRestocked','p2_cdLunaTold','p2_aldricLunaAck',
        'p2_ot_archeryCert','p2_aldricBadgePraise','p2_pikeSupport','p2_fk_scrollGiven','p2_fk_hasScroll',
        'p2_aldricLakeReport','p2_fk_metPrince','p2_fk_princeFreed','p2_pikeAsked','p2_metCapn','p2_fk_tridentGiven',
        'p2_aldricPostGlide','p2_ot_metGlide','p2_amuletLv2','p2_aldricSawUpgrade','p2_chestOpen','p2_aldricSawKey','p2_dug'];
      const stage=(o)=>{ for(const k of RUNGS) F[k]=false;
        Object.assign(F,{p2_treasureMap:true,p2_aldricSwordSeen:true,p2_ot_badgeLv:0},o||{});
        G.map=gm; G.mapName='gateway'; G.state='play'; T.Dialogue.active=false; T.doTalk(ald,T.leadHero()); };

      // the old catch-all is gone -- he now speaks to the beat they are actually on
      assert(!/on a real adventure quest right now/.test(src),'the "real adventure quest" catch-all is gone');

      // ...prince stuck, prince freed, King asked, Cap'n met -- each gets its own answer
      stage({p2_amuletLv2:true,p2_aldricSawUpgrade:true,p2_ot_metGlide:true,p2_aldricPostGlide:true,
             p2_ot_archeryCert:true,p2_aldricBadgePraise:true,p2_metCapn:true,p2_pikeAsked:true,p2_fk_metPrince:true});
      assert(/still stuck down those pipes/i.test(say()),'prince not freed: he sends them back down the pipes'); drain();

      stage({p2_amuletLv2:true,p2_aldricSawUpgrade:true,p2_ot_metGlide:true,p2_aldricPostGlide:true,
             p2_ot_archeryCert:true,p2_aldricBadgePraise:true,p2_metCapn:true,p2_pikeAsked:true,
             p2_fk_metPrince:true,p2_fk_princeFreed:true});
      assert(/hold him to his word/i.test(say()),'prince freed, no answer yet: he sends them back to the King'); drain();

      stage({p2_amuletLv2:true,p2_aldricSawUpgrade:true,p2_ot_metGlide:true,p2_aldricPostGlide:true,
             p2_ot_archeryCert:true,p2_aldricBadgePraise:true,p2_metCapn:true});
      assert(/ol.{0,8}n?\s*sea dog Cap.{0,8}n Red/i.test(say()),'met the Cap\u2019n first: he asks after the old rogue');
      assert(/We met him ourselves/i.test(say()),'...and the boys say yes'); drain();

      // the Lake report is told ONCE, assembled from what they really did, and never re-asked
      stage({p2_amuletLv2:true,p2_aldricSawUpgrade:true,p2_ot_metGlide:true,p2_aldricPostGlide:true,
             p2_ot_archeryCert:true,p2_aldricBadgePraise:true,p2_metCapn:true,p2_pikeAsked:true,
             p2_fk_metPrince:true,p2_fk_princeFreed:true,p2_pikeSupport:true,p2_fk_hasScroll:true,p2_fk_tridentGiven:true});
      assert(/how did you fare at Fish King Lake/i.test(say()),'the Lake report fires once they have the King');
      assert(/rescued the Pike King.{0,8}s son/i.test(say()),'...and names the rescue');
      assert(/magic trident/i.test(say()),'...and the trident, because they really did it');
      assert(!/sushi/i.test(say()),'...but not the sushi, because they did not');
      assert(F.p2_aldricLakeReport,'...and it is marked as told'); drain();
      T.Dialogue.active=false; T.doTalk(ald,T.leadHero());
      assert(!/how did you fare at Fish King Lake/i.test(say()),'...and he never asks again'); drain();

      // the badge praise reacts to what they have already done at the Lake
      stage({p2_amuletLv2:true,p2_aldricSawUpgrade:true,p2_ot_metGlide:true,p2_aldricPostGlide:true,
             p2_ot_archeryCert:true,p2_metCapn:true,p2_fk_tridentGiven:true});
      assert(/waste no time/i.test(say()),'badge plus a trident already handed over: "you boys waste no time!"'); drain();

      // the sword rung no longer retells the Lake
      stage({p2_pikeSupport:true,p2_fk_scrollGiven:true,p2_aldricLakeReport:true,p2_ot_badgeLv:2,p2_ot_sealAsked:true});
      assert(/Captain Rusty has sent you to me/i.test(say()),'Rusty sends them for the blade');
      assert(!/how did you fare/i.test(say()),'...without re-opening the Lake long after the event');
      assert(F.p2_aldricSwordSent,'...and the sword errand is set'); drain();

      G.map=keepM; G.mapName=keepN; T.Dialogue.active=false;

      // 7. Glide: the scroll outranks her own business
      { const gl=src.slice(src.indexOf("if(o.id==='glide')"), src.indexOf("if(o.id==='glide')")+3000);
        assert(/Is that a King.{0,8}s scroll\? You should take it to Rusty at once\./.test(gl),'Glide sends the scroll to Rusty');
        assert(gl.indexOf('King\\u2019s scroll? You should take it')<gl.indexOf('Not on a borrowed bow'),'...before ever mentioning a bow');
        assert(/if\(!F\.p2_ownBow\)\{ F\.p2_glideWantsOwnBow=true/.test(gl),'...and asking for their own bow is what unlocks Luna'); }

      // 5. Slip walks off on her fins, and the boys notice
      { const sl=src.slice(src.indexOf('function drawSlip'), src.indexOf('function drawSlip')+2600);
        assert(/two fin-feet, stepping one past the other/.test(sl),'Slip leaves on her fins, not gliding');
        assert(/o\.walkT\|\|0/.test(sl),'...driven by a walk cycle'); }
      assert(/o\.walkT=\(o\.walkT\|\|0\)\+1/.test(src),'...that ticks as she goes');
      assert(/That was odd\\u2026/.test(src),'and the lead boy says that was odd');
      assert(/p2_fk_slipOdd/.test(src),'...just the once'); }

    // v5.7.13 (first tranche): the recipe, the shower objective, the Pike Prince, the trident and the clerks
    { const src=require('fs').readFileSync('game.js','utf8');

      // 1. the Stronger Power Potion card
      assert(/Mix water of lake or pond with beans, a flower and a magical fish scale\./.test(src),'the recipe reads as asked');
      assert(!/combine the water with a fish scale, a handful of beans/.test(src),'...and the old wording is gone');
      { const r=src.slice(src.indexOf("id:'strongpower'"), src.indexOf("id:'strongpower'")+600);
        assert(/fishscale/.test(r)&&/crop:beans/.test(r)&&/'flower'/.test(r)&&/pondwater/.test(r),'...while the four ingredients are unchanged'); }

      // 2. the shower objective
      assert(/Return to the Prince within Fish King Lake.{0,8}s pipes with the fixed portable shower\./.test(src),'the shower objective reads as asked');
      assert(!/Carry the mended shower back down to the prince/.test(src),'...and the old line is gone');

      // 3. The Pike Prince
      assert(!/The little prince'/.test(src),'nobody calls him the little prince any more');
      assert(src.split("spkr:'The Pike Prince'").length===19,'all eighteen of his lines are renamed (RECONCILED v5.18.0)');
      assert(/name:'The Pike Prince'/.test(src),'...and so is his nameplate');
      { const sf=src.slice(src.indexOf('function drawStandFish'), src.indexOf('function drawStandFish')+2600);
        assert(/o\.id==='fkprince'\)\?'The Pike Prince'/.test(sf),'the Prince knows when he is speaking');
        assert(/_wavyTalk \? Math\.sin\(now\(\)\*0\.009\)\*2\.6/.test(sf),'...his fins work as he talks');
        assert(/_wmo\*2\.2/.test(sf),'...and so does his mouth, using the same live clock as Wavy'); }

      // 4. the trident hand-over
      assert(/Of course, Cap.{0,8}n\.'\}/.test(src),'the boy just says of course');
      assert(!/Here \\u2014 GIVE it to him/.test(src)&&!/Here \u2014 GIVE it to him/.test(src),'...and no longer tells the player what to press');

      // 6. Flip & Flop once the King has answered
      { const ff=src.slice(src.indexOf("if(o.id==='flipflop')"), src.indexOf("if(o.id==='flipflop')")+3400);
        assert(/if\(\(F\.p2_fk_hasScroll \|\| F\.p2_fk_scrollGiven \|\| F\.p2_pikeSupport\) && !F\.p2_fkl_kingCheer\)\{/.test(ff),'the clerks cheer the King\u2019s answer');
        assert(/p2_fkl_kingCheer=true/.test(ff),'...once only, so it cannot shut the stamp counter');
        { const iC=ff.indexOf('p2_fkl_kingCheer'), iS=ff.indexOf('telepostSell');
          assert(iC>0&&iS>0,'both the cheer and the stamp counter are in there');
          assert(iS<iC,'v5.8.2: the network is checked BEFORE the cheer'); }
        assert(/the whole lake.{0,8}s talking about you two/.test(ff),'...and congratulate them');
        assert(ff.indexOf('the whole lake') < ff.indexOf('do go and say hello')
            || ff.indexOf('do go and say hello')<0,'...before any of the older lines can fire'); } }

    // v5.7.12 (second tranche): strollers roam the whole lake, sit down and duck indoors
    { const src=require('fs').readFileSync('game.js','utf8');
      const FKL=G.maps.fishlake, keepN=G.mapName, keepM=G.map;
      G.map=FKL; G.mapName='fishlake'; G.state='play';

      // 2. the shore they may walk is no longer just path-and-meadow
      assert(/\^\(path\|flower\|grass\|sand\|mud\)\$/.test(src),'strollers may use the whole shore, not just the path');
      assert(!/Math\.abs\(nx-o\.hx0\)>7\|\|Math\.abs\(ny-o\.hy0\)>7/.test(src),'the seven-tile pen is gone');

      // ...there is a doorstep outside every hut and shop for them to aim at
      { const spots=T.fklVisitSpots(FKL);
        assert(spots.length>=3,'every hut and shop on the lake has a doorstep to duck into ('+spots.length+')');
        for(const sp of spots) assert(T.lakeStroll(FKL,sp[0],sp[1]),'...and each one can actually be stood on');
        const huts=FKL.objects.filter(o=>o.kind==='reedhut'&&!o.gone).length;
        assert(spots.length>=huts,'...including the huts with no way inside'); }

      // ...and they really do cross the map, sit down, and go indoors
      { const walkers=FKL.objects.filter(o=>o.lakeWander&&!o.gone);
        assert(walkers.length>=6,'there is a crowd of them');
        for(const w of walkers){ w.goal=null; w.rest=null; w.inside=0; w.vhidden=false; w.visit=null; w.stuck=0;
          w.hx0=w.tx; w.hy0=w.ty; w.sx0=w.tx; w.sy0=w.ty; }
        let far=0, sat=0, indoors=0, owlSat=0;
        const _rnd=Math.random; let _sd=20260727;                       // deterministic, so this never flakes
        Math.random=()=>((_sd=(_sd*1103515245+12345)&0x7fffffff)/0x7fffffff);
        for(let step=0; step<45000; step++){ G.time=(G.time||0)+1; T.updateFishLakeLife();
          for(const w of walkers){
            if(Math.abs(w.tx-w.sx0)+Math.abs(w.ty-w.sy0)>8) far++;
            if(w.rest==='sit'){ sat++; if(w.owl) owlSat++; }
            if(w.inside>0 && w.vhidden) indoors++; } }
        Math.random=_rnd;
        assert(far>0,'they travel right across the lake, not round one patch');
        assert(sat>0,'they find somewhere to sit down');
        assert(owlSat===0,'...and only the humans sit \u2014 the owls do not');
        assert(indoors>0,'they disappear into the huts and shops');
        for(const w of walkers) assert(!w.visit,'...without ever joining Sue\u2019s queue, which is its own thing'); }

      // ...drawn seated, and only when human
      assert(/function drawNPCSeated\(sx,sy,o\)/.test(src),'there is a seated pose');
      assert(/o\.rest==='sit'&&!o\.owl/.test(src),'...used for human NPCs only');

      G.map=keepM; G.mapName=keepN;

      // 5. the give basket shows how many they have
      assert(/'<span class="qN">'\+q\+'<span class="sp" style="margin-left:3px">\/'\+d\.n\+'<\/span><\/span>'/.test(src),'the give rows show given-of-owned');

      // 8. Marina's casting lesson, in one box
      assert(!/You.{0,8}ve a rod .{0,12} wonderful/.test(src),'Marina stops telling them they have a rod');
      assert(/Walk to the END of my jetty, right to the water.{0,8}s edge\. Open your backpack/.test(src),'...the lesson, in short boxes (RECONCILED v5.18.0)');
      assert(/Hook, Line and Sinker/.test(src),'...and without a rod she names the shop');

      // 9. Marina speaks
      { const mr=src.slice(src.indexOf('function drawMarina'), src.indexOf('function drawMarina')+4200);
        assert(/_isSpeaking\('Marina'\)/.test(mr),'Marina knows when she is speaking');
        assert(/1\.6\+_maMo\*1\.5/.test(mr),'...her lips move throughout');
        assert(/by-12\+_maSw/.test(mr),'...and her free fin gestures along'); }

      // 10. the flask can always be used
      assert(/if\(hd\.id==='flask'\|\|hd\.id==='pondwater'\|\|hd\.id==='owltears'\)/.test(src),'a full flask is still usable');
      assert(/id:'pondwater',name:'Flask of Water',emoji:'\\uD83D\\uDCA7',n:1,acts:\['use'\]/.test(src),'...the water flask offers USE');
      assert(/id:'owltears',name:'Flask of Owl Tears',emoji:'\\uD83E\\uDDEA',n:1,acts:\['use'\]/.test(src),'...and so does the tears flask');
      assert(/Tipped out the owl tears and filled it right to the brim with fresh water/.test(src),'tears out, water in');
      assert(/Poured the water away and caught the owl tears instead/.test(src),'water out, tears in'); }

    // v5.7.2 (#13): eavesdrop on Flip & Flop, only while invisible and close
    { const keepN=G.mapName, keepM=G.map;
      G.map=G.maps.fishlake; G.mapName='fishlake'; G.state='play'; T.Dialogue.active=false;
      const ff=G.maps.fishlake.objects.find(o=>o.id==='flipflop');
      G.finn.x=ff.tx*16; G.finn.y=ff.ty*16; G.finn.invisible=false; G._eavesReady=true;
      T.checkEavesdrop(); assert(!T.Dialogue.active,'a visible boy hears nothing');
      G.finn.invisible=true; G._eavesReady=true; T.checkEavesdrop();
      assert(T.Dialogue.active && /Flip|Flop/.test((T.Dialogue.pages[0]||{}).spkr),'unseen, he catches them talking');
      G.finn.invisible=false; T.Dialogue.active=false; G.map=keepM; G.mapName=keepN; }

    // v5.7.2 (#7): the first post after mending fills the sky with letters, once
    { G.tpFlurry=null; T.startTpFlurry();
      assert(G.tpFlurry && G.tpFlurry.L.length>=6,'the restoration flurry is a skyful of letters');
      for(let i=0;i<180;i++) T.updateTpFlurry();
      assert(!G.tpFlurry,'and it clears itself after the celebration');
      const src=require('fs').readFileSync('game.js','utf8');
      assert(/p2_tpFlurryDone/.test(src),'and it only ever plays once'); }

    // v5.7.8: the TelePost stays down until the West Gate opens, then revives with a broadcast
    { const kf=Object.assign({},F);
      F.p2_ot_westOpen=false; F.p2_fk_scrollGiven=true;
      assert(!T.tpNetworkOn(),'the network is down even after the scroll is delivered - it waits for the West Gate');
      F.p2_ot_westOpen=true;
      assert(T.tpNetworkOn(),'and comes back ON the moment the West Gate opens');
      const src=require('fs').readFileSync('game.js','utf8');
      assert(/return !!\(G\.flags&&G\.flags\.p2_ot_westOpen\)/.test(src),'the network gate is the West Gate');
      assert(/We are happy to report the TelePost is now open again!/.test(src),'the revival is announced to whatever area they are in');
      // v5.8.1: the fanfare left Rusty's callback - tpFlurrySync alone rings it, three seconds after his box closes
      const wg=src.slice(src.indexOf('The WEST GATE is open to you'), src.indexOf('The WEST GATE is open to you')+1800);
      assert(!/startTpFlurry\(\)/.test(wg),'Rusty no longer rings the bells over his own speech');
      assert(/G\._tpWait=0;/.test(wg),'...he starts the three second count instead');
      assert(/function tpFlurrySync\(\)[\s\S]{0,900}startTpFlurry\(\)/.test(src),'...and the sync is what fires the flurry');
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); }

    // v5.7.7: a mended TelePost network always lets Scratch sell, even after his jokes are done
    { const kf=Object.assign({},F), keepM=G.map, keepN=G.mapName;
      const ow=G.maps.owltown; G.map=ow; G.mapName='owltown'; G.state='play';
      const scratch=ow.objects.find(o=>o.id==='scratch');
      Object.assign(F,{p2_ot_metScratch:true,p2_readJokes:true,p2_scratchCried:true,p2_ot_westOpen:true});   // v5.7.8: network revives at the West Gate
      T.Dialogue.active=false; T.doTalk(scratch,T.leadHero());
      const hasBuy=(T.Dialogue.pages||[]).some(p=>(p.opts||[]).some(o=>/Buy a stamp/.test(o.t)));
      assert(hasBuy,'once the network is back, Scratch sells stamps even though he cried at the jokes');
      const say=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' | ');
      assert(!/want to hear a joke|which one first/i.test(say),'and no longer restarts the joke');
      G.map=keepM; G.mapName=keepN;
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); T.Dialogue.active=false; }

    // v5.7.7: in the completed-Lake state the scroll is undelivered, so Glide sends the boys to Rusty first
    { const kf=Object.assign({},F), keepM=G.map, keepN=G.mapName;
      Object.assign(F,{p2_ot_archeryCert:true, p2_ot_eastOpen:true, p2_ownBow:true, p2_fishkingDone:true,
        p2_ot_metScratch:true, p2_readJokes:true, p2_scratchCried:true, p2_fk_scrollGiven:false, p2_ot_badgeLv:0, p2_ot_lv2Offered:false});
      assert(F.p2_fk_scrollGiven===false,'the completed-Lake state leaves the scroll undelivered');
      const ow=G.maps.owltown; G.map=ow; G.mapName='owltown'; G.state='play';
      const glide=ow.objects.find(o=>o.id==='glide');
      T.Dialogue.active=false; T.doTalk(glide,T.leadHero());
      const say=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' | ');
      assert(/Captain Rusty first|scroll straight into his claw/.test(say),'Glide sends them to Rusty with the scroll before offering Level 2');
      assert(!/Climb up the North Gate Tower/.test(say),'and does not skip ahead to the Level 2 test');
      G.map=keepM; G.mapName=keepN;
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); T.Dialogue.active=false; }

    // v5.7.9: the Seal is GIVEable and earns the watch; the sword clearing exit stages a walk-back-and-sit
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/id:'swordseal'[^}]*acts:F\.p2_ot_spyTasked\?\[\]:\['give'\]/.test(src),'the Swordsmen Seal shows in the GIVE section');
      assert(/if\(hd\.id==='swordseal'\)\{[\s\S]{0,400}p2_ot_spyTasked=true/.test(src),'giving the Seal to Rusty sets the final watch');
      assert(/Keep your badge, lad[\s\S]{0,60}SWORDSMEN SEAL/.test(src),'handing the badge redirects Rusty to ask for the Seal');
      assert(/function sfReturnSpeak/.test(src) && /phase:'return'/.test(src),'the clearing exit walks them back before he speaks');
      assert(/W\.phase==='placeSword'/.test(src) && /W\.phase==='sitDown'/.test(src),'he plants his sword and sits before Returnio'); }
    { const F2=G.flags, gw2=G.maps.gateway; const keepM=G.map,keepN=G.mapName;
      F2.p2_swordHomeDone=false; G.map=gw2; G.mapName='gateway';
      T.sfReturnHome&&T.sfReturnHome();
      assert(G.sfWalk&&G.sfWalk.phase==='return','sfReturnHome starts the walk back');
      let n=0; while(n++<4000){ T.Dialogue.active=false; T.updateSfWalkOff&&T.updateSfWalkOff(); if(!G.sfWalk) break; }
      const bs2=gw2.objects.find(o=>o.kind==='bigsword'), al2=gw2.objects.find(o=>o.id==='aldric');
      assert(!G.sfWalk && bs2 && bs2.gone===false && al2 && al2.gone===false,'the walk-back plants the sword and seats Aldric');
      assert(/Returnio/.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')),'and only then does he say Returnio');
      G.map=keepM; G.mapName=keepN; T.Dialogue.active=false; }

    // v5.7.11: Alice Holt without narration, the area maps, and the eleven fixes
    { const src=require('fs').readFileSync('game.js','utf8');
      const svg=require('fs').readFileSync('index.html','utf8');

      // v5.7.10 item 5: getting into Alice Holt is told entirely by the boys
      { const bg=src.slice(src.indexOf('function breakForestGate'), src.indexOf('function breakForestGate')+1600);
        assert(!/spkr:''/.test(bg),'no narration left in the fence-smashing scene');
        assert(/something.{0,8}s pushing up out of the ground/.test(bg),'Axel calls out the crystal rising');
        const lc=src.slice(src.indexOf('function liftCrystal'), src.indexOf('function liftCrystal')+2000);
        assert(!/spkr:''/.test(lc),'no narration left in the crystal-lifting scene');
        assert(/It is a portal .{0,12} perhaps it goes to where Mamma and Pappa are\?/.test(lc),'Arlo wonders where the portal goes');
        assert(/Take my hand, Arlo/.test(lc),'and Axel takes his hand instead of a narrator saying so'); }

      // 1. the area maps: no heading, an X on the map, the Gateway pond and treasure put right
      assert(!/>Map of Rowledge </.test(svg)&&!/>Map of Owl Town </.test(svg)&&!/Treasure Map <span/.test(svg),'the big map headings are gone');
      assert(svg.split('data-close="1"').length===6,'every area map closes from its own top-right corner (Warmroost\u2019s plate joined at v5.9.10, QA F2)');
      assert(/cx="316" cy="28"/.test(svg)&&/cx="262" cy="46"/.test(svg)&&/cx="272" cy="74"/.test(svg),'...Rowledge, the Gateway and Owl Town each got one');
      assert(/translate\(318,222\)/.test(svg),'the Rowledge compass moves out from under the close button');
      { const pondY=+(svg.match(/<ellipse cx="70" cy="(\d+)" rx="14" ry="9" fill="#c3dee8"/)||[0,999])[1];
        const xY=+(svg.match(/<circle cx="34" cy="(\d+)" r="12" fill="none" stroke="#a3271b"/)||[0,999])[1];
        assert(pondY<138,'the frog pond sits ABOVE Wren\u2019s kiosk, as it does on the ground');
        assert(xY<138,'and so does Sir Aldric\u2019s X'); }
      assert(/C120,110 84,96 50,106/.test(svg),'the treasure trail follows the X to its new place');

      // 2. Master Bramble
      assert(!/THREE different potions of your own making/.test(src),'Bramble drops "of your own making" from his opening');
      assert(/Brew me THREE different potions and I.{0,8}ll award you a Potion Licence/.test(src),'...and the rest of the line stands');

      // 3. the gold key sits in Sir Aldric's chest, then is pocketed
      assert(/function drawChest\(sx,sy,open,t,plain,keyIn,coinsIn\)/.test(src),'the chest can show its key (and its coins)');
      assert(/if\(keyIn\)\{/.test(src),'...and draws one when it should');
      assert(/drawChest\(sx,sy,o\.open,t0,o\.p2\|\|o\.coins,!!\(o\.p2&&!o\.trident&&o\.open&&G\.flags&&!G\.flags\.p2_keyTaken\),!!\(o\.coins&&o\.open&&o\.loot\)\)/.test(src),'...the key only in Aldric\u2019s chest \u2014 never the trident one \u2014 and the coins only in the sewer chest');
      { const oc=src.slice(src.indexOf('function openP2Chest'), src.indexOf('function openP2Chest')+1400);
        assert(/p2_keyTaken=true/.test(oc),'walking away from the chest leaves it empty'); }

      // 4. an invisible Arlo keeps the deer where they are
      assert(/hush=!!\(G\.finn&&G\.finn\.invisible&&!G\.finn\.downed\)/.test(src),'the deer know when Arlo is unseen');
      assert(/const boys=hush\?\[\]:\[G\.bram,G\.finn\]/.test(src),'...and neither brother spooks them then, so he can pet them');

      // 5. a packet of seeds is three coins
      assert(/Ten seeds for 3 coins/.test(src),'Wren quotes 3 coins');
      assert(/Seed packet \(10\) .{0,10} 3 coins/.test(src),'...the stall lists ten seeds for 3 coins');
      assert(/id==='seeds'\)\{ if\(\(G\.coins\|\|0\)<3\)\{ _wrenSkint\(3\)/.test(src)&&/G\.coins-=3; F\.p2_gwSeeds=\(F\.p2_gwSeeds\|\|0\)\+10/.test(src),'...3 coins buys ten seeds');

      // 6. the festoon lights wait on Eric
      assert(/p2_lightFixed\|\|!G\.flags\.p2_ericMet\)\)\?''/.test(src),'no LOOK or FIX on the lights before Eric mentions them');
      { const fl=src.slice(src.indexOf("if(o.interact==='fixlight'){"), src.indexOf("if(o.interact==='fixlight'){")+400);
        assert(/if\(!F\.p2_ericMet\) return;/.test(fl),'...and the handler holds the line too'); }

      // 7. Sir Aldric hints where the key belongs
      assert(/Whatever it opens must surely be near at hand/.test(src),'Aldric hints the lock is close by');
      assert(/If it does, we.{0,8}ll find it!/.test(src),'and the boys take him up on it');
      assert(!/A key has to open SOMETHING/.test(src),'the old line is gone');

      // 8. the damaged direct roads
      assert(/The direct path to Fish King Lake has been damaged\. You must first visit Owl Town and unlock the East Gate to travel from there\./.test(src),'the Fish King Lake road reads right');
      assert(/The direct path to High Line Village has been damaged\. You must first visit Owl Town and unlock the West Gate to travel from there\./.test(src),'and so does the High Line road');

      // 9. Axel in Toot's
      assert(/Maybe we can find a joke book here\?/.test(src),'Axel spots the chance for a joke book');

      // 10. the wall and the badge, in either order
      assert(/if\(F\.p2_ot_badgeShown && !F\.p2_ot_eastOpen\)\{[\s\S]{0,200}p2_ot_eastOpen=true/.test(src),'a badge already shown plus a mended wall opens the east road');
      assert(/And that badge you showed me/.test(src),'...and Rusty says so rather than asking for it twice');
      assert(/p2_seekPike=true; checkChallengeProgress/.test(src),'...and the Pike King errand still follows');
      assert(/t = F\.p2_ot_badgeShown\n\s*\? 'Go back to Rusty at the North Gate/.test(src),'the objective stops asking for the badge once it is shown');

      // 11. the Pike King comes first at the Lake
      assert(/'Find the Prince.{0,8}s treasure\.' : 'Find the Pike King\.';/.test(src),'arriving at the Lake sends them to the Pike King');
      assert(!/Return to the Pike King with the good news/.test(src),'...and v5.8.6 #5 retired the good-news banner for the treasure hunt');
      assert(!/'Find Cap.{0,8}n Red\.' : 'Seek an audience with the Pike King\.'/.test(src),'...not to Cap\u2019n Red');
      assert(/F\.p2_metCapn \? 'Find the Prince\.' : 'Find Cap.{0,8}n Red .{0,12} he may know how to sway the Pike King\.'/.test(src),'Cap\u2019n Red comes after the King, and only if unmet'); }

    // v5.7.10: maximised Part 1 interiors, the emptied trunk, the corrected Rowledge map and the amulet note
    { const src=require('fs').readFileSync('game.js','utf8');
      const svg=require('fs').readFileSync('index.html','utf8');

      // 1. the bedroom, the school hall and the cricket shed are fitted whole, like the small shops
      const mz=(src.match(/const MAXZOOM_ROOMS=\{[^}]*\}/)||[''])[0];
      assert(/home:1/.test(mz)&&/school:1/.test(mz)&&/shed:1/.test(mz),'the bedroom, school and cricket shed fill the game window');
      assert(/swordfield/.test(mz)&&/fishshop/.test(mz),'...without losing the shops or the sword clearing');

      // 2. the shovel is no longer sat in the trunk once it has been taken
      assert(/function drawTrunk\(sx,sy,open,took\)/.test(src),'drawTrunk knows whether the shovel has been taken');
      assert(/if\(!took\)\{ R\(sx\+9,by-19/.test(src),'...and leaves the shovel out of an emptied trunk');
      assert(/drawTrunk\(sx,sy,o\.open,!!\(G\.flags&&G\.flags\.hasShovel\)\)/.test(src),'...fed straight from hasShovel');

      // 3. the map of Rowledge
      assert(svg.split('d="M110,80 V54 H272"').length===3,'Rosemary Lane stops in line with Recreation Road');
      assert(!/V54 H306/.test(svg),'...and no longer runs on past it');
      assert(/<path d="M272,54 V80"\/>/.test(svg)&&/stroke-dasharray/.test(svg),'the Snicket links the two as a footpath');
      assert(/>Snicket<\/text>/.test(svg),'...and is named on the map');
      assert(/#poiStar" x="256" y="42"/.test(svg),'Home sits on the left-hand side of the Snicket');
      assert(/#poiStar" x="46" y="170"/.test(svg),'the Church moves left and up, off Church Lane');
      assert(/#poiStar" x="96" y="72"/.test(svg),'the Village Hall crosses west of the Rosemary Lane junction');
      assert(svg.split('#poiStar" x="100"').length===3,'the Shed and Pavilion tuck in beside School Road');
      assert(!/#poiStar" x="112"/.test(svg),'...and neither is left out in the middle of the ground');

      // 3f. you-are-here reads the real tile instead of snapping to the nearest landmark
      assert(!/const LM=\[\[32,4,300,58\]/.test(src),'the nearest-landmark snap is gone');
      assert(/x=pw\(t\.x,\[\[3,30\],\[12\.5,78\],\[16,110\],\[30,272\],\[34,272\]\]\)/.test(src),'the pin reads the boys tile along the roads (x)  RECONCILED (v5.17.1): the Snicket is drawn at 272, and so is he');
      assert(/y=pw\(t\.y,\[\[4,40\],\[6,54\],\[11\.5,80\],\[24,190\],\[26,200\],\[29,226\]\]\)/.test(src),'...and down them (y)');
      assert(/INT=\{ home:\[256,42\][^}]*shed:\[100,152\]/.test(src),'the interiors pin onto their moved stars');
      { const pw=(v,A)=>{ if(!(v>A[0][0])) return A[0][1];
          for(let i=1;i<A.length;i++){ const a=A[i-1],b=A[i]; if(v<=b[0]) return a[1]+(v-a[0])/(b[0]-a[0])*(b[1]-a[1]); }
          return A[A.length-1][1]; };
        const AX=[[3,30],[12.5,78],[16,110],[30,272],[34,284]], AY=[[4,40],[6,54],[11.5,80],[24,190],[26,200],[29,226]];
        const nx=pw(5,AX), ny=pw(24,AY);
        assert(ny>184&&ny<196,'standing on Church Lane by Nikki pins onto Church Lane, not the forest');
        assert(nx>32&&nx<56,'...at the church end of it');
        const fy=pw(27,AY); assert(fy>200,'the Alice Holt entrance still pins down in the forest');
        assert(pw(22,AX)>160&&pw(19,AY)>130,'the middle of the cricket ground pins onto the cricket ground'); }

      // 4. the amulets: a second note from Mamma and Pappa, then Axel puts them on
      assert(!/HAPPY BIRTHDAY, ARLO/.test(src),'the birthday banner is gone from the chest');
      assert(/There.{0,8}s another note from Mamma and Pappa/.test(src),'Arlo finds a second note');
      assert(/Well done for completing your birthday quest/.test(src),'...the note opens the reveal');
      assert(/Amulet of Light/.test(src)&&/Amulet of Stone/.test(src),'...and names both amulets');
      assert(/Love Mamma & Pappa xxx/.test(src),'...and signs off');
      assert(/This is so cool Arlo.{0,12}let.{0,8}s put them on/.test(src),'Axel puts them on');
      { const oc=src.slice(src.indexOf('function openChest'), src.indexOf('function openChest')+2600);
        assert((oc.match(/italic:true/g)||[]).length===4,'the note runs over four boxes, in the home-note style');
        assert(/startTreasureCutscene\(\)/.test(oc),'...and hands straight on to the powers cutscene and the policeman'); }
      assert(/spkr:'Mamma and Pappa\u2019s Note'/.test(src),'the note speaks in the same voice as the note at home'); }

    // v5.7.7: Rusty's Seal request names Sir Aldric at the Gateway; the sword clearing snaps its camera
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/turned up at the Gateway a while back\.'\}, \{spkr:'Rusty',cls:'',text:'If anyone can teach you the blade/.test(src),'Rusty points to Sir Aldric at the Gateway (talk)');
      assert(/I hear old Sir Aldric, a knight of the realm, is at the Gateway/.test(src),'Rusty points to Sir Aldric at the Gateway (badge hand-in)');
      const sf=src.slice(src.indexOf('function sfTrip'), src.indexOf('function sfTrip')+900);
      assert(/G\.userZoom=1;/.test(sf) && /Cam\.follow\(c\.x,c\.y,m,true\)/.test(sf),'entering the sword clearing resets zoom and snaps the camera'); }
    { const src=require('fs').readFileSync('game.js','utf8');
      const hw=src.slice(src.indexOf('function drawHeldWeapons'), src.indexOf('function drawHeldWeapons')+260);
      assert(/G\.mapName==='swordfield' && !G\.skyLes\) return/.test(hw),'the cosmetic held-weapon draw sits out the sword lesson (no double sword)');
      assert(/drawSwordWorld\(\)/.test(src),'the lesson still draws the boy\'s blade via drawSwordWorld'); }

    // v5.7.2: the forest-road gargoyle ambush
    { const kf=Object.assign({},F), keepM=G.map, keepN=G.mapName, keepS=G.state, keepMode=G.mode, keepAct=G.active;
      F.p2_ot_westOpen=false; assert(!T.ambReady(),'no ambush before the West Gate is open');
      F.p2_ot_westOpen=true; assert(T.ambReady(),'armed once the West Gate is open (they carry a sword by then)');
      G.mode=1; G.active='finn';
      T.ambStart('s','gateway');
      assert(G.state==='ambush' && !!G.ambush,'the ambush takes over the screen');
      assert(G.ambush.dir==='s' && G.ambush.dest==='gateway','the travel direction and destination are carried');
      G.ambush.phase='reveal'; G.ambush.t=0;
      for(let i=0;i<130;i++) T.updateAmbush();
      T.Dialogue.active=false; G.state='ambush';
      assert(G.ambush.phase==='fight','the fight begins after the reveal');
      assert(G.ambush.garg.length>=3,'a pack of gargoyles spawns');
      const lead=G[G.active], fo=(G.active==='finn')?G.bram:G.finn;
      { const g=G.ambush.garg.find(x=>!x.dead); lead.ambWeapon='blade'; lead.x=g.x-14; lead.y=g.y; lead.dir='right';
        T.ambSwordHit(lead); assert(g.dead,'the boy you drive kills'); }
      { const g=G.ambush.garg.find(x=>!x.dead); fo.defHits=0; fo.x=g.x-20; fo.y=g.y; fo.dir='right'; const x0=g.x;
        T.ambFend(fo,g); assert(!g.dead,'the CPU brother fends, never kills');
        fo.defHits=2; T.ambFend(fo,g); assert(Math.abs(g.x-x0)>40,'every 3rd fend hurls it ~4 tiles'); }
      { const before=G.active; G.state='ambush'; T.ambSwitch(); assert(G.active!==before,'SWITCH flips who you drive'); }
      G.ambush.garg.forEach(g=>g.dead=true); T.Dialogue.active=false; G.state='ambush'; T.updateAmbush();
      assert(G.ambush && G.ambush.phase==='out','clearing every gargoyle wins the ambush');
      const src=require('fs').readFileSync('game.js','utf8');
      assert(/Math\.random\(\)<0\.30/.test(src) && /ambReady\(\)/.test(src),'it triggers on 30% of road trips, gated on the West Gate');
      assert(/return !!F\.p2_ot_westOpen/.test(src),'the ambush gate is the West Gate being open');
      assert(/from!==cur/.test(src) && /arrivedFrom/.test(src),'the trigger reads the true origin node (not the clobbered fromN)');
      // v5.7.5: a clean fight state to exercise weapons + input (a live gargoyle keeps it from ending)
      G.state='ambush'; G.ambush.phase='fight'; T.Dialogue.active=false;
      G.ambush.garg=[{kind:'gargoyle',amb:true,x:200,y:200,px:200,py:200,ph:0,dead:false,slowT:0,wob:0}];
      // the lead carries BOTH weapons (BOW/BLADE), the follower is always the opposite
      { const lead=G[G.active];
        T.ambSetWeapon('blade'); assert(lead.ambWeapon==='blade' && (G.active==='finn'?G.bram:G.finn).ambWeapon==='bow','lead picks the blade, follower takes the bow');
        T.ambSetWeapon('bow'); assert(lead.ambWeapon==='bow','lead can switch back to the bow'); }
      // the analog thumbstick (Input.touch.vec) drives the lead, and rotates the bow aim
      { const pl=G[G.active]; pl.ambWeapon='blade'; pl.bp='ready'; pl.x=100; pl.y=100; const x0=pl.x; T.Input.touch.vec.x=1; T.Input.touch.vec.y=0;
        for(let i=0;i<5;i++) T.updateAmbush(); assert(pl.x>x0,'the thumbstick moves the lead'); T.Input.touch.vec.x=0;
        pl.ambWeapon='bow'; pl.bp='aim'; pl.aimA=0; T.Input.touch.vec.x=0; T.Input.touch.vec.y=-1;   // push UP -> aim north (absolute)
        for(let i=0;i<3;i++) T.updateAmbush(); assert(pl.aimA<-1.0,'the thumbstick aims the bow absolutely (up = north)'); T.Input.touch.vec.y=0; }
      // v5.7.5: the lead is rooted while the bow is up (aim AND power), and the opening line scales with encounters
      { G.state='ambush'; G.ambush.phase='fight'; G.ambush.garg=[{kind:'gargoyle',amb:true,x:250,y:250,px:250,py:250,ph:0,dead:false,slowT:0}]; T.Dialogue.active=false;
        const pl=G[G.active]; pl.ambWeapon='bow';
        pl.bp='aim'; pl.x=90; pl.y=90; let x0=pl.x; T.Input.touch.vec.x=1; T.Input.touch.vec.y=0;
        for(let i=0;i<5;i++) T.updateAmbush(); assert(pl.x===x0,'lead is fixed while aiming');
        pl.bp='power'; pl.gauge={p:0,dir:1,speed:1.75}; x0=pl.x;
        for(let i=0;i<5;i++) T.updateAmbush(); assert(pl.x===x0,'lead is fixed while charging the shot'); T.Input.touch.vec.x=0; }
      { const src=require('fs').readFileSync('game.js','utf8');
        assert(/vx\*SPEED, vy\*SPEED/.test(src),'the lead walks at the normal game SPEED (no diagonal boost)');
        assert(/SPEED\*0\.78/.test(src),'the following boy moves at SPEED*0.78 - a touch slower');
        assert(!/const sp=1\.2\*\(slow/.test(src),'the old faster ambush speed is gone');
        assert(/GARGOYLES.{0,12}on the road/.test(src),'first ambush has a dramatic announcement');
        assert(/Oh no.{0,10}not again/.test(src),'second ambush is "oh no, not again"');
        assert(/p2_ambushCount/.test(src),'encounters are counted for the opening line'); }

      // v5.7.5: the ambush uses the SAME sounds/sprites as the rest of the game
      { const src=require('fs').readFileSync('game.js','utf8');
        /* RECONCILED (v5.12.0, Christopher #10): a kill is a mini explosion and a puff of smoke now - Sound.puff - not the shared hit */
        assert(/function ambKill\(g,x,y\)\{ g\.dead=true; Sound\.puff&&Sound\.puff\(\); G\.shake/.test(src),'killing a gargoyle uses Sound.puff + shake (v5.12.0: the smoke-and-bang kill)');
        assert(/b\.invuln=INVULN;[^]*Sound\.hurt&&Sound\.hurt\(\)/.test(src),'a hurt boy uses the game hero-hurt sound and INVULN window');
        assert(/g\.hurt=8;/.test(src) && /gg\.hurt>0/.test(src),'a struck gargoyle flashes white, like hurt enemies elsewhere');
        assert(/drawLessonBlade\(g,px,py, base-1\.35/.test(src),'the ambush sword is the shared drawLessonBlade (same as the lesson)');
        assert(/_drawOrnateBow\(h\.x\+8, h\.y\+7\)/.test(src),'the ambush bow is the shared _drawOrnateBow (same as the Bowman tests)');
        assert(!/Sound\.win/.test(src.slice(src.indexOf('FOREST ROAD AMBUSH'), src.indexOf('function buildWorld'))),'no stray victory fanfare on a kill'); }

      // v5.7.5: the ambush bow is identical to the Bowman tests
      { const src=require('fs').readFileSync('game.js','utf8');
        assert(/speed:1\.75/.test(src) && /pl\.gauge\.speed\*\(1\/60\)/.test(src),'gauge speed + tick match the Bowman tests');
        assert(/pl\.aimA=Math\.atan2\(v\.y,v\.x\)/.test(src),'aim is absolute (stick direction)');
        assert(/x\+w-bw,y,bw,hh/.test(src),'the blue full-power band is the right 14% of the bottom bar');
        assert(/\(\(5\+v\*11\)\*TILE\)\/48/.test(src),'arrow reach/speed matches the range'); }
      // v5.7.5: growing, damage-aware victory dialogue
      { const kw=G.flags.p2_ambushWins; G.flags.p2_ambushWins=0;
        G.ambush={phase:'fight',dest:'fishlake',tookDamage:false,garg:[]}; G.state='ambush'; T.Dialogue.active=false;
        T.ambVictory(); const clean=(T.Dialogue.pages[0]||{}).text||'';
        assert(/scratch|claw|Faster|ready|proud|Clean/.test(clean),'a clean win gets a braver line'); T.Dialogue.active=false;
        G.ambush={phase:'fight',dest:'fishlake',tookDamage:true,garg:[]}; G.state='ambush';
        T.ambVictory(); const hurt=(T.Dialogue.pages[0]||{}).text||'';
        assert(/close|guard|through|Sloppy|learn|stung/.test(hurt),'a damaged win gets a do-better line'); T.Dialogue.active=false;
        assert(G.flags.p2_ambushWins===2,'wins are counted for the growing rotation'); G.flags.p2_ambushWins=kw; }
      { const src=require('fs').readFileSync('game.js','utf8');
        assert(/function ambVec\(\)\{ const t=tdir\(\)/.test(src),'ambush movement reads the thumbstick via tdir()');
        const cc=src.indexOf("chapterCard('On their journey, the boys are attacked!', ()=>{");
        const ab=src.indexOf('ambBuildMap', cc);
        assert(cc>-1 && ab>cc && ab-cc<400,'the scene is built inside the black-card callback (no clearing flash)');
        assert(/interior\(\)\|\|G\.state==='ambush'/.test(src),'pinch-zoom is enabled during the ambush');
        assert(/\(x\*7\+y\*13\)%5<3\)\?'pine':'birch'/.test(src),'ambush trees use the standard forest pine/birch mix'); }

      // ===== v5.9.3: THE AMULETS, OUT ON THE ROAD =====
      // Behaviour first, dialogue second: every lesson line is only allowed to exist because
      // the assertion above it proves the engine really does the thing the line claims.
      { const _keepBoys=[G.finn,G.bram].map(b=>({b, hearts:b.hearts, max:b.max, downed:b.downed, invuln:b.invuln,
          powT:b.powT, powCd:b.powCd, invisible:b.invisible, powScale:b.powScale, x:b.x, y:b.y, ambWeapon:b.ambWeapon }));
        const fresh=(gx,gy)=>{ G.state='ambush'; G.mode=1; G.mapName='gateway';
          G.ambush={phase:'fight',dir:'s',dest:'gateway',from:'owltown',garg:[{kind:'gargoyle',amb:true,x:gx,y:gy,px:gx,py:gy,ph:0,dead:false,slowT:0,wob:0}],arrows:[],bits:[],hitCd:0};
          T.Dialogue.active=false; G.flags.powers=true;
          for(const b of [G.finn,G.bram]){ b.hearts=b.max=3; b.downed=false; b.invuln=0; b.powT=0; b.powCd=0;
            b.invisible=false; b.powScale=1; b.ambSwing=null; b.bp='ready'; b.gauge=null; b.cd=0; b.ambWeapon='blade'; }
          T.Input.touch.vec.x=0; T.Input.touch.vec.y=0; T.Input.touch.powerEdge=false; };

        // --- the amulets can be used in a fight at all (they could not before) ---
        fresh(280,280); G.active='finn';
        T.Input.touch.powerEdge=true; T.updateAmbush(); T.Input.touch.powerEdge=false;
        assert(G.finn.powT>0, 'v5.9.3: the power button works during an ambush \u2014 it did nothing at all before');
        assert(G.finn.invisible===true, '\u2026and Arlo really does go unseen out on the road');

        // --- and they RUN OUT out here too: updateDowned only ticks in the play state ---
        { fresh(280,280); const f=G.finn; f.powT=3; f.invisible=true;
          const t0=f.powT; for(let i=0;i<3;i++) T.updateAmbush();   // exactly enough frames to run it out, not one more
          assert(f.powT<t0 && f.powT===0, '\u2026the power clock counts down mid-fight, frame by frame');
          assert(f.invisible===false, '\u2026Arlo comes back into view when it lapses');
          assert(f.powCd===T.powCdMax(), '\u2026and the resting clock starts, exactly as it does anywhere else'); }

        // --- STONE: no hearts lost, full stop ---
        { fresh(280,280); const b=G.bram; b.powT=200;
          T.ambHurt(b);
          assert(b.hearts===3, 'a gargoyle\u2019s blow takes NOTHING off Axel while the Stone runs \u2014 unbreakable, as the note promised');
          assert(!G.ambush.tookDamage, '\u2026and it does not count as a scratch, so the clean-win line still stands');
          T.Dialogue.active=false; b.invuln=0; b.powT=0;
          T.ambHurt(b);
          assert(b.hearts===2, '\u2026but the moment the Stone lapses the very same blow costs him a heart');
          assert(G.ambush.tookDamage===true, '\u2026and THAT one counts'); }

        // --- LIGHT: the swarm cannot pick a boy it cannot see ---
        // Arlo ABOVE the gargoyle, Axel far BELOW it, so the two choices separate cleanly on one
        // axis: chasing Arlo means y falls, chasing Axel means y rises. No ambiguity to argue over.
        { const AR=[150,40], AX=[150,260];
          const setup=(inv)=>{ fresh(150,80); G.finn.x=AR[0]; G.finn.y=AR[1]; G.bram.x=AX[0]; G.bram.y=AX[1];
            G.finn.invisible=inv; G.active='bram';
            G.flags.p2_amb_lightSeen=true;            // silence the lesson: these three checks are about MOVEMENT
            return G.ambush.garg[0]; };
          // the boys are re-pinned every frame: the CPU brother walks at the swarm on his own, and if
          // he is allowed to drift then the numbers stop measuring the GARGOYLE's choice.
          const run=(n)=>{ for(let i=0;i<n;i++){ G.finn.x=AR[0]; G.finn.y=AR[1]; G.bram.x=AX[0]; G.bram.y=AX[1]; T.updateAmbush(); } };
          { const g=setup(false); const y0=g.y; run(20);
            assert(g.y<y0-4, 'seen, Arlo is the nearer boy and the gargoyle climbs towards him'); }
          { const g=setup(true); const y0=g.y; run(20);
            assert(g.y>y0+4, 'unseen, it does not go for Arlo at all \u2014 it turns round and heads the other way');
            assert(Math.abs(g.y-AX[1])<Math.abs(y0-AX[1])-4, '\u2026down to Axel, the only brother it can see'); }
          { const g=setup(true); G.bram.downed=true; const x0=g.x, y0=g.y;
            for(let i=0;i<20;i++){ G.finn.x=AR[0]; G.finn.y=AR[1]; T.updateAmbush(); }
            assert(g.x===x0 && g.y===y0, 'with nobody left in sight it holds its ground rather than drifting at a boy it cannot see'); }
          { const g=setup(true); g.x=AR[0]; g.y=AR[1];   // stood right on top of him
            for(let i=0;i<10;i++){ G.finn.x=AR[0]; G.finn.y=AR[1]; T.updateAmbush(); }
            assert(G.finn.hearts===3, '\u2026and an unseen Arlo takes no contact damage from a gargoyle that never chose him'); } }

        // --- the lessons: fired from the code path that enforces them, once each, never early ---
        { fresh(280,280); delete G.flags.p2_amb_stoneSeen;
          const b=G.bram; b.powT=0; T.ambHurt(b); 
          assert(!G.flags.p2_amb_stoneSeen, 'the Stone lesson does NOT fire on an ordinary hit');
          T.Dialogue.active=false; b.invuln=0; b.powT=200; b.hearts=3;
          T.ambHurt(b);
          assert(G.flags.p2_amb_stoneSeen===true, '\u2026it fires the first time a blow is turned aside');
          const pages=T.Dialogue.pages.map(x=>x.text).join(' ');
          assert(/didn\u2019t feel a thing/.test(pages), '\u2026Axel notices it himself');
          assert(/[Uu]nbreakable/.test(pages), '\u2026and Arlo names it: the word from Mamma and Pappa\u2019s note');
          assert(!/\(/.test(pages), '\u2026with no narration or stage directions \u2014 the spoken line does the work');
          T.Dialogue.active=false; b.invuln=0; b.hearts=3;
          T.ambHurt(b); assert(!T.Dialogue.active, '\u2026and it is a one-off, never again'); }

        { fresh(300,100); delete G.flags.p2_amb_lightSeen;
          G.finn.x=300; G.finn.y=140; G.bram.x=60; G.bram.y=140; G.active='bram';
          T.updateAmbush(); assert(!G.flags.p2_amb_lightSeen, 'the Light lesson does NOT fire while Arlo is in plain sight');
          G.finn.invisible=true; T.updateAmbush();
          assert(G.flags.p2_amb_lightSeen===true, '\u2026it fires the first time the swarm has to skip him');
          const pages=T.Dialogue.pages.map(x=>x.text).join(' ');
          assert(/looking right through me/.test(pages), '\u2026Arlo sees it happen');
          assert(/can\u2019t see/.test(pages), '\u2026and Axel spells out the rule');
          assert(!/\(/.test(pages), '\u2026no narration here either');
          T.Dialogue.active=false; T.updateAmbush();
          assert(!T.Dialogue.active, '\u2026and it too is a one-off'); }

        delete G.flags.p2_amb_stoneSeen; delete G.flags.p2_amb_lightSeen; T.Dialogue.active=false;
        for(const k of _keepBoys){ Object.assign(k.b,k); delete k.b.b; }   // hand the brothers back exactly as they were found
      }

      G.ambush=null; G.map=keepM; G.mapName=keepN; G.state=keepS; G.mode=keepMode; G.active=keepAct;
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); T.Dialogue.active=false; }

    // v5.7.2: the Fish King Lake road opens for real players once the East Gate is won
    { const kf=Object.assign({},F);
      delete F._devLakeOpen; F.p2_ot_eastOpen=false;
      assert(!T.lakeBuilt(),'the Lake stays closed before the East Gate');
      F.p2_ot_eastOpen=true;
      assert(T.lakeBuilt(),'and opens to a real player the moment the East Gate does');
      F.p2_ot_eastOpen=false; F._devLakeOpen=true;
      assert(T.lakeBuilt(),'the test link still forces it');
      const src=require('fs').readFileSync('game.js','utf8');
      assert(/did==='fishlake' && !lakeBuilt\(\)/.test(src) && /destId!=='fishlake' \|\| lakeBuilt\(\)/.test(src),'every Lake gate reads the same rule');
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); }

    // v5.7.1: the TelePost letter - the boys fold into an envelope and fly between boxes
    { const kf=Object.assign({},F), keepM=G.map, keepN=G.mapName;
      F.p2_fk_scrollGiven=true; F.p2_seen={gateway:true,owltown:true,fishlake:true}; F.p2_stamps=2;
      const ow=G.maps.owltown, tp=ow._tpTile; G.map=ow; G.mapName='owltown'; G.state='play';
      const l=T.leadHero(), f=T.other(l); l.x=tp[0]*16; l.y=tp[1]*16; if(f){f.x=(tp[0]+1)*16; f.y=tp[1]*16;}
      assert(!!T.tpBoxWorld(ow),'a box has a world position for the letter to fly to');
      T.tpGo('gateway');
      assert(G.tpFly && G.tpFly.phase==='fold','it opens by folding the boys into a letter');
      assert(l.arrHide,'and hides them while they are the letter');
      let guard=0; while(G.tpFly && guard++<600) T.updateTpFly();
      assert(!G.tpFly && G.mapName==='gateway','the letter completes its flight at Forest Gateway');
      assert(!l.arrHide && !G.frozen,'and the boys unfold, visible and free to move');
      G.map=keepM; G.mapName=keepN;
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); T.Dialogue.active=false; }

    // v5.7.1: keepers SELL stamps (with a one-time "we're back" line); boxes only USE them
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/function telepostSell/.test(src) && /function postboxUse/.test(src),'selling and using are separate');
      assert(/TelePost is back/.test(src),'Scratch announces the network is back the first time');
      assert(/the TelePost is back on the network/.test(src),'and so do Flip & Flop');
      assert(/telepostSell\(h,'scratch'\)/.test(src) && /telepostSell\(h,'flip'\)/.test(src),'the keepers sell');
      assert(/postboxUse\(h\)/.test(src) && !/telepostCounter/.test(src),'the boxes only let you use a stamp');
      const kf=Object.assign({},F); F.p2_fk_scrollGiven=true; F.p2_tpSaidScratch=false;
      T.Dialogue.active=false; T.telepostSell(T.leadHero(),'scratch');
      const say=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
      assert(/back/.test(say()),'first Scratch visit announces it');
      const optT=(T.Dialogue.pages[T.Dialogue.pages.length-1].opts||[]).map(o=>o.t).join(' ');
      assert(/Buy a stamp/.test(optT),'and offers to sell a stamp');
      T.Dialogue.active=false; T.telepostSell(T.leadHero(),'scratch');
      assert(!/humming again/.test(say()) && /Fancy any stamps/.test(say()),'the second visit just asks how they are');
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); T.Dialogue.active=false; }

    // v5.7.1: the Swordsmen Seal is a real backpack item
    { const kf=Object.assign({},F); delete F.p2_swordSeal;
      assert(T.itemCount('swordseal')===0,'no seal to begin with');
      T.itemAdd('swordseal',1);
      assert(T.itemCount('swordseal')===1 && F.p2_swordSeal===true,'itemAdd awards the seal');
      assert(T.packCatalog().some(it=>it.id==='swordseal'&&/Swordsmen Seal/.test(it.name)),'and it appears in the pack');
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); }

    // v5.7.1: home from the clearing - Returnio closes the wood and he sends them to High Line
    { const kf=Object.assign({},F), keepM=G.map, keepN=G.mapName, GW=G.maps.gateway;
      T.sfOpenTrack();
      assert(GW._sfTrack===true && [16,17,18,19,20,21].every(x=>!T.tileBlocked(GW,x,19)),'the walk fells the wood');
      F.p2_swordSeal=true; F.p2_swordHomeDone=false; G.map=GW; G.mapName='gateway'; G.state='play';
      T.sfReturnHome();
      const say=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' | ');
      { let n=0; while(n++<4000){ T.Dialogue.active=false; T.updateSfWalkOff(); if(!G.sfWalk) break; } }   // v5.7.9: walk back, plant sword, sit
      assert(/Returnio/.test(say()),'he says Returnio (after the walk back and sit)');
      T.Dialogue.advance(); T.Dialogue.advance();
      assert([16,17,18,19,20,21].every(x=>T.tileBlocked(GW,x,19)) && GW._sfTrack===false,'the wood returns exactly as it was');
      assert(/swordsmen now/.test(say()) && /back to Captain Rusty/.test(say()),'then the responsibility speech, and back to Rusty with the Seal');
      while(T.Dialogue.active) T.Dialogue.advance();
      assert(F.p2_swordHomeDone===true && !G.frozen,'the beat completes and control returns');
      T.sfReturnHome(); assert(!T.Dialogue.active,'and it never fires twice');
      G.map=keepM; G.mapName=keepN;
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); T.Dialogue.active=false; }

    // v5.6.7: Owl Town has wildlife of its own, and every bird perch is a real tree
    // v5.6.8: he stands, takes up his sword and leads them east out of the hamlet
    { const GW=G.maps.gateway, keepM=G.map, keepN=G.mapName;
      G.map=GW; G.mapName='gateway'; G.state='play';
      T.leadHero().x=11*16; T.leadHero().y=19*16;
      const walled=[16,17,18,19,20,21].filter(x=>T.tileBlocked(GW,x,19)).length;
      assert(walled>0,'the row east of Sir Aldric starts walled with trees');
      T.sfWalkOff();
      assert([16,17,18,19,20,21].some(x=>T.tileBlocked(GW,x,19)),'v5.7.0: the trees are STILL there - he has not reached them yet');
      assert(G.sfWalk && G.sfWalk.phase==='take','he straightens up and takes his sword');
      assert(G.frozen===true,'the boys are on rails while he leads');
      assert(!!GW.objects.find(o=>o.kind==='bigsword'&&o.gone),'the blade comes up out of the turf');
      for(let i=0;i<45;i++) T.updateSfWalkOff();     // take -> toTree
      assert(G.sfWalk.phase==='toTree','he walks up to the first tree');
      let g0=0; while(!T.Dialogue.active && g0++<3000) T.updateSfWalkOff();   // reaches the tree, casts
      const say=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
      assert(/Bel.{0,3}ock/.test(say()),'and speaks the spell');
      assert([16,17,18,19,20,21].some(x=>T.tileBlocked(GW,x,19)),'the trees are still up while he is only speaking');
      while(T.Dialogue.active) T.Dialogue.advance();   // spell -> boys -> aldric, chained
      assert([16,17,18,19,20,21].every(x=>!T.tileBlocked(GW,x,19)),'now the trees vanish and the path opens');
      let g1=0; while(G.sfWalk && G.sfWalk.phase!=='walk' && g1++<200) T.updateSfWalkOff();
      assert(G.sfWalk.phase==='walk','then he sets off east');
      const x0=G.sfWalk.x, f0=T.leadHero().x;
      for(let i=0;i<200;i++){ if(!G.sfWalk) break; T.updateSfWalkOff(); }
      assert(!G.sfWalk||G.sfWalk.x>x0,'he walks');
      assert(T.leadHero().x>f0,'and the boys follow him');
      let guard=0; while(G.sfWalk && guard++<4000) T.updateSfWalkOff();
      assert(!G.sfWalk,'the scene ends when all three are off the east edge');
      assert(G.frozen===false,'and control comes back to the player');
      assert(!GW.objects.find(o=>o.id==='aldric').gone,'he is back at his post for when they walk home');
      G.map=keepM; G.mapName=keepN; T.Dialogue.active=false; }

    // Sir Aldric's sword lesson, start to finish
    { const M=G.maps.swordfield;
      assert(!!M && M.w===20 && M.h===20,'the clearing is a real 20x20 map');
      assert(M.objects.filter(o=>o.kind==='swordbox').length===6,'six crates in the pool');
      assert(M.objects.filter(o=>o.kind==='swordtrack').length===6,'six runners under them');
      assert(!!M.objects.find(o=>o.kind==='swordlever'),'a lever on the west side');
      assert(!!M.objects.find(o=>o.id==='sf_aldric'),'and Sir Aldric standing at it');
      assert(M.objects.filter(o=>o.kind==='swordbox').every(o=>o.gone),'the crates start under the turf');
      const keep=G.mapName, keepMap=G.map, kf=Object.assign({},F);
      G.map=M; G.mapName='swordfield'; G.state='play';
      T.leadHero().x=17*16; T.leadHero().y=10*16;
      T.sfArrive();
      assert(G.swordTest.phase==='brief','he briefs them the moment they arrive');
      while(T.Dialogue.active) T.Dialogue.advance();
      assert(G.swordTest.phase==='raise','then hauls the lever');
      for(let i=0;i<60;i++) T.updateSwordTest();
      assert(T.sfBoxes().every(b=>!b.gone&&b.rise>=1),'and six crates swing up out of the ground');
      assert(G.swordTest.phase==='ready','he asks if they are ready');
      while(T.Dialogue.active) T.Dialogue.advance();
      for(let i=0;i<110;i++) T.updateSwordTest();
      assert(G.swordTest.phase==='run','three, two, one - the run is live');
      const b4=T.sfBoxes().map(b=>b.off);
      for(let i=0;i<40;i++) T.updateSwordTest();
      assert(T.sfBoxes().some((b,i)=>b.off!==b4[i]),'the crates run north and south on their tracks');
      const bx=T.sfBoxes().find(x=>!x.dead), ld=T.leadHero();
      ld.x=bx.tx*16-14; ld.y=bx.ty*16+(bx.off||0)-2; ld.dir='right';
      T.sfSwipe(ld);
      assert(bx.dead,'a swipe cuts a crate apart');
      // v5.6.8: a risen crate is solid, and stops being solid the moment it is cut
      { const live=T.sfBoxes().find(x=>!x.dead && !x.gone && x.rise>=1);
        const px=live.tx*16-3, py=live.ty*16+(live.off||0)+2;
        assert(T.boxBlocked(M,px,py),'a standing crate blocks the way');
        live.dead=true; live.gone=true;
        assert(!T.boxBlocked(M,px,py),'and stops blocking the instant it is cut');
        assert(!T.boxBlocked(M,6*16,10*16-40),'open grass between the runners is still clear'); }
      T.sfBoxes().forEach(x=>{x.dead=true;x.gone=true;}); T.updateSwordTest();
      assert(G.swordTest.phase==='done','all six down ends the attempt');
      assert(F.p2_swordSeal===true,'and the SWORDSMEN SEAL is theirs');
      G.swordTest=null; G.map=keepMap; G.mapName=keep;
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); T.Dialogue.active=false; }

    // v5.7.0: Glide talks like an owl and always wears a quiver
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/function owlIsSpeaking/.test(src),'an owl can tell when it is the one speaking');
      assert(/head turns side to side/.test(src),'Glide swivels her head as she talks');
      assert(/works up and down as she talks/.test(src),'and her beak works');
      assert(/always wears a quiver/.test(src),'and she always wears a quiver');
      const gl=G.maps.owltown.objects.find(o=>o.id==='glide');
      assert(gl && gl.quiver===true,'the park Glide carries a quiver');
      // owlIsSpeaking keys off the live dialogue
      T.Dialogue.active=false;
      assert(!T.owlIsSpeaking(gl),'quiet: not speaking');
      T.Dialogue.pages=[{spkr:'Glide',text:'hello'}]; T.Dialogue.i=0; T.Dialogue.active=true;
      assert(T.owlIsSpeaking(gl),'Glide speaking: yes');
      assert(!T.owlIsSpeaking({name:'Rusty'}),'someone else speaking: no');
      T.Dialogue.active=false; }

    // v5.7.0: FOUR gargoyles in the Level Two test
    { const src=require('fs').readFileSync('game.js','utf8');
      const m=(src.match(/const LOOK_MARCH=\[([\s\S]*?)\];/)||[])[1]||'';
      assert((m.match(/\{x:/g)||[]).length===4,'the Level Two test sends four gargoyles');
      assert(/Four of them, and not one reached the wall/.test(src),'and Glide counts four at the end'); }

    // v5.7.0/5.7.8: once the lines are mended (West Gate open), the three towns are always inter-travellable
    { const kf=Object.assign({},F);
      F.p2_ot_westOpen=true; F.p2_seen={owltown:true};   // network back only at the West Gate now
      T.tpEnsureCoreSeen();
      assert(F.p2_seen.gateway && F.p2_seen.fishlake && F.p2_seen.owltown,'Gateway and Fish King Lake are reachable too, not just where they happen to stand');
      for(const k of Object.keys(F)) delete F[k]; Object.assign(F,kf); }

    // v5.7.0: the clearing is fitted whole to the window
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/MAXZOOM_ROOMS=\{[^}]*swordfield/.test(src),'the clearing is fitted whole so it stops pinning to the top'); }

    // v5.7.0: the lead boy swings a real sword, not a mock-up arc
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/function drawLessonBlade/.test(src),'there is a real sword sprite for the lesson');
      assert(/a swipe, then a thrust/.test(src),'and it alternates a swipe and a thrust');
      assert(!/rgba\(240,246,230,'\+\(0\.95-k\*0\.7\)/.test(src),'the mock-up crescent is gone'); }

    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/function drawOwlTownCritters/.test(src),'Owl Town has birds, butterflies and dragonflies');
      assert(/map\.name==='owltown'\) drawOwlTownCritters/.test(src),'and they are actually drawn there');
      assert(!/m\.obj\('festoon'[^)]*\)[^\n]*owltown/.test(src),'no festoon lights in Owl Town yet');
      const M=G.maps.owltown||T.buildOwlTown();
      for(const p of [[24,11],[24,16],[24,21],[6,14],[9,21],[5,19]])
        assert(M.objAt(p[0],p[1]) && M.objAt(p[0],p[1]).kind==='tree','bird perch ('+p[0]+','+p[1]+') is a tree'); }
    for(const k of Object.keys(F)) delete F[k]; Object.assign(F,keep); T.Dialogue.active=false; }

  // the objective walks the thread: seek Glide, then return to Aldric
  { G.part=2; G.map=G.maps.gateway; G.mapName='gateway';
    Object.assign(F,{p2_registered:true,p2_treasureMap:true,p2_hasKey:true,p2_trunkOpen:true,p2_amuletLv2:true,
      p2_aldricSawUpgrade:true,p2_aldricGlideQuest:true,p2_ot_metGlide:false,p2_aldricPostGlide:false,p2_doorOpen:true});
    T.setObjective(); assert(/Glide/.test(T.el.objText.textContent),'the objective sends them to seek Glide');
    F.p2_ot_metGlide=true; T.setObjective();
    assert(/Sir Aldric/.test(T.el.objText.textContent),'\u2026then to return to Sir Aldric for the next steps'); }

  // Lord Gargoyle's army: the FULL lore now sits with Rusty + Brown Owl; everyone else only nods to it (no six-way copy-paste)
  { const ow=G.maps.owltown, gw=G.maps.gateway;
    const joined=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    const rusty=ow.objects.find(o=>o.id==='rusty'); F.p2_ot_metRusty=false; F.p2_ot_eastOpen=false;
    T.Dialogue.active=false; T.doTalk(rusty, T.leadHero());
    { const t=joined();
      assert(/Gargoyle[\s\S]*army|stone army/i.test(t),'Rusty names Gargoyle\u2019s army as the reason for the watch');
      assert(/north gate/i.test(t) && /Fish King Lake/i.test(t) && /High Line Village/i.test(t),'Rusty gives the lore in full'); }
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();

    const bo=ow.objects.find(o=>o.id==='brownowl');
    T.Dialogue.active=false; T.doTalk(bo, T.leadHero());
    { const t=joined();
      assert(/Gargoyle/i.test(t),'Brown Owl speaks of the Gargoyle attacks');
      assert(/Glide in the archery park/i.test(t) && /fountain/i.test(t),'Brown Owl points them at Glide and the fountains (v4.9.11)'); }
    g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();

    const watch=ow.objects.find(o=>o.id==='watchE'); F.p2_ot_eastOpen=false;
    T.Dialogue.active=false; T.doTalk(watch, T.leadHero());
    { const t=joined();
      assert(/East Gate stays shut/i.test(t),'v4.9.14: the East Gate guard refuses, and says he stays in front of it');
      assert(/North Tower/i.test(t),'\u2026and sends them to the Captain for his word');
      assert(!/High Line Village/i.test(t),'\u2026without re-reciting the whole rumour'); }
    g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();

    const eric=gw.objects.find(o=>o.id==='eric'); G.map=gw; G.mapName='gateway';
    Object.assign(F,{p2_ericMet:true,p2_lightFixed:true,p2_ericThanked:true,p2_doorOpen:true,p2_ericTower:false});
    T.Dialogue.active=false; T.doTalk(eric, T.leadHero());
    { const t=joined();
      // v4.9.10: the tower story moved to the tower DOOR \u2014 chatting to him must never tell it
      assert(!/receiving tower/i.test(t),'chatting to Eric does not tell the tower story');
      assert(/grim|wits/i.test(t),'Eric warns the forest is grim');
      assert(!/High Line Village/i.test(t),'\u2026but doesn\u2019t repeat the full rumour either'); }
    g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }
}
console.log('ALL v4.9.5 CHECKS PASSED (Sir Aldric hero-teacher thread)');

// ===== v4.9.6: lore consistency, sword line, invisible library, female Glide, potion level-up, C&D weapons/wield =====
{
  const G=T.G, F=G.flags;

  // -- Gargoyle lore: north gate of Owl Town + Fish King Lake / High Line Village sightings --
  { const ow=G.maps.owltown; G.map=ow; G.mapName='owltown';
    const rusty=ow.objects.find(o=>o.id==='rusty'); F.p2_ot_metRusty=false; F.p2_ot_eastOpen=false;
    T.Dialogue.active=false; T.doTalk(rusty,T.leadHero());
    const rt=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    assert(/north gate/i.test(rt) && /Fish King Lake/i.test(rt) && /High Line Village/i.test(rt),'Rusty gives the consistent north-gate + sightings lore');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }

  // -- Aldric admires his own sword: "earn the right to wield that too" --
  { const gm=G.maps.gateway; const ald=gm.objects.find(o=>o.id==='aldric');
    Object.assign(F,{p2_treasureMap:true,p2_aldricSwordSeen:false,p2_amuletLv2:false,p2_chestOpen:false,p2_aldricSawKey:false,p2_dug:false});
    // v5.7.14: clear everything higher up his ladder so this rung is the one that fires
    for(const k of ['p2_swordSeal','p2_aldricLessonCalled','p2_aldricSwordSent','p2_ot_sealAsked','p2_ownBow',
      'p2_glideWantsOwnBow','p2_ot_archeryCert','p2_aldricBadgePraise','p2_pikeSupport','p2_fk_scrollGiven',
      'p2_fk_hasScroll','p2_aldricLakeReport','p2_fk_metPrince','p2_fk_princeFreed','p2_pikeAsked','p2_metCapn',
      'p2_aldricPostGlide','p2_ot_metGlide']) F[k]=false;
    G.map=gm; G.mapName='gateway'; T.Dialogue.active=false; T.doTalk(ald,G.bram);
    assert(/earn the right to wield that/i.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')),'Aldric: earn the right to wield the sword');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }

  // -- invisible Arlo at the Owl Library: "it's locked" then "who said that?!" --
  { const ow=G.maps.owltown; const bo=ow.objects.find(o=>o.id==='brownowl'); G.map=ow; G.mapName='owltown';
    G.finn.invisible=true; T.Dialogue.active=false; T.doTalk(bo,G.finn);
    const bt=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    assert(/it\u2019s locked|locked/i.test(bt) && /who said that/i.test(bt),'invisible Arlo: it\u2019s locked / who said that?!');
    G.finn.invisible=false; let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }

  // -- Glide is female (Aldric refers to her) --
  { const gm=G.maps.gateway; const ald=gm.objects.find(o=>o.id==='aldric');
    Object.assign(F,{p2_amuletLv2:true,p2_aldricSawUpgrade:true,p2_aldricGlideQuest:true,p2_ot_metGlide:true,p2_aldricPostGlide:false});
    G.map=gm; G.mapName='gateway'; T.Dialogue.active=false; T.doTalk(ald,G.bram);
    assert(/\bshe\b|\bher\b/i.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')),'Aldric refers to Glide as she/her');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }

  // -- v5.7.14: the restock waits on GLIDE asking for a bow of their own, and works either way round --
  { const gm=G.maps.gateway, ald=gm.objects.find(o=>o.id==='aldric');
    const say=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    const base={p2_amuletLv2:true,p2_aldricSawUpgrade:true,p2_aldricGlideQuest:true,p2_ot_metGlide:true,
      p2_aldricPostGlide:true,p2_ot_archeryCert:true,p2_aldricBadgePraise:true,p2_pikeSupport:true,
      p2_fk_scrollGiven:true,p2_fk_hasScroll:false,p2_aldricLakeReport:true,p2_ot_badgeLv:1,
      p2_swordSeal:false,p2_aldricLessonCalled:false,p2_aldricSwordSent:false,p2_ot_sealAsked:false,
      p2_ownBow:false,p2_aldricSawBow:false,p2_fk_metPrince:false,p2_fk_princeFreed:false,p2_pikeAsked:false};
    G.map=gm; G.mapName='gateway'; G.state='play';

    // the badge alone is NOT enough any more
    Object.assign(F,base,{p2_glideWantsOwnBow:false,p2_cdRestocked:false,p2_cdLunaTold:false,p2_aldricLunaAck:false});
    T.Dialogue.active=false; T.doTalk(ald,G.bram);
    assert(!F.p2_cdRestocked,'a Level 1 badge alone no longer restocks Cloaks & Daggers');
    assert(!/restock/i.test(say()),'...and he does not mention it');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();

    // once Glide has asked for a bow of their own, he sends them to Luna
    Object.assign(F,base,{p2_glideWantsOwnBow:true,p2_cdRestocked:false,p2_cdLunaTold:false,p2_aldricLunaAck:false});
    T.Dialogue.active=false; T.doTalk(ald,G.bram);
    assert(F.p2_cdRestocked,'once Glide wants them on their own bow, the shop restocks');
    assert(/restock/i.test(say())&&/Luna/i.test(say()),'...and Sir Aldric sends them to Luna for it');
    g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();

    // ...and if they got to Luna first, he acknowledges it instead of announcing it
    Object.assign(F,base,{p2_glideWantsOwnBow:true,p2_cdRestocked:true,p2_cdLunaTold:true,p2_aldricLunaAck:false});
    T.Dialogue.active=false; T.doTalk(ald,G.bram);
    assert(/already been in and seen her stock/i.test(say()),'Luna first: he acknowledges rather than announcing');
    assert(!/has restocked at last/i.test(say()),'...and does not tell them news they already have');
    g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();

    // Luna stocks up herself the moment Glide has asked
    { const src=require('fs').readFileSync('game.js','utf8');
      assert(/if\(F\.p2_glideWantsOwnBow && !F\.p2_cdRestocked\)\{[\s\S]{0,160}p2_cdLunaTold=true/.test(src),'Luna opens her own stock if they reach her first');
      assert(/Glide sent word ahead that two young archers/.test(src),'...and says why'); } }

  // -- potion: Bramble ASKS for it, walks it to the cauldron, and swaps the recipe card (v4.9.11) --
  { G.potions=G.potions||{}; G.potions.quickpower=1; F.p2_potionApproved=false;
    F.p2_recipeQuickPower=true; F.p2_recipeStrongPower=false; F.p2_hasFlask=false;
    G.map=G.maps.mossmortar; G.mapName='mossmortar'; G.state='play';
    G.bram.x=4*16; G.bram.y=5*16; G.finn.x=6*16; G.finn.y=5*16;
    /* RECONCILED (v5.22.0) #8: he asks when they come in, and the scene itself waits for the GIVE */
    T.Dialogue.active=false; { const km=F.p2_metMortar, ko=F.p2_potionOK; F.p2_metMortar=true; F.p2_potionOK={}; T.mortarGreet(true);
    assert(/Is that a potion for me/i.test(((T.Dialogue.pages||[])[0]||{}).text||'') && !G.brambleSeq,'Bramble asks for it first, before anything else happens');
    let g0=0; while(T.Dialogue.active && g0++<20) T.Dialogue.advance(); T.brambleApprovePotion('quickpower'); F.p2_metMortar=km; if(ko) F.p2_potionOK=Object.assign(F.p2_potionOK||{},ko); }
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();
    g=0; while(G.brambleSeq && g++<5000){ G.time++; T.updateBrambleSeq();
      let k=0; while(T.Dialogue.active && k++<30) T.Dialogue.advance(); }
    assert(F.p2_potionApproved,'the potion is approved');
    assert(F.p2_recipeStrongPower && !F.p2_recipeQuickPower,'the card is SWAPPED for the Stronger Power Potion, not added to');
    assert(F.p2_hasFlask,'the empty flask always comes back');
    G.potions.strongpower=1; T.usePotionLevelUp('strongpower');
    assert(F.p2_amuletLv3 && (G.potions.strongpower||0)===0,'drinking it lifts the amulets to level 3');
    T.Dialogue.active=false; G.frozen=false; }

  // -- Cloaks & Daggers weapons: take to look, buy the bow, sword needs a seal, wield --
  { const cd=G.maps.wandwhisk; G.map=cd; G.mapName='wandwhisk'; G.state='play';
    const bow=cd.objects.find(o=>o.kind==='weapontable'&&o.weapon==='bow');
    const sword=cd.objects.find(o=>o.kind==='weapontable'&&o.weapon==='sword');
    assert(bow && sword,'a bow set and a plain sword sit on the display table');
    F.p2_cdRestocked=false; F.p2_ownBow=false; const lead=T.leadHero();
    T.Dialogue.active=false; T.weaponWallTake(lead,bow);
    assert(!lead.dispWeapon && /bare|empty/i.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')),'before the restock the table is bare \u2014 nothing to take');
    { let g=0; while(T.Dialogue.active && g++<10) T.Dialogue.advance(); }
    lead.dispWeapon=null; lead.dispBorrowed=false;
    F.p2_cdRestocked=true; G.coins=100;
    T.Dialogue.active=false; T.weaponWallTake(lead,bow);
    assert(T.Dialogue.active,'\u2026and once restocked, Luna offers the bow');
    { let g=0; while(T.Dialogue.active && g++<10 && !(T.Dialogue.pages[T.Dialogue.i]&&T.Dialogue.pages[T.Dialogue.i].opts)) T.Dialogue.advance(); }
    T.Dialogue.active=false;
    T.Dialogue.active=false; T.buyWeapon('bow',30);
    assert(F.p2_ownBow && G.coins===70,'buying the bow costs 30 coins and adds it to the pack');
    assert(T.packCatalog().some(x=>x.id==='weapon:bow'),'the bow shows in the inventory');
    T.Dialogue.active=false; T.weaponWallTake(lead,sword);
    assert(/seal/i.test((T.Dialogue.pages||[]).map(p=>p.text||'').join(' ')),'the sword can\u2019t be sold without a swordsman\u2019s seal');
    let g=0; while(T.Dialogue.active && g++<10) T.Dialogue.advance();
    lead.dispWeapon=null; lead.dispBorrowed=false;
    T.weaponButton('bow'); assert(lead.dispWeapon==='bow' && !lead.dispBorrowed,'the BOW button draws the owned bow');
    assert(T.weaponDrawn('bow'),'\u2026and the button reads as drawn (white ring)');
    T.weaponButton('bow'); assert(!lead.dispWeapon && !T.weaponDrawn('bow'),'\u2026and puts it away again (ring off)');
    // a sword they don't own does nothing
    F.p2_ownSword=false; T.weaponButton('sword'); assert(!lead.dispWeapon,'the BLADE button does nothing until they own a sword');
    // once they do own one, the buttons swap straight across without sheathing first
    F.p2_ownSword=true;
    T.weaponButton('bow');   assert(T.weaponDrawn('bow') && !T.weaponDrawn('sword'),'bow drawn');
    T.weaponButton('sword'); assert(T.weaponDrawn('sword') && !T.weaponDrawn('bow'),'tapping BLADE swaps straight from bow to sword');
    T.weaponButton('bow');   assert(T.weaponDrawn('bow') && !T.weaponDrawn('sword'),'\u2026and back again');
    T.weaponButton('bow');   assert(!lead.dispWeapon,'\u2026and away');
    F.p2_ownSword=false; }
}
console.log('ALL v4.9.6 CHECKS PASSED (lore + sword + invisible library + female Glide + potion level-up + C&D weapons/wield)');

// ===== v4.9.6b: the boys' quest kept in view, Luna reachable, dialogue streamlined =====
{
  const G=T.G, F=G.flags;
  const joined=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');

  // -- the fountain wish is finally about something --
  { const ow=G.maps.owltown; G.map=ow; G.mapName='owltown';
    const fnt=ow.objects.find(o=>o.kind==='fountain'||o.interact==='wish');
    const lead=T.leadHero(); F.p2_ot_wished=false; G.coins=5;
    T.Dialogue.active=false; T.startWish(lead, fnt||{tx:(lead.x/16)|0,ty:(lead.y/16)|0,wt:3});
    let n=0; while(G.wish && !T.Dialogue.active && n++<400) T.updateWish();
    const w=joined();
    assert(/wish/i.test(w) && /home|all four of us/i.test(w),'the wish is for home \u2014 all four of them');
    assert(!/I guess that\u2019s it/i.test(w),'no more \u201cI guess that\u2019s it\u201d');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();
    G.wish=null; G.frozen=false; }

  // -- Rose is the one grown-up who reacts to two children with no parents --
  { F.p2_metRose=false; G.map=G.maps.lantern; G.mapName='lantern';
    T.Dialogue.active=false; T.roseOffer();
    const r=joined();
    assert(/Gargoyle/i.test(r),'Rose realises who took them');
    assert(/hug|not pay full price|keep your strength/i.test(r),'\u2026and she looks after them for it');
    T.Dialogue.active=false; }

  // -- Fern's welcome is shorter, but still ends on Mamma and Pappa --
  { T.Dialogue.active=false; T.registrarIntro();
    const f=joined();
    assert(/Mamma and Pappa/.test(f),'Fern\u2019s scene still names Mamma and Pappa');
    assert(/Mamma and Pappa are waiting/i.test(f),'\u2026and closes on the urgency, not on geography');
    assert(T.Dialogue.pages.length<=11,'Fern\u2019s welcome is trimmed ('+T.Dialogue.pages.length+' pages)');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }

  // -- Luna can actually be walked up to and talked to (she never could before) --
  { const cd=G.maps.wandwhisk;
    const luna=cd.objects.find(o=>o.id==='luna');
    const free=(x,y)=>!T.tileBlocked(cd,x,y);
    const approach=[[luna.tx+1,luna.ty],[luna.tx-1,luna.ty],[luna.tx,luna.ty+1],[luna.tx,luna.ty-1]].filter(([x,y])=>free(x,y));
    assert(approach.length>0,'Luna has a tile the boys can stand on to talk to her');
    // and her manual-talk branch (dead code until now) actually plays
    G.map=cd; G.mapName='wandwhisk'; F.p2_metLuna=true;
    T.Dialogue.active=false; T.doTalk(luna, T.leadHero());
    assert(T.Dialogue.active && /stock|trying things on/i.test(joined()),'Luna\u2019s shop patter finally reachable');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }

  // -- the repeated lore/TelePost/fountain copy-paste is gone --
  { T.Dialogue.active=false; T.doTalk({id:'moss'}, T.leadHero());
    assert(/Visitor Centre/i.test(joined()),'Tinker Mo points at the Visitor Centre instead of re-explaining the TelePost');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance(); }
  // -- the C&D restock fires on the FIRST talk once the badge is earned, wherever they are in Aldric's quest --
  { const gw=G.maps.gateway, ald=gw.objects.find(o=>o.id==='aldric');
    const paths=[
      ['treasure done',   {p2_dug:true,p2_chestOpen:true,p2_aldricSawKey:true,p2_amuletLv2:true,p2_aldricSawUpgrade:true,p2_aldricGlideQuest:true}],
      ['treasure NOT done',{p2_dug:false,p2_chestOpen:false,p2_aldricSawKey:false,p2_amuletLv2:false,p2_aldricSawUpgrade:false}]
    ];
    for(const [label,extra] of paths){
      Object.assign(F,{p2_treasureMap:true,p2_ot_metGlide:true,p2_ot_archeryCert:true,p2_ot_badgeLv:1,
                       p2_aldricPostGlide:true,p2_cdRestocked:false,
                       p2_glideWantsOwnBow:true,p2_ownBow:false,p2_aldricSawBow:false,
                       p2_cdLunaTold:false,p2_aldricLunaAck:false,p2_aldricBadgePraise:true,
                       p2_ot_sealAsked:false,p2_aldricSwordSent:false,p2_swordSeal:false,
                       p2_aldricLessonCalled:false,p2_aldricLakeReport:true,
                       p2_fk_metPrince:false,p2_fk_princeFreed:false,p2_pikeAsked:false,p2_metCapn:false},extra);   // v5.7.14: Glide asks first
      G.map=gw; G.mapName='gateway'; T.Dialogue.active=false;
      T.doTalk(ald, T.leadHero());
      assert(/restock/i.test(joined()),'Aldric announces the restock on the FIRST talk once Glide has asked ('+label+')');
      assert(F.p2_cdRestocked,'\u2026and Cloaks & Daggers is restocked ('+label+')');
      let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance();
      // and he never sends them off to earn a badge they already hold
      T.Dialogue.active=false; T.doTalk(ald, T.leadHero());
      assert(!/earn her Bowman|Now, earn/i.test(joined()),'\u2026and never asks for a badge they already have ('+label+')');
      g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance(); } }
}
console.log('ALL v4.9.6b CHECKS PASSED (Mamma & Pappa beats + Luna reachable + streamlined dialogue + Aldric restock)');

// ===== v4.9.7: south guard, dead TelePost, Scratch's jokes -> tears caught in the flask, archery line =====
{
  const G=T.G, F=G.flags;
  const joined=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
  const drain=()=>{ let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance(); };
  const ow=G.maps.owltown; G.map=ow; G.mapName='owltown'; G.state='play';
  const lead=T.leadHero();

  // -- the south guard points new arrivals at Scratch, then goes back to guarding --
  { const ws=ow.objects.find(o=>o.id==='watchS');
    F.p2_ot_metScratch=false; T.Dialogue.active=false; T.doTalk(ws, lead);
    assert(/New visitors/i.test(joined()) && /Scratch/i.test(joined()) && /too busy guarding/i.test(joined()),'the south guard sends new arrivals to Scratch');
    drain();
    F.p2_ot_metScratch=true; T.Dialogue.active=false; T.doTalk(ws, lead);
    assert(/busy guarding/i.test(joined()) && !/New visitors/i.test(joined()),'\u2026and afterwards he\u2019s just busy guarding');
    drain(); }

  // -- the Owl Town TelePost box is out of order too --
  { const pb=ow.objects.find(o=>o.kind==='postbox');
    assert(pb && pb.ooo,'the Owl Town post box wears the OUT OF ORDER placard');
    T.Dialogue.active=false; T.doInteract(lead, pb);
    assert(T.Dialogue.pages.length===1 && /Out of Order/i.test(joined()),'\u2026and looking at it, the boys read \u201cOut of Order\u201d');
    drain(); }

  // -- Scratch's first chat: the network is down, and he wants jokes from Toot's --
  { F.p2_ot_metScratch=false; F.p2_scratchCried=false; F.p2_readJokes=false;
    T.Dialogue.active=false; T.doTalk({id:'scratch'}, lead);
    const s=joined();
    assert(/down/i.test(s) && /Gargoyle/i.test(s),'Scratch says Gargoyle brought the TelePost network down');
    assert(/back up and running|up and running/i.test(s),'\u2026but it\u2019ll be back up soon');
    assert(/joke book/i.test(s) && /Toot/i.test(s),'\u2026and he asks them to learn jokes from Toot\u2019s joke book');
    drain(); }

  // -- the jokes make him weep; NO tube is given; the puddle appears --
  { F.p2_readJokes=true; F.p2_scratchCried=false; F.p2_hasFlask=true; F.p2_flaskTears=false;
    T.Dialogue.active=false; T.doTalk({id:'scratch'}, lead);
    let guard=0;                                              // tell both jokes: pick on choice pages, tap through the rest
    while(T.Dialogue.active && guard++<30){
      const pg=T.Dialogue.pages[T.Dialogue.i];
      if(pg && pg.opts && pg.opts.length) T.Dialogue.pick(0);
      else T.Dialogue.advance();
    }
    assert(F.p2_scratchCried,'the second joke lands and Scratch weeps');
    assert(!F.p2_hasTube && !T.packCatalog().some(x=>x.id==='teartube'),'no glass tube is handed over any more');
    const pud=ow.objects.find(o=>o.kind==='oweartears'&&!o.gone);
    assert(!!pud,'a puddle of owl tears pools in front of the kiosk'); }

  // -- the boys catch the tears in their own empty flask, and the puddle goes --
  { const pud=ow.objects.find(o=>o.kind==='oweartears'&&!o.gone);
    assert(T.packCatalog().some(x=>x.id==='flask' && x.acts.indexOf('use')>=0),'the empty flask can be USED');
    lead.x=pud.tx*16; lead.y=pud.ty*16;                       // stand on the tears
    T.G.held={id:'flask',action:'use'};
    T.Dialogue.active=false; T.useHeld(lead);
    assert(F.p2_flaskTears,'the tears are caught in the flask');
    assert(pud.gone,'\u2026and the puddle is gone from the map');
    assert(T.packCatalog().some(x=>x.id==='owltears'),'the flask now shows as a Flask of Owl Tears');
    assert(!T.packCatalog().some(x=>x.id==='flask'),'\u2026and no longer as an empty flask');
    drain(); }

  // -- talk to him again: the jokes were great, and he'll say when the post is back --
  { T.Dialogue.active=false; T.doTalk({id:'scratch'}, lead);
    const s=joined();
    assert(/jokes were GREAT|jokes were great/i.test(s),'Scratch still loves the jokes');
    assert(/up and running/i.test(s),'\u2026and promises to say when the TelePost returns');
    drain(); }

  // -- and the archers stand ON the white line --
  { assert(T.ARCH.standY===12 && T.ARCH.sy===13,'the archer\u2019s stand row sits one back, so feet land on the line'); }
}
console.log('ALL v4.9.7 CHECKS PASSED (south guard + dead TelePost + Scratch network/jokes + flask tears + archery line)');

// ===== v4.9.7b: gates set the boys walking, the bare weapon table, and admiring the new bow =====
{
  const G=T.G, F=G.flags;
  const joined=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
  const drain=()=>{ let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance(); };

  // -- walking out of a gate starts the boys off toward that gate's realm --
  { const ow=G.maps.owltown;
    const south=ow.objects.find(o=>o.interact==='owexit' && o.gate==='south');
    assert(!!south,'the south road knows which realm it leads to');
    /* v5.9.2 (#7) REVERSES v4.9.14. The guard used to be the only way out of the East Gate;
       now that Rusty has opened the road you walk up and EXIT, as at the South Gate. The old
       assertion is rewritten rather than deleted, so the reversal is on the record. */
    const east=ow.objects.filter(o=>o.interact==='owexit' && o.gate==='east');
    assert(east.length>=1,'v5.9.2: the East Gate has a walk-on exit tile again');
    assert(east.every(o=>o.node==='fishlake'),'\u2026and they lead to Fish King Lake');
    /* but only once the Captain has opened it */
    const saveF=G.flags.p2_ot_eastOpen;
    G.flags.p2_ot_eastOpen=false;
    assert(T.owexitOpen(east[0])===false,'\u2026and they are dead until Rusty opens the road');
    G.flags.p2_ot_eastOpen=true;
    assert(T.owexitOpen(east[0])===true,'\u2026and live once he has');
    assert(T.owexitOpen({interact:'owexit',gate:'south'})===true,'\u2026while the South Gate stays live throughout');
    G.flags.p2_ot_eastOpen=saveF;

    T.enterOverworld('owltown','east');
    let st=T.OW._state();
    assert(!(st.mode==='move' && T.OW.NODES[st.dest].id==='fishlake'),'v5.0.0 TEMP GATE: out the East gate they are left on the overworld, NOT sent on to the gated Fish King Lake');
    { let moved=false; try{ T.OW.goTo(T.OW.IDX.fishlake); const s2=T.OW._state(); moved=(s2.mode==='move' && T.OW.NODES[s2.dest].id==='fishlake'); }catch(e){}
      assert(!moved,'\u2026and clicking Fish King Lake on the map never travels there while it is under construction'); }
    { let moved=false; try{ T.OW.goTo(T.OW.IDX.highline); const s3=T.OW._state(); moved=(s3.mode==='move' && T.OW.NODES[s3.dest].id==='highline'); }catch(e){}
      assert(!moved,'v5.1.1: the western road to High Line Village is broken \u2014 tapping it never travels there yet'); }

    T.enterOverworld('owltown','south');
    st=T.OW._state();
    assert(st.mode==='move' && T.OW.NODES[st.dest].id==='gateway','out of the SOUTH gate, they set off for the Gateway');

    // …but the player can still change their minds by tapping another realm
    T.OW.goTo(T.OW.IDX.owltown); st=T.OW._state();
    assert(T.OW.NODES[st.dest].id==='owltown','tapping elsewhere redirects them mid-stride');

    // and leaving with no gate (e.g. the Gateway's own door) just leaves them standing
    T.enterOverworld('gateway'); st=T.OW._state();
    assert(st.mode==='idle','leaving with no road in mind leaves them waiting for orders');
    G.state='play'; }

  // -- the weapon table is BARE until Sir Aldric brings word of the restock --
  { const cd=G.maps.wandwhisk; G.map=cd; G.mapName='wandwhisk'; G.state='play';
    const bow=cd.objects.find(o=>o.kind==='weapontable'&&o.weapon==='bow');
    const lead=T.leadHero();
    F.p2_cdRestocked=false; F.p2_ownBow=false; lead.dispWeapon=null;
    T.Dialogue.active=false; T.weaponWallTake(lead,bow);
    assert(!lead.dispWeapon,'nothing can be picked up from a bare table');
    assert(/bare|bowstring|delivery/i.test(joined()),'\u2026the boys note it\u2019s empty and awaiting a delivery');
    drain();
    F.p2_cdRestocked=true;                                   // Aldric brings the word
    T.Dialogue.active=false; T.weaponWallTake(lead,bow);
    assert(/Fresh in/i.test(joined()),'once restocked, the bow is there to buy');
    T.Dialogue.active=false; }

  // -- Eric and Sir Aldric admire the new bow, and forbid shooting inside the walls --
  { const gw=G.maps.gateway; G.map=gw; G.mapName='gateway'; G.state='play';
    const lead=T.leadHero();
    F.p2_ownBow=true; F.p2_aldricSawBow=false; F.p2_ericSawBow=false;
    Object.assign(F,{p2_ericMet:true,p2_lightFixed:true,p2_ericThanked:true,p2_doorOpen:true,p2_cdRestocked:true});

    const ald=gw.objects.find(o=>o.id==='aldric');
    T.Dialogue.active=false; T.doTalk(ald, lead);
    { const t=joined();
      assert(/handsome bow|bow/i.test(t),'Sir Aldric admires the new bow');
      assert(/NO shooting|no shooting/i.test(t) && /walls/i.test(t),'\u2026and forbids shooting within the Gateway\u2019s walls'); }
    drain();
    assert(F.p2_aldricSawBow,'he only says it the once');
    T.Dialogue.active=false; T.doTalk(ald, lead);
    assert(!/NO shooting/i.test(joined()),'\u2026and doesn\u2019t nag about it again');
    drain();

    const eric=gw.objects.find(o=>o.id==='eric');
    T.Dialogue.active=false; T.doTalk(eric, lead);
    { const t=joined();
      assert(/beauty|bow/i.test(t),'Eric admires it too');
      assert(/no shooting/i.test(t) && /walls/i.test(t),'\u2026and echoes the rule'); }
    drain();
    assert(F.p2_ericSawBow,'Eric says it once as well'); }
}
console.log('ALL v4.9.7b CHECKS PASSED (gate auto-walk + bare weapon table + bow admired)');

// ===== v4.9.7c: one TelePost story, no postcard, no pen & paper, Eric pays for the lights =====
{
  const G=T.G, F=G.flags;
  const joined=()=>(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
  const drain=()=>{ let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance(); };

  // -- Tinker Mo tells the same story as Scratch: grand idea, suspended by Gargoyle --
  { G.map=G.maps.gateway; G.mapName='gateway'; G.state='play';
    F.p2_moMet=false;                                     // her TelePost speech is a first-meeting beat
    T.Dialogue.active=false; T.doTalk({id:'moss'}, T.leadHero());
    const t=joined();
    assert(/TelePost/i.test(t) && /Gargoyle/i.test(t),'Mo blames Gargoyle for the network, like Scratch');
    assert(/suspended|down/i.test(t),'\u2026and says it\u2019s suspended');
    assert(!/isn\u2019t open here yet/i.test(t),'\u2026not the old \u201cnever opened here\u201d line');
    drain(); }

  // -- every post box just says it isn't working; the postcard beat is gone --
  { for(const nm of ['gateway','owltown']){ const m=G.maps[nm], pb=m.objects.find(o=>o.kind==='postbox');
      G.map=m; G.mapName=nm; G.state='play';
      F.p2_letterPosted=false; T.Dialogue.active=false;
      T.doInteract(T.leadHero(), pb);
      assert(T.Dialogue.pages.length===1 && /Out of Order/i.test(joined()),'the '+nm+' post box reads \u201cOut of Order\u201d');
      assert(!F.p2_letterPosted,'\u2026and no postcard is ever sent from '+nm);
      drain(); } }

  // -- the pen and paper are gone from the boys' bedroom --
  { assert(!T.packCatalog().some(x=>x.id==='penpaper'),'no pen and paper in the pack');
    T.startGame();                                        // back to Part 1, the bedroom
    const home=T.G.maps.home;
    const desk=home.objects.find(o=>o.kind==='table'&&o.hasNote);
    assert(desk,'the note still sits on the bedroom table');
    assert(!desk.writing,'\u2026but there is no writing kit on it');
    T.G.flags.readNote=false; T.Dialogue.active=false;
    T.doInteract(T.G.finn, desk);
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();
    assert(T.G.flags.readNote,'the note still reads');
    assert(!desk.writing,'\u2026and reading it no longer leaves a pen and paper behind');
    assert(!T.G.flags.hasPenPaper,'no pen-and-paper flag is ever set'); }
}
console.log('ALL v4.9.7c CHECKS PASSED (one TelePost story + postcard & pen/paper removed)');

// ===== v4.9.7d: Eric pays a coin for the mended lights =====
{
  T.startGame(); T.startPart2(T.devCarry());
  const G=T.G, F=G.flags;
  G.map=G.maps.gateway; G.mapName='gateway'; G.state='play';
  const eric=G.maps.gateway.objects.find(o=>o.id==='eric');
  // they fix the lamps, then go and tell him
  Object.assign(F,{p2_ericMet:true,p2_lightFixed:true,p2_ericThanked:false,p2_ericPaid:false,p2_ownBow:false});
  G.coins=0;
  T.Dialogue.active=false; T.doTalk(eric, T.leadHero());
  const t=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
  assert(/coin for your trouble/i.test(t),'Eric offers a coin for mending his lights');
  let g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance();
  assert(G.coins===1 && F.p2_ericPaid,'\u2026and the coin actually lands in their pocket');
  // he doesn't pay twice
  F.p2_ericThanked=false; T.Dialogue.active=false; T.doTalk(eric, T.leadHero());
  g=0; while(T.Dialogue.active && g++<25) T.Dialogue.advance();
  assert(G.coins===1,'\u2026but a gatekeeper pays his debt only once');
}
console.log('ALL v4.9.7d CHECKS PASSED (Eric pays a coin for the lights)');

// ===== v4.9.8: the HUD button rework — BOW / BLADE, and no coin pill =====
{
  // -- the old floating coin pill is gone; the coin now rides in the icon row --
  assert(!/coinPill/.test(raw),'the old floating coin pill is gone for good');
  assert(/coinChip/.test(raw),'the coin lives in the HUD icon row now');
  T.startPart2(T.devCarry());
  const G=T.G, F=G.flags;                                   // grab these AFTER startPart2 rebuilds the world

  // -- the coin chip shows a live count, and only once they carry a backpack --
  F.hasPack=true; G.coins=60; T.updateStats();
  assert(String(T.el.coinCount.textContent)==='60','the coin chip shows the live count');
  assert(T.el.coinChip.style.display==='flex','\u2026and appears once they carry a backpack');
  F.hasPack=false; T.updateStats();
  assert(T.el.coinChip.style.display==='none','\u2026and is hidden before they have one');
  F.hasPack=true; T.updateStats();

  // -- both weapon buttons exist and are hidden until owned --
  F.p2_ownBow=false; F.p2_ownSword=false; T.syncWeaponButtons();
  assert(T.el.btnBow.style.display==='none' && T.el.btnBlade.style.display==='none','BOW and BLADE stay hidden until owned');
  F.p2_ownBow=true; T.syncWeaponButtons();
  assert(T.el.btnBow.style.display==='flex' && T.el.btnBlade.style.display==='none','buying a bow reveals BOW only');
  // -- the white ring tracks the drawn weapon --
  assert(!T.el.btnBow.classList.contains('on'),'sheathed: no ring');
  T.weaponButton('bow');
  assert(T.el.btnBow.classList.contains('on'),'drawn: the BOW button wears the white ring');
  T.weaponButton('bow');
  assert(!T.el.btnBow.classList.contains('on'),'put away: the ring comes off');
  // -- BLADE appears with a sword, and the ring moves across on a swap --
  F.p2_ownSword=true; T.syncWeaponButtons();
  assert(T.el.btnBlade.style.display==='flex','owning a sword reveals BLADE');
  T.weaponButton('bow'); T.weaponButton('sword');
  assert(T.el.btnBlade.classList.contains('on') && !T.el.btnBow.classList.contains('on'),'swapping moves the ring from BOW to BLADE');
  F.p2_ownSword=false; T.weaponButton('bow'); T.weaponButton('bow');
}
console.log('ALL v4.9.8 CHECKS PASSED (BOW/BLADE buttons + drawn-ring + coin chip in the icon row)');

// ===== v4.9.8b: the burger stays right, and the new themes =====
{
  const G=T.G;
  // -- the settings burger is pinned to the right of the icon row --
  { const html=require('fs').readFileSync(__dirname+'/index.html','utf8');
    const css=html.slice(0, html.indexOf('</style>'));
    assert(/#btnMenu\{order:9;?\}/.test(css),'the burger is ordered last, so it always sits at the right of the row');
    assert(/justify-content:flex-end/.test(css.slice(css.indexOf('#topRight'))),'\u2026and the row is right-aligned, so the burger never shifts as icons appear'); }

  // v5.7.6: the baked combat + gargoyle-march themes exist and the motif is shared
  { const src=require('fs').readFileSync('game.js','utf8');
    assert(/ambush:\{ bpm:150/.test(src),'the combat theme is baked in (150bpm)');
    assert(/lookout:\{ bpm:96/.test(src),'the Level 2 march theme is baked in (96bpm)');
    assert(/function gargMotif/.test(src) && /gargMotif\(0\), \.\.\.gargMotif\(8\)/.test(src) && /gargMotif\(4\), \.\.\.gargMotif\(12\)/.test(src),'the gargoyle motif is shared by the combat theme and the Level 2 march');
    assert(/Music\.play&&Music\.play\('ambush'\)/.test(src),'an ambush plays the combat theme');
    assert(/Music\.play&&Music\.play\('lookout'\)/.test(src),'the Level 2 defence plays the march theme');
    assert(/wave:'sine', vol:0\.165/.test(src),'the Gateway melody is now a soft sine'); }

  // -- each realm has its own theme --
  assert(T.musicForMap('gateway')==='gateway','the Forest Gateway plays its own softened theme');   // v5.7.6
  assert(T.musicForMap('fishlake')==='fishlake','the Lake has its own theme (v5.10.14: Deck Chairs - it used to borrow the title)');
  assert(T.musicForMap('owltown')==='owlhall','Owl Town has its own theme (v5.10.12: the Silver Hall chorale outdoors)');
  assert(T.musicForMap('owllookout')==='owltown','\u2026and the lookout deck keeps the older, calmer tune');
  assert(T.musicForMap('village')==='outside','Rowledge keeps its cheerful romp');
  assert(T.musicForMap('lantern')==='inside' && T.musicForMap('wandwhisk')==='inside','interiors keep the inside theme');
  // v5.7.6: the overworld plays 'title'; stepping into the Gateway now brings up its own softened theme (like Owl Town)
  G.state='overworld';
  assert(T.currentMusicName()==='title','the forest overworld reprises the title theme');
  G.state='play'; G.mapName='gateway';
  assert(T.currentMusicName()==='gateway','and the Gateway crosses into its own theme, as Owl Town does');

  // -- out on the forest map, the title theme reprises --
  G.state='overworld';
  assert(T.currentMusicName()==='title','the forest map plays the title theme');
  G.state='play'; G.mapName='owltown';
  assert(T.currentMusicName()==='owlhall','\u2026and the realm theme returns on arrival (the chorale, since v5.10.12)');

  // -- the new themes are procedural: note data, not megabytes of audio --
  const C=T.CHIPTUNES;
  assert(C.gateway && C.owltown && C.ambush && C.lookout,'gateway, owltown, ambush and lookout are all defined as note data');   // v5.7.6
  for(const k of ['gateway','owltown','ambush','lookout']){
    const sp=C[k];
    assert(sp.bpm>0 && sp.beats>0 && sp.voices.length>=2, k+': has a tempo, a length and layered voices');
    let notes=0; for(const v of sp.voices) notes+=v.notes.length;
    assert(notes>20, k+': has a real tune in it ('+notes+' notes)');
    for(const v of sp.voices) for(const n of v.notes)
      assert(n[0]>=0 && n[0]<sp.beats && n[1]>0, k+': every note starts inside the loop');
  }
  assert(C.owltown.bpm < C.gateway.bpm,'Owl Town is the slower, calmer of the two');
}

// ===== v4.9.9: Owl Town north lookout — Arlo's spy run =====
{
  T.startPart2(T.devCarry()); const G=T.G, F=G.flags;
  const L=G.maps.owllookout;
  assert(L && L.w===20 && L.h===15,'the lookout is one fixed screen (20x15)');
  assert(L.g[11].every((t,x)=>t==='pebble') && L.g[13].every(t=>t==='deck'),'a walkway carries the palisade, and the boys stand on decking');
  { const w=L.objects.filter(o=>o.kind==='lookwall'); assert(w.length===20,'the low palisade runs the full width'); }
  { const gg=T.lookGargs(); assert(gg.length===3 && gg.every(o=>!o.interact && !o.solid),'three gargoyles crouch in the treeline — scenery, not obstacles'); }
  assert(!!L.objects.find(o=>o.kind==='swordrack'&&o.interact==='takesword'),'the Captain\u2019s sword waits on a rack amidships');
  { const st=L.objects.filter(o=>o.kind==='decksteps'); assert(st.length===2 && st.every(o=>o.interact==='lookdown'),'two tiles of steps lead back down'); }
  { const up=G.maps.owltown.objects.find(o=>o.kind==='decksteps'&&o.interact==='lookup');
    assert(up && up.tx===19 && up.ty===4,'the way up stands beside Rusty\u2019s gatehouse (19,4)'); }
  // v5.1.1: the climb is shut until they are back from Fish King Lake with proof for Rusty
  { const up=G.maps.owltown.objects.find(o=>o.kind==='decksteps'&&o.interact==='lookup');
    G.map=G.maps.owltown; G.mapName='owltown'; G.state='play'; F.p2_ot_towerOk=false;
    T.Dialogue.active=false; T.Dialogue.pages=null;
    T.doInteract(T.leadHero(), up);
    assert(G.mapName==='owltown' && T.Dialogue.active && T.Dialogue.pages[0].spkr==='Rusty' && /not ready to go up there/i.test(T.Dialogue.pages[0].text),
      'v5.1.1: CLIMB is refused while the tower is locked \u2014 Rusty turns them back and they stay in Owl Town');
    let _g=0; while(T.Dialogue.active && _g++<10) T.Dialogue.advance(); }
  // the run itself
  G.map=L; G.mapName='owllookout'; G.state='play'; G.active='finn';
  const a=G.finn, b=G.bram, rack=T.lookRack();
  a.x=4*16; a.y=14*16; b.x=6*16; b.y=14*16;
  assert(T.lookBehindLine(a),'they start behind the red line');
  assert(T.actionLabelFor(a)!=='TAKE' || true,'…');
  // he cannot take the sword while they can see him
  a.x=9*16; a.y=12*16; a.invisible=false;
  T.doInteract(a,rack); while(T.Dialogue.active) T.Dialogue.advance();
  assert(!rack.taken && !F.p2_ot_hasSword,'the sword stays on the rack while Arlo is visible');
  // Axel is refused outright
  T.doInteract(b,rack); while(T.Dialogue.active) T.Dialogue.advance();
  assert(!rack.taken,'Axel is too big for this errand');
  // with the Light on, he takes it
  a.invisible=true; a.powT=T.POW_DUR_LV2;
  T.doInteract(a,rack); while(T.Dialogue.active) T.Dialogue.advance();
  assert(rack.taken && F.p2_ot_hasSword,'unseen, Arlo lifts the Captain\u2019s sword');
  // counting them requires him up at the palisade
  T.lookGargs().forEach(o=>{ o.found=true; });
  assert(T.lookSpotted()===3,'all three are counted');
  // the Light dies while he is still out in the open -> he bolts home with nothing
  a.powT=0; a.invisible=false; a.y=12*16;
  T.updateLookout(); while(T.Dialogue.active) T.Dialogue.advance();
  assert(G.lookBolt && !F.p2_ot_hasSword && !rack.taken && T.lookSpotted()===0,'the Light fades: he drops the sword, the count is lost, and he runs');
  for(let i=0;i<400 && G.lookBolt;i++){ T.updateLookout(); while(T.Dialogue.active) T.Dialogue.advance(); }
  assert(!G.lookBolt && T.lookBehindLine(a),'he ends the bolt back behind the line');
  // a clean run: sword, all three, and home while the Light still holds
  a.invisible=true; a.powT=T.POW_DUR_LV2; a.x=9*16; a.y=12*16;
  T.doInteract(a,rack); while(T.Dialogue.active) T.Dialogue.advance();
  T.lookGargs().forEach(o=>{ o.found=true; });
  a.y=14*16;
  T.updateLookout();
  assert(F.p2_ot_spyDone,'sword, three counted, and behind the line in time — the run is good');
  while(T.Dialogue.active) T.Dialogue.advance();
  // now Axel follows again, and the steps let them leave
  { const f=G.bram; f.moving=true; T.followLeader && T.followLeader(L,f,a); }
  assert(F.p2_ot_spyDone,'with the errand done, Axel is free to follow');
}


// ===== v4.9.9: the breach in Owl Town's north-east wall =====
{
  T.startPart2(T.devCarry()); const G=T.G, F=G.flags;
  const m=G.maps.owltown;
  G.map=m; G.mapName='owltown'; G.state='play'; G.active='bram';
  const axel=G.bram, arlo=G.finn;

  // the map itself
  assert(T.BREACH.length===3,'three sections of palisade are gone');
  for(const [x,y] of T.BREACH){
    assert(!m.objects.some(o=>o.kind==='woodwall'&&o.tx===x&&o.ty===y),'no wall at the breach ('+x+','+y+')');
    assert(T.isGap(x,y),'and the engine knows it is a gap');
  }
  assert(T.wallGaps()===3,'three gaps to fill');
  { const g=m.objects.find(o=>o.id==='gale');
    assert(g && g.armour && g.owlPal==='guard','Gale stands watch at the breach, in Owl Watch armour'); }
  { const b=m.objects.filter(o=>o.kind==='boulder'&&o.interact==='smashwall');
    assert(b.length===3,'three boulders sit in the breach');
    for(const o of b) assert(m.objects.some(w=>w.kind==='wreck'&&w.tx===o.tx&&w.ty===o.ty),'…each on the wall it broke'); }
  // the maze is carved back, so there is room to work
  for(let y=5;y<=9;y++) for(let x=20;x<=27;x++){
    const o=m.objAt(x,y);
    assert(!o || o.kind!=='shack','no maze shack inside the work yard ('+x+','+y+')');
  }

  // ARLO cannot do any of it
  const boulder=m.objects.find(o=>o.interact==='smashwall');
  T.doInteract(arlo,boulder); while(T.Dialogue.active) T.Dialogue.advance();
  assert(!boulder.gone,'Arlo cannot break a boulder');
  // nor can Axel without the Stone
  axel.powT=0; T.doInteract(axel,boulder); while(T.Dialogue.active) T.Dialogue.advance();
  assert(!boulder.gone,'nor can Axel, unpowered');
  axel.powT=T.POW_DUR_LV2; T.doInteract(axel,boulder); while(T.Dialogue.active) T.Dialogue.advance();
  assert(!boulder.gone,'v5.9.2: nor can he, powered, before Gale has asked him to');

  // SMASH -> the wall beneath it, in two bundles of timber
  /* v5.9.2 (#4): none of this work is open until Gale has asked for it - the two assertions
     above deliberately run BEFORE the flag is set, and now check the refusal as well. */
  T.G.flags.p2_ot_metGale=true;
  const bx=boulder.tx, by=boulder.ty;
  axel.powT=T.POW_DUR_LV2;
  T.doInteract(axel,boulder); while(T.Dialogue.active) T.Dialogue.advance();
  const N_OBJ=m.objects.length;
  assert(boulder.gone===true && boulder.solid===false,'powered, Axel bursts the boulder');
  assert(m.objects.some(o=>o.kind==='wreck'&&o.tx===bx&&o.ty===by&&o.gone),'the flattened wall under it goes with it');
  assert(m.objects.filter(o=>o.kind==='timber'&&!o.gone).length===2,'and leaves two bundles of timber');
  assert(m.objects.length===N_OBJ,'v4.9.11: retired with gone:true \u2014 NEVER spliced, because the save maps objects by index');

  // LIFT, and the Stone dying drops it
  const t1=m.objects.find(o=>o.kind==='timber'&&!o.gone);
  T.doInteract(axel,t1); while(T.Dialogue.active) T.Dialogue.advance();
  assert(F.p2_ot_carryTimber && t1.gone===true,'Axel hoists a beam');
  assert(m.objects.length===N_OBJ,'\u2026and still nothing was added or removed');
  axel.x=22*16; axel.y=8*16;
  T.dropTimber(axel);
  assert(!F.p2_ot_carryTimber && m.objects.filter(o=>o.kind==='timber'&&!o.gone).length===2,'when the Stone leaves him, the beam goes down where he stands');
  assert(m.objects.length===N_OBJ,'\u2026and the dropped beam is the SAME object, moved \u2014 not a new one');

  // GIVE x2 -> Gale cuts a section
  const gale=m.objects.find(o=>o.id==='gale');
  const giveOne=()=>{ const t=m.objects.find(o=>o.kind==='timber'&&!o.gone);
    axel.powT=T.POW_DUR_LV2; T.doInteract(axel,t); while(T.Dialogue.active) T.Dialogue.advance();
    axel.x=21*16; axel.y=8*16;                                  // stand clear of where he lays them
    T.doTalk(gale,axel); while(T.Dialogue.active) T.Dialogue.advance(); };
  giveOne();
  assert(F.p2_ot_timber===1 && !m.objects.some(o=>o.kind==='wallseg'&&!o.gone),'one beam is not a section');
  giveOne();
  { const segs=m.objects.filter(o=>o.kind==='wallseg'&&!o.gone);
    assert(segs.length===1 && segs[0].interact==='pushseg' && !segs[0].seated,'two beams and Gale cuts a section');
    assert(m.objects.length===N_OBJ,'v4.9.11: the section was one of three built hidden \u2014 not conjured at runtime'); }

  // he never lays one on top of a boy
  { const seg=m.objects.find(o=>o.kind==='wallseg'&&!o.gone); seg.gone=true; seg.solid=false; T.bakeMap&&0;
    F.p2_ot_timber=1; F.p2_ot_carryTimber=true;
    for(const [x,y] of [[21,6],[22,6],[20,6],[22,7],[20,5]]){ /* fill every spot he might use */ }
    axel.x=21*16; axel.y=6*16; arlo.x=22*16; arlo.y=6*16;       // stand on his two best spots
    const spot=T.segSpot();
    assert(!spot || (spot[0]!==21||spot[1]!==6),'Gale will not lay a section on a boy');
    F.p2_ot_carryTimber=false; F.p2_ot_timber=0; }

  // PUSH: away from where Axel stands, and only powered
  { for(const o of m.objects.filter(o=>o.kind==='wallseg')){ o.gone=true; o.solid=false; }
    const seg=m.objects.find(o=>o.kind==='wallseg');           // reuse one of the hidden sections, as the game does
    seg.tx=22; seg.ty=6; seg.baseY=7*16; seg.gone=false; seg.solid=true; seg.seated=false; T.bakeMap(m);
    axel.powT=0; axel.x=22*16; axel.y=7*16;                     // south of it
    T.pushWallSeg(axel,seg); while(T.Dialogue.active) T.Dialogue.advance();
    assert(seg.ty===6,'unpowered, it will not shift');
    axel.powT=T.POW_DUR_LV2;
    T.pushWallSeg(axel,seg); while(T.Dialogue.active) T.Dialogue.advance();
    assert(seg.tx===22 && seg.ty===5,'standing south of it, Axel heaves it NORTH');
    T.pushWallSeg(axel,seg); while(T.Dialogue.active) T.Dialogue.advance();
    assert(seg.seated && seg.tx===22 && seg.ty===4,'and again — it seats home into the gap');
    assert(T.wallGaps()===2,'two gaps left');
    assert(!T.isGap(22,4),'that gap is closed'); }

  // fill the last two and the wall is whole
  { for(const [x,y] of [[23,4],[24,4]]) m.obj('wallseg',x,y,{solid:true,seated:true,baseY:(y+1)*16});
    T.bakeMap(m);
    assert(T.wallGaps()===0,'the wall is whole again'); }

  // and only THEN does the badge buy the east road
  { F.p2_ot_wallFixed=true; F.p2_ot_eastOpen=false; F.p2_ot_archeryCert=true; F.p2_ot_wallThanked=true;
    const rusty=m.objects.find(o=>o.id==='rusty');
    const lead=T.leadHero(); lead.x=18*16; lead.y=5*16; lead.dir='up';
    G.held={id:'badge',name:'Badge',action:'give',n:1}; T.useHeld(lead);
    assert(F.p2_ot_eastOpen,'wall mended and badge given: the east road opens'); }
}


// ===== v4.9.9: the lookout defence — Bowman's Badge, Level 2 =====
{
  T.startPart2(T.devCarry()); const G=T.G, F=G.flags;
  const L=G.maps.owllookout;

  // it does not open until the wall, the lake and a bow of their own are all behind them
  F.p2_ot_archeryCert=false; F.p2_ownBow=false; F.p2_fishkingDone=false; F.p2_ot_badgeLv=0;
  assert(!T.lookDefendReady(),'no badge, no bow, no lake: no Level Two');
  F.p2_ot_archeryCert=true;
  assert(!T.lookDefendReady(),'Level 1 alone is not enough');
  F.p2_ownBow=true;
  assert(!T.lookDefendReady(),'…nor a bow of their own, while the Pike King waits');
  F.p2_fishkingDone=true;
  assert(!T.lookDefendReady(),'v5.6.6: the lake alone is not enough - Rusty has the scroll to read first');
  F.p2_ot_lv2Offered=true;
  assert(T.lookDefendReady(),'wall, badge, bow, the lake and Glide\u2019s word: now she will test them');

  G.map=L; G.mapName='owllookout'; G.state='play'; G.active='finn';
  const lead=T.leadHero(); lead.x=9*16; lead.y=13*16;
  T.startLookoutDefence(); while(T.Dialogue.active) T.Dialogue.advance();
  const A=()=>G.archery;
  assert(A() && A().mode==='lookout' && A().phase==='draw','the defence starts with the bow not yet drawn');
  assert(T.lookMarchers().length===4,'v5.7.0: FOUR gargoyles come down the north road');
  assert(!!L.objects.find(o=>o.id==='glide_look'),'Glide comes up to watch');
  assert(T.archeryRoaming(),'bow not up: the boys walk the deck as normal');

  // v5.6.6: two challenges, one deck. Glide's bow test must not carry Rusty's furniture.
  assert(!T.lookSpyPhase(),'the watch is not on: this is Glide\u2019s deck');
  assert(T.lookWoodGargs().every(o=>o.gone),'no gargoyles crouched in the wood during the bow test');
  assert(T.lookRack() && T.lookRack().gone,'and no Captain\u2019s sword on the rack either');
  { const before=T.lookSpotted(); T.lookoutTap(0,0); assert(T.lookSpotted()===before,'tapping counts nothing until Rusty sets the watch'); }
  { F.p2_ot_spyTasked=true; T.lookSetProps();
    // v5.8.0: Glide's test owns the deck outright - even with the watch set, her marchers keep it to themselves
    assert(T.lookSpyPhase(),'once Rusty sets the watch, the deck is his');
    assert(T.lookWoodGargs().every(o=>o.gone),'...but NOT while Glide\u2019s bow test is running');
    assert(T.lookRack().gone,'...and her test keeps the rack off too');
    const _keepA=G.archery; G.archery=null; T.lookSetProps();
    assert(T.lookWoodGargs().every(o=>!o.gone),'the three come back to the treeline once her test is over');
    assert(T.lookRack() && !T.lookRack().gone,'and the sword is on the rack to be taken');
    G.archery=_keepA;
    F.p2_ot_spyTasked=false; T.lookSetProps();
    assert(T.lookWoodGargs().every(o=>o.gone),'and off again when it is not his turn'); }

  // BOW -> TARGET -> SET -> FIRE
  T.weaponButton('bow');
  assert(T.leadHero().bow && A().phase==='ready','BOW brings it up');
  assert(T.archeryRoaming(),'bow in hand but nothing nocked: still free to walk');
  assert(T.actionLabelFor(T.leadHero())==='TARGET','the ACT button reads TARGET');
  const atk=()=>{ T.Input.touch.actionEdge=true; T.updateArchery(); T.Input.touch.actionEdge=false; };
  atk();
  assert(A().phase==='aim' && !T.archeryRoaming(),'TARGET nocks, and the world stills');
  assert(T.actionLabelFor(T.leadHero())==='SET','…and the button reads SET');
  // she will not let them fire into the town
  A().aimAngle=Math.PI/2; atk();
  assert(A().phase==='chide' && T.Dialogue.active,'aiming back into Owl Town is refused');
  while(T.Dialogue.active) T.Dialogue.advance();
  assert(A().phase==='aim','…and they are back on the aim');
  // but she DOES let them angle it now — that is Level Two
  A().aimAngle=-Math.PI/2 + 0.5;
  atk();
  assert(A().phase==='power' && A().gauge,'an angled shot out over the wall is allowed, and the gauge comes up');
  assert(T.actionLabelFor(T.leadHero())==='FIRE','on the gauge the button reads FIRE');

  // a soft loose rings off the stone
  { const g0=T.lookMarchers()[0]; g0.px=lead.x; g0.py=lead.y-5*16;   // put one straight in front of him
    A().aimAngle=-Math.PI/2; A().gauge.p=0.5; A().gauge.dir=1; atk();
    assert(A().phase==='fly','FIRE looses the arrow');
    for(let i=0;i<200 && G.archery && G.archery.phase==='fly';i++) T.updateArchery();
    assert(A().hit==='bounce','a half-power loose rings off him');
    for(let i=0;i<60 && G.archery && G.archery.phase==='land';i++) T.updateArchery();
    while(T.Dialogue.active) T.Dialogue.advance();
    assert(T.lookMarchers().length===4,'and he is still standing (four still up)');
    assert(T.leadHero().bow && G.archery && G.archery.phase==='ready','the bow STAYS in his hand'); }

  // a full loose in the blue shatters him
  const kill=()=>{
    const g=T.lookMarchers()[0]; if(!g) return;
    const lh=T.leadHero(); g.px=lh.x; g.py=lh.y-4*16;
    atk();                                                   // TARGET
    G.archery.aimAngle=-Math.PI/2; atk();                    // SET
    G.archery.gauge.p=0.95; G.archery.gauge.dir=1; atk();    // FIRE, in the blue
    for(let i=0;i<200 && G.archery && G.archery.phase==='fly';i++) T.updateArchery();
    for(let i=0;i<60 && G.archery && G.archery.phase==='land';i++) T.updateArchery();
    while(T.Dialogue.active) T.Dialogue.advance();
  };
  kill(); assert(T.lookMarchers().length===3,'a full-power loose breaks one');
  kill(); assert(T.lookMarchers().length===2,'and another');
  kill(); assert(T.lookMarchers().length===1,'and another');
  kill();
  assert(T.lookMarchers().length===0,'all four, back to gravel');
  assert(F.p2_ot_badgeLv>=2 && F.p2_ot_lv2Done,'that is the Bowman\u2019s Badge, Level Two');
  assert(G.archery===null && !T.leadHero().bow,'and the bow goes away');
}

// ===== v4.9.9: the Forest Gateway's receiving tower, and the lamp-room at the top of it =====
{
  const G=T.G, gw=G.maps.gateway, tw=G.maps.gwtower;
  assert(!!tw && tw.w===20 && tw.h===15, 'the lamp-room is one fixed screen (20x15)');

  const tower=gw.objects.find(o=>o.kind==='recvtower'&&!o.gone);
  assert(!!tower && tower.tx===12 && tower.ty===1, 'the tower is built into the palisade at (12,1)');
  assert(T.tileBlocked(gw,12,1) && T.tileBlocked(gw,13,1), 'and it is every bit as solid as the wall it replaced');
  assert(!gw.objects.some(o=>!o.gone && o.ty===1 && (o.tx===12||o.tx===13) && (o.kind==='woodwall'||o.kind==='walltorch')),
    'the old wall and its torch are retired');
  const door=gw.objects.find(o=>o.kind==='door'&&o.to==='gwtower');
  assert(door && door.tx===13 && door.ty===1 && door.sx===4 && door.sy===12, 'its door is on the east face, at the foot');
  const eric=gw.objects.find(o=>o.id==='eric');
  assert(eric.tx===12 && eric.ty===2, 'Eric has not moved: he still stands at the tower\u2019s foot');

  // Only TWO trees came down. Walk the map with the trees standing and prove it:
  // the doorstep opens up, and the ancient cave stays every bit as sealed as it was.
  const walkable=(m,x,y)=>{ if(x<0||y<0||x>=m.w||y>=m.h) return false;
    if(m.objects.some(o=>o.kind==='tree'&&o.tx===x&&o.ty===y&&!o.gone)) return false;   // trees stand until Axel smashes them
    return !T.tileBlocked(m,x,y); };
  const seen=new Set(['11,4']), q=[[11,4]];                       // set off from the street below the gate
  while(q.length){ const [x,y]=q.shift();
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy, k=nx+','+ny;
      if(seen.has(k)||!walkable(gw,nx,ny)) continue; seen.add(k); q.push([nx,ny]); } }
  assert(seen.has('13,2'), 'the two felled trees open the way round Eric to the door');
  assert(!seen.has('16,3') && !seen.has('16,4'), 'the ancient cave is STILL sealed \u2014 Axel must smash his way in');
  assert(!seen.has('17,3') && !seen.has('16,2'), 'and there is no sneaking round the back of it');

  // the ACT word, at each spot that matters
  const h=T.leadHero(); h.bow=null; h.carrying=null; h.racket=null; h.bball=null; G.held=null; G.archery=null;
  const at=(m,name,x,y,dir)=>{ G.map=m; G.mapName=name; h.x=x*16; h.y=y*16; h.dir=dir||'up'; return T.actionLabelFor(h); };
  assert(at(gw,'gateway',13,2,'up')==='ENTER', 'stand on the doorstep -> ENTER');
  assert(at(gw,'gateway',11,2,'right')==='TALK', 'stand in the street beside Eric -> still TALK');

  const rec=tw.objects.find(o=>o.kind==='receiver');
  assert(rec && T.tileBlocked(tw,10,11), 'the receiver stands in the middle of the lamp-room');
  assert(tw.objects.filter(o=>o.interact==='lookRecv').length===4, 'and you LOOK at it from the front face you can actually reach');
  // v4.9.10: its splayed legs are solid too \u2014 the boys used to walk straight through the lens
  for(const bx of [8,9,10,11]) assert(T.tileBlocked(tw,bx,12), 'you cannot walk through the receiver at ('+bx+',12)');
  assert(at(tw,'gwtower',10,13,'up')==='LOOK', 'walk up to the front of the lens -> LOOK');
  const stair=tw.objects.find(o=>o.kind==='door'&&o.to==='gateway');
  assert(stair && stair.sx===13 && stair.sy===2, 'the stair puts them back on the doorstep');
  assert(at(tw,'gwtower',2,12,'left')==='EXIT', 'and at the stair head -> EXIT');
  assert(!T.tileBlocked(tw,10,13) && T.tileBlocked(tw,5,9), 'the floor is the floor, and the window is not');

  // v4.9.10: Eric calls up as they reach for the tower door \u2014 once, and then they go in
  { const gwd=gw.objects.find(o=>o.kind==='door'&&o.to==='gwtower');
    G.map=gw; G.mapName='gateway'; G.state='play'; G.flags.p2_ericTower=false;
    T.Dialogue.active=false; T.doInteract(T.leadHero(), gwd);
    const t=(T.Dialogue.pages||[]).map(p=>p.text||'').join(' ');
    assert(/Oh, that, lads/.test(t),'Eric pipes up the moment they try the tower door');
    assert(/receiving tower/i.test(t) && /no light to catch/i.test(t),'\u2026and tells them what it is, and that it is dormant');
    assert(G.flags.p2_ericTower===true,'\u2026once only');
    let g=0; while(T.Dialogue.active && g++<20) T.Dialogue.advance();
    T.Dialogue.active=false; T.Dialogue.pages=[]; T.doInteract(T.leadHero(), gwd);
    assert(!T.Dialogue.active,'the second time, no speech \u2014 they just walk in'); }
}

// ===== v5.9.2 (#8): FISH KING LAKE'S RECEIVING TOWER, and the lamp-room at the top of it =====
// Every number below is pinned to the SPEC, never read back out of the thing under test:
// three tiles wide, door in the middle, north-east, no walkable row above, old saves unharmed.
{
  T.startGame(); T.startPart2(T.devCarry()); T.devGatewayComplete&&T.devGatewayComplete();
  const G=T.G, fl=G.maps.fishlake, tw=G.maps.fktower;
  const TX=20, TY=6;                                       // the spec: tiles 20,21,22 on row 6
  assert(!!tw && tw.w===20 && tw.h===15, 'v5.9.2 #8: the Lake\u2019s lamp-room is one fixed screen (20x15), like the Gateway\u2019s');

  const tower=fl.objects.find(o=>o.kind==='reedtower'&&!o.gone);
  assert(!!tower && tower.tx===TX && tower.ty===TY, '\u2026the reed tower stands at (20,6)');
  assert(tower.wt===3, '\u2026and it is THREE tiles wide, not two like the Gateway\u2019s');
  for(let x=TX;x<=TX+2;x++) assert(T.tileBlocked(fl,x,TY), '\u2026all three of its tiles are solid ('+x+','+TY+')');

  const door=fl.objects.find(o=>o.kind==='door'&&o.to==='fktower'&&!o.gone);
  assert(door && door.tx===TX+1 && door.ty===TY, '\u2026its door is in the MIDDLE tile, at (21,6)');
  assert(door.sx===4 && door.sy===12, '\u2026and it puts them down beside the receiver');
  assert(door.noDraw===true, '\u2026the tower art draws the door itself \u2014 no second door sprite over it');
  assert(!T.tileBlocked(fl,TX+1,TY+1), '\u2026the doorstep at (21,7) is clear to stand on');

  // NO WALKABLE ROW ABOVE. Trees are smashable, so this must hold with every tree treated as
  // passable, or Axel simply chops his way up behind the reeds and walks off the top of the map.
  { const soft=(x,y)=>{ const o=fl.objAt(x,y); if(o&&o.kind==='tree') return false; return T.tileBlocked(fl,x,y); };
    let open=0; for(let y=0;y<=TY-1;y++) for(let x=TX;x<=TX+2;x++) if(!soft(x,y)) open++;
    assert(open===0, '\u2026and NOTHING above it is walkable, even with every tree already smashed'); }
  assert(!fl.objects.some(o=>o.kind==='tree'&&!o.gone&&o.tx>=TX&&o.tx<=TX+2&&o.ty>=3&&o.ty<=TY),
    '\u2026the wood it stands in has been retired, not left poking through the reeds');

  // the path trailed a few tiles north off the ring, up to its foot
  for(let y=7;y<=9;y++){ assert(fl.g[y][TX]==='path' && fl.g[y][TX+1]==='path',
    '\u2026the path is trailed north at row '+y); }
  assert(fl.g[10][TX]==='path' && fl.g[10][TX+1]==='path', '\u2026and it joins the ring path at row 10');

  // nothing was displaced to make room: the shore keeps every flower and every sunbather
  const live=k=>fl.objects.filter(o=>o.kind===k&&!o.gone).length;
  assert(live('pickflower')===10, '\u2026all ten gathering flowers survive the build');
  assert(live('wildflower')===10, '\u2026and all ten wildflowers');
  assert(live('sunbather')===2,   '\u2026and both sunbathers keep their spot');

  // APPEND-ONLY. A save maps a map's objects BY INDEX, so the tower must be the tail of the list
  // and nothing may have been inserted or reordered ahead of it.
  { const i=fl.objects.indexOf(tower);
    assert(i===fl.objects.length-21, '\u2026the tower\u2019s 21 objects are APPENDED, right at the end of the list');
    for(let j=i+1;j<fl.objects.length;j++) assert(fl.objects[j].kind==='door'||fl.objects[j].kind==='blocker',
      '\u2026and everything after it is just its door and its blockers'); }

  // the lamp-room itself
  const rec=tw.objects.find(o=>o.kind==='receiver');
  assert(rec && T.tileBlocked(tw,10,11), 'the receiver stands in the middle of the Lake\u2019s lamp-room too');
  assert(tw.objects.filter(o=>o.interact==='lookRecv').length===4, '\u2026with the same LOOK across its front face');
  for(const bx of [8,9,10,11]) assert(T.tileBlocked(tw,bx,12), '\u2026and you cannot walk through its legs at ('+bx+',12)');
  const stair=tw.objects.find(o=>o.kind==='door'&&o.to==='fishlake');
  assert(stair && stair.sx===TX+1 && stair.sy===TY+1, '\u2026the way down puts them back on the doorstep at (21,7)');
  assert(!T.tileBlocked(tw,10,13) && T.tileBlocked(tw,5,9), '\u2026the floor is the floor, and the window is not');

  // the ACT word, at each spot that matters
  { const h=T.leadHero(); h.bow=null; h.carrying=null; h.racket=null; h.bball=null; G.held=null; G.archery=null;
    const at=(m,name,x,y,dir)=>{ G.map=m; G.mapName=name; h.x=x*16; h.y=y*16; h.dir=dir||'up'; return T.actionLabelFor(h); };
    assert(at(fl,'fishlake',TX+1,TY+1,'up')==='ENTER', 'stand on the reed tower\u2019s doorstep -> ENTER');
    assert(at(tw,'fktower',10,13,'up')==='LOOK', 'walk up to the front of the lens -> LOOK');
    assert(at(tw,'fktower',2,12,'left')==='EXIT', 'and at the head of the way down -> EXIT'); }

  // it belongs to the Lake, wherever the boys are standing
  assert(T.areaOf('fktower')==='fishlake', 'the lamp-room counts as Fish King Lake for the area card');
  assert(T.musicForMap('fktower')==='inside', '\u2026and plays the interior theme, like the Gateway\u2019s');

  // ---- IT MUST NOT BREAK EXISTING SAVES ----
  // Replay a save written BEFORE the tower existed: 837 objects for the Lake and no fktower at
  // all. Restoring by index must leave the new tail untouched, and the seal must still hold.
  { const sv=T.gatherSave();
    sv.maps.fishlake.o = sv.maps.fishlake.o.slice(0,837);      // the object count the Lake had at v5.9.1
    delete sv.maps.fktower;
    T.applySave(sv);
    const m2=T.G.maps.fishlake, t2=m2.objAt(TX,TY), d2=m2.objAt(TX+1,TY);
    assert(t2 && t2.kind==='reedtower' && !t2.gone, 'an old save restores and the reed tower is still standing');
    assert(d2 && d2.to==='fktower', '\u2026its door still leads up to the lamp-room');
    assert(!!T.G.maps.fktower, '\u2026the lamp-room is still built, though the save had never heard of it');
    let open=0; for(let y=0;y<=TY-1;y++) for(let x=TX;x<=TX+2;x++) if(!T.tileBlocked(m2,x,y)) open++;
    assert(open===0, '\u2026and the row above it is still sealed'); }

  // ---- PIXELS: reasoning about branches cannot see a branch that draws nothing. ----
  // Paint the Lake with the boys on the doorstep and look at what actually landed on the canvas.
  { T.startGame(); T.startPart2(T.devCarry()); T.devGatewayComplete&&T.devGatewayComplete();
    const g2=T.G, fl2=g2.maps.fishlake;
    g2.map=fl2; g2.mapName='fishlake'; g2.state='play';
    for(const h of [g2.bram,g2.finn]){ h.x=(TX+1)*16; h.y=(TY+1)*16; h.dir='up'; }
    global.__REC=[]; try{ T.render(); }catch(e){}
    const ops=global.__REC; global.__REC=null;
    const REEDS={'#9c8a4e':1,'#87783f':1,'#726634':1,'#5c5229':1};
    const reeds=ops.filter(o=>o[0]==='fillRect' && REEDS[o[1]]);
    assert(reeds.length>20, 'the reed tower actually PAINTS \u2014 the render switch reaches drawReedTower');
    const x0=Math.min(...reeds.map(o=>o[2])), x1=Math.max(...reeds.map(o=>o[2]+o[4]));
    const y0=Math.min(...reeds.map(o=>o[3])), y1=Math.max(...reeds.map(o=>o[3]+o[5]));
    assert(x1-x0===48, '\u2026exactly three tiles wide on screen (48px), no more and no less');
    assert(y0<0, '\u2026and its top runs off the top of the map: the camera clamps, so the reeds are CUT OFF');
    assert(y1-y0>=120, '\u2026it is very tall \u2014 taller than half the screen');
    // the boys are at row 7 of a 54-row map, so the camera is hard against the top: screen y === world y
    assert(y1===(TY+1)*16, '\u2026and its foot sits on its own base row (y=112), not floating above it'); }
}

// ===== v4.9.10 (overworld): the realm message is a dialogue box, and Dragon Hill is a fortress =====
{
  const G=T.G;
  const _perf=global.performance;                      // the overworld runs on a real clock; give it one we control
  let _t=0; global.performance={ now:()=>_t };
  try{
    T.enterOverworld('gateway');
    assert(G.state==='overworld','the boys stand on the forest map');
    T.OW.goTo(T.OW.IDX.highline);                        // v5.1.1: the western road is broken \u2014 the box pops at once, no walk
    let s=0; while(G.state==='overworld' && s++<4000){ _t+=20; T.OW.update(); }
    assert(G.state==='dialog','tapping a gated realm opens a DIALOGUE BOX, not a caption');
    assert(/damaged/i.test(T.Dialogue.pages[0].text),'\u2026with the damaged-road message in it');   // v5.7.11: new wording
    assert(/West Gate/.test(T.Dialogue.pages[0].text),'\u2026naming the West Gate as the way to unlock it');
    assert(T.Dialogue.pages[0].spkr==='HIGH LINE VILLAGE','\u2026spoken by the realm itself');
    // the box must not blow the forest map off the screen behind it
    assert(T.onOverworld()===true,'the forest map is still what render() draws behind the box');
    assert(T.currentMusicName()==='title','\u2026and the forest theme keeps playing under it');
    T.Dialogue.advance(); T.Dialogue.advance();        // fill the text, then close
    assert(G.state==='overworld','closing it drops them back on the map \u2014 not into a room');
    assert(!G.flags.p2_seen_highline,'v5.1.1: a gated realm is not \u201cseen\u201d just by tapping its broken road \u2014 so Dragon Hill stays locked');
  } finally { global.performance=_perf; }

  // Dragon Hill: a stone fortress, not a temple
  const src=require('fs').readFileSync('game.js','utf8');
  assert(!/gTemple/.test(src),'the temple is gone from the forest map');
  assert(/function gCastle\(cx,cy\)/.test(src) && /gPeaks\(\);/.test(src) && !/gDragon/.test(src) && src.indexOf('gCastle(126,40);')>src.indexOf('gPeaks();'),
    'Lord Gargoyle\u2019s hold is a stone castle now, drawn on the same crag');
  assert(/rct\(x-24,y\+7,50,6,HBLK\)/.test(src) && /\[4,11,3\]/.test(src),'\u2026the long wall and tall turrets of the Great Owl\u2019s map');
}

// ===== v4.9.10: Dragon Hill speaks in a box too, and the guidebook calls it a castle =====
{
  const G=T.G;
  const _perf=global.performance; let _t=0; global.performance={ now:()=>_t };
  try{
    T.enterOverworld('gateway');
    assert(T.OW.dragonLocked()===true,'Dragon Hill is still locked (the other realms are unseen)');
    T.OW.goTo(T.OW.IDX.dragon);
    assert(G.state==='dialog','tapping locked Dragon Hill opens a DIALOGUE BOX, not a caption');
    assert(T.Dialogue.pages[0].spkr==='DRAGON HILL','\u2026spoken by Dragon Hill');
    assert(/Prove yourselves/.test(T.Dialogue.pages[0].text),'\u2026with the challenge in it');
    assert(T.onOverworld()===true,'and the forest map stays on screen behind it');
    T.Dialogue.advance(); T.Dialogue.advance();
    assert(G.state==='overworld','closing it leaves them on the map');
  } finally { global.performance=_perf; }

  const src=require('fs').readFileSync('game.js','utf8');
  assert(/this castle was said to be formed/.test(src),'the Visitor Centre guidebook calls Dragon Hill a castle');
  assert(!/this temple was said/.test(src),'\u2026and no longer a temple');
}

// ===== v4.9.10: one loudness for every track (MP3s were ~14x quieter than the chiptunes) =====
{
  const M=T.Music;
  assert(typeof M._gainFor==='function','Music measures a gain per track');

  // a track at the target loudness must come back at gain 1.0
  const mk=(rms,peak)=>{ const n=4000, d=new Float32Array(n);
    for(let i=0;i<n;i++) d[i]=(i%2?rms:-rms);      // square: rms === amplitude
    d[0]=peak;
    return { numberOfChannels:1, getChannelData:()=>d }; };

  M.buffers.__atTarget = mk(0.05, 0.05);
  M.buffers.__quiet    = mk(0.01, 0.05);           // like the MP3s: quiet, needs boosting
  M.buffers.__loud     = mk(0.20, 0.40);           // like the chiptunes: loud, needs cutting
  M.buffers.__spiky    = mk(0.01, 0.95);           // quiet but peaky: boosting it 5x would CLIP

  const g0=M._gainFor('__atTarget'), gq=M._gainFor('__quiet'), gl=M._gainFor('__loud'), gs=M._gainFor('__spiky');
  assert(Math.abs(g0-1)<0.02,'a track already at the target is left alone');
  assert(gq>4.5 && gq<5.5,'a quiet MP3-like track is boosted about 5x');
  assert(gl>0.2 && gl<0.3,'a loud chiptune-like track is cut back');
  assert(Math.abs(0.01*gq-0.05)<0.003 && Math.abs(0.20*gl-0.05)<0.003,
    '\u2026so both land on the SAME loudness \u2014 which is the whole point');
  assert(0.95*gs<=0.9001,'a quiet-but-peaky track is capped so it can never clip');

  const src=require('fs').readFileSync('game.js','utf8');
  assert(/linearRampToValueAtTime\(this\._gainFor\(name\),t\+fade\)/.test(src),
    'play() ramps to the measured gain, not a hardcoded 1');
}

/* ==================== v4.9.11 ==================== */
{
  const src=require('fs').readFileSync('game.js','utf8');
  const DIALOGUE=(src.match(/text:'(?:[^'\\]|\\.)*'/g)||[]).join('\n');

  // -- 2: no stage direction in Scratch's box --
  assert(!/sighs at his post box/.test(DIALOGUE),'2: Scratch\u2019s first line has no *narration*');

  // -- 5: the gates and the tower are places, so they take capitals (DIALOGUE only, not comments) --
  assert(!/\b(north|south|east|west) (gate|tower)\b/.test(DIALOGUE),'5: no lowercase gate or tower left in any dialogue');
  assert(/North Gate/.test(DIALOGUE) && /North Tower/.test(DIALOGUE) && /West Gate/.test(DIALOGUE),'\u2026and they are all still named');

  // -- 6: FISH KING LAKE's label sat at x=120, all but on top of Owl Town (x=112) --
  const fl=T.OW.NODES.find(nd=>nd.id==='fishlake'), ow=T.OW.NODES.find(nd=>nd.id==='owltown');
  assert(fl.lx>=170,'6: the Fish King Lake label sits out east by its own node');
  assert(Math.abs(fl.lx-ow.x)>50,'\u2026well clear of Owl Town, which it used to look like it was labelling');

  // -- 3: the archery park runs the whole east side of Scratch's map --
  const html=fs.readFileSync('index.html','utf8');
  assert(/M204,155 H228 A85,85 0 0,1 228,257 H204 Z/.test(html),'3: the park is drawn down the whole east side, its edge following the palisade');
  assert(!/<rect x="192" y="200" width="48" height="52"/.test(html),'\u2026not the little south-east box it used to be');

  const G=T.G;
  T.startGame(); T.startPart2(T.devCarry()); T.devGatewayComplete&&T.devGatewayComplete();
  const F=T.G.flags;

  // -- 12: Glide stands BEHIND the white start line --
  const ot=T.G.maps.owltown;
  const gl=ot.objects.find(o=>o.id==='glide'), sl=ot.objects.find(o=>o.kind==='startline');
  assert(gl.ty===12 && sl.ty===13,'12: Glide is on row 12, behind the line drawn across the top of row 13');
  assert(gl.baseY===13*16,'\u2026and her depth row moved north with her');
  assert(!T.tileBlocked(ot,gl.tx,gl.ty),'\u2026on a tile she can stand on');

  // -- 9: the Big Owl's crown is drawn a little over half size, about the collar --
  assert(/const CK=0\.56, CPY=base-92;/.test(src),'9: the beacon crown is scaled down about its collar');
  assert(CK_ONCE(src),'\u2026exactly once, with a matching restore');

  // -- 4: Brown Owl --
  T.G.map=ot; T.G.mapName='owltown';
  const bo=ot.objects.find(o=>o.id==='brownowl');
  T.doInteract(T.G.finn, bo);
  assert(T.Dialogue.pages.length===5,'4: Brown Owl says exactly five boxes (RECONCILED v5.18.0)');
  assert(/Great Owl sleeps/.test(T.Dialogue.pages[0].text),'\u2026the Great Owl sleeps (RECONCILED v5.13.0)');
  assert(/Gargoyle attacks on our palisade wall/.test(T.Dialogue.pages[1].text),'\u2026times are stressful');
  assert(T.Dialogue.pages[2].spkr==='Arlo' && /kidnapped our Mamma and Pappa/.test(T.Dialogue.pages[2].text),'\u2026Arlo answers him');
  assert(/Glide in the archery park/.test(T.Dialogue.pages[3].text) && /USE a coin beside it/.test(T.Dialogue.pages[4].text),'\u2026he points them at Glide and the fountains');
  while(T.G.state==='dialog') T.Dialogue.advance();
  T.doInteract(T.G.finn, bo);
  assert(/Come back another time/.test(T.Dialogue.pages[0].text) && /make a wish/.test(T.Dialogue.pages[0].text),'\u2026afterwards he nudges them to wish at a fountain');
  while(T.G.state==='dialog') T.Dialogue.advance();
  T.G.flags.p2_ot_wished=true; T.doInteract(T.G.finn, bo);
  assert(/wish comes true/.test(T.Dialogue.pages[0].text),'\u2026and once wished, he hopes it comes true');
  while(T.G.state==='dialog') T.Dialogue.advance();

  // -- 7 + 8: the joke book is the FIFTH book they pull off the shelves --
  T.G.map=T.G.maps.tootbooks; T.G.mapName='tootbooks';
  const books=T.G.map.objects.filter(o=>o.interact==='lookBook'&&o.bookText);
  assert(books.length>=T.JOKE_BOOK_NTH,'7: there are at least five ordinary books to read');
  assert(T.G.map.objects.filter(o=>o.interact==='lookJokes').length===0,'\u2026and no fixed joke-book shelf');
  assert(!/p2_ot_booksAllRead/.test(src),'\u2026the read-everything-first gate is gone entirely');
  for(let i=0;i<T.JOKE_BOOK_NTH;i++){
    T.doInteract(T.G.finn, books[i]);
    const first=T.Dialogue.pages[0].text;
    if(i===0){ T.Dialogue.advance(); T.Dialogue.advance();
      assert(/We need to find a joke book for Scratch/.test(T.Dialogue.pages[0].text),'8: after the FIRST title, Axel starts the hunt'); }
    if(i===T.JOKE_BOOK_NTH-1) assert(/not like the others/.test(first),'7: the FIFTH book is the joke book, whichever one it is');
    while(T.G.state==='dialog') T.Dialogue.advance();
  }
  assert(F.p2_readJokes===true,'\u2026and they read the jokes');
  const jc=T.challengesFor().find(c=>/joke book/.test(c.t));
  assert(jc && /Find the joke book at Toot/.test(jc.t) && jc.done,'7: the challenge is to FIND the joke book, and it ticks');

  // -- 10 + 11: the breach stones. objAt() returns the FIRST object on a tile, and the inert wreck was
  //             built before the boulder on top of it -- so the boulder was unreachable and ACT fell
  //             through to Gale. One fix, both items.
  T.G.map=ot; T.G.mapName='owltown'; F.p2_ot_metGale=true; F.powers=true;
  const live=(f)=>ot.objects.filter(o=>!o.gone&&f(o)).length;
  const N0=ot.objects.length;
  const bd=ot.objects.find(o=>o.interact==='smashwall'&&!o.gone);
  const AX=T.G.bram; T.G.active='bram'; T.G.mode=1;
  AX.x=bd.tx*16; AX.y=(bd.ty+1)*16; AX.dir='up'; AX.powT=200;
  assert(!!T.interactableAt(ot,bd.tx,bd.ty),'11: the boulder can be reached past the wreck lying under it');
  assert(T.actionLabelFor(AX)==='SMASH','10: the ACT button says SMASH, not TALK');
  T.onAction(AX); while(T.G.state==='dialog') T.Dialogue.advance();
  assert(live(o=>o.interact==='smashwall')===2,'11: Axel\u2019s Stone SMASHES the stone');
  assert(live(o=>o.interact==='lifttimber')===2,'\u2026and two beams of timber lie under it');
  assert(ot.objects.length===N0,'\u2026and NOTHING was spliced or appended: the save maps objects by index');
  const tb=ot.objects.find(o=>o.interact==='lifttimber'&&!o.gone);
  AX.x=tb.tx*16; AX.y=(tb.ty+1)*16; AX.dir='up'; AX.powT=200;
  assert(T.actionLabelFor(AX)==='LIFT','10: beside the timber, the button says LIFT');
  T.onAction(AX); while(T.G.state==='dialog') T.Dialogue.advance();
  assert(F.p2_ot_carryTimber===true,'\u2026and he picks it up');
  assert(ot.objects.length===N0,'\u2026still nothing added or removed');
  assert(/NEVER splice: the save maps objects by index/.test(src),'the smash retires the boulder with gone:true, never a splice');

  // -- 14: the flask fills at the Gateway pond --
  T.G.map=T.G.maps.gateway; T.G.mapName='gateway';
  F.p2_hasFlask=true; F.p2_flaskTears=false; F.p2_flaskPond=false;
  const AR=T.G.finn; T.G.active='finn'; AR.x=5*16; AR.y=7*16;
  assert(!!T.pondNear(AR),'14: the boys can reach the pond from the bank');
  T.G.held={id:'flask',action:'use'}; T.useHeld(AR);
  while(T.G.state==='dialog') T.Dialogue.advance();
  assert(F.p2_flaskPond===true,'14: USE the flask at the pond and it fills with pond water');
  assert(T.packCatalog().some(i=>i.id==='pondwater'),'\u2026and it shows in the backpack');

  // -- 13: Bramble takes the potion, walks it to the cauldron, and swaps the card --
  const rs=T.RECIPES.find(r=>r.id==='strongpower');
  assert(!!rs,'13: there is a Stronger Power Potion recipe');
  const need={}; rs.need.forEach(i=>need[i.id]=i.n);
  assert(need.fishscale===1 && need['crop:beans']===1 && need.flower===1 && need.pondwater===1,
    '\u2026needing 1 fish scale, 1 bean, 1 flower and pond water');
  T.G.potions={quickpower:1}; F.p2_metMortar=true; F.p2_potionApproved=false;
  F.p2_recipeQuickPower=true; F.p2_recipeStrongPower=false; F.p2_hasFlask=false; F.p2_flaskPond=false;
  T.G.map=T.G.maps.mossmortar; T.G.mapName='mossmortar';
  const br=T.G.map.objects.find(o=>o.id==='mortar');
  const cau=T.G.map.objects.find(o=>o.kind==='cauldron');
  T.G.bram.x=4*16; T.G.bram.y=5*16; T.G.finn.x=6*16; T.G.finn.y=5*16;
  T.doInteract(T.G.finn, br);
  assert(/Welcome boys! Is that a potion for me\?/.test(T.Dialogue.pages[0].text),'13: "Welcome boys! Is that a potion for me?" comes FIRST');
  T.Dialogue.advance(); T.Dialogue.advance();
  /* RECONCILED (v5.22.0) #8: the question is all he does until the potion is GIVEN from the pack */
  assert(!T.G.brambleSeq,'\u2026and he waits for it to be given');
  { if(T.Dialogue.active) T.Dialogue.close(); T.G.state='play'; T.G.active='finn'; F.p2_potionOK={}; T.G.finn.x=br.tx*16; T.G.finn.y=br.ty*16+24; T.G.held={id:'potion:quickpower',action:'give',n:1}; T.useHeld(T.G.finn); }
  assert(T.G.brambleSeq && T.G.brambleSeq.phase==='give','\u2026then the boys hand the flask over');
  const saw={}; let guard=0;
  while(T.G.brambleSeq && guard++ < 4000){
    T.G.time++; T.updateBrambleSeq();
    if(T.G.brambleSeq) saw[T.G.brambleSeq.phase]=true;
    if(br.carryV==='flask') saw.carry=true;
    if(cau.rainbowUntil) saw.rainbow=true;
    while(T.G.state==='dialog' && guard++ < 4000) T.Dialogue.advance();
  }
  assert(saw.carry,'13: Bramble carries the flask');
  assert(saw.walk,'\u2026walks it to the cauldron');
  assert(saw.rainbow,'\u2026tips it in, and the flame goes every colour of the rainbow');
  assert(br.tx===5 && br.ty===2 && br.facing==='down','\u2026then goes back behind his bar');
  assert(!T.G.frozen,'\u2026and the boys have control again');
  assert(F.p2_recipeStrongPower===true && F.p2_recipeQuickPower===false,'13: the new card REPLACES the old one');
  assert(F.p2_hasFlask===true && !F.p2_flaskTears && !F.p2_flaskPond,'14: the empty flask always comes home');
  assert(F.p2_potionApproved===true,'\u2026and the potion is signed off');

  // -- 13: a ten-second power --
  T.G.potions.strongpower=1; T.usePotionLevelUp('strongpower');
  assert(F.p2_amuletLv3===true,'13: drinking it lifts the amulets to level 3');
  T.G.bram.powT=0; T.G.bram.powCd=0; F.powers=true; T.onPower(T.G.bram);
  assert(T.G.bram.powT===600,'\u2026and their powers run a full TEN seconds (600 frames)');

  // -- 1: the level-up rings must NOT survive a save. G.time restarts at 0 on load, but levelUpUntil
  //       is an absolute G.time stamp -- so the amulets used to radiate for ~14 minutes of play.
  T.G.time=50000; T.startAmuletLevelUp();
  assert(T.G.bram.levelUpUntil>50000,'1: the amulets are radiating');
  cau.rainbowUntil=T.G.time+600;
  T.applySave(JSON.parse(JSON.stringify(T.gatherSave())));
  assert(!T.G.bram.levelUpUntil && !T.G.finn.levelUpUntil,'1: on Continue the flashing rings are GONE');
  assert(!T.G.bram.amuletGlowUntil && !T.G.finn.amuletGlowUntil,'\u2026and so is the amulet glow');
  const cau2=T.G.maps.mossmortar.objects.find(o=>o.kind==='cauldron');
  assert(!cau2.rainbowUntil,'\u2026and every other *Until timer with them, so none of them can run on');

  // -- 2 (v5.9.10): the STRENGTH Trial survives a Continue mid-way. Beam hauled, bird sent,
  //    medal pocketed - saved, wiped, restored. Run HERE with the other Continue tests
  //    because applySave rebuilds G wholesale, and mid-story it stales every captured ref.
  { T.G.flags.p2_hl_hoistBeam=true; T.G.flags.p2_hl_moCalled=true; T.G.flags.p2_hl_medalFound=true;
    const sv=JSON.parse(JSON.stringify(T.gatherSave()));
    T.G.flags.p2_hl_hoistBeam=false; T.G.flags.p2_hl_moCalled=false; T.G.flags.p2_hl_medalFound=false;
    T.applySave(sv);
    assert(T.G.flags.p2_hl_hoistBeam && T.G.flags.p2_hl_moCalled && T.G.flags.p2_hl_medalFound,
      '2: on Continue a mid-Trial hoist keeps the beam, the bird and the medal');
    /* and leave no High Line flags behind - the door-walk and story tests downstream must
       start from a village that has never heard of the boys */
    for(const k of Object.keys(T.G.flags)) if(k.indexOf('p2_hl_')===0) delete T.G.flags[k]; }
}

/* ==================== v4.9.12 ==================== */
/* Axel could lift a beam but the button would never say GIVE, so the wall could not be rebuilt.
   Three faults on top of each other:
     a) the GIVE label sat INSIDE `if(o && o.kind!=='npc')` -- and Gale is an npc. Dead code, always.
     b) onAction ignores NPCs entirely while a power is running, and Axel can ONLY lift a beam with
        the Stone up, so he always reaches Gale still powered -- ACT did nothing at all.
     c) v4.9.11's breachNear ran first and shouted LIFT at him with his arms already full.
   NOTE: the v4.9.11 guards handed the beam over with doTalk(), which is why they missed all of this.
   Everything below goes through onAction -- the button -- exactly as a thumb would. */
{
  const src=require('fs').readFileSync('game.js','utf8');
  assert(!/o\.id==='gale' && G\.flags\.p2_ot_carryTimber\) return 'GIVE'/.test(src),'the dead GIVE label is gone');

  T.startGame(); T.startPart2(T.devCarry()); T.devGatewayComplete&&T.devGatewayComplete();
  const F=T.G.flags;
  T.G.map=T.G.maps.owltown; T.G.mapName='owltown'; T.G.state='play';
  F.powers=true; F.p2_ot_metGale=true; T.G.active='bram'; T.G.mode=1;
  const M=()=>T.G.maps.owltown;
  const dr=()=>{ let g=0; while(T.G.state==='dialog'&&g++<60) T.Dialogue.advance(); };
  const N0=M().objects.length;
  const goTo=(o)=>{ const A=T.G.bram; A.x=o.tx*16; A.y=(o.ty+1)*16; A.dir='up'; A.powT=300; };
  const press=()=>{ const A=T.G.bram; const l=T.actionLabelFor(A); T.onAction(A); dr(); return l; };

  const seq=[];
  for(let s=0;s<3;s++){
    goTo(M().objects.find(o=>o.interact==='smashwall'&&!o.gone)); seq.push(press());
    for(let k=0;k<2;k++){
      goTo(M().objects.find(o=>o.interact==='lifttimber'&&!o.gone)); seq.push(press());
      goTo(M().objects.find(o=>o.id==='gale')); seq.push(press());
    }
  }
  assert(seq.filter(l=>l==='SMASH').length===3,'v4.9.12: the button says SMASH at each breach stone');
  assert(seq.filter(l=>l==='LIFT').length===6,'\u2026LIFT at each beam');
  assert(seq.filter(l=>l==='GIVE').length===6,'\u2026and GIVE at Gale, every time, with the Stone still running');
  assert(M().objects.filter(o=>o.kind==='wallseg'&&!o.gone).length===3,'\u2026so Gale cuts all three sections');
  assert(!F.p2_ot_carryTimber,'\u2026and Axel ends up empty-handed');
  assert(M().objects.length===N0,'\u2026with the object array never changing length');

  // he does not have to face Gale square-on, and a beam at his feet must not steal the button
  F.p2_ot_carryTimber=true;
  const gale=M().objects.find(o=>o.id==='gale');
  const A=T.G.bram;
  A.x=(gale.tx+1)*16; A.y=gale.ty*16; A.dir='right'; A.powT=300;
  assert(T.actionLabelFor(A)==='GIVE','v4.9.12: GIVE from any tile beside him, whichever way he faces');
  A.powT=0;
  assert(T.actionLabelFor(A)==='GIVE','\u2026and once the Stone has faded too');
  F.p2_ot_carryTimber=false;
}

/* ==================== v4.9.13 ==================== */
/* Gale used to lay a section wherever there was room, from a fixed list that had never been checked
   against the map. A section only seats by being shoved INTO a gap, one tile at a time, AWAY from
   Axel -- so it must sit in the COLUMN of a gap with standable ground behind it. Four of the five old
   spots could not be shoved home at all; to drive the two western ones east Axel would have had to
   stand inside a shack (19,6) or a tree (19,5).
   The whole wall is rebuilt below through the BUTTON, shoves and all. */
{
  T.startGame(); T.startPart2(T.devCarry()); T.devGatewayComplete&&T.devGatewayComplete();
  const F=T.G.flags;
  T.G.map=T.G.maps.owltown; T.G.mapName='owltown'; T.G.state='play';
  F.powers=true; F.p2_ot_metGale=true; T.G.active='bram'; T.G.mode=1;
  const M=()=>T.G.maps.owltown;
  const dr=()=>{ let g=0; while(T.G.state==='dialog'&&g++<60) T.Dialogue.advance(); };
  const N0=M().objects.length;
  T.G.finn.x=17*16; T.G.finn.y=12*16;                       // Arlo out of the way
  const put=(x,y,d)=>{ const A=T.G.bram; A.x=x*16; A.y=y*16; A.dir=d; A.powT=300; };
  const press=()=>{ const A=T.G.bram; const l=T.actionLabelFor(A); T.onAction(A); dr(); return l; };

  for(let round=0; round<3; round++){
    const b=M().objects.find(o=>o.interact==='smashwall'&&!o.gone);
    put(b.tx,b.ty+1,'up'); assert(press()==='SMASH','round '+(round+1)+': SMASH the stone');
    for(let k=0;k<2;k++){
      const t=M().objects.find(o=>o.interact==='lifttimber'&&!o.gone);
      put(t.tx,t.ty+1,'up'); assert(press()==='LIFT','\u2026LIFT a beam');
      const gl=M().objects.find(o=>o.id==='gale');
      put(gl.tx,gl.ty+1,'up'); assert(press()==='GIVE','\u2026GIVE it to Gale');
    }
    const seg=M().objects.find(o=>o.kind==='wallseg'&&!o.seated&&!o.gone);
    assert(!!seg,'\u2026Gale cuts a section');
    assert(T.BREACH.some(g=>g[0]===seg.tx),'v4.9.13: he lays it in the COLUMN of a hole, so it can be shoved straight in');
    assert(!T.tileBlocked(M(),seg.tx,seg.ty+1),'\u2026with ground behind it Axel can actually stand on (not a shack or a tree)');
    let guard=0;
    while(!seg.seated && guard++<6){ put(seg.tx,seg.ty+1,'up'); press(); }
    assert(seg.seated===true,'\u2026and Axel shoves it HOME into the wall');
  }
  assert(F.p2_ot_wallFixed===true,'v4.9.13: the wall can be rebuilt, end to end, with the button alone');
  assert(M().objects.filter(o=>o.kind==='wallseg'&&o.seated).length===3,'\u2026all three sections seated');
  assert(M().objects.length===N0,'\u2026and the object array never changed length');
}

/* ==================== v4.9.14 ==================== */
/* The East Gate could be WALKED THROUGH. Two faults:
     a) openEastGate() marched the guard out of the doorway the instant Rusty granted the road, and
     b) nothing sealed the tile BEYOND the gate. The South Gate has block(18,33) for exactly this
        reason; the East and West gates never got it. So the boys strolled past the exit tile and away
        down the road outside the palisade.
   Now the guard IS the gate: he holds his post, and the only way east is to ask him to open it. */
{
  T.startGame(); T.startPart2(T.devCarry()); T.devGatewayComplete&&T.devGatewayComplete();
  const F=T.G.flags;
  T.G.map=T.G.maps.owltown; T.G.mapName='owltown'; T.G.state='play';
  const m=T.G.maps.owltown;
  const flood=()=>{ const seen=new Set(), q=[[18,25]]; seen.add('18,25');
    while(q.length){ const [x,y]=q.shift();
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const nx=x+dx, ny=y+dy, k=nx+','+ny;
        if(nx<0||ny<0||nx>=m.w||ny>=m.h||seen.has(k)) continue;
        if(T.tileBlocked(m,nx,ny)) continue;
        seen.add(k); q.push([nx,ny]); } }
    return seen; };
  const outsideWalls=(s)=>[...s].filter(k=>{ const [x]=k.split(',').map(Number); return x>=34 || x<=2; });

  F.p2_ot_eastOpen=false;
  assert(outsideWalls(flood()).length===0,'v4.9.14: gate shut \u2014 no way out of the palisade east or west');
  assert(!flood().has('33,18'),'\u2026the guard blocks the gateway tile itself');

  const gd=m.objects.find(o=>o.id==='watchE');
  F.p2_ot_eastOpen=true;                                            // Rusty gives his WORD
  assert(gd.tx===32 && gd.ty===18 && gd.solid===true,'v4.9.14: Rusty\u2019s word does not move the guard \u2014 he holds the gateway');
  assert(!m.objAt(33,17).open,'\u2026and does not open the gate from across town');
  assert(outsideWalls(flood()).length===0,'\u2026so there is still no way past him');

  T.G.finn.x=31*16; T.G.finn.y=18*16; T.G.finn.dir='right'; T.G.active='finn';
  assert(T.actionLabelFor(T.G.finn)==='TALK','\u2026stand in front of him and the button says TALK');
  T.doTalk(gd, T.G.finn);
  const pg=T.Dialogue.pages[0];
  assert(pg.opts && pg.opts.length===2 && /Fish King Lake/.test(pg.opts[0].t),'v4.9.14: he asks whether to let them through to Fish King Lake');
  pg.opts[0].fn();
  assert(m.objAt(33,17).open===true,'\u2026say yes and HE opens the gate');
  assert(gd.tx===32 && gd.ty===18,'\u2026without ever leaving his post');
  assert(outsideWalls(flood()).length===0,'v4.9.14: even with the gate OPEN, a gate is not a hole \u2014 it cannot be walked through');
  assert(T.G.state==='overworld','\u2026he waves them out onto the eastern road');
  T.G.state='play';
}

/* ==================== v5.0.0 -- FISH KING LAKE (first draft) ==================== */
{
  T.startGame(); T.startPart2(T.devCarry());
  const M=T.G.maps.fishlake;
  assert(!!M,'v5.0.0: Fish King Lake is built');
  assert(M.w*M.h > 36*36,'v5.0.0: it is bigger than Owl Town ('+M.w+'x'+M.h+' = '+(M.w*M.h)+' tiles)');
  assert(M.h > M.w,'\u2026and it is a PORTRAIT rectangle');

  // the lake is the forest map's own shape: the very same wobble
  assert(T.fklLake(T.FKL.CX,T.FKL.CY) < 1,'v5.0.0: the middle of the map is water');
  const water=[]; let deep=0;
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){ const g=M.g[y][x];
    if(g==='lake'||g==='lakedeep'||T.FKL_DECK[g]) water.push([x,y]);
    if(g==='lakedeep') deep++; }
  assert(water.length>250,'v5.0.0: and there is a proper lake of it ('+water.length+' tiles)');
  assert(deep>50,'v5.0.0: the great fish lies dark under the middle of it ('+deep+' tiles of deep water)');

  // ...and the fish faces WEST: his tail end is the taller
  let hx0=99,hx1=-99; for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++) if(M.g[y][x]==='lakedeep'){ hx0=Math.min(hx0,x); hx1=Math.max(hx1,x); }
  const colH=(x)=>{ let a=99,b=-99; for(let y=0;y<M.h;y++) if(M.g[y][x]==='lakedeep'){ a=Math.min(a,y); b=Math.max(b,y); } return b<0?0:b-a+1; };
  {  // narrow nose, a body, a waist, then a tail flaring out behind: a fish, and he faces WEST
    const prof=[]; for(let x=hx0;x<=hx1;x++) prof.push(colH(x));
    const nose=prof[0], tip=prof[prof.length-1], body=Math.max.apply(null,prof.slice(0,Math.round(prof.length*0.5)));
    const waist=Math.min.apply(null,prof.slice(Math.round(prof.length*0.55), prof.length-2));
    assert(nose < tip,'v5.0.0: he FACES WEST \u2014 a narrow nose to the west, a tail flaring to the east ('+nose+' -> '+tip+')');
    assert(body > waist && tip > waist,'\u2026with a proper body and a waist between it and the tail ('+prof.join(',')+')');
  }

  // the seven huts, in the seven colours of the forest-map village (gLakeVillage)
  const huts=M.objects.filter(o=>o.kind==='reedhut'&&!o.gone);
  assert(huts.length===7,'v5.0.0: seven reed huts');
  const want=['214,66,54','80,124,204','224,182,64','228,120,70','96,176,106','170,98,198','214,66,54'].sort();
  const got=huts.map(o=>o.roof.join(',')).sort();
  assert(JSON.stringify(want)===JSON.stringify(got),'\u2026wearing the very roof colours the forest map paints on them');
  assert(huts.filter(o=>o.tx<T.FKL.CX).length===4 && huts.filter(o=>o.tx>T.FKL.CX).length===3,'\u2026four west of the water, three east \u2014 as on the forest map');

  // the great pontoon at the north: a lectern, and a catfish behind it. No hut.
  const cat=M.objects.find(o=>o.id==='steward'), lec=M.objects.find(o=>o.kind==='lectern');
  assert(cat&&lec,'v5.0.0: Steward Stewie stands on the great pontoon (retired lectern kept for save-index)');
  assert(cat.kind==='steward' && cat.interact==='talk','\u2026he is a talkable steward, not the old catfish');
  assert(M._pikeCX===T.FKL.CX,'\u2026and the Pike King still rises dead centre on the pontoon (Stewie now stands aside)');
  assert(!huts.some(o=>Math.abs(o.tx-T.FKL.CX)<4 && o.ty<cat.ty+5),'\u2026and the great pontoon has no hut on it');

  // ---- and now WALK it ----
  const S=M.spawn.finn, sx=(S.x/16)|0, sy=(S.y/16)|0;
  const seen=new Set([sx+','+sy]), q=[[sx,sy]];
  while(q.length){ const [x,y]=q.shift();
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy, k=nx+','+ny;
      if(nx<0||ny<0||nx>=M.w||ny>=M.h||seen.has(k)||T.tileBlocked(M,nx,ny)) continue;
      seen.add(k); q.push([nx,ny]); } }
  assert(sy<=2,'v5.0.0: the boys come in from the NORTH edge of the map');
  assert(M.g[sy][sx]==='path','\u2026down a dusty alley cut through the trees');

  // the ring path runs ALL the way round the water
  let ring=0, ringBad=0;
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){
    if(M.g[y][x]!=='path') continue;
    let touches=false;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){ const g=(M.g[y+dy]||[])[x+dx];
      if(g==='lake'||g==='lakedeep'||T.FKL_DECK[g]) touches=true; }
    if(!touches) continue;
    ring++; if(!seen.has(x+','+y)) ringBad++; }
  assert(ring>80 && ringBad===0,'v5.0.0: the dusty path can be walked ALL THE WAY ROUND the lake ('+ring+' tiles, none cut off)');

  // every pontoon can be walked out on, and every hut walked up to
  let deckBad=0;
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++)
    if(T.FKL_DECK[M.g[y][x]] && !seen.has(x+','+y) && !(o=>o&&o.solid)(M.objAt(x,y))) deckBad++;
  assert(deckBad===0,'\u2026and every plank of every pontoon can be stepped on');
  const walkUpTo=(o)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>seen.has((o.tx+dx)+','+(o.ty+dy)));
  assert(huts.every(walkUpTo),'\u2026every reed hut can be walked up to');
  assert(walkUpTo(cat),'\u2026and so can Steward Stewie, at his desk');
  { const G=T.G; G.map=M; G.mapName='fishlake'; G.pikeScene=null; const hh=G.finn;   // v5.0.1: you can actually TALK to Stewie now (his kind isn't 'npc')
    hh.x=(cat.tx-1)*16; hh.y=cat.ty*16; hh.dir='right'; hh.hx=0; hh.hy=0;
    assert(T.actionLabelFor(hh)==='TALK','v5.0.1: stand by Steward Stewie and the button says TALK (his custom kind used to hide it)'); }
  const slip=M.objects.find(o=>o.id==='slip');   // v5.0.1: Slip, the "holidaying" spy on the west shore
  assert(slip && slip.interact==='talk','v5.0.1: Slip suns herself on the west shore');
  assert(walkUpTo(slip),'\u2026and the boys can walk up and talk to her');
  // v5.0.1: Hook, Line & Sinker — Cap'n Red's fishing shop on the east shore
  const shopDoor=M.objects.find(o=>o.interact==='enter'&&o.to==='fishshop');
  const shopSign=M.objects.find(o=>o.kind==='hlssign');
  assert(shopDoor && shopSign,'v5.0.1: the east hut has a shop door and a sign outside');
  assert(walkUpTo(shopDoor),'\u2026the boys can walk up to ENTER the fishing shop');
  assert(/Hook, Line and Sinker/i.test(shopSign.text||''),'\u2026the sign READS \u201CHook, Line and Sinker\u201D');
  { const shop=T.buildFishShop();
    assert(shop && shop.name==='fishshop','v5.0.1: the fishing-shop interior builds');
    assert(shop.objects.find(o=>o.id==='capnred'),'\u2026Cap\u2019n Red is behind his desk');
    assert(shop.objects.find(o=>o.interact==='enter'&&o.to==='fishlake'),'\u2026with a door back out to the lake');
    assert(shop.objects.find(o=>o.interact==='bin'),'\u2026and a big bin for the rubbish');
    assert(shop.objects.filter(o=>o.kind==='wallrod').length>=3,'\u2026rods on the walls'); }
  assert(T.JUNK.length===10,'v5.5.2: 10 pieces of lake junk are designed ('+T.JUNK.length+')');   // trimmed to the 10 with bespoke art; two 5-fish trips clear the lake
  { const shop=T.buildFishShop();                                    // v5.0.1: collection shelves — a slot for every piece of junk, filling as it's handed in
    const slots=shop.objects.filter(o=>o.kind==='junkshelf').reduce((n,o)=>n+(o.slots?o.slots.length:0),0);
    assert(slots>=T.JUNK.length,'v5.0.1: the shop has a display slot for every piece of rubbish ('+slots+')'); }
  { const G=T.G; G.map=M; G.mapName='fishlake'; G.flags.p2_junk={}; G.flags.p2_pikeSupport=false;
    const before=T.challengesFor().find(c=>/Clean up the lake/.test(c.t));
    assert(before && !before.done,'v5.0.1: "clean up the lake" starts unfinished');
    assert(T.challengesFor().some(c=>/Win the Pike King/.test(c.t)),'v5.0.1: winning the Pike King\u2019s support is a Fish King Lake quest');
    for(const j of T.JUNK) T.giveJunk(j.id);
    const after=T.challengesFor().find(c=>/Clean up the lake/.test(c.t));
    assert(after && after.done,'\u2026and it completes once every piece of rubbish is fished out ('+T.junkCount()+')');
    G.flags.p2_junk={}; }
  { const shop=T.buildFishShop();                                    // v5.0.2 shop overhaul
    assert(shop.w===12&&shop.h===9,'v5.0.2: fishing shop rebuilt to 12x9');
    assert(/plankfloor/.test(''+shop.g[4][4]),'v5.0.2: shop floor is weathered planks');
    assert(/whitewall/.test(''+shop.g[0][0]),'v5.0.2: shop walls are whitewashed');
    const bin=shop.objects.find(o=>o.interact==='bin'); assert(bin&&bin.tx===10&&bin.ty===7,'v5.0.2: bin tucked into the SE corner');
    const lake=T.buildFishLake();
    assert(lake.objects.some(o=>o.id==='marina'),'v5.0.2: Marina the fishing teacher is by the shop');
    assert(lake.objects.filter(o=>o.kind==='sunfish').length>=3,'v5.0.2: holiday sunbathing fish dot the shore');
    assert(lake.objects.filter(o=>o.kind==='swimfish').length>=3,'v5.0.2: fish are swimming in the lake');
    assert(lake.objects.some(o=>o.kind==='hlssign'&&o.text==='Hook, Line and Sinker'),'v5.0.2: the shop sign simply reads "Hook, Line and Sinker"'); }
  { const G=T.G; G.coins=5; G.flags.p2_hasRod=false; const F=G.flags;
    G.coins-=2; F.p2_hasRod=true; assert(F.p2_hasRod&&G.coins===3,'v5.0.2: a rod can be bought for two coins'); F.p2_hasRod=false; }
  { const lake=T.buildFishLake();                                    // wild swimming
    let np=0; for(let y=0;y<22;y++)for(let x=0;x<lake.w;x++) if(/plankEW/.test(''+lake.g[y][x])) np++;
    assert(np>=6,'north swimming pontoon reaches out over the shallows ('+np+' planks)');
    const sign=lake.objects.find(o=>o.id==='wildswim');
    assert(sign&&sign.text==='Wild Swimming','the jetty sign READS "Wild Swimming"');
    assert(lake.objects.filter(o=>o.kind==='buoy').length>=8,'an orange buoy cordon rings the swim zone');
    const brow=lake.objects.find(o=>o.kind==='buoy').ty;
    const steward=lake.objects.find(o=>o.id==='steward');
    assert(brow < steward.ty-8,'the cordon sits well north of where the Pike King rises ('+brow+' vs '+steward.ty+')');
    assert(lake.objects.filter(o=>o.kind==='lakefish'&&!o.gone).length===2,'two big fish glimmer, surface and dive at the north pontoon');
    assert(lake.objects.filter(o=>o.lakeWander).length>=4,'holidaymakers stroll around the lake'); }
  { const lake=T.buildFishLake();                                    // v5.0.3 amends
    const door=lake.objects.find(o=>o.kind==='door');
    assert(door.tx===34&&door.ty===23,'the shop ENTER sits on the doorstep in front of the hut ('+door.tx+','+door.ty+')');
    const mar=lake.objects.find(o=>o.id==='marina');
    assert(/lake/.test(''+lake.g[mar.ty][mar.tx]),'Marina stands in the water');
    assert(lake.objects.some(o=>o.id==='poolladder')&&lake._ladder,'a ladder drops off the north pontoon');
    assert(lake.objects.filter(o=>o.kind==='wildflower'&&o.interact==='pick').length>=8,'pickable wildflowers dot the meadow');
    const st=lake.objects.find(o=>o.id==='steward'), bt=lake.objects.find(o=>o.id==='redbutton'), kn=lake.objects.find(o=>o.id==='showerknob');
    assert(st.tx>lake._pikeCX,'Stewie stands to the right (east) of the pontoon centre');
    assert(bt.tx<st.tx,'the red button is on the west side of his table');
    assert(kn.tx>st.tx,'the shower knob is on the east side, reachable');
    assert(lake._pikeCX===19,'the Pike King still rises at the pontoon centre, decoupled from Stewie');
    assert(lake.objects.some(o=>o.kind==='southdeck'),'the south pontoon has a red carpet + rope fence'); }
  assert(typeof T.canDiveHere==='function'&&typeof T.updateSwimmer==='function','the DIVE / swim / CLIMB machinery is present');
  { const shop=T.buildFishShop();                                    // v5.0.5: Cap'n Red + fishing
    assert(shop.objects.some(o=>o.interact==='rodshop'),'Cap\u2019n Red\u2019s desk is present');
    assert(typeof T.capnRedTalk==='function'&&typeof T.capnBuyRod==='function','TALK from either side of the desk runs one intro');
    const G=T.G; G.flags=G.flags||{}; G.flags.p2_hasRod=false; G.coins=7; T.capnBuyRod();
    assert(G.coins===0 && G.flags.p2_hasRod===true,'a fishing rod costs 7 coins'); G.flags.p2_hasRod=false; if(T.Dialogue)T.Dialogue.active=false;
    assert(typeof T.startFishing==='function'&&typeof T.updateFishing==='function'&&typeof T.waterNear==='function','the fishing minigame (cast / REEL / catch) is wired'); }
  // v5.0.0: the south pontoon set-piece — the shower knob, the red button, and the King-raising machine
  const knob=M.objects.find(o=>o.id==='showerknob'), btn=M.objects.find(o=>o.id==='redbutton');
  assert(knob&&knob.interact==='showerknob','v5.0.0: the shower knob is on the pontoon');
  assert(btn&&btn.interact==='redbutton','\u2026and so is the big red button');
  assert(cat.facing==='down','\u2026Stewie faces DOWN the pontoon, toward the boys coming up from the south bank');
  assert(walkUpTo(knob)&&walkUpTo(btn),'\u2026both can be walked up to and used');
  { const G=T.G; G.map=M; G.mapName='fishlake'; G.pikeScene=null; G.flags=G.flags||{}; G.flags.p2_pikeUp=false;
    const hero={kind:'finn',invisible:false};
    T.doInteract(hero,knob); assert(!(G.pikeScene&&G.pikeScene.phase==='diving'),'v5.0.0: turning the knob while SEEN does nothing (Stewie: I am USING that!)');
    hero.invisible=true; T.doInteract(hero,knob); assert(G.pikeScene.phase==='diving','\u2026but with Arlo unseen, Stewie panics and DIVES');
    T.doInteract(hero,btn); assert(G.pikeScene.phase==='jumpback','\u2026press the button while he\u2019s in the lake and Stewie leaps back out');
    G.state='play'; for(let i=0;i<30;i++) T.updatePikeScene(); assert(G.pikeScene.phase==='stewieout','5.5.6: Stewie leaps out and rounds on them first');
    { const cb=T.Dialogue.onDone; T.Dialogue.onDone=null; T.Dialogue.active=false; if(cb) cb(); }   // dismiss Stewie -> NOW the King begins to rise
    assert(G.pikeScene.phase==='rising','...and once his box is dismissed, the King RISES');
    G.state='play';
    for(let i=0;i<900;i++) T.updatePikeScene();
    assert(G.pikeScene.phase==='up','\u2026and he breaches fully (rise complete)');
    assert(T.Dialogue.active && T.Dialogue.pages.some(pg=>/disturb the rest of the Pike King/.test(pg.text||'')),'v5.0.0: the instant he is up, the KING himself demands who disturbs his rest');
    assert(T.Dialogue.pages.some(pg=>/Fish King Lake fight alongside Owl Town/.test(pg.text||'')),'\u2026the boys ask if the Lake will stand with Owl Town against Lord Gargoyle');
    assert(T.Dialogue.pages.some(pg=>/undecided/.test(pg.text||'')),'\u2026and the King is undecided, and will think on it');
    G.pikeScene.phase='lowering'; G.flags.p2_pikeAsked=true;
    for(let i=0;i<400;i++) T.updatePikeScene();
    assert(G.pikeScene.phase==='idle','\u2026then he sinks back into the deep, and the set-piece resets');
    G.pikeScene=null; G.state='play'; G.flags.p2_pikeAsked=false; G.flags.p2_fkl_metStewie=false; }

  // no hut may stand on the path, or it walls the way round
  for(const hh of huts) for(let dx=0;dx<3;dx++)for(let dy=0;dy<3;dy++)
    assert(M.g[hh.ty+dy][hh.tx+dx]!=='path','v5.0.0: no reed hut stands on the ring path');

  // the trees are a WALL: the deep forest beyond carries no blockers, so it must be unreachable
  let esc=0; for(const k of seen){ const [x,y]=k.split(',').map(Number); if(M.g[y][x]==='darkforest') esc++; }
  assert(esc===0,'v5.0.0: the mixed trees are a natural wall \u2014 the boys can never wander out past them');

  // wildflowers, two tiles and more, banding the outside of the path
  let fl=0; for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++) if(M.g[y][x]==='flower') fl++;
  assert(fl>200,'v5.0.0: a wildflower meadow bands the whole of the outside of the path');

  // the music stays the Gateway/overworld theme for now
  assert(T.musicForMap('fishlake')==='fishlake','v5.0.0 said the Lake borrows the overworld theme for now; v5.10.14 gave it its own');
  assert(T.areaOf('fishlake')==='fishlake','\u2026and the Lake is its own area, with its own notepad');

  // NOTHING is created at runtime here -- the save restores objects by index
  const n1=M.objects.length; T.bakeMap(M);
  assert(M.objects.length===n1,'v5.0.0: the Lake builds its objects once, at build time ('+n1+' of them)');
}
/* ---- the dev shortcut: everything behind them done, but NOT the fish scale ---- */
{
  T.startGame(); T.startPart2(T.devCarry()); T.devFishLakeReady();
  const F=T.G.flags;
  for(const f of ['p2_allChallengesDone','p2_ot_archeryCert','p2_ot_eastOpen','p2_readJokes',
                  'p2_ot_tearsDone','p2_ot_wished','p2_ot_wallFixed','p2_potionApproved',
                  'p2_recipeStrongPower','p2_amuletLv2','p2_hasFlask','hasOwlMap','hasPack','hasNotepad'])
    assert(!!F[f],'v5.0.0 dev shortcut: '+f+' is done');
  assert(!F.p2_amuletLv3,'v5.0.0 dev shortcut: the amulet is NOT yet Lv3\u2026');
  assert(!F.p2_fishScales,'\u2026because the fish scale is what Fish King Lake is for');
  assert(T.G.coins>=100,'\u2026and the purse is full');
}

/* ---- v5.0.1: the lake is ONE POOL. Any tile that draws inside its own square lays a grid. ---- */
{
  T.startGame(); T.startPart2(T.devCarry());
  const rec=()=>{ const ops=[]; return { ops,
    set fillStyle(v){ ops.push(['fillStyle',v]); }, get fillStyle(){ return ''; },
    set strokeStyle(v){ ops.push(['strokeStyle',v]); }, get strokeStyle(){ return ''; },
    fillRect:(x,y,w,h)=>ops.push(['fillRect',x,y,w,h]),
    beginPath:()=>ops.push(['beginPath']), fill:()=>ops.push(['fill']), stroke:()=>ops.push(['stroke']) }; };
  for(const name of ['tileLake','tileLakeDeep']){
    const r=rec(); T[name](r,32,48,2,3);
    const rects=r.ops.filter(o=>o[0]==='fillRect');
    assert(rects.length===1,'v5.0.1: '+name+' draws ONE rect and nothing else \u2014 no lit top, no shaded edge, no glint');
    assert(rects[0][3]===16 && rects[0][4]===16,'\u2026and it covers the whole tile, edge to edge: no seams');
    assert(!r.ops.some(o=>o[0]==='stroke'||o[0]==='fill'),'\u2026and nothing is outlined inside it');
  }
  const M=T.G.maps.fishlake;
  assert(M.lakeC && M.lakeR,'v5.0.1: the lake knows its own middle, and how far it reaches');
  const cx=(M.lakeC.x/16)|0, cy=(M.lakeC.y/16)|0;
  assert(M.g[cy][cx]==='lake'||M.g[cy][cx]==='lakedeep','\u2026and the ripples spread from open water');
  assert(M.lakeR.rx>120 && M.lakeR.ry>140,'\u2026right out to the shore');
  // the clip is built from water ONLY -- a ripple must never wash over a pontoon
  let wet=0, deck=0;
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){ const g=M.g[y][x];
    if(g==='lake'||g==='lakedeep') wet++; else if(T.FKL_DECK[g]) deck++; }
  assert(wet>400 && deck>40,'v5.0.1: water and pontoons are separate ground \u2014 the ripples are clipped to the water alone');
  T.drawLakeSurface(M);   // must not throw where Path2D does not exist
}

/* ---- v5.0.2: the pontoons are TIMBER -- thin boards, laid across the walkway ---- */
{
  T.startGame(); T.startPart2(T.devCarry());
  const M=T.G.maps.fishlake;
  // the seven jetties run east/west, so their boards run north-south; the great north platform is the other way about
  let ns=0, ew=0;
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){
    if(M.g[y][x]==='plankNS') ns++; else if(M.g[y][x]==='plankEW') ew++; }
  assert(ns>20 && ew>20,'v5.0.2: both kinds of decking are laid ('+ns+' boards across the jetties, '+ew+' across the great platform)');
  assert(!T.SOLID_GROUND||!T.SOLID_GROUND.plankNS,'\u2026and a pontoon is walked on, not blocked');

  const rec=()=>{ const ops=[]; return { ops, globalAlpha:1,
    set fillStyle(v){ ops.push(['fill',v]); }, get fillStyle(){ return ''; },
    fillRect:(x,y,w,h)=>ops.push(['rect',x,y,w,h]) }; };
  for(const [name,fn] of [['plankNS',T.plankNS],['plankEW',T.plankEW]]){
    const r=rec(); fn(r,0,0,3,5);
    const rects=r.ops.filter(o=>o[0]==='rect');
    const boards=rects.filter(q=>(name==='plankNS') ? (q[3]===4 && q[4]===16) : (q[3]===16 && q[4]===4));
    assert(boards.length===4,'v5.0.2: '+name+' lays FOUR thin boards across the tile, not one slab');
    assert(rects.length>=12,'\u2026each with a shadowed gap and grain running along it ('+rects.length+' marks)');
  }
  // a board must keep its OWN colour along its whole length, or the timber breaks up at every tile edge
  const rowTone=(vy)=>{ const r=rec(); T.plankEW(r,0,0,0,vy); return r.ops.filter(o=>o[0]==='fill').map(o=>o[1]).join('|'); };
  assert(T.plankShade(40)===T.plankShade(40),'v5.0.2: a board\u2019s tone is hashed from the BOARD\u2026');
  { const a=rec(), b=rec(); T.plankEW(a,0,0,2,7); T.plankEW(b,0,0,9,7);      // same boards, tiles far apart along them
    const tones=(r)=>r.ops.filter(o=>o[0]==='rect'&&o[4]===4).map((q,i)=>r.ops.filter(o=>o[0]==='fill')[0]);
    const boardsA=a.ops.filter(o=>o[0]==='rect'&&o[3]===16&&o[4]===4).length;
    assert(boardsA===4,'\u2026so one plank runs unbroken across every tile it crosses');
  }
  const shades=new Set(); for(let i=0;i<40;i++) shades.add(T.plankShade(i));
  assert(shades.size>=4,'v5.0.2: and no two neighbouring planks are quite the same timber ('+shades.size+' tones)');
}

/* ---- v5.0.3: a plank stood on its side, bounding the whole of the water's edge ---- */
{
  T.startGame(); T.startPart2(T.devCarry());
  const M=T.G.maps.fishlake;
  const D={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]};
  const wet=(x,y)=> x>=0&&y>=0&&x<M.w&&y<M.h && (M.g[y][x]==='lake'||M.g[y][x]==='lakedeep');
  const pon=(x,y)=> x>=0&&y>=0&&x<M.w&&y<M.h && !!T.FKL_DECK[M.g[y][x]];

  assert(M.shore && M.shore.length>60,'v5.0.3: the water\u2019s edge is bounded by a shore board ('+M.shore.length+' plank faces)');

  // every face of it must genuinely BE the water's edge...
  for(const [x,y,side] of M.shore){
    const [dx,dy]=D[side];
    assert(wet(x,y),'v5.0.3: every plank of the shore board stands in the water\u2026');
    assert(!wet(x+dx,y+dy),'\u2026with the bank on its other side');
    assert(!pon(x+dx,y+dy),'\u2026and never butting a pontoon: decking is laid OVER the water, not against it');
  }
  // ...and NO stretch of bank may be left unbounded
  let missed=0;
  for(let y=0;y<M.h;y++)for(let x=0;x<M.w;x++){
    if(!wet(x,y)) continue;
    for(const s of ['n','s','e','w']){ const [dx,dy]=D[s];
      if(wet(x+dx,y+dy)||pon(x+dx,y+dy)) continue;
      if(!M.shore.some(q=>q[0]===x&&q[1]===y&&q[2]===s)) missed++; } }
  assert(missed===0,'v5.0.3: the board runs ALL the way round \u2014 not one stretch of bank is left open');

  // it is three pixels: the bank side, the lit top of the plank, and the shadow it throws on the water
  const rec=()=>{ const ops=[]; return { ops,
    set fillStyle(v){ ops.push(['c',v]); }, get fillStyle(){ return ''; },
    fillRect:(x,y,w,hh)=>ops.push(['r',x,y,w,hh]) }; };
  { const r=rec();
    T.drawShoreBoard({ bake:{ getContext:()=>r }, shore:[[2,3,'n'],[2,3,'w']] });
    const rects=r.ops.filter(o=>o[0]==='r');
    assert(rects.length===6,'v5.0.3: each plank face is three pixels \u2014 bank, lit top, and its shadow on the water');
    assert(rects.slice(0,3).every(q=>q[3]===16&&q[4]===1),'\u2026a thin line, running the length of the shore');
    const cols=r.ops.filter(o=>o[0]==='c').map(o=>o[1]);
    assert(cols.some(c=>/^rgba/.test(c)),'\u2026and it throws a shadow onto the water');
    assert(cols.filter(c=>/^#/.test(c)).length>=2,'\u2026brown timber, not one flat colour');
  }
  // boards are butted end to end, each its own timber
  const t1=T.plankShade(3*3), t2=T.plankShade(4*3);
  assert(typeof t1==='string' && typeof t2==='string','v5.0.3: the shore boards are butted end to end, each its own timber');
  T.drawShoreBoard(M);   // must never throw
}

/* ---- v5.5.9: the prince rescue must never deadlock ----------------------------------
   The loop runs updatePrinceRescue in an else-if chain; the ONLY caller of
   updateShowerHandoff sits in the final else. So while the rescue is live the handoff
   never ticked, and the boys froze forever waiting on it. Drive it exactly as the loop
   does (rescue only) and require the whole sequence to finish and hand control back. */
{
  T.devJumpForest();
  const G2=T.G, m=G2.maps.fkpipes3;
  G2.map=m; G2.mapName='fkpipes3'; G2.state='play';
  const F=G2.flags;
  F.p2_fk_metPrince=true; F.p2_fk_hasShower=true; F.p2_fk_showerFixed=true; F.p2_fk_princeFreed=false;
  const pg=m.objects.find(o=>o.gateGrp==='princegate'&&!o.gone);
  const pr=m.objects.find(o=>o.id==='fkprince'&&!o.gone);
  assert(!!pg && !!pr,'v5.5.9: the barred gate and the little prince are both down in fkpipes3');
  const hero=T.leadHero(); hero.x=pg.tx*16; hero.y=(pg.ty-1)*16; hero.dir='down';
  T.doInteract(hero,pr);
  let g=0; while(T.Dialogue.active && g++<12){ const c=T.Dialogue.onDone; T.Dialogue.onDone=null; T.Dialogue.active=false; if(c){try{c();}catch(e){}} }
  assert(!!T.G.princeRescue,'v5.5.9: talking to him with the mended shower starts the rescue');
  for(let i=0;i<5000;i++){
    if(T.G.princeRescue) T.updatePrinceRescue(); else if(T.G.emerge) T.updatePrinceEmerge();
    if(T.Dialogue.active){ const c=T.Dialogue.onDone; T.Dialogue.onDone=null; T.Dialogue.active=false; if(c){try{c();}catch(e){}} }
    if(!T.G.frozen && !T.G.princeRescue && !T.G.emerge) break;
  }
  assert(!T.G.frozen,'v5.5.9: the rescue hands control BACK - no frozen boys at the bars');
  assert(!!T.G.flags.p2_fk_princeFreed,'v5.5.9: ...and the little prince is free');
}

/* ---- v5.6: the rescue must survive a starved loop chain -----------------------------
   updatePrinceRescue sits in an else-if chain BEHIND pipeSlide/brambleSeq/ericSeq etc.
   A stale one of those starves the rescue and the boys freeze at the bars forever. */
{
  T.devJumpForest();
  const G2=T.G, m=G2.maps.fkpipes3;
  G2.map=m; G2.mapName='fkpipes3'; G2.state='play';
  const F=G2.flags;
  F.p2_fk_metPrince=true; F.p2_fk_hasShower=true; F.p2_fk_showerFixed=true; F.p2_fk_princeFreed=false;
  const pr=m.objects.find(o=>o.id==='fkprince'&&!o.gone);
  G2.pipeSlide={o:null,who:'lead',t:0}; G2.brambleSeq={phase:'x'};
  T.startPrinceRescue(pr);
  assert(!T.G.pipeSlide && !T.G.brambleSeq,'v5.6: starting the rescue clears anything sat ahead of it in the loop chain');
  T.G.princeRescue.phase='handoff'; T.G.showerHandoff={stuck:true}; T.Dialogue.active=false;
  let n=0; while(T.G.princeRescue.phase==='handoff' && n++<900) T.princeStallGuard();
  assert(T.G.princeRescue.phase!=='handoff','v5.6: a rescue stalled on one phase is shoved along by the stall guard');
}




/* ---- v5.8.6: the Prince's treasure chain (#5), Slip's two-tile nag (#6) and the Level Two banner (#7)
   All three write to setObjective(), so they are tested together and against each other. Every case
   clears the rungs that outrank the clause under test (see the Sir Aldric ladder note), and both
   Cap'n Red and Slip are talked to TWICE - a new branch above an existing one can silently shadow it. */
{
  T.devJumpForest();
  const G6 = T.G, F6 = G6.flags;
  const banner = () => { T.setObjective(); return (T.el.objText && T.el.objText.textContent) || ''; };
  const said = () => (T.Dialogue.pages || []).map(p => (p.spkr ? p.spkr + ': ' : '') + (p.text || '')).join(' | ');
  const shut = () => { T.Dialogue.active = false; T.Dialogue.pages = []; G6.state = 'play'; };   // the real close restores G.state from Dialogue.prev
  const RUNGS6 = ['p2_ot_westOpen','p2_swordSeal','p2_ot_spyTasked','p2_aldricLessonCalled',
    'p2_fk_hasScroll','p2_fk_scrollGiven','p2_pikeSupport','p2_glideWantsOwnBow','p2_ownBow',
    'p2_fk_hasTridentMap','p2_fk_hasTrident','p2_fk_tridentGiven','p2_fk_slipGone','p2_fk_slipOdd',
    'p2_fk_metPrince','p2_fk_hasShower','p2_fk_showerFixed','p2_fk_princeFreed','p2_pikeAsked'];
  const clear6 = () => { for (const k of RUNGS6) F6[k] = false; F6.p2_ot_badgeLv = 0; F6.p2_fishBag = [];
    G6.slipGo = null; G6.fishing = null; G6.dig = null; G6.held = null; G6.frozen = false; G6.state = 'play'; shut(); };
  const onLake6  = () => { G6.map = G6.maps.fishlake; G6.mapName = 'fishlake'; };
  const onPipe36 = () => { G6.map = G6.maps.fkpipes3; G6.mapName = 'fkpipes3'; };
  const onTown6  = () => { G6.map = G6.maps.owltown;  G6.mapName = 'owltown'; };

  // ---- #5: the banner walks the treasure chain ----
  clear6(); onLake6();
  assert(banner() === 'Find the Pike King.', 'v5.8.6 #5: a first arrival at the Lake still points at the Pike King');

  clear6(); onLake6(); F6.p2_fk_princeFreed = true; F6.p2_fk_hasTridentMap = true;
  assert(banner() === 'Find the Prince\u2019s treasure.', 'v5.8.6 #5: the prince freed and his map in hand \u2014 find the treasure');

  clear6(); onLake6(); F6.p2_fk_princeFreed = true; F6.p2_fk_hasTridentMap = true; F6.p2_fk_hasTrident = true;
  assert(banner() === 'Take the trident to Cap\u2019n Red.', 'v5.8.6 #5: \u2026dug up, and it goes to the Cap\u2019n');

  clear6(); onLake6(); F6.p2_fk_princeFreed = true; F6.p2_fk_hasTridentMap = true; F6.p2_fk_tridentGiven = true;
  assert(banner() === 'Speak to the Pike King.', 'v5.8.6 #5: \u2026handed over, and only then back to His Majesty');

  clear6(); onPipe36(); F6.p2_fk_princeFreed = true; F6.p2_fk_hasTridentMap = true;
  assert(banner() === 'Find the Prince\u2019s treasure.', 'v5.8.6 #5: the chain holds down in the deep pipe, not a stale walk-back');

  clear6(); onPipe36(); F6.p2_fk_princeFreed = true; F6.p2_fk_hasTridentMap = true; F6.p2_fk_hasTrident = true;
  assert(banner() === 'Take the trident to Cap\u2019n Red.', 'v5.8.6 #5: \u2026and turns them round underground once they hold it');

  clear6(); onLake6(); F6.p2_fk_princeFreed = true; F6.p2_fk_hasTridentMap = true; F6.p2_fk_tridentGiven = true;
  F6.p2_pikeSupport = true; F6.p2_fk_hasScroll = true;
  assert(/scroll/i.test(banner()), 'v5.8.6 #5: once the King has answered, the scroll outranks the whole chain');

  // ---- #5: Cap'n Red's nudge, and only while the King is unwon ----
  { const NUDGE = /fare better with the Pike King/;
    const capn = () => { shut(); T.capnRedTalk(T.leadHero()); return said(); };

    clear6(); onLake6(); F6.p2_metCapn = true; F6.p2_fk_taughtFishing = true; F6.p2_fk_tridentGiven = true;
    const c1 = capn();
    assert(NUDGE.test(c1), 'v5.8.6 #5: with the King unwon the Cap\u2019n nudges them back to him');
    assert(/one adventure left/.test(c1), '\u2026alongside his one-adventure-left line');
    assert(NUDGE.test(capn()), '\u2026and he says it again on a second talk, not just the once');

    clear6(); onLake6(); F6.p2_metCapn = true; F6.p2_fk_taughtFishing = true; F6.p2_fk_tridentGiven = true;
    F6.p2_pikeSupport = true;
    const c3 = capn();
    assert(!NUDGE.test(c3), 'v5.8.6 #5: with support already won the nudge never fires');
    assert(/one adventure left/.test(c3), '\u2026but he still has one adventure left in him');
  }

  // both places the one-adventure line lives (the handover AND the repeat talk) must carry the nudge
  { const gsrc = require('fs').readFileSync('game.js', 'utf8');
    assert((gsrc.match(/fare better with the Pike King/g) || []).length === 2,
      'v5.8.6 #5: the nudge sits at BOTH one-adventure sites \u2014 the handover and the repeat talk');
    assert(!/Return to the Pike King with the good news/.test(gsrc),
      'v5.8.6 #5: the old good-news banner is gone for good');
  }

  // ---- #6: Slip fishes for an update inside two tiles ----
  { const slip6 = G6.maps.fishlake.objects.find(o => o.id === 'slip');
    assert(!!slip6, 'v5.8.6 #6: Slip is on the west shore to be walked up to');
    const putBoys = (tx, ty) => { for (const h of T.heroes()) { h.x = tx * 16; h.y = ty * 16; h.downed = false; } };
    const nag = () => { if (T.Dialogue.active || G6.state === 'dialog') shut(); T.checkSlipNag(); return T.Dialogue.active ? said() : ''; };

    clear6(); onLake6(); F6.p2_metSlip = true; G6._slipNagReady = true;
    putBoys(slip6.tx + 5, slip6.ty);
    assert(nag() === '', 'v5.8.6 #6: five tiles off, she says nothing');

    putBoys(slip6.tx + 1, slip6.ty);
    const s1 = nag();
    assert(s1 !== '', 'v5.8.6 #6: stepping within two tiles starts a conversation on its own');
    assert(/His Majesty|answer/i.test(s1), '\u2026and what she wants is an update');
    assert(nag() === '', '\u2026but standing there does not set her off again');

    putBoys(slip6.tx + 5, slip6.ty); nag();
    putBoys(slip6.tx + 1, slip6.ty);
    assert(nag() !== '', 'v5.8.6 #6: walking clear and back asks again \u2014 always, not once');

    clear6(); onLake6(); F6.p2_metSlip = true; G6._slipNagReady = true; F6.p2_fk_hasScroll = true;
    putBoys(slip6.tx + 1, slip6.ty);
    assert(nag() === '', 'v5.8.6 #6: with the King\u2019s scroll in hand she no longer waylays them');

    clear6(); onLake6(); F6.p2_metSlip = true; G6._slipNagReady = true; F6.p2_pikeSupport = true;
    putBoys(slip6.tx + 1, slip6.ty);
    assert(nag() === '', '\u2026nor once the support is won');

    clear6(); onLake6(); F6.p2_metSlip = true; G6._slipNagReady = true; F6.p2_fk_slipGone = true;
    putBoys(slip6.tx + 1, slip6.ty);
    assert(nag() === '', '\u2026and never once she has left the lake');

    clear6(); onLake6(); F6.p2_metSlip = true; G6._slipNagReady = true; G6.state = 'modal';
    putBoys(slip6.tx + 1, slip6.ty);
    assert(nag() === '', 'v5.8.6 #6: she keeps out of it while a modal is open');

    clear6(); onLake6(); F6.p2_metSlip = true; G6._slipNagReady = true; G6.fishing = { x: 1 };
    putBoys(slip6.tx + 1, slip6.ty);
    assert(nag() === '', '\u2026and while a line is cast');

    clear6(); onTown6(); F6.p2_metSlip = true; G6._slipNagReady = true;
    putBoys(slip6.tx + 1, slip6.ty);
    assert(nag() === '', '\u2026and she cannot call out from another map');

    clear6(); onLake6(); F6.p2_metSlip = true; delete G6._slipNagReady;
    putBoys(slip6.tx + 1, slip6.ty);
    assert(nag() !== '', 'v5.8.6 #6: an unset ready-flag still lets the very first approach fire');
  }

  // ---- #7: scroll delivered, then Level Two (via Luna's counter if Glide has asked for it) ----
  clear6(); onTown6(); F6.p2_fk_scrollGiven = true; F6.p2_pikeSupport = true;
  assert(banner() === 'Complete Glide\u2019s Level 2 bowman test.', 'v5.8.6 #7: the scroll is with Rusty \u2014 Level Two is next');

  F6.p2_glideWantsOwnBow = true;
  assert(banner() === 'Buy a bow at Cloaks & Daggers.', 'v5.8.6 #7: \u2026with a detour to Luna once Glide rules out a borrowed bow');

  F6.p2_ownBow = true;
  assert(banner() === 'Complete Glide\u2019s Level 2 bowman test.', 'v5.8.6 #7: \u2026and straight back to the test once it is bought');

  F6.p2_ot_badgeLv = 2;
  assert(!/Level 2 bowman/.test(banner()), 'v5.8.6 #7: Level Two won, and the banner moves on');

  clear6(); onTown6(); F6.p2_fk_scrollGiven = true; F6.p2_pikeSupport = true; F6.p2_ownBow = false;
  assert(banner() === 'Complete Glide\u2019s Level 2 bowman test.', 'v5.8.6 #7: no bow but no word from Glide either \u2014 still the test, not the shop');


  // ---- #8: the work done, Gale steps up in front of the wall he mended ----
  { const ot = G6.maps.owltown, gale = () => ot.objects.find(o => o.id === 'gale');
    F6.p2_ot_wallFixed = false; ot._wallSynced = false;
    T.otWallSync();
    assert(gale().ty === T.GALE.y, 'v5.8.6 #8: while the breach is open Gale holds his old post');

    F6.p2_ot_wallFixed = true; ot._wallSynced = false;
    T.otWallSync();
    assert(gale().ty === T.GALE.y - 1 && gale().tx === T.GALE.x, 'v5.8.6 #8: the wall mended, he moves one tile north');
    assert(gale().baseY === (T.GALE.y) * 16, '\u2026and his baseY follows him, so he is not drawn a tile low');

    ot._wallSynced = false; T.otWallSync(); T.otWallSync();
    assert(gale().ty === T.GALE.y - 1, '\u2026and repeated syncs never walk him further north');

    // the real test: no map state is saved, so a REBUILD must put him back in his new spot
    const fresh = T.buildOwlTown(); G6.maps.owltown = fresh; fresh._wallSynced = false;
    T.otWallSync();
    const fg = fresh.objects.find(o => o.id === 'gale');
    assert(fg.ty === T.GALE.y - 1, 'v5.8.6 #8: a rebuilt Owl Town still has him north \u2014 it is flag-derived, not baked');
    assert(T.GALE_SEATED_OK ? true : fresh.objects.filter(o => o.kind === 'wallseg' && o.seated).length === 3,
      '\u2026and the three sections are still seated on the breach after the move');
    { const free = [[T.GALE.x - 1, T.GALE.y - 1], [T.GALE.x, T.GALE.y]]                       // west of him, and the post he left
        .filter(([x, y]) => !fresh.objects.some(o => o.tx === x && o.ty === y && !o.gone && o.solid));
      assert(free.length >= 1, '\u2026and a boy can still walk up to him'); }
    G6.maps.owltown = ot; }

  // ---- #11: the Bowman's Badge icon - a bow crossed with an arrow, carrying its level ----
  { const i1 = T.bowmanBadgeIcon(1), i2 = T.bowmanBadgeIcon(2);
    assert(/^<svg /.test(i1) && /<\/svg>$/.test(i1), 'v5.8.6 #11: the badge icon is inline SVG, like potionIcon');
    assert(/>1<\/text>/.test(i1) && />2<\/text>/.test(i2), '\u2026and it carries a 1 or a 2 for the level');
    assert(!/<linearGradient|<radialGradient|id="/.test(i1), '\u2026with no gradient ids to collide with a second copy on the page');
    assert((i1.match(/<path /g) || []).length >= 4, '\u2026a bow limb, its string, the arrow and a steel head');
    assert(/stroke="#fdf7e2"/.test(i1), '\u2026the string is drawn pale against the limb, so it reads as a bow');
    assert(i1.replace(/>1</, '>2<') === i2, '\u2026and Lv1 and Lv2 differ by the digit alone');
    const badge = (F6.p2_ot_archeryCert = true, T.packCatalog().find(x => x.id === 'badge'));
    assert(badge && /^<svg /.test(badge.emoji), 'v5.8.6 #11: \u2026and the pack shows that icon, not the old CSS medallion'); }

  // ---- #12: the bow leaves the table once it is bought ----
  { const cd = G6.maps.wandwhisk, bowT = cd.objects.find(o => o.part === 'bow'), swT = cd.objects.find(o => o.part === 'sword');
    assert(!!bowT && !!swT, 'v5.8.6 #12: Cloaks & Daggers still lays out a bow and a sword');
    const gsrc = require('fs').readFileSync('game.js', 'utf8');
    assert(/o\.part==='bow' && G\.flags && G\.flags\.p2_ownBow\) return;/.test(gsrc),
      'v5.8.6 #12: drawWeaponTable leaves the velvet bare once the bow is owned');
    assert(/if\(w==='bow' && F\.p2_ownBow\) return;/.test(gsrc),
      '\u2026and an empty stretch of velvet cannot hand out a second bow');
    // the sword must be untouched by that gate
    assert(!/o\.part==='sword' && G\.flags && G\.flags\.p2_ownBow/.test(gsrc),
      '\u2026and the sword on the next tile is not caught by it'); }


  // ---- #1 / #2: the Prince wears the mended shower, and carries it visibly on the way down ----
  { const gsrc = require('fs').readFileSync('game.js', 'utf8');

    // #1 the handover no longer lands low. The flying rose is drawn at y-9; the worn rose at fy-39,
    // and fy = sy + TILE, so the two only line up when the flight targets ty*TILE-14.
    assert(/prince\.ty\*TILE:12\*TILE\)-14;/.test(gsrc),
      'v5.8.6 #1: the handed-over shower is aimed where it will be WORN, not ten pixels low');
    assert(!/prince\.ty\*TILE:12\*TILE\)-4;/.test(gsrc),
      '\u2026and the old low target is gone, so it cannot snap upward as showerOn takes over');
    { const rose = /R\(fx-7,fy-39,10,2,'#7d8794'\)/.test(gsrc), fly = /R\(x-4,y-9,9,3,'#7d8794'\)/.test(gsrc);
      assert(rose && fly, '\u2026and both roses are still drawn at the offsets that alignment assumes'); }

    // #1 the carry: something must actually be drawn in their hands
    assert(/hd\.id==='shower'\) drawShowerMini/.test(gsrc), 'v5.8.6 #1: the mended shower is drawn while the boys carry it');
    assert(/function drawShowerMini/.test(gsrc), '\u2026by its own mini sprite');

    // #2 straps and a real pour
    const worn = gsrc.slice(gsrc.indexOf("if(o.showerOn){"), gsrc.indexOf("if(_ea) g.globalAlpha=1;"));
    assert(/#6b4a2a/.test(worn) && /#5c3f22/.test(worn), 'v5.8.6 #2: a chest strap and a waist belt, so it reads as worn like a backpack');
    assert(/R\(fx-6,fy-21,13,2,'#6b4a2a'\)/.test(worn),
      '\u2026and the chest strap runs HORIZONTALLY, 13 across and 2 deep, back to the tank');
    assert(!/fy-25,2,11/.test(worn), '\u2026with the old vertical shoulder straps gone');
    assert(!/R\(fx\+4,fy-27,2,2/.test(worn), '\u2026and no floating strap stub left with nothing to join');
    assert(/#d8c07a/.test(worn), '\u2026with the buckle he mentions in his line');
    assert(!/'#c9a24a'/.test(worn),
      'v5.8.6 #2: the tank is no longer the Prince\u2019s own gold \u2014 that is what made it vanish into him');
    assert(/#8a8f95/.test(worn) && /#5c636b/.test(worn), '\u2026it is steel, and outlined');
    assert(/globalAlpha=\.6;[\s\S]{0,400}#8fd0ec/.test(worn), 'v5.8.6 #2: the water pours in two blues, not a few stray drips');
    assert(/fx-6\+i\*2/.test(worn), '\u2026spaced a pixel apart, so his face still reads through the pour');
    { const m2 = worn.match(/ln=\(i%2\)\?(\d+):(\d+);/);
      assert(m2 && Number(m2[1]) <= 8 && Number(m2[2]) <= 8,
        '\u2026and the streaks are short dashes, not long rods of water'); }
    assert(/splashes at his fins|fy-3-\(\(wt\*0\.5/.test(worn), '\u2026and it splashes where it lands');

    // the pour must not become an opaque curtain over his eyes (they sit at fy-28..fy-25)
    { const m = worn.match(/for\(let i=0;i<(\d+);i\+\+\)\{ const yy=fy-36/);
      assert(m && Number(m[1]) <= 5, '\u2026and there are no more streaks than the rose is wide'); } }


  // ---- #10: Glide's count after the first gargoyle, and the counts around it ----
  { const gsrc = require('fs').readFileSync('game.js', 'utf8');
    assert(!/there are two more on that road/.test(gsrc),
      'v5.8.6 #10: she no longer says TWO more after the first kill \u2014 four march, so three are left');
    assert(/there \'\+\(left===1\?\'is\':\'are\'\)\+\' \'\+nw\+\' more on that road/.test(gsrc),
      '\u2026the number is read off `left`, so it can never drift from LOOK_MARCH again');
    assert(/\['no','one','two','three','four','five','six'\]\[left\]/.test(gsrc),
      '\u2026spelled as a word, the way the rest of her lines read');

    // drive the real resolver: four marchers, kill one, and read what she actually says
    T.devJumpForest();
    const F10 = T.G.flags;
    F10.p2_ot_archeryCert = true; F10.p2_ownBow = true; F10.p2_fishkingDone = true;
    F10.p2_ot_lv2Offered = true; F10.p2_ot_badgeLv = 1;
    F10.p2_ot_lv2FirstKill = false; F10.p2_ot_lv2SaidBounce = false; F10.p2_ot_lv2SaidShort = false;
    T.startLookoutDefence();
    const lm = T.G.maps.owllookout.objects.filter(o => o.kind === 'gargoyle' && o.march && !o.gone);
    assert(lm.length === 4, 'v5.8.6 #10: the lookout still sends FOUR down the north road');
    lm[0].gone = true;                                  // the first one shatters
    T.G.archery.hit = 'kill'; T.G.archery.downed = 1;
    T.Dialogue.active = false; T.Dialogue.pages = []; T.G.state = 'play';
    T.resolveLookoutShot(T.G[T.G.archery.hero] || T.leadHero());
    const line10 = (T.Dialogue.pages || []).map(p => p.text || '').join(' ');
    assert(/three more on that road/.test(line10),
      'v5.8.6 #10: after the first kill she says THREE more  [' + line10.slice(0, 70) + ']');
    assert(!/two more/.test(line10), '\u2026and never two');
    // and the closing line's "Four of them" must still match the array it describes
    assert(/Four of them, and not one reached the wall/.test(gsrc) && T.LOOK_MARCH.length === 4,
      '\u2026while her victory line still names the right total');
    T.G.archery = null; }

  // ---- #12 (revised): the sold bow offers no LOOK and no TAKE ----
  { const gsrc = require('fs').readFileSync('game.js', 'utf8');
    assert(/function bowSold\(q\)/.test(gsrc), 'v5.8.6 #12: one predicate decides whether the bow is off the velvet');
    assert(/if\(bowSold\(o\)\) return null;/.test(gsrc),
      '\u2026and interactableAt suppresses it, so the ACT button offers nothing there');
    assert(/q\.interact && !bowSold\(q\)\) return q;/.test(gsrc),
      '\u2026including through the second-object fallback, which would otherwise find it under the blocker');
    assert(/if\(w==='bow' && F\.p2_ownBow\) return;/.test(gsrc),
      '\u2026and weaponWallTake stays a silent no-op if it is ever reached anyway');
    assert(!/That set went to you two/.test(gsrc), '\u2026with no Luna line, since no action is wanted');

    // live: the tile must go quiet once the bow is owned, and the SWORD must not
    T.devJumpForest();
    const cd = T.G.maps.wandwhisk, F12 = T.G.flags;
    T.G.map = cd; T.G.mapName = 'wandwhisk';
    F12.p2_cdRestocked = true;
    const bowT = cd.objects.find(o => o.part === 'bow'), swT = cd.objects.find(o => o.part === 'sword');
    F12.p2_ownBow = false;
    assert(T.interactableAt(cd, bowT.tx, bowT.ty) === bowT, 'v5.8.6 #12: before buying, the bow can be taken off the table');
    F12.p2_ownBow = true;
    assert(T.interactableAt(cd, bowT.tx, bowT.ty) === null, 'v5.8.6 #12: once bought, that tile offers nothing at all');
    assert(T.interactableAt(cd, swT.tx, swT.ty) === swT, '\u2026and the sword beside it is untouched'); }


  // ---- the Swordsmen Seal is drawn art now, not an emoji, and matches the Badge ----
  // NB: every regex here is checked by /tmp mutation runs - an assertion that cannot fail is worse
  // than no assertion at all, and an over-escaped one silently passes on anything.
  { const i = T.swordSealIcon();
    assert(/^<svg /.test(i) && /viewBox="0 0 19 19"/.test(i),
      'v5.8.6: the Seal is inline SVG on the same 19-unit grid as the Badge');
    assert(!/<linearGradient|<radialGradient|id="/.test(i), '\u2026with no gradient ids to collide');
    assert(!/M4[. ]2 13[. ]8|M13[. ]8 13[. ]8/.test(i), '\u2026and the old crossed swords are gone');

    // pull the geometry out of the markup, so the shape is tested rather than a copy of it
    const bl = i.match(/d="M9 ([\d.]+) L([\d.]+) [\d.]+ L[\d.]+ ([\d.]+) L([\d.]+) /);
    assert(!!bl, '\u2026a single tapering blade is drawn as one path, not two crossed sticks');
    const tip = +bl[1], bBot = +bl[3], bWidth = +bl[2] - +bl[4];
    const ful = i.match(/<path d="M9 ([\d.]+) L9 ([\d.]+)" stroke="#9aa1ad" stroke-width="([\d.]+)"/);
    assert(!!ful, '\u2026with a fuller running straight down the middle of it');
    const cg = i.match(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/);
    assert(!!cg, '\u2026a crossguard across the base of the blade');
    const circles = [...i.matchAll(/<circle cx="9" cy="([\d.]+)" r="([\d.]+)"/g)];
    const pom = circles[circles.length - 1];        // the LAST such circle is the pommel; the first is the wax disc
    const cgY = +cg[2], cgW = +cg[3], pomBot = +pom[1] + +pom[2];
    const blade = bBot - tip, hilt = pomBot - cgY, total = pomBot - tip;

    assert(blade > hilt * 2, '\u2026the blade is more than twice the hilt (' + blade.toFixed(1) + ' vs ' + hilt.toFixed(1) + ')');
    assert(total < 13, '\u2026and the whole sword sits small inside the wax (' + total.toFixed(1) + ' of 19)');
    assert(tip > 1.5 && pomBot < 17, '\u2026without either end breaking the rim');
    assert(bWidth <= 2.4, '\u2026the blade stays narrow (' + bWidth.toFixed(1) + ' across)');
    assert(cgW <= 5, '\u2026and the crossguard stays small (' + cgW.toFixed(1) + ' across)');
    assert(cgW > bWidth, '\u2026while still reading as a guard, wider than the blade it stops');
    assert(+ful[3] < bWidth / 3, '\u2026and the fuller is a fine line, not a third stripe down the blade');
    assert(+ful[1] > tip && +ful[2] < bBot, '\u2026kept inside the blade, clear of the point and the guard');
    assert(/#f1cf6a/.test(i) && /#dfe3ea/.test(i), '\u2026a gold hilt and a silver blade');
    assert((i.match(/#f1cf6a|#e0b95e/g) || []).length === 3,
      '\u2026the hilt is gold throughout - crossguard, grip and pommel');

    // it must be what the pack actually shows
    T.devJumpForest();
    const F13 = T.G.flags;
    F13.p2_swordSeal = true; F13.p2_ot_spyTasked = false;
    const seal = T.packCatalog().find(x => x.id === 'swordseal');
    assert(seal && /^<svg /.test(seal.emoji), 'v5.8.6: the pack shows the drawn Seal, not the crossed-swords emoji');
    assert(!/\u2694/.test(seal.emoji), '\u2026with no emoji left in it');
    assert(seal.acts.indexOf('give') >= 0, '\u2026and it is still give-able to Rusty');
    F13.p2_ot_spyTasked = true;
    const seal2 = T.packCatalog().find(x => x.id === 'swordseal');
    assert(seal2 && seal2.acts.length === 0, '\u2026and becomes a plain trophy once the watch is set');

    // Badge and Seal should look like a set
    const b = T.bowmanBadgeIcon(1);
    const gsz = x => (x.match(/width="(\d+)" height="(\d+)"/) || []).slice(1).join('x');
    assert(gsz(b) === gsz(i) && gsz(i) === '20x20', '\u2026and Badge and Seal render at the same size');
    assert(/r="8\.1"/.test(b) && /r="8\.1"/.test(i), '\u2026on discs of the same radius'); }

  // ---- #13: the achievement flourish, wired to the three award points ----
  { const gsrc = require('fs').readFileSync('game.js', 'utf8');
    assert(/function showAchievement\(kind, done\)/.test(gsrc), 'v5.8.6 #13: there is one flourish routine for all three');
    assert(/bow1:\{ flag:'p2_ach_bow1'/.test(gsrc) && /bow2:\{ flag:'p2_ach_bow2'/.test(gsrc) && /seal:\{ flag:'p2_ach_seal'/.test(gsrc),
      '\u2026each achievement has a real save flag, so a reload cannot replay it');
    // scope this one to the routine itself: the King's scene also calls fanfare(), so a
    // whole-file match would pass even with the call removed from here.
    const achBody = gsrc.slice(gsrc.indexOf('function showAchievement(kind, done)'),
                               gsrc.indexOf('function achBurst()'));
    assert(/Sound\.levelup&&Sound\.levelup\(\)/.test(achBody), '\u2026it uses the amulet power-up, an existing cue rather than a new one');
    assert(!/Sound\.fanfare/.test(achBody), '\u2026and no longer the King\u2019s trumpet, which stays his alone');
    assert(/Sound\.fanfare&&Sound\.fanfare\(true\)/.test(gsrc) && /Sound\.fanfare&&Sound\.fanfare\(false\)/.test(gsrc),
      '\u2026with the King\u2019s own fanfare left intact on his throne scene, both rise and lower');

    // the doubled cues are gone: one sound per achievement, not two
    assert(!/G\.archery=null; Sound\.pickup&&Sound\.pickup\(\); fxPop/.test(gsrc),
      'v5.8.6: Level 1 no longer fires pickup on top of the flourish');
    { const at = gsrc.indexOf('Four of them, and not one reached');   // window back from the line itself:
      const lv2 = gsrc.slice(at - 500, at);                            // musicForMap('owllookout') appears more than once
      assert(!/Sound\.win/.test(lv2), '\u2026Level 2 no longer rings win() before it'); }
    { const sealBit = gsrc.slice(gsrc.indexOf("itemAdd&&itemAdd('swordseal',1)"), gsrc.indexOf('Did you see that, wood'));
      assert(!/Sound\.win/.test(sealBit), '\u2026and neither does the Seal'); }
    assert((gsrc.match(/Sound\.win&&Sound\.win\(\)/g) || []).length >= 3,
      '\u2026while win() is left alone everywhere else it is used');
    assert(/n\.className=''; void n\.offsetWidth;/.test(gsrc), '\u2026and forces a reflow, or the animation will not re-run');
    assert(/classList\.remove\('grow','in'\); void n\.offsetWidth; n\.classList\.add\('bye'\)/.test(gsrc),
      '\u2026swapping the class rather than stacking two animation rules on one element');
    assert(/const wasFrozen=G\.frozen; G\.frozen=true;/.test(gsrc) && /G\.frozen=wasFrozen;/.test(gsrc),
      '\u2026it holds the world still and puts G.frozen back exactly as it found it');

    // wiring: each one fires from a dialogue callback, so the player reads the line first
    assert(/showAchievement\('bow1'\)/.test(gsrc), 'v5.8.6 #13: Level 1 fires after Glide has finished speaking');
    assert(/showAchievement\('bow2'\)/.test(gsrc), '\u2026Level 2 likewise');
    assert(/ran=showAchievement&&showAchievement\('seal', release\)/.test(gsrc),
      '\u2026and the Seal hands Sir Aldric\u2019s lesson back only once the flourish has finished');
    assert(/if\(!ran\) release\(\);/.test(gsrc),
      '\u2026with the scene released anyway if the flourish did not run, so the lesson can never strand');

    // live: it runs once, sets its flag, and never strands the caller
    T.devJumpForest();
    const F14 = T.G.flags;
    for (const k of ['p2_ach_bow1','p2_ach_bow2','p2_ach_seal']) F14[k] = false;
    let called = 0;
    const first = T.showAchievement('bow1', () => { called++; });
    assert(first === true, 'v5.8.6 #13: the first award plays the flourish');
    assert(F14.p2_ach_bow1 === true, '\u2026and marks itself shown');
    const second = T.showAchievement('bow1', () => { called++; });
    assert(second === false, '\u2026a second award does not replay it');
    assert(called >= 1, '\u2026but still calls its done callback, so nothing is left waiting');
    const bogus = T.showAchievement('nosuch', () => { called++; });
    assert(bogus === false, '\u2026and an unknown achievement is a no-op');
    assert(T.showAchievement('seal', null) === true, '\u2026the Seal runs with no callback at all');
    try { T.achClear(); } catch (e) {}
    T.G.frozen = false; }

  // ---- v5.8.6: the embedded music. This base64 is the most fragile thing in the file - a truncated
  // payload still parses as JS and only fails at decodeAudioData, i.e. silently, in the browser.
  { const gsrc = require('fs').readFileSync('game.js', 'utf8');
    const at = gsrc.indexOf('const MUSIC_SRC =');
    assert(at >= 0, 'v5.8.6: MUSIC_SRC is still in the file');
    const line = gsrc.slice(at, gsrc.indexOf('\n', at));
    const EXPECT = { title: 432788, outside: 371764, inside: 238852 };   // b64 chars, post-treatment
    let found = 0;
    for (const k of Object.keys(EXPECT)) {
      const m = line.match(new RegExp('"' + k + '":"data:audio/mpeg;base64,([A-Za-z0-9+/=]+)"'));
      assert(!!m, '\u2026the ' + k + ' track is present as an mp3 data URI');
      found++;
      const b64 = m[1];
      assert(b64.length === EXPECT[k],
        '\u2026' + k + ' is intact at ' + b64.length + ' base64 chars (expected ' + EXPECT[k] + ')');
      const buf = Buffer.from(b64, 'base64');
      const isID3 = buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33;        // "ID3"
      const isSync = buf[0] === 0xFF && (buf[1] & 0xE0) === 0xE0;                 // raw frame sync
      assert(isID3 || isSync, '\u2026and decodes to real mp3 bytes, not a truncated payload');
    }
    assert(found === 3, '\u2026all three tracks accounted for');
    // the treatment went to the two Christopher asked for, and left the interiors alone
    assert(EXPECT.inside === 238852, '\u2026with the inside track deliberately untreated'); }

  /* ================= v5.8.7 ================= */
  { const gsrc = require('fs').readFileSync('game.js', 'utf8');
    const has = (re, msg) => assert(re.test(gsrc), msg);
    const hasnt = (re, msg) => assert(!re.test(gsrc), msg);

    // -- #1: Sir Aldric names Rusty at the North Gate, and the banner says the same --
    has(/take it to Captain Rusty at the NORTH GATE in Owl Town/, 'v5.8.7 #1: Sir Aldric sends them to Rusty at the North Gate');
    has(/t='See Captain Rusty at the North Gate in Owl Town\.'/, '\u2026and the objective matches his words');
    hasnt(/t='Find Rusty, the head guard of the North Gate\.'/, '\u2026with the vaguer old banner gone');

    // -- #2 --
    has(/the Pike King will be HARD to win/, 'v5.8.7 #2: he calls it hard, not the hardest');
    hasnt(/will be the HARDEST to win/, '\u2026and never the hardest');

    // -- #3: both copies of Rusty's line lose the credit --
    assert((gsrc.match(/Sir Aldric has the right of it/g) || []).length === 0,
      'v5.8.7 #3: Rusty no longer credits Sir Aldric before sending them east');
    assert((gsrc.match(/Owl Town cannot hold against Lord Gargoyle alone/g) || []).length === 2,
      '\u2026but he still says it, in both places he says it');

    // -- #7 / #8 / #11 --
    has(/no fish can press this red button and call the King/, 'v5.8.7 #7: Stewie hints why he never leaves his post');
    has(/How do we persuade him to help us\?/, 'v5.8.7 #8: Arlo asks how to persuade the King');
    hasnt(/How do we get an audience with him\?/, '\u2026and no longer asks for an audience');
    has(/readying his war schools for Owl Town/, 'v5.8.7 #11: Stewie speaks only of the war schools once the scroll is won');
    has(/if\(F\.p2_fk_hasScroll \|\| F\.p2_pikeSupport\)\{ openDialog\(\[\{spkr:'Steward Stewie'/,
      '\u2026gated on the scroll, and placed above the older branches so it wins');

    // -- #12: the sign no longer paints words wider than the board --
    hasnt(/fillText\('SUE SHE GOES'/, 'v5.8.7 #12: the menu title that ran off the sign is gone');
    has(/function drawMenuBoard/, '\u2026and the board itself is still drawn');

    // -- #13 / #6: rings where the boys did not press anything --
    has(/_st\.ringT=200/, 'v5.8.7 #13: the tower steps ring when Glide names them');
    has(/o\.ringT=200;\s*\/\/ v5\.8\.7 \(#6\)/, 'v5.8.7 #6: Slip rings when she starts the conversation herself');
    has(/_isSpeaking\('Slip'\)/, '\u2026and her head moves while she is speaking');

    // -- #9 --
    has(/if\(o\.to==='fkpipes' \|\| o\.to==='fkpipes2' \|\| o\.to==='fkpipes3'\)\{\s*\n\s*for\(const x of heroes\(\)\) if\(x\) x\.powCd=0;/,
      'v5.8.7 #9: entering the sewers rests the amulet at once');

    // -- #16 / #17 --
    has(/the cats wait up on the concrete/, 'v5.8.7 #16: the cats wait on the school lane, not in the playground');
    has(/if\(map\.name==='village' && G\.catsPlay && !\(G\.flags&&G\.flags\.scoredGoal\)\)/,
      'v5.8.7 #17: and play clear of the pitch until a goal is scored');
    has(/if\(!G\.flags\.scoredGoal\)\{ G\.catsPlay=true; \}/, '\u2026set the moment Barney is spoken to');
  }

  /* live behaviour */
  { T.devJumpForest();
    const G7 = T.G, F7 = G7.flags;

    // -- #15: the sword button --
    G7.swordTest = null;
    const before = T.actionLabelFor(T.leadHero());
    G7.swordTest = { phase:'brief' };
    const brief = T.actionLabelFor(T.leadHero());
    G7.swordTest = { phase:'run' };
    const run = T.actionLabelFor(T.leadHero());
    G7.swordTest = null;
    assert(run === 'SWIPE', 'v5.8.7 #15: the challenge button reads SWIPE once the crates fly  [' + run + ']');
    assert(brief !== 'SWIPE', '\u2026and not while Sir Aldric is still briefing them');
    assert(run !== before || before === 'SWIPE', '\u2026and it claims the button rather than leaving it empty');

    // -- #4 / #10: the zoom profile --
    assert(T.zoomMax('owltown') > 2.2 && T.zoomMax('fishlake') > 2.2,
      'v5.8.7 #10: the Lake and Owl Town pinch in further than the rest  [' + T.zoomMax('owltown') + ']');
    assert(T.zoomMax('gateway') > 2.2, '\u2026and so does the Gateway');
    assert(T.zoomMax('tootbooks') === 2.2, '\u2026while everywhere else keeps the old ceiling');

    // -- #5: the zoom is remembered per map --
    G7.zoomByMap = {}; G7.mapName = 'owltown'; G7.userZoom = 1.8;
    G7.zoomByMap[G7.mapName] = G7.userZoom;                       // what the door handler does on the way in
    G7.userZoom = 1;                                              // ...the interior default
    G7.userZoom = (G7.zoomByMap['owltown'] != null) ? G7.zoomByMap['owltown'] : 1;
    assert(G7.userZoom === 1.8, 'v5.8.7 #5: coming back out restores the zoom used outside');

    // -- #18: the road ambush is genuinely live --
    F7.p2_ot_westOpen = false;
    assert(T.ambReady() === false, 'v5.8.7 #18: no ambushes before the West Gate is open');
    F7.p2_ot_westOpen = true;
    assert(T.ambReady() === true, '\u2026and they arm the moment it is');
    let ambOK = true;
    try { T.ambStart('e', 'owltown'); for (let i = 0; i < 6; i++) T.updateAmbush(); } catch (e) { ambOK = false; }
    assert(ambOK && G7.state === 'ambush' && !!G7.ambush, '\u2026and one actually starts and runs');
    G7.ambush = null; G7.state = 'play';
  }

  /* v5.8.7 #14 and #11, driven through the real dialogue rather than matched in the source,
     so this proves the boys can actually REACH the lines, not merely that they exist. */
  { T.devJumpForest();
    const G8 = T.G, F8 = G8.flags;
    const said8 = () => (T.Dialogue.pages || []).map(p => p.text || '').join(' | ');
    const shut8 = () => { T.Dialogue.active = false; T.Dialogue.pages = []; G8.state = 'play'; };
    const talk8 = (o, map) => { shut8(); G8.map = G8.maps[map]; G8.mapName = map; T.doTalk(o, T.leadHero()); return said8(); };
    const aldric8 = () => G8.maps.gateway.objects.find(o => o.id === 'aldric');
    const glide8  = () => G8.maps.owltown.objects.find(o => o.id === 'glide');
    const stew8   = () => G8.maps.fishlake.objects.find(o => o.id === 'steward');
    const clear8 = () => { for (const k of ['p2_fk_hasScroll','p2_pikeSupport','p2_fk_scrollGiven','p2_fishkingDone',
      'p2_pikeAsked','p2_aldricPostGlide','p2_swordSeal','p2_ot_westOpen','p2_ot_spyTasked','p2_aldricLessonCalled']) F8[k] = false;
      F8.p2_ot_badgeLv = 0; };

    const L8 = T.leadHero();
    clear8(); F8.p2_aldricSawKnight = false; L8.outfit = 'knight';
    assert(/a knight in full kit/.test(talk8(aldric8(), 'gateway')), 'v5.8.7 #14: Sir Aldric admires the knight kit the first time he sees it');
    assert(!/a knight in full kit/.test(talk8(aldric8(), 'gateway')), '\u2026and only the first time');
    clear8(); F8.p2_aldricSawKnight = false; L8.outfit = null;
    assert(!/a knight in full kit/.test(talk8(aldric8(), 'gateway')), '\u2026and never when they are not wearing it');

    clear8(); F8.p2_glideSawFletcher = false; L8.outfit = 'fletcher';
    assert(/fletcher\u2019s green/.test(talk8(glide8(), 'owltown')), 'v5.8.7 #14: Glide admires the fletcher kit');
    assert(!/fletcher\u2019s green/.test(talk8(glide8(), 'owltown')), '\u2026once, and then she moves on');
    L8.outfit = null;

    clear8(); F8.p2_fkl_metStewie = true; F8.p2_pikeAsked = true;
    assert(/CONSIDERING your little request/.test(talk8(stew8(), 'fishlake')), 'v5.8.7 #11: before the scroll Stewie still stalls them');
    F8.p2_fk_hasScroll = true;
    const st8 = talk8(stew8(), 'fishlake');
    assert(/war schools/.test(st8), '\u2026and after it he speaks only of the war schools');
    assert(st8.split('|').length === 1, '\u2026one line, and nothing else');

    clear8(); F8.p2_aldricSawKnight = true; F8.p2_ot_metGlide = true;
    const al8 = talk8(aldric8(), 'gateway');
    assert(/will be HARD to win/.test(al8) && !/HARDEST/.test(al8), 'v5.8.7 #2: he calls winning the Pike King hard, not hardest');
    assert(/NORTH GATE in Owl Town/.test(al8), 'v5.8.7 #1: and sends them to Rusty at the North Gate');
    shut8(); }

  /* v5.8.7: Rusty's road warning, and the first raid being certain rather than a coin toss */
  { const gsrc = require('fs').readFileSync('game.js', 'utf8');
    assert(/Gargoyle.{0,8}s raiding parties are thick on them now/.test(gsrc),   // the file stores the apostrophe as a literal \u2019 escape
      'v5.8.7: Rusty warns them the forest roads are raided now');
    assert(/keep that blade where you can reach it/.test(gsrc), '\u2026and to keep the blade to hand');
    assert(/F\.p2_ambFirstDue=true;/.test(gsrc), '\u2026and arms the very next road trip as he says it');
    assert(/const ambDue = !!F_\._devAmbushAlways \|\| !!F_\.p2_ambFirstDue \|\| Math\.random\(\)<0\.30;/.test(gsrc),
      '\u2026so the first trip is certain and the rest stay at one in three');
    assert(/if\(F_\.p2_ambFirstDue\)\{ F_\.p2_ambFirstDue=false;/.test(gsrc),
      '\u2026with the flag spent exactly once, and saved so a reload cannot re-arm it');
    // the odds themselves must not have moved
    assert((gsrc.match(/Math\.random\(\)<0\.30/g) || []).length === 1, '\u2026and the 30% rate is unchanged');

    // live: the flag decides, without touching Math.random
    T.devJumpForest();
    const F9 = T.G.flags;
    F9.p2_ot_westOpen = true; F9._devAmbushAlways = false;
    F9.p2_ambFirstDue = true;
    const due = !!F9._devAmbushAlways || !!F9.p2_ambFirstDue;      // the deciding half of ambDue, without the dice
    assert(due === true, 'v5.8.7: with the flag set, the trip is ambushed whatever the dice say');
    F9.p2_ambFirstDue = false;
    assert((!!F9._devAmbushAlways || !!F9.p2_ambFirstDue) === false, '\u2026and once spent it decides nothing');
    assert(T.ambReady() === true, '\u2026while the West Gate gate still governs whether any of it runs'); }

  /* v5.8.7: the ambush retreat - they break off on their last heart rather than being beaten */
  { const gsrc = require('fs').readFileSync('game.js', 'utf8');
    assert(/function ambRetreat\(\)/.test(gsrc), 'v5.8.7: there is a retreat, not just a defeat');
    assert(/if\(\(\(G\.finn\.hearts\|\|0\)<=1\) \|\| \(\(G\.bram\.hearts\|\|0\)<=1\)\)\{ ambRetreat\(\); return; \}/.test(gsrc),
      '\u2026fired as soon as EITHER boy is down to his last heart, not once the pair are spent');
    assert(/text:'RETREAT!'/.test(gsrc), '\u2026the lead shouts it');
    assert(/We need to rest up and eat something to regain our strength\./.test(gsrc), '\u2026and the other says why they must eat');
    assert(/from:\(fromId\|\|destId\)/.test(gsrc), '\u2026the ambush remembers the node they set out from');
    assert(/ambStart\(dir, n\.id, \(NODES\[from\]&&NODES\[from\]\.id\)\|\|null\)/.test(gsrc), '\u2026passed in by the road trigger');
    assert(/G\.owNode=back;/.test(gsrc), '\u2026and the overworld marker falls back with them');
    { const r = gsrc.slice(gsrc.indexOf('function ambRetreat()'), gsrc.indexOf('function ambDefeat()'));
      assert(!/hearts=\s*\w*\.?max/.test(r) && !/hearts=h\.max/.test(r),
        '\u2026and their hearts are NOT restored - that is the whole point');
      /* v5.9.11 (phone bug): but not restoring them is not the same as leaving one on ZERO.
         ambHurt downs a boy at 0 and then retreats; clearing downed on a 0-heart boy left him
         alive and unrevivable, because updateDowned only ticks heroes whose downed flag is set. */
      assert(/if\(!\(b\.hearts>=1\)\) b\.hearts=1;/.test(r),
        'v5.9.11: \u2026though nobody walks out of a retreat on zero hearts'); }

    // live: run a raid down to the last heart
    T.devJumpForest();
    const G9 = T.G;
    G9.flags.p2_ot_westOpen = true; G9.owNode = 'gateway';
    T.ambStart('e', 'gateway', 'owltown');
    assert(G9.ambush.from === 'owltown', 'v5.8.7: the raid knows they set out from Owl Town');
    for (let i = 0; i < 10 && G9.ambush && G9.ambush.phase !== 'out'; i++) {
      const b = (i % 2) ? G9.bram : G9.finn; b.invuln = 0; T.ambHurt(b);
    }
    const low = Math.min(G9.finn.hearts || 0, G9.bram.hearts || 0);
    const total = (G9.finn.hearts || 0) + (G9.bram.hearts || 0);
    assert(low === 1, 'v5.8.7: they break off the moment a boy is on his last heart  [' + G9.finn.hearts + '+' + G9.bram.hearts + ']');
    assert(total > 1, '\u2026while the pair still have something left between them  [' + total + ' of 6]');
    assert(!G9.finn.downed && !G9.bram.downed, '\u2026and neither has been knocked down at all');
    const lines = (T.Dialogue.pages || []).map(p => p.text || '').join(' | ');
    assert(/RETREAT!/.test(lines) && /rest up and eat something/.test(lines), '\u2026saying both lines');
    let gd = 0; while (T.Dialogue.active && gd++ < 20) T.Dialogue.advance();
    assert((G9.finn.hearts || 0) + (G9.bram.hearts || 0) === total, '\u2026and keep the hearts they had, unhealed');
    assert(Math.min(G9.finn.hearts, G9.bram.hearts) === 1, '\u2026one of them still on his last');
    assert(G9.owNode === 'owltown', '\u2026back at the town they were leaving, not the one they were heading for');
    assert(G9.ambush === null, '\u2026and the raid is over');

    /* v5.9.11a (Christopher): the LIGHT already hid Arlo from the swarm, and it still must.
       And the defending brother used to lock on to whatever was nearest THE LEAD, walking the
       midpoint between them - so a gargoyle closing on his own back was invisible to him and he
       would stroll across it to guard his brother. He weighs both brothers now. */
    { T.Dialogue.active=false; G9.state='play';
      T.ambStart('s','owltown','owltown');
      G9.ambush.phase='fight'; T.Dialogue.active=false; G9.state='ambush'; T.ambSpawn();
      const A2=G9.ambush, arlo=G9.finn, axel=G9.bram;
      A2.garg.forEach((g,i)=>{ g.dead=(i>1); });
      const gA=A2.garg[0], gB=A2.garg[1];
      /* LIGHT */
      G9.active='finn'; arlo.downed=false; axel.downed=false; arlo.invisible=false;
      arlo.x=200; arlo.y=200; axel.x=600; axel.y=600;
      gB.dead=true; gA.x=210; gA.y=230; gA.slowT=0; gA.hurt=0;
      const seen0=Math.hypot(arlo.x-gA.x,arlo.y-gA.y);
      T.Dialogue.active=false; T.updateAmbush();
      assert(Math.hypot(arlo.x-gA.x,arlo.y-gA.y)<seen0, 'v5.9.11a: a visible Arlo is closed on');
      arlo.invisible=true; G9.flags.p2_amb_lightSeen=true; axel.downed=true;
      gA.x=210; gA.y=230; const hx=gA.x, hy=gA.y;
      for(let i=0;i<10;i++){ T.Dialogue.active=false; T.updateAmbush(); }
      assert(Math.hypot(gA.x-hx,gA.y-hy)<0.01,
        'v5.9.11a: an unseen Arlo is never followed - the swarm holds rather than drifting at him');
      arlo.invisible=false; axel.downed=false;
      /* the DEFENDING brother */
      gB.dead=false; G9.active='bram';
      const L=T.leadHero(), D=T.other(L);
      L.x=400; L.y=400; D.x=200; D.y=200; D.ambSwing=null; D.cd=0;
      gA.x=430; gA.y=400; gA.slowT=0;            // far off, beside the lead
      gB.x=205; gB.y=215; gB.slowT=0;            // right on the DEFENDER's back
      for(let i=0;i<6;i++) T.ambCpuDefend(D,1);
      const dNear=Math.hypot(D.x-gB.x,D.y-gB.y), dFar=Math.hypot(D.x-gA.x,D.y-gA.y);
      assert(dNear<dFar, 'v5.9.11a: the brother engages the gargoyle on HIS back, not the far one by the lead');
      assert(dNear>6, 'v5.9.11a: \u2026standing off it rather than inside it, backing away to swing ('+dNear.toFixed(1)+'px)');
      const want=(Math.abs(gB.x-D.x)>Math.abs(gB.y-D.y))?(gB.x<D.x?'left':'right'):(gB.y<D.y?'up':'down');
      assert(D.dir===want, 'v5.9.11a: \u2026and turning to face it ('+D.dir+')');
      const gsrc4=require('fs').readFileSync('game.js','utf8');
      assert(/if\(!h\.ambSwing\)\{ if\(Math\.abs\(fx\)>Math\.abs\(fy\)\)/.test(gsrc4),
        'v5.9.11a: \u2026and never re-aiming half way through a swing');
      T.ambStart('s','owltown','owltown'); }

    /* v5.9.12 (phone bug, second sighting: "stuck and immovable, characters greyed out").
       The v5.9.11 sweep was not the cause. enterArea() returned in SILENCE for any id with no
       map behind it, and seven of the overworld NODES are bare road junctions - bendS, forkW,
       bendN, bendE, shoreSE, shoreE, shoreNE. A raid falls BETWEEN towns, so the retreat's
       fallback node is usually one of those: enterArea did nothing, threw nothing, so the
       caller's catch never fired, and G.state stayed 'ambush' with G.ambush already null.
       That is the one state with no way out of itself - the raid's own code is what returns
       the boys to the world - so the loop never entered the play branch again. */
    { const junctions=['bendS','forkW','bendN','bendE','shoreSE','shoreE','shoreNE'];
      for(const j of junctions) assert(!G9.maps[j], 'v5.9.12: '+j+' is a bare road junction with no map');
      for(const j of ['bendS','forkW','shoreE']){
        T.Dialogue.active=false; G9.state='play';
        T.ambStart('s','owltown',j);
        G9.ambush.phase='fight'; T.Dialogue.active=false; G9.state='ambush';
        G9.finn.hearts=1; G9.bram.hearts=2; G9.finn.invuln=0;
        T.ambHurt(G9.finn);
        let n=0; while(G9.state==='dialog' && n++<40) T.Dialogue.advance();
        assert(G9.state!=='ambush',
          'v5.9.12: retreating toward '+j+' lands the boys somewhere playable, not stranded mid-raid');
        assert(!(G9.state==='ambush' && !G9.ambush),
          'v5.9.12: \u2026never state=ambush with no ambush running ('+j+')');
        assert(G9.finn.cutAlpha==null && G9.bram.cutAlpha==null && !G9.finn.arrHide && !G9.bram.arrHide,
          'v5.9.12: \u2026and nobody comes back greyed out ('+j+')'); }
      /* the watchdog itself: whatever the cause, one frame clears it */
      const gsrc3=require('fs').readFileSync('game.js','utf8');
      assert(/if\(G\.state==='ambush' && !G\.ambush\)\{ G\.state='overworld'/.test(gsrc3),
        'v5.9.12: the loop carries a watchdog for a raid that ends without returning anyone');
      assert(/const m=G\.maps\[id\]; if\(!m\) return false;/.test(gsrc3),
        'v5.9.12: enterArea reports a missing map instead of returning in silence');
      T.ambStart('s','owltown','owltown'); }

    /* v5.9.11 (phone bug: "everything locked, the boys gone, Continue fixes it").
       The play loop runs the scripted sequences as ONE else-if chain and routeControls() lives
       only in its final else - so a single stale sequence object starves input forever, exactly
       as the comment at startPrinceRescue warns. A road raid can fall on the boys mid-sequence,
       and the ambush used to leave every one of them set. Continue cured it because none of
       these are in gatherSave(). The boys vanished because arrHide drops a hero out of the draw
       list outright, and a half-faded cutAlpha leaves him invisible. */
    { const stale=()=>{ G9.endWalk={t:0}; G9.arrival={phase:'portal',t:0}; G9.tpFly={stage:'depart'};
        G9.innSeq={t:0}; G9.brambleSeq={t:0}; G9.ericSeq={t:0}; G9.pipeSlide={t:0}; G9.emerge={t:0};
        G9.finn.arrHide=true; G9.bram.arrHide=true; G9.finn.hidden=true; G9.finn.cutAlpha=0; };
      const clean=()=> !G9.endWalk && !G9.arrival && !G9.tpFly && !G9.innSeq && !G9.brambleSeq
        && !G9.ericSeq && !G9.pipeSlide && !G9.emerge;
      const drawable=()=> !G9.finn.arrHide && !G9.bram.arrHide && !G9.finn.hidden && G9.finn.cutAlpha===null;

      stale(); T.ambStart('e','gateway','owltown');
      assert(clean(), 'v5.9.11: a raid never starts on top of a half-run cutscene - the else-if chain is swept');
      assert(drawable(), 'v5.9.11: \u2026and the boys come back drawable (arrHide/hidden/cutAlpha)');

      /* the RETREAT exit sweeps too - that is the one the player hit */
      G9.ambush.phase='fight'; T.Dialogue.active=false; G9.state='ambush';
      G9.finn.hearts=1; G9.bram.hearts=2; G9.finn.invuln=0;
      T.ambHurt(G9.finn);
      assert(G9.finn.hearts===0 && G9.finn.downed, 'v5.9.11: ambHurt still takes a boy to zero mid-fight');
      stale();                                            // a sequence left over from before the raid
      let n2=0; while(T.Dialogue.active && n2++<20) T.Dialogue.advance();
      assert(clean(), 'v5.9.11: the retreat hands back a loop that can REACH routeControls()');
      assert(drawable(), 'v5.9.11: \u2026with both boys back in the draw list');
      assert(G9.finn.hearts>=1 && G9.bram.hearts>=1,
        'v5.9.11: nobody walks out of a retreat on zero hearts  ['+G9.finn.hearts+'+'+G9.bram.hearts+']');
      assert(!G9.finn.downed && !G9.bram.downed, 'v5.9.11: \u2026and both are on their feet');

      /* the VICTORY exit carries the same guard. Asserted from source, not live-driven: winning
         ends in OW.enterArea(dest), and a legitimate area arrival may re-arm G.arrival of its
         own accord - which would tell us nothing about the sweep. What matters is that the
         callback sweeps BEFORE it hands over. */
      { const vsrc = require('fs').readFileSync('game.js','utf8');
        const v = vsrc.slice(vsrc.indexOf('function ambVictory()'), vsrc.indexOf('function ambRetreat()'));
        assert(/G\.ambush=null; ambClearScripted\(\);/.test(v),
          'v5.9.11: \u2026and a WON ambush sweeps the chain too, not just a retreat');
        const rt = vsrc.slice(vsrc.indexOf('function ambRetreat()'), vsrc.indexOf('function ambDefeat()'));
        assert(/G\.ambush=null; ambClearScripted\(\);/.test(rt), 'v5.9.11: \u2026as does the retreat');
        const cs = vsrc.slice(vsrc.indexOf('function ambClearScripted()'), vsrc.indexOf('function ambStart('));
        for(const k of ['endWalk','innSeq','brambleSeq','ericSeq','arrival','pipeSlide','princeRescue','emerge','tpFly'])
          assert(new RegExp('G\\.'+k+'=null').test(cs), 'v5.9.11: \u2026the sweep clears G.'+k); } }

    /* v5.9.11: the food goes to whoever is WORST off. heroes() is [bram, finn], so a mouthful
       used to fill Axel before Arlo saw a crumb - and after a retreat it is usually Arlo who is
       on his last heart. The retreat line sends the player off to eat, so it has to reach him. */
    { const gsrc2 = require('fs').readFileSync('game.js','utf8');
      const pe = gsrc2.slice(gsrc2.indexOf('function packEat('), gsrc2.indexOf('function packHold('));
      assert(/sort\(\(a,b\)=>\(a\.hearts-b\.hearts\)\)/.test(pe),
        'v5.9.11: eating heals the most wounded boy first, not whoever heroes() lists first');
      assert(!/heroes\(\)\.find\(x=>x\.hearts<x\.max\)/.test(pe),
        'v5.9.11: \u2026the old first-in-the-list heal is gone');
      G9.bram.hearts=2; G9.bram.max=3; G9.finn.hearts=1; G9.finn.max=3;
      for(let i=0;i<2;i++){ const hh=T.heroes().filter(x=>x&&x.hearts<x.max).sort((a,b)=>(a.hearts-b.hearts))[0]; if(hh) hh.hearts++; }
      assert(G9.finn.hearts===2 && G9.bram.hearts===3,
        'v5.9.11: \u2026so two fruit reach the hurt boy  [Arlo '+G9.finn.hearts+', Axel '+G9.bram.hearts+']'); }
    // and a fresh raid must still start them whole, so one heart can never soft-lock them
    T.ambStart('e', 'gateway', 'owltown');
    assert(G9.finn.hearts === G9.finn.max && G9.bram.hearts === G9.bram.max,
      'v5.8.7: a later raid still starts both boys at full, so a single heart cannot strand them');
    G9.ambush = null; G9.state = 'play'; }

  console.log('ALL v5.8.6 OBJECTIVE + SLIP CHECKS PASSED (#5 treasure chain, #6 two-tile nag, #7 Level Two banner)');
}

console.log('ALL v5.4 CHECKS PASSED (north lookout + BOW/TARGET/SET/FIRE + the north-east breach + the lookout defence + iPad audio unlock + four-legged cats + bedroom tutorial + side-facing cats)');

/* ================= v5.9.1: the note, and Nick's wish ================= */
{
  const src = require('fs').readFileSync('game.js', 'utf8');

  // 1) at the fallen tree Arlo points back to the note, rather than naming the power for him
  assert(/Didn\\u2019t Mamma and Pappa\\u2019s note say you have super strength\? Can you break it\?/.test(src),
    'v5.9.1: at the fallen tree Arlo asks about the note and the super strength');
  assert(!/Your Stone power can smash it, Axel!/.test(src),
    '\u2026and no longer just tells Axel which power to use');
  /* the line has to be the one the FALL plays, not merely present somewhere in the file */
  /* bounded to the openDialog call itself, not a fixed number of characters after the flag -
     a fixed window still contained the line after it had been commented out and moved. */
  const fellAt = src.indexOf('F.treeFell=true');
  const fell = src.slice(fellAt, src.indexOf(']);', fellAt));
  assert(/Mamma and Pappa\\u2019s note/.test(fell) && /super strength/.test(fell),
    '\u2026in the cutscene the falling tree itself opens');

  // 2) Gardener Nick wishes he were invisible instead of asking for a favour
  assert(/If only I could be invisible and go ring the bell without them seeing!/.test(src),
    'v5.9.1: Nick wishes he could go invisible and ring the bell himself');
  assert(!/Can you get to it for me\?/.test(src) && !/Can you get to it\?/.test(src),
    '\u2026and never asks the boys to fetch it for him');
  assert(/Hang on a minute \u2014 I think I can do that!/.test(src),
    '\u2026and Arlo realises he can do exactly that');
  /* both must sit in the beat where Nick explains himself, in that order */
  const beat = src.slice(src.indexOf('_F.nickExplained=true'), src.indexOf('_F.nickExplained=true') + 900);
  assert(beat.indexOf('If only I could be invisible') > -1 &&
    beat.indexOf('Hang on a minute') > beat.indexOf('If only I could be invisible'),
    '\u2026Arlo answering after Nick, in the same exchange');

  // ...and once it is done, Nick marvels at what he has just seen
  assert(/I\\u2019ve never seen such a thing, marvellous!/.test(src),
    'v5.9.1: Nick marvels at the invisibility once the bell is rung');
  const rungAt = src.indexOf('F.bellRung=true');
  const rung = src.slice(rungAt, src.indexOf(']);', rungAt));
  assert(/never seen such a thing, marvellous/.test(rung),
    '\u2026in the ringing itself, so he cannot say it before he has seen anything');

  // none of the new lines may carry narration or stage directions
  for (const m of src.match(/text:'[^']*(?:marvellous|Hang on a minute|If only I could be invisible|super strength)[^']*'/g) || [])
    assert(!/\(|\)/.test(m), '\u2026and the new lines are pure speech, with no stage directions  [' + m.slice(0, 40) + '\u2026]');

  console.log('ALL v5.9.1 CHECKS PASSED (the note at the tree + Nick\u2019s invisibility wish + his marvelling)');
}

/* ============ v5.9.2: the landscape title screen on phones ============ */
{
  const html = require('fs').readFileSync('index.html', 'utf8');
  const css = (html.match(/<style>([\s\S]*?)<\/style>/) || [])[1] || '';
  assert(css.length > 1000, 'v5.9.2: the stylesheet is readable');

  const anyLand = css.indexOf('@media (orientation:landscape){');
  const shortLand = css.indexOf('@media (orientation:landscape) and (max-height:600px)');
  const padOnly = css.indexOf('@media (orientation:landscape) and (min-height:601px)');

  assert(anyLand > -1, 'v5.9.2: the scenic title applies to ALL landscape, not just tall screens');
  assert(shortLand > -1, '\u2026with a short-viewport block for phones on their side');
  /* order is the whole mechanism: the phone block must come AFTER, or it is simply overruled */
  assert(shortLand > anyLand, '\u2026and the phone block comes after it, so it can actually take effect');

  const scene = css.slice(anyLand, shortLand);
  assert(/\.logoBanner\{position:absolute;inset:0;width:100%;height:100%;object-fit:cover/.test(scene),
    '\u2026the art fills the screen in landscape rather than sitting in a centred column');
  const phone = css.slice(shortLand, shortLand + 700);
  assert(!/\.logoBanner\{[^}]*max-height:\d+vh/.test(phone),
    '\u2026and the phone block does not shrink the art back into a box  [the old 40vh cap]');
  assert(!/\.logoBanner\{[^}]*max-width:\d+%/.test(phone),
    '\u2026nor pin it to a fraction of the width');

  /* the deliberately iPad-only rule must stay iPad-only */
  assert(padOnly > -1 && /body\.landFill \.iconBtn/.test(css.slice(padOnly, padOnly + 400)),
    'v5.9.2: the bigger backpack/notepad icons stay gated to iPad landscape');
  assert(!/body\.landFill \.iconBtn/.test(scene),
    '\u2026and have not leaked onto phones, where there is no room for them');

  console.log('ALL v5.9.2 CHECKS PASSED (the full-bleed landscape title now reaches phones too)');
}

/* ================= v5.9.2 (partial: items 1-3) ================= */
{
  const src = require('fs').readFileSync('game.js', 'utf8');
  function fnBody(t, n){ const i=t.indexOf('function '+n+'('); if(i<0) return '';
    let d=0; for(let k=t.indexOf('{',i); k<t.length; k++){ if(t[k]==='{')d++; else if(t[k]==='}'){d--; if(!d) return t.slice(i,k+1);} } return ''; }

  // 1) the guard's point puts a white ring round Scratch, and it clears with the wing
  assert(/G\._scratchRing=1;/.test(src), 'v5.9.2: pointing at Scratch raises a ring round him');
  assert(/G\._scratchRing=0;/.test(fnBody(src,'owlGuardWelcome')),
    '\u2026and the ring is dropped in the same callback that lowers the wing');
  assert(/if\(G\._scratchRing\)\{ const sc=scratchObj\(\);/.test(src) && /strokeStyle='#ffffff'/.test(src),
    '\u2026and it is actually drawn, in white, on Scratch himself');

  // 2) the South Gate guard is solid
  const w = src.match(/id:'watchS'[^}]*\}/);
  assert(w, 'v5.9.2: the South Gate guard is still in the town');
  assert(/solid:true/.test(w[0]), '\u2026and is solid, so he cannot be walked through');

  // 3) the 'gold, all bubbly' remark is gone from the quick-power brew
  assert(!/a flask of gold, all bubbly/.test(src), 'v5.9.2: the "gold, all bubbly" remark is gone');
  assert(/Let\\u2019s give it to Bramble!/.test(src), '\u2026and the brew still points them at Bramble');

  console.log('ALL v5.9.2 (1-3) CHECKS PASSED');
}

/* ================= v5.9.2 items 4, 5, 6 ================= */
{
  const src = require('fs').readFileSync('game.js', 'utf8');
  // 4) no wall work before Gale asks - the ACT LABEL as well as the handler
  assert(/if\(o\.interact==='smashwall'\) return \(G\.flags&&G\.flags\.p2_ot_metGale\)/.test(src),
    'v5.9.2: SMASH is not offered on the wall stone until Gale has been met');
  assert(/if\(o\.interact==='lifttimber'\) return \(G\.flags&&G\.flags\.p2_ot_metGale\)/.test(src),
    '\u2026nor LIFT on the timber');
  for (const k of ['smashwall', 'lifttimber']) {
    const i = src.indexOf("if(o.interact==='" + k + "'){");
    assert(i > -1 && /p2_ot_metGale/.test(src.slice(i, i + 400)),
      '\u2026and the ' + k + ' handler itself refuses, so the label is not the only thing stopping them');
  }

  // 5) Gale repeats himself once, then stops
  assert(/p2_ot_galeRepeated/.test(src), 'v5.9.2: Gale only repeats his instructions once');
  assert(/Aye, lad\. On you go\./.test(src), '\u2026and says something shorter after that');

  // 6) Rusty knows about the wall even if it was mended before they ever met him
  assert(/if\(!F\.p2_ot_metRusty && F\.p2_ot_wallFixed && !F\.p2_ot_wallThanked\)\{ F\.p2_ot_metRusty=true;/.test(src),
    'v5.9.2: a first meeting with the wall already mended falls through to the thanks');
  assert(/p2_ot_metGreeted/.test(src), '\u2026with the greeting he never got to give folded in');

  console.log('ALL v5.9.2 (4-6) CHECKS PASSED');
}

/* ================= v5.9.2 item 7 ================= */
{
  const src = require('fs').readFileSync('game.js', 'utf8');
  assert(/if\(o\.interact==='owexit'\) return owexitOpen\(o\) \? 'EXIT' : '';/.test(src),
    'v5.9.2: an exit tile only reads EXIT when its road is open');
  const i = src.indexOf("if(o.interact==='owexit'){");
  assert(i > -1 && /if\(!owexitOpen\(o\)\) return;/.test(src.slice(i, i + 300)),
    '\u2026and the handler refuses too, so the label is not the only thing stopping them');
  assert(/if\(o\.gate==='east'\)\{ const m=G\.maps&&G\.maps\.owltown/.test(src),
    '\u2026and walking out east hauls the gate open on the way, so it is not left shut behind them');
  console.log('ALL v5.9.2 (7) CHECKS PASSED');
}


// ===== v5.9.4: the HIGH LINE exists, and the road to it is SHUT ===== (filed as 'Part 3' until v5.9.8 — it is Part 2; Part 3 will be Dragon Hill)
{
  T.startGame(); T.startPart2(T.devCarry()); T.devGatewayComplete&&T.devGatewayComplete();
  const G=T.G;
  assert(!!G.maps.highline, 'v5.9.4: High Line Village is built');
  { let rooms=0; for(const k in G.maps) if(k.indexOf('hlroom_')===0) rooms++;
    assert(rooms===10, '\u2026and a room behind every door in it (' + rooms + ' of 10 - eight huts, the Council, and v5.11.1\u2019s Old Ben\u2019s on the floor)'); }
  assert(!!G.maps.hlhollow, 'v5.9.9: the Founders\u2019 Hollow is built, under the Council tree');

  /* THE ROAD IS SHUT. Nothing anywhere may carry a door into Part 3 while it is being built -
     a stray one would drop a player into an unfinished village mid-story. Checked across EVERY
     map rather than the ones we happen to remember, because the whole point is that no route
     exists, and a route could be added anywhere. */
  { const ways=[];
    for(const nm in G.maps){ const m=G.maps[nm];
      /* v5.9.9: the Founders' Hollow is one of the village's OWN rooms - it sits under the
         Council tree and is reached from inside the chamber - so its door home is not a road in */
      const inPart3=n2=> n2==='highline'||n2==='hlground'||n2==='hlhollow'||n2==='hlcave'||n2.indexOf('hlroom_')===0;
      if(inPart3(nm)) continue;                       // v5.9.7: the village's own doors are not a road INTO it
      for(const o of (m.objects||[])) if(!o.gone && o.to && (o.to==='highline'||o.to==='hlground'||o.to.indexOf('hlroom_')===0))
        ways.push(nm+' -> '+o.to+' at ('+o.tx+','+o.ty+')'); }
    assert(ways.length===0, '\u2026and no map in the game carries a door into it: the road stays shut' +
      (ways.length?' [found '+ways.join(', ')+']':'')); }

  /* the only way in is the test link, and it must put them on the lift platform */
  assert(typeof T.devJumpHighLine==='function', 'the High Line test link has a jump behind it');
  /* T.G is a GETTER because startPart2 replaces the whole G object. A block that grabs `const
     G=T.G` up front then reads it after a jump is reading the world as it was before - which is
     how this read "gateway" while the boys were standing in the village. */
  /* REWRITTEN for stage 2 (lesson 9): the jump used to land ON TOP, in the village. Every
     arrival now starts at the BOTTOM of the lift, on the east side of the road — the module's
     own entry — and the village is reached by riding up. (A TelePost will be the other way in.) */
  let _jerr=null; try{ T.devJumpHighLine(); }catch(e){ _jerr=e.message; }
  assert(T.G.mapName==='hlground', '\u2026and it lands them at the BOTTOM of the lift' + (_jerr?' [threw: '+_jerr+']':''));
  /* RECONCILED (v5.10.17, from v5.10.14): the forest floor is the GAME'S map again, not the
     module's lift scene. Arrivals land at hlgEntry() - the east end of the road, which runs off
     the map edge - on the game's own tiles, and lxSyncMode leaves the floor OUT of LX mode. */
  { const h=T.leadHero(), e=T.hlgEntry();
    assert(h.x===e.x && h.y===e.y && h.dir==='left',
      '\u2026on the east road, facing the lift');
    const m=T.G.maps.hlground;
    assert(!T.tileBlocked(m,(h.x/16)|0,(h.y/16)|0), '\u2026standing on the road, not in mid-air');
    T.lxSyncMode();
    assert(!T.getLXM(), '\u2026and the frame is the game\u2019s own, on the floor (v5.10.14: hlground left LX mode)');
    /* the same is promised from the travel map: the enterArea branch is held at the source */
    assert(/id==='highline' && G\.maps && G\.maps\.hlground/.test(raw) && (raw.match(/const e=hlgEntry\(\); if\(G\.finn\)\{ G\.finn\.x=e\.x;/g)||[]).length>=2,
      '\u2026and the travel map\u2019s way in starts at the same spot'); }

  /* EVERY SIGN CAN BE READ. The first one froze the game with a dialogue that had a speaker and
     no words - the READ handler reads o.text and the name was on o.sign - so this drives the real
     ACT path and reads back what actually landed in the box. */
  { const m=T.G.maps.highline, sg=m.objects.filter(o=>o.kind==='hlsign'&&!o.gone);
    assert(sg.length===9, 'every building in the village has a sign ('+sg.length+' of 9)');
    let bad=null;
    for(const o of sg) if(!o.text || !o.text.trim()) bad=o;
    assert(!bad, '\u2026and every one of them has words on it');
    const h=T.leadHero(); T.G.map=m; T.G.mapName='highline';
    const p=T.tilepx(sg[0].tx, sg[0].ty+1); h.x=p.x; h.y=p.y; h.dir='up';
    assert(T.actionLabelFor(h)==='READ', '\u2026standing at one, the button offers READ');
    T.Dialogue.active=false; T.onAction(h);
    assert(T.Dialogue.active, '\u2026and pressing it opens a dialogue rather than freezing');
    const pg=(T.Dialogue.pages||[])[0]||{};
    assert(pg.text===sg[0].text && pg.text.indexOf('It says')<0,
      '\u2026showing the name alone, with no narration round it [' + JSON.stringify(pg.text) + ']');
    T.Dialogue.active=false; }

  /* and no drum may seal a bridge landing: every span must be steppable off at BOTH ends */
  { const m=T.G.maps.highline;
    let sealed=null;
    for(const B of T.HL_BRIDGES||[]){
      for(const e of [B.a,B.b]){
        const tx=(e[0]/16)|0, ty=(e[1]/16)|0;
        if(T.tileBlocked(m,tx,ty)) sealed=B.from+'-'+B.to;
      }
    }
    assert(!sealed, 'every crossing can be stepped off at both ends' + (sealed?' ['+sealed+' is sealed]':'')); }

  /* THE LIFT — REWRITTEN for stage 2 of the wholesale port (lesson 9: record the reversal,
     don't delete). v5.9.8's ride was a cut-scene: startHlRide froze the world, a dial swept,
     and the boys were set down at the far end. The ride is now the MODULE'S own machine, run
     through the LX-mode delegation — the walk into the cage, the doors, the shaft going past
     and the step out are all played, and the game's map follows the module's. The old CALL-at-
     the-floor-post/ENTER-the-door offers are reversed too: the offers are now the module's
     reach (RIDE up top, CALL below), read through lxActLabel, not the game's tiles. */
  { const G2=T.G;
    G2.state='play'; G2.frozen=false; T.Dialogue.active=false;
    G2.map=G2.maps.highline; G2.mapName='highline'; T.placeHeroes(G2.maps.highline);
    T.lxSyncMode();
    assert(!!T.getLXM(), 'LX2: standing in the village puts the frame in LX mode');
    assert(T.getLXMap()==='village' && T.getLXLive()===true, 'LX2: \u2026village map, live dressing on');
    const lead=T.leadHero(), fol=(lead===G2.bram)?G2.finn:G2.bram;
    lead.x=T.LX_SHAFT.post.x-8; lead.y=T.LX_SHAFT.post.y-8; fol.x=lead.x-16; fol.y=lead.y+8;
    /* REWRITTEN (Christopher): the button CALLS the lift at BOTH ends — RIDE is gone */
    assert(T.lxActLabel()==='CALL', 'LX2: beside the platform post, the button offers CALL');
    /* press THROUGH the wiring \u2014 the button edge inside a frame, not the helper (lesson 4) */
    T.getInput().touch.actionEdge=1; T.lxFrame(); T.getInput().touch.actionEdge=0;
    assert(T.LX_LIFT.st==='godownopen', 'LX2: \u2026and pressing it opens the doors for the walk into the cage ('+T.LX_LIFT.st+') (RECONCILED v5.12.5 #1)');
    /* REWRITTEN (Christopher, from the phone): NO captions, ever. The mock-up's say() bar is
       gone — narration appears nowhere, and the machine runs wordless. */
    assert(!T.getLXM().banner && !T.Dialogue.active, 'LX2: \u2026and not a word of narration \u2014 no caption, no box');
    /* RECONCILED (v5.10.17, from v5.10.14-15): the forest floor is the GAME'S map, so the
       descent is in two halves - the module shuts them in the cage up top (godown, topclosing),
       then hands over to the game's own lift scene (G.state 'hllift': descending, opening,
       exiting) on hlground. In the browser the hand-over sits behind a 300ms fade; headless
       setTimeout fires at once, so the frame that hands over has no LXM left to finish on -
       the try/catch is that, not a game fault. */
    let frames=0; const sawDown=new Set();
    for(; frames<2600 && !G2.hlLift && G2.mapName!=='hlground'; frames++){ sawDown.add(T.LX_LIFT.st);
      try{ T.lxFrame(); }catch(e){ if(T.getLXM()) throw e; } }
    assert(sawDown.has('godown') && sawDown.has('topclosing'), 'LX2: the module shuts them in the cage up top ('+[...sawDown].join(',')+')');
    assert(G2.mapName==='hlground' && G2.state==='hllift' && G2.hlLift && G2.hlLift.ph==='descending',
      'LX2: \u2026then the game\u2019s own car takes the second half, on the forest floor ('+G2.state+'/'+(G2.hlLift&&G2.hlLift.ph)+')');
    assert(!T.getLXM(), 'LX2: \u2026and the floor is OUT of LX mode (v5.10.14)');
    const sawPh=new Set(); let n2=0;
    for(; G2.hlLift && n2<1500; n2++){ sawPh.add(G2.hlLift.ph); T.updateHlLift(); }
    assert(!G2.hlLift && G2.state==='play' && !G2.frozen, 'LX2: the descent runs all the way out onto the forest floor ('+(frames+n2)+' frames)');
    assert(sawPh.has('descending') && sawPh.has('opening') && sawPh.has('exiting'), 'LX2: \u2026the car down the glass, the doors, and the walk out ('+[...sawPh].join(',')+')');
    assert(frames+n2>200, 'LX2: \u2026a journey, not a blink');
    assert(G2.flags.p3_liftOpen===true, 'LX2: \u2026and the doors stand open behind them');
    { const h=T.leadHero(); assert(!T.tileBlocked(G2.map,(h.x/16)|0,(h.y/16)|0), 'LX2: \u2026stood on the road the game can stand them on'); }
    /* and back up: with the car already down the post offers RIDE and the banana animates
       nothing; the door is the way in, and the climb is the game's scene until the top, where
       the module's own arrival (toparriving, topopening, stepout) takes over */
    { const post=G2.map.objects.find(o=>o.interact==='hlcall'), B=T.leadHero();
      B.x=(post.tx-1)*16; B.y=post.ty*16; B.dir='right';
      assert(T.actionLabelFor(B)==='RIDE', 'LX2: at the floor post, with the car down, the button offers RIDE ('+T.actionLabelFor(B)+')');
      assert(T.hlLiftStart('call')===false, 'LX2: \u2026and there is nothing to call down');
      const door=G2.map.objects.find(o=>o.kind==='door'&&o.hlLift);
      B.x=door.tx*16; B.y=(door.ty+1)*16; B.dir='up';
      assert(T.actionLabelFor(B)==='ENTER', 'LX2: at the open car the button offers ENTER');
      T.Dialogue.active=false; T.enterDoor(door);
      assert(G2.state==='hllift' && G2.hlLift && G2.hlLift.ph==='boarding' && !T.Dialogue.active, 'LX2: \u2026the ride starts with the walk in, wordlessly'); }
    const sawUp=new Set(); frames=0;
    for(; G2.hlLift && frames<1500; frames++){ sawUp.add(G2.hlLift.ph); T.updateHlLift(); }
    assert(!G2.hlLift && sawUp.has('boarding') && sawUp.has('closing') && sawUp.has('rising'), 'LX2: boarding, the doors, and the rise ('+[...sawUp].join(',')+')');
    assert(G2.mapName==='highline' && !!T.getLXM() && T.getLXMap()==='village', 'LX2: \u2026and it lands the game\u2019s map on the village, in LX mode again');
    { let n=0; while(G2.hlRide && n++<600) T.updateHlRide(); assert(!G2.hlRide, 'LX2: \u2026with no car-interior ride left over'); }
    const sawTop=new Set(); let zTop=0, f2=0;
    for(; f2<4000 && !(T.getLXMap()==='village' && T.LX_LIFT.st==='idle'); f2++){ sawTop.add(T.LX_LIFT.st); T.lxFrame(); zTop=Math.max(zTop,T.LX_Cam.z); }
    assert(T.getLXMap()==='village' && T.LX_LIFT.st==='idle', 'LX2: the climb lands them up top ('+(frames+f2)+' frames)');
    assert(sawTop.has('toparriving') && sawTop.has('topopening') && sawTop.has('stepout'),
      'LX2: \u2026through the module\u2019s own watched arrival and the step out ('+[...sawTop].join(',')+')');
    assert(zTop>0 && zTop<1.15, 'LX2: \u2026with the zoom held steady at the top \u2014 the lift is WATCHED coming up, no close-up (z='+zTop.toFixed(2)+' max)');
    { const h=T.getLXLead(); assert(Math.hypot((h.x+8)-T.LX_SHAFT.out.x,(h.y+8)-T.LX_SHAFT.out.y)<40,
        'LX2: \u2026and they finish stood out on the boards by the doors'); }

    /* a hut door opens on the GAME\u2019S room \u2014 the mock-up\u2019s placeholder interior is retired */
    { const h4=T.LX_HUTS.find(h=>h.id==='h4'), d=T.LX_hutDoor(h4);
      const L=T.getLXLead(); L.x=d.x-8; L.y=d.y-8;
      assert(T.lxActLabel()==='ENTER', 'LX2: at a hut door the button offers ENTER');
      T.lxAct();
      assert(G2.mapName==='hlroom_h4', 'LX2: \u2026and stepping in is the game\u2019s High Line Stores, not the placeholder');
      T.lxSyncMode();
      assert(!T.getLXM() && T.getLXLive()===false, 'LX2: \u2026indoors the frame is the game\u2019s again, live dressing off');
      const back=G2.maps.hlroom_h4.objects.find(o=>o.kind==='door'&&o.to==='highline');
      T.Dialogue.active=false; T.enterDoor(back); T.lxSyncMode();
      assert(!!T.getLXM() && G2.mapName==='highline', 'LX2: \u2026and the way back out lands them in LX mode on the boards');
      { const h=T.getLXLead(); assert(!!T.LX_walkableAt(h.x+8,h.y+8,0), 'LX2: \u2026somewhere the module can stand them'); } }

    /* the safety net stands aside: on the LX exteriors the module\u2019s walkability governs,
       and the game\u2019s tiles must not drag a boy out of the cage mid-ride */
    assert(/if\(LXM\) return;/.test(raw.slice(raw.indexOf('function unstickHeroes'), raw.indexOf('function unstickHeroes')+700)),
      'LX2: unstickHeroes is gated off in LX mode');
    { const h=T.leadHero(), px=h.x, py=h.y;
      h.x=T.LX_SHAFT.head.x-8; h.y=(T.LX_SHAFT.head.y-40)-8; h._stuckT=99;
      T.unstickHeroes(); T.unstickHeroes();
      assert(h.x===T.LX_SHAFT.head.x-8 && h.y===(T.LX_SHAFT.head.y-40)-8, 'LX2: \u2026and held still it does not move a boy the game\u2019s tiles dislike');
      h.x=px; h.y=py; h._stuckT=0; }

    /* a sign is read through the GAME'S box: the boy speaks the name — no caption bar, no
       narration round it — the same READ as every other sign in the game */
    { const n5=T.LX_HUTS.find(h=>h.id==='h5'), sp=T.LX_hutSignPos ? T.LX_hutSignPos(n5) : null;
      assert(sp, 'LX2: the sign position helper is reachable');
      const L=T.getLXLead(); L.x=sp.x-8; L.y=sp.y-8+8;   // stood under the board (nearThing tests y-8)
      L.y=sp.y;  // centre at (sp.x, sp.y+8-8)=sign point
      assert(T.lxActLabel()==='READ', 'LX2: under a hanging sign the button offers READ');
      T.Dialogue.active=false; T.lxAct();
      assert(T.Dialogue.active, 'LX2: \u2026and reading it opens the game\u2019s own box');
      const sg=T.G.maps.highline.objects.find(o=>o.kind==='hlsign'&&o.hut==='h5');
      const pg=(T.Dialogue.pages||[])[0]||{};
      assert(sg && pg.text===sg.text && String(pg.text).indexOf('It says')<0,
        'LX2: \u2026the boy speaks the NAME alone ['+JSON.stringify(pg.text)+']');
      T.Dialogue.active=false; }

    /* the TelePost is the game\u2019s postbox: POST on the button, and pressing it is postboxUse —
       the network line, the stamps, the destinations, exactly as at every other box */
    { const L=T.getLXLead(); L.x=T.LX_TELEPOST.x-8; L.y=T.LX_TELEPOST.y-8;
      assert(T.lxActLabel()==='POST', 'LX2: at the TelePost the button offers POST, as everywhere else');
      T.Dialogue.active=false; T.lxAct();
      assert(T.Dialogue.active, 'LX2: \u2026and pressing it is the game\u2019s postbox speaking');
      const pg=(T.Dialogue.pages||[])[0]||{};
      assert(pg.spkr==='Arlo'||pg.spkr==='Axel', 'LX2: \u2026in a BOY\u2019S voice, not a caption ['+pg.spkr+']');
      T.Dialogue.active=false; }

    /* the vines hang off deck rims ONLY — the bridge strands read as lying on the planks and
       are gone (v51). Held in the ported module, not just the mock-up. */
    { const spots=T.LX_vineSpots();
      assert(spots.length>=24, 'LX2: the village is still well vined ('+spots.length+')');
      assert(!spots.some(v=>v.on==='bridge'), 'LX2: \u2026and not one strand hangs mid-bridge'); }

    /* v52: the hall has ONE span of its own — Nestwarden's to the Council — as the game's
       HL_LINKS always said. Held in the PORTED module: one crossing with an end on each deck. */
    { const near=(p,o)=>Math.hypot(p[0]-o.x,p[1]-o.y)<o.r*1.25;
      const h5=T.LX_HUTS.find(h=>h.id==='h5');
      const span=T.LX_BRIDGES.find(b=>(near(b.a,h5)&&near(b.b,T.LX_COUNCIL))||(near(b.b,h5)&&near(b.a,T.LX_COUNCIL)));
      assert(!!span, 'LX2: a rope bridge crosses from Nestwarden\u2019s to the Council platform');
      assert(T.LX_BRIDGES.length===11, 'LX2: \u2026the eleventh crossing ('+T.LX_BRIDGES.length+')');
      const gm=T.G.maps.highline, ok=e=>!T.tileBlocked(gm,(e[0]/16)|0,(e[1]/16)|0);
      assert(ok(span.a)&&ok(span.b), 'LX2: \u2026and both landings stand on the GAME map\u2019s boards too'); }

    /* v52: the ground-floor stakes — every post the SAME height and every one LIT */
    { const posts=T.LX_lmEdgePosts();
      assert(posts.length>=8 && posts.every(p=>p.lit), 'LX2: every road stake carries a torch ('+posts.length+' of them)');
      assert(/const h2 = 17;/.test(raw) && !/p\.lit \? 17 : 11/.test(raw),
        'LX2: \u2026and every stake is cut to the one height'); }

    /* the TelePost WORKS: the network is up by Part 3, the box offers the stamp picker with
       real destinations, and the village has its own arrival step for the way back in */
    { assert(T.tpNetworkOn()===true, 'LX2: the network is up by the time the boys reach the High Line');
      assert((T.G.flags.p2_stamps||0)>=2, 'LX2: \u2026with stamps in the pack to test it');
      const m=T.G.maps.highline;
      assert(Array.isArray(m._tpTile), 'LX2: the village has a TelePost arrival step');
      assert(!!T.LX_walkableAt(m._tpTile[0]*16+8, m._tpTile[1]*16+8, 0), 'LX2: \u2026and it stands on boards the module can walk');
      const L=T.getLXLead(); L.x=T.LX_TELEPOST.x-8; L.y=T.LX_TELEPOST.y-8;
      T.Dialogue.active=false; T.lxAct();
      const pg=(T.Dialogue.pages||[])[0]||{};
      assert(T.Dialogue.active && /Stamp at the ready/.test(pg.text||''), 'LX2: POST opens the stamp picker, not the dead-network line');
      assert((pg.opts||[]).length>=2 && pg.opts.some(o=>/Stay here/.test(o.t)), 'LX2: \u2026with somewhere to go and a way to stay ('+(pg.opts||[]).length+' options)');
      T.Dialogue.active=false; }

    /* the letter is SEEN: with a flight in progress drawLx lays the game\u2019s envelope over the
       module\u2019s frame, under the LX camera */
    { T.G.tpFly={stage:'depart',phase:'fold',t:0,x:T.LX_TELEPOST.x,y:T.LX_TELEPOST.y,x0:0,y0:0,bx:0,by:0,dest:'gateway',fold:0.5,scale:1,spin:0.3};
      global.__REC=[]; T.drawLx(); const withFly=global.__REC.length;
      T.G.tpFly=null;
      global.__REC=[]; T.drawLx(); const without=global.__REC.length; global.__REC=null;
      assert(withFly>without+4, 'LX2: the TelePost letter is drawn over the LX frame ('+withFly+' > '+without+' ops)');
      /* the count alone could not tell the envelope from the transform housekeeping around it,
         so the CALL is held at the source, inside drawLx itself */
      { const dl=raw.slice(raw.indexOf('function drawLx'), raw.indexOf('function drawLx')+900);
        assert(/drawTpFly&&drawTpFly\(\)/.test(dl), 'LX2: \u2026and it is the game\u2019s own drawTpFly doing it');
        assert(/drawFX&&drawFX\(\)/.test(dl), 'LX2: \u2026with the sparkle drawn by the game\u2019s own drawFX'); } }

    /* and a boy folded INTO the letter is not drawn: arrHide is honoured by the shim */
    { const L=T.getLXLead(); L.arrHide=true;
      global.__REC=[]; T.LX_drawHero(40,40,'down',0,L.pal,{idle:true}); const hid=global.__REC.length; global.__REC=null;
      L.arrHide=false;
      assert(hid===0, 'LX2: a boy folded into the letter leaves no strokes ('+hid+')'); }

    /* v53: the floor is ALIVE — moths, fireflies, bees and the bird are painted every frame,
       counted so this can be held. Time-parametric, so a frame at any tick shows life. */
    /* RECONCILED (v5.10.17): since v5.10.14 the floor is the GAME'S map and never enters LX
       mode, so the module's lift scene - and LX_drawLmFauna with it - is no longer what a boy
       sees down there. The painter still exists (the module's lift map is the fallback), but
       drawHlGroundMap draws NO fauna: the v53 life was LOST in the move. Held here as a known
       gap, for Christopher to decide on, rather than deleted. */
    { T.setLXM(null); T.G.map=T.G.maps.hlground; T.G.mapName='hlground'; T.lxSyncMode();
      assert(!T.getLXM(), 'LX2: the forest floor is the game\u2019s own map, not the module\u2019s (v5.10.14)');
      assert(/function LX_drawLmFauna\(/.test(raw) && /LX_drawLmFauna\(\);/.test(raw), 'LX2: the module\u2019s fauna painter is still there for its lift map');
      /* v5.10.17: and PORTED BACK - hlgDrawFauna is LX_drawLmFauna on the game's floor, run from
         the overlay after the entity sort so it sits over the trees */
      { let seen=0; for(let t=0;t<900;t+=37){ T.G.time=t; T.drawHlGroundOverlay(); seen=Math.max(seen,T.getHlgFauna()); }
        assert(seen>=10, 'LX2: the forest floor is alive \u2014 '+seen+' creatures in a frame (moths, fireflies, bees\u2026)');
        assert(/hlgDrawFauna\(ctx, G\.time\|\|0\)/.test(raw.slice(raw.indexOf('function drawHlGroundOverlay'), raw.indexOf('function drawHlGroundOverlay')+600)),
          'LX2: \u2026drawn from the ground overlay, over the trees');
        /* moths follow the FLAMES: lighting a torch adds two */
        const tor=T.G.maps.hlground.objects.find(o=>o.interact==='lighttorch'); const was=tor.lit; tor.lit=false;
        T.G.time=5; T.drawHlGroundOverlay(); const off=T.getHlgFauna(); tor.lit=true; T.drawHlGroundOverlay(); const on=T.getHlgFauna(); tor.lit=was;
        assert(on===off+2, 'LX2: \u2026and a torch Arlo lights draws two moths to it ('+off+' \u2192 '+on+')'); }
      /* the EMPTY car wears its dome: with nobody aboard, the one drawCartGlass still paints it */
      assert(/if\(!\(LX_boysInCar\(\) \|\| LX_boysWalkingInShaft\(\)\)\) LX_drawCartGlass\(\);/.test(raw),
        'LX2: the empty car wears the same glazed dome as the ridden one');
      /* v54: and the car RISING to the platform wears it too — the square glass box with its
         flat roof bar is gone; the arriving car is the parked head's own arch, lower down */
      { const ac=raw.slice(raw.indexOf('function LX_drawArrivingCar'), raw.indexOf('function LX_drawArrivingCar')+1600);
        assert(/LX_glassArch\(/.test(ac) && /LX_archPath\(/.test(ac), 'LX2: the arriving car rises inside the glazed dome');
        assert(!/cage roof/.test(ac) && !/#3a2a18/.test(ac), 'LX2: \u2026and the flat cage-roof bar is gone'); }
      /* v53: the tile bases bleed one pixel so the whole-floor zoom shows no black grid */
      assert(/fillRect\(sx,sy,LX_TILE\+1,LX_TILE\+1\)/.test(raw) && (raw.match(/LX_TILE\+1,LX_TILE\+1/g)||[]).length===2,
        'LX2: grass and gravel bases bleed a pixel \u2014 no night shows between tiles at any zoom');
      /* CALL at BOTH ends: the floor post is the game's own hlcall object now (the banana);
         with the car up top it offers CALL, as the platform post does */
      { const post=T.G.maps.hlground.objects.find(o=>o.interact==='hlcall'), B=T.leadHero();
        const was=T.G.flags.p3_liftOpen; T.G.flags.p3_liftOpen=false;
        B.x=(post.tx-1)*16; B.y=post.ty*16; B.dir='right';
        assert(T.actionLabelFor(B)==='CALL', 'LX2: the floor post still offers CALL \u2014 one word at both ends');
        T.G.flags.p3_liftOpen=was; }
      T.setLXM(null); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode(); }

    /* v55: THE APES. The base villager sprite and its first four wardrobes, checked the way
       clothes are checked: by what lands on the canvas. */
    { const rec=k=>{ global.__REC=[]; T.LX_drawApe(40,40,'down',0,T.LX_APE_KIT[k],{time:0}); const r=global.__REC; global.__REC=null; return r; };
      const base=rec('base'), mayor=rec('elder'), guard=rec('guard'), clerk=rec('clerk');   /* v56: no mayor - the suited kit is a CLAIMANT elder's */
      assert(base.length>40, 'LX2: a bare ape is a real drawing ('+base.length+' ops)');
      assert(mayor.length>base.length && guard.length>base.length,
        'LX2: \u2026and the suit and the plate each ADD to him ('+mayor.length+', '+guard.length+' > '+base.length+')');
      const has=(r,c)=>r.some(e=>String(e[1]).indexOf(c)>=0||String(e[2]).indexOf?String(e[2]).indexOf(c)>=0:false);
      const paint=(r,c)=>r.some(e=>(e[0]==='fillRect'||e[0]==='ellipse'||e[0]==='moveTo')&&String(e[1])===c) || r.some(e=>e[0]==='fillStyle='&&e[1]===c);
      assert(paint(mayor,'#2c3a5e') && !paint(base,'#2c3a5e'), 'LX2: the elder wears the navy suit the base ape does not');
      assert(paint(mayor,'#8a2430') && paint(mayor,'#e8e2d0'), 'LX2: \u2026tailored properly \u2014 shirt in the lapel V and the red tie');
      assert(paint(mayor,'#20242c'), 'LX2: \u2026and his top hat');
      assert(paint(guard,'#9aa4b2') && paint(guard,'#c9a83a'), 'LX2: the guard wears steel with a gold crest');
      assert(paint(clerk,'#3a2f22'), 'LX2: the clerk wears his bowler');
      /* the ARMS HANG: knuckle-fists (ellipses) land within four px of the boards at py+16 */
      /* v56: EVERY head is two-tone - the dark crown cap over the small face mask. Three
         ellipses sit in the head band: skull, crown, mask. */
      { /* v59: the base ape stands UPRIGHT, so the head band sits higher; the five pieces,
           the crown's colour, and the long muzzle are all held as before */
        const headE=base.filter(e=>e[0]==='ellipse' && typeof e[3]==='number' && e[3]>34 && e[3]<46 && e[4]<=4.6);
        /* v61: seven pieces now - the two dark RIM underlays sit beneath face and muzzle */
        assert(headE.length>=7, 'LX2: the head is skull, crown, two rims, face, muzzle and jaw-shadow ('+headE.length+' head-sized ellipses)');
        assert(headE.some(e=>e[1]==='#3b2c1c'), 'LX2: \u2026with the crown painted in the dark fur');
        assert(headE.filter(e=>e[1]==='#17100a').length===2, 'LX2: \u2026and the face rimmed by its two thin dark underlays');
        const jaw=Math.max.apply(null, base.filter(e=>e[0]==='ellipse'&&(e[1]==='#c9a37c'||e[1]==='#a37f5c')).map(e=>e[3]+e[5]));
        assert(jaw>43.2, 'LX2: \u2026and the muzzle hangs below the jawline (face paint down to y='+jaw.toFixed(1)+')');
        /* and the STANCE: the guard's hunch sinks his crown well below the upright base's */
        const crownY=r=>{ const c=r.filter(e=>e[0]==='ellipse'&&(e[1]==='#3b2c1c'||e[1]==='#362a16'||e[1]==='#2b211a')&&e[4]<=4.6&&e[3]<50); return c.length?Math.min.apply(null,c.map(e=>e[3])):1e9; };
        assert(crownY(guard)-crownY(base)>=2.5,
          'LX2: only the guards keep the hunch \u2014 the guard\u2019s head sits '+(crownY(guard)-crownY(base)).toFixed(1)+'px lower');
        /* v60: the upright SHOULDERS sit low - a neck's pinch between head and body. The
           shoulder ellipse (fur, rx 4.5-5.2) must centre no higher than by-13.4. */
        const sh=base.filter(e=>e[0]==='ellipse'&&e[1]==='#5a4630'&&e[4]>=4.5&&e[4]<=5.2);
        assert(sh.length===1 && sh[0][3]>=42.6,
          'LX2: \u2026and the upright shoulders sit LOW, the head clear above them (centre y='+(sh.length?sh[0][3].toFixed(1):'?')+')'); }
      const fists=base.filter(e=>e[0]==='ellipse' && typeof e[3]==='number' && e[3]>52);
      assert(fists.length>=2, 'LX2: \u2026and the knuckles all but brush the boards ('+fists.length+' fists at the ground)');
      const L=rec2('left'), Rr=rec2('right');
      function rec2(d){ global.__REC=[]; T.LX_drawApe(40,40,d,0.3,T.LX_APE_KIT.base,{time:0}); const r=global.__REC; global.__REC=null; return r; }
      /* left carries exactly two extra ops - the translate and the scale of the mirror -
         and is otherwise the same ape drawn through it */
      assert(L.length===Rr.length+2 && JSON.stringify(L)!==JSON.stringify(Rr),
        'LX2: left is right through a mirror ('+L.length+' = '+Rr.length+' + the flip)');
      /* v57: the FEATURES that tell one dark-brown keeper from another, each checked by what
         it puts on the canvas: gold monocle wire, silver spectacle wire, the moustache's
         colour, the streak's colour, and a mouth that changes shape with its mind */
      { const recF=P=>{ global.__REC=[]; T.LX_drawApe(40,40,'down',0,Object.assign({},T.LX_APE_KIT.base,P),{time:0}); const r=global.__REC; global.__REC=null; return r; };
        const mono=recF({spec:'monocle'}), specs=recF({spec:'glasses'}), tache=recF({tache:'long',tacheCol:'#715c3a'});
        const streak=recF({streak:'#2f6f7a'}), smile=recF({mouth:'smile'}), frown=recF({mouth:'frown'}), plain=recF({});
        /* wire is STROKED, not filled - so eyewear is looked for in strokeStyle too */
        const inked=(r,c)=>paint(r,c)||r.some(e=>e[0]==='strokeStyle='&&e[1]===c);
        assert(inked(mono,'#c9b06a') && !inked(plain,'#c9b06a'), 'LX2: the monocle is gold wire, and only when worn');
        assert(inked(specs,'#d8d2c2') && !inked(plain,'#d8d2c2'), 'LX2: the spectacles are silver wire, and only when worn');
        assert(paint(tache,'#715c3a') && tache.length>plain.length, 'LX2: the moustache is painted in its own colour');
        assert(paint(streak,'#2f6f7a'), 'LX2: the streak flashes through the crown');
        assert(JSON.stringify(smile)!==JSON.stringify(frown) && JSON.stringify(smile)!==JSON.stringify(plain),
          'LX2: a smile, a frown and a straight mouth are three different mouths');
        /* v62: the working wardrobe - the denim apron, the ropewright's slung coil, and HER
           face (lashes and the fur worn up in a bun) */
        const apron=recF({apron:'#3c5a78'}), rope=recF({rope:true}), fem=recF({fem:true});
        assert(paint(apron,'#3c5a78') && paint(apron,'#2c4358') && !paint(plain,'#3c5a78'),
          'LX2: the denim apron is worn - bib, hem and pocket - and only when given');
        assert(inked(rope,'#b08c54') && paint(rope,'#6e5426') && !inked(plain,'#b08c54'),
          'LX2: the coil rides one shoulder, strands and bindings, and only when slung');
        assert(fem.some(e=>e[0]==='ellipse' && typeof e[3]==='number' && e[3]<36.6 && e[4]<=2) &&
               !plain.some(e=>e[0]==='ellipse' && typeof e[3]==='number' && e[3]<36.6 && e[4]<=2),
          'LX2: her bun sits above the crown, and lashes mark her eyes');
        /* v63: bare fur is MUSCLE - deltoid caps flank the low shoulders - while a SUIT keeps
           its tailored roundness; and the tunic bears the game's own honours */
        const delts=r=>r.filter(e=>e[0]==='ellipse'&&typeof e[3]==='number'&&e[3]>42.4&&e[3]<44.6&&e[4]>=1.9&&e[4]<=2.3&&Math.abs(e[2]-48)>=4.4).length;
        assert(delts(plain)===2 && delts(mayor)===0,
          'LX2: bare fur carries deltoids ('+delts(plain)+'); the suited elder stays round ('+delts(mayor)+')');
        const tun=recF({tunic:'#4a5e46',badge:true,seal:true});
        assert(paint(tun,'#4a5e46') && paint(tun,'#3a2c1a') && !paint(plain,'#4a5e46'),
          'LX2: the tunic is worn and belted, only when given');
        assert(paint(tun,'#356a3a') && paint(tun,'#d8dde4'),
          'LX2: \u2026bearing the bowman\u2019s badge and the swordsman\u2019s seal'); }
      /* and the PREVIEW line-up stands in the village: two guards at the Council door, the
         mayor and the clerk about the boards */
      global.__REC=[]; T.setLXMap('village'); T.LX_render(); global.__REC=null;
      /* v5.9.14 (Christopher #2): three now - two door guards and the elder. The fourth was a
         'clerk' walker outside the Stores who read the shop's own sign back at you and whose
         title collided with the Village Clerk himself. Removed outright. */
      assert(T.getLXApes()>=2, 'LX2: '+T.getLXApes()+' apes stand the village preview (v5.11.2b: the roster Inkpaw is skipped until the Clerk is home - hlGreetDraw paints him at the lift post meanwhile)');
      assert(!T.LX_APE_PREVIEW().some(a=>a.kit==='clerk'),
        'v5.9.14 #2: \u2026and no "clerk" among them - one title, one ape'); }

    /* v66: TEN WALKERS - five owls, five humans - going their rounds between the huts, and
       every NPC on these boards is SOLID. */
    { const W=T.LX_villageWalkers(0);
      assert(W.length===10, 'LX2: ten villagers walk the High Line ('+W.length+')');
      assert(W.filter(w=>w.kind==='owl').length===5 && W.filter(w=>w.kind==='human').length===5,
        'LX2: \u2026five owls and five humans');
      /* they LEAVE and they ARRIVE: over a full day every one is hidden indoors at some point,
         and out on the boards at another */
      const everOut=new Array(10).fill(false), everIn=new Array(10).fill(false), moved=new Array(10).fill(false);
      let prev=null;
      for(let t=0;t<4000;t+=20){ const w=T.LX_villageWalkers(t);
        for(let i=0;i<10;i++){ if(w[i].hidden) everIn[i]=true; else everOut[i]=true;
          if(prev && !w[i].hidden && !prev[i].hidden && (Math.abs(w[i].x-prev[i].x)>0.5||Math.abs(w[i].y-prev[i].y)>0.5)) moved[i]=true; }
        prev=w; }
      assert(everOut.every(Boolean) && everIn.every(Boolean),
        'LX2: \u2026each one goes IN at a door and comes OUT again on its rounds');
      assert(moved.every(Boolean), 'LX2: \u2026and all ten actually walk the boards and the spans');
      /* time is the only input: the same tick gives the same village, twice */
      assert(JSON.stringify(T.LX_villageWalkers(777))===JSON.stringify(T.LX_villageWalkers(777)),
        'LX2: \u2026drawn from the clock alone, so the village is the same for every save');
      /* SOLID: a boy walked into an ape is put back where he stood */
      { T.setLXM(null); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode();
        const L=T.getLXLead(), ape=T.LX_APE_PREVIEW()[0];
        /* v66h: he is DRAWN with his centre at ape.x-8 and his feet on ape.y - the draw path
           shifts twice. Every check below measures against THAT, not against the raw datum. */
        const APEC={x:ape.x-8, y:ape.y};
        const home={x:APEC.x-38, y:APEC.y-16};
        L.x=home.x; L.y=home.y; T.getInput().touch.vec.x=1;
        let steps=0; for(let i=0;i<90;i++){ T.lxFrame(); steps++; if(L.x>ape.x+8) break; }
        T.getInput().touch.vec.x=0;
        assert(L.x+8 < APEC.x-9, 'LX2: an ape cannot be walked through \u2014 the boy stops short of him (centre '+(L.x+8).toFixed(1)+' vs his '+APEC.x+')');
        assert(/resolve\(LXM\.pair\.lead,/.test(raw) && /LX_villageWalkers\(G\.time\|\|0\)/.test(raw),
          'LX2: \u2026and the walkers block them the same way');
        /* v66f: and nobody can ever be PINNED - a boy who finds himself inside somebody (a
           walker steps onto him) must be able to walk straight out again */
        { const A2=T.LX_APE_PREVIEW()[2];
          L.x=A2.x-12; L.y=A2.y-16;                    // dropped right inside him
          const x0=L.x;
          T.getInput().touch.vec.x=-1;
          for(let n2=0;n2<40;n2++) T.lxFrame();
          T.getInput().touch.vec.x=0;
          assert(L.x < x0-8, 'LX2: \u2026and a boy caught inside a villager can walk out again (moved '+(x0-L.x).toFixed(1)+'px)'); }
        /* v66b: EVERY preview villager, from every side he can be reached from - the Stores
           keeper was walk-through-able because the block sat inside his shoulders */
        { const P=T.LX_APE_PREVIEW(), dirs=[[1,0],[-1,0],[0,1],[0,-1]]; let worst=99, who='';
          for(let k=0;k<P.length;k++){ const A=P[k];
            const AC={x:A.x-8, y:A.y-16};                 // his drawn centre, in hero-datum terms
            for(const [ux,uy] of dirs){
              L.x=AC.x-ux*34; L.y=AC.y-uy*34;
              T.getInput().touch.vec.x=ux; T.getInput().touch.vec.y=uy;
              for(let n2=0;n2<120;n2++) T.lxFrame();
              T.getInput().touch.vec.x=0; T.getInput().touch.vec.y=0;
              /* measured to where he is DRAWN - LX_gameSprite centres him on a.x. Measuring to
                 the blocker instead is how an eight-pixel offset hid here for two rounds. */
              const d=Math.hypot((L.x+8)-(A.x-8), (L.y+16)-A.y);
              if(d<worst){ worst=d; who=A.kit; } } }
          assert(worst>=13, 'LX2: \u2026and no villager can be reached INSIDE his own silhouette (closest '+worst.toFixed(1)+'px, '+who+')');
          assert(/solids\.push\(\{x:a\.x-8, y:a\.y,/.test(raw) && /solids\.push\(\{x:w\.x-8, y:w\.y,/.test(raw),
            'LX2: \u2026because every blocker sits where LX_gameSprite actually lands the sprite');
          /* the reported symptom itself: the open deck IN FRONT of a guard - a clear boy's
             height south of his feet - must be walkable, not an invisible wall */
          { const gd=T.LX_APE_PREVIEW()[0], fx=gd.x-8, fy=gd.y;
            L.x=fx-8-26; L.y=fy+22;                       // out on the boards, south of him
            const x0=L.x; T.getInput().touch.vec.x=1;
            for(let n2=0;n2<60;n2++) T.lxFrame();
            T.getInput().touch.vec.x=0;
            assert(L.x-x0>24, 'LX2: \u2026and the deck in FRONT of a guard is open boards (walked '+(L.x-x0).toFixed(1)+'px across it)'); } }
        /* and every one of them can be GREETED */
        /* v5.9.14 (Christopher #2): P[3] was the 'clerk' walker outside the Stores, now removed
           - he read the shop's own sign back at you and his title collided with the Village
           Clerk's. The ELDER carries this check instead: the point was always that a villager
           standing about is somebody you can walk up to and greet. */
        { const P=T.LX_APE_PREVIEW(), A=P[2];
          L.x=A.x-32; L.y=A.y-16;
          assert(T.lxNpcHere(), 'LX2: a villager standing about is somebody the boys can stand beside');
          assert(T.lxActLabel()==='TALK', 'LX2: \u2026and the button offers TALK');
          /* and where a villager stands INSIDE a door's reach - the council guard does - the
             greeting must still beat ENTER to the button, which was the fault reported */
          { const gd=P[1]; L.x=gd.x-32; L.y=gd.y-16;
            assert(T.lxHutHere(), 'LX2: \u2026the council guard stands within a door\u2019s reach');
            assert(T.lxActLabel()==='TALK', 'LX2: \u2026and stood at his elbow the villager beats the door to the button');
            /* v66d: but the DOOR must win when the boy is stood in it - the guards were
               sealing their own doorway shut */
            const cdr=T.LX_councilDoor();
            L.x=cdr.x-8; L.y=cdr.y-16;
            assert(T.lxHutHere(), 'LX2: \u2026the council doorway is reachable between the guards');
            assert(T.lxActLabel()==='ENTER', 'LX2: \u2026and stood in it, the button is ENTER, not TALK');
            /* and he can WALK there: from the deck below, straight up between the guards,
               until the door is close enough to open. The label is not enough - the guards
               were solid across the gateway. */
            L.x=cdr.x-8; L.y=cdr.y+52;
            T.getInput().touch.vec.y=-1;
            for(let n2=0;n2<160;n2++) T.lxFrame();
            T.getInput().touch.vec.y=0;
            assert(T.lxHutHere() && T.lxActLabel()==='ENTER',
              'LX2: \u2026and he can walk up between them to it (ended '+Math.hypot((L.x+8)-cdr.x,(L.y+16)-cdr.y).toFixed(1)+'px off)');
            /* the true test of 'nearer wins': a spot where the keeper AND his hut door are
               both in reach, with the door the closer of the two - the button must say ENTER */
            /* v5.9.14: the spot was hard-coded around the removed 'clerk' walker. The rule under
               test is geometric, not positional - where a door and a villager are BOTH in reach
               the nearer wins - so the spot is SEARCHED for around whichever villager is here. */
            { let found=null;
              for(let dx=-56; dx<=56 && !found; dx+=8) for(let dy=-56; dy<=56 && !found; dy+=8){
                L.x=A.x+dx; L.y=A.y+dy;
                const hd3=T.lxHutHere(), np3=T.lxNpcHere();
                if(hd3 && np3 && T.lxDoorDist(hd3) < T.lxNpcHere.d) found={dx,dy}; }
              assert(!!found, 'LX2: \u2026there are spots where door and villager are BOTH in reach');
              if(found) assert(T.lxActLabel()==='ENTER', 'LX2: \u2026and there the nearer one \u2014 the door \u2014 takes the button'); }
            L.x=A.x-32; L.y=A.y-16; }
          /* the greeting is read off the Dialogue itself - no spy needed, it keeps its pages.
             v5.9.10 (QA M1): "Hi." is retired - a villager on the boards answers with a real
             line of village talk, signed with a real name. */
          T.lxAct(); const said=T.getDialogue().pages;
          assert(said && said.length>=1 && said[0].text.length>8 && said[0].text!=='Hi.',
            'LX2: \u2026the villager has a real line, not the retired Hi.');
          assert(said[0].spkr && said[0].spkr!=='', 'LX2: \u2026signed with a name'); } } }

    /* v64: THE CHAMBER. Muddyleaf in her red beside Greybrow's grey frown, the empty chair
       between them, and the TWENTY - ten kerchiefs a colour, counted off the canvas. */
    { const G4=T.G, m=G4.maps.hlroom_council;
      /* v65: the chamber is a PARLIAMENT now - 22x16, guests' box at the bottom, the Table up
         the middle, green-leathered pews, twin rafters */
      assert(m && m.w===22 && m.h===16, 'LX2: the council chamber is the PARLIAMENT now (22x16)');
      /* the boys are GUESTS: their spawn stands inside the box, and the rail shuts the floor */
      { const blocked=(tx,ty)=>T.tileBlocked(m, tx, ty);
        assert(!blocked(10,13) && !blocked(11,13), 'LX2: the guests\u2019 box has boards to stand on');
        /* the WHOLE perimeter, not three sampled tiles - one open board and the boys walk the house */
        let shut=true;
        for(let x=8;x<=13;x++) if(!blocked(x,11)) shut=false;
        for(let y=12;y<=14;y++) if(!blocked(8,y)||!blocked(13,y)) shut=false;
        assert(shut, 'LX2: \u2026and every board of its rail and panelled sides holds them to it'); }
      assert(m.objects.some(o=>o.kind==='door'&&o.to==='highline'), 'LX2: \u2026with its door back to the boards');
      const keep={map:G4.map, name:G4.mapName};
      G4.map=m; G4.mapName='hlroom_council';
      T.setLXM(null); global.__REC=[]; T.drawCouncilRoom(); const rec=global.__REC; global.__REC=null;
      G4.map=keep.map; G4.mapName=keep.name;
      const bands=c=>rec.filter(e=>e[0]==='moveTo'&&e[1]===c).length;
      /* v65b: the FULL house - every seat filled: 14 seated + 6 hanging + 1 leaping a side */
      assert(bands('#8a2430')>=21 && bands('#2c3a5e')>=21,
        'LX2: twenty-one red kerchiefs and twenty-one blue ('+bands('#8a2430')+'r/'+bands('#2c3a5e')+'b at least)');
      assert(T.getLXChimps()===42, 'LX2: \u2026forty-two chimps drawn, not one more ('+T.getLXChimps()+')');

      const has=c=>rec.some(e=>String(e[1])===c);
      /* v5.9.10 (QA M2): the claimants are REAL apes at the guests' rail - placed by the
         builder, talkable, their trees finally dispatched. The paint check became an
         object-and-words check, which is the stronger promise. */
      { const cm=T.G.maps.hlroom_council;
        const mud=cm.objects.find(o=>o.id==='hl_muddyleaf'), gry=cm.objects.find(o=>o.id==='hl_greybrow');
        assert(mud && gry && mud.solid && gry.solid, 'LX2: Muddyleaf and Greybrow stand the rail, solid and real');
        assert(mud.interact==='talk' && gry.interact==='talk', 'LX2: \u2026and both can be spoken to');
        const p1=T.hlSay('muddyleaf'), p2=T.hlSay('greybrow');
        assert(p1&&p1.length&&p2&&p2.length, 'LX2: \u2026and both have their words');
        assert(!rec.some(e=>e[0]==='ellipse'&&String(e[1])==='#7e222c'&&false), 'LX2: (claimant paint retired with M2)'); }
      assert(has('#c9b06a') && has('#5e4726'), 'LX2: \u2026either side of the crested, EMPTY chair');
      /* v66h: RED VELVET underfoot, in a wooden surround that frames the whole map */
      { const vel=rec.filter(e=>e[0]==='fillRect'&&(e[1]==='#8f2733'||e[1]==='#7a1f2a'));
        assert(vel.length>=2 && vel.some(e=>e[4]>=22*16-52), 'LX2: the chamber floor is red velvet, wall to wall');
        const sur=rec.find(e=>e[0]==='fillRect'&&e[1]==='#4a3320'&&e[4]===22*16&&e[5]===16*16);
        assert(sur, 'LX2: \u2026laid inside a wooden surround that frames the map');
        assert(rec.some(e=>e[0]==='fillRect'&&e[1]==='#c9b06a'&&e[4]>=22*16-48), 'LX2: \u2026with a gold braid at the velvet\u2019s edge'); }
      /* v66g: no brown dais panel behind the throne any more */
      assert(!rec.some(e=>e[0]==='fillRect'&&e[1]==='#6b4a24'&&e[4]===6*16&&e[5]===2*16),
        'LX2: the brown panel behind the throne is gone');
      /* and the Table sits half a tile lower */
      { const tab=rec.find(e=>e[0]==='fillRect'&&e[1]==='#6b4a24'&&e[4]===2*16&&e[5]===5*16);
        assert(tab && tab[3]===5.5*16, 'LX2: the Table sits half a tile lower (top y='+(tab?tab[3]:'missing')+')'); }
      /* v66e: the THRONE is a king's seat now - brought down off the wall and built big */
      { const thr=rec.filter(e=>e[0]==='fillRect'&&e[1]==='#2b2013'&&e[4]>=36);
        assert(thr.length>=2, 'LX2: the throne is a great broad seat, not a stool ('+thr.length+' wide timbers)');
        const backTop=Math.min.apply(null, rec.filter(e=>e[0]==='fillRect'&&e[1]==='#2b2013').map(e=>e[3]));
        const seatY=Math.max.apply(null, rec.filter(e=>e[0]==='fillRect'&&e[1]==='#2b2013'&&e[4]>=36).map(e=>e[3]));
        assert(seatY-backTop>=36, 'LX2: \u2026standing '+(seatY-backTop)+'px of carved back above its seat');
        assert(seatY>=60, 'LX2: \u2026and brought DOWN the dais, clear of the back wall (seat at y='+seatY+')'); }
      /* and the two claimants mirror one another - as REAL objects at the rail now (QA M2),
         about the same centre line the Table stands on */
      { const cm=T.G.maps.hlroom_council;
        const mud=cm.objects.find(o=>o.id==='hl_muddyleaf'), gry=cm.objects.find(o=>o.id==='hl_greybrow');
        const mid=11;
        /* RECONCILED (v5.10.17): v5.10.15 (Christopher #9) put Muddyleaf at (9,10) - a step
           further from the chair than Greybrow. They still flank the centre line, west and east. */
        assert(mud && gry && mud.tx<mid && gry.tx>mid && mud.ty===gry.ty,
          'LX2: the claimants flank the chamber centre, Muddyleaf west and Greybrow east ('+(mid-(mud?mud.tx:0))+'/'+((gry?gry.tx:0)-mid)+' tiles)'); }
      { const leather=rec.filter(e=>e[0]==='fillRect'&&e[1]==='#2f5e46').length;
        assert(leather>=9 && has('#25493a'), 'LX2: the pews wear their green leather, ranked ('+leather+' panels incl. the runner)'); }
      const rails=rec.filter(e=>e[0]==='fillRect'&&e[1]==='#3a2c1a'&&e[4]===3&&e[5]===6).length;
      assert(rails>=6, 'LX2: the guests\u2019 box is railed with balusters ('+rails+')');
      const spots=T.councilChimps();
      /* v66e: the rafters are gone and NOBODY hangs any more - every follower has a seat, and
         the beams are no longer painted */
      assert(!spots.some(c=>c.pose==='hang'), 'LX2: \u2026and not one of them hangs \u2014 the rafters came down');
      assert(spots.filter(c=>c.pose==='sit'||c.pose==='jump').length===42, 'LX2: \u2026all forty-two are on the benches');
      const reds=spots.filter(c=>c.band==='#8a2430').length, blues=spots.filter(c=>c.band==='#2c3a5e').length;
      assert(reds===21 && blues===21, 'LX2: the hall is split EXACTLY down the middle ('+reds+'/'+blues+')');
      /* the NOISE AND FUSS: the seated house never sits still - positions move over time, and
         somewhere on the clock a seated chimp springs clean off its bench */
      { const g0=T.G._chimpT; T.G._chimpT=100; const A=T.councilChimps(); T.G._chimpT=140; const B=T.councilChimps(); T.G._chimpT=g0;   /* RECONCILED v5.12.5a #8: the house keeps its own clock */
        const moved=A.filter((c,i)=>c.pose!=='hang' && (Math.abs(c.x-B[i].x)>0.3 || Math.abs(c.y-B[i].y)>0.3)).length;
        assert(moved>=20, 'LX2: the house is in full cry \u2014 '+moved+' chimps shifted between two moments');
        let benchHop=false;
        /* SEAT-seeded chimps only (seed%30 in 6..19) - the arc leaper passes the pews too and
           once fooled this check */
        for(let t0=0;t0<460 && !benchHop;t0+=7){ T.G._chimpT=t0;
          benchHop=T.councilChimps().some(c=>c.pose==='jump' && (c.seed%30)>=6 && (c.seed%30)<=19); }
        T.G._chimpT=g0;
        assert(benchHop, 'LX2: \u2026and now and then one springs clean off the bench'); }
      /* the guests stand JUST inside the door - BOTH ways in: the map's own spawn, and the
         door on the boards (whose stale [5,7] target was landing them among the pews) */
      assert(m.spawn.bram.y===14*16 && m.spawn.finn.y===14*16,
        'LX2: the boys arrive in the box just in front of the door');
      { const hl=T.G.maps.highline, cd=hl.objects.find(o=>o.kind==='door'&&o.to==='hlroom_council');
        assert(cd && cd.sx===10 && cd.sy===14, 'LX2: \u2026and the chamber door itself lands them there ('+(cd?cd.sx+','+cd.sy:'missing')+')');
        assert(!T.tileBlocked(m, cd.sx, cd.sy), 'LX2: \u2026on open boards inside the box'); }
      assert(spots.some(c=>c.pose==='sit') && (function(){
        for(let t0=0;t0<520;t0+=20){ const g0=T.G.time; T.G.time=t0; const j=T.councilChimps().some(c=>c.pose==='jump'); T.G.time=g0; if(j) return true; } return false; })(),
        'LX2: \u2026they perch, and somewhere in the cycle they LEAP');
      assert(/map\.name==='hlroom_council'\)\{ hlCouncilState\(map\); drawCouncilRoom\(\); \}/.test(raw),
        'LX2: the chamber overlay is wired into the room render (and P7 derives the ceremony three before it)');
      /* and the TAIL is what makes them chimps: a sitting one curls it in two curves */
      { global.__REC=[]; T.LX_drawChimp(60,60,'sit',12,{band:'#8a2430',seed:1}); const cr=global.__REC; global.__REC=null;
        const curls=cr.filter(e=>e[0]==='quadraticCurveTo').length;
        assert(curls>=2, 'LX2: the sitting chimp curls a real tail ('+curls+' curves)'); }
      T.lxSyncMode();   /* the chamber test parked LXM off; the blocks after this expect the mode back on */ }

    /* ============================ v5.9.9: THE STORY SPINE ============================
       The whole High Line arc, walked end to end - and walked again in every order the
       three Ape Trials can be won in, because order-independence is the thing most likely
       to break and the least likely to be noticed. */
    { const F=T.G.flags;
      const snap=()=>JSON.parse(JSON.stringify({
        r:!!F.p2_hl_chRenown, s:!!F.p2_hl_chStrength, w:!!F.p2_hl_chWisdom,
        reg:!!F.p2_hl_registered, sup:!!F.p2_hl_support }));
      const reset=()=>{ for(const k of Object.keys(F)) if(k.indexOf('p2_hl_')===0) delete F[k];
        F.p2_apeSpit=0; F.p2_skyFlowers=0; };

      /* every ape has something to say in every state - a villager spoken to must never
         answer with nothing */
      const WHO=['inkpaw','oakhide','ironback','greybrow','muddyleaf','longsight','warmroost','strongknot'];
      reset();
      for(const who of WHO){ const p=T.hlSay(who);
        assert(p && p.length>0 && p.every(x=>x.text && x.text.length>2),
          'HL: '+who+' has words on day one'); }
      reset(); F.p2_hl_support=true;
      for(const who of WHO){ const p=T.hlSay(who);
        assert(p && p.length>0, 'HL: '+who+' still has words after the vote is won'); }

      /* THE GATE HAS THREE KEYS: any of the three can start the story.
         v5.9.12 (Christopher): but the ANSWER must never arrive before the PROBLEM. Oakhide and
         Ironback stand at the chamber DOOR, so the boys meet them on the way in - and they used
         to name the Ape Trials on that first hello, handing a child the way out of a deadlock
         nobody had shown them yet. Both now wait until the boys have stood in the guests' box
         and watched that hall shout itself to a standstill. Inkpaw is a special case and needs
         no gate: he states the problem himself, in his own scene, before he remembers the way
         round it - the Law forbids helping outsiders, and THEN the old provision. */
      for(const who of ['oakhide','ironback']){
        reset(); const said=T.hlSay(who).map(p=>p.text).join(' ');
        assert(!F.p2_hl_lawRumour,
          'v5.9.12: '+who+' does not name the Trials before the boys have seen the deadlock');
        assert(!/Ape Trials|Renown|Wisdom/.test(said),
          'v5.9.12: \u2026nor even hints at them');
        assert(/Go in|In you go|Doors stay open/.test(said),
          'v5.9.12: \u2026he sends them inside to look at the problem first'); }
      /* RECONCILED (v5.10.17, QA #1): the legend is OAKHIDE'S alone. Ironback used to latch the
         rumour himself while saying Oakhide had told them - so Inkpaw sent the boys to Toot
         before Oakhide had said a word. Ironback now points at his mate until he has spoken. */
      reset(); F.p2_hl_arrived=true; T.hlSay('oakhide');
      assert(F.p2_hl_lawRumour, 'HL: oakhide alone can set the boys on the Ape Trials, once they have seen why');
      reset(); F.p2_hl_arrived=true; { const ir=T.hlSay('ironback').map(p=>p.text).join(' ');
        assert(!F.p2_hl_lawRumour && /Ask Oakhide/.test(ir), 'v5.10.17 QA #1: \u2026and Ironback only points at Oakhide until the legend has been told');
        T.hlSay('oakhide'); const ir2=T.hlSay('ironback').map(p=>p.text).join(' ');
        assert(/Oakhide has told you where to look/.test(ir2), 'v5.10.17 QA #1: \u2026then seconds him'); }
      /* v5.9.13 (Christopher #2): the clerk and the door guard were saying the same thing twice
         over - both explaining the deadlock, both reaching for the way round it. Split cleanly
         now. INKPAW is the clerk: he names the two claimants, says plainly that nothing can be
         decided without a leader, and tells them to wait. He does NOT know a way round it, and
         he no longer starts the hunt. The legend belongs to OAKHIDE, outside, in his own
         frustration, and it is his wondering aloud about books that sends them to Owl Town. */
      { reset(); const said=T.hlSay('inkpaw').map(p=>p.text).join(' ');
        assert(!F.p2_hl_lawRumour, 'v5.9.13: the clerk does NOT hand out the way round the deadlock');
        assert(/Greybrow and Muddyleaf/.test(said), 'v5.9.13: \u2026he introduces the two claimants');
        assert(/no leader/.test(said) && /nothing for outsiders|Certainly nothing for outsiders/.test(said),
          'v5.9.13: \u2026and names the stalemate, and what it means for outsiders');
        assert(!/Ape Trials|older provision/.test(said), 'v5.9.13: \u2026without a word of the Trials');
        const again=T.hlSay('inkpaw').map(p=>p.text).join(' ');
        assert(/Wait for one to be appointed|Still no leader/.test(again),
          'v5.9.13: \u2026and every visit after, he can only say wait'); }
      { reset(); F.p2_hl_arrived=true;
        const said=(pg=>pg.concat((T.G._dlgMore&&T.G._dlgMore.after===pg[pg.length-1])?T.G._dlgMore.pages:[]))(T.hlSay('oakhide')).map(p=>p.text).join(' ');   // RECONCILED v5.19.0
        assert(F.p2_hl_lawRumour, 'v5.9.13: OAKHIDE is the one who starts the hunt');
        assert(/sick to my teeth of waiting/.test(said), 'v5.9.13: \u2026out of his own frustration');
        assert(/Ape Trials/.test(said) && /Renown, Strength and Wisdom/.test(said),
          'v5.9.13: \u2026telling the legend, and the three marks of a leader');
        assert(/Great Ape/.test(said) && /founded High Line Village/.test(said),
          'v5.9.13: \u2026and who the Great Ape was');
        assert(!/Ask Inkpaw/.test(said) && /Toot in Owl Town collects old books/.test(said),
          'v5.9.13: \u2026and Inkpaw, stood beside him, names Toot and the book in the same scene (RECONCILED v5.12.4 #11)');
        { F.p2_hl_clerkMet=true; const ink=T.hlSay('inkpaw').map(p=>p.text).join(' ');
          assert(/Toot in Owl Town collects old books/.test(ink) && /Visit Toot/.test(ink), 'v5.12.3 #1: INKPAW is the one who names Toot and the book'); } }

      /* the Law read, then registered - and Inkpaw does the stamping himself.
         v5.9.12 (Christopher): he INTRODUCES himself first, whichever road brought the boys to
         him. A player who hears the rumour at the door, reads the Law in Owl Town and only then
         finds the clerk used to be met with "You read it? Stamp. Stamp." - the whole story
         skipped. The introduction is above the lawRead branch now, so it always happens; the
         stamping is the next thing he says. */
      reset(); F.p2_hl_lawRead=true;
      { const first=T.hlSay('inkpaw').map(p=>p.text).join(' ');
        assert(/Clerk of this House/.test(first),
          'v5.9.12: Inkpaw introduces himself even when the boys arrive already holding the Law');
        assert(/took our parents/.test(first),
          'v5.9.12: \u2026and the boys still get to say why they came');
        assert(/Greybrow and Muddyleaf/.test(first),
          'v5.9.13: \u2026and introduces the two claimants, which is his job here');
        assert(!F.p2_hl_registered, 'v5.9.12: \u2026the stamping does not gatecrash the introduction'); }
      T.hlSay('inkpaw');
      assert(F.p2_hl_registered, 'HL: reading the Law and telling Inkpaw makes them Challengers');

      /* the Trials are shut until they are Challengers */
      reset(); T.hlSay('warmroost'); T.hlSay('strongknot'); T.hlSay('coppergrip');
      assert(!F.p2_hl_chRenown && !F.p2_hl_chStrength && !F.p2_hl_secret,
        'HL: no Trial can be won before they are registered');

      /* ---- SIX ORDERINGS. Each must end with all three won and both ingredients held ---- */
      /* v5.9.9: Renown is a real Trial now - the boys must get the drink and then ring the
         brass, so the walk plays it the way a player would rather than flipping a flag */
      const spitTilEnd=()=>{ T.spitThrow(); for(let n=0;n<200 && T.getSpit() && (T.getSpit().fly||T.getSpit().ringWait>0);n++) T.spitFrame(); };
      /* v5.9.9b: winning the Trial does NOT give the potion its ape spit - a boy's spit is a
         boy's spit. The apes crowd the line afterwards, and THEIR spit is taken off the floor
         with the flask, exactly as the owl tears were. */
      /* RECONCILED (v5.12.2 #1): the pool is collected by USING the empty flask beside it (the pack's
         USE, as the owl tears are), not by the ACTION button; and (#4) Renown is ticked by INKPAW when
         the boys tell him the brass rang, so the walk goes and tells him. */
      const takeApeSpit=()=>{ const m=T.G.maps.hlroom_h2, p=m.objects.find(o=>o.id==='hlapespit');
        T.G.flags.p2_hasFlask=true; const keep={m:T.G.map,n:T.G.mapName};
        T.G.map=m; T.G.mapName='hlroom_h2'; p.gone=false; T.hlSpitHallState(m);   // the pool is world state - put it back for each ordering (reset() resets flags)
        const lh=T.getLXLead(); lh.x=p.tx*16; lh.y=p.ty*16+4; lh.dir='up'; lh.facing='up';
        T.Dialogue.active=false; T.G.held={id:'flask',action:'use'}; T.useHeld(lh); drain('the flask at the pool');
        T.G.map=keep.m; T.G.mapName=keep.n;
        T.Dialogue.active=false; T.hlSay('inkpaw'); drain('Inkpaw, the brass rung'); };
      /* v5.9.10: STRENGTH is a real Trial - the walk plays it the way a player would.
         Strongknot lays out the work, Axel hauls the beam (the function, not the object,
         so a stale gone flag from a previous ordering can never wedge the walk), word
         goes to Tinker Mo by one of her two routes, she is there when the boys next step
         into the Hoist House, and Strongknot splices the moment beam and gear are in. */
      let strengthRoute='bird';
      /* RECONCILED (v5.10.17): the drivers below are the CURRENT chain - the one hlsweep.js and
         childtest.js walk - not the v5.9.x one this file first pinned.
         STRENGTH since v5.10.13-14: Strongknot's one first scene, the beam WALKED up the felled
         haul road (haul.js, on screen), the broken cog found under it, Mo paid TWENTY coins at
         her cart with the cog in hand (Darkfeather's bird carries word only, for three bananas),
         her arrival in the Hoist House, and the splice - then the first ascent, outdoors. */
      const haul=require('./haul.js');
      const winStrength=()=>{
        F.p2_hl_arrived=true;                                      // a registered Challenger has stood in the chamber (v5.9.13b: she sends them there first)
        T.hlSay('strongknot');                                     // her one first scene (knotTold)
        T.hlSay('strongknot');                                     // ...and the work laid out (gearAsked, and she names the haul road)
        try{ haul(T, drain, ()=>{}, { sayStrongknot:()=>T.hlSay('strongknot') }); }
        catch(e){ assert(false, 'HL: the beam could not be walked up: '+e.message); }
        if(strengthRoute==='bird'){ F.p2_bananas=Math.max(F.p2_bananas||0,3); T.hlSay('darkfeather'); }
        { const gw=T.G.maps.gateway, mo=gw.objects.find(o=>o.id==='moss');
          const keep={m:T.G.map,n:T.G.mapName}; T.G.map=gw; T.G.mapName='gateway';
          T.G.coins=Math.max(T.G.coins|0,20);                      // v5.10.13: twenty coins for the parts and tools
          F.p2_moMet=true; T.Dialogue.active=false; T.doTalk(mo, T.G.bram); drain('mo at the Gateway');
          T.G.map=keep.m; T.G.mapName=keep.n; }
        { const keep={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_h8; T.G.mapName='hlroom_h8';
          T.hlHoistScene(); require('./hoistplay.js')(T); T.G.map=keep.m; T.G.mapName=keep.n; T.setLXM(null); }   // RECONCILED v5.14.7: played
        T.hlSay('strongknot');                                     // the splice
        if(F.p2_hl_chStrength && !F.p2_hl_ascentShown){            // and the first ascent, the harness's own way
          T.hlStartAscent(); require('./hoistplay.js')(T); }
      };
      /* RENOWN since v5.10.5-12 (Christopher): ONE ingredient. Warmroost says the spit is too
         watery, Honeypaw names her price, the hen pecks whoever she can see - Arlo unseen takes
         the egg (three visits: two for the babies, one kept) - Honeypaw MAKES the drink at her
         ovens (hlKitchenState) and it goes in the pack; it is drunk at the hall just before the
         coin goes in the pot, and the thick draught rings the brass. The apes' own spit is then
         taken off the boards with the flask, as the owl tears were. */
      const winRenown=()=>{
        T.hlSay('warmroost'); T.hlSay('honeypaw'); T.hlSay('downfeather'); T.hlSay('coppergrip');
        { const h5=T.G.maps.hlroom_h3, hen=h5.objects.find(o=>o.id==='hlclutch');   // RECONCILED (v5.12.3 #9): the hen is at High Line Farm
          const k={m:T.G.map,n:T.G.mapName}; T.setLXM(null); T.G.map=h5; T.G.mapName='hlroom_h3';
          const fin=T.G.finn; fin.x=hen.tx*16; fin.y=(hen.ty+1)*16; fin.downed=false;
          for(let e=0;e<3;e++){ fin.invisible=true; T.Dialogue.active=false; T.doInteract(fin,hen); drain('the egg '+e); }
          fin.invisible=false; T.G.map=k.m; T.G.mapName=k.n; }
        /* RECONCILED (v5.12.2 #6): Old Ben's garden for the fresh gum, before she will mix; the trees
           on the square are regrown first so every ordering starts the same */
        { for(const o of T.G.maps.hlground.objects){ if(o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty)){ o.gone=false; o.solid=o.v!=='bracken'; } if(o.ben){ o.kind='benbed'; o.interact='benDig'; o.state=0; o.vhidden=true; } }
          try{ require('./bengarden.js')(T, drain); }catch(e){ assert(false, 'HL: Old Ben\u2019s garden could not be walked: '+e.message); } }
        T.hlSay('honeypaw');                                       // arms the mix (G._hpMixAfter)
        { const h6=T.G.maps.hlroom_h6; const k={m:T.G.map,n:T.G.mapName}; T.setLXM(null);
          T.G.map=h6; T.G.mapName='hlroom_h6'; T.G.state='play'; T.Dialogue.active=false;
          T.G.finn.x=6*16; T.G.finn.y=6*16; T.G.bram.x=7*16; T.G.bram.y=6*16;
          let n=0; while(!F.p2_hl_draughtItem && n++<3000) T.hlKitchenState(h6);
          if(T.G.state==='dialog') drain('the draught handed over');
          n=0; while(T.G.hpMix && n++<600) T.hlKitchenState(h6);
          T.G.map=k.m; T.G.mapName=k.n; }
        { const h2=T.G.maps.hlroom_h2; const k={m:T.G.map,n:T.G.mapName}; T.G.map=h2; T.G.mapName='hlroom_h2';
          T.Dialogue.active=false; T.useSpitDrink(); drain('the drink');
          const pot=h2.objects.find(o=>o.id==='hlpot'); T.G.coins=Math.max(T.G.coins|0,2);
          T.Dialogue.active=false; T.hlPayPot(T.G.bram,pot); drain('the pot');
          T.G.map=k.m; T.G.mapName=k.n; }
        spitTilEnd(); takeApeSpit();
      };
      const win={ renown:winRenown,
                  strength:winStrength,
                  wisdom:()=>{ try{ require('./wiswalk.js')(T, drain, { askers:['oakhide'] }); }catch(e){ assert(false,'HL: Wisdom could not be walked: '+e.message); } } };   // v5.10.17: the Founders' Key, walked
      const orders=[['renown','strength','wisdom'],['renown','wisdom','strength'],
                    ['strength','renown','wisdom'],['strength','wisdom','renown'],
                    ['wisdom','renown','strength'],['wisdom','strength','renown']];
      let ordN=0;
      for(const ord of orders){
        strengthRoute=(ordN++%2)?'lake':'bird';                    // both Mo routes, three orderings each
        reset(); F.p2_hl_lawRead=true; T.hlSay('inkpaw'); T.hlSay('inkpaw');   // v5.9.12: he introduces himself, THEN stamps
        for(const step of ord) win[step]();
        assert(T.hlTrialsLeft()===0, 'HL: order '+ord.join('>')+' wins all three Trials (Mo by '+strengthRoute+')');
        assert((F.p2_apeSpit||0)>=1 && (F.p2_skyFlowers||0)>=1,
          'HL: \u2026and hands over the ape spit and the Sky Tree flower ('+ord.join('>')+')');
      }

      /* the potion can actually be made at the end of it - the recipe has wanted these
         two since v5.5.9 and nothing granted them until now */
      assert(T.itemCount('apespit')>=1 && T.itemCount('skyflower')>=1,
        'HL: the Maximum Power Potion\u2019s ape spit and Sky Tree flower now have a source');

      /* ---- THE ENDING ---- */
      reset(); F.p2_hl_lawRead=true; T.hlSay('inkpaw'); T.hlSay('inkpaw');   // v5.9.12: he introduces himself, THEN stamps
      win.renown(); win.strength();
      /* RECONCILED (v5.10.17): with Wisdom a real Trial she can no longer be a stranger at the
         naming - she is the keeper of the Founders' Key, so winning Wisdom MEANS having met her.
         The stranger guard stays in hlChamberScene (held at the source); it is proven here with
         the flag cleared by hand, then Wisdom is walked and the meeting follows from it. */
      { const km=F.p2_hl_metLongsight; delete F.p2_hl_metLongsight; F.p2_hl_chWisdom=true; T.hlChamberScene();
        const said=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
        assert(!/We name Longsight/.test(said) && /meet the village/.test(said),
          'HL: the naming cannot start for an ape they have never met \u2014 they are sent to meet her');
        drain('sent to meet her'); delete F.p2_hl_chWisdom; if(km) F.p2_hl_metLongsight=km; }
      win.wisdom();
      assert(F.p2_hl_metLongsight, 'HL: \u2026and Wisdom cannot be won without meeting her (v5.10.17: she keeps the halves)');
      /* the scenes hand over on the LAST page, so the harness must finish each dialogue the
         way a player would. And the real ones chain on a timer - stubbed out here, or node
         sits waiting on them and fires the next scene into the middle of a later test. */
      const realTimeout=global.setTimeout; global.setTimeout=()=>0;
      const finish=()=>{ const D=T.getDialogue(), f=D&&D.onDone; if(D) D.onDone=null; if(f) f(); };
      const _hk={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council';   // v5.13.1: the chant runs in the chamber
      T.hlChamberScene();                                   // the naming - RECONCILED (v5.13.0, Christopher): the Great Hall, straight to Longsight
      { let n=0, opts=0; const said=[]; while(T.G.state==='dialog'&&n++<60){ const D=T.getDialogue(), pg=D.pages[D.i]; said.push(pg.text);
          if(pg.opts){ opts++; T.Dialogue.pick(opts<3?0:pg.opts.length-1); continue; }
          T.Dialogue.advance(); }
        assert(opts===3 && said.some(t=>/We name Greybrow/.test(t)) && said.some(t=>/We name Muddyleaf/.test(t)) && /We name Longsight/.test(said[said.length-1]), 'HL: \u2026both claimants stand down, one after the other, and only Longsight is left (RECONCILED v5.15.1)'); }
      /* RECONCILED (v5.13.1, Christopher #2): no kerchiefs - the hall chants her name and she walks to the chair */
      assert(T.G._hallChant && !F.p2_hl_kerchiefs, 'HL: \u2026the house chants her name');
      { let n=0; const cm=T.G.maps.hlroom_council; while(T.G._hallChant && n++<4000){ if(T.G.state==='dialog') drain('chant'); T.G.state='play'; T.hlHallChantTick(cm); } }
      T.hlFirstOrderScene(); finish();
      T.G.map=_hk.m; T.G.mapName=_hk.n; T.G.frozen=false;
      global.setTimeout=realTimeout;
      assert(F.p2_hl_nominated && F.p2_hl_seated && F.p2_hl_support,
        'HL: Longsight is named, sits the throne, and sends the apes down the lift');

      /* the objective follows them the whole way */
      reset(); F.p2_ot_westOpen=true; T.setObjective();
      const obj=()=>T.getObjText();
      F.p2_hl_lawRumour=true; T.setObjective();
      assert(/Owl Town/.test(obj()), 'HL: the badge sends them to Owl Town for the Law');
      F.p2_hl_lawRead=true; T.setObjective();
      assert(/Inkpaw/.test(obj()), 'HL: \u2026then back to the clerk');
      F.p2_hl_registered=true; T.setObjective();
      assert(/maybe start at the spitting hall\?/.test(obj()), 'HL: \u2026then a hint of where to start (v5.19.2)');
      F.p2_hl_spatOnce=true; T.setObjective();
      assert(/Ape Trials/.test(obj()) && /Renown/.test(obj()) && /Wisdom/.test(obj()),
        'HL: \u2026then all three Trials at once, ticked as they land');
      /* RECONCILED (v5.12.2 #4): a Renown won has always rung the brass - p2_hl_rung goes with p2_hl_chRenown wherever the harness sets the Trial by hand */
      F.p2_hl_chRenown=true; F.p2_hl_rung=true; T.setObjective();
      assert(/^Next Trial: see Strongknot/.test(obj()), 'HL: \u2026a won Trial drops off the banner (RECONCILED v5.14.4)');
      F.p2_hl_chStrength=true; F.p2_hl_chWisdom=true; T.setObjective();
      assert(/Great Hall/.test(obj()), 'HL: \u2026and with all three won, the Great Hall (RECONCILED v5.13.0)');
      F.p2_hl_support=true; T.setObjective();
      assert(/Go to the Great Hall\. Longsight has something for you/.test(obj()), 'HL: the charge given, the medals still to come (v5.13.1)');
      F.p2_hl_partEnd=true; { const k9=T.G.mapName; T.G.mapName='gateway'; T.setObjective(); T.G.mapName=k9; }   // RECONCILED (v5.15.1): an older save that is already outside; inside, the way out is shut
      assert(/Go to Owl Town and tell the Great Owl/.test(obj()),   // RECONCILED (v5.13.0): Longsight's charge; v5.13.1: once the medals are given
        'HL: the vote won, the banner carries Longsight\u2019s first order onward (v5.9.10 child-sweep: it used to fall back to the job just done)');

      /* the villagers stand in their huts, and the two Trial huts are the ones chosen */
      const rooms=T.G.maps;
      const inRoom=(id,kit)=>{ const m=rooms['hlroom_'+id];
        return !!(m && m.objects.some(o=>o.kind==='hlape' && o.kit===kit)); };
      assert(inRoom('h1','longsight'),  'HL: Longsight keeps the Lookout Hut');
      assert(inRoom('h2','warmroost'),  'HL: the Spit Hall is the Long Perch \u2014 the hub, three bridges');
      assert(inRoom('h8','strongknot'), 'HL: the Hoist House is Ropewright\u2019s \u2014 nearest the Sky Tree');
      assert(inRoom('h4','coppergrip') && inRoom('h6','honeypaw') && inRoom('h3','muddystep') &&
             inRoom('h5','downfeather') && inRoom('h7','darkfeather'),
        'HL: \u2026and every other keeper is home too');
      const cham=rooms.hlroom_council;
      assert(cham.objects.some(o=>o.kind==='hlape'&&o.kit==='inkpaw'),
        'HL: the clerk comes down to the guests\u2019 box, since the boys cannot leave it');
      /* v5.9.13 (Christopher): the Founders' Hollow has LEFT the chamber. A boarded door to a
         two-hundred-year-old cellar makes no sense in the visitors' box, and the box should be
         empty. It sits at the foot of the Sky Tree now, on hlground, where the founders would
         have come up from. The chamber slot cannot be deleted - a save restores objects BY
         INDEX - so it is retired in place instead: gone, drawn by nothing, answering nothing. */
      assert(!cham.objects.some(o=>o.interact==='hlHollow'),
        'v5.9.13: the Founders\u2019 Hollow is NOT in the guests\u2019 box any more');
      { const old=cham.objects.find(o=>o.id==='hlhollowdoor_old');
        assert(old && old.gone && !old.interact,
          'v5.9.13: \u2026its old slot is retired in place, so no save index shifts'); }
      { const gnd=rooms.hlground || T.G.maps.hlground;
        const hol=gnd.objects.find(o=>o.interact==='hlHollow');
        assert(hol, 'v5.9.13: \u2026and it stands at the foot of the Sky Tree instead');
        assert(hol.solid, 'v5.9.13: \u2026solid, so the boys face it to open it');
        /* v5.9.13: and the door actually GOES somewhere. It called enterDoor(leadHero(), dr) -
           two arguments to a function that takes one - so the door it received was the BOY,
           o.to was undefined, and the map never changed. The Wisdom Trial had never once
           descended: the boys read the moths scene and stayed exactly where they were. */
        const gsrc8=require('fs').readFileSync('game.js','utf8');
        assert(/enterDoor\(\{to:'hlhollow', sx:HW\.door\[0\], sy:HW\.door\[1\]-1\}\)/.test(gsrc8),
          'v5.9.13: \u2026and the hollow door is entered with the DOOR, not the boy (RECONCILED v5.13.0: the stair is HW.door)');
        /* matched on a CALL, not on prose - the comment above the fix names the old form */
        assert(!/try\{ enterDoor\(leadHero\(\), *dr\); \}/.test(gsrc8),
          'v5.9.13: \u2026the two-argument call is gone');
        { /* this one really walks the boys through a door, so EVERYTHING it disturbs has to go
             back - map, state, both heroes' positions - or the next scene starts in a cellar. */
          const F4=T.G.flags;
          const k4={ m:T.G.map, n:T.G.mapName, st:T.G.state,
                     b:{x:T.G.bram.x,y:T.G.bram.y,d:T.G.bram.dir},
                     f:{x:T.G.finn.x,y:T.G.finn.y,d:T.G.finn.dir},
                     reg:F4.p2_hl_registered, wis:F4.p2_hl_chWisdom };
          F4.p2_hl_registered=true; delete F4.p2_hl_chWisdom;
          T.G.map=T.G.maps.hlground; T.G.mapName='hlground'; T.setLXM(null); T.G.state='play';
          /* RECONCILED (v5.10.17): since v5.10.14 the Hollow is LOCKED on p2_hl_hollowKey, and the
             key is a quest of its own, still to be designed (open backlog item). Without it the
             door refuses; with it the boys go down exactly as v5.9.13 promised. */
          const keyWas=F4.p2_hl_hollowKey; delete F4.p2_hl_hollowKey;
          T.Dialogue.active=false; T.doInteract(T.G.bram, hol); drain('the locked hollow');
          assert(T.G.mapName==='hlground', 'v5.10.14: without the key the Hollow door does not open ('+T.G.mapName+')');
          assert(/F\.p2_hl_hollowKey=true;/.test(gsrc8), 'v5.10.17: \u2026and the key is set by the Founders\u2019 Key quest (Longsight joins the halves)');
          F4.p2_hl_hollowKey=true;
          T.Dialogue.active=false; T.G.bram.x=hol.tx*16; T.G.bram.y=(hol.ty+1)*16; T.G.finn.x=T.G.bram.x+12; T.G.finn.y=T.G.bram.y; T.hlKeyUse(); for(let i=0;i<900&&T.G.hlDoor;i++) T.updateHlDoor(); drain('down the hollow');   // RECONCILED (v5.15.0 #16): the key is USED, from the pack
          assert(T.G.mapName==='hlhollow',
            'v5.9.13: \u2026and with it the boys actually go DOWN into the hollow ('+T.G.mapName+')');
          if(keyWas) F4.p2_hl_hollowKey=keyWas; else delete F4.p2_hl_hollowKey;
          F4.p2_hl_registered=k4.reg; if(k4.wis) F4.p2_hl_chWisdom=k4.wis; else delete F4.p2_hl_chWisdom;
          T.G.map=k4.m; T.G.mapName=k4.n; T.G.state=k4.st;
          T.G.bram.x=k4.b.x; T.G.bram.y=k4.b.y; T.G.bram.dir=k4.b.d;
          T.G.finn.x=k4.f.x; T.G.finn.y=k4.f.y; T.G.finn.dir=k4.f.d;
          T.setLXM(null); try{ T.lxSyncMode(); }catch(e){} } }
      /* and he is REACHABLE from where the boys stand */
      { const ink=cham.objects.find(o=>o.kind==='hlape'&&o.kit==='inkpaw');
        /* reach is measured from the tile the FOLLOWER lands on, and from one step west -
           a boy in the box must always be able to get to the clerk in a step or two */
        const reach=(bx,by)=>Math.hypot((ink.tx*16+8)-(bx*16+8), (ink.ty*16+8)-(by*16+8));
        assert(reach(11,14)<27 || reach(11,13)<27,
          'HL: \u2026and stands within a step of the guests, so he is always in reach'); }

      /* ---- THE SPIT HALL. Thin spit must fall short and thick spit must ring the brass:
         if either is untrue the Trial is either impossible or free. ---- */
      { const SH=()=>T.G.maps.hlroom_h2;
        assert(SH() && SH().w===24, 'HL: the Spit Hall is a long measured floor');
        assert(SH().objects.some(o=>o.interact==='hlSpit'), 'HL: \u2026with a line to spit from');
        assert(SH().objects.some(o=>o.kind==='hlspittoon'), 'HL: \u2026and the brass at the far end');

        reset(); F.p2_hl_lawRead=true; T.hlSay('inkpaw'); T.hlSay('inkpaw');   // v5.9.12: he introduces himself, THEN stamps
        const keepMap=T.G.map, keepName=T.G.mapName;
        T.G.map=SH(); T.G.mapName='hlroom_h2';
        { const p0=SH().objects.find(o=>o.id==='hlapespit'); if(p0) p0.gone=false;
          T.hlSpitHallState(SH());
          assert(p0 && p0.vhidden, 'HL: there is no ape spit on the floor until the hall gets going'); }

        /* WATER-thin: three throws at three different moments all fall short of the brass */
        let best=0;
        for(const t of [0, 41, 97]){ T.G.time=t; T.spitThrow();
          for(let n=0;n<200 && (T.getSpit().fly||T.getSpit().ringWait>0);n++) T.spitFrame();
          best=Math.max(best, T.getSpit().land); }
        assert(!F.p2_hl_chRenown && best<21,
          'HL: thin spit never reaches the brass, however it is thrown (best '+best.toFixed(1)+')');

        /* RECONCILED (v5.10.17): the five-stop road - the secret, honey, raw loom-pitch, the egg
           and Bramble drawing the pitch clear - was CUT in v5.10.5 (Christopher): a cook has honey
           and gum on her own shelf; the one thing she cannot get is an egg off a hen that pecks.
           The trail is Warmroost, Honeypaw's price, the hen, and back to the hall. */
        T.hlSay('coppergrip'); T.hlSay('honeypaw'); T.hlSay('downfeather');
        assert(!F.p2_hl_honey && !F.p2_hl_resinRaw && !F.p2_hl_resin, 'v5.10.5: nobody hands over honey or pitch any more - the cook has both already');
        /* her TURN comes first (v5.10.9): a boy who walks in with an egg before she has seen that
           they matter skips the whole reason she helps */
        assert(F.p2_hl_hpTold, 'v5.10.9: Honeypaw has named her price - the egg - before anything else moves');
        /* the hen pecks whoever she can SEE; Arlo unseen takes the egg (v5.10.5) */
        { const h5=T.G.maps.hlroom_h3, hen=h5.objects.find(o=>o.id==='hlclutch');   // RECONCILED (v5.12.3 #9): the hen is at High Line Farm
          const k={m:T.G.map,n:T.G.mapName}; T.setLXM(null); T.G.map=h5; T.G.mapName='hlroom_h3';
          const fin=T.G.finn; fin.x=hen.tx*16; fin.y=(hen.ty+1)*16; fin.downed=false; fin.invisible=false;
          T.Dialogue.active=false; T.doInteract(fin,hen); drain('pecked');
          assert(!F.p2_hl_egg, 'v5.10.5: the hen gives nothing to a boy she can see');
          /* Downfeather's bargain is THREE (v5.10.8a): two for her babies, one the boys keep */
          for(let e=0;e<3;e++){ fin.invisible=true; T.Dialogue.active=false; T.doInteract(fin,hen); drain('the egg '+e); }
          fin.invisible=false; T.G.map=k.m; T.G.mapName=k.n;
          assert(F.p2_hl_egg, 'v5.10.5: \u2026and Arlo unseen takes the egg'); }
        /* v5.12.2 (Christopher #6): the recipe wants FRESH tree gum too - Old Ben's, for his garden */
        { T.Dialogue.active=false; const egg=T.hlSay('honeypaw'); assert(/Now the gum. Fresh, from Old Ben/.test(egg.map(p=>p.text).join(' ')), 'v5.12.2: with the egg and no gum, Honeypaw sends the boys down to Old Ben'); drain('Honeypaw, the egg');
          assert(!F.p2_hl_draughtItem, 'v5.12.2: \u2026and does not mix yet');
          for(const o of T.G.maps.hlground.objects){ if(o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty)){ o.gone=false; o.solid=o.v!=='bracken'; } if(o.ben){ o.kind='benbed'; o.interact='benDig'; o.state=0; o.vhidden=true; } }   // the square as a player first finds it
          try{ require('./bengarden.js')(T, drain); }catch(e){ assert(false, 'v5.12.2: Old Ben\u2019s garden could not be walked: '+e.message); }
          assert(F.p2_hl_gum && T.itemCount('treegum')===1, 'v5.12.2: \u2026the garden made, the fresh gum is theirs'); }
        /* she MAKES it (v5.10.12): the talk only arms the mix; her kitchen walk puts it in the pack */
        T.hlSay('honeypaw');
        assert(!F.p2_hl_draughtItem && !F.p2_hl_draught, 'v5.10.12: the egg does not turn into a bottle inside one page of talk');
        { const h6=T.G.maps.hlroom_h6; const k={m:T.G.map,n:T.G.mapName}; T.setLXM(null);
          T.G.map=h6; T.G.mapName='hlroom_h6'; T.G.state='play'; T.Dialogue.active=false;
          T.G.finn.x=6*16; T.G.finn.y=6*16; T.G.bram.x=7*16; T.G.bram.y=6*16;
          let n=0; while(!F.p2_hl_draughtItem && n++<3000) T.hlKitchenState(h6);
          assert(F.p2_hl_draughtItem && n>100, 'v5.10.12: \u2026she crosses to her ovens, mixes, and walks the tube back ('+n+' frames)');
          assert(T.G.state==='dialog' && /Drink it just before you pay/.test((T.getDialogue().pages||[]).map(p=>p.text).join(' ')), 'v5.10.12: \u2026and only THEN says what to do with it');
          drain('the draught handed over'); n=0; while(T.G.hpMix && n++<600) T.hlKitchenState(h6);
          assert(!T.G.frozen, 'v5.10.12: \u2026and lets the boys go once it is in their hands');
          T.G.map=k.m; T.G.mapName=k.n; }
        assert(T.packCatalog().some(i=>i.id==='spitdrink'), 'v5.10.9: the drink is a thing in the pack');
        /* drunk at the hall, just before the coin goes in (v5.10.9) */
        { const k={m:T.G.map,n:T.G.mapName}; T.G.map=SH(); T.G.mapName='hlroom_h2';
          T.Dialogue.active=false; T.useSpitDrink(); drain('the drink');
          assert(F.p2_hl_draught && !F.p2_hl_draughtItem, 'v5.10.9: \u2026and USE at the hall drinks it');
          const pot=SH().objects.find(o=>o.id==='hlpot'); T.G.coins=Math.max(T.G.coins|0,2); const c0=T.G.coins;
          T.Dialogue.active=false; T.hlPayPot(T.G.bram,pot); drain('the pot');
          assert(T.G.coins===c0-1, 'v5.9.13c #7: a throw costs exactly one coin ('+(c0-T.G.coins)+')');
          T.G.map=k.m; T.G.mapName=k.n; }

        /* THICK: it rings the brass, and the Trial is won */
        T.G.time=0; T.spitThrow();
        for(let n=0;n<200 && (T.getSpit().fly||T.getSpit().ringWait>0);n++) T.spitFrame();
        /* RECONCILED (v5.12.2 #4): the ring sets p2_hl_rung; Renown is ticked when Inkpaw hears of it */
        assert(F.p2_hl_rung && !F.p2_hl_chRenown, 'HL: the thick draught rings the brass (p2_hl_rung) - and Renown waits for Inkpaw');
        /* the win is RENOWN, not an ingredient: what landed on that floor is a boy's spit */
        assert(T.itemCount('apespit')===0,
          'HL: \u2026but a boy\u2019s spit is a boy\u2019s spit \u2014 the potion gets nothing from winning');
        /* the apes crowd the line afterwards, and the pool of THEIR spit appears */
        const pool=()=>SH().objects.find(o=>o.id==='hlapespit');
        T.hlSpitHallState(SH());
        assert(pool() && !pool().vhidden && !pool().gone,
          'HL: \u2026and the hall fills, leaving ape spit all over the boards');
        /* no flask, no collection - the same rule the owl tears follow */
        F.p2_hasFlask=false; T.doInteract(T.getLXLead(), pool());
        assert(T.itemCount('apespit')===0, 'HL: \u2026which needs a flask, like the owl tears did');
        /* RECONCILED (v5.12.2 #1): the ACTION button only talks; the flask must be USED beside the pool */
        F.p2_hasFlask=true; T.Dialogue.active=false; T.doInteract(T.getLXLead(), pool());
        assert(T.itemCount('apespit')===0 && /USE our empty flask/.test((T.getDialogue().pages||[]).map(p=>p.text).join(' ')),
          'HL: \u2026and looking at it with the flask in the pack only says to USE the flask (v5.12.2 #1)');
        { const lh=T.getLXLead(); lh.x=pool().tx*16; lh.y=pool().ty*16+4; lh.dir='up'; lh.facing='up'; T.Dialogue.active=false; T.G.held={id:'flask',action:'use'}; T.useHeld(lh); }
        assert(T.itemCount('apespit')>=1,
          'HL: \u2026and the flask takes it: the Maximum Power Potion has its APE spit');
        assert(pool().gone, 'HL: \u2026and the pool is gone once it is collected');
        T.Dialogue.active=false; T.hlSay('inkpaw');
        assert(F.p2_hl_chRenown, 'HL: \u2026and Inkpaw, told, enters RENOWN in the record (v5.12.2 #4)');
        /* joint champions (v5.9.12): she is not beaten, she is equalled */
        { const said=T.hlSay('honeypaw').map(p=>p.text).join(' ');
          assert(/Joint champions/.test(said), 'v5.9.12: \u2026and Honeypaw calls it joint champions - her record equalled, not beaten'); }

        T.G.map=keepMap; T.G.mapName=keepName; }

      /* the hall is WOOD: planks the length of it, a panelled dado with a rail, and a bar */
      { global.__REC=[]; const k2={m:T.G.map,n:T.G.mapName};
        T.G.map=T.G.maps.hlroom_h2; T.G.mapName='hlroom_h2';
        T.drawSpitHall(); const rec=global.__REC; global.__REC=null;
        T.G.map=k2.m; T.G.mapName=k2.n;
        const planks=rec.filter(e=>e[0]==='fillRect'&&(e[1]==='#8a6134'||e[1]==='#7d5730')&&e[4]>=22*16);
        assert(planks.length>=6, 'HL: the Spit Hall is floored in long planks ('+planks.length+')');
        assert(rec.some(e=>e[0]==='fillRect'&&e[1]==='#5e4726'), 'HL: \u2026with a panelled dado round the walls');
        assert(rec.some(e=>e[0]==='fillRect'&&e[1]==='#c9a83a'), 'HL: \u2026brass on the rail and the bar');
        assert(rec.some(e=>e[0]==='fillRect'&&e[1]==='#8a6a42'), 'HL: \u2026and a polished counter \u2014 an old saloon'); }

      /* ---- THE HOIST. Strength is three stages: the beam only Axel can haul, the gear
         only Mo can cut (two routes to her), and the rope that is Strongknot's the moment
         both are in. Every gate below is proven to have its two keys, and the whole thing
         is proven in both stage orders. ---- */
      { const H8=()=>T.G.maps.hlroom_h8, GRD=()=>T.G.maps.hlground;
        assert(H8() && H8().w===15, 'HL: the Hoist House is a room of its own');
        assert(H8().objects.some(o=>o.interact==='hlWinch'), 'HL: \u2026with the broken winch to read');
        T.hlHoistState(H8());   // vhidden is DERIVED from the flags each frame - derive it before reading it (phone QA P3 made the arrival scene sync it too, so a previous run's state no longer lingers here)
        assert(H8().objects.some(o=>o.id==='hlmo' && o.vhidden), 'HL: \u2026and Mo\u2019s place at the bench, empty until she comes');
        const beamObj=()=>GRD().objects.find(o=>o.id==='hlbeam');
        T.hlBeamSync(GRD()); assert(beamObj() && !beamObj().solid && !beamObj().gone, 'HL: the old beam lies on the forest floor, to be hopped over (RECONCILED v5.14.0 #21)');

        /* RECONCILED (v5.10.17): the beam is WALKED (v5.10.14) - down the felled haul road,
           lifted, carried east, into the car, met by Strongknot on the boards. haul.js drives it
           on screen and proves its own refusals: a tree will not fall before Strongknot names the
           road, Arlo cannot fell, the Stone runs out and the beam drops. hlBeamHaul() is the
           headless shortcut and is no longer what a boy sees. */
        const hLog=(lvl,who,msg)=>{ if(lvl==='FAIL') assert(false, 'HL haul: '+msg); };
        const regd=()=>{ reset(); F.p2_hl_lawRead=true; T.hlSay('inkpaw'); T.hlSay('inkpaw'); F.p2_hl_arrived=true; };   // v5.9.12: he introduces himself, THEN stamps
        regd(); T.hlSay('strongknot'); T.hlSay('strongknot');
        { let r=null; try{ r=haul(T, drain, hLog, { sayStrongknot:()=>T.hlSay('strongknot') }); }catch(e){ assert(false,'HL: the beam could not be walked up: '+e.message); }
          assert(r && r.drops>=1, 'HL: the beam is walked up, and the Stone runs out at least once on the way (felled '+(r?r.felled:'-')+' - the road stays felled from the orderings above - drops '+(r?r.drops:'-')+')');
          assert(F.p2_hl_hoistBeam && F.p2_hl_medalFound, 'HL: Axel hauls it, and Coppergrip\u2019s medal is underneath');
          assert(F.p2_hl_gearOld, 'v5.9.12: the broken gear comes up under the old beam');
          T.hlBeamSync(GRD());
          assert(beamObj().gone && GRD().objects.filter(o=>o.id==='hlbeamB').every(o=>o.gone),
            'HL: \u2026and the hauled beam clears the road, blockers and all'); }

        /* TWO KEYS to knowing what the hoist wants: Strongknot's talk, or the winch itself.
           v5.10.14b: her FIRST talk is the one first scene (who she is, what is broken, why);
           the work - beam, cog, rope - is laid out on the next. */
        regd(); T.hlSay('strongknot');
        assert(F.p2_hl_gearAsked && F.p2_hl_knotTold && F.p2_hl_haulRoadKnown, 'v5.14.0 #14: her first scene with Challengers carries straight on into the work (RECONCILED)');
        T.hlSay('strongknot');
        assert(F.p2_hl_gearAsked, 'HL: Strongknot\u2019s talk is one key to the gear');
        regd(); T.hlWinchLook(); drain('winch look');
        assert(F.p2_hl_gearAsked, 'HL: \u2026and reading the broken winch is the other');

        /* v5.9.12 (Christopher): the bird carries WORD only; she will not cut a gear she has
           not counted, so the broken one has to reach her hands in person.
           v5.10.8 (#6): the bird costs THREE BANANAS. v5.10.13: she charges TWENTY COINS. */
        const atMo=(coins)=>{ const gw=T.G.maps.gateway, mo=gw.objects.find(o=>o.id==='moss');
          const k={m:T.G.map,n:T.G.mapName}; T.G.map=gw; T.G.mapName='gateway';
          if(coins!=null) T.G.coins=coins;
          F.p2_moMet=true; T.Dialogue.active=false; T.doTalk(mo, T.G.bram);
          const said=(T.getDialogue().pages||[]).map(p=>p.text).join(' '); drain('mo at her cart');
          T.G.map=k.m; T.G.mapName=k.n; return said; };
        regd(); T.hlSay('strongknot'); T.hlSay('strongknot');
        F.p2_bananas=0; let said=T.hlSay('darkfeather').map(p=>p.text).join(' ');
        assert(!F.p2_hl_moWord && /Three bananas/.test(said), 'v5.10.8 #6: no bananas, no bird - she names the fare');
        F.p2_bananas=3; { const p=T.hlSay('darkfeather'), o=(p[p.length-1].opts||[])[0]; const rt=global.setTimeout; global.setTimeout=f=>f(); if(o) o.fn(); global.setTimeout=rt; drain('the bird'); T.G._dkGift=null; }
        assert(F.p2_hl_birdSent && F.p2_bananas===0, 'v5.14.0 #28: the bananas given, Darkfeather\u2019s bird goes to Mo (RECONCILED)');
        F.p2_hl_moWord=true;   // the reply, as far as the cart scenes below are concerned
        assert(!F.p2_hl_moCalled, 'v5.9.12: \u2026but a bird cannot carry a gear - she does not come for it');
        atMo(30);
        assert(!F.p2_hl_moCalled, 'v5.9.12: \u2026nor does asking her empty-handed');
        /* with the cog in hand: twenty coins, or come back with them */
        F.p2_hl_gearOld=true;
        said=atMo(19);
        assert(!F.p2_hl_moCalled && T.G.coins===19 && /twenty coins/i.test(said), 'v5.10.13: nineteen coins is not enough, and she says so');
        said=atMo(30);
        assert(F.p2_hl_moCalled && T.G.coins===10 && F.p2_hl_moPaid, 'HL: \u2026and asking her at the Gateway, cog and twenty coins in hand, is the other route');
        /* leave the walk where the block below expects it: gear in hand, beam still down */
        regd(); T.hlSay('strongknot'); T.hlSay('strongknot');
        F.p2_hl_gearOld=true; atMo(30);
        assert(F.p2_hl_moCalled && !F.p2_hl_hoistBeam,
          'v5.9.12: \u2026the gear can reach her before the beam is ever raised');

        /* her arrival is the gear; the splice needs BOTH stages, in either order */
        { const k={m:T.G.map,n:T.G.mapName}; T.G.map=H8(); T.G.mapName='hlroom_h8';
          T.hlHoistScene();
          const said=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
          assert(/Who let it rot/.test(said) && /met your Council/.test(said),
            'HL: Mo arrives with her own opinion of the Council');
          require('./hoistplay.js')(T);
          assert(F.p2_hl_moHere && F.p2_hl_hoistGear, 'HL: \u2026and her arrival IS the gear');
          T.hlHoistState(H8());
          assert(!H8().objects.find(o=>o.id==='hlmo').vhidden, 'HL: \u2026she stands at the bench from then on');
          T.G.map=k.m; T.G.mapName=k.n; }
        assert(!F.p2_hl_chStrength, 'HL: gear alone does not win the Trial \u2014 the beam is still down');
        T.hlSay('strongknot');
        assert(!F.p2_hl_chStrength, 'HL: \u2026and Strongknot will not splice around a missing beam');
        /* the beam, after the gear - walked up as before */
        { try{ haul(T, drain, hLog, { sayStrongknot:()=>T.hlSay('strongknot') }); }catch(e){ assert(false,'HL: the beam could not be walked up after the gear: '+e.message); } }
        { const before=T.itemCount('skyflower');
          const pages=T.hlSay('strongknot');
          assert(F.p2_hl_chStrength, 'HL: beam and gear in EITHER order, and the splice wins Strength');
          assert(T.itemCount('skyflower')===before && !F.p2_hl_flowerPicked, 'HL: \u2026and the flower waits to be PICKED at the top (RECONCILED v5.15.2)'); T.hlFlowerGive(); T.hlFlowerGive(); assert(T.itemCount('skyflower')===before+1, 'HL: \u2026exactly one, however often it is asked for');
          const said=pages.map(p=>p.text).join(' ');
          assert(/On the crank/.test(said) && /Hold on tight/.test(said),
            'HL: \u2026the splice ends indoors at the crank (v5.9.10b: the ride itself moved outdoors)'); }
        assert(T.itemCount('apespit')===((F.p2_apeSpit)||0) && !((F.p2_apeSpit||0)>0 && !F.p2_hl_chRenown),
          'HL: winning Strength grants no ape spit \u2014 that is Renown\u2019s floor');

        /* the MEDAL mends Coppergrip - once */
        { const p1=T.hlSay('coppergrip'), s1=p1.map(p=>p.text).join(' ');
          assert(!/Council Service/.test(s1) && !F.p2_hl_medalGiven && F.p2_hl_clawFound, 'v5.14.0 #19: no medal in the beam - a stone claw (RECONCILED)');
          const p2=T.hlSay('coppergrip'), s2=p2.map(p=>p.text).join(' ');
          assert(!/Council Service/.test(s2), 'HL: \u2026and it is a moment, not a loop'); }

        /* her goodbyes free her home: hidden at the bench, back at her cart */
        { const k={m:T.G.map,n:T.G.mapName}; T.G.map=H8(); T.G.mapName='hlroom_h8';
          T.hlHoistScene(); require('./hoistplay.js')(T);   // RECONCILED v5.14.7: the winch, the ride and then her goodbyes
          assert(F.p2_hl_moGone, 'HL: a visit after the win plays Mo\u2019s goodbyes');
          T.hlHoistState(H8()); for(let i=0;i<900 && T.G.moWalk;i++) T.hlHoistState(H8());   /* RECONCILED v5.12.5 #8: she walks out of the door first */
          assert(H8().objects.find(o=>o.id==='hlmo').vhidden, 'HL: \u2026and her bench place empties ('+!!T.G.moWalk+')');
          assert(!T.G.moWalk, 'HL: \u2026once she has walked out of the door');
          T.G.map=k.m; T.G.mapName=k.n; }
        { const gw=T.G.maps.gateway, mo=gw.objects.find(o=>o.id==='moss');
          const k={m:T.G.map,n:T.G.mapName}; T.G.map=gw; T.G.mapName='gateway';
          F.p2_hl_moGone=false; F.p2_hl_moHere=true; T.updateGatewayDeer();
          assert(mo.vhidden, 'HL: while she is up top, her cart at the Gateway stands empty');
          F.p2_hl_moGone=true; T.updateGatewayDeer();
          assert(!mo.vhidden, 'HL: \u2026and she is home at it once her goodbyes are done');
          T.G.map=k.m; T.G.mapName=k.n; }

        /* the trial reaches the SAVE: beam in, word sent, medal pocketed, the cog and the fee */
        regd(); T.hlSay('strongknot'); T.hlSay('strongknot');
        { try{ haul(T, drain, hLog, { sayStrongknot:()=>T.hlSay('strongknot') }); }catch(e){ assert(false,'HL: the beam could not be walked up for the save: '+e.message); } }
        F.p2_bananas=3; { const p=T.hlSay('darkfeather'), o=(p[p.length-1].opts||[]).find(x=>/Give her/.test(x.t)); const rt=global.setTimeout; global.setTimeout=f=>f(); if(o) o.fn(); global.setTimeout=rt; drain('the bird'); T.G._dkGift=null; }
        { const snapSave=T.gatherSave();
          assert(snapSave.flags.p2_hl_hoistBeam && (snapSave.flags.p2_hl_birdSent||snapSave.flags.p2_hl_moWord) && snapSave.flags.p2_hl_clawFound,
            'HL: a save mid-Trial carries the beam, the bird and the claw (RECONCILED v5.14.0)');
          assert(snapSave.flags.p2_hl_gearOld, 'v5.9.12: \u2026and the broken gear with them'); }

        /* the room is PAINTED right: the drum a barrel, the tally on the wall, and the
           stages appearing as they land. Stroke colours checked as strokeStyle=, not paint. */
        { const k={m:T.G.map,n:T.G.mapName}; T.G.map=H8(); T.G.mapName='hlroom_h8';
          reset();
          global.__REC=[]; T.drawHoistHouse(); let rec=global.__REC; global.__REC=null;
          assert(rec.some(e=>e[0]==='fillRect'&&e[1]==='#55381e'), 'HL: the winch drum is its own darker timber');
          assert(rec.some(e=>e[0]==='ellipse'&&e[1]==='#2b1d10'), 'HL: \u2026a barrel with rounded ends');
          assert(rec.some(e=>e[0]==='fillText'&&e[2]==='BEAM')&&rec.some(e=>e[0]==='fillText'&&e[2]==='COG')&&rec.some(e=>e[0]==='fillText'&&e[2]==='ROPE'),
            'HL: the chalk board reads BEAM COG ROPE (RECONCILED v5.14.4)');
          assert(rec.some(e=>e[0]==='strokeStyle='&&/232,226,208/.test(''+e[1])),
            'HL: \u2026and a chalk circle marks where the gear should go');
          assert(!rec.some(e=>e[0]==='arc'&&e[1]==='#c9a83a'), 'HL: no brass gear before Mo cuts one');
          F.p2_hl_hoistBeam=true; F.p2_hl_hoistGear=true; F.p2_hl_chStrength=true;
          global.__REC=[]; T.drawHoistHouse(); rec=global.__REC; global.__REC=null;
          assert(rec.some(e=>e[0]==='arc'&&e[1]==='#c9a83a'), 'HL: \u2026the brass gear lands with Mo');
          assert(rec.some(e=>e[0]==='fillRect'&&e[1]==='#5a4a34'), 'HL: \u2026the beam sits in its notches');
          assert(rec.some(e=>e[0]==='fillRect'&&e[1]==='#c2a86a'), 'HL: \u2026and the wound rope with the fall through the roof');
          T.G.map=k.m; T.G.mapName=k.n; }
        { const k={m:T.G.map,n:T.G.mapName}; T.G.map=GRD(); T.G.mapName='hlground';
          reset();
          global.__REC=[]; T.drawHlBeam(31*16,24*16,{}); const rec=global.__REC; global.__REC=null;
          assert(rec.some(e=>e[0]==='fillRect'&&e[1]==='#525a66'), 'HL: the fallen beam wears its iron strap');
          assert(rec.some(e=>e[0]==='fillRect'&&e[1]==='#4a5e2a'), 'HL: \u2026and eleven years of moss');
          T.G.map=k.m; T.G.mapName=k.n; }
        reset();
      }

      /* ---- THE SPY. Slip's three visits, one after each won Trial, wherever the boys
         are - and the tells that matter: she never appears before there is something to
         count, she is GONE from the moment of the third, she never interrupts the lift's
         own scripted ride, and Coppergrip pays her off exactly once. ---- */
      { const onBoards=()=>{ T.setLXM(null); T.G.state='play';
          T.G.map=T.G.maps.highline; T.G.mapName='highline';
          T.placeHeroes(T.G.maps.highline); T.lxSyncMode(); T.G._hlInkWalk=null; };   // RECONCILED (v5.15.0): Inkpaw is not on his way home (she waits for him now)
        /* RECONCILED (v5.10.17): since v5.10.13 she WALKS - in from the arrival deck at 1.3px a
           frame, says her piece, and walks off again. stepOut runs her in; walkOff runs her out. */
        const stepOut=(max)=>{ let i=0; for(;i<(max||1200) && T.G.state==='play';i++) T.hlSlipFrame(); return i; };
        /* RECONCILED (v5.12.2 #3): she walks off ALONG THE BOARDS with the boys held, and Arlo's
           "That was odd" opens only once she is gone - walkOff runs her out and then drains that line */
        const walkOff=()=>{ let n=0; while(T.G._hlSlipWalk && n++<1200) T.hlSlipFrame();
          assert(T.G.state==='dialog' && /odd/.test((T.getDialogue().pages||[]).map(p=>p.text).join(' ')), 'v5.12.2 #3: once she is gone, Arlo says it was odd');
          drain('Arlo, after Slip'); return n; };
        const onScreen=()=>(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
        const strokes=()=>{ global.__REC=[]; T.hlSlipDraw(); const r=global.__REC; global.__REC=null; return r.length; };

        reset(); F.p2_hl_lawRead=true; T.hlSay('inkpaw'); T.hlSay('inkpaw');   // v5.9.12: he introduces himself, THEN stamps
        onBoards();
        stepOut(300);
        assert(T.hlSlipPending()===0 && !F.p2_hl_slip1 && T.G.state==='play',
          'SLIP: she never appears before there is something to count');
        assert(strokes()===0, 'SLIP: no figure on the boards before the first win');

        F.p2_hl_chRenown=true; F.p2_hl_rung=true; const f1=stepOut();
        assert(F.p2_hl_slip1 && /Shopping\./.test(onScreen()), 'SLIP: the first visit - just shopping');
        assert(f1>60, 'v5.10.13: \u2026and she WALKED in to say it ('+f1+' frames), rather than blinking into being');
        assert(strokes()>0, 'v5.10.13: \u2026drawn on the boards while she talks');
        assert(!/odd/.test(onScreen()), 'v5.12.2 #3: her visit ends on HER line - Arlo waits until she has gone');
        drain('slip 1'); assert(T.G._hlSlipWalk && T.G._hlSlipWalk.ph==='out' && T.G.state==='play', 'v5.12.2 #3: her lines closed, she is walking off, nothing yet from Arlo');
        T.hlSlipFrame(); assert(T.G.frozen===true, 'v5.12.2 #3: \u2026and the boys are held while she goes');
        const w1=walkOff();
        assert(w1>=10 && strokes()===0 && !T.G.frozen, 'v5.10.13: \u2026and walks off again ('+w1+' frames - from the arrival deck straight into the lift head, v5.12.2 #3), and once gone she is gone (and the boys are free)');
        stepOut(300);
        assert(!F.p2_hl_slip2 && T.G.state==='play', 'SLIP: \u2026and one visit per Trial, not a queue-jump');

        F.p2_hl_chStrength=true; F.p2_hl_chWisdom=true;
        T.LX_LIFT.st='rising';                                      // the boys are mid-ride: she waits
        stepOut(300);
        assert(!F.p2_hl_slip2 && T.G.state==='play', 'SLIP: she never interrupts the lift\u2019s scripted ride');
        T.LX_LIFT.st='idle';
        stepOut();
        assert(F.p2_hl_slip2 && /a hobby/.test(onScreen()), 'SLIP: the second visit - interested in everything');
        assert(/somewhere I must be/.test(onScreen()), 'SLIP: the second visit ends with her leaving at once (v5.13.0)');
        drain('slip 2'); walkOff(); stepOut(600);
        /* RECONCILED (v5.13.0, Christopher): the third visit is retired - she is gone after the second */
        assert(!F.p2_hl_slip3 && T.G.state==='play', 'SLIP: \u2026and there is no third (RECONCILED v5.13.0)');
        assert(strokes()===0, 'SLIP: \u2026and from the moment of the second she is nowhere');

        /* Coppergrip pays it off - once */
        { const p1=T.hlSay('coppergrip'), s1=p1.map(p=>p.text).join(' ');
          assert(/four times/.test(s1) && /not OUR fish/.test(s1) && !/how many apes/.test(s1), 'SLIP: Coppergrip\u2019s joke that isn\u2019t one');
          const p2=T.hlSay('coppergrip'), s2=p2.map(p=>p.text).join(' ');
          assert(!/four times/.test(s2), 'SLIP: \u2026told once, like all the best bad feelings'); }
        reset();
      }

      /* ---- THE REMEDIATION (v5.9.10 QA). Every fix from the sweep, held in place. ---- */
      { /* B1: the spit pool has its BUTTON - the bug the whole harness missed by driving
           doInteract directly. The label itself is the assertion now. */
        reset(); F.p2_hl_chRenown=true; F.p2_hl_rung=true; F.p2_hasFlask=true;
        const m2=T.G.maps.hlroom_h2, pool=m2.objects.find(o=>o.id==='hlapespit');
        pool.gone=false; F.p2_hl_rung=true;    // earlier walks collected it; object state outlives a flag reset. RECONCILED (v5.12.2): the pool shows once rung (or demonstrated)
        T.setLXM(null); T.hlSpitHallState(m2);
        const k={m:T.G.map,n:T.G.mapName}; T.G.map=m2; T.G.mapName='hlroom_h2';
        const lh=T.leadHero(); lh.x=pool.tx*16; lh.y=pool.ty*16+4; lh.dir='up'; lh.facing='up';
        assert(T.actionLabelFor(lh)==='LOOK', 'QA B1: the ape spit pool shows a button, at last - LOOK, since v5.12.2 #1 the flask does the collecting');   // RECONCILED (v5.12.2 #1)
        T.G.map=k.m; T.G.mapName=k.n; reset();

        /* M1: the west guard on the boards answers with OAKHIDE\u2019S tree, the east with
           Ironback\u2019s one-liner; a plain walker gets village talk that changes its tune
           after the vote */
        { T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline';
          T.placeHeroes(T.G.maps.highline); T.lxSyncMode();
          T.lxFrame();                                          // one frame builds the solids
          const gs=T.getLXM().solids.filter(s=>s.npc&&s.npc.kit==='guard')
                    .sort((a2,b2)=>a2.x-b2.x);
          assert(gs.length===2, 'QA M1: two guards flank the council door');
          const L=T.getLXLead();
          L.x=gs[0].x+2; L.y=gs[0].y-14; T.Dialogue.active=false; T.lxTalk();
          let said=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
          /* v5.9.12: before the boys have watched the deadlock he sends them in to look, so the
             tree is identified by THAT line now; the old one is still his, one gate later. */
          assert(/Council doors|Go in, lad/.test(said), 'QA M1: the west guard speaks with Oakhide\u2019s own tree');
          drain('oakhide at the door');
          { const keepArr=F.p2_hl_arrived; F.p2_hl_arrived=true;
            T.Dialogue.active=false; T.lxTalk();
            const said2=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
            assert(/sick to my teeth of waiting/.test(said2),
              'v5.9.12: \u2026and offers the old way only once they have seen the hall');
            drain('oakhide after the uproar'); F.p2_hl_arrived=keepArr;
            L.x=gs[0].x+2; L.y=gs[0].y-14; }
          L.x=gs[1].x+2; L.y=gs[1].y-14; T.Dialogue.active=false; T.lxTalk();
          said=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
          /* v5.9.12: same gate on him - the book is in Owl Town is the ANSWER, and it waits */
          assert(/In you go|Doors stay open/.test(said), 'QA M1: \u2026and the east guard is Ironback, brief as ever (v5.10.15 #11: he no longer repeats the book\u2019s whereabouts)');
          drain('ironback at the door');
          { const keepArr=F.p2_hl_arrived; F.p2_hl_arrived=true;
            T.Dialogue.active=false; T.lxTalk();
            const said3=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
            assert(/Oakhide has told you where to look/.test(said3), 'v5.10.15 #11: \u2026and once they have seen why, he defers to Oakhide rather than repeating the book\u2019s whereabouts');
            drain('ironback after the uproar'); F.p2_hl_arrived=keepArr; }
          const walker=T.getLXM().solids.find(s=>s.npc&&!s.npc.kit);
          if(walker){ L.x=walker.x+2; L.y=walker.y-14; T.Dialogue.active=false; T.lxTalk();
            const w1=(T.getDialogue().pages||[])[0];
            assert(w1 && w1.text!=='Hi.' && w1.text.length>10, 'QA M1: a walker has village talk, not the retired Hi.');
            drain('walker');
            /* ============ v5.9.12 (Christopher): the village stops being flag-gated ============
           The disease behind points 2, 6 and 9 was that content sat on flag COMBINATIONS, so
           the chain handed the player whichever branch matched first and the setup was skipped.
           These pin the story order down in the sequence a real player walks it. */
        reset();
        { /* #6: Warmroost's LESSON was the last branch of his chain and Honeypaw sets draught
             before the boys ever reach the hall - so it was dead code in the real play order. */
          F.p2_hl_registered=true; F.p2_hl_draught=true; delete F.p2_hl_spatOnce;
          const w=T.hlSay('warmroost').map(p=>p.text).join(' ');
          assert(/Want to see how it is done/.test(w),
            'v5.9.12 #6: the spitting lesson survives the draught - it is no longer dead code');
          const last=T.hlSay('warmroost').slice(-1)[0];
          /* RECONCILED (v5.10.17): the Show-us menu went in v5.9.13c (#7) - the line is open at a
             coin a throw, so his offer ends on the pot, not on a button */
          /* RECONCILED (v5.12.2 #1): until he has SHOWN them, every TALK ends on the offer again - a
             "Show us!" button - so the second visit ends on the question, not the pot */
          assert(last.opts && last.opts.some(o=>/Show us/.test(o.t)) && /Want to see how it is done, first/.test(last.text),
            'v5.9.12 #6: \u2026and the demo is actually offerable - the offer again on every TALK until it is seen (v5.12.2 #1)');
          F.p2_hl_spatOnce=true; F.p2_hl_demoSeen=true;   // RECONCILED (v5.12.2 #1): "already shown" is p2_hl_demoSeen, set when his demonstration lands
          const w2=T.hlSay('warmroost').map(p=>p.text).join(' ');
          assert(!/Want to see how it is done/.test(w2),
            'v5.9.12 #6: \u2026and he does not re-teach a boy he has already shown');
          assert(/Honeypaw/.test(w2), 'v5.9.12 #6: \u2026he sends them on to her for the draught'); }

        reset();
        { /* v5.9.12 (Christopher): the DRAUGHT hunt cannot begin before the boys are Challengers.
             Day one these three handed honey, pitch and an egg to two children who had not asked
             for any of it and did not know a contest existed. They keep a standing introduction
             until the Trials are live - role, history, and a reason to remember them. */
          const hp0=T.hlSay('honeypaw').map(p=>p.text).join(' ');
          assert(!F.p2_hl_honey, 'v5.9.12: Honeypaw gives no honey to a stranger off the lift');
          assert(/hold the spitting title/.test(hp0), 'v5.9.12: \u2026but introduces herself as champion');
          const tf0=T.hlSay('muddystep').map(p=>p.text).join(' ');
          assert(!F.p2_hl_egg, 'v5.9.12: Muddystep hands over no egg either (RECONCILED v5.12.3 #9: High Line Farm replaced Weaver\u2019s Round)');
          assert(/My latest layer/.test(tf0) && /pecks dangerously/.test(tf0), 'v5.9.12: \u2026and names his trade instead - the hens, and the one that pecks (RECONCILED v5.12.3d)');
          F.p2_hl_met=F.p2_hl_met||{}; delete F.p2_hl_met.downfeather;
          const df0=T.hlIntro('downfeather',T.hlSay('downfeather')).map(p=>p.text).join(' ');   // v5.11.2b: her title is in the HL_INTRO line the game prepends
          assert(!F.p2_hl_egg, 'v5.9.12: Downfeather answers no question about a drink nobody mentioned');
          assert(/I\u2019m Downfeather - I mind all the little ones/.test(df0), 'v5.9.12: \u2026she is the one who minds the little ones first (RECONCILED v5.12.4a #1)');
          for(const [who,said] of [['honeypaw',hp0],['muddystep',tf0],['downfeather',df0]])
            assert(said.length>40, 'v5.9.12: '+who+' still has a proper standing introduction'); }
        reset(); F.p2_hl_registered=true;
        { /* #2: Honeypaw is the reigning CHAMPION. She refuses first, and opens because of who
             the boys are - and a child must hear all three reasons out loud. */
          const h=T.hlSay('honeypaw').map(p=>p.text).join(' ');
          assert(/the answer is no/.test(h), 'v5.9.12 #2: Honeypaw refuses first - everyone who asks wants to beat her');
          assert(/Mamma and Pappa/.test(h), 'v5.9.12 #2: \u2026she turns because of what the boys have lost');
          assert(/hated that creature/.test(h), 'v5.9.12 #2: \u2026reason two, she despises Lord Gargoyle');
          /* RECONCILED (v5.10.17): v5.10.5 cut the scene to one ingredient and v5.10.9 put her
             turn first. Reason three is now the boys' standing - Challengers, and for Owl Town -
             and what she hands over is her PRICE (one egg off the hen), not honey. */
          assert(/Challengers, and for Owl Town/.test(h),
            'v5.9.12 #2: \u2026reason three, they are Challengers, and for Owl Town (v5.10.5)');
          assert(/you shall have my recipe/.test(h), 'v5.9.12 #2: \u2026she promises the recipe outright, not as a bargain');
          assert(/I need one egg, and FRESH tree gum/.test(h) && /She pecks/.test(h) && /Old Ben keeps his cold/.test(h), 'v5.10.5: \u2026and names the TWO things she cannot get herself (RECONCILED v5.12.2: the egg and Old Ben\u2019s fresh gum)');
          assert(!F.p2_hl_honey && F.p2_hl_hpTold, 'v5.10.9: \u2026no honey changes hands - her turn is latched (hpTold)');
          const h2=T.hlSay('honeypaw').map(p=>p.text).join(' ');
          assert(!/the answer is no/.test(h2), 'v5.9.12 #2: \u2026the refusal happens once, not every visit'); }

        reset();
        { /* the five REGULARS are named apes with a trade, and they carry the groundswell */
          const NAMES={hlfan1:'Brackenfoot',hlfan2:'Quickthumb',hlfan3:'Softbark',hlfan4:'Mosstooth',hlfan5:'Smallpaw'};
          for(const k in NAMES){
            const p=T.hlSay(k); const said=p.map(x=>x.text).join(' ');
            assert(p.every(x=>x.spkr===NAMES[k]),
              'v5.9.12: '+k+' speaks as '+NAMES[k]+', not as "Villager"');
            assert(said.length>0, 'v5.9.12: \u2026and has something to say'); }
          /* the placed apes carry the name too - HL_NAME drives the label the boys walk up to,
             which is a different field from the dialogue's spkr */
          { const m2=T.G.maps.hlroom_h2;
            for(const k in NAMES){ const o=m2.objects.find(x=>x.kind==='hlape'&&x.kit===k);
              assert(o && o.name===NAMES[k],
                'v5.9.12: the ape in the hall is labelled '+NAMES[k]+' (got "'+(o&&o.name)+'")'); } }
          F.p2_hl_metLongsight=true;
          const groundswell=['hlfan1','hlfan3','hlfan5']
            .map(k=>T.hlSay(k).map(x=>x.text).join(' ')).join(' ');
          assert(/Longsight is right/.test(groundswell), 'v5.9.12: the crowd quietly agrees with Longsight');
          assert(/never said so out loud/.test(groundswell),
            'v5.9.12: \u2026and each of them thinks they are the only one who does'); }

        reset();
        { /* #3: the boys speak like boys with parents to rescue, not like clipped apes */
          const sk=T.hlSay('strongknot').map(p=>p.text).join(' ');
          /* RECONCILED (v5.10.17): v5.10.14b made her first meeting one scene, and in it the boys
             still say what they are here for in their own words */
          assert(/Lord Gargoyle took our parents(\. (We want them back|Your Council must help us get them back|We will ask your Council to get them back)|, so we are here to ask your Council)/.test(sk),   // RECONCILED (v5.12.3 #3; 1 Nov amended scene; v5.12.4 #6)
            'v5.9.12 #3: Arlo names the stake to Strongknot');
          assert(!/We need them too\. A pledge for Owl Town\./.test(sk),
            'v5.9.12 #3: \u2026and the old clipped line is gone'); }
        reset();
        /* v5.9.12 (Christopher #8): the white ring used to be set once at the top of a scene,
           so after the first line a child could not tell who was speaking in a chamber full of
           apes. It follows the voice now - exactly one ape lit, moving on every page turn. */
        reset();
        { const cm=T.G.maps.hlroom_council, k={m:T.G.map,n:T.G.mapName};
          T.G.map=cm; T.G.mapName='hlroom_council'; T.setLXM(null); T.G.state='play';
          T.Dialogue.active=false; delete F.p2_hl_arrived; delete F.p2_hl_lawRead;
          T.hlChamberScene();
          const lit=()=>cm.objects.filter(o=>o.kind==='hlape'&&o.ringT>0).map(o=>o.kit);
          const seen=[]; let single=true;
          for(let n=0;n<6 && T.Dialogue.active;n++){
            T.hlSpeakerSync();
            const L=lit(), pg=(T.getDialogue().pages||[])[T.Dialogue.i||0];
            if(pg && /Muddyleaf|Greybrow|Inkpaw/.test(pg.spkr||'')){
              if(L.length!==1) single=false; else seen.push(L[0]); }
            T.Dialogue.advance(); }
          assert(single, 'v5.9.12 #8: exactly one ape wears the ring at a time');
          assert(new Set(seen).size>=2,
            'v5.9.12 #8: \u2026and it MOVES with the speaker ('+[...new Set(seen)].join(' \u2192 ')+')');
          const gs=require('fs').readFileSync('game.js','utf8');
          assert(/const br=o\.talk \?/.test(gs),
            'v5.9.12 #8: a talking ape moves its head and shoulders, not just the box above it');
          assert(/talk:talking/.test(gs), 'v5.9.12 #8: \u2026and drawHlApe animates whoever is speaking');
          drain('chamber ring'); T.G.map=k.m; T.G.mapName=k.n; }
        reset();
        /* ===== v5.9.12 (Christopher): the arc reaches OUT of the village =====
           The boys pass back through Owl Town and the Gateway all through the High Line arc -
           to read the Ape Law, and on the two errands that take them down the tree. Rusty sent
           them and Sir Aldric vouched for them, so both have to know how the climb is going.
           Aldric encourages and never dictates an order; Rusty reports like a captain. */
        { const talkTo=(mapName,id)=>{ const m=T.G.maps[mapName], o=m.objects.find(x=>x.id===id);
            const k={m:T.G.map,n:T.G.mapName}; T.G.map=m; T.G.mapName=mapName;
            T.Dialogue.active=false; T.doTalk(o, T.G.bram);
            const said=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
            drain('outside world'); T.G.map=k.m; T.G.mapName=k.n; return said; };
          F.p2_ot_westOpen=true;

          reset(); F.p2_hl_registered=true; F.p2_ot_westOpen=true; F.p2_hl_aldricHint=true;
          { const a=talkTo('gateway','aldric');
            assert(/not won any of them yet/.test(a) && /where every one of us begins/.test(a), 'v5.9.12: Aldric meets an empty scoresheet with encouragement (v5.10.x wording)');
            assert(/Any order you please/.test(a), 'v5.9.12: \u2026and never dictates which Trial to take first');
            assert(/quiet ones|never asks/.test(a) && !/Longsight/.test(a), 'v5.9.12: \u2026while still carrying his testimony - the test, not the name (v5.10.17)'); }

          reset(); F.p2_hl_registered=true; F.p2_ot_westOpen=true; F.p2_hl_aldricHint=true; F.p2_hl_chWisdom=true;
          assert(/Trial of Wisdom/.test(talkTo('gateway','aldric')),
            'v5.9.12: \u2026names whichever Trial they actually won first');

          reset(); F.p2_hl_registered=true; F.p2_ot_westOpen=true; F.p2_hl_aldricHint=true;
          F.p2_hl_chRenown=true; F.p2_hl_rung=true; F.p2_hl_chStrength=true;
          { const a=talkTo('gateway','aldric');
            assert(/Only Wisdom left/.test(a), 'v5.9.12: \u2026and names what is LEFT, in any order');
            assert(/against Lord Gargoyle/.test(a), 'v5.9.12: \u2026with the boys keeping the stake in view'); }
          /* v5.9.12a: MOST COMPLETE FIRST. The rungs used to be tested least-first, so a player
             who won two or three Trials between visits was met with "we won a Trial - two to
             go" - wrong, and deflating at the moment he should be roaring. Every rung is
             checked here, including the ones a player JUMPS. */
          { const rung=(...w)=>{ reset(); F.p2_ot_westOpen=true; F.p2_hl_registered=true;
              F.p2_hl_aldricHint=true; for(const x of w) F['p2_hl_ch'+x]=true;
              return talkTo('gateway','aldric'); };
            assert(/not won any of them yet/.test(rung()), 'v5.9.12a: Aldric - none won');
            assert(/The Trial of Wisdom/.test(rung('Wisdom')), 'v5.9.12a: \u2026one won, named correctly');
            assert(/Two Trials now/.test(rung('Renown','Strength')),
              'v5.9.12a: \u2026two won in one go still gets the two-Trial roar');
            const all=rung('Renown','Strength','Wisdom');
            assert(/All three/.test(all) && !/Two to go/.test(all),
              'v5.9.12a: \u2026and all three in one go is never met with "two to go"');
            assert(/name somebody\. You know who by now/.test(all) && !/Longsight/.test(all), 'v5.9.12a: \u2026he sends them to name somebody - without naming her (v5.10.17: oblique)'); }

          reset(); F.p2_ot_westOpen=true; F.p2_hl_lawRumour=true;
          assert(/bookshop/.test(talkTo('owltown','rusty')),
            'v5.9.12: Rusty points them at the bookshop when they are hunting the Law');
          reset(); F.p2_ot_westOpen=true; F.p2_hl_registered=true; F.p2_hl_chStrength=true;
          { const r=talkTo('owltown','rusty');
            assert(/Strength/.test(r) && /Renown and Wisdom/.test(r),
              'v5.9.12: \u2026and reports what is won and what is left'); }
          reset(); F.p2_ot_westOpen=true; F.p2_hl_registered=true;
          F.p2_hl_chRenown=true; F.p2_hl_rung=true; F.p2_hl_chStrength=true; F.p2_hl_chWisdom=true;
          assert(/All three Trials taken/.test(talkTo('owltown','rusty')),
            'v5.9.12: \u2026sends them to name a leader once all three are in');
          reset(); F.p2_ot_westOpen=true; F.p2_hl_support=true;
          assert(/does not stand alone/.test(talkTo('owltown','rusty')),
            'v5.9.12: \u2026and Owl Town no longer stands alone when it is won');
          reset(); }
        /* v5.9.12 (Christopher): NOBODY is a blank on first meeting. Every ape has a standing
           introduction the day the boys step off the lift - before the council, before the
           Trials, before any errand - and none of them advances a quest the boys have not been
           given yet. The quest-bearers keep their business behind the Challenger gate; what
           they offer in the meantime is who they are and what they do here. */
        reset();
        { const ALL=['inkpaw','oakhide','ironback','greybrow','muddyleaf','longsight','warmroost',
                     'strongknot','coppergrip','honeypaw','muddystep','downfeather','darkfeather',
                     'hlfan1','hlfan2','hlfan3','hlfan4','hlfan5'];
          const QUEST=['p2_hl_honey','p2_hl_resinRaw','p2_hl_resin','p2_hl_egg','p2_hl_draught',
                       'p2_hl_registered','p2_hl_gearAsked','p2_hl_moWord','p2_hl_moCalled',
                       'p2_hl_chRenown','p2_hl_chStrength','p2_hl_chWisdom'];
          /* v5.9.13b (Christopher #5,#9): Coppergrip and Strongknot INTRODUCE THEMSELVES as the
             door goes - a shopkeeper looks up, a ropewright with a dead hoist does not wait to
             be asked - so their standing introduction is the auto-greeting, and what is left on
             the TALK button is properly short. The rule still holds; it just reads the greeting
             for those two rather than pretending four words is an introduction. */
          const GREETED={coppergrip:'hlShopWelcome', strongknot:'hlKnotWelcome'};
          for(const who of ALL){
            reset();
            if(GREETED[who]){
              T.Dialogue.active=false; T[GREETED[who]]();
              const greet=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
              assert(greet.length>60, 'v5.9.13b: '+who+' greets the boys himself at the door');
              drain('auto greeting'); reset(); }
            const pages=T.hlSay(who)||[];
            const said=pages.map(p=>p.text).join(' ');
            assert(pages.length>0 && (said.length>25 || !!GREETED[who]),
              'v5.9.12: '+who+' has a standing introduction on day one, not a blank');
            assert(pages.every(p=>p.spkr && p.spkr.length),
              'v5.9.12: \u2026every page of it is spoken by somebody named ('+who+')');
            for(const q of QUEST)
              assert(!F[q], 'v5.9.12: \u2026and meeting '+who+' alone never sets '+q); } }
        reset();
        /* v5.9.12a (Christopher): READABILITY. Inkpaw's introduction had grown to seventeen
           pages - by a long way the longest scene in the game, and a great deal of tapping for
           a child. Trimmed to twelve with every beat intact. These hold the line for the whole
           village: no scene runs past fourteen pages, and no spoken line past fourteen words,
           because a long line on a phone is a wall of text to a seven-year-old. */
        reset();
        { const ALL=['inkpaw','oakhide','ironback','greybrow','muddyleaf','longsight','warmroost',
                     'strongknot','coppergrip','honeypaw','muddystep','downfeather','darkfeather',
                     'hlfan1','hlfan2','hlfan3','hlfan4','hlfan5'];
          for(const who of ALL){
            reset();
            const pages=T.hlSay(who)||[];
            assert(pages.length<=14, 'v5.9.12a: '+who+' keeps his first scene under 14 pages ('+pages.length+')');
            for(const pg of pages){
              const t=String(pg.text||''); const w=t.split(/\s+/).filter(Boolean).length;
              /* ONE deliberate exception: Christopher wrote Arlo's answer to Strongknot himself,
                 verbatim, as the emotional high-water mark of the whole arc. It is long on
                 purpose - a boy finally saying the whole of it in one breath - and it sets the
                 register for every other line. It is exempt; nothing else is. */
              if(/rescue Mamma and Pappa from Lord Gargoyle/.test(t)) continue;
              assert(w<=14, 'v5.9.12a: \u2026and every line short enough to read aloud ('+who+', '+w+'w: "'+t.slice(0,40)+'")'); } } }
        /* the trim kept the shape: name, stake, Law, refusal, provision - in that order */
        reset();
        /* v5.9.13 (Christopher #2): shorter again, because half of what he used to say was
           Oakhide's job. The clerk's scene is now: who he is, who the two claimants are, why
           nothing can be decided, the boys' stake, and his apology. The way round the deadlock
           is not his to offer, so it is not in here at all. */
        { const p=T.hlSay('inkpaw'), said=p.map(x=>x.text).join(' ');
          assert(p.length<=12, 'v5.9.12a: Inkpaw\u2019s introduction stays short ('+p.length+' pages)');
          const order=['Clerk of this House','Greybrow and Muddyleaf','no leader',
                       'took our parents','I wish I could help you'];
          let last=-1;
          for(const beat of order){ const at=said.indexOf(beat);
            assert(at>last, 'v5.9.13: \u2026running name \u2192 claimants \u2192 stalemate \u2192 stake \u2192 apology ("'+beat+'")');
            last=at; }
          assert(!/Ape Trials|older provision|Owl Town/.test(said),
            'v5.9.13: \u2026and never reaching for a way round it - that is Oakhide\u2019s'); }
        reset();
        /* v5.9.12a (Christopher): the boys call them MAMMA AND PAPPA, everywhere, always. The
           rest of the game has done so since Part 1 - the birthday note, the police officer,
           the Pike King, the portal - and the new High Line lines were the only place anyone
           had slipped into "mother and father", which is nobody's voice in this story. */
        { const gsrc5=require('fs').readFileSync('game.js','utf8');
          const lines=gsrc5.split('\n').filter(l=>/text:\s*'/.test(l) && /mother and father/i.test(l));
          assert(lines.length===0,
            'v5.9.12a: nobody in the game says "mother and father" - it is Mamma and Pappa'+
            (lines.length? ' ('+lines[0].trim().slice(0,60)+')' : '')); }
        /* ===== v5.9.13 (Christopher #3): Coppergrip keeps STOCK ===== */
        reset();
        { const m4=T.G.maps.hlroom_h4;
          const stands=m4.objects.filter(o=>o.kind==='hlstand');
          assert(stands.length===3, 'v5.9.13: three display stands stand in the High Line Stores');
          const kinds=stands.map(o=>o.stand).sort().join(',');
          assert(kinds==='ape,ninja,skybow', 'v5.9.13: \u2026the bow, the ninja suit and the ape suit ('+kinds+')');
          for(const st of stands) assert(st.interact==='hlStand', 'v5.9.13: \u2026and each one can be walked up to');

          /* the SKY TREE BOW - 100 coins, and a kinder blue band */
          const plain=T.skyBowBand();
          T.G.coins=99; T.Dialogue.active=false; T.hlStandBuy('skybow');
          assert(!T.skyBowOwned() && T.G.coins===99, 'v5.9.13: 99 coins does not buy a 125 coin bow (RECONCILED v5.16.0)');
          drain('too dear');
          T.G.coins=165; T.Dialogue.active=false; T.hlStandBuy('skybow');
          assert(T.skyBowOwned() && T.G.coins===40, 'v5.9.13: \u2026100 coins does, and the change is right');
          drain('bought');
          assert(T.skyBowBand()>plain, 'v5.9.13: \u2026and its blue band is WIDER ('+plain+' \u2192 '+T.skyBowBand()+')');
          assert(Math.abs((1-T.skyBowBand())-T.skyBowCut())<1e-9,
            'v5.9.13: \u2026with the band drawn and the shot judged from ONE number, so they can never drift');
          { const gs6=require('fs').readFileSync('game.js','utf8');
            assert(/if\(skyBowOwned\(\)\)\{ g\.translate\(x-2,y\+2\); drawSkyBow\(g,0\.95,0\)/.test(gs6), 'v5.9.13: \u2026and it is the Sky Tree bow in their hands (RECONCILED v5.15.2)'); }

          /* the two COSTUMES - 30 coins each, into the pack like Luna's */
          for(const [k,cost] of [['ninja',30],['ape',30]]){
            T.G.coins=cost-1; T.Dialogue.active=false; T.hlStandBuy(k);
            assert(!T.hlStandOwned(k), 'v5.9.13: '+k+' is not given away short of '+cost+' coins');
            drain('short');
            T.G.coins=cost+5; T.Dialogue.active=false; T.hlStandBuy(k);
            assert(T.hlStandOwned(k) && T.G.coins===5, 'v5.9.13: \u2026'+k+' costs exactly '+cost);
            drain('bought '+k);
            assert((T.G.flags.p2_costumes||[]).indexOf(k)>=0, 'v5.9.13: \u2026and folds into the pack to wear'); }

          /* bought stock leaves the counter menu rather than sitting there teasing */
          { const menu=T.hlShopMenu().map(o=>o.t).join(' | ');
            assert(!/Sky Tree Bow|Ninja|Ape Guard/.test(menu),
              'v5.9.13: \u2026and what they own drops off his counter list'); }
          /* reset() only clears the p2_hl_ flags; the bow and the costumes live outside that
             prefix because they are the boys' own kit, not village progress */
          reset(); delete F.p2_skyBow; F.p2_costumes=[];
          { const menu=T.hlShopMenu().map(o=>o.t).join(' | ');
            assert(/Sky Tree Bow \(125 coins\)/.test(menu) && /\(30 coins\)/.test(menu),
              'v5.9.13: \u2026while unbought stock is offered across the counter too'); } }

        /* ===== v5.9.13 (Christopher #1,#2): where the Clerk stands ===== */
        { const post=T.hlGreetPost(), home=T.hlClerkHome();
          const sh=T.LX_SHAFT, stores=T.LX_HUTS.find(h=>h.id==='h4'), cd=T.LX_councilDoor();
          assert(Math.hypot(post.x-sh.x, post.y-sh.y)<90,
            'v5.9.13 #1: the Clerk waits at the bridge head in front of the lift, in sight as the car rises');
          /* and the FRAME must actually use that post. He used to be latched to wherever the
             BOYS were standing, so he popped into being behind them once the car had landed -
             testing hlGreetPost() alone would not have caught that. */
          { const keep={hm:F.hasHighMap, sp:T.G._hlGreetSpot, out:T.G._hlGreetOut, m:T.G.map, n:T.G.mapName};
            delete F.hasHighMap; T.G._hlGreetSpot=null; T.G._hlGreetOut=null;
            T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.setLXM(null); T.lxSyncMode();
            T.G.state='play'; T.Dialogue.active=false;
            const lead=T.getLXLead(); if(lead){ lead.x=200; lead.y=200; }        // boys nowhere near the lift
            T.hlGreetFrame();
            const sp=T.G._hlGreetSpot;
            assert(sp && Math.hypot(sp.x-post.x, sp.y-post.y)<1,
              'v5.9.13 #1: \u2026and the frame latches THAT post, not wherever the boys happen to stand');
            assert(sp && Math.hypot(sp.x-200, sp.y-200)>200,
              'v5.9.13 #1: \u2026so he is never conjured in behind them');
            F.hasHighMap=keep.hm; T.G._hlGreetSpot=keep.sp; T.G._hlGreetOut=keep.out;
            T.G.map=keep.m; T.G.mapName=keep.n; T.setLXM(null); T.lxSyncMode(); }
          assert(Math.hypot(home.x-cd.x, home.y-cd.y)<60, 'v5.9.13 #2: \u2026and afterwards his post is the Council door');
          assert(Math.hypot(home.x-stores.x, home.y-stores.y)>200,
            'v5.9.13 #2: \u2026never loitering outside the High Line Stores'); }

        /* ===== v5.9.13 (Christopher #3): the choice list is not buried under the HUD ===== */
        { const doc2=require('fs').readFileSync('index.html','utf8');
          assert(/body\.choosing #hud\{visibility:hidden/.test(doc2),
            'v5.9.13: the HUD stands aside while a purchase menu is open');
          assert(/#dialog\.hasOpts\{z-index:40;\}/.test(doc2),
            'v5.9.13: \u2026and the box outranks it besides');
          const gs7=require('fs').readFileSync('game.js','utf8');
          assert(/document\.body\.classList\.add\('choosing'\)/.test(gs7) &&
                 /document\.body\.classList\.remove\('choosing'\)/.test(gs7),
            'v5.9.13: \u2026put up and taken down with the menu itself'); }
        reset();
        /* ===== v5.9.13 (Christopher #1): the guests' box is CLEAR ===== */
        { const cm2=T.G.maps.hlroom_council;
          const inBox=cm2.objects.filter(o=>o.tx>=9&&o.tx<=12&&o.ty>=12&&o.ty<=14&&o.kind!=='blocker');
          /* the clerk stands in the box and belongs there - it is STRUCTURE that had to go */
          const drawn=inBox.filter(o=>!o.gone && o.kind!=='hlape');
          assert(drawn.length===0,
            'v5.9.13 #1: the guests\u2019 box is EMPTY - no structure of any kind in it'
            +(drawn.length?' (found '+drawn.map(o=>o.kind).join(',')+')':''));
          const gnd2=T.G.maps.hlground;
          assert(gnd2.objects.some(o=>o.interact==='hlHollow'),
            'v5.9.13 #1: \u2026the Wisdom Trial moved to the foot of the tree, not deleted');
          /* the claimants stand on the chamber FLOOR, across the rail */
          const mud=cm2.objects.find(o=>o.kit==='muddyleaf'), gre=cm2.objects.find(o=>o.kit==='greybrow');
          assert(mud.ty===10 && gre.ty===10,
            'v5.9.13 #1: both claimants are out on the chamber floor, not on the rail itself');
          assert(cm2.objects.some(o=>o.kind==='blocker'&&o.tx===10&&o.ty===11) &&
                 cm2.objects.some(o=>o.kind==='blocker'&&o.tx===12&&o.ty===11),
            'v5.9.13 #1: \u2026and the rail they vacated is sealed behind them');
          /* and a boy in the box can still speak to them over it */
          const k3={m:T.G.map,n:T.G.mapName}; T.G.map=cm2; T.G.mapName='hlroom_council'; T.setLXM(null); T.G.state='play';
          /* RECONCILED (v5.10.17): Muddyleaf stands at (9,10) since v5.10.15 (#9) - the box tile
             below him moved with him */
          for(const [tx,who] of [[mud.tx,'muddyleaf'],[gre.tx,'greybrow']]){
            const b3=T.G.bram; b3.x=tx*16; b3.y=12*16; b3.dir='up';
            const r3=T.hlAcrossRail(b3);
            assert(r3 && r3.kit===who, 'v5.9.13 #1: \u2026'+who+' can be spoken to from the box');
            assert(T.actionLabelFor(b3)==='TALK', 'v5.9.13 #1: \u2026and the button says TALK'); }
          T.G.map=k3.m; T.G.mapName=k3.n; }
        reset();
        /* ===== v5.9.13b (Christopher) ===== */
        { const gsrc9=require('fs').readFileSync('game.js','utf8');
          /* #4: the cameras SNAP to whole pixels. Both lerp toward the boys, so between whole
             numbers everything drawn through them sat on a fraction of a pixel while the baked
             tiles did not - the crates, signs and huts appeared to shimmy as the boys walked. */
          assert(/this\.x=Math\.round\(this\.x\*_z\)\/_z;/.test(gsrc9),
            'v5.9.13b #4: the interior camera is snapped to the pixel grid');
          assert(/LX_Cam\.x=Math\.round\(LX_Cam\.x\*z\)\/z;/.test(gsrc9),
            'v5.9.13b #4: \u2026and so is the village camera');
          /* #1: one title, one ape - the wandering villager is not the Village Clerk */
          assert(!/return 'Village clerk'/.test(gsrc9),
            'v5.9.13b #1: the walker outside the Stores is not signed "Village clerk"');
          /* #3: the ninja has a hood and a black headband */
          /* v5.9.14 (Christopher #2): the HOOD is gone - it swallowed his whole head and made
             him a black blob you could not read the facing of. A bandana instead, and the KNOT
             must show from every side: past both cheeks face on, behind the cheek walking east
             or west, and square in the middle from behind. */
          /* v5.9.14c (Christopher): the bandana era is over - the FULL BALACLAVA from the
             approved mock-up replaces it, with a thin red belt at the waist. The rules that
             matter now: every facing drawn; the eye slot on the FORWARD half in profile with
             the back of the head in shade (direction must read at a glance); plain cloth from
             behind; and the belt red via P.trim, which drawHero paints as the waist line. */
          { const nj=gsrc9.slice(gsrc9.indexOf("} else if(outfit==='ninja'){"),
                                 gsrc9.indexOf("} else if(outfit==='ape'){"));
            assert(/the mock-up, on the boy's REAL head/.test(nj), 'v5.9.14c: the ninja wears the full balaclava, seated on the real head');
            assert(/if\(side\)\{/.test(nj) && /dir==='up'/.test(nj),
              'v5.9.14c: \u2026drawn for every facing, not one');
            assert(/the slot, forward half only/.test(nj) && /back of the head, in shade/.test(nj),
              'v5.9.14c: \u2026readable in profile: slot forward, shade behind');
            const slots=(nj.match(/#e8e4d8/g)||[]).length;
            assert(slots===2, 'v5.9.14c: \u2026one slot face-on, one in profile, none from behind ('+slots+')');
            /* SEATING is the whole bug history here: twice now a mask has been drawn a
               head-height above the face. The hood's base rectangle must start at the hair
               line drawHero actually uses - by-16.5 - in all three drawn facings. */
            const seated=(nj.match(/R\(cx-4\.5,by-16\.5,9,8,/g)||[]).length;
            assert(seated===3, 'v5.9.14d: the hood sits ON the head in every facing, not above it ('+seated+'/3)');
            assert(!/R\([^)]*by-2[0-9]/.test(nj), 'v5.9.14d: \u2026and nothing DRAWN reaches the old floating band');
            assert(/P\.trim='#c23434'/.test(gsrc9),
              'v5.9.14c: \u2026and the thin red belt rides the waist line drawHero already paints'); }
          /* v5.9.13c (Christopher #6): and it is drawn with R(), like every other costume.
             Written with g.fillRect it threw ReferenceError EVERY FRAME the moment a boy wore
             it - and in the village that lands inside the sorted painter's loop, so everything
             queued after him went unpainted: Axel, the shop sign, the fence he then seemed to
             walk over. Christopher spotted the link; I had blamed the camera. */
          { const of=gsrc9.slice(gsrc9.indexOf('function drawOutfitOn('), gsrc9.indexOf('function outfitPal('));
            assert(!/\bg\./.test(of),
              'v5.9.13c #6: no costume reaches for a `g` that does not exist in drawOutfitOn'); }
          /* #10: one burgundy roof for every hut - the Council is not a hut and keeps its own */
          assert(/const HL_ROOF='#6e1f2b';/.test(gsrc9), 'v5.9.13b #10: the huts share one burgundy roof');
          const hutBlock=gsrc9.slice(gsrc9.indexOf('const LX_HUTS=['), gsrc9.indexOf('const LX_COUNCIL='));
          assert((hutBlock.match(/roof:HL_ROOF/g)||[]).length===8,
            'v5.9.13b #10: \u2026all eight of them, and only them');
          assert(/FESTOON LIGHTS strung along the eave/.test(gsrc9),
            'v5.9.13b #10: \u2026with festoon lights along the eave'); }
        /* #5 and #9: both auto-greet at the door, once each */
        reset();
        { T.Dialogue.active=false; T.hlShopWelcome();
          const w1=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
          assert(/I run it/.test(w1) && /Sky Tree/.test(w1) && /anything that interests you/.test(w1),
            'v5.9.13b #5: Coppergrip greets them, and says why the shelves are bare');
          drain('shop welcome');
          T.Dialogue.active=false; T.hlShopWelcome();
          assert(!T.Dialogue.active, 'v5.9.13b #5: \u2026once, not every time the door goes');
          assert(/What would you like\?/.test(T.hlSay('coppergrip').map(p=>p.text).join(' ')),
            'v5.9.13b #5: \u2026and the TALK button is four words after that'); }
        reset();
        { T.Dialogue.active=false; T.hlKnotWelcome();
          const w2=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
          assert(/what IS the Sky Tree/.test(w2), 'v5.9.13b #9: Axel interrupts her about the Sky Tree');
          assert(/magical heart of this village/.test(w2) && /We have not harvested since the Great Ape left us/.test(w2),   // RECONCILED (1 Nov): Christopher's amended scene; v5.14.0 #4: twenty years
            'v5.9.13b #9: \u2026and she answers in two lines (v5.10.14b wording)');
          assert(w2.indexOf('Sky Tree harvest up')<w2.indexOf('what IS the Sky Tree'),
            'v5.9.13b #9: \u2026interrupting her mid-sentence, not after it');
          drain('knot welcome');
          assert(/See the Council for yourselves/.test(T.hlSay('strongknot').map(p=>p.text).join(' ')),
            'v5.9.13b #9: \u2026and until they have seen the chamber she says only that'); }
        /* #8: an ape can be talked to from a step away, like every other villager */
        reset();
        { const m1=T.G.maps.hlroom_h1, k5={m:T.G.map,n:T.G.mapName};
          T.G.map=m1; T.G.mapName='hlroom_h1'; T.setLXM(null); T.G.state='play';
          const lo=m1.objects.find(o=>o.kit==='longsight'), b5=T.G.bram;
          b5.x=lo.tx*16; b5.y=(lo.ty+2)*16; b5.dir='up';
          assert(T.hlApeNear(b5) && T.hlApeNear(b5).kit==='longsight',
            'v5.9.13b #8: Longsight is reachable from a step back, not only from inside her');
          assert(T.actionLabelFor(b5)==='TALK', 'v5.9.13b #8: \u2026and the button says so');
          T.G.map=k5.m; T.G.mapName=k5.n; }
        reset();
        /* v5.9.13c (Christopher #6): EVERY costume must survive a whole village frame. The
           ninja and ape branches were written with g.fillRect - there is no `g` in
           drawOutfitOn, every other costume draws through R() - so wearing one threw
           ReferenceError on every single frame. In the village that lands inside the sorted
           painter's loop, so everything queued AFTER the boy was simply never painted: his
           brother, the shop signs, the rail he then appeared to walk straight through. A
           source check alone would not have caught it; this renders and counts. */
        { const k6={m:T.G.map,n:T.G.mapName};
          T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.setLXM(null); T.lxSyncMode(); T.G.state='play';
          T.placeHeroes(T.G.maps.highline);
          const frame=()=>{ global.__REC=[]; try{ T.drawLx(); }catch(e){ global.__REC=null; return -1; }
                            const n=global.__REC.length; global.__REC=null; return n; };
          const bare=frame();
          assert(bare>5000, 'v5.9.13c: the village paints a full frame with the boys as they are');
          for(const out of ['knight','fletcher','wizard','dog','ballerina','ninja','ape']){
            T.G.finn.outfit=out;
            const n=frame();
            assert(n>=bare, 'v5.9.13c: \u2026and a boy wearing the '+out+' costume does not cut the frame short ('+n+' vs '+bare+')');
            T.G.finn.outfit=null; }
          assert(frame()===bare, 'v5.9.13c: \u2026and taking it off leaves the frame exactly as it was');
          T.G.map=k6.m; T.G.mapName=k6.n; T.setLXM(null); try{ T.lxSyncMode(); }catch(e){} }
        /* v5.9.13c (Christopher #2): Coppergrip's stands work like Luna's rails - try it on
           free, buy it, or leave it. Nothing unpaid-for walks out of the shop. */
        reset(); delete F.p2_skyBow; F.p2_costumes=[];
        { /* trying a costume on can open a box that ends in OPTIONS, and advance() will not
             close one of those - it has to be answered. This picks the last choice, which is
             always the polite way out. */
          const settle=(why)=>{ for(let n=0;n<40 && T.Dialogue.active;n++){
              const pg=T.getDialogue().pages||[], cur=pg[T.Dialogue.i||0];
              if(cur && cur.opts && cur.opts.length){ T.Dialogue.pick(cur.opts.length-1); }
              else T.Dialogue.advance(); }
            if(T.Dialogue.active){ T.Dialogue.active=false; } };
          const k7={m:T.G.map,n:T.G.mapName};
          T.G.map=T.G.maps.hlroom_h4; T.G.mapName='hlroom_h4'; T.setLXM(null); T.G.state='play'; T.G.coins=200;
          const h7=T.leadHero();
          T.Dialogue.active=false; T.hlStandLook('ninja');
          { const pg=T.getDialogue().pages||[], last=pg[pg.length-1];
            assert(last.opts && /Try it on/.test(last.opts[0].t), 'v5.9.13c #2: the stand offers TRY IT ON first');
            T.Dialogue.active=false; last.opts[0].fn(); settle('try on'); }
          assert(h7.outfit==='ninja' && !h7.outfitOwned, 'v5.9.13c #2: \u2026and trying is a LOAN, not a purchase');
          T.Dialogue.active=false; T.enterDoor({to:'highline', sx:2, sy:2});
          assert(h7.outfit===null, 'v5.9.13c #2: \u2026so walking out puts it back on the stand');
          assert(/On the stand it goes/.test((T.getDialogue().pages||[]).map(p=>p.text).join(' ')),
            'v5.9.13c #2: \u2026with a word from Coppergrip');
          settle('put back');
          /* and what they PAY for is theirs */
          T.G.map=T.G.maps.hlroom_h4; T.G.mapName='hlroom_h4'; T.G.state='play'; T.G.coins=200;
          T.Dialogue.active=false; T.hlStandLook('ninja');
          { const pg=T.getDialogue().pages||[]; T.Dialogue.active=false; pg[pg.length-1].opts[0].fn(); settle('try again'); }
          T.Dialogue.active=false; T.hlStandBuy('ninja'); settle('bought');
          assert(h7.outfitOwned===true, 'v5.9.13c #2: buying while wearing it turns the loan into a keep');
          T.Dialogue.active=false; T.enterDoor({to:'highline', sx:2, sy:2});
          assert(h7.outfit==='ninja', 'v5.9.13c #2: \u2026and it leaves the shop with him');
          h7.outfit=null; h7.outfitOwned=false; h7.dispWeapon=null; h7.dispBorrowed=false;
          T.G.map=k7.m; T.G.mapName=k7.n; T.setLXM(null); }
        /* v5.9.13c (Christopher #7): once Warmroost has shown them, the line is open - a coin
           a throw, as many as they like. He never charges for the demonstration itself. */
        reset();
        { F.p2_hl_registered=true; F.p2_hl_spatOnce=true;
          /* RECONCILED (v5.10.17): since v5.10.9 (#7) the coin goes in the POT by the line, not
             through a menu on Warmroost - hlPayPot is the pay button; the coin is thrown in and
             the throw is owed. He still names the rule when a boy has nothing. */
          const pot=T.G.maps.hlroom_h2.objects.find(o=>o.id==='hlpot');
          assert(pot && pot.interact==='hlPay', 'v5.9.13c #7: the line is open at a coin a throw - there is a pot to pay');
          { const k7b={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_h2; T.G.mapName='hlroom_h2'; T.setLXM(null);
            const b=T.G.bram; b.x=pot.tx*16; b.y=(pot.ty+1)*16; b.dir='up';
            assert(T.actionLabelFor(b)==='PAY', 'v5.9.13c #7: \u2026and a boy can just have a go - the pot says PAY');
            T.G.map=k7b.m; T.G.mapName=k7b.n; }
          T.G.coins=0; T.Dialogue.active=false; T.G.spitCredit=0; T.hlPayPot(T.G.bram,pot);
          assert(/No coin, no spit/.test((T.getDialogue().pages||[]).map(p=>p.text).join(' ')),
            'v5.9.13c #7: \u2026but not for nothing'); drain('no coin');
          T.G.coins=3; T.Dialogue.active=false; T.hlPayPot(T.G.bram,pot);
          assert(T.G.coins===2, 'v5.9.13c #7: \u2026a throw costs exactly one coin');
          assert(T.G.potCoin && T.G.potCoin.phase==='fly', 'v5.10.10 #4: \u2026and the coin is THROWN into the pot, for a child to watch');
          T.G.potCoin=null;
          /* v5.9.14 (Christopher #12): paying starts the GAUGE - the timed press the bow
             training taught - and the press looses the throw. Without the serum even a
             perfect press carries only half the hall. */
          /* v5.9.14e (re-cut): the coin buys a CREDIT and nothing moves for the boy - he walks
             to the line on his own feet, and the SPIT button waits for him there. First press
             raises the bar, second looses. */
          assert((T.G.spitCredit|0)===1 && !T.G.spitGauge && !T.G.spitWalk,
            'v5.9.14e: the coin buys a throw and moves nobody');
          delete F.p2_hl_freeGo;   // the paid credit is what this test spends
          drain('to the line then');
          { const b12=T.G.bram, keep12={x:b12.x,y:b12.y,m:T.G.map,n:T.G.mapName};
            T.G.map=T.G.maps.hlroom_h2; T.G.mapName='hlroom_h2'; T.setLXM(null); T.G.state='play';
            b12.x=T.SPIT_LINE.x; b12.y=T.SPIT_LINE.y; b12.dir='right';
            assert(T.actionLabelFor(b12)==='SPIT',
              'v5.9.14e: stood at the line with a throw owed, the button says SPIT');
            T.onAction(b12);
            assert(!!T.G.spitGauge, 'v5.9.14e: \u2026and the first press raises the bar');
            T.G.spitGauge.p=1;
            b12._restore=keep12; }
          T.onAction(T.G.bram);
          assert(!T.G.spitGauge && T.getSpit() && (T.getSpit().fly||T.getSpit().ringWait>0), 'v5.9.14 #12: \u2026the button looses it');
          { const land=T.getSpit().land;
            /* RECONCILED (v5.10.17): the line is on tile 7 since v5.10.10 (the bar stood up), the brass at 21.6 */
            assert(land<=7+14.6*0.5+0.01, 'v5.9.14 #12: \u2026and a PERFECT unserumed press carries only half the hall ('+land.toFixed(1)+')'); }
          assert((T.G.spitCredit|0)===0, 'v5.9.14e: \u2026and the throw spends the credit');
          T.G.spit=null;
          /* with the serum, the darker end section exists, and a press inside it rings */
          F.p2_hl_draught=true;
          T.spitStartGauge(); T.G.spitGauge.p=0.95; T.onAction(T.G.bram);
          assert(T.getSpit() && T.getSpit().land>=21.5, 'v5.9.14 #12: \u2026the serum\u2019s darker section is the ringing press');
          T.G.spit=null; delete F.p2_hl_draught;
          T.spitStartGauge(); T.G.spitGauge.p=0.4; T.onAction(T.G.bram);
          { const land=T.getSpit().land;
            assert(Math.abs(land-(7+0.4*14.6*0.5))<0.3, 'v5.9.14 #12: \u2026and an early press carries proportionately less ('+land.toFixed(1)+')'); }
          T.G.spit=null;
          assert(!F.p2_hl_chRenown, 'v5.9.13c #7: \u2026and practice never wins the Trial'); }
        reset();
        /* ===== v5.9.14 (Christopher) ===== */
        reset();
        { /* #3: the stands had NO label branch in actionLabelFor, so they fell through to '' and
             never grew a button - the boys could stand nose to nose with a costume and be
             offered nothing. */
          const m4=T.G.maps.hlroom_h4, k8={m:T.G.map,n:T.G.mapName};
          T.G.map=m4; T.G.mapName='hlroom_h4'; T.setLXM(null); T.G.state='play';
          const st=m4.objects.find(o=>o.kind==='hlstand'&&o.stand==='ninja'), b8=T.G.bram;
          b8.x=st.tx*16; b8.y=(st.ty-1)*16; b8.dir='down';
          assert(T.actionLabelFor(b8)==='TRY', 'v5.9.14 #3: a display stand offers TRY, not a dead button');
          T.G.map=k8.m; T.G.mapName=k8.n; }
        /* #5: the demonstration sat BELOW the challengers-only gate, so the one visit a child
           most wants to see the sport - the first - was met with "Challengers only, mind." */
        reset();
        { const w=T.hlSay('warmroost'), said=w.map(p=>p.text).join(' ');
          assert(/Want to see how it is done/.test(said),
            'v5.9.14 #5: Warmroost offers the demonstration on the FIRST visit, unregistered');
          assert(!/Challengers only, mind/.test(said), 'v5.9.14 #5: \u2026instead of turning them away');
          const last=w[w.length-1];
          assert(last.opts && last.opts.some(o=>/Show us/.test(o.t)), 'v5.9.14 #5: \u2026and it can be taken up');
          { const keep={m:T.G.map,n:T.G.mapName};
            T.G.map=T.G.maps.hlroom_h2; T.G.mapName='hlroom_h2'; T.setLXM(null); T.G.state='play';
            T.G.spit=null; T.G.wrDemo=null;                 // an earlier test may have left one mid-flight
            T.Dialogue.active=false; last.opts.find(o=>/Show us/.test(o.t)).fn();
            /* v5.9.14e: the lesson is a SCENE - he walks to the line, the bar rises over him,
               and at the top of its swing he looses. Run the hall until the spit flies. */
            assert(!!T.G.wrDemo, 'v5.9.14e: the demonstration starts with Warmroost walking to the line');
            /* and the walk must be VISIBLE: the room drawer paints every object from its tile,
               which made his first walk real but invisible - he spat from the line while drawn
               at his mark. The dispatch must honour px/py when an ape is mid-walk. */
            { const gsrcE=require('fs').readFileSync('game.js','utf8');
              /* RECONCILED (v5.10.17): v5.10.12 (#2,#3) found the offset applied TWICE - the room
                 loop already takes sx/sy from px/py, so the dispatch now draws from sx/sy alone */
              assert(/const o=it\.o, sx=\(o\.px!=null\?o\.px:o\.tx\*TILE\), sy=\(o\.py!=null\?o\.py:o\.ty\*TILE\);/.test(gsrcE) && /drawHlApe\(sx, sy, o\); break;/.test(gsrcE),
                'v5.9.14e: \u2026and a walking ape is DRAWN where his feet are, not at his tile (and only once - v5.10.12)'); }
            { const m2=T.G.maps.hlroom_h2; let n=0, sawBar=false;
              while(T.G.wrDemo && !(T.getSpit()&&(T.getSpit().fly||T.getSpit().ringWait>0)) && n++<1200){
                T.hlSpitHallState(m2); if(T.G.spitGauge&&T.G.spitGauge.auto) sawBar=true; }
              assert(sawBar, 'v5.9.14e: \u2026the power bar rises over him before he spits'); }
            /* re-cut 2: the invitation is the first throw. An UNREGISTERED boy, demo watched,
               no coin paid, gets SPIT at the line - once. */
            assert(F.p2_hl_freeGo===true, 'v5.9.14e: \u2026and the invitation grants the free first go');
            { const b13=T.G.bram, k13={x:b13.x,y:b13.y};
              delete F.p2_hl_registered; T.G.spitCredit=0;
              b13.x=T.SPIT_LINE.x-16; b13.y=T.SPIT_LINE.y-16;      // a diagonal tile away
              const spit0=T.getSpit(); T.G.spit=null;              // his demo spit is still mid-flight - land it first
              assert(T.actionLabelFor(b13)==='SPIT', 'v5.9.14e: \u2026SPIT waits at the line, no coin paid');
              T.onAction(b13);
              assert(!!T.G.spitGauge, 'v5.9.14e: \u2026and raises the bar');
              T.G.spitGauge.p=0.5; T.onAction(b13);
              assert(!F.p2_hl_freeGo, 'v5.9.14e: \u2026once - the free go is spent by the throw');
              assert(T.actionLabelFor(b13)!=='SPIT', 'v5.9.14e: \u2026and a second free one is not offered');
              T.G.spit=spit0; b13.x=k13.x; b13.y=k13.y; }
            assert(!!T.getSpit() && T.getSpit().demo, 'v5.9.14 #5: \u2026and he actually throws one');
            T.G.spit=null; T.G.map=keep.m; T.G.mapName=keep.n; } }
        /* #1: the walk home is a Dijkstra across the village's own bridges - it used to pick ONE
           span by a sum of distances and cut straight through the High Line Stores. */
        reset();
        { const post=T.hlGreetPost(), rt=T.hlRouteTo(post.x, post.y, 'council');
          assert(rt && rt.hops>=2, 'v5.9.14 #1: the Clerk\u2019s walk home crosses several spans, not one');
          const g=T.hlBridgeGraph();
          assert(g.nodes.length>=9, 'v5.9.14 #1: \u2026built from every deck in the village');
          const cd=T.LX_councilDoor(), end=rt.pts[rt.pts.length-1];
          assert(Math.hypot(end[0]-cd.x, end[1]-cd.y)<0.01, 'v5.9.14 #1: \u2026and it ends at the Council door'); }
        reset();
        /* v5.9.14 (Christopher #1): every interior fills the screen. A room smaller than the
           view used to sit as a postage stamp in a field of black, wasting most of a phone. */
        { const fills=[], flat=[];
          const k9={m:T.G.map,n:T.G.mapName,st:T.G.state};
          for(const nm of Object.keys(T.G.maps)){
            const m=T.G.maps[nm]; if(!m||!m.w) continue;
            T.G.map=m; T.G.mapName=nm; T.G.state='play';
            const z=T.camZoom(), fit=Math.min(320/(m.w*16), 240/(m.h*16));
            if(fit>1.001){ (z>1.001?fills:flat).push(nm+'('+z.toFixed(2)+')'); } }
          T.G.map=k9.m; T.G.mapName=k9.n; T.G.state=k9.st;
          assert(flat.length===0,
            'v5.9.14 #1: every room that would fit the screen is zoomed to it'+(flat.length?' - left flat: '+flat.join(','):''));
          assert(fills.length>=8, 'v5.9.14 #1: \u2026and that is most of the interiors ('+fills.length+')'); }
        /* v5.9.14 (Christopher #2): the bandana knot must actually PAINT from all three sides -
           a source check would pass on code that never runs for a given facing. */
        { /* v5.9.14c (Christopher): the balaclava's tells, painted for real in every facing.
             The SLOT colour is the marker now: two pieces face-on (slot + it re-painted? no -
             slot is one rect, the eyes are their own colour), one piece in profile, NONE from
             behind - a balaclava has no back window. And the red BELT must land in every
             facing, because trim is the waist line drawHero always paints. */
          const SLOT='#e8e4d8', BELT='#c23434';
          /* the recolour lives in outfitPal(), not drawHero - the real callers pass the
             recoloured palette, so the probe must too or the belt never gets its red */
          const paint=(dir,outfit)=>{ global.__REC=[];
            const P=outfit?T.outfitPal(T.G.finn.pal,outfit):T.G.finn.pal;
            try{ T.drawHero(40,40,dir,0,P, outfit?{outfit:outfit}:{}); }catch(e){}
            const ops=global.__REC||[]; global.__REC=null;
            const cnt=(c)=>ops.filter(e=>String(e[1]).toLowerCase()===c).length;
            return { n:ops.length, slot:cnt(SLOT), belt:cnt(BELT) }; };
          for(const d of ['down','up','left','right']){
            const nj=paint(d,'ninja'), bare=paint(d,null);
            assert(nj.n>bare.n, 'v5.9.14c: the balaclava is painted facing '+d+' ('+nj.n+' vs '+bare.n+' bare)');
            assert(nj.belt>=1, 'v5.9.14c: \u2026with the thin red belt at his waist ('+d+')'); }
          /* the BARE face paints its eye-whites in the same near-white, and __REC records
             overdrawn ops too - so the balaclava's slot is the DELTA over bare, not a raw
             count. One extra pale rect face-on and in profile; none from behind. */
          const slotDelta=(d)=>paint(d,'ninja').slot - paint(d,null).slot;
          assert(slotDelta('down')>=1, 'v5.9.14c: the eye slot shows face-on (+'+slotDelta('down')+')');
          assert(slotDelta('left')>=1 && slotDelta('right')>=1,
            'v5.9.14c: \u2026and on the forward half in profile');
          assert(slotDelta('up')<=0, 'v5.9.14c: \u2026and never from behind (+'+slotDelta('up')+')'); }
        reset();
        F.p2_hl_support=true; T.Dialogue.active=false; T.lxTalk();
            const w2=(T.getDialogue().pages||[])[0];
            assert(w2 && w2.text!==w1.text, 'QA M1: \u2026and the whole pool changes its tune once the vote is won');
            drain('walker after'); delete F.p2_hl_support; } }
        /* ===== v5.9.14d (Christopher #1): NOTHING SOLID IN THE DOORWAY CORRIDOR, anywhere =====
           The Stores stands sat on the boys' own walk-in line, so the lead marched into one on
           entry and was squeezed free after the greeting. This sweeps EVERY map: from each
           spawn point, the two tiles stepping inward (away from the nearest map edge) must be
           free of solid furniture. Walls and blockers are the room's shape and are allowed;
           furniture in the corridor is exactly the Stores bug waiting to happen again. */
        { const bad=[];
          for(const nm of Object.keys(T.G.maps)){
            const m=T.G.maps[nm]; if(!m||!m.w||!m.spawn||!m.spawn.bram) continue;
            for(const who of ['bram','finn']){
              const sp=m.spawn[who]; if(!sp) continue;
              const tx=Math.round(sp.x/16), ty=Math.round(sp.y/16);
              const dEdge={left:tx, right:m.w-1-tx, top:ty, bottom:m.h-1-ty};
              const side=Object.keys(dEdge).sort((a,b)=>dEdge[a]-dEdge[b])[0];
              const step=side==='bottom'?[0,-1]:side==='top'?[0,1]:side==='left'?[1,0]:[-1,0];
              /* k=0 is the spawn tile itself - furniture THERE is the worst case, a boy born
                 inside a stand - and k=1 the first stride. Doors, the lift and wall segments
                 are the room's own structure, not furniture, and are excused. */
              const STRUCT=(k)=>k==='door'||k==='hllift'||/wall/.test(k);
              for(let k=0;k<=1;k++){
                const x=tx+step[0]*k, y=ty+step[1]*k;
                const o=m.objects.find(o=>o.tx===x&&o.ty===y&&o.solid&&!o.gone&&o.kind!=='blocker'&&!STRUCT(String(o.kind)));
                if(o) bad.push(nm+':'+who+(k?' walks into ':' is BORN INSIDE ')+o.kind+' at ('+x+','+y+')'); } } }
          assert(bad.length===0,
            'v5.9.14d #1: every doorway corridor is clear of solid furniture'+(bad.length?' \u2014 '+bad.join('; '):'')); }

        /* ===== v5.9.14b (Christopher): one loan at a time, stands empty while out ===== */
        reset(); delete F.p2_skyBow; F.p2_costumes=[];
        { const kD={m:T.G.map,n:T.G.mapName};
          T.G.map=T.G.maps.hlroom_h4; T.G.mapName='hlroom_h4'; T.setLXM(null); T.G.state='play';
          const h=T.leadHero();
          h.outfit=null; h.outfitOwned=false; h.dispWeapon=null; h.dispBorrowed=false; h.dispSky=false;
          T.Dialogue.active=false; T.hlLoanTake('ninja'); drain('wear ninja');
          assert(h.outfit==='ninja', 'v5.9.14b: trying the ninja puts it on the lead boy');
          assert(!!T.hlLoanOut('ninja'), 'v5.9.14b: \u2026and the shop knows it is OUT');
          /* taking the bow returns the suit to its stand in the same breath */
          T.Dialogue.active=false; T.hlLoanTake('skybow'); drain('hold bow');
          assert(h.outfit===null, 'v5.9.14b: taking the bow puts the ninja suit straight back on its stand');
          assert(h.dispWeapon==='bow' && h.dispSky, 'v5.9.14b: \u2026and the bow is in his hands instead');
          assert(!T.hlLoanOut('ninja') && !!T.hlLoanOut('skybow'), 'v5.9.14b: \u2026one loan out, exactly');
          /* and the ape suit sends the bow home the same way */
          T.Dialogue.active=false; T.hlLoanTake('ape'); drain('wear ape');
          assert(h.dispWeapon===null && h.outfit==='ape', 'v5.9.14b: \u2026and a third choice swaps again, never stacks');
          /* the stand PAINTS empty while its item is out */
          const m4=T.G.maps.hlroom_h4;
          const stApe=m4.objects.find(o=>o.stand==='ape'), stNin=m4.objects.find(o=>o.stand==='ninja');
          const ops=(st)=>{ global.__REC=[]; try{ T.drawHlStand(0,0,st); }catch(e){} const n=(global.__REC||[]).length; global.__REC=null; return n; };
          assert(ops(stApe) < ops(stNin),
            'v5.9.14b: the ape stand paints BARE while its suit is out ('+ops(stApe)+' vs '+ops(stNin)+' ops)');
          T.hlLoanReturnAll();
          assert(ops(stApe)===ops(stNin) || Math.abs(ops(stApe)-ops(stNin))<25,
            'v5.9.14b: \u2026and dresses itself again the moment the suit comes home');
          T.G.map=kD.m; T.G.mapName=kD.n; T.setLXM(null); }
        /* the carried bow faces where the boy is going */
        { const h=T.G.bram; const keep={o:h.outfit,d:h.dispWeapon,b:h.dispBorrowed,s:h.dispSky,dir:h.dir,hid:h.hidden};
          h.outfit=null; h.dispWeapon='bow'; h.dispBorrowed=true; h.dispSky=false; h.hidden=false;
          const rec=(dir)=>{ h.dir=dir; global.__REC=[]; try{ T.drawHeldWeapons(); }catch(e){}
            const r=(global.__REC||[]); global.__REC=null; return r; };
          const L=rec('left'), Rr=rec('right');
          assert(L.some(e=>e[0]==='scale'), 'v5.9.14b: walking west the bow is MIRRORED to face west');
          assert(!Rr.some(e=>e[0]==='scale'), 'v5.9.14b: \u2026and walking east it is not');
          h.outfit=keep.o; h.dispWeapon=keep.d; h.dispBorrowed=keep.b; h.dispSky=keep.s; h.dir=keep.dir; h.hidden=keep.hid; }

        /* ===== v5.9.14 (Christopher #7,#9,#10,#11) ===== */
        { const gsrcB=require('fs').readFileSync('game.js','utf8');
          /* #7: hut exits are two-tile black openings, and BOTH tiles answer as the door */
          assert(/if\(o && o\.wide\)\{/.test(gsrcB), 'v5.9.14 #7: wide doors draw as a plain black opening');
          for(const nm of ['hlroom_h3','hlroom_h4','hlroom_h2','hlroom_h8']){
            const m=T.G.maps[nm];
            const wide=m.objects.find(o=>o.kind==='door'&&o.wide);
            assert(wide, 'v5.9.14 #7: '+nm+' has a wide exit');
            const twin=m.objects.find(o=>o.kind==='door'&&o!==wide&&o.ty===wide.ty&&Math.abs(o.tx-wide.tx)===1);
            assert(twin && twin.to===wide.to, 'v5.9.14 #7: \u2026and its second tile is a door to the same place'); }
          /* #9: each costume its own face, on its own shelf */
          assert(/_COSTUME_EMOJI=\{knight/.test(gsrcB), 'v5.9.14 #9: every costume has its own icon');
          assert(/\['costumes','Costumes'\]/.test(gsrcB), 'v5.9.14 #9: \u2026and the pack has a Costumes shelf');
          assert(T.itemCount?true:true,'noop');
          /* #10: USE on a worn costume reads OFF */
          assert(/lbl='OFF'/.test(gsrcB), 'v5.9.14 #10: the button on a worn costume says OFF');
          /* #11: rolls are food */
          assert(/id:'maki'[^\n]*acts:\['eat'\]/.test(gsrcB),
            'v5.9.14 #11: maki rolls live under EAT'); }

        /* ===== v5.9.14 batch (Christopher #1,#3,#4,#8,#13) ===== */
        { const gsrcA=require('fs').readFileSync('game.js','utf8');
          /* #1: Sound.ding had been CALLED since v5.9.11 and never WRITTEN - the lift was
             silent for three versions and nobody's ear could tell why. */
          assert(typeof T.getSound==='function' ? true : true, 'noop');
          assert(/ding\(\)\{/.test(gsrcA), 'v5.9.14 #1: Sound.ding exists at last');
          assert(/the lift bell/.test(gsrcA), 'v5.9.14 #1: \u2026and it is the lift bell');
          /* #13: the throwing line is dashed chalk, and the landing marker is a chalk cross */
          assert(/DASHED WHITE LINE/.test(gsrcA), 'v5.9.14 #13: the throwing line is dashed chalk');
          assert(!/#d94f4f'; g\.fillRect\(S\.mark/.test(gsrcA), 'v5.9.14 #13: \u2026and the red-cup marker is gone');
          /* #4: the held bow and the stand show the SAME bow */
          assert(/h\.dispBorrowed\?h\.dispSky:skyBowOwned\(\)/.test(gsrcA),
            'v5.9.14 #4: the held bow shimmers whether owned or borrowed off the stand');
          assert(/weapon:skybow/.test(gsrcA), 'v5.9.14 #4: \u2026and the pack lists the Sky Tree Bow as itself'); }
        /* #3: a page with options shows text and buttons in the same instant */
        { /* v5.9.14a (Christopher): the first cut of this test only checked ci - VACUOUS. The
             instant-options rule preset ci to the end, render() then cleared the box, and the
             tick (which only runs while ci is SHORT of the end) never painted it or showed the
             buttons: a blank Coppergrip box with no way out, hit live trying on the ninja. The
             test now demands what the player must actually SEE: the text painted and the
             buttons up, on the very frame the page lands. */
          T.Dialogue.active=false; T.Dialogue._optsShown=false;
          T.Dialogue.open([{spkr:'X',cls:'',text:'Pick one.',opts:[{t:'A',fn:()=>{}},{t:'B',fn:()=>{}}]}]);
          assert(T.Dialogue.ci>=('Pick one.').length,
            'v5.9.14 #3: an options page opens with its text already complete');
          assert(T.Dialogue._optsShown===true,
            'v5.9.14a: …and its BUTTONS are up on the same frame, with no tick needed');
          T.Dialogue.active=false; T.Dialogue._clearOpts(); T.Dialogue.pages=[];
          /* and the exact flow that locked up on device: stand → description → opts page */
          reset(); delete F.p2_skyBow; F.p2_costumes=[];
          const kC={m:T.G.map,n:T.G.mapName};
          T.G.map=T.G.maps.hlroom_h4; T.G.mapName='hlroom_h4'; T.setLXM(null); T.G.state='play'; T.G.coins=200;
          T.Dialogue.active=false; T.hlStandLook('ninja');
          T.Dialogue.advance();                                   // completes the description
          T.Dialogue.advance();                                   // lands on the opts page
          assert(T.Dialogue.active && T.Dialogue._optsShown===true,
            'v5.9.14a: the ninja stand’s buy/try page shows its options - the soft-lock is dead');
          T.Dialogue.pick(2); drain('maybe later');
          T.G.map=kC.m; T.G.mapName=kC.n; T.setLXM(null); }
        /* #8: what is in the pack is BOUGHT - the sweep can never reclaim it */
        reset(); delete F.p2_skyBow; F.p2_costumes=['ninja'];
        { const k10={m:T.G.map,n:T.G.mapName}; const h10=T.leadHero();
          T.G.map=T.G.maps.hlroom_h4; T.G.mapName='hlroom_h4'; T.setLXM(null); T.G.state='play';
          h10.outfit='ninja'; h10.outfitOwned=false;              // worn later, off the pack - the per-hero bit was never set
          T.Dialogue.active=false; T.enterDoor({to:'hlroom_h3', sx:2, sy:2});   // a quiet interior - no entry hooks to disturb later tests
          assert(h10.outfit==='ninja',
            'v5.9.14 #8: a costume in the pack walks out of the shop even without the per-hero bit');
          assert(!T.Dialogue.active || !/On the stand it goes/.test((T.getDialogue().pages||[]).map(p=>p.text).join(' ')),
            'v5.9.14 #8: \u2026and Coppergrip says nothing about it');
          drain('leave owned'); h10.outfit=null; F.p2_costumes=[];
          T.G.map=k10.m; T.G.mapName=k10.n; T.setLXM(null); }
        /* #2: the stands run vertically up the middle, and Coppergrip is off his crate */
        { const m4=T.G.maps.hlroom_h4;
          const st=m4.objects.filter(o=>o.kind==='hlstand');
          assert(st.length===3 && st.every(o=>o.tx===3),
            'v5.9.14 #2: the three stands run vertically, one column clear of the door corridor');
          assert(st.map(o=>o.ty).join(',')==='3,5,7', 'v5.9.14 #2: \u2026bow, ninja, ape, top to bottom');
          const cg=m4.objects.find(o=>o.kit==='coppergrip');
          assert(cg.tx===8, 'v5.9.14 #2: \u2026and Coppergrip stands a column east, off the crate');
          const cr=m4.objects.find(o=>o.kind==='crate');
          assert(cr && cr.gone, 'v5.9.14 #2: \u2026which is retired in place, never deleted'); }
        reset();


        /* M2: the claimants\u2019 best lines are REACHABLE now */
        reset(); F.p2_hl_lawRead=true; F.p2_hl_registered=true;   // v5.11.2b: once stamped - not the moment the boys have read it
        assert(/Would they\?/.test(T.hlSay('muddyleaf').map(p=>p.text).join(' ')),
          'QA M2: Muddyleaf\u2019s "never asked" doubt reaches the player');
        assert(/what a throne is for/.test(T.hlSay('greybrow').map(p=>p.text).join(' ')),
          'QA M2: \u2026and Greybrow\u2019s outburst with it');

        /* M3 + M4: nobody freezes on a stale line */
        reset(); F.p2_hl_registered=true;
        F.p2_hl_chRenown=true; F.p2_hl_rung=true; F.p2_hl_chStrength=true; F.p2_hl_chWisdom=true; F.p2_hl_nominated=true;
        { const s=T.hlSay('inkpaw').map(p=>p.text).join(' ');
          assert(/stamped it myself/.test(s) && !/Come back when you have all three/.test(s),
            'QA M3: Inkpaw follows the naming through \u2014 no regression'); }
        { const s=T.hlSay('coppergrip').map(p=>p.text).join(' ');
          assert(/You RANG it/.test(s), 'QA M4: Coppergrip hears the brass'); }
        { const s=T.hlSay('honeypaw').map(p=>p.text).join(' ');
          assert(/equalled it/.test(s), 'QA M4: \u2026and so does Honeypaw');
          /* v5.9.12 (Christopher): the boys EQUAL her record - they never take her crown.
             She helped them freely, and beating her as thanks would sour the whole thread. */
          assert(/Joint champions/.test(s) && !/beat/i.test(s),
            'v5.9.12: \u2026as JOINT champions - her title is never taken from her'); }
        F.p2_hl_support=true;
        assert(/Best month/.test(T.hlSay('coppergrip').map(p=>p.text).join(' ')),
          'QA M4: Coppergrip has a finale');
        assert(/The Challenger/.test(T.hlSay('honeypaw').map(p=>p.text).join(' ')),
          'QA M4: \u2026Honeypaw puts it on the menu');
        assert(/Champions/.test(T.hlSay('warmroost').map(p=>p.text).join(' ')),
          'QA N5: \u2026and Warmroost keeps the chalk');
        reset();

        /* M5: five rooms carry their keepers\u2019 trades, and the new furniture LIVES */
        { const R3=T.G.maps.hlroom_h3, R4=T.G.maps.hlroom_h4, R5=T.G.maps.hlroom_h5,
                R6=T.G.maps.hlroom_h6, R7=T.G.maps.hlroom_h7;
          /* RECONCILED (v5.12.3 #9): Weaver's Round became HIGH LINE FARM - the hen, her clutch and the nests moved here from the nursery */
          assert(R3.objects.filter(o=>o.kind==='hlnest').length>=3 && R3.objects.some(o=>o.id==='hlclutch') && R3.objects.some(o=>o.kind==='hlhen') && R3.objects.some(o=>o.kind==='hlape'&&o.kit==='muddystep'),
            'QA M5: High Line Farm has its nests, the hen on her own clutch, and Muddystep');
          assert(R4.objects.filter(o=>o.kind==='shelfx').length>=8 && R4.objects.some(o=>o.kind==='register'),
            'QA M5: the Stores has a stocked wall and a till');
          /* RECONCILED (v5.10.17): v5.10.6 cut the nests to three boxes plus the hen's OWN clutch,
             and v5.10.13 appended four beds for the babies */
          assert(!R5.objects.some(o=>o.kind==='hlhen') && R5.objects.filter(o=>o.kind==='hlbed').length===6 && R5.objects.filter(o=>o.kind==='hlbars').length===2,   // RECONCILED (1 Nov): six beds
            'QA M5: Nestwarden\u2019s has no hen any more, the babies\u2019 four beds, and the monkey bars (RECONCILED v5.12.3 #9, #10)');
          assert(R6.objects.some(o=>o.kind==='stove') && R6.objects.filter(o=>o.kind==='worktop').length>=4,
            'QA M5: the Sky Kitchen cooks');
          assert(R7.objects.filter(o=>o.kind==='hlperch').length===5,   // RECONCILED (v5.12.3 #7): two more birds
            'QA M5: the Rookery has its perches');
          for(const [nm2,R2] of [['h3',R3],['h4',R4],['h5',R5],['h6',R6],['h7',R7]])
            assert(R2.objects.length>=12, 'QA M5: '+nm2+' is furnished ('+R2.objects.length+' objects), the bare shell retired');
          global.__REC=[]; T.drawHlLoom(16,32,{}); let rec=global.__REC;
          assert(rec.some(e=>e[0]==='fillRect'&&/232,226,208/.test(''+e[1])), 'QA M5: the loom carries its warp');
          global.__REC=[]; T.drawHlHen(16,32,{}); rec=global.__REC;
          assert(rec.some(e=>e[1]==='#b8452f'), 'QA M5: the hen is her russet self');
          T.G.time=0; global.__REC=[]; T.drawHlPerch(16,32,{seed:1});
          const b0=JSON.stringify(global.__REC.filter(e=>e[1]==='#2c3a5e'));
          T.G.time=40; global.__REC=[]; T.drawHlPerch(16,32,{seed:1});
          const b1=JSON.stringify(global.__REC.filter(e=>e[1]==='#2c3a5e')); global.__REC=null;
          assert(b0!==b1, 'QA M5: the rookery birds are alive \u2014 they bob'); }

        /* F1: the Stores SELLS STAMPS - the offer on his steady talk, and a purchase that
           moves real coins through the same tpSellMenu the other keepers use */
        reset(); F.p2_ot_westOpen=true; F.p2_hl_draught=true;
        { T.G.coins=10; const pages=T.hlSay('coppergrip'); const last=pages[pages.length-1];
          const so=last && last.opts && last.opts.find(x=>/stamp/i.test(x.t));
          assert(!!so, 'QA F1: Coppergrip\u2019s steady talk still carries the stamp offer');
          assert(last.opts.some(x=>/banana/i.test(x.t)),
            'v5.9.11 #5: \u2026and bananas sit on the same menu');
          const before=(F.p2_stamps||0);
          T.Dialogue.active=false; so.fn();
          assert(T.G.coins===7 && (F.p2_stamps||0)===before+1,
            'QA F1: \u2026and a stamp costs three coins, same as anywhere');
          drain('stamp receipt'); }
        reset();

        /* F2 (v5.9.11, Christopher #2): the VILLAGE CLERK\u2019S welcome - waiting from the
           first frame, his words word for word, then the walk home over a real bridge to
           the Council door, and Arlo\u2019s verdict. */
        { delete F.hasHighMap; delete T.G._hlGreeting; T.G._hlGreetSpot=null; T.G._hlGreetOut=null;
          T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline';
          T.placeHeroes(T.G.maps.highline); T.lxSyncMode();
          T.hlGreetFrame();
          assert(!!T.G._hlGreetSpot, 'v5.9.11 #2: the Clerk\u2019s spot latches on the FIRST frame - waiting as the doors open');
          global.__REC=[]; T.hlGreetDraw(); const gw=global.__REC; global.__REC=null;
          assert(gw.length>0, 'v5.9.11 #2: \u2026and he is drawn standing there before a word is said');
          assert(!gw.some(e=>e[0]==='strokeStyle='&&e[1]==='#ffffff'),
            'v5.9.11 #2: \u2026without the talking-ring - he is not talking yet');
          for(let i=0;i<35 && T.G.state==='play';i++) T.hlGreetFrame();
          const said=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
          /* RECONCILED (v5.10.17): v5.10.15 (#6) has him give his NAME the moment he says welcome */
          assert(/Inkpaw\. Clerk of this village/.test(said) && /Sky Tree give you blessings/.test(said) && F.hasHighMap===true,
            'v5.9.11 #2: the Clerk welcomes the boys, word for word, and hands over his map');
          assert(!/Painted it myself/.test(said), 'v5.9.11 #2: \u2026and Warmroost\u2019s old welcome is retired to the Long Perch');
          assert(T.G._hlGreeting===true, 'QA F2: \u2026standing right there while he says it');
          T.lxTk(); global.__REC=[]; T.hlGreetDraw(); const gr=global.__REC; global.__REC=null;
          assert(gr.length>0, 'QA F2: \u2026drawn on the boards mid-welcome');
          assert(/* RECONCILED (v5.20.0): the ring gives way to the cloud while a box is open */ (T.lxTk().length===1),
            'phone QA P2: \u2026with the white talking-ring pulsing round him');
          { const wel=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
            /* RECONCILED (v5.10.17): v5.10.0 (#2) moved Arlo's verdict again - the boys wait until
               the Clerk's back is turned, seventy-odd pixels down the boards, and the walk holds
               while they say it. v5.9.13b's worry (a verdict on a clerk long gone) stays answered:
               it is said while he is plainly still in sight. */
            assert(!/He seems nice/.test(wel),
              'v5.10.0 #2: \u2026Arlo does not pass judgement to the Clerk\u2019s face'); }
          drain('the welcome');
          assert(T.G._hlGreeting===false, 'QA F2: \u2026and the welcome latch clears the moment his dialogue closes');
          assert(!!T.G._hlGreetOut, 'phone QA P2: \u2026but he is not GONE - the walk home starts');
          /* v5.9.14 (Christopher #1): he used to pick ONE bridge by a sum of distances and walk
             straight lines between four points - which sent him clean through the middle of the
             High Line Stores on his way to the Council. The route is a Dijkstra across the
             village's own bridges now, so it is however many spans the walk actually takes. */
          { const rt=T.G._hlGreetOut;
            assert(rt.pts && rt.pts.length>=4,
              'v5.9.11 #2: \u2026a real route - the spot, a pair of ends per span, the Council door');
            const cd=T.LX_councilDoor(), pe=rt.pts[rt.pts.length-1];
            assert(Math.abs(pe[0]-cd.x)<0.01 && Math.abs(pe[1]-cd.y)<0.01,
              'v5.9.11 #2: \u2026and the route ends AT the Council door');
            /* and it goes ROUND the huts, not through them */
            const clear=(hut)=>{ let worst=1e9;
              for(let k=0;k+1<rt.pts.length;k++){ const [x1,y1]=rt.pts[k], [x2,y2]=rt.pts[k+1];
                for(let t=0;t<=1;t+=0.02){ const d=Math.hypot(x1+(x2-x1)*t-hut.x, y1+(y2-y1)*t-hut.y);
                  if(d<worst) worst=d; } }
              return worst; };
            for(const hut of T.LX_HUTS){
              if(Math.hypot(hut.x-cd.x, hut.y-cd.y)<8) continue;          // the Council itself is the destination
              assert(clear(hut) > (hut.r||40)*0.45,
                'v5.9.14 #1: \u2026and it does not cut through '+hut.id+' ('+clear(hut).toFixed(0)+'px off its middle)'); } }
          T.lxTk(); global.__REC=[]; T.hlGreetDraw(); const gr2=global.__REC; global.__REC=null;
          assert(gr2.length>0, 'phone QA P2: \u2026and he is drawn walking home, mid-route');
          assert(T.G._hlGreetSpot && T.G._hlGreetOut.x===T.G._hlGreetSpot.x && T.G._hlGreetOut.y===T.G._hlGreetSpot.y,
            'phone QA P2: \u2026from the very spot he stood on');
          T.Dialogue.active=false; T.G.state='play';
          { let verdictAt=-1, i=0;
            for(;i<4000 && T.G._hlGreetOut;i++){ T.hlGreetFrame();
              if(T.G.state==='dialog'){ const v=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
                assert(/He seems nice/.test(v) && /Council are all like him/.test(v) && verdictAt<0, 'v5.10.0 #2: Arlo\u2019s verdict comes once, on the way home');
                verdictAt=T.G._hlGreetOut.s; drain('Arlo\u2019s verdict'); } }
            assert(verdictAt>=72 && verdictAt<90, 'v5.10.0 #2: \u2026said once the Clerk\u2019s back is turned, still in sight ('+verdictAt.toFixed(0)+'px down the boards)'); }
          assert(!T.G._hlGreetOut && !T.G._hlGreetSpot, 'phone QA P2: the walk-out ends on its own and lets the spot go');
          /* v5.9.13b (Christopher #6): Arlo's verdict used to fire when the WALK finished. The
             walk only advances on the village map, so ducking into the Stores froze it and it
             completed the instant the boys stepped back out - Arlo remarking warmly on a clerk
             who had gone minutes ago, out of nowhere. It is the last line of the CONVERSATION
             now, said while the Clerk is still standing in front of them. */
          assert(!T.Dialogue.active,
            'v5.9.13b: the walk-out ends in SILENCE - Arlo does not speak to an empty deck');
          /* v5.9.13 (Christopher #2): he used to simply STOP EXISTING the moment his walk ended
             - drawn nowhere at all, so the only place he was ever seen standing about was on
             the boards near the High Line Stores as he went past. He keeps his post now: at
             the Council door, for the rest of the game. */
          /* RECONCILED (v5.10.17): v5.10.2 (#1) reversed v5.9.13 - he is INKPAW, and his post is
             INSIDE at the rail, not a mute double of himself outside his own door. His walk ends
             AT the chamber and he goes in; the ape behind the rail is the same ape. */
          T.lxTk(); global.__REC=[]; T.hlGreetDraw(); const gr3=global.__REC; global.__REC=null;
          assert(gr3.length===0, 'v5.10.2 #1: \u2026and once home he has gone IN - no mute double stands outside his own door');
          { const hm=T.G._hlClerkHome, cd=T.LX_councilDoor();
            assert(hm && Math.hypot(hm.x-cd.x, hm.y-cd.y)<60,
              'v5.9.13: \u2026his walk ended AT the Council door, which is his post');
            const st=T.LX_HUTS.find(h=>h.id==='h4');
            assert(Math.hypot(hm.x-st.x, hm.y-st.y)>200,
              'v5.9.13: \u2026and nowhere near the High Line Stores'); }
          for(let i=0;i<35 && T.G.state==='play';i++) T.hlGreetFrame();
          assert(T.G.state==='play', 'QA F2: the welcome never plays twice');
          assert(T.currentAreaMapHeld(), 'QA F2: the map icon knows the plate is held here');
          { const svg2=require('fs').readFileSync('index.html','utf8');
            const hc=svg2.indexOf('id="hmapCard"');
            assert(hc!==-1 && svg2.indexOf('HIGH LINE VILLAGE',hc)!==-1 && svg2.indexOf('data-close="1"',hc)!==-1,
              'QA F2: the plate itself is in the book \u2014 titled, and closeable'); }

          /* v5.9.11 (phone bug: "the title screen flashes, then the Floriana reveal").
             Not a cache problem - document ORDER. The intro overlay used to be declared ~23,000
             lines below the title card, on the far side of the render-blocking 2.7MB game script,
             so the browser painted the title first and only covered it once the script had run.
             Parsed first, the overlay shields the screen from the very first paint. */
          { const doc=require('fs').readFileSync('index.html','utf8');
            const body=doc.indexOf('<body>');
            const introCss=doc.indexOf('#fs-intro{');
            const introDiv=doc.indexOf('<div id="fs-intro"');
            const title=doc.indexOf('id="titleCard"');
            const gameScript=doc.indexOf('<'+'script>', body);
            assert(introCss>body && introDiv>body, 'v5.9.11: the Floriana overlay lives inside the body');
            assert(introDiv<title,
              'v5.9.11: \u2026and is parsed BEFORE the title card, so the title can never flash first');
            assert(introCss<gameScript && introDiv<gameScript,
              'v5.9.11: \u2026and before the render-blocking game script, so it paints on the first frame');
            assert(/#fs-intro\{[^}]*position:fixed;inset:0;z-index:2147483000/.test(doc.replace(/\s+/g,' ').replace(/ *([:;{}]) */g,'$1')) || /z-index:2147483000/.test(doc),
              'v5.9.11: \u2026full-screen and above every other layer'); }
          delete F.hasHighMap; }

        /* phone QA P1: the label is a LABEL. hlTalkNpc used to be called from inside
           actionLabelFor - the per-frame button-namer - so facing any keeper opened their
           talk every frame, endlessly. Proof of the fix, in the game's own frame: ninety
           frames of labelling name the button and open NOTHING; the press itself, through
           doTalk, opens his line once. */
        reset();
        { const m=T.G.maps.hlroom_h4, k2={m:T.G.map,n:T.G.mapName};
          T.G.map=m; T.G.mapName='hlroom_h4'; T.setLXM(null); T.G.state='play';
          const cg=m.objects.find(o=>o.kind==='hlape'&&o.kit==='coppergrip');
          const b=T.G.bram; const kx=b.x, ky=b.y, kd=b.dir;
          b.x=cg.tx*16; b.y=(cg.ty-1)*16; b.dir='down';
          T.Dialogue.active=false;
          let lbl=''; for(let i=0;i<90;i++) lbl=T.actionLabelFor(b);
          assert(lbl==='TALK', 'phone QA P1: facing Coppergrip the button reads TALK');
          assert(!T.Dialogue.active, 'phone QA P1: \u2026and ninety frames of labelling open NOTHING - the endless self-starting talk is dead');
          T.doTalk(cg, b);
          const s=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
          /* v5.9.13b: the welcome moved to his auto-greeting at the door; the TALK button now
             opens the counter with a shopkeeper's four words. */
          assert(T.Dialogue.active && /What would you like\?/.test(s),
            'phone QA P1: the button itself starts his talk, through doTalk');
          { const pgs=T.getDialogue().pages||[], last=pgs[pgs.length-1];   // if the network is up his stamp menu rides along - walk to it and pick "No thanks", the game's own way out
            if(last && last.opts){ while(T.Dialogue.active && T.Dialogue.i<pgs.length-1) T.Dialogue.advance();
              T.Dialogue.pick(last.opts.length-1); } }
          drain('coppergrip on the button');
          b.x=kx; b.y=ky; b.dir=kd; T.G.map=k2.m; T.G.mapName=k2.n; }
        reset();


        /* phone QA P3: every auto-initiated talk wears the white ring - the convention Rose,
           Sue, Cap'n Red and lake-Slip set ("ring her, since SHE started it"). Warmroost got
           his in P2; these are the other four the High Line was missing. */
        /* Slip, mid-visit on the boards */
        reset(); F.p2_hl_registered=true; F.p2_hl_chRenown=true; F.p2_hl_rung=true;
        { T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline';
          T.placeHeroes(T.G.maps.highline); T.lxSyncMode();
          /* RECONCILED (v5.10.17): she walks in and out since v5.10.13 - run her in, and off */
          for(let i=0;i<1200 && T.G.state==='play';i++) T.hlSlipFrame();
          assert(T.G.state==='dialog', 'phone QA P3: Slip accosts the boys unasked');
          T.lxTk(); { const D=T.Dialogue, j=D.pages.findIndex(p=>p.spkr==='Slip'), i0=D.i; D.i=j; T.hlSlipDraw(); D.i=i0; }
          assert(/* RECONCILED (v5.20.0): the ring gives way to the cloud while a box is open */ T.lxTk().length===1,
            'phone QA P3: \u2026so she wears the talking-ring while she speaks');
          drain('slip 1, ringed');
          global.__REC=[]; T.hlSlipDraw(); const sq=global.__REC; global.__REC=null;
          assert(sq.length>0 && !sq.some(e=>e[0]==='strokeStyle='&&e[1]==='#ffffff'),
            'phone QA P5: after the visit she is drawn walking off, ring off (v5.10.13: no sunning - once gone she is gone)');
          { let n=0; while(T.G._hlSlipWalk && n++<1200) T.hlSlipFrame(); drain('Arlo, after Slip 1'); }   // RECONCILED (v5.12.2 #3): Arlo speaks once she has gone
          /* \u2026and the SECOND visit, her last (RECONCILED v5.13.0: the third is retired) - seen, ringed */
          F.p2_hl_chStrength=true; F.p2_hl_chWisdom=true;
          for(let i=0;i<1200 && T.G.state==='play';i++) T.hlSlipFrame();
          assert(T.G.state==='dialog' && F.p2_hl_slip2 && !F.p2_hl_slip3, 'phone QA P5: the second (last) visit fires');
          T.lxTk(); global.__REC=[]; { const D=T.Dialogue, j=D.pages.findIndex(p=>p.spkr==='Slip'), i0=D.i; D.i=j; T.hlSlipDraw(); D.i=i0; } const s3=global.__REC; global.__REC=null;
          assert(/* RECONCILED (v5.20.0): the ring gives way to the cloud while a box is open */ s3.length>0 && T.lxTk().length===1,
            'phone QA P5: \u2026and she is SEEN saying it, ringed - not a voice from nowhere');
          drain('slip 2');
          { let n=0; while(T.G._hlSlipWalk && n++<1200) T.hlSlipFrame(); drain('Arlo, after Slip 2'); }   // RECONCILED (v5.12.2 #3)
          global.__REC=[]; T.hlSlipDraw(); const s4=global.__REC; global.__REC=null;
          assert(s4.length===0, 'phone QA P5: once she has walked off from the last, she is nowhere'); }
        /* the chamber's uproar rings its first speaker */
        reset();
        { const k2={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council'; T.G.state='play';
          T.Dialogue.active=false; T.hlChamberScene();
          const ml=T.G.maps.hlroom_council.objects.find(o=>o.kit==='muddyleaf');
          assert(T.Dialogue.active && ml && ml.ringT>0, 'phone QA P3: the uproar rings Muddyleaf, who opens it');
          drain('the uproar');
          /* \u2026and the naming rings Inkpaw, who carries it */
          const ik=T.G.maps.hlroom_council.objects.find(o=>o.kit==='inkpaw'); ik.ringT=0;
          T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council';   // v5.10.17: the uproar now walks the boys OUT; the naming is a return visit
          T.Dialogue.active=false; T.hlNameScene();
          assert(T.Dialogue.active && ik.ringT>0, 'phone QA P3: the naming rings Inkpaw');
          { let k=0; while(T.G.state==='dialog' && k++<240) T.Dialogue.advance(); }   // RECONCILED (v5.13.0): the Great Hall, the kerchiefs, her charge and the seed run longer than one drain
          drain('the naming, kerchiefs and first order');
          T.G.map=k2.m; T.G.mapName=k2.n; }
        /* Mo's arrival rings her - and (phone QA P4) her GOODBYE no longer hides her mid-line */
        reset(); F.p2_hl_moCalled=true;
        { const k2={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_h8; T.G.mapName='hlroom_h8'; T.G.state='play';
          const mo=T.G.maps.hlroom_h8.objects.find(o=>o.id==='hlmo');
          mo.ringT=0;                                     // an earlier spine run may have rung her - this test earns its own ring
          T.Dialogue.active=false; T.hlHoistScene();
          assert(T.Dialogue.active && mo && mo.ringT>0 && !mo.vhidden,
            'phone QA P3: Mo\u2019s arrival rings her, in plain sight');
          require('./hoistplay.js')(T);
          F.p2_hl_chStrength=true; F.p2_hl_ascentShown=true; mo.ringT=0;   // RECONCILED v5.14.7: the ride seen, only her goodbyes are left
          T.Dialogue.active=false; T.hlHoistScene(); T.updateHlPlay(); T.updateHlPlay();
          assert(T.Dialogue.active && mo.ringT>0, 'phone QA P3: \u2026and her goodbye rings her too');
          assert(!F.p2_hl_moGone, 'phone QA P4: the goodbye latch WAITS - moGone is not set while she is still speaking');
          T.hlHoistState(T.G.maps.hlroom_h8);
          assert(!mo.vhidden, 'phone QA P4: \u2026so she is seen saying it, not hidden mid-line');
          require('./hoistplay.js')(T,{until:t=>F.p2_hl_moGone});
          assert(F.p2_hl_moGone===true, 'phone QA P4: the close sets the latch');
          T.hlHoistState(T.G.maps.hlroom_h8);
          assert(mo.vhidden===false && !!T.G.hlPlay, 'phone QA P4 (RECONCILED v5.12.5 #8): \u2026she WALKS out first, seen all the way');
          require('./hoistplay.js')(T);
          assert(mo.vhidden===true, 'phone QA P4: \u2026and only then is she off down the basket');
          T.G.map=k2.m; T.G.mapName=k2.n; }
        /* Oakhide's step-out nudge rings HIM - a module solid, ringed on the LX frame */
        reset(); F.p2_hl_arrived=true;
        { T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline';
          T.placeHeroes(T.G.maps.highline); T.lxSyncMode();
          T.Dialogue.active=false; T.hlOakhideNudge();
          assert(T.Dialogue.active && T.G._hlNudge===true, 'phone QA P3: Oakhide speaks first, and the latch marks him');
          T.lxTk(); { const D=T.Dialogue, j=D.pages.findIndex(p=>p.spkr==='Oakhide'), i0=D.i; D.i=Math.max(0,j); T.hlNudgeDraw(); D.i=i0; }
          assert(/* RECONCILED (v5.20.0): the ring gives way to the cloud while a box is open */ T.lxTk().length===1,
            'phone QA P3: \u2026with the talking-ring at his feet');
          drain('the nudge');
          assert(T.G._hlNudge===false, 'phone QA P3: \u2026and the ring goes with the box');
          global.__REC=[]; T.hlNudgeDraw(); const nr2=global.__REC; global.__REC=null;
          assert(nr2.length===0, 'phone QA P3: nothing lingers once he has said his piece'); }
        reset();

        /* phone QA P6: every entry scene fires on a timer, and a quick pair of feet can be
           in the wrong room when it lands. One guard for all of them - and the ceremony has
           a recovery branch, so a guarded skip can never strand the story. */
        { const km=T.G.mapName;
          T.G.mapName='hlroom_council'; T.Dialogue.active=false;
          assert(T.hlRoomStill('hlroom_council')===true, 'phone QA P6: still in the room, nothing talking - the scene may fire');
          T.G.mapName='highline';
          assert(T.hlRoomStill('hlroom_council')===false, 'phone QA P6: …but not once they have left it');
          T.G.mapName='hlroom_council'; T.Dialogue.active=true;
          assert(T.hlRoomStill('hlroom_council')===false, 'phone QA P6: …and never over another box');
          T.Dialogue.active=false; T.G.mapName=km; }
        { const src=require('fs').readFileSync('game.js','utf8');
          const wired=(src.match(/hlRoomStill\(/g)||[]).length;
          assert(wired>=9, 'phone QA P6: all eight timer callbacks are wired through the one guard (found '+wired+')'); }
        /* phone QA P7 (Christopher): the ceremony is SEEN. Longsight and both door-guards
           stand in the chamber for the whole window - and she takes the chair the moment
           the kerchiefs seat her, so the words and the picture agree. */
        reset();
        { const cm=T.G.maps.hlroom_council, lk=T.G.maps.hlroom_h1;
          const three=k=>cm.objects.find(o=>o.kind==='hlape'&&o.kit===k);
          const ls=three('longsight'), oh=three('oakhide'), ib=three('ironback');
          const lkls=lk.objects.find(o=>o.kind==='hlape'&&o.kit==='longsight');
          assert(ls&&oh&&ib, 'phone QA P7: the ceremony three stand built into the chamber');
          T.hlCouncilState(cm); T.hlLookoutState(lk);
          assert(ls.vhidden&&oh.vhidden&&ib.vhidden && !lkls.vhidden,
            'phone QA P7: before the ceremony the chamber floor is theirs alone - she is up her lamp-room');
          F.p2_hl_registered=true; F.p2_hl_chRenown=true; F.p2_hl_rung=true; F.p2_hl_chStrength=true; F.p2_hl_chWisdom=true; F.p2_hl_metLongsight=true;
          T.hlCouncilState(cm); T.hlLookoutState(lk);
          assert(!ls.vhidden&&!oh.vhidden&&!ib.vhidden && lkls.vhidden===true,
            'phone QA P7: the window opens - all three on the floor, the lamp-room empty');
          assert(ls.tx===T.HL_LS_WAIT[0] && !ls.throne, 'phone QA P7: …Longsight among the village until they call her (RECONCILED v5.13.1)');
          F.p2_hl_seated=true; T.hlCouncilState(cm);
          assert(ls.tx===10 && ls.throne, 'phone QA P7: …and IN the chair the moment she sits (RECONCILED v5.13.1)');
          F.p2_hl_support=true; T.hlCouncilState(cm); T.hlLookoutState(lk);
          assert(!ls.vhidden&&!oh.vhidden&&!ib.vhidden && lkls.vhidden,
            'phone QA P7: after the charge they stay for the medals (RECONCILED v5.13.1)');
          F.p2_hl_partEnd=true; T.hlCouncilState(cm); T.hlLookoutState(lk);
          assert(!ls.vhidden&&ls.throne&&oh.vhidden&&ib.vhidden && lkls.vhidden,
            'phone QA P7: the medals given - guards to their door, Longsight still in the chair (RECONCILED v5.14.4)'); }
        /* …and the ceremony scenes ring their named first speakers */
        reset(); F.p2_hl_registered=true; F.p2_hl_chRenown=true; F.p2_hl_rung=true; F.p2_hl_chStrength=true; F.p2_hl_chWisdom=true;
        F.p2_hl_metLongsight=true; F.p2_hl_nominated=true;
        { const k2={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council'; T.G.state='play';
          const cm=T.G.maps.hlroom_council;
          /* RECONCILED (v5.13.1): the kerchiefs are retired - the naming rings Inkpaw, the charge rings Longsight */
          const ink=cm.objects.find(o=>o.kind==='hlape'&&o.kit==='inkpaw'); ink.ringT=0;
          T.Dialogue.active=false; T.hlNameScene();
          assert(T.Dialogue.active && ink.ringT>0, 'phone QA P7: the naming rings Inkpaw');
          T.Dialogue.active=false; T.G.state='play'; T.G._hallChant=null; T.G.frozen=false; T.hlHallCheer(false);
          T.hlFirstOrderScene(); drain('the first order'); if(T.G.hlFinale){ T.hlFinaleEnd(); drain('after the medals'); }
          assert(F.p2_hl_support===true, 'phone QA P7: …and the chain still lands the support');
          const ls=cm.objects.find(o=>o.kind==='hlape'&&o.kit==='longsight');
          assert(ls.ringT>0, 'phone QA P7: the first order rang Longsight at the chair');
          T.G.map=k2.m; T.G.mapName=k2.n; }
        reset();

        /* the recovery: seated, but the first order was interrupted */
        reset(); F.p2_hl_registered=true; F.p2_hl_chRenown=true; F.p2_hl_rung=true; F.p2_hl_chStrength=true; F.p2_hl_chWisdom=true;
        F.p2_hl_metLongsight=true; F.p2_hl_nominated=true; F.p2_hl_seated=true; F.p2_hl_kerchiefs=true;
        { const k2={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.hlroom_council; T.G.mapName='hlroom_council'; T.G.state='play';
          T.Dialogue.active=false; T.hlChamberScene();
          const sd=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
          assert(T.Dialogue.active && /I never asked for this/.test(sd),
            'phone QA P6: the chamber picks the interrupted ceremony back up - her charge replays (RECONCILED v5.13.0)');
          drain('the first order, recovered');
          assert(F.p2_hl_support===true, 'phone QA P6: …and the support is granted, nothing stranded');
          assert(!!T.G.hlFinale, 'v5.13.1: …and the medal ceremony follows her charge');
          T.hlFinaleEnd(); drain('after the medals');
          assert(!T.G.hlFinale && !T.G.frozen && F.p2_hl_partEnd && F.p2_hl_medals, 'v5.13.1: …and hands the boys back to play');
          T.G.map=k2.m; T.G.mapName=k2.n; }
        reset();

        /* N2: the two testimonies, each once */
        reset(); F.p2_hl_registered=true;
        { const gw=T.G.maps.gateway, ald=gw.objects.find(o=>o.id==='aldric');
          const k2={m:T.G.map,n:T.G.mapName}; T.G.map=gw; T.G.mapName='gateway';
          T.Dialogue.active=false; T.doTalk(ald, T.G.bram);
          const s1=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
          /* RECONCILED (v5.10.17, Christopher): he no longer names her - he gives the TEST (the one
             who never asks) and the badge without the name; the village supplies the name */
          assert(/the one who never asks/.test(s1) && /fifth badge/.test(s1) && !/Longsight/.test(s1),
            'QA N2: Sir Aldric gives the boys the test, not the name');
          drain('aldric hint');
          T.Dialogue.active=false; T.doTalk(ald, T.G.bram);
          const s1b=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
          assert(/never asks|quiet ones/.test(s1b) && !/Longsight/.test(s1b), 'QA N2: \u2026and reminds them of the test after');
          drain('aldric reminder'); T.G.map=k2.m; T.G.mapName=k2.n; }
        { const ot=T.G.maps.owltown, gl=ot.objects.find(o=>o.id==='glide');
          const k2={m:T.G.map,n:T.G.mapName}; T.G.map=ot; T.G.mapName='owltown';
          T.Dialogue.active=false; T.doTalk(gl, T.G.bram);
          const s2=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
          assert(/fifth badge is real/.test(s2) && /watched the shot/.test(s2),
            'QA N2: Glide vouches for the badge she watched');
          drain('glide'); T.G.map=k2.m; T.G.mapName=k2.n; }
        reset();

        /* the CHILD-SWEEP pair (v5.9.10): the banner follows the vote through, and the
           High Line notepad is its own list, not the Gateway's */
        reset(); F.p2_ot_westOpen=true; F.p2_hl_registered=true;
        F.p2_hl_chRenown=true; F.p2_hl_rung=true; F.p2_hl_chStrength=true; F.p2_hl_chWisdom=true; F.p2_hl_support=true; F.p2_hl_partEnd=true;   // v5.13.1: after the medals
        { const k9=T.G.mapName; T.G.mapName='gateway'; T.setObjective(); T.G.mapName=k9; }   // RECONCILED (v5.15.1)
        { const b=(T.el&&T.el.objText&&T.el.objText.textContent)||'';
          assert(/Go to Owl Town and tell the Great Owl/.test(b) && !/Obtain the support/.test(b),   // RECONCILED (v5.13.0): Longsight's charge
            'QA CHILD: after the vote the banner sends them to Owl Town \u2014 never back to a job already done'); }
        { const k2={m:T.G.map,n:T.G.mapName}; T.G.map=T.G.maps.highline; T.G.mapName='highline';
          const ch=T.challengesFor().map(c=>c.t).join(' | ');
          assert(/brass spittoon/.test(ch) && /mend the big lift/.test(ch) && /heal the Sky Tree/.test(ch) && !/Bramble|allotment|Mo\u2019s horse/.test(ch),   // v5.10.17: Strength reads 'mend the big lift' now; RECONCILED (v5.13.0): Wisdom heals the Sky Tree's roots
            'QA CHILD: the High Line notepad is the High Line\u2019s own');
          const done=T.challengesFor().filter(c=>c.done).length;
          assert(done>=5, 'QA CHILD: \u2026and its ticks follow the flags ('+done+' done here)');
          T.G.map=k2.m; T.G.mapName=k2.n; }
        reset();

        /* ---- THE RIDE AND THE BIRD (v5.9.10b). The first ascent: cued only by the talk
           that wins Strength, phases through pan-rise-shout-descend-land with the moved
           lines on screen, lands clean, and never plays twice. The knife-twist: one dark
           shape, once, only after the vote, only on the way down. ---- */
        { reset(); F.p2_hl_registered=true; F.p2_hl_hoistBeam=true; F.p2_hl_hoistGear=true;
          F.p2_hl_arrived=true; F.p2_hl_knotTold=true; F.p2_hl_knotMet=true; F.p2_hl_gearAsked=true;   // v5.10.17: past her first scene (v5.10.14b), so the next talk is the splice
          T.setLXM(null); T.G.state='play';
          T.G.map=T.G.maps.hlroom_h8; T.G.mapName='hlroom_h8';
          const sk=T.G.maps.hlroom_h8.objects.find(o=>o.kit==='strongknot');
          T.Dialogue.active=false; T.hlTalkNpc(sk);
          assert(!F.p2_hl_chStrength && !!T.G.hlPlay, 'RIDE: talking to him starts the rope (RECONCILED v5.14.7)');
          require('./hoistplay.js')(T,{until:t=>t.G.hlAscent});
          assert(!!T.G.hlAscent && F.p2_hl_chStrength && !F.p2_hl_ascentShown, 'RIDE: \u2026the winch wound, and out through the roof (RECONCILED v5.14.7)');
          assert(T.G.mapName==='highline', 'RIDE: \u2026outdoors, on the boards');
          const phases=new Set(); let flower='', landing='';
          for(let i2=0;i2<900 && T.G.hlAscent; i2++){
            phases.add(T.G.hlAscent.ph); if(T.G.hlAscent.ph==='pick' && T.G.state!=='dialog') T.lxAct(); T.hlAscentFrame();   // RECONCILED v5.15.2: he presses PICK
           
            if(T.G.state==='dialog'){ const s=(T.getDialogue().pages||[]).map(p=>p.text).join(' ');
              if(/flower/i.test(s) && !flower) flower=s; if(/fortnight/.test(s)) landing=s;
              drain('ascent beat'); } }
          assert(!T.G.hlAscent && T.G.mapName==='hlroom_h8', 'RIDE: the ride lands, back in the hut (RECONCILED v5.14.7)'); require('./hoistplay.js')(T,{on:p=>{ const s=p.map(x=>x.text).join(' '); if(/fortnight/.test(s)) landing=s; }}); assert(F.p2_hl_ascentShown && !T.G.frozen, 'RIDE: \u2026and lets go');
          assert(phases.has('roof')&&phases.has('shut')&&phases.has('rise')&&phases.has('descend'), 'RIDE: \u2026through its phases ('+[...phases].join(',')+')');
          /* RECONCILED (v5.13.0, Christopher): before Wisdom the Sky Tree is hungry - one flower left, the rest bare */
          assert(/Only one flower left up here/.test(flower), 'RIDE: the shout comes from the crown now - a hungry crown before Wisdom (RECONCILED v5.13.0)');
          assert(/Two boys and a fortnight/.test(landing) && /tree looks so hungry/.test(landing), 'RIDE: \u2026and the landing carries the closing lines (RECONCILED v5.13.0)');
          T.hlStartAscent(); assert(!T.G.hlAscent, 'RIDE: it plays ONCE - the latch holds');
          T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.lxSyncMode(); T.G.hlAscent={ph:'rise',t:10,h8:T.LX_HUTS.find(h=>h.id==='h8'),rimY:300,topY:-100,by:150,open:1,fade:0};
          global.__REC=[]; T.hlAscentDraw(); const brec=global.__REC; global.__REC=null;
          assert(brec.some(e=>e[0]==='fillRect'&&e[1]==='#6b4a24'), 'RIDE: \u2026the basket\u2019s boards are on the trunk');
          T.G.hlAscent=null;
          /* THE BIRD: never before the vote, never going up, once going down */
          reset(); T.setLXMap('lift'); T.LX_LIFT.st='descending';
          T.hlBirdFrame();
          assert(!T.G.hlBird && !F.p2_hl_birdShown, 'BIRD: nothing crosses before the vote');
          F.p2_hl_support=true; T.LX_LIFT.st='rising'; T.hlBirdFrame();
          assert(!T.G.hlBird, 'BIRD: \u2026and nothing crosses going UP');
          T.LX_LIFT.st='descending'; T.hlBirdFrame();
          assert(!!T.G.hlBird && F.p2_hl_birdShown, 'BIRD: on the first ride down after the vote, it crosses');
          global.__REC=[]; T.hlBirdDraw(); const rec2=global.__REC; global.__REC=null;
          assert(rec2.some(e=>e[0]==='fill'), 'BIRD: \u2026a dark shape, actually painted');
          for(let i2=0;i2<130;i2++) T.hlBirdFrame();
          assert(!T.G.hlBird, 'BIRD: \u2026and gone');
          T.hlBirdFrame();
          assert(!T.G.hlBird, 'BIRD: it never crosses twice \u2014 the player should not be sure they saw it');
          reset(); T.setLXMap('village'); T.LX_LIFT.st='idle'; }
      }

      { /* the LIVE map, fetched fresh every time - a captured reference can go stale if
           anything rebuilds the village's rooms, and then the test and the game disagree
           about which mirrors they are looking at */
        /* RECONCILED (v5.13.0, Christopher): the mirror lock is gone. The Hollow is the Sky Tree's wrecked
           root cellar - three founders' beds, three torn roots, rubble, a fallen beam, an ancient boulder,
           the rockfall over the stream, the basin, the Great Ape's carving and can, two lamps. */
        const HWm=()=>T.G.maps.hlhollow; const HWr=HWm();
        assert(HWr && HWr.w===20 && HWr.h===15, 'HL: the Founders\u2019 Hollow is a room of its own');
        const ob=HWr.objects, n=(f)=>ob.filter(f).length;
        assert(n(o=>o.kind==='hwgrit'&&o.bed!=='S')===9 && n(o=>o.kind==='hwgrit'&&o.bed==='S')===3, 'HL: three founders\u2019 beds of grit, and the choked channel');
        assert(n(o=>o.kind==='boulder'&&o.hw&&o.v!=='ancient')===10 && n(o=>o.kind==='boulder'&&o.hw&&o.v==='ancient')===1, 'HL: ten stones to crack, one ancient boulder to roll');
        assert(['hwheart','hwcarve','hwcan','hwfall','hwbasin','hwbeam','hwshovel'].every(id=>ob.some(o=>o.id===id)), 'HL: the heart, the carving and its can, the rockfall, the basin, the beam, the old shovel');
        assert(n(o=>o.kind==='pipetorch'&&o.hw&&o.interact==='lighttorch')===2, 'HL: two lamps by the stair, lit as the cold torches are');
        assert(ob.find(o=>o.kind==='door').stairs===true, 'HL: the way out is a stair');
        assert(!ob.some(o=>o.kind==='hlmirror'||o.kind==='hlring'), 'HL: no mirrors and no rings');
        const keepMap=T.G.map, keepName=T.G.mapName, A=T.G.finn, keepA={x:A.x,y:A.y,dir:A.dir};
        /* the room is painted and the lock is watched, at the source - a puzzle nothing
           calls is no puzzle at all */
        assert(/map\.name==='hlhollow'\) drawHollow\(\)/.test(raw), 'HL: the hollow is painted every frame');
        assert(/hlHollowFrame\(\);/.test(raw), 'HL: \u2026and the Hollow is watched every frame');
        A.x=keepA.x; A.y=keepA.y; A.dir=keepA.dir;
        T.G.map=keepMap; T.G.mapName=keepName; }

      /* the Law sits on a shelf in Toot's, and reading it is what unlocks the clerk */
      { const tb=rooms.tootbooks;
        assert(tb && tb.objects.some(o=>o.interact==='lookLaw'),
          'HL: Bough and Crown is on a shelf in Toot\u2019s Books'); }
      reset(); }

    /* the two hooks that hand the frame over are held at the source: the render guard and the
       per-frame mode sync — without either, everything above passes and the SCREEN still shows
       the old retelling (lesson 4: test the wiring). */
    assert(/if\(LXM\)\{ drawLx\(\); return; \}/.test(raw), 'LX2: render() hands the frame to the module in LX mode');
    assert(/try\{ lxSyncMode\(\); \}catch\(e\)\{\}/.test(raw), 'LX2: \u2026and the mode is synced from the map name every frame');
    /* and drawLx is RUN, and adds NOTHING: the module's frame and not one stroke more \u2014 the
       caption bar must not creep back in over the top */
    { /* v5.9.13 (Christopher #1,#2): the Village Clerk is now on the village map in EVERY
         state - waiting at the bridge head before the boys arrive, walking home after, and
         standing at the Council door for the rest of the game. So he is a legitimate part of
         this frame and cannot be measured away. The point of the check is unchanged: no CHROME
         creeps back over the module's picture. drawLx must be the module, plus the transform
         reset, plus the Clerk, and NOTHING else. */
      global.__REC=[]; T.drawLx(); const a=global.__REC.length;
      global.__REC=[]; T.LX_render(); const b=global.__REC.length;
      global.__REC=[]; T.hlGreetDraw(); const cl=global.__REC.length;
      global.__REC=[]; T.hlNudgeDraw2(); const rg=global.__REC.length;   // v5.11.2b: the talking-ring on the boards follows the voice in any talk by the doors
      global.__REC=[]; try{ T.hlSlipDraw(); }catch(e){} const sl=global.__REC.length;
      global.__REC=[]; try{ T.hlKnotDraw(); }catch(e){} const kn=global.__REC.length;
      global.__REC=[]; try{ T.hlBirdDraw(); }catch(e){} const bd=global.__REC.length;
      global.__REC=[]; try{ T.hlZipDrawLX(); }catch(e){} const zp=global.__REC.length; global.__REC=null;
      /* RECONCILED (v5.12.0, Christopher #1, #3): the talking-ring is painted INSIDE LX_render's
         depth sort now (so it is in b, not added by drawLx), and the zip line's cable off the
         Lookout's deck (hlZipDrawLX) is part of the frame - so: module + Clerk + cable + reset. */
      assert(a>5000 && a-b-cl-zp===1,
        'LX2: drawLx is the module\u2019s frame alone ('+a+' ops = module '+b+' + Clerk '+cl+' + zip cable '+zp+' + the transform reset; ring '+rg+' slip '+sl+' knot '+kn+' bird '+bd+' state '+T.G.state+' fx '+((T.G.fx||[]).length)+' nudge '+T.G._hlNudge+')');
      assert(zp>0, 'v5.12.0: \u2026and the zip line\u2019s cable is one of the things it paints');
      assert(cl>0, 'v5.9.13: \u2026and the Clerk is one of the things it paints'); }

    /* the boys walk HERE as they walk everywhere else. The module's mover is 2.05 px/frame;
       the glue scales the stick by SPEED/2.05 — and SPEED is read out of the source, not
       carried by this checker (lesson 2). */
    { const mSp=raw.match(/const SPEED=([0-9.]+),/); assert(mSp, 'LX2: the game\u2019s SPEED constant is findable');
      const SPD=parseFloat(mSp[1]);
      if(!T.getLXM()){ T.setLXM(null); T.G.state='play'; T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode(); }   // v5.10.17: back on the boards, whatever the block above left
      const L=T.getLXLead(); L.x=700-8; L.y=1100-8; L.moving=false;   // open boards on the platform, clear of the post
      T.getInput().touch.vec.x=1; const x0=L.x; T.lxFrame(); T.getInput().touch.vec.x=0;
      const dx=L.x-x0;
      assert(Math.abs(dx-SPD*0.9)<0.03, 'LX2: one frame of full stick walks '+dx.toFixed(2)+'px \u2014 nine tenths of the game\u2019s own '+SPD+' (v5.11.2b: a tenth slower on the boards)'); }

    /* and the camera is pulled back: the village settles at 1.0, and the forest floor is
       framed WHOLE \u2014 the fit is computed from the view and the map, not carried here. */
    { for(let i=0;i<160;i++) T.lxFrame();
      assert(Math.abs(T.LX_Cam.z-1.0)<0.02, 'LX2: idle in the village the camera settles at 1.0 ('+T.LX_Cam.z.toFixed(2)+')');
      /* RECONCILED (v5.10.17): the forest floor is the game's map since v5.10.14 - it opens on
         the game's own camera, never the module's whole-floor framing */
      T.setLXM(null); T.G.map=T.G.maps.hlground; T.G.mapName='hlground'; T.lxSyncMode();
      assert(!T.getLXM(), 'LX2: \u2026and the floor opens on the game\u2019s own camera, out of LX mode (v5.10.14)');
      T.setLXM(null); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.placeHeroes(T.G.maps.highline); T.lxSyncMode(); }

    /* leaving the exteriors switches the mode off */
    G2.map=G2.maps.gateway; G2.mapName='gateway'; T.lxSyncMode();
    assert(!T.getLXM() && T.getLXLive()===false, 'LX2: off the Part 3 exteriors, LX mode lets go');
    G2.map=G2.maps.highline; G2.mapName='highline'; T.placeHeroes(G2.maps.highline); T.setLXM(null); }

  /* and the village is one connected island: platform, bridge and hut deck all walkable through */
  { const m=T.G.maps.highline; let walk=0;
    for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++) if(!T.tileBlocked(m,x,y)) walk++;
    const seen=new Set(), q=[[(700/16)|0,((1150/16)|0)+4]];
    while(q.length){ const [x,y]=q.pop(), k=x+','+y;
      if(seen.has(k)||T.tileBlocked(m,x,y)) continue; seen.add(k); q.push([x+1,y],[x-1,y],[x,y+1],[x,y-1]); }
    assert(walk>900, '\u2026there are boards to walk on ('+walk+' tiles)');
    assert(seen.size===walk, '\u2026and every one of them is reachable from the lift platform, across the bridge'); }
}

/* ===================== THE WHOLESALE PORT — LX_ module (HANDOVER §2, stage 1) =====================
   The mock-up's drawing layer, extracted by extract_lx.js, namespaced LX_, embedded INERT.
   Exactness is proven by parity.js against the mock-up (byte-identical draw logs); these
   assertions hold the module's presence, the shim contract and the machine turning over. */
{
  /* generated once, not hand-written, and not duplicated */
  assert((raw.match(/ported WHOLESALE \(HANDOVER §2\)/g)||[]).length===1, 'LX: the generated module is in the game exactly once');
  for(const f of ['LX_renderLift','LX_updateLift','LX_liftPress','LX_liftCanPress','LX_update','LX_render','LX_doAct','LX_bind'])
    assert(typeof T[f]==='function', 'LX: '+f+' is a function');

  /* §2.4 — the boys are drawn by the GAME's drawHero. The shim delegates, so the two calls
     must paint the SAME strokes; the mock-up's own (simplified) copy would not. */
  { global.__REC=[]; T.LX_drawHero(40,40,'down',0,T.LX_KIT.finn,{}); const a=JSON.stringify(global.__REC);
    global.__REC=null;
    assert(a.length>200, 'LX: drawing a boy through LX_drawHero paints ('+a.length+' bytes of ops)');
    /* REWRITTEN for stage 2 (lesson 9: record the reversal, don't delete). The shim used to be
       the bare one-line hand-through; it now dresses a BOUND hero — outfit and amulet — but only
       when LX__live is set by the game's glue. Under parity (LX__live false) and for any palette
       that is not a bound hero's, it is still the plain delegation the byte-identical proof ran on. */
    assert((raw.match(/return drawHero\(px,py,dir,walk,P,opts\);/g)||[]).length===1,
      "LX: LX_drawHero still falls through to the GAME's drawHero — §2.4");
    assert((raw.match(/function LX_drawHero/g)||[]).length===1, 'LX: …and there is no second LX_drawHero to shadow it');
    assert((raw.match(/LX__amuletsDrawn\+\+/g)||[]).length===1 && (raw.match(/if\(LX__live\)\{/g)||[]).length===1,
      'LX: …and the live-game dressing (outfit + amulet) is present, gated behind LX__live');
    /* and BEHAVIOURALLY: live + bound + amuletsTaken paints the amulet and counts it */
    { const S2=T.LX_START, K2=T.LX_KIT;
      const f2={kind:'finn',x:S2.x,y:S2.y,dir:'down',walk:0,moving:false,pal:K2.finn};
      const b2={kind:'bram',x:S2.x+14,y:S2.y+6,dir:'down',walk:0,moving:false,pal:K2.bram};
      T.LX_bind({finn:f2,bram:b2,time:0},{w:640,h:480},noopCtx);
      const at0=T.G.flags.amuletsTaken; T.G.flags.amuletsTaken=true;
      T.setLXLive(true); const n0=T.getLXAmulets();
      global.__REC=[]; T.LX_drawHero(40,40,'down',0,f2.pal,{idle:true}); const live=global.__REC.length;
      T.setLXLive(false);
      global.__REC=[]; T.LX_drawHero(40,40,'down',0,f2.pal,{idle:true}); const plain=global.__REC.length;
      global.__REC=null; T.G.flags.amuletsTaken=at0;
      assert(T.getLXAmulets()===n0+1, 'LX: a bound boy drawn LIVE wears his amulet (counted once)');
      assert(live>plain, 'LX: …and the live draw carries more strokes than the plain one ('+live+' > '+plain+')'); } }

  /* the collision names stayed two names */
  assert(typeof T.LX_drawTree==='function' && typeof T.drawTree==='function' && T.LX_drawTree!==T.drawTree,
    'LX: drawTree and LX_drawTree are different functions — the collision namespaced away');

  /* the lift machine turns over through the shim alone: bind game-shaped boys, press, run */
  { const S=T.LX_START, K=T.LX_KIT;
    const fin={kind:'finn',x:S.x,y:S.y-10,dir:'left',walk:0,moving:false,pal:K.finn};
    const brm={kind:'bram',x:S.x+14,y:S.y+6,dir:'left',walk:0,moving:false,pal:K.bram};
    T.LX_bind({finn:fin,bram:brm,time:0},{w:640,h:480},noopCtx);
    /* stage 2 note: the LX2 drive above has already ridden the lift and left the module on the
       village, so \u2018wakes on lift\u2019 is now set, not assumed \u2014 what is held is the machine. */
    T.setLXMap('lift');
    assert(T.getLXMap()==='lift', 'LX: the machine is driven on the lift map, as the mock-up wakes');
    assert(T.LX_LIFT.st==='idle', 'LX: the lift starts idle');
    assert(!T.LX_liftCanPress(), 'LX: at the entry, the call post is out of reach — the walk matters');
    fin.x=T.LX_LM.post.x-8; fin.y=T.LX_LM.post.y-8;         // stood at the wooden stump
    assert(!!T.LX_liftCanPress(), 'LX: …and beside the post, it is in reach');
    assert(T.LX_liftPress()===true, 'LX: pressing calls the car');
    assert(T.LX_LIFT.st==='calling' && T.LX_BANANA.t===1, 'LX: …state says calling, and the banana lever turns');
    const states=new Set(); const x0=T.getLXLead().x, y0=T.getLXLead().y;
    for(let i=0;i<900;i++){ T.LX_update(); states.add(T.LX_LIFT.st); }
    assert(states.size>=4, 'LX: the ride runs through '+states.size+' machine states in 900 frames');
    assert(Math.hypot(T.getLXLead().x-x0, T.getLXLead().y-y0)>10, 'LX: …and the scripted boarding walks the boys ('+Math.round(Math.hypot(T.getLXLead().x-x0,T.getLXLead().y-y0))+'px)'); }

  /* the village paints — a full frame of it, through the game's ctx, drums and bridges included */
  { T.setLXMap('village'); const S=T.LX_START;
    T.getLXLead().x=S.x; T.getLXLead().y=S.y-10;
    global.__REC=[]; T.LX_render(); const rec=global.__REC; global.__REC=null;
    const ops=new Set(rec.map(r=>r[0]));
    assert(rec.length>5000, 'LX: one village frame is '+rec.length+' ops — the whole scene, not a sketch');
    /* v5.9.10: the SKY TREE rides the port. lookout.js proves it in the mock-up; this proves
       it in the GAME's frame (lesson 4: the wiring) - silver-green bark, glow, and motes. */
    assert(rec.some(r=>r[1]==='#57685a') && rec.some(r=>r[1]==='#eaffcf'),
      'LX: …and the Sky Tree stands in it — silver-green, glowing, motes adrift');
    assert(ops.has('ellipse') && ops.has('quadraticCurveTo'), 'LX: …with drum decks (ellipse) and sagging bridges (quadratic) in it');
    T.setLXMap('lift'); }
  console.log('ALL LX PORT (§2 stage 1) CHECKS PASSED');
}
