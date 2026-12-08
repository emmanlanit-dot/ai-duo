// SOLIDS for the checkers: the kit's street block, the yard's built things, and the story props big enough
// that the camera could end up inside them.
import {townSolids} from '../../engine/kits/downtown/townData';
import {YARD} from './yard';
type Box = [number, number, number, number, number, number, string];

const {x: X, tz: Z, r: R, h: H} = YARD;
const yard: Box[] = [
  // the tank: the front face is pulled 0.3 m back so a camera framing the wall is never "inside" it
  [X - R, X + R, 0, H, Z - R, Z + R - 0.3, 'molasses tank'],
  [X - 16, X + 16, 0, 3.4, Z - 18.25, Z - 17.75, 'yard rear wall'],
  [X - 16, X - 15.5, 0, 3.2, Z - 18, Z + 14, 'yard west wall'],
  [X + 15.5, X + 16, 0, 3.2, Z - 18, Z + 14, 'yard east wall'],
  [X - 7.85, X - 6.95, 0, 3.8, Z + 12.95, Z + 13.85, 'gate pier w'],
  [X + 6.95, X + 7.85, 0, 3.8, Z + 12.95, Z + 13.85, 'gate pier e'],
  [X - 14.2, X - 5.0, 0, 6.9, Z - 13.0, Z - 6.0, 'works office'],
];

const street: Box[] = [
  [-21.7, -9.3, 0, 9.1, 4.7, 7.7, 'fire station'],
  [5.0, 19.0, 0, 8.7, 3.3, 7.7, 'courthouse'],
  [-6.5, -5.5, 0, 8.8, 8.7, 9.7, 'viaduct column w'],
  [24.5, 25.5, 0, 8.8, 8.7, 9.7, 'viaduct column e'],
  [0, 24, 8.4, 9.6, 8.6, 15.4, 'viaduct deck'],
];

export const SOLIDS: Box[] = [...townSolids(), ...yard, ...street];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
