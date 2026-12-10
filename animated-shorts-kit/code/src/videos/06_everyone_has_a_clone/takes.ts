// 06 everyone has a clone — camera v1: ONE continuous take for the whole 10 s (no confusing cuts).
// Beat map: sign CU (push in) -> pull back to the street and the doubles -> arc to the two-shot -> tight on the faces
// -> the pulse -> pull back onto the double standing alone and the neighbour stepping away.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
export const PROPS: Props = {
  // the physical town notice board (engine/kits/suburb/signs.tsx): centre + half extents
  sign: [[-3.0, 1.5, 4.55], [0.84, 0.52, 0.09]],
};
export const TAKES: Take[] = [
  {name: 'street', why: 'one travelling camera: the warning is read first, then the street, then the faces, then the price', keys: [
    K(0.0, 'prop:sign', 'CU', 4, 0, 36, {push: 1.1, sy: -0.1}),
    K(1.75, ['pos:0.1,1.0,6.6,1.9'], 'MS', 12, 11, 37, {move: 'pullpush', lead: 0.25, dur: 1.1}),
    K(4.3, ['pos:-0.1,1.05,6.6,1.2'], 'MS', 14, 7, 36, {move: 'arc', lead: 0.2, dur: 1.0}),
    K(6.2, ['pos:-0.05,1.35,6.6,0.62'], 'MCU', 12, 3, 34, {move: 'dolly', lead: 0.15, dur: 0.8, push: 1.06}),
    K(7.35, ['pos:0.0,1.42,6.6,0.8'], 'CU', 8, 3, 34, {move: 'dolly', lead: 0.1, dur: 0.35, push: 1.02}),
    K(7.9, ['pos:-0.45,1.35,6.6,0.62'], 'MCU', 6, 4, 34, {move: 'dolly', lead: 0.08, dur: 0.35}),
    K(8.45, ['pos:-0.15,1.1,6.6,1.0'], 'MS', 8, 6, 36, {move: 'pullpush', lead: 0.12, dur: 0.6}),
    K(9.2, ['pos:0.95,1.2,6.9,1.85'], 'MS', 10, 8, 35, {move: 'pullpush', lead: 0.15, dur: 0.6}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
