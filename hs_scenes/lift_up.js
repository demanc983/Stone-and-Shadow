module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`); await T.frames(5);
  await T.run(`const S=HLG.shaft; G.finn.x=S.x-16; G.finn.y=S.y+34+30; G.bram.x=S.x+2; G.bram.y=S.y+34+34; G.flags.p3_liftOpen=true; hlLiftStart('up');
    const _h=drawHero2; window.__n=0; drawHero2=function(h,a,b){ window.__n++; window.__last=[h.kind,h.y,hlBoysBehindDoors(),G.hlLift&&G.hlLift.cart]; return _h(h,a,b); };`);
  for(let i=0;i<9;i++) await T.frames(25);
  // now rising; step single frames and shoot when the car bottom is near the arch top (122)
  for(let k=0;k<60;k++){ await T.frames(1); const st=await T.ev(`({b:hlCartRect().bottom, n:window.__n, last:window.__last, behind:hlBoysBehindDoors()})`); if(st.b<135 && st.b>105){ console.log(k, JSON.stringify(st)); await T.shot('s'+k); } }
};
