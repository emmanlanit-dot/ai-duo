// STREET PIECES - everything the story needs that the kit's downtown block does not already have.
// All of it is flat cel paint on canvas (MeshBasicMaterial) in the kit's palette, so it keeps the ink pass and
// never clips under the 6.4-intensity sun. Each piece is switched on by its shot in set.tsx.
//
// Every material and texture is built ONCE at module level: creating materials inside the render function makes
// the renderer compile a new shader per frame, which costs seconds per frame instead of milliseconds.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {brickTex, cobbleTex, cv, molassesTex, plankTex, signTex, tex} from './tex';

const M = (o: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial(o);
const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 16);
const SPH = new THREE.SphereGeometry(1, 14, 10);
const PLANE = new THREE.PlaneGeometry(1, 1);

/** a rounded flood wall of molasses: the leading face, a crest, and the syrup running off it */
function floodWallTex(): THREE.CanvasTexture {
  const W = 1024, H = 512, c = cv(W, H), g = c.getContext('2d')!;
  const base = molassesTex(5).image as HTMLCanvasElement;
  for (let y = 0; y < H; y += 512) for (let x = 0; x < W; x += 512) g.drawImage(base, x, y, 512, 512);
  const gr = g.createLinearGradient(0, 0, 0, 90);
  gr.addColorStop(0, 'rgba(124,74,34,.8)'); gr.addColorStop(1, 'rgba(124,74,34,0)');
  g.fillStyle = gr; g.fillRect(0, 0, W, 90);
  g.fillStyle = 'rgba(20,9,4,.55)'; g.fillRect(0, H - 60, W, 60);
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * W, w = 6 + Math.random() * 26, h = 80 + Math.random() * 300;
    g.fillStyle = `rgba(${86 + Math.random() * 40 | 0},${50 + Math.random() * 26 | 0},${22 + Math.random() * 14 | 0},${0.08 + Math.random() * 0.14})`;
    g.beginPath(); g.roundRect(x, 60 + Math.random() * 120, w, h, w / 2); g.fill();
  }
  return tex(c, true);
}

/** the cut-away teaching card (the science beat): a sectioned tank, depth arrows, two labels */
function diagramTex(): THREE.CanvasTexture {
  const W = 1180, H = 2100, c = cv(W, H), g = c.getContext('2d')!;
  g.fillStyle = '#241c1a'; g.fillRect(0, 0, W, H);
  const vig = g.createRadialGradient(W / 2, H * 0.45, 200, W / 2, H * 0.45, W * 0.95);
  vig.addColorStop(0, 'rgba(88,64,58,.55)'); vig.addColorStop(1, 'rgba(10,6,6,.92)');
  g.fillStyle = vig; g.fillRect(0, 0, W, H);
  const cx = W / 2, top = 400, bot = 1500, hw = 360, wall = 32;
  g.fillStyle = '#6b5a44'; g.fillRect(cx - hw, top, hw * 2, bot - top);
  g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(cx - hw, top, wall, bot - top); g.fillRect(cx + hw - wall, top, wall, bot - top);
  g.fillStyle = '#3d2a14'; g.fillRect(cx - hw + wall, top + 150, (hw - wall) * 2, bot - top - 150);
  g.fillStyle = '#7a4a1c'; g.fillRect(cx - hw + wall, top + 130, (hw - wall) * 2, 26);
  // the thin steel at the base, called out
  g.fillStyle = '#b2391f'; g.fillRect(cx - hw, bot - 26, wall, 26); g.fillRect(cx + hw - wall, bot - 26, wall, 26);
  g.fillStyle = '#f2e3c0'; g.font = '900 50px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center';
  g.fillText('THIN STEEL', cx, bot + 90);
  g.strokeStyle = '#f2e3c0'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - 210, bot + 20); g.lineTo(cx - 150, bot + 50); g.stroke();
  // the bottom pushing out
  g.strokeStyle = '#d8b070'; g.lineWidth = 10; g.beginPath(); g.moveTo(cx - hw - 6, bot - 90);
  g.quadraticCurveTo(cx - hw - 90, bot - 20, cx - hw - 6, bot + 40); g.stroke();
  // depth arrows: longer as they go down
  const ax = cx - 40;
  for (let i = 0; i < 5; i++) {
    const y = top + 220 + i * 210, len = 80 + i * 68;
    g.strokeStyle = '#f6e2b0'; g.lineWidth = 12; g.beginPath(); g.moveTo(ax, y); g.lineTo(ax, y + len); g.stroke();
    g.beginPath(); g.moveTo(ax - 26, y + len - 26); g.lineTo(ax, y + len); g.lineTo(ax + 26, y + len - 26); g.closePath(); g.fillStyle = '#f6e2b0'; g.fill();
  }
  g.fillStyle = '#f6e2b0'; g.font = '900 74px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center';
  g.fillText('PRESSURE', cx, top + 640);
  g.fillText('GROWS', cx, top + 730);
  g.fillText('WITH DEPTH', cx, top + 820);
  g.fillStyle = '#241c1a'; g.fillRect(0, 0, W, 250);
  g.fillStyle = '#e9b64a'; g.font = '900 96px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center';
  g.fillText('WHY IT SPLIT', W / 2, 160);
  g.fillStyle = '#f2e3c0'; g.font = '900 44px "Archivo Black", Impact, sans-serif';
  g.fillText('a section through the tank', W / 2, 225);
  return tex(c);
}

const TL = {flood: null as any, diagram: null as any, brick: null as any, stone: null as any, woodP: null as any,
  brickFire: null as any, signFire: null as any, signCourt: null as any, paper: null as any, syrup: null as any, bomb: null as any, pool: null as any};
function lazy() {
  TL.flood ??= floodWallTex(); TL.diagram ??= diagramTex();
  TL.brick ??= brickTex('#86432f', '#a8987c', 31); TL.brick.repeat.set(6, 2.4);
  TL.stone ??= cobbleTex();
  TL.woodP ??= plankTex('#5c3a22');
  TL.brickFire ??= brickTex('#9a3f28', '#c2ab86', 23); TL.brickFire.repeat.set(9, 3.2);
  TL.signFire ??= signTex('ENGINE 31', '#241726', '#e9b64a', 1024, 220);
  TL.signCourt ??= signTex('COURTHOUSE', '#efe6d4', '#3a2a20', 1024, 200);
  TL.syrup ??= molassesTex(13); TL.syrup.repeat.set(6, 6);
  TL.pool ??= molassesTex(9); TL.pool.repeat.set(8, 8);
  TL.bomb ??= signTex('BOMB?', '#f6f0e2', '#241726', 512, 300);
}
/** every shared material in the film, made once */
const MT = {
  get flood() { lazy(); return (MT._flood ??= M({map: TL.flood})); }, _flood: null as any,
  get diagram() { lazy(); return (MT._diagram ??= M({map: TL.diagram})); }, _diagram: null as any,
  get brick() { lazy(); return (MT._brick ??= M({map: TL.brick})); }, _brick: null as any,
  get stone() { lazy(); return (MT._stone ??= M({map: TL.stone})); }, _stone: null as any,
  get wood() { lazy(); return (MT._wood ??= M({map: TL.woodP})); }, _wood: null as any,
  get brickFire() { lazy(); return (MT._bf ??= M({map: TL.brickFire})); }, _bf: null as any,
  get signFire() { lazy(); return (MT._sf ??= M({map: TL.signFire})); }, _sf: null as any,
  get signCourt() { lazy(); return (MT._sc ??= M({map: TL.signCourt})); }, _sc: null as any,
  get syrup() { lazy(); return (MT._sy ??= M({map: TL.syrup})); }, _sy: null as any,
  get bomb() { lazy(); return (MT._b ??= M({map: TL.bomb})); }, _b: null as any,
  get pool() { lazy(); return (MT._pool ??= M({map: TL.pool})); }, _pool: null as any,
  // flat colours
  ink: M({color: '#1b1614'}), steel: M({color: '#3f4a44'}), steelDark: M({color: '#26302c'}),
  lampPost: M({color: '#2f3238'}), lampGlow: M({color: '#e9b64a'}), trim: M({color: '#efe6d4'}),
  stoneTrim: M({color: '#cbb894'}), paper: M({color: '#f6f0e2'}), doorWood: M({color: '#4a3226'}),
  doorRed: M({color: '#8a2a1e'}), carRed: M({color: '#7a2f2a'}), carWin: M({color: '#e8dcc0'}),
  carWinLit: M({color: '#f2c46a'}), carInk: M({color: '#2b2520'}), gap: M({color: '#0f0c0b'}),
  iron: M({color: '#2f3238'}), weed: M({color: '#5d6a3a'}), pad: M({color: '#4a3f36'}),
  dark: M({color: '#171112'}), panel: M({color: '#140f10'}), barrelIn: M({color: '#3a2718'}),
  court: M({color: '#3a2a20'}), bucketTop: M({color: '#3a2718'}),
};


/** the flood: a wall of syrup crossing the street plus the pool it leaves behind */
export const Flood: React.FC<{f: number; t: number}> = ({t}) => {
  const x = 62 - t * 9;   // travels west along the street, slower than life so it can be read
  return (
    <group>
      <mesh geometry={PLANE} material={MT.pool} rotation={[-Math.PI / 2, 0, 0]} position={[10, 0.02, 13.2]} scale={[90, 12, 1]} />
      <group position={[x, 0, 10.5]} rotation={[0, -0.06, 0]}>
        <mesh geometry={BOX} material={MT.flood} position={[0, 2.1, 0]} scale={[13, 4.2, 4.0]} />
        <mesh geometry={CYL} material={MT.flood} position={[0, 4.2, 0]} rotation={[0, 0, Math.PI / 2]} scale={[2.2, 13, 1.8]} />
        {[-5, -2.2, 0.6, 3.4, 5.6].map((dx, i) => (
          <mesh key={i} geometry={SPH} material={MT.flood} position={[dx, 4.1 + (i % 2) * 0.5, -0.4]} scale={[1.6, 1.1, 1.4]} />
        ))}
        {[0.8, 1.0, 1.2, 1.4].map((k, i) => (
          <mesh key={i} geometry={BOX} material={MT.flood} position={[6.4 - i * 0.15, 2.1 * k * 0.65, 2.6 + i * 0.2]} scale={[0.35, 4.0 * k, 0.5]} rotation={[0, 0, 0.12]} />
        ))}
      </group>
    </group>
  );
};

const CHUNKS = (() => {
  let s = 3; const r = () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
  return Array.from({length: 26}, (_, i) => ({
    p: [2 + r() * 15, 0.12 + r() * 0.4, 9 + r() * 7] as [number, number, number],
    s: [0.4 + r() * 1.5, 0.24 + r() * 0.7, 0.4 + r() * 1.3] as [number, number, number],
    r: [r() * 0.5, r() * 3, r() * 0.5] as [number, number, number], brick: i % 3 !== 0,
  }));
})();

/** wreckage: a blocked street, fallen brick, a crushed shopfront, a bent lamp */
export const Rubble: React.FC = () => (
  <group>
    <mesh geometry={BOX} material={MT.ink} position={[8.5, 2.0, 4.4]} scale={[6.4, 4.0, 1.2]} />
    <mesh geometry={BOX} material={MT.brick} position={[8.5, 4.3, 4.4]} scale={[6.8, 0.7, 1.6]} rotation={[0, 0, 0.02]} />
    <mesh geometry={BOX} material={MT.wood} position={[5.4, 0.5, 6.2]} scale={[3.4, 0.22, 1.2]} rotation={[0, 0.2, 0.5]} />
    <mesh geometry={BOX} material={MT.wood} position={[11.4, 0.6, 6.6]} scale={[3.0, 0.2, 1.1]} rotation={[0, -0.3, -0.42]} />
    {CHUNKS.map((c, i) => (
      <mesh key={i} geometry={BOX} material={c.brick ? MT.brick : MT.stone} position={c.p} scale={c.s} rotation={c.r} />
    ))}
    <group position={[15.6, 0, 7.9]} rotation={[0, 0, 0.5]}>
      <mesh geometry={CYL} material={MT.lampPost} position={[0, 2.2, 0]} scale={[0.09, 4.4, 0.09]} />
      <mesh geometry={BOX} material={MT.lampGlow} position={[0, 4.5, 0]} scale={[0.5, 0.5, 0.5]} rotation={[0, 0.6, 0]} />
    </group>
  </group>
);

/** the fire station, shoved off its plinth */
export const FireHouse: React.FC = () => (
  <group position={[-15.5, 0, 6.2]} rotation={[0, 0.06, -0.045]}>
    <mesh geometry={BOX} material={MT.stone} position={[0, 0.12, 0]} scale={[13, 0.24, 3.2]} />
    <mesh geometry={BOX} material={MT.brickFire} position={[0, 4.4, 0]} scale={[12.4, 8.6, 3.0]} />
    <mesh geometry={BOX} material={MT.stoneTrim} position={[0, 8.85, 0]} scale={[13, 0.5, 3.4]} />
    {[-3.1, 3.1].map((dx) => (
      <group key={dx} position={[dx, 0, 1.55]}>
        <mesh geometry={BOX} material={MT.doorWood} position={[0, 2.15, 0]} scale={[3.6, 4.3, 0.14]} />
        <mesh geometry={BOX} material={MT.doorWood} position={[0, 4.45, -0.05]} scale={[2.5, 0.7, 0.14]} />
        <mesh geometry={BOX} material={MT.doorRed} position={[0, 3.1, 0.09]} scale={[3.4, 0.18, 0.06]} />
        <mesh geometry={BOX} material={MT.doorRed} position={[0, 0.5, 0.06]} scale={[3.8, 0.24, 0.18]} />
      </group>
    ))}
    <mesh geometry={PLANE} material={MT.signFire} position={[0, 6.9, 1.56]} scale={[6.4, 1.38, 1]} />
    <mesh geometry={BOX} material={MT.gap} position={[-5.4, 0.3, 1.5]} scale={[1.8, 0.6, 0.3]} />
  </group>
);

/** the elevated line, bent, with a car hanging off it */
export const Viaduct: React.FC = () => (
  <group>
    <group position={[19, 9.2, 12]} rotation={[0, 0, 0.02]}>
      <mesh geometry={BOX} material={MT.steel} position={[-9, 0, 0]} scale={[26, 0.5, 6]} />
      <mesh geometry={BOX} material={MT.steelDark} position={[-9, -0.5, 0]} scale={[26, 0.5, 4.4]} />
      {[-20, -14, -8, -2, 4].map((dx) => (
        <mesh key={dx} geometry={BOX} material={MT.steel} position={[dx, -0.9, 2.6]} scale={[0.24, 1.1, 0.24]} />
      ))}
    </group>
    <group position={[24.4, 9.0, 12]} rotation={[0, 0, -0.24]}>
      <mesh geometry={BOX} material={MT.steel} position={[3, 0, 0]} scale={[13, 0.5, 6]} />
      <mesh geometry={BOX} material={MT.steelDark} position={[3, -0.5, 0]} scale={[13, 0.5, 4.4]} />
      <group position={[4.6, 1.5, 0]} rotation={[0, 0, -0.16]}>
        <mesh geometry={BOX} material={MT.carRed} scale={[11, 3.0, 3.6]} />
        <mesh geometry={BOX} material={MT.carWin} position={[0, 0.55, 1.84]} scale={[9.4, 0.9, 0.1]} />
        <mesh geometry={BOX} material={MT.carWinLit} position={[0, 0.55, -1.84]} scale={[9.4, 0.9, 0.1]} />
        {[-4, -1.4, 1.4, 4].map((dx) => (
          <mesh key={dx} geometry={BOX} material={MT.carInk} position={[dx, 0.62, 1.9]} scale={[1.6, 1.0, 0.06]} />
        ))}
      </group>
    </group>
    {[-6, 25].map((x) => (
      <group key={x} position={[x, 0, 12]}>
        <mesh geometry={BOX} material={MT.steel} position={[0, 4.4, 2.8]} scale={[0.7, 8.8, 0.7]} />
        <mesh geometry={BOX} material={MT.steel} position={[0, 4.4, -2.8]} scale={[0.7, 8.8, 0.7]} />
        <mesh geometry={BOX} material={MT.steel} position={[0, 8.4, 0]} scale={[0.9, 0.6, 6.6]} />
      </group>
    ))}
  </group>
);

/** the courthouse portico: steps, columns, entablature; the papers are the story's prop */
export const Courthouse: React.FC<{papers: number}> = ({papers}) => (
  <group position={[12, 0, 6.0]}>
    {[0, 1, 2].map((i) => (
      <mesh key={i} geometry={BOX} material={MT.stone} position={[0, 0.18 + i * 0.36, 1.5 - i * 0.6]} scale={[15 - i * 0.5, 0.36, 2.4]} />
    ))}
    {[-5.2, -2.6, 0, 2.6, 5.2].map((dx) => (
      <group key={dx} position={[dx, 1.08, -0.6]}>
        <mesh geometry={CYL} material={MT.trim} position={[0, 3.6, 0]} scale={[0.42, 7.2, 0.42]} />
        <mesh geometry={BOX} material={MT.trim} position={[0, 7.35, 0]} scale={[1.1, 0.3, 1.1]} />
        <mesh geometry={BOX} material={MT.trim} position={[0, 0.15, 0]} scale={[1.1, 0.3, 1.1]} />
      </group>
    ))}
    <mesh geometry={BOX} material={MT.trim} position={[0, 7.8, -0.6]} scale={[13, 0.9, 2.6]} />
    <mesh geometry={BOX} material={MT.stoneTrim} position={[0, 8.7, -0.6]} scale={[13.6, 0.5, 3.0]} />
    <mesh geometry={PLANE} material={MT.signCourt} position={[0, 7.8, 0.72]} scale={[7.6, 1.5, 1]} />
    <mesh geometry={BOX} material={MT.court} position={[0, 2.6, -2.4]} scale={[4.2, 5.2, 0.4]} />
    {papers > 0 && Array.from({length: 7}, (_, i) => (
      <mesh key={i} geometry={PLANE} material={MT.paper} position={[-3 + i * 1.4, 3.2 + (i % 3) * 0.8, 1.2 + (i % 2) * 0.5]}
        rotation={[0.2 + i * 0.1, i * 0.4, -0.3 + i * 0.2]} scale={[0.62, 0.8, 1]} />
    ))}
    {papers > 1 && <mesh geometry={PLANE} material={MT.bomb} position={[0.4, 5.4, 1.9]} rotation={[0.08, 0.16, 0.1]} scale={[1.5, 0.9, 1]} />}
  </group>
);

const WEEDS = Array.from({length: 18}, (_, i) => ({
  p: [105 + (i * 3.7) % 30, 0.16 + (i % 3) * 0.1, -2 - (i * 5.1) % 16] as [number, number, number],
  s: [0.5 + (i % 3) * 0.2, 0.24, 0.5] as [number, number, number],
}));

/** the empty fenced lot, dusk: iron fence, weeds, the pad where the tank stood */
export const EmptyLot: React.FC<{pad: boolean}> = ({pad}) => (
  <group>
    <mesh geometry={BOX} material={MT.pad} position={[120, 0.14, -8]} scale={[13.4, 0.28, 13.4]} visible={pad} />
    {[...Array(15)].map((_, i) => (
      <group key={i} position={[104.5 + i * 2.2, 0, 6.6]}>
        <mesh geometry={BOX} material={MT.iron} position={[0, 1.1, 0]} scale={[0.07, 2.2, 0.07]} />
        <mesh geometry={BOX} material={MT.iron} position={[0, 2.1, 0]} scale={[2.2, 0.07, 0.07]} />
        {[...Array(5)].map((__, j) => (
          <mesh key={j} geometry={BOX} material={MT.iron} position={[-0.9 + j * 0.45, 1.2, 0]} scale={[0.05, 2.0, 0.05]} />
        ))}
      </group>
    ))}
    {WEEDS.map((w, i) => <mesh key={i} geometry={SPH} material={MT.weed} position={w.p} scale={w.s} />)}
    <mesh geometry={BOX} material={MT.stone} position={[120, 0.05, -8]} scale={[13.6, 0.1, 13.6]} />
  </group>
);

/** the diagram card on the science beat */
export const DiagramCard: React.FC = () => (
  <group position={[0, 0, 90]}>
    <mesh geometry={PLANE} material={MT.dark} position={[0, 0, -1.2]} scale={[60, 40, 1]} />
    <mesh geometry={PLANE} material={MT.panel} position={[0, -0.16, 9]} rotation={[-Math.PI / 2, 0, 0]} scale={[100, 70, 1]} />
    <mesh geometry={PLANE} material={MT.diagram} scale={[8.1, 14.4, 1]} />
  </group>
);

const BUCKETS: [number, number][] = [[10.5, 10.2], [11.6, 11.4], [13.2, 9.4], [15.4, 11.9], [16.6, 10.4]];
const LADDERS: [number, number, number][] = [[9.6, 7.6, 0.22], [18.2, 7.4, -0.16]];

/** buckets, ladders and hardening syrup on the cobbles (the toll beat) */
export const StreetAftermath: React.FC = () => (
  <group>
    <mesh geometry={PLANE} material={MT.syrup} rotation={[-Math.PI / 2, 0, 0]} position={[14, 0.035, 11.5]} scale={[26, 9, 1]} />
    {BUCKETS.map(([x, z], i) => (
      <group key={i} position={[x, 0, z]}>
        <mesh geometry={CYL} material={MT.iron} position={[0, 0.18, 0]} scale={[0.24, 0.36, 0.24]} />
        <mesh geometry={CYL} material={MT.bucketTop} position={[0, 0.36, 0]} scale={[0.21, 0.03, 0.21]} />
      </group>
    ))}
    {LADDERS.map(([x, z, tilt], i) => (
      <group key={i} position={[x, 0, z]} rotation={[0, 0, tilt]}>
        <mesh geometry={BOX} material={MT.wood} position={[-0.2, 1.6, 0]} scale={[0.1, 3.2, 0.1]} />
        <mesh geometry={BOX} material={MT.wood} position={[0.32, 1.6, 0]} scale={[0.1, 3.2, 0.1]} />
        {[...Array(7)].map((__, j) => <mesh key={j} geometry={BOX} material={MT.wood} position={[0.06, 0.4 + j * 0.45, 0]} scale={[0.55, 0.07, 0.07]} />)}
      </group>
    ))}
  </group>
);
