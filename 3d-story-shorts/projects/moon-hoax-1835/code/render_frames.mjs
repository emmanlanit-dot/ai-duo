// One-frame-at-a-time resumable renderer: safe to interrupt at any instant (a single frame is < ~20 s,
// so at most one frame is lost), and it stops itself when the host is busy instead of piling up work.
//
//   node render_frames.mjs --count 1        # render exactly 1 missing frame
//   node render_frames.mjs --budget 190     # render until 190 s of wall time are spent, then exit
//   node render_frames.mjs --status         # frames on disk / next missing frame
//   node render_frames.mjs --normalize      # element-N.png -> f_00000.png for the joiner
//
// Frames live in out/img/element-N.png and are only "done" when a valid 1080x1920 PNG exists, so an
// interrupted write is re-rendered rather than stitched. A frame already on disk is never rendered again.
import {bundle} from '@remotion/bundler';
import {selectComposition, renderFrames} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';

const TOTAL = Number(process.env.TOTAL || 1991);
const W = 1080, H = 1920;
const CODE = path.resolve(path.dirname(new URL(import.meta.url).pathname));
const IMG = path.join(CODE, 'out/img');
const SERVED = path.join(CODE, 'out/.serveurl');

const arg = (name, def) => {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? def : process.argv[i + 1];
};
const has = (name) => process.argv.includes(`--${name}`);
const pad = (n, w = 5) => String(n).padStart(w, '0');

function pngOk(file) {
  try {
    if (fs.statSync(file).size < 4096) return false;
    const b = Buffer.alloc(24);
    const fd = fs.openSync(file, 'r');
    fs.readSync(fd, b, 0, 24, 0);
    fs.closeSync(fd);
    return b.readUInt32BE(0) === 0x89504e47 && b.readUInt32BE(16) === W && b.readUInt32BE(20) === H;
  } catch {
    return false;
  }
}

function done() {
  const set = new Set();
  if (!fs.existsSync(IMG)) return set;
  for (const f of fs.readdirSync(IMG)) {
    const m = /^element-(\d+)\.png$/.exec(f);
    if (m && pngOk(path.join(IMG, `element-${m[1]}.png`))) set.add(Number(m[1]));
  }
  return set;
}

const have = done();
const missing = [];
for (let f = 0; f < TOTAL; f++) if (!have.has(f)) missing.push(f);

if (has('status') || (!has('budget') && !has('count') && !has('normalize'))) {
  console.log(`frames: ${have.size} / ${TOTAL}  (${((have.size / TOTAL) * 100).toFixed(1)} %)`);
  if (missing.length) console.log(`next: ${missing[0]}  (missing ${missing.length})`);
  else console.log('all frames present');
  process.exit(0);
}

if (has('normalize')) {
  if (have.size !== TOTAL) { console.log(`refusing: only ${have.size}/${TOTAL} frames`); process.exit(1); }
  for (let f = 0; f < TOTAL; f++) {
    const src = path.join(IMG, `element-${f}.png`);
    const dst = path.join(IMG, `f_${pad(f)}.png`);
    if (fs.existsSync(src) && !fs.existsSync(dst)) fs.renameSync(src, dst);
    if (!fs.existsSync(src) && !fs.existsSync(dst)) { console.log(`missing ${f}`); process.exit(1); }
  }
  console.log('normalized to f_00000.png …');
  process.exit(0);
}

if (!missing.length) { console.log('all frames present'); process.exit(0); }

const budget = Number(arg('budget', 0)) * 1000;
const count = Number(arg('count', 0));
const t0 = Date.now();

const myPids = new Set();
try { myPids.add(process.pid); } catch {}
function busy() {
  // A stale/background renderer is a real reason to wait. The other work on this box (e.g. a shared
  // database server) is not: it is what makes every frame slow, and waiting for it never ends.
  try {
    for (const p of fs.readdirSync('/proc')) {
      if (!/^\d+$/.test(p)) continue;
      if (myPids.has(Number(p))) continue;
      try {
        const st = fs.readFileSync(path.join('/proc', p, 'stat'), 'utf8').split(' ')[13];
        const cmd = fs.readFileSync(path.join('/proc', p, 'cmdline'), 'utf8');
        if (!/chrome-headless|remotion/.test(cmd)) continue;
        if (Number(p) === process.pid) continue;
        return true;
      } catch {}
    }
  } catch {}
  return false;
}

fs.mkdirSync(IMG, {recursive: true});

const cached = fs.existsSync(SERVED) ? fs.readFileSync(SERVED, 'utf8').trim() : '';
let serve = cached && fs.existsSync(path.join(cached, 'index.html')) ? cached : null;
if (!serve) {
  const b0 = Date.now();
  const v = process.env.VIDEO || '01_example';
  serve = await bundle({
    entryPoint: path.join(CODE, 'src/index.ts'),
    webpackOverride: (c) => ({
      ...c,
      resolve: {...c.resolve, alias: {...(c.resolve?.alias ?? {}), '@story': path.join(CODE, 'src/videos', v)}},
    }),
  });
  fs.writeFileSync(SERVED, serve);
  console.log(`bundle: ${((Date.now() - b0) / 1000).toFixed(1)} s`);
}

const composition = await selectComposition({serveUrl: serve, id: 'Video', inputProps: {}});
const cancelled = {v: false};
const canceller = () => (cb) => { cancelled.cb = cb; return () => {}; };

const block = missing[0];
let wait = 0;
while (busy()) {
  console.log('waiting for a previous renderer to release the GPU/window');
  await new Promise((r) => setTimeout(r, 4000));
  wait += 4000;
  if (wait > 45000) { console.log('another renderer still running; not starting a second one'); process.exit(1); }
}

const tFrame = Date.now();
try {
  await renderFrames({
    serveUrl: serve,
    composition,
    inputProps: {},
    outputDir: IMG,
    imageFormat: 'png',
    frameRange: [block, block],
    concurrency: Number(process.env.CONC || 1),
    chromiumOptions: process.env.GL ? {gl: process.env.GL} : undefined,
    timeoutInMilliseconds: 120000,
    cancelSignal: canceller,
  });
} catch (e) {
  console.log(`frame ${block} failed: ${String(e).split('\n')[0].slice(0, 200)}`);
  process.exit(1);
}

const now = done();
console.log(
  `${block}: ${((Date.now() - tFrame) / 1000).toFixed(1)} s — on disk ${now.size}/${TOTAL} ` +
  `(${((now.size / TOTAL) * 100).toFixed(1)} %)` +
  (now.size < TOTAL ? `   next: ${missing.filter((f) => f > block)[0] ?? ''}` : ''),
);
process.exit(now.size >= TOTAL ? 0 : 2);
