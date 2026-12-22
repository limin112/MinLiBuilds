// Sampled sound for 刺秦 · 祖龙 (all generated for this game, assets/qin_audio/): SFX as decoded buffers, voice lines
// that duck the music, and streamed music beds that crossfade. Names the older synth engine used are mapped here, so
// the existing audio.play('…') calls in the game pick up the new samples.
const BASE = 'assets/qin_audio/';
const SFX = ['dragon_roar', 'dragon_flyby', 'thunder', 'meteor_impact', 'swing_light', 'swing_heavy', 'hit_clay', 'shatter_clay', 'hit_armor',
  'ice_erupt', 'gold_dash', 'wind_storm', 'lava_burst', 'boss_land', 'fire_breath', 'keeper_scream', 'title_slam', 'colossus_wake', 'roll', 'player_hurt'];
const VOICE = ['vo_qin_1', 'vo_qin_2', 'vo_qin_3', 'vo_qin_yeba', 'vo_qin_fen', 'vo_qin_zulong', 'vo_qin_tianming', 'vo_jk_1', 'vo_jk_tuqiong', 'vo_jk_yishui'];
// old synth names -> [sample, volume, pitch]
const ALIAS = {
  sword_impact: ['hit_clay', 0.9, 1], hit_heavy: ['hit_armor', 1, 0.85], bull_roar: ['dragon_roar', 1, 1], bull_slam: ['boss_land', 1, 1],
  boss_slam: ['lava_burst', 0.8, 1], wax_crack: ['shatter_clay', 0.9, 1], rock_crack: ['shatter_clay', 0.6, 0.8], stagger: ['hit_armor', 1, 0.6],
  boss_death: ['dragon_roar', 1, 0.75], player_death: ['player_hurt', 1, 0.8], block: ['hit_armor', 0.8, 1.2],
};
const MUSIC = { niumo_phase1: 'music_battle', niumo_ambient: 'music_battle', niumo_phase2: 'music_boss', victory: 'music_ending', defeat: null, off: null };

export class QinSound {
  constructor() { this.buf = {}; this.ctx = null; this.music = null; this.musicName = null; this.listener = null; this.duckT = 0; }

  async unlock() {
    if (this.ctx) return;
    const ctx = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(ctx.destination);
    this.master = ctx.createGain(); this.master.connect(comp);
    this.sfxBus = ctx.createGain(); this.sfxBus.gain.value = 0.9; this.sfxBus.connect(this.master);
    this.voiceBus = ctx.createGain(); this.voiceBus.gain.value = 1.25; this.voiceBus.connect(this.master);
    this.musicBus = ctx.createGain(); this.musicBus.gain.value = 0.42; this.musicBus.connect(this.master);
    if (ctx.state === 'suspended') await ctx.resume().catch(() => {});
    // decode everything short (in the background; play() skips what is not ready yet)
    for (const n of [...SFX, ...VOICE]) this.load(n);
  }
  async load(n) {
    try { const r = await fetch(BASE + n + '.mp3'); if (!r.ok) return; this.buf[n] = await this.ctx.decodeAudioData(await r.arrayBuffer()); } catch { /* missing: silent */ }
  }

  /** Returns true if a sample handled the name. */
  play(name, { volume = 1, pitch = 1, delay = 0, pos = null } = {}) {
    if (!this.ctx) return false;
    let n = name, v = volume, p = pitch;
    if (name === 'bull_roar' && pitch > 1.3) { n = 'keeper_scream'; p = 1; }
    else if (ALIAS[name]) { const a = ALIAS[name]; n = a[0]; v *= a[1]; p *= a[2]; }
    if (pos && this.listener) { const L = this.listener, d = Math.hypot(pos.x - L.x, pos.z - L.z); v *= Math.min(1, 9 / Math.max(9, d)); }
    const rate = p * (0.97 + Math.random() * 0.06);
    // the offline recorder (test/qin_rec.mjs) rebuilds the soundtrack from this log, in game time
    if (window.__audioLog && SFX.includes(n)) window.__audioLog.push({ t: performance.now() / 1000 + delay, f: n, v: v * 0.9, r: rate });
    const b = this.buf[n]; if (!b) return SFX.includes(n) || !!ALIAS[name];
    const s = this.ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = rate;
    const g = this.ctx.createGain(); g.gain.value = v; s.connect(g); g.connect(this.sfxBus);
    s.start(this.ctx.currentTime + delay);
    return true;
  }

  /** A spoken line: ducks the music while it plays. */
  voice(name, { delay = 0 } = {}) {
    if (window.__audioLog) window.__audioLog.push({ t: performance.now() / 1000 + delay, f: name, v: 1.25, r: 1, voice: true });
    const b = this.buf[name]; if (!this.ctx || !b) return 0;
    const s = this.ctx.createBufferSource(); s.buffer = b; s.connect(this.voiceBus); s.start(this.ctx.currentTime + delay);
    const t = this.ctx.currentTime + delay, mg = this.musicBus.gain;
    mg.cancelScheduledValues(t); mg.setTargetAtTime(0.18, t, 0.08); mg.setTargetAtTime(0.42, t + b.duration, 0.5);
    return b.duration;
  }

  /** Music state (old names accepted). Streams the file, crossfades over `fade` seconds. */
  setMusic(state, { fade = 1.5 } = {}) {
    if (!this.ctx) return;
    const name = state in MUSIC ? MUSIC[state] : state;
    if (name === this.musicName) return;
    if (window.__audioLog) window.__audioLog.push({ t: performance.now() / 1000, music: name, fade });
    const now = this.ctx.currentTime;
    if (this.music) { const old = this.music; old.g.gain.cancelScheduledValues(now); old.g.gain.setValueAtTime(old.g.gain.value, now); old.g.gain.linearRampToValueAtTime(0, now + fade); setTimeout(() => old.el.pause(), fade * 1000 + 100); }
    this.musicName = name; this.music = null;
    if (!name) return;
    const el = new Audio(BASE + name + '.mp3'); el.loop = name !== 'music_ending'; el.crossOrigin = 'anonymous';
    const src = this.ctx.createMediaElementSource(el), g = this.ctx.createGain();
    g.gain.value = 0; g.gain.linearRampToValueAtTime(1, now + fade); src.connect(g); g.connect(this.musicBus);
    el.play().catch(() => {});
    this.music = { el, g };
  }

  setListener(p) { this.listener = p; }
}
