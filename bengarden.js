'use strict';
/* v5.12.2 (Christopher #6): OLD BEN'S GARDEN, WALKED. Honeypaw's recipe wants FRESH tree gum,
   which Old Ben keeps in his cold box and gives for a vegetable garden made west of his hut.
   This drives it the way a child does: ask him (hlSay), smash every tree on the red-marked
   square (the Stone's own path through doAttack would need the amulet timer - the trees are
   felled as that code fells them), dig the two long rows with the shovel from the pack (USE,
   then the dig ticks), buy Wren's seed, walk the beds with the seeds out, and go back for the
   gum. Every stage is checked against hlBenGardenStage, and every line said is drained
   through the caller's drain so the fourteen-word sweeps see it. */
module.exports=function(T, drain, opts){
  opts=opts||{};
  const F=()=>T.G.flags, TILE=16;
  const M=()=>T.G.maps.hlground;
  const fail=(m)=>{ throw new Error('bengarden: '+m); };
  const say=opts.say||((k)=>{ T.Dialogue.active=false; const p=T.hlSay(k)||[]; if(T.G.state==='dialog'||T.Dialogue.active) drain('ben garden: '+k); return p; });
  const onFloor=()=>{ T.setLXM(null); T.G.map=M(); T.G.mapName='hlground'; T.G.state='play'; T.G.frozen=false; T.Dialogue.active=false; };
  const inBen=()=>{ T.setLXM(null); T.G.map=T.G.maps.hlroom_ben; T.G.mapName='hlroom_ben'; T.G.state='play'; T.G.frozen=false; T.Dialogue.active=false; };
  const keep={m:T.G.map,n:T.G.mapName};
  if(!F().p2_hl_hpTold) fail('Honeypaw has not named the gum yet');
  /* the square as a player first finds it - the drivers run several playthroughs over one world,
     and the trees and beds are world state, not flags */
  if(!F().p2_hl_benGumAsked && opts.reset!==false){ for(const o of M().objects){ if(o.kind==='tree'&&T.hlBenGardenIn(o.tx,o.ty)){ o.gone=false; o.solid=o.v!=='bracken'; } if(o.ben){ o.kind='benbed'; o.interact='benDig'; o.state=0; o.vhidden=true; } } }
  /* 1. ask him */
  inBen(); let first=say('oldben');
  if(!F().p2_hl_benGumAsked){ if(!first.some(p=>/Very wise, that bird. When fed/.test(p.text))) fail('a first meeting without the parrot introduced'); first=say('oldben'); }   // the first time he introduces himself and his parrot; the gum is the second word
  if(!F().p2_hl_benGumAsked) fail('Old Ben did not set the garden');
  if(!first.some(p=>/I want a garden/.test(p.text))) fail('Old Ben did not say he wants a garden');
  if(T.hlBenGardenStage()!=='clear') fail('stage after the ask is '+T.hlBenGardenStage());
  /* 2. the square: every tree on it falls to the Stone */
  onFloor(); const L=T.leadHero()||T.G.finn;
  const B=T.BEN_GARDEN; let felled=0;
  for(const o of M().objects){ if(o.kind==='tree'&&!o.gone&&T.hlBenGardenIn(o.tx,o.ty)){ o.gone=true; o.solid=false; felled++; } }
  if(felled<4) fail('only '+felled+' trees on the square');   // v5.12.4a: a 4x3 square - eleven stand on it
  L.x=(B.x1+1)*TILE; L.y=18*TILE; T.hlGroundFrame(M()); if(T.G.state==='dialog') drain('the square cleared');
  if(T.hlBenGardenStage()!=='dig') fail('stage after the trees is '+T.hlBenGardenStage());
  if(!F().p2_hl_benCleared) fail('the clearing was not remarked on');
  /* 3. dig: the shovel from the pack, bed by bed */
  if(!F().hasShovel){ T.G.coins=Math.max(T.G.coins|0,5); T.wrenBuy('shovel'); drain('Wren, a shovel'); if(!F().hasShovel) fail('Wren sold no shovel'); }
  /* v5.12.4a (#12): the shovel comes out of the pack ONCE and stays in his hand, DIG after DIG, until the last bed */
  T.G.held={id:'shovel',action:'use',n:1};
  const nBeds=M().objects.filter(o=>o.kind==='benbed'&&!o.vhidden).length;   // v5.14.0 (#17): three rows now - the third is extra, dug all the same
  if(nBeds<8) fail('only '+nBeds+' beds to dig');
  for(let i=0;i<nBeds;i++){ const b=M().objects.find(o=>o.kind==='benbed'&&!o.vhidden); if(!b) fail('no bed to dig at '+i);
    L.x=b.tx*TILE; L.y=b.ty*TILE; L.dir='down'; T.Dialogue.active=false; if(!T.G.held) fail('the shovel went back in the pack with beds still to dig ('+i+')'); T.useHeld(L);
    if(!T.G.dig) fail('the shovel did not start a dig at '+b.tx+','+b.ty);
    let n=0; while(T.G.dig && n++<200) T.tickDig();
    if(b.kind!=='plot') fail('a dug bed is not a plot'); }
  if(T.G.held) fail('the shovel stayed in hand after the last bed');
  T.hlGroundFrame(M()); if(T.G.state==='dialog') drain('the rows dug');
  if(T.hlBenGardenStage()!=='sow') fail('stage after the digging is '+T.hlBenGardenStage());
  /* back to Ben with the rows dug and nothing sown: he wants seed, and keeps the gum */
  inBen(); { const mid=say('oldben'); if(!mid.some(p=>/Rows dug. Now seed/.test(p.text))) fail('Old Ben did not ask for seed with the rows dug'); if(F().p2_hl_gum) fail('Old Ben gave the gum before the sowing'); }
  onFloor();
  /* 4. seed from Wren, sown walking the beds */
  T.G.coins=Math.max(T.G.coins|0,6); T.wrenBuy('seeds'); drain('Wren, seed'); T.wrenBuy('seeds'); drain('Wren, more seed');
  if((F().p2_gwSeeds||0)<8) fail('not enough seed: '+F().p2_gwSeeds);   // two packets: twenty seeds for twelve beds
  onFloor(); T.useGwSeeds(); T.G.state='play';
  if(!(L.seeds>0)) fail('the seeds did not come out of the pack');
  for(const p of M().objects.filter(o=>o.ben&&o.kind==='plot'&&o.state==='empty')){ L.x=p.tx*TILE; L.y=p.ty*TILE; T.hlGroundFrame(M()); if(T.G.state==='dialog') drain('sowing'); }
  T.hlGroundFrame(M()); if(T.G.state==='dialog') drain('all sown');
  if(T.hlBenGardenStage()!=='sown') fail('stage after the sowing is '+T.hlBenGardenStage());
  for(const hh of T.heroes()) hh.seeds=0;
  /* 5. the gum */
  inBen(); const last=say('oldben');
  if(!F().p2_hl_gum) fail('Old Ben kept the gum');
  if(!last.some(p=>/The gum is yours/.test(p.text))) fail('Old Ben did not hand the gum over in words');
  if(T.hlBenGardenStage()!=='done') fail('stage at the end is '+T.hlBenGardenStage());
  if(T.itemCount('treegum')!==1) fail('no gum in the pack');
  T.G.map=keep.m; T.G.mapName=keep.n; T.G.state='play'; T.Dialogue.active=false;
  return {felled};
};
