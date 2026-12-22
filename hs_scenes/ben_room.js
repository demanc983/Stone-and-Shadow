module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`); await T.frames(5);
  await T.run(`G.map=G.maps.hlroom_ben; G.mapName='hlroom_ben'; placeHeroes(G.map); lxSyncMode(); G.state='play'; G.finn.x=7*16; G.finn.y=6*16; G.bram.x=6*16; G.bram.y=6*16; Cam.follow(6.5*16, 5.5*16, G.map, true);`);
  await T.frames(30); await T.shot('ben');
};
