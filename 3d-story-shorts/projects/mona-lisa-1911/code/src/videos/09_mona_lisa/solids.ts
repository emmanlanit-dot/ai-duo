// MILESTONE solids: the 1911 Louvre kit (gallery, quay facade, print shop) + the story props.
import {gallerySolids} from '../../engine/kits/louvre1911/gallery';
import {facadeSolids} from '../../engine/kits/louvre1911/facade';
import {shopSolids} from '../../engine/kits/louvre1911/printshop';
import {EASEL} from '../../engine/kits/louvre1911/gallery';
type Box = [number, number, number, number, number, number, string];

const easel: Box = [EASEL.x - 0.45, EASEL.x + 0.45, 0, 2.1, EASEL.z - 0.4, EASEL.z + 0.35, 'copyist easel'];
export const SOLIDS: Box[] = [...gallerySolids(), ...facadeSolids(), ...shopSolids(), easel];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
