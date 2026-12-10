// Seward's Folly solids for the checkers: x0,x1,y0,y1,z0,z1,name. Must match the boxes drawn in set.tsx.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-1.1, 1.1, 0, 0.8, -2.0, -1.2, 'desk'],
  [-4.0, 4.0, 0, 3.4, -3.4, -3.3, 'back wall'],
  [-4.1, -4.0, 0, 3.4, -3.4, 2.0, 'left wall'],
  [4.0, 4.1, 0, 3.4, -3.4, 2.0, 'right wall'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
