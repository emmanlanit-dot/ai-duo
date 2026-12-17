// 1911 Salon Carré, Louvre (kit `louvre1911`). One long hall at x = 0: parquet de Versailles, red damask
// over carved boiserie, coved cornice, glazed skylight, tall south windows, gilt frames, marble busts,
// velvet rope, and the empty bay with four iron pegs where the Mona Lisa hung.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../look/look';
import {parquetTex, damaskTex, giltTex, oldMasterTex, stoneTex, mat, labelTex} from './mats';

export const HALL = {x0: -6, x1: 34, z0: -4.6, z1: 4.6, h: 8.4};
export const BAY = {x: 8, y: 2.55, z: HALL.z0 + 0.03};     // centre of the empty wall panel
export const LABEL = {x: 7.3, y: 1.72, z: HALL.z0 + 0.09};
export const EASEL = {x: 5.1, z: -2.3};

type P3 = [number, number, number];
const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 14);
const PLANE = new THREE.PlaneGeometry(1, 1);
const SPH = new THREE.SphereGeometry(1, 16, 12);

/** a gilt frame with a dark old-master canvas inside, hung on the north wall (faces +z) */
const Frame: React.FC<{x: number; y: number; w: number; h: number; seed: number; gold: THREE.Material; canvas: THREE.Material; crest?: boolean; stone: THREE.Material}> =
  ({x, y, w, h, seed, gold, canvas, crest, stone}) => (
    <group position={[x, y, HALL.z0 + 0.16]}>
      <mesh geometry={BOX} material={gold} position={[0, 0, 0]} scale={[w + 0.5, h + 0.5, 0.2]} />
      <mesh geometry={BOX} material={gold} position={[0, 0, 0.1]} scale={[w + 0.26, h + 0.26, 0.1]} />
      <mesh geometry={PLANE} material={canvas} position={[0, 0, 0.17]} scale={[w, h]} />
      {crest && <mesh geometry={BOX} material={gold} position={[0, h / 2 + 0.4, 0.02]} scale={[w * 0.5, 0.28, 0.16]} />}
      {/* carved corner blocks */}
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => (
        <mesh key={i} geometry={BOX} material={gold} position={[sx * (w / 2 + 0.18), sy * (h / 2 + 0.18), 0.12]} scale={[0.22, 0.22, 0.12]} />))}
      <mesh geometry={BOX} material={stone} position={[0, -h / 2 - 0.34, 0.08]} scale={[w * 0.16, 0.1, 0.1]} />
    </group>
  );

export const SalonCarre: React.FC<{tod?: Tod; dress?: '1911' | '1914'}> = ({tod = 'indoor', dress = '1911'}) => {
  const M = useMemo(() => {
    const floor = mat('#b98a5c', (() => { const t = parquetTex(); t.repeat.set(6, 1); return t; })());
    const damask = mat('#b04a40', (() => { const t = damaskTex(); t.repeat.set(60, 6); return t; })());
    const damask2 = mat('#9c3c34', (() => { const t = damaskTex('#9c3c34', '#b8933e'); t.repeat.set(60, 5); return t; })());
    const gold = mat('#c9a24a', (() => { const t = giltTex(); t.repeat.set(2, 2); return t; })());
    const gilt = mat('#b8903c', (() => { const t = giltTex(); t.repeat.set(6, 1.2); return t; })());
    const boiserie = mat('#e2d2b2', (() => { const t = stoneTex('#e2d2b2', '#c0ab8a', 3); t.repeat.set(3, 1); return t; })());
    const cream = mat('#f0e2c6');
    const green = mat('#3f5c50');
    const iron = new THREE.MeshBasicMaterial({color: '#2e2a33'});
    const brass = mat('#caa64e');
    const velvet = mat('#a8273a');
    const marble = mat('#e9e4dc');
    const glass = new THREE.MeshBasicMaterial({color: new THREE.Color(1.18, 0.98, 0.74), transparent: true, opacity: 0.55, fog: false});
    const glow = new THREE.MeshBasicMaterial({color: '#fff0cc', transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, fog: false});
    const canvases = [11, 23, 37, 51].map((s) => new THREE.MeshBasicMaterial({map: oldMasterTex(s), color: new THREE.Color(0.92, 0.88, 0.84)}));
    const label = new THREE.MeshBasicMaterial({map: labelTex(['LA JOCONDE', 'LÉONARD DE VINCI', 'Salon Carré'])});
    return {floor, damask, damask2, gold, gilt, boiserie, cream, green, iron, brass, velvet, marble, glass, glow, canvases, label};
  }, []);
  const len = HALL.x1 - HALL.x0, cx = (HALL.x0 + HALL.x1) / 2;

  return (
    <group>
      {/* floor, skirtings, wall bodies */}
      <mesh geometry={BOX} material={M.floor} position={[cx, -0.05, 0]} scale={[len, 0.1, HALL.z1 - HALL.z0]} />
      <mesh geometry={BOX} material={M.damask} position={[cx, HALL.h / 2, HALL.z0 - 0.15]} scale={[len, HALL.h, 0.3]} />
      <mesh geometry={BOX} material={M.damask2} position={[cx, HALL.h / 2, HALL.z1 + 0.15]} scale={[len, HALL.h, 0.3]} />
      {/* end walls (the hall is a closed room: without these the camera sees the sky at the open end) */}
      <mesh geometry={BOX} material={M.damask2} position={[HALL.x0 - 0.15, HALL.h / 2, 0]} scale={[0.3, HALL.h, HALL.z1 - HALL.z0]} />
      <mesh geometry={BOX} material={M.damask2} position={[HALL.x1 + 0.15, HALL.h / 2, 0]} scale={[0.3, HALL.h, HALL.z1 - HALL.z0]} />
      <mesh geometry={BOX} material={M.boiserie} position={[HALL.x0 - 0.05, 0.62, 0]} scale={[0.12, 1.24, HALL.z1 - HALL.z0]} />
      <mesh geometry={BOX} material={M.boiserie} position={[HALL.x1 + 0.05, 0.62, 0]} scale={[0.12, 1.24, HALL.z1 - HALL.z0]} />
      <mesh geometry={BOX} material={M.boiserie} position={[cx, 0.62, HALL.z0 + 0.05]} scale={[len, 1.24, 0.12]} />
      <mesh geometry={BOX} material={M.boiserie} position={[cx, 0.62, HALL.z1 - 0.05]} scale={[len, 1.24, 0.12]} />
      <mesh geometry={BOX} material={M.green} position={[cx, 1.28, HALL.z0 + 0.04]} scale={[len, 0.1, 0.14]} />
      {/* carved panel fields on the wainscot */}
      {Array.from({length: 20}, (_, i) => <mesh key={i} geometry={BOX} material={M.boiserie} position={[HALL.x0 + 1 + i * 1.9, 0.62, HALL.z0 + 0.12]} scale={[1.5, 0.82, 0.05]} />)}
      {/* raised mouldings divide the damask into bays */}
      {Array.from({length: 21}, (_, i) => <mesh key={'m' + i} geometry={BOX} material={M.gilt} position={[HALL.x0 + i * 1.9, 4.5, HALL.z0 + 0.11]} scale={[0.1, 6.2, 0.06]} />)}
      <mesh geometry={BOX} material={M.gilt} position={[cx, 2.05, HALL.z0 + 0.11]} scale={[len, 0.12, 0.07]} />
      {/* coved cornice + ceiling + skylight grid */}
      <mesh geometry={BOX} material={M.cream} position={[cx, HALL.h - 0.45, 0]} scale={[len, 0.9, HALL.z1 - HALL.z0]} />
      <mesh geometry={BOX} material={M.cream} position={[cx, HALL.h - 0.1, 0]} scale={[len, 0.2, 4.2]} />
      <mesh geometry={BOX} material={M.glass} position={[cx, HALL.h + 0.02, 0]} scale={[len, 0.06, 2.6]} />
      {Array.from({length: 24}, (_, i) => <mesh key={'sk' + i} geometry={BOX} material={M.cream} position={[HALL.x0 + i * 1.7, HALL.h + 0.06, 0]} scale={[0.12, 0.14, 2.8]} />)}
      {[-1.3, 0, 1.3].map((z) => <mesh key={z} geometry={BOX} material={M.cream} position={[cx, HALL.h + 0.06, z]} scale={[len, 0.12, 0.1]} />)}
      {/* south wall: three tall arched windows with shutters and light shafts */}
      {[3, 13, 23, 31].map((x, i) => (
        <group key={'w' + i} position={[x, 0, HALL.z1 - 0.05]}>
          <mesh geometry={BOX} material={M.cream} position={[0, 4.4, 0]} scale={[3.4, 6.4, 0.2]} />
          <mesh geometry={PLANE} material={M.glass} position={[0, 4.2, -0.12]} scale={[2.5, 5.6]} rotation={[0, Math.PI, 0]} />
          {[-1.25, 0, 1.25].map((dx) => <mesh key={dx} geometry={BOX} material={M.cream} position={[dx, 4.2, -0.16]} scale={[0.1, 5.6, 0.08]} />)}
          {[2.6, 4.2, 5.8].map((y) => <mesh key={y} geometry={BOX} material={M.cream} position={[0, y, -0.16]} scale={[2.5, 0.1, 0.08]} />)}
          {/* shaft of window light falling across the floor */}
          <mesh geometry={PLANE} material={M.glow} position={[0, 2.4, -2.2]} scale={[2.6, 5.2]} rotation={[-1.05, 0, 0]} />
        </group>))}
      {/* damask bays + the four big frames (the empty bay is left as damask with a bare rectangle) */}
      <Frame x={2.2} y={4.0} w={3.2} h={4.0} seed={11} gold={M.gold} canvas={M.canvases[0]} crest stone={M.cream} />
      <Frame x={-3.1} y={3.9} w={2.4} h={3.2} seed={23} gold={M.gold} canvas={M.canvases[1]} stone={M.cream} />
      {/* the two frames that flank the empty bay: their edges make the gap read as a missing painting */}
      <Frame x={5.85} y={3.95} w={1.9} h={2.7} seed={29} gold={M.gold} canvas={M.canvases[2]} stone={M.cream} />
      <Frame x={10.15} y={3.95} w={1.9} h={2.7} seed={43} gold={M.gold} canvas={M.canvases[3]} stone={M.cream} />
      <Frame x={12.4} y={4.0} w={3.0} h={4.0} seed={37} gold={M.gold} canvas={M.canvases[2]} crest stone={M.cream} />
      <Frame x={18.4} y={3.9} w={2.6} h={3.4} seed={51} gold={M.gold} canvas={M.canvases[3]} stone={M.cream} />
      {/* the empty bay: bare damask, a pale rectangle where the varnish sat, four iron pegs with shadows */}
      <group position={[BAY.x, BAY.y, BAY.z]}>
        {/* faint sun-bleached patch and a lip of old dust where the panel used to hang */}
        <mesh geometry={PLANE} position={[0, -0.02, 0.012]} scale={[0.84, 1.22]}
          material={new THREE.MeshBasicMaterial({color: '#b25a4e', transparent: true, opacity: 0.55})} />
        {/* four pegs: short iron pins with a round head and a hard painted shadow */}
        {[-0.42, 0.42].map((dx) => [-0.36, 0.36].map((dy) => (
          <group key={dx + ':' + dy} position={[dx, dy, 0.05]}>
            <mesh geometry={CYL} material={M.iron} position={[0, 0, 0]} scale={[0.018, 0.14, 0.018]} rotation={[Math.PI / 2, 0, 0]} />
            <mesh geometry={SPH} material={M.iron} position={[0, 0, 0.08]} scale={[0.032, 0.032, 0.026]} />
            <mesh geometry={PLANE} position={[0.07, -0.07, 0.005]} scale={[0.17, 0.06]} rotation={[0, 0, -0.5]}
              material={new THREE.MeshBasicMaterial({color: '#5e1f1d', transparent: true, opacity: 0.6})} />
          </group>)))}
      </group>
      {/* museum label on a brass pin, below the bay */}
      <group position={[LABEL.x, LABEL.y, LABEL.z]}>
        <mesh geometry={PLANE} material={M.label} scale={[0.42, 0.3]} />
        <mesh geometry={BOX} material={M.brass} position={[0, 0.12, -0.02]} scale={[0.05, 0.05, 0.03]} />
      </group>
      {/* brass stanchions + velvet rope in front of the wall */}
      {[10.8, 15.0, 19.2].map((x, i) => (
        <group key={'s' + i} position={[x, 0, -1.6]}>
          <mesh geometry={CYL} material={M.brass} position={[0, 0.05, 0]} scale={[0.19, 0.1, 0.19]} />
          <mesh geometry={CYL} material={M.brass} position={[0, 0.55, 0]} scale={[0.032, 1.05, 0.032]} />
          <mesh geometry={SPH} material={M.brass} position={[0, 1.1, 0]} scale={[0.07, 0.07, 0.07]} />
        </group>))}
      {[0, 1].map((i) => (
        <mesh key={'r' + i} geometry={CYL} material={M.velvet} position={[12.9 + i * 4.2, 0.92, -1.6]} scale={[0.026, 4.2, 0.026]} rotation={[0, 0, Math.PI / 2]} />))}
      {/* bench, guard chair, radiator, clock, two marble busts */}
      <group position={[2.0, 0, 1.1]}>
        <mesh geometry={BOX} material={M.velvet} position={[0, 0.46, 0]} scale={[3.4, 0.16, 0.7]} />
        <mesh geometry={BOX} material={M.velvet} position={[0, 0.22, 0]} scale={[3.2, 0.3, 0.6]} />
        {[-1.4, 1.4].map((dx) => <mesh key={dx} geometry={BOX} material={M.iron} position={[dx, 0.14, 0]} scale={[0.12, 0.3, 0.6]} />)}
      </group>
      <group position={[11.6, 0, 1.4]}>
        <mesh geometry={BOX} material={M.velvet} position={[0, 0.45, 0]} scale={[0.62, 0.1, 0.6]} />
        <mesh geometry={BOX} material={M.velvet} position={[0, 0.72, -0.28]} scale={[0.62, 0.62, 0.1]} />
        {[[-0.24, -0.22], [0.24, -0.22], [-0.24, 0.22], [0.24, 0.22]].map(([dx, dz], i) => <mesh key={i} geometry={CYL} material={M.iron} position={[dx, 0.21, dz]} scale={[0.03, 0.42, 0.03]} />)}
      </group>
      <group position={[21.0, 0, HALL.z1 - 0.5]}>
        <mesh geometry={BOX} material={M.iron} position={[0, 0.35, 0]} scale={[2.4, 0.7, 0.3]} />
        {Array.from({length: 12}, (_, i) => <mesh key={i} geometry={CYL} material={M.iron} position={[-1.0 + i * 0.18, 0.35, -0.02]} scale={[0.07, 0.6, 0.07]} />)}
      </group>
      <group position={[16.6, 5.4, HALL.z1 - 0.2]} rotation={[0, Math.PI, 0]}>
        <mesh geometry={CYL} material={M.brass} position={[0, 0, 0]} scale={[0.34, 0.1, 0.34]} rotation={[Math.PI / 2, 0, 0]} />
        <mesh geometry={CYL} material={M.cream} position={[0, 0, 0.04]} scale={[0.3, 0.06, 0.3]} rotation={[Math.PI / 2, 0, 0]} />
        <mesh geometry={BOX} material={M.iron} position={[0, 0.3, 0.1]} scale={[0.05, 0.05, 0.3]} rotation={[0.5, 0, 0]} />
      </group>
      {[0.6, 24.2].map((x, i) => (
        <group key={'bust' + i} position={[x, 0, 2.4]}>
          <mesh geometry={BOX} material={M.marble} position={[0, 0.6, 0]} scale={[0.62, 1.2, 0.62]} />
          <mesh geometry={BOX} material={M.marble} position={[0, 1.24, 0]} scale={[0.74, 0.1, 0.74]} />
          <mesh geometry={SPH} material={M.marble} position={[0, 1.62, 0]} scale={[0.24, 0.3, 0.26]} />
          <mesh geometry={SPH} material={M.marble} position={[0, 1.4, 0]} scale={[0.3, 0.18, 0.24]} />
        </group>))}
      {/* guard's tall stool by the door end */}
      <group position={[28.6, 0, -1.2]}>
        <mesh geometry={CYL} material={M.iron} position={[0, 0.5, 0]} scale={[0.05, 1.0, 0.05]} />
        <mesh geometry={CYL} material={M.velvet} position={[0, 1.02, 0]} scale={[0.24, 0.08, 0.24]} />
      </group>
    </group>
  );
};


export const gallerySolids = (): [number, number, number, number, number, number, string][] => [
  [HALL.x0, HALL.x1, 0, HALL.h, HALL.z0 - 0.4, HALL.z0, 'salon wall N'],
  [HALL.x0, HALL.x1, 0, HALL.h, HALL.z1, HALL.z1 + 0.4, 'salon wall S'],
  [HALL.x0 - 0.4, HALL.x0, 0, HALL.h, HALL.z0, HALL.z1, 'salon wall W'],
  [HALL.x1, HALL.x1 + 0.4, 0, HALL.h, HALL.z0, HALL.z1, 'salon wall E'],
  [0.3, 3.7, 0, 0.55, 0.75, 1.45, 'salon bench'],
];
