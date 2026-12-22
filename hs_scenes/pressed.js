module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); for(const k of ['hasHighMap','p2_hl_arrived','p2_arrived']) G.flags[k]=true;`);
  const ds=await T.ev(`Object.keys(G.maps).map(n=>{const m=G.maps[n]; const o=m.objects.find(o=>o.kind==='door'&&(o.exit||o.ty>=m.h-2)&&!o.noDraw)||m.objects.find(o=>o.kind==='door'&&o.exit&&o.ty>=m.h-3); return o&&[n,o.tx,o.ty,!!o.wide,m.h,o.hlPlain?1:0]}).filter(Boolean)`);
  console.log(JSON.stringify(ds));
  for(const [n,tx,ty] of ds){
    await T.run(`Dialogue.active=false; G.map=G.maps['${n}']; G.mapName='${n}'; lxSyncMode(); G.state='play'; G.frozen=true; 
      const m=G.map; for(const [h,dx] of [[G.finn,-2],[G.bram,18]]){ h.x=${tx}*16+dx; h.y=(${ty}-2)*16; h.dir='down'; h.held=null; for(let i=0;i<60;i++){ try{ moveHero(m,h,0,1);}catch(e){break;} } }
      Cam.follow(${tx}*16, ${ty}*16, G.map, true); render();`);
    console.log(n, JSON.stringify(await T.ev(`[G.finn.y-${ty}*16,G.bram.y-${ty}*16]`)));
    await T.frames(2); await T.shot(n);
  }
};
