module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`); await T.frames(5);
  await T.run(`G.flags.p3_liftOpen=false; hlLiftStart('down'); G.hlLift.t=150;`);
  for(let k=0;k<12;k++){ await T.frames(4); const st=await T.ev(`({t:G.hlLift&&G.hlLift.t, cart:G.hlLift&&G.hlLift.cart, bottom:hlCartRect().bottom, behind:hlBoysBehindDoors(), fy:G.finn.y})`); console.log(k, JSON.stringify(st)); await T.shot('d'+k); }
};
