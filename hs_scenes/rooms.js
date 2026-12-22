module.exports=async(page,T)=>{
  await T.run(`devJumpRenownDone(); Dialogue.close&&Dialogue.close();`); await T.frames(20);
  for(const nm of (process.env.ROOMS||'hlroom_h8').split(',')){
    await T.run(`Dialogue.active=false; G.state='play'; G.map=G.maps['${nm}']; G.mapName='${nm}'; lxSyncMode(); G.state='play'; const d=G.map.objects.find(o=>o.kind==='door'||o.to); if(d){ G.finn.x=d.tx*16; G.finn.y=(d.ty-2)*16; G.bram.x=(d.tx+1)*16; G.bram.y=(d.ty-2)*16; } const c=camTarget(); Cam.follow(c.x,c.y,G.map,true); Dialogue.active=false; G.state='play';`);
    await T.frames(30); await T.run(`if(Dialogue.active){ Dialogue.close(); } G.state='play';`); await T.frames(5); await T.shot(nm); }
};
