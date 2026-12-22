module.exports=async(page,T)=>{
  await T.run(`devJumpRenownDone(); Dialogue.close&&Dialogue.close();`); await T.frames(10);
  await T.run(`Dialogue.active=false; G.map=G.maps.hlground; G.mapName='hlground'; lxSyncMode(); G.state='play'; const S=HLG.shaft; G.finn.x=S.x; G.finn.y=S.y+60; G.bram.x=S.x+16; G.bram.y=S.y+60; const c=camTarget(); Cam.follow(c.x,c.y,G.map,true);`);
  await T.frames(30); await T.shot('lift');
  console.log('S', await T.ev(`JSON.stringify({shaft:HLG.shaft, torches:G.map.objects.filter(o=>/torch/.test(o.kind)).map(o=>[o.kind,o.tx,o.ty])})`));
};
