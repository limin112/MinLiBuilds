/* 界面：工具、颜色、粗细、撤销、保存、自动存档 */
(function () {
  'use strict';

  const W = 2000, H = 1250;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  const TOOLS = ['pen', 'crayon', 'chalk', 'marker', 'water', 'oil', 'spray', 'rainbow', 'eraser', 'fill'];
  const DEFAULT_SIZES = { pen: 10, crayon: 22, chalk: 26, marker: 20, water: 42, oil: 40, spray: 46, rainbow: 14, eraser: 40, fill: 10 };
  const COLORS = [
    ['#222222', '黑色'], ['#ffffff', '白色'],
    ['#9aa0a6', '灰色'], ['#8b5a2b', '棕色'],
    ['#a51c30', '深红'], ['#e8322e', '红色'],
    ['#ff8c1a', '橙色'], ['#f6c9a3', '肤色'],
    ['#ffd60a', '黄色'], ['#9bcb3b', '草绿'],
    ['#2e9b4e', '绿色'], ['#11a8a0', '青色'],
    ['#3cb6f0', '天蓝'], ['#2457d6', '蓝色'],
    ['#1c2c66', '藏青'], ['#7e44c2', '紫色'],
    ['#ff5fa2', '粉色'], ['#ffc2db', '浅粉'],
  ];
  const DEFAULT_TITLE = '我的画板';

  // iPad 上的 Safari 会自称 Mac，要看它有没有触屏
  const ua = navigator.userAgent;
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const isTouch = isIOS || (window.matchMedia && matchMedia('(pointer: coarse)').matches);

  // 滑条 1–100 → 画布上的像素，小的时候调得更细
  const sizePx = (s) => 1.5 + 0.5 * s + 0.013 * s * s;

  /* ---------- 设置（存在 localStorage） ---------- */
  const state = {
    tool: 'pen',
    color: '#222222',
    custom: null,
    paper: 'white',
    title: DEFAULT_TITLE,
    sizes: Object.assign({}, DEFAULT_SIZES),
  };
  try {
    const saved = JSON.parse(localStorage.getItem('my-paint-settings') || 'null');
    if (saved) {
      Object.assign(state, saved);
      state.sizes = Object.assign({}, DEFAULT_SIZES, saved.sizes);
      if (!TOOLS.includes(state.tool)) state.tool = 'pen';
    }
  } catch (e) { /* 读不到就用默认的 */ }
  function persist() {
    try { localStorage.setItem('my-paint-settings', JSON.stringify(state)); } catch (e) { /* 忽略 */ }
  }

  /* ---------- 画布 ---------- */
  const bgC = $('#bg'), artC = $('#art'), liveC = $('#live');
  for (const c of [bgC, artC, liveC]) { c.width = W; c.height = H; }
  const bg = bgC.getContext('2d');
  const engine = Engine.create({ W, H, art: artC, live: liveC });

  const stage = $('#stage'), paper = $('#paper'), cursor = $('#cursor');
  let scale = 0.5;
  function fit() {
    const r = stage.getBoundingClientRect();
    const pad = r.width < 600 ? 10 : 28;
    const aw = Math.max(50, r.width - pad * 2), ah = Math.max(50, r.height - pad * 2);
    let w = aw, h = (w * H) / W;
    if (h > ah) { h = ah; w = (h * W) / H; }
    paper.style.width = Math.floor(w) + 'px';
    paper.style.height = Math.floor(h) + 'px';
    scale = Math.floor(w) / W;
    updateSizeUI();
  }
  if (typeof ResizeObserver === 'function') new ResizeObserver(fit).observe(stage);
  else window.addEventListener('resize', fit);

  /* ---------- 撤销 / 重做 ---------- */
  const undoBtn = $('#undo'), redoBtn = $('#redo');
  const history = {
    list: [],
    i: 0,
    bytes: 0,
    push(p) {
      for (const x of this.list.splice(this.i)) this.bytes -= x.before.data.length * 2;
      this.list.push(p);
      this.bytes += p.before.data.length * 2;
      while (this.list.length > 1 && (this.list.length > 60 || this.bytes > (isTouch ? 90e6 : 200e6))) {
        this.bytes -= this.list.shift().before.data.length * 2;
      }
      this.i = this.list.length;
      this.sync();
    },
    undo() {
      if (!this.i || engine.isDrawing()) return;
      const p = this.list[--this.i];
      engine.put(p.before, p.x, p.y);
      this.sync();
      changed();
    },
    redo() {
      if (this.i >= this.list.length || engine.isDrawing()) return;
      const p = this.list[this.i++];
      engine.put(p.after, p.x, p.y);
      this.sync();
      changed();
    },
    sync() {
      undoBtn.disabled = this.i === 0;
      redoBtn.disabled = this.i >= this.list.length;
    },
  };
  undoBtn.addEventListener('click', () => history.undo());
  redoBtn.addEventListener('click', () => history.redo());

  /* ---------- 自动存档（IndexedDB，刷新也不会丢画） ---------- */
  const store = (function () {
    let dbp = null;
    function db() {
      if (!dbp) {
        dbp = new Promise((resolve, reject) => {
          const req = indexedDB.open('my-paint', 1);
          req.onupgradeneeded = () => req.result.createObjectStore('kv');
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
      }
      return dbp;
    }
    function run(mode, fn) {
      return db().then((d) => new Promise((resolve, reject) => {
        const tx = d.transaction('kv', mode);
        const req = fn(tx.objectStore('kv'));
        tx.oncomplete = () => resolve(req && req.result);
        tx.onerror = () => reject(tx.error);
      }));
    }
    return {
      get: (k) => run('readonly', (s) => s.get(k)),
      set: (k, v) => run('readwrite', (s) => s.put(v, k)),
    };
  })();

  let saveTimer = 0;
  function changed() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      artC.toBlob((blob) => {
        if (blob) store.set('art', blob).catch(() => {});
      }, 'image/png');
    }, 700);
  }

  function restore() {
    store.get('art').then((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        if (!engine.isDrawing()) engine.load(img);
        URL.revokeObjectURL(url);
      };
      img.src = url;
    }).catch(() => {});
  }

  /* ---------- 提示条 ---------- */
  const toastEl = $('#toast');
  let toastTimer = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  }

  /* ---------- 工具 ---------- */
  const toolBtns = $$('.tool');
  function setTool(t) {
    if (!TOOLS.includes(t)) return;
    state.tool = t;
    for (const b of toolBtns) b.setAttribute('aria-pressed', String(b.dataset.tool === t));
    paper.classList.toggle('is-fill', t === 'fill');
    sizeInput.disabled = t === 'fill';
    updateSizeUI();
    persist();
  }
  let fillHinted = false;
  function pickTool(t) {
    setTool(t);
    if (t === 'fill' && !fillHinted) {
      fillHinted = true;
      toast('在圈里点一下就涂满，也可以拖一圈直接涂');
    }
  }
  for (const b of toolBtns) b.addEventListener('click', () => pickTool(b.dataset.tool));

  /* ---------- 颜色 ---------- */
  const swatchBox = $('#swatches');
  const swatchBtns = COLORS.map(([hex, name]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch';
    b.style.background = hex;
    b.dataset.color = hex;
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-label', name);
    b.title = name;
    b.addEventListener('click', () => setColor(hex));
    swatchBox.appendChild(b);
    return b;
  });
  const picker = $('#picker'), customBlob = $('#customBlob'), customLabel = picker.closest('.custom');
  picker.addEventListener('input', () => {
    state.custom = picker.value;
    setColor(picker.value);
  });

  function setColor(hex) {
    hex = hex.toLowerCase();
    state.color = hex;
    let preset = false;
    for (const b of swatchBtns) {
      const on = b.dataset.color === hex;
      if (on) preset = true;
      b.setAttribute('aria-checked', String(on));
    }
    customLabel.classList.toggle('is-on', !preset);
    if (state.custom) {
      customBlob.classList.add('has-color');
      customBlob.style.setProperty('--c', state.custom);
      picker.value = state.custom;
    }
    // 让左边的笔都蘸上这个颜色
    const rgb = Engine.hexToRgb(hex);
    const root = document.documentElement.style;
    root.setProperty('--ink', hex);
    root.setProperty('--ink-d', Engine.css(Engine.shade(rgb, -0.28)));
    root.setProperty('--ink-l', Engine.css(Engine.shade(rgb, 0.18)));
    root.setProperty('--ink-chalk', Engine.css(Engine.shade(rgb, 0.3)));
    root.setProperty('--ink-chalk-l', Engine.css(Engine.shade(rgb, 0.55)));
    persist();
  }
  const isDarkColor = (hex) => {
    const c = Engine.hexToRgb(hex);
    return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b < 60;
  };

  /* ---------- 粗细 ---------- */
  const sizeInput = $('#size'), sizeDot = $('#sizeDot');
  function updateSizeUI() {
    const s = state.sizes[state.tool];
    sizeInput.value = s;
    const d = sizePx(s) * scale;
    const shown = Math.max(3, Math.min(40, d));
    sizeDot.style.width = sizeDot.style.height = shown + 'px';
    cursor.style.setProperty('--d', Math.max(5, d) + 'px');
    sizeInput.setAttribute('aria-valuetext', s + '');
  }
  sizeInput.addEventListener('input', () => {
    state.sizes[state.tool] = +sizeInput.value;
    updateSizeUI();
    persist();
  });
  function bumpSize(dir) {
    const s = state.sizes[state.tool];
    state.sizes[state.tool] = Math.max(1, Math.min(100, s + dir * Math.max(1, Math.round(s * 0.12))));
    updateSizeUI();
    persist();
  }

  /* ---------- 画纸 ---------- */
  const paperBtns = $$('.paper-btn');
  function setPaper(kind, byUser) {
    const was = state.paper;
    state.paper = kind;
    Tex.paper(bg, W, H, kind);
    for (const b of paperBtns) b.setAttribute('aria-checked', String(b.dataset.paper === kind));
    if (byUser && kind !== was) {
      if (kind === 'board' && isDarkColor(state.color)) {
        setColor('#ffffff');
        toast('换成白色了，在黑板上看得清');
      } else if (was === 'board' && kind !== 'board' && state.color === '#ffffff') {
        setColor('#222222');
      }
    }
    persist();
  }
  for (const b of paperBtns) b.addEventListener('click', () => setPaper(b.dataset.paper, true));

  /* ---------- 在纸上画 ---------- */
  let pointer = null;
  // 油漆桶：点一下 = 把圈里涂满；拖一圈 = 把拖出来的圈涂满
  let loop = null, loopRaf = 0;
  function toCanvas(e) {
    const r = paper.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) * W) / r.width,
      y: ((e.clientY - r.top) * H) / r.height,
      p: e.pointerType === 'pen' && e.pressure ? e.pressure : 0.5,
      pen: e.pointerType === 'pen',
    };
  }
  function moveCursor(e) {
    if (e.pointerType === 'touch' || state.tool === 'fill') {
      cursor.hidden = true;
      return;
    }
    const r = paper.getBoundingClientRect();
    cursor.hidden = false;
    cursor.style.transform = 'translate(' + (e.clientX - r.left) + 'px,' + (e.clientY - r.top) + 'px)';
  }

  // 用 Apple Pencil 画画时，手掌常常会压在屏幕上。
  // 笔刚用过的几秒内不理手指；手掌比笔先碰到屏幕，等笔落下时就把手掌画的那一下扔掉。
  let pointerType = '', lastPen = -1e9;
  const PALM_MS = 5000;
  function dropCurrent() {
    if (loop) {
      loop = null;
      if (loopRaf) { cancelAnimationFrame(loopRaf); loopRaf = 0; }
      engine.previewLoop(null);
    } else engine.cancel();
    pointer = null;
  }

  paper.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const pen = e.pointerType === 'pen';
    if (pen) lastPen = performance.now();
    if (pointer !== null) {
      if (pen && pointerType === 'touch') dropCurrent();
      else return;
    }
    if (e.pointerType === 'touch' && performance.now() - lastPen < PALM_MS) return;
    e.preventDefault();
    const pt = toCanvas(e);
    try { paper.setPointerCapture(e.pointerId); } catch (err) { /* 有的浏览器不支持 */ }
    pointer = e.pointerId;
    pointerType = e.pointerType;
    if (state.tool === 'fill') {
      loop = { pts: [pt], x: e.clientX, y: e.clientY, far: false };
      return;
    }
    engine.begin(pt, {
      tool: state.tool,
      color: state.color,
      size: sizePx(state.sizes[state.tool]),
      blend: state.paper !== 'board',
    });
  });

  paper.addEventListener('pointermove', (e) => {
    moveCursor(e);
    if (e.pointerType === 'pen') lastPen = performance.now();
    if (e.pointerId !== pointer) return;
    const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    const step = loop ? addToLoop : (ev) => engine.move(toCanvas(ev));
    if (list.length) for (const ev of list) step(ev);
    else step(e);
  });

  function addToLoop(ev) {
    if (!loop.far && Math.hypot(ev.clientX - loop.x, ev.clientY - loop.y) > 8) loop.far = true;
    const p = toCanvas(ev), last = loop.pts[loop.pts.length - 1];
    if (Math.hypot(p.x - last.x, p.y - last.y) >= 2) loop.pts.push(p);
    if (loop.far && !loopRaf) {
      loopRaf = requestAnimationFrame(() => {
        loopRaf = 0;
        if (loop) engine.previewLoop(loop.pts, state.color);
      });
    }
  }
  function loopArea(pts) {
    let a = 0;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) a += (pts[j].x + pts[i].x) * (pts[j].y - pts[i].y);
    return Math.abs(a / 2);
  }
  function finishLoop(e) {
    const l = loop;
    loop = null;
    if (loopRaf) { cancelAnimationFrame(loopRaf); loopRaf = 0; }
    engine.previewLoop(null);
    if (!e || e.type !== 'pointerup') return; // 被打断了就什么也不做
    let patch = null;
    if (!l.far) patch = engine.fill(l.pts[0].x, l.pts[0].y, state.color);
    else if (l.pts.length > 2 && loopArea(l.pts) > 400) patch = engine.fillLoop(l.pts, state.color);
    else toast('拖一圈围起来，才能涂满');
    if (patch) { history.push(patch); changed(); }
  }

  function finish(e) {
    if (pointer === null || (e && e.pointerId !== undefined && e.pointerId !== pointer)) return;
    pointer = null;
    if (loop) { finishLoop(e); return; }
    const patch = engine.end();
    if (patch) { history.push(patch); changed(); }
  }
  paper.addEventListener('pointerup', finish);
  paper.addEventListener('pointercancel', finish);
  paper.addEventListener('lostpointercapture', finish);
  window.addEventListener('blur', () => finish());
  paper.addEventListener('pointerleave', (e) => { if (pointer === null || e.pointerType !== 'mouse') cursor.hidden = true; });
  paper.addEventListener('pointerenter', moveCursor);
  paper.addEventListener('contextmenu', (e) => e.preventDefault());

  /* ---------- 清空、保存 ---------- */
  $('#clear').addEventListener('click', () => {
    const patch = engine.clear();
    if (!patch) { toast('画纸已经是空的了'); return; }
    history.push(patch);
    changed();
    toast('清空了。想找回来，点「撤销」');
  });

  function saveImage() {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');
    ctx.drawImage(bgC, 0, 0);
    ctx.drawImage(artC, 0, 0);
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const name = (state.title || DEFAULT_TITLE).replace(/[\\/:*?"<>|]/g, '') + '-' +
      now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) + '-' + pad(now.getHours()) + pad(now.getMinutes()) + '.png';
    if (isIOS) {
      saveOnIPad(c, name);
      return;
    }
    c.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      toast('保存好了，在「下载」文件夹里');
    }, 'image/png');
  }
  $('#save').addEventListener('click', saveImage);

  // iPad 上“下载”的图片会进「文件」App，孩子找不到。
  // 能弹出分享菜单就弹（里面有「存储图像」），不能就把图摆出来让他长按保存。
  const sheet = $('#sheet'), sheetImg = $('#sheetImg');
  function saveOnIPad(c, name) {
    const url = c.toDataURL('image/png');
    try {
      if (navigator.canShare && typeof File === 'function') {
        const bin = atob(url.slice(url.indexOf(',') + 1));
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const file = new File([bytes], name, { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file] }).catch((err) => {
            if (!err || err.name !== 'AbortError') showSheet(url);
          });
          return;
        }
      }
    } catch (err) { /* 走下面的办法 */ }
    showSheet(url);
  }
  function showSheet(url) {
    sheetImg.src = url;
    sheet.hidden = false;
    $('#sheetClose').focus();
  }
  function hideSheet() {
    sheet.hidden = true;
    sheetImg.removeAttribute('src');
  }
  $('#sheetClose').addEventListener('click', hideSheet);
  sheet.addEventListener('click', (e) => { if (e.target === sheet) hideSheet(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) hideSheet(); });

  /* ---------- 画板名字 ---------- */
  const titleEl = $('#title');
  function applyTitle() {
    const t = (titleEl.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 12) || DEFAULT_TITLE;
    titleEl.textContent = t;
    state.title = t;
    document.title = t;
    persist();
  }
  titleEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === 'Escape') {
      e.preventDefault();
      titleEl.blur();
    }
  });
  titleEl.addEventListener('paste', (e) => {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text').replace(/\s+/g, ' ');
    document.execCommand('insertText', false, text);
  });
  titleEl.addEventListener('blur', applyTitle);

  /* ---------- 快捷键 ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.target === titleEl || !sheet.hidden) return;
    if (e.target.tagName === 'INPUT' && e.target.type !== 'range') return;
    const mod = e.metaKey || e.ctrlKey;
    const k = e.key.toLowerCase();
    if (mod && k === 'z') {
      e.preventDefault();
      if (e.shiftKey) history.redo(); else history.undo();
    } else if (mod && k === 'y') {
      e.preventDefault();
      history.redo();
    } else if (mod && k === 's') {
      e.preventDefault();
      saveImage();
    } else if (!mod && !e.altKey) {
      if (e.key === '[') bumpSize(-1);
      else if (e.key === ']') bumpSize(1);
      else if (/^[0-9]$/.test(e.key)) pickTool(TOOLS[e.key === '0' ? 9 : +e.key - 1]);
    }
  });

  /* ---------- iPad：别让两指捏合把整个页面放大 ---------- */
  document.addEventListener('gesturestart', (e) => e.preventDefault());

  /* ---------- 放到主屏幕、离线也能用（需要网址是 https） ---------- */
  if (/^https?:$/.test(location.protocol)) {
    const link = document.createElement('link');
    link.rel = 'manifest';
    link.href = 'manifest.webmanifest';
    document.head.appendChild(link);
    if ('serviceWorker' in navigator && window.isSecureContext) {
      navigator.serviceWorker.register('sw.js').catch(() => { /* 不影响画画 */ });
    }
  }

  /* ---------- 开始 ---------- */
  titleEl.textContent = state.title;
  document.title = state.title;
  setPaper(state.paper, false);
  setColor(state.color);
  setTool(state.tool);
  history.sync();
  fit();
  restore();

  // 方便调试
  window.__paint = { engine, state, history, W, H, isIOS };
})();
