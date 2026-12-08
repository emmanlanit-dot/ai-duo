// LIGHT: one practical-lit press room, a moonlit dome, a hard lunar noon, and 1835 daylight for the street.
// Every change lands on a hard cut so the eye never sees a light move.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const TOD: [number, Tod][] = [
  [0, 'workshop'],            // press room / street open on the practical-lit interior rig
  [R.hook, 'day'],            // the street is daylight
  [R.paper, 'workshop'],      // back inside
  [R.claim, 'cape'],          // the Cape, at night
  [R.creatures, 'lunar'],     // the Moon
  [R.boom, 'day'],            // the street again
  [R.why, 'workshop'],
  [R.twist, 'lunar'],         // the closing lunar silhouette
];
export const INTERIOR = {shots: ['paper', 'source', 'why', 'satire', 'expose'], centre: [0, 0] as [number, number],
  pool: [1.55, 0.9, 1.5] as [number, number, number], lamp: [1.5, 2.55, 1.95] as [number, number, number],
  lampPt: [1.55, 1.2, 1.35] as [number, number, number], cool: [-3.0, 2.4, -3.2] as [number, number, number], warm: [0, 2.9, 0.4] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
