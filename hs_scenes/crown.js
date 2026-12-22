module.exports=async(page,T)=>{ const adv=()=>T.run(`for(let i=0;i<30&&Dialogue.active;i++)Dialogue.advance();`);
 await T.run(`devJumpRenownDone();`); await T.frames(40);
 await T.run(`Object.assign(G.flags,{p2_hl_knotMet:true,p2_hl_knotTold:true,p2_hl_gearAsked:true,p2_hl_hoistBeam:true,p2_hl_hoistGear:true,p2_hl_chStrength:true}); Dialogue.close(); hlStartAscent();`);
 let n=0; const go=async(cond,tag)=>{ for(let i=0;i<60;i++){ await T.frames(6); if(await T.ev(cond)) break; } console.log(tag, await T.ev(`JSON.stringify([G.hlAscent&&G.hlAscent.ph,LX_Cam.y|0,Dialogue.active&&Dialogue.pages[Dialogue.i].text])`)); await T.shot(tag); };
 await go(`G.hlAscent&&G.hlAscent.ph==='rise'&&G.hlAscent.t>60`,'a_mid'); await go(`Dialogue.active`,'a_top'); await adv(); await go(`G.hlAscent.ph==='descend'&&G.hlAscent.t>110`,'a_down'); await go(`Dialogue.active`,'a_land'); await T.run(`Dialogue.advance();Dialogue.advance()`); await T.frames(5); await T.shot('a_land2'); await adv(); await T.frames(20); await adv(); await T.shot('a_after');
 await T.run(`Object.assign(G.flags,{p2_hl_chWisdom:true}); Dialogue.close(); G.hlAscent=null; hwToVillage();`);
 await go(`G.hlAscent&&G.hlAscent.ph==='rise'&&G.hlAscent.t>80`,'w_mid'); await go(`Dialogue.active`,'w_top'); await adv(); await go(`Dialogue.active&&G.hlAscent.ph==='land'`,'w_land'); await adv(); await T.frames(10); await adv(); await T.frames(10); await T.shot('w_after');
};
