require('./loader.js');
const T=globalThis.__T;
function drain(l){ let n=0; while(T.G.state==='dialog'&&n++<80) T.Dialogue.advance(); if(T.G.state==='dialog') throw new Error('dialogue never ended: '+l); }
T.startGame(2); T.devJumpHighLine(); T.Dialogue.active=false; T.G.state='play';
const F=T.G.flags; F.p2_hl_registered=true; F.p2_hl_hollowKey=true; F.p2_hl_metLongsight=true;
const g=T.G.maps.hlground, door=g.objects.find(o=>o.interact==='hlHollow'); T.setLXM(null); T.G.map=g; T.G.mapName='hlground'; T.G.state='play';
T.G.bram.x=door.tx*16; T.G.bram.y=(door.ty+1)*16; T.G.finn.x=door.tx*16+10; T.G.finn.y=(door.ty+1)*16; T.G.bram.dir='up';
console.log('label at door', T.actionLabelFor(T.G.bram));
T.doInteract(T.G.bram,door); const pg=(T.getDialogue().pages||[]).map(p=>p.spkr+': '+p.text); console.log(pg.join('\n')); drain('door');
console.log('map', T.G.mapName);
const walk=require('./hwwalk.js');
try{ const log=walk(T,drain); console.log('PRESSES', log.filter(l=>!/^NEXT/.test(l)).length); console.log(log.join("\n")); }
catch(e){ console.log('FAIL', e.message); }
console.log('wisdom', F.p2_hl_chWisdom, 'map', T.G.mapName, 'ascent', T.G.hlAscent&&T.G.hlAscent.mode);
// the ride up
const said=[]; let n=0;
while(T.G.hlAscent && n++<2000){ if(T.G.state==='dialog'){ const D=T.getDialogue(); for(const p of D.pages||[]) said.push(p.spkr+': '+p.text); drain('ascent'); continue; } T.hlAscentFrame(); }
console.log([...new Set(said)].join('\n'));
console.log('ascent done', !T.G.hlAscent, 'summoned', !!F.p2_hl_summoned, 'objective', T.el.objText&&T.el.objText.textContent);
// back down into the healed hollow
const g2=T.G.maps.hlground; T.setLXM(null); T.G.map=g2; T.G.mapName='hlground'; T.G.state='play';
T.doInteract(T.G.bram,door); drain('door2'); T.hlHollowFrame(); console.log('re-enter', T.G.mapName, 'next', T.hwNext(), 'label', T.actionLabelFor(T.G.finn));
