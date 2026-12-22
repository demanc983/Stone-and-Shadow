module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`); await T.frames(5);
  // the floor landing
  await T.run(`Cam.follow(HL_ZIP.gnd.x, HL_ZIP.gnd.y+40, G.map, true); G.finn.x=40*16; G.finn.y=15*16; G.bram.x=41*16; G.bram.y=16*16;`);
  await T.frames(4); await T.shot('gnd_landing');
  // the deck frame
  await T.run(`G.map=G.maps.highline; G.mapName='highline'; placeHeroes(G.map); lxSyncMode(); G.flags.hasHighMap=true; G.coins=5;
    const h=LX_HUTS.find(h=>h.id==='h1'); const M=LXM; if(M&&M.pair){ M.pair.lead.x=h.x+30; M.pair.lead.y=h.y+10; M.pair.follow.x=h.x+10; M.pair.follow.y=h.y+20; }`);
  await T.frames(4);
  await T.run(`const h=LX_HUTS.find(h=>h.id==='h1'); LX_Cam.x=h.x+70; LX_Cam.y=h.y-10; LX_Cam.z=2.0;`);
  await T.frames(2); await T.shot('top_frame');
  // walk to the post and press
  await T.run(`const M=LXM; M.pair.lead.x=HL_ZIP.top.x-30; M.pair.lead.y=HL_ZIP.top.y-10;`);
  await T.frames(3);
  const lbl=await T.ev(`lxActLabel()`); console.log('label at post:', lbl);
  await T.run(`lxAct();`); await T.frames(3);
  console.log('pages:', JSON.stringify(await T.ev(`(Dialogue.pages||[]).map(p=>p.spkr+': '+p.text)`)));
  await T.run(`Dialogue.advance(); Dialogue.advance(); Dialogue.pick(0);`);
  await T.frames(2);
  console.log('state', await T.ev(`G.state`), 'coins', await T.ev(`G.coins`), 'zip', JSON.stringify(await T.ev(`G.hlZip&&G.hlZip.ph`)));
  for(let i=0;i<10;i++){ await T.frames(22); const st=await T.ev(`({ph:G.hlZip&&G.hlZip.ph, map:G.mapName, r:G.hlZip&&G.hlZip.r, st:G.state})`); console.log(i, JSON.stringify(st)); await T.shot('ride'+String(i).padStart(2,'0')); if(st.st==='play') break; }
  for(let i=10;i<22;i++){ await T.frames(22); const st=await T.ev(`({ph:G.hlZip&&G.hlZip.ph, map:G.mapName, r:G.hlZip&&G.hlZip.r, st:G.state})`); console.log(i, JSON.stringify(st)); await T.shot('ride'+String(i).padStart(2,'0')); if(st.st==='play') break; }
  console.log('final', JSON.stringify(await T.ev(`({st:G.state,map:G.mapName,f:[G.finn.x,G.finn.y],b:[G.bram.x,G.bram.y], pages:(Dialogue.pages||[]).map(p=>p.text)})`)));
};
