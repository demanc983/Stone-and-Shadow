'use strict';
/* v5.14.3 - THE PUBLISHED FILE. index.html here is the readable page (game.js spliced in); this writes dist/index.html, the
   same game with nothing but notes, spacing and unreachable functions taken out, and dist/game.min.js for the suites
   (GAME_RUN=dist/game.min.js). Names are NOT shortened: saves, tests and error messages read exactly as before.
   The last line of the script carries the sha256 of the game.js it was built from:  node build_dist.js --check <page.html> */
const fs=require('fs'), cr=require('crypto'), path=require('path');
const need=n=>{ for(const p of ['/opt/npm-tools/node_modules/','/opt/node-tools/node_modules/','']) try{ return require(p+n); }catch(e){} throw new Error('missing '+n); };
const src=fs.readFileSync('game.js','utf8').trim(), sha=cr.createHash('sha256').update(src).digest('hex');
if(process.argv[2]==='--check'){ const ok=fs.readFileSync(process.argv[3],'utf8').includes('//game.js '+sha); console.log('live file built from this game.js:',ok); process.exit(ok?0:1); }
const acorn=need('acorn');
const ast=acorn.parse(src,{ecmaVersion:'latest'});
const find=n=>{ if(!n||typeof n!=='object') return null; if((n.type==='FunctionExpression'||n.type==='ArrowFunctionExpression')&&n.body.body&&n.body.body.length>500) return n.body.body;
  for(const k in n){ const v=n[k]; for(const x of Array.isArray(v)?v:[v]) if(x&&x.type){ const r=find(x); if(r) return r; } } return null; };
const body=find(ast); if(!body) throw new Error('engine closure not found');
/* every identifier a node mentions, whatever scope it is in - errs on the side of KEEPING */
const ids=(n,o)=>{ if(!n||typeof n!=='object') return o; if(Array.isArray(n)){ n.forEach(x=>ids(x,o)); return o; } if(n.type==='Identifier'){ o.add(n.name); return o; }
  for(const k in n) if(n[k]&&typeof n[k]==='object') ids(n[k],o); return o; };
const fns=new Map(), live=new Set(), q=[];
for(const st of body){ if(st.type==='FunctionDeclaration'){ if(fns.has(st.id.name)) throw new Error('declared twice: '+st.id.name); fns.set(st.id.name,{st,r:ids([st.params,st.body],new Set())}); } else ids(st,new Set()).forEach(x=>q.push(x)); }
for(const f of ['loader.js','harness.js','v51014check.js','play10.js','hlsweep.js','childtest.js']) (fs.readFileSync(f,'utf8').match(/[A-Za-z_$][\w$]*/g)||[]).forEach(x=>{ if(fns.has(x)) q.push(x); });   // the suites' own hooks stay
while(q.length){ const n=q.pop(); if(live.has(n)) continue; live.add(n); const d=fns.get(n); if(d) d.r.forEach(x=>q.push(x)); }
const dead=[...fns].filter(([n])=>!live.has(n)); let out='', at=0;
for(const [n] of dead) if(new RegExp("['\"`]"+n+"['\"`]").test(src)) throw new Error('named in a string: '+n);
for(const [,{st}] of dead.sort((a,b)=>a[1].st.start-b[1].st.start)){ out+=src.slice(at,st.start); at=st.end; } out+=src.slice(at);
/* Every token is copied letter for letter; only what lies BETWEEN tokens (notes and spacing) goes. A line break is kept
   wherever dropping it could matter. (esbuild was tried: even with only minifyWhitespace it renames shadowed locals.) */
let min='', last=null;
for(const t of acorn.tokenizer(out,{ecmaVersion:'latest'})){
  if(last){ const gap=out.slice(last.end,t.start);
    if(gap){ const a=out[last.end-1], b=out[t.start], word=/[\w$\u0080-\uffff]/, op=/[+\-*\/%&|^<>=!?.:~]/;
      if(gap.includes('\n')&&!/[;{,(]/.test(a)) min+='\n'; else if((word.test(a)&&word.test(b))||(op.test(a)&&op.test(b))||(/\d/.test(a)&&b==='.')) min+=' '; } }
  min+=out.slice(t.start,t.end); last=t; }
/* THE GATE: parse what goes out and what went in, and insist they are the same program, node for node - every name, number,
   string, operator and order, down to how each is spelled. Only their positions may differ. */
function same(a,b,w){
  if(a===b) return; const fail=()=>{ throw new Error('GATE: '+w); };
  if(!a||!b||typeof a!=='object'||typeof b!=='object') { if(!Object.is(a,b)) fail(); return; }
  if(a instanceof RegExp){ if(String(a)!==String(b)) fail(); return; }
  if(Array.isArray(a)){ if(!Array.isArray(b)||a.length!==b.length) fail(); a.forEach((x,i)=>same(x,b[i],w+'['+i+']')); return; }
  for(const k of new Set([...Object.keys(a),...Object.keys(b)])) if(k!=='start'&&k!=='end') same(a[k],b[k],w+'.'+k); }
let nodes=0; (function c(n){ if(!n||typeof n!=='object') return; if(n.type) nodes++; for(const k in n) if(typeof n[k]==='object') c(n[k]); })(acorn.parse(out,{ecmaVersion:'latest'}));
same(acorn.parse(out,{ecmaVersion:'latest'}),acorn.parse(min,{ecmaVersion:'latest'}),'program');
console.log('gate: same program, '+nodes+' nodes compared');
if(/<\/script/i.test(min)) throw new Error('</script in the code');
fs.mkdirSync('dist',{recursive:true}); fs.writeFileSync('dist/game.min.js',min+'\n');
const page=fs.readFileSync('index.html','utf8'); let k=0;
const html=page.replace(/(<script>)([\s\S]*?)(<\/script>)/g,(m,a,b,c)=>{ if(!b.includes('const GAME_VERSION')) return m; if(b.trim()!==src) throw new Error('index.html is not spliced from this game.js'); k++; return a+'\n'+min+'\n//game.js '+sha+'\n'+c; });
if(k!==1) throw new Error('expected one engine script, got '+k);
fs.writeFileSync('dist/index.html',html);
console.log('dist: '+Buffer.byteLength(page)+' -> '+Buffer.byteLength(html)+' bytes; '+dead.length+' unreachable functions left out: '+dead.map(d=>d[0]).join(' '));
