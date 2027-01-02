# Light & Stone — handover (newest section is at the BOTTOM: v5.21.2)

## Shipped state
- **Live build: v5.13.2** (see the v5.13.2 section). Before that: **v5.13.1**, **v5.13.0**, then **v5.12.5b.** `index.html` in this bundle is the deployed file; `game.js` is the
  matching source with the same `GAME_VERSION`. The page outside the engine script is
  byte-identical to v5.11.3b's.
- Pipeline at handover (3 Nov 2026): v51014check 1,952 assertions; mutate51014 895 mutants in 63 slices, all killed
  (a REAL run - see the v5.12.5a note on the ENOENT trap; 14 old survivors it uncovered were fixed); harness 4,024 green
  (exit 0); hlsweep, childtest, play10 ×10, reach, playtest, v5107check/mutate5107 (20), v4910check, build_tsx +
  engine_check all clean. Headless boot of the spliced page: no page errors, GAME_VERSION 5.12.5a.
- Read in this order: `NEXT_THREAD_PROMPT.md`, then **v5.12.5b**, **v5.12.5a**, **v5.12.5**, **v5.12.4a**, **v5.12.4**, **v5.12.3**, **v5.12.2**, **v5.12.1** and **v5.12.0** below, then the
  v5.11.x sections (after the v5.10.14 block), then the older rules.

## v5.13.2 — test link: "High Line: Renown won" (22 Dec 2026)

Christopher asked for a testing link that drops into the High Line with Renown won and Strength and Wisdom not
begun, everything before it done properly. It REPLACES "Test road ambush" in the Testing menu (button
`mTestRenown`, under "High Line Village"); the ambush still comes on the roads in play and `#dev-ambush` still
forces it (`devJumpAmbush` kept).

- `devOwlTownComplete()` = `devFishLakeComplete()` + the rest of the road in story order: the scroll to Rusty
  (TelePost lines up), Glide's Level Two, Rusty -> Aldric, the sword test + Seal + his walk home, the Seal to Rusty,
  the North Tower watch (rack empty, gargoyles counted), the West Gate, the first road ambush won. Every
  once-only line before the High Line spent (Aldric's praise/lake report/post-Glide, Eric, Toot, Gale, Stewie,
  King's cheer, Slip gone from the Lake, the three achievement flags). 2 stamps, 150 coins.
- `devJumpRenownDone()` = that + `devApplyRecorded(DEV_HL_RENOWN)`, landing in the Great Hall's box.
- **`DEV_HL_RENOWN` is RECORDED, not hand-written**: `node renowncap.js` plays the High Line through the game's
  own talks and actions (welcome + map plate, the uproar, Oakhide's rumour, Toot's shelf and the book, the Law
  GIVEN to Inkpaw, the hen x3, Downfeather, Old Ben's garden via bengarden.js, Honeypaw's mix, drink, pot, throw,
  the flask at the pool, Inkpaw ticking Renown) and writes the flags / bag / room-object diff into game.js.
  **`node renowncap.js --check` is now in the pipeline**: if a change to that path makes the recording stale,
  re-run `node renowncap.js` and commit the new line.
- Slip's first visit and meeting Longsight and Strongknot are deliberately still to come.
- Tests: v51014check `--- v5.13.2 ---` (2,143); mutate51014 +17 mutants (2 retired as redundant code).
  Screenshot scenario `hs_scenes/renown.js`.

## v5.13.1 — the Great Hall, the chant, and the medal ceremony (22 Dec 2026)

Christopher's six, from two phone screenshots of v5.13.0. Pushed to `main` (index.html only).

1. **The black "End of Part 2" card is gone** (`chapterCard('End of Part 2…')` and `hlPartEnd` deleted).
2. **The naming is short** (`hlNameScene`, 3 pages: Inkpaw confirms the Trials, Arlo names Longsight). The kerchiefs
   are retired (`hlKerchiefScene` deleted; `p2_hl_kerchiefs` is never set). Then **the hall chants**: `hlChantStart` ->
   `G._hallChant` run by `hlHallChantTick` (update loop, council only, waits while a box is open): `chant1` (210 frames,
   a drum beat + "LONGSIGHT!" pop every 26) -> "Me? You are calling for me?" / Axel -> `chant2` (louder, every 16) ->
   "All of you. Truly." / "Then I will not keep you waiting." -> `walk` (up the east aisle x=16, along the dais front,
   `HL_LS_ROAD`, `o.walkPh` animates her legs) -> she sits (`p2_hl_nominated`+`p2_hl_seated`, fanfare, `G._crestT` lights
   the crest) -> `cheer` 120 frames -> `hlFirstOrderScene` (her charge, 8 pages, ends "But first. Come up here, both of
   you.") -> `startHlFinale` 500 ms later. During the chant every named ape `o.cheer`s and the benches jump (`G._hallCheer`).
   Never saved: an interrupted chant replays from the naming; `hlNameDone` (dead) now also leads to the chant.
3. **Every ape is in the hall** (`HL_HALL_GOERS`, 15: the 13 hut keepers/regulars plus the Sky Kitchen's two diners),
   APPENDED to the council map as staging figures (`hall:true`, ids `hlhall_*`, no interact), shown by `hlCouncilState`
   while `hlHallGathered()` = ceremony window OR (support and not `p2_hl_partEnd`). `hlHallAway(map)` (render, every
   `hlroom_*` but the council) hides their hut selves (`_hallAway` is saved, so reloads restore); the diners' painter
   returns early; Old Ben's chair is still drawn by the fire. Longsight waits at `HL_LS_WAIT` (17,13) among them, and her
   lamp-room is empty for the whole gathering.
4. **Longsight sits IN the chair**: `o.throne` -> `hlThroneApe` (centred on `HL_THRONE` = the chair drawCouncilRoom paints,
   clipped at the cushion, the seat edge + chair arms repainted over her, shins hanging off).
5. **Oakhide (8,4) and Ironback (13,4) flank the chair** for the whole gathering (positions forced in `hlCouncilState`,
   so old saves follow).
6. **The medal ceremony** (`startHlFinale`/`updateHlFinale`/`drawHlFinale`/`hlFinaleEnd`, `G.hlFinale.T`, 1080 frames; the
   clock stops while a box is open; HUD hidden and restored). Shot 1 (0-300) THE AISLE: the boys walk up the red carpet
   between silent ranks (named apes + red/blue villagers) to the dais, Longsight before the chair, the guards either side.
   Shot 2 (300-640) THE MEDALS: front on; a gold medal flies to Arlo ("Arlo. For Renown, Strength and Wisdom."), then
   Axel; the silver seed rises into Arlo's raised hands ("And the first seed of the healed tree." / Old Ben's garden).
   Shot 3 (640-1080) THE CHEER: from behind the four of them out over the cheering hall, silver and gold falling,
   "END OF PART 2 / The High Line stands with Owl Town" painted in, fade. Then `p2_hl_medals`, `p2_hl_seedGiven`,
   `p2_hl_partEnd`, back in the guests' box (keep exploring): Axel "Medals, Arlo! Real medals!" / Arlo "Come on. The
   Great Owl is waiting." Pack: **High Line Medals** (x2) + the seed. Missed it? The chamber replays it; the banner reads
   "Go to the Great Hall. Longsight has something for you." until it is done.
- Save migration: a pre-5.13.1 save with `p2_hl_partEnd` gets it cleared, so a child who saw the black card sees the
  ceremony next time in the Great Hall (the seed is not given twice).
- Longsight's after-lines now match the chant ("The whole hall, shouting my name…"); Aldric's 15-word line trimmed to 14.
- Tests: v51014check `--- v5.13.1 ---` block + the HALL/NAMING blocks reconciled (2,123); mutate51014 +41 mutants, 5
  re-aimed (1,000); harness 4,015; hlsweep/childtest drive the chant and the film to the end. Headless shots:
  `hs_scenes/hall3.js` (chant, seated, six film frames), `hall4.js` (her walk).

## v5.13.0 — the Wisdom Trial heals the Sky Tree; Part 2 ends in the Great Hall (21 Dec 2026)

Christopher's redesign (design doc: https://claude.ai/artifact/DZK3a2Z3JZtgLSAXMHjEWh). Pushed to GitHub
(demanc983/stone-and-shadow, `main`, index.html only).

**The Founders' Hollow is a new room** (`buildHollow`, 20x15; one layout table `HW`; flags in `p2_hl_hw`;
`hwSync` derives the objects from the flags every frame, so a mirror-era Wisdom lands healed). The mirror
puzzle (`hlBeam`, `hlMirrorAt`, `hlmirror`, `hlring`) is gone; `hlNameChoice`/`hlNameRefused`/`hlNameDone`
stay defined but unused. Steps, all ported actions: lamps (`pipetorch` + `lighttorch`, Arlo's Light) ->
reveal -> SMASH stones (`hwCrack`, diagonal too) -> DIG grit (`hwgrit`, the shovel or the old one by the
stair; `startDig`/`tickDig`) -> ROLL the ancient boulder 3 tiles (`hwRollStart`, its own roll, the cave's
`updateAncientBoulder` skips `hw` boulders) -> LIFT the beam off root C -> LIFT/LAY roots (Stone; drops
THUMP when it runs out) -> Arlo walks a laid bed to pack it -> SMASH the rockfall, DIG the channel, TAKE the
Great Ape's can, FILL at the basin, walk it over the bed -> LIGHT each root (Arlo) -> LIGHT the heart ->
`hwWakeStart` (sets `p2_hl_chWisdom`) -> 390-frame waking -> `hwToVillage` -> `hlAscent` with
`mode:'wake'` (`hlWakeUpFrame`) -> `hwWakeLanding` (Strongknot on the deck).
Hollow-only rules: `powCdMax()` 180 in the Hollow; the boy you are not playing keeps his power paused
(updateDowned); after SWITCH the other boy stays until the lead is 6 tiles away (`G._hwStay`); the next job
glows in the right boy's colour (`hwNext`); "My turn!" from the other boy; hints at 45 s / 90 s (`hwHintPage`).
`drawHollow` (floor, beds, channel, roots), `drawHwProp` (heart, carving, can, shovel, fall, basin, beam),
`drawHollowDark` (pitch -> lamp pools -> silver). `LX_skySilver` draws the healed silver on the Sky Tree.
Save: `applySave` drops any `hlhollow` snapshot older than 5.13.0.

**The ending.** Third Trial won -> `hlSummonPages` (Strongknot after the silver ride or the Strength ride,
Inkpaw's fanfare if Renown is last; `p2_hl_summoned`; banner "Go to the Great Hall for the announcement.").
`hlNameScene` is the Great Hall: straight to Longsight, 14 pages -> kerchiefs (unchanged) ->
`hlFirstOrderScene` is now Longsight's charge (Great Owl, inside the Big Owl; light the Big Owl) ->
`hlSeedScene` (the first Sky Tree seed, `p2_hl_seedGiven`) -> `hlPartEnd` (card "End of Part 2",
`p2_hl_partEnd`). The chamber picks up a missed seed/end card. Banner after: "The apes are coming! Go to Owl
Town and tell the Great Owl." Brown Owl, after the support: Longsight's message, then the card "Part 3: coming
soon" (`p2_ot_part3Seen`). Owl Town says "Great Owl" everywhere (was "Wise Owl").
The seed: `hwskybed` appended last on hlground at `HL_SKYBED` [30,18]; PLANT -> grows 600 frames -> PICK ->
Silver Lantern (`p2_hl_lantern`). Old Ben and Petey talk about it.

**Dialogue.** `hlSay` now wraps `hlSayCore`: after the waking and before her charge, each of nineteen apes says a
tree line once (`HL_TREE_LINES`, `p2_hl_treeSaid`). Longsight suspects Gargoyle's raiders once the boys have
seen the wreck (`p2_hl_hwSeenLS`), then a one-line reminder. Slip comes twice (after Trials one and two); her
third visit is retired; Coppergrip's and Darkfeather's follow-ups key off the second; Darkfeather and Rusty say
NORTH. Strength's ride: a bare crown before Wisdom. "Two hundred years" is gone from the dialogue (twenty).
LX boards: `LX_TALK_POOL_TREE` between the waking and the support.

**Tests.** v51014check 2,066 (a `--- v5.13.0 ---` block, ~100 new assertions); mutate51014 959 mutants, all killed in a full 63-slice run
(67 new; 8 stale anchors re-aimed; 3 aimed at the dead naming menu retired; `hwwalk.js` is now copied into MUTDIR - without it the clean run dies of
ENOENT and every mutant "dies" with it); harness 4,016 (mirror and naming-choice checks RECONCILED);
`hwwalk.js` plays the whole Hollow as a child would (BFS walking, SWITCH, POWER, the button) and is used by
`wiswalk.js`; hlsweep/childtest/play10 x10 reconciled (two Slip visits, no naming menu, the Great Hall banner).
Headless shots: `hs_scenes/hollow.js`, `hall2.js`, `tree_cmp.js`.

**Open / parked:** Part 3 (the Night of the Beacon, the battle, Dragon Hill, Slip at the Big Owl with the
smashed lens, Slip revealing who wrecked the Hollow, the Prince's shower). `_devHighOpen` is unchanged.

## v5.12.5b — Toot's door (3 Nov 2026)

- Christopher: **Ironback** is the guard's name (the "Ironhide" in his note was a slip) - nothing to change.
- Toot's bookshop door keeps the v5.12.4a frame and now has the same little tunnel as the High Line exits: drawDoor's
  wide branch passes `HL_EXIT_H` everywhere (it passed TILE off the High Line). TOOTDOOR tests reconciled; mutant
  "Toot's door has no tunnel again" added; the obsolete "Toot's door is halved too" (now the wanted behaviour) removed.
  Suite 1,953; 895 mutants.

## v5.12.5a — Christopher's nine: Longsight and the Founders' Key (3 Nov 2026)

1. **The ring is on the ape being talked to.** `G._hlNudge` now NAMES him ('inkpaw', 'ironback', 'longsight', or the old
   `true` = Oakhide). hlNudgeTarget falls back by that name on a boy's page; Arlo asking Inkpaw no longer rings Oakhide.
2. **Inkpaw is silent in the chamber** while the key errand is open (`keyTold && !hollowKey`): hlChamberScene returns
   before the progress nudge. He talks only when talked to.
3. **New key road.** hlKeyStage: told -> record -> asked -> **trust** (Inkpaw: little hope / who do they trust /
   every Ape trusts Longsight; sets `p2_hl_keyTrust`) -> **agreed** (`p2_hl_greyLS` + `p2_hl_muddyLS`: "If Longsight
   were here, then yes." / "Perhaps if it was Longsight… OK." + Axel "Let’s go and speak to Longsight.") ->
   **follow** (`p2_hl_lsFollow`) -> the chamber scene -> `p2_hl_hollowKey`. The village's keyHint lines gate on
   'trust'. The old keeper/halves-in-the-pack branches are kept for old saves only (Longsight's 'asked' branch is off).
   Christopher's "I dare so" is written "I dare say".
4. **Inkpaw walks out after them.** enterDoor from hlroom_council to highline sets `G._hlInkOutPending`;
   hlInkWalkFrame starts `G._hlInkWalk` at the council door (HL_INK_OUT_WAIT=24 frames behind the boys) to his
   LX_APE_PREVIEW spot. The roster Inkpaw is skipped while he walks; hlClerkWhere returns the walking spot.
5. **"Will Longsight agree?"** hlLsHollowAsk(who): first ask, on the boards, of Oakhide OR Inkpaw - Arlo asks (two
   pages), Oakhide and Inkpaw each "The Hollow!", the asked one: ask her, not me (`p2_hl_lsHollowAsk`). The other one,
   or anybody after, or inside: "You should visit Longsight and speak to her."
6. **Exits: the other half.** drawHlExitFrame: frame the full wall-row depth; the inner `TUN=TILE-H` is a boarded
   tunnel (gradient + board lines); the black `H` is the SOUTH half, touching the bottom of the picture.
7. **Longsight follows.** Lookout talk at 'agreed': nine pages (the trials, the Hollow, both halves, the chair) ->
   "OK… I will follow you." In her lamp-room hlLsRoomFollow walks her map object after the boys; on the boards
   `G._lsFol` walks LX_TRAIL[HL_LS_TRAIL=12] (the second brother aims at 7). Wrong way: **hlRouteLeft** (distance
   left measured ALONG the road - projection onto each leg; hlRouteTo alone starts at the nearest deck's door and
   looked LONGER half way over a bridge, which fired a false alarm on the right road) grows by more than
   HL_LS_STRAY=44 past the best -> "The council isn’t that way." and the boys go back to where they last made
   progress. lxAct: any TelePost / zip / hut door / lift press while escorting is the wrong way too.
8. **The house moves through dialogue.** councilChimps runs on `G._chimpT` (main loop, in the council, whatever the
   state) instead of G.time (which stops while a box is open). `G._councilHush` (Longsight in) -> every chimp sits
   still. Inkpaw at once: "Oh my. What’s happened? I have never seen it this quiet in the Council!"
9. **The handover.** hlLsCouncilStart/hlLsCouncilTick (HL_LSC): Longsight walks door -> box with the boys; Arlo tells
   the house; both agree; Greybrow walks to the rail, gives, "Thank you Longsight.", walks back; THEN Muddyleaf; Arlo
   turns to Axel "Wow, they all really respect Longsight, don’t they."; key joined; she walks out; hush lifts.
   wiswalk.js (shared by harness, hlsweep, childtest, play10) walks this road now.

**Test tooling fixed this session:** mutate51014 did not copy `index.html` into its work dir, and since v5.12.4a the
suite reads the page (the map plate) - so EVERY mutant "died" of ENOENT and the v5.12.4a/v5.12.5 mutation passes were
vacuous. It copies index.html (and wiswalk.js) now; the full set was re-run properly for v5.12.5a and 14 survivors surfaced - all from v5.12.3-v5.12.5 assertions that
never really bit (parrot pop, sinking car, dashed garden marks, the round postbox, five nursery-baby checks, the diners,
Mo's goodbye, the cold-box migration key, the spear point measured on the wrong axis). Each was tightened and re-killed. Also new:
`FAILFAST=1` (set by the mutator) stops the suite at its first failure; `MUT_ONLY=i,j` re-runs named mutants.

## v5.12.5 — Christopher's ten (2 Nov 2026)

1. **The way down, seen.** Boards: CALL -> `godownopen` (doors open, ding) -> `godown` (walk in facing the way they
   walk; a boy who stops getting closer counts as in - the boards hold him a few px off the back) -> `topclosing`
   (doors shut, hold) -> `topsinking` (rise 0->1, car drawn by LX_drawArrivingCar under the platform, needle 1->0)
   -> `topgone` -> hlDescend. Floor: the car starts at `HL_ARRIVE_C0` (floor just above the frame) and the needle
   carries on 0 -> -1. The needle no longer swings on topclosing's own clock and snaps back.
2. Old Ben's dug earth is painted in **drawHlGroundMap** (floor pass) - the plot painted it in the depth sort, over a
   boy's feet. Every bed sown -> the seed packet goes back by itself (hlBenGardenFrame).
3. **TelePost "took me down the lift"**: after any ride down, LX_LIFT was left at `topclosing`; the next arrival on the
   boards (TelePost) finished it. hlDescend resets LX_LIFT to idle; lxEnter clears any half-done trip down. (v5.12.4a
   had already moved the arrival step to the box; the stuck state was the real cause.)
4. **drawPillarBox(g,cx,by,ooo)** - one painter for both canvases (drawPostbox, LX_drawPostbox): plinth, a drum with a
   CURVED foot (near half of its base ellipse), gradient shading and highlight, overhanging rim, dome, finial, hooded
   slot, cipher, door panel; the OUT OF ORDER placard kept. The Owl Town / lake booths are booths, not boxes - unchanged.
5. Strongknot's closing line names only what is missing (beam and cog / the beam / the cog).
6. `HL_EXIT_H=8`: High Line exits half a tile deep. drawDoor's wide branch passes TILE off the High Line, so Toot's
   door (which picked up the frame in v5.12.4a through the shared wide-door branch) keeps its full depth.
7. A ringing throw is aimed at `hlSpittoonMouth()` (hlSpitAimMouth, used by spitLaunch and spitThrow), drops in behind
   the rim, the brass rings (two dings) and rocks `HL_SPIT_RING_WAIT` (54) frames, THEN spitLanded opens the cheer.
   Drivers loop `while(fly || ringWait>0)`. hlSpeakerSync now HOLDS the speaker's ring while their page is up (it was
   150 frames on the page turn, then out).
8. **Mo walks**: arrival - four pages, then she carries the cog (`carryCog`, drawHlCarriedCog) to the drum
   (`HL_MO_FIT`), "Clunk!", back to her bench, then "True as a clock wheel." etc. (her "Fit that." cut). The drum's cog
   is hidden only while `G._moFitting` AND (her walk or a dialogue) is live. Goodbye - moGone latched on close, she
   walks to the door (boys in her path step aside) and only then is hidden (`G._moLeaving`). `walkDraw` npcs paint with
   drawNPC + a step bob. **REGRESSION CAUGHT HERE**: a `//` comment added mid-way along the one-line npc draw chain
   commented out the rest of it, so every npc fell through into `case 'ball'` (a football at NaN). Pinned by the NPC
   NaN-render check. Same trap bit the cog gate and a test line - never end an edit with `//` on a line that carries
   more code.
9. The Sky Tree's buttress on the floor wears `HL_SKY_BARK_FLOOR` (LX_SKY_BARK's silver-green), not red-brown.
10. **Wisdom had no buttons**: `hlHollow` (the door: LOOK / OPEN with the key) and `hlTurn` (the Hollow's mirrors: TURN)
    had handlers and no labels. A sweep of every High Line interactable now finds no unintended blank.

Tests 1,866; mutants 863 (41 new/re-aimed killed in isolation). lxFrame returns if the hand-over dropped LXM mid-frame.

## v5.12.4a — every High Line hut exit framed into the wall (1 Nov 2026)

Christopher: the huts' exit doors should be two tiles wide, black and BUILT INTO the outer wall, not
lying within the room (Old Ben's read as a hole in the floor because his wall band is plank-coloured).
Scoped by him to High Line for now; Home's story door, the cave and the other towns are untouched.

- `drawHlExitFrame(sx,sy)` (just above `drawDoor`): dark timber frame `#2a1a0a` 4px proud on three
  sides, lit lintel + two lit jambs `#5a3a1c`, the black opening across the full two tiles, the faint
  top line, and a threshold plank `#8a6a42` where the boards end. `drawDoor`'s `o.wide` branch now
  ALWAYS calls it (the `full` flag is read no more - h3–h8/council stop painting a one-tile square
  centred across the pair); `drawFkPlatform` calls it for the Lookout (hlroom_h1, tiles (1,14),(2,14)).
  No map data changed, so no migration. Screenshots checked: Ben's, Nestwardens, the Lookout.
- Tests: an `EXIT` block (frame geometry/order, every HL hut's wide door paints 2×1 from its tile
  with no 16-wide square, the Lookout's frame); two stale `has()` pins reconciled; 7 new mutants + 3
  re-aimed (`SLICE=k/771`). `loader.js` exposes `drawHlExitFrame`.
- Still open with Christopher: the game's guard is **Ironback**; Oakhide's line says "Ironhide".

### v5.12.4a, part two — Christopher's fourteen (2 Nov 2026), same version number

1. **Downfeather** - HL_INTRO is his hello ("Well hello dears. I'm Downfeather - I mind all the little ones for
   the village."), so "What brings two boys" went; "argues about yesterday" went; "Oh dear. You two look worn out -
   this can't be easy on you." / "Here's my offer. This room is yours..." (his offer line split to keep 14); "Ape
   rhythm" became "Just be boys in here. OK?"; Arlo's reply stands. Eight pages after the hello.
2. **Babies are walkers** (`G._hlBabies`, `hlBabiesTick` from drawNestwarden): same sleep clock (`hlBabyWants`),
   stepped with `hlBabySteer` (straight first, then a remembered side-step until the straight way opens), blocked by
   every other bed, the blocks, the ball and anything solid (`hlBabyBlocked`, which lets a baby step OUT of something
   that rolled into it). Every so often one toddles to the blocks or the ball, plays `HL_BABY_PLAY` (110) frames,
   pats the ball, and walks off. `HL_BABY_SPOTS` moved clear of the furniture. Long runs: never hemmed in for good.
3. **Honeypaw** - her blocking square follows her feet (tx/ty from px/py in hlKitchenState), so she is solid where
   she stands. The spit rule is said only once they have been to the Long Perch (greeted by Warmroost, a demo, a
   score); before that she offers stew or pie.
4. **Stools** (`hlstool`, appended): two in front of each bench; the inner one answers SIT; the boys sit ON them,
   facing the bench, and step down at the open end. The bench tiles behind the stools have no button now (reach.js).
   **Diners** `hldiner1/2`: on the east row-5 stools facing the row-6 bench (row 3 walled off the shelves - reach.js
   caught it), squashed to 0.8 = sat, taking turns to talk (bubble), spoons; bowls painted by the bench (`diners`).
5. **Staff** 21.6 high (was 36), 3.0 wide (was 3.8), steel spear point ~11% of the length.
6. **TelePost** at the Stores deck, west of the door = the sign mirrored (`LX_TELEPOST` derived from
   `LX_hutSignPos(h4)`); arrival step `_tpTile` derived from it; its reach 26 (40 swallowed the door).
7. **Tinker Mo**: knotTold and not yet registered -> three pages ending "I'd be honoured to help if and when I can.
   Just let me know!".
8. **"Who is Longsight?"** `hlWhoIsLongsight` wraps every hlTalkNpc: first time an ape (not a boy) names her before
   she is met, Arlo asks and that ape answers (three pages, his words split at the sentence). Once (`p2_hl_lsAsked`).
9. **Map plate** (index.html - the page outside the script changed, so splice.py's reference is now
   `index.v5124a.html`): High Line Farm (with an egg), the zip line from the Lookout, Old Ben's Hut where it lands.
10. Ben: "See the land west of my hut?".
11. **Garden 4x3** (x 28..31, rows 16..18), eight beds in rows 16 and 17 inside **blue dots**; a felled margin south
    and west (`hlBenGardenMargin`, built gone - spot list unchanged). THE "Dig here" BUG: a tree is not an
    interactable, so with the Stone running a press facing a tree fell back to the bed underfoot - onAction now
    smashes a faced tree first. Save migration keyed on old bed positions; beds rebuilt from the quest flags.
12. **Shovel stays in hand** at Ben's beds (useHeld keeps G.held for a benbed; tickDig puts it away after the last).
13. "I need my stone powers for this." (the lift beam).
14. **The beam rolls out** of the car on arrival: `K.roll` 0..1 over `HL_BEAM_ROLL` (48), `hlKnotBeamPos`, a wobble,
   a thud and dust; Strongknot waits for it to settle.

Toolchain: play10's 14-word counter now strips dashes like every other counter. bengarden.js walks 8 beds with the
shovel staying out. Tests 1,813; mutants 830 (all new and re-aimed killed in isolation).

## v5.12.4 — Christopher's sixteen (1 Nov 2026)
1. **Old Ben greets them at the door**: `hlroom_ben:'oldben'` in `HL_HUT_KEEPER`, so the keepers' door
   welcome (`hlHutWelcome` → `hlTalkNpc`, white ring `hl_oldben`, latch `p2_hl_greet_oldben`) fires for
   him the first time the boys walk in.
2. **Old Ben is slower, and still now and then**: `hlBenClock(T)` - his animation clock runs at half
   speed and stops for the last quarter of every 600-frame cycle, continuous (no jump); `drawHlApe`
   reads it for `kit==='oldben'` only.
3. **Petey**: "And that is my parrot, Petey…" / "GIVE Petey a snack…" / "Told you. Petey is wise, when
   fed."; the parrot's speaker label is Petey everywhere (`spkr:'Petey'`, never Parrot).
4. **USE Old Ben's bed** (`interact:'hlBenBed'`, label USE): Ben, ringed: "Sorry lads, that bed is mine
   alone." - no rest.
5. **The lift doors on the ground floor**: `hlBoysBehindDoors` hid the boys the instant `closing` began,
   with the leaves still wide open - they are hidden only once `L.doors < 0.5`, mirroring the way out.
   (Reproduced headlessly first: `scratch/liftclose.js`.)
6. **Strongknot's unseen-Council ending**: Arlo "We know an expert for the cog! Tinker Mo. She can fix
   anything!" (one page, to keep fourteen), Axel "Lord Gargoyle took our parents, so we are here to ask
   your Council" / "to help support Owl Town and help us get them back." / "We can also ask them about
   the beam and cog if you like?" ("Old Town" in the ask read as Owl Town.)
7. **Orange and grey pencils**: `DP_COLS` is black, red, ORANGE, blue, green, yellow, brown, GREY, white
   (nine; rubber 9, can 10); the pot is 256px wide, rubber at 194, can at 222; titles say "An orange
   drawing".
8. **The Sky Kitchen**: MIRRORED benches on the west wall ((1..3,4),(1..3,6)), every bench tile solid and
   answering **SIT** (`interact:'hlBench'` on the bench and its blockers, `side`); the honey barrel
   moved to (1,8) out of the bench front (saves older than 5.12.4 re-lay the kitchen). Honeypaw WALKS
   ROUND the benches: every leg of hers goes through `hlHpLeg` - along her row to the middle column
   (x 5), down or up it, along the target's row. **The meal** (`G.hpMeal`, `hlBenchSit` →
   `updateHlMeal`, ticked from `hlKitchenState`): the boys walk round the benches too and sit up on it
   (`cutScale .92`), Honeypaw comes to the bench's end facing along it and asks "Sat down for a bite?
   Today it is stew, or pie. One coin." (Stew / Pie / Nothing just now; skint: "A coin a bowl, loves, and
   your pockets are empty."); she walks to her ovens, a beat of cooking (*stir stir* / *pie, out of the
   oven*), back with the plates in her hands (`o.carryV='plate'` → `drawCarryTray`, Rose's), serves -
   one coin, every heart full - "Here we are. Two bowls of stew, hot as the oven…" / Arlo "Thank you,
   Honeypaw!", then the boys step down and she goes home. `hs_scenes/meal.js`.
9. **The Rookery's birds**: perched birds look about (the head turns the other way now and then, each
   on its own clock); one bird flies every thirty seconds (`ROOK_FLY={every:1800,dur:300}`,
   `hlRookFlyer`): the perches take turns by seed, so no bird goes twice before all have and never two
   at once; the flight leaves the perch, loops the room's middle with wings up and a shadow on the
   floor (`drawRookFlight`, over everything), and lands back; the perch is painted empty meanwhile.
   `drawRookBird` is the one bird painter.
10. **zzz on the black**: the nap's dark was the DOM flash OVER the canvas, so the 'z z z' pops were never
   seen. `drawHlRestDark` paints the black on the canvas (screen space, last of all) with three sets of
   zzz rising through it.
11. **Oakhide never sends them to Inkpaw**: his legend runs "There is a legend, older than this council.
   Leaders chosen by the Ape Trials." (one page) … "Perhaps. But I guard doors and know not much of
   Ape Laws." and INKPAW, stood there, carries the same scene on: "The Laws of the Apes? Toot in Owl
   Town collects old books." / "Maybe he has them. Visit Toot…" (fourteen pages). His reminder: "The
   Laws of the Apes, lad. Toot's books, in Owl Town." / "Go and find out what he has."
12. **Staffs**: `LX_APE_KIT.guard.staff=true` (Oakhide and Ironback) → `LX_staff`: a tall wooden pole
   with white bandaging round the grip, in the right hand front-on and the forward hand side-on.
13./14. **Toot after the reading**: "To enter the Ape Trials you must register with Inkpaw, the town
   clerk." / "Go back to him each time you think a Trial is won." / "Good luck, my friends." - no
   'never asked' exchange, no climbing line, no Aldric line.
15. **Sir Aldric**: the law stage ends "Well done lads - get yourselves back up there to enter with old
   Inkpaw" / "and keep me informed!" (no come-back line; hint "Back up to old Inkpaw, lads. And keep me
   informed!"); the catch-up road (Council seen and Laws read before he hears of either) is ONE scene:
   Arlo "We met the Council. They can't decide anything!", Axel "So we've found The Laws of the Apes and
   we're going to enter" / "the Ape Trials to appoint a new leader!", then his two pages.
16. **The Laws of the Apes** is named so in the pack, with USE and GIVE; the GIVE (`packDo` →
   `hlGiveLaw`) beside Inkpaw on the boards runs the registering (ringed, as a talk is) - the button
   by him says TALK now, and a TALK with the book still in the pack has him ask: "You found it? Then
   GIVE me the Laws from your pack, lads." / "Into my hands, and I will stamp you Challengers."; given
   anywhere else the boys say "Inkpaw should have this. He keeps the record, up on the boards."

**Tests.** `v51014check.js` 1,696 (a v5.12.4 block: Ben's greeting and ring, Petey, his clock, the bed;
the lift pin; the pad's pot; the kitchen - solid benches, the barrel, Honeypaw's routes walked round
the benches, SIT → seat → ask → pie → stove → plates → served → down, and the skint path; the Rookery's
round robin, flight path, empty perch, wings, looking about; the dark and its zzz; the staffs; Toot's
three pages; the Law given away from Inkpaw). `mutate51014.js` 764 (64 new, 25 re-aimed).
v5107check/mutate5107 and harness RECONCILED (the Council ask, Oakhide/Inkpaw, Old Ben's clock).

## v5.12.3 — Christopher's ten, then eight more (31 Oct 2026)
The two PARKED huts were un-parked by this request (Weaver's Round → High Line Farm; the
Rookery reworked). Everything below is in `game.js` at `GAME_VERSION='5.12.3'`.
1. **Old Ben's exit door is twice as wide** - and (#8 of the second list) a BLACK OPENING like the
   other huts: the first door tile (6,10) is `wide:true, full:true` (drawDoor's two-tile black
   branch), a second door tile (7,10) `noDraw`, `id:'bendoor2'`, APPENDED LAST so the room's old
   indices hold. **Migration:** `applySave` drops `s.maps.hlroom_ben` when its object list has no
   `bendoor2` (the room is re-laid; the bentable key stays for older saves). The double-leaf
   wooden painter tried first is gone (`o.dbl` must not reappear).
2. **The ape spit POOL is where Warmroost's demo spit lands**: `hlapespit` at (15,6) in the Spit
   Hall (the demo's flight row; confirmed headlessly with `hs_scenes`-style `rooms.js`). Migration:
   saves older than 5.12.3 lose the pool's tx/ty/px/py so the builder's spot wins.
3. **"She can fix anything!"** - Axel, right after Arlo names Tinker Mo in Strongknot's
   unseen-Council branch of `hlKnotFirstPages`; Axel's two parent pages merged into "Lord Gargoyle
   took our parents. Your Council must help us get them back." so the scene stays at 14.
4. **A kept drawing leaves the bench table** (`drawHlDrawBench` paints a blank sheet); **a pinned
   picture leaves the sketchbook** (`DP_bookList()` = drawings less `F.p2_hl_pinned`; every book
   function reads it; the pack says "The Sketchbook (empty - one pinned up)"; USE on an empty book
   with one pinned: Arlo "Our only drawing is pinned up on Strongknot's wall."), and **the boys
   can TAKE it back**: the blockers over the west bench (1..3,2) carry `interact:'hlPinTake'`,
   label TAKE while something is pinned, `hlPinTake` deletes the flag ("Back in the sketchbook:
   <title>." / Strongknot "Bring it back any time. The pins stay up.").
5. **Strongknot's sketch welcome** adds "If you like, I can pin your picture up in my store."
6. **Sky Kitchen tables**: six `lowtable`s, two columns × three rows from the east wall
   ((9|8) × (4|6|8)), solid; the shelf at (9,4) and the old tables at (7,6),(8,6) removed.
7. **The Rookery**: `drawRookery()` (hooked in the ground-layer switch for `hlroom_h7`) paints a
   round LIGHT-BLUE rug five tiles across in the middle (`ROOK_RUG`, 28 tassels) and FIVE framed
   WINDOWS on the north wall band (`ROOK_WINDOWS=[1,3,5,7,9]`: glass, shine, glazing bars, brass
   handles); one window swings open per 540-frame cycle (ph 60..420) with a bird flying out. The
   worktop at (4,2) and crate at (9,7) became perches (five perches now - two more birds); no
   light-brown rugs or tables remain.
8. **Building blocks** draw again: the `case 'hlblocks'` had been swallowed by v5.11.1's trailing
   comment on the object-draw line.
9. **High Line Farm** (hut h3, `LX_HUTS`/`HL_HUTS`/`HL_SIGN` name + `mark:'egg'`, egg sign painters
   in both painters, the hut's outside is a hen run) with **MUDDYSTEP** (`kp({... hat:'bowler',
   hatCol:'#d8b85a'})`, `HL_INTRO` "Muddystep. I keep the village hens, here at High Line Farm.").
   The whole egg errand is PORTED to him word for word (`case 'muddystep'`: `p2_hl_msTold`, the
   three-eggs bargain, the count, the hen hints, the thanks, "Not even Honeypaw has had any luck
   with her…", "Honeypaw sent you? …"); the coop interior is ported into `hlroom_h3` (nests
   (1..3,2), clutch (7,2), hen (6,2) facing west, crates, grain shelf, barrel, Muddystep (5,4)).
   Threadfinger is GONE from roster, kit, names, gestures and every driver. Honeypaw's and the
   parrot's hen lines point at "Muddystep's hen at High Line Farm". **Downfeather's story is
   REST, RECUPERATE and FUN**: first scene ten pages ("This room is yours. Nap in any bed whenever
   you need." / "Play with the little ones. Kick the ball. Knock the blocks down." / "And those
   bars on the wall - swing them like an ape would!" / "Ape rhythm, loves. One long swing, then
   two quick. I will show you." / Arlo "So kind, thank you!"), every visit after opens "Tired? The
   beds are made. Bored? The bars are up." The nursery's north wall is cleared (hen, nests gone).
   Migration: saves older than 5.12.3 drop `hlroom_h3/h5/h6/h7`.
10. **MONKEY BARS** (`HL_BARS={x0:1,x1:9,row:2,n:7,PAT:[32,16,16],WIN:9}`): a wooden frame on the
   nursery's north wall (`drawHlBarsFrame` from `drawNestwarden`), a post at each end (`hlbars`
   objects `barsW`/`barsE`, APPENDED, `interact:'hlSwing'`, label **SWING**), blockers under the
   rungs. **The rhythm mini-game** (`G.swing`; `hlSwingStart` → `updateHlSwing` → `hlSwingTap`):
   phase `tell` (Downfeather's four-page explanation ONCE, `p2_hl_barsTold`; she steps down the
   rug to watch, `hlSwingNanny`, and back after), `demo` (the translucent FINGER taps the seven
   DOTS out in rhythm - long, quick, quick - `drawHlSwingHud`, blips at each due; "Your turn!"),
   `go` (the boy sways on the rung - `drawHlSwingBoy` → `drawHeroHang`; a tap within ±9 frames of
   `hlSwingDue(next)` moves him 8 frames to the next rung, the clock running through the move;
   too soon / too late → `drop`, "Oof. I lost the rhythm." / "Again! Long, quick, quick. Like an
   ape."), the seventh tap → `land` on the far post's step: `p2_hl_barsN`++, "Ape-tastic!", and
   once `p2_hl_barsDone` with Downfeather "Like a born ape! Go on, again whenever you like." The
   action button is the tap while swinging; hearts and the lead marker are hidden over the hanging
   boy. `hs_scenes/swing.js` drives both posts, the demo, seven in-time taps, a landing and a
   "Too soon" drop, with shots.

**Strongknot's first meeting, amended (1 Nov, same version):** `hlKnotFirstPages` now carries
Christopher's own words - nine common pages ("Visitors!? Nobody comes up here anymore!" … "With
this council, no leader means no decision. Which means no beam or cog.") and three five-page
endings (unseen Council: Arlo's expert who could make a cog, Axel naming Mo "She can fix
anything!", the parents, the offer to ask about the beam and cog, "…Oh yes! But see that Council
for yourselves first lads. Then come back."; seen Council: "We saw the Council. Impossible!" …
"If you become officially stamped Challengers then maybe we have hope."; stamped: "We are
officially Ape Trial Challengers." … "Mending the big lift IS the Strength trial!" and the beam
down by the lift). His longer pages were split or trimmed to fourteen words; every branch is
fourteen pages. Pins reconciled in v51014check, v5107check/mutate5107, harness; six mutants
re-aimed.

**1 Nov, same version - the rooms again:** the scattered RUSH MATS (the 'hlwood' tile's one-in-eleven
mat) are gone from the Sky Kitchen, the Rookery and Nestwarden's - those three rooms lay `hlwoodplain`
(the other huts keep theirs). **The Sky Kitchen's six tables became TWO LONG WOODEN BENCHES**
(`hllongbench`, `drawHlLongBench`, `span:3`) on rows 4 and 6 from x 7 to 9, solid along their length;
a saved kitchen with no bench is re-laid (key: the kind). **Nestwarden's has SIX BEDS** (`HL_BEDS`:
east wall (9,3),(9,5),(9,7) then west wall (1,3),(1,5),(1,7), appended in that order so the first
REST bed is still on the east wall), one BABY to each (`o.baby` = its index): `hlBabyIn(bed)` says
whether the baby is asleep in it (each on its own cycle `hlBabyCycle(i)` = 1100+170i frames, asleep
for the first 55%, the even ones starting their day awake), `hlBabyOut(i)` gives its position while
it is out - a walk from the bed to its `HL_BABY_SPOTS[i]` play spot over the first tenth of its
waking, a potter, and a walk back over the last tenth - and `drawNestwarden` paints only the babies
that are out; `drawHlBed` paints a sleeper when the bed's baby is in. A bed offers REST only while
its baby is out (`actionLabelFor`); `hlRestStart` refuses a bed with a baby in it, the second boy
takes the bed two rows on along the same wall, and the boys come to the ROOM side of the bed
(`q.side`); the babies of both beds count as out while the boys rest. A saved nursery whose beds
carry no `baby` is re-laid. **The swing waits for the FIRST TAP**: after the demo the phase is
`ready` (the boy hangs and sways, the finger pulses over the first dot, "Tap to start!"), nothing is
due, and the first tap IS the first bar - `hlSwingTap` sets `S.t=hlSwingDue(1)` and takes the rung,
so the rhythm clock runs from their own tap.

**v5.12.3b (Christopher, 1 Nov):** Nestwarden's beds a row lower (`HL_BEDS` rows 4, 6, 8; `hlRestStart`'s
second bed is `by>=8 ? by-2 : by+2`; the blocks at (3,6); a saved nursery whose first bed is not on
row 4 is re-laid). High Line Farm lays plain boards too, and has **FIVE FREE-RANGE HENS**
(`hlfarmhen` objects, APPENDED, never solid, moved by px/py and sorted by `baseY`): `hlFarmHensTick`
runs on the farm every frame (standing still while a scene has the room) - each hen pecks, walks a
tile or two, clucks on her own beat (`hlFarmHenCluck`: two square blips and a "cluck" pop), RUNS from
a boy within two tiles (`HL_HEN.flee` 0.95 px/frame against the boys' 1.08, sliding along walls, kept
to the floor rows 3..8 by `hlFarmHenFree` so the nest row stays the layer's), and TIRES after 150
frames of running (70 frames puffing, catchable). Beside a hen the button says **PICK UP**
(`hlFarmHenNear`, within a tile): `hlFarmHenPickUp` sets `o.held` and `h.hen`, she rides above his head
(`drawHlHeldHen`, looking about), Muddystep remarks once ("Caught one! Quicker than she looks, that
bird." / "Mind her wings. Pop her down gently when you are done.", `p2_hl_henCaught`); the button
then says **PUT DOWN** and `hlFarmHenPutDown` sets her on the tile he faces, already tired, and off
she scurries. `hs_scenes/hens.js` drives the lot.

**The swing never took a tap on the phone** (Christopher, 11:02): `hlSwingStart` freezes the boys and
`routeControls` returned on `G.frozen` before reading the button - and `actionLabelFor` had no label
for a hanging boy, so the button was not even on screen. Now `routeControls` reads the button for
the bars BEFORE the frozen bail-out, the label is **TAP** while he hangs (ready/go/move), and a tap on
the picture itself counts too (the canvas pointerdown). The headless scene had called `hlSwingTap`
directly, which is why it passed - the suite now presses the button through `routeControls`.
**The swing never took a tap on the phone** (Christopher, 11:02): `hlSwingStart` freezes the boys and
`routeControls` returned on `G.frozen` before reading the button - and `actionLabelFor` had no label
for a hanging boy, so the button was not even on screen. Now `routeControls` reads the button for
the bars BEFORE the frozen bail-out, the label is **TAP** while he hangs (ready/go/move), and a tap on
the picture itself counts too (the canvas pointerdown). The headless scene had called `hlSwingTap`
directly, which is why it passed - the suite now presses the button through `routeControls`.

**v5.12.3d (Christopher): THE STUBBORN LAYER - unseen OR unbreakable.** Muddystep's first scene is
Christopher's words (seven pages: "I manage the village's hens, lads. My latest layer is proving very
stubborn." / "No one has been able to take her eggs. She protects them." / "And she pecks
dangerously!" / "If you can somehow manage it, you are welcome to keep one egg" / "in every three you
can collect from her." / Honeypaw's luck / Arlo "I wonder how we can get the eggs. Maybe our powers
could help?") and the player decides. The layer FACES her clutch (`facing:'east'`). `hlEggTake`: a
bare hand is PECKED - `hlHenAlarm`, a heart off (never his last, `INVULN` window), "OW! She pecked
me!" and the boys name BOTH powers ("Then she must not see it. Or must not be able to hurt it." /
"Our powers, Arlo. One of them will do it."; the reminder "Unseen, or unbreakable. One of our
powers, Arlo."); Arlo UNSEEN takes an egg as before; Axel UNBREAKABLE (`powT>0`) takes one too -
she goes for him, a CLANG, "Peck away. I cannot feel a thing." / "Two more, Axel. Quick, while the
Stone lasts.", and on the third "Three. She pecked me every time and I never felt it." Muddystep's
hen hint and the parrot name both ways ("A hand she cannot see, or one she cannot hurt. That is the
trick." / "The hen pecks! Be unseen, or be stone!"). The first time the Stone's "unbreakable" is
usable in the village. (No v5.12.3c - Christopher's numbering.)

**The second list (same version):** (1) **INKPAW names Toot's books**, not Oakhide: Oakhide's
legend now ends "Ask Inkpaw where the old Laws went. He keeps the record." (and his reminder "The
Laws of the Apes, lad. Ask Inkpaw." / "He keeps the record, if anyone does."); Inkpaw's errand is
two pages: "The Laws of the Apes? Toot in Owl Town collects old books." / "Maybe he has them.
Visit Toot and tell us what you find out!"; Arlo to Longsight: "A guard told us of the Laws.
Inkpaw says Toot has them." (2) **The TelePost swoosh** takes an ending: `Sound.swoosh('low')` as
the letter leaves (the closing sine falls 520→260), `swoosh('high')` as it arrives (rises
620→1240); no argument keeps the plain whoosh (the zip line). (3) **The Laws of the Apes book has
ARROWS** either side (`LB_ARROW`, `LB_arrowBox/At/drawArrows`): gilded chevrons on dark tabs in
the margins, back dimmed on the first spread; they turn pages EVEN WHILE TOOT READS (the dwell
resets; the forward arrow on the last spread shuts it, `LB_close(byBook)`); a tap on the page
itself still cannot hurry him. The "n of N" page count under the book is gone. (4) **Toot's
bookshop exit** is a black opening across both door tiles ((9,13) wide+full, (10,13) noDraw).
(5) **The ambush clang** is an octave lower (1300/1950/2600). (6) **The zip line is FREE**
(`HL_ZIP.cost=0`; `hlZipAsk` offers the ride whatever the purse: "Old Ben looks after it. He
said we are welcome. Shall we?" once `p2_hl_benMet`, else "Free to ride, the box says. Shall
we?"; the button is plain "Ride it!"); Old Ben's first meeting adds "The zip line off the
Lookout. I still look after it." / "You boys are welcome to use it. Any time, no charge." (ten
pages). (7) **The rocker** is at (5,6), three tiles west (covered by #1's re-lay). (8) see #1.

**Tests.** `v51014check.js` 1,634 (a v5.12.3 block: both doors drawn and migrated, the pool and
its migration, Mo's line, the sketchbook/pin/TAKE round trip and the welcome, the kitchen grid,
the Rookery's perches/rug/windows, the blocks case, the farm (roster, room, every Muddystep state,
Honeypaw's and the parrot's lines), Downfeather's two scenes, and the swing driven end to end -
tell, nanny, demo length, seven in-time taps, the landing and its flags, a Too-soon drop from the
east post, a Too-late drop, the HUD/boy/frame painters; then Inkpaw/Oakhide/Longsight, the
swoosh endings (source and a live updateTpFly), the clang, the book's arrows (geometry, hit test,
turning under Toot), the zip line free with and without Ben). `mutate51014.js` 700 (161 new; 39
re-aimed); `MUT_ANCHORS=1` dry-checks every anchor without running. Harness, play10, hlsweep,
childtest, v5107check RECONCILED (hen in `hlroom_h3`, `muddystep` in the kit lists, QA M5 rooms,
the Inkpaw errand). `loader.js` exposes the v5.12.3 names.

## v5.12.2 — Christopher's six (29–30 Oct 2026)
1. **The ape spit is collected with the FLASK.** `hlSpitPool`'s ACTION (button now **LOOK**)
   only talks: "Ape spit, thick as rope…" / "Let's USE our empty flask on it, like the owl
   tears." The pack's USE of the flask (`useHeld`, `spitPoolNear` beside `tearsNear`) does the
   collecting: a flask of water is tipped out first, a flask of owl tears refuses, the pool
   goes, `apespit` +1, and Warmroost's old "You are collecting SPIT? … Good lads." is PORTED onto
   the end. **The pool is on the boards from Warmroost's DEMONSTRATION on** (`F.p2_hl_demoSeen`,
   set when his demo spit lands in `spitFrame`; the boys spot it: "Look at that on the boards!
   Proper ape spit." / "For the Maximum Power Potion! Let's USE our flask on it."), as well as
   after the brass (`hlSpitHallState`: `vhidden = !(demoSeen||rung)`). **A declined demo can be
   asked for later**: `hlWarmroostDemoOffer` wraps the whole `case 'warmroost'` (an IIFE round
   the untouched body) and, until seen, appends "Want to see how it is done, first?" Show us! /
   Not now to every TALK that has no buttons of its own (not after the ring or the vote). At the
   ring, Axel's "Isn't that ape spit on the floor there?" pair is only said if the pool is still
   lying there (`hlSpitPoolHere`).
2. **Slip's shower**: the rose is 17px above the sprite's tile top (was 6 — on her head) on a 21px
   stalk; eight drops fall from the rose to her head on the shower's OWN clock (`hlSlipDraw.t`,
   counted on every drawn frame and handed in as `o.showerT`, so it rains through the dialogue
   box, when `G.time` stands still), with a splash off her head and the wet boards.
3. **Slip walks the BOARDS** (`hlSlipNodeOf`/`hlSlipNodePath`/`hlSlipDoorPt`/`hlSlipRoute`/
   `hlSlipStep`/`hlSlipOffScreen`): her route is the village graph (LX_LINKS), bridge end to
   bridge end and across each deck by its door, like `LX_walkerRouteFor`. Coming in she starts at
   the last point of the shaft→boys route that is OFF the screen (so she walks in from the edge,
   not from the lift twenty seconds away); going (`hlSlipLeave(after)`) she walks the route back
   towards the lift head with `G.frozen` holding the boys, until she is off the screen (after 40
   frames) or into the lift head, and only THEN `after` opens - Arlo's "…That was odd." (first)
   and "That was odd… again!" (second and third; "…That was also odd." is gone). She rides the
   bridge sag (`LX_bridgeSagAt`). Drivers (harness, play10, hlsweep) drain Arlo's line after the
   walk-off.
4. **Renown is Inkpaw's to enter.** Ringing the brass sets **`F.p2_hl_rung`** (hall cheer, Warmroost
   / Honeypaw / Coppergrip / the regulars / `spitEligible` / the chalk line all key off it now;
   Arlo: "Axel! Let's go and tell Inkpaw. That has to count as Renown!"); the banner says "Tell
   Inkpaw you rang the brass."; the checklist has the extra row. In Inkpaw's registered branch,
   `rung && !chRenown` ticks `p2_hl_chRenown` and the fanfare says "I hear you boys are the talk
   of the village—the spitting record indeed!" / "That right there is Renown!" (the cryptic
   "Nobody rings the brass!" is gone). applySave: `chRenown && !rung` → `rung` for older saves.
   The harness sets `p2_hl_rung` wherever it sets `p2_hl_chRenown` by hand.
5. **The hen is a challenge, said so.** Honeypaw, after "She pecks.": "I used to get my eggs off
   Downfeather's last hen. Lovely bird." / "This new one is a difficult sort. Very protective of
   her nest." / "You will need to think hard about how to get one off her." (fourteen pages; not
   to boys already holding the egg). Downfeather's first meeting: "Not even Honeypaw has had any
   luck with her, and she has tried." (twelve pages); and once Honeypaw has sent them, her hen hint
   opens "Honeypaw sent you? Not even she has had any luck with this one."
6. **OLD BEN'S GARDEN - the fresh tree gum** (Christopher: ideas 1+2 combined). Honeypaw's recipe
   now wants FRESH tree gum as well as the egg ("I have honey. I need one egg, and FRESH tree
   gum." / "My gum has set hard. Old Ben keeps his cold, down below."; her hate pages merged to
   one to stay at fourteen). `F.p2_hl_gum` gates the mix (`hlHpEggPages`/`G._hpMixAfter`); with
   the egg and no gum she says "Now the gum. Fresh, from Old Ben's cold box. Then I mix." once
   (`p2_hl_hpEggSeen`) and reminds after; Threadfinger points at Old Ben. The pack shows "Fresh
   Tree Gum" (`treegum`, flag-backed) until the draught is made. OLD BEN: his COLD BOX
   (`hlbenfridge`/`drawHlBenFridge`, `BEN_FRIDGE=[7,2]`, LOOK; the room's migration key is now
   `benfridge`); asked once Honeypaw has sent them (`p2_hl_hpTold`), he wants a VEGETABLE GARDEN
   west of his hut (`p2_hl_benGumAsked`, nine pages): the SQUARE `BEN_GARDEN` x 25..31 × y 13..21 -
   seven wide, nine tall, because seven tiles is ALL the floor there is between the lift road
   (tile 24 is road) and his clearing/hut (x 32+); Christopher asked for nine by nine and this is
   the honest maximum without moving the road or the hut - with two BEDS down columns 27 and 29
   (eighteen `benbed` objects, `ben:true`, hidden until the square is clear, APPENDED after the
   zip post). Stages (`hlBenGardenStage`): clear (every tree on the square felled by the Stone,
   `hlBenGardenTrees`) → dig (the shovel from the pack: `digTargetFor` takes a shown bed,
   `tickDig` turns it into a `plot` with `ben:true`, painting its own mud in the plot case since
   floor tiles are not saved; applySave lets a `ben` object restore across the kind change) → sow
   (Wren's seed packet, spent on hlground as at the Gateway; `updateGatewayGarden` runs on the
   floor via `hlBenGardenFrame`, and a `ben` plot is mud enough) → sown → Ben gives the gum
   ("Sown, every row! …", `p2_hl_gum`). The RED MARKS (`hlBenGardenDraw`, from drawHlGroundMap
   under everything): a moving dashed red square round the land and a dashed path from his door
   step along row 18 to it, until the gum is given; undug beds are dashed red squares
   (`drawBenBed`). The boys remark the three turning points once each (`p2_hl_benCleared/Dug/
   Sown`). Wren now sells a HAND SHOVEL (5 coins) to a boy without one. Notepad row "Make Old
   Ben's garden for his fresh tree gum". THE PARROT: Ben's first meeting introduces him ("And that
   is my parrot. Very wise, that bird. When fed." / "GIVE him a snack…", eight pages); GIVE a
   snack (sweet, apple, banana or a home-grown crop - `hlSnackId`) within two tiles of the cage
   (`hlParrotNear`, in `useHeld` before npcNear) eats one and the parrot squawks a HINT
   (`hlParrotHint`: the garden stage when live, then the road to the Trials, then the Trial most
   under way - Renown, Strength, Wisdom in that order, each stage by stage off its flags, then the
   naming; thirty-odd different lines, all within fourteen words), Ben: "Told you. Wise, when
   fed." THE LOOKOUT's exit door is down on the wall row: two door tiles (1,14),(2,14), the
   blockers gone, the opening painted on row 14 (saves with the row-13 door drop the room).
   `bengarden.js` walks the whole quest for every driver (harness, play10, hlsweep, childtest -
   each now makes the garden before Honeypaw will mix); `hs_scenes/ben_garden.js` and
   `lookout_door.js` are the shots.

**Tests.** `v51014check.js` 1,443 (a v5.12.2 block driving the demo, the pool, the flask, the
offer, the ring, Inkpaw, the banner, the migration, the hen lines, the shower frames and Slip's
whole walk on a 393×852 view; then the GARDEN block: the cold box, the parrot fed and every hint
stage, the square and the beds, the red marks, the whole quest walked through bengarden.js, the
save across the kind change, Honeypaw's four states, Wren's shovel). `mutate51014.js` 539 (109
new), all killed; four re-aimed (mutate51014 copies bengarden.js into its lane now). Harness,
play10, hlsweep, childtest RECONCILED to the new flow (flask USE, Inkpaw, Arlo after Slip).
`hs_scenes/slip.js` is her walk in, the shower and the walk off from the Sky Kitchen's deck.

## v5.12.1 / 1b / 1c — Christopher's six, the finished pad, then brown+white pencils, the spray can, Strongknot's welcome; then pinch-zoom, fills that swallow their own colour's lines, no icon under the finger (25 Oct 2026)
1. **The lift car.** `hlLiftCage()` is read off `hlCartRect()` now - the one definition the glass
   car is drawn from; it ran its own track (top -40 / foot-30) that met the car only at the
   threshold, so half way up the boys rode ~17px BELOW the car's floor (his screenshot). Their
   feet stand on the floor (`cart.bottom-4`) the whole way. Also: while the car is still behind
   the shut leaves, whatever of it has climbed above the round door - dome and boys - is painted
   through the glass, clipped to above the arch (`drawHlGroundOverlay`); it used to vanish until
   its floor cleared the arch and then pop in whole. And the DIAL is painted by the overlay, in
   front of the car (it was under the boys and peeped out between their legs as they passed).
   Looked at frame by frame: `hs_scenes/lift_up.js`, `lift_down.js`.
2. **Old Ben's.** `tileHlLog` has no log-end rings (the "brown spots"); `tileHlBenRug` field is
   dark brown `#3e2a16` (knots kept); the stool is at (4,5) - his FOOTREST; the rocker at (8,6),
   nearer the east wall than Ben, still facing the fire; **his bed** (`hlbenbed`, `drawHlBenBed`,
   `BEN_BED=[10,7]`): two tiles by three against the lower east wall, thick posted frame, fat
   pillow at the head, a six-colour patchwork quilt with running stitches; the bed object and
   five blockers are APPENDED. Saves `< 5.12.1` drop `hlroom_ben` (as v5.11.3 did).
3. **Warmroost's first meeting**: "It's the only, and best, spitting contest around!" /
   "Stand at the line and spit…" / **"Spit into that brass spittoon over there.."** (`look:
   'hlspittoon'`) / "Hit it, and your name goes on my wall." / … The LOOK is a general mechanism:
   a dialogue page may carry `look:<object id>`; `hlSpeakerSync` starts `G.hlLook` on the page
   turn, `hlLookCam` (in `camTarget`) pans the camera out to it over ~a second, holds 40 frames
   and comes home; the loop's dialog branch follows it (same line as the forest-floor pan). A tap
   mid-look brings the camera home as the page turns - the box is never held hostage (the test
   drivers advance synchronously, so blocking `advance()` would have hung every sweep).
4. **The Spit Hall.** The exit is tiles (4,10)+(5,10) - one east - and painted FULL width
   (`d.full`, the wide painter's new shape: two tiles by one). `hlfan4` moved from (7,9) to
   (13,9), beside `hlfan5`; both carry `mug:` and `drawHlApe` paints a great tankard in the hand
   nearest the other; `hlSpitHallState` sets `clinkT=30` on both every `HL_CLINK_EVERY` (420) +
   up to 60 frames with `Sound.clink()` - the mugs lift toward each other. Saves `< 5.12.1`
   lose hlroom_h2's positions (and only those).
5. **The lookout's exit** is two tiles wide by one high, west to east, on the door row (1-2,13),
   the Spit Hall's shape (`drawFkPlatform`, hlroom_h1 branch).
6. **Strongknot's benches** (`HL_BENCH`): the ROPE BENCH down the west wall (1,4..6) with her coil
   and the shears, a stool at (2,5); the DRAWING BENCH along the south wall (9..12,9) with the big
   white sheet, the pot of five pencils and the stool at (10,8) whose button is **DRAW**.
   DRAW (`hlDrawStart`): the lead boy sits on the stool and reaches for a pencil (44 frames,
   `drawHlDrawPencil`), fade, and **THE PAD** (`DP_*`, Christopher: "build it all"):
   - A fixed full-screen sheet over the game: white paper (480×360 sheet px) on the bench's wood.
   - **Strokes** are sample lists `[x,y,w]`; painted as quadratic pieces through the midpoints
     (`DP_drawStroke`), the width following the finger (slow = 7px, a flick = 3px, eased), with a
     thinner darker wandering grain line over each piece; live, each new sample paints only the
     piece it completes and the tail is painted on pointerup; the whole sheet is REPLAYED from
     its ops (`DP_replay`) for undo, thumbnails and the book.
   - **The pot** (bottom-right): SEVEN pencils (black, red, blue, green, yellow, brown, white -
     `DP_COLS`, `DP_NPEN`; the white one draws with no grain line), the pink **rubber**
     (`DP_RUBBER`, a 16px white stroke) and the **SPRAY CAN** (`DP_TIN`, `#dpCan`: nozzle, grey cap,
     a body painted in the last pencil's colour by `DP_canPaint`, a white label band; `DP_fill`:
     flood fill on the sheet, tolerance 40 a channel, recorded as a fill op so undo works). The
     can in the hand on the overlay sprays a little cloud. (Christopher, after v5.12.1's first
     build: brown and white added; the tin re-drawn as a can because it read as a grey rubber.)
   - **v5.12.1c (Christopher):** PINCH TO ZOOM on the sheet (`DP_touch`, box-local css px: a second
     finger makes the touch a pinch and drops the first finger's half-begun stroke; `DP_zoom`
     {z,tx,ty}, 1x..4x (`DP_ZOOM_MAX`), the point between the fingers kept under them, the sheet
     always covering the frame (`#dpBox` now overflow:hidden), applied as one CSS transform on the
     sheet AND its overlay by `DP_applyZoom`; `pt(e)` maps through it because the canvas rect
     follows the transform; nothing draws until every finger is off again (`DP_pinchLock`);
     `DP_zoomReset` on every `DP_show` and on close). THE FILL's second pass: a line in the fill's
     own colour bordering the region is taken into the fill - its pale anti-aliased edge (a blend
     of the colour under the finger and the fill colour), its grain (the fill colour no more than
     40% towards black) and its core - but never a pixel that still reads as the colour under the
     finger, so the fill does not cross the line into the paper beyond; other colours are walls as
     before (unit-tested on a hand-made 12x6 image through a fake context). The pencil, rubber and
     can icons under the finger are GONE (invisible under a thumb); only a stamp's ghost is drawn.
     A pencil stays picked when the pad reopens (the rubber/can go back to black).
   - **v5.12.1c, second round (Christopher, 27 Oct):** OLD BEN'S ROOM again - the bed turned to run
     EAST TO WEST along the south wall (`BEN_BED=[9,8]`, three by two, head and pillow to the east,
     the quilt from the foot), his BEDSIDE TABLE on the east wall just north of the head
     (`BEN_TABLE=[11,7]`, `hlbentable`/`drawHlBenTable`: timber top, tin mug, candle in a brass dish),
     the rug smaller so it stops short of both (`BEN_RUG=[2,3,8,7]`), a dusty beige (#b9a98c, tan
     border #8f7d5e) with the yellow knots gone. SAME VERSION NUMBER, so the migration key is the
     table: a saved `hlroom_ben` snapshot with no `bentable` object is dropped in applySave.
     OAKHIDE's legend scene: after "sick to my teeth" he says "Ironhide and I lead the Ape Army and
     we know how much / this village will soon need protecting." (Christopher's words, split over
     two pages for the fourteen-word rule) and "So if you mean to make a difference boys, perhaps
     you can explore…another way." replaces "But… there is possibly a way."; to stay at fourteen
     pages "Three tests…" + "The three marks…" became one page, "The Great Ape had all three. He
     founded High Line Village, every plank." one page, and the two Toot pages became "Toot in Owl
     Town collects old books. Maybe “The Laws of the Apes.”". THE BOOK: when Toot reads it the front
     cover is HELD for two seconds (`LB_COVER_HOLD=120`, `LB_coverHold()` - 0 for the pack reading)
     before the 26-frame fade to the first spread; taps are swallowed throughout as before.
     `hs_scenes/ben_room.js` is the room.
     Later the same evening: SIR ALDRIC's law stage tidied - its old opening "Eleven years, and not
     one of them has read their own Law" is gone (he had said it at the council stage, and the
     catch-up road said it twice more); the boys open on the book and he answers once, "Eleven
     years of shouting, and the answer sat in a book. Well done, lads." The catch-up (lift,
     Council and book all before seeing him) is two pages - Arlo's lift line and "We watched the
     Ape Council. They only shout, and have no leader." - then the seven law pages; driven both
     roads through `doTalk` in the suite (ALDRIC_CLIMB lives inside doTalk, so it is read from
     the source, not exposed). DOWNFEATHER wears a WHITE APRON with a little green tree on the
     bib (`apron`/`apronTrim`/`apronMark:'tree'` in her kit; `LX_drawApe` takes the trim colour
     from the kit now and paints the tree in place of the denim pocket; Honeypaw unchanged).
     `hs_scenes/nursery.js`.
   - **The first DRAW** (`F.p2_hl_drawTold`): Strongknot says "That's my sketching area - feel
     free to draw something. Take a sketchbook too." and the boy sits only when her line is closed
     (`openDialog`'s onClose calls `hlDrawStart` again).
   - **Stamps** along the top: the game's OWN sprites - Arlo, Axel, the banana, a gargoyle, the
     parrot, a tree, the brass and a star - each painted once by its real painter into a corner of
     the game canvas, lifted into a 96×96 cache at 4x (`DP_stampImg`, the corner's pixels put
     back), shown in the buttons; tap a stamp, tap the sheet (`DP_place`, op `k`).
   - **UNDO** (bottom-left) pops the last op; the **bin** asks "Start again?" and clears.
   - **The pencil in the hand**: an overlay canvas over the sheet (`DP_frame`, its own rAF) draws
     the chosen pencil / the rubber / the tin / the stamp's ghost at the finger, lifting when the
     finger does; `Sound.scribble()` every fifth move.
   - **The tick** keeps the drawing - its ops (a few hundred bytes), a TITLE from what is on it
     (`DP_title`: "A yellow drawing with two bananas and a star"; a fill weighs forty samples),
     who drew it - in `F.p2_drawings` (the last FIFTY), and the boy says "Done! Into the
     sketchbook with it." A blank sheet keeps nothing.
   - **The Sketchbook**: ONE pack item ("The Sketchbook (n drawings)"), USE opens the pad in book
     mode at the latest page (`DP_bookOpen`): caption (title · by Arlo · 3 of 7 · pinned up),
     ‹ › arrows (`DP_bookTurn`, stopping at the ends), the tick closes. In the Hoist House the
     book shows **PIN UP** (`DP_pinUp`): the page goes on the north wall over the bench in a
     little pinned frame (`drawHlPinned`, from `drawHoistHouse`), Strongknot: "That is going on
     my wall. Mind the pins." (once). The latest drawing also lies on the bench's sheet.
   - `onAction` yields to the pad while it is up. Thumbnails cached by id (`DP_thumbCache`),
     never saved. Driven with real touch events in `hs_scenes/draw.js` (circle, flick, fill,
     rubber, stamps, undo, tick, the book, PIN UP); `hs_scenes/draw_welcome.js` is the first-time
     welcome and the brown/white/can pot; `hs_scenes/draw_zoom.js` the same-colour fill, the bare
     finger and a two-finger pinch (CDP touch points with ids) with a stroke drawn at 4x.

**Tests.** `v51014check.js` 1,210 (a v5.12.1 block: the cage against the car at five carts, the
clipped dome, the dial's layer; Ben's walls/rug/furniture/bed; Warmroost's pages and the look's
whole pan; the Spit Hall door, regulars, mugs and clink; the lookout's opening; the benches, and
the pad from DRAW through pencils/rubber/tin/stamps/undo/clear to the sketchbook, its arrows,
PIN UP, the blank sheet, the fifty-cap, the title and the button under the pad; then the brown and
white pencils, the can and Strongknot's welcome; then the zoom, the fill's second pass and the
bare finger; then Ben's room, Oakhide, the cover hold, Aldric and Downfeather). Seventeen older
pins RECONCILED (named in-line). `mutate51014.js` 430 (135 new), all killed; twenty-one older
mutants re-aimed. v5.12.1c's 58 were run as batches (MUT_FROM=303 covers every re-aim but #60,
run alone) on Christopher's word; the last FULL run was v5.12.1b's 372. `play10.js` stands at the rocker wherever it is. `loader.js`
exposes the new functions (and `packUISelSet`).

### Still open after this session
- Device: the pad under a real finger (stroke width and grain at phone size, the pot and stamps
  under the thumb, the fill's tolerance on a loose circle), the rocker's new spot, the clink.
- As before: the Warmroost freeze, the dead ACTION after Toot's reading, the hut ENTER report
  (all unreproduced); Threadfinger's Round and the Rookery PARKED.

## v5.12.0 — Christopher's twelve (25 Oct 2026)
1. **Oakhide's ring, and Inkpaw.** The talking-ring on the boards is now an ITEM in `LX_render`'s
   depth sort, keyed a hair above the feet of the ape who wears it (`hlNudgeTarget()` says who;
   `hlNudgeDraw()` is kept for the suites). It is painted behind the ape's body and behind anyone
   stood lower on the deck. Inkpaw's roster spot is a tile lower (`cd.y+42`, was +26), so he is
   clear of the guard's 1.5x ring altogether. `drawLx` no longer paints the ring as an overlay;
   harness's drawLx op-count pin RECONCILED (module + Clerk + zip cable + reset).
2. **The Hoist House.** `HL_HOIST_WAY` names the rope's way: a LARGE roof opening between the
   frame's posts (two rows of the north wall, night sky and stars, a jib with a pulley sheave)
   and a three-tile FLOOR HATCH under the drum (row 5, with a guide roller across its mouth).
   Won, the rope runs up over the sheave and down through the hatch. The hatch tiles are blockers
   APPENDED last (object order is saved state), carrying the winch's LOOK; the three frame tiles
   behind the hatch lost theirs (nothing can face them now — reach.js found that).
3. **THE ZIP LINE** (`HL_ZIP`, the block before `_drawHlLiftCarOld`). An A-frame with a wheel, a
   ZIP board and a coin box ("2") on the EAST side of the Lookout Hut's deck (`h1.x+78, h1.y+2`;
   solid, `LX_onZipPost`; `LX_nearZip` → button ZIP → `hlZipAsk`); the cable drawn off east and
   down into the dark (`hlZipDrawLX`, over the frame). On the floor: a landing post with wheel,
   rope buffer and sign at (41,12) (`hlzippost`, APPENDED after Ben's hut), the pad at (41,14)
   and (40,14), a clearing [39..42 × 11..16] and a gravel track down from the pad and west along
   row 18 to Old Ben's track (`hlgZipClear` keeps the trees off; `HL_ZIP.track`). The cable
   comes down out of the top of the map to the post's wheel (`hlZipDrawGround`, over the trees).
   **Two coins a ride** (`G.coins`; with fewer the boys count their coins and Arlo remembers the
   Stores buys flowers). **The ride** (`G.state='hlzip'`, `G.hlZip`, `updateHlZip` ticked every
   frame like the lift): on the boards both walk to the frame; the lead takes the handle (arms
   up, `drawHeroHang`), kicks off with a hop, slides away with the camera after him; the
   follower takes the handle 60 frames behind him; both out of the deck → fade → `hlground`,
   where they come down the cable in order, let go at the post and DROP to the pad (dust,
   thump), then "Again! Can we go again?" / "It only goes down. The lift goes up." (once).
   Riding boys leave the ordinary sorts (`hlZipHidesLX`, `drawHero2`) and are painted hanging.
   `p2_hl_zipRides` counts rides. **Migration**: the clearing and track moved every tree spot, so
   saves `< 5.12.0` keep only their first eleven hlground objects (the v5.11.2 pattern).
4. **The Lookout Hut's way out** is the plain black opening (one tile at the door tile (1,13),
   run off the south edge) in `drawFkPlatform` when the map is `hlroom_h1`; the two lamp-rooms
   keep their ladder wells.
5. **Longsight is ONE conversation.** "Why do you not lead them yourself?" is inside her first
   meeting on every road (`F.p2_hl_whyNot` set there); the old second talk only serves older
   saves. **#6:** if the Council was seen first, Axel says so ("And your Council, shouting") and
   Arlo says where they are with the Laws — told of them (Oakhide), read them (Toot), or stamped
   Challengers (Inkpaw) — and she answers that stage (Toot / tell Inkpaw / "Challengers. The
   whole village is watching you too, now."). Fourteen pages on every road.
7. **TelePost:** `TP_FLY={fold:25, fly:30, out:30, unfold:25}` (13% longer than 22/26);
   `Sound.swoosh()` (band-passed noise sweeping 400→2600 Hz with a sine under it) as the letter
   takes off and again as it flies in; the spell-jingle and the slot blip are gone from the flight.
8. **Sir Aldric:** the boys say "the Ape Council" (both roads); his "Bough and Crown. Old, and
   dusty…" line is gone and the hint is "The Laws of the Apes, lads. Owl Town." (mutant re-aimed).
9. **The road ambush:** `AMB_OPEN=[6,13]` — `ambFree` keeps the boys on the road and verges
   either way the road runs; the tree bands are a wall (they could fight from inside the trunks).
10. **Gargoyle sounds:** `Sound.noise()` (filtered noise burst), `Sound.puff()` (thump + falling
    crack + hiss — the mini explosion) on every kill (road `ambKill`, map `hurtEnemy`, the wall's
    arrow kill, Glide's shot) with a PUFF OF SMOKE (`ambSmoke`: ten drifting, growing, fading
    discs over the chips; `fxBurst` smoke on the maps); `Sound.clang()` (small, high, metallic)
    when the defending brother fends with the sword (`ambFend`). harness's "uses Sound.hit" pin
    RECONCILED.
11. **Toot's shop door** in `drawBookstore` is 12 px wide (was 6) of the 16 px door tile.
12. **The reading:** when Toot reads (`LB_openBook(…, true)`) the book opens to the HIGH LINE
    theme (`Music.play('highline')`, `LB_musicWas` remembers the shop's track) with no chime, and
    the shop's music comes back on `LB_close` with no thump. The boys' own reading from the pack
    keeps the chime.

**Tests.** `v51014check.js` 1,017 (a v5.12.0 block, one group per item, driven where it can be:
the ring's sort order from a recorded `LX_render`, the hoist's openings and rope from a recorded
`drawHoistHouse`, the whole zip ride frame by frame to the landing line, the lookout's opening,
Longsight on five roads, the TelePost's 55-frame departure with one swoosh, the ambush wall walked
both ways, a road kill's smoke and the fend's clang, the door width, the book's music). `mutate51014.js`
295 mutants (43 new), all killed; it takes `MUTDIR` (two slices can run side by side) and
`MUT_FROM=n` (run only mutants n.. to check a new batch). `loader.js` exposes the new functions.
**Headless shots:** `hs_make.js` + `hs_shot.js` + `hs_scenes/*.js` (+ `hs_crop.py`) are the
Playwright rig from NEXT_THREAD_PROMPT, packaged: `node hs_make.js game.js index.html test.html &&
NODE_PATH=$(npm root -g) node hs_shot.js test.html hs_scenes/zip.js out` writes `out_*.png`.
Every visual item above was looked at this way before it shipped (the ring over both apes, the
openings, the ride end to end, the lookout, Toot's door).

### Still open after this session
- The Warmroost freeze (needs Christopher's save-code export), the dead ACTION after Toot's
  reading and the hut ENTER report — all as in NEXT_THREAD_PROMPT, unreproduced.
- The zip line's spare handle at the A-frame is drawn under the cable overlay and barely shows;
  cosmetic. The ride's sounds (pickup / swoosh / whirr / thump) are untested on device.
- PARKED by Christopher: Threadfinger's Round and the Rookery — untouched, do not touch without asking.

## What changed in v5.10.14 — the forest floor, and Axel's haul
The Strength Trial's beam had never been reachable in play. `hlground` ran under the tree-house
module's own lift scene (`lxSyncMode` put both `highline` and `hlground` into LX mode), whose
ACT only pressed the lift and which drew none of the game map's objects. `LX_LM` is a 24×16
world; the beam sat at (31,24) in a 44×34 one. Every sweep "won" Strength by calling
`hlBeamHaul(G.bram)` directly. Position tests cannot see a thing the frame never draws.

### The ground is the game's map again
- `lxSyncMode` keeps **only `highline`**. The forest floor runs under the ordinary play loop:
  `drawHlGroundMap` paints it (palisade, trunks, shaft with dial and doors, stakes — the lift and
  fence exactly as before; the road and trees as close as the engine's geometry allows), and
  `hlGroundFrame(map)` is its per-frame tick (called from the play branch).
- **The lift is `startHlRide` at both ends.** Down: `lxAct` intercepts CALL on the platform and
  calls `hlDescend()`; the car scene lands the boys on the apron with `p3_liftOpen` set and the
  module let go (`lxSyncMode()` on landing). Up: the existing `hlcall` post + `hlLift` door;
  `hlLandAtTop()` re-enters LX village, parks `LX_LIFT` at `stepout` with the doors open, and the
  module's own step-out walks them onto the boards. `LX_departVillage` is no longer reached.
- Arrivals (`enterArea('highline')`, `devJumpHighLine`) land at `hlgEntry()` — the east end of
  the road, which now runs off the map edge (`HLG.road.hx1` 672→704) to three `owexit` tiles
  (`node:'highline'`): the east edge always leads home.
- **`HLG`** now names everything once: `beam:[4,19]`, `hollow:[5,13]`, `butt:[2,9,12]` (the Sky
  Tree's buttress tiles), `gate:[16,18]` (the three columns beside the lift road), `entry:[41,25]`.

### The forest floor west
- New walkable tile **`hlfloor`** (`tileHlFloor`, registered in `TILEFN`) wherever `hlgFloor()`
  says: x 1..18 below the palisade minus the buttress; a flank east of the lift road; a verge each
  side of the east road. The dark `hlforest` canopy beyond stays solid.
- **Every tree is a real `tree` object** (`hlgTreeSpots()`, deterministic from `hashi`): ~336 of
  them plus 6 `pipetorch` posts (`lighttorch`, Arlo's Light) and the 3 exits — all **appended
  after the original eleven objects**, whose kinds and order are pinned by the suite. Variants
  `''`/`pine`/`birch` as before, plus **`vine`** (solid tangle) and **`bracken`** (walk-through,
  still smashable) — both painted from `drawTree`. The three columns beside the road (`gate`) are
  a solid wall of trees; rows 25–27 of it are the "gap" Axel sees. Flood-fill from the apron
  reaches nothing west of x=15 until Axel fells. `hlground`'s save snapshot is ~23 KB.
- `hlgDrawSkyTree` paints the buttress come down through the wall, roots, moss and the three
  carved rings; `hlgDrawLight` lays diagonal light bursts on the floor under the trees.
- **Felling on `hlground` is gated on `p2_hl_haulRoadKnown`** (`doAttack`): before it, Arlo says
  "Not yet. We do not know what is through there." A felled tree saves.
- **`p2_hl_haulRoadSeen`**: the first time the lead boy stands on the apron (x 18..26, y 10..15
  for 24 frames) — "Look, Arlo. A gap in the trees, over west." / "Careful…". Strongknot's
  registered block then names the road (two pages, variant on `haulRoadSeen`) and sets
  `p2_hl_haulRoadKnown`; an existing save that already spoke to her hears it on the next visit.

### The beam: a carry, not an instant haul
Modelled on the Owl Town timber, never on `h.carrying` (which `applySave` nulls).
- Flags: **`p2_hl_beamCarry`** (on Axel's shoulder), **`p2_hl_beamInCar`**, **`p2_hl_hoistBeam`**
  (now means DELIVERED — set on the boards, not at the lift). `hlBeamSync(map)` derives the
  object's `gone`/`carried` from the flags every frame; the `hlbeamB` blockers carry `placed`.
- `hlBeamHaul(h)`: unregistered / Arlo / no Stone (`powT<=0`, "I need my Stone for this.") refuse;
  first LIFT sets `medalFound` + `gearOld` and plays the six-page find; later lifts say "Up again."
- `hlBeamDrop(h)`: the SAME object goes down, and **never on the boy who dropped it**. It picks
  the facing tile, else a neighbour, and lays its three blockers in a clear run east — or west if
  east will not take them. Never a wall tile, and never the lift's own doorway (the apron tiles in
  front of the door), so a drop there cannot stand between a child and the car. *Found by the
  sweeps after the first splice: a drop facing west laid the blockers straight onto Axel and
  boxed him in solid. Six facings, a corner, the west canopy, an east-blocked pocket and the
  doorway are all pinned now.* Called by DROP and by
  `updateDowned` when Axel's power ends ("THUMP!"). Distance per effort is `POW_DUR`: ~12 tiles at
  Lv1 (3–4 efforts with the 15 s wait), the whole map at Lv4 (one walk). No speed penalty.
- Button while carrying (`hlBeamCarryLabel/Act`, Axel only): CALL/RIDE at the post, **LOAD** at
  the open lift (`hlBeamLoad` → `beamInCar`, Arlo's "That will roll straight out…"), DROP elsewhere.
  `enterDoor` refuses the lift while `beamCarry` ("The beam first. Then us.").
- `drawHlBeamCarried` on Axel; `drawHlBeamInCar` across the cage floor in `drawHlRide`.
- **Strongknot meets it at the top** (`hlKnotFrame`/`hlKnotDraw`, on the LXM frame and overlay
  hooks beside Slip): created from `beamInCar` alone (reload-safe), she stands at `hlGreetPost()`
  with the beam drawn out on the boards, waits 30 frames of unscripted play, sets the flags BEFORE
  her box opens, five pages, then walks off along the first bridge and is gone.

### The Founders' Hollow door
Drawn in the buttress foot (its painter was always in the switch) and **locked**: after the
unregistered lines, `!p2_hl_hollowKey` → "Locked. A keyhole, and three rings carved above it." /
"Somebody has that key. We will find it." The descent code below it is untouched and waits on the
flag. **Wisdom is therefore uncompletable by a player until the key quest ships** (next thread).

### Save migration (`applySave`)
Note on the version string: `_verLt` runs each dot-part through `parseInt`, so **`5.10.14b`
parses as 14 and compares equal to `5.10.14`** — a lettered suffix is safe for point releases
within the same migration, but a NEW migration must bump the number, not the letter.
`s.gv < 5.10.14` → strip `tx/ty/px/py/baseY/gone/placed` from every `hlground` object (the beam
and door moved; positions ARE saved state — the v5.10.10 `hlroom_h2` precedent), and if
`p2_hl_hoistBeam` is already true, drop any carry flags (delivered). The flags are already on `G`
by that point in `applySave`, so the block edits `G.flags`, not `s.flags`.

### Tests
- **`v51014check.js` — 328 assertions**, **`mutate51014.js` — 87 mutants, all killed.**
- **`haul.js`** drives the haul ON SCREEN (Dijkstra over tiles, `moveHero`, `updateDowned`,
  felling, LIFT, drops, re-lifts, CALL, LOAD, `enterDoor`, the ride, Strongknot). Never capture
  `T.G`, `G.bram` or the map in a driver — `applySave` replaces `G`; read them through getters.
  `hlsweep.js` and `childtest.js` win Strength through it now; the unit-level refusals still call
  `hlBeamHaul` directly. The driver also puts the beam object back at `HLG.beam` before each run:
  `childtest` reuses one world across its two children and resets flags but not object positions,
  so a beam left lying from run 1 otherwise blocked run 2.
- **`harness.js`'s exposure list had fallen behind `loader.js`** (`useSpitDrink` + 26 more), so
  both sweeps had been exiting silently at boot — the earlier "passing" claim was never true on
  this file. Levelled now. With that fixed the sweeps show **pre-existing** failures on the
  untouched v5.10.13 (identical there): "Honeypaw did not hand the drink over", "Slip visits
  missed", "trials incomplete", "Mo never agreed to come up", "the splice never came". Not
  touched this session; they are Renown/Mo-side and the first job for a maintenance thread.
- Two older rule violations noticed, untouched: Strongknot's `knotTold` scene is **15 pages**, and
  its page "Haul it, turn it, and the Trial is yours. That is how the Law reads." is **15 words**.

### Also in v5.10.14 — a script and animation pass (Christopher, four asks)
1. **Inkpaw acts his lines.** A dialogue page may now carry `gest:` (`point`, `shrug`, `shake`,
   `hands`, `nod`); `hlSpeakerSync` reads it into `_hlSpkGest` on each page turn and `hlGest`
   returns it **for the speaking ape only**. `point` is new in `LX_drawApe` — the showman's arm,
   held for the burst. Inkpaw's chamber and naming scenes are annotated line by line (point at
   the claimants and the empty throne, shrug at a vote nobody can hold, shake at eleven years of
   nothing), as are Muddyleaf's and Greybrow's opening lines. Any ape can use it.
2. **Oakhide's legend** is rewritten to Christopher's words ("But… there is possibly a way",
   the legend older than the council, ancient laws, the Ape Trials), and **the ASK is the lead
   boy's** — `leadHero()` decides whether Arlo or Axel says "Can we complete the Ape Trials and
   choose a leader?". He is no longer "a door, not a library"; he names **Toot** and "The Laws of
   the Apes". Still 14 pages (his first two lines merged to make room). Banner is now
   **"Search for the Laws of the Apes in Owl Town."**
3. **Strongknot's first meeting** — no drum that bites; she **makes** every rope and board; she
   used to run the lift and collect the harvest; the beam **fell to the forest floor, lost with
   its cog**; the work is the beam and a cog, and no ape can cut metal; and she ends by adding
   the lost beam to the errand.
4. **…and its ending changes with where the boys have got to.** `hlKnotFirstPages()` is one
   scene with three tails: Council unseen (she sends them to look), **Council seen but not
   stamped** (they say they want the Trials, for a leader who will back Owl Town and pay for the
   cog; she is astonished and works out the lift IS Strength), and **already Challengers** (they
   say they are competing; she is astonished at them, then the same realisation). `hlSay`'s old
   first-meeting branch — a second, different telling, 15 pages long with a 15-word page — is
   gone; both doors now play the same scene, which also clears that standing rule violation.

5. **The book is "The Laws of the Apes" everywhere** (Christopher, same session). All fourteen
   player-visible mentions renamed — Inkpaw, Ironback, Oakhide, Toot, Sir Aldric, both banner
   strings, the pack entry ("Bough and Crown (the Laws of the Apes)") and the carving itself —
   with verb agreement fixed where the plural needed it ("The Laws of the Apes ARE in Owl Town",
   "carved where THEY could not rot"). Every renamed line is still inside fourteen words, and a
   source assertion fails if any `text:` or `name:` string ever says "Law of the Apes" or
   "Ape Law" again. Code comments keep the old shorthand; nothing reads them.

`v5107check.js` (43) and `mutate5107.js` (20) were re-aimed at the new wording; `childtest`'s
banner pins updated.

### v5.10.14c — the lift animation restored, and three visibility fixes (Christopher, playtest)
**The mistake.** Christopher said the lift and fence were non-negotiable; I read that as the
shaft and palisade ARTWORK and swapped the lift SEQUENCE for the car-interior ride
(`startHlRide`) at both ends. The sequence he meant — the car coming down, the dial turning, the
boys getting in and going up — was gone. Rebuilt in the engine scene, his choice of two options.
- **`hlLiftStart(mode)` / `updateHlLift()` / `drawHlLiftCar()`**, state `G.state='hllift'`, timings
  in `HLL` taken from the module's own `LX_updateLift`. Phases: `calling` (cart 0→1 over 156f,
  `HL_DIAL.v` 1→-1 with it) → `opening` (doors, ding, `p3_liftOpen`) → `boarding` (two stages:
  line up on the road, then step north into the cage) → `closing` (doors slide, then a held beat)
  → `rising` (cart 1→0, the boys ride with it) → fade → the platform, `hlLandAtTop()`, and the
  module's own step-out. `mode:'call'` stops after `opening` and hands control back;
  `mode:'down'` starts at `descending` and ends `exiting` — the way up, backwards.
- **CALL is the animation.** `hlcall`'s interact runs `hlLiftStart('call')` instead of narrating
  it; `enterDoor` on `hlground` runs `hlLiftStart('up')`; `hlDescend` fades to the floor and runs
  `hlLiftStart('down')`. The car-interior ride still exists and is still reachable as a fallback,
  but nothing routes to it on this map.
- The shaft's doors are drawn from `G.hlLift.doors` while the scene runs, from `p3_liftOpen`
  otherwise, and `drawHlLiftCar()` paints the cage behind the glass.

### v5.10.14d — the lift, ported rather than reinvented (Christopher, second playtest)
My v5.10.14c rebuild kept the BEATS but drew its own art and split the flow. Wrong on four
counts, all named: the boys had to be walked into the lift by the player, the car was a square
box, the call was a red button instead of the BANANA, and the shaft was an opaque gradient
instead of glass. Fixed by porting the module's own painters at 1:1 (`LX_Cam.z` folded out at
s=1) rather than writing new ones:
- **`HLS`** = `LX_SHAFT_W` 64 / `LX_SHAFT_POST` 3 / `LX_DOOR_SPRING` 30, so `R`=32 and
  `CAR_H`=62 exactly as the module has them (the old ground shaft was R=24).
- **`hlArchPath` / `hlGlassPane` / `hlGlassArch` / `hlShaftFrame` / `hlCartRect`** — straight
  ports of `LX_archPath` / `LX_glassPane` / `LX_glassArch` / `LX_shaftFrame` / `LX_cartRect`.
- **`drawHlShaftGlass`** (= `LX_drawShaft`): glass the whole height, timber frame, two hoist
  ropes, the car's timber floor, and the dome on the empty car too.
  **`drawHlCartGlass`** (= `LX_drawCartGlass`): the glazed dome with its frame and two ribs —
  the same arch as the door, so nothing squared ever shows.
  **`drawHlLiftDoor`** (= `LX_drawLiftDoor`): a RIM, the lit glass opening, and two leaves
  sliding apart clipped to the arch.
  **`drawHlGroundOverlay`** paints the dome after the entity sort, so the riders are seen
  THROUGH the car, as `LX_drawShaftOccupants` does.
- **The banana is the call again.** `drawHlCallPost` is the original post and `drawHlBanana`,
  with only the module's own soft ring held up round it while it is unpulled, plus an arrow at
  the shaft — that is all "very visible" is allowed to mean here. `hlBananaSpin()` ticks on the
  floor so it swings back. My yellow box, red button and LIFT board are gone
  (`_drawHlCallPostOld` and `_drawHlLiftCarOld` remain, unused).
- **One pull does the lot.** `opening` now runs straight into `boarding`; the player never walks
  them in. The single exception is the beam: with it on his shoulder Axel stops at the open door
  ("Doors are open. The beam goes in first."), and the next pull rides.

**Three things a child could not see** (all mine, all from the v5.10.14 rebuild):
1. **The CALL button was buried** — I planted a pine on its own tile and trees on two neighbours.
   `hlgReserved` now clears a 5×6 block round it, and `drawHlCallPost` is a yellow lamp box with
   a red button, a painted LIFT board, an arrow pointing at the shaft and a halo that pulses
   until it has been pressed once. (The old painter is kept as `_drawHlCallPostOld`.)
2. **The path west did not read as a path.** New `hltrack` tile (`tileHlTrack`, rutted gravel)
   painted along rows 25–27 from the lift road to the west edge, and the choke at its mouth is
   `vine` and new `sapling` growth — low and see-through, so you see the road continuing behind
   it — instead of full trees. Still solid: flood-fill reaches nothing west until Axel fells.
3. **The great trees were off-screen.** They were painted only above `wallY`, which the camera at
   0.85 zoom barely reaches. Wider now, with a lit edge, and a canopy that hangs DOWN over the
   wall into the visible part of the map.

### v5.10.14 — Fish King Lake's own theme
`fishlake` in `CHIPTUNES`: C major, 138bpm, 8 bars — oom-pah bass, plinky eighths, a skipping
tune and four pairs of gull cries (`_FK_CHORDS`/`_FK_OOMPAH`/`_FK_GULLS`/`_FK_TUNE`). Christopher
picked it from three candidates auditioned as a published artifact. `musicForMap` routes
`fishlake`, `fishshop`, `sushihut` and `gwtower` to it; the Lake no longer borrows `title`.
Summed voice volume 0.434, against High Line's 0.434.

**Suite now 328 assertions, 87 mutants.**

## v5.10.15 — eighteen playtest changes (Christopher)
**Dialogue.** (1) The "Sky Kitchen. Honeypaw wanted one." page is gated on `p2_hl_hpTold`; before
she asks, the third egg is simply theirs. (6) Coppergrip names himself in `hlShopWelcome`.
(11) Ironback no longer repeats the book's location, in either of his two places. (12) Inkpaw's
post-Oakhide branch is now "Visit Toot at Owl Town and tell us what you find out!" + "About the
Ape Trials, lads. I will be waiting.", repeated every visit until `p2_hl_lawRead`. (13) A new
Longsight branch on `p2_hl_lawRumour && !p2_hl_lawRead`. (17) Toot: "Ahhh yes… you mean to read,
The Laws of the Apes! Follow me…" and **both boys follow** — the follower had nothing driving it
while `G.frozen` was Toot's, so it stood at the door; it now walks the lead's line a step further
back, and is placed beside them at the shelf. (18) No Bough and Crown when he finds it.

**The Nestwarden's (h5).** (2) The ball never moved because `updateMovers` — which owns the ball
physics — only ever ran on `village`; the play loop now runs it for any `hlroom_` map. The ball
carries `nursery:true` and `drawBall(px,py,t,nursery)` paints it yellow with red bands. The hen
(6,2) and her clutch (7,2) are side by side along the north wall, she still faces west. Eggs are
drawn from `G.hlEggsSeen`, not the errand counter, so they vanish one at a time and the nest is
full again on the next visit (the counter `p2_hl_eggN` still gates the errand once). Whiter eggs,
with a shadow on the straw. (3) After the squeeze: "Welcome back! Stay and play, or rest if you
need to." (4) **REST** — `hlRestStart`/`updateHlRest`, phases `walk → lie → dark → wake`: both
boys walk to the bed, lie down, `el.flash` goes to 1 for a second with three `zzz` pops, then
hearts AND `powCd`/`powT` are cleared (free), and Downfeather says one of six `HL_REST_LINES`.
On the bed at (9,5), button REST. (5) One rug: `HL_RUG=[3,3,7,7]`, a new `hlrug` TILE laid by the
builder — **not** a painter branch keyed on `G.mapName`, which was my first attempt and never
showed, because tiles are BAKED at build time.

**The boards and the chamber.** (7) `hlOakhideGreet` fires within `2*TILE` (was 46px).
(8) `hlNudgeDraw` reads the current page's speaker: Oakhide's pages ring the guard, Inkpaw's ring
`hlGreetPost()`. (9) Muddyleaf at (9,10). (10) `HL_GUARD_SCALE=1.5` — the two `kit:'guard'` apes
are drawn scaled about their feet in the board sort, and `hlTalkRingLX(x,y,k)` takes the scale so
the ring fits them.

**The forest floor.** (14) The platform runs the module's own departure again (`LX_liftPressDown`
→ `godown` → `topclosing`), and the hand-over to the game's floor happens where `LX_departVillage`
would have cut. (15) They STOP: `G.hlPathPoint` freezes them, `drawHlPointArm` throws Axel's arm
west, `hlPathSway()` leans every sapling and creeper in `HLG.gate`, and Arlo answers. (16) An
alley of trunks along rows 24 and 28 from x38 east, with the exit still walkable.

### Save migration
`s.gv < 5.10.15` → strip positions from every `hlroom_h5` object. The hen and clutch MOVED and
positions are saved state, so without it an old save puts them back under the new nest boxes.

### Tests
**`v51014check.js` — 415 assertions, `mutate51014.js` — 113 mutants, all killed.** The mutation
run now overruns a single 300s call: `SLICE=n/m node mutate51014.js` walks it in pieces (no
`SLICE` runs the lot). Sweeps unchanged at their baselines: `childtest` 4, `hlsweep` 9.

## v5.10.17 — the book's rule, the sweeps, the HARNESS, the fauna, the nappy (Christopher: "fix 2-5")

### The book: Chapter Four closes on the rule
`Never one who asked for the chair.` is the last line of THE LAW, 28 words a page. Earlier
(25 Sept) Christopher had Inkpaw say it as the Council's final rule rather than the book; this
session he asked for it in the book too. It is worded as the rule the Council keeps, so Inkpaw's
naming dialogue is unchanged and the two agree. Also in `laws-book-ingame.html`.

### The sweeps: 13 fails, all TEST drivers lagging the game
Nothing in the game was wrong. `hlsweep.js` and `childtest.js` had not caught up with three
changes: Honeypaw MAKES the drink in her kitchen walk (v5.10.12) - the sweep only pulled her
dialogue pages, now it runs `hlKitchenState` frames; Slip WALKS in at 1.3px a frame (v5.10.13) -
the forty-frame beat never saw her arrive, now the beat runs her in, drains, runs her out; and
Tinker Mo charges TWENTY COINS (v5.10.13) - nothing funded the boys, so Strength never completed
unless Renown left coins behind. `hlsweep` funds and asserts the twenty moved; `childtest` pins
both halves (a child with two coins is sent away with the price in her ears, then twenty taken).
Both run completely clean; `DBG=1 node hlsweep.js` prints per-Trial flag dumps.

### THE HARNESS IS RECONCILED. `harness.js` is back in the pipeline.
4,002 assertions, 0 failures, fatal mode, exit 0. What was done, so nobody has to do it twice:
- `HARNESS_SOFT=1` runs the whole file logging failures instead of dying at the first (default
  is still fatal). `drain()` now DECLINES an options page (takes the last option - by convention
  the "no / not now / we are managing" one) once advancing stops moving the page, so Aldric's
  Trial picker and the like no longer hang it.
- The win drivers for the six orderings are the CURRENT chain (the same one the sweeps walk):
  one-ingredient Renown with the hen, the kitchen walk, the drink item, the pot; Strength via
  `haul.js`, the three-banana bird, nineteen coins refused / twenty taken, Mo's arrival, the
  first ascent.
- Every v5.9.x block that pinned since-changed design was REWRITTEN against the current design,
  with a `RECONCILED (v5.10.17)` comment naming the version that changed it: music routing
  (Lake, Owl Town chorale), the forest-floor arrival and the two-half lift (module shuts them in
  up top -> game's `hllift` descends; door -> game's climb -> module's watched arrival), the
  Hollow LOCK (pinned honestly: no key no entry, and `p2_hl_hollowKey=true` appears NOWHERE in
  the game yet), Slip's walks, Muddyleaf at (9,10), Oakhide/Ironback/Strongknot/Honeypaw/
  Warmroost/Aldric rewordings, the pot as the pay button, tile 7 as the spit line, Inkpaw
  naming himself in the welcome, Arlo's verdict once the Clerk's back is turned (v5.10.0) and
  the Clerk going IN at the end of his walk (v5.10.2), the nursery's beds.
- Two harness BUGS found on the way: an earlier sed had swallowed `onBoards();` into a comment
  on two lines (Slip's block never put the boys on the boards), and the uproar now walks the
  boys out of the chamber, so the naming is a return visit (the map has to be set back).
- The headless handover on descent: `fadeTo` is synchronous in the harness, so the frame that
  hands the floor to the game has no LXM left to finish on; the LX2 lift block try/catches that
  one frame. In the browser the fade is 300ms and nothing of the sort happens.

### The fauna, ported back (Christopher)
v53's moths/fireflies/bees/bird lived in the module's lift scene; v5.10.14 made the floor the
game's map and did not bring them. `hlgDrawFauna` is `LX_drawLmFauna` moved whole onto the game
floor in world pixels, run from `drawHlGroundOverlay` (over the trees). Moths loop round every
LIT flame - the lit road stakes and any torch Arlo has lit (so lighting one draws two moths to it);
eight fireflies either side of the lift road; three bees on the south verge; the bird crosses the
canopy over the great trees every 880 frames. Pure functions of time and seed, no state.

### The nappy, halved
Rendered headlessly against Axel (`node roomshot.js nursery /tmp/n.ppm /tmp/n.svg`, then
`node ppm2png.js /tmp/n.ppm /tmp/n.png`) the nappy was six-tenths of the baby - a head on a white
blob. Seat and bulge are a little over half what they were and sit lower, so fur shows above the
waistband. `roomshot.js` gained the `nursery` scene (babies, Downfeather, hen, both boys for
scale); `ppm2png.js` converts the rasteriser's PPM with sharp.

## v5.11.1 — the forest floor: the junction pan, real flames, the forest to the edges, OLD BEN (Christopher, four asks)
1. **The hidden path is noticed at the JUNCTION** (lift road rows 21-28), not at the call post,
   and the camera pans a long way - to five tiles PAST the mouth of the old road (176px west),
   holds there seventy frames, and comes home. `hlGroundFrame` zone and `hlPathCam` target.
2. **`drawFlame(g,cx,by,w,h,t,seed)`** - teardrop tongues in bezier curves (body, heart, core,
   a side lick), breathing and swaying on their own clocks, sparks, a glow. The forest's
   `pipetorch` and the road stakes use it; so does Ben's fire. (The village's own torches are
   the module's and untouched.)
3. **The forest runs to the bottom of the map** south of the road (`hlgFloor` rows 29-33, x 19-43,
   trees at 0.92).
4. **OLD BEN.** The north-east is forest now (x 28-43, y 8-21) with a clearing (`BEN.clearing`),
   a `hltrack` path up from the road (x 35, rows 17-21, a tile clear either side) and a round
   red-roofed hut painted by the VILLAGE'S OWN `LX_drawHutBuilding` at 1:1 (the module camera
   folded out, as the lift's glass was) - `drawHlBenHut`, with a chimney and smoke. Door at
   (35,16) -> `hlroom_ben` (13x11, `hllog` log-cabin walls, wooden floor). Inside: Old Ben
   (`hlApe` kit `oldben`, cowboy hat drawn in both profiles, `seated:true` -> `drawHlHighChair`
   back behind him and seat-front over his knees) facing the door; the kitchen behind him on
   the north wall; the cast-iron fire on the west wall facing east (`drawHlIronFire`, ever lit,
   crackles, sparks); the rocking chair facing it (`hlrocker`, SIT -> `hlRockStart`: the lead
   boy is hidden and painted small in the chair, which rocks for 300 frames, then he is stood up
   south of it); the stool opposite Ben; the parrot in a golden cage in the NW corner
   (`drawHlParrot`; `hlBenState` turns his head and lifts his wings at RANDOM intervals and
   squawks one of Ben's words - fxPop + `Sound.squawk`). Ben says hello and good luck up on
   high; the parrot repeats it. `Sound.crackle`/`Sound.squawk` added. hlground objects are
   APPENDED (hut, blockers, door, after the exits). **Migration:** the new tree spots shift every
   tree index, so a save older than 5.11.1 keeps only its first eleven hlground objects (the
   beam and the Hollow door at their saved spots) and regrows the forest.
`roomshot.js` rasteriser now does real `rotate`, beziers and quadratics; scenes `floor` (the
whole forest floor) and `benhut` (the room, rocker mid-rock) for looking at them.
Pinned: suite 593, 172 mutants; Old Ben in the sweeps' dialogue matrix; play10 visits him.

### THE DESIGN PASS (Christopher: all of it, same version; the two huts PARKED)
- **The naming is a CHOICE.** `hlNameScene` ends on Axel asking Arlo: Greybrow / Muddyleaf /
  Longsight (Longsight LAST - every drain in the tests declines to her). A claimant ->
  `hlNameRefused(who)`: the Law refuses them in the book's words ("Never one who asked for the
  chair." "You read it, lads.") and the choice comes round (`p2_hl_nameTries` counts). Longsight ->
  `hlNameDone()` -> kerchiefs as before. Each scene spoken, under 14 pages.
- **Aldric is OBLIQUE.** He never names her: the test instead ("Watch for the one who never asks"),
  the fifth badge without the name, "the quiet ones tell you the most". The village supplies the
  name through the Founders' Key.
- **Renown's hall has a VOICE.** The press was already real (only the serum's dark band rings);
  the win scene now has Quickthumb, Mosstooth and Softbark cheering in words, and Axel's line
  instead of narration.
- **An INCOME.** `sellFlowers()`: the Stores buys meadow flowers a coin apiece (the Gateway, Owl
  Town and lake meadows regrow in 20s) for Honeypaw's bees; Coppergrip says so once; Mo points a
  short boy at it. Twenty coins is two meadow trips.
- **The motifs halved.** "eleven years" 36 -> 16 dialogue lines, "Mamma and Pappa" ~30 -> 19, kept
  where they are the point (Inkpaw's uproar, Mosstooth, Arlo's "Of course. Eleven years of
  asking"). The suite holds ceilings (18 / 22). haul.js and v5107check pins widened.
- **Slip's PAYOFF, inside the arc.** Darkfeather after the third visit (`p2_hl_slipSeen`, once):
  her birds saw the fish go down the lift at dawn and south past the Gateway towards the castle.
  Longsight from the chair: "a fish has been counting us, and has gone to tell him. So we go down
  before she gets there." Rusty: a fish came through Owl Town, asked a lot, left south fast.
Pinned (suite 546, 8 new mutants); hlsweep/childtest drains now DECLINE option pages; play10 names
a claimant first in most runs and expects the refusal; harness walks both refusals.

### THE WISDOM TRIAL CLOSES — the Founders' Key (Christopher: claimants hold the halves; the boys keep the key; one road, no refusal)
The Hollow was locked on `p2_hl_hollowKey` and nothing set it; the arc could not be finished by a
player. Now: the key was broken in two when the Great Ape died, a half to each founding line -
Greybrow's and Muddyleaf's - so nobody opens the Hollow alone. `hlKeyStage()` reads the stage:
told (the door, once Challengers: water/stone/wing, "as the founders came") -> record (Inkpaw,
once: he keeps the record, he does not hold keys) -> asked (both claimants refuse the same way -
"hers first" / "his first" - the chamber's deadlock in miniature) -> the village names the one ape
both trust (Downfeather, Honeypaw, Warmroost, Oakhide, once each, same reason: she never asked)
-> keeper (Longsight agrees to HOLD the halves, not join them) -> carrying (each claimant hands
theirs over, either order; Greybrow wants it known he went first, or hides that he hesitated;
Muddyleaf asks whether he has, and gives anyway) -> joined (with both, Longsight fits them and
gives the key: "A key nobody may hold alone. A wiser law than the one about the chair.") -> the
existing descent and mirror puzzle, unchanged -> three rings -> `p2_hl_chWisdom`.
Flags: keyTold, keyRecord, keyGreyAsked, keyMuddyAsked, keyHint{}, keyKeeper, halfG, halfM,
halfGGiven, halfMGiven, hollowKey. Pack items are flag-driven (two halves, then The Founders' Key,
kept after). Notepad steps appear as reached (`hide:`). No save migration.
Also fixed on the way: the Hollow's exit led back INTO the Council box (a leftover from when the
door was in the chamber) - it comes out at the Sky Tree's foot now; `areaOf('hlhollow')` was null,
so the notepad and map down there were the Gateway's; the three narrated pages of the Hollow win
are spoken. `wiswalk.js` walks the whole Trial as a player would and is shared by hlsweep,
childtest, harness and play10 (it proves the mirror puzzle solvable every run).
Because Wisdom now requires meeting Longsight, she can never be a stranger at the naming; the
guard in hlChamberScene is kept and proven with the flag cleared by hand.

### The ten-playthrough QA pass (Christopher), same version
`play10.js <seed>` plays the High Line arc from arrival to the vote with a seeded random Trial
order, Mo route, coins (0-60), bananas, flask or not, random talk orders (every keeper and the
five hall regulars), and exercises the level: every hut door both ways, every sign, the TelePost,
the Stores broke and funded, the free bed, the blocks, the lift down and up, the locked Hollow,
a save/reload after every Trial with the whole flag set compared, Slip indoors, and banner
monotonicity. It logs silence, narration, pages over 14 words, scenes over 14 pages, and a
stale-line heuristic; the transcript goes to /tmp/play10_<seed>.txt. Ten seeds, all clean.
Sixteen findings came out of the first pass and are fixed - all gating/dialogue, no mechanics:
- **Ironback latched the rumour himself** while saying Oakhide had told them, so Inkpaw sent the
  boys to Toot before Oakhide had spoken. The legend is Oakhide's alone; Ironback points at him.
  (hlsweep/childtest/harness updated: Ironback is no longer a key.)
- Oakhide had no line for three Trials (fell back to "Challengers, is it?"); Ironback's "Told you
  it was there" (he never did) - both count now. Longsight counts too, instead of "tell me what
  you find".
- Warmroost corrected a throw that never happened; Coppergrip gave the secret to boys who had
  never been in the hall; Honeypaw gave the hen hint with the tube already in their pack;
  Darkfeather offered the bird after Mo had agreed. All re-gated.
- Greybrow, Muddyleaf, Longsight, Downfeather had nothing between the naming and the vote.
- Aldric fell through to his old dug-key errand after the vote; he has a post-vote line.
- Three narrated pages (the landing, the kerchiefs, the seating) are spoken now; the naming is
  14 pages; twelve lines over 14 words trimmed (Mo x7, Rusty x2, Coppergrip, Strongknot, landing).
- Threadfinger answered "Tree gum?" from the moment the Law was read (cut-road remnant); Softbark
  never changed; the registration guards speak "from the door".
Pinned in `v51014check.js` (QA block, incl. a sweep that every High Line page at every stage is
spoken and within 14 words) with 13 mutants.

### Tests
`v51014check.js` 593 (book rule, nappy, fauna; the empty-car dome check now looks for arcs since
the fauna's rects are legitimate strokes); `mutate51014.js` 172 mutants (book rule, nappy, fauna, the QA pass, the Founders' Key, the design pass, Old Ben);
`harness.js` 4,002; `hlsweep` and `childtest` clean.

### Still open after this session
- **Warmroost freeze** - still needs Christopher's save-code export to replay.
- Device check of the nappy and the fauna density on a phone.

### v5.11.1 — second cut, after Christopher's phone test (same version, three reports)
- **"The call button didn't work; I had to ENTER the lift."** `hlCallPostNear(h)`: the banana post
  now answers to a boy anywhere within 26px of its centre, whatever he faces — `actionLabelFor`
  says CALL / RIDE and `onAction` calls `doInteract` on it before the facing-tile lookup. (The
  old path needed the post squarely in the facing tile; the stick rarely lands a boy there.)
- **"The dial went all the way to the end; it should only go halfway."** The shaft on screen is
  the LOWER HALF of the journey. `G.hlLift.cart` runs -1 (village) .. 0 (just above the top of the
  frame) .. 1 (at the doors) and the needle is simply `HL_DIAL.v = -cart`. Going up it stops at 0
  when the fade comes; coming down (`hlCartDown`) the above-frame half is quick (35% of DOWN)
  and the needle is already halfway when the car appears. `hlLiftStart` sets v=-1 when the car is
  down; the dial painter syncs it at rest from `p3_liftOpen`. Pins + 4 mutants.
- **The hidden-path pan never happened on the phone.** `camTarget()` is not read in 'dialog'
  state and the old code opened Axel's box at once, so `P.back` cleared at look 0 before any
  pan. Now `hlGroundFrame` only freezes and sets `hlPathPoint`; `hlPathCam` pans, and after 24
  frames at full look calls `hlPathSpeak()`; the loop's dialog branch follows `camTarget()` while
  `hlPathPoint` is set; the return hold is 30 frames. `haul.js` step 1 drives it.
- **"Up on high, ACTION/SWITCH would not enter huts."** NOT reproduced headlessly: `routeControls`
  and `lxFrame` both reach `LX_atHutDoor` (34px radius) and ENTER opens. The one dead window by
  design is `lxScriptedNow` — ~4s from `toparriving` to `stepout` blocks ACT/SWITCH. If it recurs,
  ask which hut, whether straight after the lift, and whether SWITCH worked anywhere on the boards.


## v5.11.3 — the banana swings; the doors hide the boys (Christopher)
- **Banana didn't move on USE**: `HL_BANANA.t=1` was set, but `hlBananaSpin()` only ran in the
  play tick and `hlLiftStart` switches state to 'hllift' at once — so the swing never advanced
  until the boys were already on the boards. `updateHlLift` now ticks it every frame.
- **Doors**: `hlBoysBehindDoors()` — true during 'closing', during 'rising'/'descending' while
  the cage bottom is below the top of the round door (`base-SPRING-R`), and during a down
  arrival's 'opening' until the leaves are half open. `drawHero2` skips the boys on hlground
  while it holds, so they vanish as the leaves shut and reappear through the glass as the car
  clears the arch. Pinned both directions + 6 mutants (249, 63 slices).

### v5.11.3b — seen on the phone: boys visible behind "see-through" doors; no arrival seen
- The dome (`drawHlCartGlass`, via `drawHlGroundOverlay`) was painted over the SHUT leaves — at
  the threshold the car's arch is the door's arch — and washed them out. It is skipped while
  `hlBoysBehindDoors()`. The hearts and the lead marker (render's HUD pass) are skipped then too.
- The loop had NO branch for state 'hllift', so the camera never moved during the scene: coming
  down, the player was left looking at the road junction and the car/boys arrived off-screen.
  New branch: `Cam.follow(S.x, S.y+34-28)` — doors with the shaft above, both rides.
- Verified frame by frame in headless Chromium (scratchpad shots2.js → sheet_up/sheet_down.png).
  Pinned + 3 mutants (252, 63 slices). The lift probe pages: scratchpad test3.html (`window.__T2`).

## v5.11.2 — Christopher's four, after the phone playthrough
1. **ENTER only from the tile in front of a hut door.** `LX_atHutDoor`: feet within a tile of the
   sill (`fy` in `d.y-12..d.y+18`) and on the door's column (`|fx-d.x|<=14`), whatever he faces.
   The old 34px circle offered ENTER three tiles down the deck (his screenshot). Tests that enter
   huts stand the lead at `d.x-8, d.y-8`, which still counts. The Council door is untouched.
2. **Every tree on the forest floor falls to Axel's Stone at once** — except the HIDDEN PATH's
   (`hlgHiddenWay`: `tx<=HLG.gate[1]`, the choke and the old forest west of the lift road), which
   wait for Strongknot as before. Arlo's refusal and his line when Axel spots the path are now the
   ONE constant `HL_PATH_LINE` = "Let's not try that way yet - we don't know where it goes."
   The old "Hmmm it does. But let us try the lift first maybe?" is gone (pin asserts it).
3. **Ben's track** is the road's own `hlgravel` from the hut door down THROUGH the verge rows to
   the road (rows 17-23 at x35), and `hlgReserved` keeps x34-36 clear to row 23 — trees stood
   across its foot. The tree spots moved, so the `applySave` migration now re-counts hlground
   objects for every save `< 5.11.2` (keeps the first eleven).
4. **Flames**: `drawFlame` sway/breath/lick come from a smoothed per-flame hash noise (`wob`,
   new target every 40/28/60 frames, eased) plus two slow sines (0.037, 0.061 rad/frame); tip
   factor 0.22 (was 0.25 on a swing four times the size). Pinned: tip step <0.2px/frame, range
   1-4px, two seeds not in step, deterministic.
Pipeline: 622 assertions, 190 mutants, harness, sweep, child, play10 x10, reach, playtest, tsx.

### v5.11.2 — second cut (same version, Christopher's choice), after his second phone test
- **"Axel still can't smash the trees."** The real cause: since v5.9.14 a running power grows no
  ACT button of its own, and no label ever claimed a STANDING tree (only `fallentree` had SMASH),
  so on the phone there was nothing to press. `actionLabelFor` now returns SMASH for a `tree` in
  the facing tile while Axel's Stone runs (Gateway woods too). `doAttack` was fine all along.
  harness.js line ~499 resets `ib.powT=0` before the village TALK check (he was facing a tree).
- **Old Ben's room re-laid** (`buildBenHut`): plain boards (`hlwoodplain` = tileHlWood with
  `plain`, no rush mats) and ONE big rug `hlbenrug` over `BEN_RUG=[2,3,10,8]` (two tiles in from
  every wall, cream border on the edge tiles); kitchen in the north-WEST (shelf 1, worktop 2,
  stove 3, worktops 4-5), parrot in the north-EAST (11,2); Ben at (4,4) by the fire, still
  facing the door; rocker (3,6); stool (4,7). `applySave` drops `s.maps.hlroom_ben` for
  saves `< 5.11.3` (the object order changed; nothing in there is worth keeping — and since the
  shipped version stays 5.11.2 this fires on every load of this build, harmlessly).
- **The parrot speaks in a comic bubble** at his beak: `hlParrotSay(P,w)` sets `P.say/P.sayT`
  (110 frames); `drawHlParrot` draws the bubble (left of the beak when he hangs east of
  x=6), scaling in and out. The random squawk and the LOOK both use it; the LOOK's dialogue has
  only the boy's page now. The old `fxPop` is gone (pin asserts it).
Pipeline: 641 assertions, 203 mutants (51 slices), harness, sweep, child, play10 x10, reach,
playtest, tsx. `roomshot.js benhut` renders him mid-squawk.

### v5.11.2b — Honeypaw's first meeting trimmed (Christopher)
- `HL_INTRO.honeypaw` is "Hello, I'm Honeypaw. This is the Sky Kitchen." (the sticky joke cut).
- The standing intro's "Sky Kitchen. Mind the pans, they are hot the whole day." is gone — she
  goes straight to "I cook for this village, and I hold the spitting title."
- In the spit-score branch her "Not for those who know." is gone; the boys' "We hear you might
  be able to help us." runs straight into her rule "I do not thicken spit for just anybody."
- Downfeather's first meeting too: `HL_INTRO.downfeather` = "I'm Downfeather the Nestwarden. I
  mind the little ones."; her turn drops the second Nestwarden line and the hug, "Though the
  Council will not." is one clause, the egg offer is three pages ("In fact, manage to get three
  eggs from that stubborn hen there" / "and the last one is yours!" / "Also, feel free to nap in
  any of the beds whenever you need." — the beds are real, `hlRest`), and Arlo ends "So kind,
  thank you!". harness.js's "Nestwarden first" check now reads the hlIntro-assembled scene.
- Third cut (same version): Inkpaw's ring/draw at the Council doors (`hlClerkWhere` — mid-walk
  position, the lift post, or `hlClerkHome`; `hlGreetDraw` paints him at his door while his
  "Go on in" page is up, `hlNudgeDraw` rings him there); the chamber scene loses the "I write
  down whatever we decide" page and says "Sadly no leader, no vote. Come, Oakhide will want a
  word with you outside." (comma, not dash — play10's counter counts a dash); the errand loses
  "About the Ape Trials, lads. I will be waiting."; at the doors the LEAD boy says "We seek an
  audience with the Council, please." (from `LXM.pair.lead.kind`); boards pace `LX_SP()` =
  1.85/2.7 (a tenth under 2.05/3.0 — the stick glue still divides by 2.05, so the boys walk at
  0.9·SPEED up there; harness LX2 walk check expects SPD*0.9); the follower aims 7 trail marks
  back (was 16) at up to 1.18× lead pace, stops within 10px.
- **The Law book never showed on the phone.** `LB_mount` hung the book inside `#overlay` — the
  TITLE overlay, `display:none` throughout play — so Toot's reading opened, turned and shut
  unseen while the town carried on. It is on `document.body` now, `position:fixed; z-index:30`.
  Verified in headless Chromium (scratchpad `book.js` against a test splice with the opener
  exposed). Pinned + 2 mutants.
- **Book in landscape**: the canvas is now held to 92vh as well as 96vw (`calc(92vh * ratio)`,
  wrap `overflow:hidden`), so every edge is in view either way. `LB_close` clears `LB_auto` and
  scrolls the page to 0,0. **Christopher's dead ACTION/pack/notepad after the reading (video,
  Toot's shop) was NOT reproducible** in headless Chromium (desktop + iPhone profile, with a
  rotation during the reading): book opens/closes, after-dialogue plays, EXIT and pack work.
  Stick worked in his video (touch events) while pointerdown/click buttons did not — smells like
  an iOS viewport/pointer quirk after rotating with the oversized book up. If it recurs, ask:
  did he rotate while the book was up; did the after-dialogue play; does a reload fix it.
- **The stamping-in at the Council doors** (Christopher, 14 Oct): `hlInkpawAsk()` (polled with
  hlOakhideGreet) — with the Law read and unregistered, within 3 tiles of the roster Inkpaw he
  speaks first, once (`p2_hl_inkAsked`): "Do you have it!? Let me see please!". The button on
  him then reads GIVE (`lxActLabel`), and the giving is hlSay's lawRead branch, rewritten:
  "Thank you! I never thought I'd see the day." / "My boys, consider yourself stamped and
  official Challengers for the Ape Trials!" / "Take them in any order you like and good luck!"
  / Oakhide "Good luck, boys." / Ironback "Good luck." — no boy page (the GIVE said it).
  `hlBoardsApe(kit)` gives the roster positions; `hlNudgeDraw` now rings whoever is SPEAKING in
  any talk on the boards (Inkpaw / Oakhide / Ironback), and `lxTalk` with Inkpaw raises
  `_hlNudge` for its length. `hlClerkWhere` resolves "home" to the roster Inkpaw; hlGreetDraw no
  longer paints a second Inkpaw, and LX_render skips the roster Inkpaw while the Clerk is still
  at the lift post or walking (`_hlGreetOut || !hasHighMap`) — ONE Inkpaw.
- **Strongknot's haul-road pages** (#4): "Did you see the old haul road near the lift on the
  ground floor?" (his "happen to"/"elevator" wording was 16 words; the game says "lift") /
  Axel "I did!" (or "No, but we will look!" if unseen) / "If you can find a way past the trees
  that have grown over it," / "I think you can find the beam and possibly bring it back up!" /
  Axel "I have the strength with my amulet. Easy!"; the rope line is "I'll focus on the rope -
  you boys sort the beam and cog!". harness: preview apes >=2; drawLx op count subtracts the ring.
- **Strongknot, seen the Council but unstamped**: her first scene's arrived-branch no longer
  lays out Strength — "If only you were stamped Challengers. That would be something." / "Find
  the Laws and speak to Inkpaw. Then maybe we have hope." — and hlSay has a new
  `!p2_hl_registered` branch (after knotTold) with the same two lines, so the work branch below
  it (haul road, Beam/Cog/Rope) is Challengers-only. It was reachable unregistered before.
- Tinker Mo's v5.7.2 TelePost cheer (19 and 29 words) split to four pages ≤14 — play10 seed 4 caught it.
- **Pre-stamping audit** (scratchpad audit.js: every keeper × four stages × two visits): three
  fixes — Threadfinger's standing intro latched on `p2_hl_tfMet` (it replayed every visit, and
  named her twice with HL_INTRO); returning unstamped: "Still here? That chamber will not sort
  itself, loves." Darkfeather's bird pitch latched on `p2_hl_dkMet`; after: "Three bananas a
  note, and only for a real need." / "Come back when you have one." Greybrow's and Muddyleaf's
  "never asked" reactions gated on `p2_hl_registered` (were lawRead — before the Clerk was told).
  harness QA M2 sets registered.
Pinned (714) + 21 mutants (243, 61 slices). Note `_verLt` parses "5.11.2b" as 5.11.2.

## v5.10.16 — THE LAWS OF THE APES, as a book
The Trials used to be handed over as a wall of dialogue boxes. They are now an illustrated
storybook that fills the screen: Christopher's seven watercolour plates, generated to a style
brief and supplied by him, with the words set as a storybook page opposite.

**Its own layer.** The game canvas is 320x240 native and would turn the art to mush, so the book
mounts its own 960x640 canvas over the game at device resolution (`#lawBook`, z-index 16), the
way `#titleCard` and `#flash` already do. `G.frozen` holds play while it is open.

**Seven chapters** (`LB_SPREADS`): The Beginning, The Leader, The Village, The Law, and one for
each Trial — Renown, Strength, Wisdom. Under thirty words a page. The Law says whoever shows his
traits by completing the Three Trials is trusted to decide the village's fate; Wisdom ends at the
Sky Tree opening to him. **NOTE:** the rule about never wanting the chair is no longer in the
book — Oakhide and Inkpaw still say it in dialogue, but if it should be taught here it wants a
closing line in Chapter Four.

**The plates** are WebP data URIs, 440x576, ~45KB each (`LB_PLATES`), cover-fitted into the
344x450 frame by `LB_plate()`. WebP was measured against JPEG at matched fidelity: 18% smaller
AND 1.5-1.9dB sharper. A device with no `Image` constructor falls back to the painted scenes
(`LB_artCanopy` etc), which are kept for exactly that.

**The page turn** (`LB_drawFlippingPage`) animates a SNAPSHOT: each spread is rendered once to an
offscreen canvas (`LB_snapshot`) and the leaf moves that bitmap — solid paper first, then the
image, then the lamp-light. Two earlier attempts failed: re-running the page painter inside a
squeezed transform (translucent art with no paper under it = see-through, and text re-laying at
every width = jumping), and laying the whole destination spread underneath (the left picture
swapped the instant the turn began). The under-layer is now half-and-half: the side the leaf has
LEFT shows the new page, the side it is landing ON keeps the old one until covered.

**Two modes.** `readApeLawBook(onDone, auto)`:
- **Toot reading it** (`auto`): pages turn themselves at reading pace (`72 + words*13` frames,
  ~43s for the seven), the buttons are hidden, taps are ignored, `LB_close` refuses, and
  `LB_act()` returns true so the ACT press never reaches the game beneath. It closes itself on
  the last page and Toot carries on.
- **From the pack**: buttons, tap right/left to turn, past the last page closes it.
Either way, closing latches `p2_hl_lawRead`.

**Text is measured, never hand-broken.** The body is one string wrapped to the width actually
available (narrower beside the illuminated capital) and shrunk a point at a time until it fits;
titles shrink until they fit one line. Hand-written line breaks looked fine until a line was one
word too long and ran off the leaf.

`index.html` is now ~3.9MB (from 3.5MB). Suite: **456 assertions, 125 mutants, all killed.**

### Lessons
**A tile painter cannot read `G.mapName`.** Tiles are baked into `map.bake` when the map is
built, long before it is the map on screen — so a floor that varies by map has to be its own tile
kind laid by the builder. The first nursery rug keyed on the current map and simply never drew.

**When something existing must be preserved, PORT it — do not rebuild it.** Twice now the lift
was "restored" from its description rather than from its code: first as the car-interior ride,
then as a beat-for-beat rebuild with my own art and my own flow. The module's painters were
sitting in the same file the whole time and took an hour to port. Read the original, move it,
change only what the new context forces.

**Non-negotiable means the thing itself, not the thing's artwork.** When Christopher named the
lift, he meant the sequence; I checked the shaft and the fence looked right and moved on. If a
named item is being replaced by something functionally different, say so in those words before
building, not in a sentence that describes the replacement as an improvement.

`awk 'length($0)<400'` hides the 2,206-char object switch line (and a few others). "Never called"
must be proved with an unfiltered `indexOf`, not a filtered grep — three painters this session
were wrongly presumed orphans. Also: `hlground` starts unbuilt after `startGame(2)`;
`devJumpHighLine()` builds it.

- **The claude.ai file viewer does NOT execute JavaScript.** Every in-app "black screen" has been
  that. Test on GitHub Pages only.
- **Rule: always `cp` the whole toolchain to `/mnt/user-data/outputs`, not just `index.html`.**

## Pipeline (in order) — what is actually in this bundle
```
node --check game.js
node v51014check.js     # 1,443 assertions — the v5.10.14+ suite (~12s)
for i in $(seq 1 63); do SLICE=$i/63 node mutate51014.js; done   # 539 mutants, all must be killed (~60s a slice; MUTDIR=/tmp/mutA|B to run two at once)
node v5107check.js && node mutate5107.js
node v4910check.js
node reach.js
node playtest.js
node harness.js        # 4,010 assertions, fatal mode, exit 0 — RECONCILED in v5.10.17 (HARNESS_SOFT=1 to see every failure at once)
node hlsweep.js        # also writes /tmp/hl_dialogue.txt; clean since v5.10.17
node childtest.js      # clean since v5.10.17
for s in 1 2 3 4 5 6 7 8 9 10; do node play10.js $s; done   # the ten-playthrough QA, all clean
node build_tsx.js && node --check engine_check.js   # engine_check.js is a build artefact: --check only, never run
```
Then splice, verify round-trip, `cp` to outputs, `present_files`.

`harness.js` is BACK IN. It is also the bootstrap for `childtest.js` and `hlsweep.js`. When a
design change breaks one of its assertions, rewrite that assertion against the new design with a
`RECONCILED (vX)` comment - never delete it, never let it rot again.

## Workflow rules (unchanged, critical)
- iPhone-only user; ship ONLY `index.html` via `present_files` (plus the toolchain to outputs).
- Ask/confirm the version before splicing.
- `game.js` ~2.9MB with ~1MB base64 — never grep unfiltered (`awk 'length($0)<400'` filter).
- Edit via python multi-replace with **count-assert**, atomic write.
- Splice: replace the body of the ONE `<script>` that defines `GAME_VERSION` (there are three
  scripts). Verify: round-trip identical bar the version line, exactly one `GAME_VERSION`,
  `case 'reedtower'` present, fs-intro markup before both the boot beacon and the title card.
- **Mutation-test every new assertion** (`mutate5105.js` is the pattern: break one true thing at a
  time, insist the suite notices, and replace EVERY copy of a line said from two branches).
- Map objects **append-only**; retire with `gone:true`. Saves restore objects **by array index**.
- Dialogue: spoken lines only, **≤14 words per page, ≤14 pages per scene**. No exemptions.
  "Mamma and Pappa".

## What changed in v5.10.5
Both items the v5.10.4 handover listed as *agreed but not implemented*.

### 1. The Renown re-cut — Christopher's design, as specified
Renown was five stops and three ingredients, one of them down the tree and back. It is now one
puzzle: **Warmroost → Honeypaw → the hen → Warmroost.**

- `hlHenLook(h,o)` is the puzzle. Before Honeypaw asks, she is just a hen up a tree. After that,
  any boy she can SEE is pecked — knockback, shake, `PECK!`, **no hearts lost** (she is a hen in a
  nursery, and a KO there would be miserable). The first peck has the boys reason it out aloud
  ("The Light, Arlo"); later pecks are two lines. **Arlo invisible takes the egg.**
  Latch: `p2_hl_pecked`.
- **Honeypaw wants one egg.** The honey and the tree gum are hers already — a cook has both on her
  own shelf. Her turn scene is emotionally unchanged; only its last two pages differ. She mixes on
  `p2_hl_egg` alone. `p2_hl_honey` is no longer set by anything.
- **Coppergrip, Threadfinger and Downfeather keep their voices and lose their step.** Downfeather
  is now the second voice naming the way past the hen ("She only pecks what she can see, mind").
  Coppergrip points at the hen instead of counting ingredients.
- **Bramble's clarify scene is deleted, not left unreachable.** Nothing sets `p2_hl_resinRaw` any
  more, so the branch could never fire again — exactly the dead code this re-cut set out to remove.
- The invisibility mechanic was already there (`h.invisible`, `INVIS_MAX=320`, POWER 3s at Lv2).
  Nothing new was added to it.

### 2. The language pass — agreed table, applied
hoist → **the big lift**; gear → **cog**; loom-pitch / resin → **tree gum**; "a coin a throw" →
**"a coin a go"**; throw → **spit** wherever the spitting hall means spitting. Warmroost's verdict
is now "Your spit is right. It is too watery, that is all." Glide's archery *loose* is untouched —
that is real archery and stays. The notepad reads "Win Strength — mend the big lift".

`v5105check.js` pins the pass by sweeping every `text:`, `t:` and `lookText:` string in the file:
no spoken "hoist", no spoken "gear", no "resin"/"loom-pitch", no "a coin a throw".

### Also fixed this session
- **A 15-word page** in Honeypaw's turn scene ("But the Council will not help outsiders, so we have
  to become one of you.") — a standing violation of the ≤14 rule, caught by the new suite. Now
  "The Council will not help outsiders. So we must become one."
- **`hlsweep.js` and `childtest.js` had been failing their scripted Renown win since before the
  v5.10.4 session** — identical failures on the untouched v5.10.4 file ("the thick draught did not
  ring the brass", "no COLLECT button", "Slip visits missed", "trials incomplete"). All of it was
  downstream of Renown never completing in the sweep. Both drivers were rewritten onto the new
  chain (wrong brother → right brother in plain sight → Arlo unseen) and **hlsweep is now
  completely clean.**

## The two "movement failures" were the TEST, not the game
`childtest.js` reported two Stores-counter findings for several versions. Both were false. The
wedge check was aimed at `hlroom_h4` **(6,5)** — an empty square of floor *beside* the counter,
which sits at (7,4)–(7,6). A boy walks through open floor freely and `freeUpHero` correctly does
nothing with him, so the check failed every run and reported furniture that had never swallowed
anybody. Re-aimed at **(7,5)**; the counter passes both halves of the contract.

Every other wedge coordinate was audited against the live maps and is a genuine solid.

`wedgeCheck` now **fails loudly if the tile it names is not blocked**, so a coordinate that goes
stale when furniture moves can never again masquerade as a game bug. (Mutation-tested: aim it back
at (6,5) and it reports "aims at open floor".)

**`childtest.js` now runs completely clean, as does `hlsweep.js`.**

## OPEN BUG — the Warmroost freeze (still unresolved, still untested)
Talking to Warmroost, at the page that asks the boys to try: speaker WARMROOST, no text, no
options, frozen. No red banner ⇒ no uncaught exception.

Best lead, unchanged: `gatherSave()` does **not** serialise `G.spit`, `spitGauge`, `wrDemo` or
`spitCredit`, so it is not stale spit runtime state. It *does* serialise `flags` plus a per-map
`{o,e}` snapshot of every map's objects **by array index**. Christopher's save predates objects
added to `hlroom_h2`, so if any re-cut ever *inserted* rather than appended, restored entries land
on shifted objects.

Next steps: (1) get a save-code export from Christopher; (2) replay it through `probe_freeze.js`;
(3) check `applySave`'s index alignment against the current `hlroom_h2` object list.

NB v5.10.5 added **no** objects to any map — the hen, her nest and the pot were already there — so
this build does not move anybody's save indices.

## OPEN DESIGN WORK — proposed, NOT agreed
Renown is done. The other two were only ever *suggestions* in the v5.10.4 handover:

- **Strength:** keep Strongknot → beam (Axel) → Darkfeather's bird, but have **Tinker Mo come up**
  instead of the boys carrying the broken cog down and climbing back. NB the old cog was
  deliberately added in v5.9.12 to stop the bird short-circuiting the errand, so this needs a
  replacement lock or a conscious decision to drop it.
- **Wisdom:** it still has **no NPC at all**. Suggested: **Longsight** mentions the hollow and the
  three carved rings; **Downfeather's** babies sing a rhyme about moths that blow out every torch
  "but cannot blow out a star."

One design point already settled by this release: Renown is now **invisibility**, Wisdom is
**light**, Strength is Axel's. Arlo carries two of the three, but they are different powers of his
and read differently in play.

## Deferred
Music; B2 release checklist; the Sky Tree exterior ascent spectacle; the harness reconciliation.
**For Christopher to verify on device:** the hen (peck, knockback, and taking the egg while
invisible — the POWER timer is 3s at Lv2, which should be pressure without being unfair), the
babies' nappies, the inset hut doorways, and bridge feel.

## v5.14.0 (22 Dec 2026) — commit acb9e00
Christopher's 29 changes. Story: the hoist beam fell TWENTY years ago, the same night the Hollow was
wrecked; nobody knows how. A stone gargoyle claw jammed in the beam's strap (p2_hl_clawFound) replaces
Coppergrip's medal; Longsight sees it (p2_hl_clawShown). Strongknot's first meeting with Challengers
chains straight into the work via hlDlgMore/G._dlgMore (Dialogue.close continues only when the closing
pages' last page === stored `after`). Darkfeather: bananas -> hlDkSendBird (bird, 5 flowers via
hlDkTick) -> sell at the Stores (qtyAsk, sellFlowersN sets dkSold) -> 5 coins back -> moUp, Mo waits at
the Hoist House (hlMoUpTalk). Old Ben: third row (4 beds appended, extra:true), fountain
(benfountain, water:true), keep-sowing rule. East lift torch is an APPENDED object 'hlgtorch'
(depth-sorted; the ground-layer stake loop skips p.east). Patrol: hlPatrolSoldiers. Bar baby: HL_BB.
Test link "High Line Village" retired; Renown link has the service road seen and the garden sown.
Testing: targeted (63 new/re-aimed mutants, all killed; 27 old anchors re-aimed or retired).
SPEED: loader.js WORLD CACHE — each part's maps built once per process, deep-copied per buildWorld
(key includes p2_fk_princeFreed, the only game state a builder reads). WCACHE=0 disables;
WCACHE_VERIFY=1 compares every copy to a real build. Same 60 mutants: 10m12s uncached -> 4m06s cached,
identical verdicts. objAt tile index NOT done (see notes: exact index needs every object move tracked).

## v5.14.1 (22 Dec 2026) — the ceremony from Christopher's video; the black exits
**The medal ceremony** (`startHlFinale` .. `hlFinaleEnd`) is re-cut to his `medal-ceremony-preview-3.mp4`, compared
with it frame against frame (the video was the game's own 320x240 picture at 3x; video frame f = film clock T 2f).
Source for the preview was not in the repo, so shot 2 was redrawn to match it.
- Clock: `HF_S2=520, HF_S3=2226, HF_TITLE=2356, HF_END=2666` (44.4 s). `hfSteps()` gives film frames per REAL time
  (Low Power Mode draws 30 fps; the film must stay with its score) and waits when the page has been away >400 ms.
  `updateHlFinale(n)` with no argument is one frame (what every driver calls).
- Words are CAPTIONS (`HF_CAPS`, `hfCaption`, the page element `#filmCap`), timed, nothing to tap - his choice.
  12.5px minimum, so the two longest lines wrap to two rows on a narrow phone. No dialogue box opens in the film.
- Shot 2: `hfAmulet`, `hfMedal(x,y,T,shine)`, `hfArm` (one long arm, shoulder to paw), `hfGive(u)` (lift, reach, pin,
  back; `HF_GIVE_A/B`, `HF_ON`), Longsight drawn with `noArm:true` (new LX_drawApe option, side view only).
- Shot 3: the boys' arms are down (`hfArmsUp` deleted). The carpet's gold edge stays thin: the preview's thickened
  when the title came up because the title's lineWidth leaked into the next frame - a bug, not copied.
- Score: `MUSIC_SRC.medals` = the video's own soundtrack (46 s, 64k mono). NOT decoded at boot: `Music.prep('medals')`
  runs at the start of the chant; `Music.play` starts it at `hlFinale.T/60` if it is late. No Sound.* effects in the film
  (they are in the recording). The pack item is "Medals of Honour", as she calls them.
**Exits** (`drawHlExitFrame(sx,sy,top)`): plain #000000, two tiles wide, from the room's INSIDE EDGE to a 1.5px strip of
wood on the SOUTH side only. Council: `top=sy-10` (the velvet stops ten short of the wall row). Lookout: `HL_EXIT_H`=8 at
the picture's edge (no wall row there). Toot's too (his choice). Do not add boards, shading, jambs or a lintel again.
Tests: v51014check 2,207; 22 new mutants + 9 re-aimed, all killed (targeted). `hs_scenes/ceremony.js` runs the film live
at phone size, portrait and landscape, with captions and score.

## v5.14.2 (22 Dec 2026) — exits sit in each building's own wall
Christopher (phone, Council): the black came up into the room and was painted over the boys. Two faults.
- `HL_EXIT_WALL` (px below the exit row's top where that building's painted wall starts; default 0) + `hlExitTop()`.
  Council = 6: its boards run six pixels into the row, the striped dark strip under them is the wall. SUPERSEDES the
  v5.14.1 `sy-10`. A new room that paints its own floor past the wall row must say so here.
- Wide doors sort at -1e6 in render(): an exit is painted UNDER everybody.
- The suite walks a boy into every wide exit and fails if the black starts above where his feet can get.
  `hs_scenes/pressed.js` shoots the boys pressed against all 20 south exits in the game (all looked at: only the Council was wrong).
Tests: v51014check 2,217; EXIT mutants all killed.

## v5.14.3 (22 Dec 2026) — the published file is COMPACTED; nothing off the picture is drawn
**What goes to `main` is now `dist/index.html`, not `index.html`.** `index.html` on dev-tools stays the readable page.
`node build_dist.js` (after the splice) writes `dist/index.html` + `dist/game.min.js`: notes, spacing and unreachable
functions out (31, listed as it runs; the source keeps them), every remaining token copied letter for letter. A GATE parses what went in and
what came out and refuses unless they are the same program node for node. 4.83 -> 3.94 MB (gzip 2.38 -> 2.01).
- The script ends `//game.js <sha256>`: `node build_dist.js --check ../../stone-and-shadow/index.html` says whether the
  live file was built from this game.js (REPLACES the old "game.js matches live" test, which can no longer be true).
- `GAME_RUN=dist/game.min.js` runs any suite on the published code (pins on the wording still read game.js).
- `dist_compare.js old.html new.html`: 237 pictures (every map, six views, plus the ceremony) pixel for pixel, and an
  old save loaded in the new page. p2_tubeFull / p2_flaskTears always "differ" there: applySave's own old migration.
- Rejected: esbuild (renames shadowed locals even in whitespace mode); caching drawn trees (changes pixels, slower when walking);
  smaller audio or book plates (quality).
- The three page logos are lossless WebP (were PNG; no visible pixel differs).
- `offPic()`: drawTree returns when wholly off the picture; LX_drawFrond likewise. Same pixels.
Tests: v51014check 2,224; harness 4,015; both also on the published code; 6 new mutants, all killed.

## v5.14.4 (22 Dec 2026) — "Fix everything": the review of Renown -> the end of Part 2
Christopher had the stretch after Renown played and reviewed, then said "Fix everything". All of it:
- **The deck** (`HL_DECK_CROWD`, `hlDeckCrowdStart/Tick/Draw`, `G._deckCrowd`, transient): nine apes on the Sky Tree deck for BOTH landings.
  Called out at the top of the ride (off camera), solid, talkable (`n.deck` in lxTalk), gone only when out of the picture or the map changes.
- **The crown** (`LX_skyCrown`, `LX_skyLeader`, `LX_SKY_TOP`=3.4 hut radii, `LX_SKY_LIMBS`, camera `HL_CROWN_CAM`): bare + ONE flower before
  Wisdom, silver leaf and flowers after. Limbs are painted BEHIND the trunk. The trunk ends there now (was: ran off the picture for ever).
  `LX_softColumn` replaces the stacked rectangles. Arlo is drawn by `hlAscentDraw`, in front of the roof.
- **Strongknot**: one box of 14 for Challengers (was 22 taps), and a different opening if Wisdom came first. `hlKnotWorkPages` is 3 pages.
- **The splice**: `hlSpliceK()` 0..1 - the flag still lands at once, the PICTURE follows her words (`G._splice`). Board says COG.
- **Longsight keeps the chair** after partEnd (out of the Lookout), two patrol sentries beside it (appended last, `sentry:true`), spoken to from
  the middle of the rail (`hlAcrossRail`, columns 10/11). Oakhide and Ironback go back outside: one ape, one body.
- **The ending**: no black card. Brown Owl -> shake, camera to the Big Owl's face, eyes blaze (`G._owlStir`) and stay brighter; banner moves on.
  `p2_ot_beaconLit` (his crown lamp) is untouched - that is Part 3's.
- **Banner**: `hlStrengthStep` / `hlWisdomStep` / `hlTrialStep` (follows whichever Trial moved last; `G._hlStep`, NOT a flag - a flag made every
  save differ from its reload). `Dialogue.close` re-reads the banner while the Trials run. Notepad has Strength's steps.
- **Silver Lantern**: USE to carry it lit (`F.p2_lanternLit`, `lanternOn(h)`, `drawLantern`, `LANTERN_R`=64) - lights the pipes and the Hollow.
- Words: 20 years = the lift, 11 = the empty chair; the claw and the Hollow are one crime, whichever she hears first; Slip "this morning";
  door = sun, stone, drop (Light, Stone, Water), rings moved clear above the door; end-state lines; Coppergrip says each line once;
  Greybrow and Muddyleaf get two words each INSIDE the chant (the naming itself stays at three pages, his v5.13.1 #2).
- Pews: `hlPewLook(seed)`.
Tests: v51014check 2,304; harness 4,015; 56 new mutants + 9 re-aimed, all killed; play10 10/10. Scenes: `hs_scenes/crown.js`, `ending.js`.

## v5.14.5 (22 Dec 2026) — the second look at Renown -> the end of Part 2
The same review run again on the live 5.14.4 found 14 things; Christopher: "Yep fix all".
- **LESSON: press the button.** 5.14.4's Longsight in the chair showed TALK and was MUTE: `hlAcrossRail` found her, the test stopped there, and
  `doInteract` ignores anything whose `interact` is not 'talk'. The suite now presses TALK through `onAction` beside every ape in every High
  Line room after the end, and over the whole Sky Tree deck, and fails if nobody answers.
- `lxAct` now runs in `lxActLabel`'s own order (ape, door, then TelePost / zip / sign): beside the Ropewright's sign TALK used to read the sign.
- `G._deckCrowd` is cleared in `lxEnter` (Strongknot was in her hut AND still on the deck). Slip waits until the boys have left the crowd.
- `hlDeckKit` + lamp pools: the deck crowd lit warm so it can be seen. The talking-ring sits round the throne (`HL_THRONE`).
- **Keeneye** (kit 'keeneye', on Longsight's tile in hlroom_h1, appended last) has the Lookout after partEnd and says where she is.
- The claw is handed to Brown Owl (`p2_hl_clawGiven`, leaves the pack); Strongknot is told once (`p2_hl_knotClaw`) after Longsight has worked it out.
- Banner between Trials says WHERE to start. Notepad: undone first; a won Trial's own steps carry `fold` (render only - `checkChallengeProgress`
  still counts them, or winning a Trial would lower the tally and lose the tick).
- After Brown Owl is told (`p2_ot_part3Seen`): Rusty, Sir Aldric, the carved owl. After the vote: Toot. Slip has "gone", no dawn.
Tests: v51014check 2,337; harness 4,015; 23 new mutants + 7 re-aimed, all killed; play10 10/10.

## v5.14.6 (23 Dec 2026) — Christopher's ten, from testing 5.14.5
1. **Nobody walks through a hut.** The routes were door -> bridge -> door in straight lines. `hlRouteRound` walks any leg that is not on open
   boards round it (`hlDeckPath`, a small A* over the apron, dearer behind a hut: `hlBehindHut`). Used by the patrol, Slip, Inkpaw AND the ten
   villagers (`LX_walkerRouteFor`, cached now in `_wkRoutes`). Walkers are DRAWN 8px west with their feet on y, so x is +8 and they sort on y.
2. DRAW from the drawing table too (its blockers and the bench carry `hlDraw`; not the tile under the stool, nobody can reach it).
3. **The beam in the lift**: drawn only through the gap as the doors part, rolls out from behind the arch (repainted over it, clipped to the
   beam), rests on the open boards in front of Strongknot. `HL_BEAM_ROLL` 64. "like Arlo said" is gone.
4. `LX_onTelePost`: the box by the Stores is solid (only the lift platform was asking, and the box moved in v5.12.4a). A boy found inside it
   (an old save) is set in front of it by `lxFrame`.
5. The box itself never asks "are we at a box" (`useTravelStamp(h, atBox)`); `tpBoxNear` knows the boards. No-stamps line shortened.
6-8. Sir Aldric: Wisdom is the QUESTION (why did the Sky Tree stop?); Strength is "no more than ten paces away"; `late` once Mo has the cog;
   `G._aldricAsked` - each Trial offered once a chat, then "Ask me again if you get stuck" - a new chat brings them back (Christopher chose this).
9. Tinker Mo's cart passes to Mo from every side (it spoke for itself, as Axel). The cog talk opens with hello from whoever leads, and says what
   broke if she has not been told: `p2_hl_moAsked`, `p2_hl_moSawCog`. She names the price before it is paid.
10. The cauldron in the round, over its own two tiles.
Tests: v51014check 2,406; harness 4,015; 23 new mutants + 2 re-aimed, all killed; play10 10/10. Scenes: `beam_lift.js`, `patrol.js`.

## v5.14.7 (23 Dec 2026) — the follower on the boards, and the Hoist House played out
**The brother who marched in, and jittered** (his recording, High Line, after a restart).
- `applySave` ran `freeUpHero` on the High Line. The boards are not a tile map, so good planks read as wall and a boy was flung up to the lift.
  Skipped there now; `lxSnapIn` puts a brother who is off the boards, or > `LX_FOLLOW_FAR` (90) away, beside the lead ON planks.
- `LX_updateFollow` aimed at trail MARKS five pixels apart: 0 to 2.18 px/frame, with stops. Now `LX_trailAt(LX_FOLLOW_GAP)`, a point a set distance
  back along the lead's steps: a constant 1.85. Longsight's escort uses it too. `LX_faceAlong` stops the facing flickering on slanted bridges.
Tests: v51014check 2,416; harness 4,015; 9 new mutants + 1 re-aimed, all killed.

**The Hoist House (Christopher's five).** `G.hlPlay={steps,i,t}` is a little stage: `updateHlPlay` runs the current step each frame until it says true;
a step that opens a box waits for it. Off the room's map it lets go. `hlHoistScene` picks what is next: cog -> rope -> winch -> goodbyes, one straight after another.
1. Mo: "Absolutely — give me just two secs…", saws and hammers (`hlMoWork`), "Done!", fits it. "HALF cut it" and the pages after the fitting are gone.
2. Strongknot, straight on: "Amazing, now for the rope." Makes it at his rope bench (`hlRopeMake`), throws it over the beam, three heaves (`hlRopePull`; `hlSpliceK` is the
   drum filling). Then `hlSay('strongknot')` for the "Done." pages, which still grants Strength (headless callers unchanged).
3. STRONGKNOT IS A HE (Christopher, 23 Dec). Kit: `grey`, denim apron (`apronMark:'denim'`), no `fem`. Old code comments still say she.
4. The winch (`hlWinchTurn`): the stick round and round, either way; only NEW ground counts, letting go never drops him. 8 turns. The grip follows the thumb.
   Then `hlStartAscent` outdoors: `LX_openRoof` swings the red roof open in two halves, the village watching (not Strongknot: he is inside), up, the shout, down, shut, and
   `hlWinchLand` lowers him back into the hut. `p2_hl_ascentShown` is set when he LANDS, so a save from the middle picks up the winch again by itself.
5. Then Mo: "And we’re done! ..." and Strongknot thanks her for the village. If it was the last Trial, the Great Hall is called after she has gone.
Tests: `hoistplay.js` plays all of it (and winds) for every suite - the mutant sandbox copies it too. v51014check 2,455; harness 4,016; 33 new mutants + 14 re-aimed, all killed.
Scenes: `hoist_house.js`, `winch_thumb.js` (a real finger on the real stick).

## v5.15.0 (23 Dec 2026) — Christopher's twenty-four: the lift, the winch again, Inkpaw on the planks, and the Hollow re-laid
His two answers: the version, and "Inkpaw completes it there" if the tree is mended before the winch is.
**Village and lift**
1. Up again: Strongknot's talk ends with "Can we go up the Sky Tree again?" (`hlRideOffer`, `hlRideAgain`, `G._rideAgain`, `hlAgainPages`).
2. Nobody is walked through. `hlGiveWay` (once a frame, before the solids are built): each villager 0-9 and soldier 10-12 leans aside (`LX_Lean`), and if there
   is no room stops and waits (`LX_Lag`, `LX_Held`; the file halts together). `mv:true` solids let a cornered boy turn sideways round them on a narrow bridge.
   A passer-by never answers TALK for the ape he is in front of (`lxNpcHere`).
3. No round begins or ends at h8 (`LX_WALKER_LINK`); some cross its deck, because the bridges run through it.
4/5. `BEN_FOUNTAIN` [39,17], two tiles, drawn in the round; `BEN_GARDEN` one row down. `hlGroundHomes` puts beds, fountain, ferns and margins right in an old save.
6. The beam's box closes on `hlLiftStart('up')`. 7. Banner: "Contact Tinker Mo about the cog." 8. Strongknot says bird from the rookery, or Gateway.
9/24. **Inkpaw meets them on the deck.** `p2_hl_inkMeet` ('strength'|'wisdom'), `hlInkWant/hlInkMeetFrame/hlInkMeetPages`. The Great Hall is only ever called by him, out there.
   The Hollow sets `p2_hl_hwDone` (tree mended: `hlTreeWell()`), NOT `p2_hl_chWisdom`. Then: come up -> crowd + Inkpaw "It is HARVESTING!" (`p2_hl_hwTold`) -> ride the winch
   -> Inkpaw enters Wisdom. No winch yet: he enters it on the spot. Slip waits for him. No silver, no cut, no "magic again".
10. Four lift guards: `hlLiftGuards` (boards), `hlGroundGuards` (floor, objects `hlguard0/1`), step aside while it runs. `HL_GUARD_LINES`.
11. West torch is the east one's mirror (`hlgtorchW`); the trees there are knee-high `lowfern`, still solid.
12. Both claimants have refused -> Inkpaw speaks up by himself. 13. The claw is GIVEn (`hlGiveClaw`, `G._hlClawGive`); everybody else says Longsight.
14. The boys want to know why the Sky Tree stopped harvesting, never "for Wisdom". 15. The zip asks once.
**The Hollow**
16. USE the Founders' Key at the door: `G.hlDoor` {walk, fly, turn, rings, swing, in}, `updateHlDoor`, `drawHlKeyScene`, `drawHlHollowDoor(sx,sy,open)`. No words. `p2_hl_hwOpened`; then ENTER.
17. The carving is the Great Ape's BOOK (`part:'book'`, id still `hwcarve`): three rules read aloud, and a PS about the stove.
18. Every dig: `startDig`/`tickDig` are three strokes over `DIG_T`; `drawDigShovel`, `drawDigHeaps` (`G._digHeaps`, they fade).
19/20. `hwHopFrame` sets `h.hopZ` near a root or the ring (`hwOver`, `hwRingDist`). `HW.ring` is an ellipse, filled both ways from the fall by `hwFill()` (S.fl). FILL anywhere along it once it is full.
21. `G.hwPour` tips the can; `hwDrink(k)` 0..1 climbs the root and `hwRootColourAt` colours it behind. 22. The stove (`hwstove`, Arlo's Light) replaces lighting roots and heart.
23. Trunk and roots in the Sky Tree's own bark (`HW_BARK`), greyed from the foot, less with each job (`hwWell`).
Also: in the Hollow a job he can do beats a thing he can only LOOK at. A Hollow half mended in an older version carries on (snapshot dropped, flags kept).
Tests: `deckwalk.js` (new, in the mutant sandbox list) plays Inkpaw's meeting for every suite; `wiswalk` USEs the key; `hwwalk` ends in the Hollow. v51014check 2,569; harness 4,016; 76 new mutants + 31 re-aimed, all killed (4 retired); play10 10/10.
Scenes: `hollow_stages.js`, `key_door.js`, `dig.js`, `inkpaw_deck.js`, `lift_garden.js`.

## v5.15.1 (23 Dec 2026) — Christopher's six: who will lead us, and the end of the road
His answers: 5.15.1; shut the High Line after the medal ceremony; Greybrow and Muddyleaf are the two wrong names.
1. **The naming is a choice again.** `hlNameChoice`/`hlNameRefused`/`hlNameDone`: Inkpaw asks; a claimant who is named STANDS DOWN (the boys have shown them they
   did not do their best for the village), four different speeches (each of them, first or second), `p2_hl_outG`/`p2_hl_outM`, until only Longsight is left. Then the chant as before.
2. **Longsight in the chair**: `HL_SIT` (1.4x, sat up), lap and legs painted in front of the wood; her white ring is drawn by `hlThroneApe`, over the chair.
3. **Nobody knows about Slip yet** (she is found out when she sabotages the Big Owl, Part 3). Her line is gone. If the claw was GIVEN (`p2_hl_clawShown`) Longsight names Gargoyle
   and holds it up (`G._lsClaw`, `hlThroneClaw`); if not, nothing is said.
4. "Go to the Great Owl of Owl Town." / "Tell him that the time has come to light the Big Owl and unite the forest." - HIS words, sixteen of them: the one page exempt from the
   fourteen-word rule. THE GREAT OWL IS A HE (three old lines said she).
5. `#filmCap` has no background: outlined text on the picture. The weapon buttons no longer come back over the film.
6. **`hlSealed()`**: after `p2_hl_partEnd`, inside the High Line, the forest road, a stamp, the TelePost box, `tpGo` and `enterOverworld` all show the title card
   "Part 3: The Castle / Coming Soon" (`hlPart3Card`) and nobody goes anywhere; no stamp is spent. The banner says plant the seed, then Part 3 coming soon.
   Brown Owl's scene in Owl Town (`p2_ot_part3Seen`) is kept for Part 3; only a save already outside can still reach it. TO OPEN PART 3: remove `hlSealed`.
Tests: v51014check 2,617; harness 4,016; 25 new mutants + 5 re-aimed, all killed (2 retired); play10 10/10, naming anybody. Scene: `name_charge_end.js`.

## v5.15.2 (23 Dec 2026) — the flower, the Sky Tree sword and bow, the secret cave
He chose from a mock-up (sword design 1, "Silver leaf"). **PART 3 MUST TEACH THE TWO MOVES**: they are built and tested but locked.
1. **The flower** is PICKED: `hlAscentFrame` 'shout' (asks Strongknot, "Aye!") -> 'pick' (waits; button PICK, `hlFlowerPick`) -> 'picked' -> 'descend'. `hlFlowerGive` once only
   (`p2_hl_flowerPicked`), and again on landing as a safety. Winning Strength no longer hands it over. The potion that wants it is Part 3's.
2. **The seed** goes in any of Old Ben's own beds (`hlSkyTouch`, `hlSkyBedAct`, `p2_hl_skyBed`); a ripe crop is picked first; what was in the bed is untouched underneath.
   PICK -> `G.skyRaise` (held aloft) -> `skySwordSay` (Axel: show Sir Aldric) and `G._skyAway` (the plant withdraws). The `hwskybed` object is only the plant now.
3. **The Sky Tree sword** (`p2_hl_skySword`) replaces the plain one everywhere, one hit for a gargoyle. **The Sky Tree bow** (`p2_skyBow`, Coppergrip's, 100 coins) is redrawn to match.
4. **The special moves**: module "THE SKY TREE SWORD AND BOW" (`SKY`, `skyStart/Stop/Tick`). Hold BLADE = whirl, three seconds, steered. Hold BOW = volley, four arrows at a time, all round.
   They need `skyKnows(k)`: **Part 3 sets `F.p2_skyWhirl=true` when Sir Aldric teaches it and `F.p2_skyVolley=true` when Glide does.** Till then a hold does nothing (v5.15.3).
   Coppergrip sends them to Glide (`hlSkyBowAdvice`, `p2_skyBowGlide`). `#dev-sky` on the address starts with both weapons and both moves, to try.
   What the whirl may cut: `skyMayFell` = what Axel's Stone may (hidden road waits for Strongknot, Gateway stops at Eric's twenty). For Part 3, put `keep:true` on any tree that gates the story.
   `checkGargoylesCleared` plays the VILLAGE gate speech if `gateOpen` is not set: mind that when Part 3 puts gargoyles in `map.enemies`.
5. **The secret cave**: `hlCaveWatch` (walk on west along the old service road), `buildHlCave` ('hlcave'), `drawHlCave`/`hlCaveRock`/`drawHlCaveOver`, chest 50 coins (`p2_hl_caveCoins`). No trees on its last two tiles (`hlCaveWay`).
6. **Slip**: Darkfeather and Rusty only noticed that she was in a great hurry. Nobody points north.
Saves before 5.15.2: a planted seed is back in the pack (a lantern already grown is kept); Strength won = flower already had.
Tests: v51014check 2,714; harness 4,017; 58 new mutants + 5 re-aimed, all killed; play10 10/10. Scene: `sky_sword.js`.

## v5.15.3 (24 Dec 2026) — two small ones
1. Until a special move is taught, a Sky Tree weapon's button is an ordinary one: `skyDown`/`skyStart` ask `skyKnows`, so a press draws or swings and holding does nothing. No message.
2. "Find the secret cave down on the forest floor" is on the High Line notepad from the start; ticked by `p2_hl_caveFound`.
Tests: v51014check 2,717; harness 4,017; 4 new mutants, all killed (2 retired).

## v5.15.4 (24 Dec 2026) — the cave waits for the road, and Tap to begin moves down
1. The notepad's cave line is hidden until `p2_hl_haulRoadKnown` (Strongknot has told them, so the trees can be cut), or the cave has been found.
2. `#fs-intro .fs-prompt` in landscape: `bottom:min(30px,3.8%)`. It sat on STUDIOS at phone height. Portrait is unchanged. (index.html, not game.js.)
Tests: v51014check 2,719; harness 4,017; 1 new mutant + 2 re-aimed, all killed.

## v5.16.0 (24 Dec 2026) — the roads open, the forest talks, and two lessons
His answers: 5.16.0; whoever is leading learns for both; as soon as they own the weapon; rumours split, nobody knows.
1. **The High Line is no longer shut after the medals.** `hlSealed`, `hlPart3Card` and the card are GONE. **Part 3 waits behind Brown Owl** (doTalk 'brownowl'): first time the message and the shake
   (`p2_ot_part3Seen`), then four rotating answers (`p2_boN`) - the Great Owl and Part 3 are still being readied. TO OPEN PART 3: start there. Banner order after the medals: seed, plant, tell the Great Owl,
   sword to Sir Aldric, bow to Glide, Part 3 coming soon.
2. **THE SKY TREE LESSONS** (`SKL`, `G.skyLes`, `skyLessonAsk/Start/Tick/Won/End`): Glide teaches the Volley on her range (`p2_skyVolley`), Sir Aldric the Whirl in his clearing (`p2_skyWhirl`, `skyLessonTrip/Home`).
   gather > show (the teacher does it) > aside > ring (eight that stand still) > waves (6, 7, 8 from every side; more than three reach him and it starts again). `sklLive(k)` lets him use it before it is his.
   The brother stands back; no SWITCH in a lesson. Straw is `S.marks`, hit through `skyFoes`. Notepads: Owl Town and the Gateway list the lessons once the weapon is owned.
3. **THE FOREST TALKS** (`FR`, `frTalk`, called first thing in doTalk): 45+ speakers, three moods - `a` tree awake (p2_hl_chWisdom), `b` leader named (p2_hl_support), `c` Great Owl stirred. `FR_CHAT` people cycle; keepers with work
   say one, then do their job. `frReady` lets quest talk go first. Two owls/villagers share an id: `@0/@1` is their order in the map, NOT their tile (they wander). RULE: nobody knows when, where, or about Slip or the castle.
4. The quality check: only Honeypaw ever rang the brass; Strongknot is a he in Mo's lines; Ironback; the hen is new; Coppergrip and Rusty suspect nobody; the second egg is Two; Honeypaw gasps once; Inkpaw wants each Trial told;
   Downfeather knows the order of things and varies; Brackenfoot and Smallpaw keep up; Strongknot does not repeat a job; shelves by trade (`v:'feed'|'tins'|'odds'`); the bow is 125.
   (Axel in the medal film is right: his TUNIC is rust orange, his pack is burgundy.)
Test links: `#dev-lessons` (after the medals, both weapons, neither lesson), `#dev-sky` (both already learned).
Tests: v51014check 2,827; harness 4,016; 43 new mutants + 13 re-aimed, all killed (9 retired); play10 10/10. Scene: `sky_lessons.js`.


## v5.17.0 (24 Dec 2026) - whole-game quality check

- **High Line Village is open to everybody** once the West Gate is (`highOpen()` in OW = `p2_ot_westOpen`). `_devHighOpen` is GONE. First ordinary trip there meets the first-due ambush.
- Rusty's early "up the steps" errand removed (`p2_ot_spyAsked` is no longer set in play; still read by old branches). His second talk is the wall.
- `tileFlag` baked with the global `R` (which paints the screen) so flagstone floors were transparent/black: local `R` on `g`. **Tile bakers must never call the global R.** `tileDeck` and `drawBuoy` had their first line swallowed by a trailing comment. `KIT.vill` never existed (tour4 -> villB).
- Banner names the Swordsmen Seal; Bramble promises no card after the third potion; Gateway = "North Entrance" (map plate too), Owl Town keeps "North Gate"; pipes not sewers; coin counts out of speech; small slips.
- Christopher's rulings: Maximum Power Potion CAN be brewed before Part 3. Flip & Flop's tail feathers/never swam are a joke: KEEP. Great Ape gone 20 years, Gargoyle's sabotage only AFTER that. **He approves all dialogue changes before they go in.**
- AWAITING HIM: timeline wording (the "eleven years" lines), long-box trims before the High Line, Bramble shelf remarks, zip refusal line, Rusty's two alternative east-road speeches (only one plays per game).

## v5.17.1 (24 Dec 2026) - the maps corrected

- Prince's trident map (`umapCard`) redrawn from `buildFkPipes3`: 20 tiles -> the 204 x 196 ring; X at (255,309) = tile 15,15; steps top middle. Move the dig = move the X (checked).
- `areaOf('cave')` = gateway (map AND notepad). Lake pin is piecewise in y and clamped to the plate; `fktower`, `hlroom_ben`, `hlhollow` pins; `hlground` slides from the lift to Ben's.
- Rowledge plate: the second, dashed Snicket at x250 removed; the real one stays in line with Recreation Road (Christopher's earlier ruling) and the pin now stands on it. Gateway plate: treasure label on two lines.
- Dialogue approval page (99 numbered changes) is with Christopher: https://claude.ai/artifact/2bNkEatoxExggpWr7Ungph . He approved ALL 99 (see v5.18.0).


## v5.18.0 (24 Dec 2026) - the approved dialogue (released together with v5.17.1's maps; 5.17.1 was never live on its own)

- All 99 changes from the approval page are in, word for word (`approval/` holds the page and its generator; the check reads it). One is laid out differently: Longsight's 15-word box is two boxes, to keep the High Line's 14-word rule.
- Long speeches split into boxes of 25 words or fewer. `capnRodOffer()` returns a LIST: spread it. Never put two page objects inside a ternary or plain brackets (comma operator drops the first).
- Leaderless and tree unharvested: twenty years; sabotage soon after the Great Ape was gone. Ironback's "Eleven years I have stood at this door" is his own service and stays.
- Bramble's shelves: `MM_LOOK` / `mmLook()`, two remarks per boy per kind of shelf, in turn (not saved).


## v5.18.1 (24 Dec 2026) - three lines from the final quality test

Marina: rubbish is sold by TALK to Cap'n Red (it cannot be GIVEN). Aldric's clearing joke no longer mentions their mother (she is kidnapped). `AMB_WIN_FIRST`: the first unhurt ambush win has its own line.


## v5.19.0 (24 Dec 2026) - the Great Ape's disappearance, and the first Part 3 hints

- **Part 3 is agreed**: the story document is https://claude.ai/artifact/EfXDPaibuvUmcSoPuExKkx (read it before writing any Part 3 line). Gargoyle hunts the amulets; Mamma (Light) and Pappa (Stone) wore them twenty years ago; Cap'n Red bears the trident.
- Nobody on the High Line says the Great Ape DIED: he "left us". Longsight was on watch and knows a little more: first meeting ("Look what it cost him"), the wrecked Hollow ("Who beat him?" / "Not yet"), and once she leads, ONE quiet talk (`p2_hl_lsApe`) - the sacrifice. She does not know how, or who went with him.
- Hints, once each, never explained, never on the notepad: Elsbeth (`elsEyes`, also after a rumour), Old Ben (`p2_hl_benStep`), Sir Aldric (`sfElbow`, sword clearing or whirl lesson). The fourth (the Pike King) is Part 3's.
- `hlFourteen(pages)`: fourteen boxes at most, the rest carried straight on by `hlDlgMore`. Strongknot's first meeting and Oakhide's legend are fifteen now. Strongknot's `p[7..9]` are picked by index: mind them.


## v5.19.1 (25 Dec 2026)

Sir Aldric knew the Great Ape: one talk (`p2_aldApe`) when Longsight leads, or by itself for a save already past it (his rumours wait for it, `frReady`); and "They lost more than a harvest that year, lads." in his Wisdom advice. He never says how he knew him.


## v5.19.2 (26 Dec 2026) - Longsight at the chamber door, and where to start

- **The bug (his son's save):** `hlChamberScene` runs 420ms after the room changes, and a door takes 300ms to fade. A second tap on ENTER was a tap on EXIT: the boys were leaving while `hlLsCouncilStart` set `G._lsC` and `G.frozen`, so they stood frozen on the boards and the door was dead until a reload. Saves were never harmed.
- `_fading` counts fades still on their way; `hlRoomStill` is false while one is, so NO timed entry scene can start in a room the boys are leaving. It is lowered just BEFORE the callback (the test harness runs timers at once).
- `hlLsDue()` / `hlLsDoorHeld()`: the chamber door waits (no button) until her scene is over. `hlLsCouncilWatch()`, every frame: offers the scene again if something talked over it, lets go of one left behind, and after `HL_LS_TRIES` gives up and opens the door.
- **Where to start:** Inkpaw GUESSES the spitting hall when he stamps them, and again until `p2_hl_spatOnce`; the banner says "maybe start at the spitting hall?" until then. Christopher: he must not sound as if he knows.
- Part 3 mock-ups since v5.19.1 are linked from the story document.


## v5.20.0 (28 Dec 2026) - the new look

Drawing only: no map, object, flag or save field changed.
- **The talking cloud** (three dots) replaces the white talking ring for everybody. `talkPage()` = the page on screen, `talkIs/talkWho/talkBoy` = who that is (`TALK_ALIAS`), `talkSway` = the movement while they speak, `TALK_TOP` = how high the cloud sits. Clouds queue in `_tkAt` and `drawTalkBubbles()` draws them last. The High Line boards use `_lxTk` / `lxTalkFlush`. `greetWave`, `ringT`, `G._tootRing` and `hlTalkRingLX` now ask for a cloud. The rings on Scratch (pointed at), the gargoyle count and the deck step stay: those cannot talk.
- It runs on `G.uiT`, because a box freezes `G.time`.
- **Rusty** is a quarter bigger, with cloak, shoulder plates and plume.
- **Ground:** no square tiles on grass, paths, pebble, dark forest or tarmac (`gNoise`, `gBlend`, ragged edges in `gEdges`). Stone floors indoors keep their flagstones: Christopher wants them kept.
- **Rowledge:** Fullers, School and Recreation Roads are grey with kerbs (`vilRoads`). The tiles underneath are STILL `'path'`: `vilRoad(tx,ty)` decides by position. `vilTree` picks round tree, oak or pine by position; nothing is stored.
- **Music is unchanged on purpose.** His son found new arrangements loud and scary and prefers the older style everywhere, the beacon included.
- Not done: the travel-map plate of Rowledge still shows tan roads.
- Part 3 beacon colours: Gateway green, High Line gold, Lake blue. Mock-up "The Night of the Beacon": https://claude.ai/artifact/9k2c1Wr2RgtxP3S3Kkhwz1


## v5.20.1 (28 Dec 2026) - the cloud gets out of the way; Rusty's armour

- **The cloud** never covers a face, a boy's hearts or his marker, and never leaves the screen. `_tkHd` = every face on the screen (`talkHead`), `talkSpot` = the nearest clear place, `talkTop(o)` = how tall a character really is (`TALK_ID` for one person, `TALK_TOP` for a kind; measured off the screen). A new tall character needs an entry. Clouds are drawn after the dark, before the hearts; on the boards by `lxTalkFlush`.
- **Rusty:** a short stiff crest (the tall plume looked like a Christmas hat) and round, two-plate shoulder pads.


## v5.20.2 (28 Dec 2026) - hearts wherever the boys can walk about

Christopher's rule: if you can walk about, you can see your hearts. `LX_drawBoy` queues each boy it paints on foot in `_lxHt`; `lxHearts()` (end of `drawLx`) puts his hearts over him, and the marker over the one being played. An ambush shows them from `reveal`. Still hidden on purpose: the travel map, the bars, the Great Hall's show, story scenes, and behind the lift's shut doors. Nothing saved changed: `hearts` was always on the boy.

## v5.20.3 (28 Dec 2026) - a torch in the Olde Cave, and tidier buttons
Christopher: POWER should not light some places by itself and not others. The rule for the whole game is now: POWER makes Arlo glow, and a TORCH is what lights a place.
- `buildCave`: a `pipetorch` with `cave:true` at (1,4), LAST in the object list (saves go by index). `onPower` no longer sets `p2_caveLit`; lighting that torch does, with Arlo's existing line word for word.
- `drawCaveDark`: before it is lit, a faint ember shows where the torch is, and Arlo has a pool of light round him while his Light lasts.
- `caveTorchSync()`: a cave already lit in an old save has its torch burning. Tested with a 5.20.2 save.
- Page styles only: sideways, the small icons sit in two columns (`body.landFill.playing #topRight`), so the coin no longer covers POWER on short screens; SWITCH is a rounded rectangle, 72x42 upright and 66x38 sideways.
- Held for his approval, NOT in the game: Arlo on pressing POWER in the dark cave, "My amulet's glowing - look, there's an old torch!"
- Part 3 (mock-up only, not in the live game): the new powers get their own button, WAVE for Arlo and CALL for Axel, above a smaller POWER. No holding.

## v5.20.4 (28 Dec 2026) - Dragon Hill on the travel map matches the Great Owl's map
Drawing only; no save is touched. In `OW`: `gPeaks()` (grey peaks at every `DRG` point, clear of the castle) replaces `gDragon()`, and `gCastle(126,40)` is now the black castle on its green ridge behind one long wall, the same shapes and places as the Great Owl's library map, in night colours. The castle is drawn AFTER the roads, so the north road stops at its gate. Guarded in harness.js, which fails if the peaks, the wall or the tall turret go.

## v5.20.5 (29 Dec 2026) - the Sky Tree lessons in his words; no last word in capitals
Words only; no save is touched.
- The two lessons carry Christopher's own edits. The powers are the **Sky Volley** and the **Sky Whirl** everywhere (dialogue, challenge book, the pop over the boy's head). The three rounds are "Group 1 of 3", because WAVE is to be the name of a button.
- **House rule for ALL dialogue:** a sentence never ends on a word in capitals unless he asks for it. About 80 lines were changed. Left alone: button names (REEL, LAY), OK, a laugh, and boxes that are shouted from start to finish.
- v51014check holds both rules; the approved-words check now ignores capitals.

## v5.21.0 (29 Dec 2026) - the hidden path for the Sky Whirl; Arlo sees the cave torch
- **Sky Whirl lesson:** `skyLessonWalk()` runs the first lesson's own walk (`sfWalkOff`, `G.sfWalk.sky=true`): sword up, treeline, "Hmmm... Bel... ock.", a beat (`phase 'opened'`), then the path, the card and `skyLessonTrip()`. Home again (won or "Later") is `skyLessonHome()`: back along the path, sword planted, he sits, `skyLessonSat()` says "Returnio." and `sfShutPath()` puts the trees back. No other words: the boys have seen the trick before.
- **Saves:** `sfMend()` shuts the path and brings back Sir Aldric and his sword. It runs as the lesson reaches the clearing, and on every Part 2 load, because a screen lock half-way down the path saved him as gone. It covers the first lesson too; a first lesson saved in the clearing with the Seal won gets its path opened again, so the walk home still plays.
- **Olde Cave:** the first time Arlo's POWER is on in the dark cave: "My amulet's glowing - look, there's an old torch!" (`G._caveGlowSaid`, not saved). Approved by Christopher.

## v5.21.1 (29 Dec 2026) - test link: "Longsight chosen"
Menu, Testing, `mTestLongsight` -> `devJumpLongsight()`: the Renown link, then `DEV_HL_LONGSIGHT` on top. All three Trials won, both of Slip's visits, the claw shown, Longsight in the chair, the medals and the silver seed given; the boys stand free in the Great Hall with the seed to plant and the Great Owl to tell. The other test links stay.
- **`DEV_HL_LONGSIGHT` is RECORDED**: `node longcap.js` plays on from `devJumpRenownDone()` through the game's own scenes and writes the line into game.js. **`node longcap.js --check` is now in the pipeline, after `renowncap.js --check`** (it stands on that recording: re-run both, in that order, if either goes stale).
- Like every test link it replaces the saved game on that phone.

## v5.21.2 (30 Dec 2026) - the Testing menu is locked; "Part 3 so far"
- **Menu, Testing asks for a code every time it is opened** (`requireTestCode()`, `TEST_KEY`). `openMenu()` folds it away again. Christopher knows the code; it is not written here because this branch is public. To change it, set `TEST_KEY` to `testCodeKey('new code')` and rebuild `part3.html`.
- `requireForestCode()` still returns true ON PURPOSE: the title screen's Part 2 button stands on it, and players need that button.
- **`mTestPart3` opens `part3.html`**, a second file on `main`: Part 3 so far, a page of its own (about 8 MB), so players download none of it. It asks for the same code if opened directly. It keeps everything in memory: `_ls()` never reaches the real saved game there.
- `part3.html` is BUILT from Christopher's private Part 3 zip (`beacon/live.py`, after `bj.sh`), which is not in this repo. Never edit it by hand. Rebuild and push it with `index.html` whenever Part 3 changes.

## v5.22.0 (30 Dec 2026) - ten from the first Part 3 play test
Christopher's numbers. All wording approved by him (the Big Heart Potion's ingredients were his second answer: no Wren, no owl tears).
1. **Lift guards on the forest floor**: `hlGuardHx(j)` is the one place their posts come from (door is two tiles, guards on `dx-2` and `dx+1`), read every frame in `hlGroundGuards` and `hlGroundHomes`, so an old save's `hx` is ignored. They step a whole tile apart (`sd*TILE*o.k`). They had NEVER stepped aside down there: the lift scene runs in state `hllift`, where the play tick does not run, so `updateHlLift` now calls `hlGroundGuards`.
2. **Hearts and the lift**: `lxHearts()` returns while `LX_boysRising()`.
3. **Old Ben's garden one row down again**: `BEN_GARDEN` y 18..21, rows 18,19,20, `HL_SKYBED` [28,21]. Beds re-home from the constant as before. `applySave` moves a planted `p2_hl_skyBed` down once (`_verLt(s.gv,'5.22.0')`). `hlGroundHomes` also clears trees from the square when only `p2_hl_benCleared` is set.
4. **The boys' own beds** (`BEN_EXTRA`, `hlBenExtraOk/Add/Sync`, `hlBenExtras`): once `p2_hl_gum`, the shovel offers DIG on bare `hlfloor` round the hut (not his square, his path, the cave way, or under anything), 12 at most. `digTargetFor` returns a `{kind:'benspot'}` and `tickDig` makes a `plot` with `xp:true`. **A map keeps only what its builder made**, so each bed is listed in `flags.p2_benPlots`, made again by `hlBenExtraSync()` in `applySave` BEFORE the saved objects are laid over, and then matched BY SQUARE (the index pass skips anything `xp`). Appending to `buildHlGround` later is therefore still safe.
5. `skyLessonTrip` has no `chapterCard` (the first lesson's trip keeps its card).
6. **Sky Whirl on Aldric's kit** (blade lesson only; Glide's keeps straw): in `gather` he faces the lever and pulls it (`S.t` 26), `sklRails(S)` makes eight spokes, `drawSkyRails` draws them from a `{rl:1}` entry in the depth list, marks carry `rail`/`r` and are drawn by `drawSkyCrate` (which calls `drawSwordBox`). Groups come in along the runners from the far ends; a crate reaching `SKL_HUB` counts as past. Lever back in `skyLessonEnd`. Two Aldric lines say "crate" where they said "straw".
7. **Sky Tree sword on their backs**: `skyBackOn(h)`, `skyBack()` in `drawHero2` (before the body unless facing up) and `LX_drawBoy`. `skyStowAt(to)` in `enterDoor` puts an owned drawn sword away at `SKY_STOW` maps (shops and inns); a borrowed one from Luna's table is left alone.
8. **Bramble waits to be GIVEN the potion**: `mortarGreet` only asks; `brambleApprovePotion(pid)` starts the scene with the give, and just talks for a potion already passed.
9. **Licence, book, Big Heart Potion**: after the third potion Bramble's lines hand over the licence (pack item `potionlicence` whenever `p2_potionLicence`) and send them to Toot; a save licensed earlier gets one pointer line until the book is theirs. Toot (`tootPotionBook`, placed BEFORE `frTalk` in `doTalk` or the rumours swallow it) offers the choice while licensed and bookless; "Just saying hello" runs his usual talk. `RECIPES` has `heart` with `book:` (shown as a Potion Book): pond water (Gateway), **Owl Feather** (Owl Town), maki, banana. The feather is `owlfeather`/`pickFeather` (see v5.22.1 for how it appears). `potionApproved('heart')` is always true. `useHeartPotion()`: first bottle `max` 4 for both (`p2_heartUp`, re-asserted in `applySave`), later bottles only refill.
10. **Part 3 test page remembers the scene** (zip only): `beacon/keep.py` (in `bj.sh` after `road.py`), `p3Mark()` in `roads/day.js`, `p3Jump(at,done)`. Key `lns_p3_keep` in localStorage holds the scene only, never a saved game. See the zip's `PART3_HANDOVER.md`.

Tests: `v51014check.js` 3,105 (section "v5.22.0"; seven older assertions RECONCILED), 89 new mutants and 6 re-aimed, all killed; harness 4,014 (five potion assertions RECONCILED). `renowncap.js` and `longcap.js` were re-recorded.
Not done on a real iPhone. Still open: Christopher's approval of the Part 3 banners and challenges; a second potion book "somewhere else later".

## v5.22.1 (30 Dec 2026) - owl feathers drift down; "pond water"
- **Feathers fall at random in Owl Town** (Christopher: enough for one to be found, never one always there, never several). `owlFeatherTick(m)` runs every play frame in `owltown`; leaving the map clears `G._ofMap`. `OWL_FEATHER`: first one 15 to 40 s after walking in, the next 45 to 100 s after the last was picked up or blew away, each lies 150 s. One object, reused. `owlFeatherSpot()` is a walk-outwards search from the lead boy (4 to 16 steps), so it is always somewhere they can reach, never on an object (the gateways on the map's edge are covered by their own exit objects, which is what keeps it out of them). It cannot be picked until it lands (`fall` 1 to 0, `interact` set on landing). No book or flag gates it. Nothing is saved and no builder makes it.
- The book page says "Mix pond water with an owl feather, maki rolls and a banana. One extra heart each". No village and nobody is named (his words: just say pond water).
- Tests: `v51014check.js` 3,119; 22 mutants labelled 5.22.1 plus the 5.22.0 feather and heart ones, all killed.

## v5.22.2 (31 Dec 2026) - the wind has the feather
Christopher: it should blow about so the boys have to catch it, the boy in front says "Look an owl feather, let's catch it!" (his words, used exactly) within a few tiles, and it gleams.
- Once landed, `owlFeatherBlow(m,o)` moves it in gusts (`OWL_FEATHER.gust/rest/speed`, top speed 0.95 against the boys' 1.08) using `o.px/o.py`; it slides along walls and turns back in a corner (`owlFeatherOpen`), and keeps `tx/ty/baseY` in step.
- `owlFeatherCatch(o)`: the lead boy within `see` (4 tiles) says the line once per feather (`o.said`); EITHER boy within `reach` (11px) catches it. There is no PICK any more (`pickFeather` is gone).
- `drawOwlFeather` adds the gleam (a star that winks for the first 0.3 of every 70 frames) and lifts and tumbles the feather during a gust.
- `owlFeatherTick` does nothing while `G.frozen` or `G.skyLes`.
- The 5.22.1 timings (first, gap, stay) are unchanged.
- Tests: `v51014check.js` 3,135; 33 mutants labelled 5.22.2, all killed. The suite's three 1,500-sample spot sweeps add about 8 s to a run.

## v5.23.0 (31 Dec 2026) - the witch's cave, the Great Heart Potion, and three things to catch
Christopher's design, wording approved or written by him except where noted.
- **Toot SELLS the potion book** (`TOOT_BOOK_COST` 10) and says nothing of what is in it; books are READ FROM THE PACK (USE). Nothing reads a book out when it is got. Book potions (`recipe.book`) never need Bramble and are ready the moment they are combined (`potionApproved`, `doCombine`).
- **Sir Aldric** (`p2_aldBardTale`, once, after `p2_heartUp`): the boy in front says "Sir Aldric! We've made a potion to make ourselves stronger!" (Christopher typed "our selves"; set as one word) and he answers "Not bad. You know I once heard the bard at the Lantern Inn tell a tale of something similar." - his sentence is 19 words, so it is split over two boxes after "Inn".
- **The bard** (`bardLegend`, before `frTalk` in `doTalk`): after `p2_heartUp` his old joke carries two choices. "Do you know any legends?" is a song of four rhyming couplets (Claude's wording, asked for by Christopher as a rhyme) that sets `p2_witchLegend` when sung through; "Just listening" runs his usual talk.
- **The witch's cave** (`WCV`, `buildWitchCave`, map `witchcave`, drawn as the High Line cave's rock plus `drawWitchCave`): entered from Fish King Lake by walking west into the tree at tile (3,18) from (4,18) for 14 frames (`witchCaveWatch`, same idea as `hlCaveWatch`). NOTHING on the lake map is changed. After the legend the tree gleams (`drawWitchGleam`) until the cave is found. The line is "The witch's cave! The legend was true!", or the old "Hang on, there is a secret cave!" if they have not heard the legend. Out by the EXIT button at the mouth, like any door. Her stand (`witchstand`/`witchBook`, PICK) gives `p2_bookGreat`.
- **Great Heart Potion** (`greatheart`): giggling mushroom + firefly glow + morning dew. `useHeartPotion(pid)`; `heartMaxNow()` is 3 plus one per heart potion flag (`p2_heartUp`, `p2_heartUp2`), re-asserted in `applySave`. Five hearts.
- **Three things to catch**, all only once `p2_potionLicence` and never while frozen, in a lesson or in the lift (`whimOn`), all ticked from `whimTick(G.map)` in the play update and drawn in the over pass. Nothing about them is saved and no builder makes them:
  - **Morning dew** (`dewTick`, `G._dew`, hlground): a drop on a planted bed at Old Ben's (any bed if none is planted), first 20-50 s after arriving, then every 60-120 s, lasting 120 s. Walk onto it. It was to follow a SLEEP, but the bunk bed only lets the boys sleep when hearts are missing, so it is on a timer instead.
  - **Mushroom ring** (`mushTick`, `G._mush`, hlground): spot from `owlFeatherSpot`; the pink one runs from any boy within 3 tiles at 0.8 px a frame; the lead boy says "That mushroom is giggling! Quick, after it!" once per ring; run into it.
  - **Fireflies** (`flyTick`, `G._fly`, gateway): four over the pond; only Arlo's power (`G.finn.powT>0`) draws them, within 6 tiles; the one he touches gives Firefly Glow and is away a minute, and the rest hang back 5 s (`G._flyShy`). Arlo says "Fireflies! They like my light." the first time (`p2_fireflySeen`).
- Humming stones are waiting for Stone Call (Part 3), at his choice.
- Tests: `v51014check.js` 3,224; 97 mutants labelled 5.23.0 and 9 re-aimed, all killed.

## v5.24.0 (2 Jan 2027) - sideways buttons, the deer, idle beds, Slip's puddle, and the raid that falls halfway

Christopher's list of twenty (2 Jan). Five of them are the live game; the rest are Part 3 (see the Part 3 handover).

- **Sideways on a phone (his point 1).** BLADE, BOW and SWITCH lay across the right edge of the picture whenever ACT was showing. `fitCanvas` now sets `--sideW` (the width of the dark panel beside the 4:3 picture, `sidePanelW`) and the class `sideRoom` (panel >= `SIDE_ROOM` 126px). In the short-landscape block of the stylesheet: `.pad.right{right:clamp(2px,calc(var(--sideW) - 160px),12px)}` and `.abtn{margin:4px 2px}` (cluster 154px wide with ACT showing), so the cluster clears the picture on every notch-size iPhone (852x393: left edge 694, picture ends 688). On an SE-size phone (667x375, panel 83px) it cannot fit and still overlaps. The icons are a 3-column grid that starts at the picture's edge: coin top left, menu top right, then map, backpack, notepad in a row under.
- **The deer (16).** `deerLookNear(h)`: Arlo only, unseen, at the Gateway, a walking or grazing deer within `DEER_LOOK` 30px. The button says LOOK; `deerLook` says "Wow, it's majestic!" (his words) and the deer goes on grazing.
- **Beds (17).** An empty bed with no seeds in hand, and a sown bed with no can, now give NO button (they gave a bare ACT). One line each in `actionLabelFor`; it covers every bed in the game (home allotment, Gateway mud patch, Sue's, Old Ben's). Pressing on a keyboard still gives the "Get seeds first" pop.
- **Slip (7).** `slipPuddle` draws a little puddle with a spreading ring UNDER her, before she is drawn, wherever `drawSlipShowered` is used. The old thin wet line over her feet is gone.
- **The road ambush (15).** The dice are thrown once a trip, at the halfway mark (`MID_AT` 0.5) of the LAST stretch of road, in `roadAmbush()` (inside `OW`); `arrive()` no longer throws them. `midHold()` ends the trip exactly as an arrival does (cur, owNode, p2_seen) and keeps the two figures drawn where they were caught (`mid`, `MID_HOLD` 120 frames, cleared by `enter()` and by a new trip). `OW._state()` now also gives `mid`, `asked`, `bp`. Part 3's `p3.py` hooks its two road scenes into the same place.
- Tests: `v51014check.js` 3,288; 56 mutants labelled 5.24.0, all killed. The stylesheet rules are read from `index.html` by the suite (mutants cannot reach them).
- Not tested on a real iPhone.

