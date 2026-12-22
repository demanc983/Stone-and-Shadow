module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`); await T.frames(5);
  await T.run(`G.map=G.maps.hlroom_h8; G.mapName='hlroom_h8'; placeHeroes(G.map); lxSyncMode(); G.state='play'; G.finn.x=11*16; G.finn.y=7*16; G.bram.x=9*16; G.bram.y=8*16;`);
  await T.frames(8); await T.shot('h8_broken');
  await T.run(`G.flags.p2_hl_hoistBeam=true; G.flags.p2_hl_hoistGear=true; G.flags.p2_hl_chStrength=true;`);
  await T.frames(4); await T.shot('h8_done');
};
