module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; const F=G.flags; F.p2_hl_registered=true;
    G.map=G.maps.highline; G.mapName='highline'; placeHeroes(G.maps.highline); lxSyncMode(); G.state='play';
    const h8=LX_HUTS.find(h=>h.id==='h8'), d=LX_hutDoor(h8); G.finn.x=d.x+8; G.finn.y=d.y+14; G.bram.x=d.x-18; G.bram.y=d.y+10;`);
  await T.frames(40); await T.shot('hungry');
  await T.run(`G.flags.p2_hl_chWisdom=true;`); await T.frames(40); await T.shot('healed');
  await T.run(`const h8=LX_HUTS.find(h=>h.id==='h8'); G.hlAscent={mode:'wake', ph:'hold', t:0, h8, deckY:h8.y+h8.r*0.35, topY:h8.y-h8.r*3.2, by:h8.y+h8.r*0.35};`); await T.frames(40); await T.shot('wake');
};
