module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`); await T.frames(5);
  // the boys on the boards at the Sky Kitchen's deck (h6, far from the lift); Renown just won
  await T.run(`G.map=G.maps.highline; G.mapName='highline'; placeHeroes(G.map); lxSyncMode(); G.state='play';`); await T.frames(3);
  await T.run(`G.flags.p2_tpFlurryDone=true; G.flags.hasHighMap=true; G.flags.p2_hl_arrived=true; G.flags.p2_hl_clerkMet=true; G.flags.p2_hl_oakGreet=true; G.flags.p2_hl_lawRead=true; G.flags.p2_hl_registered=true; G.flags.p2_hl_chRenown=true; G.flags.p2_hl_rung=true; const h6=LX_HUTS.find(h=>h.id==='h6'), d=LX_hutDoor(h6); const L=LXM.pair.lead, Fo=LXM.pair.follow; L.x=d.x-8; L.y=d.y+6; Fo.x=d.x-26; Fo.y=d.y+10; LX_Cam.x=L.x; LX_Cam.y=L.y;`);
  await T.frames(3);
  let f=0; while(f<900){ await T.frames(1); f++; const st=await T.ev(`({st:G.state, w:G._hlSlipWalk?G._hlSlipWalk.ph:null, i:G._hlSlipWalk?G._hlSlipWalk.i:0, x:G._hlSlipWalk?G._hlSlipWalk.x|0:0, y:G._hlSlipWalk?G._hlSlipWalk.y|0:0})`);
    if(f===40||f===80||f===140) await T.shot('in'+f);
    if(st.st==="dialog"){ console.log("talk at frame", f, JSON.stringify(st), await T.ev(`(Dialogue.pages||[]).map(p=>p.spkr+": "+p.text).join(" | ")`)); break; } }
  await T.frames(2); await T.shot('talk1'); await T.frames(30); await T.shot('talk2');
  console.log('route', JSON.stringify(await T.ev(`G._hlSlipWalk?G._hlSlipWalk.route.map(p=>p.map(v=>v|0)):null`)));
  // through her lines
  for(let k=0;k<24;k++){ await T.run(`Dialogue.advance();`); await T.frames(2); const s=await T.ev(`({st:G.state, ph:G._hlSlipWalk&&G._hlSlipWalk.ph})`); if(s.st!=='dialog') break; }
  console.log('after lines', JSON.stringify(await T.ev(`({st:G.state, ph:G._hlSlipWalk&&G._hlSlipWalk.ph, frozen:G.frozen, pages:(Dialogue.pages||[]).map(p=>p.text)})`)));
  let g=0; while(g<900){ await T.frames(1); g++; const s=await T.ev(`({st:G.state, w:!!G._hlSlipWalk, x:G._hlSlipWalk?G._hlSlipWalk.x|0:0, y:G._hlSlipWalk?G._hlSlipWalk.y|0:0})`);
    if(g===20||g===60||g===120) await T.shot('out'+g);
    if(!s.w){ console.log('gone at', g, JSON.stringify(await T.ev(`({st:G.state, frozen:G.frozen, pages:(Dialogue.pages||[]).map(p=>p.text)})`))); break; } }
  await T.shot('after');
};
