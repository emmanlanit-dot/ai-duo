// CAMERA - one take per beat, hard cuts, framing solved from subjects and named props.
// Grammar: open wide on the world, cut in on the object, cut to the face, pull back to the world.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // press room
  masthead: [[-1.9, 1.2, -1.5], [0.62, 0.4, 0.03]],
  press: [[2.55, 1.2, -2.7], [1.25, 1.2, 0.75]],
  stone: [[-1.9, 0.95, -1.85], [1.05, 0.62, 0.55]],
  types: [[-4.15, 1.75, -0.4], [1.35, 0.95, 0.35]],
  desk: [[1.55, 0.85, 1.5], [0.85, 0.55, 0.5]],
  rival: [[-1.55, 1.0, 1.0], [0.3, 0.22, 0.02]],
  // street
  sign: [[41.4, 3.45, 0.3], [1.3, 0.3, 0.05]],
  lamp: [[37.4, 3.6, 5.2], [0.3, 0.45, 0.3]],
  papers: [[41.3, 0.4, 0.55], [0.35, 0.3, 0.3]],
  street: [[40, 1.1, 2.2], [3.4, 1.1, 1.5]],
  // observatory
  telescope: [[80.1, 3.2, -0.35], [0.6, 2.5, 0.6]],
  eyepiece: [[80.2, 1.72, -2.05], [0.32, 0.42, 0.32]],
  tube: [[80.1, 3.1, -0.5], [0.5, 1.5, 0.5]],
  chart: [[82.9, 0.92, 1.6], [0.7, 0.18, 0.45]],
  // moon
  bison: [[118.6, 1.15, 0.6], [2.6, 1.35, 1.2]],
  goat: [[121.9, 0.75, -0.9], [0.85, 0.7, 0.45]],
  bats: [[120.6, 3.0, -4.4], [2.6, 1.3, 1.4]],
  bat1: [[119.4, 2.75, -4.4], [1.7, 1.35, 0.7]],
  bat2: [[121.5, 3.4, -6.0], [1.6, 1.3, 0.7]],
  earth: [[141, 17, -42], [3.0, 3.0, 3.0]],
  lodge: [[116.6, 0.8, -3.2], [1.5, 0.95, 1.15]],
  ground: [[120, 0.3, -8], [7, 0.3, 5]],
};

export const TAKES: Take[] = [
  // ---- the hook: the boy and the sheet ----
  {name: 'hook', why: 'open on the street: the newsboy holds up the morning sheet', keys: [
    K(R.hook, 'kid', 'FS', 17, -3, 62, {push: 1.03, sy: -0.02})]},
  // ---- the paper / the source ----
  {name: 'paper', why: 'the editor at the stone, the sheet in hand, the type bank behind', keys: [
    K(R.paper, 'arms:magee', 'FS', 30, 4, 42, {push: 1.12, sy: 0.04}),
    K(R.paper + 2.1, 'arms:magee', 'MS', 12, 3, 38, {move: 'arc', lead: 0.5, dur: 1.8, push: 1.10})]},
  {name: 'source', why: 'insert: the masthead and the Edinburgh line, a lateral drift across the page', keys: [
    K(R.source, ['prop:masthead', 'arms:magee'], 'MS', 3, 5, 44, {push: 1.04}),
    K(R.source + 2.6, ['prop:masthead', 'arms:magee'], 'MS', -3, 5, 44, {move: 'pan', lead: 0.5, dur: 1.6, push: 1.03})]},
  // ---- the claim: the telescope ----
  {name: 'claim', why: 'from the back of the dome: the brass tube crosses the slit, stars behind it', keys: [
    K(R.claim, 'prop:tube', 'MS', 100, 6, 46, {push: 1.10, sy: -0.02})]},
  // ---- the moon: the reported fauna ----
  {name: 'creatures', why: 'the herd and the horned animal on the crater floor, Earth behind', keys: [
    K(R.creatures, 'prop:bison', 'FS', 160, 10, 40, {push: 1.08, sy: -0.02}),
    K(R.creatures + 2.8, 'prop:goat', 'MS', 172, 4, 44, {move: 'arc', lead: 0.7, dur: 1.9})]},
  {name: 'batmen', why: 'low on the rim as the bat-men cross, wings against the black', keys: [
    K(R.batmen, 'prop:bat1', 'FS', 202, 2, 46, {push: 1.04, sy: 0.02}),
    K(R.batmen + 2.6, 'prop:bat2', 'FS', 168, 1, 46, {move: 'arc', lead: 0.8, dur: 1.9})]},
  // ---- the boom ----
  {name: 'boom', why: 'the queue at the office door, papers moving hand to hand', keys: [
    K(R.boom, ['kid', 'grandma'], 'FS', 14, 5, 42, {push: 1.05, sy: -0.02})]},
  // ---- the truth ----
  {name: 'why', why: 'lamp-lit: the editor writing the thing at his desk', keys: [
    K(R.why, 'arms:magee', 'MCU', 9, 4, 40, {push: 1.07, sy: -0.01}),
    K(R.why + 3.4, 'arms:magee', 'MS', 4, 5, 40, {move: 'arc', lead: 0.6, dur: 1.8, push: 1.04})]},
  {name: 'satire', why: 'he gestures at the rival sheets, the type bank looming', keys: [
    K(R.satire, 'arms:magee', 'MS', -6, 4, 40, {push: 1.06})]},
  {name: 'expose', why: 'the rival sheet lands beside the Sun; push on the prop as his face falls', keys: [
    K(R.expose, ['prop:rival', 'arms:magee'], 'MS', 4, 4, 42, {push: 1.08, sy: -0.02})]},
  {name: 'reaction', why: 'the reader lowers the paper, the boy shrugs', keys: [
    K(R.reaction, ['grandma', 'kid'], 'MS', -5, 3, 42, {push: 1.05, sy: -0.02})]},
  // ---- the twist: the lunar silhouette ----
  {name: 'twist', why: 'pull back off the bat-men to the empty crater and the Earth', keys: [
    K(R.twist, 'prop:bat1', 'MS', -8, -3, 42, {push: 1.02}),
    K(R.twist + 2.0, 'prop:earth', 'WS', 5, 3, 44, {move: 'pullpush', lead: 0.8, dur: 1.8, bump: 0.25, push: 0.97})]},
];

/** no camera hits in this film: the story's shocks are editorial, not physical */
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
