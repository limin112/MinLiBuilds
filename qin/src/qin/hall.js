// 祈年殿 inside. The scan only has the outside of the hall (the interior was never captured, just noise, now cut out of
// the splat files: scratchpad tools/tt_hallcut.py), so the inside is built here: a round hall on a gold-brick floor,
// lattice doors all round, the 4 dragon-well pillars (龙井柱), 12 gold pillars and 12 eave pillars, painted beams
// (旋子彩画), a stepped coffered dome (藻井) with a gold dragon and phoenix, and the altar of Heaven before a gold screen.
// Everything is opaque, so the splat walls and roof outside are hidden while you are in it. Hall centre (0, -60).
import * as THREE from 'three';

export const HALL_C = new THREE.Vector3(0, 0, -60);
export const HALL_FLOOR = 6.62, HALL_R = 10.3;

function canvasTex(w, h, draw, { repeat = null, srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8; if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
const RED = '#8e1a12', RED2 = '#6d120c', GOLD = '#d9a440', GOLD2 = '#f3d27a', TEAL = '#1f6f6a', BLUE = '#1d3f7a', GREEN = '#2f7d4a';

// 金砖 floor: large square bricks, dark polished
const floorTex = () => canvasTex(512, 512, (g, w) => {
  g.fillStyle = '#4a4036'; g.fillRect(0, 0, w, w);
  const n = 8, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const v = 58 + Math.random() * 14; g.fillStyle = `rgb(${v + 10},${v + 4},${v - 6})`; g.fillRect(i * s + 2, j * s + 2, s - 4, s - 4);
  }
}, { repeat: [5, 5] });

// lattice doors (隔扇): red frames, gold lattice, a carved lower panel
const doorTex = () => canvasTex(256, 512, (g, w, h) => {
  g.fillStyle = RED2; g.fillRect(0, 0, w, h);
  g.fillStyle = RED; g.fillRect(14, 14, w - 28, h * 0.62);
  g.strokeStyle = GOLD; g.lineWidth = 3;
  for (let x = 24; x < w - 20; x += 22) for (let y = 24; y < h * 0.62; y += 22) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 11, y + 11); g.lineTo(x, y + 22); g.lineTo(x - 11, y + 11); g.closePath(); g.stroke(); }
  g.fillStyle = RED; g.fillRect(14, h * 0.68, w - 28, h * 0.26);
  g.strokeStyle = GOLD2; g.lineWidth = 4; g.strokeRect(26, h * 0.71, w - 52, h * 0.2);
  g.fillStyle = GOLD; g.fillRect(0, h * 0.64, w, 8); g.fillRect(0, 0, w, 6); g.fillRect(0, h - 8, w, 8);
}, { repeat: [28, 1] });

// red lacquer pillar with gold bands; the dragon-well pillars get gold clouds and a coiling band
const pillarTex = (dragon) => canvasTex(256, 1024, (g, w, h) => {
  g.fillStyle = RED; g.fillRect(0, 0, w, h);
  if (dragon) {
    g.strokeStyle = GOLD; g.lineWidth = 14;
    for (let k = -4; k < 8; k++) { g.beginPath(); for (let y = 0; y <= h; y += 8) { const x = ((y / h) * w * 2.2 + k * w * 0.5) % (w * 1.0); y === 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    g.fillStyle = GOLD2;
    for (let i = 0; i < 70; i++) { const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.arc(x, y, 6 + Math.random() * 8, 0, Math.PI * 2); g.fill(); }
  }
  g.fillStyle = GOLD; g.fillRect(0, h * 0.04, w, 16); g.fillRect(0, h * 0.9, w, 22); g.fillStyle = TEAL; g.fillRect(0, h * 0.92, w, 12);
});

// beams: 旋子彩画, blue-green with gold rosettes
const beamTex = () => canvasTex(1024, 128, (g, w, h) => {
  g.fillStyle = TEAL; g.fillRect(0, 0, w, h); g.fillStyle = BLUE; g.fillRect(0, h * 0.18, w, h * 0.64);
  for (let x = 40; x < w; x += 128) {
    g.fillStyle = GOLD; g.beginPath(); g.arc(x, h / 2, 34, 0, Math.PI * 2); g.fill();
    g.fillStyle = GREEN; g.beginPath(); g.arc(x, h / 2, 24, 0, Math.PI * 2); g.fill();
    g.fillStyle = GOLD2; g.beginPath(); g.arc(x, h / 2, 9, 0, Math.PI * 2); g.fill();
    g.strokeStyle = GOLD; g.lineWidth = 3; g.strokeRect(x + 44, h * 0.25, 40, h * 0.5);
  }
  g.fillStyle = GOLD; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6);
}, { repeat: [6, 1] });

// 藻井: the coffered centre of the ceiling — gold dragon and phoenix in a ring of coffers
const caissonTex = () => canvasTex(1024, 1024, (g, w) => {
  const c = w / 2;
  g.fillStyle = '#123a3a'; g.fillRect(0, 0, w, w);
  const rings = [[500, TEAL], [430, BLUE], [360, GREEN], [290, BLUE], [220, '#7a1a12']];
  for (const [r, col] of rings) { g.fillStyle = col; g.beginPath(); g.arc(c, c, r, 0, Math.PI * 2); g.fill(); g.strokeStyle = GOLD; g.lineWidth = 10; g.stroke(); }
  for (const [r, n] of [[465, 36], [395, 30], [325, 24]]) for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, x = c + Math.cos(a) * r, y = c + Math.sin(a) * r;
    g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = GOLD; g.fillRect(-14, -14, 28, 28); g.fillStyle = '#7a1a12'; g.fillRect(-7, -7, 14, 14); g.restore();
  }
  // the dragon and the phoenix: two gold spirals round a pearl
  g.fillStyle = GOLD2; g.beginPath(); g.arc(c, c, 46, 0, Math.PI * 2); g.fill();
  for (const s of [1, -1]) {
    g.strokeStyle = GOLD2; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath();
    for (let t = 0; t <= 1; t += 0.01) { const a = s * t * Math.PI * 2.4 + (s > 0 ? 0 : Math.PI), r = 70 + t * 120; const x = c + Math.cos(a) * r, y = c + Math.sin(a) * r; t === 0 ? g.moveTo(x, y) : g.lineTo(x, y); }
    g.stroke();
  }
});

export function buildHall(scene) {
  const g = new THREE.Group(); g.position.copy(HALL_C); g.name = 'hallInterior';
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.05, ...o });
  const F = HALL_FLOOR, R = HALL_R, WALL_H = 9.2, BEAM_Y = F + WALL_H;

  // floor and the low step up into the hall
  const floor = new THREE.Mesh(new THREE.CircleGeometry(R + 0.05, 64), std({ map: floorTex(), roughness: 0.32, metalness: 0.15 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = F; floor.receiveShadow = true; g.add(floor);

  // the doors all round (seen from inside; open on the south where the doorway is)
  const DOOR_GAP = 0.19;                                            // radians either side of +Z
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, R, WALL_H, 96, 1, true, DOOR_GAP + Math.PI * 0, Math.PI * 2 - DOOR_GAP * 2),
    std({ map: doorTex(), side: THREE.BackSide, roughness: 0.6 }));
  wall.position.y = F + WALL_H / 2; g.add(wall);
  // the doorway's frame
  const jamb = std({ color: RED2, roughness: 0.5 });
  for (const s of [-1, 1]) { const j = new THREE.Mesh(new THREE.BoxGeometry(0.35, 4.2, 0.9), jamb); j.position.set(s * 1.9, F + 2.1, R - 0.2); g.add(j); }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.45, 0.9), std({ map: beamTex() })); lintel.position.set(0, F + 4.3, R - 0.2); g.add(lintel);
  // above the doorway, close the gap in the wall
  const over = new THREE.Mesh(new THREE.CylinderGeometry(R, R, WALL_H - 4.5, 16, 1, true, -DOOR_GAP, DOOR_GAP * 2), std({ map: doorTex(), side: THREE.BackSide }));
  over.position.y = F + 4.5 + (WALL_H - 4.5) / 2; g.add(over);

  // pillars: 4 dragon wells, 12 gold, 12 eave
  const pDragon = std({ map: pillarTex(true), roughness: 0.4, metalness: 0.2 }), pGold = std({ map: pillarTex(false), roughness: 0.45 });
  const ring = (n, r, rad, h, mat, off = 0) => { for (let i = 0; i < n; i++) { const a = (i + off) / n * Math.PI * 2;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad * 1.04, h, 20), mat); m.position.set(Math.sin(a) * r, F + h / 2, Math.cos(a) * r); m.castShadow = true; g.add(m); } };
  ring(4, 3.4, 0.55, WALL_H + 4.2, pDragon, 0.5);
  ring(12, 6.6, 0.42, WALL_H, pGold, 0.5);
  ring(12, 9.5, 0.36, WALL_H, pGold, 0.5);
  // gold plinths under them
  const base = std({ color: '#b8a888', roughness: 0.7 });
  for (const [n, r, rad] of [[4, 3.4, 0.55], [12, 6.6, 0.42], [12, 9.5, 0.36]]) for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * Math.PI * 2;
    const b = new THREE.Mesh(new THREE.CylinderGeometry(rad * 1.5, rad * 1.7, 0.3, 16), base); b.position.set(Math.sin(a) * r, F + 0.15, Math.cos(a) * r); g.add(b); }

  // painted beams round each ring of pillars
  const bm = std({ map: beamTex(), roughness: 0.6 });
  for (const [r, y] of [[9.5, BEAM_Y - 0.4], [6.6, BEAM_Y - 0.4], [3.4, BEAM_Y + 3.8]]) {
    const t = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.3, r + 0.3, 0.8, 64, 1, true), new THREE.MeshStandardMaterial({ map: bm.map, side: THREE.DoubleSide, roughness: 0.6 }));
    t.position.y = y; g.add(t);
  }
  // ceiling: a flat coffered ring out to the wall, then the stepped dome rising over the dragon wells
  const ceilMat = std({ map: caissonTex(), side: THREE.DoubleSide, roughness: 0.5, metalness: 0.25, emissive: new THREE.Color(0.08, 0.06, 0.03) });
  const ceil = new THREE.Mesh(new THREE.RingGeometry(3.7, R + 0.1, 64), std({ color: '#1f5a55', side: THREE.DoubleSide, roughness: 0.7 }));
  ceil.rotation.x = Math.PI / 2; ceil.position.y = BEAM_Y; g.add(ceil);
  for (let k = 0; k < 3; k++) {     // the dome's steps
    const r = 3.7 - k * 0.55, y = BEAM_Y + k * 1.4;
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1.4, 48, 1, true), new THREE.MeshStandardMaterial({ map: bm.map, side: THREE.BackSide, roughness: 0.5 }));
    drum.position.y = y + 0.7; g.add(drum);
    const lip = new THREE.Mesh(new THREE.RingGeometry(r - 0.55, r, 48), std({ color: GOLD, side: THREE.DoubleSide, metalness: 0.6, roughness: 0.35 }));
    lip.rotation.x = Math.PI / 2; lip.position.y = y + 1.4; g.add(lip);
  }
  const top = new THREE.Mesh(new THREE.CircleGeometry(2.1, 64), ceilMat); top.rotation.x = Math.PI / 2; top.position.y = BEAM_Y + 4.25; g.add(top);

  // the altar of Heaven: a stepped dais, a gold screen, the tablet 皇天上帝, candles and incense burners
  const dais = std({ color: '#7d6a55', roughness: 0.6 });
  for (let k = 0; k < 3; k++) { const d = new THREE.Mesh(new THREE.BoxGeometry(5.2 - k * 0.8, 0.28, 3.2 - k * 0.5), dais); d.position.set(0, F + 0.14 + k * 0.28, -5.6 - k * 0.15); g.add(d); }
  const screen = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.4, 0.25), std({ map: canvasTex(512, 384, (c, w, h) => {
    c.fillStyle = '#b88a2c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#7a1a12'; c.lineWidth = 18; c.strokeRect(10, 10, w - 20, h - 20);
    for (let i = 0; i < 5; i++) { c.strokeStyle = '#f3d27a'; c.lineWidth = 6; c.beginPath(); c.arc(w / 2, h * 0.55, 40 + i * 32, Math.PI, 0); c.stroke(); }
  }), metalness: 0.5, roughness: 0.35 }));
  screen.position.set(0, F + 0.84 + 1.7, -6.6); g.add(screen);
  // (no spirit tablet on the altar)
  const flameTex = canvasTex(64, 64, (c) => { const r = c.createRadialGradient(32, 40, 2, 32, 36, 30); r.addColorStop(0, '#fff6c0'); r.addColorStop(0.4, '#ffb040'); r.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = r; c.fillRect(0, 0, 64, 64); });
  const flames = [];
  for (const x of [-1.6, -0.9, 0.9, 1.6]) {
    const cnd = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.6, 10), std({ color: '#c0261b' })); cnd.position.set(x, F + 0.84 + 0.3, -5.6); g.add(cnd);
    const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, color: new THREE.Color(2, 1.4, 0.7), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    fl.scale.set(0.22, 0.34, 1); fl.position.set(x, F + 0.84 + 0.72, -5.6); g.add(fl); flames.push(fl);
  }
  // warm light: the hall is lit by its candles and the doorway
  const lights = [new THREE.PointLight(0xffc488, 0, 16, 1.4), new THREE.PointLight(0xffb070, 0, 9, 1.8)];
  const BASE = [34, 14];
  lights[0].position.set(0, F + 6, 1); lights[1].position.set(0, F + 1.6, -4.8);
  lights.forEach(l => g.add(l));
  scene.add(g);
  const colliders = [];
  for (const [n, r, rad] of [[4, 3.4, 0.55], [12, 6.6, 0.42], [12, 9.5, 0.36]]) for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * Math.PI * 2;
    colliders.push({ x: HALL_C.x + Math.sin(a) * r, z: HALL_C.z + Math.cos(a) * r, r: rad + 0.1 }); }
  colliders.push({ x: HALL_C.x, z: HALL_C.z - 5.9, r: 2.3 });
  let t = 0;
  return {
    group: g, lights, colliders,
    update(dt, camPos) {
      t += dt;
      flames.forEach((f, i) => { const k = 1 + Math.sin(t * 13 + i * 2.1) * 0.12; f.scale.set(0.22 * k, 0.34 * (2 - k), 1); });
      // the interior lights only matter (and only cost) when you are near or in the hall
      // (intensity, not visibility: changing the light count would recompile every shader)
      const near = Math.hypot(camPos.x - HALL_C.x, camPos.z - HALL_C.z) < 24 ? 1 : 0;
      lights[0].intensity = BASE[0] * near; lights[1].intensity = BASE[1] * near * (0.85 + Math.sin(t * 9) * 0.15);
    },
  };
}
