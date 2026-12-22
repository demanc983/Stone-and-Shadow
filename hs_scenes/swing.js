module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; G.flags.p2_hl_dfTold=true; G.flags.p2_hl_met={downfeather:true};`); await T.frames(3);
  await T.run(`G.map=G.maps.hlroom_h5; G.mapName='hlroom_h5'; placeHeroes(G.map); lxSyncMode(); G.state='play'; Dialogue.active=false; G.hpWalk=null; G.hpDone=true; G.dfHugDone=true; G.dfHugArmed=false; Cam.follow(5.5*16,5.5*16,G.map,true);`);
  await T.frames(40); await T.run(`Dialogue.close(); G.state='play';`); await T.frames(2);
  const st=async()=>await T.ev(`(()=>{const S=G.swing; return S?{ph:S.ph,t:S.t,k:S.k,next:S.next,x:S.h.x|0,y:S.h.y|0,hits:S.hits}:{st:G.state,pages:(Dialogue.pages||[]).map(p=>p.spkr+': '+p.text)}})()`);
  // from the west post
  await T.run(`const o=G.map.objects.find(o=>o.id==='barsW'); hlSwingStart(leadHero(), o);`); await T.frames(2);
  console.log('tell', JSON.stringify(await st())); await T.shot('tell');
  for(let i=0;i<12;i++){ if((await T.ev(`G.state`))!=='dialog') break; await T.run(`Dialogue.advance();`); await T.frames(2); }
  console.log('after tell', JSON.stringify(await st()));
  for(let f=0;f<140;f++){ await T.frames(1); if(f===30||f===48||f===64||f===96) await T.shot('demo'+f); }
  console.log('end demo', JSON.stringify(await st()));
  while((await st()).ph==='demo') await T.frames(1);
  await T.frames(1); console.log('go', JSON.stringify(await st())); await T.shot('go0');
  // tap in time, each due +1
  let shot=0;
  for(let k=1;k<=7;k++){
    let s=await st(); while(s.ph==='move'){ await T.frames(1); s=await st(); }
    const due=await T.ev(`hlSwingDue(${k})`);
    while(s.ph==='go' && s.t<due+1){ await T.frames(1); s=await st(); }
    await T.run(`hlSwingTap();`); await T.frames(1); s=await st(); console.log('tap',k,JSON.stringify(s));
    if(k===2||k===4){ await T.frames(4); await T.shot('swing'+k); }
  }
  for(let f=0;f<16;f++){ await T.frames(1); }
  console.log('landed', JSON.stringify(await st()), JSON.stringify(await T.ev(`({n:G.flags.p2_hl_barsN, done:G.flags.p2_hl_barsDone, frozen:G.frozen})`))); await T.shot('landed');
  await T.run(`Dialogue.close(); G.state='play';`);
  // from the east post, and a miss on the third rung
  await T.run(`const o=G.map.objects.find(o=>o.id==='barsE'); hlSwingStart(leadHero(), o);`); await T.frames(2);
  console.log('east', JSON.stringify(await st()));
  while((await st()).ph==='demo') await T.frames(1);
  await T.frames(1); await T.shot('east_go');
  for(let k=1;k<=3;k++){ let s=await st(); while(s.ph==='move'){ await T.frames(1); s=await st(); } const due=await T.ev(`hlSwingDue(${k})`); while(s.ph==='go' && s.t<due){ await T.frames(1); s=await st(); } await T.run(`hlSwingTap();`); await T.frames(1); console.log('etap',k,JSON.stringify(await st())); }
  { let s=await st(); while(s.ph==='move'){ await T.frames(1); s=await st(); } await T.frames(1); await T.run(`hlSwingTap();`); await T.frames(1); console.log('early', JSON.stringify(await st())); await T.shot('miss'); }
  for(let f=0;f<22;f++) await T.frames(1);
  console.log('dropped', JSON.stringify(await st()), JSON.stringify(await T.ev(`({n:G.flags.p2_hl_barsN, frozen:G.frozen, st:G.state, pages:(Dialogue.pages||[]).map(p=>p.spkr+': '+p.text)})`))); await T.shot('dropped');
};
