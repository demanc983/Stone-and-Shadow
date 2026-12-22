module.exports=async(page,T)=>{
  await T.run(`devJumpRenownDone();`); await T.frames(60);
  console.log('A', await T.ev(`JSON.stringify({ink:(G.map.objects.find(o=>o.kit==='inkpaw')||{}).vhidden, door:!!G.map.objects.find(o=>o.to==='highline')})`));
  await T.run(`const d=G.map.objects.find(o=>o.to==='highline'); enterDoor(d);`); await T.frames(10);
  console.log('B', await T.ev(`JSON.stringify({m:G.mapName, lxm:!!LXM, map:typeof LX_MAP!=='undefined'?LX_MAP:null, pend:G._hlInkOutPending, walk:G._hlInkWalk, st:G.state, dlg:Dialogue.active, hm:G.flags.hasHighMap, go:G._hlGreetOut})`));
  await T.frames(40); await T.shot('o1');
  console.log('C', await T.ev(`JSON.stringify({walk:G._hlInkWalk, st:G.state, dlg:Dialogue.active, txt:Dialogue.active&&Dialogue.pages[Dialogue.i].text})`));
  await T.frames(150); await T.shot('o2');
  console.log('D', await T.ev(`JSON.stringify({walk:G._hlInkWalk, st:G.state})`));
};
