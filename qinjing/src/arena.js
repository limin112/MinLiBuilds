// 慈航古寺 — boss arena: a real temple courtyard captured as a 3D Gaussian splat (幻境工坊 work Ed2eJR),
// a stone Guanyin on a lotus ringed by potted pines, a stone wall with twin stairs, halls on every side.
// Contract: see ARCHITECTURE.md (`src/arena.js`). The old cathedral lives on in ./arena_cathedral.js (?arena=cathedral).
//
// The splat (assets/splat/scene.spz, ~4M splats, normalized units, +Z up) is levelled and scaled into game space:
// metres, +Y up, the long axis of the courtyard along Z, the statue's lotus at the origin, the statue facing -X.
// The courtyard floor is fitted as the plane z = A x + B y + C (residual ±0.1 m); S was chosen so the statue with
// its lotus stands ~4.5 m and the courtyard ~48 x 17 m.
import * as THREE from 'three';
import { SparkRenderer, SplatMesh, SplatEdit, SplatEditSdf, SplatEditSdfType, SplatEditRgbaBlendMode } from '@sparkjsdev/spark';
import { createSnow } from './arena/snow.js';

const SPLAT_URL = 'assets/splat/scene.spz';
const S = 20;
const PLANE = { A: -0.00511, B: 0.01051, C: -0.06806 };
const ORIGIN_XY = [0.1185, -0.1577];          // statue centre in splat coordinates

const BOUNDS = { minX: -6.4, maxX: 10.4, minZ: -23.0, maxZ: 24.6 };
const STATUE = { x: 0, z: 0, ring: 4.3, head: new THREE.Vector3(-0.15, 4.0, 0) };
// potted pines and stone tubs on the paving (measured from the splat: obstacles 0.25–2.2 m above the floor)
const COLLIDERS = [
  { x: 0, z: 0, r: STATUE.ring },                                            // the lotus, the statue and its ring of pots
  { x: 7.7, z: 11.1, r: 2.0 }, { x: 8.3, z: 18.6, r: 1.3 }, { x: 7.5, z: 16.4, r: 0.8 },   // north row (east)
  { x: 7.0, z: -11.4, r: 1.6 }, { x: 7.0, z: -17.5, r: 1.7 }, { x: 6.8, z: -24.2, r: 1.6 }, // north row (west)
  { x: -1.2, z: -24.4, r: 0.9 }, { x: -4.3, z: -24.3, r: 0.6 },                             // west column
  { x: 1.35, z: 25.7, r: 0.9 }, { x: -3.5, z: 26.0, r: 0.7 },                               // east column
];

// modern buildings beyond the halls (game space, centre and size in metres), darkened to silhouettes
const MODERN = [
  { c: [16, 10, -46], size: [22, 14, 18], k: 0.1 },
  { c: [14, 11, 38], size: [16, 10, 9], k: 0.3 },
];

// Per-phase look. `tint` multiplies the splat's baked overcast daylight (linear), `sky` is the background/fog.
const PHASES = [
  { tint: [0.46, 0.52, 0.66], sky: [0.11, 0.14, 0.2], fogDensity: 0.012, key: 1.5, keyColor: [0.72, 0.8, 1.0], hemi: 0.75, hemiSky: [0.55, 0.65, 0.9], hemiGround: [0.12, 0.12, 0.13], env: 0.5, shadow: 0.3 },
  { tint: [0.5, 0.56, 0.68], sky: [0.12, 0.15, 0.21], fogDensity: 0.011, key: 1.8, keyColor: [0.8, 0.86, 1.0], hemi: 0.8, hemiSky: [0.6, 0.7, 0.92], hemiGround: [0.13, 0.12, 0.12], env: 0.55, shadow: 0.34 },
  { tint: [0.74, 0.58, 0.44], sky: [0.2, 0.13, 0.08], fogDensity: 0.013, key: 2.4, keyColor: [1.0, 0.78, 0.5], hemi: 0.7, hemiSky: [0.85, 0.65, 0.45], hemiGround: [0.15, 0.1, 0.07], env: 0.6, shadow: 0.4 },
  { tint: [1.0, 0.9, 0.8], sky: [0.62, 0.52, 0.46], fogDensity: 0.006, key: 3.2, keyColor: [1.0, 0.86, 0.68], hemi: 1.1, hemiSky: [0.95, 0.85, 0.75], hemiGround: [0.2, 0.17, 0.14], env: 0.9, shadow: 0.36 },
];
const TRANSITION_TAU = 0.8;

/** Splat -> game rigid transform (levelling rotation, then scale), as an Object3D pose. */
function splatPose(obj) {
  const n = new THREE.Vector3(-PLANE.A, -PLANE.B, 1).normalize();                  // splat up
  const ez = new THREE.Vector3(1, 0, 0).addScaledVector(n, -n.x).normalize();      // splat +x -> game +Z
  const ex = new THREE.Vector3().crossVectors(n, ez);                              // game +X (= splat +y)
  const R = new THREE.Matrix4().set(
    ex.x, ex.y, ex.z, 0,
    n.x, n.y, n.z, 0,
    ez.x, ez.y, ez.z, 0,
    0, 0, 0, 1);
  const [ox, oy] = ORIGIN_XY;
  const org = new THREE.Vector3(ox, oy, PLANE.A * ox + PLANE.B * oy + PLANE.C).applyMatrix4(R).multiplyScalar(-S);
  obj.quaternion.setFromRotationMatrix(R);
  obj.scale.setScalar(S);
  obj.position.copy(org);
  obj.updateMatrixWorld(true);
}

/** Soft overcast environment for the fighters' metal: a pale sky dome, dark eaves and stone around the horizon. */
function overcastEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `varying vec3 vP; void main(){
      float h = vP.y;
      vec3 sky = mix(vec3(0.34, 0.37, 0.42), vec3(0.62, 0.66, 0.72), smoothstep(0.1, 0.8, h));
      vec3 ground = vec3(0.07, 0.065, 0.06);
      vec3 eaves = vec3(0.03, 0.028, 0.026);                       // the dark roofs and trees ringing the yard
      vec3 c = mix(ground, eaves, smoothstep(-0.2, 0.0, h));
      c = mix(c, sky, smoothstep(0.08, 0.3, h));
      gl_FragColor = vec4(c, 1.0); }`,
  })));
  const tex = pmrem.fromScene(env, 0.03).texture;
  pmrem.dispose();
  return tex;
}

export async function createArena({ scene, renderer, textures, quality = 'high', onProgress } = {}) {
  void textures;
  const group = new THREE.Group();
  group.name = 'arena-temple';
  scene.add(group);

  // ---- the splat (Spark sorts and draws it inside the normal three.js pass, so the composer's post stack applies)
  // LoD budget: 1.5M splats down to 1 px looks the same as the full 4M (which only holds ~25 fps) and keeps
  // ~55-60 fps on an M-series laptop; the user wants the splat at full detail, so no coarser 2 px setting. ?splats= / ?lodpx= to tune
  const QS = new URLSearchParams(location.search);
  const budget = { high: 1.5e6, medium: 1e6, low: 6e5 }[quality] || 1.5e6;
  const spark = new SparkRenderer({
    renderer,
    lodSplatCount: +QS.get('splats') || budget,
    lodRenderScale: +QS.get('lodpx') || 1,
  });
  group.add(spark);
  // the packed share build (tools/share/build_share.mjs) hands the bytes over directly
  const packed = window.__packedBytes?.(SPLAT_URL);
  const splat = new SplatMesh({
    ...(packed ? { fileBytes: packed, fileName: 'scene.spz' } : { url: SPLAT_URL }),
    lod: QS.get('lod') !== '0',
    onProgress: e => { if (e.lengthComputable) onProgress?.(e.loaded / e.total); },
  });
  splatPose(splat);
  group.add(splat);
  await splat.initialized;

  // two modern three-storey buildings (yellow render, windows, air conditioners) loom over the west and east ends:
  // sink them into the night as dark silhouettes so the yard reads as an old temple
  const hush = new SplatEdit({ rgbaBlendMode: SplatEditRgbaBlendMode.MULTIPLY, softEdge: 4 });
  for (const b of MODERN) {
    const box = new SplatEditSdf({ type: SplatEditSdfType.BOX, color: new THREE.Color(b.k, b.k * 1.1, b.k * 1.5), opacity: 1 });
    box.position.set(...b.c);
    box.scale.set(...b.size);
    hush.addSdf(box);
  }
  group.add(hush);

  // ---- snow, as in the original work's weather preset
  const snow = createSnow({ count: quality === 'low' ? 6000 : 12000 });
  snow.points.onBeforeRender = (r, _s, cam) => snow.update(time, cam, r);
  group.add(snow.points);

  // ---- an invisible floor that takes the fighters' shadows
  const shadowMat = new THREE.ShadowMaterial({ color: 0x0b0d14, opacity: 0.32, depthWrite: false });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(BOUNDS.maxX - BOUNDS.minX + 12, BOUNDS.maxZ - BOUNDS.minZ + 12), shadowMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set((BOUNDS.minX + BOUNDS.maxX) / 2, 0.005, (BOUNDS.minZ + BOUNDS.maxZ) / 2);
  floor.receiveShadow = true;
  floor.renderOrder = 1;
  group.add(floor);

  // ---- lights: a high soft key from the south-west sky, a sky/ground fill
  const hemi = new THREE.HemisphereLight(0xffffff, 0x222222, 0.8);
  const keyLight = new THREE.DirectionalLight(0xffffff, 2);
  keyLight.position.set(-14, 26, 10);
  keyLight.target.position.set(0, 0, 4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  Object.assign(keyLight.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 90 });
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.02;
  keyLight.shadow.radius = 3;
  group.add(hemi, keyLight, keyLight.target);

  // ---- sky, fog, environment (restored on dispose)
  const prev = { bg: scene.background, fog: scene.fog, env: scene.environment, envI: scene.environmentIntensity };
  const fog = new THREE.FogExp2(0x1c2230, 0.012);
  scene.fog = fog;
  scene.background = new THREE.Color();
  const envMap = overcastEnv(renderer);
  scene.environment = envMap;

  // ---- phases
  let phase = 0, windowDim = 0, time = 0;
  const cur = JSON.parse(JSON.stringify(PHASES[0]));
  let target = PHASES[0];
  function setPhase(p) {
    phase = THREE.MathUtils.clamp(p | 0, 0, 3);
    target = PHASES[phase];
  }
  function apply() {
    const dim = 1 - 0.45 * windowDim;            // the MV's "God never answered": the yard goes dark around her
    splat.recolor.setRGB(cur.tint[0] * dim, cur.tint[1] * dim, cur.tint[2] * dim);
    snow.uniforms.uColor.value.setRGB(0.86 * dim, 0.9 * dim, 1.0 * dim);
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
  // adaptive detail (opt-in with ?adapt=1): the LoD budget follows the measured frame time between 35% and 100%.
  // Off by default: every change re-selects and re-sorts the splats, which reads as the scene going soft and stuttering
  let lastNow = 0, frameMs = 16.7, adaptT = 0;
  const adaptive = QS.get('adapt') === '1' && !QS.get('splats');
  function adapt() {
    const now = performance.now();
    if (lastNow) frameMs += (Math.min(now - lastNow, 100) - frameMs) * 0.1;
    lastNow = now;
    if (!adaptive || now < adaptT) return;
    adaptT = now + 250;
    if (frameMs > 19.5) spark.lodSplatScale = Math.max(0.35, spark.lodSplatScale * 0.85);
    else if (frameMs < 17.4) spark.lodSplatScale = Math.min(1, spark.lodSplatScale * 1.05);
  }

  function update(dt = 1 / 60, elapsed) {
    adapt();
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
    snow.dispose();
    floor.geometry.dispose(); shadowMat.dispose();
    keyLight.shadow.dispose();
    envMap.dispose();
    scene.fog = prev.fog; scene.background = prev.bg; scene.environment = prev.env; scene.environmentIntensity = prev.envI;
  }

  setPhase(0);
  apply();

  // the saint kneels east of the statue, facing it (-Z); the knight enters from the east end of the yard
  const bossSpawn = { x: 0, z: 8.6, yaw: Math.PI };
  const playerSpawn = { x: -0.8, z: 21.2, yaw: Math.PI };
  const waxKnightSlots = [];               // no wax knights in the temple: she kneels alone

  return {
    bounds: { ...BOUNDS },
    colliders: COLLIDERS.map(c => ({ ...c })),
    floorY: 0,
    waterY: null,                          // dry stone: no water, no wet legs
    playerSpawn,
    bossSpawn,
    // the cinematics frame her against this point ("the window"): the statue's face
    roseWindow: { center: STATUE.head.clone(), radius: 1.2 },
    keyLight,
    waxKnightSlots,
    introDistance: 9.5,
    areaName: '慈航古寺',
    areaSub: '护法天女于菩萨座前长跪千年',
    // the eastern cast (concept/east_*.png -> Tripo, see tools/build_assets.sh); ?cast=west for the original pair
    cast: { heroine: 'east_heroine', boss: 'east_boss', pSword: 'east_player_sword', bSword: 'east_boss_sword', pGrip: 0.1, bGrip: 0.11 },
    // names and cards for the eastern cast
    lore: { boss: '七苦天女', flask: '甘露瓶', death: '苦海无边', victory: '七苦已断', victorySub: '七 苦 天 女 · 解 脱' },
    update,
    setPhase,
    ripple() {},
    dispose,
    cameraBlockers: {
      circles: [{ x: 0, z: 0, r: 2.2 }],
      bounds: { minX: BOUNDS.minX - 0.6, maxX: BOUNDS.maxX + 0.6, minZ: BOUNDS.minZ - 1.5, maxZ: BOUNDS.maxZ + 1.0 },
    },
    // camera work for the opening MV in this yard (see src/mv.js)
    mv: {
      // the story in this yard: a guardian maiden (tiannv) of the Bodhisattva who hears the world's cries vowed to
      // bear seven of the world's sufferings herself; a thousand years of that pain turned her mercy into obsession
      lines: {
        0: '长夜无尽。',
        1: '这座古寺里，曾有一位护法天女，守在菩萨座前。',
        2: '菩萨闻声救苦。她发愿，替世人承受七苦。',
        3: '她以七剑刺穿自己，一剑，一苦。',
        4: '她在菩萨座前，跪了一千年。',
        5: '千年的苦，把慈悲熬成了执念。',
        6: '今夜，有人走进了这座古寺。',
      },
      title: '她替世人承受七苦，跪了一千年。',
      shots: {
        // 1 low over the paving toward the lotus and the potted pines
        0: { from: { pos: [-5.6, 0.42, -6.5], look: [-1.5, 0.6, -2.0] }, to: { pos: [-6.4, 0.5, -7.6], look: [-2.0, 0.7, -2.6] } },
        // 2 crane up from the north side of the yard: the statue, the stairs, the roofs
        1: { from: { pos: [5.6, 1.4, 5.2], look: [0, 3.0, -1.0] }, to: { pos: [5.2, 6.2, 8.0], look: [-2.5, 3.6, -7.0] } },
        // 3 the Guanyin from the front, the wall and the twin stairs behind her: a slow push in
        2: { ap: 0.0003, from: { pos: [-11.5, 1.7, -1.6], look: [0, 2.7, 0] }, to: { pos: [-9.6, 1.9, 0.4], look: [0, 2.9, 0] } },
        // 5 wide from behind: the saint at prayer before the statue, a slow push in
        4: { from: { pos: [0.2, 1.7, 22.4], look: [0, 4.2, -4.0] }, to: { pos: [0.1, 2.2, 17.8], look: [0, 4.0, -4.0] } },
        // 6 the Guanyin's face, from below: God never answered
        5: { from: { pos: [-6.2, 1.2, 1.2], look: [-0.3, 3.9, 0] }, to: { pos: [-5.8, 1.5, 0.8], look: [-0.3, 4.0, 0] } },
        // 7 a masked knight walks in from the east end of the yard, toward us
        6: { from: { pos: [1.3, 1.3, 19.6], look: [0, 1.75, 27.5] }, to: { pos: [0.9, 1.2, 18.2], look: [0, 1.7, 26] } },
      },
      knightWalk: { z0: 27.0, x: 0.3 },
      door: false,
    },
    // extras
    group,
    splat,
    get detail() { return spark.lodSplatScale; },
    splatVisible(on) { splat.visible = on; spark.visible = on; snow.points.visible = on; },
    snow,
    get phase() { return phase; },
    get windowDim() { return windowDim; },
    set windowDim(v) { windowDim = +v || 0; },
  };
}
