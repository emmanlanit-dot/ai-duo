// SOLIDS for the checkers: only the big built things a camera could enter or a person could walk through.
// Props that are themselves camera subjects (the telescope, the masthead, the bison) are deliberately NOT here:
// the OCCL gate would read them as hiding themselves.
type Box = [number, number, number, number, number, number, string];

const room: Box[] = [
  [-4.9, 4.9, 0, 3.7, -4.7, -4.0, 'press room back wall'],
  [-5.0, -4.6, 0, 3.7, -4.7, 8.2, 'press room left wall'],
  [4.6, 5.0, 0, 3.7, -4.7, 8.2, 'press room right wall'],
  [2.55 - 1.1, 2.55 + 1.1, 0, 2.5, -3.5, -1.95, 'iron press'],
  [-1.9 - 1.0, -1.9 + 1.0, 0, 1.05, -2.4, -1.3, 'composing stone'],
  [1.55 - 0.85, 1.55 + 0.85, 0, 0.95, 0.9, 1.9, 'editor desk'],
];
// street boxes are limited to the street's own x range (it stands at x = 40): the press room at x = 0 must not
// inherit a facade that would read as hiding its subjects.
const street: Box[] = [
  [29, 52, 0, 14, -0.4, 0.2, 'street facades near'],
  [29, 52, 0, 14, 16.1, 16.9, 'street facades far'],
  [37.2, 37.65, 0, 3.9, 5.0, 5.45, 'gas lamp'],
];
const obs: Box[] = [
  [79.5, 80.5, 0, 2.8, -1.95, -0.85, 'telescope pier'],
];
const moon: Box[] = [];

export const SOLIDS: Box[] = [...room, ...street, ...obs, ...moon];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
