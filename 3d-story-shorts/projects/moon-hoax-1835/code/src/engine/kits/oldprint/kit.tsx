// ENGINE kit oldprint (2026-12-08, The Great Moon Hoax 1835).
// Four dressed locations, built the way the things are built: an 1835 printing house, its street, the Cape
// observatory dome, and the lunar surface the Sun invented. PBR materials from ./mats (albedo + normal + roughness).
// Positions are local to `x` so a story can place the whole location anywhere in the world.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {makeMaterials, repM, type KitM, signTex, chartTex, starTex, skyTex} from './mats';
import type {Tod} from '../../look/look';

let _M: KitM | null = null;
export const kitM = () => (_M ??= makeMaterials());

type V3 = [number, number, number];
const rnd = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

const Bx: React.FC<{s: V3; p: V3; m: THREE.Material; r?: V3; cast?: boolean}> = ({s, p, m, r, cast = true}) => (
  <mesh position={p} rotation={r} material={m} castShadow={cast} receiveShadow>{<boxGeometry args={s} />}</mesh>);
const Cy: React.FC<{rt: number; rb?: number; h: number; p: V3; m: THREE.Material; r?: V3; seg?: number; cast?: boolean}> = ({rt, rb, h, p, m, r, seg = 20, cast = true}) => (
  <mesh position={p} rotation={r} material={m} castShadow={cast} receiveShadow>{<cylinderGeometry args={[rt, rb ?? rt, h, seg]} />}</mesh>);
const Sp: React.FC<{r: number; p: V3; m: THREE.Material; scale?: V3; seg?: number; cast?: boolean}> = ({r, p, m, scale, seg = 18, cast = true}) => (
  <mesh position={p} scale={scale} material={m} castShadow={cast} receiveShadow>{<sphereGeometry args={[r, seg, Math.max(8, seg / 2)]} />}</mesh>);

/** a ring of bolt heads (n <= 16), placed on a cylinder face */
const Bolts: React.FC<{n: number; p: V3; axis: 'x' | 'y' | 'z'; radius: number; m: THREE.Material; size?: number}> = ({n, p, axis, radius, m, size = 0.035}) => (
  <group>{Array.from({length: n}, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const q: V3 = axis === 'x' ? [p[0], p[1] + Math.sin(a) * radius, p[2] + Math.cos(a) * radius]
      : axis === 'y' ? [p[0] + Math.sin(a) * radius, p[1], p[2] + Math.cos(a) * radius]
        : [p[0] + Math.sin(a) * radius, p[1] + Math.cos(a) * radius, p[2]];
    return <Sp key={i} r={size} p={q} m={m} seg={6} />;
  })}</group>);

const Sign: React.FC<{lines: string[]; p: V3; s: [number, number]; r?: V3; bg?: string; fg?: string}> = ({lines, p, s, r, bg, fg}) => {
  const m = useMemo(() => new THREE.MeshStandardMaterial({map: signTex(lines, {bg, fg}), roughness: 0.75, metalness: 0}), [lines.join('|'), bg, fg]);
  return <mesh position={p} rotation={r} material={m}>{<planeGeometry args={s} />}</mesh>;
};

// ===================================================================================== PRESS ROOM
export const PRESS = {x: 0, back: -4.3, left: -4.7, right: 4.7, desk: [1.55, 0, 1.5] as V3};

export const PressRoom: React.FC<{x?: number; f: number}> = ({x = 0, f}) => {
  const M = kitM(), X = x;
  const S = useMemo(() => ({floor: repM(M.oak, 6, 8), wall: repM(M.plaster, 4, 2), beam: repM(M.oak, 8, 1)}), [M]);
  const flick = 0.92 + 0.08 * Math.sin(f * 0.37) * Math.sin(f * 0.11 + 1.3);
  return (<group position={[X, 0, 0]}>
    {/* floor: oak boards, worn along the routes between press, stone and desk */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1.6]} receiveShadow material={S.floor}>
      <planeGeometry args={[9.6, 12.4]} />
    </mesh>
    {/* back wall with two recessed windows */}
    <Bx s={[9.6, 3.7, 0.3]} p={[0, 1.85, PRESS.back - 0.15]} m={S.wall} />
    <Bx s={[9.6, 0.32, 0.42]} p={[0, 0.16, PRESS.back + 0.05]} m={M.oak} />
    {[-2.55, 0.55].map((wx, i) => (<group key={i} position={[wx, 2.05, PRESS.back + 0.02]}>
      <mesh material={M.glassDark}><planeGeometry args={[1.5, 1.55]} /></mesh>
      <Bx s={[1.72, 0.14, 0.26]} p={[0, 0.84, 0]} m={M.stone} />
      <Bx s={[1.72, 0.12, 0.3]} p={[0, -0.8, 0]} m={M.stone} />
      <Bx s={[0.14, 1.72, 0.26]} p={[-0.78, 0, 0]} m={M.stone} />
      <Bx s={[0.14, 1.72, 0.26]} p={[0.78, 0, 0]} m={M.stone} />
      {[-0.72, -0.24, 0.24, 0.72].map((mx) => <Bx key={mx} s={[0.05, 1.58, 0.08]} p={[mx, 0, 0.02]} m={M.oak} />)}
      {[-0.33, 0.33].map((my) => <Bx key={my} s={[1.56, 0.05, 0.08]} p={[0, my, 0.02]} m={M.oak} />)}
      {/* daylight through the glass: a soft glowing card, the room's cool side */}
      <mesh position={[0, 0, -0.06]}><planeGeometry args={[1.4, 1.44]} /><meshBasicMaterial color="#b9cddd" transparent opacity={0.8} /></mesh>
      <Bx s={[1.9, 0.22, 0.5]} p={[0, 0.94, 0.14]} m={M.stone} />
    </group>))}
    {/* side walls: left with the type-case bank, right with pinned sheets and a clock */}
    <Bx s={[0.3, 3.7, 12.6]} p={[PRESS.left - 0.15, 1.85, 1.6]} m={S.wall} />
    <Bx s={[0.3, 3.7, 12.6]} p={[PRESS.right + 0.15, 1.85, 1.6]} m={S.wall} />
    <Bx s={[0.42, 0.34, 12.6]} p={[PRESS.left + 0.05, 3.1, 1.6]} m={M.oak} />
    <Bx s={[0.42, 0.34, 12.6]} p={[PRESS.right - 0.05, 3.1, 1.6]} m={M.oak} />
    {/* ceiling with rafters and hanging sheaves */}
    {[-3.4, -1.6, 0.2, 2.0, 3.8, 5.6].map((z) => <Bx key={z} s={[9.6, 0.2, 0.24]} p={[0, 3.34, z]} m={S.beam} />)}
    <Bx s={[9.6, 0.12, 12.6]} p={[0, 3.5, 1.6]} m={S.wall} />
    {[[-2.2, -1.9], [1.9, -2.6], [0.2, 3.1]].map(([sx, sz], i) => <group key={i} position={[sx, 3.2, sz]}>
      <Cy rt={0.012} h={0.5} p={[0, -0.25, 0]} m={M.ink} seg={6} />
      <mesh position={[0, -0.62, 0]} rotation={[0, 0, 0.07 * Math.sin(f / 40 + i)]} material={M.paper}><boxGeometry args={[0.55, 0.5, 0.02]} /></mesh>
    </group>)}

    {/* ---------- the hand press ---------- */}
    <group position={[2.55, 0, -2.7]}>
      {/* plinth and cheeks */}
      <Bx s={[2.15, 0.22, 1.25]} p={[0, 0.11, 0]} m={M.stone} />
      {[-0.86, 0.86].map((sx) => <Bx key={sx} s={[0.2, 2.1, 1.05]} p={[sx, 1.2, 0]} m={M.iron} />)}
      <Bx s={[2.0, 0.26, 1.0]} p={[0, 2.28, 0]} m={M.iron} />
      <Bx s={[2.02, 0.06, 1.02]} p={[0, 2.43, 0]} m={M.iron} />
      {[-0.86, 0.86].map((sx) => <Bolts key={sx} n={10} p={[sx * 0.66, 1.2, 0.54]} axis="z" radius={0.36} m={M.iron} size={0.03} />)}
      {/* coffin-shaped bed on rails, tympan + frisket */}
      <Bx s={[1.18, 0.09, 0.86]} p={[0, 0.86, 0.28]} m={M.iron} />
      <Bx s={[1.2, 0.3, 0.88]} p={[0, 0.68, 0.28]} m={M.oak} />
      <Bx s={[0.78, 0.03, 0.56]} p={[0, 1.0, 0.28]} m={M.paper} />
      <Bx s={[0.7, 0.02, 0.48]} p={[0, 1.05, 0.28]} m={M.page} />
      {/* platen + screw + star wheel */}
      <Bx s={[0.95, 0.2, 0.7]} p={[0, 1.24, 0.28]} m={M.iron} />
      <Cy rt={0.075} h={0.95} p={[0, 1.78, 0.28]} m={M.iron} seg={14} />
      <Cy rt={0.19} h={0.1} p={[0, 1.52, 0.28]} m={M.iron} seg={20} />
      <mesh position={[0, 2.05, 0.28]} rotation={[Math.PI / 2, 0, 0]} material={M.iron}><torusGeometry args={[0.34, 0.035, 8, 20]} /></mesh>
      {Array.from({length: 6}, (_, i) => <Bx key={i} s={[0.62, 0.035, 0.035]} p={[0, 2.05, 0.28]} r={[0, (i / 6) * Math.PI, 0]} m={M.iron} />)}
      {/* long bar (the lever a boy pulled) */}
      <Bx s={[0.07, 0.07, 1.55]} p={[0.94, 1.75, 0.62]} r={[0.34, 0, 0]} m={M.oak} />
      <Sp r={0.075} p={[0.94, 1.58, 1.38]} m={M.iron} seg={10} />
      {/* ink dabber + ink block on the bed */}
      <Cy rt={0.085} h={0.1} p={[-0.45, 1.1, 0.55]} m={M.ink} seg={12} />
      <Sp r={0.11} p={[0.42, 1.1, 0.05]} m={M.leather} seg={12} />
    </group>

    {/* ---------- composing stone + type case bank ---------- */}
    <group position={[-1.9, 0, -1.85]}>
      <Bx s={[1.9, 0.14, 1.0]} p={[0, 0.94, 0]} m={M.stone} />   {/* marble/stone top */}
      <Bx s={[1.74, 0.8, 0.86]} p={[0, 0.5, 0]} m={M.pine} />
      <Bx s={[1.6, 0.04, 0.7]} p={[0, 1.03, 0]} m={M.leather} />
      <Bx s={[0.55, 0.03, 0.42]} p={[-0.45, 1.06, 0.05]} m={M.page} />
      <Bx s={[0.4, 0.03, 0.3]} p={[0.5, 1.06, -0.2]} m={M.paper} />
      <Bx s={[0.47, 0.18, 0.34]} p={[0.56, 1.15, 0.18]} m={M.pine} />   {/* galley tray */}
      <Cy rt={0.05} h={0.12} p={[-0.72, 1.1, -0.3]} m={M.ink} seg={12} />
      <Bx s={[0.3, 0.02, 0.16]} p={[-0.15, 1.05, -0.3]} r={[0, 0.2, 0]} m={M.iron} />   {/* composing stick */}
    </group>
    {/* type case bank: 6 x 10 compartments with standing type */}
    <group position={[PRESS.left + 0.55, 0, -0.4]} rotation={[0, Math.PI / 2, 0]}>
      <Bx s={[2.5, 1.5, 0.42]} p={[0, 1.42, 0]} m={M.oak} />
      <Bx s={[2.44, 0.06, 0.36]} p={[0, 2.16, 0]} m={M.oak} />
      <Bx s={[2.3, 0.04, 0.32]} p={[0, 1.75, 0.04]} r={[0.22, 0, 0]} m={M.oak} />
      {Array.from({length: 7}, (_, i) => <Bx key={'v' + i} s={[0.025, 0.66, 0.3]} p={[-1.08 + i * 0.36, 1.78, 0]} m={M.oak} />)}
      {Array.from({length: 3}, (_, i) => <Bx key={'h' + i} s={[2.2, 0.025, 0.3]} p={[0, 1.5 + i * 0.21, 0]} m={M.oak} />)}
      {Array.from({length: 48}, (_, i) => { const cx = -1.02 + (i % 6) * 0.35, cy = 1.58 + Math.floor(i / 6) * 0.21; return (
        <mesh key={i} position={[cx, cy + 0.045, 0.02]} material={M.iron}><boxGeometry args={[0.26, 0.035, 0.2]} /></mesh>); })}
      {Array.from({length: 48}, (_, i) => { const cx = -1.02 + (i % 6) * 0.35, cy = 1.6 + Math.floor(i / 6) * 0.21; return (
        <mesh key={'t' + i} position={[cx + (rnd(i) - 0.5) * 0.1, cy + 0.065, 0.02]} material={M.paper}><boxGeometry args={[0.03 + rnd(i + 3) * 0.05, 0.045, 0.02]} /></mesh>); })}
      {/* lower drawers with brass pulls */}
      {[1.16, 0.92, 0.68].map((y, i) => <group key={i}>
        <Bx s={[2.3, 0.2, 0.36]} p={[0, y, 0.02]} m={M.oak} />
        <Cy rt={0.035} h={0.08} p={[0, y, 0.21]} r={[Math.PI / 2, 0, 0]} m={M.brass} seg={10} />
      </group>)}
    </group>

    {/* ---------- editor's desk (shot 8/9/10) ---------- */}
    <group position={PRESS.desk}>
      <Bx s={[1.55, 0.07, 0.82]} p={[0, 0.8, 0]} m={M.oak} />
      <Bx s={[1.42, 0.12, 0.7]} p={[0, 0.72, 0]} m={M.pine} />
      {[[-0.64, -0.31], [0.64, -0.31], [-0.64, 0.31], [0.64, 0.31]].map(([lx, lz], i) => <Cy key={i} rt={0.045} rb={0.06} h={0.73} p={[lx, 0.36, lz]} m={M.oak} seg={10} />)}
      <Bx s={[0.44, 0.05, 0.32]} p={[-0.22, 0.86, 0.08]} r={[0, 0.12, 0]} m={M.page} />
      <Bx s={[0.3, 0.02, 0.22]} p={[0.42, 0.85, -0.15]} m={M.paper} />
      <Cy rt={0.05} h={0.09} p={[0.56, 0.88, 0.2]} m={M.ink} seg={12} />
      <mesh position={[0.56, 0.98, 0.2]} rotation={[0.3, 0, 0.4]} material={M.paper}><coneGeometry args={[0.012, 0.28, 5]} /></mesh>
      {/* oil lamp */}
      <group position={[-0.52, 0.84, -0.2]}>
        <Cy rt={0.075} h={0.05} p={[0, 0.025, 0]} m={M.brass} seg={14} />
        <Sp r={0.1} p={[0, 0.12, 0]} m={M.glass} seg={14} />
        <Cy rt={0.02} h={0.12} p={[0, 0.24, 0]} m={M.brass} seg={8} />
        <mesh position={[0, 0.14, 0]}><sphereGeometry args={[0.035, 8, 6]} /><meshBasicMaterial color="#ffd27a" /></mesh>
        <pointLight position={[0, 0.16, 0]} intensity={1.2 * flick} distance={3.1} decay={1.5} color="#ffc06a" />
      </group>
      {/* chair */}
      <group position={[0, 0, 1.05]}>
        <Bx s={[0.46, 0.05, 0.44]} p={[0, 0.46, 0]} m={M.oak} />
        <Bx s={[0.46, 0.55, 0.05]} p={[0, 0.75, -0.2]} m={M.oak} />
        {[[-0.19, -0.17], [0.19, -0.17], [-0.19, 0.17], [0.19, 0.17]].map(([lx, lz], i) => <Cy key={i} rt={0.022} h={0.46} p={[lx, 0.23, lz]} m={M.oak} seg={8} />)}
      </group>
    </group>

    {/* the compositor's own lamp over the stone: the warm pool that makes the room 1835 and not a box */}
    <group position={[-1.9, 2.55, -1.2]}>
      <Cy rt={0.012} h={0.55} p={[0, 0.28, 0]} m={M.ink} seg={5} />
      <mesh position={[0, 0, 0]} material={M.brass}><coneGeometry args={[0.26, 0.18, 10, 1, true]} /></mesh>
      <mesh position={[0, -0.06, 0]}><sphereGeometry args={[0.045, 8, 6]} /><meshBasicMaterial color="#ffd48a" /></mesh>
      <pointLight position={[0, -0.08, 0]} intensity={16} distance={5.6} decay={1.5} color="#ffbe72" />
    </group>

    {/* paper stacks on the floor, a stool, a bucket of paste, rag pile: the foreground dressing */}
    <group position={[-3.4, 0, 2.6]}>
      {Array.from({length: 9}, (_, i) => <Bx key={i} s={[0.62, 0.045, 0.46]} p={[rnd(i) * 0.04, 0.03 + i * 0.046, rnd(i + 2) * 0.03]} r={[0, (rnd(i + 5) - 0.5) * 0.12, 0]} m={M.paper} />)}
      <Bx s={[0.46, 0.03, 0.34]} p={[0.02, 0.46, 0.02]} m={M.page} />
    </group>
    <group position={[3.3, 0, 1.9]}>
      <Cy rt={0.24} rb={0.2} h={0.5} p={[0, 0.25, 0]} m={M.pine} seg={14} />
      <Cy rt={0.235} h={0.03} p={[0, 0.5, 0]} m={M.ink} seg={14} />
      <Bx s={[0.4, 0.06, 0.3]} p={[0.55, 0.03, 0.1]} m={M.leather} />
      <Cy rt={0.03} h={0.28} p={[0.3, 0.14, -0.3]} r={[0.4, 0, 0.2]} m={M.oak} seg={6} />
    </group>
    {/* floor litter: offcuts, a spilled sort, a puddle of ink */}
    {Array.from({length: 7}, (_, i) => <Bx key={'l' + i} s={[0.16 + rnd(i) * 0.2, 0.006, 0.12 + rnd(i + 4) * 0.16]} p={[-3 + rnd(i + 8) * 6, 0.004, -3 + rnd(i + 11) * 6.5]} r={[0, rnd(i + 13) * 3, 0]} m={M.paper} cast={false} />)}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.4, 0.006, 2.9]} material={M.ink}><circleGeometry args={[0.34, 18]} /></mesh>

    {/* pinned sheets on the right wall */}
    {[[2.0, 1.9, -1.4], [1.6, 1.5, -1.0], [2.3, 1.35, -0.4]].map(([sy, sx2, sz], i) => (
      <mesh key={i} position={[PRESS.right - 0.02, sy, sz]} rotation={[0, -Math.PI / 2, 0]} material={M.page}><planeGeometry args={[0.5, 0.68]} /></mesh>))}
    <Sign lines={['THE SUN', 'OFFICE']} p={[PRESS.right - 0.03, 2.3, 2.4]} s={[1.1, 0.35]} r={[0, -Math.PI / 2, 0]} />
    {/* clock on the right wall */}
    <group position={[PRESS.right - 0.08, 2.85, 0.9]} rotation={[0, -Math.PI / 2, 0]}>
      <mesh material={M.oak}><circleGeometry args={[0.28, 24]} /></mesh>
      <mesh position={[0, 0, 0.02]} material={M.paper}><circleGeometry args={[0.23, 24]} /></mesh>
      <Bx s={[0.02, 0.16, 0.01]} p={[0, 0.07, 0.035]} m={M.ink} />
      <Bx s={[0.12, 0.02, 0.01]} p={[0.05, 0, 0.035]} r={[0, 0, 0.4]} m={M.ink} />
    </group>
  </group>);
};

// ===================================================================================== STREET
export const STREET = {x: 40, door: [1.4, 0, 0.2] as V3, lamp: [-2.6, 0, 5.2] as V3};

const Facade: React.FC<{x: number; w: number; h: number; z: number; flip?: boolean; M: KitM; tone?: 'brick' | 'brickDark'; sign?: string[]; ground?: 'shop' | 'door'}> =
  ({x, w, h, z, flip, M, tone = 'brick', sign, ground = 'shop'}) => {
  const m = tone === 'brick' ? M.brick : M.brickDark, dir = flip ? -1 : 1;
  const floors = Math.max(2, Math.floor(h / 3.2));
  return (<group position={[x, 0, z]} rotation={[0, flip ? Math.PI : 0, 0]}>
    <Bx s={[w, h, 0.36]} p={[0, h / 2, 0]} m={m} />
    <Bx s={[w + 0.14, 0.45, 0.5]} p={[0, h - 0.2, 0.03]} m={M.stone} />   {/* cornice */}
    <Bx s={[w + 0.08, 0.2, 0.44]} p={[0, 3.05, 0.04]} m={M.stone} />    {/* storey band */}
    {Array.from({length: floors}, (_, fl) => Array.from({length: Math.max(2, Math.floor(w / 1.7))}, (_, i) => {
      const wx = -w / 2 + 0.9 + i * ((w - 1.8) / Math.max(1, Math.floor(w / 1.7) - 1));
      const wy = 4.2 + fl * 2.75;
      if (wy > h - 1.1) return null;
      return (<group key={fl + '-' + i} position={[wx, wy, 0.19 * dir]}>
        <mesh material={M.stone}><planeGeometry args={[1.0, 1.7]} /></mesh>
        <mesh position={[0, 0, 0.02 * dir]} material={M.glassDark}><planeGeometry args={[0.78, 1.48]} /></mesh>
        <Bx s={[1.16, 0.12, 0.2]} p={[0, -0.9, 0.1]} m={M.stone} />
        <Bx s={[1.12, 0.13, 0.18]} p={[0, 0.88, 0.08]} m={M.stone} />
        <Bx s={[0.06, 1.5, 0.06]} p={[0, 0, 0.04]} m={M.oak} />
        <Bx s={[0.8, 0.05, 0.06]} p={[0, 0.18, 0.04]} m={M.oak} />
      </group>);
    }))}
    {/* ground floor: shop window or the office door */}
    <group position={[0, 0, 0.2 * dir]}>
      {ground === 'shop' ? (<>
        <Bx s={[w - 1.2, 2.4, 0.1]} p={[0, 1.75, 0]} m={M.oak} />
        <mesh position={[0, 1.8, 0.055 * dir]} material={M.glassDark}><planeGeometry args={[w - 1.7, 2.0]} /></mesh>
        <mesh position={[0, 1.8, 0.02 * dir]}><planeGeometry args={[w - 1.9, 1.85]} /><meshBasicMaterial color="#4a3c2c" /></mesh>
        <Bx s={[w - 1.3, 0.18, 0.2]} p={[0, 0.62, 0.04]} m={M.stone} />
        <Bx s={[0.16, 2.2, 0.24]} p={[-1.1, 1.75, 0.04]} m={M.oak} />
        <Bx s={[0.16, 2.2, 0.24]} p={[1.1, 1.75, 0.04]} m={M.oak} />
      </>) : (<>
        <Bx s={[1.4, 2.6, 0.14]} p={[0, 1.32, 0]} m={M.oak} />
        <mesh position={[0, 1.28, 0.08 * dir]} material={M.leather}><planeGeometry args={[1.12, 2.2]} /></mesh>
        <Bx s={[1.6, 0.16, 0.3]} p={[0, 2.7, 0.02]} m={M.stone} />
        <Cy rt={0.035} h={0.1} p={[0.42, 1.25, 0.14]} r={[Math.PI / 2, 0, 0]} m={M.brass} seg={10} />
      </>)}
    </group>
    {sign && <Sign lines={sign} p={[0, 3.45, 0.26 * dir]} s={[Math.min(w - 1.0, 2.6), 0.55]} bg="#232a26" fg="#e8d9a8" />}
  </group>);
};

export const Street1835: React.FC<{x?: number; tod?: Tod}> = ({x = 0, tod = 'day'}) => {
  const B = kitM(), X = x;
  const M = useMemo(() => ({...B, brick: repM(B.brick, 3, 7), brickDark: repM(B.brickDark, 3, 7), stone: repM(B.stone, 3, 3), oak: repM(B.oak, 2, 4)}), [B]);
  const G = useMemo(() => ({cobble: repM(B.cobble, 18, 6), pave: repM(B.stone, 20, 1.5)}), [B]);
  const sky = useMemo(() => new THREE.MeshBasicMaterial({map: skyTex(), side: THREE.BackSide, fog: false, depthWrite: false}), []);
  const road = useMemo(() => { const m = repM(B.regolith, 26, 8) as THREE.MeshStandardMaterial; m.color = new THREE.Color('#837768'); return m; }, [B]);
  const night = String(tod).includes('cape');
  // six facades make a street that holds up in both directions; the Sun office sits mid-frame
  const row: {x: number; w: number; h: number; tone: 'brick' | 'brickDark'; sign?: string[]; ground: 'shop' | 'door'}[] = [
    {x: -7.4, w: 4.6, h: 12.2, tone: 'brick', sign: ['BOOKS', '& PRINTS'], ground: 'shop'},
    {x: -3.0, w: 3.4, h: 10.4, tone: 'brickDark', sign: ['GILBERT', 'COFFEE'], ground: 'shop'},
    {x: 1.4, w: 4.4, h: 13.0, tone: 'brick', sign: ['THE SUN', 'NEW YORK'], ground: 'door'},
    {x: 5.9, w: 4.2, h: 11.2, tone: 'brickDark', sign: ['STATIONER'], ground: 'shop'},
    {x: 10.1, w: 4.0, h: 12.6, tone: 'brick', sign: ['INSURANCE'], ground: 'shop'},
  ];
  return (<group position={[X, 0, 0]}>
    {!night && <mesh material={sky} position={[0, 0, 0]}><sphereGeometry args={[150, 32, 20]} /></mesh>}
    {/* the ground: cobbles to the kerb, then a stone-flagged sidewalk */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.5, 0, 7.0]} receiveShadow material={road}><planeGeometry args={[44, 14]} /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.5, 0.16, 1.0]} receiveShadow material={G.pave}><planeGeometry args={[44, 2.4]} /></mesh>
    <Bx s={[44, 0.2, 0.3]} p={[1.5, 0.1, 2.25]} m={M.stone} />
    {/* wet patches: they catch the lamp and the sky */}
    {[[-1.2, 6.3, 1.5, 0.7], [4.6, 8.2, 1.1, 0.5], [-5.2, 7.4, 0.9, 0.4]].map(([px, pz, sx, sz], i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[px, 0.012, pz]} scale={[sx, sz, 1]}>
        <circleGeometry args={[1, 22]} /><meshStandardMaterial color={night ? '#0c1424' : '#56606a'} roughness={0.06} metalness={0.35} envMapIntensity={1.2} />
      </mesh>))}
    {row.map((f, i) => <Facade key={i} {...f} z={0} M={M} />)}
    {/* opposite side, darker + set back, so the street has depth */}
    {[-11, -5.6, -0.2, 5.2, 10.6].map((fx, i) => <Facade key={'o' + i} x={fx} w={4.8 - (i % 2) * 0.6} h={11 + (i % 3) * 1.4} z={16.5} flip M={M} tone={i % 2 ? 'brickDark' : 'brick'} ground="shop" />)}

    {/* the printing-house doorway: steps, poster board, a stack of the morning edition */}
    <group position={[STREET.door[0], 0, STREET.door[2]]}>
      <Bx s={[2.2, 0.16, 0.9]} p={[0, 0.08, 0.35]} m={M.stone} />
      <Bx s={[2.0, 0.16, 0.6]} p={[0, 0.24, 0.2]} m={M.stone} />
      <Bx s={[0.7, 0.5, 0.06]} p={[-1.35, 1.7, 0.22]} r={[0, 0.12, 0]} m={M.paper} />
      <Bx s={[0.62, 0.44, 0.05]} p={[-1.34, 1.68, 0.25]} r={[0, 0.12, 0]} m={M.page} />
      <Bx s={[0.55, 0.75, 0.05]} p={[1.55, 1.55, 0.22]} m={M.paper} />
      {/* papers on the step, tied bundle */}
      {Array.from({length: 5}, (_, i) => <Bx key={i} s={[0.4, 0.05, 0.3]} p={[0.9, 0.32 + i * 0.052, 0.55]} r={[0, 0.1 * i, 0]} m={i < 2 ? M.page : M.paper} />)}
      <Bx s={[0.44, 0.02, 0.34]} p={[0.9, 0.58, 0.55]} m={M.page} />
    </group>

    {/* gas lamp: cast-iron post, ladder bar, glass lantern, warm pool at night */}
    <group position={[STREET.lamp[0], 0, STREET.lamp[2]]}>
      <Cy rt={0.13} rb={0.18} h={0.4} p={[0, 0.2, 0]} m={M.iron} seg={12} />
      <Cy rt={0.07} h={3.4} p={[0, 1.9, 0]} m={M.iron} seg={12} />
      {[0.55, 0.95].map((y) => <Cy key={y} rt={0.1} h={0.06} p={[0, y, 0]} m={M.iron} seg={12} />)}
      <mesh position={[0, 3.62, 0]} rotation={[0, 0, 0]} material={M.iron}><torusGeometry args={[0.26, 0.02, 6, 12, Math.PI]} /></mesh>
      <Cy rt={0.2} rb={0.14} h={0.62} p={[0, 3.62, 0]} m={M.glass} seg={8} />
      <Cy rt={0.22} h={0.05} p={[0, 3.3, 0]} m={M.iron} seg={10} />
      <mesh position={[0, 3.95, 0]} material={M.iron}><coneGeometry args={[0.26, 0.24, 8]} /></mesh>
      <mesh position={[0, 3.62, 0]}><sphereGeometry args={[0.07, 8, 6]} /><meshBasicMaterial color="#ffd48a" /></mesh>
      <pointLight position={[0, 3.6, 0]} intensity={night ? 22 : 1.2} distance={night ? 12 : 4} decay={1.4} color="#ffbe72" />
      <Sign lines={['GAS']} p={[0, 2.5, 0.08]} s={[0.26, 0.16]} bg="#2a2620" fg="#d8c9a0" />
    </group>

    {/* hand-cart, barrels, crates, a horse trough: midground clutter */}
    <group position={[-4.8, 0, 8.2]}>
      <Bx s={[2.2, 0.12, 1.1]} p={[0, 0.72, 0]} m={M.pine} />
      {[-0.8, 0.8].map((wx) => <mesh key={wx} position={[wx, 0.36, 0]} rotation={[0, 0, 0]} material={M.oak}><torusGeometry args={[0.34, 0.05, 8, 16]} /></mesh>)}
      <Bx s={[0.08, 0.5, 0.08]} p={[-0.85, 0.95, 0.5]} m={M.oak} />
      <Bx s={[0.08, 0.5, 0.08]} p={[0.85, 0.95, 0.5]} m={M.oak} />
      {Array.from({length: 3}, (_, i) => <Bx key={i} s={[0.5, 0.4, 0.42]} p={[-0.6 + i * 0.55, 0.98, 0]} m={M.pine} />)}
    </group>
    {[[-7.2, 7.0], [-6.4, 6.3], [8.6, 7.2]].map(([bx, bz], i) => <group key={i} position={[bx, 0, bz]}>
      <Cy rt={0.3} rb={0.34} h={0.86} p={[0, 0.43, 0]} m={M.pine} seg={14} />
      {[0.14, 0.72].map((y) => <Cy key={y} rt={0.345} h={0.05} p={[0, y, 0]} m={M.iron} seg={14} />)}
    </group>)}
    {/* notice board with the day's bill */}
    <group position={[6.6, 0, 0.28]}>
      <Bx s={[1.6, 1.9, 0.08]} p={[0, 1.55, 0]} m={M.oak} />
      <mesh position={[0, 1.6, 0.05]} material={M.page}><planeGeometry args={[1.3, 1.55]} /></mesh>
    </group>
  </group>);
};

// ===================================================================================== OBSERVATORY
export const OBS = {x: 80, pier: [0, 0, -1.4] as V3, eye: [0.2, 2.9, 1.1] as V3};

export const Observatory: React.FC<{x?: number; f: number; tod?: Tod}> = ({x = 0, f}) => {
  const M = kitM(), X = x;
  const S = useMemo(() => ({floor: repM(M.oak, 6, 6), drum: repM(M.stone, 8, 2), wall: repM(M.oak, 10, 2)}), [M]);
  const swing = 0.05 * Math.sin(f / 90) + 0.04;
  const stars = useMemo(() => new THREE.MeshBasicMaterial({map: starTex(), side: THREE.BackSide, fog: false, depthWrite: false}), []);
  return (<group position={[X, 0, 0]}>
    {/* the sky through the slit, and the whole heavens behind the frame */}
    <mesh material={stars}><sphereGeometry args={[120, 32, 16]} /></mesh>
    {/* a soft cool fill so the brass reads on the side away from the slit */}
    <directionalLight position={[7, 5, 8]} intensity={0.85} color="#a8bce0" />
    {/* timber floor + the stone footing */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow material={S.floor}><circleGeometry args={[5.1, 48]} /></mesh>
    <Cy rt={5.15} rb={5.2} h={1.0} p={[0, 0.5, 0]} m={S.drum} seg={48} cast={false} />
    {/* dome drum + iron meridian ribs + horizontal rings, with the slit left open toward +z */}
    <Cy rt={5.05} rb={5.1} h={0.75} p={[0, 1.35, 0]} m={S.wall} seg={48} />
    {Array.from({length: 14}, (_, i) => {
      const a = (i / 14) * Math.PI * 2; if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) < 0.22) return null;   // slit gap
      return <group key={i} rotation={[0, a, 0]}>
        <mesh position={[0, 3.3, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.iron}><torusGeometry args={[4.55, 0.055, 6, 26, Math.PI * 0.62]} /></mesh>
        <mesh position={[0, 1.7, 4.5]} rotation={[0, 0, 0]} material={M.iron}><boxGeometry args={[0.09, 0.9, 0.09]} /></mesh>
      </group>;
    })}
    {[2.35, 3.15, 3.85, 4.4].map((ry) => { const rr = Math.sqrt(Math.max(0.2, 4.9 * 4.9 - (ry - 5.4) * (ry - 5.4))); return (
      <mesh key={ry} position={[0, ry, 0]} rotation={[Math.PI / 2, 0, 0]} material={M.iron}><torusGeometry args={[rr, 0.05, 6, 40, Math.PI * 1.74]} /></mesh>); })}
    {/* the slit frame */}
    {[-0.95, 0.95].map((sx) => <Bx key={sx} s={[0.1, 4.3, 0.14]} p={[sx, 2.9, 4.25]} r={[-0.16, 0, 0]} m={M.iron} />)}
    <Bx s={[2.0, 0.12, 0.16]} p={[0, 5.1, 4.0]} m={M.iron} />

    {/* the pier: stone base, iron column, equatorial head */}
    <group position={OBS.pier}>
      <Bx s={[1.5, 0.3, 1.5]} p={[0, 0.15, 0]} m={M.stone} />
      <Cy rt={0.42} rb={0.6} h={0.25} p={[0, 0.4, 0]} m={M.iron} seg={16} />
      <Cy rt={0.26} h={2.1} p={[0, 1.55, 0]} m={M.iron} seg={16} />
      <Bolts n={12} p={[0, 0.55, 0]} axis="y" radius={0.5} m={M.iron} size={0.04} />
      <Cy rt={0.05} h={0.5} p={[0, 2.3, 0.55]} r={[Math.PI / 2, 0, 0]} m={M.brass} seg={8} />
      <mesh position={[0, 2.6, 0]} material={M.brass}><torusGeometry args={[0.3, 0.05, 8, 18]} /></mesh>
      <Bx s={[0.9, 0.1, 0.12]} p={[0, 2.65, 0.1]} m={M.brass} />
      <Cy rt={0.16} h={0.18} p={[0.45, 2.32, 0.1]} m={M.iron} seg={12} />
      <mesh position={[-0.68, 2.55, 0.1]} material={M.iron}><sphereGeometry args={[0.24, 14, 10]} /></mesh>   {/* counterweight */}
    </group>
    {/* the 24-foot refractor: tube, dew shield, finder, eyepiece, setting circles */}
    <group position={[0.1, 3.05, -0.35]} rotation={[-1.02 + swing, 0, 0.06]}>
      <Cy rt={0.36} h={5.2} p={[0, 0.4, 0]} m={M.brass} seg={28} />
      <Cy rt={0.42} h={0.5} p={[0, 3.0, 0]} m={M.brass} seg={28} />
      {[-1.9, -0.9, 0.1, 1.1].map((y) => <Cy key={y} rt={0.395} h={0.1} p={[0, y, 0]} m={M.iron} seg={24} />)}
      <Cy rt={0.3} h={0.22} p={[0, -2.25, 0]} m={M.iron} seg={20} />
      <Cy rt={0.1} h={0.3} p={[0, -2.5, 0]} m={M.brass} seg={14} />
      <mesh position={[0, -2.66, 0]} material={M.ink}><circleGeometry args={[0.085, 16]} /></mesh>
      <Cy rt={0.06} h={0.9} p={[0.42, 0.35, 0]} m={M.brass} seg={10} />
      <mesh position={[0.42, 0.82, 0]} material={M.brass}><sphereGeometry args={[0.075, 10, 8]} /></mesh>
      {/* graduated circle: 24 engraved ticks */}
      {Array.from({length: 24}, (_, i) => <Bx key={i} s={[0.02, 0.07, 0.012]} p={[Math.cos(i / 24 * 7) * 0.41, 0.35 + Math.sin(i / 24 * 7) * 0.41, 0.03]} m={M.ink} />)}
    </group>

    {/* chart table, stool, crates, lantern, ladder to the slit */}
    <group position={[2.9, 0, 1.6]} rotation={[0, -0.5, 0]}>
      <Bx s={[1.4, 0.06, 0.9]} p={[0, 0.82, 0]} m={M.oak} />
      {[[-0.6, -0.35], [0.6, -0.35], [-0.6, 0.35], [0.6, 0.35]].map(([lx, lz], i) => <Cy key={i} rt={0.04} h={0.8} p={[lx, 0.4, lz]} m={M.oak} seg={8} />)}
      <mesh position={[0, 0.855, 0]} rotation={[-Math.PI / 2, 0, 0.12]} material={new THREE.MeshStandardMaterial({map: chartTex(), roughness: 0.9})}><planeGeometry args={[1.2, 0.8]} /></mesh>
      <Cy rt={0.05} h={0.1} p={[0.5, 0.9, -0.28]} m={M.ink} seg={10} />
      <Cy rt={0.026} h={0.3} p={[0.5, 1.07, -0.28]} r={[0.2, 0, 0.2]} m={M.paper} seg={8} />
    </group>
    <group position={[2.4, 0, 2.4]}>
      <Cy rt={0.26} rb={0.22} h={0.46} p={[0, 0.23, 0]} m={M.pine} seg={12} />
      <Cy rt={0.28} h={0.04} p={[0, 0.46, 0]} m={M.leather} seg={12} />
    </group>
    {[[-2.8, 1.9], [-2.2, 2.6], [3.6, -0.2]].map(([cx, cz], i) => <group key={i} position={[cx, 0, cz]} rotation={[0, rnd(i) * 2, 0]}>
      <Bx s={[0.8, 0.62, 0.7]} p={[0, 0.31, 0]} m={M.pine} />
      <Bx s={[0.82, 0.05, 0.72]} p={[0, 0.63, 0]} m={M.oak} />
      <Bx s={[0.06, 0.12, 0.06]} p={[0, 0.5, 0.36]} m={M.iron} />
    </group>)}
    {/* lantern by the door */}
    <group position={[-2.55, 0, 1.55]}>
      <Cy rt={0.03} h={0.9} p={[0, 0.45, 0]} m={M.iron} seg={8} />
      <mesh position={[0, 1.06, 0]} material={M.glass}><cylinderGeometry args={[0.16, 0.13, 0.3, 8]} /></mesh>
      <mesh position={[0, 1.06, 0]}><sphereGeometry args={[0.06, 8, 6]} /><meshBasicMaterial color="#ffd28a" /></mesh>
      <pointLight position={[0, 1.06, 0]} intensity={20} distance={9} decay={1.4} color="#ffbe72" />
      <pointLight position={[0, 2.1, 2.2]} intensity={5} distance={6} decay={1.4} color="#ffd8a8" />
    </group>
    {/* ladder up to the slit */}
    <group position={[-1.9, 0, 3.15]} rotation={[0.16, 0, -0.1]}>
      {[-0.25, 0.25].map((lx) => <Bx key={lx} s={[0.06, 3.6, 0.1]} p={[lx, 1.8, 0]} m={M.oak} />)}
      {Array.from({length: 9}, (_, i) => <Bx key={i} s={[0.56, 0.045, 0.06]} p={[0, 0.35 + i * 0.38, 0]} m={M.oak} />)}
    </group>
    {/* a bucket, a coil of rope, a book left open */}
    <Cy rt={0.16} rb={0.13} h={0.3} p={[1.2, 0.15, 3.5]} m={M.pine} seg={12} />
    <mesh position={[1.6, 0.04, 3.3]} rotation={[Math.PI / 2, 0, 0]} material={M.paper}><torusGeometry args={[0.18, 0.035, 6, 14]} /></mesh>
    <Bx s={[0.3, 0.05, 0.22]} p={[-0.6, 0.03, 3.4]} r={[0, 0.5, 0]} m={M.leather} />
  </group>);
};

// ===================================================================================== LUNAR SURFACE
export const MOON = {x: 120, ground: 0, bison: [-1.6, 0, 0.6] as V3, goat: [1.9, 0, -0.9] as V3, lodge: [-3.4, 0, -3.2] as V3, bats: [0.6, 0, -4.4] as V3};

const Bison: React.FC<{p: V3; m: KitM; f: number}> = ({p, m, f}) => {
  const graze = 0.04 * Math.sin(f / 26);
  return (<group position={p}>
    <Sp r={0.75} p={[0, 1.05, 0]} m={m.furBrown} scale={[1.35, 0.95, 0.8]} seg={20} />
    <Sp r={0.55} p={[0.95, 1.4, 0]} m={m.furBrown} scale={[0.9, 0.85, 0.8]} seg={18} />   {/* hump */}
    <group position={[1.35, 0.95 + graze, 0]}>
      <Sp r={0.34} p={[0, 0, 0]} m={m.furBrown} scale={[1.1, 0.9, 0.85]} seg={16} />
      <Sp r={0.2} p={[0.4, -0.18, 0]} m={m.furBrown} seg={12} />
      <mesh position={[0.55, -0.18, 0]} material={m.ink}><coneGeometry args={[0.04, 0.16, 6]} /></mesh>
      {[-0.22, 0.22].map((hz) => <mesh key={hz} position={[0.1, 0.3, hz]} rotation={[hz > 0 ? -0.5 : 0.5, 0, -1.1]} material={m.paper}><coneGeometry args={[0.07, 0.42, 7]} /></mesh>)}
    </group>
    {[[-0.7, 0.35], [-0.7, -0.35], [0.62, 0.35], [0.62, -0.35]].map(([lx, lz], i) => <group key={i}>
      <Cy rt={0.12} h={0.72} p={[lx, 0.38, lz]} m={m.furBrown} seg={8} />
      <Cy rt={0.13} h={0.14} p={[lx, 0.06, lz]} m={m.ink} seg={8} />
    </group>)}
    <mesh position={[-1.15, 1.1, 0]} rotation={[0.6, 0, 0]} material={m.furBrown}><coneGeometry args={[0.05, 0.8, 6]} /></mesh>   {/* tail */}
  </group>);
};

const MoonGoat: React.FC<{p: V3; m: KitM}> = ({p, m}) => (<group position={p}>
  <Sp r={0.4} p={[0, 0.72, 0]} m={m.furGrey} scale={[1.3, 0.9, 0.75]} seg={16} />
  <group position={[0.62, 0.86, 0]} rotation={[0, 0, -0.2]}>
    <Sp r={0.24} p={[0, 0, 0]} m={m.furGrey} seg={14} />
    <mesh position={[0.2, 0.28, 0]} rotation={[0, 0, -0.4]} material={m.paper}><coneGeometry args={[0.055, 0.55, 8]} /></mesh>
    <mesh position={[0.16, -0.16, 0]} material={m.furGrey}><coneGeometry args={[0.07, 0.3, 6]} /></mesh>
  </group>
  {[[-0.32, 0.16], [-0.32, -0.16], [0.34, 0.16], [0.34, -0.16]].map(([lx, lz], i) => <Cy key={i} rt={0.055} h={0.5} p={[lx, 0.25, lz]} m={m.furGrey} seg={6} />)}
</group>);

const Beaver: React.FC<{p: V3; m: KitM}> = ({p, m}) => (<group position={p} rotation={[0, 0.4, 0]}>
  <Sp r={0.3} p={[0, 0.62, 0]} m={m.furBrown} scale={[0.9, 1.3, 0.75]} seg={14} />
  <Sp r={0.19} p={[0, 1.06, 0]} m={m.furBrown} seg={12} />
  {[-0.11, 0.11].map((e) => <Sp key={e} r={0.06} p={[e, 1.2, 0]} m={m.furBrown} seg={8} />)}
  <Bx s={[0.12, 0.05, 0.05]} p={[0.06, 1.0, 0.15]} m={m.paper} />
  <Bx s={[0.34, 0.05, 0.5]} p={[-0.22, 0.06, -0.16]} r={[0.1, 0.3, 0]} m={m.furBrown} />   {/* flat tail */}
  <Sp r={0.09} p={[0.26, 0.72, 0]} m={m.furBrown} seg={8} />
  {[-0.1, 0.1].map((lx) => <Cy key={lx} rt={0.06} h={0.32} p={[lx, 0.18, 0]} m={m.furBrown} seg={6} />)}
</group>);

const BatMan: React.FC<{p: V3; m: KitM; f: number; phase: number; scale?: number}> = ({p, m, f, phase, scale = 1}) => {
  const flap = Math.sin(f / 4.4 + phase) * 0.55;
  const bob = Math.sin(f / 40 + phase) * 0.22;
  const wingShape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0); s.lineTo(1.15, 0.42); s.lineTo(1.5, 0.05); s.lineTo(1.2, -0.1); s.lineTo(1.42, -0.52); s.lineTo(0.98, -0.36); s.lineTo(1.02, -0.74); s.lineTo(0.55, -0.5); s.lineTo(0.18, -0.34); s.closePath();
    return new THREE.ShapeGeometry(s);
  }, []);
  const wingMat = useMemo(() => (m.furBrown as any).clone(), [m]);
  wingMat.side = THREE.DoubleSide; wingMat.color = new THREE.Color('#6b4a3a');
  return (<group position={[p[0], p[1] + bob, p[2]]} scale={scale} rotation={[0, -0.35, 0.1]}>
    <Sp r={0.3} p={[0, 0.9, 0]} m={m.furBrown} scale={[0.72, 1.25, 0.6]} seg={12} />
    <Sp r={0.2} p={[0.02, 1.4, 0]} m={m.furBrown} seg={12} />
    <mesh position={[0.12, 1.4, 0.14]} material={m.paper} rotation={[0, 0.4, 0]}><circleGeometry args={[0.13, 12]} /></mesh>
    {[-0.08, 0.08].map((e) => <mesh key={e} position={[0.08, 1.52, 0.06 + e]} material={m.ink}><coneGeometry args={[0.04, 0.16, 5]} /></mesh>)}
    {[-1, 1].map((side) => <group key={side} position={[0, 1.12, 0]} scale={[side, 1, 1]} rotation={[0, -0.5, flap]}>
      <mesh geometry={wingShape as any} material={wingMat} position={[0.16, 0, 0]} />
      {[0.25, 0.5, 0.75].map((t) => <mesh key={t} position={[0.16 + t * 1.1, 0.35 * t, 0]} material={m.ink}><cylinderGeometry args={[0.012, 0.012, 0.55, 4]} /></mesh>)}
    </group>)}
    {[-0.12, 0.12].map((lx) => <Cy key={lx} rt={0.055} h={0.55} p={[lx, 0.35 + Math.sin(f / 4.4 + phase + lx) * 0.06, 0]} m={m.furBrown} seg={6} />)}
  </group>);
};

export const LunarSurface: React.FC<{x?: number; f: number}> = ({x = 0, f}) => {
  const M = kitM(), X = x;
  const G = useMemo(() => ({dust: repM(M.regolith, 26, 26), bowl: repM(M.regolith, 8, 8)}), [M]);
  const stars = useMemo(() => new THREE.MeshBasicMaterial({map: starTex(), side: THREE.BackSide, fog: false, depthWrite: false}), []);
  const earth = useMemo(() => new THREE.MeshBasicMaterial({map: (M.earth as any).map, fog: false}), [M]);
  const craters: {p: V3; r: number}[] = [{p: [-6.5, 0, -7.5], r: 4.2}, {p: [7.5, 0, -2.5], r: 3.1}, {p: [1.5, 0, -14], r: 5.4}, {p: [-10, 0, 3], r: 2.4}, {p: [12, 0, -12], r: 3.8}];
  return (<group position={[X, 0, 0]}>
    <mesh material={stars}><sphereGeometry args={[150, 32, 16]} /></mesh>
    {/* earthshine fill: lifts the shadow side of rocks and the fauna so the model reads, like a real long exposure */}
    <directionalLight position={[-8, 6, 18]} intensity={1.1} color="#9fb4d8" />
    {/* the regolith plain, gently undulating */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -6]} receiveShadow material={G.dust}><circleGeometry args={[46, 64]} /></mesh>
    {/* the Earth low over the ridge */}
    <group position={[21, 17, -42]}>
      <mesh material={earth}><sphereGeometry args={[2.9, 32, 24]} /></mesh>
      <mesh><sphereGeometry args={[3.05, 32, 24]} /><meshBasicMaterial color="#5f8fd8" transparent opacity={0.13} blending={THREE.AdditiveBlending} /></mesh>
    </group>
    {/* distant ridge line */}
    {Array.from({length: 22}, (_, i) => { const a = -0.9 + i * 0.085, d = 27 + rnd(i) * 6; return (
      <mesh key={i} position={[Math.sin(a) * d, 0.2 + rnd(i + 5) * 0.8, -Math.cos(a) * d]} material={M.rock}>
        <dodecahedronGeometry args={[1.6 + rnd(i + 9) * 2.4, 0]} />
      </mesh>); })}
    {/* craters: a raised rim, a bowl and an ejecta blanket */}
    {craters.map((c, i) => (<group key={i} position={c.p}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} material={M.regolith} receiveShadow><circleGeometry args={[c.r, 36]} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}><circleGeometry args={[c.r * 0.82, 36]} /><meshStandardMaterial color="#8a8884" roughness={1} /></mesh>
      <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]} material={M.regolith}><ringGeometry args={[c.r * 0.8, c.r, 40]} /></mesh>
      {Array.from({length: 13}, (_, k) => { const a = (k / 13) * Math.PI * 2, rad = c.r * (0.9 + rnd(k + i) * 0.2); return (
        <mesh key={k} position={[Math.cos(a) * rad, 0.16 + rnd(k) * 0.18, Math.sin(a) * rad]} rotation={[rnd(k) * 2, a, 0]} material={M.rock}>
          <dodecahedronGeometry args={[0.22 + rnd(k + 3) * 0.4, 0]} />
        </mesh>); })}
      <mesh position={[0, -0.25, 0]} rotation={[-Math.PI / 2, 0, 0]} material={M.regolith}><circleGeometry args={[c.r * 0.42, 24]} /></mesh>
    </group>))}
    {/* boulders and dust drifts in the midground */}
    {[[-4.2, 1.8, 1.1], [3.2, 2.6, 0.8], [5.6, -1.2, 1.4], [-2.2, 3.6, 0.6], [0.2, 2.4, 0.5]].map(([bx, bz, br], i) => (
      <mesh key={i} position={[bx, br * 0.5, bz]} rotation={[rnd(i) * 2, rnd(i + 4) * 3, 0]} material={M.rock}>
        <dodecahedronGeometry args={[br, 0]} />
      </mesh>))}
    {/* the reported fauna */}
    <Bison p={MOON.bison} m={M} f={f} />
    <MoonGoat p={MOON.goat} m={M} />
    <group position={MOON.lodge}>
      <Sp r={0.9} p={[0, 0.55, 0]} m={M.furBrown} scale={[1.2, 0.75, 1.1]} seg={10} />
      {Array.from({length: 26}, (_, i) => { const a = rnd(i) * 6.28, y = 0.15 + rnd(i + 3) * 1.0; return (
        <mesh key={i} position={[Math.cos(a) * 0.85, y, Math.sin(a) * 0.8]} rotation={[rnd(i + 7) * 3, a, rnd(i + 11) * 2]} material={M.pine}>
          <cylinderGeometry args={[0.03, 0.045, 1.4 + rnd(i) * 0.7, 5]} />
        </mesh>); })}
      <mesh position={[0, 1.35, 0]}><sphereGeometry args={[0.16, 8, 6]} /><meshBasicMaterial color="#8c8a86" transparent opacity={0.35} /></mesh>
      {[0, 1, 2].map((k) => <mesh key={k} position={[0.06 * Math.sin(f / 30 + k), 1.6 + k * 0.55 + (f / 40 % 1) * 0.2, 0]} material={M.dust}><sphereGeometry args={[0.2 + k * 0.09, 8, 6]} /></mesh>)}
    </group>
    <Beaver p={[-2.6, 0, -2.4]} m={M} />
    <Beaver p={[-4.4, 0, -1.2]} m={M} />
    {/* three bat-men over the rim; they cross on the 'batmen' beat */}
    <BatMan p={[MOON.bats[0] - 1.2, 2.6, MOON.bats[2]]} m={M} f={f} phase={0} scale={1.15} />
    <BatMan p={[MOON.bats[0] + 0.9, 3.3, MOON.bats[2] - 1.6]} m={M} f={f} phase={1.8} scale={0.92} />
    <BatMan p={[MOON.bats[0] + 2.4, 2.2, MOON.bats[2] - 0.4]} m={M} f={f} phase={3.3} scale={0.8} />
  </group>);
};
