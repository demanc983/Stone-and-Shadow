/* v5.14.1: the medal ceremony, live - started as play starts it, at phone size, with its captions and score.
   Shots are of the PAGE (the captions are page text, not canvas). */
module.exports=async(page,T,out)=>{
  const at=async(vw,vh,tag)=>{ await page.setViewportSize({width:vw,height:vh}); await page.evaluate(()=>window.dispatchEvent(new Event('resize')));
    await T.run(`document.body.classList.add('playing'); if(el.overlay) el.overlay.classList.add('hidden'); try{ Sound.init&&Sound.init(); }catch(e){} Music.build(); Music.load();
      startGame(2); devJumpHighLine(); Dialogue.close(); G.map=G.maps.hlroom_council; G.mapName='hlroom_council'; lxSyncMode(); G.state='play'; Music.prep('medals');`);
    await T.wait(2500);
    await T.run(`G.flags.p2_hl_partEnd=false; startHlFinale();`); const t0=Date.now();
    await T.wait(3000);
    console.log(tag,'3s ->', await T.ev(`({T:G.hlFinale&&G.hlFinale.T, cur:Music.cur, pend:Music.pending, buf:!!Music.buffers.medals, dur:Music.buffers.medals&&Music.buffers.medals.duration, src:!!Music.src, ctx:Sound.ctx&&Sound.ctx.state})`), Date.now()-t0);
    for(const [t,n] of [[600,'cap1'],[1240,'medal'],[2050,'cap8'],[2450,'title']]){ await T.run(`G.hlFinale.T=${t};`); await T.wait(150);
      await page.screenshot({path:out+'_'+tag+'_'+n+'.png'}); }
    await T.run(`G.hlFinale.T=2660;`); await T.wait(1200);
    console.log(tag,'end ->', await T.ev(`({fin:!!G.hlFinale, cur:Music.cur, cap:el.filmCap.style.display, frozen:G.frozen, dlg:Dialogue.active, medals:G.flags.p2_hl_medals})`));
    await page.screenshot({path:out+'_'+tag+'_after.png'}); await T.run(`Dialogue.close();`); };
  await at(393,852,'port'); await at(852,393,'land');
};
