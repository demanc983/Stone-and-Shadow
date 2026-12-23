/* wiswalk.js — the Wisdom Trial, walked as a player would: the door, Inkpaw's record, both
   refusals, the village's one name, Longsight follows them into the chamber and the halves are handed to her there (v5.12.5a), the
   key, the descent, and (v5.13.0) the roots healed, root by root, as a child would. Shared by the sweeps, the harness and play10. */
module.exports=function(T, drain, opts){
  opts=opts||{}; const F=()=>T.G.flags; const say=opts.say||((k)=>T.hlSay(k)||[]); const fail=(m)=>{ throw new Error('wisdom: '+m); };
  const door=()=>{ const g=T.G.maps.hlground, h=g.objects.find(o=>o.interact==='hlHollow'); T.setLXM(null); T.G.map=g; T.G.mapName='hlground'; T.G.state='play'; T.Dialogue.active=false;
    T.G.bram.x=h.tx*16; T.G.bram.y=(h.ty+1)*16; T.G.finn.x=h.tx*16+12; T.G.finn.y=(h.ty+1)*16; T.G.bram.dir='up';   // v5.13.0: the key turns for both boys together
    T.doInteract(T.G.bram,h); const t=(T.getDialogue().pages||[]).map(p=>p.text).join(' '); drain('the hollow door'); return t; };
  door(); if(!F().p2_hl_keyTold) fail('the door did not name the errand');
  /* a first meeting or a fanfare can come first, as in play: up to three talks for each beat */
  const until=(k,test,what)=>{ for(let i=0;i<3&&!test();i++) say(k); if(!test()) fail(what); };
  until('inkpaw', ()=>F().p2_hl_keyRecord, 'Inkpaw never read the record');
  const order=opts.order||['greybrow','muddyleaf'];
  for(const k of order) until(k, ()=>(k==='greybrow'?F().p2_hl_keyGreyAsked:F().p2_hl_keyMuddyAsked), k+' did not refuse');
  if(opts.ask!==false){ for(const k of (opts.askers||['downfeather'])) say(k); }
  /* v5.12.5a (Christopher #3-#9): Inkpaw - little hope, but Longsight; both claimants say yes to her; she follows the
     boys into the chamber and the halves are handed over there, one at a time */
  until('inkpaw', ()=>F().p2_hl_keyTrust, 'Inkpaw never named Longsight');
  if(opts.ask!==false){ for(const k of (opts.askers||['downfeather'])) say(k); }
  for(const k of order) until(k, ()=>(k==='greybrow'?F().p2_hl_greyLS:F().p2_hl_muddyLS), k+' did not agree to Longsight');
  until('longsight', ()=>F().p2_hl_lsFollow, 'Longsight did not agree to hold the halves');
  { const cm=T.G.maps.hlroom_council; T.setLXM(null); T.G.map=cm; T.G.mapName='hlroom_council'; T.G.state='play'; T.Dialogue.active=false; T.hlLsCouncilStart();
    let n=0; while(T.G._lsC && n++<6000){ if(T.G.state==='dialog') drain('the chamber'); else T.hlLsCouncilTick(cm); }
    if(T.G._lsC) fail('the chamber scene never ended'); }
  if(!F().p2_hl_hollowKey) fail('the key was never joined');
  if(!T.packCatalog().some(i=>i.id==='founderskey')) fail('the key is not in the pack');
  if(!/USE it/.test(door())||T.G.mapName==='hlhollow') fail('the door does not say to USE the key');      // v5.15.0: the key is used, from the pack
  T.hlKeyUse(); { let n=0; while(T.G.hlDoor&&n++<900){ if(T.G.state==='dialog') fail('they were to walk in without a word'); T.updateHlDoor(); } } if(T.G.mapName!=='hlhollow') fail('the door did not open with the key');
  /* v5.13.0 (Christopher): the mirrors are gone - the roots are healed, played as a child would (hwwalk) */
  const m=T.G.maps.hlhollow;
  try{ require('./hwwalk.js')(T, drain, opts); }catch(e){ fail(process.env.HWLOG?e.message:e.message.split('\n')[0]); }
  if(!F().p2_hl_hwDone||F().p2_hl_chWisdom) fail('healing the roots did not finish the Hollow, and only the Hollow');
  T.setLXM(null); T.G.map=m; T.G.mapName='hlhollow'; T.G.state='play'; T.Dialogue.active=false;
  const back=m.objects.find(o=>o.kind==='door'&&o.to); T.Dialogue.active=false; T.enterDoor(back); if(T.G.mapName!=='hlground') fail('the way out did not reach the floor');
  const heard=require('./deckwalk.js')(T, drain, opts); if(!F().p2_hl_chWisdom) fail('Inkpaw never entered Wisdom'); if(!/HARVESTING/.test(heard.join(' '))) fail('nobody said the tree is harvesting');
  return true;
};
