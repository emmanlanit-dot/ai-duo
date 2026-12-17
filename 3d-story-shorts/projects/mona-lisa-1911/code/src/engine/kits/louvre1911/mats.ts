// 1911 Louvre kit - materials. Every surface is a flat toon material with a painted Canvas2D texture
// (cut-out world of the Ricks Clips kit, not a photoreal build). One texture per material, built once.
import * as THREE from 'three';
import {lookToon, lookColor, lookHex} from '../../look/look';

const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = true) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);

/** lime stone with ashlar joints, chipped arrises and damp streaks (1 tile = 2 m) */
export function stoneTex(base = '#dcc9a8', joint = '#b49c7c', seed = 7) {
  const S = 512, c = cv(S, S), g = c.getContext('2d')!, r = R(seed);
  g.fillStyle = base; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 420; i++) {
    const x = r() * S, y = r() * S, w = 6 + r() * 40, h = 2 + r() * 10;
    g.fillStyle = `rgba(${140 + r() * 70 | 0},${124 + r() * 60 | 0},${100 + r() * 50 | 0},${0.05 + r() * 0.09})`;
    g.fillRect(x, y, w, h);
  }
  // 4 courses of 1 m blocks, staggered
  for (let row = 0; row < 4; row++) {
    const y = row * 128;
    g.fillStyle = joint; g.fillRect(0, y, S, 3);
    const off = row % 2 ? 64 : 0;
    for (let k = 0; k < 4; k++) { const x = (off + k * 128) % S; g.fillRect(x, y, 3, 128);
      g.fillStyle = 'rgba(255,248,230,.35)'; g.fillRect(x + 3, y + 3, 122, 2); g.fillStyle = joint; }
  }
  // damp streaks under the joints + chipped corners
  g.globalAlpha = 0.2;
  for (let i = 0; i < 24; i++) { const x = r() * S, w = 4 + r() * 16, h = 20 + r() * 90;
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6d6050'); gr.addColorStop(1, 'rgba(109,96,80,0)');
    g.fillStyle = gr; g.fillRect(x, r() * S, w, h); }
  g.globalAlpha = 1;
  return tex(c);
}

/** zinc mansard / slate roof: standing seams and patina (1 tile = 1.6 m) */
export function zincTex() {
  const S = 256, c = cv(S, S), g = c.getContext('2d')!, r = R(19);
  g.fillStyle = '#4a4038'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(${120 + r() * 50 | 0},${132 + r() * 50 | 0},${150 + r() * 40 | 0},${0.06 + r() * 0.1})`; g.fillRect(r() * S, r() * S, 3 + r() * 18, 2 + r() * 6); }
  for (let x = 0; x < S; x += 32) { g.fillStyle = '#3d444e'; g.fillRect(x, 0, 4, S); g.fillStyle = '#8b95a2'; g.fillRect(x + 4, 0, 2, S); }
  for (let y = 0; y < S; y += 64) { g.fillStyle = 'rgba(40,46,54,.5)'; g.fillRect(0, y, S, 2); }
  return tex(c);
}

/** Versailles parquet: 1 m square panels, four oak tones, waxed sheen (tile = 1 m) */
export function parquetTex() {
  const S = 512, c = cv(S, S), g = c.getContext('2d')!, r = R(31);
  const tones = ['#9a6a3c', '#8a5c33', '#a97846', '#7d5230'];
  g.fillStyle = '#6b4526'; g.fillRect(0, 0, S, S);
  const panel = (px: number, py: number, ps: number) => {
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
      g.fillStyle = tones[(i + j + (px + py) / 256 | 0) % 4];
      g.fillRect(px + i * ps / 6 + 1, py + j * ps / 6 + 1, ps / 6 - 2, ps / 6 - 2);
    }
    g.strokeStyle = 'rgba(52,30,16,.55)'; g.lineWidth = 3; g.strokeRect(px + 1, py + 1, ps - 2, ps - 2);
  };
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) panel(i * 256, j * 256, 256);
  // grain + wear
  g.globalAlpha = 0.16;
  for (let i = 0; i < 500; i++) { g.strokeStyle = '#3a2414'; g.lineWidth = 1; g.beginPath(); const x = r() * S, y = r() * S; g.moveTo(x, y); g.lineTo(x + 8 + r() * 22, y + (r() - 0.5) * 3); g.stroke(); }
  g.globalAlpha = 1;
  const sheen = g.createLinearGradient(0, 0, S, S); sheen.addColorStop(0, 'rgba(255,236,200,.12)'); sheen.addColorStop(0.5, 'rgba(255,236,200,0)'); sheen.addColorStop(1, 'rgba(60,32,14,.12)');
  g.fillStyle = sheen; g.fillRect(0, 0, S, S);
  return tex(c, true);
}

/** Salon Carré damask: deep red silk, gold-thread motif, darker wainscot band (tile = 1.2 m) */
export function damaskTex(base = '#8c2f2a', motif = '#c9a24a') {
  const S = 256, c = cv(S, S), g = c.getContext('2d')!, r = R(5);
  g.fillStyle = base; g.fillRect(0, 0, S, S);
  // damask lattice: thin gold diamond net with a small 4-petal flower in every cell (tone on tone)
  g.strokeStyle = 'rgba(201,162,74,.22)'; g.lineWidth = 2;
  for (let k = -2; k <= 2; k++) {
    g.beginPath(); g.moveTo(k * 128, 0); g.lineTo(k * 128 + 128, 256); g.stroke();
    g.beginPath(); g.moveTo(k * 128, 0); g.lineTo(k * 128 - 128, 256); g.stroke();
  }
  const flower = (x: number, y: number, s: number, col: string) => {
    g.fillStyle = col;
    for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.78; g.beginPath(); g.ellipse(x + Math.cos(a) * s, y + Math.sin(a) * s, s * 0.72, s * 0.4, a, 0, 7); g.fill(); }
    g.beginPath(); g.arc(x, y, s * 0.34, 0, 7); g.fill();
  };
  for (const [x, y] of [[32, 32], [160, 32], [96, 96], [32, 160], [160, 160]] as [number, number][]) flower(x, y, 16, motif);
  for (const [x, y] of [[96, 32], [32, 96], [160, 96], [96, 160]] as [number, number][]) flower(x, y, 8, 'rgba(201,162,74,.5)');
  // silk sheen + weave
  g.globalAlpha = 0.1; for (let y = 0; y < S; y += 3) { g.fillStyle = y % 6 ? '#f0b8a8' : '#3a1210'; g.fillRect(0, y, S, 1); }
  g.globalAlpha = 0.12; for (let i = 0; i < 90; i++) { g.fillStyle = '#2a0e0c'; g.fillRect(r() * S, r() * S, 2 + r() * 30, 1); }
  g.globalAlpha = 1;
  return tex(c);
}

/** gilt gesso moulding: reeded bands with a leaf tip and worn high spots (1 tile covers ~0.6 m of moulding) */
export function giltTex() {
  const S = 256, c = cv(S, S), g = c.getContext('2d')!, r = R(13);
  const gr = g.createLinearGradient(0, 0, S, 0); gr.addColorStop(0, '#b8862e'); gr.addColorStop(0.35, '#e6c273'); gr.addColorStop(0.55, '#d3a94e'); gr.addColorStop(1, '#8e6a22');
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  // vertical reeding, two bands per tile
  for (let i = 0; i < 2; i++) {
    const y0 = i * 128;
    g.fillStyle = '#a3781f'; g.fillRect(0, y0, S, 6);
    g.fillStyle = '#f0d68e'; g.fillRect(0, y0 + 6, S, 2);
    for (let x = 0; x < S; x += 16) { g.fillStyle = 'rgba(120,86,20,.35)'; g.fillRect(x, y0 + 10, 2, 112); }
    for (let x = 0; x < S; x += 32) {
      g.fillStyle = '#c9a24a'; g.beginPath(); g.moveTo(x + 16, y0 + 18); g.quadraticCurveTo(x + 26, y0 + 56, x + 16, y0 + 100); g.quadraticCurveTo(x + 6, y0 + 56, x + 16, y0 + 18); g.fill();
      g.strokeStyle = '#7d5a15'; g.lineWidth = 2; g.stroke();
    }
    g.fillStyle = 'rgba(255,246,200,.28)'; g.fillRect(0, y0 + 104, S, 3);
  }
  // wear: small patches of red bole and raw gesso
  g.globalAlpha = 0.35; for (let i = 0; i < 26; i++) { g.fillStyle = r() > 0.5 ? '#8c4a2c' : '#e8dcc0'; g.beginPath(); g.ellipse(r() * S, r() * S, 2 + r() * 7, 1 + r() * 4, 0, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  return tex(c);
}

/** old master panel for the neighbouring frames: dark varnish, warm flesh, landscape haze */
export function oldMasterTex(seed: number) {
  const W = 256, H = 340, c = cv(W, H), g = c.getContext('2d')!, r = R(seed);
  const sky = g.createLinearGradient(0, 0, 0, H * 0.7); sky.addColorStop(0, '#6a6350'); sky.addColorStop(0.5, '#8f7c55'); sky.addColorStop(1, '#4d3d2a');
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  // distant hills / trees
  for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(${40 + r() * 30 | 0},${44 + r() * 26 | 0},${28 + r() * 18 | 0},.7)`;
    g.beginPath(); g.ellipse(r() * W, H * (0.5 + r() * 0.2), 30 + r() * 60, 12 + r() * 26, 0, 0, 7); g.fill(); }
  // figure
  const cx = W * (0.3 + r() * 0.4), cy = H * 0.55;
  g.fillStyle = '#d8b28a'; g.beginPath(); g.ellipse(cx, cy, 22, 26, 0, 0, 7); g.fill();
  g.fillStyle = '#3f2b22'; g.beginPath(); g.ellipse(cx, cy + 40, 34, 44, 0, 0, 7); g.fill();
  g.fillStyle = '#a8724a'; g.beginPath(); g.ellipse(cx, cy + 8, 14, 18, 0, 0, 7); g.fill();
  // varnish, craquelure
  g.fillStyle = 'rgba(90,62,24,.42)'; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(30,20,12,.35)'; g.lineWidth = 1;
  for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 30, y + (r() - 0.5) * 30); g.stroke(); }
  const vg = g.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, H * 0.7); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(24,14,6,.55)');
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  return tex(c, false);
}

/** dawn sky: vertical gradient, warm band at the horizon, soft cloud banks */
export function dawnSkyTex() {
  const W = 512, H = 512, c = cv(W, H), g = c.getContext('2d')!, r = R(23);
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#3b4c86'); gr.addColorStop(0.35, '#6f79ad'); gr.addColorStop(0.62, '#b58aa0'); gr.addColorStop(0.82, '#e8a276'); gr.addColorStop(1, '#f7cf9c');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) {
    const y = H * (0.35 + r() * 0.5), x = r() * W, w = 90 + r() * 220, h = 10 + r() * 26;
    g.fillStyle = `rgba(${255 - r() * 30 | 0},${210 - r() * 40 | 0},${190 - r() * 40 | 0},${0.1 + r() * 0.16})`;
    g.beginPath(); g.ellipse(x, y, w, h, 0, 0, 7); g.fill();
  }
  // sun glow low over the river
  const sun = g.createRadialGradient(W * 0.72, H * 0.86, 0, W * 0.72, H * 0.86, H * 0.5);
  sun.addColorStop(0, 'rgba(255,236,190,.9)'); sun.addColorStop(0.35, 'rgba(255,196,130,.35)'); sun.addColorStop(1, 'rgba(255,180,120,0)');
  g.fillStyle = sun; g.fillRect(0, 0, W, H);
  return tex(c, false);
}

/** the Seine at dawn: dark olive water, long horizontal glints, mist banks */
export function riverTex() {
  const W = 512, H = 512, c = cv(W, H), g = c.getContext('2d')!, r = R(41);
  g.fillStyle = '#2f4a54'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 220; i++) { const y = r() * H, w = 30 + r() * 180, h = 1 + r() * 3;
    g.fillStyle = `rgba(${180 + r() * 60 | 0},${196 + r() * 50 | 0},${190 + r() * 40 | 0},${0.03 + r() * 0.1})`; g.fillRect(r() * W, y, w, h); }
  for (let i = 0; i < 26; i++) { const y = r() * H, w = 40 + r() * 120;
    g.fillStyle = `rgba(255,${200 + r() * 40 | 0},160,${0.05 + r() * 0.12})`; g.fillRect(r() * W, y, w, 2); }
  return tex(c);
}

/** quay cobbles: big stone setts, wet joints (tile = 1.2 m) */
export function settTex() {
  const S = 256, c = cv(S, S), g = c.getContext('2d')!, r = R(17);
  g.fillStyle = '#6b6258'; g.fillRect(0, 0, S, S);
  for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) {
    const x = col * 32 + (row % 2) * 16, y = row * 32;
    const v = 0.72 + r() * 0.28;
    g.fillStyle = `rgb(${132 * v | 0},${124 * v | 0},${112 * v | 0})`;
    g.beginPath(); g.roundRect(x + 2, y + 2, 28, 28, 5); g.fill();
    g.fillStyle = `rgba(255,250,240,${0.06 + r() * 0.1})`; g.beginPath(); g.roundRect(x + 4, y + 3, 24, 8, 4); g.fill();
  }
  return tex(c);
}

/** museum label: small ivory card, 1911 printing, black rules */
export function labelTex(lines: string[]) {
  const W = 256, H = 192, c = cv(W, H), g = c.getContext('2d')!;
  g.fillStyle = '#efe6cf'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#ded2b4'; g.fillRect(0, 0, W, 26);
  g.fillStyle = '#241726'; g.font = 'bold 26px Georgia, serif'; g.textAlign = 'center';
  lines.forEach((t, i) => { g.font = `${i === 0 ? 'bold ' : ''}${i === 0 ? 26 : 20}px Georgia, serif`; g.fillText(t, W / 2, 60 + i * 30); });
  g.strokeStyle = '#241726'; g.lineWidth = 5; g.strokeRect(4, 4, W - 8, H - 8);
  g.strokeStyle = 'rgba(36,23,38,.35)'; g.lineWidth = 2; g.strokeRect(14, 14, W - 28, H - 28);
  return tex(c, false);
}

/** printer's broadsheet: masthead, dense columns, ink smears (single sheet, not repeated) */
export function broadsheetTex() {
  const W = 256, H = 340, c = cv(W, H), g = c.getContext('2d')!, r = R(53);
  g.fillStyle = '#efe3c6'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#241726'; g.font = 'bold 26px Georgia, serif'; g.textAlign = 'center'; g.fillText('LE JOURNAL', W / 2, 36);
  g.fillRect(20, 46, W - 40, 3); g.font = '13px Georgia, serif'; g.fillText('PARIS · MARDI 22 AOÛT 1911', W / 2, 68);
  g.fillRect(20, 76, W - 40, 3);
  g.fillStyle = '#241726'; g.font = 'bold 20px Georgia, serif'; g.textAlign = 'left';
  g.fillText('LA JOCONDE', 20, 104); g.fillText('A DISPARU', 20, 128);
  for (let col = 0; col < 2; col++) for (let i = 0; i < 22; i++) {
    const x = 20 + col * 112, y = 146 + i * 8;
    g.fillStyle = `rgba(36,23,38,${0.55 + r() * 0.3})`; g.fillRect(x, y, 88 - r() * 26, 3);
  }
  g.fillStyle = 'rgba(36,23,38,.25)'; g.fillRect(120, 96, 116, 40);
  g.strokeStyle = 'rgba(30,20,30,.15)'; g.lineWidth = 2; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(r() * W, 0); g.lineTo(r() * W, H); g.stroke(); }
  return tex(c, false);
}

/** toon material helper (harmonised palette + shared ramp) */
export function mat(color: string, map?: THREE.Texture, o: Partial<THREE.MeshToonMaterialParameters> = {}) {
  return lookToon({color: lookColor(lookHex(color)), map, vertexColors: false, ...o});
}
