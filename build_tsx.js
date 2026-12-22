'use strict';
/* Regenerates StoneAndSword.tsx from index.html:
   - GAME_CSS  <- <style> block
   - GAME_BODY <- <body> content minus the <script>
   - engine JS <- spliced verbatim between ENGINE_START/ENGINE_END markers */
const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
let tsx = fs.readFileSync('StoneAndSword.tsx', 'utf8');

// --- extract from index.html ---
const cssM = html.match(/<style>([\s\S]*?)<\/style>/);
if (!cssM) throw new Error('no <style> block found');
const css = cssM[1].trim();

const bodyM = html.match(/<body>([\s\S]*?)<\/body>/);
if (!bodyM) throw new Error('no <body> block found');
let body = bodyM[1];
/* v5.9.1: index.html now carries TWO script blocks - the game engine, and the studio splash
   added in v5.9.0. The old match was greedy, so it ran from the first <script> to the LAST
   </script> and swallowed the splash markup in between; the engine it extracted then had a
   stray </script> in the middle of it and would not parse. Match each block on its own. */
const blocks = body.match(/<script>[\s\S]*?<\/script>/g);
if (!blocks) throw new Error('no <script> inside <body>');
const strip = b => b.replace(/^<script>/, '').replace(/<\/script>$/, '');
/* the engine is the block that defines the game version - not merely the first one, so
   reordering the page cannot silently swap the splash in for the engine. */
const engineBlocks = blocks.filter(b => /GAME_VERSION\s*=/.test(b));
if (engineBlocks.length !== 1)
  throw new Error('expected exactly one engine <script> (found ' + engineBlocks.length + ' of ' + blocks.length + ')');
const js = strip(engineBlocks[0]);
for (const b of blocks) body = body.replace(b, '');      // no script tags survive into GAME_BODY
body = body.trim();

// --- splice into tsx ---
const cssLine = 'const GAME_CSS = ' + JSON.stringify(css) + ';';
const bodyLine = 'const GAME_BODY = ' + JSON.stringify(body) + ';';

let n = 0;
tsx = tsx.replace(/^const GAME_CSS = .*$/m, () => { n++; return cssLine; });
tsx = tsx.replace(/^const GAME_BODY = .*$/m, () => { n++; return bodyLine; });
if (n !== 2) throw new Error('GAME_CSS/GAME_BODY lines not found (' + n + ')');

const startMark = '/* ===== ENGINE_START (do not edit by hand \u2014 generated from index.html) ===== */';
const endMark = '/* ===== ENGINE_END ===== */';
const si = tsx.indexOf(startMark), ei = tsx.indexOf(endMark);
if (si < 0 || ei < 0 || ei <= si) throw new Error('engine markers not found');
tsx = tsx.slice(0, si + startMark.length) + '\n\n' + js.trim() + '\n\n      ' + tsx.slice(ei);

fs.writeFileSync('StoneAndSword.tsx', tsx);

// --- verify: engine inside tsx must match game source & parse ---
const check = tsx.slice(tsx.indexOf(startMark) + startMark.length, tsx.indexOf(endMark)).trim();
if (check !== js.trim()) throw new Error('engine splice mismatch');
fs.writeFileSync('engine_check.js', check);
console.log('tsx rebuilt: css', css.length, 'chars; body', body.length, 'chars; js', js.length, 'chars');
