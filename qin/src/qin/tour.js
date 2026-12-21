// 刺秦 · 祖龙 — 巡游: a camera tour of the Hall of Prayer, no fight. A list of shots (each a slow move between two
// framings, or a path), played one after another with a dip to black between them; ‹ › (or ← →) switch shots, ❚❚ / ▶
// (or Space) pause and play. Drag, the wheel or a pinch, WASD and Q/E leave the shot for a free orbit round what the
// lens is looking at; ▶ picks the tour up again. The hall centre is (0, -60); its front (the plaque, the main stair)
// faces +Z.
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const HALL = V(0, 0, -60);
const orbitPath = (r, y, ly, a0, a1, fov) => (k, cam) => {
  const a = THREE.MathUtils.degToRad(a0 + (a1 - a0) * k);
  cam.position.set(HALL.x + Math.sin(a) * r, y, HALL.z + Math.cos(a) * r);
  return { look: V(HALL.x, ly, HALL.z), fov };
};
export const SHOTS = [
  { t: '祈 年 殿', s: '正 面 仰 望', dur: 10, from: { p: V(0, 7.0, -33), l: V(0, 22.5, -60), fov: 58 }, to: { p: V(0, 7.4, -38.5), l: V(0, 24, -60), fov: 55 } },
  { t: '匾 额', s: '祈 年 殿 · 上 檐 之 下', dur: 9, from: { p: V(0, 17, -35), l: V(0, 24.8, -52.4), fov: 30 }, to: { p: V(1.5, 18, -37), l: V(0, 24.8, -52.4), fov: 22 } },
  { t: '斗 拱', s: '檐 下 · 金 龙 和 玺', dur: 9, from: { p: V(10, 9.5, -41), l: V(5, 15.5, -50), fov: 52 }, to: { p: V(5, 9.0, -42), l: V(2, 16, -50), fov: 50 } },
  { t: '环 殿', s: '三 重 檐 · 仰 视', dur: 14, path: orbitPath(25, 7.6, 21, 25, -45, 56) },
  { t: '丹 陛', s: '三 层 台 基 · 中 轴', dur: 11, from: { p: V(0, 2.4, 8), l: V(0, 14, -60), fov: 44 }, to: { p: V(0, 6.5, -14), l: V(0, 19, -60), fov: 52 } },
  { t: '雪 顶', s: '初 雪 · 环 绕', dur: 16, path: orbitPath(44, 27, 17, -60, 30, 45) },
  { t: '天 坛', s: '俯 瞰', dur: 12, from: { p: V(-10, 85, 10), l: V(0, 8, -55), fov: 42 }, to: { p: V(12, 62, -6), l: V(0, 10, -58), fov: 44 } },
];
const LOOKS = [['dawn', '晨'], ['dusk', '暮'], ['night', '夜']];
const ease = k => k * k * (3 - 2 * k);

const CSS = `
#tour { position: fixed; inset: 0; z-index: 6; pointer-events: none; display: none; font-family: var(--serif, serif); color: #f3e6c4; }
#tour.on { display: block; }
#tour .cap { position: absolute; left: 0; right: 0; top: 8vh; text-align: center; opacity: 0; transition: opacity .8s; text-shadow: 0 2px 14px rgba(0,0,0,.85); }
#tour .cap.on { opacity: 1; }
#tour .cap b { display: block; font-size: clamp(26px, 4vw, 46px); font-weight: 600; letter-spacing: .4em; text-indent: .4em; color: #f6e2a8; }
#tour .cap i { display: block; margin-top: 6px; font-style: normal; font-size: 14px; letter-spacing: .45em; text-indent: .45em; opacity: .85; }
#tour .bar { position: absolute; left: 50%; bottom: max(22px, env(safe-area-inset-bottom)); transform: translateX(-50%); display: flex; align-items: center; gap: 6px;
  padding: 6px 8px; border-radius: 28px; background: rgba(14,10,8,.5); border: 1px solid rgba(243,220,160,.28); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); pointer-events: auto; }
#tour button { all: unset; cursor: pointer; min-width: 38px; height: 38px; padding: 0 10px; box-sizing: border-box; border-radius: 19px; display: flex; align-items: center; justify-content: center;
  font: 600 15px -apple-system, "PingFang SC", sans-serif; color: #f3e6c4; letter-spacing: .1em; -webkit-tap-highlight-color: transparent; }
#tour button:hover { background: rgba(243,220,160,.14); }
#tour button.act { background: rgba(243,220,160,.22); color: #fff3d0; }
#tour .dots { display: flex; gap: 2px; }
#tour .dots button { min-width: 0; width: 34px; padding: 0; font-size: 13px; color: rgba(243,230,196,.6); }
#tour .dots button.act { color: #fff3d0; }
#tour .sep { width: 1px; height: 20px; background: rgba(243,220,160,.25); margin: 0 2px; }
#tour .x { position: absolute; top: max(16px, env(safe-area-inset-top)); left: 16px; pointer-events: auto; background: rgba(14,10,8,.5); border: 1px solid rgba(243,220,160,.28); }
#tour .help { position: absolute; right: 18px; bottom: max(24px, env(safe-area-inset-bottom)); font: 12px/1.9 -apple-system, "PingFang SC", sans-serif; letter-spacing: .08em; color: rgba(243,230,196,.75);
  text-align: right; text-shadow: 0 1px 6px #000; transition: opacity .6s; }
#tour .help kbd { display: inline-block; min-width: 14px; padding: 0 5px; margin-left: 3px; border: 1px solid rgba(243,220,160,.5); border-radius: 3px; font: 700 11px -apple-system, sans-serif; text-align: center; }
#tour .fade { position: absolute; inset: 0; background: #000; opacity: 0; transition: opacity .45s; }
#tour .fade.on { opacity: 1; }
#tour.free .cap { opacity: 0 !important; }
html.touch #tour .help .kd { display: none; } #tour .help .kt { display: none; } html.touch #tour .help .kt { display: inline; }
@media (max-width: 640px) { #tour .dots button { width: 28px; } #tour .help { display: none; } #tour .bar { gap: 2px; } }
`;

export function createTour({ camera, canvas, atmos, onEnter, onExit }) {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const root = document.createElement('div'); root.id = 'tour';
  root.innerHTML = `<div class="fade"></div><div class="cap"><b></b><i></i></div>
    <button class="x" title="退出巡游 (Esc)">✕ 退出</button>
    <div class="help"><span class="kd">拖动 转向　滚轮 推拉　<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> 移动　<kbd>Q</kbd><kbd>E</kbd> 升降<br><kbd>←</kbd><kbd>→</kbd> 切换镜头　<kbd>空格</kbd> 播放 / 暂停</span><span class="kt">单指拖动 转向 · 双指 推拉</span></div>
    <div class="bar"><button class="prev" title="上一镜 (←)">‹</button><div class="dots"></div><button class="next" title="下一镜 (→)">›</button>
      <span class="sep"></span><button class="play" title="播放 / 暂停 (空格)">❚❚</button><button class="look" title="光影">晨</button></div>`;
  document.body.appendChild(root);
  const $ = s => root.querySelector(s);
  const NUM = ['壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌'];
  SHOTS.forEach((s, i) => { const b = document.createElement('button'); b.textContent = NUM[i]; b.title = s.t.replace(/ /g, '') + ' · ' + s.s.replace(/ /g, ''); b.onclick = () => go(i); $('.dots').appendChild(b); });

  let active = false, idx = 0, t = 0, playing = true, free = false, fadeT = -1, pending = -1, look = 0, prevLook = null;
  const cur = { p: V(0, 0, 0), l: V(0, 0, 0), fov: 50 };
  const orb = { target: V(0, 20, -60), yaw: 0, pitch: 0, dist: 30 };
  const keys = new Set();

  function frame(i, k, cam) {
    const s = SHOTS[i], e = ease(Math.min(1, Math.max(0, k)));
    if (s.path) { const r = s.path(e, cam); cur.p.copy(cam.position); cur.l.copy(r.look); cur.fov = r.fov; return; }
    cur.p.lerpVectors(s.from.p, s.to.p, e); cur.l.lerpVectors(s.from.l, s.to.l, e); cur.fov = s.from.fov + (s.to.fov - s.from.fov) * e;
  }
  function caption(i) {
    const c = $('.cap'); c.classList.remove('on');
    $('.cap b').textContent = SHOTS[i].t; $('.cap i').textContent = SHOTS[i].s;
    setTimeout(() => { if (active && idx === i && !free) c.classList.add('on'); }, 250);
    setTimeout(() => { if (idx === i) c.classList.remove('on'); }, 4200);
    root.querySelectorAll('.dots button').forEach((b, j) => b.classList.toggle('act', j === i));
  }
  // switch shots through black: fade out, cut, fade in
  function go(i, instant = false) {
    i = (i + SHOTS.length) % SHOTS.length;
    if (free) setFree(false);
    if (instant) { idx = i; t = 0; caption(i); return; }
    pending = i; fadeT = 0; $('.fade').classList.add('on');
  }
  function setPlay(on) { playing = on; $('.play').textContent = on ? '❚❚' : '▶'; $('.play').classList.toggle('act', !on); }
  function setFree(on) {
    if (on === free) return;
    free = on; root.classList.toggle('free', on);
    if (on) {
      // orbit round the point the shot was looking at, from where the lens is now
      orb.target.copy(cur.l); const d = camera.position.clone().sub(orb.target);
      orb.dist = d.length(); orb.yaw = Math.atan2(d.x, d.z); orb.pitch = Math.asin(THREE.MathUtils.clamp(d.y / orb.dist, -1, 1));
      setPlay(false);
    }
  }
  function cycleLook() { look = (look + 1) % LOOKS.length; atmos.setLook(LOOKS[look][0]); $('.look').textContent = LOOKS[look][1]; }

  $('.prev').onclick = () => go(idx - 1);
  $('.next').onclick = () => go(idx + 1);
  $('.play').onclick = () => { if (free) { setFree(false); go(idx); setPlay(true); } else setPlay(!playing); };
  $('.look').onclick = cycleLook;
  $('.x').onclick = () => stop();

  // ---- free look: drag, wheel, pinch, keys
  const ptrs = new Map(); let pinch0 = 0, dist0 = 0;
  canvas.addEventListener('pointerdown', e => { if (!active) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); dist0 = orb.dist; } });
  addEventListener('pointerup', e => { ptrs.delete(e.pointerId); });
  addEventListener('pointercancel', e => { ptrs.delete(e.pointerId); });
  addEventListener('pointermove', e => {
    if (!active || !ptrs.has(e.pointerId)) return;
    const p = ptrs.get(e.pointerId), dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (Math.abs(dx) + Math.abs(dy) < 0.5) return;
    setFree(true);
    if (ptrs.size === 1) { orb.yaw -= dx * 0.005; orb.pitch = THREE.MathUtils.clamp(orb.pitch + dy * 0.004, -0.5, 1.45); }
    else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0 > 0) orb.dist = THREE.MathUtils.clamp(dist0 * pinch0 / d, 3, 140); }
  });
  canvas.addEventListener('wheel', e => { if (!active) return; e.preventDefault(); setFree(true); orb.dist = THREE.MathUtils.clamp(orb.dist * Math.exp(e.deltaY * 0.0012), 3, 140); }, { passive: false });
  addEventListener('keydown', e => {
    if (!active) return;
    if (e.code === 'Escape') { stop(); return; }
    if (e.code === 'ArrowLeft') go(idx - 1);
    else if (e.code === 'ArrowRight') go(idx + 1);
    else if (e.code === 'Space') { e.preventDefault(); $('.play').onclick(); }
    else if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE', 'ArrowUp', 'ArrowDown'].includes(e.code)) { keys.add(e.code); setFree(true); }
    else if (e.code === 'KeyL') cycleLook();
  });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());

  const _f = V(0, 0, 0), _r = V(0, 0, 0);
  function update(dt) {
    if (!active) return;
    if (fadeT >= 0) {
      fadeT += dt;
      if (pending >= 0 && fadeT > 0.45) { idx = pending; pending = -1; t = 0; caption(idx); $('.fade').classList.remove('on'); }
      if (fadeT > 0.95) fadeT = -1;
    }
    if (free) {
      // WASD on the ground plane of the view, Q/E (and ↑ ↓) up and down; faster the further out the lens is
      const sp = (6 + orb.dist * 0.4) * dt;
      _f.set(-Math.sin(orb.yaw), 0, -Math.cos(orb.yaw)); _r.set(-_f.z, 0, _f.x);
      if (keys.has('KeyW')) orb.target.addScaledVector(_f, sp);
      if (keys.has('KeyS')) orb.target.addScaledVector(_f, -sp);
      if (keys.has('KeyD')) orb.target.addScaledVector(_r, sp);
      if (keys.has('KeyA')) orb.target.addScaledVector(_r, -sp);
      if (keys.has('KeyQ') || keys.has('ArrowUp')) orb.target.y += sp;
      if (keys.has('KeyE') || keys.has('ArrowDown')) orb.target.y -= sp;
      orb.target.y = THREE.MathUtils.clamp(orb.target.y, 0.5, 80);
      const cp = Math.cos(orb.pitch);
      camera.position.set(orb.target.x + Math.sin(orb.yaw) * cp * orb.dist, orb.target.y + Math.sin(orb.pitch) * orb.dist, orb.target.z + Math.cos(orb.yaw) * cp * orb.dist);
      camera.position.y = Math.max(0.6, camera.position.y);
      camera.lookAt(orb.target);
      return;
    }
    const s = SHOTS[idx];
    if (playing) t += dt;
    if (playing && t > s.dur && pending < 0) go(idx + 1);
    frame(idx, t / s.dur, camera);
    camera.position.copy(cur.p); camera.lookAt(cur.l);
    if (Math.abs(camera.fov - cur.fov) > 0.01) { camera.fov = cur.fov; camera.updateProjectionMatrix(); }
  }
  function start(i = 0) {
    active = true; root.classList.add('on'); prevLook = atmos.look;
    look = 0; atmos.setLook(LOOKS[0][0]); $('.look').textContent = LOOKS[0][1];
    setFree(false); setPlay(true); go(i, true);
    setTimeout(() => { $('.help').style.opacity = '0'; }, 9000);
    onEnter?.();
  }
  function stop() {
    if (!active) return;
    active = false; root.classList.remove('on', 'free'); free = false; keys.clear(); ptrs.clear();
    $('.help').style.opacity = '';
    onExit?.(prevLook);
  }
  return { start, stop, update, get active() { return active; }, get free() { return free; }, go, shots: SHOTS };
}
