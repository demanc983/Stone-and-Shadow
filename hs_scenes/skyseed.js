module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; const F=G.flags; F.p2_hl_registered=true; F.p2_hl_seedGiven=true; F.p2_hl_support=true; F.p2_hl_benGumAsked=true; F.p2_hl_gum=true;
    G.map=G.maps.hlground; G.mapName='hlground'; lxSyncMode(); G.state='play';
    for(const o of G.map.objects){ if(o.kind==='tree'&&!o.gone&&hlBenGardenIn(o.tx,o.ty)){o.gone=true;o.solid=false;} if(o.ben){ o.kind='plot'; o.interact='plot'; o.state='seeded'; o.vhidden=false; o.dug=true; } }
    G.finn.x=30*16; G.finn.y=19*16; G.bram.x=31*16; G.bram.y=19*16; G.finn.dir='up'; Cam.follow(30*16, 17*16, G.map, true);`);
  await T.frames(20); await T.shot('bare');
  await T.run(`G.flags.p2_hl_skyPlanted=true; G.flags.p2_hl_skyGrow=330;`); await T.frames(10); await T.shot('growing');
  await T.run(`G.flags.p2_hl_skyGrow=600; Dialogue.close(); G.state='play';`); await T.frames(10); await T.shot('grown');
};
