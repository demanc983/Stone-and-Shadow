module.exports=async(page,T)=>{
  await T.run(`devJumpRenownDone();`); await T.frames(120); await T.shot('landed');
  console.log('ST', await T.ev(`JSON.stringify({m:G.mapName, obj:el.objText&&el.objText.textContent, st:G.state, fr:G.frozen, dlg:Dialogue.active, pack:el.btnPack.style.display})`));
  await T.run(`G.finn.y=15*16; G.bram.y=15*16;`); await T.frames(90); await T.shot('out');
  console.log('ST2', await T.ev(`JSON.stringify({m:G.mapName, dlg:Dialogue.active})`));
};
