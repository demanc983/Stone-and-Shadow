module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; const F=G.flags; F.p2_hl_registered=true; F.p2_hl_chWisdom=true; F.p2_hl_chRenown=F.p2_hl_chStrength=true; F.p2_hl_metLongsight=true; F.p2_hl_whyNot=true; F.p2_hl_arrived=true;
    G.map=G.maps.hlroom_council; G.mapName='hlroom_council'; lxSyncMode(); G.state='play'; G.bram.x=10*16; G.bram.y=13*16; G.finn.x=11*16; G.finn.y=13*16; Cam.follow(11*16, 9*16, G.map, true); Dialogue.active=false;
    G._hallChant={ph:'chant2',t:9999}; G.frozen=true;`);
  await T.frames(3); for(let i=0;i<6;i++) await T.run(`if(Dialogue.active) Dialogue.advance();`);
  await T.frames(60); console.log('P', await T.ev(`JSON.stringify((()=>{const o=G.map.objects.find(o=>o.kit==='longsight'&&!o.hall); return {px:o.px,py:o.py,v:o.vhidden,f:o.facing,ph:G._hallChant&&G._hallChant.ph}})())`)); await T.shot('w1');
  await T.frames(120); await T.shot('w2');
  await T.frames(100); await T.shot('w3');
};
