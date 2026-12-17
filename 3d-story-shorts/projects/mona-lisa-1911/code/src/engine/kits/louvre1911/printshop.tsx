// 1911 Paris print shop (kit `louvre1911`): iron letterpress, inked rollers, forme bed, type cases,
// stacked broadsheets, ink pots, a bare hanging bulb. Sits at x = 120, interior only (clear of the quay kit).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../look/look';
import {stoneTex, settTex, broadsheetTex, mat} from './mats';

export const SHOP = {x: 120, z: 0, w: 9, d: 10, h: 5.2};
export const PRESS = {x: 120, z: -2.4};

const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 16);
const PLANE = new THREE.PlaneGeometry(1, 1);
const SPH = new THREE.SphereGeometry(1, 14, 10);

export const PrintShop: React.FC<{tod?: Tod}> = ({tod = 'indoor'}) => {
  const M = useMemo(() => {
    const brick = mat('#8a4a38', (() => { const t = stoneTex('#8a4a38', '#9a8a72', 9); t.repeat.set(4, 2); return t; })());
    const floor = mat('#8e877c', settTex());
    const iron = mat('#3a3f47');
    const darkIron = mat('#2b2e35');
    const wood = mat('#7a4b28');
    const paper = new THREE.MeshBasicMaterial({map: broadsheetTex(), color: new THREE.Color(0.97, 0.95, 0.9)});
    const cream = mat('#e8d8b8');
    const ink = mat('#211a26');
    const brass = mat('#c9a24a');
    const bulb = new THREE.MeshBasicMaterial({color: new THREE.Color(2.0, 1.6, 0.9)});
    const win = new THREE.MeshBasicMaterial({color: new THREE.Color(0.82, 0.74, 0.6)});
    return {brick, floor, iron, darkIron, wood, paper, cream, ink, brass, bulb, win};
  }, []);

  return (
    <group position={[SHOP.x, 0, SHOP.z]}>
      {/* room shell */}
      <mesh geometry={BOX} material={M.floor} position={[0, -0.05, 0]} scale={[SHOP.w, 0.1, SHOP.d]} />
      <mesh geometry={BOX} material={M.brick} position={[0, SHOP.h / 2, -SHOP.d / 2]} scale={[SHOP.w, SHOP.h, 0.3]} />
      <mesh geometry={BOX} material={M.brick} position={[-SHOP.w / 2, SHOP.h / 2, 0]} scale={[0.3, SHOP.h, SHOP.d]} />
      <mesh geometry={BOX} material={M.brick} position={[SHOP.w / 2, SHOP.h / 2, 0]} scale={[0.3, SHOP.h, SHOP.d]} />
      <mesh geometry={BOX} material={M.cream} position={[0, SHOP.h, 0]} scale={[SHOP.w, 0.2, SHOP.d]} />
      {/* shop window on the street side, dusty glass with a printed sheet taped to it */}
      <mesh geometry={PLANE} material={M.win} position={[1.8, 2.1, SHOP.d / 2 - 0.02]} scale={[3.0, 2.2]} rotation={[0, Math.PI, 0]} />
      <mesh geometry={PLANE} material={M.paper} position={[2.2, 2.2, SHOP.d / 2 - 0.05]} scale={[0.7, 0.95]} rotation={[0, Math.PI, 0]} />
      {[-0.2, 3.8].map((x) => <mesh key={x} geometry={BOX} material={M.wood} position={[x, 2.1, SHOP.d / 2 - 0.03]} scale={[0.14, 2.6, 0.12]} />)}
      {/* the press: heavy frame, bed, two inked rollers, flywheel, handle */}
      <group position={[0, 0, PRESS.z]}>
        <mesh geometry={BOX} material={M.darkIron} position={[0, 0.16, 0]} scale={[3.0, 0.32, 2.1]} />
        {[-1.3, 1.3].map((x) => <mesh key={x} geometry={BOX} material={M.iron} position={[x, 1.25, 0]} scale={[0.3, 2.5, 0.42]} />)}
        <mesh geometry={BOX} material={M.iron} position={[0, 2.42, 0]} scale={[3.1, 0.34, 0.5]} />
        <mesh geometry={BOX} material={M.iron} position={[0, 1.9, 0]} scale={[2.6, 0.26, 0.5]} />
        {/* inclined forme bed with a locked forme */}
        <mesh geometry={BOX} material={M.wood} position={[0, 1.02, 0.22]} scale={[1.9, 0.16, 1.3]} rotation={[-0.18, 0, 0]} />
        <mesh geometry={BOX} material={M.iron} position={[0, 1.16, 0.2]} scale={[1.5, 0.06, 0.95]} rotation={[-0.18, 0, 0]} />
        <mesh geometry={PLANE} material={M.paper} position={[0, 1.21, 0.2]} scale={[1.2, 0.8]} rotation={[-Math.PI / 2 - 0.18, 0, 0]} />
        {/* rollers + ink duct */}
        <mesh geometry={CYL} material={M.darkIron} position={[-0.62, 1.62, 0.2]} scale={[0.28, 1.6, 0.28]} rotation={[0, 0, Math.PI / 2]} />
        <mesh geometry={CYL} material={M.darkIron} position={[0.62, 1.62, 0.2]} scale={[0.22, 1.6, 0.22]} rotation={[0, 0, Math.PI / 2]} />
        <mesh geometry={BOX} material={M.brass} position={[0, 1.78, -0.1]} scale={[1.2, 0.12, 0.3]} />
        <mesh geometry={BOX} material={M.ink} position={[0, 1.85, -0.1]} scale={[1.1, 0.03, 0.24]} />
        {/* flywheel + spoke handle on the right cheek */}
        <mesh geometry={CYL} material={M.iron} position={[1.55, 1.35, 0.5]} scale={[0.62, 0.14, 0.62]} rotation={[0, 0, Math.PI / 2]} />
        <mesh geometry={CYL} material={M.brass} position={[1.55, 1.35, 0.55]} scale={[0.16, 0.06, 0.16]} rotation={[0, 0, Math.PI / 2]} />
        {[0, 1, 2, 3].map((i) => <mesh key={i} geometry={BOX} material={M.iron} position={[1.55, 1.35 + Math.sin(i * 1.57) * 0.42, 0.5 + Math.cos(i * 1.57) * 0.42]} scale={[0.1, 0.22, 0.1]} rotation={[0, 0, i * 1.57]} />)}
        <mesh geometry={BOX} material={M.wood} position={[1.55, 1.0, 0.92]} scale={[0.14, 0.9, 0.14]} rotation={[0.4, 0, 0]} />
        <mesh geometry={BOX} material={M.wood} position={[1.55, 1.44, 0.92]} scale={[0.14, 0.9, 0.14]} rotation={[-0.4, 0, 0]} />
      </group>
      {/* type cases on a stand, ink pots, paper stacks, drying rack */}
      <group position={[-3.2, 0, -1.6]}>
        <mesh geometry={BOX} material={M.wood} position={[0, 0.45, 0]} scale={[1.5, 0.9, 0.8]} />
        {[0.62, 0.78, 0.94].map((y, j) => <mesh key={y} geometry={BOX} material={M.wood} position={[0, y, 0]} scale={[1.4, 0.04, 0.7]} />)}
        {Array.from({length: 18}, (_, i) => <mesh key={'t' + i} geometry={BOX} material={M.ink} position={[-0.55 + (i % 6) * 0.22, 0.99 + Math.floor(i / 6) * 0.04, -0.18 + Math.floor(i / 6) * 0.2]} scale={[0.12, 0.05, 0.1]} />)}
      </group>
      {[[-2.0, 2.2], [-1.55, 2.35]].map(([x, z], i) => (
        <group key={'p' + i} position={[x, 0, z]}>
          <mesh geometry={CYL} material={M.ink} position={[0, 0.09, 0]} scale={[0.11, 0.18, 0.11]} />
          <mesh geometry={CYL} material={M.ink} position={[0.05, 0.19, 0.02]} scale={[0.02, 0.2, 0.02]} rotation={[0.4, 0, 0.5]} />
        </group>))}
      <group position={[2.6, 0, -2.0]}>
        <mesh geometry={BOX} material={M.wood} position={[0, 0.4, 0]} scale={[1.4, 0.8, 0.9]} />
        {[0, 1, 2, 3, 4].map((i) => <mesh key={i} geometry={BOX} material={M.paper} position={[0, 0.84 + i * 0.035, 0]} scale={[1.24, 0.035, 0.78]} rotation={[0, (i % 2 ? 1 : -1) * 0.03, 0]} />)}
        <mesh geometry={PLANE} material={M.paper} position={[0, 1.06, 0.04]} scale={[0.9, 1.2]} rotation={[-1.35, 0, 0.06]} />
      </group>
      <group position={[-3.6, 0, 1.6]}>
        <mesh geometry={BOX} material={M.wood} position={[0, 0.9, 0]} scale={[2.0, 0.08, 0.9]} />
        {[-0.8, 0.8].map((x) => <mesh key={x} geometry={BOX} material={M.wood} position={[x, 0.45, 0]} scale={[0.1, 0.9, 0.8]} />)}
        {Array.from({length: 7}, (_, i) => <mesh key={'s' + i} geometry={PLANE} material={M.paper} position={[-0.7 + i * 0.22, 1.0, 0]} scale={[0.3, 0.44]} rotation={[-Math.PI / 2, 0, 0]} />)}
      </group>
      {/* bare bulb on a flex over the press */}
      <mesh geometry={CYL} material={M.ink} position={[0, 4.1, -1.0]} scale={[0.012, 1.6, 0.012]} />
      <mesh geometry={SPH} material={M.bulb} position={[0, 3.26, -1.0]} scale={[0.1, 0.13, 0.1]} />
      <mesh geometry={CYL} material={M.iron} position={[0, 3.4, -1.0]} scale={[0.05, 0.1, 0.05]} />
      {/* wall shelves with bound stacks */}
      {[1.4, 2.0].map((y) => <mesh key={y} geometry={BOX} material={M.wood} position={[3.6, y, -SHOP.d / 2 + 0.25]} scale={[1.8, 0.08, 0.5]} />)}
      {Array.from({length: 8}, (_, i) => <mesh key={'b' + i} geometry={BOX} material={i % 2 ? M.paper : M.cream} position={[2.9 + (i % 4) * 0.42, 1.5 + Math.floor(i / 4) * 0.6, -SHOP.d / 2 + 0.25]} scale={[0.3, 0.42, 0.34]} />)}
    </group>
  );
};

export const shopSolids = (): [number, number, number, number, number, number, string][] => [
  [SHOP.x - SHOP.w / 2 - 0.3, SHOP.x - SHOP.w / 2, 0, SHOP.h, SHOP.z - SHOP.d / 2, SHOP.z + SHOP.d / 2, 'print wall W'],
  [SHOP.x + SHOP.w / 2, SHOP.x + SHOP.w / 2 + 0.3, 0, SHOP.h, SHOP.z - SHOP.d / 2, SHOP.z + SHOP.d / 2, 'print wall E'],
  [SHOP.x - SHOP.w / 2, SHOP.x + SHOP.w / 2, 0, SHOP.h, SHOP.z - SHOP.d / 2 - 0.3, SHOP.z - SHOP.d / 2, 'print wall N'],
  [PRESS.x - 1.6, PRESS.x + 1.6, 0, 2.6, PRESS.z - 1.1, PRESS.z + 0.45, 'letterpress'],
];
