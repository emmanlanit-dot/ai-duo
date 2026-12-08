// MILESTONE 1 set: the engine's 1930s downtown block + the story's hero prop (the tank they painted brown).
// Engine kits are reused as-is; anything story-specific lives here, not in the engine.
//
// Why the tank is textured + unlit: the kit's world uses MeshToon materials with a 6.4-intensity sun, so a large,
// untextured mid-albedo surface clips to a flat pale block. The hero prop is painted on a canvas instead (steel,
// rivet bands, seams, the brown coat and its drips), which keeps the exact colour and the flat cel look.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import type {Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import type {Stage} from './stage';
import {TANK} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'molasses/voice.wav', bed: null};
export const useSetData = (): Mats => ({}) as Mats;

const FACE = 0;   // +z side: the side the camera shoots from in every take

const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };

/** steel shell: flat cel tones, riveted bands, plate seams (u = around, v = up) */
function steelTex(): THREE.CanvasTexture {
  const W = 2048, H = 1024, c = cv(W, H), g = c.getContext('2d')!;
  g.fillStyle = '#6f5a41'; g.fillRect(0, 0, W, H);
  // soft form shading around the barrel (the camera only ever sees the front quarter)
  const shade = g.createLinearGradient(0, 0, W, 0);
  [[0, '#3f3222'], [0.25, '#5c4a33'], [0.45, '#7d6647'], [0.55, '#7d6647'], [0.75, '#5c4a33'], [1, '#3f3222']]
    .forEach(([u, col]) => shade.addColorStop(u as number, col as string));
  g.fillStyle = shade; g.fillRect(0, 0, W, H);
  // faint plate mottling, not streaks
  g.globalAlpha = 0.12;
  for (let i = 0; i < 26; i++) {
    const x = Math.random() * W, y = Math.random() * H, r = 60 + Math.random() * 150;
    const rad = g.createRadialGradient(x, y, 0, x, y, r);
    rad.addColorStop(0, '#2f2a22'); rad.addColorStop(1, 'rgba(47,42,34,0)');
    g.fillStyle = rad; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  g.globalAlpha = 1;
  [0.5, 1.9, 3.3, 4.7, 5.9].forEach((y) => {
    const v = H * (1 - y / TANK.h);
    g.fillStyle = '#332c25'; g.fillRect(0, v - 9, W, 18);
    g.fillStyle = '#8d8069'; g.fillRect(0, v - 12, W, 4);
    for (let i = 0; i < 96; i++) {
      const x = (i / 96) * W + 5;
      g.fillStyle = '#2b2520'; g.beginPath(); g.arc(x, v, 4.5, 0, 7); g.fill();
      g.fillStyle = '#9a8d75'; g.beginPath(); g.arc(x - 1.2, v - 1.4, 1.8, 0, 7); g.fill();
    }
  });
  for (let i = 0; i < 10; i++) {
    const x = (i / 10) * W;
    g.fillStyle = 'rgba(30,25,20,.5)'; g.fillRect(x, 0, 3, H);
    g.fillStyle = 'rgba(255,240,215,.14)'; g.fillRect(x + 3, 0, 2, H);
  }
  // the coat of paint, baked into the barrel so it has no panel edges: it wraps the +z seam (u = 0 / u = 1)
  const cTop = H * (1 - (TANK.h - 0.55) / TANK.h), cBot = H * (1 - 1.5 / TANK.h), hw = W * 0.13;
  const edge = (y: number) => hw + Math.sin(y / 55) * 22 + Math.sin(y / 19) * 8;
  g.fillStyle = '#48301f';
  for (const side of [0, 1]) {
    g.beginPath();
    if (side === 0) { g.moveTo(0, cTop); for (let y = cTop; y <= cBot; y += 14) g.lineTo(edge(y), y); for (let y = cBot; y >= cTop; y -= 14) g.lineTo(0, y); }
    else { g.moveTo(W, cTop); for (let y = cTop; y <= cBot; y += 14) g.lineTo(W - edge(y), y); for (let y = cBot; y >= cTop; y -= 14) g.lineTo(W, y); }
    g.closePath(); g.fill();
  }
  g.fillStyle = 'rgba(255,225,190,.18)'; g.fillRect(0, cTop, W, 6); g.fillRect(0, cTop, W, 6);   // paint lip catching the light
  // drips hanging off the coat
  [[0.025, 150, 9], [0.065, 95, 6], [0.105, 205, 11], [0.955, 120, 7], [0.99, 175, 10]].forEach(([u, len, w]) => {
    const x = (u as number) * W, L = len as number, ww = w as number;
    g.fillStyle = '#48301f';
    g.beginPath(); g.moveTo(x - ww, cBot - 20); g.lineTo(x + ww, cBot - 20);
    g.quadraticCurveTo(x + ww, cBot + L * 0.7, x, cBot + L);
    g.quadraticCurveTo(x - ww, cBot + L * 0.7, x - ww, cBot - 20);
    g.closePath(); g.fill();
  });
  return tex(c);
}

const Tank: React.FC = () => {
  const M = useMemo(() => {
    const steel = new THREE.MeshBasicMaterial({map: steelTex()});
    const paint = new THREE.MeshBasicMaterial({color: '#3a2718'});
    const dark = new THREE.MeshBasicMaterial({color: '#2b2520'});
    const wood = new THREE.MeshBasicMaterial({color: '#5a3d24'});
    return {steel, paint, dark, wood};
  }, []);
  const G = useMemo(() => ({
    body: new THREE.CylinderGeometry(TANK.r, TANK.r, TANK.h, 44, 1, true),
    rim: new THREE.TorusGeometry(TANK.r + 0.03, 0.1, 8, 44),
    hatch: new THREE.CylinderGeometry(0.55, 0.55, 0.12, 20),
    plank: new THREE.BoxGeometry(0.07, 4.2, 0.07),
    rung: new THREE.BoxGeometry(0.54, 0.06, 0.06),
    pail: new THREE.CylinderGeometry(0.24, 0.2, 0.36, 18),
    pailTop: new THREE.CylinderGeometry(0.2, 0.2, 0.02, 18),
    handle: new THREE.TorusGeometry(0.22, 0.02, 6, 18, Math.PI),
    barrel: new THREE.CylinderGeometry(0.42, 0.38, 0.92, 16),
    hoop: new THREE.CylinderGeometry(0.44, 0.44, 0.06, 16),
  }), []);
  return (
    <group position={[TANK.x, 0, TANK.z]}>
      <mesh geometry={G.body} material={M.steel} position={[0, TANK.h / 2, 0]} />
      {/* the cover-up: brown paint over the camera side, drips included in the texture */}
      <mesh geometry={G.rim} material={M.dark} position={[0, TANK.h, 0]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={G.hatch} material={M.dark} position={[0, TANK.h + 0.06, 0]} />
      {/* ladder on the painted side, pail at its foot, barrels by the wall */}
      <group position={[-1.3, 0, TANK.r - 0.12]}>
        {[-0.3, 0.3].map((x) => <mesh key={x} geometry={G.plank} material={M.wood} position={[x, 2.1, 0]} />)}
        {Array.from({length: 7}, (_, i) => <mesh key={i} geometry={G.rung} material={M.wood} position={[0, 0.5 + i * 0.54, 0]} />)}
      </group>
      <group position={[1.45, 0, TANK.r + 1.0]}>
        <mesh geometry={G.pail} material={M.dark} position={[0, 0.18, 0]} />
        <mesh geometry={G.handle} material={M.dark} position={[0, 0.36, 0]} />
        <mesh geometry={G.pailTop} material={M.paint} position={[0, 0.33, 0]} />
      </group>
      {[[-2.2, -1.5], [-2.4, 1.6], [-2.9, -0.9]].map(([dx, dz], i) => (
        <group key={i} position={[dx, 0, dz]}>
          <mesh geometry={G.barrel} material={M.wood} position={[0, 0.46, 0]} />
          {[0.2, 0.46, 0.72].map((y) => <mesh key={y} geometry={G.hoop} material={M.dark} position={[0, y, 0]} />)}
        </group>))}
    </group>
  );
};

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({st, tod}) => (<>
  <Town tod={tod} />
  <StreetClock hours={st.clock} />
  <Tank />
</>);
export const SetAfter: React.FC<P> = () => null;
