/* ============================================================================
   v5107check.js — the v5.10.7 suite: Christopher's seven.

     1. Coppergrip introduced himself twice
     2. nothing moved while anybody talked — the clock stopped
     3. Warmroost hails the room before he says his own name
     4. the Long Perch's south wall was 2px out from its own doorway
     5. the boys walked through Longsight
     6. the lookout's exit is a doorway, and its window is a WINDOW
     7. the Hoist House greeting stopped dead at the cog

   Mutation-tested — see mutate5107.js.   Run: node v5107check.js
   ============================================================================ */
require('./loader.js');
const T = globalThis.__T;
const F = () => T.G.flags;
const SRC = require('fs').readFileSync('game.js', 'utf8');

let n = 0;
function assert(c, msg) {
  if (!c) { console.error('ASSERT FAIL:', msg); process.exit(1); }
  n++; console.log('  ok -', msg);
}
function drain() { let i = 0; while (T.Dialogue.active && i++ < 120) T.Dialogue.advance(); }
function wipe() {
  T.Dialogue.active = false; T.G.hpWalk = null;
  const f = F();
  for (const k of Object.keys(f)) if (/^p2_(hl|ot)_/.test(k)) delete f[k];
  f.p2_hl_met = {}; f.p2_hl_praise = {};
}
const pages = () => (T.getDialogue().pages || []);
const talk = (w) => (T.hlIntro(w, T.hlSay(w)) || []).map(p => p.text);

T.startGame(); T.startPart2(T.devCarry()); T.Dialogue.active = false;
if (T.devGatewayComplete) T.devGatewayComplete();

console.log('--- v5.10.7 ---');

/* ---------- 7. the Hoist House greeting is the whole story ---------- */
{
  wipe();
  T.hlKnotWelcome();
  const p = pages(), txt = (pg=>pg.concat((T.G._dlgMore&&T.G._dlgMore.after===pg[pg.length-1])?T.G._dlgMore.pages:[]))(p).map(x => x.text).join(' ');   // RECONCILED v5.19.0
  assert(p.length <= 14, 'v5.10.7 #7: her first meeting is one scene, inside the page rule (' + p.length + ')');
  /* v5.10.14b: her script changed (the beam fell to the forest floor; she MAKES rope and board)
     but the SHAPE this check exists to defend has not - cog, then why it stays broken, then the
     deadlock, in that order, in one scene. */
  /* RECONCILED (1 Nov 2026): Christopher's amended scene - the beam fell ALONG WITH its cog, the
     deadlock is one page, the boys offer to ask the Council about the beam and cog */
  assert(/along with its cog/.test(txt), 'v5.10.7 #7: it still reaches the cog\u2026');
  assert(/getting a cog made are proving impossible/.test(txt) &&
         txt.indexOf('along with its cog') < txt.indexOf('proving impossible'),
    'v5.10.7 #7: \u2026and does NOT stop there \u2014 she says why it stays broken');
  assert(/no leader means no decision/.test(txt) && txt.indexOf('no leader means no decision') > txt.indexOf('along with its cog'),
    'v5.10.7 #7: \u2026names the deadlock, after it');
  assert(/Tinker Mo/.test(txt), 'v5.10.7 #7: \u2026the boys name the expert');
  assert(/so we are here to ask your Council/.test(txt) && /help support Owl Town and help us get them back/.test(txt) && /ask them about the beam and cog/.test(txt),   // RECONCILED (v5.12.4 #6)
    'v5.10.7 #7: \u2026and say what they need out of that Council');
  assert(/Mamma and Pappa|our parents/.test(txt), 'v5.10.7 #7: \u2026and why');   // v5.10.17: the motif halved
  assert(F().p2_hl_knotTold && F().p2_hl_knotMet, 'v5.10.7 #7: \u2026and it latches both flags');
  assert(F().p2_hl_met.strongknot, 'v5.10.7 #7: \u2026including her introduction, which she has just given');
  /* v5.10.14b: and hlSay's own first meeting is the SAME scene, not a second telling of it -
     a boy who TALKS to her before walking in must not get a different account of the lift */
  { wipe(); const said=(pg=>pg.concat((T.G._dlgMore&&T.G._dlgMore.after===pg[pg.length-1])?T.G._dlgMore.pages:[]))(T.hlSay('strongknot')||[]);
    assert(said.length===15 && said.map(x=>x.text).join(' ')===txt,
      'v5.10.14b: one first scene, whether they walk in or talk to her ('+said.length+' vs '+p.length+')');
    assert(F().p2_hl_knotTold && F().p2_hl_knotMet && F().p2_hl_met.strongknot,
      'v5.10.14b: \u2026and the talk latches the same flags the welcome does'); }
  drain();
  const after = talk('strongknot').join(' ');
  assert(!/Strongknot\. I make every rope/.test(after), 'v5.10.7 #7: so TALK does not reintroduce her');
  assert(!/cannot agree it/.test(after), 'v5.10.7 #7: \u2026nor argue it all again');
}

/* ---------- 1. Coppergrip says his name once ---------- */
{
  wipe();
  T.hlShopWelcome();
  const shop = pages().map(x => x.text).join(' ');
  assert(/High Line Stores/.test(shop), 'v5.10.7 #1: he greets them at the door');
  assert(F().p2_hl_met.coppergrip, 'v5.10.7 #1: \u2026and that counts as meeting him');
  drain();
  const t = talk('coppergrip');
  assert(!/Coppergrip\./.test(t.join(' ')) || !/I keep the Stores/.test(t.join(' ')),
    'v5.10.7 #1: \u2026so he does not introduce himself all over again');
  assert(/What would you like/.test(t.join(' ')), 'v5.10.7 #1: \u2026he just asks what they want');
}

/* ---------- 3. the hail comes first ---------- */
{
  wipe();
  const w = talk('warmroost');
  assert(/we have visitors/.test(w[0]), 'v5.10.7 #3: Warmroost announces the room first');
  assert(/Warmroost\./.test(w[1]), 'v5.10.7 #3: \u2026and gives his name second');
  const intro = SRC.slice(SRC.indexOf('function hlIntro'), SRC.indexOf('function hlTalkNpc'));
  assert(/pages\[0\]&&pages\[0\]\.pre/.test(intro),
    'v5.10.7 #3: \u2026because hlIntro slots an introduction in behind a line said to the room');
  wipe(); F().p2_hl_hailed = true;
  const again = talk('warmroost');
  assert(!/we have visitors/.test(again.join(' ')) && /Warmroost\./.test(again[0]),
    'v5.10.7 #3: \u2026and with the hail spent, his name leads as before');
}

/* ---------- 2. the clock that runs through a dialogue ---------- */
{
  const loop = SRC.slice(SRC.indexOf('G.uiT=(G.uiT||0)+1;') - 400, SRC.indexOf('hlSpeakerSync();') + 40);
  assert(/G\.uiT=\(G\.uiT\|\|0\)\+1;[\s\S]*hlSpeakerSync\(\)/.test(loop),
    'v5.10.7 #2: a clock ticks every frame, in every state \u2014 not only in play');
  assert(/function hlNow\(\)\{ return \(G&&G\.uiT\)/.test(SRC), 'v5.10.7 #2: \u2026and there is one way to read it');
  const ape = SRC.slice(SRC.indexOf('function drawHlApe'), SRC.indexOf('function hlGest'));
  assert(/const T=\(o&&o\.kit==='oldben'\) \? hlBenClock\(hlNow\(\)\) : hlNow\(\)/.test(ape), 'v5.10.7 #2: every ape is drawn off it, so they move while they speak (RECONCILED v5.12.4 #2: Old Ben on a slowed read of it)');
  const henA = SRC.slice(SRC.indexOf('function drawHlHen'), SRC.indexOf('function drawHlPerch'));
  assert(/const g=ctx, T=hlNow\(\)/.test(henA), 'v5.10.7 #2: \u2026and so is the hen, mid-shriek');
  assert(/hen\.alarmUntil=hlNow\(\)\+150/.test(SRC), 'v5.10.7 #2: \u2026on the same clock that measures her alarm');
  assert(!/const T=G\.time\|\|0, sd=\(o&&o\.seed\)/.test(SRC), 'v5.10.7 #2: nothing is left on the stopped clock');
  T.G.uiT = 4321;
  assert(T.hlNow() === 4321, 'v5.10.7 #2: hlNow reads the running clock');
  T.G.uiT = 0;
  assert(T.hlNow() === (T.G.time || 0), 'v5.10.7 #2: \u2026and falls back to G.time headless');
}

/* ---------- 4. the Long Perch wall and its doorway are flush ---------- */
{
  const hall = SRC.slice(SRC.indexOf('function drawSpitHall'), SRC.indexOf('function drawSpitGauge'));
  assert(/dado\(10\*TILE, TILE\)/.test(hall) && !/dado\(10\*TILE-2, TILE\)/.test(hall),
    'v5.10.7 #4: the south dado sits on its own tile row, level with the doorway cut through it');
  assert(/dado\(TILE, TILE\)/.test(hall), 'v5.10.7 #4: \u2026and the north wall is unchanged');
}

/* ---------- 5. Longsight is a person, not a doormat ---------- */
{
  const m = T.G.maps.hlroom_h1;
  const ls = m.objects.find(o => o.kit === 'longsight');
  assert(ls && ls.solid, 'v5.10.7 #5: she is solid where she stands');
  for (const [x, y] of [[13, 12], [15, 12], [14, 11]])
    assert(T.tileBlocked(m, x, y), 'v5.10.7 #5: \u2026and under the rest of her, at ' + x + ',' + y);
  assert(!T.tileBlocked(m, 14, 13), 'v5.10.7 #5: \u2026with the tile in front of her still free to stand and talk on');
  const idx = m.objects.findIndex(o => o.kit === 'longsight');
  assert(m.objects.slice(idx + 1).every(o => o.kind === 'blocker' || o.kit === 'keeneye'),   // RECONCILED (v5.14.5): and her successor, after them
    'v5.10.7 #5: \u2026and the new blockers were APPENDED, so no saved object index moved');
}

/* ---------- 6. the lookout: a doorway you can see, a window that reads as one ---------- */
{
  /* v5.10.8a: the lamp-room is at the TOP of a tower and its way out is the ladder well the
     painter cuts into the boards at (1,13). A hut door drawn over it was two exits in one
     square, so the painter owns it again - and the mouth of the well is lit instead. */
  const m = T.G.maps.hlroom_h1, d = m.objects.find(o => o.kind === 'door');
  assert(d && d.exit && d.noDraw && !d.hlPlain,
    'v5.10.8a #1: the lamp-room exit is the ladder well the room already paints');
  const l0 = SRC.indexOf('the ladder back down');
  const fk = SRC.slice(l0, SRC.indexOf('function drawCaveEnt', l0));
  assert(/the mouth of the well, LIT/.test(fk) && /#c2a668/.test(fk),
    'v5.10.8a #1: \u2026with its mouth lit, so it reads as a way down');
  const w0 = SRC.indexOf("THE LOOKOUT'S WINDOW");
  const win = SRC.slice(w0, SRC.indexOf('rgba(255,226,160,0)', w0) + 40);
  assert(/hw=LX_R\*0\.205\*sq/.test(win) && /wallH\*0\.58/.test(win),
    'v5.10.7 #6: the window is the size of the arch you stand in inside');
  assert(/Math\.cos\(a\)\*wx/.test(win) && /sq/.test(win),
    'v5.10.7 #6: \u2026still foreshortened onto the round of the hut');
  assert(/#ffeec2/.test(win) && !/#3b4560/.test(win),
    'v5.10.7 #6: \u2026and lit, not the near-black that read as a second door');
  assert(/GLAZING/.test(win), 'v5.10.7 #6: \u2026with a mullion and a transom, so it reads as a window');
}

console.log('\nALL v5.10.7 CHECKS PASSED (' + n + ' assertions)');
