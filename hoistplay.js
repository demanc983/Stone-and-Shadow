'use strict';
/* v5.14.7 - plays whatever the Hoist House is playing (G.hlPlay) and the ride outside (G.hlAscent), for real:
   every box is read and closed, and the winch is wound by going round and round on the stick.
   opt.on(pages) sees each box; opt.until(T) stops early; opt.each(T) every frame. Returns the boxes. */
module.exports=function(T,opt){ opt=opt||{}; const said=[]; let a=0, n=0; const v=T.getInput().touch.vec;
  while(n++<(opt.max||9000)){
    if(opt.until && opt.until(T)) break;
    if(T.G.state==='dialog'){ const p=T.getDialogue().pages||[]; said.push(p.map(x=>x.spkr+': '+x.text).join(' | ')); if(opt.on) opt.on(p); let g=0; while(T.G.state==='dialog' && T.getDialogue().pages===p && g++<60) T.Dialogue.advance(); continue; }
    const A=T.G.hlAscent, P=T.G.hlPlay; if(opt.each) opt.each(T);
    if(A && A.mode!=='wake'){ v.x=v.y=0; if(A.ph==='pick' && !opt.noPick && T.lxActLabel()==='PICK') T.lxAct(); T.hlAscentFrame(); }   // v5.15.2: he picks the flower
    else if(P){ if(P.winch && !P.winch.down && !opt.still){ a+=0.24*(opt.way||1); v.x=Math.cos(a); v.y=Math.sin(a); } else v.x=v.y=0; T.updateHlPlay(); }
    else break; }
  v.x=v.y=0; said.frames=n; return said; };
