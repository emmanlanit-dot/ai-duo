// MILESTONE set: the kit's 1911 Louvre (facade + Salon Carré) and the print shop, plus the copyist's easel
// and the gold corner of the painting under Peruggia's smock. Story props live here, never in the engine.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Mats} from '../../engine/kits/grocery/store';
import {LouvreFacade} from '../../engine/kits/louvre1911/facade';
import {SalonCarre, EASEL} from '../../engine/kits/louvre1911/gallery';
import {PrintShop} from '../../engine/kits/louvre1911/printshop';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'mona/voice.wav', bed: null};
export const useSetData = (): Mats => ({}) as Mats;

const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

/** a half-copied old master: cream ground, warm underpainting, the drawing still open at the top */
function copyTex() {
  const W = 256, H = 340, c = cv(W, H), g = c.getContext('2d')!;
  g.fillStyle = '#e6d6b4'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#b08a5c'; g.fillRect(0, H * 0.55, W, H * 0.45);
  g.fillStyle = 'rgba(140,96,56,.5)'; g.beginPath(); g.ellipse(W * 0.5, H * 0.42, 46, 56, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(120,82,50,.45)'; g.fillRect(W * 0.32, H * 0.55, W * 0.36, H * 0.3);
  g.strokeStyle = 'rgba(90,62,36,.5)'; g.lineWidth = 2;
  for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(20, 30 + i * 12); g.bezierCurveTo(80, 16 + i * 12, 170, 40 + i * 12, 236, 26 + i * 12); g.stroke(); }
  g.strokeStyle = 'rgba(70,46,26,.55)'; g.lineWidth = 3; g.strokeRect(8, 8, W - 16, H - 16);
  return tex(c);
}

const Easel: React.FC = () => {
  const M = useMemo(() => ({
    wood: new THREE.MeshToonMaterial({color: '#8a5a32'}),
    canvas: new THREE.MeshBasicMaterial({map: copyTex()}),
    brass: new THREE.MeshToonMaterial({color: '#b8913c'}),
  }), []);
  const G = useMemo(() => ({leg: new THREE.BoxGeometry(0.06, 1.7, 0.06), rail: new THREE.BoxGeometry(0.9, 0.06, 0.06)}), []);
  return (
    <group position={[EASEL.x, 0, EASEL.z]} rotation={[0, 0.32, 0]}>
      <mesh geometry={G.leg} material={M.wood} position={[-0.34, 0.84, 0.1]} rotation={[0.12, 0, 0.12]} />
      <mesh geometry={G.leg} material={M.wood} position={[0.34, 0.84, 0.1]} rotation={[0.12, 0, -0.12]} />
      <mesh geometry={G.leg} material={M.wood} position={[0, 0.8, -0.3]} rotation={[-0.3, 0, 0]} />
      <mesh geometry={G.rail} material={M.wood} position={[0, 0.62, 0.12]} />
      <mesh geometry={new THREE.BoxGeometry(0.92, 1.2, 0.05)} material={M.canvas} position={[0, 1.28, 0.06]} rotation={[-0.14, 0, 0]} />
      <mesh geometry={new THREE.BoxGeometry(0.99, 0.07, 0.09)} material={M.wood} position={[0, 0.66, 0.13]} />
      <mesh geometry={new THREE.BoxGeometry(0.1, 0.18, 0.06)} material={M.brass} position={[0, 1.94, 0.1]} />
    </group>
  );
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod}) => {
  const n = shotAt(f).name;
  return (<>
    {(n === 'dawn' || n === 'hook') && <LouvreFacade tod={tod} />}
    {(n === 'gallery' || n === 'frame' || n === 'empty') && <SalonCarre tod={tod} />}
    {n === 'press' && <PrintShop tod={tod} />}
    {n === 'empty' && <Easel />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
