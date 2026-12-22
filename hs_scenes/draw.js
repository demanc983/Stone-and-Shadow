module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`); await T.frames(5);
  await T.run(`G.map=G.maps.hlroom_h8; G.mapName='hlroom_h8'; placeHeroes(G.map); lxSyncMode(); G.state='play'; G.finn.x=10*16; G.finn.y=7*16; G.finn.dir='down'; G.bram.x=8*16; G.bram.y=7*16; Cam.follow(7*16, 5.5*16, G.map, true);`);
  await T.frames(4);
  await T.run(`onAction(G.finn);`); await T.frames(50); await T.wait(700); await T.frames(3);
  console.log(JSON.stringify(await T.ev(`({dp:DP_open})`)));
  const rect=async(sel)=>page.evaluate((s)=>{ const r=document.querySelector(s).getBoundingClientRect(); return {l:r.left,t:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2}; }, sel);
  const box=await rect('#dpBox');
  const cdp=await page.context().newCDPSession(page);
  const drag=async(pts,stepMs)=>{ await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:pts[0][0],y:pts[0][1]}]}); for(let i=1;i<pts.length;i++){ await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:pts[i][0],y:pts[i][1]}]}); if(stepMs) await page.waitForTimeout(stepMs); } await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}); };
  const tap=async(sel)=>{ const r=await rect(sel); await page.touchscreen.tap(r.cx,r.cy); };
  const P=(fx,fy)=>[box.l+box.w*fx, box.t+box.h*fy];
  // a slow fat red circle-ish curve
  await tap('#dpPot button[data-i="1"]');
  const circ=[]; for(let i=0;i<=40;i++){ const a=i/40*Math.PI*2; circ.push(P(0.35+0.15*Math.cos(a), 0.45+0.2*Math.sin(a))); }
  await drag(circ, 8);
  // a fast blue flick
  await tap('#dpPot button[data-i="2"]'); await drag([P(0.55,0.8),P(0.65,0.6),P(0.75,0.4),P(0.85,0.2)], 0);
  // fill inside the red circle with yellow: pick yellow then the tin
  await tap('#dpPot button[data-i="4"]'); await tap('#dpPot button[data-i="6"]'); await page.touchscreen.tap(...P(0.35,0.45));
  // a green squiggle then rub part out
  await tap('#dpPot button[data-i="3"]'); await drag([P(0.6,0.75),P(0.7,0.85),P(0.8,0.75),P(0.9,0.85)], 10);
  await tap('#dpPot button[data-i="5"]'); await drag([P(0.68,0.74),P(0.72,0.86)], 10);
  // stamps: a banana and Arlo
  await tap('#dpStamps button[data-i="2"]'); await page.touchscreen.tap(...P(0.8,0.3));
  await tap('#dpStamps button[data-i="0"]'); await page.touchscreen.tap(...P(0.15,0.8));
  await page.screenshot({path:'E_pad1.png'});
  await tap('#dpUndo'); await page.screenshot({path:'E_pad_undo.png'});
  console.log('ops', JSON.stringify(await T.ev(`DP_ops.map(o=>o.t+':'+(o.c!=null?o.c:o.id)+(o.pts?('x'+o.pts.length):''))`)), 'title', await T.ev(`DP_title(DP_ops)`));
  await tap('#dpTick'); await T.frames(3);
  console.log(JSON.stringify(await T.ev(`({dp:DP_open, n:(G.flags.p2_drawings||[]).length, title:G.flags.p2_drawings[0].title, size:JSON.stringify(G.flags.p2_drawings[0].ops).length, pack:packCatalog().filter(x=>x.id==='sketchbook').map(x=>x.name), pages:(Dialogue.pages||[]).map(p=>p.text)})`)));
  await T.run(`Dialogue.close(); G.state='play';`); await T.frames(4); await T.shot('h8_bench');
  // second drawing, quick, so the book has two pages; then open the book, turn, pin up
  await T.run(`onAction(G.finn);`); await T.frames(50); await T.wait(700); await T.frames(3);
  await tap('#dpPot button[data-i="0"]'); await drag([P(0.3,0.3),P(0.7,0.7)], 5); await tap('#dpTick'); await T.frames(3); await T.run(`Dialogue.close(); G.state='play';`);
  await T.run(`packUISel='sketchbook'; packUIAct='use'; packDo();`); await T.frames(4);
  await page.screenshot({path:'E_book2.png'});
  console.log('cap', await page.evaluate(()=>document.getElementById('dpCap').textContent));
  await tap('#dpPrev'); await T.frames(3); await page.screenshot({path:'E_book1.png'}); console.log('cap', await page.evaluate(()=>document.getElementById('dpCap').textContent));
  await tap('#dpPin'); await T.frames(4);
  console.log(JSON.stringify(await T.ev(`({pinned:G.flags.p2_hl_pinned, dp:DP_open, pages:(Dialogue.pages||[]).map(p=>p.text)})`)));
  await T.run(`Dialogue.close(); G.state='play'; Cam.follow(5*16, 4*16, G.map, true);`); await T.frames(4); await T.shot('h8_pinned');
};
