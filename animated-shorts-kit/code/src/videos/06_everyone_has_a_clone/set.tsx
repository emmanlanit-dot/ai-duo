// 06 everyone has a clone — set: the Roblox suburb (engine/kits/suburb), the physical town notice board
// (engine/kits/suburb/signs), five Roblox characters, and the clean light pulse of the swap.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Suburb, RCar} from '../../engine/kits/suburb/suburb';
import {StreetNotice} from '../../engine/kits/suburb/signs';
import {Roblox} from '../../engine/chars/roblox';
import {ROBLOX, MEET, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '06_everyone_has_a_clone/voice.wav', bed: '06_everyone_has_a_clone/bed.wav'};
export const useSetData = () => null as any;
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const glowTex = (() => {
  if (typeof document === 'undefined') return null as any;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.28, 'rgba(214,244,255,0.75)'); r.addColorStop(1, 'rgba(180,225,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();

/** 7.45 s .. 8.25 s: a soft light pulse between the two faces, then only the double is left */
const SwapPulse: React.FC<{t: number}> = ({t}) => {
  const a = t < 7.45 ? 0 : t < 7.72 ? (t - 7.45) / 0.27 : t < 7.82 ? 1 : Math.max(0, 1 - (t - 7.82) / 0.28);
  if (a <= 0.001) return null;
  const e = a * a;
  return (
    <group position={MEET}>
      <sprite scale={[0.35 + 0.95 * e, 0.35 + 0.95 * e, 1]}>
        <spriteMaterial map={glowTex} color={'#f2fbff'} transparent opacity={0.82 * a} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
      </sprite>
      <pointLight position={[0, 0, 0.3]} intensity={9 * a} distance={3.6} color={'#d8f2ff'} />
    </group>
  );
};

export const SetBefore: React.FC<P> = () => (<>
  <Suburb />
  <StreetNotice p={[-3.0, 0, 4.5]} ry={0} />
  <RCar p={[14.0, 0, 15.5]} ry={0} col="#2f4f6a" />
  <RCar p={[-15.0, 0, 15.5]} ry={0} col="#a8443a" />
  <RCar p={[5.6, 0, 9.45]} ry={Math.PI} col="#d8b45a" />
</>);
export const SetAfter: React.FC<P> = ({f}) => {
  const t = f / 30;
  return (<>
    {ROBLOX(f).map((c, i) => <Roblox key={c.who + i} c={c} />)}
    <SwapPulse t={t} />
  </>);
};
