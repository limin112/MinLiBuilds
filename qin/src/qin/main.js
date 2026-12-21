// 刺秦 · 祖龙 — Jing Ke comes back for the First Emperor, two thousand years late. The Temple of Heaven (a real 3D
// Gaussian splat scan, src/arena_tiantan.js, cropped to an island) floats over a sea of cloud at sunset; the emperor
// watches from the altar while his terracotta army and tomb keepers come for you, then leaps down himself, and at
// two thirds of his life calls the Ancestral Dragon out of the clouds.
// Characters, weapons, rigs, animations, dragon, colossi, sky palaces, braziers, banners: Meshy (assets/models/qin/).
//   qin.html               3 s cold open, then play          ?skip  no cold open      ?wave=2 | boss | dragon  start later
//   ?quality=low|high|ultra   ?touch (force phone controls)   ?pr=1.25 (fixed pixel ratio)
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FXAAPass } from 'three/addons/postprocessing/FXAAPass.js';
import { loadBlade } from '../assets.js';
import { Input } from '../input.js';
import { CameraRig } from '../camera.js';
import { FX } from '../fx.js';
import { UI } from '../ui.js';
import { AudioSystem } from '../audio.js';
import { loadType, Fighter } from './fighter.js';
import { Hero, Soldier, QinBoss, Director, separateAll, analyze, HERO_MOVES, QIN_MOVES, KINDS, SKILL_CD, STEALTH_DUR } from './units.js';
import { ColdOpen } from './opening.js';
import { createAtmos, NIGHT_PHASES, TERRACE_Y, SUN_DIR } from './atmos.js';
import { Dragon } from './dragon.js';
import { Skills } from './skills.js';
import { TouchControls, isTouchDevice } from './touch.js';
import { QinSound } from './sound.js';
import { buildHall, HALL_FLOOR } from './hall.js';
import { createSnowGround } from './snowground.js';
import { buildAltar, buildRoofs } from './altar.js';
import { createTour } from './tour.js';
import { LOOK } from './atmos.js';
import { clampToArena } from '../combat.js';

const Q = new URLSearchParams(location.search);
const $ = s => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const TOUCH = isTouchDevice();
if (TOUCH) document.documentElement.classList.add('touch');      // (the splash shows the touch controls line)
const QUALITY = Q.get('quality') || (TOUCH ? 'low' : 'high');

// ------------------------------------------------------------------ renderer + post
const canvas = $('#game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
const PR_MAX = +Q.get('pr') || Math.min(TOUCH ? 1.0 : 1.25, devicePixelRatio);
let pixelRatio = PR_MAX;
renderer.setPixelRatio(pixelRatio);
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
// Neutral tone mapping keeps the saturation ACES squeezes out of the highlights (vivid, like painted game art)
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 0.92;
renderer.shadowMap.enabled = QUALITY !== 'low';
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.05, 2000);
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.26, 0.42, 1.0);
composer.addPass(bloom);
// god rays: bright sky round the sun smeared toward it (the hall's silhouette cuts them into shafts)
const raysPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uSun: { value: new THREE.Vector2(0.5, 0.5) }, uK: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uK; varying vec2 vUv;
    void main(){
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      if (uK > 0.001) {
        vec2 d = (uSun - vUv) / 28.0; vec2 uv = vUv; float w = 1.0; vec3 acc = vec3(0.0);
        for (int i = 0; i < 28; i++) { uv += d; vec3 s = texture2D(tDiffuse, uv).rgb; float l = dot(s, vec3(0.3, 0.5, 0.2));
          acc += s * smoothstep(1.8, 4.5, l) * w; w *= 0.95; }
        float near = exp(-length((vUv - uSun) * vec2(1.7, 1.0)) * 2.2);
        col += acc / 28.0 * uK * near * vec3(1.0, 0.78, 0.5);
      }
      gl_FragColor = vec4(col, 1.0);
    }`,
});
if (QUALITY !== 'low') composer.addPass(raysPass);
const finalPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uHurt: { value: 0 }, uFlash: { value: 0 }, uAberr: { value: 0 }, uVignette: { value: 0.5 }, uSat: { value: 1.12 }, uRadial: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float uTime, uHurt, uFlash, uAberr, uVignette, uSat, uRadial; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5; float r = length(c);
      vec2 off = c * (0.006 * uAberr + 0.0005);
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      // radial zoom blur on the big hits
      if (uRadial > 0.001) { vec3 acc = col; for (int i = 1; i < 8; i++) acc += texture2D(tDiffuse, vUv - c * float(i) * 0.012 * uRadial).rgb; col = mix(col, acc / 8.0, smoothstep(0.1, 0.5, r)); }
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSat);
      // teal shadows, warm highlights, and a filmic S-curve for depth (deep blacks, bright edges)
      col *= mix(vec3(0.88, 0.98, 1.1), vec3(1.08, 1.0, 0.88), smoothstep(0.05, 0.9, l));
      vec3 cc = col / (col + 0.6); cc = cc * cc * (3.0 - 2.0 * cc); col = mix(col, cc * (1.0 + 0.6) * 0.96, 0.5);
      col *= 1.0 - uVignette * smoothstep(0.35, 0.85, r);
      col = mix(col, col * vec3(1.0, 0.3, 0.25) + vec3(0.22, 0.0, 0.0) * smoothstep(0.35, 0.8, r), uHurt * smoothstep(0.25, 0.75, r));
      col = mix(col, vec3(3.0, 2.8, 2.5), uFlash);
      col += (hash(vUv * 1000.0 + uTime) - 0.5) * 0.005;
      gl_FragColor = vec4(col, 1.0);
    }`,
});
composer.addPass(finalPass);
composer.addPass(new OutputPass());
composer.addPass(new FXAAPass());
// contrast-adaptive sharpening (after FXAA, in display space): crisp edges on the scan and the meshes
const sharpPass = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, uTexel: { value: new THREE.Vector2(1 / innerWidth, 1 / innerHeight) }, uSharp: { value: 0.75 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform vec2 uTexel; uniform float uSharp; varying vec2 vUv;
    void main(){
      vec3 e = texture2D(tDiffuse, vUv).rgb;
      vec3 b = texture2D(tDiffuse, vUv + vec2(0.0, uTexel.y)).rgb, h = texture2D(tDiffuse, vUv - vec2(0.0, uTexel.y)).rgb;
      vec3 d = texture2D(tDiffuse, vUv - vec2(uTexel.x, 0.0)).rgb, f = texture2D(tDiffuse, vUv + vec2(uTexel.x, 0.0)).rgb;
      vec3 mn = min(min(min(d, e), min(f, b)), h), mx = max(max(max(d, e), max(f, b)), h);
      vec3 amp = sqrt(clamp(min(mn, 2.0 - mx) / max(mx, vec3(1e-4)), 0.0, 1.0));
      vec3 w = -amp / mix(8.0, 4.6, uSharp);
      gl_FragColor = vec4(clamp((b * w + d * w + f * w + h * w + e) / (1.0 + 4.0 * w), 0.0, 1.0), 1.0);
    }`,
});
composer.addPass(sharpPass);
const _dbs = new THREE.Vector2();
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight);
});
// resolution follows the frame time, aiming at the display's own refresh rate (60 / 120 / 144 Hz, measured on the splash)
// or the frame cap, whichever is lower
const perf = { t: 0, n: 0, sum: 0, good: 0, hzSamples: [] , hz: 60 };
function adaptResolution(rawDt) {
  if (G.state === 'splash') { if (rawDt > 0 && rawDt < 0.1) perf.hzSamples.push(rawDt); if (perf.hzSamples.length === 90) { const m = perf.hzSamples.sort((a, b) => a - b)[45]; perf.hz = Math.min(144, Math.max(60, Math.round(1 / m / 10) * 10)); } return; }
  if (Q.get('pr') || rawDt > 0.25) return;
  perf.t += rawDt; perf.n++; perf.sum += rawDt;
  if (perf.t < 1.0) return;
  const avg = perf.sum / perf.n, target = 1 / Math.min(+Q.get('hz') || perf.hz, FPS_CAP); perf.t = perf.n = perf.sum = 0;
  let pr = pixelRatio;
  if (avg > target * 1.12) { pr = Math.max(TOUCH ? 0.6 : 0.85, pr - (avg > target * 1.6 ? 0.2 : 0.1)); perf.good = 0; }
  else if (avg < target * 0.97 && ++perf.good >= 3) { pr = Math.min(PR_MAX, pr + 0.08); perf.good = 0; }
  if (Math.abs(pr - pixelRatio) > 0.01) {
    pixelRatio = pr;
    renderer.setPixelRatio(pr); composer.setPixelRatio(pr);
    renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight);
  }
}

// ------------------------------------------------------------------ load
const setLoad = s => { window.__loadStage = s.replace(/\s*\d+%$/, ''); window.__loadTick?.(); };
// (the scans load in Spark's worker, out of sight of the page's fetch count: their own progress adds them)
window.__splatBytes = {};
window.__loadExpect = QUALITY === 'low' ? window.__LOAD_BYTES?.low : window.__LOAD_BYTES?.high;
// the scan keeps only the Hall of Prayer (tools/splat/hall_cut.py: un-thinned, floaters cleaned); the altar, its stairs
// and balustrades (altar.js) and the yard (snowground.js) are meshes. ?scan brings the whole scan back to compare.
// The hall itself is a second capture now: a low orbit round it (tools/splat/hall_merge.py: walls, doors, brackets and eave
// undersides sharp), in its own frame, placed below. The old aerial scan keeps only what the orbit never saw (the roof
// tops and the top cone): the roof_* files, moved 0.7 m / 0.9 m onto the altar's axis (the old hall sat off it).
// ?oldhall brings back the old hall-only cut.
const OLD_HALL = Q.has('oldhall') || Q.has('scan');
const HALL_SPLATS = OLD_HALL
  ? { full: 'tiantan_hall_high.spz', ultra: 'tiantan_hall_high.spz', high: 'tiantan_hall_high.spz', medium: 'tiantan_hall_high.spz', low: 'tiantan_hall_low.spz' }
  : { full: 'tiantan_roof_high.spz', ultra: 'tiantan_roof_high.spz', high: 'tiantan_roof_high.spz', medium: 'tiantan_roof_high.spz', low: 'tiantan_roof_low.spz' };
setLoad('载入天坛…');
const arenaMod = await import('../arena_tiantan.js');
const arena = await arenaMod.createArena({ scene, renderer, textures: {}, quality: QUALITY, phases: NIGHT_PHASES, splatFiles: Q.has('scan') ? undefined : HALL_SPLATS, onProgress: (k, e) => { window.__splatBytes.roof = e.loaded; } });
setLoad('载入祈年殿…');
let hall2 = null;
// the scans have the plaque (true south) to game -X; the game's front, the 御路 stair, is +Z: turn the hall to face it
const HALL_TURN = 89.6;
if (!OLD_HALL) {
  // the old scan's roofs: onto the altar's axis, then turned with the hall (below)
  arena.splat.position.add(new THREE.Vector3(0.7, 0, 0.9)); arena.splat.updateMatrixWorld(true);
  const splatRoot = arena.splat.parent;
  const pivot = new THREE.Group(); pivot.position.set(0, 0, -60); splatRoot.add(pivot); pivot.updateMatrixWorld(true);
  pivot.attach(arena.splat); pivot.rotation.y = THREE.MathUtils.degToRad(HALL_TURN); pivot.updateMatrixWorld(true);
  const { SplatMesh } = await import('@sparkjsdev/spark');
  // orbit raw: z up, 1/38 scale. (x, y, z) -> (x, z, -y), then a yaw of 314.5 deg (onto the old scan) + HALL_TURN; its
  // centre (0.012, 0, -0.2 floor) -> (0, 6.6, -60)
  const S = 38, q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(314.5 + HALL_TURN))
    .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2));
  const orbit = file => {
    const url = 'assets/splat/' + file, packed = window.__packedBytes?.(url);
    const m = new SplatMesh({ ...(packed ? { fileBytes: packed, fileName: file } : { url }), lod: Q.get('lod') !== '0',
      onProgress: e => { window.__splatBytes[file] = e.loaded; } });
    m.quaternion.copy(q); m.scale.setScalar(S);
    m.position.set(0, 14.2, -60).sub(new THREE.Vector3(0.012, 0, 0).applyQuaternion(q).multiplyScalar(S));
    splatRoot.add(m); m.updateMatrixWorld(true);
    return m;
  };
  hall2 = orbit(QUALITY === 'low' ? 'tiantan_hall2_low.spz' : 'tiantan_hall2_high.spz');
  hall2.skin = orbit('tiantan_hall2skin.spz');
  await Promise.all([hall2.initialized, hall2.skin.initialized]);
  // every splat drawn, none swapped: over the level-of-detail budget Spark re-picks which to keep as the lens moves,
  // and on the slowly drifting title shot that read as flicker (the phones' 220k budget was under these files' 257k)
  // (all three files: high 521k, low 212k)
  if (!Q.get('splats')) arena.spark.lodSplatCount = 6e5;
  buildRoofs(scene);
  // it hides and tints with the arena's splat (the water's reflection pass hides it, the phases tint it)
  arena.hall2 = hall2;
}
Object.assign(arena.bounds, { minX: -15, maxX: 15, minZ: -10, maxZ: 12 });
setLoad('载入角色…');
const M = n => `assets/models/qin/${n}.glb`;
const SWORD_NAMES = { Combat_Stance: 'idle', Run_02: 'run', RunFast: 'sprint', Right_Hand_Sword_Slash: 'slash_r', Left_Slash: 'slash_l', Thrust_Slash: 'thrust',
  Triple_Combo_Attack: 'combo3', Charged_Slash: 'charged', Charged_Upward_Slash: 'upward', Basic_Jump: 'jump', Double_Blade_Spin: 'spin',
  Charged_Ground_Slam: 'slam', Sword_Parry: 'parry', Roll_Dodge: 'roll', Hit_Reaction: 'hit', Knock_Down: 'down', Angry_Ground_Stomp: 'stomp',
  Walking: 'walk', Idle: 'calm', Sword_Judgment: 'judgment', Double_Combo_Attack: 'combo2', Fast_Stair_Climb: 'climb', Reaping_Swing: 'reap',
  Weapon_Combo_2: 'wcombo', Stand_Dodge: 'dodge', Sword_Shout: 'shout', dying_backwards: 'dying', Quick_Step_and_Spin_Dodge: 'spindodge',
  BeHit_FlyUp: 'flyup', Jumping_Down: 'jumpdown', Jump_and_Slam_Back_Down: 'leapslam' };
const SOL_NAMES = { Combat_Stance: 'idle', Run_02: 'run', RunFast: 'sprint', Attack: 'slash', Left_Slash: 'slash2', Right_Hand_Sword_Slash: 'slash3',
  Hit_Reaction: 'hit', BeHit_FlyUp: 'flyup', Knock_Down: 'down', Kneel_on_One_Knee_and_Stand: 'rise' };
const KEEP_NAMES = { Axe_Stance: 'idle', Heavy_Hammer_Swing: 'swing', Charged_Axe_Chop: 'chop', Axe_Spin_Attack: 'spin', Reaping_Swing: 'reap',
  Mummy_Stagger: 'stalk', Zombie_Scream: 'scream', Hit_Reaction: 'hit', dying_backwards: 'dying', BeHit_FlyUp: 'flyup', Run_02: 'run',
  Knock_Down: 'down', Kneel_on_One_Knee_and_Stand: 'rise', Walking: 'walk' };
const [tHero, tQin, tSol, tKeep] = await Promise.all([
  loadType([M('jingke')], { height: 1.8, names: SWORD_NAMES }),
  loadType([M('emperor')], { height: 2.05, names: SWORD_NAMES }),
  loadType([M('soldier')], { height: 1.85, names: SOL_NAMES }),
  loadType([M('keeper')], { height: 2.0, names: KEEP_NAMES }),
]);
const tJG = (await loadType([M('jingang')], { height: 3.5, names: KEEP_NAMES }).catch(() => null)) || tKeep;
// the Four Heavenly Kings (Meshy, one model each); any not built yet stand in with the clay general
const KINGS = ['k1', 'k2', 'k3', 'k4'], KING_WEAPON = { k1: ['greatsword', 2.4, 0.2], k2: ['ge', 3.0, 0.38], k3: ['spear', 3.3, 0.42], k4: ['mace', 2.1, 0.3] };
const tKings = await Promise.all(KINGS.map(k => loadType([M(k)], { height: 3.5, names: KEEP_NAMES }).catch(() => tJG)));
for (const t of tKings) { if (!t.clips.run && t.clips.walk) t.clips.run = t.clips.walk;
  // the library's axe stance is a deep crouch (it reads as kneeling): the kings pace upright instead
  if (t !== tJG && t.clips.walk) { t.clips.crouch = t.clips.idle; t.clips.idle = t.clips.walk; } }
const blade = (n, length, gripFrac) => loadBlade(M(n), { length, gripFrac });

const input = new Input(canvas);
// keyboard: LMB / J light · RMB / K heavy · Space roll · Shift sprint · Q 易水寒 · E 图穷匕见 · R 风萧萧 · Tab lock
input.keymap = { ArrowLeft: 'camL', ArrowRight: 'camR', Space: 'roll', KeyL: 'roll', KeyJ: 'light', KeyK: 'heavy', KeyF: 'heavy', KeyQ: 'skill1', Digit1: 'skill1', KeyE: 'skill2', Digit2: 'skill2', 
  KeyR: 'ult', Digit3: 'ult', Tab: 'lock', Escape: 'pause', Enter: 'skip' };
input.rmbAction = 'heavy';
const touch = TOUCH ? new TouchControls(input) : null;
const camRig = new CameraRig(camera, { bounds: arena.bounds });
camRig.dist = 5.4; camRig.targetHeight = 1.45; camRig.pitch = 0.2; camRig.blockers = arena.cameraBlockers;
camRig.lockDistAdd = 1.5; camRig.lockFovAdd = 0; camRig.lockLift = 0.45; camRig.lockPitch = 0.12;
if (TOUCH) camRig.dist = 6.2;
const fx = new FX(scene, { arena });
setLoad('载入云海与祖龙…');
const atmos = await createAtmos({ scene, arena, renderer, camera, quality: QUALITY });
// the yard is a snowfield mesh and the altar is built (both replace the blurred scan); ?scan shows the scan's
const ground = Q.has('scan') ? null : createSnowGround({ scene, arena });
const altar = Q.has('scan') ? null : buildAltar(scene);
// the dragon's shadow: the sun is far too low to put it anywhere near the yard, so a light from straight overhead that
// gives no light at all casts it — only the shadow-catching floor shows it (as in a storm, the shape passing over you)
const dragonShade = new THREE.DirectionalLight(0xffffff, 0);
dragonShade.position.set(4, 140, -2); dragonShade.target.position.set(0, 0, -4); dragonShade.castShadow = true;
dragonShade.shadow.mapSize.set(1024, 1024);
Object.assign(dragonShade.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38, near: 60, far: 160 });
dragonShade.shadow.bias = -0.001; dragonShade.shadow.radius = 6;
scene.add(dragonShade, dragonShade.target);
const hall = buildHall(scene);                  // 祈年殿 inside (the scan only has the outside)
const dragon = new Dragon(scene);
if (Q.has('clawdeg')) dragon.clawDeg = +Q.get('clawdeg');      // tuning the forelegs
if (Q.has('clawgrow')) dragon.clawGrow = +Q.get('clawgrow');
for (const k of ['clawDeg2', 'clawGrow2', 'clawSide', 'legDeg', 'legGrow', 'legOut']) if (Q.has(k.toLowerCase())) dragon[k] = +Q.get(k.toLowerCase());
await dragon.load(M('dragon'));
dragon.orbit({ c: new THREE.Vector3(0, 36, -58), r: 64, y: 38, speed: 16, dir: -1 });
const skills = new Skills(scene, fx);
const ui = new UI();
const audio = new AudioSystem({ musicFiles: false });     // the qin music is its own (sound.js); no probing for override files
// generated samples (assets/qin_audio) take over every sound the game asks for; the old synth only fills gaps
const sound = new QinSound();
{ const synthPlay = audio.play.bind(audio); audio.play = (n, o = {}) => { if (!sound.play(n, o)) synthPlay(n, o); }; audio.setMusic = (st, o) => sound.setMusic(st, o); }
const say = (text, vo, dur = 3.2) => { ui.subtitle(text, dur); if (vo) sound.voice(vo); };
const camFill = new THREE.PointLight(0xffe2c8, 2.6, 11, 1.4); scene.add(camFill);

const player = new Hero(tHero, await blade('yansword', 1.0, 0.2), { scene, fx, audio, cam: camRig, input, arena, height: 1.8 });
// 影遁: the shadow Jing Ke leaves behind — a still, smoky copy the enemies keep fighting
const decoy = new Fighter(tHero, { scene, height: 1.8, shadow: false, weapon: await blade('yansword', 1.0, 0.2) });
decoy.root.visible = false;
for (const m of decoy.meshes) { m.material.transparent = true; m.material.opacity = 0.62; m.material.depthWrite = false; m.material.emissive.setRGB(0.12, 0.2, 0.45); m.material.color.multiplyScalar(0.55); }
decoy.weapon?.traverse(o => { if (o.isMesh) { o.material.transparent = true; o.material.opacity = 0.62; } });
// 图穷匕见's afterimages: five gold ghosts of Jing Ke left along the blink, frozen mid-thrust, fading in half a second
const ghosts = [];
for (let i = 0; i < 5; i++) {
  const g = new Fighter(tHero, { scene, height: 1.8, shadow: false, weapon: await blade('yansword', 1.0, 0.2) });
  g.root.visible = false;
  for (const m of g.meshes) { m.material.transparent = true; m.material.depthWrite = false; m.material.color.multiplyScalar(0.45); m.material.emissive.setRGB(1.1, 0.7, 0.2); }
  g.weapon?.traverse(o => { if (o.isMesh) { o.material.transparent = true; o.material.depthWrite = false; } });
  ghosts.push({ f: g, t: -1, delay: 0 });
}
function afterimages(from, to, yaw) {
  ghosts.forEach((G2, i) => {
    const g = G2.f; g.pos.lerpVectors(from, to, (i + 0.6) / ghosts.length); g.pos.y = from.y; g.yaw = yaw;
    g.mixer.stopAllAction(); g.timeScale = 1;
    g.play('thrust', { from: g.clipDur('thrust') * (0.2 + i * 0.06), fade: 0.0001, root: false }); g.update(0.001); g.timeScale = 0;
    G2.t = 0; G2.delay = i * 0.035; g.root.visible = false;
  });
}
const decoyFoe = { pos: decoy.pos, alive: false, dead: false, iframes: 0, takeHit() { popDecoy(true); return true; } };
function fighterOpacity(f, a) {
  for (const m of f.meshes) { m.material.transparent = a < 0.999; m.material.opacity = a; m.material.depthWrite = a > 0.5; }
  f.weapon?.traverse(o => { if (o.isMesh) { o.material.transparent = a < 0.999; o.material.opacity = a; } });
}
function shadowPuff(p, n = 70, col = new THREE.Color(0.35, 0.55, 1.2)) {
  for (let i = 0; i < n; i++) fx.add.emit(p.clone().add(new THREE.Vector3(rand(-0.5, 0.5), rand(0.1, 1.8), rand(-0.5, 0.5))), new THREE.Vector3(rand(-1.5, 1.5), rand(0.2, 1.6), rand(-1.5, 1.5)),
    col, { size: rand(0.25, 0.6), life: rand(0.5, 1.0), drag: 2, grav: 0.6, alpha: 0.55, grow: 1.6 });
}
function popDecoy(struck) {
  if (!decoyFoe.alive) return;
  decoyFoe.alive = false; decoy.root.visible = false;
  shadowPuff(decoy.pos.clone(), struck ? 110 : 60, new THREE.Color(0.3, 0.4, 0.9));
  if (struck) { audio.play('swing_light', { volume: 0.6, pitch: 0.6 }); dmgNumber(decoy.pos.clone().setY(1.6), '空', 'i'); }
}
const foeTarget = () => (player.stealth ? (decoyFoe.alive ? decoyFoe : { pos: decoy.pos, takeHit: () => false }) : player);
const aimAt = () => (player.stealth && decoyFoe.alive ? decoy.pos : player.pos).clone();
const boss = new QinBoss(tQin, await blade('taie', 1.15, 0.19), { scene, fx, audio, arena, cam: camRig, height: 2.05 });
const director = new Director();
const soldiers = director.list;
const tints = [new THREE.Color(1, 1, 1), new THREE.Color(0.92, 0.88, 0.84), new THREE.Color(1.05, 0.98, 0.9), new THREE.Color(0.86, 0.86, 0.88)];
async function makeUnit(kind, i) {
  const s = kind === 'keeper'
    ? new Soldier(tKeep, await blade('ge', 2.5, 0.38), { scene, fx, audio, arena, kind })
    : kind === 'jingang' ? new Soldier(tJG, await blade('greatsword', 2.4, 0.2), { scene, fx, audio, arena, kind })
    : KINGS.includes(kind) ? new Soldier(tKings[KINGS.indexOf(kind)], await blade(...KING_WEAPON[kind]).catch(() => blade('greatsword', 2.4, 0.2)), { scene, fx, audio, arena, kind })
    : new Soldier(tSol, await blade('bronze', 0.86, 0.2), { scene, fx, audio, arena, tint: tints[i % tints.length] });
  soldiers.push(s); return s;
}
// wave 1: the honour guard kneeling either side of where Jing Ke lands (12)
const GUARD = [];
for (const x of [-4.8, -2.3, 2.3, 4.8]) for (const z of [6.5, 0.2, -3.4]) GUARD.push({ x, z, yaw: x < 0 ? Math.PI / 2 : -Math.PI / 2 });
// wave 2: clay climbing out of the snow round the yard, and the tomb keepers out of ghost fire by the stair
const WAVE2 = [];
for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.4; WAVE2.push({ x: Math.sin(a) * 11.5, z: 1 + Math.cos(a) * 8.5 }); }
const KEEPERS = [{ x: -2.6, z: -9.2 }, { x: 2.6, z: -9.2 }, { x: -11.5, z: 3 }, { x: 11.5, z: 3 }];
for (let i = 0; i < GUARD.length + WAVE2.length; i++) await makeUnit('soldier', i);
const K0 = soldiers.length;
for (let i = 0; i < KEEPERS.length; i++) await makeUnit('keeper', i);
const JG0 = soldiers.length;
const JG_SPOTS = [{ x: -6, z: -5 }, { x: 6, z: -5 }, { x: -7.5, z: 6 }, { x: 7.5, z: 6 }];
for (let i = 0; i < 4; i++) await makeUnit(KINGS[i], i);
for (const k of Object.values(HERO_MOVES).map(m => m.clip)) analyze(player.f, k);
for (const k of KINDS.soldier.attacks) analyze(soldiers[0].f, k);
for (const k of KINDS.keeper.attacks) analyze(soldiers[K0].f, k);
for (let i = 0; i < 4; i++) for (const k of KINDS[KINGS[i]].attacks) analyze(soldiers[JG0 + i].f, k);
for (const k of QIN_MOVES.map(m => m.clip)) analyze(boss.f, k);
// sword trails: Jing Ke's cold steel, the emperor's Tai'e in red gold
const pTrail = fx.trail({ color: new THREE.Color(0.35, 0.8, 2.6), life: 0.16, opacity: 0.9, samples: 26, additive: false });
const bTrail = fx.trail({ color: new THREE.Color(2.6, 0.7, 0.15), life: 0.18, opacity: 0.85, samples: 26, additive: false });

const YARD = { bounds: { minX: -15, maxX: 15, minZ: -10, maxZ: 12 }, y: 0 };
const BOSS_WATCH = { x: 0, z: -27.0 };
const BOSS_LAND = new THREE.Vector3(0, 0, -5.5);
// the altar (祈谷坛): three round tiers about the hall centre (0, -60) at 2 / 4 / 6 m, and the south stair between
// x -3.4 and 0.4 (measured off the splat: scratchpad tools/tt_xscan.py). Everything walkable; a tier edge is a wall.
const WALK = { minX: -15, maxX: 15, minZ: -37, maxZ: 12 }, WALK0 = { ...WALK };
// the built stair (altar.js): two flights and the carved ramp between them, x ±3.4 (the scan's own: x -3.4 .. 0.4)
const STAIR_X = Q.has('scan') ? -1.5 : 0, STAIR_W = Q.has('scan') ? 1.9 : 3.4;
const STAIR = [[-11.5, 0], [-12, 0.3], [-13, 0.9], [-14, 1.4], [-15, 1.9], [-15.5, 2.05], [-17.2, 2.05], [-18, 2.5], [-19, 3.1], [-20, 3.6], [-21, 4.0],
  [-22.2, 4.05], [-23, 4.3], [-24, 4.7], [-25, 5.2], [-26, 5.6], [-26.8, 5.95]];
function groundAt(x, z) {
  if (z > -11.5) return 0;
  if (Math.abs(x - STAIR_X) < STAIR_W && z > -27.8) {
    for (let i = 1; i < STAIR.length; i++) if (z >= STAIR[i][0]) { const [z0, h0] = STAIR[i - 1], [z1, h1] = STAIR[i]; return h0 + (h1 - h0) * (z - z0) / (z1 - z0); }
    return 5.95;                                  // the top step runs on through the balustrade gap
  }
  // each tier's balustrade stands on its rim: the last 0.7 m counts as the tier below, so the rail is a wall
  const r = Math.hypot(x, z + 60);
  // 祈年殿: its wall (open at the south door), the floor inside and the veranda, the low steps round it;
  // nothing behind it (the scan stops there)
  if (r < 14.6) {
    const door = Math.abs(x) < 1.55 && z > -60;
    if (r > 10.0 && r < 12.4 && !door) return 99;
    if (r <= 12.9) return z < -56 && r > 10 ? 99 : HALL_FLOOR;
    return z < -56 ? 99 : 5.95 + (HALL_FLOOR - 5.95) * (14.6 - r) / 1.7;
  }
  if (z < -56) return 99;
  return r > 43.9 ? 0 : r > 37.9 ? 2.0 : r > 32.5 ? 4.0 : 5.95;
}
arena.groundAt = groundAt;
function clampWalk(p, m = 0.5) { p.x = THREE.MathUtils.clamp(p.x, WALK.minX + m, WALK.maxX - m); p.z = THREE.MathUtils.clamp(p.z, WALK.minZ + m, WALK.maxZ - m); p.y = groundAt(p.x, p.z); return p; }
function useGround(g) {
  Object.assign(arena.bounds, WALK);
  camRig.floorY = g.y; player.floorY = g.y;
  const b = g.bounds;
  const circles = atmos.props.filter(o => Math.abs(o.y - g.y) < 1).map(o => ({ x: o.x, z: o.z, r: o.r }));
  camRig.blockers = { circles, bounds: { minX: WALK.minX - 3, maxX: WALK.maxX + 3, minZ: WALK.minZ - 2, maxZ: WALK.maxZ + 3 } };
}

const G = { downHits: new Set(), state: 'splash', time: 0, kills: 0, combo: 0, comboT: 0, slow: 1, slowT: 0, flash: 0, hurt: 0, aberr: 0, radial: 0, wave: 0, shake: 0, hitstop: 0, dragonT: 0, beats: {} };
const keeperList = () => soldiers.slice(K0);
let tut = null, colEyes = [], statues = [];
const dragonFoe = {
  kind: 'dragon', radius: 3.3, maxHp: 160, hp: 160, dead: false, targetable: false, lastDmg: 0, _p: new THREE.Vector3(), hit: null,
  // where it can be cut: the nearest low point of its front half (head, neck, forelegs), refreshed every frame
  get pos() { const h = this.hit || dragon.head; return this._p.set(h.x, 0, h.z); },
  get f() { return null; },
  chest(out = new THREE.Vector3()) { return out.copy(this.hit || dragon.head); },
  takeHit({ dmg }) {
    if (this.dead || !this.targetable) return null;
    // its scales turn most of a cut while it flies; on the ground, stunned, it bleeds — so the fight is: make it crash, then punish
    const down = G.dragonDown > 0, n = dmg * 2.2 * (down ? 1 : 0.35);
    if (down) G.downHits.add(G.downId);
    this.hp = Math.max(G.wave === 4 ? this.maxHp * 0.2 : 0, this.hp - n); this.lastDmg = n;
    if (G.dragonDown > 0) G.dragonDown = Math.max(0.4, G.dragonDown - 0.08);
    if (this.hp <= 0) { this.hp = 0; this.dead = true; this.targetable = false; dragonFall(); return { killed: true }; }
    return { killed: false };
  },
};

// ------------------------------------------------------------------ the teaching: prompts in the moment, never a gate.
// A key prompt pops up when it is useful right now (an enemy in reach → 斩, one winding up → 闪, a crowd → 寒 …), stays a
// few seconds, and goes whether or not you press it. Once you have used a move it stops being suggested. A new skill is
// announced (and unlocked) when the story gives it.
const TUT = {
  // the first thing on screen when the fight starts: the two attack keys
  basics: { k: 'J　K', t: '攻 击 · 重 击', touch: '斩', tt: '攻 击', need: 99 },
  move: { k: 'W A S D', t: '移 动', touch: '左 侧 拖 动', need: 0.9 },
  light: { k: 'J', t: '斩', touch: '「斩」', need: 3, sub: '攻 击 · 连 按 可 连 斩（鼠 标 左 键 亦 可）' },
  heavy: { k: 'K', t: '重 击', touch: '「重」', need: 1, sub: '蓄 力 一 击 · 破 防（鼠 标 右 键 亦 可）' },
  roll: { k: '空 格', t: '翻 滚', touch: '「闪」', need: 1, sub: '敌 人 出 招 · 翻 滚 无 敌' },
  skill1: { k: 'Q', t: '易 水 寒', touch: '「寒」', need: 1, sub: '冰 刃 破 阵 · 群 敌 围 上 时 用' },
  skill2: { k: 'E', t: '图 穷 匕 见', touch: '「匕」', need: 1, sub: '新 招 · 瞬 身 一 刺' },
  skill3: { k: 'V', t: '影 遁', touch: '「影」', need: 1, sub: '新 招 · 留 下 残 影 · 隐 身 游 走 · 出 手 暴 击' },
  ult: { k: 'R', t: '风 萧 萧', touch: '「风」', need: 1, sub: '怒 气 已 满 · 大 招' },
};
const TUT_ACT = { basics: TOUCH ? ['light'] : ['light', 'heavy'], move: null, light: 'light', heavy: 'heavy', roll: 'roll', skill1: 'skill1', skill2: 'skill2', skill3: 'skill3', ult: 'ult' };
const didAct = {};                       // how often each move has been used
const HINT = { cur: null, t: 0, last: -9, shown: {} };
function unlockSkill(k) {
  if (k === 'skill1') player.skillsOn = Math.max(player.skillsOn, 1);
  if (k === 'skill2') { player.skillsOn = Math.max(player.skillsOn, 2); newSkill('s2'); }
  if (k === 'skill3') { player.stealthOn = true; newSkill('s3'); }
  if (k === 'ult') { player.skillsOn = 3; player.rage = player.maxRage; newSkill('ult'); }
}
/** The story hands Jing Ke new moves: unlock them and announce the newest. */
function teach(keys) { for (const k of keys) unlockSkill(k); if (keys.length) hint(keys[keys.length - 1], true); }
function hint(k, force = false) {
  const T = TUT[k]; if (!T || cine) return;
  if (TOUCH && (k === 'heavy' || k === 'roll' || k === 'move' || k === 'skill3')) return;      // phones have no such button
  if (!force && ((didAct[k] || 0) >= T.need || HINT.cur || G.time - HINT.last < 2.2 || (HINT.shown[k] || 0) >= 1)) return;
  HINT.cur = k; HINT.t = force ? 5 : 3.2; HINT.shown[k] = (HINT.shown[k] || 0) + 1;
  const el = $('#tut');
  const sub = TOUCH ? (T.tsub ?? T.sub) : T.sub;
  el.classList.remove('ok'); el.innerHTML = `<div class="k">${TOUCH ? T.touch : T.k}</div><div><div class="t">${TOUCH ? (T.tt ?? T.t) : T.t}</div>${sub ? `<div class="s">${sub}</div>` : ''}</div>`;
  el.classList.add('on');
  document.querySelectorAll('#touch .btn.hint').forEach(b => b.classList.remove('hint'));
  if (TOUCH && TUT_ACT[k]) for (const a of [TUT_ACT[k]].flat()) document.querySelector(`#touch .btn[data-a="${a}"]`)?.classList.add('hint');
}
function hideHint() {
  HINT.cur = null; HINT.last = G.time; $('#tut').classList.remove('on');
  document.querySelectorAll('#touch .btn.hint').forEach(b => b.classList.remove('hint'));
}
function tutEvent(kind, amt = 1) {
  didAct[kind] = (didAct[kind] || 0) + amt;
  // the opening J / K card is done once both have been used
  if (HINT.cur === 'basics' && (didAct.light || 0) >= 1 && (TOUCH || (didAct.heavy || 0) >= 1)) {
    const el = $('#tut'); el.classList.add('ok'); el.innerHTML = `<div class="k">✓</div><div><div class="t">${TUT.basics.t}</div></div>`; HINT.t = Math.min(HINT.t, 0.8); return;
  }
  if (HINT.cur !== kind || didAct[kind] < TUT[kind].need) return;
  const el = $('#tut'); el.classList.add('ok'); el.innerHTML = `<div class="k">✓</div><div><div class="t">${TUT[kind].t}</div></div>`;
  HINT.t = Math.min(HINT.t, 0.7);
}
/** Per frame in the fight: what would help right now? */
function hintTick(dt) {
  if (HINT.cur && (HINT.t -= dt) <= 0) hideHint();
  if (!TOUCH && G.state === 'fight') $('#keys').classList.toggle('on', G.wave === 1 && !((didAct.light || 0) >= 3 && (didAct.heavy || 0) >= 1) && G.time - (G.fightT0 || 0) < 40);
  if (G.state !== 'fight' || cine || HINT.cur) return;
  const near = [], p = player.pos;
  for (const s of soldiers) if (!s.dead && s.targetable) { const d = horizDist(s.pos, p) - s.radius; if (d < 7) near.push({ e: s, d }); }
  if (boss.targetable && !boss.dead) near.push({ e: boss, d: horizDist(boss.pos, p) });
  if (G.time - (G.fightT0 || 0) < 6 && (didAct.move || 0) < 0.9) return hint('move');
  const swinging = near.some(o => o.d < 4 && (o.e.state === 'attack' || o.e.attacking));
  if (swinging) return hint('roll');
  if (player.rage >= player.maxRage && player.skillsOn >= 3 && near.some(o => o.d < 6)) return hint('ult');
  if (near.filter(o => o.d < 6).length >= 3 && player.stealthOn && player.cd.skill3 <= 0) return hint('skill3');
  if (near.filter(o => o.d < 6).length >= 2 && player.skillsOn >= 1 && player.cd.skill1 <= 0) return hint('skill1');
  if (player.skillsOn >= 2 && player.cd.skill2 <= 0 && near.some(o => o.d > 4 && o.d < 7)) return hint('skill2');
  if (near.some(o => o.d < 3.5)) return (didAct.light || 0) >= 3 ? hint('heavy') : hint('light');
}

// ------------------------------------------------------------------ HUD extras: objective, skill bar, damage numbers, toasts
const hudCss = document.createElement('style');
hudCss.textContent = `
#obj { position: fixed; left: 44px; top: 82px; font: 15px var(--serif); letter-spacing: .22em; color: #f3e2b8; text-shadow: 0 1px 6px #000; opacity: 0; transition: opacity .6s; pointer-events: none; }
#obj.on { opacity: 1; } #obj b { color: #ffb36a; font-weight: 600; }
#skillbar { position: fixed; right: 34px; bottom: 116px; display: flex; gap: 12px; opacity: 0; transition: opacity .6s; pointer-events: none; }
#skillbar.on { opacity: 1; }
#skillbar .sk { position: relative; width: 62px; height: 62px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font: 700 30px var(--serif); color: #f6e8c6;
  background: radial-gradient(circle at 50% 35%, rgba(60,40,24,.8), rgba(14,10,8,.8)); border: 2px solid rgba(216,181,106,.5); text-shadow: 0 1px 3px #000; }
#skillbar .sk .k { position: absolute; bottom: -22px; font: 700 13px -apple-system, sans-serif; letter-spacing: .1em; color: #f3e2b8; text-shadow: 0 1px 3px #000; }
#skillbar .sk .n { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font: 700 22px -apple-system, sans-serif; color: #fff; text-shadow: 0 0 6px #000; }
#skillbar .sk .nm { position: absolute; top: -20px; font: 12px var(--serif); letter-spacing: .2em; color: #e8d6ae; white-space: nowrap; text-shadow: 0 1px 3px #000; }
#skillbar .sk.pop { animation: skpop 1.6s ease-out; } @keyframes skpop { 0% { transform: scale(1.9); box-shadow: 0 0 60px #ffd27a; } 100% { transform: scale(1); } }
#skillbar .sk .cd { position: absolute; inset: -2px; border-radius: 50%; background: conic-gradient(rgba(0,0,0,.7) var(--p, 0%), transparent 0); }
#skillbar .sk.ready { border-color: #ffd27a; box-shadow: 0 0 18px rgba(255,190,90,.6); }
#skillbar .sk { background-size: cover !important; background-position: center !important; color: transparent !important; overflow: visible; }
#skillbar .sk.s1 { background-image: url(assets/ui/skill_ice.jpg) !important; } #skillbar .sk.s2 { background-image: url(assets/ui/skill_dash.jpg) !important; }
#skillbar .sk.s3 { background-image: url(assets/ui/skill_shadow.jpg) !important; } #skillbar .sk.ult { background-image: url(assets/ui/skill_wind.jpg) !important; }
#skillbar .sk .cd { border-radius: 50%; }
#skillbar .sk.locked { display: none; }           /* not learned yet: not shown at all */
#skillbar .sk.ult.ready { border-color: #ff7aa0; box-shadow: 0 0 22px rgba(255,110,150,.8); animation: pulse 1s infinite; }
#dbar { position: fixed; left: 50%; bottom: 34px; width: min(520px, 46vw); transform: translateX(-50%); opacity: 0; transition: opacity .8s; pointer-events: none; }
#dbar.on { opacity: 1; } #dbar .name { font: 14px var(--serif); letter-spacing: .4em; color: #f3d9a0; text-shadow: 0 1px 4px #000; margin-bottom: 4px; }
#dbar .track { height: 6px; background: rgba(8,6,6,.8); border: 1px solid rgba(216,181,106,.45); } #dbar .fill { height: 100%; width: 100%; background: linear-gradient(#e0a640, #8a5a12); transform-origin: left; }
#subtitle { bottom: 30% !important; }
#tut { position: fixed; left: 50%; top: 13%; transform: translateX(-50%); display: flex; align-items: center; gap: 16px; padding: 12px 24px 12px 14px;
  background: linear-gradient(90deg, rgba(12,9,6,.75), rgba(12,9,6,.45)); border: 1px solid rgba(216,181,106,.55); opacity: 0; transition: opacity .3s; pointer-events: none; }
#tut.on { opacity: 1; }
#tut .k { min-width: 46px; padding: 8px 12px; text-align: center; border: 2px solid #f3dca0; border-radius: 8px; font: 700 18px -apple-system, var(--serif); color: #fff3d0;
  box-shadow: 0 0 16px rgba(255,200,110,.55); animation: pulse 1s infinite; }
#tut .t { font: 600 24px var(--serif); letter-spacing: .3em; color: #fff0d0; text-shadow: 0 2px 6px #000; }
#tut .s { font: 13px var(--serif); letter-spacing: .3em; color: #d9c49a; margin-top: 4px; }
#tut.ok .k { background: #e8c46a; color: #2a1a08; animation: none; } #tut.ok { border-color: #ffd27a; }
body.cine #skillbar, body.cine #tut, body.cine #keys, body.cine #obj, body.cine #kills, body.cine #dbar, body.cine #toast { opacity: 0 !important; }
#dmgs { position: fixed; inset: 0; pointer-events: none; overflow: hidden; }
#dmgs .d { position: absolute; font: 700 26px "Noto Serif SC", serif; color: #fff; text-shadow: 0 0 6px rgba(0,0,0,.9), 0 2px 3px #000; transform: translate(-50%, -50%); white-space: nowrap; will-change: transform, opacity; }
#dmgs .d.h { color: #ffd36a; font-size: 34px; } #dmgs .d.k { color: #ff8a5a; font-size: 30px; } #dmgs .d.i { color: #9fe0ff; }
#toast { position: fixed; left: 50%; top: 22%; transform: translateX(-50%); text-align: center; font: 22px var(--serif); letter-spacing: .4em; color: #fff0c8;
  text-shadow: 0 0 18px rgba(255,170,80,.8), 0 2px 6px #000; opacity: 0; transition: opacity .5s; pointer-events: none; }
#toast.on { opacity: 1; } #toast small { display: block; margin-top: 8px; font-size: 13px; letter-spacing: .3em; color: #d8c8a8; }
#keys { position: fixed; left: 26px; bottom: 16px; font: 13px -apple-system, var(--serif); letter-spacing: .12em; color: #e6dbc2; text-shadow: 0 1px 4px #000; opacity: 0; transition: opacity .6s; text-align: left; line-height: 2; pointer-events: none; }
#keys.on { opacity: .9; }
#keys kbd { display: inline-block; min-width: 14px; padding: 0 6px; margin-right: 4px; border: 1px solid rgba(243,220,160,.7); border-radius: 4px; font: 700 12px -apple-system, sans-serif; color: #fff3d0; text-align: center; background: rgba(20,14,8,.55); }
#lives { position: fixed; left: 44px; top: 74px; display: flex; gap: 8px; pointer-events: none; }
#lives i { width: 12px; height: 12px; transform: rotate(45deg); border: 1.5px solid #f3dca0; background: transparent; box-shadow: 0 0 6px rgba(0,0,0,.6); }
#lives i.on { background: linear-gradient(135deg, #ffe7a8, #c98b2e); }
body.cine #lives { opacity: 0; }
html.touch #st, html.touch #kills, html.touch #keys { display: none !important; }      /* phones: just life, the boss, the buttons */
@media (orientation: landscape) {      /* phone on its side: the boss bars go up top, the bottom-right is the buttons' */
  html.touch #boss { top: 14px !important; bottom: auto !important; left: 50% !important; width: 42vw !important; } html.touch #boss .name { font-size: 12px !important; margin-bottom: 3px !important; }
  html.touch #dbar { top: 52px !important; bottom: auto !important; width: 42vw !important; }
  html.touch #tut { top: 24%; padding: 8px 16px 8px 10px; gap: 10px; } html.touch #tut .t { font-size: 18px; } html.touch #tut .s { font-size: 11px; } html.touch #tut .k { font-size: 15px; padding: 5px 8px; }
}
/* a phone held upright (or any tall window): the HUD packs to the narrow width; the bars move to the top, clear of
   the buttons in the bottom corner */
@media (orientation: portrait) {
  #hp { left: 16px !important; top: 18px !important; width: 54vw !important; } #st { left: 16px !important; top: 32px !important; width: 40vw !important; }
  #lives { left: 18px !important; top: 48px !important; } #obj { left: 16px !important; top: 66px !important; font-size: 12px !important; letter-spacing: .14em !important; }
  #boss { top: 96px !important; bottom: auto !important; width: 90vw !important; } #boss .name { font-size: 12px !important; margin-bottom: 4px !important; }
  #dbar { top: 140px !important; bottom: auto !important; width: 90vw !important; }
  #kills { right: 16px !important; top: 62px !important; } #kills .n { font-size: 32px !important; } #kills .l { font-size: 11px !important; letter-spacing: 4px !important; } #kills .c { font-size: 15px !important; }
  #subtitle { bottom: 38% !important; font-size: 15px !important; letter-spacing: .08em !important; padding: 0 18px !important; line-height: 1.6 !important; }
  .card .t { font-size: 38px !important; } .card.name .t { font-size: 30px !important; } .card .s { font-size: 12px !important; letter-spacing: .2em !important; }
  #tut { top: 24%; left: 4vw; right: 4vw; transform: none; justify-content: center; box-sizing: border-box; padding: 10px 14px 10px 10px; gap: 10px; } #tut .t { font-size: 18px; letter-spacing: .2em; } #tut .s { font-size: 11px; letter-spacing: .1em; }
  #tut .k { font-size: 15px; padding: 6px 8px; min-width: 36px; }
  #toast { top: 27%; font-size: 16px; letter-spacing: .2em; width: 90vw; } #toast small { font-size: 11px; letter-spacing: .15em; }
  #bigtitle .s { font-size: 13px; letter-spacing: .5em; text-indent: .5em; }
  #dmgs .d { font-size: 20px; } #dmgs .d.h { font-size: 26px; } #dmgs .d.k { font-size: 24px; }
}
#bigtitle { position: fixed; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; opacity: 0; }
#bigtitle .t { font: 900 clamp(90px, 15vw, 210px) "Noto Serif SC", serif; letter-spacing: .25em; text-indent: .25em; color: #fff2d0;
  text-shadow: 0 0 40px rgba(255,160,60,.9), 0 0 90px rgba(255,90,30,.6), 0 6px 0 rgba(80,20,0,.6); }
#bigtitle .s { margin-top: 6px; font: 600 20px var(--serif); letter-spacing: 1.1em; text-indent: 1.1em; color: #ffd890; text-shadow: 0 2px 8px #000; }
#bigtitle.on { animation: slam 2.6s cubic-bezier(.2,.9,.2,1) forwards; }
@keyframes slam { 0% { opacity: 0; transform: scale(2.6); filter: blur(12px); } 8% { opacity: 1; transform: scale(0.96); filter: blur(0); } 12% { transform: scale(1.0); }
  70% { opacity: 1; transform: scale(1.04); } 100% { opacity: 0; transform: scale(1.08); } }
`;
document.head.appendChild(hudCss);
document.body.insertAdjacentHTML('beforeend', `<div id="obj"></div>
<div id="skillbar"><div class="sk s1">寒<div class="cd"></div><div class="n"></div><span class="nm">易水寒</span><span class="k">Q</span></div><div class="sk s2">匕<div class="cd"></div><div class="n"></div><span class="nm">图穷匕见</span><span class="k">E</span></div><div class="sk ult">风<div class="cd"></div><div class="n"></div><span class="nm">风萧萧</span><span class="k">R</span></div></div>
<div id="dbar"><div class="name">祖 龙</div><div class="track"><div class="fill"></div></div></div><div id="dmgs"></div><div id="toast"></div><div id="tut"></div><div id="bigtitle"><div class="t">刺秦</div><div class="s">平 行 宇 宙 · 秦 未 亡</div></div>
<div id="lives"></div><div id="keys"><kbd>J</kbd>攻击　<kbd>K</kbd>重击　<kbd>空格</kbd>翻滚　<kbd>WASD</kbd>移动</div>`);
const objEl = $('#obj'), toastEl = $('#toast'), dmgLayer = $('#dmgs');
const SK = { s1: $('#skillbar .s1'), s2: $('#skillbar .s2'), ult: $('#skillbar .ult') };
function objective(html) { objEl.innerHTML = ''; objEl.classList.remove('on'); }   // (fewer words on screen: the stage cards say it)
function setLives() { const n = G.lives ?? 3; $('#lives').innerHTML = [0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join(''); }
let toastT = 0;
function toast(t, s = '', dur = 2.6) { toastEl.innerHTML = `${t}${s ? `<small>${s}</small>` : ''}`; toastEl.classList.add('on'); toastT = dur; }
const nums = [];
function dmgNumber(p, n, kind = '') {
  if (nums.length > 24) return;
  const el = document.createElement('div'); el.className = 'd ' + kind; el.textContent = n; dmgLayer.appendChild(el);
  nums.push({ el, p: p.clone().add(new THREE.Vector3(rand(-0.3, 0.3), 0.3, rand(-0.3, 0.3))), t: 0, vx: rand(-30, 30) });
}
const _proj = new THREE.Vector3();
function updateNumbers(dt) {
  for (let i = nums.length - 1; i >= 0; i--) {
    const n = nums[i]; n.t += dt;
    _proj.copy(n.p); _proj.y += n.t * 1.1; _proj.project(camera);
    if (n.t > 0.9 || _proj.z > 1) { n.el.remove(); nums.splice(i, 1); continue; }
    const s = n.t < 0.08 ? 1.6 - n.t * 7 : 1;
    n.el.style.transform = `translate(${(_proj.x * 0.5 + 0.5) * innerWidth + n.vx * n.t}px, ${(-_proj.y * 0.5 + 0.5) * innerHeight}px) translate(-50%,-50%) scale(${s})`;
    n.el.style.opacity = String(Math.min(1, (0.9 - n.t) * 4));
  }
}
function newSkill(k) { const el = SK[k]; if (!el) return; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
function setSkillUI() {
  const on = player.skillsOn;
  const sets = [['s1', 'skill1', on >= 1 ? player.cd.skill1 / SKILL_CD.skill1 : 1], ['s2', 'skill2', on >= 2 ? player.cd.skill2 / SKILL_CD.skill2 : 1], ['ult', 'ult', on >= 3 ? 1 - player.rage / player.maxRage : 1]];
  for (const [k, a, f] of sets) {
    const el = SK[k]; const p = `${Math.round(Math.max(0, f) * 100)}%`;
    if (el.style.getPropertyValue('--p') !== p) el.style.setProperty('--p', p);
    const locked = (k === 's1' && on < 1) || (k === 's2' && on < 2) || (k === 's3' && !player.stealthOn) || (k === 'ult' && on < 3);
    el.classList.toggle('ready', f <= 0.001); el.classList.toggle('locked', locked); touch?.setLocked(a, locked);
    const cdLeft = k === 's1' ? player.cd.skill1 : k === 's2' ? player.cd.skill2 : k === 's3' && !player.stealth ? player.cd.skill3 : 0, nEl = el.querySelector('.n'), txt = cdLeft > 0.05 ? cdLeft.toFixed(cdLeft < 1 ? 1 : 0) : '';
    if (nEl.textContent !== txt) nEl.textContent = txt;
    touch?.setCooldown(a, f);
  }
}

function hideUnit(s) { Object.assign(s, { dead: true, gone: true, state: 'kneel', targetable: false, shards: null, attacking: false }); s.f.root.visible = false; }
function resetWorld() {
  useGround(YARD);
  player.reset({ x: 0, z: 3.2, yaw: Math.PI, y: 0 });
  G.lives = 3; setLives(); G.lock = null;
  player.cd.skill1 = player.cd.skill2 = player.cd.skill3 = 0; player.stealthOn = false; decoyFoe.alive = false; decoy.root.visible = false; fighterOpacity(player.f, 1);
  GUARD.forEach((g, i) => { const s = soldiers[i]; Object.assign(s, { dead: false, gone: false, hp: s.maxHp, state: 'kneel', targetable: false, shards: null, attacking: false }); s.f.root.visible = true; s.place(g.x, g.z, g.yaw); });
  WAVE2.forEach((g, i) => { const s = soldiers[GUARD.length + i]; hideUnit(s); s.place(g.x, g.z, 0); });
  KEEPERS.forEach((g, i) => { const s = soldiers[K0 + i]; hideUnit(s); s.place(g.x, g.z, 0); s.setOpacity(1); });
  JG_SPOTS.forEach((g, i) => { const s = soldiers[JG0 + i]; hideUnit(s); s.place(g.x, g.z, 0); s.setOpacity(1); });
  // the four generals back on their plinths
  atmos.colossi.forEach((c, i) => { c.visible = true; if (!c.userData.home) c.userData.home = { p: c.position.clone(), s: c.scale.x }; c.position.copy(c.userData.home.p); c.scale.setScalar(c.userData.home.s); if (c.userData.homeYaw !== undefined) c.rotation.y = c.userData.homeYaw; });
  colEyes.forEach(c => { c.k = c.goal = 0; c.g.visible = true; }); statueWake(false);
  G.thunderHover = null; dragon.charging = false; G.thunderCams = 0; G.dragonRush = null; G.downHits = new Set(); G.downId = 0; G.duelCharged = false;
  G.leaps = []; tut = null; HINT.cur = null; $('#tut')?.classList.remove('on');
  boss.reset(); boss.place(BOSS_WATCH.x, TERRACE_Y, BOSS_WATCH.z, 0, 'idle'); boss.noCast = true;
  atmos.moveShaft(new THREE.Vector3(BOSS_WATCH.x, TERRACE_Y, BOSS_WATCH.z));
  G.kills = 0; G.wave = 1; G.beats = {}; G.dragonT = 14; G.dragonDown = 0; G.breath = null; G.breathLinger = 0; G.seen = {};
  Object.assign(dragonFoe, { hp: dragonFoe.maxHp, dead: false, targetable: false }); dragon.hover = null; dragon.setPose(null); dragon.breathing = false; G.dragonDie = undefined; ui.showBoss(false); atmos.setLook('dusk'); atmos.shaftTo(0.4); ground?.setWater(false, null, true);
  for (const it of skills.items) it.burning = false;
  dragon.show(true); dragon.orbit({ c: new THREE.Vector3(0, 36, -58), r: 64, y: 38, speed: 16, dir: -1 });
}
resetWorld();

function startFight(wave = 1) {
  G.state = 'fight'; director.max = 2; ui.showHUD(true); input.enabled = true;   // (no kill counter: fewer words on screen)
  $('#skillbar').classList.toggle('on', !TOUCH); $('#keys').classList.toggle('on', !TOUCH); touch?.show(true);
  boss.state = 'watch'; boss.noSummon = true; boss.f.play('idle', { loop: true, root: false });
  player.skillsOn = Math.max(TOUCH ? 2 : 1, wave >= 4 ? 3 : wave >= 3 ? 2 : 1); player.stealthOn = false;   // (影遁 is out: three skills; phones get the dash from the start, it is their dodge)
  if (wave === 1) {
    GUARD.forEach((_, i) => { if (soldiers[i].state === 'kneel') soldiers[i].rise(rand(0, 0.5)); });
    objective('斩 尽 兵 俑'); audio.setMusic('niumo_phase1', { fade: 1.0 });
    beat(1.0, () => { say('秦王：「荆卿。在你的世界，你失手了。」', 'vo_qin_1', 4.3); boss.f.play('shout', { root: false, fade: 0.2 }); G.bossEmote = true; });
    beat(5.4, () => say('荆轲：「所以，我来了这个世界。」', 'vo_jk_1', 2.6));
    for (const k in didAct) delete didAct[k];
    G.fightT0 = G.time; HINT.shown = {};
    beat(0.6, () => { hint('basics', true); HINT.t = 9; });          // J 斩 · K 重击, before anything else
    return;
  }
  audio.setMusic('niumo_phase1', { fade: 1.0 });
  GUARD.forEach((_, i) => hideUnit(soldiers[i]));
  if (wave === 2) { spawnWave2(); return; }
  [...WAVE2.keys()].forEach(i => hideUnit(soldiers[GUARD.length + i])); KEEPERS.forEach((_, i) => hideUnit(soldiers[K0 + i]));
  if (wave === 3) { startJingang(); return; }
  JG_SPOTS.forEach((_, i) => hideUnit(soldiers[JG0 + i])); atmos.colossi.forEach(c => { c.visible = false; }); colEyes.forEach(c => { c.g.visible = false; });
  startDragon();
  if (wave >= 5) { dragonFoe.hp = dragonFoe.maxHp * 0.24; G.downHits = new Set([1, 2, 3]); }
}
// timed story beats, cleared on restart
const beats = [];
function beat(delay, fn) { beats.push({ at: G.time + delay, fn }); }

function spawnWave2() {
  G.wave = 2; director.max = 3; player.skillsOn = Math.max(player.skillsOn, 1);
  objective('斩 尽 兵 俑 与 傩 面 卫');
  ui.card_('傩 面 卫', 'area', 2.8, '天 坛 禁 军 · 秦 历 二 二 四 七 年');
  beat(3.4, () => say('秦王：「朕的天下，朕的兵——万世不易，为朕而战。」', 'vo_qin_3', 7.4));
  boss.state = 'scripted'; boss.f.play('stomp', { fade: 0.2, root: false }); G.bossEmote = true;
  WAVE2.forEach((g, i) => {
    const s = soldiers[GUARD.length + i];
    Object.assign(s, { dead: false, gone: false, hp: s.maxHp, state: 'kneel', targetable: false, attacking: false });
    s.f.root.visible = true; s.place(g.x, g.z, Math.atan2(player.pos.x - g.x, player.pos.z - g.z));
    s.f.pos.y = -1.9; s.emerge = true; s.rise(0.6 + i * 0.15);
  });
  KEEPERS.forEach((g, i) => {
    const s = soldiers[K0 + i];
    Object.assign(s, { dead: false, gone: false, hp: s.maxHp, state: 'kneel', targetable: false, attacking: false });
    s.place(g.x, g.z, Math.atan2(player.pos.x - g.x, player.pos.z - g.z)); s.f.root.visible = false;
    s.rise(1.4 + i * 0.45);
  });
}

// ------------------------------------------------------------------ hero shots: short scripted cameras (skippable)
// shots: [{ d: seconds, cam(t, k) -> sets camera }]; the game keeps running underneath; control returns with a blend.
let cine = null;
const _cp = new THREE.Vector3(), _cl = new THREE.Vector3(), _cq = new THREE.Vector3();
function playCine(shots, onEnd) {
  blend = null;
  cine = { t: 0, shots, onEnd, total: shots.reduce((a, s) => a + s.d, 0), smooth: null };
  player.iframes = Math.max(player.iframes, cine.total + 0.4);
  $('#letterbox').classList.add('on'); ui.showHUD(false); touch?.show(false); document.body.classList.add('cine');
}
function endCine() {
  if (!cine) return;
  const c = cine; cine = null;
  $('#letterbox').classList.remove('on'); ui.showHUD(true); touch?.show(true); document.body.classList.remove('cine');
  blend = { t: 0, pos: camera.position.clone(), q: camera.quaternion.clone() };
  camRig.initialized = false;
  c.onEnd?.();
}
function updateCine(rdt) {
  cine.t += rdt;
  let t = cine.t, sh = null;
  for (const s of cine.shots) { if (t < s.d) { sh = s; break; } t -= s.d; }
  if (!sh) { endCine(); return; }
  if (cine.cur !== sh) { cine.cur = sh; cine.smooth = null; sh.start?.(); }
  sh.cam(t, Math.min(1, t / sh.d));
  // a soft follow so tracking shots do not jitter
  if (sh.soft) {
    if (!cine.smooth) cine.smooth = { p: camera.position.clone(), q: camera.quaternion.clone() };
    cine.smooth.p.lerp(camera.position, 1 - Math.exp(-rdt * sh.soft)); cine.smooth.q.slerp(camera.quaternion, 1 - Math.exp(-rdt * sh.soft));
    camera.position.copy(cine.smooth.p); camera.quaternion.copy(cine.smooth.q);
  }
  if (sh.fov && Math.abs(camera.fov - sh.fov) > 0.01) { camera.fov = sh.fov; camera.updateProjectionMatrix(); }
}
const look = (cam, p, l) => { camera.position.copy(p); camera.lookAt(l); };
const fwdOf = yaw => new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));

const GLOW = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,0.6)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
dragon.glow.material.map = GLOW; dragon.glow.material.needsUpdate = true;
skills.glowTex = GLOW;
// the four colossal generals (镇陵四将): their eyes burn when the emperor wakes them
// 四大天王 stand where the clay colossi stood: the kings themselves, 20 m tall, frozen in their stance until the emperor
// wakes them (each statue is the same Meshy model the fight uses, so the one that leaps down is the one you fight)
const STATUE_H = 20;
for (let i = 0; i < 4; i++) {
  const old = atmos.colossi[i]; if (!old) break;
  const [wn, wl, wg] = KING_WEAPON[KINGS[i]];
  const f = new Fighter(tKings[i], { scene, height: STATUE_H, shadow: false, weapon: await blade(wn, wl * STATUE_H / 3.5, wg).catch(() => null) });
  f.root.position.set(old.position.x, -0.4, old.position.z); f.root.rotation.y = old.rotation.y;
  f.play('scream', { root: false }); f.mixer.update(0.1 + i * 0.03);            // upright, weapon in hand
  for (const m of f.meshes) { m.material = m.material.clone(); m.userData.c0 = m.material.color.clone(); m.material.color.multiplyScalar(0.62); }
  f.root.updateMatrixWorld(true);
  const head = f.root.worldToLocal(f.bonePos('Head'));
  f.root.userData.face = head.clone().add(new THREE.Vector3(0, STATUE_H * 0.035, 0));
  f.root.userData.eyes = head.clone().add(new THREE.Vector3(0, STATUE_H * 0.03, STATUE_H * 0.045));
  f.root.userData.statue = f; f.root.userData.home = { p: f.root.position.clone(), s: 1 }; f.root.userData.homeYaw = old.rotation.y;
  old.parent?.remove(old); atmos.colossi[i] = f.root; statues.push(f);
}
// wake: colour floods back into the stone and they move
function statueWake(on) { for (const f of statues) { f.awake = on; for (const m of f.meshes) m.material.color.copy(m.userData.c0).multiplyScalar(on ? 1 : 0.62); if (on) f.play('scream', { root: false, fade: 0.3 }); else { f.mixer.stopAllAction(); f.play('scream', { root: false, fade: 0.0001 }); f.mixer.update(0.1); } } }
colEyes = atmos.colossi.map(c => {
  const g = new THREE.Group(); g.position.copy(c.position); g.rotation.y = c.rotation.y; scene.add(g);
  const mk = x => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: new THREE.Color(2.2, 0.7, 0.15), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    const e = c.userData.eyes || new THREE.Vector3(0, 18.3, 1.25); sp.position.set(e.x + x * 0.8, e.y, e.z); sp.scale.setScalar(0.4); g.add(sp); return sp; };
  return { g, eyes: [mk(-0.42), mk(0.42)], k: 0, goal: 0 };
});
function wakeColossi() { statueWake(true); audio.play('colossus_wake', { volume: 1 }); colEyes.forEach((c, i) => setTimeout(() => { c.goal = 1; audio.play('lava_burst', { volume: 0.35, pitch: 1.3 }); camRig.trauma = Math.min(1, camRig.trauma + 0.3); }, 250 + i * 260)); }
const colFace = (i, out = new THREE.Vector3()) => { const c = atmos.colossi[i]; return c.userData.face ? c.localToWorld(out.copy(c.userData.face)) : out.copy(c.position).add(new THREE.Vector3(0, 18.0, 0)); };

// ---- 四大金刚: the four colossal generals wake, leap off their plinths into the yard shrinking as they come, and fight
function startJingang() {
  G.wave = 3; director.max = 2; objective('击 败 四 大 金 刚'); ui.card_('四 大 金 刚', 'area', 2.6, '四 方 天 王 · 降 世'); player.skillsOn = Math.max(player.skillsOn, 1);
  boss.state = 'scripted'; boss.f.play('stomp', { fade: 0.2, root: false }); G.bossEmote = true;
  say('秦王：「四方天将——醒！」', 'vo_qin_2', 3.0);
  const W = new THREE.Vector3(BOSS_WATCH.x, TERRACE_Y, BOSS_WATCH.z);
  playCine([
    { d: 1.0, fov: 34, cam: (t, k) => look(0, _cp.set(W.x - 1.2, W.y + 0.6, W.z + 3.0 - k * 0.4), _cl.set(W.x, W.y + 1.6, W.z)) },
    { d: 1.5, fov: 40, start: wakeColossi, cam: (t, k) => { const c = atmos.colossi[1], f = fwdOf(c.rotation.y);
      look(0, _cp.copy(c.userData.home.p).addScaledVector(f, 13).setY(2.5 + k * 3), _cl.copy(c.userData.home.p).setY(4 + 13 * (k * k * (3 - 2 * k)))); } },
    { d: 1.0, fov: 30, cam: (t, k) => { const c = atmos.colossi[0], f = fwdOf(c.rotation.y), r = new THREE.Vector3(f.z, 0, -f.x);
      look(0, colFace(0, _cp).addScaledVector(f, 9 - k).addScaledVector(r, 1.5).add(_cq.set(0, -1.2, 0)), colFace(0, _cl)); } },
    // wide from behind Jing Ke: the four come down out of the sky into the yard
    { d: 2.4, fov: 56, start: launchColossi, cam: (t, k) => look(0, _cp.copy(player.pos).add(_cq.set(1.4, 2.2 + k, 6.5)), _cl.set(0, 5 - 3 * k, -4)) },
  ], () => teach(['skill2']));
}
function launchColossi() {
  colEyes.forEach(c => { c.g.visible = false; });
  atmos.colossi.forEach((c, i) => {
    const t = JG_SPOTS[i];
    G.leaps.push({ c, i, from: c.position.clone(), to: new THREE.Vector3(t.x, 0, t.z), t: -i * 0.22, dur: 1.5, s0: c.scale.x, s1: c.scale.x * (3.5 / (c.userData.statue ? STATUE_H : 22)) });
  });
  audio.play('colossus_wake', { volume: 1 });
}
function updateLeaps(dt) {
  if (!G.leaps?.length) return;
  for (const L of G.leaps) {
    L.t += dt; if (L.t < 0 || L.done) continue;
    const k = Math.min(1, L.t / L.dur), e = 1 - Math.pow(1 - k, 2);
    L.c.position.lerpVectors(L.from, L.to, k); L.c.position.y = THREE.MathUtils.lerp(L.from.y, 0, k) + Math.sin(k * Math.PI) * 16;
    L.c.scale.setScalar(THREE.MathUtils.lerp(L.s0, L.s1, e));
    L.c.rotation.y += (Math.atan2(player.pos.x - L.to.x, player.pos.z - L.to.z) - L.c.rotation.y) * Math.min(1, dt * 3);
    if (Math.random() < 0.6) fx.add.emit(L.c.position.clone().add(new THREE.Vector3(rand(-1, 1), rand(0, 3) * (1 - e) + 1, rand(-1, 1))), new THREE.Vector3(rand(-1, 1), rand(0, 2), rand(-1, 1)), new THREE.Color(2.2, 1.2, 0.4), { size: rand(0.05, 0.14), life: rand(0.4, 0.9), drag: 1, grav: -2 });
    if (k >= 1) {
      L.done = true; L.c.visible = false;
      const s = soldiers[JG0 + L.i];
      Object.assign(s, { dead: false, gone: false, hp: s.maxHp, attacking: false, shards: null });
      s.place(L.to.x, L.to.z, Math.atan2(player.pos.x - L.to.x, player.pos.z - L.to.z));
      s.f.root.visible = true; s.setOpacity(1); s.state = 'rising'; s.f.play('scream', { root: false, speed: 1.1 }); s.targetable = false;
      fx.shockwave(L.to, 5, 0.6, new THREE.Color(1.6, 1.0, 0.45)); snowBurst(L.to, 2.5, 140); embers(L.to, 60, GOLD);
      audio.play('boss_land', { volume: 0.9, pitch: rand(0.85, 1.0) }); camRig.trauma = Math.min(1, camRig.trauma + 0.5);
      if (horizDist(player.pos, L.to) < 3.2 && player.iframes <= 0) player.takeHit({ dmg: 8, dir: player.pos.clone().sub(L.to).setY(0).normalize(), heavy: true, unblockable: true });
    }
  }
  G.leaps = G.leaps.filter(L => !L.done);
}

// ---- 祖龙: when the generals fall, the emperor calls the dragon down into the yard — you fight it alone first
function startDragon() {
  G.wave = 4; director.max = 0; player.skillsOn = 3; objective('斩 祖 龙'); $('#kills').classList.remove('on');
  atmos.shaftTo(0.08);
  boss.state = 'watch'; boss.targetable = false;
  Object.assign(dragonFoe, { hp: dragonFoe.maxHp, dead: false });
  summonDragon();
  G.dragonT = 3;
  player.rage = player.maxRage;            // full rage: time to learn the ultimate
}
function summonDragon() {
  say('秦王：「祖龙何在——！」', 'vo_qin_zulong', 2.8);
  audio.setMusic('niumo_phase2', { fade: 0.3 });
  atmos.setLook('storm');
  ground?.setWater(true, new THREE.Vector3(0, 0, -12));      // the yard floods from the foot of the stair: the dragon's water
  dragon.show(true);
  dragon.resetTrail(new THREE.Vector3(-24, -34, -74), new THREE.Vector3(0, 1, 0));
  dragon.fly([new THREE.Vector3(-24, -6, -74), new THREE.Vector3(-20, 22, -64), new THREE.Vector3(-8, 32, -48), new THREE.Vector3(8, 28, -30), new THREE.Vector3(28, 24, -14)], 24,
    { onEnd: () => dragon.orbit(G.orbit) });
  const B = boss.pos.clone(), bf = fwdOf(boss.f.yaw), br = new THREE.Vector3(bf.z, 0, -bf.x);
  boss.f.play('shout', { fade: 0.15, root: false, speed: 0.9 }); G.bossEmote = true;
  setTimeout(() => { audio.play('dragon_roar', { volume: 1, pitch: 0.9 }); atmos.strike(new THREE.Vector3(-30, 160, -110), new THREE.Vector3(-8, 10, -70), 2.4); }, 1400);
  playCine([
    { d: 1.3, fov: 32, cam: (t, k) => look(0, _cp.copy(B).addScaledVector(bf, 2.6 - 0.3 * k).addScaledVector(br, 0.9).setY(B.y + 0.45), _cl.copy(B).setY(B.y + 1.9 + 0.4 * k)) },
    { d: 2.7, fov: 42, soft: 6, start: () => slowmo(0.75, 2.7), cam: () => { const h = dragon.head; look(0, _cp.set(h.x + 11, Math.max(h.y + 2.5, 0), h.z + 15), _cl.copy(h)); } },
    { d: 1.2, fov: 58, cam: (t, k) => look(0, _cp.copy(player.pos).add(new THREE.Vector3(1.2, 1.3 + k * 0.4, 4.6)), _cl.copy(boss.pos).lerp(dragon.head, 0.6)) },
  ], () => { ui.card_('祖 龙', 'name', 3, '云 海 之 下 · 龙 醒 了'); teach(['ult']); });
}

// ---- the emperor comes down: one leap from the head of the stair into the yard
function bossLeap(instant = false) {
  G.thunderHover = null; G.breath = null; G.dragonSkim = false; G.dragonDown = 0; dragon.breathing = false; dragon.charging = false; dragon.hover = null; dragon.setPose(null);
  dragon.fly([dragon.head.clone().add(new THREE.Vector3(0, 18, -10))], 26, { onEnd: () => dragon.orbit(G.orbit) });
  G.wave = 5; G.state = 'fight'; director.max = 0; player.skillsOn = 3;
  objective(''); $('#kills').classList.remove('on');
  say('秦王：「也罢。朕——亲自送你回易水。」', 'vo_qin_yeba', 3.4);
  audio.setMusic('niumo_phase2', { fade: 0.8 });
  boss.reset(); boss.noCast = false; boss.noSummon = true; boss.phase = 2;
  if (instant) { boss.place(BOSS_LAND.x, 0, BOSS_LAND.z, 0, 'idle'); boss.state = 'idleWait'; beginDuel(0.6); return; }
  boss.place(BOSS_WATCH.x, TERRACE_Y, BOSS_WATCH.z, 0, 'idle');
  boss.state = 'scripted'; boss.f.play('shout', { fade: 0.2, root: false, speed: 1.2 });
  const W = new THREE.Vector3(BOSS_WATCH.x, TERRACE_Y, BOSS_WATCH.z);
  const head = (o = new THREE.Vector3()) => boss.f.bonePos('Head', o);
  playCine([
    // 1: his face, close, as he raises Tai'e at the head of the stair — the light shaft behind him
    { d: 1.15, fov: 24, cam: (t, k) => { head(_cl); look(0, _cp.set(_cl.x + 0.75 - 0.25 * k, _cl.y - 0.15, _cl.z + 1.55 - 0.3 * k), _cl.add(_cq.set(0, -0.05, 0))); } },
    // 2: from the foot of the stair looking up: he springs off the terrace (slow motion from here)
    { d: 0.8, fov: 44, start: () => { boss.leapTo(BOSS_LAND, 1.3); atmos.shaftTo(0); slowmo(0.35, 1.6); audio.play('swing_heavy', { volume: 1, pitch: 0.5 }); },
      cam: (t, k) => look(0, _cp.set(W.x - 2.2, 1.0, W.z + 16), _cl.copy(boss.pos).add(_cq.set(0, 1.4, 0))) },
    // 3: alongside him in the air, on his face, the yard turning below
    { d: 1.0, fov: 34, soft: 12, cam: (t, k) => { head(_cl); const f = fwdOf(boss.f.yaw); look(0, _cp.copy(_cl).addScaledVector(f, 2.2).add(_cq.set(1.4, -0.3, 0)), _cl); } },
    // 4: the landing, low and close in front of him: the snow bursts, he lifts his head to Jing Ke
    { d: 1.35, fov: 32, cam: (t, k) => { head(_cl); look(0, _cp.set(BOSS_LAND.x + 1.0 - 0.3 * k, 0.55 + 0.35 * k, BOSS_LAND.z + 2.8 - 0.4 * k), _cl.setY(Math.max(1.1, _cl.y - 0.1))); } },
  ]);
}
function beginDuel(delay = 1.2) {
  G.dragonT = 7;                                  // the dragon's one charge comes a few seconds into the duel
  setTimeout(() => {
    ui.card_('始 皇 帝', 'name', 3.2, '一 人 · 战 一 帝 一 龙');
    ui.showBoss(true); boss.state = 'chase'; boss.targetable = true; boss.cool = 1.4;
    objective('斩 始 皇 · 屠 祖 龙');
  }, delay * 1000);
}

// ------------------------------------------------------------------ the dragon fights: from the first wave it strikes from
// the sky; in the duel it can be cut down — when it crashes after a skim (龙首坠地) or hovers low to breathe fire.
function dragonFall() {
  G.dragonDown = 0; G.breath = null; dragon.breathing = false; dragon.hover = null; G.dragonSkim = false;
  slowmo(0.25, 1.2); G.flash = 0.4; G.radial = 1.4; audio.play('dragon_roar', { volume: 1, pitch: 0.7 }); audio.play('thunder', { volume: 0.8 });
  ui.card_('祖 龙 · 陨', 'name', 3, '坠 入 云 海');
  const h = dragon.head.clone(), out = h.clone().setY(0).normalize();
  if (!isFinite(out.x)) out.set(0, 0, -1);
  dragon.fly([h.clone().add(new THREE.Vector3(0, 10, 0)), h.clone().addScaledVector(out, 40).setY(18), h.clone().addScaledVector(out, 80).setY(-40), h.clone().addScaledVector(out, 90).setY(-120)], 26,
    { onEnd: () => dragon.show(false) });
  setTimeout(() => { if (!boss.dead && boss.phase < 3 && boss.state !== 'attack') boss.enrage(); }, 1500);
}
const dragonIdle = () => (dragon.mode === 'orbit' || !dragon.path) && !G.breath && !(G.dragonDown > 0);
function dragonInterval() {
  if (G.wave === 1) return rand(14, 18);
  if (G.wave === 2) return rand(10, 13);
  if (G.wave === 3) return rand(13, 16);
  if (G.wave === 4) return rand(3.2, 4.6);           // alone with the dragon: it is the whole fight
  return boss.phase >= 3 ? rand(7, 9) : rand(10, 13);               // in the duel it harries from the sky; he is the fight
}
// ------------------------------------------------------------------ the dragon's attacks
const YC = new THREE.Vector3(0, 0, 1);       // yard centre
function clampYard(p, m = 0.5) { p.x = THREE.MathUtils.clamp(p.x, YARD.bounds.minX + m, YARD.bounds.maxX - m); p.z = THREE.MathUtils.clamp(p.z, YARD.bounds.minZ + m, YARD.bounds.maxZ - m); return p; }
// the first time the dragon shows each attack, a close-up of it (Jing Ke is safe while it plays)
// 天雷 close-ups: the first time a two-shot hero sequence (low under the hovering dragon, then its face full of lightning);
// after that a quick look at its jaws every other cast
const _th = new THREE.Vector3(), _tq = new THREE.Vector3(), _hv = new THREE.Vector3(), _dv = new THREE.Vector3(), _dw = new THREE.Vector3(), _dq = new THREE.Vector3();
function thunderCam() {
  if (cine) return;
  G.thunderCams = (G.thunderCams || 0) + 1;
  const side = new THREE.Vector3(), faceShot = (t, k) => {
    const h = dragon.head, f = dragon.forward(_cq); side.set(f.z, 0, -f.x).normalize();
    look(0, _cp.copy(h).addScaledVector(f, 9 - k * 2).addScaledVector(side, 3.5).add(new THREE.Vector3(0, -1.2, 0)), _cl.copy(h).addScaledVector(f, 1.5));
  };
  // one hero shot from under Jing Ke up at the hanging dragon (the face close-ups showed only a horn and the glow)
  if (G.thunderCams === 1) playCine([
    { d: 1.6, fov: 54, cam: (t, k) => look(0, _cp.copy(player.pos).add(_cq.set(2.2, 1.0 + k * 0.3, 3.5)), _cl.copy(dragon.head).add(_cq.set(0, -4, 0))) },
  ]);
}
function dragonCam(kind, d = 1.8) {
  G.seen = G.seen || {};
  if (G.seen[kind] || cine) return; G.seen[kind] = true;
  const side = new THREE.Vector3();
  playCine([{ d, fov: 44, soft: 7, cam: () => {
    const h = dragon.head, f = dragon.forward(_cq); side.set(f.z, 0, -f.x).normalize();
    look(0, _cp.copy(h).addScaledVector(f, -5).addScaledVector(side, 7).add(new THREE.Vector3(0, 2.5, 0)), _cl.copy(h).addScaledVector(f, 4)); } }]);
}
const lightningHit = (r = 1.9, dmg = 14) => p => {
  audio.play('thunder', { volume: 0.7, pitch: rand(0.9, 1.15) }); camRig.trauma = Math.min(1, camRig.trauma + 0.25); G.flash = Math.max(G.flash, 0.04);
  if (horizDist(player.pos, p) < r && player.iframes <= 0) player.takeHit({ dmg, dir: player.pos.clone().sub(p).setY(0).normalize(), heavy: true, unblockable: true });
};
const spineFront = () => dragon.spine.slice(0, Math.floor(dragon.spine.length * 0.7));
function dragonAttack(force) {
  const pool = G.wave <= 1 || G.wave === 3 ? ['rain'] : G.wave === 2 ? ['rain', 'skim']
    : G.wave === 5 ? (G.duelCharged ? ['thunder', 'storm', 'thunderline', 'rain', 'thunder', 'breath'] : ['charge'])
    : ['charge', 'storm', 'vidstrike', 'charge', 'coil', 'charge', 'rear', 'vidstrike', 'thunder', 'charge', 'skim'];
  const kind = force || pool[Math.floor(Math.random() * pool.length)];
  if (G.wave === 5 && kind === 'charge') G.duelCharged = true;
  if (kind === 'vidstrike') { vidStrike(); return; }
  if (G.wave >= 4) skills.arcs(spineFront, 3.2, 2.2);          // the storm crawls over its scales before every move
  // 龙撞: it lines up in front of Jing Ke, holds a breath, then comes at him flat over the snow at 78 m/s — stand there and
  // it runs you down; it overshoots, ploughs into the yard behind you and lies there stunned. A car crash, not a glide.
  if (kind === 'charge') {
    boss.cool = Math.max(boss.cool, 3.2);
    const P = aimAt(), gy = groundAt(P.x, P.z);
    // across the frame, like a car past the lens: from one side of the shot, a little in front of Jing Ke, to the other
    const cf = camera.getWorldDirection(new THREE.Vector3()).setY(0).normalize(), side = Math.random() < 0.5 ? 1 : -1;
    const dir = new THREE.Vector3(-cf.z, 0, cf.x).multiplyScalar(side).addScaledVector(cf, -0.25).normalize();
    const start = clampYard(P.clone().addScaledVector(dir, -34), -22).setY(gy + 3.0);
    const end = clampYard(P.clone().addScaledVector(dir, 16), 2).setY(gy + 1.5);
    const skid = clampYard(end.clone().addScaledVector(dir, 6), 1).setY(gy + 1.1);
    dragon.fly([start.clone().addScaledVector(dir, -12).add(new THREE.Vector3(0, 12, 0)), start], 36, { onEnd: () => {
      dragon.hover = start.clone();
      audio.play('dragon_roar', { volume: 1, pitch: 0.9 }); camRig.trauma = Math.min(1, camRig.trauma + 0.4);
      fx.glint(dragon.head.clone(), 3, 0.5, 0xffd890);
      skills.warnBand(start.clone().setY(gy), end.clone().setY(gy), 5.2, 0.75, null, new THREE.Color(1.8, 0.5, 0.15));
      setTimeout(() => {
        if (dragonFoe.dead) return;
        dragon.hover = null; G.lockHold = 1.6; G.dragonSkim = true; G.dragonRush = gy;
        audio.play('dragon_flyby', { volume: 1, pitch: 1.25 }); audio.play('swing_heavy', { volume: 1, pitch: 0.45 });
        const passAt = start.distanceTo(P) / (start.distanceTo(P) + P.distanceTo(end));
        dragon.fly([P.clone().setY(gy + 1.9), end], 78, { events: [
          { at: Math.max(0, passAt - 0.07), fn: () => { slowmo(0.25, 0.32); G.radial = 1.8; G.aberr = 1.6; camRig.trauma = 1; camRig.fovPunch = 9; audio.play('dragon_roar', { volume: 0.8, pitch: 1.1 }); } }],
          onEnd: () => dragon.fly([skid], 18, { onEnd: () => {
            // 撞: it hits the snow head first
            G.dragonSkim = false; G.dragonRush = null;
            const at = dragon.head.clone().setY(gy);
            fx.shockwave(at, 8, 0.7, new THREE.Color(1.5, 1.2, 0.8)); snowBurst(at, 4, 180); fx.dust(at, 3.5, 50); embers(at, 60, GOLD);
            audio.play('meteor_impact', { volume: 1 }); audio.play('boss_land', { volume: 1, pitch: 0.8 });
            camRig.trauma = 1; G.radial = 1.2; G.flash = Math.max(G.flash, 0.05);
            if (horizDist(player.pos, at) < 3.5 && player.iframes <= 0) player.takeHit({ dmg: 16, dir: player.pos.clone().sub(at).setY(0).normalize(), heavy: true, unblockable: true });
            G.dragonDown = G.wave === 5 ? 1.6 : 3.6; G.downId = (G.downId || 0) + 1; dragon.hover = dragon.head.clone().setY(gy + 1.2);            // it lies there: cut it
          } }) });
      }, 750);
    } });
    return;
  }
  // (after 亢金龙) 盘龙: down out of the sky into a ring round Jing Ke, then it rears up and strikes
  if (kind === 'coil') {
    boss.cool = Math.max(boss.cool, 3.5);
    const c = clampYard(aimAt(), 3), R = 13, gy = groundAt(c.x, c.z);
    const a0 = Math.atan2(dragon.head.x - c.x, dragon.head.z - c.z);
    const ring = [];
    for (let i = 0; i <= 12; i++) { const a = a0 - i / 12 * Math.PI * 2.15; ring.push(new THREE.Vector3(c.x + Math.sin(a) * R, gy + 2.4 + Math.sin(i * 1.3) * 0.5, c.z + Math.cos(a) * R)); }
    const entry = ring[0].clone().add(new THREE.Vector3(Math.sin(a0) * 22, 24, Math.cos(a0) * 22));
    dragon.fly([entry, ...ring], 30, { events: [
      { at: 0.12, fn: () => { audio.play('dragon_flyby', { volume: 1 }); } },
      { at: 0.3, fn: () => { G.dragonSkim = true; audio.play('dragon_roar', { volume: 0.9, pitch: 0.85 }); } }],
      onEnd: () => { G.dragonSkim = false; rearAndStrike(); } });
    return;
  }
  // 腾身: in low over the snow straight at Jing Ke, then up on its tail in front of him, and down
  if (kind === 'rear') {
    boss.cool = Math.max(boss.cool, 3);
    const P = aimAt(), a = rand(0, Math.PI * 2), d = new THREE.Vector3(Math.sin(a), 0, Math.cos(a));
    const far = clampYard(P.clone().addScaledVector(d, 30), -14).setY(groundAt(P.x, P.z) + 22), near = clampYard(P.clone().addScaledVector(d, 7), 2).setY(groundAt(P.x, P.z) + 2.6);
    dragon.fly([far, P.clone().addScaledVector(d, 16).setY(near.y + 1), near], 32, { events: [{ at: 0.4, fn: () => { G.dragonSkim = true; audio.play('dragon_flyby', { volume: 1 }); } }],
      onEnd: () => { G.dragonSkim = false; rearAndStrike(); } });
    return;
  }
  // 雷暴: it climbs and hangs nearly upright in the storm, and lightning rains on the whole yard for seconds on end
  if (kind === 'storm') {
    boss.cool = Math.max(boss.cool, 4);
    const P = aimAt(), H = new THREE.Vector3(THREE.MathUtils.clamp(P.x * 0.4, -7, 7), P.y + 24, THREE.MathUtils.clamp(P.z - 12, -22, 2));
    dragon.fly([H.clone().add(new THREE.Vector3(rand(-12, 12), -12, 14)), H.clone().add(new THREE.Vector3(0, -9, 1)), H], 26, { onEnd: () => {
      G.thunderHover = { p: H.clone(), t: 0, dur: 8 }; dragon.charging = true;
      skills.arcs(spineFront, 8, 3.4); skills.arcs(spineFront, 8, 2.4);
      audio.play('dragon_roar', { volume: 1, pitch: 0.7 }); audio.play('thunder', { volume: 1, pitch: 0.6 });
      atmos.strike(H.clone().add(new THREE.Vector3(0, 70, 0)), H.clone(), 2);
      thunderCam();
      let n = 0;
      const rain = () => {
        if (!G.thunderHover || dragonFoe.dead) return; n++;
        const p = n % 4 === 0 ? aimAt() : clampWalk(aimAt().add(new THREE.Vector3(rand(-13, 13), 0, rand(-11, 11))), 1);
        skills.strike(p.setY(groundAt(p.x, p.z)), { warn: 0.65, r: 2.0, onHit: lightningHit(2.0, 12) });
        if (n % 5 === 0) atmos.strike(p.clone().add(new THREE.Vector3(rand(-30, 30), 90, rand(-40, -20))), p.clone().add(new THREE.Vector3(rand(-30, 30), -10, rand(-50, -30))), 1.4);
        if (n < 28) setTimeout(rain, 190 + rand(0, 110));
      };
      setTimeout(rain, cine ? 2300 : 600);
    } });
    return;
  }
  if (kind === 'thunder') {
    // 天雷: it climbs over the yard and hangs there in the storm, swaying; lightning gathers in its jaws and crawls over
    // its scales, it roars, and then it hurls bolts down out of its own body at Jing Ke, again and again
    boss.cool = Math.max(boss.cool, 3.2);
    const P = aimAt(), H = new THREE.Vector3(THREE.MathUtils.clamp(P.x * 0.5, -8, 8), P.y + 17, THREE.MathUtils.clamp(P.z - 9, -20, 4));
    dragon.fly([H.clone().add(new THREE.Vector3(rand(-14, 14), 12, -16)), H], 30, { onEnd: () => {
      G.thunderHover = { p: H.clone(), t: 0, dur: 5.2 }; dragon.charging = true;
      skills.arcs(spineFront, 5, 3.2); skills.arcs(spineFront, 5, 2.2);
      atmos.strike(H.clone().add(new THREE.Vector3(0, 70, 0)), H.clone(), 1.8);              // the storm feeds it
      audio.play('thunder', { volume: 0.9, pitch: 0.7 }); audio.play('dragon_roar', { volume: 1, pitch: 0.75 });
      fx.light(H.clone(), 0x9fc4ff, 90, 1.0, 40);
      thunderCam();
      const n = boss.phase >= 3 ? 9 : 7, t0 = cine ? 2300 : 900;
      for (let i = 0; i < n; i++) setTimeout(() => {
        if (dragonFoe.dead) return;
        dragon.charging = i < n - 1;
        const p = i % 3 === 0 ? aimAt() : clampWalk(aimAt().add(new THREE.Vector3(rand(-5, 5), 0, rand(-5, 5))), 1);
        const body = () => i % 2 ? dragon.mouth(new THREE.Vector3()) : dragon.spine[Math.floor(rand(4, dragon.spine.length * 0.45))].clone();
        skills.strike(p.setY(groundAt(p.x, p.z)), { warn: 0.8, r: 1.9, onHit: lightningHit(1.9, 13), from: body });
      }, t0 + i * 300);
    } });
    return;
  }
  if (kind === 'thunderline') {
    // 雷龙吟: low at the edge of the yard, it bellows a line of lightning that marches straight through Jing Ke
    const side = Math.random() < 0.5 ? -1 : 1, hover = new THREE.Vector3(side * 14, 8, rand(-8, 6));
    dragon.fly([hover.clone().add(new THREE.Vector3(side * 14, 14, 0)), hover], 30, { onEnd: () => {
      dragon.hover = hover.clone(); G.breathLinger = 2.6;
      audio.play('dragon_roar', { volume: 1, pitch: 0.7 }); dragonCam('thunderline', 1.2);
      const a = hover.clone().setY(0), dir = player.pos.clone().sub(a).setY(0).normalize();
      for (let i = 0; i < 12; i++) {
        const p = a.clone().addScaledVector(dir, 2.5 + i * 2.2);
        if (p.x < YARD.bounds.minX - 1 || p.x > YARD.bounds.maxX + 1 || p.z < YARD.bounds.minZ - 1 || p.z > YARD.bounds.maxZ + 1) continue;
        setTimeout(() => skills.strike(p, { warn: 0.55, r: 1.7, onHit: lightningHit(1.7, 12) }), 400 + i * 110);
      }
    } });
    return;
  }
  boss.cool = Math.max(boss.cool, 1.6);
  if (kind === 'skim') {
    // 龙卷: a line across the yard through where Jing Ke stands; the dragon comes down out of the sky and skims it
    const ang = rand(0, Math.PI * 2), dir = new THREE.Vector3(Math.sin(ang), 0, Math.cos(ang));
    const p = aimAt().setY(0);
    const a = p.clone().addScaledVector(dir, -18), b = p.clone().addScaledVector(dir, 18);
    const stage = a.clone().addScaledVector(dir, -34).setY(30);
    dragon.fly([stage], 34, { onEnd: () => {
      const t = 36 / 34 * 1.15;
      skills.warnBand(clampYard(a.clone(), -6), clampYard(b.clone(), -6), 4.6, t + 0.15, null);
      const crash = G.wave >= 4;
      // a crash must end inside the yard, where Jing Ke can reach the head
      const cb = clampYard(p.clone().addScaledVector(dir, 6), 2.5), cb2 = clampYard(cb.clone().addScaledVector(dir, 3), 2);
      const tail = crash ? [cb.clone().setY(2.1), cb2.setY(1.8)] : [b.clone().setY(2.5), b.clone().addScaledVector(dir, 30).setY(34)];
      dragon.fly([a.clone().setY(2.3), p.clone().setY(2.1), ...tail], 31, {
        events: [...(G.wave >= 4 ? [0.3, 0.38, 0.46, 0.54, 0.62].map(at => ({ at, fn: () => { const p = dragon.head.clone().setY(0); if (Math.abs(p.x) < 16 && p.z > -11 && p.z < 13) skills.strike(p, { warn: 0.4, r: 1.6, onHit: lightningHit(1.6, 10) }); } })) : []),
          { at: 0.05, fn: () => dragonCam('skim', 1.7) }, { at: 0.2, fn: () => { G.dragonSkim = true; audio.play('dragon_flyby', { volume: 1 }); audio.play('dragon_roar', { volume: 0.7, pitch: 0.9 }); } }, { at: crash ? 0.85 : 0.62, fn: () => { G.dragonSkim = false; } }],
        onEnd: () => {
          if (!crash) { dragon.orbit(G.orbit); return; }
          // 龙首坠地: it ploughs into the yard and lies stunned — cut its head
          G.dragonDown = 4.2; G.downId = (G.downId || 0) + 1; dragon.hover = dragon.head.clone().setY(1.9);
          const at = dragon.head.clone().setY(0);
          fx.shockwave(at, 6, 0.7, new THREE.Color(1.4, 1.0, 0.5)); snowBurst(at, 3, 200); audio.play('boss_land', { volume: 1 }); camRig.trauma = 1; G.radial = 1;
        } });
    } });
  } else if (kind === 'breath') {
    // 龙息: hover over the stair head, breathe a burning line across the yard
    const side = Math.random() < 0.5 ? -1 : 1;
    const hover = new THREE.Vector3(side * 6.5, 4.8, -12.5);
    const a = clampYard(aimAt().add(new THREE.Vector3(-side * 9, 0, rand(-3, 3))), 1), b = clampYard(aimAt().add(new THREE.Vector3(side * 9, 0, rand(-3, 3))), 1);
    dragon.fly([hover.clone().add(new THREE.Vector3(side * 20, 12, -10)), hover], 30, { onEnd: () => {
      dragon.hover = hover.clone(); dragon.breathing = false; dragonCam('breath', 1.25);
      skills.warnBand(a, b, 3.4, 1.3, () => {
        dragon.breathing = true; G.breath = { a, b, t: 0, dur: 1.1 };
        audio.play('fire_breath', { volume: 1 });
      });
    } });
  } else {
    // 龙炎雨: circling overhead, it spits fire on a ring of marks round Jing Ke
    dragon.fly([new THREE.Vector3(-20, 26, 6), new THREE.Vector3(0, 24, 18), new THREE.Vector3(20, 26, 4)], 26, { onEnd: () => dragon.orbit(G.orbit), events: [{ at: 0.3, fn: () => dragonCam('rain', 1.5) }] });
    const n = boss.phase >= 3 ? 7 : 5;
    for (let i = 0; i < n; i++) setTimeout(() => {
      const p = i === 0 ? aimAt() : clampWalk(aimAt().add(new THREE.Vector3(rand(-6, 6), 0, rand(-6, 6))), 1);
      p.y = groundAt(p.x, p.z);
      skills.warnCircle(p, 2.1, 1.25, () => lavaHit(p, 2.1, 16));
      setTimeout(() => { for (let k = 0; k < 14; k++) fx.add.emit(dragon.mouth(new THREE.Vector3()), p.clone().sub(dragon.head).normalize().multiplyScalar(rand(22, 30)).add(new THREE.Vector3(rand(-2, 2), rand(-2, 2), rand(-2, 2))),
        new THREE.Color(2.4, 0.9, 0.2), { size: rand(0.4, 1.0), life: 0.9, drag: 0.1, grav: -4, alpha: 0.9, grow: 0.8 }); }, 500);
    }, i * 260);
  }
}
G.orbit = { c: new THREE.Vector3(0, 30, -30), r: 46, y: 30, speed: 18, dir: 1 };
/** 雷殛 — rebuilt from a 10 s video-model reference, beat for beat (the times below are the video's):
 *  0-2 s  it hangs upright in an S, swaying, arcs crawling over it
 *  2-3 s  a ball of lightning gathers in its jaws
 *  3-3.5  it rears back and roars
 *  4-5 s  three bolts from its jaws onto the ground (warning rings first)
 *  5.5 s  it pulls up and coils
 *  6-7.5  it dives head first and skims flat over the ground, dust and arcs behind it
 *  7.5 s  its head ploughs into the ground: a ring of arcs, a shockwave, dust
 *  8-10 s it lies there (cut it)
 *  opts: { hover, from, to } to stage it (the trailer's side shot); otherwise placed round Jing Ke. */
function vidStrike(opts = {}) {
  const P = aimAt(), gy = groundAt(P.x, P.z);
  const side = new THREE.Vector3().subVectors(P, dragon.head).setY(0).normalize();
  const dir = opts.dir ? opts.dir.clone() : new THREE.Vector3(-side.z, 0, side.x);             // the skim crosses in front of Jing Ke
  const H = opts.hover ? opts.hover.clone() : clampYard(P.clone().addScaledVector(dir, -9).addScaledVector(side, -5), 2).setY(gy + 26);
  H.y = gy + dragon.standProfile().height;                                                 // the S stands on the ground
  const A = opts.from ? opts.from.clone() : clampYard(P.clone().addScaledVector(dir, -6), 1).setY(gy + 1.7);
  const B = opts.to ? opts.to.clone() : clampYard(P.clone().addScaledVector(dir, 12), 2).setY(gy + 1.4);
  const C = B.clone().addScaledVector(dir, 3.5).setY(B.y - 0.4);
  const SETTLE = opts.settle ?? 1.0;                                                   // a beat to settle into the S before the beats run
  const at = (t, fn) => setTimeout(() => { if (!dragonFoe.dead) fn(); }, (t + SETTLE) * 1000);
  boss.cool = Math.max(boss.cool, 5);
  // come in from below so the body hangs under the head (the upright S)
  // climb in an S so the body stands up under the head (a straight climb leaves it trailing flat behind)
  const sx = side.clone().multiplyScalar(-1);
  const up = H.y - gy, at_ = (k, h) => H.clone().addScaledVector(sx, k).setY(gy + h);
  const climb = opts.climb || [at_(38, 1.2), at_(10, 1.5), at_(-7, up * 0.3), at_(6, up * 0.55), at_(-4, up * 0.8), H];   // a tall double S standing on its tail
  dragon.fly(climb, 24, { onEnd: () => {
    G.thunderHover = { p: H.clone(), t: 0, dur: 99 }; dragon.charging = false;
    dragon.standAlive(H, dir);                                                            // stand up in the video's S, alive
    skills.arcs(spineFront, 5.6, 2.2);                                                     // 0-2: arcs crawling
    at(1.8, () => { dragon.charging = true; skills.arcs(spineFront, 3, 2.8); audio.play('thunder', { volume: 0.6, pitch: 0.6 }); });   // 2-3: the ball in its jaws
    at(3.0, () => { audio.play('dragon_roar', { volume: 1, pitch: 0.75 }); camRig.trauma = Math.min(1, camRig.trauma + 0.4);
      if (G.thunderHover) G.thunderHover.p.addScaledVector(dir, -1.2).y += 2.2; });    // 3: rears back, roars
    at(3.3, () => { if (G.thunderHover) G.thunderHover.p.addScaledVector(dir, 1.6).y -= 0.6; });  // then leans at where the bolts land, head turned to them
    const targets = opts.targets || [P.clone(), clampWalk(P.clone().addScaledVector(dir, 4).addScaledVector(side, 2), 1), clampWalk(P.clone().addScaledVector(dir, -4).addScaledVector(side, -2), 1)];
    targets.forEach((p, i) => at(3.4 + i * 0.3, () => skills.strike(p.setY(groundAt(p.x, p.z)), { warn: 0.6, r: 2.0, width: 0.24, branches: 8, haze: 4, onHit: lightningHit(2.0, 13), from: () => dragon.mouth(new THREE.Vector3()) })));   // 4-5: bolts
    at(4.8, () => { dragon.charging = false; });
    at(5.4, () => {                                                                                // 6-7.5: dive and skim
      G.thunderHover = null; dragon.hover = null; dragon.setPose(null);
      audio.play('dragon_flyby', { volume: 1, pitch: 1.1 });
      dragon.fly([A, B], opts.skimSpeed || 34, { events: [{ at: 0.25, fn: () => { G.dragonSkim = true; G.dragonRush = gy; } }],
        onEnd: () => dragon.fly([C], 20, { onEnd: () => {                                           // 7.5: the head ploughs in
          G.dragonSkim = false; G.dragonRush = null;
          const hit = dragon.head.clone().setY(gy);
          skills.bolt(hit, { from: hit.clone().add(new THREE.Vector3(0, 1.2, 0)), width: 0.12, branches: 0 });     // the ring of arcs on the ground
          for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; skills.bolt(hit.clone().add(new THREE.Vector3(Math.cos(a) * 2.5, 0, Math.sin(a) * 2.5)), { from: hit.clone().add(new THREE.Vector3(0, 0.4, 0)), width: 0.07, branches: 1, ground: false, life: 0.45 }); }
          fx.shockwave(hit, 7, 0.7, new THREE.Color(1.3, 1.7, 2.6)); fx.dust(hit, 4, 90); snowBurst(hit, 3.5, 200);
          audio.play('meteor_impact', { volume: 1 }); audio.play('thunder', { volume: 0.8, pitch: 0.9 });
          camRig.trauma = 1; G.radial = 1; G.flash = Math.max(G.flash, 0.05);
          if (horizDist(player.pos, hit) < 3.5 && player.iframes <= 0) player.takeHit({ dmg: 18, dir: player.pos.clone().sub(hit).setY(0).normalize(), heavy: true, unblockable: true });
          G.dragonDown = 3.2; G.downId = (G.downId || 0) + 1; dragon.hover = dragon.head.clone().setY(gy + 1.0);   // 8-10: it lies there
        } }) });
    });
  } });
}
/** The head rises straight up (the body hangs below it), holds crackling over Jing Ke, then drives down where he stood. */
function rearAndStrike() {
  const h = dragon.head.clone(), P = aimAt(), gy = groundAt(P.x, P.z);
  const up = h.clone().lerp(P, 0.25).setY(gy + 12);
  dragon.fly([h.clone().setY(gy + 6), up], 16, { onEnd: () => {
    dragon.hover = up.clone(); dragon.charging = true;
    audio.play('dragon_roar', { volume: 1, pitch: 0.75 });
    const at = aimAt().setY(groundAt(P.x, P.z));
    skills.warnCircle(at, 3.4, 0.85, null, new THREE.Color(0.6, 1.0, 2.2));
    setTimeout(() => {
      if (dragonFoe.dead) return;
      dragon.hover = null; dragon.charging = false;
      dragon.fly([at.clone().setY(at.y + 1.4)], 48, { onEnd: () => {
        dragonImpact(at);
        G.dragonDown = 2.4; G.downId = (G.downId || 0) + 1; dragon.hover = dragon.head.clone().setY(at.y + 1.6);     // its head lies there a moment: cut it
      } });
    }, 850);
  } });
}
function dragonImpact(at) {
  for (let i = 0; i < 3; i++) skills.bolt(at.clone().add(new THREE.Vector3(rand(-2.5, 2.5), 0, rand(-2.5, 2.5))),
    { from: dragon.mouth(new THREE.Vector3()).add(new THREE.Vector3(rand(-1, 1), rand(0, 2.5), rand(-1, 1))), width: 0.2, branches: 3, ground: i === 0 });
  for (let i = 0; i < 2; i++) skills.bolt(at.clone().add(new THREE.Vector3(rand(-7, 7), 0, rand(-7, 7))), { width: 0.24 });
  fx.shockwave(at, 6.5, 0.6, new THREE.Color(1.2, 1.6, 2.6)); snowBurst(at, 3, 220); fx.light(at.clone().setY(at.y + 2), 0xa8c8ff, 120, 0.4, 18);
  audio.play('thunder', { volume: 1 }); audio.play('boss_land', { volume: 0.9 }); camRig.trauma = 1; G.radial = 1; G.flash = Math.max(G.flash, 0.06);
  if (horizDist(player.pos, at) < 3.4 && player.iframes <= 0) player.takeHit({ dmg: 20, dir: player.pos.clone().sub(at).setY(0).normalize(), heavy: true, unblockable: true });
}
function lavaHit(p, r, dmg) {
  skills.lavaBurst(p, r);
  audio.play('boss_slam', { volume: 0.8, pitch: rand(0.8, 1.0) }); camRig.trauma = Math.min(1, camRig.trauma + 0.35);
  if (horizDist(player.pos, p) < r && player.iframes <= 0) player.takeHit({ dmg, dir: player.pos.clone().sub(p).setY(0).normalize(), heavy: true, unblockable: true });
}

// ------------------------------------------------------------------ feel
const _v = new THREE.Vector3(), _b = new THREE.Vector3(), _t = new THREE.Vector3();
function slowmo(k, dur) { G.slow = k; G.slowT = dur; }
function kick(dir, amt) { camRig.kickVel.addScaledVector(_v.copy(dir).setY(0).normalize(), amt); }
function snowBurst(p, r = 1.2, n = 60) {
  const c = new THREE.Color(0.95, 0.8, 0.78), y = (p.y || 0) + 0.1;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, rr = Math.random() * r;
    fx.alpha.emit(new THREE.Vector3(p.x + Math.cos(a) * rr, y, p.z + Math.sin(a) * rr), new THREE.Vector3(Math.cos(a) * rand(0.5, 3), rand(1, 4.5), Math.sin(a) * rand(0.5, 3)), c,
      { size: rand(0.05, 0.16), life: rand(0.6, 1.4), drag: 1.2, grav: -6, alpha: 0.85 });
  }
  fx.dust(p, r, 24);
}
function embers(p, n = 40, color = new THREE.Color(1.6, 0.6, 0.15)) {
  for (let i = 0; i < n; i++) fx.add.emit(p, new THREE.Vector3(rand(-1, 1), rand(0.5, 2.5), rand(-1, 1)).multiplyScalar(rand(1, 4)), color,
    { size: rand(0.02, 0.06), life: rand(0.4, 1.1), drag: 1.4, grav: -3 });
}
const GOLD = new THREE.Color(1.7, 1.2, 0.45), ICE = new THREE.Color(0.6, 1.2, 2.2);
const horizDist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

/** Every blow Jing Ke lands goes through here: sparks, hit-stop, shake, numbers, rage. */
function hitFeedback({ target, heavy, killed, dir, point, kind = '', big = false, ambush = false }) {
  if (ambush) { dmgNumber(point.clone().setY(point.y + 0.5), '破 影', 'h'); G.flash = Math.max(G.flash, 0.16); G.aberr = 1.4; G.radial = 1; slowmo(0.3, 0.25); skills.slashMark(point, new THREE.Color(1.4, 1.9, 3.0), 3.2); audio.play('gold_dash', { volume: 0.8, pitch: 0.8 }); big = true; }
  const onBoss = target === boss || target === dragonFoe;
  G.sparksThisFrame = (G.sparksThisFrame || 0) + 1;
  if (G.sparksThisFrame <= 2) fx.hitSpark(point, dir, heavy); else embers(point, 12);
  embers(point, heavy ? 40 : 18, onBoss ? GOLD : kind === 'ice' ? ICE : target?.kind === 'keeper' ? new THREE.Color(0.4, 1.0, 1.5) : undefined);
  if (G.sparksThisFrame <= 3) audio.play(onBoss || target?.kind === 'dragon' ? 'hit_armor' : heavy ? 'hit_heavy' : 'sword_impact', { volume: 0.85, pitch: rand(0.9, 1.1) * (heavy ? 0.85 : 1) });
  if (G.sparksThisFrame === 1 && (heavy || big)) skills.slashMark(point, onBoss ? new THREE.Color(2.6, 1.8, 0.7) : new THREE.Color(2.2, 2.3, 2.6), heavy ? 2.6 : 2.0);
  camRig.trauma = Math.min(1, camRig.trauma + (heavy ? 0.42 : 0.2)); camRig.fovPunch = heavy ? 4 : 2; kick(dir, heavy ? 2.2 : 1.0);
  // hit-stop only on big moments (Jing Ke's own swings never stall); the victim's own freeze sells the hit
  if (big) G.hitstop = Math.max(G.hitstop, 0.05);
  if (heavy) G.radial = Math.max(G.radial, 0.6);
  input.rumble(heavy ? 0.8 : 0.4, 0.5, heavy ? 160 : 90);
  if (navigator.vibrate && TOUCH) navigator.vibrate(heavy ? 30 : 12);
  G.combo++; G.comboT = 2.2;
  if (onBoss) dmgNumber(point, Math.round((target.lastDmg || 0) * 10), heavy ? 'h' : '');
  if (target === dragonFoe) { dragon.flashT = 0.12; embers(point, 30, new THREE.Color(2.4, 1.6, 0.5)); }
  else if (killed) dmgNumber(point, '斩', 'k');
  if (killed && !onBoss) {
    G.kills++;
    if (heavy) { G.flash = Math.max(G.flash, 0.1); G.aberr = 1; }
    const left = soldiers.filter(s => !s.dead).length;
    if (left === 0) { slowmo(0.18, 1.4); G.flash = 0.25; G.aberr = 1.4; }

  }
}
/** Damage a target from a skill (outside the sword sweep). */
function skillHit(e, { dmg, dir, kb = 3, launch = 0, heavy = true, kind = '', freeze = 0 }) {
  if (e.dead || !e.targetable) return;
  const res = e.takeHit({ dmg, dir, kb, launch, heavy, from: player });
  if (freeze && e.f && e.f.frozen !== undefined) { e.f.frozen = Math.max(e.f.frozen, e === boss ? freeze * 0.35 : freeze); e.f.flash(0x9fe0ff, freeze, 0.9); }
  player.rage = Math.min(player.maxRage, player.rage + (res?.killed ? 8 : 3));
  hitFeedback({ target: e, heavy, killed: res?.killed, dir, point: e.chest(), kind });
}
const enemiesNow = () => { const l = soldiers.filter(s => !s.dead && !s.gone && s.targetable); if (boss.targetable && !boss.dead) l.push(boss); if (dragonFoe.targetable) l.push(dragonFoe); return l; };

function drain() {
  G.sparksThisFrame = 0;
  for (const e of player.events.splice(0)) {
    if (e.type === 'hit') hitFeedback(e);
    else if (e.type === 'stealthStart') {
      tutEvent('skill3');
      decoy.mixer.stopAllAction(); decoy.pos.copy(e.pos); decoy.yaw = e.yaw; decoy.timeScale = 1;
      if (e.clip && decoy.actions[e.clip]) decoy.play(e.clip, { from: e.time, fade: 0.0001, root: false, loop: true }); decoy.update(0.001); decoy.timeScale = 0;
      decoy.root.visible = true; decoyFoe.alive = true;
      shadowPuff(e.pos, 90); fx.shockwave(e.pos, 3.2, 0.4, new THREE.Color(0.5, 0.7, 1.6));
      audio.play('ice_erupt', { volume: 0.4, pitch: 1.6 }); G.radial = 0.6; G.aberr = 0.8;
      fighterOpacity(player.f, 0.3); for (const m of player.f.meshes) m.material.emissive.setRGB(0.12, 0.3, 0.9);
    }
    else if (e.type === 'stealthEnd') {
      fighterOpacity(player.f, 1); for (const m of player.f.meshes) m.material.emissive.setRGB(0, 0, 0); shadowPuff(e.pos, e.ambush ? 50 : 30, new THREE.Color(0.6, 0.8, 1.8));
      setTimeout(() => popDecoy(false), e.ambush ? 500 : 0);
    }
    else if (e.type === 'roll') { tutEvent('roll'); for (let i = 0; i < 24; i++) fx.add.emit(player.pos.clone().add(new THREE.Vector3(rand(-0.4, 0.4), rand(0.2, 1.6), rand(-0.4, 0.4))), new THREE.Vector3(rand(-0.6, 0.6), rand(0, 1), rand(-0.6, 0.6)), new THREE.Color(0.8, 1.3, 2.2), { size: rand(0.02, 0.05), life: rand(0.25, 0.5), drag: 2, grav: 0 }); }
    else if (e.type === 'wave') {
      const p = player.f.pos.clone().addScaledVector(new THREE.Vector3(Math.sin(player.f.yaw), 0, Math.cos(player.f.yaw)), e.def.rage ? 0 : 1.4);
      fx.shockwave(p, e.def.wave, 0.7, new THREE.Color(1.2, 1.4, 2.0));
      snowBurst(p, e.def.wave * 0.5, e.def.rage ? 220 : 90); embers(p, e.def.rage ? 120 : 40);
      if (e.def.rage) { skills.lavaBurst(p, 3.2, { light: false }); for (let i = 0; i < 6; i++) skills.slashMark(p.clone().add(new THREE.Vector3(rand(-3, 3), rand(0.6, 2), rand(-3, 3))), new THREE.Color(2.4, 1.0, 1.4), 3); }
      audio.play('bull_slam', { volume: 1 }); audio.play('boss_slam', { volume: 0.7 });
      camRig.trauma = 1; camRig.fovPunch = 7; G.flash = e.def.rage ? 0.5 : 0.18; G.aberr = 1.6; G.radial = 1;
      if (e.def.rage) slowmo(0.25, 0.7);
      fx.light(p.clone().setY(p.y + 1), 0xffc0a0, e.def.rage ? 120 : 50, 0.5, 22);
    } else if (e.type === 'skill' && e.name === 'ice') {
      tutEvent('skill1');
      // 易水寒: the crescent of ice runs out ahead; everyone it reaches is struck and frozen
      const w = skills.iceWave(e.pos, e.yaw);
      audio.play('swing_heavy', { volume: 0.8, pitch: 0.9 }); audio.play('ice_erupt', { volume: 1 });
      camRig.trauma = Math.min(1, camRig.trauma + 0.5); G.radial = 0.7; G.aberr = 1;
      for (const en of enemiesNow()) {
        _v.set(en.pos.x - e.pos.x, 0, en.pos.z - e.pos.z);
        const d = _v.dot(w.fw), lat = Math.abs(_v.dot(w.rt));
        if (d > 0.3 && d < w.range + 0.8 && lat < d * w.spread + 1.0) {
          const dir = w.fw.clone();
          setTimeout(() => skillHit(en, { dmg: 2.4, dir, kb: 2, launch: en.kind === 'keeper' ? 0 : 5, kind: 'ice', freeze: 1.4 }), d * 35);
        }
      }
    } else if (e.type === 'dashStart') {
      tutEvent('skill2'); afterimages(e.from, e.to, player.f.yaw);
      audio.play('gold_dash', { volume: 1 });
      G.radial = 0.9;
      skills.goldDash(e.from, e.to, () => {
        audio.play('hit_heavy', { volume: 1, pitch: 0.8 }); camRig.trauma = Math.min(1, camRig.trauma + 0.6); G.flash = Math.max(G.flash, 0.12);
        const ab = e.to.clone().sub(e.from), L = ab.length(); ab.normalize();
        for (const en of enemiesNow()) {
          _v.set(en.pos.x - e.from.x, 0, en.pos.z - e.from.z);
          const u = THREE.MathUtils.clamp(_v.dot(ab), 0, L), dd = _v.clone().sub(ab.clone().multiplyScalar(u)).length();
          if (dd < 1.6 + en.radius) skillHit(en, { dmg: 3.2, dir: ab.clone(), kb: 4, launch: 3, kind: 'gold' });
        }
      });
    } else if (e.type === 'ultStart') {
      tutEvent('ult');
      skills.windStorm(() => player.pos, 2.5);
      audio.play('wind_storm', { volume: 1 }); audio.play('swing_heavy', { volume: 0.8, pitch: 0.7 });
      slowmo(0.35, 0.35); G.flash = 0.3; G.radial = 1.2; ui.card_('风 萧 萧', 'name', 1.8, '壮 士 一 去 兮');
    } else if (e.type === 'ultTick') {
      for (const en of enemiesNow()) if (horizDist(en.pos, e.pos) < 4.8 + en.radius) {
        const dir = _v.set(en.pos.x - e.pos.x, 0, en.pos.z - e.pos.z).normalize().clone();
        skillHit(en, { dmg: 0.8, dir, kb: 1.2, heavy: false, kind: 'wind' });
      }
      audio.play('swing_light', { volume: 0.5, pitch: rand(1.2, 1.6) });
    } else if (e.type === 'hurt') {
      G.lastHurt = G.time;
      fx.bloodHit(player.f.bonePos('Spine2'), e.dir, e.heavy); G.hurt = 1; G.hitstop = Math.max(G.hitstop, e.heavy ? 0.09 : 0.05);
      audio.play('player_hurt', { volume: 0.9 }); camRig.trauma = Math.min(1, camRig.trauma + (e.heavy ? 0.7 : 0.35)); G.combo = 0;
      if (navigator.vibrate && TOUCH) navigator.vibrate(60);
    } else if (e.type === 'dead' && (G.lives ?? 3) > 1) {
      // 三条命: he goes down, then rises in a burst of cold light that throws everyone back
      G.lives = (G.lives ?? 3) - 1; setLives(); slowmo(0.35, 0.8); audio.play('player_death');
      setTimeout(() => {
        if (G.state !== 'fight') return;
        Object.assign(player, { dead: false, hp: player.maxHp, state: 'free', iframes: 2.6, stealth: null });
        player.f.play('idle', { loop: true, fade: 0.2 }); player.f.flash(0xa8dcff, 1.2, 0.8);
        fx.shockwave(player.pos.clone(), 7, 0.6, new THREE.Color(1.2, 1.6, 2.6)); snowBurst(player.pos, 3, 160); embers(player.chest ? player.chest() : player.pos, 80, ICE);
        audio.play('ice_erupt', { volume: 1 }); camRig.trauma = 0.7; G.radial = 1;
        ui.card_('天 意 未 绝', 'name', 2.2, `复 活 · 余 ${G.lives} 命`);
        for (const en of enemiesNow()) if (horizDist(en.pos, player.pos) < 7) skillHit(en, { dmg: 0.5, dir: en.pos.clone().sub(player.pos).setY(0).normalize(), kb: 6, launch: 3, kind: 'ice' });
      }, 1700);
    } else if (e.type === 'dead') {
      G.lives = 0; setLives();
      G.state = 'dead'; slowmo(0.3, 1.5); audio.setMusic('defeat'); audio.play('player_death');
      setTimeout(() => ui.card_('功 败 垂 成', 'death', 6, TOUCH ? '点 ⏭ 再 来' : '按 R 再 来'), 1400);
    }
  }
  for (const e of boss.events.splice(0)) {
    if (e.type === 'wave') {
      fx.shockwave(e.at, e.r, 0.8, new THREE.Color(1.6, 0.9, 0.4)); snowBurst(e.at, e.r * 0.45, 160); embers(e.at, 80, GOLD);
      skills.lavaBurst(e.at, Math.min(3, e.r * 0.45), { light: false });
      audio.play('bull_slam', { volume: 1 }); camRig.trauma = 1; camRig.fovPunch = 6; G.aberr = 1.2;
      if (player.pos.distanceTo(e.at) < e.r && player.iframes <= 0) player.takeHit({ dmg: e.dmg || 22, dir: player.pos.clone().sub(e.at).setY(0).normalize(), heavy: true, unblockable: true });
    } else if (e.type === 'tell') {
      if (e.unblockable) { fx.glint(boss.chest().setY(boss.pos.y + 2.1), 1.8, 0.4, 0xff4020);  }
      else fx.glint(boss.chest().setY(boss.pos.y + 1.9), 1.0, 0.25, 0xffe0a0);
    } else if (e.type === 'cast' && e.name === 'tianwei') {
      // 天威: a red seal under Jing Ke and a ring of will rolling over the whole yard from the emperor — it cannot be
      // rolled through; only 影遁 hides you from it
      const at = player.pos.clone().setY(groundAt(player.pos.x, player.pos.z));
      audio.play('bull_roar', { volume: 1, pitch: 0.55 }); camRig.trauma = Math.min(1, camRig.trauma + 0.5);
      fx.shockwave(boss.pos.clone(), 26, 0.9, new THREE.Color(2.4, 0.35, 0.15));
      skills.warnCircle(at, 2.6, 0.9, () => {
        audio.play('boss_slam', { volume: 1, pitch: 0.7 }); G.hurt = Math.max(G.hurt, 0.8); G.aberr = 1.2;
        fx.shockwave(at, 4, 0.5, new THREE.Color(2.4, 0.4, 0.15)); embers(at, 40, new THREE.Color(2.4, 0.5, 0.15));
        if (!player.stealth && !player.dead) { player.iframes = 0; player.takeHit({ dmg: boss.phase >= 3 ? 13 : 10, dir: player.pos.clone().sub(boss.pos).setY(0).normalize(), heavy: false, unblockable: true }); }
      }, new THREE.Color(2.4, 0.3, 0.1));
    } else if (e.type === 'cast' && e.name === 'swordwave') {
      // 剑气: one crescent along the ground (three in a fan in his second phase)
      const n = boss.phase >= 3 ? 3 : 1, base = Math.atan2(player.pos.x - boss.pos.x, player.pos.z - boss.pos.z);
      audio.play('swing_heavy', { volume: 1, pitch: 0.6 });
      for (let i = 0; i < n; i++) {
        const a = base + (i - (n - 1) / 2) * 0.32, dir = new THREE.Vector3(Math.sin(a), 0, Math.cos(a));
        skills.swordWave(boss.pos.clone(), dir, { speed: 22, range: 28,
          near: p => player.iframes <= 0 && horizDist(p, player.pos) < 1.3 && Math.abs(p.y - player.pos.y - 0.9) < 1.6,
          onHit: () => { player.takeHit({ dmg: 14, dir: dir.clone(), heavy: true }); audio.play('hit_heavy', { volume: 0.9 }); } });
      }
    } else if (e.type === 'cast' && e.name === 'fireball') {
      // 二阶段: a fan of fireballs off the point of Tai'e
      const b = boss.f.blade(), from = b ? b[1].clone() : boss.chest(), aim = aimAt(), n = boss.hp < boss.maxHp * 0.25 ? 5 : 3;
      const side = new THREE.Vector3(aim.z - boss.pos.z, 0, -(aim.x - boss.pos.x)).normalize();
      audio.play('fire_breath', { volume: 0.7, pitch: 1.3 }); fx.light(from.clone(), 0xff9040, 60, 0.3, 10);
      for (let i = 0; i < n; i++) {
        const off = (i - (n - 1) / 2) * 2.6, to = clampWalk(aim.clone().addScaledVector(side, off), 0.5);
        setTimeout(() => skills.fireball(from.clone(), to, { speed: 16 + i, glow: GLOW,
          near: p => player.iframes <= 0 && horizDist(p, player.pos) < 0.9 && Math.abs(p.y - player.pos.y - 1) < 1.3,
          onBurst: at => { audio.play('lava_burst', { volume: 0.6, pitch: rand(1.0, 1.2) }); camRig.trauma = Math.min(1, camRig.trauma + 0.3);
            if (horizDist(player.pos, at) < 1.9 && Math.abs(player.pos.y - at.y) < 1.5 && player.iframes <= 0) player.takeHit({ dmg: 14, dir: player.pos.clone().sub(at).setY(0).normalize(), heavy: true, unblockable: true }); } }), i * 90);
      }
    } else if (e.type === 'cast' && e.name === 'lava') {
      // 焚天: the ground cracks open under Jing Ke and round him
      const n = boss.phase >= 3 ? 6 : boss.phase === 2 ? 5 : 3;
      if (boss.phase < 2) say('秦王：「焚！」', 'vo_qin_fen', 1.2);
      for (let i = 0; i < n; i++) setTimeout(() => {
        const p = i === 0 ? aimAt() : clampWalk(aimAt().add(new THREE.Vector3(rand(-5, 5), 0, rand(-5, 5))), 1);
        p.y = groundAt(p.x, p.z); skills.warnCircle(p, 2.2, 1.15, () => lavaHit(p, 2.2, 18));
      }, i * 220);
      audio.play('rock_crack', { volume: 0.9, pitch: 0.6 });
    } else if (e.type === 'pillars') {
      const base = aimAt();
      [[0, 0], [2.4, 1.2], [-2.4, 1.2], [0, -2.6]].forEach(([dx, dz], i) => setTimeout(() => {
        const p = new THREE.Vector3(base.x + dx, 0, base.z + dz);
        fx.pillar(p, 1.5, 0.85, () => {
          audio.play('boss_slam', { volume: 0.6 }); camRig.trauma = Math.min(1, camRig.trauma + 0.4);
          if (horizDist(player.pos, p) < 1.6 && player.iframes <= 0) player.takeHit({ dmg: 16, dir: player.pos.clone().sub(p).setY(0).normalize(), heavy: true, unblockable: true });
        });
      }, i * 180));
    } else if (e.type === 'landed') {
      fx.shockwave(e.at, 8, 0.8, new THREE.Color(1.8, 1.0, 0.4)); snowBurst(e.at, 4, 240); embers(e.at, 160, GOLD); skills.lavaBurst(e.at, 3.2);
      audio.play('bull_slam', { volume: 1 }); audio.play('boss_slam', { volume: 1 }); camRig.trauma = 1; camRig.fovPunch = 8; G.flash = 0.35; G.aberr = 1.6; G.radial = 1.2;
      if (player.pos.distanceTo(e.at) < 4.5 && player.iframes <= 0) player.takeHit({ dmg: 10, dir: player.pos.clone().sub(e.at).setY(0).normalize(), heavy: true, unblockable: true });
      ground?.setWater(false, e.at);                         // where the emperor lands, the snow comes back
      beginDuel(0.5);
    } else if (e.type === 'summon' && false) {
      // 祖龙何在！ — the sky turns, the dragon comes up out of the cloud sea behind the hall
      say('秦王：「祖龙何在——！」', 'vo_qin_zulong', 2.8);
      audio.setMusic('niumo_phase2', { fade: 0.3 });
      atmos.setLook('storm');
      dragon.resetTrail(new THREE.Vector3(-24, -34, -74), new THREE.Vector3(0, 1, 0));
      dragon.fly([new THREE.Vector3(-24, -6, -74), new THREE.Vector3(-20, 22, -64), new THREE.Vector3(-8, 32, -48), new THREE.Vector3(8, 28, -30), new THREE.Vector3(28, 24, -14)], 24,
        { onEnd: () => dragon.orbit(G.orbit) });
      G.dragonT = 6;
      const B = boss.pos.clone(), bf = fwdOf(boss.f.yaw), br = new THREE.Vector3(bf.z, 0, -bf.x);
      playCine([
        // 1: low in front of the emperor, sword to the sky, lightning behind
        { d: 1.3, fov: 32, cam: (t, k) => look(0, _cp.copy(B).addScaledVector(bf, 2.6 - 0.3 * k).addScaledVector(br, 0.9).setY(0.45), _cl.copy(B).setY(1.9 + 0.4 * k)) },
        // 2: the dragon comes up out of the cloud sea — close on its head, travelling with it
        { d: 2.7, fov: 42, soft: 6, start: () => slowmo(0.75, 2.7), cam: () => {
          const h = dragon.head;
          look(0, _cp.set(h.x + 11, Math.max(h.y + 2.5, 0), h.z + 15), _cl.copy(h)); } },
        // 3: wide from behind Jing Ke: the emperor, the hall, the dragon over it all
        { d: 1.2, fov: 58, cam: (t, k) => look(0, _cp.copy(player.pos).add(new THREE.Vector3(1.2, 1.3 + k * 0.4, 4.6)), _cl.copy(boss.pos).lerp(dragon.head, 0.45)) },
      ]);
    } else if (e.type === 'summonRoar') {
      audio.play('bull_roar', { volume: 1, pitch: 0.45 }); camRig.trauma = 1; G.flash = 0.25;
      atmos.strike(new THREE.Vector3(-30, 160, -110), new THREE.Vector3(-8, 10, -70), 2.4);
      setTimeout(() => ui.card_('祖 龙', 'name', 3.4, '云 海 之 下 · 龙 醒 了'), 600);
    } else if (e.type === 'enrage') {
      // 二阶段: he swells, burns red-gold, and the sky turns to blood — close on his face as it happens
      atmos.setLook('night'); G.flash = 0.3; G.aberr = 1.6; G.bossForm = 0;      // 二阶段: night falls
      audio.play('bull_roar', { volume: 1, pitch: 0.6 }); audio.play('lava_burst', { volume: 0.8, pitch: 0.7 });
      setTimeout(() => say('秦王：「朕，即是天命！」', 'vo_qin_tianming', 2.8), 2700);    // after the 二阶段 card, not over it
      fx.shockwave(boss.pos.clone(), 6, 0.8, new THREE.Color(2.2, 0.7, 0.2)); embers(boss.chest(), 160, new THREE.Color(2.6, 0.8, 0.2));
      if (!cine) playCine([
        { d: 1.3, fov: 26, cam: (t, k) => { boss.f.bonePos('Head', _cl); const f = fwdOf(boss.f.yaw); look(0, _cp.copy(_cl).addScaledVector(f, 2.0 - 0.4 * k).add(_cq.set(0.6, -0.35 + 0.1 * k, 0)), _cl); } },
        { d: 1.2, fov: 44, cam: (t, k) => { const f = fwdOf(boss.f.yaw); look(0, _cp.copy(boss.pos).addScaledVector(f, 5.5).add(_cq.set(-1.5, 0.4, 0)), _cl.copy(boss.pos).add(_cq.set(0, 1.6 + 0.4 * k, 0))); } },
      ], () => ui.card_('二 阶 段', 'name', 2.4, '始 皇 · 天 怒 真 身'));
      else ui.card_('二 阶 段', 'name', 2.4, '始 皇 · 天 怒 真 身');
    } else if (e.type === 'stagger') {
      audio.play('stagger', { volume: 1 }); slowmo(0.4, 0.35);
    } else if (e.type === 'dying') {
      slowmo(0.15, 2.6); G.flash = 0.45; G.aberr = 2; G.radial = 1.5; audio.play('boss_death', { volume: 1 }); audio.setMusic('victory', { fade: 3 });
      embers(boss.chest(), 160, GOLD);
      say('荆轲：「图穷——匕见。」', 'vo_jk_tuqiong', 3);
      // the dragon screams and comes apart into gold over the cloud sea
      G.dragonDie = 0; dragon.fly([dragon.head.clone().add(new THREE.Vector3(0, 30, -20)), new THREE.Vector3(0, 70, -90)], 24);
    } else if (e.type === 'fallen') {
      G.state = 'victory'; G.dissolve = 0; atmos.setLook('dawn'); objective('');
      setTimeout(() => { ui.card_('风 萧 萧 兮 易 水 寒', 'victory', 9, '壮 士 一 去 兮 · 今 复 还'); sound.voice('vo_jk_yishui', { delay: 0.6 }); }, 1200);
      setTimeout(() => { if (G.state === 'victory') startRoam(); }, 7000);
    } else if (e.type === 'dmg') { boss.lastDmg = e.n; ui.addBossDamage(e.n); }
  }
}

// ------------------------------------------------------------------ 漫游: after the last fight, the altar is yours to walk
// The whole yard, the three tiers and the top terrace round the hall (a wall at the hall itself); the four kings back on
// their plinths as statues, dawn light, no enemies. Enter starts the fight over. (?roam jumps straight here.)
const ROAM_WALK = { minX: -26, maxX: 26, minZ: -71, maxZ: 13 };
function startRoam() {
  G.state = 'roam'; G.wave = 6; cine = null; document.body.classList.remove('cine');
  Object.assign(WALK, ROAM_WALK); arena.colliders = hall.colliders; useGround(YARD);
  soldiers.forEach(hideUnit); boss.targetable = false; boss.f.root.visible = false; boss.state = 'scripted';
  dragon.show(false); Object.assign(dragonFoe, { targetable: false, dead: true });
  for (const it of skills.items) it.burning = false;
  atmos.colossi.forEach(c => { c.visible = true; c.position.copy(c.userData.home.p); c.scale.setScalar(c.userData.home.s); c.rotation.y = c.userData.homeYaw ?? c.rotation.y; });
  statueWake(false); colEyes.forEach(c => { c.g.visible = false; });
  ui.showBoss(false); $('#dbar').classList.remove('on'); G.dbarOn = false;
  player.dead = false; player.hp = player.maxHp; player.state = 'free'; player.f.root.visible = true; player.f.play('idle', { loop: true });
  atmos.setLook('dawn'); atmos.shaftTo(0.25);
  objective('自 由 漫 游 · 走 进 祈 年 殿'); say('天 坛 已 是 你 的 —— 可 以 去 任 何 地 方。沿 正 中 台 阶 登 上 三 层 台 基，推 门 走 进 祈 年 殿。', null, 7);
  toast('自 由 漫 游', TOUCH ? '去 任 何 地 方 · 祈 年 殿 正 门 可 进 · ⏭ 再 战' : '去 任 何 地 方 · 祈 年 殿 正 门 可 进 · Enter 再 战', 6);
}

// ------------------------------------------------------------------ cold open
let blend = null;           // camera hand-off from the cold open to the game camera
const cold = new ColdOpen({ camera, player, dragon, fx, audio,
  onShake: k => { G.shake = Math.max(G.shake, k); },
  onLand: p => {
    fx.shockwave(p, 9, 0.9, new THREE.Color(1.8, 1.3, 0.6)); snowBurst(p, 5, 320); embers(p, 200, GOLD); skills.lavaBurst(p, 3.4);
    for (let i = 0; i < 5; i++) skills.slashMark(p.clone().add(new THREE.Vector3(rand(-2, 2), rand(0.6, 2.2), rand(-2, 2))), new THREE.Color(2.6, 2.0, 0.9), 3.2);
    audio.play('meteor_impact', { volume: 1 }); audio.play('title_slam', { volume: 1, delay: 0.05 });
    G.flash = 0.7; G.aberr = 2.2; G.radial = 1.6; G.shake = 1.2; slowmo(0.22, 0.45);
    $('#bigtitle').classList.remove('on'); void $('#bigtitle').offsetWidth; $('#bigtitle').classList.add('on');
    for (const s of soldiers.slice(0, GUARD.length)) { s.f.flash(0xff8a40, 0.8, 0.8); }
  },
  onHandoff: () => {
    blend = { t: 0, pos: camera.position.clone(), q: camera.quaternion.clone(), fov: camera.fov };
    camRig.initialized = false; camRig.yaw = Math.PI; camRig.pitch = 0.2;
    startFight(1);
  },
});

// ------------------------------------------------------------------ main loop
const clock = new THREE.Clock();
const splash = $('#splash');
splash.classList.add('ready');
// the title screen is the game itself: high over the cloud sea, the Temple of Heaven island, the four kings on their
// plinths, the palaces adrift — and the Ancestral Dragon circling behind it all. 开始 (or Enter) starts.
dragon.show(true); dragon.orbit({ c: new THREE.Vector3(0, 26, -44), r: 52, y: 30, speed: 15, dir: 1 });
$('#lives').style.opacity = '0';
async function begin() {
  if (G.state !== 'splash') return;
  input.buffer?.delete('skip'); input.buffer?.delete('pause');   // the Enter that started the game must not also skip / restart
  setTimeout(() => { input.buffer?.delete('skip'); }, 50);
  $('#lives').style.opacity = '';
  splash.style.transition = 'opacity .6s'; splash.classList.add('hide');
  try { await audio.unlock(); } catch {}
  try { await sound.unlock(); } catch {}
  if (TOUCH) { try { await document.documentElement.requestFullscreen?.(); } catch {} }     // either way up: portrait is played too
  if (Q.has('skip') || Q.has('wave') || Q.has('roam')) {
    const w = Q.get('wave');
    camRig.initialized = false; camRig.yaw = Math.PI;
    if (Q.has('roam')) { startFight(1); beats.length = 0; tut = null; $('#tut').classList.remove('on'); startRoam(); return; }
    startFight(w === 'jingang' ? 3 : w === 'dragon' ? 4 : w === 'boss' ? 5 : +w || 1);
  } else { G.state = 'cold'; ui.showHUD(false); cold.start(); }
}
const goBtn = splash.querySelector('.go');
goBtn.addEventListener('click', begin);
goBtn.addEventListener('touchend', e => { e.preventDefault(); begin(); });
addEventListener('keydown', e => { if (e.code === 'Enter' && G.state === 'splash') begin(); });
if (Q.has('auto')) begin();
// 巡游: a camera tour of the hall, nobody about. Only by link (?tour): kept off the title screen
const tourHide = document.createElement('style');
tourHide.textContent = 'body.touring #hud,body.touring #hp,body.touring #st,body.touring #skillbar,body.touring #lives,body.touring #obj,body.touring #tut,body.touring #keys,body.touring #toast,body.touring #subtitle,body.touring .card,body.touring #boss,body.touring #dbar,body.touring #kills,body.touring #dmgs,body.touring #touch{display:none!important}';
document.head.appendChild(tourHide);
const tourHidden = [];
const tour = createTour({ camera, canvas: renderer.domElement, atmos,
  onEnter() {
    G.state = 'tour'; document.body.classList.add('touring'); ui.showHUD(false); touch?.show(false);
    splash.style.transition = 'opacity .6s'; splash.classList.add('hide');
    renderer.domElement.style.touchAction = 'none';
    tourHidden.length = 0;
    for (const o of [player.f.root, boss.f.root, ...soldiers.map(s => s.f.root)]) if (o.visible) { tourHidden.push(o); o.visible = false; }
    dragon.show(false);
  },
  onExit(prevLook) {
    for (const o of tourHidden) o.visible = true;
    document.body.classList.remove('touring');
    atmos.setLook(Object.keys(LOOK).find(k => LOOK[k] === prevLook) ?? 'dusk');
    dragon.show(true); dragon.orbit({ c: new THREE.Vector3(0, 26, -44), r: 52, y: 30, speed: 15, dir: 1 });
    G.state = 'splash'; splash.classList.remove('hide');
  },
});
if (Q.has('tour')) tour.start(+Q.get('tour') || 0);
function restart() {
  if (G.state !== 'dead' && G.state !== 'victory' && G.state !== 'roam') return;
  const fromRoam = G.state === 'roam';
  if (fromRoam) { Object.assign(WALK, WALK0); arena.colliders = []; boss.f.root.visible = true; for (const m of boss.f.meshes) { m.material.opacity = 1; m.material.transparent = false; m.material.depthWrite = true; } if (boss.f.weapon) boss.f.weapon.visible = true; }
  const atBoss = G.wave >= 4 && !fromRoam;
  beats.length = 0; resetWorld();
  for (const n of nums) n.el.remove(); nums.length = 0;
  ui.card_('', 'area', 0.01);
  if (atBoss) { soldiers.forEach(hideUnit); startFight(4); } else startFight(1);
}
addEventListener('keydown', e => { if (e.code === 'KeyR') restart(); });
const PROF = { logic: 0, render: 0, n: 0 };
/** The side view of 雷殛 (the trailer and ?vid): a wide shot panning with the head; when it dives the camera eases (no cut)
 *  into a side medium shot running with the head, and ends on the head in profile as it lies there. */
function vidCam(t, cam) {
  if (cam.fov !== 45) { cam.fov = 45; cam.updateProjectionMatrix(); }
  const h = dragon.head;
  if (G.thunderHover) G._hov = true;
  G._cx = (G._cx ?? 4) + ((Math.max(-12, Math.min(12, h.x * 0.7)) - (G._cx ?? 4)) * 0.07);
  const wide = _vw.set(G._cx, 3.2, 48), wl = _vl.set(G._cx - 1, 13, -4);
  if (G._hov && !G.thunderHover) G._dk = Math.min(1, (G._dk || 0) + 1 / 60 / 1.6);
  const k = (G._dk || 0) ** 2 * (3 - 2 * (G._dk || 0));
  G._fp = (G._fp || h.clone()).lerp(h, 0.12);
  cam.position.lerpVectors(wide, _vt.set(G._fp.x + 3, 3.2, G._fp.z + 24), k);
  cam.lookAt(_vt2.lerpVectors(wl, _vt3.set(G._fp.x - 2, Math.max(1.8, G._fp.y * 0.6), G._fp.z), k));
}
const _vw = new THREE.Vector3(), _vl = new THREE.Vector3(), _vt = new THREE.Vector3(), _vt2 = new THREE.Vector3(), _vt3 = new THREE.Vector3();
window.__vidCam = vidCam;
// viewing links for checking the dragon: ?wave=dragon&pose (it stands in its S, the camera circling it) and
// ?wave=dragon&vid (雷殛 on a loop from the side, as in the video). Both wait until the dragon is up.
if (Q.has('pose') || Q.has('vid')) {
  const V3 = THREE.Vector3, iv = setInterval(() => {
    if (G.wave !== 4 || !dragon.visible || cine) return;
    clearInterval(iv);
    G.dragonT = 1e9; player.maxHp = player.hp = 1e9; player.f.root.visible = false;
    const st = document.createElement('style'); st.textContent = '#hud,#hp,#st,#skillbar,#lives,#obj,#tut,#keys,#toast,#subtitle,.card,#boss,#dbar,#kills,#dmgs{display:none!important}'; document.head.appendChild(st);
    const H = new V3(17, dragon.standProfile().height, -6), F = new V3(-1, 0, 0);
    if (Q.has('pose')) {
      dragon.path = null; dragon.head.copy(H); dragon.hover = H.clone(); G.thunderHover = null;
      const pose = dragon.standingS(H, F); dragon.trail.length = 0; pose.slice(1).forEach(p => dragon.trail.push(p.clone()));
      dragon.standAlive(H, F);
      const c = new V3(24, 12, -6);
      G.camPath = (t, cam) => { const a = t * 0.35 + 1.2, r = 34; cam.position.set(c.x + Math.cos(a) * r, 9 + Math.sin(t * 0.2) * 4, c.z + Math.sin(a) * r); cam.lookAt(c); };
    } else {
      const run = () => { G._dk = 0; G._hov = false; vidStrike({ hover: H, from: new V3(9, 1.8, -4), to: new V3(-19, 1.4, -4), dir: F, skimSpeed: 48,
        targets: [new V3(4, 0, 1), new V3(-1, 0, -3), new V3(9, 0, 4)] }); };
      G.camPath = vidCam;
      run(); setInterval(run, 17000);
    }
  }, 300);
}
window.__qin = { tour, vidStrike, dragonFoe, get cine() { return cine; }, perf, scene, PROF, post: { bloom, raysPass, finalPass, renderer }, pr: () => pixelRatio, atmos, arena, camera, G, player, boss, soldiers, camRig, dragon, skills, startFight, spawnWave2, bossLeap, dragonAttack, setSlow: slowmo, restart };

const KN = $('#kills .n'), KC = $('#kills .c');
const hudText = (el, t) => { if (el.textContent !== t) el.textContent = t; };
const _sun = new THREE.Vector3(), _lp = new THREE.Vector3(), _lt = new THREE.Vector3();
// frames are capped at 30 (?fps=60 / 120 lifts it): uncapped, a 120 Hz laptop screen has the GPU render four times
// as many frames and runs the fans flat out
const FPS_CAP = +Q.get('fps') || 30;
let lastFrameAt = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (!window.__rec && now - lastFrameAt < 1000 / FPS_CAP - 3) return;     // (the offline recorder steps time itself)
  lastFrameAt = now;
  const rawDt = clock.getDelta();
  adaptResolution(rawDt);
  const rdt = Math.min(rawDt, 1 / 20);
  if (G.slowT > 0) { G.slowT -= rdt; if (G.slowT <= 0) G.slow = 1; }
  let dt = rdt * (G.slowT > 0 ? G.slow : 1);
  if (G.hitstop > 0) { G.hitstop -= rdt; dt *= 0.04; }         // hit-stop: the world holds for a few frames on contact
  G.time += rdt;
  const tA = performance.now();
  input.update(rdt);
  for (let i = beats.length - 1; i >= 0; i--) if (G.time >= beats[i].at) { const b = beats.splice(i, 1)[0]; b.fn(); }
  if (input.take('skip', 1) && (G.state === 'dead' || G.state === 'victory' || G.state === 'roam')) restart();

  if (G.state === 'cold') {
    if (input.take('skip', 1) || input.take('pause', 1)) cold.skip();
    cold.update(dt);
    player.f.update(dt);
    for (const s of soldiers) if (!s.gone) s.update(dt, foeTarget(), director);
    boss.update(dt, foeTarget());
  } else if (G.state === 'splash') {
    // title shot: high over the island, drifting slowly; the dragon circles behind
    const t = G.time;
    camera.position.set(26 + Math.sin(t * 0.07) * 5, 33 + Math.sin(t * 0.11) * 1.5, 47 + Math.cos(t * 0.07) * 3);
    camera.lookAt(0, 14, -50);
    if (camera.fov !== 50) { camera.fov = 50; camera.updateProjectionMatrix(); }
  } else if (G.state === 'tour') {
    tour.update(rdt);
  } else if (G.state !== 'splash') {
    const live = soldiers.filter(s => !s.dead && !s.gone);
    const enemies = boss.targetable ? [...live, boss] : [...live];
    if (dragonFoe.targetable) enemies.push(dragonFoe);
    if ((G.state === 'fight' || G.state === 'roam') && !cine) player.update(dt, enemies);
    else player.f.update(dt);
    if (player.move && player.move !== G.lastMove) { G.lastMove = player.move; const k = player.move.key; tutEvent(k[0] === 'l' ? 'light' : (k === 'h1' || k === 'h2' || k === 'jump') ? 'heavy' : '-'); }
    if (player.speed > 2 && G.state === 'fight') tutEvent('move', rdt);
    for (const s of soldiers) if (!s.gone) s.update(dt, foeTarget(), director);
    boss.update(dt, foeTarget());
    if (G.bossEmote && boss.f.done) { G.bossEmote = false; if (boss.state === 'scripted' || boss.state === 'watch') { boss.state = 'watch'; boss.f.play('idle', { loop: true, root: false, fade: 0.3 }); } }
    separateAll([{ pos: player.pos, radius: 0.4, mass: 3, state: 'x' }, ...live, ...(boss.targetable ? [boss] : [])]);
    drain();
    if (G.state === 'fight') {
      const alive = soldiers.filter(s => !s.dead).length;
      if (G.wave === 1 && alive <= 3) spawnWave2();
      else if (G.wave === 2 && alive === 0 && G.slowT <= 0 && !cine) startJingang();
      else if (G.wave === 3 && alive === 0 && !G.leaps.length && G.slowT <= 0 && !cine) startDragon();
      else if (G.wave === 4 && dragonFoe.hp <= dragonFoe.maxHp * 0.25 && G.downHits.size >= 3 && !dragonFoe.dead && !cine && !G.beats.leap && !(G.dragonDown > 0)) { G.beats.leap = true; bossLeap(); }
      // the dragon joins in once he has called it
      // in the duel it only circles until his second phase, then it joins him (and still cannot be targeted)
      if (!dragonFoe.dead && dragon.visible && !boss.dead && boss.state !== 'summon' && boss.state !== 'leap' && !cine && (G.wave !== 5 || boss.state !== 'idleWait')) {
        G.dragonT -= dt;
        if (G.dragonT <= 0 && dragonIdle()) { dragonAttack(); G.dragonT = dragonInterval(); }
      }
    }
    // the dragon is solid: Jing Ke cannot stand in its coils — he is shoved out, and thrown clear when it moves past
    if (dragon.visible && !player.dead && G.state === 'fight') {
      const n = Math.floor(dragon.spine.length * 0.92), moving = !!dragon.path && dragon.speed !== 0;
      for (let i = 0; i < n; i += 2) {
        const sp = dragon.spine[i], dy = sp.y - player.pos.y;
        if (dy < -1.2 || dy > 3.4) continue;
        const R = i < 10 ? 3.0 : 2.5, dx = player.pos.x - sp.x, dz = player.pos.z - sp.z, d = Math.hypot(dx, dz);
        if (d >= R || d < 1e-4) continue;
        const push = (R - d) + (moving && dragon.path ? 0.25 : 0);
        player.f.pos.x += dx / d * push; player.f.pos.z += dz / d * push;
        if (moving && dragon.path && (G.bumpT ?? 0) <= 0) { G.bumpT = 0.6; camRig.trauma = Math.min(1, camRig.trauma + 0.35); audio.play('hit_armor', { volume: 0.6, pitch: 0.7 }); G.shove = { x: dx / d, z: dz / d, left: 2.2 }; }
      }
      // a short throw clear (spread over a few frames)
      if (G.shove && G.shove.left > 0) { const st = Math.min(G.shove.left, 14 * dt); player.f.pos.x += G.shove.x * st; player.f.pos.z += G.shove.z * st; G.shove.left -= st; }
      G.bumpT = (G.bumpT ?? 0) - dt;
      clampToArena(player.f.pos, arena, 0.4);
    }
    // dragon hazards
    if (G.dragonRush != null && dragon.visible) {
      const g = dragon.head.clone().setY(G.dragonRush);
      if ((G.rushN = (G.rushN || 0) + 1) % 2 === 0) fx.dust(g, 1.2, 3);
      for (let i = 0; i < 2; i++) fx.add.emit(g.clone().add(_v.set(rand(-1.2, 1.2), 0.2, rand(-1.2, 1.2))), new THREE.Vector3(rand(-2.5, 2.5), rand(2, 5), rand(-2.5, 2.5)),
        new THREE.Color(1.15, 1.2, 1.3), { size: rand(0.2, 0.5), life: rand(0.4, 0.8), drag: 1.5, grav: -6, alpha: 0.45, grow: 1.4 });
    }
    if (G.dragonSkim && player.iframes <= 0 && dragon.bodyDist(player.pos.clone().setY(player.pos.y + 1), 0.3) < 3.2)
      player.takeHit({ dmg: 24, dir: dragon.vel.clone().setY(0).normalize(), heavy: true, unblockable: true });
    if (G.breath) {
      const B = G.breath; B.t += dt; const k = Math.min(1, B.t / B.dur);
      const p = B.a.clone().lerp(B.b, k);
      skills.breath(dragon.mouth(_v), p, dt);
      if (Math.random() < dt * 20) { fx.add.emit(p.clone().setY(0.3), new THREE.Vector3(rand(-2, 2), rand(2, 5), rand(-2, 2)), new THREE.Color(2.2, 0.8, 0.15), { size: rand(0.6, 1.2), life: 0.5, drag: 1, grav: 1, alpha: 0.9, grow: 1 }); }
      camRig.trauma = Math.min(1, camRig.trauma + dt * 1.2);
      if (horizDist(player.pos, p) < 2.2 && player.iframes <= 0) player.takeHit({ dmg: 14, dir: player.pos.clone().sub(p).setY(0).normalize(), heavy: true, unblockable: true });
      if (k >= 1) { G.breath = null; dragon.breathing = false; skills.scorch(B.a, B.b, 3.0, 3.2); G.breathLinger = 1.6; }
    }
    G.burnT = (G.burnT || 0) - dt;
    if (G.burnT <= 0) {
      G.burnT = 0.45;
      for (const it of skills.items) if (it.burning) {
        const ab = _b.copy(it.b).sub(it.a); const L = ab.length(); ab.normalize();
        _t.set(player.pos.x - it.a.x, 0, player.pos.z - it.a.z);
        const u = THREE.MathUtils.clamp(_t.dot(ab), 0, L);
        if (_t.sub(ab.multiplyScalar(u)).length() < it.w * 0.45 && player.iframes <= 0) { player.takeHit({ dmg: 5, dir: new THREE.Vector3(0, 0, 1), heavy: false, unblockable: true }); break; }
      }
    }
    // after the breath it lingers a moment within reach, then climbs; after a crash it lies stunned, then tears free
    if (G.thunderHover) {
      const T = G.thunderHover; T.t += dt;
      dragon.hoverHold = true;
      dragon.hover = _th.copy(T.p).add(_tq.set(Math.sin(T.t * 1.3) * 2.2, Math.sin(T.t * 2.1) * 1.1, Math.cos(T.t * 0.9) * 1.6));
      if (T.t > T.dur || dragonFoe.dead) { G.thunderHover = null; dragon.charging = false; dragon.hover = null; dragon.setPose(null); dragon.fly([dragon.head.clone().add(new THREE.Vector3(0, 10, -14))], 24, { onEnd: () => dragon.orbit(G.orbit) }); }
    }
    else dragon.hoverHold = false;
    if (G.breathLinger > 0 && (G.breathLinger -= dt) <= 0) { dragon.hover = null; dragon.fly([dragon.head.clone().add(new THREE.Vector3(0, 14, 6))], 22, { onEnd: () => dragon.orbit(G.orbit) }); }
    if (G.dragonDown > 0 && (G.dragonDown -= dt) <= 0) {
      dragon.hover = null; audio.play('dragon_roar', { volume: 1 }); camRig.trauma = Math.min(1, camRig.trauma + 0.6);
      fx.shockwave(dragon.head.clone().setY(0), 4, 0.5, new THREE.Color(1.2, 0.9, 0.5));
      if (horizDist(player.pos, dragon.head) < 4 && player.iframes <= 0) player.takeHit({ dmg: 12, dir: player.pos.clone().sub(dragon.head).setY(0).normalize(), heavy: true, unblockable: true });
      dragon.fly([dragon.head.clone().add(new THREE.Vector3(0, 6, 0)), dragon.head.clone().add(new THREE.Vector3(0, 22, -12))], 22, { onEnd: () => dragon.orbit(G.orbit) });
    }
    {
      let best = null, bd = Infinity; const n = Math.floor(dragon.spine.length * 0.55);
      for (let i = 0; i < n; i += 2) { const sp = dragon.spine[i]; if (sp.y - player.pos.y > 6.8) continue; const d = (sp.x - player.pos.x) ** 2 + (sp.z - player.pos.z) ** 2; if (d < bd) { bd = d; best = sp; } }
      dragonFoe.hit = best;
      dragonFoe.targetable = !dragonFoe.dead && dragon.visible && G.wave === 4 && !!best;
    }
    if (G.dragonDie !== undefined && G.dragonDie < 1) {
      G.dragonDie += rdt / 3.5;
      for (let i = 0; i < 10; i++) { const s = dragon.spine[Math.floor(Math.random() * dragon.spine.length)];
        fx.add.emit(s.clone().add(new THREE.Vector3(rand(-2, 2), rand(-2, 2), rand(-2, 2))), new THREE.Vector3(rand(-2, 2), rand(0, 3), rand(-2, 2)), GOLD, { size: rand(0.1, 0.3), life: rand(1, 2), drag: 0.3, grav: 0.5 }); }
      if (G.dragonDie >= 1) dragon.show(false);
    }
    if (G.state === 'victory' && G.dissolve !== undefined && G.dissolve < 1) {
      G.dissolve = Math.min(1, G.dissolve + rdt / 2.6);
      for (const m of boss.f.meshes) { m.material.transparent = true; m.material.opacity = 1 - G.dissolve; m.material.depthWrite = G.dissolve < 0.5; }
      if (boss.f.weapon) boss.f.weapon.visible = G.dissolve < 0.6;
      for (let i = 0; i < 6; i++) fx.add.emit(boss.pos.clone().add(new THREE.Vector3(rand(-0.5, 0.5), rand(0, 1.2), rand(-0.5, 0.5))),
        new THREE.Vector3(rand(0.6, 2.4), rand(0.4, 1.6), rand(-0.6, 0.6)), GOLD, { size: rand(0.02, 0.05), life: rand(1, 2.4), drag: 0.5, grav: 0.3 });
    }
    // camera: the game rig, locked to the emperor in the duel; a look-assist toward the dragon when it rises
    const lookIn = input.look(rdt);
    if (cine) { if (input.take('skip', 1)) endCine(); else updateCine(rdt); }
    // lock-on (keyboard play: J/K, no mouse): always on someone — the emperor in the duel, the dragon when it is the
    // fight, otherwise the nearest; Tab switches to the next nearest
    {
      const pool = G.wave === 5 ? [boss] : G.wave === 4 ? [dragonFoe] : soldiers;
      // the dragon is followed by the camera wherever it flies within sight (only blows need it low); others must be in reach
      const ok = e => e && !e.dead && (e === dragonFoe ? dragon.visible && horizDist(dragon.head, player.pos) < 40 : e.targetable && e.f?.root.visible && horizDist(e.pos, player.pos) < 22);
      if (!ok(G.lock) || (G.wave >= 4 && G.lock !== pool[0])) G.lock = null;
      const sw = input.take('lock', 0.3);
      if (!G.lock || sw) {
        const c = pool.filter(ok).sort((a, b) => horizDist(a.pos, player.pos) - horizDist(b.pos, player.pos));
        G.lock = sw && G.lock && c.length > 1 ? c[(c.indexOf(G.lock) + 1) % c.length] : c[0] || null;
      }
      player.lockTarget = G.lock && G.lock.targetable ? G.lock : null;
    }
    camRig.locked = !!G.lock && G.state === 'fight';
    if (G.camLook && (G.camLook.t -= rdt) > 0) {
      camRig.locked = true; const h = G.camLook.get();
      camRig.lockPoint = () => _lp.copy(h).lerp(boss.chest(_lt), 0.55); camRig.lockTop = () => _lt.copy(h);
    } else {
      G.camLook = null;
      const L = G.lock;
      if (L === dragonFoe) { camRig.lockPoint = () => (dragonFoe.targetable ? dragonFoe.chest(_lp) : _lp.copy(dragon.head)); camRig.lockTop = () => _lt.copy(dragonFoe.targetable ? dragonFoe.chest(_lt) : dragon.head).setY(_lt.y + 2); }
      else if (L === boss || !L) { camRig.lockPoint = () => boss.lockPoint(); camRig.lockTop = () => boss.chest().setY(boss.pos.y + boss.f.height); }
      else { camRig.lockPoint = () => L.chest(_lp); camRig.lockTop = () => _lt.copy(L.pos).setY(L.pos.y + L.f.height); }
    }
    // the rig follows a smoothed point: the E dash glides instead of snapping, and the lock does not whip round
    // when Jing Ke blinks through his target
    if (!G.camFollow) G.camFollow = player.pos.clone();
    const dashing = player.state === 'dash';
    if (dashing) G.lockHold = 0.6; else G.lockHold = Math.max(0, (G.lockHold || 0) - rdt);
    G.camFollow.lerp(player.pos, dashing || G.lockHold > 0 ? 1 - Math.exp(-rdt / 0.16) : 1);
    if (G.lockHold > 0) camRig.locked = false;
    camRig.floorY = Math.max(player.floorY, groundAt(camera.position.x, camera.position.z));
    // (the lift over the dragon is applied after the rig: see below)
    if (input.isHeld('camL')) camRig.yaw += rdt * 2.2; if (input.isHeld('camR')) camRig.yaw -= rdt * 2.2;
    { const want = (TOUCH ? 6.2 : 5.4) + (G.lock === dragonFoe ? 2.1 : 0); camRig.dist += (want - camRig.dist) * Math.min(1, rdt * 2); }
    if (!cine) camRig.update(rdt, G.camFollow, lookIn);
    // in play, when its body is beside the lens, the lens rises over it and looks down on Jing Ke (smoothly, and back
    // down once it has gone) — the dragon stays solid, the shot never ends up inside its coils
    if (!cine && dragon.visible && G.state !== 'cold') {
      // clear when the lens is off the body AND the line from it to Jing Ke does not pass through the body
      const eye = _hv.set(player.pos.x, player.pos.y + 1.3, player.pos.z), seg = new THREE.Vector3();
      const clear = c => { if (dragon.bodyDist(c) < 4.8) return false;
        for (let t = 0.15; t < 0.9; t += 0.15) { seg.lerpVectors(c, eye, t); if (dragon.bodyDist(seg) < 3.0) return false; } return true; };
      const base = _dq.copy(camera.position); let need = 0;
      for (let l = 0; l <= 16; l += 1) { _dw.copy(base); _dw.y += l; need = l; if (clear(_dw)) break; }
      G.camLift = (G.camLift || 0) + (need - (G.camLift || 0)) * Math.min(1, rdt * (need > (G.camLift || 0) ? 9 : 2.5));
      if (G.camLift > 0.05) { camera.position.y += G.camLift; camera.lookAt(player.pos.x, player.pos.y + 1.3, player.pos.z); }
    }
    // in a shot, never inside the dragon: push the lens straight out of the body
    if (dragon.visible && G.state !== 'cold') {
      const near = () => { let b = null, bd = Infinity; for (let i = 0; i < dragon.spine.length; i += 2) { const d = dragon.spine[i].distanceToSquared(camera.position); if (d < bd) { bd = d; b = dragon.spine[i]; } } return [b, Math.sqrt(bd)]; };
      let [sp, d] = near();
      if (d < 4.2) {
        const fwd = camera.getWorldDirection(_dw), look = _dv.copy(camera.position).addScaledVector(fwd, 10);
        if (!cine) look.set(player.pos.x, player.pos.y + 1.6, player.pos.z);
        for (let i = 0; i < 12 && d < 4.2; i++) {
          if (!cine) break;                                 // in play the lens rises over it instead (below)
          camera.position.addScaledVector(_dq.copy(camera.position).sub(sp).normalize(), 4.4 - d);
          [sp, d] = near();
        }
        camera.lookAt(look);
      }
    }
    // inside 祈年殿 the camera stays inside: pulled in toward Jing Ke off the wall, under the ceiling
    if (!cine && Math.hypot(player.pos.x, player.pos.z + 60) < 10.2) {
      const tgt = _hv.set(player.pos.x, player.pos.y + 1.5, player.pos.z);
      for (let i = 0; i < 12 && Math.hypot(camera.position.x, camera.position.z + 60) > 9.2; i++) camera.position.lerp(tgt, 0.18);
      camera.position.y = Math.min(camera.position.y, HALL_FLOOR + 8.4); camera.lookAt(tgt);
    }
    if (blend && !cine) {
      blend.t += rdt; const k = Math.min(1, blend.t / 0.7), e = k * k * (3 - 2 * k);
      camera.position.lerpVectors(blend.pos, camera.position, e); camera.quaternion.slerpQuaternions(blend.q, camera.quaternion, e);
      if (k >= 1) blend = null;
    }
  }
  // camera shake for the scripted shots
  if (G.shake > 0 && (G.state === 'cold')) {
    camera.position.x += (Math.random() - 0.5) * 0.2 * G.shake; camera.position.y += (Math.random() - 0.5) * 0.2 * G.shake;
  }
  G.shake = Math.max(0, G.shake - rdt * 1.5);
  // trails
  if (G.state !== 'splash') {
    const ps = player.state;
    if ((ps === 'attack' || ps === 'ult' || ps === 'dash') && player.f.blade(_b, _t)) pTrail.push(_b, _t, fx.now);
    if (boss.state === 'attack' && boss.f.blade(_b, _t)) bTrail.push(_b, _t, fx.now);
  }
  // HUD
  ui.setPlayer(player.hp, player.maxHp, player.rage, player.maxRage, '');
  if (G.wave === 5) ui.setBoss(boss.hp, boss.maxHp);
  const dOn = G.wave >= 4 && !dragonFoe.dead && dragon.visible && G.state === 'fight' && !cine;
  if (dOn !== G.dbarOn) { G.dbarOn = dOn; $('#dbar').classList.toggle('on', dOn); }
  if (dOn) $('#dbar .fill').style.transform = `scaleX(${dragonFoe.hp / dragonFoe.maxHp})`;
  hudText(KN, String(G.kills));
  G.comboT -= rdt; if (G.comboT <= 0) G.combo = 0;
  hudText(KC, G.combo > 1 ? `${G.combo} 连斩` : '');
  $('#rageHint').classList.remove('on');
  if (G.state === 'fight' || G.state === 'dead') setSkillUI();
  // breath back: out of harm's way for a few seconds, Jing Ke slowly recovers
  // (no healing: what you lose stays lost — the three lives are the only way back)
  if (toastT > 0 && (toastT -= rdt) <= 0) toastEl.classList.remove('on');
  updateNumbers(rdt);
  ui.update(rdt);

  for (const c of colEyes) { c.k += (c.goal - c.k) * Math.min(1, rdt * 3); const fl = 0.85 + 0.15 * Math.sin(G.time * 13 + c.g.position.x); for (const e of c.eyes) { e.material.opacity = c.k * fl * 0.85; e.scale.setScalar(0.35 + c.k * 0.15); } }
  // a 3.5 m king between the camera and Jing Ke (or round the lens) turns see-through instead of filling the screen
  for (let i = JG0; i < JG0 + 4; i++) {
    const u = soldiers[i]; if (u.gone || !u.f.root.visible || u.state === 'dying') continue;
    const near = Math.hypot(camera.position.x - u.pos.x, camera.position.z - u.pos.z) < u.radius + 1.3 && camera.position.y < u.f.height + 0.5;
    if (near !== !!u.camFade) { u.camFade = near; u.setOpacity(near ? 0.22 : 1); }
  }
  if (player.stealth) {
    const k = 0.26 + 0.08 * Math.sin(G.time * 9); for (const m of player.f.meshes) m.material.opacity = k;
    if (player.speed > 0.5 && Math.random() < 0.5) shadowPuff(player.pos, 1, new THREE.Color(0.25, 0.4, 0.9));
  }
  if (decoyFoe.alive) { decoy.update(dt); if (Math.random() < 0.3) shadowPuff(decoy.pos, 1, new THREE.Color(0.2, 0.3, 0.8)); }
  for (const f of statues) if (f.awake && f.root.visible) f.mixer.update(dt);
  if (boss.phase >= 3 && !boss.dead && boss.f.root.visible) {
    G.bossForm = Math.min(1, (G.bossForm ?? 1) + rdt / 1.5);
    boss.f.root.scale.setScalar(1 + 0.15 * G.bossForm);
    if (boss.f.flashT <= 0) { const k = 0.25 + 0.12 * Math.sin(G.time * 6); for (const m of boss.f.meshes) m.material.emissive.setRGB(k * 1.2, k * 0.35, k * 0.05); }
    if (Math.random() < 0.8) fx.add.emit(boss.pos.clone().add(_v.set(rand(-0.6, 0.6), rand(0, 2.2), rand(-0.6, 0.6))), new THREE.Vector3(rand(-0.3, 0.3), rand(1, 2.6), rand(-0.3, 0.3)),
      new THREE.Color(2.4, rand(0.5, 1.0), 0.12), { size: rand(0.2, 0.5), life: rand(0.4, 0.8), drag: 1.5, grav: 1.2, alpha: 0.7, grow: 1.4 });
  }
  hintTick(rdt);
  for (const G2 of ghosts) {
    if (G2.t < 0) continue;
    G2.t += rdt; const k = (G2.t - G2.delay) / 0.5;
    if (k < 0) continue;
    if (k >= 1) { G2.t = -1; G2.f.root.visible = false; continue; }
    G2.f.root.visible = true; G2.f.update(0);
    const o = 0.6 * (1 - k) * (1 - k);
    for (const m of G2.f.meshes) m.material.opacity = o;
    G2.f.weapon?.traverse(x => { if (x.isMesh) x.material.opacity = o; });
  }
  hall.update(rdt, camera.position);
  updateLeaps(dt);
  skills.update(dt);
  fx.update(dt);
  dragon.update(dt);
  // a scripted camera for the trailer (test/qin_rec.mjs sets G.camPath = t => {...} to fly the lens)
  if (G.camPath) { G.camPathT = (G.camPathT || 0) + rdt; G.camPath(G.camPathT, camera); }
  // the charge in its jaws: small when the lens is near it, never a disc over the whole screen
  if (dragon.glow) { const dc = camera.position.distanceTo(dragon.glow.position); if (dc < 20) dragon.glow.scale.multiplyScalar(Math.max(0.12, dc / 20)); }
  arena.update(rdt, G.time, camera);
  if (hall2) {
    // the roof tops: the orbit's own (its tiles, seen from below) when the lens is low, the old aerial scan's from above
    const e = THREE.MathUtils.radToDeg(Math.atan2(camera.position.y - 24, Math.hypot(camera.position.x, camera.position.z + 60)));
    const k = THREE.MathUtils.smoothstep(e, 3, 13);
    hall2.skin.opacity = 1 - k; arena.splat.opacity = k;
    for (const m of [hall2, hall2.skin]) { m.recolor.copy(arena.splat.recolor); m.visible = arena.splat.visible; }
    hall2.skin.visible &&= k < 0.999;
  }
  camFill.position.copy(camera.position).add(_v.set(0, 0.6, 0));
  atmos.update(rdt, fx); ground?.update(rdt);
  audio.setListener({ position: camera.position, forward: camera.getWorldDirection(_v) }); sound.setListener(camera.position);
  audio.update(rdt);
  // god rays from wherever the sun is on screen
  // a phone held upright: widen the lens for this frame (every camera and cut is framed for a wide screen), so the
  // view is as wide as a 3:4 one would be; put back after the render, the game's own fov is untouched
  const fov0 = camera.fov, narrow = Math.min(1, camera.aspect / 0.75);
  if (narrow < 1) { camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(fov0) / 2) / narrow)); camera.updateProjectionMatrix(); }
  _sun.copy(SUN_DIR).multiplyScalar(800).add(camera.position).project(camera);
  const onScreen = _sun.z < 1 ? Math.max(0, 1 - Math.max(Math.abs(_sun.x), Math.abs(_sun.y)) * 0.6) : 0;
  raysPass.uniforms.uSun.value.set(_sun.x * 0.5 + 0.5, _sun.y * 0.5 + 0.5);
  raysPass.uniforms.uK.value = onScreen * (atmos.look === 1 || atmos.look === 4 ? 0.25 : 1.0) * (G.raysK ?? 0.3);
  G.flash = Math.max(0, G.flash - rdt * 2.5); G.hurt = Math.max(0, G.hurt - rdt * 1.6); G.aberr = Math.max(0, G.aberr - rdt * 3); G.radial = Math.max(0, G.radial - rdt * 4);
  const u = finalPass.uniforms;
  u.uTime.value = G.time; u.uFlash.value = G.flash; u.uHurt.value = Math.max(G.hurt, G.state === 'fight' && player.hp < 30 ? 0.35 : 0);
  u.uAberr.value = G.aberr; u.uRadial.value = G.radial; u.uSat.value = G.slowT > 0 && G.slow < 0.3 ? 0.7 : G.state === 'dead' ? 0.2 : 1.14;
  atmos.renderSky();
  renderer.getDrawingBufferSize(_dbs); sharpPass.uniforms.uTexel.value.set(1 / _dbs.x, 1 / _dbs.y);
  const tB = performance.now();
  composer.render();
  if (narrow < 1) { camera.fov = fov0; camera.updateProjectionMatrix(); }
  PROF.logic += tB - tA; PROF.render += performance.now() - tB; PROF.n++;
}
frame(performance.now());
window.__ready = true;
