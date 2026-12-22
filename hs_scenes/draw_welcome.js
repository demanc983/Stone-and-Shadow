module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play';`); await T.frames(5);
  await T.run(`G.map=G.maps.hlroom_h8; G.mapName='hlroom_h8'; placeHeroes(G.map); lxSyncMode(); G.state='play'; G.finn.x=10*16; G.finn.y=7*16; G.finn.dir='down'; G.bram.x=8*16; G.bram.y=7*16; Cam.follow(7*16, 5.5*16, G.map, true);`);
  await T.frames(4);
  await T.run(`onAction(G.finn);`); await T.frames(40); await T.shot('welcome');
  console.log('dialog', JSON.stringify(await T.ev(`({st:G.state, pages:(Dialogue.pages||[]).map(p=>p.spkr+': '+p.text), hd:!!G.hlDraw})`)));
  await T.run(`Dialogue.advance();`); await T.frames(50); await T.wait(700); await T.frames(3);
  console.log(JSON.stringify(await T.ev(`({dp:DP_open, told:G.flags.p2_hl_drawTold})`)));
  const rect=async(sel)=>page.evaluate((s)=>{ const r=document.querySelector(s).getBoundingClientRect(); return {l:r.left,t:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2}; }, sel);
  const box=await rect('#dpBox');
  const cdp=await page.context().newCDPSession(page);
  const drag=async(pts,stepMs)=>{ await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:pts[0][0],y:pts[0][1]}]}); for(let i=1;i<pts.length;i++){ await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:pts[i][0],y:pts[i][1]}]}); if(stepMs) await page.waitForTimeout(stepMs); } await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}); };
  const tap=async(sel)=>{ const r=await rect(sel); await page.touchscreen.tap(r.cx,r.cy); };
  const P=(fx,fy)=>[box.l+box.w*fx, box.t+box.h*fy];
  await tap('#dpPot button[data-i="1"]');
  const circ=[]; for(let i=0;i<=40;i++){ const a=i/40*Math.PI*2; circ.push(P(0.35+0.15*Math.cos(a), 0.45+0.2*Math.sin(a))); }
  await drag(circ, 8);
  await tap('#dpPot button[data-i="5"]'); await tap('#dpCan'); await page.touchscreen.tap(...P(0.35,0.45));   // brown fill
  await tap('#dpPot button[data-i="6"]'); await drag([P(0.28,0.4),P(0.42,0.5),P(0.3,0.55)], 10);           // white over the brown
  await tap('#dpPot button[data-i="5"]'); await drag([P(0.6,0.3),P(0.8,0.5)], 10);                          // brown line on the paper
  await tap('#dpCan');
  await page.screenshot({path:'E_pad.png'});
  // the can held over the sheet
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:P(0.7,0.7)[0],y:P(0.7,0.7)[1]}]}); await page.waitForTimeout(120); await page.screenshot({path:'E_can.png'}); await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  console.log('ops', JSON.stringify(await T.ev(`DP_ops.map(o=>o.t+':'+(o.c!=null?o.c:o.id))`)), 'title', await T.ev(`DP_title(DP_ops)`));
  await tap('#dpTick'); await T.frames(3); await T.run(`Dialogue.close(); G.state='play';`); await T.frames(3);
  await T.run(`onAction(G.finn);`); await T.frames(5);
  console.log('second time', JSON.stringify(await T.ev(`({st:G.state, hd:!!G.hlDraw&&G.hlDraw.ph})`)));
};
