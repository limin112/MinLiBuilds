/* 纸张和画笔纹理：全部用代码生成，不需要图片文件 */
(function () {
  'use strict';

  function rng(seed) {
    let s = seed | 0;
    return function () {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // 可平铺的值噪声：size×size，格子大约 cell 像素
  function valueNoise(size, cell, rand) {
    const g = Math.max(1, Math.round(size / cell));
    const lat = new Float32Array(g * g);
    for (let i = 0; i < lat.length; i++) lat[i] = rand();
    const out = new Float32Array(size * size);
    const xs0 = new Int32Array(size), xs1 = new Int32Array(size), fxs = new Float32Array(size);
    for (let x = 0; x < size; x++) {
      const gx = (x / size) * g, x0 = Math.floor(gx);
      let f = gx - x0;
      fxs[x] = f * f * (3 - 2 * f);
      xs0[x] = x0 % g;
      xs1[x] = (x0 + 1) % g;
    }
    for (let y = 0; y < size; y++) {
      const gy = (y / size) * g, y0 = Math.floor(gy);
      let fy = gy - y0;
      fy = fy * fy * (3 - 2 * fy);
      const r0 = (y0 % g) * g, r1 = ((y0 + 1) % g) * g;
      for (let x = 0; x < size; x++) {
        const fx = fxs[x], a = xs0[x], b = xs1[x];
        const top = lat[r0 + a] + (lat[r0 + b] - lat[r0 + a]) * fx;
        const bot = lat[r1 + a] + (lat[r1 + b] - lat[r1 + a]) * fx;
        out[y * size + x] = top + (bot - top) * fy;
      }
    }
    return out;
  }

  function fractal(size, octaves, seed) {
    const rand = rng(seed);
    const sum = new Float32Array(size * size);
    for (const [cell, weight] of octaves) {
      const n = valueNoise(size, cell, rand);
      for (let i = 0; i < sum.length; i++) sum[i] += n[i] * weight;
    }
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < sum.length; i++) {
      if (sum[i] < lo) lo = sum[i];
      if (sum[i] > hi) hi = sum[i];
    }
    const k = 1 / (hi - lo || 1);
    for (let i = 0; i < sum.length; i++) sum[i] = (sum[i] - lo) * k;
    return sum;
  }

  // 找到让 coverage 比例的像素高于它的阈值
  function quantile(v, q) {
    const bins = new Uint32Array(1024);
    for (let i = 0; i < v.length; i++) bins[Math.min(1023, (v[i] * 1024) | 0)]++;
    const target = v.length * q;
    let acc = 0;
    for (let b = 0; b < 1024; b++) {
      acc += bins[b];
      if (acc >= target) return b / 1024;
    }
    return 1;
  }

  // 黑色 + 透明度的纹理画布
  function grain(size, octaves, opt) {
    const v = fractal(size, octaves, opt.seed || 1);
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(size, size);
    const d = img.data;
    const t = opt.soft ? 0 : quantile(v, 1 - opt.coverage);
    const sharp = opt.sharp || 10;
    const lift = opt.lift || 0, gain = opt.gain || 1;
    for (let i = 0; i < v.length; i++) {
      let a = opt.soft ? (v[i] - lift) * gain : 0.5 + (v[i] - t) * sharp;
      a = a < 0 ? 0 : a > 1 ? 1 : a;
      d[i * 4 + 3] = (a * 255) | 0;
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  function tint(src, color) {
    const c = document.createElement('canvas');
    c.width = src.width;
    c.height = src.height;
    const ctx = c.getContext('2d');
    ctx.drawImage(src, 0, 0);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, c.width, c.height);
    return c;
  }

  const cache = {};
  function once(key, make) {
    return cache[key] || (cache[key] = make());
  }

  const Tex = {
    rng,

    // 画笔用的纹理（透明度蒙版）
    grains() {
      return once('grains', () => ({
        // 蜡笔：细细的纸纹，大约四分之一是空隙
        crayon: grain(512, [[1.4, 0.3], [3, 0.35], [14, 0.35]], { coverage: 0.76, sharp: 9, seed: 11 }),
        // 粉笔：颗粒更粗，空隙更多
        chalk: grain(512, [[2, 0.3], [5, 0.35], [26, 0.35]], { coverage: 0.6, sharp: 8, seed: 23 }),
        // 水彩：颜料沉淀的斑驳感
        gran: grain(512, [[2, 0.45], [8, 0.55]], { soft: true, lift: 0.35, gain: 1.6, seed: 37 }),
      }));
    },

    // 把纸张画到背景画布上
    paper(ctx, W, H, kind) {
      const tooth = once('tooth', () => grain(256, [[1, 0.6], [4, 0.4]], { soft: true, seed: 5 }));
      const cloud = once('cloud', () => grain(512, [[48, 0.55], [128, 0.45]], { soft: true, lift: 0.2, gain: 1.4, seed: 9 }));
      const rand = rng(77);

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;

      const layer = (canvas, alpha, scale) => {
        const p = ctx.createPattern(canvas, 'repeat');
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p;
        if (scale && scale !== 1) ctx.scale(scale, scale);
        ctx.fillRect(0, 0, W / (scale || 1), H / (scale || 1));
        ctx.restore();
      };

      if (kind === 'board') {
        ctx.fillStyle = '#2c3b34';
        ctx.fillRect(0, 0, W, H);
        layer(once('cloudW', () => tint(cloud, '#ffffff')), 0.045, 2);
        // 擦过的粉笔印
        ctx.strokeStyle = 'rgba(255,255,255,0.012)';
        ctx.lineCap = 'round';
        for (let i = 0; i < 7; i++) {
          ctx.lineWidth = 80 + rand() * 120;
          const y = rand() * H, x = rand() * W * 0.5;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.bezierCurveTo(x + 300, y - 60 + rand() * 120, x + 700, y - 60 + rand() * 120, x + 900 + rand() * 500, y + rand() * 80 - 40);
          ctx.stroke();
        }
        layer(once('toothW', () => tint(tooth, '#ffffff')), 0.05);
      } else if (kind === 'kraft') {
        ctx.fillStyle = '#c7a27c';
        ctx.fillRect(0, 0, W, H);
        layer(cloud, 0.08, 2);
        // 纸里的纤维
        ctx.lineCap = 'round';
        for (let i = 0; i < 5000; i++) {
          const x = rand() * W, y = rand() * H, len = 6 + rand() * 22, a = rand() * Math.PI;
          ctx.strokeStyle = rand() < 0.55 ? 'rgba(105,70,38,0.16)' : 'rgba(245,226,196,0.2)';
          ctx.lineWidth = 0.8 + rand() * 0.8;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.5 + rand() * 4 - 2, y + Math.sin(a) * len * 0.5 + rand() * 4 - 2, x + Math.cos(a) * len, y + Math.sin(a) * len);
          ctx.stroke();
        }
        layer(tooth, 0.06);
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, W, H);
        layer(tooth, 0.035);
        if (kind === 'grid') {
          ctx.strokeStyle = '#cfe2f3';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 50; x < W; x += 50) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
          for (let y = 50; y < H; y += 50) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
          ctx.stroke();
        }
      }
      ctx.restore();
    },
  };

  window.Tex = Tex;
})();
