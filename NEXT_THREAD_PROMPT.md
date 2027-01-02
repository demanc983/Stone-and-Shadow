# NEXT THREAD — Light & Stone, after v5.24.0

Read this first, then `HANDOVER.md` (newest sections at the bottom: **v5.24.0**, **v5.23.0**, **v5.22.2**, **v5.22.1**, **v5.22.0**, **v5.21.2**, **v5.19.2**, **v5.19.1**, **v5.15.4**, **v5.15.3**, **v5.15.2**, **v5.15.1**, **v5.15.0**, **v5.14.7**, **v5.14.6**, **v5.14.5**, **v5.14.4**, **v5.14.3**, **v5.14.2**, **v5.14.1**, **v5.14.0**, then v5.13.x and
back). Parts 1 and 2 live on GitHub. **Part 3 is worked on from a private zip Christopher keeps** (`light-and-stone-part3.zip`; ask him for it) with its own prompt inside.

## Where everything is
- Repo: `demanc983/Stone-and-Shadow` (old name `stone-and-shadow` still redirects).
- **`main`** = the live game. GitHub Pages serves `index.html` from it. Only `index.html` and, since v5.21.2, `part3.html` (Part 3 so far, opened from Testing behind a code) are
  committed there (plus README/DEPLOY/icon/manifest, untouched).
- **`dev-tools`** branch = the whole toolchain: `game.js` (the readable source; `main` holds the compacted build of it),
  every test suite, the headless-screenshot kit, `HANDOVER.md`, this file. It is never served.

## Setup at the start of the thread
```
cd /home/claude && git clone https://github.com/demanc983/Stone-and-Shadow.git stone-and-shadow
git clone -b dev-tools https://github.com/demanc983/Stone-and-Shadow.git ls/ls
cd ls/ls && node build_dist.js --check ../../stone-and-shadow/index.html   # live file built from this game.js: true
```
If it says false, STOP and find out why: `main` is compacted since v5.14.3 and must never be copied back over the readable `index.html`/`game.js` here.
Playwright is global (`NODE_PATH=$(npm root -g)`); `npm i -g playwright && npx playwright install chromium` if missing.

## Delivery, each batch
1. Ask Christopher the version number (AskUserQuestion; recommend the next one) before setting
   `GAME_VERSION` in `game.js`. Ask anything genuinely ambiguous at the same time.
2. Implement, then run the pipeline (below), then splice into `index.html`, `build_tsx.js`,
   `node --check engine_check.js`, headless boot (`node boot2.js` -> "Version: X", errors 0).
3. `node build_dist.js` (its gate must pass), run the suites again with `GAME_RUN=dist/game.min.js`, then copy
   **`dist/index.html`** over `main`'s `index.html`, commit only that and push:
   `git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -m "vX: ..."` then
   `git -c push.negotiate=true push origin main`.
4. Commit the toolchain (game.js, suites, HANDOVER.md, this file) to **`dev-tools`** and push.
5. Send Christopher only `index.html` (the `dist` one, as published); say what changed and anything interpreted.

## Ground rules that have been got wrong before
- **Spoken dialogue only.** 14 words a page, 14 pages a box, both hard. A longer scene chains
  with `hlDlgMore(pages, more)`.
- **Port, don't rebuild** anything existing that must be preserved.
- **Object positions ARE saved state** (saved by index). Append new objects at the END of a
  builder; moving anything needs an `applySave` migration keyed on `_verLt(s.gv,'x')`.
- **A tile painter cannot read `G.mapName`.**
- **Every new or changed assertion gets a mutant; every mutant must be killed.** Testing per
  batch is TARGETED (Christopher's choice): all suites + the new/re-aimed mutants via
  `MUT_ONLY=i,j,...`; check anchors with `MUT_ANCHORS=1`; list indices with `MUT_LIST=1`.
  Full mutation run (`./runmut.sh A 1` and `./runmut.sh B 2` in parallel) only at milestones.
- When a design change breaks an old assertion, rewrite it against the new design with a
  `RECONCILED (vX)` comment — never delete it.
- **Visual or input reports: reproduce headlessly first** (`hs_make.js` + `hs_shot.js` +
  `hs_scenes/`, see HANDOVER) and look at the screenshot before saying it's fixed.
- Test speed: `loader.js` caches the built world (WCACHE=0 off, WCACHE_VERIFY=1 to prove copies
  equal real builds). If a map builder ever reads game state, add it to the cache key.

## Pipeline (in order, from ls/ls)
```
node --check game.js
node v51014check.js                    # ~2,940 assertions
HARNESS_SOFT=1 node harness.js         # ~4,015, 0 failed
node hlsweep.js                        # 0 [fail]
node childtest.js
for s in $(seq 1 10); do node play10.js $s | tail -1; done   # all clean
node v5107check.js && node mutate5107.js
node v4910check.js && node reach.js && node playtest.js
node renowncap.js --check              # re-record (node renowncap.js) if it says stale
MUT_ONLY=... MUTDIR=/tmp/mutA node mutate51014.js
```
Splice: replace the inner text of the ONE `<script>` containing `const GAME_VERSION` with
`'\n'+game.js.strip('\n')+'\n'`; then `node build_tsx.js` (reads index.html) and
`node --check engine_check.js`.

## Live build: v5.24.0 (2 Jan 2027)
v5.24.0: sideways on a phone the buttons clear the picture and the coin, map, backpack and notepad sit in the side panel; unseen Arlo can LOOK at a deer; beds with nothing to do give no button; Slip always has a puddle; the road ambush falls halfway along the last stretch of road. Part 3 test page rebuilt with his twenty points (see the Part 3 handover).

v5.23.0: the witch's cave at Fish King Lake, the bard's legend, the Great Heart Potion (five hearts), Toot sells his book for 10 coins, books are read from the pack, and morning dew, a giggling mushroom ring and fireflies to catch.
v5.22.2: the owl feather blows about in gusts, gleams, is called out by the lead boy and is caught by running into it.
v5.22.1: owl feathers drift down at random in Owl Town; the Big Heart Potion page says "pond water".
v5.22.0: ten changes from the first Part 3 play test (lift guards, garden a row down, the boys' own beds, Sky Whirl on runners, sword on their backs, potions GIVEN, Potion Licence, Toot's potion book and the Big Heart Potion).
v5.21.2: Testing locked by a code; `part3.html`.
v5.21.1: test link "Longsight chosen", recorded by `longcap.js` (run `node longcap.js --check` after `node renowncap.js --check`).
v5.21.0: the Sky Whirl lesson walks Sir Aldric's hidden path there and back (Bel-ock, Returnio); Arlo spots the cave torch.
v5.20.5: the Sky Tree lessons in his words (Sky Volley, Sky Whirl); no sentence in any dialogue ends on a word in capitals unless he asks.
v5.20.4: Dragon Hill on the travel map is the black castle of the Great Owl's map.
v5.20.3: a torch lights the Olde Cave (POWER alone no longer does); two columns of icons sideways; SWITCH is a pill. Part 3 mock-up: new powers have their own WAVE / CALL button, no holding.

Hearts and marker out on the High Line boards and from the start of an ambush. Before it, v5.20.1: The cloud keeps clear of faces and hearts; Rusty's short crest and round shoulder pads. Before it, v5.20.0: The new look: talking cloud, moving speakers, bigger Rusty, no square ground tiles, grey village roads, oaks and pines (HANDOVER v5.20.0). Before it, v5.19.2: The roads are open after the medals and Part 3 waits behind Brown Owl; both Sky Tree moves are now TAUGHT (Glide, Sir Aldric); the whole forest has rumours (HANDOVER v5.16.0). Before it, v5.15.4: The cave joins the notepad once the service road can be opened; Tap to begin moved down. Before it, v5.15.3: Holding an untaught Sky Tree weapon does nothing; the secret cave is on the notepad. Before it, v5.15.2: The Sky Tree sword and bow (special moves built but LOCKED: Part 3 sets `p2_skyWhirl` / `p2_skyVolley`), the flower is picked, a secret cave (HANDOVER v5.15.2). Before it, v5.15.1: The leader is the player's choice, and the High Line is shut after the medals: Part 3 coming soon (HANDOVER v5.15.1). Before it, v5.15.0: Christopher's twenty-four: the winch again, Inkpaw on the planks, the key in the door, the Hollow re-laid (HANDOVER v5.15.0). Before it, v5.14.7: The follower on the boards, and the Hoist House played out with a winch to wind (HANDOVER v5.14.7). Before it, v5.14.6: Christopher's ten from testing 5.14.5 (HANDOVER v5.14.6). Before it, v5.14.5: The second look (HANDOVER v5.14.5). Before it, v5.14.4: Everything from the review of Renown -> the end of Part 2 (HANDOVER v5.14.4). Before it, v5.14.3: Same game as v5.14.2, compacted (HANDOVER v5.14.3). v5.14.2: Exits inside each building's wall strip (HANDOVER v5.14.2). In v5.14.1: The Part 2 ending re-cut to Christopher's video, and plain black hut exits - see HANDOVER v5.14.1. Not yet eyeballed on
screen: the ape-guard patrol on the boards and Longsight's automatic first greeting (both covered by tests).

## Open items that need Christopher
- On-device: the ceremony's score and captions on his iPhone.
- The older list (Warmroost freeze, feel checks) was CLOSED by him in November - do not raise it again.
