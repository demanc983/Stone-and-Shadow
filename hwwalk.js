/* hwwalk.js (v5.13.0) — the Founders' Hollow, played as a child would: SWITCH to the right boy, POWER
   when the job needs it, WALK (breadth-first over the tiles, every step checked walkable) to a tile
   beside the job, and press the button - onAction, exactly as the ACT button does. It follows the
   room's own glow (hwNext), so it proves the next job is always reachable and always pressable,
   root after root, until the last is watered and the stove is lit (v5.15.0). Shared by wiswalk (and so by the
   sweeps, the harness and play10). Returns a log of every press. */
module.exports=function(T, drain, opts){
  opts=opts||{}; const log=[]; const fail=(m)=>{ throw new Error('hollow: '+m+'\n'+log.slice(-12).join('\n')); };
  const G=()=>T.G, F=()=>T.G.flags, m=()=>T.G.maps.hlhollow, TILE=16;
  let guardS=0; const settle=()=>{ guardS=0; for(let i=0;i<80;i++){ if(T.G.state==='dialog'){ drain('the hollow'); continue; }
      if(T.G.dig){ T.tickDig(); continue; } if(T.G.hwRoll||T.G.hwPour||T.G.hwWake){ T.G.time++; T.hlHollowFrame(); if(++guardS<4000) i--; continue; } break; } };
  const frame=(n)=>{ for(let i=0;i<(n||1);i++){ T.G.time=(T.G.time||0)+1; T.hlHollowFrame(); T.updateDowned(); settle(); } };
  const tileOf=h=>({x:(h.x+8)/TILE|0, y:(h.y+13)/TILE|0});
  const free=(x,y,who)=>{ if(T.tileBlocked(m(),x,y)) return false; const o=other(who); const t=tileOf(o); return !(t.x===x&&t.y===y); };
  const other=who=>who==='bram'?T.G.finn:T.G.bram;
  /* walk a boy to (x,y) over walkable tiles, one tile at a time */
  const walkTo=(who,x,y)=>{ const h=T.G[who], s=tileOf(h); if(s.x===x&&s.y===y) return true;
    const key=(a,b)=>a+','+b, prev={}, q=[[s.x,s.y]]; prev[key(s.x,s.y)]=null; let found=false;
    while(q.length){ const [cx,cy]=q.shift(); if(cx===x&&cy===y){ found=true; break; }
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=cx+dx, ny=cy+dy, k=key(nx,ny); if(k in prev) continue;
        if(!free(nx,ny,who)) continue; prev[k]=[cx,cy]; q.push([nx,ny]); } }
    if(!found) return false;
    const path=[]; for(let c=[x,y]; c; c=prev[key(c[0],c[1])]) path.unshift(c);
    for(const [px,py] of path.slice(1)){ h.x=px*TILE; h.y=py*TILE-1; frame(1); }   // each step lands on a walkable tile
    return true; };
  const beside=(who,x,y)=>{ /* the nearest walkable tile next to (x,y), the job's own tile first if it is walkable */
    const h=T.G[who], s=tileOf(h), c=[]; if(!T.tileBlocked(m(),x,y)) c.push([x,y]);
    for(const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]]) c.push([x+dx,y+dy]);
    c.sort((a,b)=>(Math.abs(a[0]-s.x)+Math.abs(a[1]-s.y))-(Math.abs(b[0]-s.x)+Math.abs(b[1]-s.y)));
    for(const [cx,cy] of c){ if(!free(cx,cy,who)) continue; if(walkTo(who,cx,cy)) return [cx,cy]; }
    return null; };
  const face=(h,x,y)=>{ const t=tileOf(h), dx=x-t.x, dy=y-t.y; if(dx||dy) h.dir=Math.abs(dx)>=Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down'); };
  const play=(who)=>{ if(T.G.active!==who){ T.G.active=who; T.G._hwStay=true; log.push('SWITCH to '+who); } return T.G[who]; };
  const power=(h)=>{ if(h.powT>60) return; let n=0; while(h.powT>0 && n++<80) frame(1); n=0; while(h.powCd>0 && n++<400) frame(1); T.onPower(h); log.push('POWER '+h.kind); if(!(h.powT>0)) fail('power did not start for '+h.kind); };
  const press=(h,want)=>{ const lab=T.actionLabelFor(h); log.push(h.kind+' '+lab+(want?' (want '+want+')':''));
    if(want && lab!==want) fail('expected '+want+' but the button said '+lab+' at '+JSON.stringify(tileOf(h)));
    T.onAction(h); settle(); return lab; };
  /* in through the door, both boys at it */
  if(T.G.mapName!=='hlhollow') fail('not in the Hollow');
  settle(); frame(2); settle();
  let guard=0;
  while(!F().p2_hl_hwDone && guard++<220){
    const n=T.hwNext(); if(!n) break; log.push('NEXT '+JSON.stringify(n));
    const who = n.who==='either' ? (opts.either||'finn') : n.who;
    const h=play(who); const [x,y]=n.at;
    if(n.what==='lamp'){ if(!beside(who,x,y)) fail('cannot reach a lamp'); face(h,x,y); power(h); press(h,'LIGHT'); frame(2); continue; }
    if(n.what==='pack'){ if(!walkTo(who,x,y)) fail('cannot walk the bed'); frame(2); continue; }
    if(n.what==='water'){ /* walk the full can over the bed */ if(!walkTo(who,x,y)) fail('cannot walk the can over the bed'); frame(2); continue; }
    if(n.what==='haul'){ if(!beside('bram',x,y)) fail('cannot reach the root'); power(h); press(h,'LIFT');
      const H=T.HW.home[n.k]; if(!beside('bram',H[0],H[1])) fail('cannot carry the root to its bed'); frame(1); press(h,'LAY');
      if(!F().p2_hl_hw[n.k].laid) fail('the root did not go in'); continue; }
    if(!beside(who,x,y)) fail('cannot reach '+n.what+' at '+x+','+y);
    face(h,x,y);
    const need={smash:'SMASH',roll:'ROLL',beam:'LIFT',fall:'SMASH',dig:'DIG',channel:'DIG',shovel:'TAKE',can:'TAKE',fill:'FILL',stove:'LIGHT'}[n.what];
    if(n.what==='fill'){ let k=0; while(T.hwFill()<1 && k++<400) frame(1); }
    if(n.what==='roll'||n.what==='beam'||n.what==='fall'||n.what==='stove') power(h);
    press(h,need);
    if(n.what==='roll'){ let k=0; while(T.G.hwRoll && k++<200) frame(1); settle(); }
    frame(2);
  }
  /* the last of the water has to get up the root; then the grey goes from the trunk, and that is all - no cut away */
  let k=0; while((!F().p2_hl_hwDone || T.G.hwWake || T.G.state==='dialog') && k++<1500){ T.G.time++; T.hlHollowFrame(); settle(); }
  if(!F().p2_hl_hwDone) fail('the Hollow was never mended');
  if(T.G.mapName!=='hlhollow' || T.G.frozen) fail('they should still be in the Hollow, free to walk out');
  if(F().p2_hl_chWisdom) fail('the Trial is Inkpaw\u2019s to declare, up on the planks');
  return log;
};
