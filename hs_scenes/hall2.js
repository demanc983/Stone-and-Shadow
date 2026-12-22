module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; const F=G.flags; F.p2_hl_registered=true; F.p2_hl_chWisdom=true; F.p2_hl_chRenown=F.p2_hl_chStrength=true; F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_arrived=true;
    G.map=G.maps.hlroom_council; G.mapName='hlroom_council'; lxSyncMode(); G.state='play'; G.bram.x=10*16; G.bram.y=13*16; G.finn.x=11*16; G.finn.y=13*16; Cam.follow(11*16, 9*16, G.map, true); Dialogue.active=false; hlNameScene();`);
  await T.frames(30); for(let i=0;i<12;i++) await T.run(`Dialogue.advance();`); await T.frames(30); await T.shot('naming');
  await T.run(`Dialogue.close(); G.state='play'; G.flags.p2_hl_nominated=true; G.flags.p2_hl_seated=true; hlFirstOrderScene();`); await T.frames(10);
  for(let i=0;i<18;i++) await T.run(`Dialogue.advance();`); await T.frames(30); await T.shot('charge');
};
