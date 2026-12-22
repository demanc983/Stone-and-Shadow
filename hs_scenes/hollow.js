module.exports=async(page,T)=>{
  const enter=`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; const F=G.flags; F.p2_hl_registered=true; F.p2_hl_hollowKey=true; F.p2_hl_hwOpened=true;
    G.map=G.maps.hlhollow; G.mapName='hlhollow'; placeHeroes(G.map); lxSyncMode(); G.state='play'; G.finn.x=9*16; G.finn.y=11*16; G.bram.x=10*16; G.bram.y=11*16;`;
  await T.run(enter); await T.frames(4);
  await T.run(`Dialogue.close(); G.state='play'; Cam.follow(9.5*16,8*16,G.map,true);`); await T.frames(3); await T.shot('dark');
  await T.run(`G.finn.powT=400; for(const o of G.map.objects) if(o.kind==='pipetorch') o.lit=true;`); await T.frames(3);
  await T.run(`Dialogue.close(); G.state='play'; G.finn.x=9*16; G.finn.y=8*16; G.bram.x=11*16; G.bram.y=9*16; Cam.follow(9.5*16,7*16,G.map,true);`); await T.frames(6); await T.shot('wreck');
  // partway: root A laid & packed, B being carried, the stream freed
  await T.run(`const S=hwS(); for(const o of G.map.objects){ if(o.kind==='boulder'&&o.hw&&o.v!=='ancient'&&(o.ty===7&&o.tx<6)) {o.gone=true;o.solid=false;} if(o.kind==='hwgrit'&&(o.bed==='A'||o.bed==='S')) o.dug=true; }
    S.A.laid=1; S.A.tip=HW.home.A.slice(); S.A.pack=1; S.A.pk=7; S.stream=1; S.can='finn'; S.full=1; S.rolled=1; S.rolledTo=12;
    G.finn.x=4*16; G.finn.y=8*16; G.bram.x=7*16; G.bram.y=9*16; G.bram.powT=300; G.bram.powScale=1.6; S.carry='B'; G.active='bram'; Cam.follow(9.5*16,7*16,G.map,true);`);
  await T.frames(8); await T.shot('working');
  // everything mended, the heart about to be lit
  await T.run(`const S=hwS(); S.carry=null; for(const o of G.map.objects){ if(o.kind==='boulder'&&o.hw&&o.v!=='ancient'){o.gone=true;o.solid=false;} if(o.kind==='hwgrit') o.dug=true; }
    S.beam=1; for(const k of HW_ROOTS){ const r=S[k]; r.laid=r.pack=r.water=r.lit=1; r.pk=7; r.tip=HW.home[k].slice(); } S.can='wall'; S.full=0;
    G.finn.x=9*16; G.finn.y=4*16; G.bram.x=12*16; G.bram.y=6*16; G.active='finn'; G.finn.powT=300; Cam.follow(9.5*16,6.5*16,G.map,true);`);
  await T.frames(6); await T.shot('alllit');
  console.log('label at heart', await T.ev(`actionLabelFor(G.finn)`));
  await T.run(`hwS().heart=1; G.flags.p2_hl_chWisdom=true; G.hwWake={t:250}; G.frozen=true;`); await T.frames(2); await T.shot('waking');
  await T.run(`G.hwWake=null; G.frozen=false; G.finn.powT=0;`); await T.frames(4); await T.shot('healed');
};
