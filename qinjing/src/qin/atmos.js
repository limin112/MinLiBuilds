// 刺秦 · 祖龙 — the dressing round the scanned Temple of Heaven: the scan is cropped to an island (scratchpad
// tools/tt_crop.py) that floats over a sea of cloud at sunset; a painted sky with a low sun behind the hall, cloud
// banks, Meshy set pieces (braziers, banners, colossal terracotta generals, floating Qin palaces), a golden shaft on
// the emperor, and the looks the fight moves through: dusk -> storm (the Ancestral Dragon) -> blood -> dawn.
import * as THREE from 'three';
import { SplatEdit, SplatEditSdf, SplatEditSdfType, SplatEditRgbaBlendMode } from '@sparkjsdev/spark';
import { loadGLTF } from '../assets.js';

const rand = (a, b) => a + Math.random() * (b - a);
export const TERRACE_Y = 6.0;                      // the top tier of the altar, game metres
export const SUN_DIR = new THREE.Vector3(-0.5, 0.16, -1).normalize();   // low, behind the hall, a little left
export const MOON_DIR = SUN_DIR;                   // (old name)
const SHAFT_DIR = new THREE.Vector3(-0.25, 1, 0.15).normalize();

// arena looks (arena_tiantan blends between them): 0 dusk, 1 storm, 2 blood, 3 dawn
export const NIGHT_PHASES = [
  { tint: [0.94, 0.8, 0.74], sky: [0.5, 0.34, 0.36], fogDensity: 0.0012, key: 3.8, keyColor: [1.0, 0.72, 0.45], hemi: 0.8, hemiSky: [0.78, 0.66, 0.82], hemiGround: [0.42, 0.3, 0.28], env: 0.85, shadow: 0.35 },
  { tint: [0.6, 0.6, 0.84], sky: [0.16, 0.13, 0.24], fogDensity: 0.006, key: 2.2, keyColor: [0.72, 0.72, 1.0], hemi: 0.75, hemiSky: [0.42, 0.42, 0.66], hemiGround: [0.16, 0.12, 0.18], env: 0.45, shadow: 0.4 },
  { tint: [0.98, 0.52, 0.44], sky: [0.42, 0.1, 0.08], fogDensity: 0.006, key: 3.0, keyColor: [1.0, 0.46, 0.3], hemi: 0.8, hemiSky: [0.72, 0.32, 0.26], hemiGround: [0.22, 0.07, 0.06], env: 0.5, shadow: 0.42 },
  { tint: [1.1, 1.02, 0.96], sky: [0.86, 0.8, 0.78], fogDensity: 0.003, key: 3.0, keyColor: [1.0, 0.92, 0.8], hemi: 1.15, hemiSky: [0.9, 0.88, 0.95], hemiGround: [0.5, 0.45, 0.42], env: 0.95, shadow: 0.32 },
  // night (the emperor's second phase): moonlight, the scan dark and blue, fire and lanterns carry the yard
  { tint: [0.4, 0.48, 0.78], sky: [0.03, 0.05, 0.12], fogDensity: 0.004, key: 1.5, keyColor: [0.62, 0.74, 1.0], hemi: 0.55, hemiSky: [0.3, 0.38, 0.64], hemiGround: [0.07, 0.07, 0.13], env: 0.35, shadow: 0.45 },
];
export const LOOK = { dusk: 0, storm: 1, blood: 2, dawn: 3, night: 4 };

// palettes per look, for the painted things (sky, cloud sea, fog, shaft): [dusk, storm, blood, dawn, night]
const PAL = {
  zenith: [[0.06, 0.15, 0.36], [0.015, 0.015, 0.04], [0.08, 0.01, 0.02], [0.2, 0.38, 0.66], [0.003, 0.007, 0.03]],
  mid: [[0.46, 0.3, 0.46], [0.08, 0.06, 0.13], [0.36, 0.05, 0.05], [0.7, 0.66, 0.78], [0.02, 0.04, 0.1]],
  horizon: [[1.3, 0.56, 0.24], [0.3, 0.16, 0.34], [1.5, 0.28, 0.08], [1.6, 1.15, 0.8], [0.07, 0.11, 0.25]],
  cloudLit: [[2.4, 1.35, 0.62], [0.5, 0.42, 0.75], [1.8, 0.4, 0.15], [1.7, 1.5, 1.3], [0.5, 0.62, 0.95]],
  cloudBody: [[1.0, 0.56, 0.6], [0.09, 0.08, 0.14], [0.42, 0.08, 0.07], [1.0, 0.92, 0.95], [0.04, 0.05, 0.11]],
  cloudShade: [[0.34, 0.22, 0.42], [0.03, 0.03, 0.06], [0.14, 0.02, 0.03], [0.55, 0.55, 0.7], [0.012, 0.014, 0.032]],
  sun: [[7.0, 3.8, 1.6], [0.0, 0.0, 0.0], [8.0, 1.2, 0.4], [7.0, 6.0, 4.5], [2.4, 2.6, 3.2]],
  fog: [[0.7, 0.52, 0.52], [0.32, 0.3, 0.48], [0.7, 0.25, 0.2], [0.92, 0.9, 0.92], [0.1, 0.14, 0.28]],
  shaft: [[1.0, 0.78, 0.42], [0.62, 0.7, 1.0], [1.0, 0.35, 0.2], [1.0, 0.95, 0.8], [0.6, 0.75, 1.0]],
};
const palUniform = k => ({ value: new THREE.Color(...PAL[k][0]) });

const NOISE = /* glsl */`
  float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }`;

function skyDome() {
  const uniforms = {
    uTime: { value: 0 }, uSun: { value: SUN_DIR.clone() }, uBolt: { value: 0 }, uStars: { value: 0 },
    uZenith: palUniform('zenith'), uMid: palUniform('mid'), uHorizon: palUniform('horizon'), uSunCol: palUniform('sun'),
    uCloudLit: palUniform('cloudLit'), uCloudBody: palUniform('cloudBody'), uCloudShade: palUniform('cloudShade'), uCover: { value: 0.5 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: /* glsl */`
      uniform float uTime, uBolt, uStars, uCover; uniform vec3 uSun, uZenith, uMid, uHorizon, uSunCol, uCloudLit, uCloudBody, uCloudShade; varying vec3 vD;
      ${NOISE}
      void main(){
        vec3 d = normalize(vD); float h = d.y;
        float sd = max(dot(d, uSun), 0.0);
        float toward = 0.5 + 0.5 * dot(normalize(d.xz + 1e-4), normalize(uSun.xz));
        vec3 col = mix(uMid, uZenith, smoothstep(0.02, 0.62, h));
        col = mix(col, uHorizon * (0.55 + 0.65 * toward), (1.0 - smoothstep(-0.08, 0.26, h)) * (0.6 + 0.4 * toward));
        col += uHorizon * pow(sd, 12.0) * 0.25;                       // glow round the sun
        // cloud banks on a dome projection: lit gold on the sun side, violet in shade
        vec2 uv = d.xz / max(0.06, h + 0.12);
        float c1 = fbm(uv * 0.42 + vec2(uTime * 0.006, uTime * 0.002));
        float c2 = fbm(uv * 1.3 - vec2(uTime * 0.011, 0.0) + 7.0);
        float dens = c1 * 0.72 + c2 * 0.42;
        float cl = smoothstep(0.62 - uCover * 0.3, 0.92 - uCover * 0.25, dens) * smoothstep(-0.02, 0.16, h);
        float lit = clamp(0.35 + (c2 - c1) * 1.6 + pow(sd, 3.0) * 0.9, 0.0, 1.0);
        vec3 cc = mix(uCloudShade, uCloudBody, lit);
        cc += uCloudLit * pow(sd, 8.0) * smoothstep(0.55, 0.95, dens) * 0.55;          // silver/gold linings near the sun
        cc += vec3(1.1, 1.0, 1.5) * uBolt * (0.4 + 0.8 * c2);                         // lightning inside the cloud
        col = mix(col, cc, cl * 0.92);
        // the sun: disc + bloom, dimmed by cloud
        float disc = smoothstep(0.99955, 0.99975, sd);
        col += uSunCol * (disc * 1.6 + pow(sd, 400.0) * 0.5 + pow(sd, 60.0) * 0.05) * (1.0 - cl * 0.75);
        // stars (dawn/dusk zenith, storm none)
        vec2 sp = d.xz / (h + 1.0) * 180.0; float st = step(0.997, h21(floor(sp))) * smoothstep(0.25, 0.7, h) * (1.0 - cl);
        col += st * uStars * (0.5 + 0.5 * sin(uTime * 2.0 + h21(floor(sp) + 3.0) * 30.0));
        col += vec3(0.6, 0.6, 0.9) * uBolt * 0.25;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const m = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), mat);
  m.renderOrder = -1000; m.frustumCulled = false;
  return { mesh: m, uniforms };
}

// the sea of cloud the island floats on: a huge plane well below the yard, lit from the sun, fading into the horizon
function cloudSea() {
  const uniforms = {
    uTime: { value: 0 }, uSun: { value: SUN_DIR.clone() }, uBolt: { value: 0 },
    uLit: palUniform('cloudLit'), uBody: palUniform('cloudBody'), uShade: palUniform('cloudShade'), uHorizon: palUniform('horizon'), uMid: palUniform('mid'),
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, fog: false,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */`
      uniform float uTime, uBolt; uniform vec3 uSun, uLit, uBody, uShade, uHorizon, uMid; varying vec3 vW;
      ${NOISE}
      void main(){
        vec2 p = vW.xz * 0.011 + vec2(uTime * 0.012, uTime * 0.004);
        float n = fbm(p), n2 = fbm(p * 2.7 + 3.1 - uTime * 0.01);
        float billow = n * 0.7 + n2 * 0.4;
        // fake relief: the side of each billow facing the sun is lit
        float e = 0.02; float nx = fbm(p + vec2(e, 0.0)) - n, nz = fbm(p + vec2(0.0, e)) - n;
        vec3 nrm = normalize(vec3(-nx * 30.0, 1.0, -nz * 30.0));
        float lit = clamp(dot(nrm, normalize(uSun + vec3(0.0, 0.25, 0.0))) * 0.9 + 0.25, 0.0, 1.0);
        vec3 col = mix(uShade, uBody, smoothstep(0.2, 0.9, billow) * 0.6 + lit * 0.5);
        vec3 V = normalize(vW - cameraPosition);
        float sd = max(dot(V, uSun), 0.0);
        col += uLit * pow(sd, 6.0) * 0.5 * smoothstep(0.4, 0.9, billow);
        col += vec3(0.9, 0.9, 1.3) * uBolt * 0.35 * billow;
        // far away it melts into the horizon colour of the sky
        float dist = length(vW.xz - cameraPosition.xz);
        float toward = 0.5 + 0.5 * dot(normalize(V.xz + 1e-4), normalize(uSun.xz));
        vec3 hz = mix(uMid, uHorizon * (0.55 + 0.65 * toward), 0.7);
        col = mix(col, hz, smoothstep(120.0, 700.0, dist));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400, 1, 1), mat);
  m.rotation.x = -Math.PI / 2; m.position.y = -14; m.frustumCulled = false;
  return { mesh: m, uniforms };
}

// soft cloud puffs round the island (drawn BEFORE the splats: the scan has no depth, so anything drawn after it would
// paint over the hall). A canvas-made puff texture, camera-facing.
function puffTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  for (let i = 0; i < 26; i++) {
    const x = 128 + rand(-60, 60), y = 140 + rand(-40, 30), r = rand(30, 70);
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, 'rgba(255,255,255,0.55)'); grd.addColorStop(0.6, 'rgba(255,255,255,0.22)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function cloudPuffs(n) {
  const tex = puffTexture();
  const uniforms = { uTex: { value: tex }, uSun: { value: SUN_DIR.clone() }, uLit: palUniform('cloudLit'), uBody: palUniform('cloudBody'), uShade: palUniform('cloudShade'), uBolt: { value: 0 } };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, fog: false,
    vertexShader: /* glsl */`
      attribute vec4 aPuff; varying vec2 vUv; varying vec3 vW; varying float vA;
      void main(){ vUv = uv; vec3 c = aPuff.xyz; float s = aPuff.w;
        vec3 up = vec3(0.0, 1.0, 0.0);
        vec3 toC = c - cameraPosition; vec3 right = normalize(vec3(-toC.z, 0.0, toC.x));
        vec3 w = c + right * position.x * s + up * position.y * s * 0.55; vW = w;
        vA = smoothstep(30.0, 90.0, length(c - cameraPosition));
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uTex; uniform vec3 uSun, uLit, uBody, uShade; uniform float uBolt; varying vec2 vUv; varying vec3 vW; varying float vA;
      void main(){ vec4 t = texture2D(uTex, vUv);
        vec3 V = normalize(vW - cameraPosition); float sd = max(dot(V, uSun), 0.0);
        vec3 col = mix(uShade, uBody, 0.35 + 0.65 * vUv.y) + uLit * pow(sd, 5.0) * 0.7 + vec3(0.8, 0.8, 1.2) * uBolt * 0.4;
        gl_FragColor = vec4(col, t.a * vA * 0.95); }`,
  });
  const geo = new THREE.InstancedBufferGeometry();
  geo.copy(new THREE.PlaneGeometry(1, 1));
  const arr = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const a = rand(0, Math.PI * 2), r = rand(85, 420);
    arr.set([Math.sin(a) * r, rand(-16, r > 200 ? 30 : 6), -25 + Math.cos(a) * r, rand(60, 160) * (r / 260 + 0.4)], i * 4);
  }
  geo.setAttribute('aPuff', new THREE.InstancedBufferAttribute(arr, 4));
  geo.instanceCount = n;
  const m = new THREE.Mesh(geo, mat);
  m.frustumCulled = false; m.renderOrder = -900;
  return { mesh: m, uniforms, arr, geo };
}

// a lightning bolt: a jagged ribbon from the cloud deck down into the cloud sea, additive, drawn before the splats
function boltMesh() {
  const N = 28, pos = new Float32Array(N * 2 * 3), idx = [];
  for (let i = 0; i < N - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setIndex(idx);
  const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.8, 4), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = -850;
  m.strike = (from, to, width = 1.2) => {
    let p = from.clone(); const step = to.clone().sub(from).divideScalar(N - 1);
    const side = new THREE.Vector3(1, 0, 0);
    for (let i = 0; i < N; i++) {
      const j = i === 0 || i === N - 1 ? 0 : 1;
      const q = from.clone().addScaledVector(step, i).add(new THREE.Vector3(rand(-6, 6) * j, 0, rand(-6, 6) * j));
      if (i) q.lerp(p, 0.35); p = q;
      const w = width * (1 - i / N * 0.6);
      pos.set([q.x - side.x * w, q.y, q.z - side.z * w, q.x + side.x * w, q.y, q.z + side.z * w], i * 6);
    }
    g.attributes.position.needsUpdate = true;
  };
  return m;
}

// the flame of a brazier: three crossed quads, scrolling noise, additive
function flameMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uSeed: { value: Math.random() * 10 }, uK: { value: 1 } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */`
      uniform float uTime, uSeed, uK; varying vec2 vUv;
      ${NOISE}
      void main(){
        vec2 p = vUv; float t = uTime * 1.6 + uSeed;
        float n = fbm(vec2(p.x * 3.0, p.y * 2.2 - t * 1.4));
        float n2 = fbm(vec2(p.x * 6.0 + 3.0, p.y * 4.0 - t * 2.3));
        float w = mix(0.46, 0.06, pow(p.y, 0.7));
        float x = abs(p.x - 0.5 + (n - 0.5) * 0.55 * p.y + sin(t * 1.3 + p.y * 4.0) * 0.04 * p.y);
        float shape = smoothstep(w, w * 0.25, x) * smoothstep(1.0, 0.25, p.y + (n2 - 0.5) * 0.5) * smoothstep(0.0, 0.08, p.y);
        float core = smoothstep(w * 0.55, 0.0, x) * smoothstep(0.65, 0.0, p.y);
        vec3 col = mix(vec3(0.55, 0.06, 0.01), vec3(1.0, 0.38, 0.06), shape);
        col = mix(col, vec3(1.0, 0.68, 0.28), core * 0.8);
        float a = shape * (0.75 + 0.4 * n2) * uK;
        gl_FragColor = vec4(col * a * 0.9, 1.0);
      }`,
  });
}

function groundFog(w, d, y, opacity, scale, speed) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uColor: palUniform('fog'), uOpacity: { value: opacity }, uScale: { value: scale }, uSpeed: { value: speed } },
    transparent: true, depthWrite: false, fog: false,
    vertexShader: 'varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */`
      uniform float uTime, uOpacity, uScale, uSpeed; uniform vec3 uColor; varying vec2 vUv; varying vec3 vW;
      ${NOISE}
      void main(){
        vec2 p = vW.xz * uScale;
        float n = fbm(p + vec2(uTime * uSpeed, uTime * uSpeed * 0.4));
        float n2 = fbm(p * 2.3 - vec2(uTime * uSpeed * 1.7, 0.0) + 5.0);
        float a = smoothstep(0.35, 0.8, n * 0.75 + n2 * 0.4);
        vec2 e = min(vUv, 1.0 - vUv); a *= smoothstep(0.0, 0.18, e.x) * smoothstep(0.0, 0.18, e.y);
        float camD = length(cameraPosition - vW); a *= smoothstep(1.0, 5.0, camD);
        gl_FragColor = vec4(uColor, a * uOpacity);
      }`,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.renderOrder = 5;
  return m;
}

// the shaft of heaven-light on the emperor: an open cone, brighter at its core, with dust drifting in it
function lightShaft(top, bottom, r0, r1) {
  const h = top.distanceTo(bottom);
  const geo = new THREE.CylinderGeometry(r0, r1, h, 32, 1, true);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uColor: palUniform('shaft'), uK: { value: 0.35 } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */`
      uniform float uTime, uK; uniform vec3 uColor; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      ${NOISE}
      void main(){
        float rim = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
        float n = fbm(vec2(vUv.x * 9.0, vUv.y * 2.0 - uTime * 0.05));
        float a = rim * smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.75, vUv.y) * (0.55 + 0.6 * n) * uK;
        gl_FragColor = vec4(uColor * a, 1.0);
      }`,
  });
  const m = new THREE.Mesh(geo, mat);
  m.position.copy(top).add(bottom).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.clone().sub(bottom).normalize());
  m.renderOrder = 6;
  return m;
}

export async function loadProp(url, height) {
  const g = await loadGLTF(url);
  const o = g.scene.clone(true);
  const box = new THREE.Box3().setFromObject(o), size = box.getSize(new THREE.Vector3());
  const s = height / size.y;
  const wrap = new THREE.Group(); wrap.add(o);
  o.scale.setScalar(s); o.position.set(-(box.min.x + size.x / 2) * s, -box.min.y * s, -(box.min.z + size.z / 2) * s);
  o.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return wrap;
}
const tryProp = (url, h) => loadProp(url, h).catch(() => null);

// a red silk lantern on a black pole (procedural): colour in the yard, a warm point of light at dusk
function lanternProto() {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 3.6, 8), new THREE.MeshStandardMaterial({ color: 0x1a1210, roughness: 0.6, metalness: 0.3 }));
  pole.position.y = 1.8; g.add(pole);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.8), pole.material); arm.position.set(0, 3.5, 0.35); g.add(arm);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 12), new THREE.MeshStandardMaterial({ color: 0xc0201a, emissive: new THREE.Color(1.6, 0.35, 0.12), emissiveIntensity: 1, roughness: 0.7 }));
  body.scale.y = 1.2; body.position.set(0, 3.0, 0.7); g.add(body);
  const capM = new THREE.MeshStandardMaterial({ color: 0xd8a040, metalness: 0.8, roughness: 0.35 });
  for (const y of [3.42, 2.58]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 12), capM); c.position.set(0, y, 0.7); g.add(c); }
  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.06, 0.5, 6), new THREE.MeshBasicMaterial({ color: 0xe8b040 })); tassel.position.set(0, 2.3, 0.7); g.add(tassel);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  return g;
}

export async function createAtmos({ scene, arena, renderer, camera, quality = 'high' }) {
  const group = new THREE.Group(); group.name = 'atmos'; scene.add(group);
  // everything far away (sky, cloud sea, cloud puffs, lightning) lives in its own scene and is rendered into a cube
  // map round the camera every other frame; the main scene uses that cube as its background (much cheaper than
  // shading the full-resolution screen with fbm every frame)
  const skyScene = new THREE.Scene();
  const sky = skyDome(); skyScene.add(sky.mesh);
  const sea = cloudSea(); skyScene.add(sea.mesh);
  const puffs = cloudPuffs(quality === 'low' ? 40 : 90); skyScene.add(puffs.mesh);
  const bolt = boltMesh(); skyScene.add(bolt);
  const cubeRT = new THREE.WebGLCubeRenderTarget(quality === 'low' ? 384 : 640, { type: THREE.HalfFloatType, generateMipmaps: false });
  const cubeCam = new THREE.CubeCamera(1, 3000, cubeRT);
  let skyFrame = 0;

  // ---- the sun is the arena's key light: low behind the hall, so everything we look at is rimmed in gold
  arena.keyLight.position.copy(SUN_DIR).multiplyScalar(40).add(new THREE.Vector3(0, 10, 0));
  arena.keyLight.target.position.set(0, 0, -6);
  Object.assign(arena.keyLight.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 120 });
  arena.keyLight.shadow.camera.updateProjectionMatrix();

  // ---- braziers along the aisle, at the foot of the stair, and flanking the emperor on the terrace
  const BRAZIERS = [[-3.6, 0, 9.5], [3.6, 0, 9.5], [-3.6, 0, 3.4], [3.6, 0, 3.4], [-3.6, 0, -3.0], [3.6, 0, -3.0],
    [-3.3, 0, -10.6], [3.3, 0, -10.6], [-3.4, TERRACE_Y, -27.4], [3.4, TERRACE_Y, -27.4]];
  const brazierProto = await loadProp('assets/models/qin/brazier_lp.glb', 1.05);      // Meshy 7.5 + Add Low-poly (2026-12-22; was brazier_t3.glb)
  const fires = [];
  const edit = new SplatEdit({ rgbaBlendMode: SplatEditRgbaBlendMode.ADD_RGBA, softEdge: 3.2, sdfSmooth: 0.0 });
  scene.add(edit);
  for (const [x, y, z] of BRAZIERS) {
    const b = brazierProto.clone(true); b.position.set(x, y, z); b.rotation.y = rand(0, Math.PI * 2); group.add(b);
    const fg = new THREE.Group(); fg.position.set(x, y + 0.95, z);
    const mat = flameMaterial();
    for (let i = 0; i < 3; i++) {
      const q = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.5), mat);
      q.position.y = 0.62; q.rotation.y = (i / 3) * Math.PI; q.renderOrder = 7; fg.add(q);
    }
    group.add(fg);
    const sdf = new SplatEditSdf({ type: SplatEditSdfType.SPHERE, radius: 0.6, color: new THREE.Color(0.3, 0.12, 0.03), opacity: 0 });
    sdf.position.set(x, y + 0.6, z); edit.addSdf(sdf);
    fires.push({ pos: new THREE.Vector3(x, y + 1.2, z), mat, sdf, seed: Math.random() * 10, k: 1 });
  }
  const fireLights = [];
  for (let i = 0; i < 4; i++) { const l = new THREE.PointLight(0xff8a3c, 0, 10, 1.6); group.add(l); fireLights.push(l); }

  // ---- banners: two files along the yard, and a pair on the terrace either side of the emperor
  const bannerProto = await loadProp('assets/models/qin/banner_t3.glb', 5.2);
  const banners = [];
  for (const [x, y, z, s] of [[-9.6, 0, 8.5, 1], [9.6, 0, 8.5, 1], [-9.6, 0, 1.0, 1], [9.6, 0, 1.0, 1], [-9.6, 0, -6.5, 1], [9.6, 0, -6.5, 1],
    [-6.2, TERRACE_Y, -27.8, 1.25], [6.2, TERRACE_Y, -27.8, 1.25]]) {
    const b = bannerProto.clone(true); b.position.set(x, y, z); b.scale.setScalar(s); b.rotation.y = rand(-0.12, 0.12); group.add(b);
    banners.push({ o: b, ph: rand(0, 6), base: b.rotation.y });
  }
  // ---- red lanterns down both sides of the yard
  const lp = lanternProto(), lanterns = [];
  for (const z of [11, 4.8, -1.8, -8.2]) for (const x of [-13.2, 13.2]) {
    const l = lp.clone(true); l.position.set(x, 0, z); l.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; group.add(l); lanterns.push(l);
  }

  // ---- virtual set pieces (Meshy): colossal terracotta generals flanking the altar, floating Qin palaces in the sky
  const colossi = [], islands = [];
  const colP = await tryProp('assets/models/qin/colossus.glb', 22);
  if (colP) for (const [x, z, ry] of [[-25, -16, 0.5], [25, -16, -0.5], [-34, -40, 0.75], [34, -40, -0.75]]) {
    const c = colP.clone(true); c.position.set(x, -1.5, z); c.rotation.y = ry; group.add(c); colossi.push(c);
  }
  const islP = await tryProp('assets/models/qin/island_t3.glb', 60);
  if (islP) {
    islP.traverse(m => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; } });
    for (const [x, y, z, s, ry] of [[-150, 10, -170, 1.0, 0.6], [170, 26, -120, 0.75, -0.8], [-210, -4, 40, 0.8, 1.7], [120, -8, 140, 0.6, 2.6], [30, 60, -300, 1.2, 0.2]]) {
      const c = islP.clone(true); c.position.set(x, y - 30 * s, z); c.scale.setScalar(s); c.rotation.y = ry; group.add(c); islands.push({ o: c, y0: c.position.y, ph: rand(0, 6) });
    }
  }

  // ---- ground fog: two drifting layers over the yard, a thin one up on the terrace
  const fogs = [groundFog(60, 34, 0.22, 0.2, 0.09, 0.05), groundFog(60, 34, 0.9, 0.07, 0.06, 0.08), groundFog(30, 14, TERRACE_Y + 0.2, 0.12, 0.1, 0.05)];
  fogs[0].position.z = fogs[1].position.z = 4; fogs[2].position.z = -33;
  fogs.forEach(f => group.add(f));

  // ---- the shaft of light onto the emperor's spot
  const shaftTarget = new THREE.Vector3(0, TERRACE_Y, -27.6);
  const shaft = lightShaft(shaftTarget.clone().addScaledVector(SHAFT_DIR, 26), shaftTarget, 0.6, 2.4);
  group.add(shaft);
  const spot = new THREE.SpotLight(0xffd8a0, 60, 44, 0.16, 0.6, 1.2);
  spot.position.copy(shaftTarget).addScaledVector(SHAFT_DIR, 26); spot.target.position.copy(shaftTarget);
  group.add(spot, spot.target);

  // snow thins to a few drifting flakes at dusk
  arena.snow.uniforms.uOpacity.value = 0.22;

  // ---- look blending
  let time = 0, glow = 1.6, shaftK = 0.35, shaftGoal = 0.35, boltT = 0, nextBolt = 3;
  let look = 0, w = [1, 0, 0, 0, 0];
  const lookCols = Object.fromEntries(Object.keys(PAL).map(k => [k, new THREE.Color()]));
  const mixPal = k => { const c = lookCols[k].setRGB(0, 0, 0); for (let i = 0; i < 5; i++) if (w[i] > 1e-4) { c.r += PAL[k][i][0] * w[i]; c.g += PAL[k][i][1] * w[i]; c.b += PAL[k][i][2] * w[i]; } return c; };
  const _c = new THREE.Vector3();
  function update(dt, fx) {
    time += dt;
    for (let i = 0; i < 5; i++) w[i] += ((i === look ? 1 : 0) - w[i]) * (1 - Math.exp(-dt / 1.6));
    const storm = w[1], blood = w[2], night = w[4];
    // lightning: in the storm and the blood, a bolt every few seconds somewhere out over the cloud sea
    boltT = Math.max(0, boltT - dt * 5);
    if (storm + blood + night > 0.5 && (nextBolt -= dt) <= 0) {
      nextBolt = rand(1.4, 4.5);
      const a = rand(-2.6, 2.6), r = rand(90, 220), x = Math.sin(a) * r, z = -40 - Math.cos(a) * r * 0.8;
      bolt.strike(new THREE.Vector3(x, 140, z), new THREE.Vector3(x + rand(-20, 20), -14, z + rand(-20, 20)), rand(0.8, 1.8));
      boltT = 1; api.onBolt?.(new THREE.Vector3(x, 30, z));
    }
    const bk = boltT > 0 ? Math.min(1, boltT) * (0.6 + 0.4 * Math.sin(time * 90)) : 0;
    bolt.material.opacity = bk; bolt.material.color.setRGB(3 - blood * 0.5, 2.8 - blood * 1.6, 4 - blood * 3);
    for (const U of [sky.uniforms, sea.uniforms, puffs.uniforms]) {
      U.uBolt.value = bk * (storm + blood + night * 0.7);
      if (U.uLit) U.uLit.value.copy(mixPal('cloudLit'));
      if (U.uBody) U.uBody.value.copy(mixPal('cloudBody'));
      if (U.uShade) U.uShade.value.copy(mixPal('cloudShade'));
      if (U.uTime) U.uTime.value = time;
    }
    const S = sky.uniforms;
    S.uZenith.value.copy(mixPal('zenith')); S.uMid.value.copy(mixPal('mid')); S.uHorizon.value.copy(mixPal('horizon')); S.uSunCol.value.copy(mixPal('sun'));
    S.uCloudLit.value.copy(mixPal('cloudLit')); S.uCloudBody.value.copy(mixPal('cloudBody')); S.uCloudShade.value.copy(mixPal('cloudShade'));
    S.uCover.value = 0.45 + storm * 0.55 + blood * 0.3 - night * 0.15; S.uStars.value = 0.15 * w[0] + 1.1 * night;   // a starry night
    sea.uniforms.uHorizon.value.copy(mixPal('horizon')); sea.uniforms.uMid.value.copy(mixPal('mid'));
    shaft.material.uniforms.uTime.value = time;
    shaftK += (shaftGoal - shaftK) * (1 - Math.exp(-dt / 1.2));
    shaft.material.uniforms.uK.value = shaftK; spot.intensity = 60 * shaftK / 0.35;
    shaft.material.uniforms.uColor.value.copy(mixPal('shaft')); spot.color.copy(mixPal('shaft'));
    const fogC = mixPal('fog');
    for (const f of fogs) { f.material.uniforms.uTime.value = time; f.material.uniforms.uColor.value.copy(fogC); }
    arena.keyLight.intensity += bk * 6 * (storm + blood);
    for (const f of fires) {
      f.mat.uniforms.uTime.value = time;
      f.k = 0.82 + 0.12 * Math.sin(time * 9.1 + f.seed) + 0.08 * Math.sin(time * 23.7 + f.seed * 3);
      const gk = glow * (1 + storm * 0.8);
      f.sdf.opacity = 1; f.sdf.radius = 0.9 + 0.25 * f.k;
      f.sdf.color.setRGB(0.42 * f.k * gk, 0.17 * f.k * gk, 0.04 * f.k * gk);
      if (fx && Math.random() < dt * 9) fx.add.emit(f.pos.clone().add(_c.set(rand(-0.25, 0.25), 0.1, rand(-0.25, 0.25))),
        _c.set(rand(-0.3, 0.3), rand(1.0, 2.6), rand(-0.3, 0.3)).clone(), new THREE.Color(1.6, 0.55, 0.12), { size: rand(0.015, 0.035), life: rand(0.8, 2.0), drag: 0.6, grav: 0.4 });
    }
    const cp = camera.position;
    const near = fires.slice().sort((a, b) => a.pos.distanceToSquared(cp) - b.pos.distanceToSquared(cp));
    fireLights.forEach((l, i) => { const f = near[i]; l.position.copy(f.pos); l.intensity = 9 * f.k; });
    for (const b of banners) b.o.rotation.y = b.base + Math.sin(time * 0.7 + b.ph) * 0.04;
    for (const s of islands) s.o.position.y = s.y0 + Math.sin(time * 0.25 + s.ph) * 2.5;
    // puffs drift slowly round the island
    const A = puffs.arr, ca = Math.cos(dt * 0.004), sa = Math.sin(dt * 0.004);
    for (let i = 0; i < A.length; i += 4) { const x = A[i], z = A[i + 2] + 25; A[i] = x * ca - z * sa; A[i + 2] = x * sa + z * ca - 25; }
    puffs.geo.attributes.aPuff.needsUpdate = true;
  }
  const api = {
    group, update, fires, shaft, spot, colossi, islands, sea, bolt, skyScene,
    /** call once a frame before the main render */
    renderSky(force = false) {
      if (force || (skyFrame++ & 3) === 0 || boltT > 0) { cubeCam.position.copy(camera.position); cubeCam.update(renderer, skyScene); }
      scene.background = cubeRT.texture;
    },
    /** props the camera must not pass through: [{x, y, z, r}] */
    props: [...BRAZIERS.map(([x, y, z]) => ({ x, y, z, r: 0.75 })), ...banners.map(b => ({ x: b.o.position.x, y: b.o.position.y, z: b.o.position.z, r: 0.45 })),
      ...lanterns.map(l => ({ x: l.position.x, y: 0, z: l.position.z, r: 0.4 }))],
    moveShaft(p) { shaftTarget.copy(p); shaft.position.copy(p).addScaledVector(SHAFT_DIR, 13); spot.position.copy(p).addScaledVector(SHAFT_DIR, 26); spot.target.position.copy(p); },
    /** 'dusk' | 'storm' | 'blood' | 'dawn' */
    setLook(name) { look = LOOK[name] ?? 0; arena.setPhase(look); },
    get look() { return look; },
    setBlood(on) { api.setLook(on ? 'blood' : 'dusk'); },
    strike(from, to, width) { bolt.strike(from, to, width); boltT = 1; },
    set glow(v) { glow = v; },
    shaftTo(k) { shaftGoal = k; },
    onBolt: null,
  };
  return api;
}
