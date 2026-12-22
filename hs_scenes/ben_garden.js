module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; const F=G.flags; F.p2_hl_registered=true; F.p2_hl_hpMet=true; F.p2_hl_hpTold=true; F.p2_hl_benMet=true; F.hasShovel=true; G.coins=20;`); await T.frames(3);
  // in Ben's hut: ask about the gum
  await T.run(`G.map=G.maps.hlroom_ben; G.mapName='hlroom_ben'; placeHeroes(G.map); lxSyncMode(); G.state='play'; G.finn.x=6*16; G.finn.y=6*16; G.bram.x=7*16; G.bram.y=6*16; Cam.follow(6.5*16,5.5*16,G.map,true);`); await T.frames(4); await T.shot('hut');
  console.log('ben', JSON.stringify(await T.ev(`hlSay('oldben').map(p=>p.spkr+': '+p.text)`)));
  console.log('stage', await T.ev(`hlBenGardenStage()`), 'banner', await T.ev(`(setObjective(), el.objText.textContent)`));
  // feed the parrot
  await T.run(`G.sweets=2; const P=G.map.objects.find(o=>o.kind==='hlparrot'); G.finn.x=P.tx*16; G.finn.y=(P.ty+1)*16; G.held={id:'sweet',action:'give',n:2}; Dialogue.active=false; useHeld(G.finn);`); await T.frames(2);
  console.log('fed', JSON.stringify(await T.ev(`({sweets:G.sweets, pages:(Dialogue.pages||[]).map(p=>p.spkr+': '+p.text)})`))); await T.shot('fed');
  await T.run(`Dialogue.close(); G.state='play';`);
  // outside: the red marks
  await T.run(`G.map=G.maps.hlground; G.mapName='hlground'; placeHeroes(G.map); lxSyncMode(); G.state='play'; G.finn.x=33*16; G.finn.y=18*16; G.bram.x=34*16; G.bram.y=18*16; Cam.follow(30*16, 16*16, G.map, true);`); await T.frames(4); await T.shot('marks');
  console.log('trees in square', await T.ev(`hlBenGardenTrees()`));
  // smash every tree on the square (Axel with the Stone)
  await T.run(`G.bram.powT=9999; for(const o of G.map.objects) if(o.kind==='tree'&&!o.gone&&hlBenGardenIn(o.tx,o.ty)){ o.gone=true; o.solid=false; }`); await T.frames(3);
  console.log('after smash stage', await T.ev(`hlBenGardenStage()`), JSON.stringify(await T.ev(`(Dialogue.pages||[]).map(p=>p.text)`)));
  await T.run(`Dialogue.close(); G.state='play';`); await T.frames(2); await T.shot('cleared');
  // dig the beds with the shovel
  for(let i=0;i<18;i++){ await T.run(`{ const b=G.map.objects.find(o=>o.kind==='benbed'); if(b){ G.finn.x=b.tx*16; G.finn.y=b.ty*16; G.held={id:'shovel',action:'use',n:1}; Dialogue.active=false; useHeld(G.finn); let n=0; while(G.dig&&n++<100) tickDig(); } }`); }
  await T.frames(3); console.log('after dig stage', await T.ev(`hlBenGardenStage()`), JSON.stringify(await T.ev(`(Dialogue.pages||[]).map(p=>p.text)`)), 'plots', await T.ev(`G.map.objects.filter(o=>o.ben&&o.kind==='plot').length`));
  await T.run(`Dialogue.close(); G.state='play';`); await T.frames(2); await T.shot('dug');
  // seed: Wren's packet, walked over
  await T.run(`G.flags.p2_gwSeeds=20; useGwSeeds(); G.state='play';`);
  for(let i=0;i<18;i++){ await T.run(`{ const p=G.map.objects.find(o=>o.ben&&o.kind==='plot'&&o.state==='empty'); if(p){ G.finn.x=p.tx*16; G.finn.y=p.ty*16; } }`); await T.frames(2); }
  await T.frames(3); console.log('after sow stage', await T.ev(`hlBenGardenStage()`), JSON.stringify(await T.ev(`(Dialogue.pages||[]).map(p=>p.text)`)), 'seeds left', await T.ev(`G.flags.p2_gwSeeds`));
  await T.run(`Dialogue.close(); G.state='play';`); await T.frames(2); await T.shot('sown');
  // back to Ben
  await T.run(`G.map=G.maps.hlroom_ben; G.mapName='hlroom_ben'; G.state='play';`);
  console.log('ben gives', JSON.stringify(await T.ev(`hlSay('oldben').map(p=>p.spkr+': '+p.text)`)), 'gum', await T.ev(`G.flags.p2_hl_gum`), 'pack', JSON.stringify(await T.ev(`packCatalog().filter(x=>x.id==='treegum').map(x=>x.name)`)));
  console.log('honeypaw now', JSON.stringify(await T.ev(`(G.flags.p2_hl_egg=true, hlSay('honeypaw').map(p=>p.text))`)));
  // save/reload keeps the plots
  console.log('reload', JSON.stringify(await T.ev(`(()=>{ const sv=gatherSave(); applySave(sv); return {stage:hlBenGardenStage(), plots:G.maps.hlground.objects.filter(o=>o.ben&&o.kind==='plot').length, sown:G.maps.hlground.objects.filter(o=>o.ben&&o.state==='seeded').length}; })()`)));
};
