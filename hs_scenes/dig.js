module.exports=async(page,T)=>{ await T.run(`devJumpRenownDone();`); await T.frames(40);
 const hush=`Dialogue.active&&Dialogue.close();G.state='play';G.frozen=false;`;
 await T.run(hush+`G.map=G.maps.hlground;G.mapName='hlground';lxSyncMode();globalThis.o={kind:'digspot',tx:23,ty:20};G.finn.x=o.tx*16-14;G.finn.y=o.ty*16-1;G.bram.x=o.tx*16-40;G.bram.y=G.finn.y;G.active='finn';G.held={id:'shovel',action:'use'};Cam.follow(G.finn.x,G.finn.y,G.map,true);`); await T.frames(10); await T.run(hush+`startDig(G.finn,o);`); let done=0;
 for(let j=0;j<200&&done<12;j++){ const t=await T.ev(`G.dig?78-G.dig.t:999`); if(t>=done*3+13){ await T.shot('d'+String(done).padStart(2,'0')); done++; } await T.frames(1);} };
