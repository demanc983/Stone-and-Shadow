'use strict';
/* v5.15.0 - Inkpaw on the Sky Tree's deck, played: the boys come out on to the planks by the Hoist House, he hurries
   over and says his piece (Strength entered; or the harvest, and Wisdom). If he sends them up the winch, up they go,
   and out again to him. Shared by wiswalk, the sweeps, the harness and play10. Returns what he said. */
module.exports=function(T, drain, opts){ opts=opts||{}; const said=[], PLAY=require('./hoistplay.js'), fail=m=>{ throw new Error('deck: '+m); };
  const out=()=>{ T.setLXM(null); T.G.map=T.G.maps.highline; T.G.mapName='highline'; T.G.state='play'; T.Dialogue.active=false; T.G.frozen=false; T.G._hlInkMeet=null; T.G._hlGreetOut=null; T.G._hlSlipWalk=null; T.lxSyncMode();
    const h8=T.LX_HUTS.find(h=>h.id==='h8'), d=T.LX_hutDoor(h8); for(const [h,ox] of [[T.G.bram,-8],[T.G.finn,10]]){ h.x=d.x+ox; h.y=d.y+4; } T.lxFrame(); };
  const meet=()=>{ let n=0; while(T.hlInkWant() && T.hlInkWant()!=='wait' && n++<1500){ T.G.time++;
      if(T.G.state==='dialog'){ said.push((T.getDialogue().pages||[]).map(p=>p.spkr+': '+p.text).join(' | ')); if(opts.on) opts.on(T.getDialogue().pages); drain('Inkpaw on the deck'); continue; } T.lxFrame(); T.hlInkMeetFrame(); }
    let k=0; while(T.G.state==='dialog'&&k++<5){ said.push((T.getDialogue().pages||[]).map(p=>p.spkr+': '+p.text).join(' | ')); if(opts.on) opts.on(T.getDialogue().pages); drain('Inkpaw on the deck'); }
    if(T.hlInkWant() && T.hlInkWant()!=='wait') fail('Inkpaw never came over'+(process.env.DBG?' '+JSON.stringify([T.hlInkWant(),T.G.state,!!T.G._hlSlipWalk,!!T.G._hlGreeting,!!T.G._hlGreetOut,T.G._hlInkMeet&&T.G._hlInkMeet.ph,!!T.G.hlPlay,T.G.mapName,!!T.getLXM()]):'')); if(T.G.frozen) fail('Inkpaw never let them go'); };
  if(!T.hlInkWant()) return said;
  out(); meet();
  if(T.hlInkWant()==='wait'){ T.setLXM(null); T.G.map=T.G.maps.hlroom_h8; T.G.mapName='hlroom_h8'; T.G.state='play'; T.placeHeroes(T.G.map);
    T.hlHoistScene(); if(T.G.state!=='dialog') fail('Strongknot did not offer the winch'); T.Dialogue.active=false; T.G.state='play'; if(!T.hlRideAgain()) fail('the winch would not turn');
    PLAY(T,{on:p=>{ said.push(p.map(x=>x.spkr+': '+x.text).join(' | ')); if(opts.on) opts.on(p); }}); out(); meet(); }
  if(T.hlInkWant()) fail('Inkpaw still has something to say');
  { let n=0; while(T.G._hlInkWalk && n++<4000){ T.G.time++; T.hlInkWalkFrame(); } if(T.G._hlInkWalk) fail('Inkpaw never got home'); T.G._deckCrowd=null; }      // he goes home, and the boys leave the deck behind
  return said; };
