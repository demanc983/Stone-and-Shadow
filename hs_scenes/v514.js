module.exports=async(page,T)=>{
  await T.run(`devJumpRenownDone(); Dialogue.close&&Dialogue.close();`); await T.frames(20);
  const go=async(js)=>{ await T.run(`Dialogue.active=false; G.state='play'; `+js+`; const c=camTarget(); Cam.follow(c.x,c.y,G.map,true); Dialogue.active=false; G.state='play';`); await T.frames(30); await T.run(`if(Dialogue.active) Dialogue.close(); G.state='play';`); await T.frames(4); };
  // the lift at ground level - both torches
  await go(`G.map=G.maps.hlground; G.mapName='hlground'; lxSyncMode(); const S=HLG.shaft; G.finn.x=S.x; G.finn.y=S.y+70; G.bram.x=S.x+20; G.bram.y=S.y+70;`); await T.shot('lift');
  // Old Ben's garden, three rows, and the fountain
  await go(`G.map=G.maps.hlground; G.mapName='hlground'; lxSyncMode(); G.finn.x=34*16; G.finn.y=19*16; G.bram.x=35*16; G.bram.y=20*16;`); await T.shot('garden');
  // the ape costume
  await go(`G.map=G.maps.hlground; G.mapName='hlground'; lxSyncMode(); G.finn.x=34*16; G.finn.y=19*16; G.finn.outfit='ape'; G.bram.x=36*16; G.bram.y=19*16;`); await T.shot('ape');
  await T.run(`G.finn.outfit=null;`);
  // the Rookery: the bird away
  await go(`G.map=G.maps.hlroom_h7; G.mapName='hlroom_h7'; lxSyncMode(); const dk=G.map.objects.find(o=>o.kit==='darkfeather'); G.finn.x=dk.tx*16; G.finn.y=(dk.ty+2)*16; G.bram.x=(dk.tx+1)*16; G.bram.y=(dk.ty+2)*16; G._dkBird={t:40,x0:dk.tx*16+12,y0:dk.ty*16-6};`); await T.shot('bird');
  // the boards: the patrol
  await T.run(`Dialogue.active=false; G.map=G.maps.highline; G.mapName='highline'; lxSyncMode(); G.state='play';`); await T.frames(400); await T.run(`if(Dialogue.active) Dialogue.close(); G.state='play';`); await T.frames(5); await T.shot('boards');
  console.log('patrol', await T.ev(`JSON.stringify(hlPatrolSoldiers(LX_G.time||0).map(s=>[Math.round(s.x),Math.round(s.y)]))`), 'posts', await T.ev(`JSON.stringify(hlgPosts())`));
};
