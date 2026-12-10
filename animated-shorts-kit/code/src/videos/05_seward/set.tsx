// Seward's Folly set: an 1867 study (back wall, side walls, floor, desk, big map of Alaska, wall calendar, cash).
// New set in the kit's style: flat colours, the engine's ink pass draws the outlines. Rendered before the characters.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: '05_seward/voice.mp3', bed: null};
export const useSetData = () => null as any;
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const INK = '#241726';
const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => {
  if (typeof document === 'undefined') return null as any;
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const ALASKA: [number, number][] = [[170, 110], [230, 90], [320, 80], [420, 95], [470, 120], [475, 170], [450, 185], [455, 215], [500, 250], [540, 300], [520, 310], [470, 270], [420, 230], [400, 215], [380, 230], [330, 235], [300, 215], [240, 205], [190, 180], [120, 190], [70, 170], [110, 140]];
const PENINSULA: [number, number][] = [[120, 190], [90, 215], [50, 245], [25, 275], [45, 280], [85, 255], [125, 225]];
const mapTex = () => tex(600, 400, (g) => {
  g.fillStyle = '#f2e3c0'; g.fillRect(0, 0, 600, 400);
  g.fillStyle = '#b9d3de'; g.fillRect(14, 14, 572, 372);                // sea
  const poly = (pts: [number, number][], fill: string) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = fill; g.fill(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); };
  poly(ALASKA, '#e8d8b0'); poly(PENINSULA, '#e8d8b0');
  for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(20 + i * 22, 300 + i * 10, 6, 0, 7); g.fillStyle = '#e8d8b0'; g.fill(); g.stroke(); }   // Aleutian dots
  g.fillStyle = INK; g.font = '900 54px Archivo Black, Arial Black, sans-serif'; g.textAlign = 'center'; g.fillText('ALASKA', 300, 160);
  g.lineWidth = 12; g.strokeStyle = INK; g.strokeRect(6, 6, 588, 388);
});
const calTex = () => tex(256, 320, (g) => {
  g.fillStyle = '#fbf3e0'; g.fillRect(0, 0, 256, 320); g.fillStyle = '#c8432a'; g.fillRect(0, 0, 256, 90);
  g.fillStyle = '#fbf3e0'; g.font = '900 44px Archivo Black, Arial Black, sans-serif'; g.textAlign = 'center'; g.fillText('MARCH', 128, 62);
  g.fillStyle = INK; g.font = '900 110px Archivo Black, Arial Black, sans-serif'; g.fillText('30', 128, 195); g.font = '900 64px Archivo Black, Arial Black, sans-serif'; g.fillText('1867', 128, 285);
  g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(5, 5, 246, 310);
});
const M = (c: string) => <meshStandardMaterial color={c} roughness={1} metalness={0} />;
const Box: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string}> = ({p, s, c}) => (<mesh position={p}><boxGeometry args={s} />{M(c)}</mesh>);

export const SetBefore: React.FC<P> = ({st}) => {
  const map = useMemo(mapTex, []), cal = useMemo(calTex, []);
  const cash = st.extra.includes('cash');
  return (<group>
    <Box p={[0, -0.05, -0.6]} s={[8, 0.1, 5.6]} c="#8a5a32" />                                {/* floor */}
    <Box p={[0, 1.7, -3.35]} s={[8, 3.4, 0.1]} c="#2f6f73" />                                 {/* back wall */}
    <Box p={[0, 0.55, -3.28]} s={[8, 1.1, 0.06]} c="#7a3b22" />                               {/* wainscot */}
    <Box p={[-4.05, 1.7, -0.6]} s={[0.1, 3.4, 5.6]} c="#2f6f73" /><Box p={[4.05, 1.7, -0.6]} s={[0.1, 3.4, 5.6]} c="#2f6f73" />
    {/* map + frame */}
    <Box p={[0, 1.95, -3.27]} s={[3.2, 2.2, 0.06]} c="#4a2418" />
    <mesh position={[0, 1.95, -3.23]}><planeGeometry args={[3.0, 2.0]} /><meshBasicMaterial map={map} toneMapped={false} /></mesh>
    {/* calendar */}
    <Box p={[-2.4, 1.8, -3.27]} s={[0.78, 0.98, 0.04]} c={INK} />
    <mesh position={[-2.4, 1.8, -3.24]}><planeGeometry args={[0.72, 0.9]} /><meshBasicMaterial map={cal} toneMapped={false} /></mesh>
    {/* desk (top z -2.0..-1.2, 0.8 high) */}
    <Box p={[0, 0.76, -1.6]} s={[2.2, 0.08, 0.8]} c="#6b5240" />
    <Box p={[-0.95, 0.38, -1.6]} s={[0.3, 0.76, 0.7]} c="#4a2418" /><Box p={[0.95, 0.38, -1.6]} s={[0.3, 0.76, 0.7]} c="#4a2418" />
    <Box p={[0, 0.5, -1.9]} s={[1.6, 0.5, 0.05]} c="#4a2418" />
    {/* ink pot + papers on the desk */}
    <Box p={[-0.5, 0.83, -1.6]} s={[0.35, 0.02, 0.25]} c="#fbf3e0" /><Box p={[-0.8, 0.86, -1.5]} s={[0.08, 0.08, 0.08]} c={INK} />
    {/* 7.2 million dollars: green stacks land on the desk during the deal */}
    {cash && <group>{[0, 1, 2, 3].map((i) => <Box key={i} p={[0.05 + (i % 2) * 0.22, 0.86 + Math.floor(i / 2) * 0.07, -1.6 + (i % 2) * 0.05]} s={[0.2, 0.06, 0.11]} c="#3f9a8c" />)}</group>}
  </group>);
};
export const SetAfter: React.FC<P> = () => null;
