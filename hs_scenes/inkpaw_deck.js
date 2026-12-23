module.exports=async(page,T)=>{ await T.run(`devJumpRenownDone();`); await T.frames(40);
 const hush=`Dialogue.active&&Dialogue.close();G.state='play';G.frozen=false;`;
 await T.run(hush+`Object.assign(G.flags,{p2_hl_slip1:true,p2_hl_chStrength:true,p2_hl_ascentShown:true,p2_hl_moGone:true,p2_hl_inkMeet:'strength'});G.map=G.maps.highline;G.mapName='highline';lxSyncMode();var h8=LX_HUTS.find(h=>h.id==='h8'),d=LX_hutDoor(h8);LXM.pair.lead.x=d.x-8;LXM.pair.lead.y=d.y+6;LXM.pair.follow.x=d.x+12;LXM.pair.follow.y=d.y+4;LX_Cam.x=d.x;LX_Cam.y=d.y;`);
 await T.frames(20); await T.shot('a'); for(let i=0;i<300;i++){ if(await T.ev(`Dialogue.active`)) break; await T.frames(1);} await T.shot('b');
 await T.run(hush+`G.flags.p2_hl_inkMeet=null;G._hlInkMeet=null;G._deckCrowd=null;`); 
 // a walker meeting boy on bridge
 await T.run(`globalThis.q=1;LX_Lag.fill(0);LX_Lean.fill(0);var w;for(var t0=G.time;t0<G.time+9000;t0+=20){w=LX_villageWalkers(t0+90)[4];var w0=LX_villageWalkers(t0)[4];if(!w.hidden&&!w0.hidden&&Math.hypot(w.x-w0.x,w.y-w0.y)>40)break;}G.time=t0;LXM.pair.lead.x=w.x-16;LXM.pair.lead.y=w.y-16;LXM.pair.follow.x=w.x-16;LXM.pair.follow.y=w.y-16;LX_Cam.x=w.x;LX_Cam.y=w.y;`);
 for(let i=0;i<4;i++){ await T.frames(35); await T.shot('w'+i); } };
