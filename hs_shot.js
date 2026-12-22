/* hs_shot.js — open the test splice headlessly, run a scenario script inside the closure, save PNGs.
   Usage: node hs_shot.js <test.html> <scenario.js> <outprefix>
   The scenario file exports async (page, T, out) => {...}; T.ev(code) evaluates inside the closure. */
'use strict';
const fs=require('fs'), path=require('path');
const {chromium}=require('playwright');
const [,, HTML, SCN, OUT]=process.argv;
(async()=>{
  const browser=await chromium.launch();
  const page=await browser.newPage({viewport:{width:852,height:393}, deviceScaleFactor:2, hasTouch:true, isMobile:true});
  page.on('pageerror',e=>{ if(!global.__pe){ global.__pe=1; console.log('PAGEERROR',e.stack||e.message); } });
  page.on('console',m=>{ if(m.type()==='error') console.log('CONSOLE',m.text()); });
  await page.goto('file://'+path.resolve(HTML));
  await page.waitForFunction(()=>window.__T2);
  await page.evaluate(()=>{ const i=document.getElementById('fs-intro'); if(i) i.remove(); });
  const T={
    ev:(code)=>page.evaluate((c)=>{ const r=window.__T2.ev(c); return (r===undefined)?null:JSON.parse(JSON.stringify(r,(k,v)=>typeof v==='function'?undefined:v)); }, code),
    run:(code)=>page.evaluate((c)=>{ window.__T2.ev(c); }, code),
    frames:async(n)=>{ for(let i=0;i<n;i++) await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r()))); },
    wait:(ms)=>page.waitForTimeout(ms),
    shot:async(name)=>{ const d=await page.evaluate(()=>document.getElementById('game').toDataURL()); fs.writeFileSync(OUT+'_'+name+'.png', Buffer.from(d.split(',')[1],'base64')); console.log('shot',name); },
    page,
  };
  const scn=require(path.resolve(SCN));
  try{ await scn(page,T,OUT); }catch(e){ console.log('SCENARIO ERROR', e.stack||e.message); }
  await browser.close();
})();
