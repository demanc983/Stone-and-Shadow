module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`); await T.frames(5);
  await T.run(`G.map=G.maps.hlroom_ben; G.mapName='hlroom_ben'; placeHeroes(G.map); lxSyncMode(); G.state='play'; G.finn.x=7*16; G.finn.y=8*16; G.bram.x=8*16; G.bram.y=9*16; Cam.follow(6.5*16, 5.5*16, G.map, true);`);
  await T.frames(8); await T.shot('ben');
  await T.run(`G.map=G.maps.hlroom_h2; G.mapName='hlroom_h2'; placeHeroes(G.map); G.state='play'; Cam.follow(9*16, 6*16, G.map, true);`);
  await T.frames(4); await T.shot('spit');
  await T.run(`G.maps.hlroom_h2._clinkIn=1;`); await T.frames(14); await T.shot('spit_clink');
  await T.run(`G.map=G.maps.hlroom_h1; G.mapName='hlroom_h1'; placeHeroes(G.map); G.state='play';`);
  await T.frames(4); await T.shot('lookout');
};
