// WHO IS WHERE - the film's staging. Real frame = story frame (identity timeline from the measured voice).
//
// Two places in the world:
//   * the TANK YARD around x = 120 (the hook, the war, the scale, the leaks, the split, the warning, the empty lot)
//   * the STREET BLOCK of the kit's downtown at x -20..40 (the flood, the damage, the toll, the courthouse)
// The two heroes are the approved designs, untouched: `man` (the painter, blue overalls, cap, moustache) and
// `magee` (the company man, brown suit, fedora, glasses). Nobody else is ever in their close-ups.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {YARD} from './yard';
export {TOTAL, shotAt};

export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const X = YARD.x, F = YARD.front;
/** what everyone looks up at, and the run the children work under */
const TANK_FACE: [number, number, number] = [X - 0.6, YARD.h * 0.72, F];
const TANK_LEAK: [number, number, number] = [X - 1.2, 2.2, F];
/** the two heroes stand a shoulder apart, as in the approved test: a 9:16 two-shot stays a two-shot */
const MAN: [number, number, number] = [X - 0.9, 0, F + 1.6];
const BOSS: [number, number, number] = [X + 0.9, 0, F + 2.1];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    // ---- the paint job ----
    case 'hook':   // the painter reaching up the wall he is covering
      P.push({who: 'man', p: [X - 1.4, 0, F + 1.2], ...seq(lf, [[0, 'point', 'neutral'], [40, 'point', 'happy']]),
        pointUp: true, gaze: TANK_FACE, view: 'front', turn: 0.12});
      break;
    case 'hookb':  // both of them, the job done
      P.push({who: 'man', p: MAN, ...seq(lf, [[0, 'point', 'happy'], [10, 'present', 'proud']]), gaze: 'cam', view: 'front', turn: 0.1});
      P.push({who: 'magee', p: BOSS, act: 'cross', expr: 'smug', gaze: [MAN[0], 1.2, MAN[2]]});
      break;
    // ---- what the tank was feeding ----
    case 'war':
      P.push({who: 'magee', p: [X + 0.6, 0, F + 2.4], ...seq(lf, [[0, 'talk', 'neutral'], [34, 'point', 'smug']]), pointUp: false, gaze: 'cam'});
      P.push({who: 'man', p: [X - 1.4, 0, F + 2.7], ...seq(lf, [[0, 'idle', 'worried'], [40, 'shrug', 'worried']]), gaze: [X + 0.6, 1.4, F + 2.4]});

      break;
    case 'crate':  // the crate of the stuff the tank is really for
      P.push({who: 'magee', p: [X + 3.4, 0, F + 3.4], ...seq(lf, [[0, 'present', 'smug'], [40, 'point', 'smug']]), gaze: 'cam'});
      break;
    case 'boss':
      P.push({who: 'magee', p: BOSS, ...seq(lf, [[0, 'cross', 'smug'], [30, 'point', 'shock']]), pointUp: true, gaze: 'cam', turn: -0.12});
      break;
    // ---- how big it was ----
    case 'scale1':
      P.push({who: 'man', p: [X - 1.4, 0, F + 1.2], act: 'idle', expr: 'neutral', bg: true, gaze: TANK_FACE});
      break;
    case 'scale2':  // one small figure at the foot of the wall, for the measurement
      P.push({who: 'man', p: [X - 1.4, 0, F + 1.2], act: 'idle', expr: 'neutral', bg: true, gaze: TANK_FACE});
      break;
    // ---- the leaks ----
    case 'leaks':
      P.push({who: 'kid', p: [X - 1.3, 0, F + 0.6], ...seq(lf, [[0, 'point', 'happy'], [40, 'bounce', 'grin']]), pointUp: true, gaze: TANK_LEAK, view: 'front'});
      P.push({who: 'kid', p: [X - 0.1, 0, F + 1.2], act: 'idle', expr: 'happy', gaze: TANK_LEAK, dir: -1});
      break;
    case 'point':
      P.push({who: 'grandma', p: [X - 2.2, 0, F + 1.6], ...seq(lf, [[0, 'point', 'angry'], [26, 'point', 'worried']]), pointUp: true, gaze: [X - 1.0, 2.6, F], view: 'front'});
      P.push({who: 'man', p: [X + 0.6, 0, F + 2.1], ...seq(lf, [[0, 'idle', 'worried'], [30, 'shrug', 'worried']]), gaze: [X - 2.2, 1.5, F + 1.6]});
      break;
    // ---- the numbers ----
    case 'num1':
      P.push({who: 'man', p: [X - 1.4, 0, F + 1.2], act: 'idle', expr: 'neutral', bg: true, gaze: TANK_FACE});
      break;
    case 'num2':
      P.push({who: 'man', p: [X - 1.4, 0, F + 1.2], act: 'idle', expr: 'tired', bg: true, gaze: TANK_FACE});
      break;
    // ---- the split ----
    case 'split':
      P.push({who: 'man', p: MAN, ...seq(lf, [[0, 'idle', 'neutral'], [92, 'bounce', 'shock']]), gaze: TANK_FACE, turn: 0.1});
      P.push({who: 'magee', p: BOSS, ...seq(lf, [[0, 'cross', 'smug'], [92, 'shrug', 'shock']]), gaze: TANK_FACE});
      break;
    // ---- the warning: the paint opens and the runs come back ----
    case 'warn':
      P.push({who: 'man', p: MAN, ...seq(lf, [[0, 'point', 'worried'], [54, 'shrug', 'sad']]), pointUp: true, gaze: TANK_FACE, turn: 0.08});
      P.push({who: 'magee', p: BOSS, ...seq(lf, [[0, 'cross', 'worried'], [54, 'shrug', 'worried']]), gaze: TANK_FACE});
      break;
    // ---- the court of the last beat ----
    case 'twist':
      P.push({who: 'magee', p: [11.6, 0, 8.2], ...seq(lf, [[0, 'present', 'smug'], [46, 'point', 'angry']]), gaze: 'cam', view: 'front'});
      P.push({who: 'man', p: [13.2, 0, 8.5], ...seq(lf, [[0, 'idle', 'neutral'], [46, 'slump', 'sad']]), gaze: 'cam'});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 12 + f / 30 / 120, nStoryCars: K.length};
}
