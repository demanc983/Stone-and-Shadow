module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; G.flags.p2_hl_msTold=true; G.flags.p2_hl_met={muddystep:true};`); await T.frames(3);
  await T.run(`G.map=G.maps.hlroom_h3; G.mapName='hlroom_h3'; placeHeroes(G.map); lxSyncMode(); G.state='play'; Dialogue.active=false; G.hpWalk=null; G.hpDone=true; Cam.follow(5.5*16,5.5*16,G.map,true);`);
  await T.frames(30); await T.run(`Dialogue.close(); G.state='play'; G.frozen=false;`);
  const hens=async()=>await T.ev(`hlFarmHens().map(o=>[o.id,o.st,o.px|0,o.py|0,!!o.held])`);
  for(let f=0;f<120;f++) await T.frames(1);
  console.log('wander', JSON.stringify(await hens())); await T.shot('wander');
  // walk the lead boy at hen 0
  await T.run(`const o=hlFarmHens()[0]; const b=leadHero(); b.x=o.px-20; b.y=o.py; b.dir='right';`);
  let f=0, fled=false; while(f++<200){ await T.run(`{ const o=hlFarmHens()[0]; const b=leadHero(); const dx=o.px-b.x, dy=o.py-b.y, d=Math.hypot(dx,dy)||1; moveHero(G.map,b,dx/d,dy/d); }`); await T.frames(1); const h=await hens(); if(h[0][1]==='flee' && !fled){ fled=true; console.log('flees at', f, JSON.stringify(h[0])); await T.shot('flee'); } if(h[0][1]==='tired'){ console.log('tired at', f, JSON.stringify(h[0])); break; } }
  // close in and pick up
  f=0; while(f++<80){ await T.run(`{ const o=hlFarmHens()[0]; const b=leadHero(); const dx=o.px-b.x, dy=o.py-b.y, d=Math.hypot(dx,dy)||1; if(d>6) moveHero(G.map,b,dx/d,dy/d); }`); await T.frames(1); const lab=await T.ev(`actionLabelFor(leadHero())`); if(lab==='PICK UP'){ console.log('label', lab, 'at', f); break; } }
  await T.run(`onAction(leadHero());`); await T.frames(2); console.log('held', JSON.stringify(await hens()), await T.ev(`({hen:leadHero().hen, st:G.state, pages:(Dialogue.pages||[]).map(p=>p.text)})`)); await T.shot('held');
  await T.run(`Dialogue.close(); G.state='play'; G.frozen=false;`); for(let i=0;i<30;i++){ await T.run(`moveHero(G.map,leadHero(),0,1);`); await T.frames(1); }
  await T.shot('carry'); console.log('label while held', await T.ev(`actionLabelFor(leadHero())`));
  await T.run(`onAction(leadHero());`); await T.frames(2); console.log('put down', JSON.stringify(await hens()), await T.ev(`leadHero().hen`)); await T.frames(20); await T.shot('down');
};
