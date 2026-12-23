module.exports=async(page,T)=>{ await T.run(`devJumpRenownDone();`); await T.frames(40);
 const hush=`Dialogue.active&&Dialogue.close();G.state='play';G.frozen=false;`;
 await T.run(hush+`Object.assign(G.flags,{p2_hl_slip1:true,p2_hl_slip2:true,p2_hl_registered:true,p2_hl_hollowKey:true,p2_hl_metLongsight:true});var D=HLG.hollow;G.map=G.maps.hlground;G.mapName='hlground';lxSyncMode();G.bram.x=(D[0]-1)*16;G.bram.y=(D[1]+3)*16;G.finn.x=(D[0]+1)*16;G.finn.y=(D[1]+3)*16;Cam.follow(G.bram.x,G.bram.y,G.map,true);`); await T.frames(8); await T.run(hush); await T.run(`hlKeyUse()`);
 let last='',i=0; const want={fly:18,turn:30,rings:50,swing:40,look:3,in:26}; const seen={};
 while(i++<900){ const p=await T.ev(`G.hlDoor?G.hlDoor.ph+':'+G.hlDoor.t:'none:'+G.mapName`); const [a,b]=p.split(':'); if(a==='none'){ console.log(p); break; } if(want[a]&&+b>=want[a]&&!seen[a]){ seen[a]=1; await T.shot('k_'+i.toString().padStart(3,'0')+a); } await T.frames(1); }
 await T.run(hush+`G.map=G.maps.hlground;G.mapName='hlground';lxSyncMode();G.bram.x=(HLG.hollow[0])*16;G.bram.y=(HLG.hollow[1]+3)*16;G.finn.x=G.bram.x+16;G.finn.y=G.bram.y;`); await T.frames(8); await T.run(hush);await T.frames(3); await T.shot('k_open');
 // digging
 await T.run(hush+`globalThis.o={kind:'digspot',tx:HLG.hollow[0],ty:HLG.hollow[1]+5};G.finn.x=o.tx*16-14;G.finn.y=o.ty*16-1;G.bram.x=o.tx*16-40;G.active='finn';startDig(G.finn,o);`); for(let j=0;j<9;j++){ await T.frames(7); await T.shot('z_d'+j); } console.log(await T.ev(`!!G.dig`)); };
