// 天坛 · 祈年殿 — boss arena: a real capture of the Temple of Heaven after the first snow (Aholo Reality share
// "初雪后的北京天坛", 12M splats, metric, IMU gravity = -Y), cropped to a 58 m disc around the Hall of Prayer and
// thinned to 3M splats with SH0 (scratchpad tools/tt_crop.py). Not licensed for commercial use: demo only.
// Game space: rotate 180 deg about X (splat -Y up -> +Y up, z flipped), the hall's centre at the origin, the top
// marble tier (4.5 m above the yard) at y = 0. Units are metres, no scaling.
import * as THREE from 'three';
import { SparkRenderer, SplatMesh } from '@sparkjsdev/spark';
import { createSnow } from './arena/snow.js';

const QS = new URLSearchParams(location.search);
// thinned copies of the 3.5M-splat scan (scratchpad tools/tt_thin.py: importance = footprint seen from the fight area x
// opacity; kept splats grow to cover for the dropped ones): ultra 1.1M, high 600k, low 350k
const SPLAT_FILES = { full: 'tiantan_crop.spz', ultra: 'tiantan_700k.spz', high: 'tiantan_400k.spz', medium: 'tiantan_400k.spz', low: 'tiantan_220k.spz' };
let SPLAT_URL = QS.get('splat');
const S = 1;
const YARD_UP = +QS.get('floor') || -1.42;        // the snowy yard below the south-west stair, metres up (up = -Y)
const HALL = [51.42, 57.82];                       // hall centre (x, z) in splat coordinates (median of points > 15 m up)
// the fight: on the yard, on the axis of one of the four stairs (splat direction AXIS from the hall centre), R m out
const AXIS = [-0.52, -0.85];
const R = +QS.get('r') || 60;

const BOUNDS = { minX: -14.0, maxX: 14.0, minZ: -9.0, maxZ: 11.0 };
const COLLIDERS = [];

// Per-phase look. `tint` multiplies the splat's baked late-afternoon light (linear), `sky` is the background/fog.
const PHASES = [
  // overcast morning after the first snow (the capture's own light), then colder, then a red dusk, then clearing
  { tint: [0.98, 0.99, 1.02], sky: [0.8, 0.82, 0.86], fogDensity: 0.006, key: 1.6, keyColor: [0.9, 0.94, 1.0], hemi: 1.0, hemiSky: [0.85, 0.88, 0.95], hemiGround: [0.5, 0.5, 0.52], env: 0.7, shadow: 0.3 },
  { tint: [0.9, 0.93, 1.0], sky: [0.7, 0.74, 0.8], fogDensity: 0.008, key: 1.8, keyColor: [0.85, 0.9, 1.0], hemi: 0.95, hemiSky: [0.78, 0.82, 0.92], hemiGround: [0.45, 0.46, 0.5], env: 0.65, shadow: 0.34 },
  { tint: [1.02, 0.82, 0.72], sky: [0.62, 0.42, 0.36], fogDensity: 0.01, key: 2.4, keyColor: [1.0, 0.62, 0.45], hemi: 0.85, hemiSky: [0.85, 0.6, 0.5], hemiGround: [0.4, 0.3, 0.26], env: 0.6, shadow: 0.4 },
  { tint: [1.04, 1.02, 1.0], sky: [0.86, 0.86, 0.88], fogDensity: 0.004, key: 2.6, keyColor: [1.0, 0.95, 0.85], hemi: 1.1, hemiSky: [0.9, 0.9, 0.95], hemiGround: [0.55, 0.53, 0.52], env: 0.85, shadow: 0.32 },
];
const TRANSITION_TAU = 0.8;

function warmEnv(renderer) {
  const pm = new THREE.PMREMGenerator(renderer);
  const s = new THREE.Scene();
  const g = new THREE.SphereGeometry(10, 32, 16);
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec3 vP; void main(){ float h = normalize(vP).y;
      vec3 sky = mix(vec3(0.75,0.68,0.58), vec3(0.55,0.68,0.9), smoothstep(0.0, 0.6, h));
      vec3 gnd = vec3(0.42,0.32,0.24);
      gl_FragColor = vec4(h > 0.0 ? sky : gnd, 1.0); }`,
  });
  s.add(new THREE.Mesh(g, m));
  const rt = pm.fromScene(s, 0.04);
  pm.dispose(); g.dispose(); m.dispose();
  return rt.texture;
}

export async function createArena({ scene, renderer, quality = 'high', onProgress, phases = PHASES, splatSet = '' }) {
  const group = new THREE.Group();
  group.name = 'arena-tiantan';
  scene.add(group);

  // splatSet 'snow': the same files with the yard's ground cut out (刺秦 lays a snowfield mesh there instead)
  SPLAT_URL ||= 'assets/splat/' + (SPLAT_FILES[quality] || SPLAT_FILES.high).replace('tiantan_', splatSet ? `tiantan_${splatSet}_` : 'tiantan_');
  const budget = { full: 1.4e6, ultra: 7e5, high: 4e5, medium: 4e5, low: 2.2e5 }[quality] || 4e5;
  const spark = new SparkRenderer({
    renderer,
    lodSplatCount: +QS.get('splats') || budget,
    lodRenderScale: +QS.get('lodpx') || 1,
  });
  group.add(spark);
  const packed = window.__packedBytes?.(SPLAT_URL);
  const splat = new SplatMesh({
    ...(packed ? { fileBytes: packed, fileName: 'tiantan.spz' } : { url: SPLAT_URL }),
    lod: QS.get('lod') !== '0',
    onProgress: e => { if (e.lengthComputable) onProgress?.(e.loaded / e.total); },
  });
  // 180 deg about X ((x, y, z) -> (x, -y, -z): up becomes +Y), then a yaw that puts the hall straight down game -Z
  const al = Math.hypot(...AXIS), ax = AXIS[0] / al, az = AXIS[1] / al;
  const yaw = Math.atan2(-ax, -az);                  // the flipped axis (ax, -az) -> game +Z
  splat.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw).multiply(new THREE.Quaternion(1, 0, 0, 0));
  const C = new THREE.Vector3(HALL[0] + ax * R, -YARD_UP, HALL[1] + az * R).applyQuaternion(splat.quaternion);
  splat.position.copy(C).negate();
  splat.updateMatrixWorld(true);
  group.add(splat);
  await splat.initialized;

  // ---- falling snow (the temple arena's)
  const snow = createSnow({ count: quality === 'low' ? 6000 : 12000 });
  snow.points.onBeforeRender = (r, _s, cam) => snow.update(time, cam, r);
  group.add(snow.points);

  // ---- an invisible floor that takes the fighters' shadows
  const shadowMat = new THREE.ShadowMaterial({ color: 0x1a1d24, opacity: 0.38, depthWrite: false });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(BOUNDS.maxX - BOUNDS.minX + 8, BOUNDS.maxZ - BOUNDS.minZ + 8), shadowMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set((BOUNDS.minX + BOUNDS.maxX) / 2, 0.01, (BOUNDS.minZ + BOUNDS.maxZ) / 2);
  floor.receiveShadow = true;
  floor.renderOrder = 1;
  group.add(floor);

  // ---- lights: a low late-afternoon sun from behind the first camera (it lights the far tiers in the photo)
  const hemi = new THREE.HemisphereLight(0xffffff, 0x333333, 0.9);
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(-12, 26, 18);
  keyLight.target.position.set(0, 0, 0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  Object.assign(keyLight.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 90 });
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.02;
  keyLight.shadow.radius = 3;
  group.add(hemi, keyLight, keyLight.target);

  const prev = { bg: scene.background, fog: scene.fog, env: scene.environment, envI: scene.environmentIntensity };
  const fog = new THREE.FogExp2(0xcdd1da, 0.006);
  scene.fog = fog;
  scene.background = new THREE.Color();
  const envMap = warmEnv(renderer);
  scene.environment = envMap;

  let phase = 0, windowDim = 0, time = 0;
  const cur = JSON.parse(JSON.stringify(phases[0]));
  let target = phases[0];
  function setPhase(p) { phase = THREE.MathUtils.clamp(p | 0, 0, phases.length - 1); target = phases[phase]; }
  function apply() {
    const dim = 1 - 0.45 * windowDim;
    splat.recolor.setRGB(cur.tint[0] * dim, cur.tint[1] * dim, cur.tint[2] * dim);
    snow.uniforms.uColor.value.setRGB(0.9 * dim, 0.92 * dim, 0.98 * dim);
    fog.color.setRGB(...cur.sky).multiplyScalar(dim);
    fog.density = cur.fogDensity;
    if (scene.background?.isColor) scene.background.copy(fog.color);
    keyLight.intensity = cur.key * dim;
    keyLight.color.setRGB(...cur.keyColor);
    hemi.intensity = cur.hemi * dim;
    hemi.color.setRGB(...cur.hemiSky);
    hemi.groundColor.setRGB(...cur.hemiGround);
    shadowMat.opacity = cur.shadow;
    if (scene.environment === envMap) scene.environmentIntensity = cur.env;
  }
  function update(dt = 1 / 60, elapsed) {
    dt = Math.min(Math.max(Number(dt) || 0, 0), 0.1);
    time = Number.isFinite(elapsed) ? elapsed : time + dt;
    const k = 1 - Math.exp(-dt / TRANSITION_TAU);
    for (const key of Object.keys(target)) {
      const t = target[key];
      if (Array.isArray(t)) for (let i = 0; i < t.length; i++) cur[key][i] += (t[i] - cur[key][i]) * k;
      else cur[key] += (t - cur[key]) * k;
    }
    apply();
  }
  function dispose() {
    scene.remove(group);
    splat.dispose?.(); snow.dispose();
    floor.geometry.dispose(); shadowMat.dispose();
    keyLight.shadow.dispose(); envMap.dispose();
    scene.fog = prev.fog; scene.background = prev.bg; scene.environment = prev.env; scene.environmentIntensity = prev.envI;
  }
  setPhase(0);
  apply();

  // the champion waits at the far end of the platform, under the tall outer wall; the challenger walks in from our end
  const bossSpawn = { x: 0, z: -6.5, yaw: Math.PI };      // kneels at the foot of the stair, facing the hall
  const playerSpawn = { x: 0.6, z: 8.5, yaw: Math.PI };

  return {
    bounds: { ...BOUNDS },
    colliders: COLLIDERS,
    floorY: 0,
    waterY: null,
    playerSpawn,
    bossSpawn,
    roseWindow: { center: new THREE.Vector3(0, 26, -R - 0), radius: 6 },   // the Hall of Prayer's roof, which the cinematics frame
    keyLight,
    waxKnightSlots: [],
    introDistance: 9.5,
    areaName: '天坛 · 祈年殿',
    areaSub: '初雪后的北京天坛',
    cast: { heroine: 'east_heroine', boss: 'east_boss', pSword: 'east_player_sword', bSword: 'east_boss_sword', pGrip: 0.1, bGrip: 0.11 },
    lore: { boss: '守坛天女', flask: '甘露瓶', death: '雪落无声', victory: '祈年已毕', victorySub: 'T E M P L E · O F · H E A V E N' },
    update,
    setPhase,
    ripple() {},
    dispose,
    cameraBlockers: { circles: [], bounds: { minX: BOUNDS.minX - 3, maxX: BOUNDS.maxX + 3, minZ: BOUNDS.minZ - 3, maxZ: BOUNDS.maxZ + 3 } },
    // the opening MV re-blocked for the Colosseum (src/mv.js shot indices; shot 3 keeps its boss-relative framing)
    mv: {
      door: false,
      title: '她跪在祈年殿下，替苍生祈祷。',
      lines: {
        0: '初雪落在天坛。',
        1: '祈年殿，六百年来为天下祈求丰年。',
        2: '汉白玉的台阶上，没有一个脚印。',
        3: '只有一位守坛人，以七剑钉住自己。',
        4: '她跪在丹陛之下，替苍生祈祷。',
        5: '天，从未回应。',
        6: '今日，有人踏雪而来。',
      },
      shots: {
        0: { ap: 0.0012, from: { pos: [-6, 1.0, 6], look: [-1, 6, -60] }, to: { pos: [-7, 1.2, 3], look: [-1.5, 7, -60] } },
        1: { from: { pos: [10, 1.5, 4], look: [0, 8, -60] }, to: { pos: [9, 18, 10], look: [0, 20, -60] } },
        2: { ap: 0.0012, from: { pos: [-12, 2.5, -6], look: [-22, 6, -40] }, to: { pos: [-12, 3, -12], look: [-24, 7, -46] } },
        4: { from: { pos: [0.2, 1.7, 10], look: [0, 8, -60] }, to: { pos: [0.1, 2.2, 4], look: [0, 8, -60] } },
        6: { from: { pos: [1.3, 1.3, 0.5], look: [0, 1.75, 9] }, to: { pos: [0.9, 1.2, -0.5], look: [0, 1.7, 7.5] } },
      },
      knightWalk: { z0: 9.8, x: 0.3 },
    },
    group,
    splat,
    spark,
    get detail() { return spark.lodSplatScale; },
    splatVisible(on) { splat.visible = on; spark.visible = on; snow.points.visible = on; },
    snow,
    get phase() { return phase; },
    get windowDim() { return windowDim; },
    set windowDim(v) { windowDim = +v || 0; },
  };
}
