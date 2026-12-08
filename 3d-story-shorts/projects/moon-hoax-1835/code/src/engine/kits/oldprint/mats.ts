// ENGINE kit oldprint / mats (2026-12-08, The Great Moon Hoax 1835).
// PBR materials for an 1835 printing house, a Cape observatory and the lunar surface: albedo + normal + roughness
// painted from one set of canvases (suburb/matlib), so the same tile shows grain, pores, wear and specular breakup.
// The finish stays the kit's: toon bands still come from the light rig, ink outlines from the ink pass.
import * as THREE from 'three';
import {layers, blotch, specks, wrap, R, shade, gray, pbr, envTex, type Layers, type PBR} from '../suburb/matlib';
import {woodGrain, paintTex} from '../suburb/houseMats';

const rr = (r: () => number, a: number, b: number) => a + (b - a) * r();
const cache: Record<string, THREE.Texture> = {};
const once = (k: string, f: () => THREE.Texture) => (cache[k] ??= f());
const finish = (L: Layers, n: number) => { const p = pbr(L, n, 1, 1); (p.map as any).userData.pbr = {n: p.normalMap, r: p.roughnessMap}; return p.map; };
const maps = (t: THREE.Texture): PBR => (t as any).userData.pbr;

/** 1835 brick: soft hand-made bricks, lime mortar, soot at the top courses, efflorescence at the base */
export function brickTex(base = '#9a5a43', seed = 11) { return once('brick' + base + seed, () => {
  const L = layers(512, 512, 0.55, 0.85), {g, hg, rg} = L, r = R(seed + base.length);
  g.fillStyle = '#c9bda6'; g.fillRect(0, 0, 512, 512);
  const rows = 10, bw = 512 / 4, bh = 512 / rows;
  for (let y = 0; y < rows; y++) for (let x = -1; x < 5; x++) {
    const ox = (y % 2) * bw / 2 + x * bw, px = ox + 3, py = y * bh + 3, w = bw - 6, h = bh - 6;
    g.fillStyle = shade(base, (r() - 0.5) * 0.12); g.fillRect(px, py, w, h);
    if (r() < 0.5) { g.fillStyle = 'rgba(40,18,10,.18)'; g.fillRect(px + r() * w * 0.6, py + r() * h * 0.6, w * 0.35, h * 0.3); }
    for (let k = 0; k < 9; k++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,235,210' : '40,20,10'},${rr(r, 0.03, 0.09)})`; g.fillRect(px + r() * w, py + r() * h, rr(r, 2, 7), rr(r, 2, 5)); }
    hg.fillStyle = gray(0.62 + r() * 0.12); hg.fillRect(px, py, w, h);
    hg.fillStyle = gray(0.24); hg.fillRect(px, py + h - 2, w, 3);   // recessed joint
    rg.fillStyle = gray(0.86); rg.fillRect(px, py, w, h);
    rg.fillStyle = gray(0.72); rg.fillRect(px, py, w, 2);
  }
  for (let i = 0; i < 16; i++) blotch(L, r() * 512, r() * 512, rr(r, 20, 80), `rgba(30,20,14,${rr(r, 0.03, 0.1)})`, null, 'rgba(255,255,255,0.04)');
  for (let i = 0; i < 5; i++) blotch(L, r() * 512, rr(r, 300, 500), rr(r, 30, 70), 'rgba(230,225,210,0.10)');   // salts
  specks(L, 2600, r, 1.4, (q) => `rgba(30,15,8,${0.05 + q() * 0.12})`, -0.25);
  return finish(L, 2.2); }); }

/** dressed limestone with chisel marks and a little soot */
export function stoneTex(base = '#c8bda9', seed = 21) { return once('stone' + base + seed, () => {
  const L = layers(512, 512, 0.5, 0.8), {g, hg, rg} = L, r = R(seed);
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  for (let b = 0; b < 4; b++) { g.strokeStyle = 'rgba(60,50,36,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, b * 128 + 64); g.lineTo(512, b * 128 + 64); g.stroke(); }
  specks(L, 9000, r, 1.6, (q) => `rgba(${q() > 0.5 ? '255,250,235' : '60,50,40'},${0.03 + q() * 0.07})`, 0.12, 0.05);
  for (let i = 0; i < 12; i++) { g.strokeStyle = `rgba(50,42,32,${rr(r, 0.05, 0.14)})`; g.lineWidth = 1; g.beginPath();
    let x = r() * 512, y = r() * 512; g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += rr(r, -30, 30); y += rr(r, 8, 34); g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 6; i++) blotch(L, r() * 512, r() * 512, rr(r, 40, 110), `rgba(50,45,36,${rr(r, 0.02, 0.06)})`, null, 'rgba(255,255,255,0.04)');
  return finish(L, 1.4); }); }

/** cast/puddled iron: dark, pitted, with a little rust in the pits */
export function ironTex(base = '#3d4046', seed = 31) { return once('iron' + base + seed, () => {
  const L = layers(256, 256, 0.5, 0.55), {g, hg, rg} = L, r = R(seed);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2400; i++) { const x = r() * 256, y = r() * 256, s = rr(r, 1, 3);
    g.fillStyle = `rgba(${r() > 0.75 ? '120,70,40' : '15,16,20'},${rr(r, 0.08, 0.25)})`; g.fillRect(x, y, s, s);
    hg.fillStyle = gray(r() > 0.5 ? 0.35 : 0.68); hg.fillRect(x, y, s, s);
    rg.fillStyle = gray(r() > 0.7 ? 0.85 : 0.45); rg.fillRect(x, y, s, s); }
  for (let i = 0; i < 4; i++) blotch(L, r() * 256, r() * 256, rr(r, 30, 70), 'rgba(96,52,26,0.12)', null, 'rgba(255,255,255,0.05)');
  return finish(L, 1.6); }); }

/** brass / gunmetal for the telescope: warm metal, fine turning lines, fingerprints near the eyepiece */
export function brassTex(base = '#b08a44', seed = 41) { return once('brass' + base + seed, () => {
  const L = layers(256, 256, 0.5, 0.28), {g, hg, rg} = L, r = R(seed);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) { g.fillStyle = `rgba(${r() > 0.5 ? '255,240,200' : '60,40,10'},${rr(r, 0.03, 0.08)})`; g.fillRect(0, y, 256, 1); hg.fillStyle = gray(0.4 + r() * 0.2); hg.fillRect(0, y, 256, 1); }
  for (let i = 0; i < 3; i++) blotch(L, r() * 256, r() * 256, rr(r, 30, 70), 'rgba(60,50,30,0.10)', null, 'rgba(0,0,0,0.10)');
  return finish(L, 0.8); }); }

/** rag paper: warm, slightly cockled, with a soft deckled edge look */
export function paperTex(base = '#efe3c6', seed = 51) { return once('paper' + base + seed, () => {
  const L = layers(256, 256, 0.5, 0.92), {g, hg} = L, r = R(seed);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  specks(L, 5000, r, 1.2, (q) => `rgba(${q() > 0.5 ? '255,250,232' : '120,100,72'},${0.03 + q() * 0.05})`, 0.05);
  for (let i = 0; i < 10; i++) { g.strokeStyle = `rgba(120,100,70,${rr(r, 0.03, 0.07)})`; g.lineWidth = 1; g.beginPath(); let x = r() * 256; g.moveTo(x, 0); for (let y = 0; y < 256; y += 16) { x += rr(r, -3, 3); g.lineTo(x, y); } g.stroke(); }
  return finish(L, 0.5); }); }

/** 1835 letterpress: a page of the Sun with the masthead + columns (canvas, one instance = one sheet face) */
export function sunPageTex(seed = 61, headline = 'GREAT ASTRONOMICAL DISCOVERIES') { return once('sunpage' + seed + headline, () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 768; const g = c.getContext('2d')!; const r = R(seed);
  g.fillStyle = '#efe4c8'; g.fillRect(0, 0, 512, 768);
  for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(90,72,44,${0.02 + r() * 0.05})`; g.fillRect(r() * 512, r() * 768, 1.6, 1.6); }
  g.fillStyle = '#2a2018'; g.font = 'bold 34px Georgia, serif'; g.textAlign = 'center';
  g.fillText('THE SUN', 256, 52); g.font = '11px Georgia, serif'; g.fillText('NEW YORK, TUESDAY, AUGUST 25, 1835.', 256, 72);
  g.fillRect(24, 82, 464, 2); g.font = 'bold 13px Georgia, serif';
  const words = headline.split(' ');
  g.fillText(words.slice(0, Math.ceil(words.length / 2)).join(' '), 256, 104);
  g.fillText(words.slice(Math.ceil(words.length / 2)).join(' '), 256, 122);
  g.font = 'italic 10px Georgia, serif'; g.fillText('[From Supplement to the Edinburgh Journal of Science.]', 256, 140);
  g.fillRect(24, 150, 464, 1);
  // column rules + text
  const cols = 3, cw = 148, gap = 8, x0 = 20;
  for (let ci = 0; ci < cols; ci++) {
    const x = x0 + ci * (cw + gap);
    if (ci) { g.fillStyle = 'rgba(40,30,20,.5)'; g.fillRect(x - 5, 160, 1, 570); }
    for (let y = 166; y < 730; y += 7) {
      const w = cw * (0.55 + r() * 0.45); g.fillStyle = `rgba(40,30,22,${0.55 + r() * 0.35})`; g.fillRect(x, y, w, 2.4);
      if (r() < 0.08) { g.fillStyle = 'rgba(40,30,22,.7)'; g.fillRect(x, y + 3, w * 0.6, 1.6); }
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }); }

/** the masthead line only (for the readable insert in shot 3) */
export function mastheadTex() { return once('masthead', () => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 640; const g = c.getContext('2d')!; const r = R(71);
  g.fillStyle = '#efe4c8'; g.fillRect(0, 0, 1024, 640);
  for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(98,78,48,${0.02 + r() * 0.05})`; g.fillRect(r() * 1024, r() * 640, 2, 2); }
  g.fillStyle = '#241c14'; g.textAlign = 'center';
  g.font = 'bold 150px Georgia, serif'; g.fillText('THE SUN', 512, 148);
  g.font = '26px Georgia, serif'; g.fillText('NEW YORK, TUESDAY MORNING, AUGUST 25, 1835.', 512, 194);
  g.fillRect(60, 220, 904, 4);
  g.font = 'bold 38px Georgia, serif';
  g.fillText('GREAT ASTRONOMICAL DISCOVERIES', 512, 278);
  g.fillText('LATELY MADE', 512, 322);
  g.font = 'italic 30px Georgia, serif'; g.fillText('[From Supplement to the Edinburgh Journal of Science.]', 512, 378);
  g.fillRect(60, 410, 904, 2);
  for (let y = 440; y < 610; y += 9) { g.fillStyle = `rgba(40,30,22,${0.55 + r() * 0.3})`; g.fillRect(80, y, 380 * (0.7 + r() * 0.3), 2.6); g.fillRect(560, y, 380 * (0.7 + r() * 0.3), 2.6); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }); }

/** cobblestones, wet in the low spots */
export function cobbleTex(seed = 81) { return once('cobble' + seed, () => {
  const L = layers(512, 512, 0.5, 0.75), {g, hg, rg} = L, r = R(seed);
  g.fillStyle = '#3a362f'; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 16; y++) for (let x = -1; x < 17; x++) {
    const cx = x * 32 + (y % 2) * 16 + rr(r, -1.5, 1.5), cy = y * 32 + 14, rx = rr(r, 14, 15.5), ry = rr(r, 12.5, 14.5);
    g.beginPath(); g.ellipse(cx, cy, rx, ry, rr(r, -0.3, 0.3), 0, 7);
    g.fillStyle = shade('#79726a', (r() - 0.5) * 0.16); g.fill();
    hg.beginPath(); hg.ellipse(cx, cy, rx, ry, 0, 0, 7); hg.fillStyle = gray(0.66 + r() * 0.1); hg.fill();
    rg.beginPath(); rg.ellipse(cx, cy, rx, ry, 0, 0, 7); rg.fillStyle = gray(0.78 + r() * 0.16); rg.fill();
  }
  for (let i = 0; i < 7; i++) blotch(L, r() * 512, r() * 512, rr(r, 20, 70), 'rgba(20,24,30,0.22)', null, 'rgba(0,0,0,0.18)');
  return finish(L, 2.4); }); }

/** lunar regolith: fine grey dust with glassy beads and a packed crust */
export function regolithTex(seed = 91) { return once('regolith' + seed, () => {
  const L = layers(512, 512, 0.5, 0.95), {g, hg, rg} = L, r = R(seed);
  g.fillStyle = '#9a9894'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 60; i++) blotch(L, r() * 512, r() * 512, rr(r, 20, 90), `rgba(${r() > 0.5 ? '210,208,202' : '70,68,66'},${rr(r, 0.04, 0.12)})`, null, 'rgba(255,255,255,0.06)');
  specks(L, 12000, r, 1.6, (q) => `rgba(${q() > 0.55 ? '30,30,30' : '235,232,224'},${0.06 + q() * 0.2})`, 0.18, 0.05);
  for (let i = 0; i < 26; i++) { const x = r() * 512, y = r() * 512, rad = rr(r, 2, 7);
    g.beginPath(); g.arc(x, y, rad, 0, 7); g.fillStyle = 'rgba(40,38,36,.28)'; g.fill();
    hg.beginPath(); hg.arc(x, y, rad + 1, 0, 7); hg.strokeStyle = gray(0.7); hg.lineWidth = 2; hg.stroke(); }
  return finish(L, 1.8); }); }

/** basalt / anorthosite boulder faces */
export function rockTex(seed = 101) { return once('rock' + seed, () => {
  const L = layers(256, 256, 0.55, 0.9), {g, hg} = L, r = R(seed);
  g.fillStyle = '#7e7c78'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(${r() > 0.5 ? '30,30,30' : '210,206,198'},${rr(r, 0.04, 0.14)})`; g.lineWidth = rr(r, 0.6, 2.4); g.beginPath(); let x = r() * 256, y = r() * 256; g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += rr(r, -40, 40); y += rr(r, -40, 40); g.lineTo(x, y); } g.stroke(); }
  specks(L, 3500, r, 1.5, (q) => `rgba(${q() > 0.5 ? '25,25,25' : '220,218,212'},${0.05 + q() * 0.15})`, 0.15);
  return finish(L, 2.0); }); }

/** an 1835 sky: pale horizon, deeper zenith, soft high cloud, no hard bands */
export function skyTex() { return once('sky1835', () => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d')!; const r = R(161);
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#8aa6bd'); gr.addColorStop(0.45, '#b3c4ce'); gr.addColorStop(0.78, '#d7dddc'); gr.addColorStop(1, '#ece7da');
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 26; i++) { const x = r() * 1024, y = 60 + r() * 240, w = 60 + r() * 220, h = 12 + r() * 34;
    g.fillStyle = `rgba(250,250,246,${0.05 + r() * 0.14})`;
    for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + (r() - 0.5) * w, y + (r() - 0.5) * h, w * (0.3 + r() * 0.3), h * (0.5 + r() * 0.5), 0, 0, 7); g.fill(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }); }

/** star field for the observatory slit / the lunar sky */
export function starTex(seed = 111) { return once('stars' + seed, () => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d')!; const r = R(seed);
  g.fillStyle = '#04060f'; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 1400; i++) { const x = r() * 1024, y = r() * 512, s = r() > 0.97 ? rr(r, 1.6, 2.6) : rr(r, 0.5, 1.5);
    g.fillStyle = `rgba(${220 + r() * 35},${225 + r() * 30},255,${0.35 + r() * 0.65})`; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }); }

/** the Earth as seen from the Moon: oceans, cloud swirls, a thin atmosphere */
export function earthTex() { return once('earth', () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d')!; const r = R(121);
  g.fillStyle = '#1b4f86'; g.fillRect(0, 0, 512, 256);
  const land = ['#3f7a44', '#6f8a4a', '#8a7a4a', '#2f5f3a'];
  for (let i = 0; i < 26; i++) { g.fillStyle = land[i % 4]; g.beginPath(); const x = r() * 512, y = 30 + r() * 190, rad = 12 + r() * 46;
    for (let a = 0; a < 7; a++) { const ang = a / 7 * 7, dx = Math.cos(ang) * rad * (0.6 + r() * 0.8), dy = Math.sin(ang) * rad * (0.5 + r() * 0.6); a ? g.lineTo(x + dx, y + dy) : g.moveTo(x + dx, y + dy); }
    g.closePath(); g.fill(); }
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.1 + r() * 0.3})`; g.beginPath(); g.ellipse(r() * 512, r() * 256, 10 + r() * 40, 3 + r() * 10, r() * 3, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(0, 0, 512, 6); g.fillRect(0, 250, 512, 6);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }); }

/** sheepskin/parchment chart for the observatory desk */
export function chartTex() { return once('chart', () => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 384; const g = c.getContext('2d')!; const r = R(131);
  g.fillStyle = '#d9c8a0'; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(90,70,40,${0.02 + r() * 0.06})`; g.fillRect(r() * 512, r() * 384, 2, 2); }
  g.strokeStyle = 'rgba(60,45,25,.7)'; g.lineWidth = 1.4;
  for (let x = 30; x < 500; x += 34) { g.beginPath(); g.moveTo(x, 20); g.lineTo(x, 364); g.stroke(); }
  for (let y = 20; y < 370; y += 34) { g.beginPath(); g.moveTo(30, y); g.lineTo(490, y); g.stroke(); }
  for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(r() * 460 + 30, r() * 320 + 30, 2 + r() * 8, 0, 7); g.fillStyle = 'rgba(40,30,20,.8)'; g.fill(); g.font = '9px Georgia, serif'; g.fillText(['α', 'β', 'γ', 'δ'][i % 4], r() * 460 + 30, r() * 320 + 30); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }); }

/** painted sign board (shop / newspaper office): raised letters, chipped paint */
export function signTex(lines: string[], o: {bg?: string; fg?: string; w?: number; h?: number; border?: string} = {}) {
  const {bg = '#1f2a24', fg = '#e9d9a8', w = 512, h = 160, border = fg} = o;
  return once('sign' + lines.join('|') + bg + fg + w + h, () => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; const r = R(141 + lines.length);
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = border; g.lineWidth = 8; g.strokeRect(5, 5, w - 10, h - 10);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    const fs = Math.min(h * 0.5 / lines.length, w * 1.6 / Math.max(...lines.map((l) => l.length)));
    g.font = `bold ${fs}px Georgia, serif`;
    lines.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * fs * 1.15));
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(20,18,14,${0.06 + r() * 0.2})`; g.fillRect(r() * w, r() * h, 1 + r() * 4, 1 + r() * 3); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }); }

/** bison / goat / beaver hides */
export function furTex(base: string, seed = 151) { return once('fur' + base + seed, () => {
  const L = layers(256, 256, 0.5, 0.9), {g, hg} = L, r = R(seed);
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) { const x = r() * 256, y = r() * 256; g.strokeStyle = `rgba(${r() > 0.5 ? '255,240,220' : '20,12,8'},${0.05 + r() * 0.16})`; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + rr(r, -2, 2), y + rr(r, 5, 12)); g.stroke(); hg.fillStyle = gray(0.6); hg.fillRect(x, y, 1, 6); }
  return finish(L, 1.2); }); }

// ------------------------------------------------------------------ materials
export type KitM = Record<'brick' | 'brickDark' | 'stone' | 'iron' | 'brass' | 'oak' | 'pine' | 'paper' | 'page' | 'cobble' | 'regolith' | 'rock'
  | 'plaster' | 'leather' | 'glass' | 'glassDark' | 'dust' | 'furBrown' | 'furGrey' | 'ink' | 'earth', THREE.Material>;

/** clone a material's maps at a different world repeat (box/plane UVs are 0..1, so big surfaces need their own scale) */
export function repM(m: THREE.Material, rx: number, ry: number): THREE.Material {
  const s = m as THREE.MeshStandardMaterial, c = s.clone();
  for (const k of ['map', 'normalMap', 'roughnessMap'] as const) {
    const t = (c as any)[k] as THREE.Texture | null;
    if (t) { const q = t.clone(); q.repeat.set(rx, ry); q.needsUpdate = true; (c as any)[k] = q; }
  }
  return c;
}

export function makeMaterials(): KitM {
  const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(o);
  const texM = (t: THREE.Texture, rough: number, metal: number, env: number, color = '#ffffff') => {
    const m = maps(t);
    const mat = std({color, map: t, normalMap: m.normalMap, roughnessMap: m.roughnessMap, roughness: rough, metalness: metal, envMap: envTex(true), envMapIntensity: env});
    mat.normalScale.set(1, 1); return mat;
  };
  const wood = woodGrain('#8a5f38', 'oak', 3);
  const pine = woodGrain('#b08a58', 'pine', 9);
  const o = {
    brick: texM(brickTex('#9a5a43'), 0.85, 0, 0.25),
    brickDark: texM(brickTex('#6c3f31', 13), 0.9, 0, 0.2),
    stone: texM(stoneTex(), 0.8, 0, 0.3),
    iron: texM(ironTex(), 0.5, 0.65, 0.7),
    brass: texM(brassTex(), 0.3, 0.85, 1.1, '#d8b06a'),
    oak: texM(wood, 0.5, 0, 0.25, '#c79a63'),
    pine: texM(pine, 0.7, 0, 0.2, '#d0aa78'),
    paper: texM(paperTex(), 0.85, 0, 0.1, '#f3e8cf'),
    page: std({map: sunPageTex(), roughness: 0.9, metalness: 0, envMapIntensity: 0.1}),
    cobble: texM(cobbleTex(), 0.55, 0, 0.35),
    regolith: texM(regolithTex(), 0.95, 0, 0.05, '#ffffff'),
    rock: texM(rockTex(), 0.9, 0, 0.08, '#efeeea'),
    plaster: std({color: '#d9cdb4', map: paintTex('#d9cdb4', 5), roughness: 0.9, metalness: 0, envMapIntensity: 0.1}),
    leather: std({color: '#4a3022', map: paintTex('#4a3022', 8), roughness: 0.6, metalness: 0, envMapIntensity: 0.15}),
    glass: std({color: '#cfe0e8', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.28, envMap: envTex(true), envMapIntensity: 1.4}),
    glassDark: std({color: '#22303c', roughness: 0.2, metalness: 0.2, transparent: true, opacity: 0.55, envMap: envTex(true), envMapIntensity: 0.8}),
    dust: std({color: '#cfcac0', roughness: 1, metalness: 0, transparent: true, opacity: 0.35, depthWrite: false}),
    furBrown: std({color: '#9a6a48', map: furTex('#8a5a38', 151), roughness: 0.9, metalness: 0}),
    furGrey: std({color: '#b8b5ae', map: furTex('#a8a49c', 161), roughness: 0.95, metalness: 0}),
    ink: std({color: '#141018', roughness: 0.35, metalness: 0}),
    earth: std({map: earthTex(), roughness: 0.7, metalness: 0, emissive: '#16375c', emissiveIntensity: 0.35}),
  } as KitM;
  // spaces: give the paper/page textures their own scale where they tile
  (o.page as any).envMapIntensity = 0.1;
  return o;
}
