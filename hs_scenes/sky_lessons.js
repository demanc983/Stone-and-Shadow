/* v5.16.0: both lessons - the teacher's turn, the ring, a wave - and a rumour, and the shelves */
module.exports=async(page,T)=>{
  const adv=async()=>{ await T.run(`{ let n=0; while(Dialogue.active&&n++<20){ const p=Dialogue.pages[Dialogue.i]; if(p.opts) Dialogue.pick(0); else Dialogue.advance(); } }`); };
  const until=async(js,max)=>{ for(let i=0;i<max;i++){ await T.frames(6); await adv(); await T.run('window.__u=!!('+js+')'); if(await page.evaluate(()=>window.__u)) return true; } return false; };
  await T.run(`devJumpLessons();`); await T.frames(10); await T.run(`Dialogue.active=false; G.state='play'; G.map=G.maps.owltown; G.mapName='owltown'; G.finn.x=27*TILE; G.finn.y=13*TILE; G.bram.x=26*TILE; G.bram.y=13*TILE; skyLessonStart('bow');`);
  await until(`!!(G.skyLes&&G.skyLes.ph==='show'&&G.skyLes.t>50)`,60); await T.shot('bow_show'); await until(`G.skyLes.ph==='ring'`,80); await T.frames(20); await T.shot('bow_ring'); await T.run(`skyDown('bow')`); await T.frames(40); await T.shot('bow_ring2');
  await until(`G.skyLes.ph==='waves'`,120); await T.run(`skyUp()`); await T.frames(70); await T.shot('bow_wave'); await T.run(`skyLessonEnd(); skyLessonTrip();`);
  await new Promise(r=>setTimeout(r,4000)); await until(`!!(G.skyLes&&G.skyLes.ph==='show'&&G.skyLes.t>50)`,80); await T.shot('sw_show'); await until(`G.skyLes.ph==='ring'`,80); await T.frames(20); await T.run(`skyDown('blade')`); await T.frames(26); await T.shot('sw_ring');
  await until(`G.skyLes.ph==='waves'`,120); await T.run(`skyUp()`); await T.frames(110); await T.run(`G.skyRest=0;skyDown('blade')`); await T.frames(26); await T.shot('sw_wave'); };
