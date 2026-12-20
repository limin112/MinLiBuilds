// A Meshy character driven by library clips: root motion from the Hips track, a weapon in the right hand,
// per-instance materials (flash / tint), hitstop, and a clay shatter that breaks the posed mesh into pieces.
import * as THREE from 'three';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { loadGLTF } from '../assets.js';

export const short = n => n.replace(/^mixamorig:?/, '');
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _m3 = new THREE.Matrix3();

/** Hips horizontal root motion moved out of the clip into userData.root (times + the travel in the Hips parent space).
 *  up: which local axis of the Hips parent is world-vertical (Meshy rigs: Z, the Armature is rotated -90 deg about X). */
function prepClip(clip, up = 1) {
  const tr = clip.tracks.find(t => /Hips\.position$/.test(t.name));
  if (!tr) return clip;
  const v = tr.values, n = tr.times.length, d = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) {
    if (k === up) continue;                                 // keep the vertical bob in the clip
    d[i * 3 + k] = v[i * 3 + k] - v[k]; v[i * 3 + k] = v[k];
  }
  clip.userData = { root: { times: tr.times, d } };
  return clip;
}
function sampleRoot(root, t, out) {
  const T = root.times, n = T.length, D = root.d;
  const at = i => out.set(D[i * 3], D[i * 3 + 1], D[i * 3 + 2]);
  if (t <= T[0]) return at(0);
  if (t >= T[n - 1]) return at(n - 1);
  let lo = 0, hi = n - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T[m] <= t) lo = m; else hi = m; }
  const f = (t - T[lo]) / (T[hi] - T[lo]);
  return out.set(D[lo * 3] + (D[hi * 3] - D[lo * 3]) * f, D[lo * 3 + 1] + (D[hi * 3 + 1] - D[lo * 3 + 1]) * f, D[lo * 3 + 2] + (D[hi * 3 + 2] - D[lo * 3 + 2]) * f);
}

/**
 * A character type: the first GLB gives the mesh and skeleton; clips are taken from all of them.
 * names: { fileClipName: shortName } (unlisted clips keep their file name).
 */
export async function loadType(urls, { height = 1.8, names = {} } = {}) {
  const gltfs = await Promise.all(urls.map(u => loadGLTF(u)));
  // which local axis of the Hips' parent points up in the world?
  let up = 1;
  const sc = gltfs[0].scene; sc.updateMatrixWorld(true);
  let hips = null; sc.traverse(o => { if (!hips && /Hips$/.test(o.name)) hips = o; });
  if (hips?.parent) {
    const m = new THREE.Matrix3().setFromMatrix4(hips.parent.matrixWorld), e = new THREE.Vector3();
    let best = -1;
    for (let k = 0; k < 3; k++) { e.set(k === 0 ? 1 : 0, k === 1 ? 1 : 0, k === 2 ? 1 : 0).applyMatrix3(m).normalize(); if (Math.abs(e.y) > best) { best = Math.abs(e.y); up = k; } }
  }
  const clips = {};
  for (const g of gltfs) for (const c of g.animations) {
    const nm = names[c.name] || c.name;
    if (!clips[nm]) { const k = prepClip(c.clone(), up); k.name = nm; clips[nm] = k; }
  }
  return { scene: gltfs[0].scene, clips, height, grip: { axis: [0, 0, 1] } };   // Meshy mixamo hands: the fist tunnel is local +Z
}

export class Fighter {
  /**
   * @param type    from loadType()
   * @param weapon  Group from loadBlade() (local +Y grip -> tip) or null
   */
  constructor(type, { scene, height = type.height, weapon = null, tint = null, shadow = true, grip = null }) {
    this.type = type; this.scene = scene; this.height = height;
    this.model = SkeletonUtils.clone(type.scene);
    this.meshes = [];
    this.model.traverse(o => {
      if (!o.isMesh) return;
      o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false;
      o.material = o.material.clone();
      if (tint) o.material.color.multiply(tint);
      o.material.emissive = o.material.emissive || new THREE.Color(0);
      this.meshes.push(o);
    });
    this.model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(this.model);
    const s = height / (box.max.y - box.min.y || 1);
    this.model.scale.multiplyScalar(s);
    this.model.position.y = -box.min.y * s;
    this.scale = s;
    this.root = new THREE.Group(); this.root.add(this.model); scene.add(this.root);
    this.bones = {};
    this.model.traverse(o => { if (o.isBone) this.bones[short(o.name)] = o; });
    this.hips = this.bones.Hips;
    this.mixer = new THREE.AnimationMixer(this.model);
    this.actions = {};
    for (const [nm, c] of Object.entries(type.clips)) this.actions[nm] = this.mixer.clipAction(c);
    this.pos = new THREE.Vector3(); this.yaw = 0;
    this.cur = null; this.loop = false; this.rootPrev = new THREE.Vector3(); this.rootOn = true; this.rootScale = 1;
    this.frozen = 0; this.timeScale = 1;
    this.flashT = 0; this.flashColor = new THREE.Color(1, 0.6, 0.3);
    this.weapon = null;
    if (weapon) this.attach(weapon, grip || type.grip);
  }

  /** Put the weapon in the right fist, calibrated in the bind (A) pose: the blade leaves the fist forward. */
  attach(weapon, grip = null) {
    const hand = this.bones.RightHand, fore = this.bones.RightForeArm;
    if (!hand || !fore) return;
    this.root.updateMatrixWorld(true);
    const H = hand.getWorldPosition(new THREE.Vector3()), E = fore.getWorldPosition(new THREE.Vector3());
    const f = H.clone().sub(E).normalize();                          // wrist -> fingers
    const F = new THREE.Vector3(0, 0, 1);                             // character forward at yaw 0
    const blade = F.clone().addScaledVector(f, -F.dot(f)).normalize();
    blade.applyAxisAngle(f, 0).addScaledVector(new THREE.Vector3(0, 1, 0), 0.0).normalize();
    const gp = H.clone().addScaledVector(f, 0.075 * this.height / 1.8).add(new THREE.Vector3(0, -0.02, 0));
    const qH = hand.getWorldQuaternion(new THREE.Quaternion());
    // grip.axis: the blade direction in the hand bone's own frame (overrides the A-pose guess); grip.roll: twist (rad)
    if (grip?.axis) blade.set(...grip.axis).normalize().applyQuaternion(qH);
    const qW = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), blade);
    if (grip?.roll) qW.premultiply(new THREE.Quaternion().setFromAxisAngle(blade, grip.roll));
    const sH = hand.getWorldScale(new THREE.Vector3());
    hand.add(weapon);
    weapon.position.copy(hand.worldToLocal(gp.clone()));
    weapon.quaternion.copy(qH.clone().invert().multiply(qW));
    weapon.scale.setScalar(1 / sH.x);
    weapon.traverse(o => { if (o.isMesh) { o.castShadow = true; o.material = o.material.clone(); } });
    this.weapon = weapon;
  }

  /** Blade segment in world space (base, tip). */
  blade(base = new THREE.Vector3(), tip = new THREE.Vector3()) {
    if (!this.weapon) return null;
    const L = this.weapon.userData.length || 1, g = this.weapon.userData.gripFrac || 0.12;
    this.weapon.updateWorldMatrix(true, false);
    base.set(0, L * 0.12, 0).applyMatrix4(this.weapon.matrixWorld);
    tip.set(0, L * (1 - g), 0).applyMatrix4(this.weapon.matrixWorld);
    return [base, tip];
  }

  play(name, { fade = 0.12, loop = false, speed = 1, from = 0, root = true } = {}) {
    const a = this.actions[name];
    if (!a) { console.warn('no clip', name); return; }
    const prev = this.actions[this.cur];
    a.reset(); a.time = from;
    a.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, Infinity); a.clampWhenFinished = !loop;
    a.setEffectiveTimeScale(speed); a.setEffectiveWeight(1); a.play();
    if (prev && prev !== a) { a.crossFadeFrom(prev, fade, false); }
    else if (prev === a) a.fadeIn(0.0001);
    this.cur = name; this.loop = loop; this.rootOn = root;
    const r = a.getClip().userData?.root;
    if (r) sampleRoot(r, from, this.rootPrev);
  }
  setSpeed(s) { this.actions[this.cur]?.setEffectiveTimeScale(s); }
  get time() { return this.actions[this.cur]?.time ?? 0; }
  get dur() { return this.actions[this.cur]?.getClip().duration ?? 0; }
  get done() { return !this.loop && this.time >= this.dur - 1e-3; }
  clipDur(name) { return this.actions[name]?.getClip().duration ?? 0; }

  update(dt) {
    let adt = dt * this.timeScale;
    if (this.frozen > 0) { this.frozen -= dt; adt = 0; }
    const a = this.actions[this.cur];
    const t0 = a ? a.time : 0;
    this.mixer.update(adt);
    // root motion: the Hips XZ travel of the current clip, turned into world metres
    const r = a?.getClip().userData?.root;
    if (r && adt > 0) {
      const t1 = a.time;
      if (t1 < t0) sampleRoot(r, 0, this.rootPrev);      // looped
      const cur = sampleRoot(r, t1, _v);
      const d = _v2.subVectors(cur, this.rootPrev);
      this.rootPrev.copy(cur);
      if (this.rootOn && this.hips?.parent) {
        _m3.setFromMatrix4(this.hips.parent.matrixWorld);
        d.applyMatrix3(_m3); d.y = 0;
        this.pos.addScaledVector(d, this.rootScale);
      }
    }
    this.root.position.copy(this.pos); this.root.rotation.y = this.yaw;
    if (this.flashT > 0) {
      this.flashT = Math.max(0, this.flashT - dt);
      const k = this.flashT / (this.flashDur || 0.14);
      for (const m of this.meshes) { m.material.emissive.copy(this.flashColor).multiplyScalar(k * k * this.flashK); }
    }
  }

  flash(color, dur = 0.14, k = 0.45) { if (color) this.flashColor.set(color); this.flashT = dur; this.flashDur = dur; this.flashK = k; }

  /** World position of a bone (short Mixamo name). */
  bonePos(name, out = new THREE.Vector3()) { return (this.bones[name] || this.root).getWorldPosition(out); }

  dispose() {
    this.scene.remove(this.root);
    this.mixer.stopAllAction();
  }
}

/**
 * Break the posed mesh into chunks of clay (cells of `cell` metres), fling them along `dir`.
 * Returns a Shatter (update(dt) -> alive).
 */
export function shatter(f, { dir = new THREE.Vector3(0, 0, 1), power = 4, cell = 0.22, floorY = 0, inner = 0xff6a20, life = 5 } = {}) {
  f.root.updateMatrixWorld(true);
  const pieces = [];
  const p = new THREE.Vector3();
  for (const m of f.meshes) {
    const g = m.geometry, pos = g.attributes.position, uv = g.attributes.uv, idx = g.index;
    const W = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      if (m.isSkinnedMesh) m.getVertexPosition(i, p); else p.fromBufferAttribute(pos, i);
      p.applyMatrix4(m.matrixWorld); W[i * 3] = p.x; W[i * 3 + 1] = p.y; W[i * 3 + 2] = p.z;
    }
    const cells = new Map();
    const tri = idx ? idx.count / 3 : pos.count / 3;
    for (let t = 0; t < tri; t++) {
      const a = idx ? idx.getX(t * 3) : t * 3, b = idx ? idx.getX(t * 3 + 1) : t * 3 + 1, c = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
      const cx = (W[a * 3] + W[b * 3] + W[c * 3]) / 3, cy = (W[a * 3 + 1] + W[b * 3 + 1] + W[c * 3 + 1]) / 3, cz = (W[a * 3 + 2] + W[b * 3 + 2] + W[c * 3 + 2]) / 3;
      const key = `${Math.floor(cx / cell)},${Math.floor(cy / (cell * 1.3))},${Math.floor(cz / cell)}`;
      let L = cells.get(key); if (!L) cells.set(key, L = []);
      L.push(a, b, c);
    }
    const mat = m.material.clone();
    mat.emissive = new THREE.Color(inner); mat.emissiveIntensity = 0.35; mat.side = THREE.DoubleSide;
    for (const L of cells.values()) {
      if (L.length < 9) continue;
      const P = new Float32Array(L.length * 3), U = uv ? new Float32Array(L.length * 2) : null;
      let ox = 0, oy = 0, oz = 0;
      for (const i of L) { ox += W[i * 3]; oy += W[i * 3 + 1]; oz += W[i * 3 + 2]; }
      ox /= L.length; oy /= L.length; oz /= L.length;
      L.forEach((i, k) => {
        P[k * 3] = W[i * 3] - ox; P[k * 3 + 1] = W[i * 3 + 1] - oy; P[k * 3 + 2] = W[i * 3 + 2] - oz;
        if (U) { U[k * 2] = uv.getX(i); U[k * 2 + 1] = uv.getY(i); }
      });
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(P, 3));
      if (U) geo.setAttribute('uv', new THREE.BufferAttribute(U, 2));
      geo.computeVertexNormals();
      const piece = new THREE.Mesh(geo, mat);
      piece.position.set(ox, oy, oz); piece.castShadow = true;
      const h = (oy - f.pos.y) / f.height;                     // higher pieces fly further
      const out = new THREE.Vector3(ox - f.pos.x, 0, oz - f.pos.z).normalize();
      piece.userData = {
        v: new THREE.Vector3().copy(dir).multiplyScalar(power * (0.4 + Math.random() * 0.9) * (0.5 + h))
          .addScaledVector(out, 1 + Math.random() * 2.5).add(new THREE.Vector3(0, 1.5 + Math.random() * 3.5 * (0.4 + h), 0)),
        w: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(14),
        r: Math.max(0.04, Math.cbrt(L.length) * 0.012),
      };
      f.scene.add(piece); pieces.push(piece);
    }
    // the glow inside the cracks cools off over a second
    pieces.mat = pieces.mat || []; pieces.mat.push(mat);
  }
  f.root.visible = false;
  if (f.weapon) {          // the weapon drops as one piece
    const w = f.weapon; w.updateWorldMatrix(true, false);
    const wp = new THREE.Vector3(), wq = new THREE.Quaternion(), ws = new THREE.Vector3();
    w.matrixWorld.decompose(wp, wq, ws);
    const drop = w.clone(); drop.position.copy(wp); drop.quaternion.copy(wq); drop.scale.copy(ws);
    drop.userData = { v: new THREE.Vector3().copy(dir).multiplyScalar(2).add(new THREE.Vector3(0, 3, 0)), w: new THREE.Vector3(6, 2, 4), r: 0.05 };
    f.scene.add(drop); pieces.push(drop);
  }
  let t = 0;
  const mats = pieces.mat || [];
  return {
    pieces,
    update(dt) {
      t += dt;
      for (const m of mats) m.emissiveIntensity = Math.max(0, 0.35 * (1 - t / 0.7));
      for (const pc of pieces) {
        const u = pc.userData;
        u.v.y -= 14 * dt;
        pc.position.addScaledVector(u.v, dt);
        pc.rotation.x += u.w.x * dt; pc.rotation.y += u.w.y * dt; pc.rotation.z += u.w.z * dt;
        const fy = floorY + u.r - (t > life - 1.5 ? (t - (life - 1.5)) * 0.25 : 0);
        if (pc.position.y < fy) {
          pc.position.y = fy;
          if (u.v.y < 0) u.v.y *= -0.28;
          u.v.x *= 0.55; u.v.z *= 0.55; u.w.multiplyScalar(0.5);
        }
      }
      if (t > life) { for (const pc of pieces) { pc.parent?.remove(pc); pc.geometry?.dispose?.(); } return false; }
      return true;
    },
  };
}
