// Skill effects for 刺秦 · 祖龙 — procedural, after the look of the reference clips (lava ground bursts, blossoming
// thorn whips, ice crescents): every effect is a short-lived object with update(dt) -> alive.
//   player:  易水寒 ice crescent · 图穷匕见 golden dash cut · 风萧萧 wind-blade + plum-petal storm (ultimate)
//   boss:    焚天 lava eruptions · ground telegraphs (circle / line) · 龙息 fire breath stream · burning ground
import * as THREE from 'three';

const rand = (a, b) => a + Math.random() * (b - a);
const NOISE = /* glsl */`
  float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }`;

// ---------------------------------------------------------------- ground decals (telegraphs, craters, scorch)
const decalVS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
function decal(w, h, frag, uniforms, additive = true) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { uT: { value: 0 }, uK: { value: 0 }, uA: { value: 1 }, uSeed: { value: Math.random() * 50 }, ...uniforms },
    vertexShader: decalVS, fragmentShader: frag, transparent: true, depthWrite: false, fog: false,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, polygonOffset: true, polygonOffsetFactor: -2,
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.rotation.x = -Math.PI / 2; m.renderOrder = 4;
  return m;
}
// a warning circle: a filling disc with a hot rim (k: 0 -> 1 as it fills; at 1 it goes off)
const RING_FRAG = /* glsl */`
  uniform float uT, uK, uA; uniform vec3 uColor; varying vec2 vUv;
  void main(){ vec2 c = vUv * 2.0 - 1.0; float r = length(c);
    float rim = smoothstep(0.93, 0.97, r) * smoothstep(1.0, 0.97, r);
    float fill = step(r, uK) * 0.32 + smoothstep(uK - 0.06, uK, r) * step(r, uK) * 0.9;
    float tick = step(0.5, fract(atan(c.y, c.x) * 6.0 / 3.14159 + uT * 0.4)) * smoothstep(0.86, 0.9, r) * smoothstep(0.94, 0.9, r) * 0.5;
    float a = (rim * (0.8 + 0.2 * sin(uT * 20.0)) + fill + tick) * step(r, 1.0) * uA;
    gl_FragColor = vec4(uColor * a, 1.0); }`;
// a warning band (line attacks): fills from the near end
const BAND_FRAG = /* glsl */`
  uniform float uT, uK, uA; uniform vec3 uColor; varying vec2 vUv;
  void main(){ float e = abs(vUv.x - 0.5) * 2.0;
    float edge = smoothstep(0.86, 0.95, e) * smoothstep(1.0, 0.95, e);
    float fill = step(vUv.y, uK) * 0.3 * (1.0 - e * 0.5);
    float chev = step(0.6, fract(vUv.y * 9.0 - uT * 2.5 + e * 0.6)) * 0.22 * (1.0 - e);
    float a = (edge * 0.95 + fill + chev) * uA * smoothstep(0.0, 0.03, vUv.y) * smoothstep(1.0, 0.97, vUv.y);
    gl_FragColor = vec4(uColor * a, 1.0); }`;
// a lava crater: glowing radial cracks round a molten core, cooling with uK (1 hot -> 0 cold)
const CRATER_FRAG = /* glsl */`
  uniform float uT, uK, uA, uSeed; varying vec2 vUv;
  ${NOISE}
  void main(){ vec2 c = vUv * 2.0 - 1.0; float r = length(c); float ang = atan(c.y, c.x);
    float rays = pow(abs(sin(ang * 7.0 + fbm(c * 3.0 + uSeed) * 6.0)), 18.0) * smoothstep(1.0, 0.25, r);
    float web = smoothstep(0.08, 0.0, abs(fbm(c * 6.0 + uSeed) - 0.5)) * smoothstep(0.95, 0.3, r);
    float core = smoothstep(0.42, 0.0, r + (fbm(c * 5.0 + uT) - 0.5) * 0.2);
    float heat = clamp(rays * 1.2 + web * 0.9 + core * 1.4, 0.0, 2.0) * uK;
    vec3 col = mix(vec3(0.9, 0.12, 0.02), vec3(2.6, 1.3, 0.35), clamp(heat - 0.6, 0.0, 1.0)) * heat;
    gl_FragColor = vec4(col * uA, 1.0); }`;
const SCORCH_FRAG = /* glsl */`
  uniform float uT, uK, uA, uSeed; varying vec2 vUv;
  ${NOISE}
  void main(){ vec2 c = vUv * 2.0 - 1.0; float r = length(c * vec2(1.0, 0.25));
    float n = fbm(vUv * vec2(3.0, 18.0) + uSeed + vec2(0.0, -uT * 0.6));
    float m = smoothstep(1.0, 0.55, r + (n - 0.5) * 0.5);
    float lick = smoothstep(0.45, 0.85, n) * m;
    vec3 col = vec3(2.2, 0.7, 0.12) * lick * uK + vec3(0.6, 0.1, 0.02) * m * uK * 0.4;
    gl_FragColor = vec4(col * uA, 1.0); }`;

// ---------------------------------------------------------------- textures
function crescentTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 256, 0);
  grd.addColorStop(0, 'rgba(255,255,255,0)'); grd.addColorStop(0.55, 'rgba(255,255,255,0.65)'); grd.addColorStop(1, 'rgba(255,255,255,1)');
  g.fillStyle = grd;
  g.beginPath(); g.moveTo(0, 64); g.quadraticCurveTo(128, -30, 256, 40); g.quadraticCurveTo(140, 20, 0, 64); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function petalTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(28, 34, 2, 32, 32, 30);
  grd.addColorStop(0, 'rgba(255,240,240,1)'); grd.addColorStop(0.5, 'rgba(255,120,140,1)'); grd.addColorStop(1, 'rgba(200,30,60,0)');
  g.fillStyle = grd; g.beginPath(); g.ellipse(32, 32, 26, 16, 0.4, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export class Skills {
  constructor(scene, fx) {
    this.scene = scene; this.fx = fx; this.items = [];
    // ice spikes: one instanced mesh, reused
    const ice = new THREE.MeshStandardMaterial({ color: 0xbfe6ff, emissive: new THREE.Color(0.25, 0.6, 1.2), emissiveIntensity: 1, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.92 });
    const cone = new THREE.ConeGeometry(0.32, 1, 5); cone.translate(0, 0.5, 0);
    this.ice = new THREE.InstancedMesh(cone, ice, 160); this.ice.count = 0; this.ice.frustumCulled = false; this.ice.castShadow = true;
    scene.add(this.ice); this.spikes = [];
    // lava rocks
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x2a1a14, emissive: new THREE.Color(1.6, 0.4, 0.06), emissiveIntensity: 1, roughness: 0.8 });
    this.rocks = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.22, 0), rockMat, 220); this.rocks.count = 0; this.rocks.frustumCulled = false;
    scene.add(this.rocks); this.rockList = [];
    this.crescentTex = crescentTexture(); this.petalTex = petalTexture();
    // petals: points with a petal texture
    this.petals = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ map: this.petalTex, size: 0.22, transparent: true, depthWrite: false, color: 0xffffff, sizeAttenuation: true }));
    this.petalPos = new Float32Array(600 * 3); this.petalList = [];
    this.petals.geometry.setAttribute('position', new THREE.BufferAttribute(this.petalPos, 3).setUsage(THREE.DynamicDrawUsage));
    this.petals.frustumCulled = false; this.petals.renderOrder = 8; scene.add(this.petals);
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(); this._v = new THREE.Vector3();
  }

  add(item) { this.items.push(item); return item; }

  // ---------------------------------------------------------- telegraphs
  /** A red circle that fills over `dur`, then calls onFire. */
  warnCircle(pos, r, dur, onFire, color = new THREE.Color(1.6, 0.25, 0.08)) {
    const m = decal(r * 2, r * 2, RING_FRAG, { uColor: { value: color } });
    m.position.set(pos.x, (pos.y || 0) + 0.04, pos.z); this.scene.add(m);
    let t = 0;
    return this.add({ update: dt => {
      t += dt; const k = Math.min(1, t / dur);
      m.material.uniforms.uK.value = k; m.material.uniforms.uT.value = t;
      if (k >= 1) { this.scene.remove(m); m.geometry.dispose(); onFire?.(); return false; }
      return true;
    } });
  }
  /** A band on the ground from a to b, width w, filling over dur. */
  warnBand(a, b, w, dur, onFire, color = new THREE.Color(1.6, 0.35, 0.08)) {
    const len = Math.hypot(b.x - a.x, b.z - a.z);
    const m = decal(w, len, BAND_FRAG, { uColor: { value: color } });
    m.position.set((a.x + b.x) / 2, 0.05, (a.z + b.z) / 2);
    m.rotation.order = 'YXZ'; m.rotation.y = Math.atan2(b.x - a.x, b.z - a.z); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.PI;
    this.scene.add(m);
    let t = 0;
    return this.add({ update: dt => {
      t += dt; const k = Math.min(1, t / dur);
      m.material.uniforms.uK.value = k; m.material.uniforms.uT.value = t;
      if (k >= 1) { this.scene.remove(m); onFire?.(); return false; }
      return true;
    } });
  }

  // ---------------------------------------------------------- 焚天: a lava eruption (the reference's molten crater)
  lavaBurst(pos, r = 2.4, { light = true } = {}) {
    const fx = this.fx, y = (pos.y || 0);
    const crater = decal(r * 2.6, r * 2.6, CRATER_FRAG, {});
    crater.position.set(pos.x, y + 0.03, pos.z); crater.rotation.z = rand(0, 6); this.scene.add(crater);
    // fountain of molten sparks + embers, a column of fire, smoke, flying glowing rocks
    const hot = new THREE.Color(2.4, 0.9, 0.2), deep = new THREE.Color(1.4, 0.25, 0.04);
    for (let i = 0; i < 140; i++) {
      const a = rand(0, Math.PI * 2), s = rand(0.2, 1);
      fx.add.emit(new THREE.Vector3(pos.x + Math.cos(a) * r * 0.3 * s, y + 0.1, pos.z + Math.sin(a) * r * 0.3 * s),
        new THREE.Vector3(Math.cos(a) * rand(1, 6), rand(4, 14), Math.sin(a) * rand(1, 6)), Math.random() < 0.5 ? hot : deep,
        { size: rand(0.05, 0.16), life: rand(0.5, 1.4), drag: 0.8, grav: -14 });
    }
    for (let i = 0; i < 26; i++) fx.add.emit(new THREE.Vector3(pos.x + rand(-0.4, 0.4), y + rand(0.2, 2.5), pos.z + rand(-0.4, 0.4)),
      new THREE.Vector3(rand(-1, 1), rand(2, 7), rand(-1, 1)), new THREE.Color(1.8, 0.55, 0.12), { size: rand(0.6, 1.4), life: rand(0.25, 0.55), drag: 2, grav: 2, alpha: 0.8, grow: 1.2 });
    for (let i = 0; i < 18; i++) fx.alpha.emit(new THREE.Vector3(pos.x + rand(-1, 1), y + rand(0.5, 2), pos.z + rand(-1, 1)),
      new THREE.Vector3(rand(-1, 1), rand(1, 3), rand(-1, 1)), new THREE.Color(0.12, 0.08, 0.08), { size: rand(0.8, 1.6), life: rand(1.2, 2.2), drag: 1, grav: 0.5, alpha: 0.5, grow: 1.5 });
    for (let i = 0; i < 10; i++) {
      const a = rand(0, Math.PI * 2);
      this.rockList.push({ p: new THREE.Vector3(pos.x, y + 0.4, pos.z), v: new THREE.Vector3(Math.cos(a) * rand(2, 6), rand(4, 9), Math.sin(a) * rand(2, 6)),
        r: new THREE.Euler(rand(0, 6), rand(0, 6), 0), w: rand(4, 12), s: rand(0.4, 1.0), life: rand(1.2, 1.8), y0: y });
    }
    fx.shockwave(new THREE.Vector3(pos.x, y, pos.z), r * 1.3, 0.45, new THREE.Color(1.6, 0.6, 0.15));
    if (light) fx.light(new THREE.Vector3(pos.x, y + 1.5, pos.z), 0xff6a20, 90, 0.6, 16);
    let t = 0;
    this.add({ update: dt => {
      t += dt; const k = Math.max(0, 1 - t / 3.2);
      crater.material.uniforms.uK.value = Math.min(1, t * 6) * k * k; crater.material.uniforms.uT.value = t;
      if (Math.random() < dt * 30 * k) fx.add.emit(new THREE.Vector3(pos.x + rand(-r, r) * 0.6, y + 0.1, pos.z + rand(-r, r) * 0.6), new THREE.Vector3(rand(-0.3, 0.3), rand(0.6, 2), rand(-0.3, 0.3)),
        new THREE.Color(1.8, 0.5, 0.1), { size: rand(0.02, 0.05), life: rand(0.5, 1.2), drag: 0.6, grav: 0.4 });
      if (k <= 0) { this.scene.remove(crater); return false; }
      return true;
    } });
  }

  // ---------------------------------------------------------- 龙息: a stream of fire from the jaws to a ground point
  breath(from, to, dt) {
    const fx = this.fx, d = this._v.copy(to).sub(from), L = d.length(); d.normalize();
    for (let i = 0; i < 10; i++) {
      const v = d.clone().multiplyScalar(rand(26, 40)).add(new THREE.Vector3(rand(-2, 2), rand(-2, 2), rand(-2, 2)));
      fx.add.emit(from.clone().addScaledVector(d, rand(0, 2)), v, Math.random() < 0.4 ? new THREE.Color(2.6, 1.6, 0.6) : new THREE.Color(2.0, 0.6, 0.12),
        { size: rand(0.5, 1.4), life: L / 33 * rand(0.8, 1.1), drag: 0.2, grav: -2, alpha: 0.9, grow: 1.4 });
    }
    void dt;
  }
  /** Burning ground along a line, hurting while it lasts (the caller tests the band). */
  scorch(a, b, w = 3.2, dur = 3.5) {
    const len = Math.hypot(b.x - a.x, b.z - a.z);
    const m = decal(w, len, SCORCH_FRAG, {});
    m.position.set((a.x + b.x) / 2, 0.06, (a.z + b.z) / 2);
    m.rotation.order = 'YXZ'; m.rotation.y = Math.atan2(b.x - a.x, b.z - a.z); m.rotation.x = -Math.PI / 2;
    this.scene.add(m);
    let t = 0; const fx = this.fx;
    return this.add({ a: a.clone(), b: b.clone(), w, burning: true, update(dt) {
      t += dt; const k = Math.min(1, t * 4) * Math.max(0, 1 - Math.max(0, t - dur + 1));
      m.material.uniforms.uK.value = k; m.material.uniforms.uT.value = t;
      if (Math.random() < dt * 40 * k) {
        const u = Math.random(), p = new THREE.Vector3().lerpVectors(this.a, this.b, u); p.x += rand(-w, w) * 0.3; p.z += rand(-w, w) * 0.3;
        fx.add.emit(p.setY(0.1), new THREE.Vector3(rand(-0.3, 0.3), rand(1.5, 4), rand(-0.3, 0.3)), new THREE.Color(2.0, 0.7, 0.15), { size: rand(0.3, 0.8), life: rand(0.3, 0.6), drag: 1, grav: 1.5, alpha: 0.85, grow: 1 });
      }
      this.burning = k > 0.3;
      if (t > dur) { m.parent?.remove(m); return false; }
      return true;
    } });
  }

  // ---------------------------------------------------------- 易水寒: a crescent of ice spikes thrown forward
  /** Returns the schedule [{x, z, at}] of spike rows (the caller deals damage when a row reaches someone). */
  iceWave(origin, yaw, { range = 9, spread = 0.42 } = {}) {
    const fx = this.fx, fw = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)), rt = new THREE.Vector3(fw.z, 0, -fw.x);
    const rows = [];
    for (let d = 1.4; d <= range; d += 0.75) {
      const n = 2 + Math.floor(d * 0.7), at = d * 0.035;
      for (let j = 0; j < n; j++) {
        const u = n === 1 ? 0 : (j / (n - 1) - 0.5) * 2, lat = u * d * spread + rand(-0.25, 0.25);
        const p = origin.clone().addScaledVector(fw, d + rand(-0.2, 0.2)).addScaledVector(rt, lat); p.y = origin.y || 0;
        this.spikes.push({ p, at, t: 0, h: rand(1.0, 2.2) * (1.2 - Math.abs(u) * 0.4), tilt: new THREE.Euler(rand(-0.35, 0.35) + 0.25, yaw + rand(-0.4, 0.4), rand(-0.35, 0.35)), life: 1.5 + rand(0, 0.3) });
      }
      rows.push({ d, at });
      setTimeout(() => {
        const c = origin.clone().addScaledVector(fw, d);
        for (let i = 0; i < 8; i++) fx.add.emit(c.clone().addScaledVector(rt, rand(-d, d) * spread).setY((origin.y || 0) + 0.2), new THREE.Vector3(rand(-1, 1), rand(1.5, 4), rand(-1, 1)),
          new THREE.Color(0.7, 1.3, 2.2), { size: rand(0.03, 0.08), life: rand(0.4, 0.9), drag: 1.5, grav: -6 });
      }, at * 1000);
    }
    fx.light(origin.clone().addScaledVector(fw, 3).setY(1.5), 0x8ac8ff, 70, 0.7, 16);
    fx.shockwave(origin.clone().addScaledVector(fw, 1.2), 2.4, 0.4, new THREE.Color(0.6, 0.9, 1.6));
    return { fw, rt, rows, range, spread };
  }

  // ---------------------------------------------------------- 图穷匕见: a golden line, then the cut goes off along it
  goldDash(a, b, onDetonate) {
    const fx = this.fx, len = a.distanceTo(b), dir = b.clone().sub(a).normalize();
    const geo = new THREE.PlaneGeometry(0.9, len);
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.2, 0.8), transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const m = new THREE.Mesh(geo, mat);
    m.position.copy(a).add(b).multiplyScalar(0.5).setY((a.y || 0) + 1.0);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir); m.renderOrder = 8; this.scene.add(m);
    for (let i = 0; i < 60; i++) { const p = a.clone().lerp(b, Math.random()).setY((a.y || 0) + rand(0.4, 1.8));
      fx.add.emit(p, new THREE.Vector3(rand(-1, 1), rand(-0.5, 1), rand(-1, 1)).multiplyScalar(2), new THREE.Color(2.2, 1.6, 0.5), { size: rand(0.02, 0.06), life: rand(0.3, 0.7), drag: 2, grav: -2 }); }
    let t = 0, gone = false;
    this.add({ update: dt => {
      t += dt;
      m.scale.x = 1 - Math.min(1, t / 0.4) * 0.85; mat.opacity = Math.max(0, 1 - t / 0.55);
      if (t > 0.32 && !gone) {
        gone = true;
        // the delayed cuts: crossed slashes all along the line
        const n = Math.max(3, Math.round(len / 1.4));
        for (let i = 0; i < n; i++) setTimeout(() => this.slashMark(a.clone().lerp(b, (i + 0.5) / n).setY((a.y || 0) + rand(0.8, 1.4)), new THREE.Color(2.6, 1.9, 0.7)), i * 25);
        onDetonate?.();
      }
      if (t > 0.6) { this.scene.remove(m); geo.dispose(); return false; }
      return true;
    } });
  }
  /** A crossed slash mark that flashes and opens (hit confirmation / big cuts). */
  slashMark(p, color = new THREE.Color(2.4, 2.2, 1.8), size = 2.2) {
    const mats = [];
    const g = new THREE.Group(); g.position.copy(p);
    for (const r of [0.65, -0.65]) {
      const mat = new THREE.MeshBasicMaterial({ map: this.crescentTex, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const q = new THREE.Mesh(new THREE.PlaneGeometry(size, size * 0.4), mat); q.rotation.z = r + rand(-0.2, 0.2); g.add(q); mats.push(mat);
    }
    g.lookAt(p.clone().add(new THREE.Vector3(rand(-1, 1), 0.2, rand(-1, 1)))); g.renderOrder = 9; this.scene.add(g);
    this.fx.light(p, 0xffd890, 40, 0.15, 8);
    let t = 0;
    this.add({ update: dt => {
      t += dt; const k = t / 0.28;
      g.scale.set(0.6 + k * 0.8, 1 - k * 0.5, 1);
      for (const m of mats) m.opacity = Math.max(0, 1 - k);
      if (k >= 1) { this.scene.remove(g); return false; }
      return true;
    } });
  }

  // ---------------------------------------------------------- 风萧萧: wind blades and plum petals round the hero
  windStorm(getCenter, dur = 2.6) {
    const blades = [];
    for (let i = 0; i < 9; i++) {
      const mat = new THREE.MeshBasicMaterial({ map: this.crescentTex, color: i % 3 === 0 ? new THREE.Color(2.4, 0.8, 0.9) : new THREE.Color(1.4, 2.2, 2.4), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, opacity: 0 });
      const q = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.0), mat); q.renderOrder = 8; this.scene.add(q);
      blades.push({ q, mat, a: (i / 9) * Math.PI * 2, r: rand(1.6, 4.2), y: rand(0.4, 2.4), w: rand(5, 9) * (i % 2 ? 1 : -1) });
    }
    for (let i = 0; i < 260; i++) this.petalList.push({ a: rand(0, Math.PI * 2), r: rand(0.8, 5.5), y: rand(0, 3.5), w: rand(2.5, 6), vy: rand(-0.3, 0.8), life: dur + rand(0, 1.2), c: getCenter });
    let t = 0;
    this.add({ update: dt => {
      t += dt; const c = getCenter(), k = Math.min(1, t * 4) * Math.min(1, Math.max(0, (dur - t) * 3));
      for (const b of blades) {
        b.a += b.w * dt; const x = c.x + Math.cos(b.a) * b.r, z = c.z + Math.sin(b.a) * b.r;
        b.q.position.set(x, c.y + b.y + Math.sin(t * 4 + b.a) * 0.3, z);
        b.q.lookAt(c.x, c.y + b.y, c.z); b.q.rotateY(Math.PI / 2 * Math.sign(b.w)); b.q.rotateZ(Math.sin(t * 6 + b.a) * 0.4);
        b.mat.opacity = k * 0.9;
      }
      if (t > dur) { for (const b of blades) this.scene.remove(b.q); return false; }
      return true;
    } });
  }

  // ---------------------------------------------------------- 火球: the emperor's second-phase fireballs
  /** A ball of fire from `from` toward `to` on a low arc. `near(p)` is asked every frame (true = burst here);
   *  onBurst(p) fires where it bursts (it always bursts on reaching `to`). */
  fireball(from, to, { speed = 17, near = null, onBurst = null, glow = null } = {}) {
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 1.6, 0.5), fog: false }));
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: new THREE.Color(2.6, 0.9, 0.2), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.scale.setScalar(2.2); core.add(halo); core.position.copy(from); this.scene.add(core);
    const a = from.clone(), b = to.clone(), L = a.distanceTo(b), dur = L / speed, p = new THREE.Vector3();
    let t = 0, done = false; const fx = this.fx;
    const burst = at => {
      if (done) return; done = true; this.scene.remove(core); core.geometry.dispose();
      const g = at.clone().setY(to.y);
      this.lavaBurst(g, 1.9);
      fx.light(g.clone().setY(g.y + 1), 0xff8a40, 70, 0.35, 12);
      onBurst?.(g);
    };
    return this.add({ update: dt => {
      if (done) return false;
      t += dt; const k = Math.min(1, t / dur);
      p.lerpVectors(a, b, k); p.y += Math.sin(k * Math.PI) * Math.min(3, L * 0.12);
      core.position.copy(p); halo.material.rotation += dt * 6; halo.scale.setScalar(2.0 + Math.sin(t * 30) * 0.3);
      for (let i = 0; i < 3; i++) fx.add.emit(p.clone().add(new THREE.Vector3(rand(-0.2, 0.2), rand(-0.2, 0.2), rand(-0.2, 0.2))), new THREE.Vector3(rand(-0.6, 0.6), rand(0.2, 1.4), rand(-0.6, 0.6)),
        new THREE.Color(2.4, rand(0.6, 1.1), 0.15), { size: rand(0.25, 0.6), life: rand(0.25, 0.5), drag: 2, grav: 1.5, alpha: 0.85, grow: 1.3 });
      if (k >= 1 || near?.(p)) { burst(p); return false; }
      return true;
    } });
  }

  // ---------------------------------------------------------- 剑气: a crescent of sword-light skimming the ground
  swordWave(from, dir, { speed = 22, range = 26, color = new THREE.Color(2.6, 0.9, 0.3), near = null, onHit = null } = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.2), new THREE.MeshBasicMaterial({ map: this.crescentTex, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    m.rotation.order = 'YXZ'; m.rotation.y = Math.atan2(dir.x, dir.z) + Math.PI / 2; m.rotation.x = -Math.PI / 2 * 0.15;
    const p = from.clone().setY(from.y + 0.9); m.position.copy(p); this.scene.add(m);
    let s = 0, done = false; const fx = this.fx;
    return this.add({ update: dt => {
      if (done) return false;
      s += speed * dt; m.position.copy(p).addScaledVector(dir, s);
      m.material.opacity = Math.min(1, (range - s) / 4) * (0.85 + Math.sin(s * 3) * 0.15);
      if (Math.random() < 0.7) fx.add.emit(m.position.clone().add(new THREE.Vector3(rand(-1.5, 1.5), rand(-0.6, 0.6), rand(-1.5, 1.5))), new THREE.Vector3(rand(-1, 1), rand(0.5, 2), rand(-1, 1)), color.clone(), { size: rand(0.05, 0.14), life: rand(0.3, 0.6), drag: 1, grav: -2 });
      if (near?.(m.position)) { done = true; onHit?.(m.position.clone()); this.scene.remove(m); return false; }
      if (s > range) { this.scene.remove(m); m.geometry.dispose(); return false; }
      return true;
    } });
  }

  // ---------------------------------------------------------- 雷: lightning
  /** A jagged camera-independent ribbon (two crossed strips) through points. */
  ribbon(pts, width, color) {
    const n = pts.length, pos = new Float32Array(n * 4 * 3), idx = [];
    for (let i = 0; i < n; i++) {
      const p = pts[i], w = width * (1 - i / n * 0.5);
      pos.set([p.x - w, p.y, p.z, p.x + w, p.y, p.z, p.x, p.y, p.z - w, p.x, p.y, p.z + w], i * 12);
      if (i < n - 1) { const a = i * 4, c = (i + 1) * 4; idx.push(a, a + 1, c + 1, a, c + 1, c, a + 2, a + 3, c + 3, a + 2, c + 3, c + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    m.frustumCulled = false; m.renderOrder = 9; return m;
  }
  jagged(from, to, n = 18, amp = 1.6) {
    const pts = [], d = to.clone().sub(from);
    for (let i = 0; i <= n; i++) {
      const k = i / n, j = (i === 0 || i === n) ? 0 : amp * Math.sin(k * Math.PI);
      pts.push(from.clone().addScaledVector(d, k).add(new THREE.Vector3(rand(-j, j), rand(-j, j) * 0.3, rand(-j, j))));
    }
    return pts;
  }
  /** A bolt out of the sky onto a point (with two branches); flickers and fades. */
  bolt(to, { height = 34, width = 0.16, color = new THREE.Color(1.6, 1.9, 2.8), life = 0.5, from = null, branches = 5, ground = true, haze: hazeW = 11 } = {}) {
    // 亢金龙-style: a white-hot core in a blue sheath and a wide haze, forking branches with their own forks, flickering
    // and re-striking two or three times, and where it lands a burst of light and arcs crawling over the ground
    from = from ? from.clone() : to.clone().add(new THREE.Vector3(rand(-3, 3), height, rand(-3, 3)));
    const L = from.distanceTo(to), main = this.jagged(from, to, Math.max(14, Math.round(L * 0.8)), Math.min(2.6, L * 0.07)), group = new THREE.Group();
    const core = new THREE.Color(3.2, 3.3, 3.6), sheath = color.clone().multiplyScalar(0.55), haze = color.clone().multiplyScalar(0.07);
    group.add(this.ribbon(main, width, core), this.ribbon(main, width * 3.2, sheath), this.ribbon(main, width * hazeW, haze));
    const fork = (pts, n, w, depth) => {
      for (let b = 0; b < n; b++) {
        const k = Math.floor(rand(2, pts.length * 0.8)), s0 = pts[k], len = rand(3, 9) * (depth ? 0.55 : 1);
        const dir = pts[Math.min(pts.length - 1, k + 1)].clone().sub(s0).normalize().add(new THREE.Vector3(rand(-1, 1), rand(-0.4, 0.1), rand(-1, 1))).normalize();
        const br = this.jagged(s0, s0.clone().addScaledVector(dir, len), 8, len * 0.12);
        group.add(this.ribbon(br, w, core.clone().multiplyScalar(0.75)), this.ribbon(br, w * 3, sheath.clone().multiplyScalar(0.6)));
        if (!depth) fork(br, 2, w * 0.55, 1);
      }
    };
    fork(main, branches, width * 0.6, 0);
    this.scene.add(group);
    // the light where it lands
    let splash = null;
    if (ground && this.glowTex) {
      splash = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTex, color: new THREE.Color(1.4, 1.8, 3.0), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      splash.position.copy(to).add(new THREE.Vector3(0, 0.5, 0)); splash.scale.set(4.5, 2.6, 1); this.scene.add(splash);
      for (let i = 0; i < 7; i++) {                                     // arcs crawling out over the ground
        const a = rand(0, Math.PI * 2), r = rand(1.5, 4.5), e = to.clone().add(new THREE.Vector3(Math.cos(a) * r, 0.08, Math.sin(a) * r));
        group.add(this.ribbon(this.jagged(to.clone().setY(to.y + 0.08), e, 7, 0.35).map(q => q.setY(to.y + 0.08 + Math.random() * 0.15)), 0.05, core.clone().multiplyScalar(0.6)));
      }
    }
    let t = 0;
    this.add({ update: dt => {
      t += dt; const k = t / life;
      // flicker: a hard first flash, then re-strikes at 0.14 and 0.28 s, fading
      const pulse = Math.max(Math.exp(-t * 26), 0.8 * Math.exp(-Math.abs(t - 0.14) * 40), 0.6 * Math.exp(-Math.abs(t - 0.28) * 40));
      const o = Math.max(0, (1 - k)) * (0.35 + 0.65 * pulse) * (0.8 + 0.2 * Math.sin(t * 120));
      group.traverse(m => { if (m.material) m.material.opacity = o; });
      if (splash) { splash.material.opacity = Math.min(0.8, o); splash.scale.set(4.5 + t * 4, 2.6 + t * 1.5, 1); }
      if (k >= 1) { this.scene.remove(group); group.traverse(m => m.geometry?.dispose()); if (splash) this.scene.remove(splash); return false; }
      return true;
    } });
  }
  /** 天雷: a blue warning ring, then the strike — onHit(p) is called at the moment it lands. */
  strike(p, { warn = 0.9, r = 1.9, onHit, from = null, width = 0.22, branches, haze } = {}) {
    p = p.clone(); p.y = p.y || 0;
    this.warnCircle(p, r, warn, () => {
      const src = typeof from === 'function' ? from() : from;
      this.bolt(p, src ? { from: src, width, life: 0.5, ...(branches ? { branches } : {}), ...(haze ? { haze } : {}) } : {});
      const fx = this.fx;
      fx.light(p.clone().setY(3), 0xa8c8ff, 60, 0.18, 14);
      fx.shockwave(p, r * 1.6, 0.35, new THREE.Color(1.2, 1.6, 2.6));
      for (let i = 0; i < 50; i++) fx.add.emit(p.clone().setY(0.2), new THREE.Vector3(rand(-1, 1), rand(0.3, 1.5), rand(-1, 1)).multiplyScalar(rand(3, 9)), new THREE.Color(1.6, 2.0, 3.0), { size: rand(0.02, 0.06), life: rand(0.2, 0.6), drag: 2, grav: -9 });
      const scar = decal(r * 2.2, r * 2.2, CRATER_FRAG, {}); scar.position.set(p.x, p.y + 0.03, p.z); scar.rotation.z = rand(0, 6); scar.material.uniforms.uK.value = 0.8;
      scar.material.uniforms.uA.value = 0.5; this.scene.add(scar);
      let t = 0; this.add({ update: dt => { t += dt; scar.material.uniforms.uK.value = Math.max(0, 0.7 - t * 0.5); if (t > 1.5) { this.scene.remove(scar); return false; } return true; } });
      onHit?.(p);
    }, new THREE.Color(0.6, 1.0, 2.2));
  }
  /** Electric arcs crawling over a body given as a list of points (re-drawn several times a second). */
  arcs(getPts, dur = 2, radius = 1.8) {
    let t = 0, cur = null, next = 0;
    this.add({ update: dt => {
      t += dt; next -= dt;
      if (next <= 0) {
        next = 0.06;
        if (cur) { this.scene.remove(cur); cur.traverse(o => o.geometry?.dispose()); }
        cur = new THREE.Group();
        const pts = getPts();
        for (let i = 0; i < 5 && pts.length > 4; i++) {
          const a = Math.floor(rand(0, pts.length - 3)), b = Math.min(pts.length - 1, a + Math.floor(rand(1, 4)));
          const off = () => new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).normalize().multiplyScalar(radius);
          cur.add(this.ribbon(this.jagged(pts[a].clone().add(off()), pts[b].clone().add(off()), 7, 0.7), 0.09, new THREE.Color(1.8, 2.3, 3.6)));
        }
        this.scene.add(cur);
      }
      if (t > dur) { if (cur) this.scene.remove(cur); return false; }
      return true;
    } });
  }

  // ---------------------------------------------------------- per frame
  update(dt) {
    // effects spawned from inside another's update (a warn ring firing its bolt) land in the fresh list, not the one being swept
    const cur = this.items; this.items = [];
    const keep = cur.filter(i => i.update(dt) !== false);
    this.items = keep.concat(this.items);
    // ice spikes: shoot up fast, stand, then sink and shatter
    const M = this._m, Q = this._q, S = this._s;
    let n = 0;
    this.spikes = this.spikes.filter(s => {
      s.t += dt; const t = s.t - s.at;
      if (t < 0) return true;
      if (t > s.life) {
        for (let i = 0; i < 6; i++) this.fx.add.emit(s.p.clone().setY(s.p.y + rand(0.2, s.h)), new THREE.Vector3(rand(-2, 2), rand(0, 3), rand(-2, 2)), new THREE.Color(0.8, 1.3, 2.0), { size: rand(0.03, 0.07), life: rand(0.3, 0.6), drag: 1, grav: -9 });
        return false;
      }
      const grow = Math.min(1, t / 0.09), sink = Math.max(0, (t - s.life + 0.35) / 0.35);
      if (n < this.ice.count + 200 && n < 160) {
        Q.setFromEuler(s.tilt); S.set(1 + grow * 0.2, s.h * grow * (1 - sink), 1 + grow * 0.2);
        M.compose(s.p, Q, S); this.ice.setMatrixAt(n++, M);
      }
      return true;
    });
    this.ice.count = n; this.ice.instanceMatrix.needsUpdate = true;
    // lava rocks
    n = 0;
    this.rockList = this.rockList.filter(r => {
      r.life -= dt; if (r.life <= 0) return false;
      r.v.y -= 18 * dt; r.p.addScaledVector(r.v, dt);
      if (r.p.y < r.y0 + 0.1) { r.p.y = r.y0 + 0.1; r.v.multiplyScalar(0.4); r.v.y = Math.abs(r.v.y) * 0.3; }
      r.r.x += r.w * dt; r.r.y += r.w * 0.7 * dt;
      if (n < 220) { Q.setFromEuler(r.r); S.setScalar(r.s * Math.min(1, r.life * 2)); M.compose(r.p, Q, S); this.rocks.setMatrixAt(n++, M); }
      return true;
    });
    this.rocks.count = n; this.rocks.instanceMatrix.needsUpdate = true;
    // petals swirl round whoever called the storm, then fall
    n = 0; const P = this.petalPos;
    this.petalList = this.petalList.filter(p => {
      p.life -= dt; if (p.life <= -1.5) return false;
      const c = p.c();
      if (p.life > 0) { p.a += p.w * dt; p.r += Math.sin(p.a * 2) * dt * 0.5; p.y += p.vy * dt; }
      else { p.y -= dt * 1.2; p.r += dt * 1.5; }
      if (n < 600) P.set([c.x + Math.cos(p.a) * p.r, Math.max(0.03, c.y + p.y), c.z + Math.sin(p.a) * p.r], 3 * n++);
      return true;
    });
    this.petals.geometry.setDrawRange(0, n); this.petals.geometry.attributes.position.needsUpdate = true;
  }
}
