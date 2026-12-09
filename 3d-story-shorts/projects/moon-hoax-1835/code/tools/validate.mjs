// Pre-render validation for the Moon Hoax coldframe workflow.
// Selects the composition from a built bundle and fails if it is not the
// expected video, or if its frame count / size / fps / audio differ from the
// expected master. Writes a markdown report and the chunk matrix.
//
// Env: SERVE_URL, COMPOSITION, PROPS, GL, CHUNKS, MIN_FRAMES, STARTED,
//      EXPECTED_FRAMES, EXPECTED_FPS, EXPECTED_WIDTH, EXPECTED_HEIGHT,
//      EXPECTED_STORY_MARKER
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(path.resolve('package.json'));
const {selectComposition} = require('@remotion/renderer');

const serveUrl = path.resolve(process.env.SERVE_URL || 'coldframe-bundle');
const id = process.env.COMPOSITION || 'Video';
const expected = {
  frames: Number(process.env.EXPECTED_FRAMES || 1991),
  fps: Number(process.env.EXPECTED_FPS || 30),
  width: Number(process.env.EXPECTED_WIDTH || 1080),
  height: Number(process.env.EXPECTED_HEIGHT || 1920),
  marker: process.env.EXPECTED_STORY_MARKER || 'moonhoax/voice.wav',
};

const checks = [];
const check = (name, got, want) => {
  const ok = String(got) === String(want);
  checks.push({name, got: String(got), want: String(want), ok});
  return ok;
};

function findMarker(dir, marker) {
  const stack = [dir];
  while (stack.length) {
    const cur = stack.pop();
    for (const ent of fs.readdirSync(cur, {withFileTypes: true})) {
      const p = path.join(cur, ent.name);
      if (ent.isDirectory()) { stack.push(p); continue; }
      if (!/\.(js|html|json)$/i.test(ent.name)) continue;
      if (fs.statSync(p).size > 40 * 1024 * 1024) continue;
      if (fs.readFileSync(p, 'utf8').includes(marker)) return true;
    }
  }
  return false;
}

function writeReport(lines) {
  fs.mkdirSync('coldframe-report', {recursive: true});
  const text = lines.join('\n') + '\n';
  fs.writeFileSync('coldframe-report/validation.md', text);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, text + '\n');
  console.log(text);
}

(async () => {
  let comp;
  try {
    comp = await selectComposition({
      serveUrl,
      id,
      inputProps: JSON.parse(process.env.PROPS || '{}'),
      chromiumOptions: {gl: process.env.GL || 'swangle'},
    });
  } catch (err) {
    writeReport([
      '# Pre-render validation — 08_moon_hoax v2',
      '',
      `Composition \`${id}\` could not be selected from \`${serveUrl}\`.`,
      '',
      '```',
      String(err && err.stack ? err.stack : err).slice(0, 4000),
      '```',
      '',
      'RESULT: FAIL',
    ]);
    process.exit(1);
  }

  check('Composition id', comp.id, id);
  check('Duration in frames', comp.durationInFrames, expected.frames);
  check('Frame rate', comp.fps, expected.fps);
  check('Width', comp.width, expected.width);
  check('Height', comp.height, expected.height);

  const markerFound = findMarker(serveUrl, expected.marker);
  checks.push({
    name: `Story marker "${expected.marker}"`,
    got: markerFound ? 'found' : 'missing',
    want: 'found',
    ok: markerFound,
  });

  const audio = path.resolve('public', 'moonhoax', 'voice.wav');
  const audioSize = fs.existsSync(audio) ? fs.statSync(audio).size : 0;
  checks.push({
    name: 'Narration public/moonhoax/voice.wav',
    got: audioSize > 0 ? `${audioSize} bytes` : 'missing',
    want: 'present',
    ok: audioSize > 100000,
  });

  const total = comp.durationInFrames;
  const want = Math.max(1, Math.min(20, Number(process.env.CHUNKS) || 1));
  const minFrames = Math.max(1, Number(process.env.MIN_FRAMES) || 60);
  const n = Math.max(1, Math.min(want, Math.floor(total / minFrames) || 1));
  const per = Math.ceil(total / n);
  const include = [];
  for (let i = 0, start = 0; start < total; i++, start += per) {
    include.push({index: String(i).padStart(2, '0'), start, end: Math.min(total, start + per) - 1});
  }

  const failed = checks.filter((c) => !c.ok).length;
  writeReport([
    '# Pre-render validation — 08_moon_hoax v2',
    '',
    `- Bundle: \`${serveUrl}\``,
    `- Composition: \`${id}\``,
    `- Expected: ${expected.frames} frames, ${expected.fps} fps, ${expected.width}x${expected.height}`,
    `- Chunks: ${n} (minimum ${minFrames} frames each)`,
    '',
    '| Check | Got | Want | Result |',
    '|---|---|---|---|',
    ...checks.map((c) => `| ${c.name} | ${c.got} | ${c.want} | ${c.ok ? 'PASS' : 'FAIL'} |`),
    '',
    failed === 0
      ? `RESULT: PASS — ${total} frames at ${comp.fps} fps, ${comp.width}x${comp.height}.`
      : `RESULT: FAIL — ${failed} check(s) failed.`,
  ]);

  if (process.env.GITHUB_OUTPUT) {
    // $GITHUB_OUTPUT accepts only "key=value" lines. Flatten every value so a
    // newline in an input can never add a line without a key (the runner then
    // stops the step with "Invalid format").
    const out = (key, value) => `${key}=${String(value).replace(/[\r\n]+/g, ' ').trim()}`;
    fs.appendFileSync(process.env.GITHUB_OUTPUT, [
      out('matrix', JSON.stringify({include})),
      out('total', total),
      out('fps', comp.fps),
      out('size', `${comp.width}x${comp.height}`),
      out('chunks', n),
      out('started', process.env.STARTED || ''),
    ].join('\n') + '\n');
  }

  if (failed > 0) process.exit(1);
})();
