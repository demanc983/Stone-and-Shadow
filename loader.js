'use strict';
const fs=require('fs');
let raw=fs.readFileSync(process.env.GAME_RUN||'game.js','utf8');   // v5.14.3: GAME_RUN=dist/game.min.js runs the suite on the published code; source pins still read game.js
const exposure = `;globalThis.__T={ tootWelcome, tootLead, tootLawTime, tootObj, updateOwlWander, boxBlocked, aldricAskWhich, aldricAdvise, aldricTrialsLeft, hlOakhideGreet, hlHutWelcome, hlLongsightAside, get HL_LONGSIGHT_ASIDE(){return HL_LONGSIGHT_ASIDE;}, hlTrialsLeft, hlIntro, drawNestwarden, hlGest, hlNow, hlKnotWelcome, hlShopWelcome, tileBlocked, hlFaceBoys, hlFaceRestore, hlSpeakerSync, hlKitchenState, hlNurseryState, hlEggTake, hlPayPot, useSpitDrink, readApeLaw, spitBand, tootAtShelf, hlHenLook, hlChamberScene, LX_moveHero, boysFaceEachOther, pagesAreBoysTalking,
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
  getLXM:()=>LXM, setLXM:v=>{LXM=v; LX__live=!!v;}, getLXLive:()=>LX__live, lxSyncMode, lxFrame, lxAct, lxActLabel, lxEnter, drawLx, LX_faceAlong, LX_moveHero, LX_updateFollow, LX_trailAt, LX_BRIDGES, updateHlPlay, hlPlayStart, hlPlayStop, hlWinchTurn, hlRopeReady, hlWinchStart, hlRopeStart, hlHomeApes, HL_WINCH, hlStepGo, hlRoofOpen, hlAscentHides, hlPlayHides, drawHlPlayOver, drawHlPlayUnder, LX_drawHutBuilding, hlByeSteps, hlDeckCrowdStart, LX_SHAFT, LX_HUTS, LX_hutDoor, getInput:()=>Input, LX_walkableAt, LX_hutSignPos, LX_TELEPOST, LX_vineSpots, get LX_BRIDGES(){return LX_BRIDGES;}, LX_lmEdgePosts, LX_COUNCIL, tpNetworkOn, postboxUse, getLXFauna:()=>LX__faunaDrawn, getHlgFauna:()=>hlg__faunaDrawn, hlCallPostNear, hlCartDown, LX_atHutDoor, hlgHiddenWay, hlClerkWhere, hlClerkHome, LX_SP, hlBoardsApe, hlInkpawAsk, hlBoysBehindDoors, hlNudgeDraw2:hlNudgeDraw, lxScriptedNow, get LX_LIFT_ST(){return LX_LIFT.st;}, drawHlParrot, hlParrotSay, routeControls, loop, drawFlame, drawPipeTorch, drawHlBenHut, drawHlApe, hlgBenClearing, hlBenState, drawHlRocker, drawHlIronFire, hlKit, get HL_ROOF(){return HL_ROOF;}, getCtx:()=>ctx, hlNameRefused, hlNameDone, hlKeyStage, sellFlowers, hlBlocksTick, hlgDrawFauna, drawHlGroundOverlay, getLXApes:()=>LX__apesDrawn, LX_drawApe, get LX_APE_KIT(){return LX_APE_KIT;}, getLXChimps:()=>LX__chimpsDrawn, LX_drawChimp, councilChimps, drawCouncilRoom, LX_villageWalkers, LX_APE_PREVIEW, getLXWalkers:()=>LX__walkersDrawn, lxNpcHere, lxTalk, getDialogue:()=>Dialogue, lxHutHere, LX_councilDoor, lxDoorDist, hlSay, hlTrialsLeft, hlChamberScene, hlFirstOrderScene, hlHoistScene, hlHoistState, hlWinchLook, hlBeamHaul, drawHoistHouse, drawHlBeam, drawHlGroundMap, updateGatewayDeer, doTalk, hlSlipFrame, hlSlipDraw, hlSlipPending, LX_LIFT, lxTalk, hlGreetFrame, hlGreetDraw, hlNudgeDraw, hlOakhideNudge, hlRingObj, hlTalkRingLX, hlNameScene, hlRoomStill, hlCouncilState, hlLookoutState, hlCeremonyNow, drawHlLoom, drawHlNest, drawHlHen, drawHlPerch, drawHlCrate, drawHlBarrel, hlStampOffer, hlPitchLook, hlHenLook, currentAreaMapHeld, challengesFor, freeUpHero, hlStartAscent, hlAscentFrame, hlAscentDraw, hlEndAscent, hlBirdFrame, hlBirdDraw, hlTalkNpc, setObjective, itemCount, hlHollowFrame, drawSpitHall, hlSpitHallState, doInteract, spitThrow, spitFrame, getSpit:()=>G.spit, spitDistance, hlAcrossCounter, hlAcrossRail, hlApeNear, mapPinFor, buyBanana, useBanana, hlSpitDemo, spitStartGauge, spitNearLine, spitEligible, get SPIT_LINE(){return SPIT_LINE;}, spitLaunch, spitBand, drawSpitGauge, onAction, LX_drawOwlW, drawHlApe, hlShopMenu, hlShopWelcome, hlKnotWelcome, hlIntro, hlGreetPost, hlClerkHome, camZoom, hlRouteTo, hlBridgeGraph, hlStandLook, hlStandBuy, hlStandOwned, outfitPal, hlLoanTake, hlLoanOut, hlLoanReturnAll, drawHlStand, drawHeldWeapons, skyBowOwned, skyBowBand, skyBowCut, get HLSTOCK(){return HL_STOCK;}, startHlRide, updateHlRide, ambCpuDefend, ambSpawn, mortarGreet, hlSpeakerSync, hlSpeakerKit, ambHurt2:ambHurt, get HLR2(){return HLR;}, get TILEFN2(){return TILEFN;}, get SOLID2(){return SOLID_GROUND;}, getObjText:()=>el.objText&&el.objText.textContent, get LX_Cam(){return LX_Cam;},
  CHIPTUNES, hzOf:_hz, musicForMap,
  hlCartRect, drawHlShaftGlass, drawHlCartGlass, drawHlLiftDoor, drawHlGroundOverlay, drawHlBanana, hlBananaAngle, HLS, HL_BANANA,
  tileHlRug, HL_RUG,
  hlShopWelcome, hlNurseryState, hlOakhideGreet, hlNudgeDraw, LX_councilDoor, hlGreetPost,
  LB_SPREADS, LB_openBook, LB_close, LB_turn, LB_act, LB_render, readApeLawBook, tootAtShelf, LB_frame,
  get LB_autoNow(){return LB_auto;}, get LB_stateNow(){return LB_state;}, get LB_tNow(){return LB_t;}, get LB_COVER_HOLD(){return LB_COVER_HOLD;}, LB_coverHold, get LB_pageNow(){return LB_page;}, get LB_openNow(){return LB_open;}, get LB_pageNow(){return LB_page;}, get LB_openNow(){return LB_open;},
  HL_HUG_LINES, hlPathCam, camTarget,
  hlRestStart, updateHlRest, HL_REST_LINES, updateMovers, drawBall, drawHlNest,
  hlLiftStart, updateHlLift, hlLiftCage, drawHlCallPost, drawHlSapling, tileHlTrack, fadeTo,
  hlKnotFirstPages, hlGest, hlSpeakerSync, hlSpeakerKit, hlKnotWelcome,
  /* v5.12.0 */ get Sound(){return Sound;}, get Music(){return Music;}, get HL_ZIP(){return HL_ZIP;}, hlZipAsk, hlZipStart, updateHlZip, hlZipRiding, hlZipHidesLX, hlZipStand, hlZipTopCable, hlZipGndCable, hlZipGndLen, hlZipDrawLX, hlZipDrawGround, drawHlZipPost, drawHlZipTopPost, drawHeroHang, hlgZipClear, LX_nearZip, LX_onZipPost, LX_walkableAt, LX_nearThing, lxActLabel, lxAct,
  hlNudgeTarget, hlTalkRingLX, LX_APE_PREVIEW, LX_render, drawLx, LX_W2S,
  /* v5.12.1 */ hlLiftCage, hlCartRect, hlBoysBehindDoors, get BEN_BED(){return BEN_BED;}, get BEN_TABLE(){return BEN_TABLE;}, get BEN_RUG(){return BEN_RUG;}, drawHlBenBed, drawHlBenTable, drawDoor, get HL_CLINK_EVERY(){return HL_CLINK_EVERY;}, openDialog, hlLookCam, get HL_BENCH(){return HL_BENCH;}, drawHlRopeBench, drawHlDrawBench, get DP_COLS(){return DP_COLS;}, get DP_colNow(){return DP_tool;}, get DP_toolNow(){return DP_tool;}, get DP_stampNow(){return DP_stamp;}, drawHlDrawPencil, updateHlDraw, hlDrawStart, get DP_openNow(){return DP_open;}, get DP_elNow(){return DP_el;}, DP_pick, DP_pickStamp, DP_down, DP_move, DP_up, get DP_opsNow(){return DP_ops;}, DP_undo, DP_clear, DP_title, DP_done, DP_show, DP_view, DP_bookOpen, DP_bookTurn, DP_pinUp, get DP_bookNow(){return DP_book;}, get DP_viewingNow(){return DP_viewing;}, get DP_MAX(){return DP_MAX;}, get DP_STAMPS(){return DP_STAMPS;}, get DP_RUBBER(){return DP_RUBBER;}, get DP_TIN(){return DP_TIN;}, get DP_NPEN(){return DP_NPEN;}, /* v5.12.2 garden */ hlBenGardenStage, hlBenGardenIn, hlBenGardenTrees, hlBenBeds, hlBenGardenFrame, hlBenGardenDraw, get BEN_GARDEN(){return BEN_GARDEN;}, get BEN_FRIDGE(){return BEN_FRIDGE;}, drawHlBenFridge, drawBenBed, wrenBuy, useGwSeeds, hlParrotHint, hlParrotNear, hlSnackId, hlSnackTake, digTargetFor, /* v5.12.2 */ spitPoolNear, hlSpitPoolHere, hlWarmroostDemoOffer, hlSlipRoute, hlSlipNodeOf, hlSlipNodePath, hlSlipOffScreen, hlSlipLeave, drawSlipShowered, get LX_LINKS(){return LX_LINKS;}, get LX_NODES(){return LX_NODES;}, getWrDemo:()=>G.wrDemo, get DP_cvNow(){return DP_cv;}, get DP_ovNow(){return DP_ov;}, DP_touch, DP_zoomReset, get DP_zoomNow(){return DP_zoom;}, get DP_pinchNow(){return DP_pinch;}, get DP_pinchLockNow(){return DP_pinchLock;}, DP_fill, get DP_penShownNow(){return DP_penShown;}, DP_frame, DP_boxRect, get DP_pensNow(){return DP_pens;}, DP_canPaint, get DP_lastPenNow(){return DP_lastPen;}, drawHlPinned, DP_thumb, DP_replay, getCtx:()=>ctx, packCatalog, packDo, packUISelSet:(id,a)=>{ packUISel=id; packUIAct=a; packUIQty=1; }, actionLabelFor, onAction, get HLL(){return HLL;}, get HL_HOIST_WAY(){return HL_HOIST_WAY;}, drawHoistHouse, drawFkPlatform, drawHlExitFrame, /* v5.12.4a */ get HL_EXIT_H(){return HL_EXIT_H;}, /* v5.12.5a */ hlLsEscorting, hlLsHollowAsk, hlLsWrongWay, hlLsFollowFrame, hlLsFollowDraw, hlLsRoomFollow, hlLsCouncilStart, hlLsCouncilTick, hlInkWalkFrame, councilChimps, hlLookoutState, hlCouncilState, hlChamberScene, hlNudgeTarget, lxTalk, get HL_LSC(){return HL_LSC;}, get HL_LS_STRAY(){return HL_LS_STRAY;}, get HL_INK_OUT_WAIT(){return HL_INK_OUT_WAIT;}, drawHlExitFrame, LX_councilDoor, LX_APE_PREVIEW, get LX_TRAIL(){return LX_TRAIL;}, hlRouteTo, hlRouteLeft, drawPostbox, get POP(){return POP;}, get HL_LS_TRAIL(){return HL_LS_TRAIL;}, /* v5.12.5 */ get LX_LIFT(){return LX_LIFT;}, LX_boysRising, get HL_ARRIVE_C0(){return HL_ARRIVE_C0;}, hlCartRect, get HL_DIAL(){return HL_DIAL;}, updateHlLift, hlLiftStart, lxEnter, drawPillarBox, hlSpittoonMouth, get HL_SPIT_RING_WAIT(){return HL_SPIT_RING_WAIT;}, spitLaunch, hlSpeakerSync, hlHoistScene, hlHoistState, hlgDrawSkyTree, drawHlGroundMap, get getMoWalk(){return G.moWalk;}, hlBenGardenMargin, hlBabiesTick, hlBabySteer, hlBabyState, hlBabyWants, hlBabyBlocked, hlBabyToySpot, get HL_BABY_SPEED(){return HL_BABY_SPEED;}, get HL_BABY_PLAY(){return HL_BABY_PLAY;}, drawHlDiner, drawHlStool, hlWhoIsLongsight, hlKnotBeamPos, get HL_BEAM_ROLL(){return HL_BEAM_ROLL;}, getKnot:()=>G._hlKnot, setKnot:v=>{G._hlKnot=v;}, get LX_HUTS(){return LX_HUTS;}, drawBookstore, get TP_FLY(){return TP_FLY;}, updateTpFly, tpGo,
  get AMB_OPEN(){return AMB_OPEN;}, ambFree, ambMove, ambKill, ambFend, ambSmoke, ambBuildMap, ambVertical, hurtEnemy, drawAmbush, get LB_musicWasNow(){return LB_musicWas;}, LB_sound, hlSay, hlOakhideGreet, drawHero2, get LXM2(){return LXM;}, leadHero, other, setLXM:v=>{LXM=v; LX__live=!!v;}, lxSyncMode, get LX_Cam(){return LX_Cam;}, placeHeroes,
  HLG, hlgEntry, hlgFloor, hlgTreeSpots, hlgTorchSpots, hlgReserved, hlBeamObj, hlBeamSync, hlBeamDrop, hlBeamLoad, hlBeamCarryLabel, hlBeamCarryAct, hlGroundFrame, hlDescend, hlLandAtTop, hlKnotFrame, hlKnotDraw, drawHlBeamCarried, drawHlBeamInCar, drawHlVine, drawHlBracken, drawHlHollowDoor, drawHlCallPost, drawHlRide, updateDowned, doAttack, onPower, moveHero, doorNear, drawTree, get LX_LIFT2(){return LX_LIFT;}, get POW_DUR_LV4(){return POW_DUR_LV4;},
  /* v5.12.3 */ get HL_BARS(){return HL_BARS;}, hlBarX, hlSwingDue, hlSwingStart, hlSwingNanny, hlSwingPos, updateHlSwing, hlSwingTap, hlSwingFail, drawHlSwingBoy, drawHlSwingHud, drawHlBarsFrame, drawNestwarden, drawRookery, get ROOK_RUG(){return ROOK_RUG;}, get ROOK_WINDOWS(){return ROOK_WINDOWS;}, hlPinTake, DP_bookList, hlSpitHallState, hlKnotFirstPages, LB_arrowBox, LB_arrowAt, LB_drawArrows, get LB_ARROW(){return LB_ARROW;}, buildTootBooks, drawHlApe, drawHlLongBench, hlBabyIn, hlBabyOut, hlBabyPhase, hlBabyCycle, get HL_BEDS(){return HL_BEDS;}, get HL_BABY_SPOTS(){return HL_BABY_SPOTS;}, drawHlBed, hlFarmHens, hlFarmHenFree, hlFarmHensTick, hlFarmHenNear, hlFarmHenPickUp, hlFarmHenPutDown, drawHlFarmHen, drawHlHeldHen, get HL_HEN(){return HL_HEN;}, get HL_FARM_HEN_SPOTS(){return HL_FARM_HEN_SPOTS;}, get SPEED(){return SPEED;},
   /* v5.14.0 */ HL_HUT_KEEPER, hlgPosts, nearWater, tryOutfitOn, hlHoistState, HL_BARS, hlSlipRouteRaw, sellFlowersN, qtyAsk, hlKnotWorkPages, hlDlgMore, hlBeamTiles, hlBeamHop, hlBeamRolling, hlRouteSmooth, hlLineWalkable, hlPatrolSoldiers, hlPatrolRoute, hlBarBabyTick, hlBarBabyPos, hlDkSendBird, hlDkTick, hlMoUpTalk, outfitIsOwned, drawBenFountain, BEN_FOUNTAIN, HL_BEAM_WOW, HL_BB, /* v5.13.2 */ openDialog, devJumpRenownDone, devOwlTownComplete, devApplyRecorded, DEV_HL_RENOWN, /* v5.13.1 */ hlChantBeat, hlHallGathered, hlHallAway, hlHallCheer, hlChantStart, hlHallChantTick, hlThroneApe, startHlFinale, updateHlFinale, drawHlFinale, hlFinaleEnd, HL_HALL_GOERS, HL_HALL_KITS, HL_LS_WAIT, HL_LS_ROAD, HL_THRONE, HF_S2, HF_S3, HF_TITLE, HF_END, hlPatrolRoute, hlBehindHut, LX_walkerRouteFor, LX_bridgeSagAt, drawCauldron, hlDeckCrowdTick, hlDeckCrowdDraw, hlDeckCrowdStart, hlDeckKit, renderChallenges, LX_skyCrown, LX_SKY_TOP, hlSpliceK, hlPewLook, toggleLantern, lanternOn, hlAcrossRail, hwToVillage, hlStartAscent, offPic, HF_CAPS, HF_GIVE_A, HF_GIVE_B, HF_TURN_A, HF_TURN_B, HF_TURN_SEED, HF_ON, hfCapAt, hfGive, hfSteps, drawHlFinale, Music, HL_CHANT1, HL_CHANT2, HL_CHEER_T, /* v5.13.0 */ hwS, hwNext, hwTarget, hwLabel, hwAct, hwSync, hwLay, hwDropRoot, hwLightRoot, hwRollTick, hwRollStart, hwCrack, hwWakeStart, hwWakeTick, hwToVillage, hwWakeLanding, hwCarvePages, hwHintPage, hwBedReady, hwBedDug, hwBedClear, hwFlow, hwAllLit, hwRootDone, hwRootPts, hwCam, get HW(){return HW;}, get HW_ROOTS(){return HW_ROOTS;}, buildHollow, drawHollow, drawHwProp, drawHollowDark, hlHollowFrame, hlSummonPages, hlWakeUpFrame, hlNameScene, hlFirstOrderScene, hlChamberScene, hlInkFanfare, hlSkyBedState, hlSkyBedAct, hlSkyBedFrame, drawHwSkyBed, get HL_SKYBED(){return HL_SKYBED;}, get HL_SKY_GROW(){return HL_SKY_GROW;}, get HL_TREE_LINES(){return HL_TREE_LINES;}, hlSayCore, get LX_TALK_POOL_TREE(){return LX_TALK_POOL_TREE;}, hlAscentFrame, hlStartAscent, hlEndAscent, startDig, LX_skyTreeLight, powCdMax, followLeader, routeControls, camTarget, enterDoor, lxTalk, hlSlipPending, hlCeremonyNow,
  /* v5.12.4 */ hlBenchSit, updateHlMeal, hlMealOrder, hlHpLeg, get HL_MEAL(){return HL_MEAL;}, hlRookFlyer, hlRookPerchPos, drawRookBird, drawRookFlight, drawHlPerch, get ROOK_FLY(){return ROOK_FLY;}, hlBenClock, drawHlRestDark, hlGiveLaw, LX_staff, LX_drawApe, get LX_APE_KIT(){return LX_APE_KIT;}, hlHutWelcome, get HL_HUT_KEEPER(){return HL_HUT_KEEPER;}, hlKitchenState, get NW(){return NW;}, get NH(){return NH;}, get DP_el(){return DP_el;}
};`;
function CK_ONCE(src){ return (src.match(/const CK=0\.56, CPY=base-92;/g)||[]).length===1; }
/* v5.14.0 speed: the WORLD CACHE. Building Part 2's maps is ~60% of a check run, and every
   fresh() rebuilt them from scratch. Now each part's maps are built ONCE per process and every
   later buildWorld gets a deep copy - arrays and plain objects copied (shared references and
   cycles preserved), functions and canvases kept. WCACHE=0 turns it off; WCACHE_VERIFY=1 builds
   for real as well and fails loudly if the copy differs from a true rebuild. */
{ const anchor="  const maps=(part===2)\n    ? {";
  const at=raw.indexOf(anchor);
  if(process.env.WCACHE!=='0' && at>=0 && raw.indexOf(anchor,at+1)<0){
    const end=raw.indexOf(';\n', at);
    const expr=raw.slice(at+'  const maps='.length, end);
    raw=raw.slice(0,at)+'  const maps=__wcache(part, ()=>('+expr+'));'+raw.slice(end+1); } }
globalThis.__wclone=function(v){ const memo=new Map();
  const c=(x)=>{ if(x===null||typeof x!=='object') return x; if(memo.has(x)) return memo.get(x);
    if(Array.isArray(x)){ const y=new Array(x.length); memo.set(x,y); for(let i=0;i<x.length;i++) y[i]=c(x[i]); return y; }
    const pr=Object.getPrototypeOf(x); if(pr!==Object.prototype && pr!==null) return x;   // canvases, Maps, class instances: shared
    const y=Object.create(pr); memo.set(x,y);
    for(const k of Object.keys(x)){ const d=Object.getOwnPropertyDescriptor(x,k); if(d.get||d.set) Object.defineProperty(y,k,d); else y[k]=c(x[k]); }
    return y; };
  return c(v); };
globalThis.__wcacheStore={};
const __wcacheSrc=`function __wcache(part, build){
  /* the ONE thing a builder reads from the game being left: whether the Pike Prince was freed (buildFkPipes3) - so it is part of the key */
  const key=part+'|'+!!(G&&G.flags&&G.flags.p2_fk_princeFreed);
  if(globalThis.__wcacheStore[key]===undefined){ globalThis.__wcacheStore[key]=build(); }
  const copy=globalThis.__wclone(globalThis.__wcacheStore[key]);
  if(process.env.WCACHE_VERIFY==='1'){ const real=build(); const a=JSON.stringify(real,(k,v)=>typeof v==='function'||k==='bake'?undefined:v), b=JSON.stringify(copy,(k,v)=>typeof v==='function'||k==='bake'?undefined:v);
    if(a!==b){ const ra=JSON.parse(a), rb=JSON.parse(b); const path=[]; const d=(x,y,pth)=>{ if(JSON.stringify(x)===JSON.stringify(y)) return false; if(x&&y&&typeof x==='object'&&typeof y==='object'){ for(const k of new Set([...Object.keys(x),...Object.keys(y)])) if(d(x[k],y[k],pth+'.'+k)) return true; } path.push(pth+' real='+JSON.stringify(x).slice(0,160)+' copy='+JSON.stringify(y).slice(0,160)); return true; }; d(ra,rb,''); globalThis.__wdiff=globalThis.__wdiff||new Set(); const k=path[0].replace(/ real=.*/,''); if(!globalThis.__wdiff.has(k)){ globalThis.__wdiff.add(k); process.stderr.write('WCACHE DIFF '+path[0]+String.fromCharCode(10)); } } }
  return copy; }
`;
raw = raw.replace("function buildWorld(part){", __wcacheSrc+"function buildWorld(part){");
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
const T=globalThis.__T;

function drain(label){ let n=0; while(T.G.state==='dialog' && n<80){ T.Dialogue.advance(); n++; }
  if(T.G.state==='dialog'){ throw new Error('dialogue never ended: '+label); } }
function assert(c,msg){ if(!c){ console.error('ASSERT FAIL:', msg); process.exit(1);} else { console.log('  ok -', msg); } }
function objIn(mapName,pred){ return T.G.maps[mapName].objects.find(o=>pred(o)&&!o.gone); }
function placeOn(h,tx,ty,dir){ h.x=tx*16; h.y=ty*16; if(dir)h.dir=dir; }
function onMap(label){ const M=T.G.map, B=T.G.bram, F=T.G.finn;
  const ok=v=>v.x>=0&&v.y>=0&&v.x<M.w*16&&v.y<M.h*16;
  assert(ok(B)&&ok(F),'both brothers are on-screen inside '+M.name+(label?' ('+label+')':'')); }

/* v5.10.4 recovery loader: the harness bootstrap ONLY (stub canvas + eval of game.js +
   the __T exposure), with none of its assertions. The full 4,466-assertion harness was
   lost when the container reset; this is enough to DRIVE the game for probes. */
globalThis.__LOADED=true;
