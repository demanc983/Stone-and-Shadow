/* mutate5107.js — mutation test for v5107check.js. */
'use strict';
const fs = require('fs'), cp = require('child_process'), path = require('path');
const DIR = '/tmp/mut5107';
fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR, { recursive: true });
for (const f of ['loader.js', 'v5107check.js']) fs.copyFileSync(f, path.join(DIR, f));
const GAME = fs.readFileSync('game.js', 'utf8');

const M = [
  ['the Hoist House scene stops at the cog again', "    {spkr:'Strongknot',cls:'',text:'Nobody knows how. Finding that beam and getting a cog made are proving impossible.'},", "  "],   // re-aimed v5.14.0 #4
  ['…stops naming the deadlock', "    {spkr:'Strongknot',cls:'',text:'With this council, no leader means no decision. Which means no beam or cog.'},", "  "],   // re-aimed v5.14.0
  ['…the boys stop saying what they need', "    {spkr:'Axel',cls:'bram',text:'Lord Gargoyle took our parents, so we are here to ask your Council'},", "    {spkr:'Axel',cls:'bram',text:'Lord Gargoyle took our parents.'},"],   // re-aimed v5.12.4 #6
  ['…and it stops latching', "  F.p2_hl_knotMet=true; F.p2_hl_knotTold=true;", "  F.p2_hl_knotMet=true;"],
  ['…and she reintroduces herself', "  F.p2_hl_met=F.p2_hl_met||{}; F.p2_hl_met.strongknot=true;   // she has just named herself", "  F.p2_hl_met=F.p2_hl_met||{};"],
  ['her first scene is two different scenes again', "      return hlKnotFirstPages(); }", "      return [{spkr:'Strongknot',cls:'',text:'The big lift is broken. Mending it wants metal work.'}]; }"],
  ['Coppergrip introduces himself twice again', "  F.p2_hl_met=F.p2_hl_met||{}; F.p2_hl_met.coppergrip=true;", "  F.p2_hl_met=F.p2_hl_met||{};"],
  ['the hail goes back behind his name', "w1.push({spkr:'Warmroost',cls:'',pre:true,text:'Apes \\u2014 we have visitors!'}); }", "w1.push({spkr:'Warmroost',cls:'',text:'Apes \\u2014 we have visitors!'}); }"],
  ['hlIntro stops honouring it', "    pages = (pages[0]&&pages[0].pre) ? [pages[0], intro].concat(pages.slice(1))\n                                     : [intro].concat(pages); }", "    pages = [intro].concat(pages); }"],
  ['the clock stops running through dialogue', "    G.uiT=(G.uiT||0)+1;\n    if(G.mapName!=='hlroom_h5')", "    if(G.mapName!=='hlroom_h5')"],
  ['the apes go back on the stopped clock', "  const T=(o&&o.kit==='oldben') ? hlBenClock(hlNow()) : hlNow(), sd=(o&&o.seed)||0;", "  const T=(o&&o.kit==='oldben') ? hlBenClock(G.time||0) : (G.time||0), sd=(o&&o.seed)||0;"],   // re-aimed v5.12.4 #2
  ['the hen goes back on it too', "  const g=ctx, T=hlNow(), x0=sx+8;", "  const g=ctx, T=G.time||0, x0=sx+8;"],
  ['the hall wall goes back out of true', "  dado(10*TILE, TILE);                                                                // south wall", "  dado(10*TILE-2, TILE);                                                              // south wall"],
  ['the boys walk through Longsight again', "    for(const [bx,by] of [[13,12],[15,12],[14,11],[13,11],[15,11]]) m.obj('blocker',bx,by,{});", "  "],
  ['…or through half of her', "[[13,12],[15,12],[14,11],[13,11],[15,11]]", "[[13,12],[15,12]]"],
  ['the lamp-room exit is drawn over the ladder again', "d2.exit=true; d2.noDraw=true; }", "d2.exit=true; d2.hlPlain=true; d.hlPlain=true; }"],   // re-aimed v5.12.2: two door tiles on the wall row
  ['…and the well goes dark at the mouth', "  R(1*TILE-1,13*TILE-1,2*TILE+2,1.4,'#c2a668');", "  "],
  ['the lookout window shrinks back', "const wcx=C[0]+Math.cos(a)*wx, hw=LX_R*0.205*sq;", "const wcx=C[0]+Math.cos(a)*wx, hw=LX_R*0.125*sq;"],
  ['…goes dark again', "    grd.addColorStop(0,'#ffeec2'); grd.addColorStop(0.40,'#e8c274'); grd.addColorStop(1,'#8a5a24');", "    grd.addColorStop(0,'#3b4560'); grd.addColorStop(0.45,'#1b2030'); grd.addColorStop(1,'#0a0c08');"],
  ['…and loses its glazing', "    /* GLAZING, so nobody mistakes it for a way in: one mullion, one transom, and a pane of", "    /* nothing, so nobody mistakes it for a way in: one mullion, one transom, and a pane of"]
];

let bad = 0;
for (const [label, from, to] of M) {
  if (GAME.split(from).length - 1 < 1) { console.log('  SKIP (anchor not found):', label); bad++; continue; }
  fs.writeFileSync(path.join(DIR, 'game.js'), GAME.split(from).join(to));
  const r = cp.spawnSync('node', ['v5107check.js'], { cwd: DIR, encoding: 'utf8' });
  if (r.status === 0) { console.log('  SURVIVED (assertion is weak):', label); bad++; }
  else console.log('  killed -', label);
}
fs.writeFileSync(path.join(DIR, 'game.js'), GAME);
const clean = cp.spawnSync('node', ['v5107check.js'], { cwd: DIR, encoding: 'utf8' });
if (clean.status !== 0) { console.log('  BASELINE FAILS — harness broken'); bad++; }
console.log(bad ? '\nMUTATION TEST FAILED (' + bad + ')' : '\nALL ' + M.length + ' MUTANTS KILLED');
process.exit(bad ? 1 : 0);
