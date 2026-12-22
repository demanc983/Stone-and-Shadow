module.exports=async(page,T)=>{
  await T.run(`startGame(2); devJumpHighLine(); Dialogue.close(); G.state='play'; G.flags.p2_hl_drawTold=true;`); await T.frames(5);
  await T.run(`G.map=G.maps.hlroom_h8; G.mapName='hlroom_h8'; placeHeroes(G.map); lxSyncMode(); G.state='play'; G.finn.x=10*16; G.finn.y=7*16; G.finn.dir='down'; G.bram.x=8*16; G.bram.y=7*16; Cam.follow(7*16, 5.5*16, G.map, true);`);
  await T.frames(4); await T.run(`onAction(G.finn);`); await T.frames(50); await T.wait(700); await T.frames(3);
  const rect=async(sel)=>page.evaluate((s)=>{ const r=document.querySelector(s).getBoundingClientRect(); return {l:r.left,t:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2}; }, sel);
  const box=await rect('#dpBox'); const cdp=await page.context().newCDPSession(page);
  const drag=async(pts,stepMs)=>{ await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:pts[0][0],y:pts[0][1]}]}); for(let i=1;i<pts.length;i++){ await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:pts[i][0],y:pts[i][1]}]}); if(stepMs) await page.waitForTimeout(stepMs); } await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}); };
  const tap=async(sel)=>{ const r=await rect(sel); await page.touchscreen.tap(r.cx,r.cy); };
  const P=(fx,fy)=>[box.l+box.w*fx, box.t+box.h*fy];
  // a red circle, filled red: the line should vanish into the fill
  await tap('#dpPot button[data-i="1"]');
  const circ=[]; for(let i=0;i<=40;i++){ const a=i/40*Math.PI*2; circ.push(P(0.3+0.15*Math.cos(a), 0.45+0.2*Math.sin(a))); }
  await drag(circ, 8);
  // a blue circle filled blue, beside a black line crossing it
  await tap('#dpPot button[data-i="0"]'); await drag([P(0.55,0.2),P(0.75,0.8)], 8);
  await tap('#dpPot button[data-i="2"]'); const c2=[]; for(let i=0;i<=40;i++){ const a=i/40*Math.PI*2; c2.push(P(0.65+0.15*Math.cos(a), 0.5+0.2*Math.sin(a))); } await drag(c2, 8);
  await tap('#dpCan'); await page.touchscreen.tap(...P(0.65,0.5));
  await tap('#dpPot button[data-i="1"]'); await tap('#dpCan'); await page.touchscreen.tap(...P(0.3,0.45));
  await page.screenshot({path:'F_fill.png'});
  // a finger mid-stroke, no icon
  await tap('#dpPot button[data-i="3"]');
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:P(0.2,0.8)[0],y:P(0.2,0.8)[1]}]}); await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:P(0.3,0.85)[0],y:P(0.3,0.85)[1]}]}); await page.waitForTimeout(150); await page.screenshot({path:'F_noicon.png'}); await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  // pinch: two fingers spreading around the red circle
  const A0=P(0.25,0.4), B0=P(0.35,0.5);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:A0[0],y:A0[1],id:0},{x:B0[0],y:B0[1],id:1}]});
  for(let k=1;k<=10;k++){ const A=[A0[0]-k*8, A0[1]-k*8], B=[B0[0]+k*8, B0[1]+k*8]; await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:A[0],y:A[1],id:0},{x:B[0],y:B[1],id:1}]}); await page.waitForTimeout(16); }
  await page.screenshot({path:'F_pinch.png'});
  console.log('zoom', JSON.stringify(await T.ev(`DP_zoom`)), 'ops', await T.ev(`DP_ops.length`), 'tf', await page.evaluate(()=>document.querySelector('#dpBox canvas').style.transform));
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[{x:0,y:0,id:1}]}); await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  // draw while zoomed: the line must land where the finger is
  await tap('#dpPot button[data-i="0"]'); await drag([P(0.5,0.3),P(0.6,0.3)], 8);
  console.log('ops after zoomed draw', await T.ev(`DP_ops.length`), JSON.stringify(await T.ev(`DP_ops[DP_ops.length-1].pts.slice(0,2)`)));
  await page.screenshot({path:'F_zoomdraw.png'});
};
