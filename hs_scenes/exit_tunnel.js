module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; Object.assign(G.flags,{p2_hl_dfTold:true,p2_hl_msTold:true,p2_hl_hpMet:true,p2_hl_shopMet:true,p2_tpFlurryDone:true,hasHighMap:true,p2_arrived:true,p2_hl_arrived:true});`); await T.wait(1500);
  for(const nm of ['hlroom_council','hlroom_h3']){
    await T.run(`Dialogue.close(); G.map=G.maps['${nm}']; G.mapName='${nm}'; placeHeroes(G.map); lxSyncMode(); G.state='play'; Dialogue.active=false; const d=G.map.objects.find(o=>o.kind==='door'); Cam.follow(d.tx*16+16, d.ty*16, G.map, true);`);
    await T.frames(20); await T.run(`Dialogue.close(); G.state='play';`); await T.frames(2); await T.shot('x_'+nm);
    console.log(nm, await T.ev(`JSON.stringify(G.map.objects.filter(o=>o.kind==='door').map(o=>[o.tx,o.ty,G.map.h||G.map.tiles.length]))`));
  }
};
