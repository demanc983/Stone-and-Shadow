module.exports=async(page,T)=>{
  const setF=`Object.assign(G.flags,{p2_hl_registered:true,p2_hl_arrived:true,p2_hl_metLongsight:true,hasHighMap:true,p2_tpFlurryDone:true,p2_hl_keyTold:true,p2_hl_keyRecord:true,p2_hl_keyGreyAsked:true,p2_hl_keyMuddyAsked:true,p2_hl_keyTrust:true,p2_hl_greyLS:true,p2_hl_muddyLS:true,p2_hl_lsFollow:true, p2_arrived:true, p2_hl_lawRumour:true, p2_hl_lawRead:true, p2_hl_registered:true, p2_hl_inkAsked:true, p2_hl_oakGreet:true});`;
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`+setF); await T.wait(1500);
  // the lamp-room: she follows the boys toward the door
  await T.run(`Dialogue.close(); G.state='play'; G.map=G.maps.hlroom_h1; G.mapName='hlroom_h1'; lxSyncMode(); G.finn.x=11*16; G.finn.y=13*16; G.bram.x=12*16; G.bram.y=13*16; G.finn.dir='left'; G.bram.dir='left'; G.active='finn'; Cam.follow(10*16,12*16,G.map,true);`);
  for(let i=0;i<30;i++){ await T.run(`G.finn.x=Math.max(3*16,G.finn.x-1.2); G.bram.x=Math.max(4*16,G.bram.x-1.2); G.finn.moving=true;`); await T.frames(2); }
  await T.shot('e_room');
  // the boards: out of the Lookout door, walking toward the council
  await T.run(`G.map=G.maps.highline; G.mapName='highline'; placeHeroes(G.map); lxSyncMode(); const h1=LX_HUTS.find(h=>h.id==='h1'), d=LX_hutDoor(h1), L=LXM.pair.lead, Fo=LXM.pair.follow; L.x=d.x-8; L.y=d.y-4; Fo.x=d.x+4; Fo.y=d.y-14; G._lsFol=null;`); await T.frames(4);
  const route=await T.ev(`JSON.stringify(hlRouteTo(LXM.pair.lead.x+8, LXM.pair.lead.y+16,'council').pts)`); console.log('route', route);
  const pts=JSON.parse(route);
  // walk the lead along the route for a while
  for(let k=1;k<Math.min(pts.length,3);k++){ for(let s=0;s<60;s++){ await T.run(`const L=LXM.pair.lead, tx=${pts[k][0]}-8, ty=${pts[k][1]}-16; const dx=tx-L.x, dy=ty-L.y, d=Math.hypot(dx,dy); if(d>2){ LX_moveHero(L, dx/d, dy/d); }`); await T.frames(1); } }
  console.log('moving', await T.ev(`JSON.stringify({st:G.state,dlg:Dialogue.active&&(Dialogue.pages[0]||{}).text,scr:lxScriptedNow(),tr:LX_TRAIL.length,ls:[G._lsFol.x|0,G._lsFol.y|0],f:[LXM.pair.follow.x|0,LXM.pair.follow.y|0],l:[LXM.pair.lead.x|0,LXM.pair.lead.y|0],sp:LX_SP()})`)); await T.frames(60); console.log('settled', await T.ev(`JSON.stringify({ls:[G._lsFol.x|0,G._lsFol.y|0],f:[LXM.pair.follow.x|0,LXM.pair.follow.y|0],l:[LXM.pair.lead.x|0,LXM.pair.lead.y|0]})`));
  await T.run(`LX_Cam.x=(LXM.pair.lead.x+G._lsFol.x)/2; LX_Cam.y=(LXM.pair.lead.y+G._lsFol.y)/2; LX_Cam.z=1.8;`); await T.frames(3); await T.shot('e_boards');
  console.log('fol', await T.ev(`JSON.stringify({ls:G._lsFol&&[Math.round(G._lsFol.x),Math.round(G._lsFol.y)], lead:[Math.round(LXM.pair.lead.x),Math.round(LXM.pair.lead.y)], best:G._lsFol&&Math.round(G._lsFol.best)})`));
  // stray: walk back the way they came
  for(let s=0;s<120 && !(await T.ev('Dialogue.active'));s++){ await T.run(`const L=LXM.pair.lead, tx=${pts[0][0]}-8, ty=${pts[0][1]}-16; const dx=tx-L.x, dy=ty-L.y, d=Math.hypot(dx,dy); if(d>2) LX_moveHero(L, dx/d, dy/d);`); await T.frames(1); }
  await T.run(`LX_Cam.x=LXM.pair.lead.x; LX_Cam.y=LXM.pair.lead.y;`); await T.frames(2); await T.shot('e_stray');
  console.log('stray', await T.ev(`JSON.stringify({dlg:Dialogue.active, pg:(Dialogue.pages||[]).map(p=>p.spkr+': '+p.text)})`));
  await T.run(`Dialogue.close(); G.state='play';`);
  // the chamber
  await T.run(`G.map=G.maps.hlroom_council; G.mapName='hlroom_council'; placeHeroes(G.map); lxSyncMode(); G.state='play'; Dialogue.active=false; Cam.follow(11*16,10*16,G.map,true); hlChamberScene();`);
  const adv=async()=>{ if(await T.ev('Dialogue.active')){ await T.run('Dialogue.advance(); Dialogue.advance();'); } };
  const shots={20:'c_walkin',70:'c_quiet'}; let ty=0;
  for(let i=0;i<400;i++){ await T.frames(2); if(shots[i]) await T.shot(shots[i]); const pg=await T.ev(`Dialogue.active?(Dialogue.pages[0]||{}).text:''`); if(pg==='Thank you Longsight.'){ ty++; await T.shot('c_ty'+ty); await T.run('Dialogue.advance(); Dialogue.advance();'); } else if(i>70 && i%6===0) await adv(); if(await T.ev('!G._lsC')) { console.log('scene over at', i); break; } }
  console.log('end', await T.ev(`JSON.stringify({key:G.flags.p2_hl_hollowKey, hush:G._councilHush, frozen:G.frozen})`));
  // out of the chamber: Inkpaw follows
  await T.run(`const d=G.map.objects.find(o=>o.kind==='door'&&(o.exit||o.to==='highline')); enterDoor(d);`); await T.wait(900); await T.frames(20);
  await T.run(`LX_Cam.x=LX_councilDoor().x; LX_Cam.y=LX_councilDoor().y+20; LX_Cam.z=2.4;`); await T.frames(30); await T.shot('ink_out');
  console.log('inkdlg', await T.ev(`JSON.stringify(Dialogue.active?(Dialogue.pages||[]).map(p=>p.spkr+': '+p.text):null)`)); console.log('ink', await T.ev(`JSON.stringify(G._hlInkWalk&&{x:Math.round(G._hlInkWalk.x),y:Math.round(G._hlInkWalk.y),wait:G._hlInkWalk.wait})`));
};
