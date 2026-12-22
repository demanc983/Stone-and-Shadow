'use strict';
/* v5.10.14: THE HAUL, WALKED. Every earlier sweep won Strength by calling hlBeamHaul(T.G.bram)
   directly, which is how the beam sat unreachable for eleven builds. This drives it the way a
   child does: ride/arrive at the foot of the lift, be refused at the trees, hear Strongknot,
   fell the old haul road, walk to the beam, LIFT, carry it east (dropping it every time the
   Stone runs out and waiting for the amulet), CALL, LOAD, ride up, and meet Strongknot on the
   boards. It moves the boys with moveHero and ticks updateDowned, so the timers are real. */
module.exports=function(T, drain, log, opts){
  opts=opts||{};
  const F=()=>T.G.flags, TILE=16;                                    // never capture T.G: applySave replaces it
  const M=()=>T.G.maps.hlground;                                     // read fresh: a reload mid-run swaps the map object
  const B=()=>T.G.bram, Fi=()=>T.G.finn;
  const fail=(msg)=>{ throw new Error('haul: '+msg); };
  const tick=()=>{ T.updateDowned(); try{ T.hlGroundFrame(M()); }catch(e){} };
  const tileOf=(h)=>T.heroTile(h);
  const solidTreeAt=(x,y)=>{ const o=M().objAt(x,y); return (o&&o.kind==='tree'&&o.solid&&!o.gone)?o:null; };
  const passable=(x,y)=>{ if(x<0||y<0||x>=M().w||y>=M().h||M().s[y][x]) return false; const o=M().objAt(x,y); if(!o) return true; if(o.kind==='tree') return true; return !o.solid; };
  const face=(h,dx,dy)=>{ h.dir = Math.abs(dx)>=Math.abs(dy) ? (dx<0?'left':'right') : (dy<0?'up':'down'); };
  /* Dijkstra over tiles: a standing tree costs extra, so the route fells as few as it can */
  const route=(from,to,noTrees)=>{
    const key=(x,y)=>x+','+y, dist=new Map(), prev=new Map(), open=[[0,from.x,from.y]];
    dist.set(key(from.x,from.y),0);
    while(open.length){
      open.sort((a,b)=>a[0]-b[0]); const [d,x,y]=open.shift();
      if(x===to.x&&y===to.y) break;
      if(d>dist.get(key(x,y))) continue;
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy;
        if(!passable(nx,ny)) continue; if(noTrees && solidTreeAt(nx,ny)) continue;
        const c=d+1+(solidTreeAt(nx,ny)?6:0), k=key(nx,ny);
        if(c<(dist.has(k)?dist.get(k):1e9)){ dist.set(k,c); prev.set(k,key(x,y)); open.push([c,nx,ny]); } }
    }
    if(!dist.has(key(to.x,to.y))) return null;
    const out=[]; let k=key(to.x,to.y); while(k!==key(from.x,from.y)){ const [x,y]=k.split(',').map(Number); out.unshift({x,y}); k=prev.get(k); }
    return out;
  };
  const powerUp=(h)=>{ let n=0; while(h.powCd>0 && n++<2000) tick(); T.onPower(h); if(h.powT<=0) fail('POWER would not start (powers='+F().powers+', cd='+h.powCd+')'); };
  const stepInto=(h,t,carry)=>{
    /* walk one tile: fell the tree in it first if there is one (Axel's job), then move in */
    const tr=solidTreeAt(t.x,t.y);
    if(tr){ if(h!==B()) fail('Arlo cannot fell trees'); const ht=tileOf(h); face(h,t.x-ht.x,t.y-ht.y);
      if(h.powT<=0) powerUp(h);
      let n=0; while(!tr.gone && n++<6){ T.doAttack(h,false); if(T.G.state==='dialog') drain('felling'); }
      if(!tr.gone) fail('tree at '+t.x+','+t.y+' would not fall'); rep.felled++; }
    const gx=t.x*TILE, gy=t.y*TILE; let n=0;
    let stall=0, px=h.x, py=h.y;
    while((Math.abs(h.x-gx)>0.6||Math.abs(h.y-gy)>0.6) && n++<400){
      const dx=gx-h.x, dy=gy-h.y, d=Math.hypot(dx,dy);
      T.moveHero(M(),h,dx/d,dy/d); tick();
      if(carry && !F().p2_hl_beamCarry) return 'dropped';           // the Stone ran out: the beam is down
      if(T.G.state==='dialog') drainRec('walking');
      /* a hero box can jam on a corner: if he is on the target tile and stops moving, that is arrival */
      if(Math.hypot(h.x-px,h.y-py)<0.05){ stall++; const ht=tileOf(h); if(stall>4 && ht.x===t.x && ht.y===t.y) break; } else stall=0;
      px=h.x; py=h.y; }
    if(n>=400) fail('stuck walking to '+t.x+','+t.y+' (at '+h.x.toFixed(1)+','+h.y.toFixed(1)+' downed='+h.downed+' state='+T.G.state+' blockedAhead='+T.tileBlocked(M(),t.x,t.y)+' obj='+((M().objAt(t.x,t.y)||{}).kind)+')');
    return 'ok';
  };
  const walkTo=(h,tx,ty,carry)=>{
    let guard=0;
    while(guard++<40){
      T.hlBeamSync(M());                                            // the beam is where the flags say - plan round it
      const from=tileOf(h); if(from.x===tx&&from.y===ty) return 'ok';
      const path=route(from,{x:tx,y:ty},h!==B());
      if(!path){ const blocked=[]; for(const o of M().objects){ if(o.gone||!o.solid) continue; if(o.ty>=10&&o.ty<=31&&o.tx>=19) blocked.push(o.kind+'#'+(o.id||'')+'@'+o.tx+','+o.ty); }
        fail('no route from '+from.x+','+from.y+' to '+tx+','+ty+' (lead='+(h===B()?'Axel':'Arlo')+') - solid east of the gate: '+(blocked.join(' ')||'none')); }
      for(const t of path){ const r=stepInto(h,t,carry); if(r==='dropped') return 'dropped'; }
    }
    fail('walkTo looped');
  };
  const beam=()=>M().objects.find(o=>o.id==='hlbeam');
  const apron=()=>{ const c=[[22,13],[21,13],[23,13],[22,12],[21,12],[23,12]].find(([x,y])=>passable(x,y)&&!(M().objAt(x,y)&&M().objAt(x,y).solid));
    if(!c) fail('the lift apron is blocked solid'); return {x:c[0],y:c[1]}; };
  const rep={efforts:0, felled:0, drops:0, said:[]};
  const pages=()=>(T.Dialogue.pages||[]).map(p=>p.text).join(' | ');
  const drainRec=(l)=>{ if(T.G.state==='dialog') rep.said.push(pages()); drain(l); };

  /* 0. on the forest floor, on the game's own loop */
  T.setLXM&&T.setLXM(null); T.G.map=M(); T.G.mapName='hlground'; T.G.state='play'; T.G.frozen=false; T.G.hlRide=null;
  F().powers=true; T.G.active='bram';
  { const e=T.hlgEntry(); B().x=e.x; B().y=e.y; Fi().x=e.x+14; Fi().y=e.y+2; }
  for(const h of [B(),Fi()]){ h.downed=false; h.powT=0; h.powCd=0; h.powScale=1; h.invisible=false; h.diveT=0; h.climbT=0; h.swimming=false; h.carrying=null; h.attack=0; }
  T.G.frozen=false; T.G.arrival=null; T.G.held=null; T.G.cutscene=null;
  if(T.getLXM&&T.getLXM()) fail('the forest floor is still in LX mode');
  /* a previous run in the same world may have left the beam lying anywhere on the floor; the
     flags are fresh, so put the object back where the builder had it before driving the haul */
  { const b=beam(); if(b && !F().p2_hl_beamCarry && !F().p2_hl_beamInCar && !F().p2_hl_hoistBeam){
      const B0=T.HLG.beam; b.tx=B0[0]; b.ty=B0[1]; b.baseY=(B0[1]+1)*TILE; b.gone=false; b.carried=false;
      let i=1; for(const o of M().objects){ if(o.id!=='hlbeamB') continue; o.tx=B0[0]+i; o.ty=B0[1]; o.baseY=(B0[1]+1)*TILE; o.gone=false; o.placed=true; i++; } } }

  /* 1. the lift bottom: Axel notices the gap */
  if(!F().p2_hl_haulRoadSeen){
    /* v5.11.1 (Christopher #1): at the JUNCTION now, and the camera looks first - Axel speaks once
       it is there, so the box opens a hundred-odd camTarget calls after the stop */
    walkTo(B(),22,23,false); Fi().x=23*TILE; Fi().y=23*TILE;
    for(let i=0;i<40 && !F().p2_hl_haulRoadSeen; i++) tick();
    for(let i=0;i<300 && T.G.state!=='dialog'; i++) T.camTarget();
    if(T.G.state==='dialog') drainRec('haul road seen');
    { let k=0; while(T.G.hlPathPoint && k++<400) T.camTarget(); }
    if(!F().p2_hl_haulRoadSeen) fail('nobody remarked on the haul road at the lift bottom');
    if(!rep.said.some(t=>/looks like a path/.test(t))) fail('the remark was not about the path: '+rep.said.join(' // ')); }

  /* 2. felling before Strongknot has spoken is refused */
  if(!F().p2_hl_haulRoadKnown){
    walkTo(B(),19,26,false); B().dir='left'; powerUp(B());
    const gate=solidTreeAt(18,26); if(!gate) fail('no gate tree at 18,26');
    T.doAttack(B(),false);
    if(gate.gone) fail('a tree fell before Strongknot named the haul road');
    if(T.G.state!=='dialog') fail('no refusal when felling too early');
    const said=(T.Dialogue.pages||[]).map(p=>p.text).join(' | '); if(!/not try that way yet/.test(said)) fail('wrong refusal: '+said);
    drain('not yet');
    if(opts.sayStrongknot) opts.sayStrongknot(); else F().p2_hl_haulRoadKnown=true;
    if(!F().p2_hl_haulRoadKnown) fail('Strongknot did not name the haul road');
    B().powT=0; B().powCd=0; }

  /* 3. down the old haul road to the beam, felling the way */
  const b0=beam(); if(!b0||b0.gone) fail('the beam is not on the floor');
  walkTo(B(),b0.tx-1,b0.ty,false); B().dir='right';
  walkTo(Fi(),b0.tx-1,b0.ty+1,false);
  if(T.actionLabelFor(B())!=='LIFT') fail('button at the beam reads '+T.actionLabelFor(B())+', not LIFT');
  B().powT=0; T.doInteract(B(),b0); if(T.G.state==='dialog'){ const said=(T.Dialogue.pages||[]).map(p=>p.text).join(' '); if(!/[Ss]tone/.test(said)) fail('no power, but no refusal'); drain('no stone'); }
  if(F().p2_hl_beamCarry) fail('the beam lifted without the Stone');
  powerUp(B()); T.doInteract(B(),b0); drain('the lift'); rep.efforts++;
  if(!F().p2_hl_beamCarry) fail('LIFT did not put the beam on his shoulder');
  if(!F().p2_hl_medalFound||!F().p2_hl_gearOld) fail('medal/cog not found under the beam');
  if(!b0.gone) fail('lifted beam still on the floor');
  if(F().p2_hl_hoistBeam) fail('hoistBeam set at the lift - it is DELIVERED, not lifted');

  /* 4. east to the lift, dropping and lifting as the Stone comes and goes */
  let guard=0;
  while(guard++<30){
    const r=walkTo(B(),apron().x,apron().y,true);
    if(r==='ok') break;
    rep.drops++; const b=beam(); if(!b||b.gone) fail('dropped, but the beam is nowhere');
    if(M().s[b.ty][b.tx]) fail('beam dropped on a wall tile '+b.tx+','+b.ty);
    if(opts.reloadMidCarry && rep.drops===1){ opts.reloadMidCarry(); }
    /* back beside it and up again */
    const bt=beam(); const ht=tileOf(B());
    const adj=[[bt.tx-1,bt.ty],[bt.tx,bt.ty-1],[bt.tx,bt.ty+1],[bt.tx+1,bt.ty]].find(([x,y])=>passable(x,y)&&!solidTreeAt(x,y)&&!(M().objAt(x,y)&&M().objAt(x,y).solid));
    if(!adj) fail('no free tile beside the dropped beam');
    if(!(ht.x===adj[0]&&ht.y===adj[1])) walkTo(B(),adj[0],adj[1],false);
    face(B(),bt.tx-adj[0],bt.ty-adj[1]);
    powerUp(B()); T.doInteract(B(),bt); if(T.G.state==='dialog') drain('up again'); rep.efforts++;
    if(!F().p2_hl_beamCarry) fail('could not lift the beam again');
  }
  if(!F().p2_hl_beamCarry) fail('reached the lift without the beam');
  Fi().x=21*TILE; Fi().y=13*TILE;                                     // the follower is placed, not walked: every frame walked is a frame of Axel's Stone

  /* 5. CALL, LOAD, ride */
  T.hlBeamSync(M());
  const post=M().objects.find(o=>o.interact==='hlcall');
  if(!F().p3_liftOpen){ B().x=(post.tx-1)*TILE; B().y=post.ty*TILE; B().dir='right';
    if(T.actionLabelFor(B())!=='CALL') fail('button at the post reads '+T.actionLabelFor(B())+' while carrying');
    T.onAction(B());
    /* v5.10.14d: pulling the banana runs the animation - the car down the shaft, then the doors.
       Carrying the beam, it stops at the open door so it can go in first. */
    if(!T.G.hlLift) fail('the banana did not start the lift animation');
    let nc=0; while(T.G.hlLift && nc++<1200) T.updateHlLift();
    if(T.G.hlLift) fail('the car never finished coming down');
    if(T.G.mapName!=='hlground') fail('the lift carried them off with the beam still on his shoulder');
    drain('call'); if(!F().p3_liftOpen) fail('the banana did not open the lift'); }
  B().x=22*TILE; B().y=12*TILE; B().dir='up';
  if(T.actionLabelFor(B())!=='LOAD') fail('button at the open lift reads '+T.actionLabelFor(B())+', not LOAD');
  T.onAction(B()); const loadSaid=(T.Dialogue.pages||[]).map(p=>p.text).join(' '); drain('load');
  if(!/roll straight out/.test(loadSaid)) fail('Arlo did not say it would roll out: '+loadSaid);
  if(!F().p2_hl_beamInCar||F().p2_hl_beamCarry) fail('LOAD did not put the beam in the car');
  const door=M().objects.find(o=>o.kind==='door'&&o.hlLift);
  T.enterDoor(door);
  if(!T.G.hlLift && !T.G.hlRide) fail('the lift did not start');
  let n=0; while(T.G.hlLift && n++<1500) T.updateHlLift();          // boarding, the doors, and the climb
  if(T.G.hlLift) fail('the lift never finished the climb');
  n=0; while(T.G.hlRide && n++<600) T.updateHlRide();
  if(T.G.hlRide) fail('the ride never landed');
  if(T.G.mapName!=='highline') fail('landed on '+T.G.mapName);
  if(!T.getLXM()||T.getLXMap()!=='village') fail('the boards are not in LX village mode after the ride');
  

  /* 6. Strongknot meets it on the boards */
  T.LX_LIFT2.st='idle';                                              // the arrival and step-out are the module's own; skip them headlessly
  n=0; while(T.G.state!=='dialog' && n++<120) T.hlKnotFrame();
  if(T.G.state!=='dialog') fail('Strongknot never spoke at the platform');
  if(!T.G._hlKnot||T.G._hlKnot.ph!=='talk') fail('no Strongknot on the boards during her lines');
  const ksaid=(T.Dialogue.pages||[]).map(p=>p.text).join(' | ');
  if(!/waited so long for that beam/.test(ksaid)) fail('wrong lines at the platform: '+ksaid);   // v5.10.17: the motif halved
  drain('strongknot at the platform');
  if(!F().p2_hl_hoistBeam||F().p2_hl_beamInCar) fail('the beam was not delivered');
  n=0; while(T.G._hlKnot && n++<400) T.hlKnotFrame();
  if(T.G._hlKnot) fail('Strongknot never left the boards');
  return rep;
};
