module.exports=async(page,T)=>{
  await T.run(`devJumpRenownDone(); Dialogue.active=false; G.map=G.maps.hlroom_h5; G.mapName='hlroom_h5'; lxSyncMode(); G.state='play'; G.flags.p2_hl_greet_downfeather=true; G.finn.x=5*16; G.finn.y=9*16; G.bram.x=6*16; G.bram.y=9*16; const c=camTarget(); Cam.follow(c.x,c.y,G.map,true);`);
  for(let i=0;i<8;i++){ await T.frames(i===0?2:22); await T.shot('b'+i); }
};
