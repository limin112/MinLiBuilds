// 祈谷坛 — the altar under the Hall of Prayer, built (the scan only caught its south half, grey and broken, and up close
// its balustrades melted): three round white-marble tiers on 须弥座 mouldings, snow on their tops, a balustrade of
// 望柱 posts and 栏板 panels round every rim with a 螭首 spout under each post, stairs on all four sides (south and
// north: two flights either side of a carved 御路 ramp), and the hall's own low base. Hall centre (0, -60).
// Sizes follow the scan (scratchpad altar_prof.py) and main.js groundAt (tier edges 43.9 / 37.9 / 32.5 m, tops
// 2 / 4 / 5.95 m, the south stair's STAIR profile). Instanced: a dozen draw calls for the lot.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { snowMaterial } from './snowground.js';

const HC = new THREE.Vector3(0, 0, -60);
const LIP = 0.32;                                         // how far the top moulding stands out of the wall
// R: the wall's face; the balustrade stands on the lip
const TIERS = [{ R: 44.0, base: 0, top: 2.0 }, { R: 38.0, base: 2.0, top: 4.0 }, { R: 32.6, base: 4.0, top: 5.95 }];
const HALL_BASE = 14.6, HALL_FLOOR = 6.62;
// one flight per tier, outer edge r0 (low) to r1 (high), then a landing in to the wall: the south stair of main.js
const FLIGHTS = [{ r0: 48.5, r1: 44.5, y0: 0, y1: 2.0, wall: 44.0 }, { r0: 42.8, r1: 39.0, y0: 2.0, y1: 4.0, wall: 38.0 }, { r0: 37.8, r1: 33.2, y0: 4.0, y1: 5.95, wall: 32.6 }];
// the four stairs: angle (0 = south, +z), half width, and whether it has the carved ramp in the middle
const STAIRS = [{ a: 0, w: 3.4, ramp: 1.0 }, { a: Math.PI, w: 3.4, ramp: 1.0 }, { a: Math.PI / 2, w: 2.4, ramp: 0 }, { a: -Math.PI / 2, w: 2.4, ramp: 0 }];
const POST_GAP = 1.8, RAIL_H = 1.0;

const rand = (a, b) => a + Math.random() * (b - a);

// ---- materials
const NOISE = /* glsl */`
  float an(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float avn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(an(i), an(i + vec3(1,0,0)), f.x), mix(an(i + vec3(0,1,0)), an(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(an(i + vec3(0,0,1)), an(i + vec3(1,0,1)), f.x), mix(an(i + vec3(0,1,1)), an(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
// white marble (汉白玉), mottled and weathered in world space so no uvs are needed; snow lies on whatever faces up
function marble({ color = 0xcdc8be, snow = 1, map = null, alphaTest = 0, side = THREE.FrontSide, vertexColors = false } = {}) {
  const m = new URLSearchParams(location.search).has('std')
    ? new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0, map, alphaTest, side, vertexColors, envMapIntensity: 0.4 })
    : new THREE.MeshLambertMaterial({ color, map, alphaTest, side, vertexColors });     // (diffuse stone: Lambert is plenty and cheaper)
  m.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP2;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        { vec4 wp = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            wp = instanceMatrix * wp;
          #endif
          vWP2 = (modelMatrix * wp).xyz; }`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWP2;\n' + NOISE)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          vec3 wn = inverseTransformDirection(normal, viewMatrix);
          float n = avn(vWP2 * 1.7) * 0.6 + avn(vWP2 * 7.0) * 0.4;
          float grime = smoothstep(0.45, 0.0, wn.y) * smoothstep(0.62, 0.9, avn(vWP2 * vec3(3.0, 0.7, 3.0)));  // streaks down the walls
          diffuseColor.rgb *= 0.9 + 0.12 * n - 0.12 * grime;
          float up = smoothstep(0.72, 0.95, wn.y) * ${snow.toFixed(2)};
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.85, 0.9), up * (0.75 + 0.25 * n));
        }`);
  };
  m.customProgramCacheKey = () => 'qin-marble-' + snow + (map ? 'm' : '') + (vertexColors ? 'v' : '');
  return m;
}

// 栏板: hand rail (寻杖) on three vase posts (净瓶), a middle rail, the carved lower panel, the sill; open between the vases
function panelTexture() {
  const W = 512, H = 384, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const stone = (y0, y1, light = 233) => { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, `rgb(${light + 12},${light + 10},${light + 6})`); gr.addColorStop(0.5, `rgb(${light},${light - 3},${light - 9})`); gr.addColorStop(1, `rgb(${light - 46},${light - 48},${light - 50})`); return gr; };
  // hand rail, round in section, with snow along its top
  g.fillStyle = stone(18, 50); g.beginPath(); g.roundRect(0, 18, W, 32, 14); g.fill();
  g.fillStyle = '#f4f4f8'; g.beginPath(); g.roundRect(0, 12, W, 12, 6); g.fill();
  // three vases
  for (const fx of [0.17, 0.5, 0.83]) {
    const x = fx * W;
    g.fillStyle = stone(50, 150, 226);
    g.beginPath();
    g.moveTo(x - 16, 50); g.quadraticCurveTo(x - 10, 66, x - 26, 80); g.quadraticCurveTo(x - 46, 108, x - 28, 132);
    g.lineTo(x - 36, 150); g.lineTo(x + 36, 150); g.lineTo(x + 28, 132); g.quadraticCurveTo(x + 46, 108, x + 26, 80);
    g.quadraticCurveTo(x + 10, 66, x + 16, 50); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(120,115,110,0.6)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 30, 100); g.quadraticCurveTo(x, 112, x + 30, 100); g.stroke();
    // lotus-leaf cap under the rail
    g.fillStyle = stone(46, 62, 238); g.beginPath(); g.ellipse(x, 54, 36, 9, 0, 0, Math.PI * 2); g.fill();
  }
  // middle rail (盆唇)
  g.fillStyle = stone(150, 172, 236); g.fillRect(0, 150, W, 22);
  // lower panel (华板) with its sunk, carved field
  g.fillStyle = stone(172, 344, 228); g.fillRect(0, 172, W, 172);
  g.strokeStyle = 'rgba(110,104,98,0.75)'; g.lineWidth = 4; g.strokeRect(26, 192, W - 52, 132);
  g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 2; g.strokeRect(30, 196, W - 60, 124);
  g.strokeStyle = 'rgba(120,112,104,0.55)'; g.lineWidth = 3;
  for (const fx of [0.25, 0.5, 0.75]) { g.beginPath(); g.ellipse(fx * W, 258, 44, 30, 0, 0, Math.PI * 2); g.stroke(); }
  // sill (地栿)
  g.fillStyle = stone(344, 384, 220); g.fillRect(0, 344, W, 40);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// 御路: the carved ramp between the two flights: dragons in cloud, a pearl, waves at the foot (suggested in low relief)
function rampTexture() {
  const W = 256, H = 1024, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  g.fillStyle = '#d9d4ca'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#a9a196'; g.lineWidth = 10; g.strokeRect(10, 10, W - 20, H - 20);
  g.lineCap = 'round';
  for (let i = 0; i < 26; i++) {                           // cloud scrolls
    const x = rand(40, W - 40), y = rand(60, H - 160), r = rand(14, 30);
    g.strokeStyle = 'rgba(140,132,122,0.8)'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, r, Math.PI * 0.2, Math.PI * 1.7); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 3; g.beginPath(); g.arc(x - 2, y - 2, r, Math.PI * 0.2, Math.PI * 1.7); g.stroke();
  }
  // a dragon body winding up the ramp
  g.strokeStyle = 'rgba(130,120,108,0.9)'; g.lineWidth = 22; g.beginPath();
  for (let y = 120; y < H - 180; y += 8) { const x = W / 2 + Math.sin(y / 70) * 60; y === 120 ? g.moveTo(x, y) : g.lineTo(x, y); }
  g.stroke();
  g.strokeStyle = 'rgba(250,248,242,0.8)'; g.lineWidth = 8; g.beginPath();
  for (let y = 120; y < H - 180; y += 8) { const x = W / 2 - 4 + Math.sin(y / 70) * 60; y === 120 ? g.moveTo(x, y) : g.lineTo(x, y); }
  g.stroke();
  g.fillStyle = '#ece8e0'; g.beginPath(); g.arc(W / 2, 90, 26, 0, Math.PI * 2); g.fill();    // the pearl
  for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(130,122,112,0.85)'; g.lineWidth = 5; g.beginPath();   // waves
    for (let x = 20; x <= W - 20; x += 6) { const y = H - 150 + i * 20 + Math.sin(x / 18 + i) * 6; x === 20 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// ---- geometry helpers
// 须弥座: plinth, a sunk waist, mouldings, the overhanging top lip; [radius offset from the wall face, height fraction]
// (the third number darkens the sunk parts, standing in for the shade they would get: the waist, under the lip)
const XUMI = [[0.3, 0, 0.85], [0.3, 0.1, 1], [0.18, 0.14, 0.8], [0.18, 0.2, 0.92], [0.05, 0.24, 0.72], [-0.06, 0.3, 0.62], [-0.06, 0.62, 0.66],
  [0.05, 0.68, 0.78], [0.18, 0.74, 0.95], [0.18, 0.86, 0.82], [LIP, 0.9, 0.7], [LIP, 1, 1.05]];
function tierWall({ R, base, top }) {
  const pts = XUMI.map(([d, f]) => new THREE.Vector2(R + d, base + (top - base) * f));
  if (base === 0) pts[0].y = -0.6;                         // into the snow
  const g = new THREE.LatheGeometry(pts, 320);
  const col = new Float32Array(g.attributes.position.count * 3);
  for (let i = 0; i < g.attributes.position.count; i++) col.fill(XUMI[i % XUMI.length][2], i * 3, i * 3 + 3);
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.translate(HC.x, 0, HC.z);
  return g;
}
// a flat ring (the snow on a tier top), uvs in world metres / 4 like the snowfield
function ring(r0, r1, y, seg = 320) {
  const g = new THREE.RingGeometry(r0, r1, seg, 3);
  g.rotateX(-Math.PI / 2); g.translate(HC.x, y, HC.z);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 4, p.getZ(i) / 4);
  return g;
}
// a box in a stair's frame: x lateral, z outward from the hall (r), y up
function box(x0, x1, y0, y1, r0, r1) {
  const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, Math.abs(r1 - r0));
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, (r0 + r1) / 2);
  return g;
}
// a sloped solid: lateral x0..x1, from (r0, low top yA) to (r1, high top yB), down to y = floor
function slope(x0, x1, r0, r1, yA, yB, floor) {
  const g = new THREE.BoxGeometry(x1 - x0, 1, Math.abs(r1 - r0));
  g.translate((x0 + x1) / 2, 0.5, (r0 + r1) / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const r = p.getZ(i), k = (r - r0) / (r1 - r0), topY = yA + (yB - yA) * k;
    p.setY(i, p.getY(i) > 0.5 ? topY : floor);
  }
  g.computeVertexNormals();
  return g;
}

// the balustrade: instanced posts, panels and spouts, filled in by the callers
function balustrade(maxPosts, panelMat, stoneMat) {
  const shaft = new THREE.BoxGeometry(0.22, RAIL_H + 0.1, 0.22); shaft.translate(0, (RAIL_H + 0.1) / 2, 0);
  const cap = new THREE.LatheGeometry([[0, 0], [0.12, 0.02], [0.15, 0.09], [0.13, 0.17], [0.08, 0.24], [0.03, 0.3], [0, 0.31]].map(([x, y]) => new THREE.Vector2(x, y)), 10);
  cap.translate(0, RAIL_H + 0.1, 0);
  const postGeo = mergeGeometries([shaft.toNonIndexed(), cap.toNonIndexed()]);
  const posts = new THREE.InstancedMesh(postGeo, stoneMat, maxPosts);
  const panelGeo = new THREE.PlaneGeometry(1, 1); panelGeo.translate(0.5, 0.5, 0);
  const panels = new THREE.InstancedMesh(panelGeo, panelMat, maxPosts);
  const spoutGeo = new THREE.CylinderGeometry(0.07, 0.12, 0.55, 6); spoutGeo.rotateX(Math.PI / 2); spoutGeo.translate(0, 0, 0.27);
  const spouts = new THREE.InstancedMesh(spoutGeo, stoneMat, maxPosts);
  for (const m of [posts, panels, spouts]) { m.count = 0; m.castShadow = true; m.receiveShadow = true; }
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(1, 1, 1), _y = new THREE.Vector3(0, 1, 0);
  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3();
  return {
    posts, panels, spouts,
    post(p, yaw = 0) { _q.setFromAxisAngle(_y, yaw); _m.compose(p, _q, _s); posts.setMatrixAt(posts.count++, _m); },
    spout(p, yaw) { _q.setFromAxisAngle(_y, yaw); _m.compose(p, _q, _s); spouts.setMatrixAt(spouts.count++, _m); },
    // a panel from post p0 to post p1 (any slope): its columns are the span, the height, and the facing
    panel(p0, p1, h = RAIL_H * 0.86) {
      _a.subVectors(p1, p0); _b.set(0, h, 0); _c.crossVectors(_a, _b).normalize();
      const inset = _a.clone().normalize().multiplyScalar(0.11); _a.addScaledVector(inset, -2);
      _m.makeBasis(_a, _b, _c).setPosition(p0.x + inset.x, p0.y, p0.z + inset.z);
      panels.setMatrixAt(panels.count++, _m);
    },
    done() { for (const m of [posts, panels, spouts]) { m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); } },
  };
}

export function buildAltar(scene) {
  const group = new THREE.Group(); group.name = 'altar';
  const stone = marble(), wallStone = marble({ snow: 1, vertexColors: true }), panelMat = marble({ map: panelTexture(), alphaTest: 0.5, side: THREE.DoubleSide, snow: 0 });
  const rampMat = marble({ map: rampTexture(), snow: 0.35, color: 0xffffff });
  const snow = snowMaterial();
  const add = (geo, mat, { cast = true } = {}) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; group.add(m); return m; };

  // ---- the three tiers and their snowy tops; the hall's low base
  for (const t of TIERS) add(tierWall(t), wallStone);
  add(ring(TIERS[1].R + LIP, TIERS[0].R + LIP, TIERS[0].top), snow, { cast: false });
  add(ring(TIERS[2].R + LIP, TIERS[1].R + LIP, TIERS[1].top), snow, { cast: false });
  add(ring(HALL_BASE, TIERS[2].R + LIP, TIERS[2].top), snow, { cast: false });
  const hb = [[HALL_BASE, 5.85], [HALL_BASE, 6.17], [14.1, 6.17], [14.1, 6.4], [13.6, 6.4], [13.6, HALL_FLOOR], [10.6, HALL_FLOOR],
    [10.6, HALL_FLOOR - 0.06], [0.01, HALL_FLOOR - 0.06]];   // (inside the hall it steps down: hall.js lays the gold-brick floor at HALL_FLOOR)
  const hallBase = new THREE.LatheGeometry(hb.map(([r, y]) => new THREE.Vector2(r, y)), 160); hallBase.translate(HC.x, 0, HC.z);
  add(hallBase, stone);
  // the stone sill under the hall's walls and doors (the scan's own is cut away with the snow on the veranda),
  // open at the south door
  const door = Math.asin(1.55 / 11.4);
  const sill = new THREE.LatheGeometry([[11.05, HALL_FLOOR - 0.02], [11.75, HALL_FLOOR - 0.02], [11.75, 7.0], [11.62, 7.08], [11.05, 7.08]].map(([r, y]) => new THREE.Vector2(r, y)), 120, door, Math.PI * 2 - door * 2);
  sill.translate(HC.x, 0, HC.z);
  add(sill, marble({ color: 0x7a4a3c, snow: 0.6 }));

  // ---- stairs (built in each stair's frame: x lateral, z = distance out from the hall, then turned into place)
  const flat = [];                                        // where the rim balustrades must leave a gap: [angle, half width]
  for (const S of STAIRS) {
    const parts = [], ramps = [];
    const sides = S.ramp ? [[-S.w, -S.ramp], [S.ramp, S.w]] : [[-S.w, S.w]];
    for (const F of FLIGHTS) {
      const n = Math.max(6, Math.round((F.y1 - F.y0) / 0.155)), rise = (F.y1 - F.y0) / n, tread = (F.r0 - F.r1) / n;
      for (const [x0, x1] of sides) {
        for (let k = 0; k < n; k++) parts.push(box(x0, x1, F.y0 - 0.05, F.y0 + rise * (k + 1) + 0.02, F.r0 - tread * k, F.r0 - tread * (k + 1)));
        parts.push(box(x0, x1, F.y0 - 0.05, F.y1 + 0.02, F.r1, F.wall - 0.05));       // the landing, in to the wall
      }
      if (S.ramp) {                                       // the carved ramp and the stone under it
        parts.push(slope(-S.ramp, S.ramp, F.r0, F.r1, F.y0 + 0.02, F.y1 + 0.02, F.y0 - 0.05));
        const rg = new THREE.PlaneGeometry(S.ramp * 2, 1); rg.rotateX(-Math.PI / 2);
        const len = Math.hypot(F.r0 - F.r1, F.y1 - F.y0); rg.scale(1, 1, len);
        rg.rotateX(Math.atan2(F.y1 - F.y0, F.r0 - F.r1)); rg.translate(0, (F.y0 + F.y1) / 2 + 0.035, (F.r0 + F.r1) / 2);
        ramps.push(rg);
        parts.push(box(-S.ramp, S.ramp, F.y0 - 0.05, F.y1 + 0.02, F.r1, F.wall - 0.05));
      }
      // 垂带: the sloped side walls, and their balustrade
      for (const sx of [-1, 1]) {
        const x0 = sx * S.w, x1 = sx * (S.w + 0.5);
        parts.push(slope(Math.min(x0, x1), Math.max(x0, x1), F.r0 + 0.4, F.r1, F.y0 + 0.3, F.y1 + 0.3, F.y0 - 0.05));
      }
    }
    const geo = mergeGeometries(parts.map(g => g.toNonIndexed()));
    const m = add(geo, stone); m.position.copy(HC); m.rotation.y = S.a;
    if (ramps.length) { const rm = add(mergeGeometries(ramps), rampMat, { cast: false }); rm.position.copy(HC); rm.rotation.y = S.a; }
    flat.push([S.a, S.w + 0.5]);
  }

  // ---- balustrades round the three rims (gaps at the stairs), and down both sides of every flight
  const bal = balustrade(1400, panelMat, stone);
  const inGap = (a, r) => flat.some(([sa, w]) => { let d = Math.abs(((a - sa + Math.PI * 3) % (Math.PI * 2)) - Math.PI); return d < Math.asin(Math.min(1, w / r)) + 0.004; });
  const P = (r, a, y) => new THREE.Vector3(HC.x + Math.sin(a) * r, y, HC.z + Math.cos(a) * r);
  for (const t of TIERS) {
    const r = t.R + 0.1, n = Math.round(Math.PI * 2 * r / POST_GAP), da = Math.PI * 2 / n;
    let prev = null;
    for (let i = 0; i <= n; i++) {
      const a = i * da, gap = inGap(a, r);
      const p = P(r, a, t.top);
      if (!gap && i < n) { bal.post(p, a); bal.spout(P(t.R + LIP - 0.05, a, t.top - 0.22), a); }
      if (prev && !gap && !prev.gap) bal.panel(prev.p, p);
      prev = { p, gap };
    }
  }
  const _v = new THREE.Vector3(), _rot = new THREE.Matrix4();
  for (const S of STAIRS) {
    _rot.makeRotationY(S.a).setPosition(HC);
    for (const F of FLIGHTS) for (const sx of [-1, 1]) {
      const x = sx * (S.w + 0.25), steps = 3;
      const pts = [];
      for (let k = 0; k <= steps; k++) { const f = k / steps, r = F.r0 + 0.2 + (F.r1 - F.r0 - 0.2) * f, y = F.y0 + 0.3 + (F.y1 - F.y0) * f; pts.push(new THREE.Vector3(x, y, r).applyMatrix4(_rot)); }
      pts.forEach((p, k) => { if (k === 0 || k === steps) bal.post(p, S.a); });
      for (let k = 0; k < steps; k++) bal.panel(pts[k], pts[k + 1], RAIL_H * 0.8);
      bal.post(new THREE.Vector3(x, F.y1 + 0.3, F.wall + 0.1).applyMatrix4(_rot), S.a);
    }
  }
  bal.done();
  group.add(bal.posts, bal.panels, bal.spouts);
  scene.add(group);
  return { group };
}

// ---- the hall's three roofs and two drums, as shells just under the scanned roofs: the low orbit capture never saw the
// roof tops (and the hall inside, hall.js, would show through from above). Seen from below they are culled (one-sided),
// so the scan's eaves and tiles are what you see there; from above they close the roofs, the old aerial scan's roof
// tops lying on them (main.js fades the two skins by the camera's height). Profiles: tools/splat/hall_merge.py ROOFS.
export const ROOFS = [
  [[14.9, 14.1], [14.0, 14.35], [13.0, 14.7], [12.0, 15.1], [11.0, 15.65], [10.3, 16.3], [9.9, 16.7], [9.6, 16.75]],
  [[12.8, 20.1], [12.0, 20.25], [11.0, 20.5], [10.0, 20.9], [9.0, 21.35], [8.3, 21.7], [6.5, 21.8]],
  [[9.9, 27.2], [9.0, 27.35], [8.0, 27.6], [7.0, 28.2], [6.0, 28.7], [5.0, 29.45], [4.0, 30.2], [3.0, 31.0], [2.0, 32.1], [1.2, 32.8], [0.0, 33.0]],
];
function tileTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64; const g = c.getContext('2d');
  // glazed tile rows running down the slope, snow lying in the channels between the rolls
  const gr = g.createLinearGradient(0, 0, 64, 0);
  gr.addColorStop(0, '#2a3850'); gr.addColorStop(0.2, '#c8cfdb'); gr.addColorStop(0.5, '#e4e8ef'); gr.addColorStop(0.8, '#c8cfdb'); gr.addColorStop(1, '#2a3850');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  g.fillStyle = 'rgba(30,40,60,0.18)'; for (let y = 0; y < 64; y += 16) g.fillRect(0, y, 64, 2);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
}
function latticeTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#6e1a12'; g.fillRect(0, 0, 128, 256);
  g.strokeStyle = '#4a0f0a'; g.lineWidth = 3;
  for (let x = -256; x < 384; x += 16) { g.beginPath(); g.moveTo(x, 40); g.lineTo(x + 216, 256); g.stroke(); g.beginPath(); g.moveTo(x, 256); g.lineTo(x + 216, 40); g.stroke(); }
  g.fillStyle = '#1f5a5a'; g.fillRect(0, 0, 128, 30); g.fillStyle = '#c99a3c'; g.fillRect(0, 30, 128, 6); g.fillRect(0, 0, 128, 3);
  g.fillStyle = '#7d1f15'; g.fillRect(0, 36, 8, 220); g.fillRect(120, 36, 8, 220);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
}
export function buildRoofs(scene) {
  const group = new THREE.Group(); group.name = 'hall-roofs'; group.position.set(0, 0, -60);
  const tex = tileTexture();
  for (const prof of ROOFS) {
    const pts = prof.map(([r, y]) => new THREE.Vector2(r, y));          // eave -> top: bottom to top, faces out and up
    const geo = new THREE.LatheGeometry(pts, 128);
    const len = prof.reduce((s, p, i) => i ? s + Math.hypot(p[0] - prof[i - 1][0], p[1] - prof[i - 1][1]) : 0, 0);
    const map = tex.clone(); map.needsUpdate = true; map.repeat.set(Math.round(prof[0][0] * 2 * Math.PI / 0.35), len / 0.3);
    const m = new THREE.Mesh(geo, marble({ color: 0xffffff, map, snow: 0.3 }));
    m.castShadow = false; m.receiveShadow = true; group.add(m);
  }
  // drums between the roofs: red lattice windows under a painted beam (what the orbit could not see over the eaves)
  for (const [r, y0, y1] of [[9.55, 16.6, 20.6], [6.45, 21.7, 27.6]]) {
    const map = latticeTexture(); map.repeat.set(Math.round(2 * Math.PI * r / 2.2), 1);
    const d = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, 96, 1, true), new THREE.MeshLambertMaterial({ map }));
    d.position.y = (y0 + y1) / 2; group.add(d);
  }
  scene.add(group);
  return { group };
}
