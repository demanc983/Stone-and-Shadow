/* hs_make.js — splice game.js into a copy of index.html with a window.__T2 hook appended inside the
   closure (before the final `})();`), so Playwright can poke at the game's innards.
   Usage: node hs_make.js <game.js> <index.html> <out.html> */
'use strict';
const fs=require('fs');
const [,, GJS, IDX, OUT]=process.argv;
const html=fs.readFileSync(IDX,'utf8');
let g=fs.readFileSync(GJS,'utf8');
const hook=`
;window.__T2={ ev:(s)=>eval(s), get G(){return G;}, startGame, devJumpHighLine, shot:()=>document.getElementById('game').toDataURL() };
`;
const end=g.lastIndexOf('})();');
g=g.slice(0,end)+hook+g.slice(end);
const re=/(<script[^>]*>)([\s\S]*?)(<\/script>)/g; let n=0;
const out=html.replace(re,(m,a,b,c)=>{ if(b.indexOf("GAME_VERSION='")<0) return m; n++; return a+'\n'+g+'\n'+c; });
if(n!==1) throw new Error('expected one GAME_VERSION script, got '+n);
fs.writeFileSync(OUT,out);
console.log('wrote',OUT,out.length);
