// The cold open — three seconds, then you play. (Also the first three seconds of the trailer.)
//   0.0  high over the cloud sea at sunset, the Temple of Heaven island ahead; the Ancestral Dragon tears past the lens
//   1.2  the camera dives at the yard; Jing Ke falls out of the sky like a golden meteor
//   2.3  impact: shockwave, snow and gold, the kneeling army jolts awake, 刺 秦 slams in
//   2.6  control: the camera swings in behind him and blends into the game camera
import * as THREE from 'three';

const ease = k => k * k * (3 - 2 * k);
const easeIn = k => k * k * k;
const rand = (a, b) => a + Math.random() * (b - a);

export class ColdOpen {
  constructor(o) { Object.assign(this, o); this.t = 0; this.done = false; this.handoff = false; }

  start() {
    const { player, dragon, camera } = this;
    this.t = 0; this.done = false; this.handoff = false; this.landed = false;
    this.land = new THREE.Vector3(0, 0, 3.2);
    player.f.root.visible = true; player.f.pos.set(0, 26, 1.5); player.f.yaw = Math.PI;
    player.f.play('spin', { root: false, loop: true, speed: 1.4 });
    // the dragon's pass: from the right, close past the lens, away left and up into its orbit round the hall
    dragon.show(true);
    dragon.resetTrail(new THREE.Vector3(52, 29, 42), new THREE.Vector3(-1, 0.05, -0.2));
    dragon.fly([new THREE.Vector3(34, 31, 37), new THREE.Vector3(16, 32, 31), new THREE.Vector3(-10, 36, 16), new THREE.Vector3(-48, 42, -14), new THREE.Vector3(-58, 36, -70)], 44,
      { onEnd: () => dragon.orbit({ c: new THREE.Vector3(0, 36, -58), r: 64, y: 38, speed: 16, dir: -1 }) });
    camera.fov = 50; camera.updateProjectionMatrix();
    this.audio.play('bull_roar', { volume: 1, pitch: 0.55, delay: 0.25 });
    this.onShake(0.5);
  }

  update(dt) {
    const t = (this.t += dt), { camera, player } = this;
    const C0 = _a.set(26, 33, 47), L0 = _b.set(0, 14, -50);
    const C1 = _c.set(3.2, 3.6, 12.5), L1 = _d.set(0, 1.0, 2.6);
    if (t < 1.2) {
      camera.position.copy(C0).add(_e.set(Math.sin(t * 2) * 0.3, 0, 0));
      camera.lookAt(L0);
    } else if (!this.handoff) {
      const k = Math.min(1, (t - 1.2) / 1.1);
      camera.position.lerpVectors(C0, C1, ease(k) * 0.35 + easeIn(k) * 0.65);
      _e.lerpVectors(L0, L1, ease(Math.min(1, k * 1.6)));
      camera.lookAt(_e);
      const fov = 50 + 14 * Math.sin(k * Math.PI * 0.5);
      if (Math.abs(camera.fov - fov) > 0.05) { camera.fov = fov; camera.updateProjectionMatrix(); }
    }
    // the fall: accelerating, a trail of gold behind him
    if (!this.landed) {
      const k = Math.min(1, Math.max(0, (t - 0.9) / 1.4));
      player.f.pos.set(0, 26 * (1 - easeIn(k)), 1.5 + 1.7 * k);
      if (k > 0) for (let i = 0; i < 6; i++) this.fx.add.emit(player.f.pos.clone().add(_e.set(rand(-0.3, 0.3), rand(0.3, 1.6), rand(-0.3, 0.3))),
        _e.set(rand(-0.5, 0.5), rand(3, 7), rand(-0.5, 0.5)).clone(), new THREE.Color(2.4, 1.6, 0.5), { size: rand(0.04, 0.12), life: rand(0.3, 0.7), drag: 1, grav: 0 });
      if (k >= 1) { this.landed = true; player.f.pos.copy(this.land); this.onLand(this.land); player.f.play('slam', { root: false, speed: 1.0, fade: 0.02 }); }
    }
    if (t > 2.6 && !this.handoff) { this.handoff = true; this.onHandoff(); }
    if (t > 3.4) this.done = true;
  }

  skip() { if (!this.landed) this.t = Math.max(this.t, 2.25); }
}
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _d = new THREE.Vector3(), _e = new THREE.Vector3();
