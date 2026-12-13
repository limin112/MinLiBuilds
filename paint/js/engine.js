/* 画笔引擎：每一笔先画在一张临时画布上，松开鼠标后再合到画里 */
(function () {
  'use strict';

  const WHITE = { r: 255, g: 255, b: 255 };
  const BLACK = { r: 0, g: 0, b: 0 };

  function hexToRgb(hex) {
    let h = String(hex).replace('#', '');
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    const n = parseInt(h, 16) || 0;
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  function mix(c, t, k) {
    return { r: c.r + (t.r - c.r) * k, g: c.g + (t.g - c.g) * k, b: c.b + (t.b - c.b) * k };
  }
  function shade(c, k) {
    return k >= 0 ? mix(c, WHITE, k) : mix(c, BLACK, -k);
  }
  function css(c) {
    return 'rgb(' + Math.round(c.r) + ',' + Math.round(c.g) + ',' + Math.round(c.b) + ')';
  }
  function noise1(rand) {
    const v = new Float32Array(256);
    for (let i = 0; i < 256; i++) v[i] = rand();
    return function (t) {
      const i = Math.floor(t), f = t - i, s = f * f * (3 - 2 * f);
      return v[i & 255] * (1 - s) + v[(i + 1) & 255] * s;
    };
  }

  function create(opt) {
    const W = opt.W, H = opt.H;
    const artC = opt.art, liveC = opt.live;
    const art = artC.getContext('2d');
    const live = liveC.getContext('2d');
    const mk = () => {
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      return c;
    };
    const maskC = mk(), tmpC = mk(), backC = mk();
    const mask = maskC.getContext('2d');
    const tmp = tmpC.getContext('2d');
    const back = backC.getContext('2d');
    const hasFilter = typeof live.filter === 'string';
    // 不支持 ctx.filter 的浏览器（老一些的 Safari）：缩小 4 倍再放大，当作模糊
    const SOFT = 4;
    const softC = document.createElement('canvas');
    softC.width = Math.ceil(W / SOFT);
    softC.height = Math.ceil(H / SOFT);
    const soft = softC.getContext('2d');
    soft.imageSmoothingQuality = 'high';
    function blurBlit(ctx, src, q, px) {
      if (hasFilter) {
        ctx.filter = 'blur(' + px + 'px)';
        blit(ctx, src, q);
        ctx.filter = 'none';
        return;
      }
      const x0 = Math.floor(q.x / SOFT), y0 = Math.floor(q.y / SOFT);
      const w = Math.ceil((q.x + q.w) / SOFT) - x0, h = Math.ceil((q.y + q.h) / SOFT) - y0;
      soft.clearRect(x0, y0, w, h);
      soft.drawImage(src, x0 * SOFT, y0 * SOFT, w * SOFT, h * SOFT, x0, y0, w, h);
      ctx.drawImage(softC, x0, y0, w, h, x0 * SOFT, y0 * SOFT, w * SOFT, h * SOFT);
    }

    const grains = Tex.grains();
    const pats = {
      crayon: live.createPattern(grains.crayon, 'repeat'),
      chalk: live.createPattern(grains.chalk, 'repeat'),
      gran: live.createPattern(grains.gran, 'repeat'),
    };
    function patAt(p, ox, oy) {
      if (p.setTransform && typeof DOMMatrix === 'function') p.setTransform(new DOMMatrix([1, 0, 0, 1, ox, oy]));
      return p;
    }

    /* ---------- 矩形小工具 ---------- */
    function box() {
      return { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    }
    function addBox(b, x0, y0, x1, y1) {
      if (x0 < b.x0) b.x0 = x0;
      if (y0 < b.y0) b.y0 = y0;
      if (x1 > b.x1) b.x1 = x1;
      if (y1 > b.y1) b.y1 = y1;
    }
    function rectOf(b, m) {
      const x = Math.max(0, Math.floor(b.x0 - m)), y = Math.max(0, Math.floor(b.y0 - m));
      const x1 = Math.min(W, Math.ceil(b.x1 + m)), y1 = Math.min(H, Math.ceil(b.y1 + m));
      return x1 > x && y1 > y ? { x, y, w: x1 - x, h: y1 - y } : null;
    }
    function grow(q, m) {
      const x = Math.max(0, q.x - m), y = Math.max(0, q.y - m);
      return { x, y, w: Math.min(W, q.x + q.w + m) - x, h: Math.min(H, q.y + q.h + m) - y };
    }
    function blit(ctx, src, q) {
      ctx.drawImage(src, q.x, q.y, q.w, q.h, q.x, q.y, q.w, q.h);
    }
    function clip(ctx, q) {
      ctx.beginPath();
      ctx.rect(q.x, q.y, q.w, q.h);
      ctx.clip();
    }

    /* ---------- 当前这一笔 ---------- */
    let S = null;
    let raf = 0;

    function touch(x0, y0, x1, y1) {
      addBox(S.dirty, x0, y0, x1, y1);
      addBox(S.box, x0, y0, x1, y1);
    }
    function touchAround(x, y, r) {
      touch(x - r, y - r, x + r, y + r);
    }
    // 用数位板时笔压会改变粗细；鼠标就是固定粗细
    function wid(p) {
      return Math.max(1, S.size * (p.pen ? 0.35 + p.p * 1.3 : 1));
    }

    // 平滑线：用中点做二次曲线，鼠标抖一点也画得顺
    function lineSeg(ctx, style) {
      const P = S.pts, n = P.length, b = P[n - 1];
      const w = wid(b);
      style(ctx, w);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = w;
      if (n === 1) {
        ctx.beginPath();
        ctx.arc(b.x, b.y, w / 2, 0, Math.PI * 2);
        ctx.fill();
        touchAround(b.x, b.y, w);
        return;
      }
      const a = P[n - 2];
      ctx.beginPath();
      if (n === 2) {
        ctx.moveTo(a.x, a.y);
        ctx.lineTo((a.x + b.x) / 2, (a.y + b.y) / 2);
      } else {
        const z = P[n - 3];
        ctx.moveTo((z.x + a.x) / 2, (z.y + a.y) / 2);
        ctx.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
        touchAround(z.x, z.y, w);
      }
      ctx.stroke();
      touchAround(a.x, a.y, w);
      touchAround(b.x, b.y, w);
    }
    function lineEnd(ctx, style) {
      const P = S.pts, n = P.length;
      if (n < 2) return;
      const a = P[n - 2], b = P[n - 1], w = wid(b);
      style(ctx, w);
      ctx.lineCap = 'round';
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      touchAround((a.x + b.x) / 2, (a.y + b.y) / 2, w);
      touchAround(b.x, b.y, w);
    }
    // 沿着线段每隔 spacing 盖一个章
    function walk(a, b, spacing, fn) {
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      let pos = S.carry;
      while (pos <= d) {
        const t = d ? pos / d : 0;
        fn({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, p: a.p + (b.p - a.p) * t, pen: b.pen }, S.dist + pos);
        pos += spacing;
      }
      S.carry = pos - d;
    }

    const solid = (ctx) => {
      ctx.strokeStyle = ctx.fillStyle = S.color;
    };

    /* ---------- 各种画笔 ---------- */

    function chalkDust() {
      const P = S.pts, n = P.length;
      if (n < 2) return;
      const a = P[n - 2], b = P[n - 1];
      const d = Math.hypot(b.x - a.x, b.y - a.y), r = wid(b) / 2;
      const count = Math.min(60, (d * r * 0.035) | 0);
      mask.fillStyle = S.chalk;
      for (let i = 0; i < count; i++) {
        const t = S.rand(), ang = S.rand() * Math.PI * 2, rr = r * (0.8 + S.rand() * 0.55);
        const s = 0.8 + S.rand() * 1.8;
        mask.globalAlpha = 0.35 + S.rand() * 0.65;
        mask.fillRect(a.x + (b.x - a.x) * t + Math.cos(ang) * rr, a.y + (b.y - a.y) * t + Math.sin(ang) * rr, s, s);
      }
      mask.globalAlpha = 1;
      touchAround(a.x, a.y, r * 1.5);
      touchAround(b.x, b.y, r * 1.5);
    }

    function waterStamp(p, at) {
      const r = (wid(p) / 2) * (0.8 + 0.4 * S.noise(at / (S.size * 0.9)));
      mask.fillStyle = S.color;
      mask.beginPath();
      mask.arc(p.x, p.y, r, 0, Math.PI * 2);
      mask.fill();
      touchAround(p.x, p.y, r + 1);
    }

    function sprayAt(p, amount) {
      const r = wid(p) / 2;
      const dot = Math.max(1, S.size / 45);
      let n = Math.floor(amount);
      if (S.rand() < amount - n) n++;
      mask.fillStyle = S.color;
      for (let i = 0; i < n; i++) {
        const ang = S.rand() * Math.PI * 2, rr = r * Math.sqrt(S.rand());
        const s = dot * (0.6 + S.rand() * 0.9);
        mask.fillRect(p.x + Math.cos(ang) * rr - s / 2, p.y + Math.sin(ang) * rr - s / 2, s, s);
      }
      touchAround(p.x, p.y, r + dot * 2);
    }

    // 油画笔：一把扁笔刷，每根笔毛是一条完整的线。
    // 每次重画整笔，这样笔毛之间不会在接头处出现格子纹。
    function oilSetup() {
      const r = S.size / 2;
      const n = Math.max(6, Math.min(40, Math.round(r * 0.75)));
      S.bristles = [];
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5 + (S.rand() - 0.5) * 0.7) / n;
        const k = (S.rand() * 2 - 1) * 0.16;
        S.bristles.push({
          off: (t * 2 - 1) * r,
          col: css(shade(S.rgb, k)),
          hi: css(shade(S.rgb, Math.min(0.6, k + 0.3))),
          w: Math.max(1.5, ((2 * r) / n) * (1.3 + S.rand() * 0.8)),
          seed: S.rand() * 200,
          // 颜料越画越少：少数笔毛会先干掉，留下一丝丝刷痕
          reach: (r * 50 + 700) * (1.3 - S.rand() * 0.5),
          lit: S.rand() < 0.45,
        });
      }
      S.noise = noise1(S.rand);
      S.line = [];
      S.nrm = null;
      S.stale = false;
    }
    function oilPoint(p) {
      S.line.push({ x: p.x, y: p.y, nx: S.nrm.x, ny: S.nrm.y, d: S.dist, f: p.pen ? 0.35 + p.p * 1.3 : 1 });
      const r = S.size / 2 + 4;
      touchAround(p.x, p.y, r * (p.pen ? 1.7 : 1));
      S.stale = true;
    }
    function oilSeg(a, b) {
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
      if (d < 0.01) return;
      let nx = -dy / d, ny = dx / d;
      if (S.nrm) {
        if (nx * S.nrm.x + ny * S.nrm.y < 0) { nx = -nx; ny = -ny; }
        nx = S.nrm.x * 0.7 + nx * 0.3;
        ny = S.nrm.y * 0.7 + ny * 0.3;
        const l = Math.hypot(nx, ny) || 1;
        nx /= l;
        ny /= l;
      }
      S.nrm = { x: nx, y: ny };
      if (!S.line.length) oilPoint(a);
      const gap = Math.max(2, S.size * 0.12);
      const last = S.line[S.line.length - 1];
      if (Math.hypot(b.x - last.x, b.y - last.y) >= gap) oilPoint({ x: b.x, y: b.y, p: b.p, pen: b.pen });
      S.tail = b;
    }
    function oilRedraw() {
      if (!S.stale && !S.tail) return;
      const L = S.line.slice();
      if (S.tail) {
        const t = S.tail, last = L[L.length - 1];
        if (last && (t.x !== last.x || t.y !== last.y)) L.push({ x: t.x, y: t.y, nx: S.nrm.x, ny: S.nrm.y, d: S.dist, f: t.pen ? 0.35 + t.p * 1.3 : 1 });
      }
      if (L.length < 2) return;
      const q = rectOf(S.box, 2);
      if (!q) return;
      mask.clearRect(q.x, q.y, q.w, q.h);
      const r = S.size / 2;
      mask.lineCap = 'round';
      mask.lineJoin = 'round';
      const path = (br, dx, dy) => {
        mask.beginPath();
        for (let k = 0; k < L.length; k++) {
          const pt = L[k];
          if (pt.d > br.reach) break;
          const off = (br.off + (S.noise(pt.d / 40 + br.seed) - 0.5) * r * 0.2) * pt.f;
          const x = pt.x + pt.nx * off + dx, y = pt.y + pt.ny * off + dy;
          if (k === 0) mask.moveTo(x, y);
          else mask.lineTo(x, y);
        }
      };
      for (const br of S.bristles) {
        mask.strokeStyle = br.col;
        mask.lineWidth = br.w;
        path(br, 0, 0);
        mask.stroke();
      }
      // 部分笔毛上的一道高光，看起来颜料是厚的
      mask.globalAlpha = 0.4;
      for (const br of S.bristles) {
        if (!br.lit) continue;
        mask.strokeStyle = br.hi;
        mask.lineWidth = br.w * 0.35;
        path(br, -0.5, -0.7);
        mask.stroke();
      }
      mask.globalAlpha = 1;
      S.stale = false;
      S.tail = null;
      addBox(S.dirty, S.box.x0, S.box.y0, S.box.x1, S.box.y1);
    }
    function oilDab(p) {
      // 只点了一下：按一个扁扁的笔印
      const r = S.size / 2, len = Math.max(3, r * 0.35);
      mask.lineCap = 'round';
      for (const br of S.bristles) {
        const j = (S.rand() - 0.5) * len * 0.5;
        mask.strokeStyle = br.col;
        mask.lineWidth = br.w;
        mask.beginPath();
        mask.moveTo(p.x - len + j, p.y + br.off);
        mask.lineTo(p.x + len + j, p.y + br.off);
        mask.stroke();
      }
      touchAround(p.x, p.y, r + len + 6);
    }

    const rainbow = (ctx) => {
      ctx.strokeStyle = ctx.fillStyle = 'hsl(' + ((S.hue + S.dist * 0.45) % 360) + ',92%,56%)';
    };

    const BRUSHES = {
      pen: {
        dot: () => lineSeg(mask, solid),
        seg: () => lineSeg(mask, solid),
        end: () => lineEnd(mask, solid),
      },
      crayon: {
        margin: 2,
        begin() {
          S.ox = S.rand() * 512;
          S.oy = S.rand() * 512;
        },
        dot: () => lineSeg(mask, solid),
        seg: () => lineSeg(mask, solid),
        end: () => lineEnd(mask, solid),
        compose(q) {
          blit(live, maskC, q);
          live.globalCompositeOperation = 'destination-in';
          live.fillStyle = patAt(pats.crayon, S.ox, S.oy);
          live.fillRect(q.x, q.y, q.w, q.h);
        },
      },
      chalk: {
        margin: 3,
        begin() {
          S.ox = S.rand() * 512;
          S.oy = S.rand() * 512;
          S.chalk = css(mix(S.rgb, WHITE, 0.14));
        },
        dot: () => lineSeg(mask, (c) => (c.strokeStyle = c.fillStyle = S.chalk)),
        seg() {
          lineSeg(mask, (c) => (c.strokeStyle = c.fillStyle = S.chalk));
          chalkDust();
        },
        end: () => lineEnd(mask, (c) => (c.strokeStyle = c.fillStyle = S.chalk)),
        compose(q) {
          live.globalAlpha = 0.94;
          blit(live, maskC, q);
          live.globalAlpha = 1;
          live.globalCompositeOperation = 'destination-in';
          live.fillStyle = patAt(pats.chalk, S.ox, S.oy);
          live.fillRect(q.x, q.y, q.w, q.h);
        },
      },
      marker: {
        composite: 'multiply',
        dot: () => lineSeg(mask, solid),
        seg: () => lineSeg(mask, solid),
        end: () => lineEnd(mask, solid),
        compose(q) {
          live.globalAlpha = 0.82;
          blit(live, maskC, q);
        },
      },
      water: {
        composite: 'multiply',
        margin: 20,
        begin() {
          S.noise = noise1(S.rand);
          S.ox = S.rand() * 512;
          S.oy = S.rand() * 512;
        },
        dot: (p) => waterStamp(p, 0),
        seg: (a, b) => walk(a, b, Math.max(1, S.size * 0.08), waterStamp),
        compose(q) {
          // 颜色淡淡的一层
          live.globalAlpha = 0.32;
          if (hasFilter) live.filter = 'blur(1.2px)';
          blit(live, maskC, grow(q, 6));
          if (hasFilter) live.filter = 'none';
          // 水干了以后边缘颜色更深：边 = 形状 ×（1 − 模糊后的形状）
          const q1 = grow(q, 4);
          tmp.save();
          clip(tmp, q1);
          tmp.clearRect(q1.x, q1.y, q1.w, q1.h);
          blit(tmp, maskC, q1);
          tmp.globalCompositeOperation = 'destination-out';
          blurBlit(tmp, maskC, grow(q1, 18), 5);
          tmp.restore();
          live.globalAlpha = 0.6;
          if (hasFilter) live.filter = 'blur(0.7px)';
          blit(live, tmpC, q1);
          if (hasFilter) live.filter = 'none';
          // 颜料颗粒
          live.globalCompositeOperation = 'destination-out';
          live.globalAlpha = 0.3;
          live.fillStyle = patAt(pats.gran, S.ox, S.oy);
          live.fillRect(q.x, q.y, q.w, q.h);
        },
      },
      oil: {
        begin: oilSetup,
        dot() {},
        seg: oilSeg,
        prerender: oilRedraw,
        end() {
          if (!S.moved) oilDab(S.pts[0]);
        },
      },
      spray: {
        begin() {
          S.cur = S.pts[0];
        },
        dot: (p) => sprayAt(p, S.size * 0.4),
        seg(a, b) {
          S.cur = b;
          walk(a, b, Math.max(2, S.size * 0.15), (p) => sprayAt(p, S.size * 0.12));
        },
        // 按住不动也会一直喷
        tick(dt) {
          sprayAt(S.cur, S.size * 0.35 * (dt / 16.7));
        },
      },
      rainbow: {
        begin() {
          S.hue = S.rand() * 360;
        },
        dot: () => lineSeg(mask, rainbow),
        seg: () => lineSeg(mask, rainbow),
        end: () => lineEnd(mask, rainbow),
      },
      eraser: {
        direct: true,
        dot: () => erase(() => lineSeg(art, eraserStyle)),
        seg: () => erase(() => lineSeg(art, eraserStyle)),
        end: () => erase(() => lineEnd(art, eraserStyle)),
      },
    };
    const eraserStyle = (ctx) => {
      ctx.strokeStyle = ctx.fillStyle = '#000';
    };
    function erase(fn) {
      art.save();
      art.globalCompositeOperation = 'destination-out';
      fn();
      art.restore();
    }

    /* ---------- 一笔的开始、移动、结束 ---------- */

    function begin(p, o) {
      if (S) end();
      const brush = BRUSHES[o.tool] || BRUSHES.pen;
      back.clearRect(0, 0, W, H);
      back.drawImage(artC, 0, 0);
      mask.clearRect(0, 0, W, H);
      S = {
        brush,
        color: o.color,
        rgb: hexToRgb(o.color),
        size: o.size,
        pts: [p],
        dist: 0,
        carry: 0,
        moved: false,
        rand: Tex.rng((Math.random() * 1e9) | 0),
        box: box(),
        dirty: box(),
        t: performance.now(),
      };
      liveC.style.mixBlendMode = brush.composite === 'multiply' && o.blend ? 'multiply' : 'normal';
      if (brush.begin) brush.begin();
      brush.dot(p);
      schedule();
    }

    function move(p) {
      if (!S) return;
      const last = S.pts[S.pts.length - 1];
      const d = Math.hypot(p.x - last.x, p.y - last.y);
      if (d < 1) return;
      S.pts.push(p);
      if (S.pts.length > 3) S.pts.shift();
      S.moved = true;
      S.brush.seg(last, p);
      S.dist += d;
      schedule();
    }

    function schedule() {
      if (!raf) raf = requestAnimationFrame(frame);
    }
    function frame(now) {
      raf = 0;
      if (!S) return;
      if (S.brush.tick) {
        const dt = Math.min(50, now - S.t);
        S.t = now;
        S.brush.tick(dt);
      }
      render();
      if (S.brush.tick) schedule();
    }
    function render() {
      const br = S.brush;
      if (br.prerender) br.prerender();
      const q = br.direct ? null : rectOf(S.dirty, br.margin || 2);
      S.dirty = box();
      if (!q) return;
      live.save();
      clip(live, q);
      live.clearRect(q.x, q.y, q.w, q.h);
      if (br.compose) br.compose(q);
      else blit(live, maskC, q);
      live.restore();
    }

    function end() {
      if (!S) return null;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      const br = S.brush;
      if (br.end) br.end();
      render();
      const q = rectOf(S.box, (br.margin || 2) + 2);
      if (q && !br.direct) {
        art.save();
        art.globalCompositeOperation = br.composite || 'source-over';
        blit(art, liveC, q);
        art.restore();
        live.clearRect(q.x, q.y, q.w, q.h);
      }
      liveC.style.mixBlendMode = 'normal';
      S = null;
      if (!q) return null;
      return {
        x: q.x,
        y: q.y,
        before: back.getImageData(q.x, q.y, q.w, q.h),
        after: art.getImageData(q.x, q.y, q.w, q.h),
      };
    }

    function cancel() {
      if (!S) return;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      const q = rectOf(S.box, (S.brush.margin || 2) + 2);
      if (q) {
        live.clearRect(q.x, q.y, q.w, q.h);
        if (S.brush.direct) {
          // 橡皮是直接擦在画上的，要从备份里补回来
          art.clearRect(q.x, q.y, q.w, q.h);
          blit(art, backC, q);
        }
      }
      liveC.style.mixBlendMode = 'normal';
      S = null;
    }

    /* ---------- 填色（油漆桶） ---------- */

    // 圈没画严也能填：宽度在 2*GAP 像素以内的缺口会被当成封住了
    const GAP = 16;
    // 但窗户和墙之间那种又窄又长的通道不是缺口：两块之间只要有一条窄路
    // 长度超过 PASSAGE、宽度不小于 2*LANE_HALF，就还算一块（油画笔毛之间的细缝不算路）
    const PASSAGE = 64;
    const LANE_HALF = 4;

    function fill(px, py, hex) {
      const x = Math.floor(px), y = Math.floor(py);
      if (x < 0 || y < 0 || x >= W || y >= H) return null;
      const img = art.getImageData(0, 0, W, H);
      const d = img.data;
      const fc = hexToRgb(hex);
      const i0 = (y * W + x) * 4;
      const ta = d[i0 + 3], tf = ta / 255;
      const tr = d[i0] * tf, tg = d[i0 + 1] * tf, tb = d[i0 + 2] * tf;
      if (ta === 255 && d[i0] === fc.r && d[i0 + 1] === fc.g && d[i0 + 2] === fc.b) return null;

      const TOL = 96;
      const reg = new Uint8Array(W * H);
      const ok = (j) => {
        const k = j * 4, a = d[k + 3], f = a / 255;
        return (
          Math.abs(d[k] * f - tr) + Math.abs(d[k + 1] * f - tg) + Math.abs(d[k + 2] * f - tb) + Math.abs(a - ta) * 1.5 <= TOL
        );
      };

      let minX = x, maxX = x, minY = y, maxY = y;
      const stack = [x, y];
      while (stack.length) {
        const sy = stack.pop(), sx = stack.pop();
        let j = sy * W + sx;
        if (reg[j] || !ok(j)) continue;
        let lx = sx;
        while (lx > 0 && !reg[j - 1] && ok(j - 1)) { lx--; j--; }
        let up = false, down = false, cx = lx;
        while (cx < W && !reg[j] && ok(j)) {
          reg[j] = 1;
          if (sy > 0) {
            const u = j - W;
            if (!reg[u] && ok(u)) {
              if (!up) { stack.push(cx, sy - 1); up = true; }
            } else up = false;
          }
          if (sy < H - 1) {
            const v = j + W;
            if (!reg[v] && ok(v)) {
              if (!down) { stack.push(cx, sy + 1); down = true; }
            } else down = false;
          }
          cx++;
          j++;
        }
        if (lx < minX) minX = lx;
        if (cx - 1 > maxX) maxX = cx - 1;
        if (sy < minY) minY = sy;
        if (sy > maxY) maxY = sy;
      }

      const g = sealGaps(reg, x, y, minX, minY, maxX, maxY);

      // 往外扩 1 像素，把线条边上的半透明像素也填到（垫在线条下面）
      const bx = Math.max(0, g.minX - 1), by = Math.max(0, g.minY - 1);
      const bw = Math.min(W - 1, g.maxX + 1) - bx + 1, bh = Math.min(H - 1, g.maxY + 1) - by + 1;
      const before = art.getImageData(bx, by, bw, bh);
      for (let yy = by; yy < by + bh; yy++) {
        for (let xx = bx; xx < bx + bw; xx++) {
          const j = yy * W + xx, k = j * 4;
          if (reg[j]) {
            d[k] = fc.r;
            d[k + 1] = fc.g;
            d[k + 2] = fc.b;
            d[k + 3] = 255;
            continue;
          }
          const a = d[k + 3];
          if (!a) continue;
          const near =
            (xx > 0 && reg[j - 1]) || (xx < W - 1 && reg[j + 1]) || (yy > 0 && reg[j - W]) || (yy < H - 1 && reg[j + W]);
          if (!near) continue;
          const f = a / 255;
          d[k] = d[k] * f + fc.r * (1 - f);
          d[k + 1] = d[k + 1] * f + fc.g * (1 - f);
          d[k + 2] = d[k + 2] * f + fc.b * (1 - f);
          d[k + 3] = 255;
        }
      }
      art.putImageData(img, 0, 0, bx, by, bw, bh);
      return { x: bx, y: by, before, after: art.getImageData(bx, by, bw, bh) };
    }

    // 不让颜色从窄缺口漏出去。
    // 离线条够远的像素算“核心”；被窄缺口隔开的核心是不同的区域。
    // 靠近线条的像素归给离它最近的核心，这样缺口正好从中间切开。
    function sealGaps(reg, sx, sy, minX, minY, maxX, maxY) {
      const all = { minX, minY, maxX, maxY };
      const gw = maxX - minX + 3, gh = maxY - minY + 3; // 四周多留一圈当边界
      if (gw < 4 * GAP && gh < 4 * GAP) return all;
      const n = gw * gh;

      // 1. 每个像素离最近的线条或纸边有多远（单位 1/3 像素）
      const dist = new Uint16Array(n);
      for (let j = 1; j < gh - 1; j++) {
        const row = (minY + j - 1) * W + minX - 1;
        for (let i = 1; i < gw - 1; i++) if (reg[row + i]) dist[j * gw + i] = 60000;
      }
      for (let j = 1; j < gh - 1; j++) {
        for (let i = 1, k = j * gw + 1; i < gw - 1; i++, k++) {
          const v = dist[k];
          if (v) dist[k] = Math.min(v, dist[k - 1] + 3, dist[k - gw] + 3, dist[k - gw - 1] + 4, dist[k - gw + 1] + 4);
        }
      }
      for (let j = gh - 2; j > 0; j--) {
        for (let i = gw - 2, k = j * gw + i; i > 0; i--, k--) {
          const v = dist[k];
          if (v) dist[k] = Math.min(v, dist[k + 1] + 3, dist[k + gw] + 3, dist[k + gw + 1] + 4, dist[k + gw - 1] + 4);
        }
      }

      const N8 = [-1, 1, -gw, gw, -gw - 1, -gw + 1, gw - 1, gw + 1];
      const s = (sy - minY + 1) * gw + (sx - minX + 1);
      const lab = new Int32Array(n);
      const queue = new Int32Array(n);
      const dep = new Uint16Array(n);

      // 先按大缺口试；点在很窄的地方就退一步，按小一点的缺口试；再不行就照原样填
      for (const r of [GAP, GAP >> 1, GAP >> 2]) {
        const T = 3 * r;
        const sc = dist[s] > T ? s : nearestCore(dist, s, T, r + 3, N8);
        if (sc < 0) continue;

        // 2. 把核心分成一块一块
        lab.fill(0);
        const big = [false];
        let id = 0;
        for (let k = 0; k < n; k++) {
          if (dist[k] <= T || lab[k]) continue;
          id++;
          let head = 0, tail = 0, maxd = 0;
          lab[k] = id;
          queue[tail++] = k;
          while (head < tail) {
            const c = queue[head++];
            if (dist[c] > maxd) maxd = dist[c];
            for (let t = 0; t < 8; t++) {
              const m = c + N8[t];
              if (dist[m] > T && !lab[m]) { lab[m] = id; queue[tail++] = m; }
            }
          }
          big[id] = maxd >= 2 * T; // 太小的块不算单独的区域
        }
        const mine = lab[sc];
        let others = 0;
        for (let l = 1; l <= id; l++) if (l !== mine && big[l]) others++;
        if (!others) return all;

        // 3. 各块核心同时往外长，谁先到就归谁；两块碰头时记下它们之间的窄路有多长
        let head = 0, tail = 0;
        dep.fill(0);
        for (let k = 0; k < n; k++) {
          const l = lab[k];
          if (!l) continue;
          if (l === mine || big[l]) queue[tail++] = k;
          else lab[k] = 0;
        }
        const link = new Set(); // 中间有一条正经通道的两块：“小号*一百万+大号”
        while (head < tail) {
          const c = queue[head++], l = lab[c], dc = dep[c];
          for (let t = 0; t < 8; t++) {
            const m = c + N8[t];
            if (!dist[m]) continue;
            const lm = lab[m];
            if (!lm) {
              lab[m] = l;
              dep[m] = dc + 1;
              queue[tail++] = m;
            } else if (lm !== l && dc + dep[m] + 1 >= PASSAGE && Math.min(dist[c], dist[m]) >= 3 * LANE_HALF) {
              link.add(l < lm ? l * 1e6 + lm : lm * 1e6 + l);
            }
          }
        }

        // 有正经通道连着的（比如窗户边上那条），两块并成一块；只有短缺口连着的才封住
        const root = new Int32Array(id + 1);
        for (let l = 0; l <= id; l++) root[l] = l;
        const find = (l) => { while (root[l] !== l) l = root[l] = root[root[l]]; return l; };
        for (const key of link) {
          const a = find(Math.floor(key / 1e6)), b = find(key % 1e6);
          if (a !== b) root[a] = b;
        }
        const keep = new Uint8Array(id + 1);
        const rm = find(mine);
        let rest = 0;
        for (let l = 1; l <= id; l++) {
          if (find(l) === rm) keep[l] = 1;
          else if (big[l]) rest++;
        }
        if (!rest) return all;

        // 4. 只留下点到的那一块
        let x0 = W, y0 = H, x1 = -1, y1 = -1;
        for (let j = 1; j < gh - 1; j++) {
          const row = (minY + j - 1) * W + minX - 1, yy = minY + j - 1;
          for (let i = 1; i < gw - 1; i++) {
            const k = j * gw + i;
            if (!dist[k]) continue;
            if (!keep[lab[k]]) { reg[row + i] = 0; continue; }
            const xx = minX + i - 1;
            if (xx < x0) x0 = xx;
            if (xx > x1) x1 = xx;
            if (yy < y0) y0 = yy;
            if (yy > y1) y1 = yy;
          }
        }
        return { minX: x0, minY: y0, maxX: x1, maxY: y1 };
      }
      return all;
    }

    // 点在线条边上时，就近找一个核心
    function nearestCore(dist, s, T, steps, N8) {
      let front = [s];
      const seen = new Set(front);
      for (let st = 0; st < steps && front.length; st++) {
        const next = [];
        for (const c of front) {
          for (let t = 0; t < 8; t++) {
            const m = c + N8[t];
            if (!dist[m] || seen.has(m)) continue;
            if (dist[m] > T) return m;
            seen.add(m);
            next.push(m);
          }
        }
        front = next;
      }
      return -1;
    }

    /* ---------- 拿油漆桶拖一圈，圈里直接涂满 ---------- */

    function tracePath(c, pts) {
      c.beginPath();
      c.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) c.lineTo(pts[i].x, pts[i].y);
      c.closePath();
    }
    function boundsOf(pts) {
      const b = box();
      for (const p of pts) addBox(b, p.x, p.y, p.x, p.y);
      return b;
    }
    let shown = null;
    function previewLoop(pts, hex) {
      if (S) return;
      if (shown) live.clearRect(shown.x, shown.y, shown.w, shown.h);
      shown = null;
      if (!pts || pts.length < 2) return;
      live.save();
      tracePath(live, pts);
      live.globalAlpha = 0.45;
      live.fillStyle = hex;
      live.fill();
      live.globalAlpha = 1;
      live.lineJoin = 'round';
      live.lineWidth = 4;
      live.strokeStyle = 'rgba(255,255,255,0.9)';
      live.stroke();
      live.setLineDash([12, 10]);
      live.lineWidth = 3;
      live.strokeStyle = '#2a3d1f';
      live.stroke();
      live.restore();
      shown = rectOf(boundsOf(pts), 6);
    }
    function fillLoop(pts, hex) {
      previewLoop(null);
      const q = rectOf(boundsOf(pts), 2);
      if (!q) return null;
      const before = art.getImageData(q.x, q.y, q.w, q.h);
      art.save();
      art.fillStyle = hex;
      tracePath(art, pts);
      art.fill();
      art.restore();
      return { x: q.x, y: q.y, before, after: art.getImageData(q.x, q.y, q.w, q.h) };
    }

    function isBlank() {
      const d = art.getImageData(0, 0, W, H).data;
      for (let i = 3; i < d.length; i += 4) if (d[i]) return false;
      return true;
    }

    function clear() {
      if (isBlank()) return null;
      const before = art.getImageData(0, 0, W, H);
      art.clearRect(0, 0, W, H);
      return { x: 0, y: 0, before, after: art.createImageData(W, H) };
    }

    return {
      begin,
      move,
      end,
      cancel,
      fill,
      previewLoop,
      fillLoop,
      clear,
      isDrawing: () => !!S,
      put(img, x, y) {
        art.putImageData(img, x, y);
      },
      load(image) {
        art.clearRect(0, 0, W, H);
        art.drawImage(image, 0, 0, W, H);
      },
    };
  }

  window.Engine = { create, hexToRgb, mix, shade, css };
})();
