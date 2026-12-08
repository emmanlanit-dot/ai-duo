// MILESTONE 1 solids: the engine's street block + the story's tank (so the checkers see it).
import {townSolids} from '../../engine/kits/downtown/townData';
import {TANK} from './stage';
type Box = [number, number, number, number, number, number, string];
// pulled 0.3 m behind the visible shell: the camera frames the tank's face, so its aim points must be able to sit
// just outside the collision volume without the occlusion gate treating the tank as a wall in front of itself.
const tankBox: Box = [TANK.x - TANK.r, TANK.x + TANK.r, 0, TANK.h, TANK.z - TANK.r + 0.3, TANK.z + TANK.r, 'molasses tank'];
export const SOLIDS: Box[] = [...townSolids(), tankBox];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
