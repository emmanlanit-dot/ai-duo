// CAMERA - 21 takes, one per beat, hard cuts, framing solved from the subjects.
// Ricks Clips grammar, kept from the approved 10 s test: open on the world, cut in on the object, cut to the face,
// pull back to the world. The scale beats use a two-key continuous move (a crane up the wall).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {YARD} from './yard';
const R_TANK = YARD.r;

export const PROPS: Props = {
  // ---- the yard ----
  tank: [[YARD.x, 7.9, YARD.tz], [YARD.r, 7.6, YARD.r]],
  // the tank as a FRONT-FACE slice: framing the whole cylinder puts the camera 30 m back and 8 m up, and the
  // occlusion gate then reads the tank as hiding itself. A slice reads as the whole tank and keeps the camera honest.
  tankfull: [[YARD.x, 7.2, YARD.front + 0.05], [R_TANK * 0.86, 7.2, 0.1]],
  tanklow: [[YARD.x, 2.2, YARD.front + 0.05], [3.2, 1.7, 0.1]],
  tankmid: [[YARD.x, 6.5, YARD.front + 0.05], [4.0, 3.0, 0.1]],
  tankcrown: [[YARD.x, 14.2, YARD.front + 0.05], [5.0, 1.6, 0.1]],
  plates: [[YARD.x - 2.4, 4.2, YARD.front + 0.05], [2.6, 1.9, 0.1]],
  crate: [[YARD.x + 5.4, 0.66, YARD.tz + 8.8], [0.8, 0.68, 0.8]],
  pails: [[YARD.x - 1.4, 0.3, YARD.front + 0.8], [1.0, 0.3, 0.8]],
  lotpad: [[YARD.x, 0.35, YARD.tz + 10.2], [3.2, 0.35, 1.6]],
  // ---- the street ----
  floodwall: [[20, 2.2, 10.5], [6.0, 2.4, 2.0]],
  rubble: [[7.0, 1.2, 9.6], [2.2, 1.2, 2.0]],
  firehouse: [[-15.5, 4.2, 7.72], [6.2, 4.2, 0.08]],
  trainbend: [[29, 10.8, 12.0], [4.0, 1.6, 2.0]],
  street: [[11, 1.2, 11.8], [7.0, 1.2, 2.0]],
  courthouse: [[12, 4.2, 6.0], [7.0, 4.2, 2.2]],
  diagram: [[0, 3.4, 90], [4.05, 7.2, 0.2]],
};


export const TAKES: Take[] = [
  // ---- 1. the paint job ----
  {name: 'hook', why: 'open on the wall: the painter reaching up at the runs he is covering', keys: [
    K(R.hook, 'arms:man', 'MS', 12, 4, 38, {push: 1.06, sx: 0.03})]},
  {name: 'hookb', why: 'two-shot, the job done, the company man satisfied', keys: [
    K(R.hookb, ['man', 'magee'], 'MS', 9, 4, 40, {push: 1.06, sy: -0.02})]},
  // ---- 2. what the tank was feeding ----
  {name: 'war', why: 'the yard: barrels, crates, the tank behind them, the company man explaining', keys: [
    K(R.war, ['magee', 'man'], 'FS', 52, 9, 44, {push: 1.05, sy: -0.03})]},
  {name: 'crate', why: 'cut in on the crate: the stencil and the barrels around it', keys: [
    K(R.crate, ['prop:crate', 'magee'], 'MCU', -16, 9, 40, {push: 1.06})]},
  {name: 'boss', why: 'his face: arms crossed, then the point up at the tank', keys: [
    K(R.boss, 'arms:magee', 'MCU', -13, 3, 40, {push: 1.07})]},
  // ---- 3. how big it was ----
  {name: 'scale1', why: 'crane up the painted wall from the yard floor', keys: [
    K(R.scale1, 'prop:tanklow', 'MS', 10, 3, 42, {push: 1.04}),
    K(R.scale1 + 1.55, 'prop:tankmid', 'MS', 10, 12, 42, {move: 'arc', lead: 0.5, dur: 1.4})]},
  {name: 'scale2', why: 'the crown against the rooftops, the figure at the foot of it', keys: [
    K(R.scale2, 'prop:tankcrown', 'MS', 6, 13, 42, {push: 1.05}),
    K(R.scale2 + 1.6, 'prop:tankcrown', 'MS', 6, 18, 42, {move: 'arc', lead: 0.4, dur: 1.4})]},
  // ---- 4. the leaks ----
  {name: 'leaks', why: 'the children at the base, the pails under a run', keys: [
    K(R.leaks, 'kid', 'MS', 16, 3, 40, {push: 1.07})]},
  {name: 'point', why: 'the neighbour pointing up the seams, the painter beside her', keys: [
    K(R.point, ['grandma', 'man'], 'MS', 6, 3, 42, {push: 1.06, sy: -0.02})]},
  // ---- 5. the numbers ----
  {name: 'num1', why: 'a lateral creep along the rivet bands and plate seams', keys: [
    K(R.num1, 'prop:plates', 'MS', 34, 4, 40, {push: 1.05}),
    K(R.num1 + 1.5, 'prop:plates', 'MS', 22, 5, 40, {move: 'pan', lead: 0.4, dur: 1.2})]},
  {name: 'num2', why: 'pull back until the whole tank is the frame', keys: [
    K(R.num2, 'prop:tankfull', 'FS', 5, 6, 42, {push: 0.94})]},
  // ---- 6. the split ----
  {name: 'split', why: 'wide on both men, the tank behind them; shake on the word', keys: [
    K(R.split, ['man', 'magee'], 'FS', 30, 4, 42, {push: 1.03, sy: -0.03})]},
  // ---- 7. the wave ----
  {name: 'wave', why: 'low on the street as the wall of syrup crosses it', keys: [
    K(R.wave, 'prop:floodwall', 'MS', 88, 13, 44, {push: 1.06})]},
  // ---- 8. the damage ----
  {name: 'crush', why: 'the wrecked frontage, crane back', keys: [
    K(R.crush, 'prop:rubble', 'MS', 62, 6, 42, {push: 1.05})]},
  {name: 'fire', why: 'the fire station, off its plinth', keys: [
    K(R.fire, 'prop:firehouse', 'FS', 70, 5, 40, {push: 1.05})]},
  {name: 'train', why: 'the bent elevated line, looking up', keys: [
    K(R.train, 'prop:trainbend', 'MS', 68, -6, 44, {push: 1.04})]},
  // ---- 9. the toll ----
  {name: 'toll', why: 'very slow push on the stopped street: buckets, ladders, no casualties', keys: [
    K(R.toll, 'prop:street', 'MS', 70, 8, 44, {push: 0.97})]},
  // ---- 10. the science ----
  {name: 'science', why: 'lock off, then push into the base plate of the section', keys: [
    K(R.science, 'prop:diagram', 'FS', 0, 5, 40, {push: 1.10})]},
  // ---- 11. the warning ----
  {name: 'warn', why: 'close on the painted seam as the film opens up', keys: [
    K(R.warn, ['man', 'magee'], 'MCU', 11, 3, 40, {push: 1.10, sy: -0.02})]},
  // ---- 12. the twist ----
  {name: 'twist', why: 'the courthouse steps, the papers, both men', keys: [
    K(R.twist, ['magee', 'man'], 'MS', 7, 4, 42, {push: 1.05, sy: -0.02})]},
  {name: 'out', why: 'the empty lot behind the iron fence, pulling back', keys: [
    K(R.out, 'prop:lotpad', 'MS', 6, 16, 42, {push: 0.93})]},
];

/** the split and the wave shake the camera; the picture itself does the rest */
export const KICKS: Kick[] = [
  {t: 29.62, a: 0.05, z: 0.02},   // "split"
  {t: 30.10, a: 0.03, z: 0.015},
  {t: 31.20, a: 0.02, z: 0.01},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
