module.exports=async(page,T)=>{
  const setF=`Object.assign(G.flags,{p2_hl_registered:true,p2_hl_arrived:true,p2_hl_metLongsight:true,hasHighMap:true,p2_tpFlurryDone:true,p2_hl_keyTold:true,p2_hl_keyRecord:true,p2_hl_keyGreyAsked:true,p2_hl_keyMuddyAsked:true,p2_hl_keyTrust:true,p2_hl_greyLS:true,p2_hl_muddyLS:true,p2_hl_lsFollow:true, p2_arrived:true, p2_hl_lawRumour:true, p2_hl_lawRead:true, p2_hl_inkAsked:true, p2_hl_oakGreet:true});`;
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`+setF); await T.wait(1500);
  await T.run(`Dialogue.close(); G.state='play'; G.map=G.maps.highline; G.mapName='highline'; placeHeroes(G.map); lxSyncMode(); const h1=LX_HUTS.find(h=>h.id==='h1'), d=LX_hutDoor(h1), L=LXM.pair.lead, Fo=LXM.pair.follow; L.x=d.x-8; L.y=d.y-4; Fo.x=d.x+4; Fo.y=d.y-14; G._lsFol=null;`); await T.frames(4);
  const route=JSON.parse(await T.ev(`JSON.stringify(hlRouteTo(LXM.pair.lead.x+8, LXM.pair.lead.y+16,'council'))`));
  console.log('route L', route.L, JSON.stringify(route.pts));
  const pts=route.pts;
  let log=[];
  for(let k=1;k<pts.length;k++){ for(let s=0;s<200;s++){ const r=await T.ev(`(()=>{const L=LXM.pair.lead, tx=${pts[k][0]}-8, ty=${pts[k][1]}-16; const dx=tx-L.x, dy=ty-L.y, d=Math.hypot(dx,dy); if(d>3){ LX_moveHero(L, dx/d, dy/d); return d;} return 0;})()`); await T.frames(1);
      if(s%10===0){ log.push(await T.ev(`JSON.stringify({k:${k},L:Math.round(hlRouteLeft(LXM.pair.lead.x+8, LXM.pair.lead.y+16,"council")),best:G._lsFol&&Math.round(G._lsFol.best),st:G.state,l:[LXM.pair.lead.x|0,LXM.pair.lead.y|0],f:[LXM.pair.follow.x|0,LXM.pair.follow.y|0],ls:G._lsFol&&[G._lsFol.x|0,G._lsFol.y|0]})`)); }
      if(!r) break; if(await T.ev('Dialogue.active')){ log.push('DLG '+await T.ev('(Dialogue.pages[0]||{}).text')); k=99; break; } } }
  console.log(log.join('\n'));
  await T.run(`LX_Cam.x=LXM.pair.lead.x; LX_Cam.y=LXM.pair.lead.y; LX_Cam.z=1.6;`); await T.frames(3); await T.shot('e2_end');
};
