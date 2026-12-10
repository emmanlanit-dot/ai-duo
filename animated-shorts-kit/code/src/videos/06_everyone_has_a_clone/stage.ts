// 06 everyone has a clone — staging (first 10 s).
// Near sidewalk: z 4.25..8.3. The town notice board sits at the garden edge (z 4.5); the two mothers meet at z 6.6.
// The pair turns 30 deg toward the camera while facing each other, so both faces read on screen (not two backs).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export function stage(f: number): Stage {
  const K: CarP[] = [
    {p: [14.0, 0, 15.5], ry: 0, col: '#2f4f6a'},
    {p: [-15.0, 0, 15.5], ry: 0, col: '#a8443a'},
    {p: [5.6, 0, 9.45], ry: Math.PI, col: '#d8b45a'},
  ];
  return {people: [], carts: [], extra: [], cars: K, meters: [], things: {}, clock: 10, nStoryCars: K.length};
}

// ---- walking: speed ramps in and out, progress integrated at 60 Hz so the feet never skate
const sm = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const RATE = (a: number, b: number, s: number) => sm(a, a + 0.5, s) * (1 - sm(b - 0.7, b, s));
function progress(t: number, a: number, b: number) {   // 0..1 of the walk [a,b]
  const dt = 1 / 60; let d = 0, all = 0;
  for (let s = 0; s < b; s += dt) { const r = RATE(a, b, s) * dt; all += r; if (s < Math.min(t, b)) d += r; }
  return all > 0 ? Math.max(0, Math.min(1, d / all)) : 1;
}
const STEP = {mom: 0.5, kid: 0.5, mrsgreen: 0.47};

const Z_M = 6.6;           // the meeting line
const X_SIGN = -3.0;

// real mother: walks in from the right and stops just before the clone
const A0 = 4.6, A1 = 0.5, A_T0 = 0.25, A_T1 = 4.35;
// the clone: walks in from the left
const B0 = -5.5, B1 = -0.5, B_T0 = 0.5, B_T1 = 4.7;
const TURN = 0.5;          // 30 deg toward the camera, so the faces are not hidden in profile

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  // ---- the pair
  const pa = progress(t, A_T0, A_T1), pb = progress(t, B_T0, B_T1);
  let ax = A0 + (A1 - A0) * pa, bx = B0 + (B1 - B0) * pb;
  const close = sm(5.3, 6.4, t);                       // the last few centimetres, slowly
  ax -= 0.05 * close; bx += 0.05 * close;
  const gone = t >= 7.78;                              // the real one disappears at the light pulse
  if (gone) bx += (ax - bx) * sm(7.9, 8.7, t);         // the double walks into the empty spot
  const stepA = (Math.abs(A1 - A0) * pa) / STEP.mom, stepB = (Math.abs(B1 - B0) * pb) / STEP.mom;
  const cloneStep = gone ? Math.abs(ax - bx) / STEP.mom : 0;
  const lastWord = sm(7.3, 7.6, t);
  const turnA = -Math.PI / 2 + TURN * sm(4.4, 5.3, t);
  const turnB = Math.PI / 2 - TURN * sm(4.4, 5.3, t);
  const faceCam = gone ? (0 - turnB) * sm(8.15, 9.1, t) : 0;   // the double slowly turns to us at the end

  const out: RobloxP[] = [];
  if (!gone) out.push({who: 'mom', p: [ax, 0, Z_M], ry: turnA, walk: stepA, stepLen: STEP.mom, stride: pa < 0.995 ? 1 : 0,
    expr: t > 7.1 ? 'scared' : t > 5.3 ? 'worried' : 'neutral', look: 0, nod: lastWord * 0.05, t});
  out.push({who: 'mom', p: [bx, 0, Z_M + 0.03], ry: turnB + faceCam, walk: stepB + cloneStep, stepLen: STEP.mom, stride: 1,
    expr: t > 6.9 ? 'grin' : t > 4.9 ? 'smile' : 'neutral', look: 0, tilt: t > 8.6 ? 0.1 : 0, t});

  // ---- background life: a child and an identical double on the FAR sidewalk, walking the same way
  const pk = progress(t, 0.2, 11.2), pk2 = progress(t, 0.5, 11.9);
  out.push({who: 'kid', p: [7.5 - 13.5 * pk, 0, 17.55], ry: -Math.PI / 2, walk: (13.5 * pk) / STEP.kid, stepLen: STEP.kid, stride: 1, expr: 'smile', look: 0.1, t});
  out.push({who: 'kid', p: [8.8 - 13.5 * pk2, 0, 17.95], ry: -Math.PI / 2, walk: (13.5 * pk2) / STEP.kid, stepLen: STEP.kid, stride: 1, expr: 'neutral', look: -0.08, t});

  // ---- the neighbour: pottering by the porch, then steps back when the real one vanishes
  const br = progress(t, 8.05, 9.6), back = 0.6 * br;
  out.push({who: 'mrsgreen', p: [1.55 + back, 0, 7.15], ry: -Math.PI / 2 + 0.22, walk: back / STEP.mrsgreen, stepLen: STEP.mrsgreen,
    stride: br > 0.005 && br < 0.995 ? 1 : 0, expr: t > 7.95 ? 'scared' : 'smile', wave: t > 8.0 ? sm(8.0, 8.35, t) * 0.9 : 0, waveT: t,
    lean: t > 8.0 ? 0.06 : 0, tilt: t > 8.0 ? -0.12 : 0, look: t > 7.4 ? 0.3 : -0.1, t});
  return out;
}

/** midpoint of the two faces: where the light pulse happens */
export const MEET: V3 = [0.0, 1.45, Z_M];
export const SIGN_X = X_SIGN;
