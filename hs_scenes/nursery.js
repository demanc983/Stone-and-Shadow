module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`); await T.frames(5);
  await T.run(`G.map=G.maps.hlroom_h5; G.mapName='hlroom_h5'; placeHeroes(G.map); lxSyncMode(); G.state='play'; const a=G.map.objects.find(o=>o.kit==='downfeather'); G.finn.x=a.tx*16; G.finn.y=(a.ty+2)*16; G.bram.x=(a.tx-1)*16; G.bram.y=(a.ty+2)*16; Cam.follow(a.tx*16, a.ty*16, G.map, true);`);
  await T.frames(20); await T.shot('nest');
};
