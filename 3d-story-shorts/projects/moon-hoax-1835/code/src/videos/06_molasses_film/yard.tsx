// THE TANK YARD - the film's hero set.
//
// Same construction as the approved 10 s test: the shell is a canvas texture on a MeshBasicMaterial (exact
// colours under the kit's 6.4 sun, and the ink pass still outlines it), the paint coat and its drips are baked
// into that same texture so they wrap without a panel edge. Scale is the real one now: 15 m tall (50 ft).
//
// Yard layout (x around YARD.x, tank at z YARD.tz):
//   * paving, side walls, rear wall with a painted board
//   * the tank: plinth, shell, rivet bands, catwalk + ladder, hatch, runs, coat
//   * the office/warehouse on the left, chimney, gate posts and an open iron gate
//   * barrels, crates, pails, a hand cart, a pipe header and valve at the base
//   * backdrop: brick tenements + waterfront masts + a haze row, so the yard sits in the neighbourhood
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type {Tod} from '../../engine/look/look';
import {brickTex, cobbleTex, facadeTex, molassesTex, officeTex, plankTex, signTex, cv, tex} from './tex';

export const YARD = {x: 120, tz: -8.0, r: 6.2, h: 15.0, front: -1.8, z0: -26, z1: 22, x0: 104, x1: 136};

/** steel shell (u around, v up): flat cel tones, riveted bands every 1.4 m, plate seams, the coat of paint and its drips */
function steelTex(): THREE.CanvasTexture {
  const {h: H0, r: R0} = YARD, W = 3072, H = 1536, c = cv(W, H), g = c.getContext('2d')!;
  g.fillStyle = '#6f5a41'; g.fillRect(0, 0, W, H);
  const shade = g.createLinearGradient(0, 0, W, 0);
  [[0, '#4d3f2d'], [0.2, '#66543b'], [0.42, '#7d6647'], [0.58, '#7d6647'], [0.8, '#66543b'], [1, '#4d3f2d']]
    .forEach(([u, col]) => shade.addColorStop(u as number, col as string));
  g.fillStyle = shade; g.fillRect(0, 0, W, H);
  g.globalAlpha = 0.12;
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * W, y = Math.random() * H, r = 60 + Math.random() * 160;
    const rad = g.createRadialGradient(x, y, 0, x, y, r);
    rad.addColorStop(0, '#2f2a22'); rad.addColorStop(1, 'rgba(47,42,34,0)');
    g.fillStyle = rad; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  g.globalAlpha = 1;
  // rivet bands every 1.4 m, plus the heavy base ring and the top rim
  for (let y = 1.4; y < H0 - 0.4; y += 1.4) {
    const v = H * (1 - y / H0);
    g.fillStyle = '#332c25'; g.fillRect(0, v - 9, W, 18);
    g.fillStyle = '#8d8069'; g.fillRect(0, v - 12, W, 4);
    for (let i = 0; i < 192; i++) {
      const x = (i / 192) * W + 5;
      g.fillStyle = '#2b2520'; g.beginPath(); g.arc(x, v, 4.5, 0, 7); g.fill();
      g.fillStyle = '#9a8d75'; g.beginPath(); g.arc(x - 1.2, v - 1.4, 1.8, 0, 7); g.fill();
    }
  }
  for (let i = 0; i < 24; i++) {
    const x = (i / 24) * W;
    g.fillStyle = 'rgba(30,25,20,.5)'; g.fillRect(x, 0, 5, H);
    g.fillStyle = 'rgba(255,240,215,.14)'; g.fillRect(x + 5, 0, 4, H);
  }
  // the coat of paint - baked in so it has no panel edges; it wraps the +z seam (u = 0 / u = 1)
  const yTop = H0 - 1.15, yBot = 1.15;
  const cTop = H * (1 - yTop / H0), cBot = H * (1 - yBot / H0), hw = W * 0.135;
  const edge = (y: number) => hw + Math.sin(y / 55) * 22 + Math.sin(y / 19) * 8;
  g.fillStyle = '#48301f';
  for (const side of [0, 1]) {
    g.beginPath();
    if (side === 0) { g.moveTo(0, cTop); for (let y = cTop; y <= cBot; y += 14) g.lineTo(edge(y), y); for (let y = cBot; y >= cTop; y -= 14) g.lineTo(0, y); }
    else { g.moveTo(W, cTop); for (let y = cTop; y <= cBot; y += 14) g.lineTo(W - edge(y), y); for (let y = cBot; y >= cTop; y -= 14) g.lineTo(W, y); }
    g.closePath(); g.fill();
  }
  g.fillStyle = 'rgba(255,225,190,.18)'; g.fillRect(0, cTop, W, 6);   // paint lip catching the light
  [[0.02, 210, 10], [0.055, 130, 7], [0.1, 300, 12], [0.13, 170, 8], [0.95, 160, 8], [0.99, 240, 11]].forEach(([u, len, w]) => {
    const x = (u as number) * W, L = len as number, ww = w as number;
    g.fillStyle = '#48301f';
    g.beginPath(); g.moveTo(x - ww, cBot - 20); g.lineTo(x + ww, cBot - 20);
    g.quadraticCurveTo(x + ww, cBot + L * 0.7, x, cBot + L);
    g.quadraticCurveTo(x - ww, cBot + L * 0.7, x - ww, cBot - 20);
    g.closePath(); g.fill();
  });
  // the leaks the paint cannot hide: rust runs weeping from two seams, under the coat
  [[0.42, 0.5, 3.1], [0.63, 0.75, 2.4], [0.5, 0.62, 1.9]].forEach(([u, up, len]) => {
    const x = (u as number) * W, y0 = H * (1 - H0 * (up as number) / H0), L = (len as number) * (H / 3.4);
    const gr = g.createLinearGradient(0, y0, 0, y0 + L);
    gr.addColorStop(0, 'rgba(40,20,10,.85)'); gr.addColorStop(1, 'rgba(40,20,10,0)');
    g.fillStyle = gr; g.fillRect(x - 7, y0, 14, L);
  });
  return tex(c);
}

/** the paint film cracking open (the warning beat): transparent but for the cracks and the runs coming back */
function crackTex(): THREE.CanvasTexture {
  const W = 1024, H = 1024, c = cv(W, H), g = c.getContext('2d')!;
  g.clearRect(0, 0, W, H);
  const rnd = (() => { let s = 7; return () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647); })();
  for (let i = 0; i < 9; i++) {
    let x = W * (0.2 + rnd() * 0.6), y = 60 + rnd() * 200;
    g.strokeStyle = 'rgba(28,14,8,.85)'; g.lineWidth = 4 + rnd() * 6; g.beginPath(); g.moveTo(x, y);
    while (y < H * 0.85) { x += (rnd() - 0.5) * 26; y += 22 + rnd() * 30; g.lineTo(x, y); }
    g.stroke();
    const gr = g.createLinearGradient(0, y, 0, y + 260);
    gr.addColorStop(0, 'rgba(38,18,8,.9)'); gr.addColorStop(1, 'rgba(38,18,8,0)');
    g.fillStyle = gr; g.fillRect(x - 9, y - 20, 18, 280);
  }
  for (let i = 0; i < 40; i++) {
    const x = rnd() * W, y = rnd() * H;
    g.fillStyle = 'rgba(28,14,8,.5)'; g.beginPath(); g.ellipse(x, y, 6 + rnd() * 26, 2 + rnd() * 5, rnd(), 0, 7); g.fill();
  }
  return tex(c, true);
}

const MB = (o: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial(o);

function buildStatic() {
  const {x: X, tz: Z, r: R, h: HH, x0, x1, z0, z1} = YARD;
  const G: {geo: THREE.BufferGeometry; mat: THREE.Material; p?: [number, number, number]; r?: [number, number, number]}[] = [];
  const box = (mat: THREE.Material, p: [number, number, number], s: [number, number, number], r?: [number, number, number]) =>
    G.push({geo: new THREE.BoxGeometry(s[0], s[1], s[2]), mat, p, r});
  const cyl = (mat: THREE.Material, p: [number, number, number], rt: number, rb: number, h: number, seg = 20, r?: [number, number, number]) =>
    G.push({geo: new THREE.CylinderGeometry(rt, rb, h, seg), mat, p, r});

  const pave = MB({map: cobbleTex()});
  (pave.map as THREE.Texture).repeat.set(11, 17);
  const brick = MB({map: brickTex()} as any);
  (brick.map as THREE.Texture).repeat.set(10, 3.4);
  const brickD = MB({map: brickTex('#7b3a26', '#b09a7c', 13)} as any);
  (brickD.map as THREE.Texture).repeat.set(10, 3.4);
  const plank = MB({map: plankTex()});
  const wood = MB({color: '#5a3d24'});
  const dark = MB({color: '#2b2520'});
  const iron = MB({color: '#2f3238'});
  const paint = MB({color: '#3a2718'});

  // ---------- ground + walls ----------
  G.push({geo: new THREE.PlaneGeometry(x1 - x0, z1 - z0), mat: pave, p: [(x0 + x1) / 2, 0.01, (z0 + z1) / 2], r: [-Math.PI / 2, 0, 0]});
  box(brick, [X, 1.7, z0], [x1 - x0, 3.4, 0.5]);                       // rear wall
  box(brickD, [X, 3.55, z0], [x1 - x0, 0.3, 0.72]);                    // coping
  box(brick, [x0 + 0.25, 1.6, -10], [0.5, 3.2, 32]);                   // side walls
  box(brick, [x1 - 0.25, 1.6, -10], [0.5, 3.2, 32]);
  box(brickD, [x0 + 0.25, 3.35, -10], [0.72, 0.3, 32]);
  box(brickD, [x1 - 0.25, 3.35, -10], [0.72, 0.3, 32]);
  // the yard entrance: two brick piers and iron posts at the kerb, open to the street (no bars: the camera
  // works inside the yard and the four shots that sit outside it look straight through the opening)
  for (const gx of [X - 9.6, X + 9.6]) { box(brickD, [gx, 2.1, 5.6], [1.0, 4.2, 1.0]); box(MB({color: '#c9b48e'}), [gx, 4.3, 5.6], [1.2, 0.26, 1.2]); }
  for (const bx of [-6.2, -3.1, 3.1, 6.2]) { box(iron, [X + bx, 0.55, 5.2], [0.14, 1.1, 0.14]); box(iron, [X + bx, 1.15, 5.2], [0.2, 0.1, 0.2]); }
  // a low kerb across the entrance, so the paving reads as a yard and not a street
  box(MB({color: '#9a8d75'}), [X, 0.06, 5.15], [19.2, 0.12, 0.3]);
  // painted board on the rear wall
  const board = MB({map: signTex('MOLASSES  STORAGE', '#e8dcc0', '#5a2a18', 1024, 256, 'KEEP OUT')});
  G.push({geo: new THREE.PlaneGeometry(9, 2.25), mat: board, p: [X + 1.5, 2.15, z0 + 0.27]});

  // ---------- the pad the tank stands on (the tank itself is its own group, so the last shot can lose it) ----------
  const baseTop = 0.45;
  cyl(MB({color: '#3f3222'}), [X, baseTop / 2, Z], R + 0.35, R + 0.55, baseTop, 40);   // plinth
  // pipe header + valve at the base
  G.push({geo: new THREE.CylinderGeometry(0.22, 0.22, 3.2, 14), mat: iron, p: [X + 2.6, 0.5, Z + R - 0.35], r: [0, 0, Math.PI / 2]});
  cyl(iron, [X + 4.1, 1.0, Z + R - 0.35], 0.22, 0.22, 1.6, 14);
  G.push({geo: new THREE.TorusGeometry(0.3, 0.05, 6, 16), mat: MB({color: '#b2391f'}), p: [X + 4.1, 1.65, Z + R - 0.35], r: [Math.PI / 2, 0, 0]});

  // ---------- office / warehouse on the left ----------
  const oX = X - 9.6, oZ = Z - 9.5;
  box(MB({map: officeTex()} as any), [oX, 3.1, oZ], [9.2, 6.2, 7.0]);
  box(MB({color: '#c9b48e'}), [oX, 6.35, oZ], [9.6, 0.35, 7.4]);
  box(MB({color: '#8f3f28'}), [oX, 6.9, oZ], [7.4, 1.1, 5.6]);          // roof monitor
  box(iron, [oX + 3.2, 8.4, oZ], [1.0, 3.0, 1.0]);                      // stack
  G.push({geo: new THREE.ConeGeometry(0.6, 0.6, 8), mat: iron, p: [oX + 3.2, 10.2, oZ]});
  const oSign = MB({map: signTex('ALCOHOL WORKS', '#2b2520', '#e9b64a', 1024, 200)});
  G.push({geo: new THREE.PlaneGeometry(7.2, 1.4), mat: oSign, p: [oX, 5.35, oZ + 3.52]});
  // chimney behind, for silhouette
  box(brickD, [X + 18, 15, Z - 22], [3.4, 30, 3.4]);
  box(MB({color: '#2b2520'}), [X + 18, 30.2, Z - 22], [3.9, 0.5, 3.9]);

  // ---------- yard clutter ----------
  const barrel = (bx: number, bz: number, s = 1) => {
    cyl(plank, [bx, 0.46 * s, bz], 0.42 * s, 0.38 * s, 0.92 * s, 16);
    for (const y of [0.2, 0.46, 0.72]) cyl(dark, [bx, y * s, bz], 0.445 * s, 0.445 * s, 0.06 * s, 16);
  };
  [[-6.5, -3.2], [-5.9, -4.6], [-7.4, -4.9], [-4.9, -2.4], [5.2, -5.6], [5.9, -4.4], [4.6, -4.2]].forEach(([dx, dz]) => barrel(X + dx, Z + dz, 1));
  [[-8.2, -6.2], [-8.6, -5.4]].forEach(([dx, dz]) => barrel(X + dx, Z + dz, 0.86));
  const crate = (cx: number, cz: number, w: number, h: number, ry = 0) => {
    box(plank, [cx, h / 2, cz], [w, h, w], [0, ry, 0]);
    for (const sgn of [-1, 1]) box(wood, [cx, h / 2, cz + sgn * (w / 2 + 0.01)], [w, 0.09, 0.03], [0, ry, 0]);
  };
  crate(X + 6.6, Z - 5.2, 1.5, 1.3, 0.12); crate(X + 8.0, Z - 4.4, 1.2, 1.0, -0.3); crate(X + 6.9, Z - 5.1, 1.1, 0.9, 0.4);
  // the crate the film cuts in on, out in the open where the camera can see it
  crate(X + 5.4, Z + 8.8, 1.5, 1.3, 0.2); crate(X + 6.4, Z + 9.4, 1.1, 0.95, -0.4); barrel(X + 7.6, Z + 8.2, 0.92);
  // pails at the tank base, under a run
  const pail = (px: number, pz: number) => {
    cyl(MB({color: '#2f3238'}), [px, 0.18, pz], 0.24, 0.2, 0.36, 14);
    G.push({geo: new THREE.TorusGeometry(0.22, 0.02, 5, 12, Math.PI), mat: iron, p: [px, 0.36, pz]});
    cyl(paint, [px, 0.34, pz], 0.2, 0.2, 0.02, 14);
  };
  pail(X - 1.2, Z + R - 0.5); pail(X - 0.6, Z + R - 0.9); pail(X - 2.0, Z + R - 0.6);
  // hand cart
  box(plank, [X + 5.0, 0.62, Z + 2.2], [2.0, 0.12, 1.1]);
  for (const dx of [-0.85, 0.85]) box(wood, [X + 5.0 + dx, 0.9, Z + 2.2], [0.08, 0.5, 1.0]);
  for (const dx of [-0.7, 0.7]) G.push({geo: new THREE.CylinderGeometry(0.42, 0.42, 0.1, 16), mat: dark, p: [X + 5.0 + dx, 0.42, Z + 2.2 + 0.5], r: [0, 0, Math.PI / 2]});
  box(wood, [X + 6.4, 0.9, Z + 2.2], [0.1, 0.7, 0.1], [0, 0, 0.5]);
  // barrels spilled near the gate (the loading beat)
  [[-3.4, 6.0], [-2.4, 6.6]].forEach(([dx, dz]) => { barrel(X + dx, Z + dz, 0.95); });

  return G;
}

function backdrop() {
  const G: {geo: THREE.BufferGeometry; mat: THREE.Material; p: [number, number, number]; r?: [number, number, number]}[] = [];
  const {x: X, tz: Z} = YARD;
  const rows: [number, number, number, string, number, number][] = [
    // dx, dz, width, base, h, seed
    [-16, -34, 14, '#8a3f2a', 18, 3], [-2, -36, 16, '#a2452a', 22, 9], [12, -33, 15, '#6f3a2a', 16, 17],
    [26, -37, 14, '#9a4a30', 20, 21], [-30, -33, 12, '#7b3a26', 14, 5],
  ];
  for (const [dx, dz, w, base, h, seed] of rows) {
    const t = MB({map: facadeTex({w, h, base, win: '#6f9cc8', floors: Math.max(3, Math.round(h / 3.6)), cols: 4, seed, lit: 0.12})});
    G.push({geo: new THREE.BoxGeometry(w, h, 10), mat: t, p: [X + dx, h / 2, Z + dz]});
    G.push({geo: new THREE.BoxGeometry(w + 0.6, 0.5, 10.6), mat: MB({color: '#cbb894'}), p: [X + dx, h + 0.25, Z + dz]});
  }
  // a haze row further back
  for (let i = 0; i < 7; i++) {
    const t = MB({color: ['#b9a89e', '#ad9c96', '#c2b0a4'][i % 3]});
    G.push({geo: new THREE.BoxGeometry(16, 26 + (i % 3) * 8, 8), mat: t, p: [X - 46 + i * 15, 14, Z - 58]});
  }
  // waterfront masts beyond the roofline
  for (let i = 0; i < 9; i++) {
    const mx = X - 40 + i * 10, mz = Z - 48 - (i % 3) * 4;
    G.push({geo: new THREE.CylinderGeometry(0.12, 0.16, 16 + (i % 4) * 4, 6), mat: MB({color: '#4a3a30'}), p: [mx, 10, mz]});
    G.push({geo: new THREE.CylinderGeometry(0.07, 0.07, 5 + (i % 3) * 3, 5), mat: MB({color: '#4a3a30'}), p: [mx, 12, mz], r: [0, 0, Math.PI / 2]});
  }
  return G;
}

const STATIC = {yard: null as any, back: null as any, tank: null as any};
type Item = {geo: THREE.BufferGeometry; mat: THREE.Material; p?: [number, number, number]; r?: [number, number, number]};
/** one mesh per material: 150 boxes would cost 150 draw calls and 150 shadow-caster passes on every frame */
function mergeByMaterial(list: Item[], castShadow: boolean) {
  const by = new Map<THREE.Material, THREE.BufferGeometry[]>();
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(1, 1, 1);
  for (const it of list) {
    const g = (it.geo.index ? it.geo.toNonIndexed() : it.geo.clone());
    g.deleteAttribute('uv1'); g.deleteAttribute('tangent');
    if (!g.attributes.uv) {
      const n = g.attributes.position.count, uv = new Float32Array(n * 2);
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    }
    _m.compose(new THREE.Vector3(...(it.p ?? [0, 0, 0])), _q.setFromEuler(_e.set(...(it.r ?? [0, 0, 0]))), _v);
    g.applyMatrix4(_m);
    (by.get(it.mat) ?? by.set(it.mat, []).get(it.mat)!).push(g);
  }
  const group = new THREE.Group();
  for (const [mat, geos] of by) {
    const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
    if (!merged) continue;
    const m = new THREE.Mesh(merged, mat);
    m.castShadow = castShadow; m.receiveShadow = true; m.frustumCulled = false;
    group.add(m);
  }
  return group;
}
function getStatic(which: 'yard' | 'back' | 'tank') {
  if (!STATIC[which]) {
    const list = which === 'yard' ? buildStatic() : which === 'back' ? backdrop() : buildTank();
    STATIC[which] = mergeByMaterial(list, which !== 'back');
  }
  return STATIC[which] as THREE.Group;
}

/** the tank itself: shell, rivet bands, catwalk, ladder, hatch, base ring */
function buildTank() {
  const {x: X, tz: Z, r: R, h: HH} = YARD, baseTop = 0.45;
  const G: {geo: THREE.BufferGeometry; mat: THREE.Material; p?: [number, number, number]; r?: [number, number, number]}[] = [];
  const box = (mat: THREE.Material, p: [number, number, number], s: [number, number, number], r?: [number, number, number]) =>
    G.push({geo: new THREE.BoxGeometry(s[0], s[1], s[2]), mat, p, r});
  const iron = MB({color: '#2f3238'}), dark = MB({color: '#2b2520'}), wood = MB({color: '#5a3d24'});
  G.push({geo: new THREE.CylinderGeometry(R, R, HH, 56, 1, true), mat: MB({map: steelTex()}), p: [X, baseTop + HH / 2, Z]});
  G.push({geo: new THREE.TorusGeometry(R + 0.03, 0.11, 8, 56), mat: dark, p: [X, baseTop + HH, Z], r: [Math.PI / 2, 0, 0]});
  G.push({geo: new THREE.CylinderGeometry(R, R, 0.12, 40), mat: dark, p: [X, baseTop + HH + 0.06, Z]});
  G.push({geo: new THREE.CylinderGeometry(0.55, 0.55, 0.14, 20), mat: dark, p: [X + R * 0.45, baseTop + HH + 0.16, Z - 0.6]});   // hatch
  // catwalk + railing at the top
  G.push({geo: new THREE.TorusGeometry(R + 0.55, 0.06, 6, 56), mat: iron, p: [X, baseTop + HH - 1.1, Z], r: [Math.PI / 2, 0, 0]});
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    box(iron, [X + Math.cos(a) * (R + 0.55), baseTop + HH - 0.55, Z + Math.sin(a) * (R + 0.55)], [0.06, 1.1, 0.06]);
  }
  G.push({geo: new THREE.TorusGeometry(R + 0.55, 0.04, 6, 56), mat: iron, p: [X, baseTop + HH, Z], r: [Math.PI / 2, 0, 0]});
  // ladder on the front-left, from the yard to the catwalk
  const lx = X - 3.9, lz = Z + Math.sqrt(Math.max(0, (R + 0.2) ** 2 - 3.9 ** 2));
  for (const dx of [-0.28, 0.28]) box(wood, [lx + dx, (HH - 1.1) / 2 + 0.2, lz], [0.09, HH - 1.1, 0.09]);
  for (let i = 0; i < 24; i++) box(wood, [lx, 0.6 + i * 0.58, lz], [0.62, 0.07, 0.07]);
  for (let i = 0; i < 12; i++) G.push({geo: new THREE.TorusGeometry(0.5, 0.035, 5, 14, Math.PI), mat: iron, p: [lx, 1.6 + i * 1.1, lz + 0.42], r: [0, Math.PI / 2, 0]});
  return G;
}

const CRACK = {t: null as any};
const GUSH = {t: null as any};

export type YardP = {
  /** the tank has been taken away (the last shot) */
  gone?: boolean;
  /** 0..1: the paint film cracking open on the warning beat */
  crack?: number;
  /** 0..1: the steel split, molasses pushing out */
  split?: number;
  tod?: Tod;
};

export const Yard: React.FC<YardP> = ({gone, crack = 0, split = 0}) => {
  const yard = getStatic('yard'), back = getStatic('back'), tank = getStatic('tank');
  const {x: X, tz: Z, r: R, h: HH} = YARD;
  const crackMat = useMemo(() => { CRACK.t ??= crackTex(); return MB({map: CRACK.t, transparent: true, opacity: 0, depthWrite: false}); }, []);
  const gushMat = useMemo(() => { GUSH.t ??= molassesTex(5); return MB({map: GUSH.t, transparent: true, opacity: 0.96}); }, []);
  crackMat.opacity = crack;
  return (
    <group>
      <primitive object={back} />
      <primitive object={yard} />
      <primitive object={tank} visible={!gone} />
      {!gone && <>
        {/* the paint film opening up: a decal ring just outside the shell */}
        <mesh geometry={USE.geo.crack} material={crackMat} position={[X, 0.45 + HH / 2, Z]} visible={crack > 0.001} />
        {/* the split: a wedge of molasses pushing out of the front seam */}
        <group position={[X - 1.9, 0, Z + R - 0.05]}>
          {/* the seam opening: a dark sheet of syrup down the painted wall, then a pool at the foot */}
          <mesh geometry={BOXG} material={gushMat} position={[0, 1.0 + split * 0.8, 0.02]} scale={[0.42 + split * 0.3, 2.0 + split * 1.6, 0.1]} visible={split > 0.001} />
          <mesh geometry={USE.geo.gush} material={gushMat} position={[0, 0.03, 0.45 + split * 0.7]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.55 + split * 0.9, 0.45 + split * 0.9, 1]} visible={split > 0.001} />
        </group>
      </>}
    </group>
  );
};

const BOXG = new THREE.BoxGeometry(1, 1, 1);
const USE = {geo: {
  crack: new THREE.CylinderGeometry(YARD.r + 0.05, YARD.r + 0.05, YARD.h - 2.4, 56, 1, true),
  gush: new THREE.SphereGeometry(1, 18, 12),
}};
