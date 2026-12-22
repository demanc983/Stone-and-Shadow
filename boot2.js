const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage(); const errs=[];
 p.on('pageerror',e=>errs.push(e.message)); await p.goto('file:///home/claude/ls/ls/index.html',{waitUntil:'domcontentloaded',timeout:60000});
 await new Promise(r=>setTimeout(r,4000)); console.log('VER',await p.evaluate(()=>(document.getElementById('aboutVer')||{}).textContent),'errors',errs.length, errs.slice(0,3)); await b.close(); })();
