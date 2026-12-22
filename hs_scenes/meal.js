module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; G.flags.p2_hl_hpMet=true; G.flags.p2_hl_greet_honeypaw=true; G.flags.p2_hl_met={honeypaw:true}; G.coins=5;`); await T.frames(3);
  await T.run(`G.map=G.maps.hlroom_h6; G.mapName='hlroom_h6'; placeHeroes(G.map); lxSyncMode(); G.state='play'; Dialogue.active=false; Cam.follow(5.5*16,5.5*16,G.map,true);`);
  // let Honeypaw walk to the middle and back home (talk window times out) - skip: force her home
  await T.frames(5); await T.run(`G.hpWalk=null; G.hpDone=true; const a=G.map.objects.find(o=>o.kit==='honeypaw'); a.px=a._homeX!=null?a._homeX:2*16; a.py=a._homeY!=null?a._homeY:3*16; a.busy=true; a.facing='up'; Dialogue.close(); G.state='play'; G.frozen=false;`);
  await T.shot('room');
  const st=async()=>await T.ev(`(()=>{const q=G.hpMeal, a=G.map.objects.find(o=>o.kit==='honeypaw'); return {ph:q?q.ph:null, hp:[a.px|0,a.py|0], b:[G.bram.x|0,G.bram.y|0], f:[G.finn.x|0,G.finn.y|0], st:G.state, coins:G.coins, pages:(Dialogue.pages||[]).map(p=>p.text)}; })()`);
  await T.run(`const o=G.map.objects.find(x=>x.kind==='hllongbench'&&x.side==='W'&&x.ty===6); const b=leadHero(); b.x=2*16; b.y=7*16; b.dir='up'; console.log('label', actionLabelFor(b)); hlBenchSit(b,o);`);
  let last='', f=0; while(f++<900){ await T.frames(1); const s=await st(); if(s.ph!==last){ console.log(f, JSON.stringify(s)); last=s.ph; if(s.ph==='ask'||s.ph==='cook'||s.ph==='serve'||s.ph==='bring') await T.shot(s.ph); }
    if(s.ph==='ask' && s.st==='dialog'){ await T.frames(2); await T.run(`{ let k=0; while(k++<6 && !((Dialogue.pages[Dialogue.i]||{}).opts)) Dialogue.advance(); Dialogue.pick(0); }`); }
    if(s.ph==='serve' && s.st==='dialog'){ await T.frames(30); await T.shot('served'); await T.run(`Dialogue.close();`); }
    if(s.ph==='fetch' && s.st==='dialog'){ await T.run(`Dialogue.close();`); }
    if(s.ph==='bring' && f%10===0) await T.shot('bring'+f);
    if(!s.ph && f>50) break; }
  console.log('end', JSON.stringify(await st()));
};
