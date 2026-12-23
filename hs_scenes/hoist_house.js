const adv=`(function(){let n=0;while(Dialogue.active&&n++<40){Dialogue.advance();}})()`;
module.exports=async(page,T)=>{ await T.run(`devJumpRenownDone();`); await T.frames(40); await T.run(`Dialogue.close();Object.assign(G.flags,{p2_hl_registered:true,p2_hl_slip1:true,p2_hl_slip2:true,p2_hl_knotTold:true,p2_hl_knotMet:true,p2_hl_gearAsked:true,p2_hl_hoistBeam:true,p2_hl_moCalled:true});G.map=G.maps.hlroom_h8;G.mapName='hlroom_h8';lxSyncMode();G.state='play';G.frozen=false;placeHeroes(G.map);hlHoistScene();window.__pg=[];`);
 let last='',n=0,cnt={},spin=0; 
 for(let i=0;i<1500;i++){ await T.frames(6);
  const s=JSON.parse(await T.ev(`JSON.stringify({m:G.mapName,d:Dialogue.active?Dialogue.pages.map(p=>p.spkr+': '+p.text):null,i:G.hlPlay?G.hlPlay.i:-1,n:G.hlPlay?G.hlPlay.steps.length:0,w:G.hlPlay&&G.hlPlay.winch?G.hlPlay.winch.k:null,down:G.hlPlay&&G.hlPlay.winch?!!G.hlPlay.winch.down:null,a:G.hlAscent?G.hlAscent.ph:null,f:G.frozen})`));
  if(s.d){ console.log('SAY',s.d.join(' | ')); await T.run(adv); continue; }
  const k=s.m+'/'+s.i+'/'+s.a; cnt[k]=(cnt[k]||0)+1; if(k!==last){ console.log('AT',i,k,s.w); last=k; }
  if(s.w!=null && !s.down){ await T.run(`(function(){window.__a=(window.__a||0)+0; if(!window.__spin){window.__spin=setInterval(()=>{window.__a+=0.25;Input.touch.vec.x=Math.cos(window.__a);Input.touch.vec.y=Math.sin(window.__a);},16);}})()`); }
  if([3,8,14,20,26,32,40].includes(cnt[k])) await T.shot(String(n++).padStart(3,'0')+'_'+k.replace(/\//g,'_')+'_'+cnt[k]);
  if(s.i<0 && !s.a && !s.f && i>60) break; }
 console.log('END',await T.ev(`JSON.stringify([G.mapName,G.frozen,!!G.hlPlay,G.flags.p2_hl_moGone,G.flags.p2_hl_ascentShown,G.bram.x|0,G.bram.y|0,G.finn.x|0,G.finn.y|0])`)); };
