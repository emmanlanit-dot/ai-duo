// 06 everyone has a clone — solids for the checkers (must match the geometry drawn in set.tsx and the suburb kit).
import {suburbSolids} from '../../engine/kits/suburb/suburb';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  ...suburbSolids(),
  [-3.70, -2.30, 0, 2.05, 4.35, 4.72, 'notice board'],   // engine/kits/suburb/signs.tsx
  [11.9, 16.1, 0, 1.9, 14.55, 16.45, 'parked car 1'],
  [-17.1, -12.9, 0, 1.9, 14.55, 16.45, 'parked car 2'],
  [3.5, 7.7, 0, 1.9, 8.5, 10.4, 'parked car 3'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
