// MILESTONE (beats 1-2): who / what is where, per staging frame. Story: the man who carried the Mona Lisa out.
// The exterior (x ~ 168), the Salon Carré (x ~ 0..34) and the print shop (x ~ 144) never share a frame.
import {TOTAL, shotAt, ease} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {DOOR} from '../../engine/kits/louvre1911/facade';
import {BAY} from '../../engine/kits/louvre1911/gallery';
export {TOTAL, shotAt};

export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

/** the copyist's mark in the Salon Carré (his easel is a story prop in set.tsx) */
export const COPYIST = {x: 8.9, z: -2.5};
export const EASEL = {x: 9.8, z: -3.7};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  switch (s.name) {
    case 'hook': {
      // Peruggia walks the quay to the tall door, one hand flat on the painting under his smock
      const u = ease(lf / Math.max(1, s.len - 1));
      P.push({who: 'peruggia', p: [DOOR.x - 4.6 + 3.4 * u, 0, -2.8], act: 'walkGuard', expr: 'worried',
        turn: 0.12, dir: 1, lf, gaze: [DOOR.x, 2.4, DOOR.z]});
      break;
    }
    case 'empty': {
      // Béroud arrives at his easel, stops, and looks up at the bare wall
      const u = ease(Math.min(1, lf / 22));
      P.push({who: 'youngman', p: [COPYIST.x, 0, COPYIST.z + 0.75 * (1 - u)], ...seq(lf, [[0, 'walk', 'neutral'], [22, 'idle', 'neutral'], [44, 'slump', 'surprised']]),
        turn: -0.2, gaze: [BAY.x, BAY.y, BAY.z]});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 6.4 + f / 30 / 600, nStoryCars: 0};
}
