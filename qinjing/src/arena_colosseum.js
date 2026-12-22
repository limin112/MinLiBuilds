// 罗马斗兽场 — boss arena: the Colosseum in Rome, generated with the World Labs Atlas API
// (atlasTextToImage -> 2 x atlasGenerate, 22 posed RGBD views -> posedImages2Splats).
// Contract: see ARCHITECTURE.md (`src/arena.js`).
//
// The splat is in Atlas world space (RUB: +Y up, the first generated camera at the origin looking down -Z, units are
// Atlas' estimated metres, which run small). The fight happens on the modern reconstructed arena-floor platform:
// measured from the splat (tools: scratchpad spzinfo.py) its boards lie at y = -2.83, the flat part spans
// x -5..5.3, z -15..-6.6 (a top-down render). Game space: the platform centre at the origin, the boards at y = 0, scaled by S so the
// platform is ~31 x 26 m. Game -Z looks the way the first photo looked: at the tall surviving outer-wall section.
import * as THREE from 'three';
import { SparkRenderer, SplatMesh } from '@sparkjsdev/spark';

const QS = new URLSearchParams(location.search);
const SPLAT_URL = QS.get('splat') || 'assets/splat/colosseum.spz';
const S = +QS.get('scale') || 3.0;
const FLOOR_Y = +QS.get('floor') || -2.83;        // platform boards in the refined splat (the draft's are at -2.94)
const CENTRE = [0.1, -10.9];                       // platform centre (x, z) in splat units (from a top-down render)

const BOUNDS = { minX: -14.0, maxX: 14.0, minZ: -11.0, maxZ: 10.5 };
const COLLIDERS = [];

// Per-phase look. `tint` multiplies the splat's baked late-afternoon light (linear), `sky` is the background/fog.
const PHASES = [
  { tint: [0.92, 0.9, 0.88], sky: [0.56, 0.66, 0.8], fogDensity: 0.0025, key: 2.2, keyColor: [1.0, 0.86, 0.66], hemi: 0.9, hemiSky: [0.7, 0.78, 0.95], hemiGround: [0.42, 0.33, 0.25], env: 0.6, shadow: 0.38 },
  { tint: [1.0, 0.96, 0.92], sky: [0.58, 0.67, 0.8], fogDensity: 0.0025, key: 2.6, keyColor: [1.0, 0.84, 0.62], hemi: 1.0, hemiSky: [0.72, 0.78, 0.95], hemiGround: [0.45, 0.35, 0.26], env: 0.65, shadow: 0.42 },
  { tint: [1.08, 0.84, 0.66], sky: [0.74, 0.52, 0.38], fogDensity: 0.004, key: 3.0, keyColor: [1.0, 0.7, 0.45], hemi: 0.9, hemiSky: [0.9, 0.66, 0.5], hemiGround: [0.42, 0.28, 0.18], env: 0.6, shadow: 0.45 },
  { tint: [1.0, 0.95, 0.9], sky: [0.66, 0.7, 0.8], fogDensity: 0.002, key: 2.8, keyColor: [1.0, 0.9, 0.75], hemi: 1.1, hemiSky: [0.8, 0.82, 0.95], hemiGround: [0.45, 0.36, 0.28], env: 0.8, shadow: 0.38 },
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

export async function createArena({ scene, renderer, quality = 'high', onProgress }) {
  const group = new THREE.Group();
  group.name = 'arena-colosseum';
  scene.add(group);

  const budget = { high: 1.5e6, medium: 1e6, low: 6e5 }[quality] || 1.5e6;
  const spark = new SparkRenderer({
    renderer,
    lodSplatCount: +QS.get('splats') || budget,
    lodRenderScale: +QS.get('lodpx') || 1,
  });
  group.add(spark);
  const packed = window.__packedBytes?.(SPLAT_URL);
  const splat = new SplatMesh({
    ...(packed ? { fileBytes: packed, fileName: 'colosseum.spz' } : { url: SPLAT_URL }),
    lod: QS.get('lod') !== '0',
    onProgress: e => { if (e.lengthComputable) onProgress?.(e.loaded / e.total); },
  });
  splat.scale.setScalar(S);
  splat.position.set(-CENTRE[0] * S, -FLOOR_Y * S, -CENTRE[1] * S);
  splat.updateMatrixWorld(true);
  group.add(splat);
  await splat.initialized;

  // ---- an invisible floor that takes the fighters' shadows
  const shadowMat = new THREE.ShadowMaterial({ color: 0x2a1d12, opacity: 0.38, depthWrite: false });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(BOUNDS.maxX - BOUNDS.minX + 8, BOUNDS.maxZ - BOUNDS.minZ + 8), shadowMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set((BOUNDS.minX + BOUNDS.maxX) / 2, 0.01, (BOUNDS.minZ + BOUNDS.maxZ) / 2);
  floor.receiveShadow = true;
  floor.renderOrder = 1;
  group.add(floor);

  // ---- lights: a low late-afternoon sun from behind the first camera (it lights the far tiers in the photo)
  const hemi = new THREE.HemisphereLight(0xffffff, 0x333333, 0.9);
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(-16, 18, 26);
  keyLight.target.position.set(0, 0, 0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  Object.assign(keyLight.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 90 });
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.02;
  keyLight.shadow.radius = 3;
  group.add(hemi, keyLight, keyLight.target);

  const prev = { bg: scene.background, fog: scene.fog, env: scene.environment, envI: scene.environmentIntensity };
  const fog = new THREE.FogExp2(0x8fa8cc, 0.0025);
  scene.fog = fog;
  scene.background = new THREE.Color();
  const envMap = warmEnv(renderer);
  scene.environment = envMap;

  let phase = 0, windowDim = 0, time = 0;
  const cur = JSON.parse(JSON.stringify(PHASES[0]));
  let target = PHASES[0];
  function setPhase(p) { phase = THREE.MathUtils.clamp(p | 0, 0, 3); target = PHASES[phase]; }
  function apply() {
    const dim = 1 - 0.45 * windowDim;
    splat.recolor.setRGB(cur.tint[0] * dim, cur.tint[1] * dim, cur.tint[2] * dim);
    fog.color.setRGB(...cur.sky).multiplyScalar(dim);
    fog.density = cur.fogDensity;
    scene.background.copy(fog.color);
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
    splat.dispose?.();
    floor.geometry.dispose(); shadowMat.dispose();
    keyLight.shadow.dispose(); envMap.dispose();
    scene.fog = prev.fog; scene.background = prev.bg; scene.environment = prev.env; scene.environmentIntensity = prev.envI;
  }
  setPhase(0);
  apply();

  // the champion waits at the far end of the platform, under the tall outer wall; the challenger walks in from our end
  const bossSpawn = { x: 0, z: -5.5, yaw: Math.PI };      // kneels facing the great wall, her back to the challenger
  const playerSpawn = { x: 0.6, z: 8.5, yaw: Math.PI };

  return {
    bounds: { ...BOUNDS },
    colliders: COLLIDERS,
    floorY: 0,
    waterY: null,
    playerSpawn,
    bossSpawn,
    roseWindow: { center: new THREE.Vector3(0, 14, -60), radius: 6 },   // the tall outer-wall section the cinematics frame
    keyLight,
    waxKnightSlots: [],
    introDistance: 9.5,
    areaName: '罗马斗兽场',
    areaSub: 'COLOSSEUM · ROMA',
    cast: { heroine: 'east_heroine', boss: 'east_boss', pSword: 'east_player_sword', bSword: 'east_boss_sword', pGrip: 0.1, bGrip: 0.11 },
    lore: { boss: '斗兽场之主', flask: '甘露瓶', death: '败于沙场', victory: '万众欢呼', victorySub: 'C O L O S S E U M' },
    update,
    setPhase,
    ripple() {},
    dispose,
    cameraBlockers: { circles: [], bounds: { minX: BOUNDS.minX - 3, maxX: BOUNDS.maxX + 3, minZ: BOUNDS.minZ - 3, maxZ: BOUNDS.maxZ + 3 } },
    // the opening MV re-blocked for the Colosseum (src/mv.js shot indices; shot 3 keeps its boss-relative framing)
    mv: {
      door: false,
      title: '斗兽场的守场人，跪了两千年。',
      lines: {
        0: '两千年前，五万人在这里呐喊。',
        1: '罗马，斗兽场。',
        2: '地底的兽笼，早已空了。',
        3: '只剩一位守场人，以七剑钉住自己。',
        4: '她跪在场心，等了两千年。',
        5: '再没有人走进来。',
        6: '直到今日。',
      },
      shots: {
        0: { ap: 0.0015, from: { pos: [-5, 1.3, 6], look: [-1, 1.6, -14] }, to: { pos: [-6, 1.5, 3], look: [-1.5, 1.8, -16] } },
        1: { from: { pos: [10, 1.4, 8], look: [0, 3, -20] }, to: { pos: [9, 14, 12], look: [0, 10, -50] } },
        2: { ap: 0.0012, from: { pos: [-9.5, 2.4, 6], look: [-24, 2.5, -8] }, to: { pos: [-9.5, 2.4, -3], look: [-24, 2.5, -17] } },
        4: { from: { pos: [0.2, 1.7, 10], look: [0, 5, -30] }, to: { pos: [0.1, 2.2, 4], look: [0, 5, -30] } },
        6: { from: { pos: [1.3, 1.3, 0.5], look: [0, 1.75, 9] }, to: { pos: [0.9, 1.2, -0.5], look: [0, 1.7, 7.5] } },
      },
      knightWalk: { z0: 9.8, x: 0.3 },
    },
    group,
    splat,
    spark,
    get detail() { return spark.lodSplatScale; },
    splatVisible(on) { splat.visible = on; spark.visible = on; },
    get phase() { return phase; },
    get windowDim() { return windowDim; },
    set windowDim(v) { windowDim = +v || 0; },
  };
}
