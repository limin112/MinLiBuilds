// 刺秦 · 天坛 — Jing Ke (the player), the terracotta soldiers, the tomb keepers and the First Emperor (boss).
// (The general below is the old boss, kept for the earlier cut.) All motion comes from Meshy library clips;
// the attack frames are found automatically from the weapon tip speed (analyze()).
import * as THREE from 'three';
import { Fighter, shatter } from './fighter.js';
import { separate, clampToArena, marchGround, yawLerp, horizDist } from '../combat.js';

const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _b = new THREE.Vector3(), _t = new THREE.Vector3();
const rand = (a, b) => a + Math.random() * (b - a);
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

// ------------------------------------------------------------------ clip analysis

/** Hit windows of an attack clip: where the blade tip (relative to the body) moves fast. Cached per type+clip. */
export function analyze(f, name, { thr = 0.45, min = 3.5 } = {}) {
  const cache = f.type.windows || (f.type.windows = {});
  if (cache[name]) return cache[name];
  const a = f.actions[name]; if (!a || !f.weapon) return (cache[name] = []);
  f.mixer.stopAllAction(); a.reset(); a.setEffectiveWeight(1); a.play();
  const dur = a.getClip().duration, dt = 1 / 60, sp = [], prev = new THREE.Vector3();
  for (let t = 0, i = 0; t <= dur; t += dt, i++) {
    a.time = t; f.mixer.update(0); f.root.updateMatrixWorld(true);
    f.blade(_b, _t); f.root.worldToLocal(_t);
    sp.push(i ? _t.distanceTo(prev) / dt : 0); prev.copy(_t);
  }
  a.stop(); f.cur = null;
  const peak = Math.max(...sp), lim = Math.max(min * f.height / 1.8, peak * thr);
  const wins = [];
  sp.forEach((s, i) => {
    if (s < lim) return;
    const t = i * dt, w = wins[wins.length - 1];
    if (w && t - w[1] < 0.09) w[1] = t; else wins.push([t, t]);
  });
  return (cache[name] = wins.filter(w => w[1] - w[0] >= 0.03).map(([a0, a1]) => [Math.max(0, a0 - 0.03), a1 + 0.02]));
}

// ------------------------------------------------------------------ the hero (Jing Ke)

// attack table: clip, damage, reach (m), arc (deg, half-angle), knockback, launch, cancel (fraction of the clip after
// the last hit when the next input is taken), speed
export const HERO_MOVES = {
  l1: { clip: 'slash_r', dmg: 1, reach: 2.3, arc: 80, kb: 2.5, speed: 1.25 },
  l2: { clip: 'slash_l', dmg: 1, reach: 2.3, arc: 80, kb: 2.5, speed: 1.25 },
  l3: { clip: 'thrust', dmg: 1.4, reach: 2.8, arc: 45, kb: 4, speed: 1.2 },
  l4: { clip: 'combo3', dmg: 1.2, reach: 2.5, arc: 90, kb: 3, speed: 1.2, heavyLast: true },
  h1: { clip: 'charged', dmg: 3, reach: 2.8, arc: 100, kb: 6, speed: 1.1, heavy: true },
  h2: { clip: 'upward', dmg: 2.4, reach: 2.6, arc: 70, kb: 1.5, launch: 7, speed: 1.15, heavy: true },
  jump: { clip: 'jump', dmg: 3, reach: 3.2, arc: 180, kb: 6, speed: 1.1, heavy: true, wave: 3.5 },
  spin: { clip: 'spin', dmg: 1.2, reach: 3.0, arc: 180, kb: 5, speed: 1.15, heavy: true },
  slam: { clip: 'slam', dmg: 4, reach: 6.5, arc: 180, kb: 9, launch: 9, speed: 1.0, heavy: true, wave: 7, rage: true },
  ice: { clip: 'upward', dmg: 0, reach: 0, arc: 0, kb: 0, speed: 1.35, heavy: true, skill: 'ice' },
};
export const SKILL_CD = { skill1: 6, skill2: 4, skill3: 14 };     // 图穷匕见 halved (8 -> 4): on phones it is the dodge too
// Jing Ke's attacks, rolls, skills and hit reactions play at this rate (walking and running at 1). The game was tuned
// with them at 2x (a double update, now removed), so 2 keeps that feel; lower it for weightier swings.
export const HERO_ACTION_RATE = 2;
export const STEALTH_DUR = 5;

export class Hero {
  constructor(type, weapon, { scene, fx, audio, cam, input, arena, height = 1.8 }) {
    this.f = new Fighter(type, { scene, height, weapon });
    this.floorY = 0;
    Object.assign(this, { fx, audio, cam, input, arena });
    this.maxHp = 100; this.hp = 100; this.rage = 0; this.maxRage = 100;
    this.state = 'free'; this.move = null; this.chain = 0; this.iframes = 0; this.dead = false;
    this.events = [];
    this.speed = 0;
    this.cd = { skill1: 0, skill2: 0, skill3: 0 };
    this.stealthOn = false;       // 影遁 is taught separately (wave 2)
    this.stealth = null;
    this.skillsOn = 3;            // how many skills are unlocked (the game teaches them one by one)
  }

  // 图穷匕见: a blink-dash through everything in front, the cut goes off a beat later (main.js deals the damage)
  startDash(enemies) {
    if (this.stealth) this.endStealth(true);
    this.aim(enemies);
    const f = this.f, fw = new THREE.Vector3(Math.sin(f.yaw), 0, Math.cos(f.yaw));
    const from = f.pos.clone(), to = from.clone().addScaledVector(fw, 6.5);
    clampToArena(to, this.arena, 0.5);
    to.copy(marchGround(from, to, this.arena)); to.y = from.y;
    this.dash = { from, to, t: 0, dur: 0.2 };
    this.state = 'dash'; this.iframes = 0.6;
    f.play('thrust', { speed: 1.8, fade: 0.04, root: false });
    this.events.push({ type: 'dashStart', from, to });
  }
  updateDash(dt) {
    const d = this.dash; d.t += dt;
    const k = Math.min(1, d.t / d.dur);
    this.f.pos.lerpVectors(d.from, d.to, 1 - (1 - k) * (1 - k));
    if (k >= 1 && !d.done) { d.done = true; this.events.push({ type: 'dashEnd', from: d.from, to: d.to }); }
    if (d.t > d.dur + 0.28) { this.state = 'free'; this.f.play('idle', { loop: true, fade: 0.15 }); }
  }
  // 影遁: leave a still shadow of yourself where you stand; the real Jing Ke goes see-through, untouchable, and can walk.
  // Enemies keep fighting the shadow. Striking out of it ends it — and the first blow lands as an ambush (x2.5).
  startStealth() {
    const f = this.f;
    this.stealth = { t: 0, dur: STEALTH_DUR };
    this.iframes = Math.max(this.iframes, STEALTH_DUR);
    this.events.push({ type: 'stealthStart', pos: f.pos.clone(), yaw: f.yaw, clip: f.cur, time: f.time });
    this.audio.play('swing_light', { volume: 0.5, pitch: 0.55 });
  }
  endStealth(ambush = false) {
    if (!this.stealth) return;
    this.stealth = null; this.iframes = ambush ? 0.25 : 0.4; this.ambush = ambush; this.ambushT = 1.2;
    this.events.push({ type: 'stealthEnd', ambush, pos: this.f.pos.clone() });
  }
  // 风萧萧: the ultimate — spin inside a storm of wind blades and petals, then bring the sword down (rage slam)
  startUlt(enemies) {
    if (this.stealth) this.endStealth(true);
    this.state = 'ult'; this.ultT = 0; this.ultTick = 0; this.iframes = 3.0;
    this.f.play('spin', { speed: 1.25, fade: 0.06, loop: true, root: false });
    this.events.push({ type: 'ultStart' }); this._ultEnemies = enemies;
  }
  updateUlt(dt, enemies) {
    this.ultT += dt; this.ultTick -= dt;
    const wish = this.wishDir();
    if (wish) this.f.pos.addScaledVector(wish.normalize(), 3.2 * dt);
    if (this.ultTick <= 0) { this.ultTick = 0.22; this.events.push({ type: 'ultTick', pos: this.f.pos.clone() }); }
    if (this.ultT > 2.4) { this.state = 'free'; this.startMove('slam', enemies); this.iframes = 1.2; }
  }
  get pos() { return this.f.pos; }
  get yaw() { return this.f.yaw; }
  reset(sp) { this.stealth = null; this.ambush = false; this.floorY = sp.y || 0; this.f.pos.set(sp.x, this.floorY, sp.z); this.f.yaw = sp.yaw; this.hp = this.maxHp; this.rage = 0; this.dead = false; this.state = 'free'; this.f.play('idle', { loop: true }); this.f.root.visible = true; }

  wishDir() {
    const m = this.input.move(); if (!m.x && !m.y) return null;
    const cy = this.cam.yaw, fw = new THREE.Vector3(Math.sin(cy), 0, Math.cos(cy)), rt = new THREE.Vector3(-Math.cos(cy), 0, Math.sin(cy));
    return fw.multiplyScalar(m.y).addScaledVector(rt, m.x);
  }

  /** Turn toward the nearest enemy in front (soft auto-aim) or the stick direction. */
  aim(enemies, maxTurn = Math.PI) {
    const wish = this.wishDir();
    let best = null, bd = 6.5;
    for (const e of enemies) {
      if (e.dead || !e.targetable) continue;
      const d = horizDist(this.pos, e.pos);
      const ang = Math.abs(wrap(Math.atan2(e.pos.x - this.pos.x, e.pos.z - this.pos.z) - (wish ? Math.atan2(wish.x, wish.z) : this.f.yaw)));
      const score = d + ang * 2.2;
      if (score < bd) { bd = score; best = e; }
    }
    // a locked target always wins while it is within reach of a lunge
    const L = this.lockTarget;
    if (L && !L.dead && L.targetable && horizDist(this.pos, L.pos) - (L.radius || 0.4) < 7) best = L;
    const goal = best ? Math.atan2(best.pos.x - this.pos.x, best.pos.z - this.pos.z) : wish ? Math.atan2(wish.x, wish.z) : this.f.yaw;
    this.f.yaw = yawLerp(this.f.yaw, goal, maxTurn);
    return best;
  }

  startMove(key, enemies) {
    const def = HERO_MOVES[key];
    if (this.stealth) this.endStealth(true);
    const best = this.aim(enemies);
    // close the gap: a target a few metres off gets a quick lunge onto it; with nobody around, still step into the swing
    if (!def.skill) {
      let L = 0.6;
      if (best) { const d = horizDist(this.pos, best.pos) - (best.radius || 0.4); L = d > def.reach * 0.7 ? Math.min(d - def.reach * 0.55, def.heavy ? 3.6 : 3.0) : 0; }
      if (L > 0.05) this.lunge = { dir: new THREE.Vector3(Math.sin(this.f.yaw), 0, Math.cos(this.f.yaw)), left: L, rate: L / 0.17 };
    }
    const wins = analyze(this.f, def.clip);
    this.f.play(def.clip, { speed: def.speed, fade: 0.08 });
    this.move = { key, def, wins, hitSets: wins.map(() => new Set()), fired: new Set() };
    this.state = 'attack';
    this.audio.play(def.heavy ? 'swing_heavy' : 'swing_light', { volume: 0.8, pitch: rand(0.92, 1.08), delay: wins[0] ? wins[0][0] / def.speed * 0.8 : 0 });
  }

  canChain() {
    if (this.state !== 'attack') return false;
    const w = this.move.wins, last = w.length ? w[w.length - 1][1] : this.f.dur * 0.5;
    return this.f.time > last + 0.04;
  }

  update(dt, enemies) {
    const inp = this.input, f = this.f;
    f.timeScale = this.state === 'free' ? 1 : HERO_ACTION_RATE;
    this.iframes = Math.max(0, this.iframes - dt); this.spinCool = Math.max(0, (this.spinCool || 0) - dt);
    for (const k in this.cd) this.cd[k] = Math.max(0, this.cd[k] - dt);
    if (this.stealth && (this.stealth.t += dt) > this.stealth.dur) this.endStealth(false);
    if (this.stealth) this.iframes = Math.max(this.iframes, 0.2);
    if (this.ambush && (this.ambushT -= dt) <= 0) this.ambush = false;
    if (this.dead) { f.update(dt); return; }
    if (this.state === 'dash') { this.updateDash(dt); f.update(dt); this.floorY = this.arena.groundAt ? this.arena.groundAt(f.pos.x, f.pos.z) : this.floorY; f.pos._gx = f.pos.x; f.pos._gz = f.pos.z; f.pos.y = this.floorY; return; }
    if (this.state === 'ult') { this.updateUlt(dt, enemies); f.update(dt); clampToArena(f.pos, this.arena, 0.4); this.floorY = f.pos._gy ?? this.floorY; f.pos.y = this.floorY; return; }
    if (this.state === 'free' || this.canChain() || (this.state === 'roll' && f.time > f.dur * 0.62)) {
      const free = this.state === 'free';
      if (inp.take('roll')) { this.roll(); }
      else if (inp.peek('ult') && this.rage >= this.maxRage && this.skillsOn >= 3) { inp.take('ult'); this.rage = 0; this.chain = 0; this.startUlt(enemies); }
      else if (inp.peek('skill1') && this.cd.skill1 <= 0 && this.skillsOn >= 1) { inp.take('skill1'); this.chain = 0; this.cd.skill1 = SKILL_CD.skill1; this.startMove('ice', enemies); }
      else if (inp.peek('skill3') && this.cd.skill3 <= 0 && this.stealthOn && !this.stealth) { inp.take('skill3'); this.cd.skill3 = SKILL_CD.skill3; this.startStealth(); }
      else if (inp.peek('skill2') && this.cd.skill2 <= 0 && this.skillsOn >= 2) { inp.take('skill2'); this.chain = 0; this.cd.skill2 = SKILL_CD.skill2; this.startDash(enemies); }
      else if (inp.take('heavy')) {
        const run = free && this.speed > 4;
        this.startMove(run ? 'jump' : this.chain >= 2 ? 'h2' : 'h1', enemies); this.chain = 0;
      } else if (inp.take('light')) {
        const seq = ['l1', 'l2', 'l3', 'l4'];
        const k = free ? 0 : (this.chain % 4);
        this.startMove(seq[k], enemies); this.chain = k + 1;
      }
    }
    if (this.state === 'attack' && this.lunge) {
      const st = Math.min(this.lunge.left, this.lunge.rate * dt);
      f.pos.addScaledVector(this.lunge.dir, st); this.lunge.left -= st;
      if (this.lunge.left <= 0.001) this.lunge = null;
    } else this.lunge = null;
    if (this.state === 'attack') {
      const mv = this.move, t = f.time;
      // a little steering early in the swing
      if (t < (mv.wins[0]?.[0] ?? 0.2)) this.aim(enemies, 6 * dt);
      mv.wins.forEach((w, i) => {
        if (t >= w[0] && t <= w[1] && !mv.def.skill) this.sweep(mv, i, enemies);
        if (t >= w[0] && !mv.fired.has(i)) {
          mv.fired.add(i);
          if (i > 0) this.audio.play(mv.def.heavy ? 'swing_heavy' : 'swing_light', { volume: 0.7, pitch: rand(0.95, 1.1) });
          if (mv.def.wave && i === mv.wins.length - 1) this.events.push({ type: 'wave', def: mv.def });
          if (mv.def.skill && i === 0) this.events.push({ type: 'skill', name: mv.def.skill, pos: f.pos.clone(), yaw: f.yaw });
        }
      });
      if (f.done) { this.state = 'free'; this.chain = 0; this.move = null; }
    } else if (this.state === 'roll') {
      f.setSpeed(f.time < f.dur * 0.35 ? 2.1 : 1.4);
      if (f.done) this.state = 'free';
    } else if (this.state === 'hit') {
      if (f.time > f.dur * 0.55) this.state = 'free';
    }
    if (this.state === 'free') this.locomotion(dt);
    else this.speed = 0;
    f.timeScale = this.state === 'free' ? 1 : HERO_ACTION_RATE;
    f.update(dt);
    clampToArena(f.pos, this.arena, 0.4);
    this.floorY = f.pos._gy ?? this.floorY;
    f.pos.y = this.floorY;
  }

  locomotion(dt) {
    const f = this.f, wish = this.wishDir(), run = this.input.sprinting();
    const target = (wish ? (run ? 7.2 : 4.6) : 0) * (this.stealth ? 1.15 : 1);
    this.speed += (target - this.speed) * Math.min(1, dt * 10);
    if (wish) {
      f.yaw = yawLerp(f.yaw, Math.atan2(wish.x, wish.z), dt * 12);
      f.pos.addScaledVector(wish.normalize(), this.speed * dt);
    }
    const want = this.speed > 5.6 ? 'sprint' : this.speed > 0.6 ? 'run' : 'idle';
    if (f.cur !== want) f.play(want, { loop: true, fade: 0.18, root: false });
    if (want !== 'idle') f.setSpeed(want === 'sprint' ? this.speed / 7.0 : this.speed / 4.6);
  }

  roll() {
    const wish = this.wishDir();
    if (wish) this.f.yaw = Math.atan2(wish.x, wish.z);
    this.f.play('roll', { speed: 2.1, fade: 0.03 });
    // fast out of the blocks, invulnerable for nearly all of it (the body glows cold while it is)
    this.state = 'roll'; this.chain = 0;
    this.iframes = Math.max(this.iframes, (this.f.clipDur('roll') * 0.35 / 2.1 + this.f.clipDur('roll') * 0.4 / 1.4) * 0.95);
    this.f.flash(0xa8dcff, this.iframes, 0.5);
    this.events.push({ type: 'roll' });
    this.audio.play('swing_light', { volume: 0.5, pitch: 0.62 });            // a cloth whoosh: no voice on the roll
  }

  /** Blade/arc test against every enemy not yet hit in this window. */
  sweep(mv, wi, enemies) {
    const d = mv.def, set = mv.hitSets[wi], f = this.f;
    const last = wi === mv.wins.length - 1;
    for (const e of enemies) {
      if (e.dead || set.has(e) || !e.targetable) continue;
      const dist = horizDist(f.pos, e.pos) - e.radius;
      if (dist > d.reach) continue;
      const ang = Math.abs(wrap(Math.atan2(e.pos.x - f.pos.x, e.pos.z - f.pos.z) - f.yaw));
      if (ang > THREE.MathUtils.degToRad(d.arc) && dist > 0.4) continue;
      set.add(e);
      const heavy = d.heavy || (d.heavyLast && last);
      const dir = _v.set(e.pos.x - f.pos.x, 0, e.pos.z - f.pos.z).normalize().clone();
      const amb = this.ambush; this.ambush = false;
      const res = e.takeHit({ dmg: d.dmg * (heavy ? 1.3 : 1) * (amb ? 2.5 : 1), dir, kb: d.kb, launch: d.launch || 0, heavy, from: this });
      this.rage = Math.min(this.maxRage, this.rage + (d.rage ? 0 : res?.killed ? 9 : 4));
      this.events.push({ type: 'hit', target: e, heavy: heavy || amb, ambush: amb, killed: res?.killed, dir, point: e.chest() });
      // (no hit-stop on Jing Ke himself: his swing flows through; the victim takes the stagger)
    }
  }

  takeHit({ dmg, dir, heavy = false, unblockable = false }) {
    if (this.dead || this.iframes > 0) return false;
    const f = this.f;
    if (!unblockable && this.input.isHeld('block')) {
      const ang = Math.abs(wrap(Math.atan2(-dir.x, -dir.z) - f.yaw));
      if (ang < 1.4) {
        f.play('parry', { speed: 1.4, fade: 0.05 }); this.state = 'hit';
        f.pos.addScaledVector(dir, heavy ? 0.8 : 0.3);
        this.hp -= dmg * 0.15; this.events.push({ type: 'block', heavy });
        return 'blocked';
      }
    }
    this.hp -= dmg; this.chain = 0; this.move = null;
    this.events.push({ type: 'hurt', heavy, dir });
    if (this.hp <= 0) { this.hp = 0; this.dead = true; f.play('down', { fade: 0.1 }); this.events.push({ type: 'dead' }); return true; }
    f.yaw = Math.atan2(-dir.x, -dir.z);
    f.play(heavy ? 'down' : 'hit', { speed: heavy ? 1.2 : 1.3, fade: 0.05 });
    this.state = 'hit'; this.iframes = heavy ? 1.1 : 0.35;
    if (heavy) f.pos.addScaledVector(dir, 1.2);
    return true;
  }
}

// ------------------------------------------------------------------ terracotta soldiers

// soldier: clay, shatters. keeper (守灵人): the tomb's undead ritual guard, a bronze halberd, tougher, not staggered by
// light hits while swinging, burns away into ghost fire.
export const KINDS = {
  soldier: { hp: 3, h: [1.78, 1.9], radius: 0.38, mass: 1, reach: 2.5, dmg: 7, attacks: ['slash', 'slash2'], aspeed: 1.05, run: 3.2, sprint: 5.2, hover: 4, death: 'shatter', rise: 'rise', cool: [0.8, 2.2] },
  // 四大金刚: the colossal generals, come down to fight at 3.5 m — slow, armoured, hit very hard, shatter like the clay
  jingang: { hp: 16, h: [3.4, 3.6], radius: 0.95, mass: 7, reach: 4.4, dmg: 15, attacks: ['swing', 'chop', 'spin'], aspeed: 0.85, run: 2.4, sprint: 4.0, hover: 6, death: 'shatter', cell: 0.34, rise: 'scream', walk: 'walk', armor: true, cool: [1.5, 2.8], big: true },
  // the Four Heavenly Kings, one weapon each: 持国 greatsword (quick), 增长 halberd (wide), 广目 spear (long), 多闻 mace (slow, brutal)
  k1: { name: '持 国 天 王', weapon: '巨 剑', hp: 15, h: [3.4, 3.5], radius: 0.95, mass: 7, reach: 4.0, dmg: 12, attacks: ['swing', 'chop', 'spin'], aspeed: 1.05, run: 2.8, sprint: 4.4, hover: 5.5, death: 'shatter', cell: 0.34, rise: 'scream', walk: 'walk', armor: true, cool: [1.1, 2.0], big: true },
  k2: { name: '增 长 天 王', weapon: '长 戟', hp: 17, h: [3.5, 3.6], radius: 0.95, mass: 7, reach: 4.9, dmg: 14, attacks: ['spin', 'swing', 'reap'], aspeed: 0.9, run: 2.4, sprint: 4.0, hover: 6.2, death: 'shatter', cell: 0.34, rise: 'scream', walk: 'walk', armor: true, cool: [1.4, 2.6], big: true },
  k3: { name: '广 目 天 王', weapon: '长 枪', hp: 15, h: [3.4, 3.5], radius: 0.95, mass: 7, reach: 5.4, dmg: 12, attacks: ['chop', 'swing'], aspeed: 1.0, run: 2.7, sprint: 4.3, hover: 6.6, death: 'shatter', cell: 0.34, rise: 'scream', walk: 'walk', armor: true, cool: [1.2, 2.3], big: true },
  k4: { name: '多 闻 天 王', weapon: '金 瓜 锤', hp: 19, h: [3.6, 3.7], radius: 1.0, mass: 8, reach: 4.3, dmg: 19, attacks: ['chop', 'swing', 'spin'], aspeed: 0.75, run: 2.1, sprint: 3.6, hover: 5.8, death: 'shatter', cell: 0.36, rise: 'scream', walk: 'walk', armor: true, cool: [1.8, 3.2], big: true },
  keeper: { hp: 7, h: [1.95, 2.05], radius: 0.45, mass: 2.5, reach: 3.5, dmg: 12, attacks: ['swing', 'chop', 'reap'], aspeed: 1.0, run: 2.2, sprint: 4.6, hover: 5, death: 'ash', rise: 'scream', walk: 'stalk', armor: true, cool: [1.2, 2.6] },
};

export class Soldier {
  constructor(type, weapon, { scene, fx, audio, arena, tint, kind = 'soldier' }) {
    const K = this.K = KINDS[kind]; this.kind = kind;
    this.f = new Fighter(type, { scene, height: rand(...K.h), weapon, tint });
    Object.assign(this, { fx, audio, arena });
    this.radius = K.radius; this.mass = K.mass; this.hp = K.hp; this.maxHp = K.hp; this.dead = false; this.state = 'kneel'; this.targetable = false;
    this.cool = rand(0.3, 1.6); this.vel = new THREE.Vector3(); this.air = 0; this.shards = null;
    this.strafe = Math.random() < 0.5 ? 1 : -1;
  }
  get pos() { return this.f.pos; }
  chest(out = new THREE.Vector3()) { return out.copy(this.f.pos).setY(this.f.height * 0.62); }
  place(x, z, yaw) { this.f.pos.set(x, 0, z); this.f.yaw = yaw; this.f.play(this.K.rise === 'rise' ? 'rise' : 'idle', { root: false, loop: this.K.rise !== 'rise' }); this.f.setSpeed(this.K.rise === 'rise' ? 0 : 1); this.f.update(0); }
  rise(delay = 0) { this.riseAt = delay; this.state = 'waking'; }
  setOpacity(a) {
    for (const m of this.f.meshes) { m.material.transparent = a < 0.999; m.material.opacity = a; m.material.depthWrite = a > 0.5; }
    if (this.f.weapon) this.f.weapon.traverse(o => { if (o.isMesh) { o.material.transparent = a < 0.999; o.material.opacity = a; } });
  }
  ghostFire(n = 30, spread = 0.5) {
    const c = new THREE.Color(0.35, 0.9, 1.4), c2 = new THREE.Color(0.9, 1.1, 1.4);
    for (let i = 0; i < n; i++) {
      const p = _v.copy(this.f.pos).add(_v2.set(rand(-spread, spread), rand(0, this.f.height), rand(-spread, spread)));
      this.fx.add.emit(p.clone(), new THREE.Vector3(rand(-0.4, 0.4), rand(0.8, 2.4), rand(-0.4, 0.4)), Math.random() < 0.7 ? c : c2,
        { size: rand(0.03, 0.08), life: rand(0.6, 1.5), drag: 1.2, grav: 1.2 });
    }
  }

  takeHit({ dmg, dir, kb, launch, heavy }) {
    if (this.dead) return null;
    this.hp -= dmg;
    const armored = this.K.armor && !heavy && this.state === 'attack';
    this.vel.copy(dir).multiplyScalar(kb * (heavy ? 1.2 : 0.8) / this.mass * (armored ? 0.3 : 1));
    this.f.flash(this.kind === 'keeper' ? 0xb0ecff : 0xfff2dc, 0.12, this.K.big ? 0.35 : 0.9);
    this.f.frozen = heavy ? 0.11 : 0.07;
    if (this.hp <= 0) { this.die(dir, heavy ? 6 + kb * 0.4 : 4, launch); return { killed: true }; }
    if (armored) return { killed: false, armored: true };
    if (this.kind === 'keeper') launch = launch * 0.6;
    if (this.K.big) { launch = 0; kb *= 0.3; }
    if (launch) { this.state = 'air'; this.air = launch; this.f.play('flyup', { fade: 0.05, root: false }); }
    else { this.state = 'hit'; this.f.yaw = Math.atan2(-dir.x, -dir.z); this.f.play('hit', { speed: 1.3, fade: 0.05, root: false }); }
    this.attacking = false;
    return { killed: false };
  }

  die(dir, power, launch = 0) {
    this.dead = true; this.targetable = false; this.attacking = false;
    if (this.K.death === 'ash') {     // the keeper: falls back, then burns away into ghost fire
      this.state = 'dying'; this.ashT = 0; this.f.yaw = Math.atan2(-dir.x, -dir.z);
      this.f.play('dying', { fade: 0.08, root: false, speed: 1.3 });
      this.audio.play('wax_crack', { volume: 0.6, pitch: 0.6, pos: this.f.pos });
      return;
    }
    const go = () => {
      this.shards = shatter(this.f, { dir, power, floorY: 0, cell: this.K.cell || 0.2 });
      this.fx.dust(this.f.pos, 1.2, 26);
      this.fx.wax?.(_v.copy(this.f.pos).setY(1.0), 0.5, 40);
      this.audio.play('wax_crack', { volume: 0.9, pitch: rand(0.85, 1.1), pos: this.f.pos });
      this.audio.play('rock_crack', { volume: 0.6, pitch: rand(0.9, 1.2), pos: this.f.pos });
    };
    if (launch) { this.state = 'air'; this.air = launch; this.f.play('flyup', { fade: 0.05, root: false }); this.dieInAir = go; }
    else go();
  }

  update(dt, player, director) {
    const f = this.f;
    if (this.shards) { if (!this.shards.update(dt)) { this.shards = null; this.gone = true; } return; }
    if (this.state === 'dying') {
      this.ashT += dt; f.update(dt);
      if (this.ashT > 0.7) {
        const k = Math.min(1, (this.ashT - 0.7) / 1.1);
        this.setOpacity(1 - k); if (Math.random() < 0.8) this.ghostFire(6, 0.4);
        if (k >= 1) { this.gone = true; f.root.visible = false; this.setOpacity(1); }
      }
      return;
    }
    if (this.state === 'kneel') { f.update(dt); return; }
    if (this.state === 'waking') {
      this.riseAt -= dt;
      if (this.riseAt <= 0 && this.K.rise === 'scream') {     // a keeper: out of a burst of ghost fire, screaming
        this.state = 'rising'; this.fadeIn = 0; f.root.visible = true; this.setOpacity(0.01);
        f.play('scream', { root: false, speed: 1.25 }); this.ghostFire(60, 0.6);
        this.audio.play('bull_roar', { volume: 0.35, pitch: rand(1.5, 1.8), pos: f.pos });
      } else if (this.riseAt <= 0) {
        this.state = 'rising'; f.play('rise', { root: false, speed: rand(1.0, 1.3) }); f.flash(0xff7a30, 0.5);
        if (this.emerge) { this.fx.dust(f.pos, 1.4, 30); this.fx.wax?.(_v.copy(f.pos).setY(0.2), 0.8, 50); this.audio.play('rock_crack', { volume: 0.5, pitch: rand(0.8, 1.1), pos: f.pos }); }
      }
      f.update(dt); return;
    }
    // knockback slide
    f.pos.addScaledVector(this.vel, dt); this.vel.multiplyScalar(Math.exp(-6 * dt));
    const toP = _v.set(player.pos.x - f.pos.x, 0, player.pos.z - f.pos.z), d = toP.length();
    const face = Math.atan2(toP.x, toP.z);
    switch (this.state) {
      case 'rising':
        if (this.fadeIn !== undefined && this.fadeIn < 1) { this.fadeIn = Math.min(1, this.fadeIn + dt * 1.6); this.setOpacity(this.fadeIn); if (this.fadeIn >= 1) this.fadeIn = undefined; }
        if (this.K.rise === 'scream' && f.time > f.dur * 0.6) { this.state = 'chase'; this.targetable = true; break; }
        if (this.emerge) { f.pos.y = Math.min(0, -1.9 + 1.9 * Math.min(1, f.time / (f.dur * 0.45))); if (f.pos.y >= 0) this.emerge = false; }
        if (f.done) { this.state = 'chase'; this.targetable = true; } else if (f.time > f.dur * 0.5) this.targetable = true; break;
      case 'air': {
        const gy = f.pos._gy ?? 0;
        this.air -= 14 * dt; f.pos.y = Math.max(gy, f.pos.y + this.air * dt);
        if (f.pos.y <= gy && this.air < 0) { f.pos.y = gy; if (this.dieInAir) { const g = this.dieInAir; this.dieInAir = null; g(); return; } this.state = 'down'; f.play('down', { from: 0.6, root: false }); this.fx.dust(f.pos, 1, 14); }
        break;
      }
      case 'down': if (f.done) { this.state = 'chase'; } break;
      case 'hit': if (f.time > f.dur * 0.6) this.state = 'chase'; break;
      case 'attack': {
        const w = this.wins;
        w.forEach((win, i) => {
          if (f.time >= win[0] && f.time <= win[1] && !this.hitDone.has(i)) {
            const dd = horizDist(f.pos, player.pos), ang = Math.abs(wrap(face - f.yaw));
            if (dd < this.K.reach && ang < 1.3) { this.hitDone.add(i); if (player.takeHit({ dmg: this.K.dmg, dir: toP.clone().normalize(), heavy: this.heavySwing })) this.landed = true; }
          }
        });
        if (f.time < (w[0]?.[0] ?? 0.3)) f.yaw = yawLerp(f.yaw, face, dt * 4);
        if (f.done || f.time > this.endAt) { this.state = 'chase'; this.attacking = false; this.cool = rand(...this.K.cool); }
        break;
      }
      default: {     // chase / circle
        this.cool -= dt;
        f.yaw = yawLerp(f.yaw, face, dt * 6);
        let want = 'idle', sp = 0;
        const K = this.K, close = K.reach + 0.1;
        if (d > close) {
          if (K.walk && d < 7) { want = K.walk; sp = 1.7; } else { want = d > 7 ? 'sprint' : 'run'; sp = d > 7 ? K.sprint : K.run; }
          f.pos.addScaledVector(toP.normalize(), sp * dt);
        }
        else if (this.cool <= 0 && director.token(this)) {
          this.state = 'attack'; this.attacking = true; this.hitDone = new Set();
          const clip = K.attacks[Math.floor(Math.random() * K.attacks.length)];
          this.heavySwing = clip === 'chop';
          this.wins = analyze(f, clip); f.play(clip, { fade: 0.1, speed: K.aspeed });
          if (this.kind === 'keeper' || this.K.big) this.wins = this.wins.slice(0, 2);
          this.endAt = f.dur > 3 && this.wins.length ? this.wins[this.wins.length - 1][1] + 0.45 : Infinity;
          this.audio.play('swing_light', { volume: 0.5, pitch: rand(0.8, 0.95), pos: f.pos, delay: (this.wins[0]?.[0] ?? 0.3) * 0.8 });
          break;
        } else if (d < K.hover) {       // hover at the edge of reach, drifting sideways
          const side = _v2.set(toP.z, 0, -toP.x).normalize().multiplyScalar(this.strafe * 0.9 * dt);
          f.pos.add(side); want = 'idle';
        }
        if (!f.actions[want]) want = 'run';
        if (f.cur !== want) f.play(want, { loop: true, fade: 0.2, root: false });
        if (want === 'run' || want === 'sprint') f.setSpeed(sp / (want === 'sprint' ? 5.6 : 3.4));
      }
    }
    f.update(dt);
    clampToArena(f.pos, this.arena, 0.4);
    if (this.state !== 'air' && !this.emerge && f.pos._gy !== undefined) f.pos.y = f.pos._gy;
  }
}

// ------------------------------------------------------------------ the general (boss)

export const GENERAL_MOVES = [
  { clip: 'swing', dmg: 18, reach: 4.6, arc: 70, w: 3 },
  { clip: 'chop', dmg: 26, reach: 4.8, arc: 40, w: 2, heavy: true },
  { clip: 'spin', dmg: 16, reach: 4.4, arc: 180, w: 2, heavy: true },
  { clip: 'slam', dmg: 30, reach: 7.5, arc: 180, w: 1.5, heavy: true, wave: 7.5, unblockable: true },
  { clip: 'jump', dmg: 30, reach: 6.0, arc: 180, w: 1.5, heavy: true, wave: 6, far: true, unblockable: true },
];

export class General {
  constructor(type, weapon, { scene, fx, audio, arena, cam }) {
    this.f = new Fighter(type, { scene, height: 4.6, weapon });
    Object.assign(this, { fx, audio, arena, cam });
    this.radius = 1.1; this.mass = 30; this.maxHp = 90; this.hp = 90; this.dead = false; this.targetable = false;
    this.state = 'dormant'; this.cool = 2; this.poise = 0; this.events = [];
    this.f.rootScale = 1;
  }
  get pos() { return this.f.pos; }
  chest(out = new THREE.Vector3()) { return out.copy(this.f.pos).setY(this.f.height * 0.6); }
  lockPoint() { return this.chest(new THREE.Vector3()); }
  place(x, z, yaw) { this.f.pos.set(x, 0, z); this.f.yaw = yaw; this.f.play('rise', { root: false }); this.f.setSpeed(0); this.f.update(0); }
  wake() { this.state = 'rising'; this.f.play('rise', { root: false, speed: 0.8 }); this.f.flash(0xff6a20, 1.0); }

  takeHit({ dmg, dir, heavy }) {
    if (this.dead || !this.targetable) return null;
    this.hp -= dmg * 1.6; this.poise += heavy ? 18 : 7;
    this.f.flash(0xffa060, 0.12); this.f.frozen = heavy ? 0.12 : 0.06;
    this.events.push({ type: 'dmg', n: dmg * 1.6 });
    if (this.hp <= 0) {
      this.hp = 0; this.dead = true; this.targetable = false;
      this.f.play('die', { fade: 0.1, root: false }); this.state = 'dying'; this.deathDir = dir.clone();
      this.events.push({ type: 'dying' });
      return { killed: true };
    }
    if (this.poise >= 60 && this.state !== 'attack') { this.poise = 0; this.state = 'stagger'; this.f.play('hit', { fade: 0.08, root: false }); this.events.push({ type: 'stagger' }); }
    else if (this.poise >= 85) { this.poise = 0; this.state = 'stagger'; this.f.play('hit', { fade: 0.08, root: false }); this.events.push({ type: 'stagger' }); }
    return { killed: false };
  }

  update(dt, player) {
    const f = this.f;
    if (this.shards) { if (!this.shards.update(dt)) this.shards = null; return; }
    const toP = _v.set(player.pos.x - f.pos.x, 0, player.pos.z - f.pos.z), d = toP.length(), face = Math.atan2(toP.x, toP.z);
    switch (this.state) {
      case 'dormant': break;
      case 'rising':
        if (f.done) { this.state = 'roar'; f.play('stomp', { fade: 0.2, root: false }); this.roarAt = 0; this.targetable = true; }
        break;
      case 'roar':
        this.roarAt += dt;
        if (this.roarAt > f.dur * 0.42 && !this.roared) { this.roared = true; this.events.push({ type: 'wave', at: f.pos.clone(), r: 6 }); this.events.push({ type: 'roar' }); }
        if (f.done) { this.state = 'chase'; this.roared = false; }
        break;
      case 'stagger': if (f.done) { this.state = 'chase'; this.cool = 0.6; } break;
      case 'dying':
        if (f.time > f.dur * 0.75 && !this.shards) {
          this.shards = shatter(f, { dir: this.deathDir, power: 5, cell: 0.45, floorY: 0, life: 8 });
          this.events.push({ type: 'shatter' });
        }
        break;
      case 'attack': {
        const mv = this.mv;
        if (f.time < (mv.wins[0]?.[0] ?? 0.4) * 0.8) f.yaw = yawLerp(f.yaw, face, dt * 2.2);
        if (mv.def.cast) {
          if (f.time > (mv.wins[0]?.[0] ?? 0.55) && !mv.cast) { mv.cast = true; this.events.push({ type: 'cast', name: mv.def.cast }); }
          if (f.done) { this.state = 'chase'; this.cool = this.phase >= 3 ? rand(0.3, 0.7) : rand(0.6, 1.2); }
          break;
        }
        mv.wins.forEach((w, i) => {
          if (f.time >= w[0] && !mv.fired.has(i)) {
            mv.fired.add(i); this.audio.play('boss_swing', { volume: 0.9, pos: f.pos });
            if (mv.def.wave && i === mv.wins.length - 1) this.events.push({ type: 'wave', at: this.bladeGround(), r: mv.def.wave });
          }
          if (f.time >= w[0] && f.time <= w[1] && !mv.hit) {
            const ang = Math.abs(wrap(face - f.yaw));
            if (d - 0.4 < mv.def.reach && (ang < THREE.MathUtils.degToRad(mv.def.arc) || d < 1.6)) {
              mv.hit = true;
              player.takeHit({ dmg: mv.def.dmg * (this.phase === 1 ? 0.75 : this.phase === 2 ? 0.9 : 1), dir: toP.clone().normalize(), heavy: !!mv.def.heavy, unblockable: mv.def.unblockable });
            }
          }
        });
        if (f.done) { this.state = 'chase'; this.cool = rand(0.6, 1.6); }
        break;
      }
      default: {     // chase
        if (this.phase === 1 && !this.noSummon && this.hp < this.maxHp * 0.65) { this.summon(); break; }
        if (this.phase === 2 && this.hp < this.maxHp * 0.3) { this.enrage(); break; }
        this.cool -= dt; this.castCool = (this.castCool ?? 4) - dt;
        f.yaw = yawLerp(f.yaw, face, dt * 2.6);
        const pick = this.cool <= 0 ? this.choose(d) : null;
        if (pick) {
          this.state = 'attack';
          const wins = analyze(f, pick.clip); f.play(pick.clip, { fade: 0.15, speed: 1 });
          this.mv = { def: pick, wins, fired: new Set(), hit: false };
          this.events.push({ type: 'tell', heavy: pick.heavy });
          break;
        }
        const want = d > 4 ? 'walk' : 'idle';
        if (want === 'walk') f.pos.addScaledVector(toP.normalize(), 2.4 * dt);
        if (f.cur !== want) f.play(want, { loop: true, fade: 0.25, root: false });
      }
    }
    f.update(dt);
    clampToArena(f.pos, this.arena, 1.0);
  }

  choose(d) {
    const opts = GENERAL_MOVES.filter(m => (m.far ? d > 6 : d < m.reach + 1.2));
    if (!opts.length) return null;
    let s = Math.random() * opts.reduce((a, m) => a + m.w, 0);
    for (const m of opts) { s -= m.w; if (s <= 0) return m; }
    return opts[0];
  }

  bladeGround() { const b = this.f.blade(); return b ? new THREE.Vector3(b[1].x, 0, b[1].z) : this.f.pos.clone(); }
}

/** Limits how many soldiers swing at once. */
export class Director {
  constructor() { this.max = 2; this.list = []; }
  token(s) {
    const n = this.list.filter(x => x.attacking && !x.dead).length;
    if (n >= this.max || performance.now() - (this.last || 0) < 350) return false;   // stagger the swings
    this.last = performance.now(); return true;
  }
}

export function separateAll(bodies) {
  for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
    const a = bodies[i], b = bodies[j];
    if (a.dead || b.dead || a.state === 'kneel' || b.state === 'kneel') continue;
    separate(a.pos, a.radius, b.pos, b.radius, a.mass ? b.mass / (a.mass + b.mass) : 0.5);
  }
}

// ------------------------------------------------------------------ the First Emperor (boss)
// He watches the yard fight from the top of the altar stair, then fights on the terrace before the Hall of Prayer.
// Below half health: the blood moon, faster swings, the slam and the judgment (pillars of light) join the set.
export const QIN_MOVES = [
  { clip: 'combo3', dmg: 12, reach: 2.9, arc: 70, w: 3, speed: 1.05, hits: 3 },
  { clip: 'combo2', dmg: 12, reach: 2.8, arc: 70, w: 2.5, speed: 1.05, hits: 2 },
  { clip: 'slash_r', dmg: 10, reach: 2.7, arc: 75, w: 2, speed: 1.15 },
  { clip: 'thrust', dmg: 15, reach: 4.2, arc: 35, w: 2, speed: 1.0, mid: true },
  { clip: 'charged', dmg: 22, reach: 3.3, arc: 95, w: 1.5, heavy: true },
  { clip: 'spin', dmg: 14, reach: 3.5, arc: 180, w: 1.3, heavy: true },
  { clip: 'jump', dmg: 24, reach: 4.2, arc: 180, w: 1.6, heavy: true, wave: 4.5, far: true, unblockable: true },
  { clip: 'slam', dmg: 26, reach: 7.5, arc: 180, w: 1.2, heavy: true, wave: 7, unblockable: true, phase2: true },
  { clip: 'judgment', dmg: 18, reach: 3.4, arc: 70, w: 1.4, heavy: true, phase2: true, pillars: true },
  { clip: 'stomp', dmg: 0, reach: 99, arc: 0, w: 2.2, cast: 'lava', any: true },
  // 二阶段 only: he thrusts Tai'e and a fan of fireballs flies at Jing Ke
  { clip: 'thrust', dmg: 0, reach: 99, arc: 0, w: 2.2, cast: 'fireball', any: true, phase2: true, speed: 1.1 },
  // 天威: the emperor's will sweeps the yard — rolling does not save you from it (only 影遁 does)
  { clip: 'shout', dmg: 0, reach: 99, arc: 0, w: 1.8, cast: 'tianwei', any: true, phase2: true, speed: 1.25 },
  // 剑气: from range, a crescent of sword-light along the ground
  { clip: 'slash_r', dmg: 0, reach: 99, arc: 0, w: 2.6, cast: 'swordwave', any: true, ranged: true, phase2: true, speed: 1.1 },
];
// cooldowns of his casts, [duel, second phase]
const CAST_CD = { lava: [6, 4.5], fireball: [6.5, 3.6], tianwei: [13, 9.5], swordwave: [3.2, 2.2] };

export class QinBoss {
  constructor(type, weapon, { scene, fx, audio, arena, cam, height = 2.05 }) {
    this.f = new Fighter(type, { scene, height, weapon });
    Object.assign(this, { fx, audio, arena, cam });
    this.radius = 0.55; this.mass = 8; this.maxHp = 180; this.hp = 180;   /* 180: a long duel, second phase at half */ this.dead = false; this.targetable = false;
    this.state = 'watch'; this.cool = 1.5; this.poise = 0; this.events = []; this.phase = 1; this.floorY = 0; this.combo = 0;
  }
  get pos() { return this.f.pos; }
  chest(out = new THREE.Vector3()) { return out.copy(this.f.pos).setY(this.f.pos.y + this.f.height * 0.62); }
  lockPoint() { return this.chest(new THREE.Vector3()); }
  place(x, y, z, yaw, clip = 'calm') { this.floorY = y; this.f.pos.set(x, y, z); this.f.yaw = yaw; this.f.play(clip, { loop: true, root: false }); this.f.update(0); }
  reset() { Object.assign(this, { hp: this.maxHp, dead: false, targetable: false, state: 'watch', poise: 0, phase: 1, cool: 1.5, castCool: 4, fireCool: 1.5, cc: { lava: 4, fireball: 3, tianwei: 7, swordwave: 1.5 }, roared: false, dissolving: false });
    this.f.timeScale = 1; this.f.root.visible = true; this.f.root.scale.setScalar(1); for (const m of this.f.meshes) m.material.emissive?.setRGB(0, 0, 0);
    for (const m of this.f.meshes) { m.material.opacity = 1; m.material.transparent = false; m.material.depthWrite = true; }
    if (this.f.weapon) this.f.weapon.visible = true; }

  takeHit({ dmg, dir, heavy }) {
    if (this.dead || !this.targetable) return null;
    const n = dmg * 1.7; this.lastDmg = n;
    this.hp -= n; this.poise += heavy ? 20 : 6;
    this.f.flash(0xfff0d0, 0.1, 0.4); this.f.frozen = heavy ? 0.12 : 0.06;
    this.events.push({ type: 'dmg', n });
    if (this.hp <= 0) {
      this.hp = 0; this.dead = true; this.targetable = false;
      this.f.timeScale = 1; this.f.yaw = Math.atan2(-dir.x, -dir.z);
      this.f.play('dying', { fade: 0.1, root: false, speed: 0.7 }); this.state = 'dying'; this.dieT = 0;
      this.events.push({ type: 'dying' });
      return { killed: true };
    }
    if (this.phase === 1 && !this.noSummon && this.hp < this.maxHp * 0.65 && this.state !== 'attack') { this.summon(); return { killed: false }; }
    if (this.phase === 2 && this.hp < this.maxHp * 0.5 && this.state !== 'attack') { this.enrage(); return { killed: false }; }
    if (this.poise >= 70 && this.state !== 'enrage') {
      this.poise = 0; this.state = 'stagger'; this.f.play('hit', { fade: 0.06, root: false, speed: 0.9 }); this.events.push({ type: 'stagger' });
    }
    return { killed: false };
  }

  /** 65%: he raises the sword and calls the Ancestral Dragon out of the cloud sea (main.js does the dragon). */
  summon() {
    this.phase = 2; this.state = 'summon'; this.poise = 0; this.enT = 0; this.targetable = false;
    this.f.play('shout', { fade: 0.15, root: false, speed: 0.9 });
    this.events.push({ type: 'summon' });
  }
  /** Leap from where he stands to a point (the terrace down into the yard), slam on landing. */
  leapTo(to, dur = 1.25) {
    this.state = 'leap'; this.leap = { from: this.f.pos.clone(), to: to.clone(), t: 0, dur, landed: false };
    this.f.yaw = Math.atan2(to.x - this.f.pos.x, to.z - this.f.pos.z);
    this.f.play('leapslam', { fade: 0.1, root: false, speed: 1.0 });
  }
  enrage() {
    this.phase = 3; this.state = 'enrage'; this.poise = 0; this.enT = 0;
    this.f.play('shout', { fade: 0.15, root: false, speed: 1.35 });
    this.events.push({ type: 'enrage' });
  }

  /** The intro beat on the terrace: raise the sword and roar. */
  challenge() { this.state = 'challenge'; this.f.play('shout', { fade: 0.25, root: false, speed: 1.1 }); }

  update(dt, player) {
    const f = this.f;
    const toP = _v.set(player.pos.x - f.pos.x, 0, player.pos.z - f.pos.z), d = toP.length(), face = Math.atan2(toP.x, toP.z);
    switch (this.state) {
      case 'watch':                 // above the yard, turning slowly to keep the hero in view
        f.yaw = yawLerp(f.yaw, face, dt * 0.8); break;
      case 'scripted': break;
      case 'summon':
        this.enT += dt;
        if (this.enT > 1.0 && !this.roared) { this.roared = true; this.events.push({ type: 'summonRoar' }); }
        if (this.enT > 3.4) { this.state = 'chase'; this.roared = false; this.cool = 0.6; this.targetable = true; }
        break;
      case 'leap': {
        const L = this.leap; L.t += dt; const k = Math.min(1, L.t / L.dur);
        f.pos.lerpVectors(L.from, L.to, k); f.pos.y = L.from.y + (L.to.y - L.from.y) * k + Math.sin(k * Math.PI) * 5.5;
        if (k >= 1 && !L.landed) { L.landed = true; this.floorY = L.to.y; this.events.push({ type: 'landed', at: L.to.clone() }); }
        if (L.landed && (f.done || L.t > L.dur + 1.0)) { this.state = 'idleWait'; f.play('idle', { loop: true, fade: 0.2, root: false }); }
        f.update(dt); return;
      }
      case 'idleWait': f.yaw = yawLerp(f.yaw, face, dt * 3); break;
      case 'challenge': if (f.done || f.time > 3.6) { this.state = 'chase'; this.targetable = true; this.cool = 0.4; } break;
      case 'enrage':
        this.enT += dt;
        if (this.enT > 1.2 && !this.roared) { this.roared = true; this.events.push({ type: 'wave', at: f.pos.clone(), r: 6, dmg: 18 }); }
        if (f.time > 3.6) { this.state = 'chase'; this.roared = false; this.cool = 0.2; f.timeScale = 1.25; }
        break;
      case 'stagger': if (f.done) { this.state = 'chase'; this.cool = 0.35; } break;
      case 'dying':
        this.dieT += dt;
        if (this.dieT > 1.6 && !this.dissolving) { this.dissolving = true; this.events.push({ type: 'fallen' }); }
        break;
      case 'attack': {
        const mv = this.mv;
        if (f.time < (mv.wins[0]?.[0] ?? 0.4) * 0.85) f.yaw = yawLerp(f.yaw, face, dt * 3.5);
        if (mv.def.cast) {
          if (f.time > (mv.wins[0]?.[0] ?? 0.55) && !mv.cast) { mv.cast = true; this.events.push({ type: 'cast', name: mv.def.cast }); }
          if (f.done) { this.state = 'chase'; this.cool = this.phase >= 3 ? rand(0.3, 0.7) : rand(0.6, 1.2); }
          break;
        }
        mv.wins.forEach((w, i) => {
          if (f.time >= w[0] && !mv.fired.has(i)) {
            mv.fired.add(i); this.audio.play('swing_heavy', { volume: 0.9, pitch: rand(0.8, 0.9), pos: f.pos });
            if (mv.def.wave && i === mv.wins.length - 1) this.events.push({ type: 'wave', at: this.bladeGround(), r: mv.def.wave, dmg: mv.def.dmg });
            if (mv.def.pillars && i === mv.wins.length - 1) this.events.push({ type: 'pillars' });
            mv.hitThis = false;
          }
          if (f.time >= w[0] && f.time <= w[1] && !mv.hitThis && !mv.def.wave) {
            const ang = Math.abs(wrap(face - f.yaw));
            if (d - 0.4 < mv.def.reach && (ang < THREE.MathUtils.degToRad(mv.def.arc) || d < 1.2)) {
              mv.hitThis = true;
              player.takeHit({ dmg: mv.def.dmg * (this.phase === 1 ? 0.75 : this.phase === 2 ? 1.0 : 1.3), dir: toP.clone().normalize(), heavy: !!mv.def.heavy, unblockable: mv.def.unblockable });
            }
          }
        });
        if (f.done) { this.state = 'chase'; this.cool = this.phase === 3 ? rand(0.3, 0.7) : this.phase === 2 ? rand(0.45, 0.95) : rand(1.0, 1.8); }
        break;
      }
      default: {     // chase
        if (this.phase === 1 && !this.noSummon && this.hp < this.maxHp * 0.65) { this.summon(); break; }
        if (this.phase === 2 && this.hp < this.maxHp * 0.5) { this.enrage(); break; }
        this.cool -= dt; this.cc = this.cc || {}; for (const k in CAST_CD) this.cc[k] = (this.cc[k] ?? 2) - dt;
        f.yaw = yawLerp(f.yaw, face, dt * 4);
        const pick = this.cool <= 0 ? this.choose(d) : null;
        if (pick) {
          this.state = 'attack';
          const wins = analyze(f, pick.clip); f.play(pick.clip, { fade: 0.12, speed: pick.speed || 1 });
          this.mv = { def: pick, wins, fired: new Set(), hitThis: false };
          if (pick.cast) this.cc[pick.cast] = CAST_CD[pick.cast][this.phase >= 3 ? 1 : 0];
          this.events.push({ type: 'tell', heavy: pick.heavy, unblockable: pick.unblockable });
          break;
        }
        const want = d > 6 ? 'run' : d > 3 ? 'walk' : 'idle';
        if (want === 'run') f.pos.addScaledVector(toP.normalize(), 4.4 * dt);
        else if (want === 'walk') f.pos.addScaledVector(toP.normalize(), 1.5 * dt);
        if (f.cur !== want) f.play(want, { loop: true, fade: 0.2, root: false });
      }
    }
    f.update(dt);
    if (this.state !== 'watch' && this.state !== 'scripted') { clampToArena(f.pos, this.arena, 0.6); if (this.state !== 'leap' && f.pos._gy !== undefined) this.floorY = f.pos._gy; }
    if (this.state !== 'scripted') f.pos.y = this.floorY;
  }

  choose(d) {
    const opts = QIN_MOVES.filter(m => (!m.phase2 || this.phase >= 2) && (!m.phase3 || this.phase >= 3) && (m.cast ? (this.cc?.[m.cast] ?? 0) <= 0 && !this.noCast && (!m.ranged || d > 4.5) : m.far ? d > 5 : d < m.reach + (m.mid ? 0.4 : 1.0)));
    if (!opts.length) return null;
    let s = Math.random() * opts.reduce((a, m) => a + m.w, 0);
    for (const m of opts) { s -= m.w; if (s <= 0) return m; }
    return opts[0];
  }

  bladeGround() { const b = this.f.blade(); return b ? new THREE.Vector3(b[1].x, this.floorY, b[1].z) : this.f.pos.clone(); }
}
