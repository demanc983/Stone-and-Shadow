// playtest.js — drives the REAL doTalk() through five different quest orderings
// and prints what Sir Aldric and Glide actually say at each beat.
const fs = require('fs');
let src = fs.readFileSync('harness.js', 'utf8');
// run the harness only far enough to build the game and expose __T; silence it while it does
globalThis.require = require;                       // (0,eval) runs at global scope, where the harness needs require
const realLog = console.log, realErr = console.error;
console.log = () => {}; console.error = () => {};
let _bootErr=null;
try { (0, eval)(src.replace(/^'use strict';/, '')); } catch (e) { _bootErr=e; }
console.log = realLog; console.error = realErr;

const T = globalThis.__T;
if (!T) { console.log('could not load the game: ' + (_bootErr && _bootErr.message)); process.exit(1); }
const G = T.G, F = G.flags;
const gm = G.maps.gateway, ot = G.maps.owltown;
const ald = gm.objects.find(o => o.id === 'aldric');
const gld = ot.objects.find(o => o.id === 'glide' || o.id === 'glide_look' || (o.name === 'Glide' && !o.gone));

const say = () => (T.Dialogue.pages || []).map(p => (p.spkr ? p.spkr + ': ' : '') + (p.text || '')).join(' | ');
const drain = () => { let g = 0; while (T.Dialogue.active && g++ < 30) T.Dialogue.advance(); };

const RUNGS = ['p2_swordSeal','p2_aldricLessonCalled','p2_aldricSwordSent','p2_ownSword','p2_ot_sealAsked',
  'p2_ownBow','p2_aldricSawBow','p2_glideWantsOwnBow','p2_cdRestocked','p2_cdLunaTold','p2_aldricLunaAck',
  'p2_ot_archeryCert','p2_aldricBadgePraise','p2_pikeSupport','p2_fk_scrollGiven','p2_fk_hasScroll',
  'p2_aldricLakeReport','p2_fk_metPrince','p2_fk_princeFreed','p2_pikeAsked','p2_metCapn','p2_fk_tridentGiven',
  'p2_aldricPostGlide','p2_ot_metGlide','p2_amuletLv2','p2_aldricSawUpgrade','p2_chestOpen','p2_aldricSawKey',
  'p2_dug','p2_sueDone','p2_fishkingDone','p2_ot_eastOpen','p2_ot_badgeLv'];

// the state the boys are in when the road to the Lake first opens
function baseline() {
  for (const k of RUNGS) F[k] = false;
  Object.assign(F, {
    p2_treasureMap:true, p2_dug:true, p2_chestOpen:true, p2_aldricSawKey:true,
    p2_amuletLv2:true, p2_aldricSawUpgrade:true, p2_aldricSwordSeen:true,
    p2_ot_metGlide:true, p2_aldricPostGlide:true,
    p2_ot_archeryCert:true, p2_aldricBadgePraise:true, p2_ot_badgeLv:1,
    p2_ot_eastOpen:true, p2_ot_wallFixed:true, p2_ot_wallThanked:true, p2_ot_badgeShown:true
  });
  G.state = 'play'; T.Dialogue.active = false;
}

function talk(who, label) {
  const npc = who === 'aldric' ? ald : gld;
  G.map = who === 'aldric' ? gm : ot;
  G.mapName = who === 'aldric' ? 'gateway' : 'owltown';
  T.Dialogue.active = false;
  const reportedBefore = !!F.p2_aldricLakeReport;
  try { T.doTalk(npc, T.leadHero()); } catch (e) { return { who, label, text: 'THREW: ' + e.message }; }
  const t = say(); drain();
  return { who, label, text: t, reportedBefore };
}

const PROBLEMS = [];
function check(r, beat) {
  const t = r.text || '';
  const who = r.who === 'aldric' ? 'Aldric' : 'Glide';
  const bad = [];
  // 1. nobody may name Level Two before Rusty has sent them back
  if (/level\s*two/i.test(t) && !F.p2_fk_scrollGiven) bad.push('names LEVEL TWO before the scroll reached Rusty');
  // 2. nobody may talk about a bow the boys do not own
  if (/bow of your own \u2014 good|that is a handsome bow|THAT is a handsome bow/i.test(t) && !F.p2_ownBow) bad.push('praises a bow they do not own');
  // 3. no sword talk before Rusty asks for the Seal
  if (/buy the sword|blade of your own|SWORDSMEN SEAL/i.test(t) && !F.p2_ot_sealAsked) bad.push('opens the SWORD arc early');
  // 4. the Lake must not be re-asked once reported
  if (/how did you fare at Fish King/i.test(t) && r.reportedBefore) bad.push('re-asks about the Lake after it was reported');
  // 5. he must not ask after Cap'n Red as a stranger once they have met him
  if (/see whether old Cap\u2019n Red still keeps/i.test(t) && F.p2_metCapn) bad.push('asks about Cap\u2019n Red as if unmet');
  // 6. never silent
  if (!t.trim()) bad.push('said NOTHING');
  if (bad.length) { PROBLEMS.push({ beat, who, bad, text: t.slice(0, 150) }); return ' <-- ' + bad.join('; '); }
  return '';
}

function run(name, beats) {
  console.log('\n================ ' + name + ' ================');
  baseline();
  for (const [label, apply] of beats) {
    if (apply) apply();
    for (const who of ['aldric', 'glide']) {
      const r = talk(who, label);
      const flag = check(r, name + ' / ' + label);
      console.log('  [' + label + '] ' + (who === 'aldric' ? 'ALDRIC' : 'GLIDE ') + ': ' + r.text.slice(0, 118) + flag);
    }
  }
}

const B = {
  arrive:      ['just arrived at the Lake', null],
  capn:        ['met Cap\u2019n Red',        () => { F.p2_metCapn = true; }],
  king:        ['stood before the King',   () => { F.p2_pikeAsked = true; }],
  prince:      ['found the Prince',        () => { F.p2_fk_metPrince = true; }],
  freed:       ['freed the Prince',        () => { F.p2_fk_princeFreed = true; }],
  support:     ['won the King\u2019s support', () => { F.p2_pikeSupport = true; F.p2_fk_hasScroll = true; F.p2_fishkingDone = true; }],
  trident:     ['gave the trident',        () => { F.p2_fk_tridentGiven = true; }],
  sushi:       ['opened Sue\u2019s',        () => { F.p2_sueDone = true; }],
  scroll:      ['scroll to Rusty',         () => { F.p2_fk_scrollGiven = true; }],
  bow:         ['bought a bow',            () => { F.p2_ownBow = true; F.p2_cdRestocked = true; }],
  lv2:         ['won Level Two',           () => { F.p2_ot_badgeLv = 2; }],
  seal:        ['Rusty asks for the Seal', () => { F.p2_ot_sealAsked = true; }]
};

run('RUN 1 - the intended order',      [B.arrive, B.capn, B.king, B.prince, B.freed, B.support, B.scroll, B.bow, B.lv2, B.seal]);
run('RUN 2 - King before Cap\u2019n Red', [B.arrive, B.king, B.prince, B.freed, B.capn, B.support, B.scroll, B.bow, B.lv2, B.seal]);
run('RUN 3 - everything at the Lake first', [B.arrive, B.capn, B.trident, B.sushi, B.king, B.prince, B.freed, B.support, B.scroll, B.bow, B.lv2, B.seal]);
run('RUN 4 - bow bought early',        [B.arrive, B.capn, B.bow, B.king, B.prince, B.freed, B.support, B.scroll, B.lv2, B.seal]);
run('RUN 5 - Prince before the King',  [B.arrive, B.prince, B.capn, B.freed, B.king, B.support, B.scroll, B.bow, B.lv2, B.seal]);

console.log('\n================ SUMMARY ================');
if (!PROBLEMS.length) console.log('No inconsistencies found across the five runs.');
else {
  console.log(PROBLEMS.length + ' problem(s):');
  for (const p of PROBLEMS) console.log('  * ' + p.beat + ' [' + p.who + '] ' + p.bad.join('; ') + '\n      "' + p.text + '"');
}
