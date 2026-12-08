// WHO IS WHERE. Two approved characters only, always in the 1835 press room or on its street:
// `magee` (the editor, Locke) and `kid` (the newsboy), with `grandma` as a reader. Cape and Moon are
// environment-only: no character is ever placed in a costume the cast does not own.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const ROOM = {stone: [-1.9, 0, -0.85] as [number, number, number], desk: [1.55, 0, 2.5] as [number, number, number], stand: [-0.55, 0, 0.25] as [number, number, number]};
const ST = {boy: [38.6, 0, 3.5] as [number, number, number], reader: [42.2, 0, 3.8] as [number, number, number], boy2: [41.2, 0, 4.1] as [number, number, number]};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    // ---------------- the press room ----------------
    case 'paper':   // the editor at the composing stone, the sheet in his hand
      P.push({who: 'magee', p: [-2.6, 0, -0.6], ...seq(lf, [[0, 'present', 'smug'], [20, 'read', 'smug'], [48, 'point', 'smug'], [70, 'talk', 'smug']]), gaze: 'cam', view: 'front', turn: 0.12});
      break;
    case 'source':  // he holds the page up to the light (masthead insert)
      P.push({who: 'magee', p: [-0.62, 0, -1.05], act: 'present', expr: 'neutral', bg: true, gaze: [-1.9, 1.4, -1.5], view: 'front', turn: -0.06});
      break;
    case 'why':     // writing at the desk, sheets around him
      P.push({who: 'magee', p: ROOM.desk, sit: true, ...seq(lf, [[0, 'idle', 'neutral'], [30, 'lean', 'neutral'], [70, 'talk', 'smug'], [110, 'talk', 'smug']]), gaze: 'cam', view: 'front', turn: 0.05});
      break;
    case 'satire':  // standing, gesturing at the rival sheets
      P.push({who: 'magee', p: ROOM.stand, ...seq(lf, [[0, 'talk', 'smug'], [40, 'point', 'smug'], [58, 'shrug', 'smug'], [80, 'talk', 'smug']]), gaze: 'cam', view: 'front'});
      break;
    case 'expose':  // the rival sheet lands; his face falls
      P.push({who: 'magee', p: [-0.55, 0, 1.2], ...seq(lf, [[0, 'idle', 'neutral'], [30, 'surprise', 'worried'], [46, 'slump', 'worried'], [92, 'slump', 'sad'], [110, 'realize', 'sad']]), gaze: [-1.6, 1.0, 1.0], view: 'front'});
      break;
    // ---------------- the street ----------------
    case 'hook':    // the newsboy holds the sheet up
      P.push({who: 'kid', p: ST.boy, ...seq(lf, [[0, 'cheer', 'happy'], [18, 'present', 'grin'], [36, 'surprise', 'happy'], [50, 'present', 'grin']]), gaze: 'cam', view: 'front'});
      break;
    case 'boom':    // the queue at the office door
      P.push({who: 'kid', p: [40.0, 0, 3.7], ...seq(lf, [[0, 'present', 'grin'], [24, 'cheer', 'happy'], [40, 'wave', 'happy']]), gaze: 'cam', view: 'front'});
      P.push({who: 'grandma', p: ST.reader, ...seq(lf, [[0, 'read', 'worried'], [20, 'idle', 'worried'], [40, 'surprise', 'worried']]), gaze: [40.0, 1.2, 3.7], dir: -1, turn: 0.1});
      break;
    case 'reaction': // the reader lowers the paper; the boy shrugs
      P.push({who: 'grandma', p: ST.reader, ...seq(lf, [[0, 'read', 'worried'], [25, 'idle', 'sad'], [40, 'shrug', 'sad'], [60, 'slump', 'sad']]), gaze: 'cam', view: 'front'});
      P.push({who: 'kid', p: ST.boy2, ...seq(lf, [[0, 'shrug', 'worried'], [20, 'idle', 'worried'], [50, 'idle', 'sad']]), gaze: 'cam', view: 'front'});
      break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 60, nStoryCars: K.length};
}
