/* scenario A: the lookout lamp-room (exit door) and Oakhide's nudge ring at the Council doors */
module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`);
  await T.frames(5);
  // lookout room
  await T.run(`G.map=G.maps.hlroom_h1; G.mapName='hlroom_h1'; placeHeroes(G.map); lxSyncMode(); G.state='play';`);
  await T.frames(8);
  await T.shot('lookout');
  // council doors with Oakhide's nudge ring
  await T.run(`G.map=G.maps.highline; G.mapName='highline'; placeHeroes(G.map); lxSyncMode();
    G.flags.hasHighMap=true; G.flags.p2_hl_arrived=false; G.flags.p2_hl_oakGreet=false;
    const d=LX_councilDoor(); const M=LXM; if(M&&M.pair){ M.pair.lead.x=d.x-8; M.pair.lead.y=d.y+4; M.pair.follow.x=d.x+10; M.pair.follow.y=d.y+30; }
    LX_Cam.x=d.x; LX_Cam.y=d.y+20; LX_Cam.z=2.2;`);
  await T.frames(3);
  await T.run(`hlOakhideGreet();`);
  await T.frames(6);
  await T.run(`const d=LX_councilDoor(); LX_Cam.x=d.x-20; LX_Cam.y=d.y+20; LX_Cam.z=2.6;`);
  await T.frames(3);
  await T.shot('oakring');
  const st=await T.ev(`({state:G.state, nudge:G._hlNudge, pg:(Dialogue.pages||[]).map(p=>p.spkr+': '+p.text), i:Dialogue.i})`);
  console.log(JSON.stringify(st,null,1));
};
