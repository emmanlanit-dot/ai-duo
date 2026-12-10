// Seward's Folly staging (first ~12.8 s). Room: back wall z=-3.3, desk z -2.0..-1.2. Seward (magee) stands behind the desk,
// the Russian envoy (preacher) in front of it. Characters face the camera (+z).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const SEWARD: V3 = [-0.4, 0, -2.55], ENVOY: V3 = [1.0, 0, -0.4];
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], extra: string[] = [];
  switch (s.name) {
    case 'hook':    // "He bought a frozen wasteland..." / "...the whole country laughed": Seward calm, then worried
      P.push({who: 'magee', p: SEWARD, ...seq(lf, [[0, 'idle', 'smug'], [85, 'shrug', 'worried']]), gaze: 'cam'}); break;
    case 'year':    // "It was 1867."
      P.push({who: 'magee', p: SEWARD, act: 'idle', expr: 'neutral', gaze: 'cam'}); break;
    case 'seward':  // "William Seward, the Secretary of State,"
      P.push({who: 'magee', p: SEWARD, ...seq(lf, [[0, 'idle', 'neutral'], [20, 'proud', 'proud']]), gaze: 'cam'}); break;
    case 'deal':    // "paid Russia 7.2 million dollars for Alaska."
      if (lf >= 45) extra.push('cash');
      P.push({who: 'magee', p: SEWARD, ...seq(lf, [[0, 'idle', 'neutral'], [45, 'present', 'happy']]), gaze: [ENVOY[0], 1.5, ENVOY[2]]});
      P.push({who: 'preacher', p: ENVOY, ...seq(lf, [[0, 'idle', 'neutral'], [50, 'present', 'smug']]), gaze: [SEWARD[0], 1.5, SEWARD[2]]}); break;
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 9, nStoryCars: 0};
}
