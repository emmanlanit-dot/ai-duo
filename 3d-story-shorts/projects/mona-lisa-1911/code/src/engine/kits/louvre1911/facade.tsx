// 1911 Louvre, quay side (kit `louvre1911`). Built once, dressed by the story for dawn / closed doors / 1914.
// Positions are world metres; the location sits at x = 168 so it never shares a frame with the gallery at x = 0.
// Flat toon materials + painted canvas surfaces, same language as kits/downtown (ink pass outlines every solid).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../look/look';
import {stoneTex, zincTex, settTex, dawnSkyTex, riverTex, mat} from './mats';

export const OX = 168;                       // quay-side location
export const FACADE_Z = -6.2;                // face of the palace wall
export const QUAY_Z = 6.0;                   // river parapet
export const WATER_Y = -2.35;
export const DOOR = {x: OX + 8.4, z: FACADE_Z + 0.12, w: 2.6, h: 4.6};
export const LAMP = {x: OX - 8.0, z: 6.0};
export const BERTH = {x: OX - 9.5, z: 9.2};

type P3 = [number, number, number];
const BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(1, 1, 1, 12);
const PLANE = new THREE.PlaneGeometry(1, 1);
const CONE = new THREE.CylinderGeometry(0.2, 1, 1, 4);
const SPH = new THREE.SphereGeometry(1, 14, 10);

/** repeat a texture over a surface of w x h metres */
const rep = (t: THREE.Texture, w: number, h: number) => { t.repeat.set(w, h); return t; };

export const LouvreFacade: React.FC<{tod?: Tod; dawn?: boolean}> = ({tod = 'golden', dawn = true}) => {
  const M = useMemo(() => {
    const stone = mat('#cfc9bd', rep(stoneTex('#cfc9bd', '#9a968c', 7), 6, 3));
    const stoneDark = mat('#b6b0a4', rep(stoneTex('#b6b0a4', '#8c887e', 11), 4, 2));
    const roof = mat('#4a4650', rep(zincTex(), 8, 4));
    const sett = mat('#a8a294', settTex());
    const water = new THREE.MeshBasicMaterial({map: rep(riverTex(), 26, 10), color: new THREE.Color(0.62, 0.66, 0.68), fog: true});
    const shade = new THREE.MeshBasicMaterial({color: '#6b5f52', transparent: true, opacity: 0.5, depthWrite: false});
    const sky = new THREE.MeshBasicMaterial({map: dawnSkyTex(), side: THREE.BackSide, fog: false, depthWrite: false});
    const doorC = mat('#2b1f18');
    const iron = mat('#2f2b33');
    const glass = new THREE.MeshBasicMaterial({color: new THREE.Color(0.94, 0.82, 0.62)});
    const cream = mat('#f2e3c0');
    const slate = mat('#3f4652');
    const gold = mat('#c9a24a');
    return {stone, stoneDark, roof, sett, water, sky, doorC, iron, glass, cream, slate, gold, shade};
  }, []);
  const G = useMemo(() => ({
    arch: (() => { const s = new THREE.Shape(); const w = 1.1, h = 2.9;
      s.moveTo(-w, 0); s.lineTo(-w, h); s.absarc(0, h, w, Math.PI, 0, true); s.lineTo(w, 0); s.closePath(); return new THREE.ShapeGeometry(s, 20); })(),
    bay: (() => { const s = new THREE.Shape(); s.moveTo(-0.9, 0); s.lineTo(-0.9, 3.4); s.absarc(0, 3.4, 0.9, Math.PI, 0, true); s.lineTo(0.9, 0); s.closePath(); return new THREE.ShapeGeometry(s, 16); })(),
  }), []);

  const Wing: React.FC<{x0: number; x1: number}> = ({x0, x1}) => {
    const w = x1 - x0, cx = (x0 + x1) / 2;
    const bays = Math.max(2, Math.round(w / 4.2));
    return (
      <group>
        {/* wall body + plinth */}
        <mesh geometry={BOX} material={M.stone} position={[cx, 7.0, FACADE_Z - 2.5]} scale={[w, 14, 5]} />
        <mesh geometry={BOX} material={M.stoneDark} position={[cx, 0.55, FACADE_Z + 0.16]} scale={[w, 1.1, 0.36]} />
        <mesh geometry={BOX} material={M.stone} position={[cx, 3.35, FACADE_Z + 0.2]} scale={[w, 0.34, 0.44]} />
        <mesh geometry={BOX} material={M.stone} position={[cx, 8.4, FACADE_Z + 0.22]} scale={[w, 0.5, 0.5]} />
        <mesh geometry={BOX} material={M.stone} position={[cx, 12.6, FACADE_Z + 0.16]} scale={[w, 0.34, 0.4]} />
        {/* arcaded ground floor: recessed arches, voussoirs, keystone */}
        {Array.from({length: bays}, (_, i) => {
          const bx = x0 + (w * (i + 0.5)) / bays;
          return (
            <group key={i} position={[bx, 0, FACADE_Z]}>
              <mesh geometry={G.arch} material={M.stoneDark} position={[0, 1.05, 0.02]} scale={[1.55, 1.32, 1]} />
              <mesh geometry={G.arch} material={M.doorC} position={[0, 1.05, 0.06]} scale={[1.3, 1.2, 1]} />
              <mesh geometry={BOX} material={M.stone} position={[0, 4.55, 0.12]} scale={[0.5, 0.45, 0.3]} />
              <mesh geometry={BOX} material={M.stoneDark} position={[0, 5.0, 0.1]} scale={[3.1, 0.16, 0.26]} />
              {/* balcony rail over the arch */}
              {[-1, 0, 1].map((k) => <mesh key={k} geometry={BOX} material={M.stone} position={[k * 0.9, 5.35, 0.28]} scale={[0.14, 0.62, 0.14]} />)}
              <mesh geometry={BOX} material={M.stone} position={[0, 5.7, 0.28]} scale={[3.0, 0.16, 0.3]} />
            </group>);
        })}
        {/* piano nobile windows: tall, pedimented, with iron balconets */}
        {Array.from({length: bays}, (_, i) => {
          const bx = x0 + (w * (i + 0.5)) / bays;
          return (
            <group key={'u' + i} position={[bx, 0, FACADE_Z]}>
              {[7.4, 10.6].map((y) => (
                <group key={y}>
                  <mesh geometry={G.bay} material={M.doorC} position={[0, y, 0.13]} scale={[0.8, 0.78, 1]} />
                  <mesh geometry={G.bay} material={M.glass} position={[0, y, 0.16]} scale={[0.66, 0.66, 1]} />
                  <mesh geometry={BOX} material={M.stone} position={[0, y + 3.55, 0.2]} scale={[2.3, 0.28, 0.3]} />
                  <mesh geometry={BOX} material={M.stone} position={[0, y - 0.12, 0.26]} scale={[2.1, 0.14, 0.4]} />
                  {[-0.9, 0, 0.9].map((k) => <mesh key={k} geometry={BOX} material={M.iron} position={[k, y + 0.35, 0.32]} scale={[0.05, 0.85, 0.05]} />)}
                </group>))}
            </group>);
        })}
        {/* cornice + balustrade + mansard roof with dormers and chimneys */}
        <mesh geometry={BOX} material={M.stone} position={[cx, 13.3, FACADE_Z + 0.3]} scale={[w, 0.7, 0.9]} />
        {/* painted shadow under the cornice and the string courses: the toon sun is too frontal to model it */}
        <mesh geometry={BOX} material={M.shade} position={[cx, 12.9, FACADE_Z + 0.76]} scale={[w, 0.22, 0.02]} />
        <mesh geometry={BOX} material={M.shade} position={[cx, 8.1, FACADE_Z + 0.48]} scale={[w, 0.16, 0.02]} />
        <mesh geometry={BOX} material={M.shade} position={[cx, 3.14, FACADE_Z + 0.42]} scale={[w, 0.14, 0.02]} />
        {Array.from({length: Math.round(w / 0.9)}, (_, i) => <mesh key={'b' + i} geometry={CYL} material={M.stone} position={[x0 + 0.45 + i * 0.9, 14.15, FACADE_Z + 0.1]} scale={[0.11, 0.9, 0.11]} />)}
        <mesh geometry={BOX} material={M.stone} position={[cx, 14.66, FACADE_Z + 0.1]} scale={[w, 0.14, 0.34]} />
        {/* mansard: sloped front + zinc ridges */}
        <mesh geometry={BOX} material={M.roof} position={[cx, 17.2, FACADE_Z - 2.4]} scale={[w, 4.7, 5.0]} rotation={[0.18, 0, 0]} />
        <mesh geometry={BOX} material={M.slate} position={[cx, 15.1, FACADE_Z + 0.2]} scale={[w, 0.4, 0.6]} />
        {Array.from({length: Math.max(1, Math.round(w / 8))}, (_, i) => {
          const dx = x0 + (w * (i + 0.5)) / Math.max(1, Math.round(w / 8));
          return (<group key={'d' + i} position={[dx, 0, FACADE_Z]}>
            <mesh geometry={BOX} material={M.stoneDark} position={[0, 16.2, 0.7]} scale={[1.5, 1.7, 0.6]} />
            <mesh geometry={BOX} material={M.doorC} position={[0, 16.3, 1.0]} scale={[0.9, 1.1, 0.08]} />
            <mesh geometry={CYL} material={M.slate} position={[1.3, 20.8, -1.6]} scale={[0.28, 3.4, 0.28]} />
            <mesh geometry={BOX} material={M.slate} position={[1.3, 22.6, -1.6]} scale={[0.72, 0.2, 0.72]} />
          </group>);
        })}
      </group>
    );
  };

  return (
    <group>
      {/* dawn fill: the golden rig back-lights the palace, so the set carries its own soft front fill */}
      <directionalLight position={[OX + 8, 6, 26]} intensity={2.1} color={'#ffd2a4'} />
      <directionalLight position={[OX - 14, 9, -18]} intensity={1.2} color={'#9fb4e0'} />
      {/* dawn sky dome (unlit, no fog: it is the backdrop) */}
      <mesh geometry={new THREE.SphereGeometry(190, 32, 18)} material={M.sky} position={[OX + 4, 10, 10]} scale={[-1, 1, 1]} renderOrder={-5} />
      {/* quay + river */}
      <mesh geometry={PLANE} material={M.sett} rotation={[-Math.PI / 2, 0, 0]} position={[OX, 0, 0]} scale={[70, 26]} />
      <mesh geometry={PLANE} material={M.water} rotation={[-Math.PI / 2, 0, 0]} position={[OX - 4, WATER_Y, 40]} scale={[160, 70]} />
      {/* parapet: coping + balusters + piers, wet stone */}
      <mesh geometry={BOX} material={M.stoneDark} position={[OX, 0.5, QUAY_Z]} scale={[70, 1.0, 0.55]} />
      <mesh geometry={BOX} material={M.stone} position={[OX, 1.06, QUAY_Z]} scale={[70, 0.14, 0.72]} />
      {Array.from({length: 34}, (_, i) => <mesh key={i} geometry={CYL} material={M.stoneDark} position={[OX - 33 + i * 2, 0.62, QUAY_Z - 0.02]} scale={[0.13, 0.55, 0.13]} />)}
      {[-30, -18, -6, 6, 18, 30].map((dx, i) => <mesh key={'p' + i} geometry={BOX} material={M.stone} position={[OX + dx, 0.85, QUAY_Z]} scale={[0.62, 1.7, 0.78]} />)}
      {/* wings + central pavilion */}
      <Wing x0={OX - 22} x1={OX + 5.2} />
      <Wing x0={OX + 11.6} x1={OX + 30} />
      <group position={[OX + 8.4, 0, 0]}>
        <mesh geometry={BOX} material={M.stone} position={[0, 8.6, FACADE_Z - 3.1]} scale={[6.4, 17.2, 6.2]} />
        <mesh geometry={BOX} material={M.stone} position={[0, 3.5, FACADE_Z + 0.3]} scale={[6.8, 0.4, 0.7]} />
        <mesh geometry={BOX} material={M.stone} position={[0, 9.1, FACADE_Z + 0.3]} scale={[6.8, 0.4, 0.7]} />
        <mesh geometry={BOX} material={M.stone} position={[0, 13.4, FACADE_Z + 0.4]} scale={[7.2, 0.8, 1.1]} />
        {/* the door the workman uses: tall, dark, one leaf ajar */}
        <group position={[0, 0, FACADE_Z + 0.16]}>
          <mesh geometry={G.arch} material={M.stoneDark} position={[0, 0.5, 0]} scale={[1.55, 1.75, 1]} />
          <mesh geometry={BOX} material={M.doorC} position={[-0.62, 2.35, 0.06]} scale={[1.24, 4.1, 0.12]} />
          <mesh geometry={BOX} material={M.doorC} position={[0.58, 2.35, -0.18]} scale={[1.16, 4.1, 0.12]} rotation={[0, -0.5, 0]} />
          {[1.0, 2.3, 3.6].map((y) => <mesh key={y} geometry={BOX} material={M.iron} position={[-0.62, y, 0.13]} scale={[1.0, 0.06, 0.04]} />)}
          <mesh geometry={BOX} material={M.gold} position={[-0.08, 2.2, 0.14]} scale={[0.1, 0.16, 0.06]} />
          <mesh geometry={BOX} material={M.stone} position={[0, 0.12, 0.55]} scale={[3.9, 0.24, 1.3]} />
          <mesh geometry={BOX} material={M.stoneDark} position={[0, 0.04, 0.2]} scale={[4.4, 0.08, 1.7]} />
        </group>
        {/* pavilion pediment + attic statuary blocks */}
        <mesh geometry={BOX} material={M.stone} position={[0, 18.4, FACADE_Z - 0.4]} scale={[6.9, 0.6, 6.4]} />
        <mesh geometry={CONE} material={M.roof} position={[0, 21.5, FACADE_Z - 1.6]} scale={[4.6, 5.8, 4.6]} rotation={[0, Math.PI / 4, 0]} />
        <mesh geometry={CYL} material={M.gold} position={[0, 24.6, FACADE_Z - 1.6]} scale={[0.1, 0.9, 0.1]} />
        <mesh geometry={SPH} material={M.gold} position={[0, 25.1, FACADE_Z - 1.6]} scale={[0.22, 0.22, 0.22]} />
        {[-2.2, 2.2].map((dx) => <mesh key={dx} geometry={BOX} material={M.slate} position={[dx, 19.4, FACADE_Z - 2.8]} scale={[0.8, 1.4, 0.8]} />)}
      </group>
      {/* gas lamp on the quay: fluted post, ladder bar, lantern with lit panes */}
      <group position={[LAMP.x, 0, LAMP.z]}>
        <mesh geometry={CYL} material={M.iron} position={[0, 0.2, 0]} scale={[0.24, 0.4, 0.24]} />
        <mesh geometry={CYL} material={M.iron} position={[0, 1.9, 0]} scale={[0.075, 3.4, 0.075]} />
        <mesh geometry={BOX} material={M.iron} position={[0, 3.62, 0]} scale={[0.42, 0.06, 0.42]} />
        <mesh geometry={BOX} material={M.glass} position={[0, 3.92, 0]} scale={[0.34, 0.56, 0.34]} />
        <mesh geometry={CONE} material={M.iron} position={[0, 4.28, 0]} scale={[0.36, 0.22, 0.36]} rotation={[0, Math.PI / 4, 0]} />
        <mesh geometry={CONE} material={M.iron} position={[0, 4.44, 0]} scale={[0.1, 0.16, 0.1]} />
      </group>
      {/* moored barge: dark hull, deck house, tarpaulin, mast */}
      <group position={[BERTH.x - 6, WATER_Y, BERTH.z + 8]} rotation={[0, 0.05, 0]} scale={[0.9, 0.9, 0.9]}>
        <mesh geometry={BOX} material={M.doorC} position={[0, 0.5, 0]} scale={[12.5, 1.5, 3.6]} />
        <mesh geometry={BOX} material={M.slate} position={[0, 1.3, 0]} scale={[12.1, 0.16, 3.4]} />
        <mesh geometry={BOX} material={M.cream} position={[-2.4, 1.95, 0]} scale={[3.0, 1.3, 2.4]} />
        <mesh geometry={BOX} material={M.slate} position={[-2.4, 2.68, 0]} scale={[3.4, 0.2, 2.8]} />
        <mesh geometry={BOX} material={M.stoneDark} position={[2.4, 1.7, 0]} scale={[3.6, 0.9, 2.0]} />
        <mesh geometry={CYL} material={M.doorC} position={[4.4, 3.4, 0]} scale={[0.06, 4.2, 0.06]} />
      </group>
      {/* trees on the quay (bare spring crowns: slim trunks + a few leaf clumps) */}
      {[-14, 12, 22].map((dx, i) => (
        <group key={'t' + i} position={[OX + dx, 0, 3.0 + i * 0.5]}>
          <mesh geometry={CYL} material={M.doorC} position={[0, 2.0, 0]} scale={[0.18, 4.0, 0.18]} />
          <mesh geometry={SPH} material={mat('#4a5a3e')} position={[0.3, 4.6, 0]} scale={[1.7, 1.3, 1.5]} />
          <mesh geometry={SPH} material={mat('#3f4f38')} position={[-0.9, 4.1, 0.3]} scale={[1.2, 1.0, 1.1]} />
        </group>))}
      {/* river mist banks (soft cards, additive) */}
      {dawn && [0, 1].map((i) => (
        <mesh key={'m' + i} geometry={PLANE} position={[OX - 6 + i * 12, WATER_Y + 0.5 + i * 0.2, 14 + i * 9]} scale={[30, 2.4]}
          material={new THREE.MeshBasicMaterial({color: '#f6e2cc', transparent: true, opacity: 0.12 - i * 0.04, depthWrite: false, fog: false})} />))}
    </group>
  );
};

/** collision boxes for the exterior (camera + logic checkers) */
export const facadeSolids = (): [number, number, number, number, number, number, string][] => [
  [OX - 34, OX + 34, 0, 16, FACADE_Z - 8, FACADE_Z, 'louvre facade'],
  [OX - 35, OX + 35, 0, 1.1, QUAY_Z - 0.4, QUAY_Z + 0.4, 'river parapet'],
  [LAMP.x - 0.3, LAMP.x + 0.3, 0, 4.5, LAMP.z - 0.3, LAMP.z + 0.3, 'quay lamp'],
];
