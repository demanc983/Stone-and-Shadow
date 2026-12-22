module.exports=async(page,T)=>{ const adv=()=>T.run(`for(let i=0;i<40&&Dialogue.active;i++){Dialogue.advance();}`);
 const room=async(n,x,y,d)=>{ await T.run(`Dialogue.active=false;G.map=G.maps['${n}'];G.mapName='${n}';lxSyncMode();G.state='play';G.frozen=false;for(const [h,dx] of [[G.finn,0],[G.bram,1.5]]){h.x=(${x}+dx)*16;h.y=${y}*16;h.dir='${d||'up'}';}Cam.follow(G.finn.x,G.finn.y,G.map,true);setObjective()`); await T.frames(30); };
 await T.run(`devJumpRenownDone();`); await T.frames(40);
 await T.run(`Object.assign(G.flags,{p2_hl_ascentShown:true,p2_hl_slip1:true,p2_hl_slip2:true,p2_hl_chStrength:true,p2_hl_chWisdom:true,p2_hl_metLongsight:true,p2_hl_nominated:true,p2_hl_seated:true,p2_hl_support:true,p2_hl_partEnd:true,p2_hl_medals:true,p2_hl_seedGiven:true,p2_hl_lantern:true,p2_hl_skyPlanted:true,p2_lanternLit:true})`);
 await room('hlground',32,26,'down'); await T.run(`G[G.active].dir='down'`);await T.frames(5); await T.shot('lan'); await T.run(`G[G.active].dir='left'`);await T.frames(5); await T.shot('lanl');
 await room('hlground',1,1); await T.run(`for(const h of [G.finn,G.bram]){h.x=HLG.hollow[0]*16;h.y=(HLG.hollow[1]+2)*16;}Dialogue.active=false;G.state='play'`); await T.frames(40); await T.shot('door');
 await room('owltown',18,21); await T.run(`doTalk(G.map.objects.find(o=>o.id==='brownowl'),G.finn)`); await T.frames(10); await adv(); await T.frames(40); await T.shot('owl1'); await T.frames(50); await T.shot('owl2'); await adv(); await T.frames(200); await T.shot('owl3'); console.log(await T.ev(`JSON.stringify([G.frozen,G.state,!!G.hlLook])`));
};
