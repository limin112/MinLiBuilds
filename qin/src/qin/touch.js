// Phone controls: a floating stick on the left half (push to the rim to sprint), drag the right half to turn the
// camera, and a fan of buttons bottom-right: 斩 light · 重 heavy · 闪 roll · 寒 / 匕 skills · 风 ultimate.
// Buttons show their cooldowns (setCooldown). Turned on by a coarse pointer, or ?touch.
export function isTouchDevice() {
  return new URLSearchParams(location.search).has('touch') || matchMedia('(pointer: coarse)').matches;
}

const CSS = `
#touch { position: fixed; inset: 0; z-index: 4; pointer-events: none; display: none; user-select: none; -webkit-user-select: none; touch-action: none; }
#touch.on { display: block; }
#touch .zone { position: absolute; top: 0; bottom: 0; pointer-events: auto; touch-action: none; }
#touch .zl { left: 0; width: 45%; } #touch .zr { right: 0; width: 55%; }
#touch .stick { position: absolute; width: 128px; height: 128px; margin: -64px 0 0 -64px; border-radius: 50%; border: 2px solid rgba(243,220,160,.35);
  background: radial-gradient(rgba(0,0,0,.05), rgba(0,0,0,.28)); opacity: 0; transition: opacity .15s; pointer-events: none; }
#touch .stick.on { opacity: 1; }
#touch .knob { position: absolute; left: 39px; top: 39px; width: 50px; height: 50px; border-radius: 50%; background: radial-gradient(#fff3d6, #d8b56a 60%, #8a6a2a);
  box-shadow: 0 0 14px rgba(255,210,140,.6); }
#touch .btn { position: absolute; border-radius: 50%; pointer-events: auto; touch-action: none; display: flex; align-items: center; justify-content: center;
  font: 600 22px/1 "Noto Serif SC", "Songti SC", serif; color: #f6e8c6; text-shadow: 0 1px 3px #000;
  background: radial-gradient(circle at 50% 35%, rgba(60,40,24,.72), rgba(14,10,8,.72)); border: 2px solid rgba(216,181,106,.55); box-shadow: 0 0 16px rgba(0,0,0,.5); }
#touch .btn.down { transform: scale(.92); border-color: #ffe2a0; box-shadow: 0 0 22px rgba(255,200,120,.7); }
#touch .btn .cd { position: absolute; inset: -2px; border-radius: 50%; background: conic-gradient(rgba(0,0,0,.66) var(--p, 0%), transparent 0); pointer-events: none; }
#touch .btn.ready { border-color: #ffd27a; box-shadow: 0 0 18px rgba(255,190,90,.65); }
#touch .btn.hint { border-color: #fff; box-shadow: 0 0 26px rgba(255,230,160,.95); animation: thint .8s infinite; }
@keyframes thint { 50% { transform: scale(1.12); } }
#touch .b-light { width: 92px; height: 92px; right: 38px; bottom: 44px; font-size: 30px; }
#touch .b-heavy { width: 66px; height: 66px; right: 146px; bottom: 30px; }
#touch .b-roll  { width: 66px; height: 66px; right: 40px; bottom: 152px; }
#touch .b-s1    { width: 58px; height: 58px; right: 132px; bottom: 116px; font-size: 19px; }
#touch .b-s2    { width: 58px; height: 58px; right: 214px; bottom: 74px; font-size: 19px; }
#touch .b-s3    { width: 54px; height: 54px; right: 200px; bottom: 156px; font-size: 18px; }
#touch .b-ult   { width: 64px; height: 64px; right: 112px; bottom: 196px; font-size: 21px; }
#touch .b-s1, #touch .b-s2, #touch .b-s3, #touch .b-ult { background-size: cover !important; background-position: center !important; color: transparent !important; }
#touch .b-s1 { background-image: url(assets/ui/skill_ice.jpg) !important; } #touch .b-s2 { background-image: url(assets/ui/skill_dash.jpg) !important; }
#touch .b-s3 { background-image: url(assets/ui/skill_shadow.jpg) !important; } #touch .b-ult { background-image: url(assets/ui/skill_wind.jpg) !important; }
#touch .b-pause { width: 40px; height: 40px; right: 18px; top: 18px; font-size: 15px; }
/* held upright: a tighter fan in the bottom-right corner, the stick gets the left 40% */
@media (orientation: portrait) {
  #touch .zl { width: 40%; } #touch .zr { width: 60%; }
  #touch .b-light { width: 84px; height: 84px; right: 22px; bottom: 40px; font-size: 28px; }
  #touch .b-heavy { width: 62px; height: 62px; right: 116px; bottom: 26px; }
  #touch .b-roll  { width: 62px; height: 62px; right: 26px; bottom: 138px; }
  #touch .b-s1    { width: 52px; height: 52px; right: 108px; bottom: 106px; }
  #touch .b-s2    { width: 52px; height: 52px; right: 188px; bottom: 50px; }
  #touch .b-s3    { width: 50px; height: 50px; right: 178px; bottom: 124px; }
  #touch .b-ult   { width: 58px; height: 58px; right: 100px; bottom: 176px; }
  #touch .b-pause { width: 36px; height: 36px; right: 14px; top: 14px; }
}
@media (max-height: 520px) {
  #subtitle { font-size: 14px !important; bottom: 40% !important; letter-spacing: .1em !important; }
  #kills { right: 74px !important; top: 8px !important; } #kills .n { font-size: 34px !important; } #kills .l { font-size: 11px !important; } #kills .c { font-size: 16px !important; }
  #hp { left: 18px !important; top: 14px !important; width: 210px !important; } #st { left: 18px !important; top: 28px !important; width: 150px !important; }
  #obj { left: 18px !important; top: 42px !important; font-size: 12px !important; }
  #boss { bottom: 10px !important; width: 46vw !important; left: 36% !important; } #boss .name { font-size: 13px !important; margin-bottom: 4px !important; }
  .card .t { font-size: 38px !important; } .card.name .t { font-size: 28px !important; } .card .s { font-size: 12px !important; }
  #toast { font-size: 16px !important; top: 14% !important; }
}
`;

export class TouchControls {
  constructor(input) {
    this.input = input;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const el = this.el = document.createElement('div'); el.id = 'touch';
    el.innerHTML = `<div class="zone zl"></div><div class="zone zr"></div><div class="stick"><div class="knob"></div></div>
      <div class="btn b-light" data-a="light">斩</div><div class="btn b-heavy" data-a="heavy">重</div><div class="btn b-roll" data-a="roll">闪</div>
      <div class="btn b-s1" data-a="skill1">寒<div class="cd"></div></div><div class="btn b-s2" data-a="skill2">匕<div class="cd"></div></div><div class="btn b-s3" data-a="skill3">影<div class="cd"></div></div>
      <div class="btn b-ult" data-a="ult">风<div class="cd"></div></div><div class="btn b-pause" data-a="skip">⏭</div>`;
    document.body.appendChild(el);
    this.stick = el.querySelector('.stick'); this.knob = el.querySelector('.knob');
    this.stickId = null; this.lookId = null; this.lookLast = null;
    const zl = el.querySelector('.zl'), zr = el.querySelector('.zr');
    zl.addEventListener('pointerdown', e => {
      if (this.stickId !== null) return;
      this.stickId = e.pointerId; this.c0 = { x: e.clientX, y: e.clientY };
      Object.assign(this.stick.style, { left: e.clientX + 'px', top: e.clientY + 'px' }); this.stick.classList.add('on');
      zl.setPointerCapture(e.pointerId); this.moveStick(e); e.preventDefault();
    });
    zl.addEventListener('pointermove', e => { if (e.pointerId === this.stickId) this.moveStick(e); });
    const endStick = e => { if (e.pointerId !== this.stickId) return; this.stickId = null; this.stick.classList.remove('on'); input.touchMove = null; input.touchSprint = false; };
    zl.addEventListener('pointerup', endStick); zl.addEventListener('pointercancel', endStick);
    zr.addEventListener('pointerdown', e => { if (this.lookId !== null) return; this.lookId = e.pointerId; this.lookLast = { x: e.clientX, y: e.clientY }; zr.setPointerCapture(e.pointerId); e.preventDefault(); });
    zr.addEventListener('pointermove', e => {
      if (e.pointerId !== this.lookId) return;
      input.mouse.dx += (e.clientX - this.lookLast.x) * 1.6; input.mouse.dy += (e.clientY - this.lookLast.y) * 1.2;
      this.lookLast = { x: e.clientX, y: e.clientY };
    });
    const endLook = e => { if (e.pointerId === this.lookId) this.lookId = null; };
    zr.addEventListener('pointerup', endLook); zr.addEventListener('pointercancel', endLook);
    for (const b of el.querySelectorAll('.btn')) {
      const a = b.dataset.a;
      b.addEventListener('pointerdown', e => { b.classList.add('down'); input.press(a); if (a === 'skip') input.press('pause'); navigator.vibrate?.(12); e.preventDefault(); e.stopPropagation(); });
      const up = () => { b.classList.remove('down'); input.release(a); };
      b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
    }
    this.cds = { skill1: el.querySelector('.b-s1'), skill2: el.querySelector('.b-s2'), skill3: el.querySelector('.b-s3'), ult: el.querySelector('.b-ult') };
  }
  moveStick(e) {
    let dx = e.clientX - this.c0.x, dy = e.clientY - this.c0.y;
    const R = 52, l = Math.hypot(dx, dy);
    if (l > R) { dx *= R / l; dy *= R / l; }
    this.knob.style.transform = `translate(${dx}px, ${dy}px)`;
    const k = Math.min(1, l / R);
    this.input.touchMove = l > 6 ? { x: dx / R, y: -dy / R } : null;
    this.input.touchSprint = k > 0.97 && l > R * 1.25;
  }
  show(v) { this.el.classList.toggle('on', v); }
  /** frac: 0 = ready .. 1 = just used */
  setCooldown(key, frac) {
    const b = this.cds[key]; if (!b) return;
    b.style.setProperty('--p', `${Math.round(frac * 100)}%`); b.classList.toggle('ready', frac <= 0);
  }
}
