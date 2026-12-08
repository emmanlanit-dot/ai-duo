// Story textures for the Molasses Flood film: flat cel paint on canvas, exact colours, unlit materials.
// Same technique as the approved 10 s test (v1): a canvas texture on a MeshBasicMaterial keeps the colour
// exact under the kit's 6.4-intensity sun and the ink pass still outlines the silhouette.
import * as THREE from 'three';

export const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export const tex = (c: HTMLCanvasElement, rep = false) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 1;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
/** deterministic noise so a re-render is byte-identical */
export const rng = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);

/** brick wall: base colour + mortar courses + a few darker headers, 2 m x 2 m of wall */
export function brickTex(base = '#a2452a', mortar = '#cbb894', seed = 7): THREE.CanvasTexture {
  const W = 256, H = 256, c = cv(W, H), g = c.getContext('2d')!, r = rng(seed);
  g.fillStyle = mortar; g.fillRect(0, 0, W, H);
  const bh = 16, bw = 42;
  for (let y = 0, row = 0; y < H; y += bh, row++) {
    for (let x = -bw; x < W + bw; x += bw) {
      const ox = row % 2 ? bw / 2 : 0, k = 0.86 + r() * 0.24;
      const col = new THREE.Color(base).multiplyScalar(k);
      g.fillStyle = '#' + col.getHexString();
      g.fillRect(x + ox + 1.5, y + 1.5, bw - 3, bh - 3);
    }
  }
  g.fillStyle = 'rgba(0,0,0,.10)';
  for (let i = 0; i < 30; i++) g.fillRect(r() * W, r() * H, 2 + r() * 6, 1 + r() * 3);
  return tex(c, true);
}

/** cobbled yard: fan / offset setts with a warm grey range, 3 m x 3 m */
export function cobbleTex(): THREE.CanvasTexture {
  const W = 512, H = 512, c = cv(W, H), g = c.getContext('2d')!, r = rng(19);
  g.fillStyle = '#6b6157'; g.fillRect(0, 0, W, H);
  const sw = 46, sh = 30;
  for (let y = 0, row = 0; y < H + sh; y += sh, row++) {
    for (let x = -sw; x < W + sw; x += sw) {
      const ox = row % 2 ? sw / 2 : 0, k = 0.84 + r() * 0.3;
      const col = new THREE.Color('#8d8276').multiplyScalar(k);
      g.fillStyle = '#' + col.getHexString();
      const jx = (r() - 0.5) * 3, jy = (r() - 0.5) * 2;
      g.beginPath(); g.roundRect(x + ox + 2 + jx, y + 2 + jy, sw - 4, sh - 4, 5); g.fill();
      g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(x + ox + 4, y + 3, sw - 8, 3);
    }
  }
  return tex(c, true);
}

/** plain painted sign on a board */
export function signTex(text: string, bg: string, fg: string, w = 512, h = 128, sub?: string): THREE.CanvasTexture {
  const c = cv(w, h), g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(7, 7, w - 14, h - 14);
  g.strokeStyle = '#241726'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let fs = Math.round(h * (sub ? 0.46 : 0.6));
  g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`;
  while (g.measureText(text).width > w - 40) { fs -= 3; g.font = `900 ${fs}px "Archivo Black", Impact, sans-serif`; }
  g.fillText(text, w / 2, sub ? h * 0.36 : h * 0.53);
  if (sub) { g.font = `900 ${Math.round(h * 0.24)}px "Archivo Black", Impact, sans-serif`; g.fillText(sub, w / 2, h * 0.76); }
  return tex(c);
}

/** a tenement / warehouse facade: brick, window grid, cornice, fire escape hint. Used for the yard backdrop. */
export function facadeTex(o: {w: number; h: number; base: string; win: string; floors: number; cols: number; seed: number; lit?: number}): THREE.CanvasTexture {
  const W = 256, H = 512, c = cv(W, H), g = c.getContext('2d')!, r = rng(o.seed);
  g.fillStyle = o.base; g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 8) { g.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.03})`; g.fillRect(0, y, W, 3); }
  // cornice + plinth
  g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 0, W, 18); g.fillRect(0, H - 26, W, 26);
  g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(0, 18, W, 4);
  const top = 40, bot = H - 40, rows = o.floors, cols = o.cols;
  const cw = W / cols, rh = (bot - top) / rows;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = i * cw + cw * 0.2, y = top + j * rh + rh * 0.16, w = cw * 0.6, h = rh * 0.6;
    g.fillStyle = '#2a2430'; g.fillRect(x - 3, y - 3, w + 6, h + 6);
    const lit = o.lit !== undefined && r() < o.lit;
    const gr = g.createLinearGradient(0, y, 0, y + h);
    gr.addColorStop(0, lit ? '#f2c46a' : o.win); gr.addColorStop(1, lit ? '#c98a34' : '#3c4a66');
    g.fillStyle = gr; g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x, y + h * 0.48, w, 3); g.fillRect(x + w * 0.48, y, 3, h);
    if (r() < 0.25) { g.fillStyle = '#efe2c0'; g.fillRect(x, y, w, h * (0.2 + r() * 0.4)); }
    g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(x + w * 0.55, y); g.lineTo(x + w * 0.78, y); g.lineTo(x + w * 0.2, y + h); g.lineTo(x, y + h); g.closePath(); g.fill();
  }
  // fire escape zig-zag on one bay
  g.strokeStyle = 'rgba(30,26,24,.75)'; g.lineWidth = 3;
  const fx = W * 0.78;
  for (let j = 0; j < rows; j++) { const y = top + j * rh + rh * 0.8; g.strokeRect(fx - 26, y - 10, 52, 10); g.beginPath(); g.moveTo(fx - 26, y); g.lineTo(fx + 20, y + rh * 0.8); g.stroke(); }
  return tex(c);
}

/** windows for the warehouse/office (2 x 2 slots) */
export function officeTex(): THREE.CanvasTexture {
  const W = 512, H = 512, c = cv(W, H), g = c.getContext('2d')!, r = rng(41);
  g.fillStyle = '#8f3f28'; g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 7) { g.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.03})`; g.fillRect(0, y, W, 2); }
  for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
    const x = 90 + i * 190, y = 70 + j * 200, w = 140, h = 140;
    g.fillStyle = '#e8dcc0'; g.fillRect(x - 8, y - 8, w + 16, h + 16);
    const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#7fa6cc'); gr.addColorStop(1, '#33415c');
    g.fillStyle = gr; g.fillRect(x, y, w, h);
    g.fillStyle = '#2a2430'; g.fillRect(x + w / 2 - 4, y, 8, h); g.fillRect(x, y + h / 2 - 4, w, 8);
    g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(x + w * 0.6, y); g.lineTo(x + w * 0.85, y); g.lineTo(x + w * 0.25, y + h); g.lineTo(x, y + h); g.closePath(); g.fill();
  }
  g.fillStyle = '#e8dcc0'; g.fillRect(70, 400, 372, 80);
  g.fillStyle = '#3a2a20'; g.fillRect(84, 408, 344, 64);
  g.fillStyle = '#c9a24a'; g.fillRect(96, 420, 320, 6);
  return tex(c);
}

/** the molasses: dark syrup with dragged highlights; used for the flood wall and the road pool */
export function molassesTex(seed = 3): THREE.CanvasTexture {
  const W = 512, H = 512, c = cv(W, H), g = c.getContext('2d')!, r = rng(seed);
  g.fillStyle = '#361a0c'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 90; i++) {
    const x = r() * W, y = r() * H, w = 40 + r() * 220, h = 6 + r() * 26;
    g.save(); g.translate(x, y); g.rotate((r() - 0.5) * 0.5);
    g.fillStyle = `rgba(${66 + r() * 46 | 0},${32 + r() * 24 | 0},${14 + r() * 12 | 0},${0.22 + r() * 0.3})`;
    g.beginPath(); g.ellipse(0, 0, w, h, 0, 0, 7); g.fill();
    g.fillStyle = `rgba(255,206,138,${0.05 + r() * 0.08})`;
    g.beginPath(); g.ellipse(-w * 0.1, -h * 0.3, w * 0.7, h * 0.28, 0, 0, 7); g.fill();
    g.restore();
  }
  g.fillStyle = 'rgba(18,8,4,.5)';
  for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(r() * W, r() * H, 20 + r() * 60, 10 + r() * 20, 0, 0, 7); g.fill(); }
  return tex(c, true);
}

/** painted wood: planks with grain, for crates, fences, skids */
export function plankTex(base = '#7a5232', seed = 11): THREE.CanvasTexture {
  const W = 256, H = 256, c = cv(W, H), g = c.getContext('2d')!, r = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 32) {
    g.fillStyle = `rgba(0,0,0,${0.12 + r() * 0.08})`; g.fillRect(0, y, W, 2);
    g.fillStyle = `rgba(255,255,255,${0.03 + r() * 0.04})`; g.fillRect(0, y + 3, W, 3);
  }
  g.strokeStyle = 'rgba(60,36,20,.35)'; g.lineWidth = 1.4;
  for (let i = 0; i < 40; i++) { g.beginPath(); const y = r() * H; g.moveTo(0, y); g.bezierCurveTo(W * 0.3, y + (r() - 0.5) * 8, W * 0.7, y + (r() - 0.5) * 8, W, y); g.stroke(); }
  return tex(c, true);
}
