// MILESTONE 1 camera: four takes = hard cuts, framing solved from the subjects.
// Ricks Clips grammar: open wide on the world, cut in on the hero object, cut to the face, pull back to the world.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
export const PROPS: Props = {
  tank: [[29.3, 3.0, 8.6], [1.65, 3.0, 1.65]],           // centre, half extents
  // the mid-height slice of the tank: framing the whole 9.6 m column would push the camera 20 m back and 6 m up,
  // which reads as a drone shot instead of a person standing in the street.
  tankmid: [[29.3, 2.8, 10.27], [1.5, 1.8, 0.06]],   // the tank's front face, so the camera frames the wall not the whole column
  smear: [[29.3, 2.6, 10.29], [0.9, 1.3, 0.06]],      // the fresh brown patch on the tank's front
};
export const TAKES: Take[] = [
  // Angles look across the street (camera in the roadway, tank against the shopfronts): the lamp posts sit behind the tank.
  {name: 'open', why: 'two-shot in front of the tank: the painter and the company man, slow push in', keys: [
    K(0, ['man', 'magee'], 'FS', 8, 4, 38, {push: 1.05, arc: 2, sy: -0.03})]},
  {name: 'paint', why: 'cut in on the painter reaching up at what he painted over', keys: [
    K(1.6, 'arms:man', 'MCU', 6, 4, 40, {push: 1.05})]},
  {name: 'boss', why: 'the company man, arms crossed: he knows what the tank feeds', keys: [
    K(4.184, 'arms:magee', 'MCU', -24, 3, 40, {push: 1.06})]},
  {name: 'two', why: 'low two-shot as he starts pointing up the tank', keys: [
    K(6.6, ['man', 'magee'], 'MS', 10, 3, 40, {push: 1.05, sy: -0.04})]},
  {name: 'wide', why: 'pull back: both men under the tank, the drips running down behind them', keys: [
    K(8.55, ['magee', 'man'], 'FS', 10, 4, 40, {push: 1.05, sy: -0.03})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
