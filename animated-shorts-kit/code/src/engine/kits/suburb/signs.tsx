// ENGINE kit suburb / SIGNS (2026-12-09): a physical town notice board the camera can frame close.
// Story use: <StreetNotice p={[x,0,z]} ry={0} lines={['NEVER LET YOUR', 'CLONE SEE', 'YOUR FACE.']} />
// The board is a real object: two posts, a framed board and a printed paper face (canvas texture, text INSIDE the world).
import React, {useMemo} from 'react';
import * as THREE from 'three';

const TEX = new Map<string, THREE.Texture>();
function noticeTex(lines: string[], kicker: string) {
  const key = kicker + '|' + lines.join('|');
  if (TEX.has(key)) return TEX.get(key)!;
  const W = 768, H = 512;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  // aged paper
  g.fillStyle = '#efe2c4'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(120,96,64,${0.02 + Math.random() * 0.05})`; g.fillRect(Math.random() * W, Math.random() * H, 1 + Math.random() * 3, 1 + Math.random() * 3); }
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.25, W / 2, H / 2, H * 0.8);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(80,58,30,0.35)');
  g.fillStyle = v; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#8d2f22'; g.lineWidth = 10; g.strokeRect(14, 14, W - 28, H - 28);
  g.fillStyle = '#8d2f22'; g.font = '900 30px "Archivo Black", Arial Black, sans-serif'; g.textAlign = 'center';
  g.fillText(kicker, W / 2, 74);
  g.fillStyle = '#1d1712';
  const n = lines.length, base = 150 + (H - 250) * 0.5 - (n - 1) * 34;
  lines.forEach((ln, i) => { g.font = `900 ${n > 2 ? 66 : 74}px "Archivo Black", Arial Black, sans-serif`; g.fillText(ln, W / 2, base + i * 98); });
  g.fillStyle = '#8d2f22'; g.fillRect(W / 2 - 130, H - 66, 260, 6);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  TEX.set(key, t); return t;
}

export type NoticeP = {p: [number, number, number]; ry?: number; lines?: string[]; kicker?: string; tilt?: number};
export const StreetNotice: React.FC<NoticeP> = ({p, ry = 0, lines = ['NEVER LET YOUR', 'CLONE SEE', 'YOUR FACE.'], kicker = 'TOWN NOTICE — RULE 1', tilt = 0}) => {
  const tex = useMemo(() => noticeTex(lines, kicker), [lines.join('|'), kicker]);
  const wood = <meshStandardMaterial color="#5d3d26" roughness={0.92} />;
  const dark = <meshStandardMaterial color="#3c2718" roughness={0.95} />;
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {[-0.66, 0.66].map((x) => (
        <mesh key={x} position={[x, 0.95, 0]} rotation={[0, 0, x > 0 ? -0.012 : 0.012]} castShadow receiveShadow>
          <boxGeometry args={[0.11, 1.9, 0.11]} />{wood}
        </mesh>
      ))}
      {/* board backing + frame */}
      <group position={[0, 1.5, 0.02]} rotation={[0, 0, tilt]}>
        <mesh castShadow receiveShadow><boxGeometry args={[1.64, 1.02, 0.07]} />{dark}</mesh>
        <mesh position={[0, 0, 0.045]}><planeGeometry args={[1.5, 0.9]} /><meshStandardMaterial map={tex} roughness={0.88} /></mesh>
        {/* small nails */}
        {[[-0.7, 0.42], [0.7, 0.42], [-0.7, -0.42], [0.7, -0.42]].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.06]}><sphereGeometry args={[0.022, 8, 6]} /><meshStandardMaterial color="#b9b2a4" metalness={0.6} roughness={0.35} /></mesh>
        ))}
      </group>
      {/* a second, older sheet behind, offset, so the board reads lived-in */}
      <mesh position={[-0.06, 1.5, 0.03]} rotation={[0, 0, 0.03]}><planeGeometry args={[1.52, 0.94]} /><meshStandardMaterial color="#d9c9a6" roughness={1} /></mesh>
    </group>
  );
};
