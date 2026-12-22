/* v5.14.3: is the published page the same game to look at?  NODE_PATH=$(npm root -g) node dist_compare.js <old.html> <new.html>
   Hooks both pages, freezes the clock and the dice, paints every map (standing and panned) and the ceremony, and compares
   every pixel; then saves in the OLD page and loads that save in the NEW one. */
'use strict'; const fs=require('fs'),path=require('path'),os=require('os'),{chromium}=require('playwright');
const hook=f=>{ let n=0; const o=fs.readFileSync(f,'utf8').replace(/(<script>)([\s\S]*?)(<\/script>)/g,(m,a,b,c)=>{ if(!/const GAME_VERSION|GAME_VERSION="/.test(b)) return m; n++; const e=b.lastIndexOf('})();'); return a+b.slice(0,e)+'\n;window.__T2={ev:s=>eval(s)};\n'+b.slice(e)+c; }); if(n!==1) throw new Error('hook '+n);
  const p=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'dc')),'p.html'); fs.writeFileSync(p,o); return 'file://'+p; };
(async()=>{ const b=await chromium.launch(), res=[], saves=[]; const pages=[hook(process.argv[2]),hook(process.argv[3])];
  for(let i=0;i<2;i++){ const p=await b.newPage({viewport:{width:393,height:852}}), er=[]; p.on('pageerror',e=>er.push(e.message));
    await p.addInitScript(()=>{ let s=1; Math.random=()=>{s=(s*16807)%2147483647;return s/2147483647}; window.requestAnimationFrame=()=>0; performance.now=()=>1000; Date.now=()=>1700000000000; window.setTimeout=()=>0; window.setInterval=()=>0; });
    await p.goto(pages[i],{waitUntil:'load'}); await p.waitForFunction(()=>window.__T2);
    const shots=await p.evaluate(()=>{ const E=window.__T2.ev,out={},cv=document.getElementById('game'); const err=[];
      for(const part of [1,2]){ E('startGame('+part+')'); if(part===2) E('devJumpHighLine();Dialogue.close()');
        for(const m of E('Object.keys(G.maps)')) for(let k=0;k<6;k++) try{ E(`Dialogue.active=false;G.map=G.maps['${m}'];G.mapName='${m}';try{placeHeroes(G.map)}catch(e){} lxSyncMode();G.state='play';if(LXM&&LXM.pair&&LXM.pair.lead){LXM.pair.lead.x+=${k*37};}G.time=${100+k*61};G.uiT=G.time;Cam.follow(G.finn.x+${(k-2)*70},G.finn.y+${(k-3)*50},G.map,true);render()`); out[part+' '+m+' '+k]=cv.toDataURL(); }catch(e){ out[part+' '+m+' '+k]='ERR '+e.message; } }
      for(let t=20;t<2666;t+=126){ E('G.uiT='+t+';drawHlFinale('+t+')'); out['ceremony '+t]=cv.toDataURL(); } return out; });
    res.push(shots); console.log('page',i+1,Object.keys(shots).length,'pictures, page errors',er.length,'paint errors',Object.values(shots).filter(x=>/^ERR/.test(x)).length);
    if(i===0) saves.push(await p.evaluate(()=>{ const E=window.__T2.ev; E("devJumpRenownDone();G.coins=77;Dialogue.close();"); return E('JSON.stringify(gatherSave())'); }));
    else { const r=await p.evaluate(s=>{ const E=window.__T2.ev; window.__S=JSON.parse(s); E('startGame(2);applySave(window.__S)'); const n=JSON.parse(E('JSON.stringify(gatherSave())')), o=JSON.parse(s); const d=[]; for(const k in o.flags) if(JSON.stringify(o.flags[k])!==JSON.stringify(n.flags[k])) d.push(k); return {coins:E('G.coins'),flags:Object.keys(o.flags).length,diff:d,map:E('G.mapName'),ver:o.gv+' -> '+n.gv}; },saves[0]); console.log('old save in new page:',JSON.stringify(r)); }
    await p.close(); }
  const d=Object.keys(res[0]).filter(k=>res[0][k]!==res[1][k]); console.log(d.length?'DIFFERENT: '+d.join(', '):'EVERY PICTURE IDENTICAL'); await b.close(); process.exit(d.length?1:0); })();
