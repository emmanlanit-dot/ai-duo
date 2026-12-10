// Seward's Folly camera: one continuous take per beat. Push in is the default move; moves land on the narration.
// Subjects: 'magee' (Seward), 'preacher' (envoy), props named in PROPS (map, cal, cash).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  map: [[0, 1.95, -3.2], [1.5, 1.0, 0.1]],
  cal: [[-2.4, 1.8, -3.2], [0.35, 0.45, 0.1]],
  cash: [[0.2, 0.84, -1.6], [0.4, 0.1, 0.3]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'push in on the Alaska map ("frozen wasteland"), then pull back to Seward on "the whole country laughed"', keys: [
    K(R.hook, 'map', 'MS', 0, 0, 40, {push: 1.15}),
    K(2.84, 'magee', 'MCU', 10, 4, 38, {move: 'pullpush', dur: 0.7, push: 1.05})]},
  {name: 'year', why: 'cut: calendar on the wall, 1867', keys: [K(R.year, 'cal', 'CU', 0, 0, 38, {push: 1.12})]},
  {name: 'seward', why: 'cut: Seward, slow push as his name is said', keys: [K(R.seward, 'magee', 'MCU', -15, 3, 38, {push: 1.07})]},
  {name: 'deal', why: 'two-shot of the deal, then close on the money as it lands, then pull back', keys: [
    K(R.deal, ['magee', 'preacher'], 'MS', 20, 6, 42, {push: 1.05}),
    K(10.9, 'cash', 'CU', 0, 25, 36, {move: 'pullpush', dur: 0.5, push: 1.08}),
    K(12.0, ['magee', 'preacher'], 'WS', 0, 8, 44, {move: 'pullpush', dur: 0.6})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
