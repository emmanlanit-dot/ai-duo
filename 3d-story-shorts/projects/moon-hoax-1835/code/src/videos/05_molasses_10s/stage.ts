// MILESTONE 1 (10 s test) - who is where, per frame. Story: the molasses tank painted brown.
// Two staging beats: `hook` (the paint job) and `war` (what the tank was feeding).
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};

export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

/** the tank sits between the pavement and the shopfronts (set.tsx draws it) */
export const TANK = {x: 29.3, z: 8.6, r: 1.65, h: 6.0};
const TANK_TOP: [number, number, number] = [TANK.x, TANK.h * 0.8, TANK.z];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  switch (s.name) {
    case 'hook':
      // the painter reaches up the tank, then turns to the camera proud of the job
      P.push({who: 'man', p: [28.6, 0, 11.5], ...seq(lf, [[0, 'point', 'neutral'], [52, 'point', 'happy'], [88, 'present', 'proud']]),
        pointUp: true, gaze: TANK_TOP, view: 'front'});
      // the company man watches with his arms crossed
      P.push({who: 'magee', p: [30.2, 0, 11.4], ...seq(lf, [[0, 'cross', 'neutral'], [60, 'cross', 'smug']]), gaze: TANK_TOP, view: 'front'});
      break;
    case 'war':
      // the painter now just stands by the ladder, looking up at what they painted over
      P.push({who: 'man', p: [28.6, 0, 11.5], ...seq(lf, [[0, 'idle', 'neutral'], [40, 'idle', 'sad']]), gaze: TANK_TOP, view: 'front'});
      // he explains it: arms crossed, then points up at the tank
      P.push({who: 'magee', p: [30.2, 0, 11.4], ...seq(lf, [[0, 'cross', 'neutral'], [72, 'point', 'shock']]), pointUp: true, gaze: TANK_TOP, view: 'front'});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
