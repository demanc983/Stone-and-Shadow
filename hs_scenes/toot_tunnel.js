module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`); await T.wait(1500);
  await T.run(`Dialogue.close(); G.map=G.maps.tootbooks; G.mapName='tootbooks'; lxSyncMode(); G.state='play'; Dialogue.active=false; G.finn.x=9*16; G.finn.y=11*16; G.bram.x=10*16; G.bram.y=11*16; Cam.follow(10*16, 11*16, G.map, true);`);
  await T.frames(20); await T.run(`Dialogue.close(); G.state='play';`); await T.frames(2); await T.shot('toot_door');
};
