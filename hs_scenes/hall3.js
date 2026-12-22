module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; const F=G.flags; F.p2_hl_registered=true; F.p2_hl_chWisdom=true; F.p2_hl_chRenown=F.p2_hl_chStrength=true; F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_arrived=true;
    G.map=G.maps.hlroom_council; G.mapName='hlroom_council'; lxSyncMode(); G.state='play'; G.bram.x=10*16; G.bram.y=13*16; G.finn.x=11*16; G.finn.y=13*16; Cam.follow(11*16, 9*16, G.map, true); Dialogue.active=false; hlNameScene();`);
  await T.frames(20); await T.shot('gathered');
  const drain=async()=>{ for(let i=0;i<10;i++){ await T.run(`if(Dialogue.active) Dialogue.advance();`); } };
  await drain(); await T.frames(90); await T.shot('chant');
  for(let k=0;k<60;k++){ await drain(); await T.frames(20); if(await T.ev(`!!(G._hallChant && G._hallChant.ph==='walk')`)) break; }
  await T.frames(150); await T.shot('walk');
  for(let k=0;k<60;k++){ await T.frames(20); if(await T.ev(`!!(G._hallChant && G._hallChant.ph==='cheer')`)) break; }
  await T.frames(40); await T.shot('seated');
  for(let k=0;k<40;k++){ await T.frames(15); await drain(); if(await T.ev(`!!G.hlFinale`)) break; }
  const go=async(t,name)=>{ await T.run(`if(Dialogue.active) Dialogue.close(); G.state='play'; G.hlFinale.T=${t};`); await T.frames(1); await T.shot(name); };
  await go(60,'f1a'); await go(200,'f1b'); await go(300+120,'f2a'); await go(300+260,'f2b'); await go(640+80,'f3a'); await go(640+260,'f3b');
  await T.run(`if(Dialogue.active) Dialogue.close(); G.state='play'; G.hlFinale.T=1079;`); await T.frames(5);
  await T.shot('after');
  console.log('STATE', await T.ev(`JSON.stringify({fin:!!G.hlFinale, part:G.flags.p2_hl_partEnd, med:G.flags.p2_hl_medals, seed:G.flags.p2_hl_seedGiven, obj:el.objText&&el.objText.textContent, dlg:Dialogue.active})`));
};
