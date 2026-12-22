// 祖龙 — the Ancestral Dragon the First Emperor calls out of the cloud sea. A straight model (Meshy, made from a
// side-view sheet of a dragon laid out like a ruler) is bent along a spine in the vertex shader; the spine is the
// trail the head has flown, so the body follows the head like a snake. The head flies paths (orbits round the hall,
// dives, skims across the yard, hovers to breathe fire); the game reads head/spine points for hits.
import * as THREE from 'three';
import { loadGLTF } from '../assets.js';

const N = 160;                         // spine samples (texture width)
const rand = (a, b) => a + Math.random() * (b - a);
const UP = new THREE.Vector3(0, 1, 0);

/** Patch a standard material so its vertices are placed along the spine texture. */
function bendMaterial(mat, spineTex, info, neck = false) {
  mat = mat.clone();
  mat.onBeforeCompile = sh => {
    sh.uniforms.uSpine = { value: spineTex };
    sh.uniforms.uMinX = { value: info.minX }; sh.uniforms.uLen = { value: info.len }; sh.uniforms.uFlip = { value: info.flip };
    sh.uniforms.uCY = { value: info.cy }; sh.uniforms.uCZ = { value: info.cz }; sh.uniforms.uScale = { value: info.scale };
    for (const k of ['uHs', 'uHe', 'uNe', 'uC0', 'uC1', 'uOv']) sh.uniforms[k] = { value: info[k] }; sh.uniforms.uNeck = { value: neck ? 1 : 0 }; sh.uniforms.uBody = { value: info.body }; sh.uniforms.uCopy = { value: new THREE.Vector4(...(neck || [0, 1, 0, 1])) };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        uniform sampler2D uSpine; uniform float uMinX, uLen, uFlip, uCY, uCZ, uScale, uNeck, uHs, uHe, uNe, uC0, uC1, uOv; uniform vec4 uCopy;
        // model length -> spine length: the head keeps its own proportions [0,uHs] -> [0,uHe]; the spine from uHe to uNe is
        // the neck (a copy of a plain stretch of mid-body, uC0..uC1); the rest of the model [uHs,1] -> [uNe,1]
        attribute float aHead;   // 1: rides with the head (the mane's back flames reach past the cut)
        // legs ride the body's frame at the hip as one rigid piece, aRig = (hip, weight): bent point by point along the spine
        // like the body, legs that stand ~6 m off it twist into blobs wherever the body curves
        attribute vec2 aRig; uniform float uBody;
        // the neck runs uOv past both joints, into the head and the body, so the cut edges are covered
        float remapS(float s){ if (uNeck > 0.5) return uCopy.z + clamp((s - uCopy.x) / (uCopy.y - uCopy.x), 0.0, 1.0) * (uCopy.w - uCopy.z);
          return aHead > 0.5 ? s * uHe / uHs : uNe + (s - uHs) * (1.0 - uNe) / (1.0 - uHs); }
        vec4 spineAt(float s, float row){ return texture2D(uSpine, vec2(s * ${(N - 1) / N} + ${0.5 / N}, (row + 0.5) / 4.0)); }`)
      .replace('#include <beginnormal_vertex>', `
        float sS = remapS(clamp(uFlip > 0.0 ? (uMinX + uLen - position.x) / uLen : (position.x - uMinX) / uLen, 0.0, 1.0));
        float sH = remapS(aRig.x), sF = mix(sS, sH, aRig.y);
        vec3 spT = spineAt(sF, 1.0).xyz, spN = spineAt(sF, 2.0).xyz, spB = spineAt(sF, 3.0).xyz;
        vec3 spP = mix(spineAt(sS, 0.0).xyz, spineAt(sH, 0.0).xyz + spT * (sS - sH) * uBody, aRig.y);
        vec3 objectNormal = normalize(spT * (uFlip > 0.0 ? -normal.x : normal.x) + spN * normal.y + spB * (uFlip > 0.0 ? -normal.z : normal.z));
        #ifdef USE_TANGENT
          vec3 objectTangent = vec3(tangent.xyz);
        #endif`)
      .replace('#include <begin_vertex>', `
        vec3 transformed = spP + (spN * (position.y - uCY) + spB * (uFlip > 0.0 ? -(position.z - uCZ) : (position.z - uCZ))) * uScale;`);
  };
  mat.customProgramCacheKey = () => 'bend' + info.flip + (neck ? 'n' + neck.join() : '');
  return mat;
}
/** The same bend for the shadow pass, so the dragon's shadow on the yard has its real shape. */
function bendDepth(spineTex, info, neck = false) {
  const mat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  mat.onBeforeCompile = sh => {
    sh.uniforms.uSpine = { value: spineTex };
    sh.uniforms.uMinX = { value: info.minX }; sh.uniforms.uLen = { value: info.len }; sh.uniforms.uFlip = { value: info.flip };
    sh.uniforms.uCY = { value: info.cy }; sh.uniforms.uCZ = { value: info.cz }; sh.uniforms.uScale = { value: info.scale };
    for (const k of ['uHs', 'uHe', 'uNe', 'uC0', 'uC1', 'uOv']) sh.uniforms[k] = { value: info[k] }; sh.uniforms.uNeck = { value: neck ? 1 : 0 }; sh.uniforms.uBody = { value: info.body }; sh.uniforms.uCopy = { value: new THREE.Vector4(...(neck || [0, 1, 0, 1])) };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        uniform sampler2D uSpine; uniform float uMinX, uLen, uFlip, uCY, uCZ, uScale, uNeck, uHs, uHe, uNe, uC0, uC1, uOv; uniform vec4 uCopy;
        // model length -> spine length: the head keeps its own proportions [0,uHs] -> [0,uHe]; the spine from uHe to uNe is
        // the neck (a copy of a plain stretch of mid-body, uC0..uC1); the rest of the model [uHs,1] -> [uNe,1]
        attribute float aHead;   // 1: rides with the head (the mane's back flames reach past the cut)
        // legs ride the body's frame at the hip as one rigid piece, aRig = (hip, weight): bent point by point along the spine
        // like the body, legs that stand ~6 m off it twist into blobs wherever the body curves
        attribute vec2 aRig; uniform float uBody;
        // the neck runs uOv past both joints, into the head and the body, so the cut edges are covered
        float remapS(float s){ if (uNeck > 0.5) return uCopy.z + clamp((s - uCopy.x) / (uCopy.y - uCopy.x), 0.0, 1.0) * (uCopy.w - uCopy.z);
          return aHead > 0.5 ? s * uHe / uHs : uNe + (s - uHs) * (1.0 - uNe) / (1.0 - uHs); }
        vec4 spineAt(float s, float row){ return texture2D(uSpine, vec2(s * ${(N - 1) / N} + ${0.5 / N}, (row + 0.5) / 4.0)); }`)
      .replace('#include <begin_vertex>', `
        float sS = remapS(clamp(uFlip > 0.0 ? (uMinX + uLen - position.x) / uLen : (position.x - uMinX) / uLen, 0.0, 1.0));
        float sH = remapS(aRig.x), sF = mix(sS, sH, aRig.y);
        vec3 spT = spineAt(sF, 1.0).xyz, spN = spineAt(sF, 2.0).xyz, spB = spineAt(sF, 3.0).xyz;
        vec3 spP = mix(spineAt(sS, 0.0).xyz, spineAt(sH, 0.0).xyz + spT * (sS - sH) * uBody, aRig.y);
        vec3 transformed = spP + (spN * (position.y - uCY) + spB * (uFlip > 0.0 ? -(position.z - uCZ) : (position.z - uCZ))) * uScale;`);
  };
  mat.customProgramCacheKey = () => 'bendDepth' + info.flip + (neck ? 'n' + neck.join() : '');
  return mat;
}

/** A stand-in dragon if the Meshy model is missing: a scaled tube with a head, gold dorsal fins and belly. */
function proceduralDragon() {
  const g = new THREE.Group();
  const L = 60, segs = 220;
  const prof = s => (s < 0.05 ? 0.6 + s * 14 : 1.3 - 0.95 * Math.pow(Math.max(0, s - 0.1) / 0.9, 1.6));
  const pts = []; for (let i = 0; i <= 40; i++) { const s = i / 40; pts.push(new THREE.Vector2(prof(s) * 1.4, s * L)); }
  const body = new THREE.LatheGeometry(pts, 18); body.rotateZ(-Math.PI / 2); body.translate(0, 0, 0);
  const scaleMat = new THREE.MeshStandardMaterial({ color: 0x14251c, metalness: 0.55, roughness: 0.35, emissive: 0x2a1a04, emissiveIntensity: 0.4 });
  g.add(new THREE.Mesh(body, scaleMat));
  const gold = new THREE.MeshStandardMaterial({ color: 0xd8a040, metalness: 0.9, roughness: 0.3, emissive: 0x5a3a08, emissiveIntensity: 0.6 });
  for (let i = 0; i < 70; i++) {
    const s = 0.04 + i / 70 * 0.9, r = prof(s) * 1.4;
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.25 * r + 0.1, 1.1 * r, 4), gold);
    fin.position.set(s * L, r * 0.9, 0); fin.rotation.z = -0.5; g.add(fin);
  }
  const head = new THREE.Mesh(new THREE.ConeGeometry(1.5, 4.5, 8), scaleMat); head.rotation.z = Math.PI / 2; head.position.set(-1.5, 0, 0); g.add(head);
  for (const z of [-0.8, 0.8]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.22, 3.2, 6), gold); horn.position.set(0.6, 1.6, z); horn.rotation.set(z * 0.4, 0, -1.1); g.add(horn);
  }
  return { obj: g, headAtMinX: true };
}

const _hp = new THREE.Vector3(), _hd = new THREE.Vector3(), _ht = new THREE.Vector3();
const _ap = new THREE.Vector3(), _ap2 = new THREE.Vector3(), _ax = new THREE.Vector3(), _ay = new THREE.Vector3(), _az = new THREE.Vector3(), _am = new THREE.Matrix4();
export class Dragon {
  constructor(scene) {
    this.scene = scene;
    this.length = 96;                   // metres of body: 1.5x the model's own proportion, a long serpent, not a carp
    this.girth = 64;                    // the cross-section is scaled as if the body were this long (the model's own build)
    this.scale = 1;
    this.trail = [];                    // head positions, newest first, spaced ~0.5 m
    this.head = new THREE.Vector3(0, -40, -60);
    this.vel = new THREE.Vector3(1, 0, 0);
    this.speed = 22;
    this.time = 0;
    this.path = null;                   // {curve, len, s, speed, onEnd, events:[{at, fn}]}
    this.mode = 'hidden';
    this.visible = false;
    this.spine = Array.from({ length: N }, () => new THREE.Vector3());
    this.frames = Array.from({ length: N }, () => ({ T: new THREE.Vector3(), N: new THREE.Vector3(), B: new THREE.Vector3() }));
    this.data = new Float32Array(N * 4 * 4);
    this.tex = new THREE.DataTexture(this.data, N, 4, THREE.RGBAFormat, THREE.FloatType);
    this.tex.magFilter = this.tex.minFilter = THREE.LinearFilter; this.tex.needsUpdate = true;
    this.root = new THREE.Group(); this.root.visible = false; scene.add(this.root);
    this.wave = 0.7;                    // side-to-side swim
    this.glow = null;
  }

  async load(url) {
    let src = null, headAtMinX = true;
    try { const g = await loadGLTF(url); src = g.scene; } catch { /* stand-in below */ }
    if (!src) { const p = proceduralDragon(); src = p.obj; headAtMinX = p.headAtMinX; src.userData.procedural = true; }
    src.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(src), size = box.getSize(new THREE.Vector3());
    // the long axis must be X (the sheet was a side view); if Meshy laid it along Z, turn it
    if (size.z > size.x * 1.5) { src.rotation.y = Math.PI / 2; src.updateMatrixWorld(true); box.setFromObject(src); box.getSize(size); }
    const info = { minX: box.min.x, len: size.x, flip: headAtMinX ? 0 : 1, cy: (box.min.y + box.max.y) / 2, cz: (box.min.z + box.max.z) / 2, scale: this.girth / size.x };
    // which end is the head? the head (jaws, whiskers, horns, front legs) has far more vertices than the tail
    if (src.isObject3D && !src.userData.procedural) {
      let lo = 0, hi = 0; const v = new THREE.Vector3();
      src.traverse(o => { if (!o.isMesh) return; const a = o.geometry.attributes.position;
        for (let i = 0; i < a.count; i += 3) { v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld); const u = (v.x - box.min.x) / size.x; if (u < 0.3) lo++; else if (u > 0.7) hi++; } });
      info.flip = hi > lo ? 1 : 0;
    }
    info.flip = this.headFlip ?? info.flip;
    // the sheet has no neck: the front claws grow right under the back of the mane. Give it one (the reference has a long
    // S of neck between head and claws): the head (model 0..HEAD) keeps its own proportions, then ~11 m of neck made of a
    // copy of plain mid-body (scales, dorsal flames, belly plates, no legs), then the rest of the body.
    const HEAD = this.neckCut ?? 0.188;
    Object.assign(info, { uHs: HEAD, uHe: HEAD * this.girth / this.length, uC0: 0.42, uC1: 0.55 });
    info.uNe = info.uHe + (this.neckLen ?? 11.5) / this.length; info.uOv = 1.5 / this.length; info.body = this.length;
    // the sheet's forelegs are stubs, its hind legs natural: the chest (model HEAD..CHEST, stub forelegs and all) is
    // replaced by a copy of the hind-leg section (body, scales and both legs, REAR0..REAR1), so the forelegs match
    const CHEST = 0.34, REAR = [0.62, 0.775];
    const restS = m => info.uNe + (m - HEAD) * (1 - info.uNe) / (1 - HEAD);
    info.copies = [
      [info.uC0, info.uC1, info.uHe - info.uOv, info.uNe + info.uOv],             // the neck: plain mid-body
      [REAR[0], REAR[1], info.uNe, restS(CHEST) + info.uOv],                      // the chest: the hind-leg section
    ];
    if (src.userData.procedural) info.uHe = info.uNe = HEAD;          // the stand-in keeps its plain mapping
    this.info = info;
    const sOf = x => (info.flip ? info.minX + info.len - x : x - info.minX) / info.len;
    const maneY = info.cy + 0.03 * info.len;  // above this, near the back of the head, it is mane
    const keepTris = (g, test) => {           // non-indexed copy holding only the triangles test(s0, s1, s2, maxY) keeps; test may return 'head'
      const ng = g.index ? g.toNonIndexed() : g.clone(), pos = ng.attributes.position, keep = [], head = [];
      for (let t = 0; t < pos.count; t += 3) {
        const lat = Math.min(...[t, t + 1, t + 2].map(k => Math.abs(pos.getZ(k) - info.cz))) / info.len;
        const r = test(sOf(pos.getX(t)), sOf(pos.getX(t + 1)), sOf(pos.getX(t + 2)), Math.max(pos.getY(t), pos.getY(t + 1), pos.getY(t + 2)), lat);
        if (r) { keep.push(t); head.push(r === 'head' ? 1 : 0); }
      }
      const out = new THREE.BufferGeometry();
      for (const [name, a] of Object.entries(ng.attributes)) {
        const arr = new a.array.constructor(keep.length * 3 * a.itemSize);
        keep.forEach((t, j) => arr.set(a.array.subarray(t * a.itemSize, (t + 3) * a.itemSize), j * 3 * a.itemSize));
        out.setAttribute(name, new THREE.BufferAttribute(arr, a.itemSize, a.normalized));
      }
      const ah = new Float32Array(keep.length * 3); head.forEach((h, j) => ah.fill(h, j * 3, j * 3 + 3));
      out.setAttribute('aHead', new THREE.BufferAttribute(ah, 1));
      return out;
    };
    src.traverse(o => {
      if (!o.isMesh) return;
      let g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld);
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      const std = mats.map(m => m.isMeshStandardMaterial ? m : new THREE.MeshStandardMaterial({ color: m.color || 0x223322 }));
      const neckable = mats.length === 1 && !src.userData.procedural;
      let copyG = [];
      if (neckable) {
        copyG = info.copies.map(([a0, a1]) => keepTris(g, (a, b, c) => Math.min(a, b, c) >= a0 && Math.max(a, b, c) <= a1));
        this.rigLegs(g, info, 0.68); this.rigLegs(copyG[1], info, 0.68);
        this.reachLegs(copyG[1], info, 0.68);                                    // the copied hind legs, as forelegs: reach out
        g = keepTris(g, (a, b, c, y, lat) => {
          if (Math.max(a, b, c) < HEAD) return 'head';
          if (y > maneY && Math.min(a, b, c) < HEAD + 0.06) return 'head';          // the mane's back flames go with the head
          return Math.min(a, b, c) >= CHEST;                                         // the chest comes from the copy; nothing bridges a cut
        });
      }
      const add = (geo, copy) => {
        const bent = std.map(m => bendMaterial(m, this.tex, info, copy));
        const mesh = new THREE.Mesh(geo, bent.length === 1 ? bent[0] : bent);
        mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.castShadow = true;
        mesh.customDepthMaterial = bendDepth(this.tex, info, copy);
        this.root.add(mesh);
      };
      add(g, null);
      copyG.forEach((cg, k) => add(cg, info.copies[k]));
    });
    // a hot glow in the throat (breath) and the eyes
    const glowMat = new THREE.SpriteMaterial({ color: new THREE.Color(2.5, 1.4, 0.4), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    this.glow = new THREE.Sprite(glowMat); this.glow.scale.setScalar(5); this.scene.add(this.glow);
    this.resetTrail(this.head, new THREE.Vector3(1, 0, 0));
    return this;
  }

  resetTrail(p, dir) {
    this.trail.length = 0;
    const d = dir.clone().normalize();
    for (let i = 0; i <= this.length * 2 + 4; i++) this.trail.push(p.clone().addScaledVector(d, -i * 0.5));
    this.head.copy(p); this.vel.copy(d);
  }

  show(v) { this.visible = v; this.root.visible = v; }

  /** Slender forelegs with bird-like claws, rigid (not bent with the body), riding the spine frame at the shoulders.
   *  One reaches forward with the claw open while the dragon stands in its S; otherwise both tuck back along the belly.
   *  Each arm's local +X runs from the shoulder (origin) to the claw. */
  attachArms(info, armObj = null) {
    for (const a of this.arms || []) this.root.remove(a.obj);
    const L = info.len * info.scale;                                    // metres per model length
    const make = () => {
      if (armObj) return armObj.clone();
      const g = new THREE.Group();
      const scale = new THREE.MeshStandardMaterial({ color: 0x15171c, metalness: 0.6, roughness: 0.35 });
      const talon = new THREE.MeshStandardMaterial({ color: 0xd9b866, metalness: 0.7, roughness: 0.3, emissive: 0x2a1c05 });
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.5, 6, 10), scale); arm.rotation.z = Math.PI / 2; arm.position.x = 3; g.add(arm);
      const palm = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), scale); palm.scale.set(1.2, 0.7, 1); palm.position.x = 6.2; g.add(palm);
      for (const [yaw, len] of [[-0.45, 2.2], [0, 2.5], [0.45, 2.2], [Math.PI, 1.4]]) {
        const f = new THREE.Group(); f.position.x = 6.4; f.rotation.y = yaw; g.add(f);
        const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, len, 6), scale); bone.rotation.z = Math.PI / 2; bone.position.x = len / 2; f.add(bone);
        const t = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.2, 6), talon); t.position.x = len + 0.45; t.rotation.z = -Math.PI / 2 - 0.6; f.add(t);
      }
      return g;
    };
    this.arms = [-1, 1].map(side => {
      const obj = make(); obj.matrixAutoUpdate = false;
      obj.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
      this.root.add(obj);
      return { obj, side, reachK: 0 };
    });
    // the shoulder: model s 0.215, 0.02 model-lengths below the axis, at the body's side
    const ms = 0.215;
    this.shoulder = { s: info.uNe + (ms - info.uHs) * (1 - info.uNe) / (1 - info.uHs), down: 0.02 * L, out: 0.03 * L, size: L / 64 };
  }

  /** Swap the stand-in arms for a model (Meshy, from a side-view sheet of one foreleg). Found its long axis and which end
   *  is the claw (the spread fingers are wider than the shoulder stump), then normalised: shoulder at the origin, the claw
   *  along +X, `len` metres long. */
  async loadArm(url, len = 8.5) {
    let src; try { src = (await loadGLTF(url)).scene; } catch { return this; }
    src.updateMatrixWorld(true);
    const pts = []; const v = new THREE.Vector3();
    src.traverse(o => { if (!o.isMesh) return; const a = o.geometry.attributes.position;
      for (let i = 0; i < a.count; i += 2) pts.push(v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).clone()); });
    const box = new THREE.Box3().setFromPoints(pts), size = box.getSize(new THREE.Vector3());
    const ax = size.x >= size.y && size.x >= size.z ? 'x' : size.y >= size.z ? 'y' : 'z';
    const lo = box.min[ax], L = size[ax];
    const spread = (a, b) => { const q = pts.filter(p => p[ax] >= lo + a * L && p[ax] <= lo + b * L); if (!q.length) return 0;
      const bb = new THREE.Box3().setFromPoints(q).getSize(new THREE.Vector3()); return bb.x + bb.y + bb.z - bb[ax]; };
    const clawAtMin = spread(0, 0.18) > spread(0.82, 1);
    // rotate the long axis onto +X with the claw at the far end, the shoulder end at the origin
    const inner = new THREE.Group(); inner.add(src);
    const dir = new THREE.Vector3(); dir[ax] = clawAtMin ? -1 : 1;
    inner.quaternion.setFromUnitVectors(dir, new THREE.Vector3(1, 0, 0));
    const c = box.getCenter(new THREE.Vector3()), shoulder = c.clone(); shoulder[ax] = clawAtMin ? box.max[ax] : box.min[ax];
    src.position.copy(shoulder).negate();
    const k = len / L; inner.scale.set(k * 1.4, k * 1.4, k * 1.4); inner.scale[ax] = k;   // a little stouter than the sheet's bird leg
    const obj = new THREE.Group(); obj.add(inner);
    obj.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    this.attachArms(this.info, obj);
    return this;
  }

  updateArms(dt) {
    if (!this.arms) return;
    const S = this.shoulder, i = Math.round(S.s * (N - 1)), F = this.frames[i], D = this.data;
    const p = _ap.set(D[i * 4], D[i * 4 + 1], D[i * 4 + 2]);
    const reaching = !!this.pose;
    for (const a of this.arms) {
      const lead = a.side === (this.clawSide ?? -1);                   // the arm that reaches
      a.reachK += ((reaching && lead ? 1 : 0) - a.reachK) * Math.min(1, dt * 3);
      // tucked: back along the belly (toward the tail); reaching: out from the chest and up toward the head
      const ang = THREE.MathUtils.lerp(-1.15, 0.45, a.reachK);         // + toward the head
      const flex = Math.sin(this.time * 1.7 + a.side) * 0.08;
      _ax.copy(F.N).multiplyScalar(-Math.cos(ang + flex)).addScaledVector(F.T, -Math.sin(ang + flex)).addScaledVector(F.B, a.side * 0.35).normalize();
      _az.copy(F.B).multiplyScalar(a.side).addScaledVector(_ax, -_ax.dot(F.B) * a.side).normalize();
      _ay.crossVectors(_az, _ax).normalize();
      const k = S.size * THREE.MathUtils.lerp(0.75, 1, a.reachK);
      _am.makeBasis(_ax.multiplyScalar(k), _ay.multiplyScalar(k), _az.multiplyScalar(k));
      _am.setPosition(_ap2.copy(p).addScaledVector(F.N, -S.down).addScaledVector(F.B, a.side * S.out));
      a.obj.matrix.copy(_am); a.obj.matrixWorldNeedsUpdate = true;
    }
  }

  /** Mark the hind legs (model s 0.60-0.80, outside the body's width, below its axis) to ride rigidly with the hip frame. */
  rigLegs(g, info, hip) {
    if (!g) return;
    const pos = g.attributes.position, L = info.len, rig = new Float32Array(pos.count * 2);
    const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), s = (info.flip ? info.minX + L - x : x - info.minX) / L;
      if (s < 0.6 || s > 0.8) continue;
      const lat = Math.abs(pos.getZ(i) - info.cz) / L, yr = (pos.getY(i) - info.cy) / L;
      rig[i * 2] = hip; rig[i * 2 + 1] = sm(0.024, 0.04, lat) * sm(0.0, -0.025, yr);
    }
    g.setAttribute('aRig', new THREE.BufferAttribute(rig, 2));
  }

  /** The hind legs copied onto the chest sit tucked against it: as forelegs they reach out. What stands outside the
   *  body's width (the legs hang at its sides) is pushed down and out, and swung forward about the hip, fading in from
   *  the hip so the joint bends instead of tearing. sp: the hip, in model lengths. */
  reachLegs(g, info, sp, { deg = this.legDeg ?? -10, grow = this.legGrow ?? 0.4, out = this.legOut ?? 0.3 } = {}) {
    if (!g) return;
    const pos = g.attributes.position, nor = g.attributes.normal, L = info.len, dirS = info.flip ? -1 : 1;
    const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const yp = -0.015;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), s = (info.flip ? info.minX + L - x : x - info.minX) / L;
      const zr = (pos.getZ(i) - info.cz) / L, lat = Math.abs(zr), yr = (pos.getY(i) - info.cy) / L;
      const w = sm(0.026, 0.045, lat) * sm(-0.005, -0.03, yr);                 // the leg, more so further from the hip
      if (w <= 0) continue;
      const a = deg * Math.PI / 180 * w, c = Math.cos(a), sn = Math.sin(a);
      const ds = s - sp, dy = (yr - yp) * (1 + grow * w);                    // longer
      const s2 = sp + c * ds + sn * dy, y2 = yp - sn * ds + c * dy;          // + toward the head
      pos.setX(i, info.flip ? info.minX + L - s2 * L : info.minX + s2 * L); pos.setY(i, info.cy + y2 * L);
      pos.setZ(i, info.cz + zr * (1 + out * w) * L);                         // splayed out from the body
      if (nor) { const ns = nor.getX(i) * dirS, ny = nor.getY(i); nor.setX(i, (c * ns + sn * ny) * dirS); nor.setY(i, -sn * ns + c * ny); }
    }
    pos.needsUpdate = true; if (nor) nor.needsUpdate = true;
  }

  /** Hold a pose while hovering: world points from the head back, 0.5 m apart, facing F (null to let go). */
  setPose(pts, F = null) {
    if (!pts) this.alive = null;
    this.pose = pts; this.poseF = F && F.clone().setY(0).normalize();
    // the back's direction at the head, from the pose itself (fixed): taken from the live head direction instead, it flips
    // sign whenever a quick head move swings that direction across the pose's plane, rolling the body belly-up
    if (pts && this.poseF) { const t = pts[1].clone().sub(pts[0]).normalize(), f = this.poseF;
      this.poseN0 = f.clone().multiplyScalar(t.y).addScaledVector(UP, -t.dot(f)).normalize(); }
  }

  /** The video's standing S as a profile (forward, up) from the head back, 0.5 m apart. Drawn by how the body turns:
   *  theta = travel direction head->tail, 0 straight down, + toward the back. Head near level (0-9 m); the neck curls back
   *  then down (the throat on the inside of that bend); the chest leans forward, straight, carrying the forelegs (they hang
   *  ~6 m off the spine: on a bend they warp, on the inside of one they swing through its centre and float off);
   *  the belly runs back onto the ground; the tail curls up over itself. */
  standProfile(t = null) {
    if (t === null && this._stand) return this._stand;
    // the chest runs straight (22-34 m): the forelegs sit there and hang ~6 m off the spine, so a bend under them warps them
    const K = [[0, 78], [9, 78], [19, -35], [34, -35], [43, 90], [80, 90], [88, 150], [96, 215]];
    const base = s => { for (let i = 1; i < K.length; i++) if (s <= K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * (s - K[i - 1][0]) / (K[i][0] - K[i - 1][0]); return K[K.length - 1][1]; };
    // alive: a slow wave runs down the standing part (neck to belly), +-13 degrees, the head and the grounded body still
    const sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
    const th = t === null ? base : s => base(s) + 13 * Math.sin(t * 1.5 - s * 0.22) * sm(5, 12, s) * (1 - sm(30, 40, s));
    const out = []; let x = 0, y = 0;
    for (let i = 0; i <= Math.ceil(this.length * 2) + 4; i++) { out.push([x, y]); const t = th(i * 0.5) * Math.PI / 180; x -= Math.sin(t) * 0.5; y -= Math.cos(t) * 0.5; }
    const drop = -Math.min(...out.map(p => p[1]));
    const r = { pts: out, drop, height: drop + 2.2 };
    if (t === null) this._stand = r;
    return r;     // height: the head above the ground (spine ~2.2 m up when lying)
  }
  /** That S in the world: head at H facing F (H.y should be ground + standProfile().height). */
  standingS(H, F, t = null) {
    const f = F.clone().setY(0).normalize();
    let P = this.standProfile(t).pts;
    if (t !== null) {                       // keep the grounded body where the still pose has it: the wave moves the head
      const A = this.standProfile().pts[84], B = P[84], dx = A[0] - B[0], dy = A[1] - B[1];
      P = P.map(([x, y]) => [x + dx, y + dy]);
    }
    return P.map(([x, y]) => H.clone().addScaledVector(f, x).add(new THREE.Vector3(0, y, 0)));
  }
  /** Stand in the S and keep it alive (the wave above); the hover point then follows the head the wave carries. */
  standAlive(H, F) { this.alive = { H: H.clone(), F: F.clone() }; this.setPose(this.standingS(H, F, this.time), F); }

  /** Fly through world points (the first is the head's own position). events: [{at: 0..1, fn}] */
  fly(points, speed, { onEnd, events = [], ease = false } = {}) {
    const pts = [this.head.clone(), this.head.clone().addScaledVector(this.vel, Math.min(6, speed * 0.25)), ...points];
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.5);
    this.path = { curve, len: curve.getLength(), s: 0, speed, onEnd, events: events.map(e => ({ ...e })), ease };
    this.mode = 'fly';
  }

  /** Circle the hall high up (idle), forever, until told otherwise. */
  orbit({ c = new THREE.Vector3(0, 30, -58), r = 58, y = 30, speed = 20, dir = 1 } = {}) {
    this.orbitArgs = { c, r, y, speed, dir };
    const a0 = Math.atan2(this.head.x - c.x, this.head.z - c.z);
    const pts = [];
    for (let i = 1; i <= 8; i++) { const a = a0 + dir * i * 0.55; pts.push(new THREE.Vector3(c.x + Math.sin(a) * r, y + Math.sin(a * 2.0 + this.time * 0.3) * 6, c.z + Math.cos(a) * r)); }
    this.fly(pts, speed, { onEnd: () => this.mode === 'fly' && this.orbitArgs && this.orbit(this.orbitArgs) });
    this.mode = 'orbit';
  }

  /** Head forward (unit) and the point just in front of the jaws. */
  mouth(out = new THREE.Vector3()) { return out.copy(this.head).addScaledVector(this.forward(), 2.5 * this.scale); }
  forward(out = new THREE.Vector3()) { return out.copy(this.frames[0].T).negate(); }

  update(dt) {
    this.time += dt; this._dt = dt;
    if (!this.visible) return;
    const P = this.path;
    if (P) {
      P.s += P.speed * dt;
      const k = Math.min(1, P.s / P.len);
      const prev = this.head.clone();
      P.curve.getPointAt(k, this.head);
      if (this.head.distanceToSquared(prev) > 1e-6) this.vel.copy(this.head).sub(prev).normalize();
      for (const e of P.events) if (!e.done && k >= e.at) { e.done = true; e.fn(); }
      if (k >= 1) { this.path = null; const cb = P.onEnd; cb?.(); }
    } else if (this.hover) {
      const tgt = _ht.copy(this.hover);
      if (this.pose && this.alive) {                                    // the S breathes: the head rides the wave down its body
        this.pose = this.standingS(this.alive.H, this.alive.F, this.time);
        tgt.add(_hd.copy(this.pose[0]).sub(this.alive.H));
      }
      const prev = _hp.copy(this.head);
      this.head.lerp(tgt, 1 - Math.exp(-dt * 3));
      this.head.y += Math.sin(this.time * 2.2) * 0.012;
      if (this.pose) {
        // ease the trail into the designed pose, carried along with the head's sway (the tail end stays put)
        const off = _hd.copy(this.head).sub(this.pose[0]), F = 90, k = 1 - Math.exp(-dt * 3.5);
        while (this.trail.length < this.pose.length) this.trail.push(this.trail[this.trail.length - 1].clone());
        for (let i = 0; i < this.trail.length; i++) {
          const w = i < F ? 0.5 + 0.5 * Math.cos(Math.PI * i / F) : 0;
          _hp.copy(this.pose[Math.min(i + 1, this.pose.length - 1)]).addScaledVector(off, w);
          this.trail[i].lerp(_hp, k);
        }
      } else if (this.hoverHold) {
        // hold the pose: the sway bends the neck instead of laying new trail, so the body keeps its S
        // (fed into the trail, 5 s of swaying piled ~20 m of body into a ball behind the head)
        const dv = _hd.copy(this.head).sub(prev), F = Math.min(this.trail.length, 90);
        for (let i = 0; i < F; i++) { const w = 0.5 + 0.5 * Math.cos(Math.PI * i / F); this.trail[i].addScaledVector(dv, w); }
      }
    } else {
      this.head.addScaledVector(this.vel, this.speed * dt * 0.3);       // drift if idle with no path
    }
    // record the trail (newest first, every 0.5 m)
    let last = this.trail[0];
    let d = this.head.distanceTo(last), guard = 0;
    if (d > 200) { this.resetTrail(this.head, this.vel); d = 0; }
    while (d > 0.5 && guard++ < 400) {
      const p = last.clone().lerp(this.head, 0.5 / d);
      this.trail.unshift(p); last = p; d = this.head.distanceTo(p);
      if (this.trail.length > this.length * 2 + 8) this.trail.pop();
    }
    this.buildSpine();
    if (this.glow) {
      this.mouth(this.glow.position);
      // breath: a fire glow in the throat; charging (天雷): a crackling blue ball of lightning in the jaws
      const ch = this.charging;
      this.glow.material.opacity += ((this.breathing ? 1 : ch ? 0.75 : 0.18) - this.glow.material.opacity) * Math.min(1, dt * 8);
      if (ch) this.glow.material.color.setRGB(1.1, 1.7, 3.4); else this.glow.material.color.setRGB(2.5, 1.4, 0.4);
      this.glow.scale.setScalar(ch ? 2.4 + Math.sin(this.time * 40) * 0.5 : this.breathing ? 7 : 3);
    }
  }

  buildSpine() {
    // walk back along the trail by arc length (the head itself is sample 0)
    const tr = [this.head, ...this.trail];
    const step = this.length / (N - 1);
    let seg = 0, acc = 0, segLen = tr[0].distanceTo(tr[1]);
    for (let i = 0; i < N; i++) {
      const want = i * step;
      while (acc + segLen < want && seg < tr.length - 2) { acc += segLen; seg++; segLen = tr[seg].distanceTo(tr[seg + 1]); }
      const u = segLen > 1e-6 ? Math.min(1, (want - acc) / segLen) : 0;
      this.spine[i].copy(tr[seg]).lerp(tr[seg + 1], u);
    }
    // frames (T points head -> tail), up kept near world up with a bank from the curvature; a swim wave on top
    // frames carried along (parallel transport) instead of rebuilt from world up: the old rebuild switched its reference
    // when the body went vertical and the head rolled over in one frame. The head's own up keeps last frame's and only
    // drifts back toward world up while the head is not pointing up or down.
    const D = this.data;
    for (let i = 0; i < N; i++) {
      const a = this.spine[Math.max(0, i - 1)], b = this.spine[Math.min(N - 1, i + 1)];
      const F = this.frames[i];
      F.T.copy(b).sub(a); if (F.T.lengthSq() < 1e-8) F.T.set(1, 0, 0); F.T.normalize();
      const ref = i === 0 ? (this._n0 || (this._n0 = new THREE.Vector3(0, 1, 0))) : this.frames[i - 1].N;
      F.N.copy(ref).addScaledVector(F.T, -ref.dot(F.T));
      if (i === 0) {
        const flat = 1 - Math.abs(F.T.y);                                   // 0 when vertical
        _alt.copy(UP).addScaledVector(F.T, -F.T.y);
        if (_alt.lengthSq() > 1e-6) F.N.lerp(_alt.normalize(), Math.min(1, flat * flat * 0.15));
      }
      if (i === 0 && this.pose && this.poseN0) {
        _alt.copy(this.poseN0).addScaledVector(F.T, -this.poseN0.dot(F.T));                     // the pose's back, square to the head
        if (_alt.lengthSq() > 0.05) F.N.copy(_alt.normalize());
      }
      if (F.N.lengthSq() < 1e-8) F.N.set(0, 1, 0).addScaledVector(F.T, -F.T.y);
      F.N.normalize(); F.B.crossVectors(F.T, F.N).normalize(); F.N.crossVectors(F.B, F.T).normalize();
      if (i === 0) this._n0.copy(F.N);
    }
    for (let i = 0; i < N; i++) {
      const s = i / (N - 1), F = this.frames[i];
      const w = Math.sin(this.time * 2.6 - s * 11) * this.wave * Math.min(1, s * 4) * (1 - s * 0.3);
      const p = _p.copy(this.spine[i]).addScaledVector(F.B, w).addScaledVector(F.N, Math.cos(this.time * 2.6 - s * 11) * this.wave * 0.35 * Math.min(1, s * 4));
      D.set([p.x, p.y, p.z, 1], i * 4);
      D.set([F.T.x, F.T.y, F.T.z, 0], (N + i) * 4);
      D.set([F.N.x, F.N.y, F.N.z, 0], (2 * N + i) * 4);
      D.set([F.B.x, F.B.y, F.B.z, 0], (3 * N + i) * 4);
    }
    this.tex.needsUpdate = true;
    this.updateArms(this._dt || 0.016);
  }

  /** Distance from p to the nearest of the first `upTo` (0..1) of the body. */
  /** See-through when the lens is inside or against it (1 = solid). */
  setOpacity(a) {
    if (Math.abs((this._op ?? 1) - a) < 0.01) return; this._op = a;
    this.root.traverse(o => { if (!o.isMesh) return; for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
      const t = a < 0.99; if (m.transparent !== t) { m.transparent = t; m.needsUpdate = true; } m.opacity = a; m.depthWrite = !t; } });
  }
  bodyDist(p, upTo = 1) {
    let best = Infinity; const n = Math.max(2, Math.floor(N * upTo));
    for (let i = 0; i < n; i += 3) best = Math.min(best, this.spine[i].distanceTo(p));
    return best;
  }
}
const _alt = new THREE.Vector3(), _p = new THREE.Vector3();
void rand;
