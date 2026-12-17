// MILESTONE camera: six takes, hard cuts on the narration. Kit grammar: open on the world, cut in on the
// object, then follow the man; every take moves (push / arc / crane) and never holds still.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {DOOR, FACADE_Z} from '../../engine/kits/louvre1911/facade';
import {BAY} from '../../engine/kits/louvre1911/gallery';

export const PROPS: Props = {
  // facade: a slice of the palace (pavilion + door wing), not the whole 60 m front
  facade: [[DOOR.x, 7.4, FACADE_Z], [5.0, 6.4, 0.8]],
  // the far end of the hall: framing a distant point puts the camera back at the west end, so the whole
  // run of frames and the empty bay sit in depth (a near wall slice would fill a vertical frame).
  hall: [[8.4, 2.9, -4.4], [1.25, 1.75, 0.3]],
  pegs: [[8.0, 2.5, -4.5], [0.95, 1.1, 0.06]],
  // aim at the front face of the press, just outside its collision box (the camera must not aim from inside a solid)
  press: [[120, 1.4, -1.2], [1.5, 1.2, 1.2]],
};

export const TAKES: Take[] = [
  {name: 'dawn', why: 'the Louvre from the quay before the city wakes: crane up the facade, lamp in the foreground', keys: [
    K(0, 'prop:facade', 'WS', 3, 2, 40, {push: 1.04, crane: 1.2, sy: 0.04})]},
  {name: 'gallery', why: 'the Salon Carré at dawn: low dolly right through the window shafts', keys: [
    K(1.2, 'prop:hall', 'MS', 20, 5, 44, {push: 1.04, arc: -3, sy: -0.02})]},
  {name: 'frame', why: 'insert: the empty bay, its peg holes and label between two full frames', keys: [
    K(2.8, 'prop:pegs', 'MCU', 6, 3, 38, {push: 1.06, sy: 0.02})]},
  {name: 'hook', why: 'three-quarter MS as he walks the quay to the door, the smock heavy on one side', keys: [
    K(3.8, 'peruggia', 'MS', 55, 5, 40, {push: 1.03, arc: 4, sx: 0.05})]},
  {name: 'press', why: 'insert: the press that will print the story, rollers and fresh sheets under the bulb', keys: [
    K(5.5, 'prop:press', 'FS', -35, 8, 46, {push: 1.04, arc: 4})]},
  {name: 'empty', why: 'the copyist at his easel, looking up at the bare wall', keys: [
    K(6.7, ['youngman', 'prop:pegs'], 'FS', 18, 7, 42, {push: 1.04, sy: 0.1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
