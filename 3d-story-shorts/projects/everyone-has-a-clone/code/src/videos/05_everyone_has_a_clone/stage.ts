// Two identical kids approach one another, stop, and stare. Walk phase is distance / step length.
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {RobloxP} from '../../engine/chars/roblox';
import {TOTAL, shotAt} from '../../engine/core/clock';
export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
};

const sm = (a: number, b: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};

export function stage(f: number): Stage {
  const cars: CarP[] = [
    {p: [12.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
    {p: [-13.5, 0, 9.45], ry: Math.PI, col: '#a8443a'},
    {p: [-3, 0, 16.95], ry: 0, col: '#d8b45a'},
  ];
  return {people: [], carts: [], extra: [], cars, meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: cars.length};
}

export function ROBLOX(f: number): RobloxP[] {
  const t = f / 30;
  const distance = 3.05 * sm(0, 3.5, t);
  const walking = 1 - sm(3.0, 3.55, t);
  const xLeft = -4.7 + distance;
  const xRight = 4.7 - distance;
  const reveal = sm(5.8, 6.7, t);
  return [
    {
      who: 'kid', p: [xLeft, 0, 7.15], ry: Math.PI / 2,
      walk: distance / 0.5, stepLen: 0.5, stride: walking,
      expr: t < 4 ? 'smile' : 'worried', look: 0.08 * reveal, t, idle: 1,
    },
    {
      who: 'kid', p: [xRight, 0, 6.05], ry: -Math.PI / 2,
      walk: distance / 0.5, stepLen: 0.5, stride: walking,
      expr: t < 4 ? 'smile' : 'scared', look: -0.08 * reveal, tilt: 0.035 * reveal, t, idle: 1,
    },
  ];
}
