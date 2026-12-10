// One continuous travelling camera: approach, reveal, hold, then a subtle arc.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'street', why: 'reveal two identical kids approaching from opposite sides, then push in on their matching faces', keys: [
    K(0.0, ['pos:-3.9,0.8,7.3,1.5'], 'FS', 38, 6, 38, {push: 1.06}),
    K(2.8, ['pos:0.4,0.8,6.5,1.9'], 'FS', 72, 6, 36, {move: 'arc', lead: 0.2, dur: 1.6}),
    K(4.6, ['pos:-1.0,0.95,7.4,1.15'], 'MS', 58, 5, 36, {move: 'arc', lead: 0.2, dur: 1.4, push: 1.05}),
    K(6.7, ['pos:0.2,0.8,6.7,1.8'], 'FS', 78, 6, 36, {move: 'arc', lead: 0.25, dur: 1.4}),
    K(8.4, ['pos:1.55,0.8,7.75,0.6'], 'MS', -62, 5, 36, {move: 'arc', lead: 0.2, dur: 1.6, push: 1.06}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
