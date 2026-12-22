module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`); await T.frames(5);
  await T.run(`G.map=G.maps.hlroom_h1; G.mapName='hlroom_h1'; placeHeroes(G.map); lxSyncMode(); G.state='play'; Cam.follow(10*16, 7.5*16, G.map, true);`); await T.frames(4); await T.shot('lk');
};
