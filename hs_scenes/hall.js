module.exports=async(page,T)=>{
  // the silver ride, partway up
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; const F=G.flags; F.p2_hl_registered=true; F.p2_hl_chWisdom=true;
    G.map=G.maps.hlhollow; G.mapName='hlhollow'; G.state='play'; hwToVillage();`);
  await T.frames(60); await T.shot('ride_pan');
  await T.run(`G.hlAscent.ph='rise'; G.hlAscent.t=120;`); await T.frames(40); await T.shot('ride_up');
  await T.run(`G.hlAscent=null; G.state='play'; Dialogue.close();`);
  // the healed tree on the boards
  await T.run(`placeHeroes(G.maps.highline); lxSyncMode(); const h8=LX_HUTS.find(h=>h.id==='h8'), d=LX_hutDoor(h8); G.finn.x=d.x+8; G.finn.y=d.y+14; G.bram.x=d.x-18; G.bram.y=d.y+10;`); await T.frames(30); await T.shot('boards_healed');
  // the Great Hall
  await T.run(`const F=G.flags; F.p2_hl_chRenown=F.p2_hl_chStrength=true; F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_arrived=true;
    G.map=G.maps.hlroom_council; G.mapName='hlroom_council'; placeHeroes(G.map); lxSyncMode(); G.state='play'; Dialogue.active=false; hlNameScene();`);
  await T.frames(20); await T.shot('hall_naming');
  await T.run(`Dialogue.close(); G.state='play'; G.flags.p2_hl_nominated=true; G.flags.p2_hl_seated=true; hlFirstOrderScene();`); await T.frames(20);
  await T.run(`for(let i=0;i<9;i++) Dialogue.advance&&Dialogue.advance();`); await T.frames(10); await T.shot('hall_charge');
};
