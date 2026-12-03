/* Bitcoin Early Warning Dashboard —— 纯静态前端。
 * 只读取同目录 data/ 下由管线生成的 JSON；读不到就显示「尚未生成数据」，绝不内置示例数据。
 * 可用 ?data=<目录名> 切换数据目录（例如验证口径的 data-validation）。
 */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const qs = new URLSearchParams(location.search);
  const DATA = /^[A-Za-z0-9_-]+$/.test(qs.get('data') || '') ? qs.get('data') : 'data';

  const CLS = { ALL: '全部类型', p2pk: 'P2PK', p2pkh: 'P2PKH', other: '其他' };
  const GROUPS = { cohort: '早期群体', dormant_all: '沉睡满期·全部', dormant_ex: '沉睡满期·剔除早期群体' };
  const METRIC = {
    btc: { label: 'BTC 金额', unit: 'BTC', m: 'spent_btc', d: 'btc', stock: 'stock_btc', burn: 'burn_btc', dec: 2 },
    outputs: { label: 'UTXO 数量', unit: '个', m: 'spent_n', d: 'n', stock: 'stock_n', burn: 'burn_n', dec: 0 },
    tx: { label: '独立交易数', unit: '笔', m: 'tx', d: 'tx', stock: 'stock_n', burn: 'burn_n', dec: 0 },
  };
  const LEVEL = {
    normal: '正常范围', elevated: '偏高（≥ 历史 95% 分位）', extreme: '显著异常（≥ 历史 99% 分位）',
    record: '超出历史最大值', insufficient: '基线不足',
  };
  const LEVEL_SHORT = { normal: '正常', elevated: '偏高', extreme: '显著异常', record: '超历史最大', insufficient: '基线不足' };
  const DEFAULTS = { cohort_start: '2009-01-01', cohort_end: '2012-01-01', dormancy_months: 120, window_months: 120 };

  const S = { f: { i0: 0, i1: 0, cls: 'ALL', metric: 'btc', win: 30 }, charts: {}, tables: {}, evTab: 'events', shards: {}, index: {} };

  // ---------- 小工具 ----------
  function el(tag, props = {}, kids = []) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v !== null && v !== undefined) n.setAttribute(k, v);
    }
    for (const kid of [].concat(kids)) if (kid !== null && kid !== undefined) n.append(kid);
    return n;
  }
  const fmt = (v, dec = 0) => (v === null || v === undefined || Number.isNaN(v)) ? '–'
    : Number(v).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: dec });
  const fmtBTC = (v, dec = 2) => fmt(v, dec);
  const fmtPct = (v, dec = 3) => (v === null || v === undefined) ? '–' : (v * 100).toFixed(dec) + '%';
  const compact = (v) => {
    const a = Math.abs(v);
    if (a >= 1e9) return (v / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
    if (a >= 1e6) return (v / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
    if (a >= 1e4) return (v / 1e3).toFixed(0) + 'K';
    return fmt(v, a < 10 && a % 1 ? 2 : 0);
  };
  const css = (name) => getComputedStyle($('.viz-root')).getPropertyValue(name).trim();
  const colors = () => ({
    s: { p2pk: css('--series-1'), p2pkh: css('--series-2'), other: css('--series-3'), ALL: css('--series-1'),
         cohort: css('--series-1'), dormant_all: css('--series-2'), dormant_ex: css('--series-3') },
    text: css('--text-primary'), text2: css('--text-secondary'), grid: css('--grid'), axis: css('--axis'),
    surface: css('--surface-1'), ref: css('--ref-line'),
  });
  async function getJSON(path) {
    const r = await fetch(`${DATA}/${path}`, { cache: 'no-cache' });
    if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
    return r.json();
  }
  const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const dayDiff = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000);
  const nextMonth = (iso) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCMonth(d.getUTCMonth() + 1); return d.toISOString().slice(0, 10); };
  function rolling(xs, w) {
    const out = new Array(xs.length).fill(null); let acc = 0;
    for (let i = 0; i < xs.length; i++) { acc += xs[i]; if (i >= w) acc -= xs[i - w]; if (i >= w - 1) out[i] = acc; }
    return out;
  }
  function downloadCSV(name, header, rows) {
    const esc = (v) => { const s = v === null || v === undefined ? '' : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const text = [header, ...rows].map((r) => r.map(esc).join(',')).join('\n') + '\n';
    const a = el('a', { href: URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv;charset=utf-8' })), download: name });
    document.body.append(a); a.click(); a.remove();
  }
  function table(header, rows, { left = [0], cap = 1000 } = {}) {
    const t = el('table');
    t.append(el('thead', {}, el('tr', {}, header.map((h, i) => el('th', { class: left.includes(i) ? 'l' : '', text: h })))));
    const body = el('tbody');
    rows.slice(0, cap).forEach((r) => body.append(el('tr', {}, r.map((c, i) => {
      const td = el('td', { class: left.includes(i) ? 'l' : '' });
      if (c instanceof Node) td.append(c); else td.textContent = c === null || c === undefined ? '–' : String(c);
      return td;
    }))));
    t.append(body);
    if (rows.length > cap) t.append(el('caption', { class: 'muted small', text: `仅显示前 ${cap} 行，共 ${rows.length} 行；完整数据请导出 CSV。` }));
    return t;
  }
  const chip = (level, text) => el('span', { class: `chip ${level}`, title: LEVEL[level] || '' }, [el('i'), text || LEVEL_SHORT[level] || level]);
  const legendKey = (color, text, kind = 'sw') => {
    const sw = el('span', { class: kind }); sw.style[kind === 'sw' ? 'background' : 'borderTopColor'] = color;
    return el('span', { class: 'key' }, [sw, text]);
  };

  // ---------- 当前筛选下的派生量 ----------
  const months = () => S.series.months.slice(S.f.i0, S.f.i1 + 1);
  const monthLabels = () => months().map((m) => m.slice(0, 7));
  const mslice = (arr) => arr.slice(S.f.i0, S.f.i1 + 1);
  function dayRange() {
    const d0 = Math.max(0, dayDiff(S.series.day_start, S.series.months[S.f.i0]));
    const d1 = Math.min(S.series.n_days, dayDiff(S.series.day_start, nextMonth(S.series.months[S.f.i1])));
    return [d0, d1];
  }
  const G = (g, c) => S.series.groups[g] && S.series.groups[g][c];
  const isPartial = (i) => S.series.partial_last_month && S.f.i0 + i === S.series.months.length - 1;
  // 基线不足时不展示分位：样本太少的排位没有意义
  const pctl = (r) => (r.level === 'insufficient' || r.percentile === undefined) ? '–' : r.percentile.toFixed(1) + '%';
  const anomalyRow = (g, c, metric, w) => S.anomaly.rows.find((r) => r.group === g && r.script_class === c && r.metric === metric && r.window_days === w);

  // ---------- 图表基础 ----------
  function baseOption(x, { pct = false, scale = false, unit = '' } = {}) {
    const c = colors();
    return {
      animation: false,
      textStyle: { fontFamily: 'system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif' },
      grid: { left: 6, right: 30, top: 14, bottom: 58, containLabel: true },
      tooltip: {
        trigger: 'axis', confine: true, backgroundColor: c.surface, borderColor: c.grid, padding: [8, 10],
        textStyle: { color: c.text, fontSize: 12 },
        axisPointer: { type: 'line', lineStyle: { color: c.axis, width: 1, type: 'solid' } },
        formatter: (ps) => {
          const head = `<div style="color:${c.text2};margin-bottom:4px">${ps[0].axisValueLabel}${ps[0].data && ps[0].data.partial ? '（当月未结束）' : ''}</div>`;
          const rows = ps.filter((p) => p.value !== null && p.value !== undefined && !(p.data && p.data.value === null)).map((p) => {
            const v = p.data && typeof p.data === 'object' ? p.data.value : p.value;
            const txt = pct ? fmtPct(v, 4) : `${fmt(v, unit === 'BTC' ? 4 : 0)} ${unit}`;
            return `<div><span style="display:inline-block;width:12px;border-top:2px solid ${p.color};vertical-align:middle;margin-right:6px"></span><b>${txt}</b> <span style="color:${c.text2}">${p.seriesName}</span></div>`;
          });
          return head + rows.join('');
        },
      },
      xAxis: { type: 'category', data: x, boundaryGap: true, axisTick: { show: false },
               axisLine: { lineStyle: { color: c.axis } }, axisLabel: { color: c.text2, hideOverlap: true } },
      yAxis: { type: 'value', scale, axisLabel: { color: c.text2, formatter: (v) => pct ? (v * 100).toFixed(v < 0.001 ? 3 : 2).replace(/\.?0+$/, '') + '%' : compact(v) },
               splitLine: { lineStyle: { color: c.grid, type: 'solid', width: 1 } } },
      dataZoom: [
        { type: 'inside', zoomOnMouseWheel: 'shift', moveOnMouseMove: true },
        { type: 'slider', height: 20, bottom: 8, borderColor: c.grid, backgroundColor: 'transparent',
          fillerColor: 'rgba(128,128,128,0.15)', handleStyle: { color: c.axis }, moveHandleSize: 0,
          dataBackground: { lineStyle: { color: c.axis }, areaStyle: { color: c.grid } },
          selectedDataBackground: { lineStyle: { color: c.axis }, areaStyle: { color: c.grid } },
          textStyle: { color: c.text2, fontSize: 11 }, brushSelect: true },
      ],
    };
  }
  function draw(id, option) {
    const node = document.getElementById(id);
    if (!S.charts[id]) S.charts[id] = echarts.init(node, null, { renderer: 'canvas' });
    // 柱子很密时（每根不足 8px），1px 的描边间隙会吃掉柱子本身，颜色发灰发黑：去掉描边和圆角
    const n = (option.xAxis && option.xAxis.data || []).length;
    if (n && node.clientWidth / n < 8) {
      (option.series || []).forEach((s) => { if (s.type === 'bar') { s.itemStyle.borderWidth = 0; s.itemStyle.borderRadius = 0; } });
    }
    S.charts[id].setOption(option, true);
  }
  const bar = (name, data, color, stack) => ({
    name, type: 'bar', stack, data, barMaxWidth: 24, itemStyle: { color, borderColor: colors().surface, borderWidth: 1, borderRadius: stack ? 0 : [3, 3, 0, 0] },
    emphasis: { itemStyle: { opacity: 0.8 } },
  });
  const line = (name, data, color) => ({
    name, type: 'line', data, showSymbol: false, connectNulls: false, lineStyle: { width: 2, color }, itemStyle: { color },
    emphasis: { lineStyle: { width: 2 } },
  });

  // ---------- 各区块渲染 ----------
  function renderProvenance() {
    const m = S.manifest, p = m.params, bi = m.build_info || {}, v = m.verify || {};
    const srcName = { bigquery: 'Google BigQuery 公开数据集', aws: 'AWS 公开区块链数据集', core: 'Bitcoin Core 全节点' }[m.source] || m.source;
    const items = [
      ['数据源', `${srcName}（${m.dataset || '–'}）`],
      ['数据截止', `${m.last_complete_day}（UTC，含当日）`],
      ['最新区块', bi.tip_height !== undefined ? `高度 ${fmt(bi.tip_height)}` : (v.tx_tip_height !== undefined ? `高度 ${fmt(v.tx_tip_height)}` : '–')],
      ['早期群体', `创建于 ${p.cohort_start} 至 ${addDays(p.cohort_end, -1)}`],
      ['沉睡阈值', `${p.dormancy_months} 个月`],
      ['生成时间', m.generated_at.replace('T', ' ').replace('Z', ' UTC')],
    ];
    const box = $('#provenance'); box.replaceChildren();
    items.forEach(([k, val]) => box.append(el('span', {}, [k + '：', el('b', { text: val })])));
  }

  function renderBanners() {
    const m = S.manifest, p = m.params, box = $('#banners'); box.replaceChildren();
    const add = (cls, text) => box.append(el('div', { class: `banner ${cls}`, text }));
    const nonDefault = Object.keys(DEFAULTS).filter((k) => String(p[k]) !== String(DEFAULTS[k]));
    if (nonDefault.length) add('crit', `当前加载的数据使用【非默认口径】（${nonDefault.map((k) => `${k}=${p[k]}`).join('，')}，as_of=${p.as_of}）。这是真实链上数据在验证口径下的结果，仅用于检验管线，不是项目的正式结论。`);
    if (!m.checks_passed) add('crit', '数据自检有未通过项，下方统计可能不可靠。详见页面底部「数据来源、复现与下载」。');
    const lag = dayDiff(m.last_complete_day, new Date().toISOString().slice(0, 10));
    if (lag > 3 && !nonDefault.length) add('', `数据截止于 ${m.last_complete_day}，距今天 ${lag} 天。「最近 7 / 30 / 90 天」均指截止日之前的窗口，不代表此刻的链上状态。`);
    if (!m.has_control) add('info', '当前数据只构建了早期群体，未包含「沉睡满期」对照组（数据源 scope=cohort）。对照组相关图表不可用。');
  }

  function renderTiles() {
    const { cls, win } = S.f, comp = S.manifest.composition;
    const pick = (c) => comp.filter((r) => c === 'ALL' ? true : c === 'other' ? !['p2pk', 'p2pkh'].includes(r.script_class) : r.script_class === c);
    const sum = (rows, k) => rows.reduce((a, r) => a + r[k], 0);
    const all = pick(cls), p2pk = pick('p2pk');
    const aB = anomalyRow('cohort', cls, 'btc', win), aN = anomalyRow('cohort', cls, 'outputs', win), aT = anomalyRow('cohort', cls, 'tx', win);
    const tiles = $('#tiles'); tiles.replaceChildren();
    const tile = (label, value, unit, note) => tiles.append(el('div', { class: 'tile' }, [
      el('div', { class: 'label', text: label }),
      el('div', { class: 'value' }, [value instanceof Node ? value : document.createTextNode(value), unit ? el('small', { text: ' ' + unit }) : null]),
      el('div', { class: 'note', text: note || '' }),
    ]));
    tile(`早期群体未花费存量（${CLS[cls]}）`, fmtBTC(sum(all, 'unspent_btc'), 0), 'BTC',
      `${fmt(sum(all, 'unspent_outputs'))} 个 UTXO 从未被花费`);
    tile('其中 P2PK 未花费', fmtBTC(sum(p2pk, 'unspent_btc'), 0), 'BTC',
      `${fmt(sum(p2pk, 'unspent_outputs'))} 个 UTXO · 来自 coinbase ${fmt(sum(p2pk.filter((r) => r.coinbase), 'unspent_outputs'))} 个`);
    tile(`最近 ${win} 天花费（${CLS[cls]}）`, fmtBTC(aB.current, 2), 'BTC', `${fmt(aN.current)} 个 UTXO · ${fmt(aT.current)} 笔交易`);
    tile(`最近 ${win} 天异常程度（BTC 金额）`, chip(aB.level, LEVEL_SHORT[aB.level]), '',
      aB.level === 'insufficient' ? '基线窗口数量不足' : `高于 ${aB.percentile.toFixed(1)}% 的历史 ${win} 天窗口 · 中位数的 ${aB.ratio_to_median ? aB.ratio_to_median.toFixed(1) : '–'} 倍`);
  }

  function renderC1() {
    const { cls, metric } = S.f, M = METRIC[metric], c = colors(), x = monthLabels();
    const mk = (cl) => mslice(G('cohort', cl).m[M.m]).map((v, i) => isPartial(i) ? { value: v, partial: true, itemStyle: { opacity: 0.45 } } : v);
    const stacked = cls === 'ALL' && metric !== 'tx';
    const series = stacked ? ['p2pk', 'p2pkh', 'other'].map((cl) => bar(CLS[cl], mk(cl), c.s[cl], 'a')) : [bar(CLS[cls], mk(cls), c.s[cls])];
    const lg = $('#c1-legend'); lg.replaceChildren();
    if (stacked) ['p2pk', 'p2pkh', 'other'].forEach((cl) => lg.append(legendKey(c.s[cl], CLS[cl])));
    $('#c1-sub').textContent = `${M.label} · ${CLS[cls]} · 按花费所在月份统计` + (metric === 'tx' && cls === 'ALL' ? '（独立交易数在脚本类型之间不可相加，故不分层）' : '') + (S.series.partial_last_month ? ' · 最后一个月尚未结束（浅色）' : '');
    const o = baseOption(x, { unit: M.unit }); o.series = series; o.tooltip.axisPointer = { type: 'shadow' };
    draw('c1', o);
    const cols = stacked ? ['p2pk', 'p2pkh', 'other'] : [cls];
    S.tables.c1 = { name: 'monthly_spend', header: ['月份', ...cols.map((cl) => `${CLS[cl]}（${M.unit}）`), ...(stacked ? [`合计（${M.unit}）`] : [])],
      rows: months().map((m, i) => { const vs = cols.map((cl) => mslice(G('cohort', cl).m[M.m])[i]); return [m.slice(0, 7), ...vs, ...(stacked ? [mslice(G('cohort', 'ALL').m[M.m])[i]] : [])]; }) };
  }

  function renderC2() {
    const { cls, metric } = S.f, M = METRIC[metric], c = colors(), x = monthLabels(), g = G('cohort', cls).m;
    const unit = M.stock === 'stock_btc' ? 'BTC' : '个';
    $('#c2-sub').textContent = `${CLS[cls]} · 存量 = 月初尚未花费的早期资产；消耗率 = 当月花费 ÷ 月初存量（按${unit === 'BTC' ? '金额' : '数量'}）`;
    $('#c2a-title').textContent = `月初未花费存量（${unit}）`;
    $('#c2b-title').textContent = `当月消耗率（按${unit === 'BTC' ? '金额' : '数量'}）`;
    const a = baseOption(x, { unit, scale: true }); a.series = [line(`${CLS[cls]} 存量`, mslice(g[M.stock]), c.s[cls])];
    const b = baseOption(x, { pct: true }); b.series = [bar(`${CLS[cls]} 消耗率`, mslice(g[M.burn]), c.s[cls])]; b.tooltip.axisPointer = { type: 'shadow' };
    draw('c2a', a); draw('c2b', b);
    S.tables.c2 = { name: 'stock_burn', header: ['月份', `月初存量（${unit}）`, '当月消耗率'],
      rows: months().map((m, i) => [m.slice(0, 7), mslice(g[M.stock])[i], mslice(g[M.burn])[i]]) };
  }

  function renderC3() {
    const card = $('#control-card');
    if (!S.manifest.has_control) { card.hidden = true; return; }
    card.hidden = false;
    const { cls, metric } = S.f, M = METRIC[metric], c = colors(), x = monthLabels(), p = S.manifest.params;
    const gs = ['cohort', 'dormant_all', 'dormant_ex'];
    $('#c3-sub').textContent = `${CLS[cls]} · 对照组 = 花费时已沉睡 ≥ ${p.dormancy_months} 个月的输出。「剔除早期群体」只含 ${p.cohort_end.slice(0, 7)} 之后创建的输出，与早期群体互不重叠；「全部」包含早期群体中满沉睡期的部分。`;
    $('#c3a-title').textContent = `当月消耗率对比（按${M.stock === 'stock_btc' ? '金额' : '数量'}）`;
    $('#c3b-title').textContent = `每月花费对比（${M.label}）`;
    const lg = $('#c3-legend'); lg.replaceChildren(); gs.forEach((g) => lg.append(legendKey(c.s[g], GROUPS[g], 'ln')));
    const a = baseOption(x, { pct: true }); a.series = gs.map((g) => line(GROUPS[g], mslice(G(g, cls).m[M.burn]), c.s[g]));
    const b = baseOption(x, { unit: M.unit }); b.series = gs.map((g) => line(GROUPS[g], mslice(G(g, cls).m[M.m]), c.s[g]));
    draw('c3a', a); draw('c3b', b);
    S.tables.c3 = { name: 'control_comparison',
      header: ['月份', ...gs.map((g) => `${GROUPS[g]} 消耗率`), ...gs.map((g) => `${GROUPS[g]} 花费（${M.unit}）`)],
      rows: months().map((m, i) => [m.slice(0, 7), ...gs.map((g) => mslice(G(g, cls).m[M.burn])[i]), ...gs.map((g) => mslice(G(g, cls).m[M.m])[i])]) };
  }

  function renderAnomaly() {
    const { cls, metric, win } = S.f, M = METRIC[metric], c = colors(), hasC = S.manifest.has_control;
    $('#c4-sub').textContent = `${CLS[cls]} · 基线 = 分析窗口内与当前窗口不重叠的全部同长度滚动窗口。分位与 z 值只描述「历史上有多少见」，不解释原因。`;
    const header = ['指标', '窗口', '早期群体当前值', '基线中位数', '历史 P95', '历史 P99', '历史最大', '所处分位', '稳健 z', '等级', ...(hasC ? ['对照组分位', '对照组等级'] : [])];
    const rows = [], csvRows = [];
    for (const mt of ['btc', 'outputs', 'tx']) for (const w of S.anomaly.windows) {
      const r = anomalyRow('cohort', cls, mt, w), k = hasC ? anomalyRow('dormant_ex', cls, mt, w) : null, d = METRIC[mt].dec;
      const base = [METRIC[mt].label, `${w} 天`, fmt(r.current, d), fmt(r.median, d), fmt(r.p95, d), fmt(r.p99, d), fmt(r.max, d),
        pctl(r), r.level === 'insufficient' || r.robust_z === null || r.robust_z === undefined ? '–' : r.robust_z.toFixed(2)];
      rows.push([...base, chip(r.level), ...(hasC ? [pctl(k), chip(k.level)] : [])]);
      csvRows.push([...base, r.level, ...(hasC ? [pctl(k), k.level] : [])]);
    }
    $('#anomaly-table').replaceChildren(table(header, rows, { left: [0, 1] }));
    S.tables.anomaly = { name: 'anomaly_windows', header, rows: csvRows };

    const dv = (S.anomaly.divergence || []).find((d) => d.metric === metric && d.window_days === win);
    const dvText = {
      cohort_only: '早期群体偏高而对照组未偏高：这是早期群体特有的统计偏离。',
      both_elevated: '早期群体与对照组同时偏高：老币整体都更活跃，并非早期群体独有。',
      control_only: '对照组偏高而早期群体未偏高。',
      neither: '早期群体与对照组均在正常范围内。',
      insufficient: '基线数据不足，无法比较。',
    };
    $('#divergence').textContent = dv ? `与对照组比较（${M.label}，${win} 天，全部类型）：${dvText[dv.pattern]} 对照组的成员每月都在增加（不断有新的输出满沉睡期），它的数量类指标天然逐年上升，出现「超历史最大」并不意外，比较时请以消耗率为准。以上均为统计描述；成因属于推测范畴，需结合交易明细另行取证。` : '';

    const [d0, d1] = dayRange(), r = anomalyRow('cohort', cls, metric, win);
    const roll = rolling(G('cohort', cls).d[M.d], win).slice(d0, d1);
    const x = Array.from({ length: d1 - d0 }, (_, i) => addDays(S.series.day_start, d0 + i));
    const o = baseOption(x, { unit: M.unit });
    const s = line(`${CLS[cls]} ${win} 天滚动合计`, roll, c.s[cls]);
    const marks = [];
    if (r.p95 !== undefined) marks.push({ yAxis: r.p95, name: '历史 P95' }, { yAxis: r.p99, name: '历史 P99' });
    s.markLine = { silent: true, symbol: 'none', lineStyle: { color: c.ref, width: 1, type: 'dashed' },
      label: { color: c.text2, formatter: '{b}', position: 'insideEndTop', fontSize: 11, textBorderColor: c.surface, textBorderWidth: 3 }, data: marks };
    o.series = [s]; o.xAxis.boundaryGap = false;
    $('#c4-title').textContent = `${win} 天滚动合计（${M.label}）与历史分位线`;
    const lg = $('#c4-legend'); lg.replaceChildren(legendKey(c.s[cls], `${CLS[cls]} ${win} 天滚动合计`, 'ln'), legendKey(c.ref, '历史 P95 / P99 阈值线', 'ln thin'));
    draw('c4', o);
    S.tables.c4 = { name: `rolling_${win}d`, header: ['日期', `${win} 天滚动合计（${M.unit}）`, `当日（${M.unit}）`],
      rows: x.map((d, i) => [d, roll[i], G('cohort', cls).d[M.d][d0 + i]]) };
  }

  const txLink = (tx) => el('button', { class: 'ghost mono', title: '查看这笔交易的输入明细', text: tx.slice(0, 16) + '…' + tx.slice(-8), onclick: (e) => { e.stopPropagation(); lookup(tx); } });
  const txRow = (t) => [txLink(t.tx), fmt(t.height), t.ts.replace('T', ' ').replace('Z', ''), fmt(t.n), fmtBTC(t.btc, 8),
    t.created_min === t.created_max ? t.created_min : `${t.created_min} ~ ${t.created_max}`,
    t.created_height_min === t.created_height_max ? fmt(t.created_height_min) : `${fmt(t.created_height_min)} – ${fmt(t.created_height_max)}`, fmtBTC(t.p2pk_btc, 8)];
  const TX_HEADER = ['交易哈希', '花费区块高度', '花费时间（UTC）', '早期输入数', '早期资产金额（BTC）', '资产创建日期', '资产创建高度', '其中 P2PK（BTC）'];
  const txCsv = (t) => [t.tx, t.height, t.ts, t.n, t.btc, t.created_min, t.created_max, t.created_height_min, t.created_height_max, t.p2pk_btc, t.p2pkh_btc];
  const TX_CSV_HEADER = ['spent_tx', 'spent_height', 'spent_time_utc', 'cohort_inputs', 'cohort_btc', 'asset_created_min', 'asset_created_max', 'asset_created_height_min', 'asset_created_height_max', 'p2pk_btc', 'p2pkh_btc'];

  function renderEvents() {
    const { cls } = S.f, lo = S.series.months[S.f.i0], hi = nextMonth(S.series.months[S.f.i1]), rule = S.events.rule;
    const box = $('#events-table');
    if (S.evTab === 'largest') {
      const list = S.events.largest_transactions.filter((t) => t.ts.slice(0, 10) >= lo && t.ts.slice(0, 10) < hi);
      $('#ev-sub').textContent = `分析窗口内花费早期资产金额最大的交易（最多 ${S.events.largest_transactions.length} 笔，当前时间范围内 ${list.length} 笔）。这是事实清单，不带异常判定。`;
      box.replaceChildren(table(TX_HEADER, list.map(txRow), { left: [0, 5] }));
      S.tables.events = { name: 'largest_transactions', header: TX_CSV_HEADER, rows: list.map(txCsv) };
      return;
    }
    const list = S.events.events.filter((e) => e.date >= lo && e.date < hi && (cls !== 'p2pk' || e.triggers.some((t) => t.script_class === 'p2pk')));
    $('#ev-sub').textContent = `判定规则：某日早期群体（全部或 P2PK）的花费金额或数量，严格大于此前 ${rule.lookback_days} 天逐日分布的 ${rule.quantile * 100}% 分位。当前时间范围内 ${list.length} 个异常日；点击一行展开当日交易。`;
    const header = ['日期', '触发条件', '花费（BTC）', 'UTXO 数', '交易数', '其中 P2PK（BTC）', '花费区块高度', '资产创建日期'];
    const t = el('table');
    t.append(el('thead', {}, el('tr', {}, header.map((h, i) => el('th', { class: i < 2 ? 'l' : '', text: h })))));
    const body = el('tbody');
    list.forEach((e) => {
      const trig = e.triggers.map((x) => `${CLS[x.script_class]}·${x.metric === 'btc' ? '金额' : '数量'} ${x.ratio && x.ratio < 1.005 ? '略高于 P99' : `为 P99 的 ${x.ratio ? x.ratio.toFixed(x.ratio < 1.095 ? 2 : 1) : '∞'} 倍`}`).join('；');
      const tr = el('tr', { class: 'clickable', tabindex: '0' }, [
        el('td', { class: 'l', text: e.date }), el('td', { class: 'l wrap', text: trig }), el('td', { text: fmtBTC(e.cohort_btc, 2) }),
        el('td', { text: fmt(e.cohort_outputs) }), el('td', { text: fmt(e.cohort_tx) }), el('td', { text: fmtBTC(e.p2pk_btc, 2) }),
        el('td', { text: e.height_min === e.height_max ? fmt(e.height_min) : `${fmt(e.height_min)} – ${fmt(e.height_max)}` }),
        el('td', { text: e.created_min === e.created_max ? e.created_min : `${e.created_min} ~ ${e.created_max}` }),
      ]);
      const toggle = () => {
        if (tr.nextSibling && tr.nextSibling.classList.contains('detail')) { tr.nextSibling.remove(); return; }
        const note = el('p', { class: 'muted small', text: e.n_tx_total > e.txs.length ? `当日共 ${e.n_tx_total} 笔交易，按金额列出前 ${e.txs.length} 笔；完整清单见 csv/event_transactions.csv。` : `当日共 ${e.n_tx_total} 笔交易。点击交易哈希查看每个输入的创建交易与创建时间。` });
        tr.after(el('tr', { class: 'detail' }, el('td', { colspan: String(header.length) }, [note, table(TX_HEADER, e.txs.map(txRow), { left: [0, 5] })])));
      };
      tr.addEventListener('click', toggle);
      tr.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggle(); } });
      body.append(tr);
    });
    t.append(body);
    box.replaceChildren(list.length ? t : el('p', { class: 'muted', text: '当前时间范围内没有触发判定规则的日期。' }));
    S.tables.events = { name: 'anomaly_events', header: ['date', 'triggers', 'cohort_btc', 'cohort_outputs', 'cohort_tx', 'p2pk_btc', 'spent_height_min', 'spent_height_max', 'asset_created_min', 'asset_created_max'],
      rows: list.map((e) => [e.date, e.triggers.map((x) => `${x.script_class}/${x.metric}=${x.value}>p99=${x.threshold_p99}`).join('; '), e.cohort_btc, e.cohort_outputs, e.cohort_tx, e.p2pk_btc, e.height_min, e.height_max, e.created_min, e.created_max]) };
  }

  // ---------- 交易详情查询 ----------
  async function lookup(txid) {
    const box = $('#tx-result'); txid = txid.trim().toLowerCase();
    $('#tx-input').value = txid;
    box.replaceChildren(el('p', { class: 'muted', text: '查询中……' }));
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (!/^[0-9a-f]{64}$/.test(txid)) { box.replaceChildren(el('p', { class: 'muted', text: '请输入 64 位十六进制交易哈希。' })); return; }
    const links = el('p', { class: 'small' }, ['在第三方区块浏览器独立核对：',
      el('a', { href: `https://mempool.space/tx/${txid}`, target: '_blank', rel: 'noopener noreferrer', text: 'mempool.space' }), ' · ',
      el('a', { href: `https://blockstream.info/tx/${txid}`, target: '_blank', rel: 'noopener noreferrer', text: 'blockstream.info' })]);
    let code = null;
    try {
      const p = txid.slice(0, 2);
      if (!(p in S.index)) S.index[p] = await getJSON(`txindex/${p}.json`).catch(() => ({}));
      code = S.index[p][txid] || null;
    } catch (e) { /* 索引分片不存在 = 没有该前缀的交易 */ }
    if (!code) {
      // 输入级明细只到 as_of 的前一天；之后补进来的交易（增量补尾）在激活记录里有地址级的汇总
      const late = S.activity && S.v ? S.v.recs.filter((r) => r.tx === txid) : [];
      if (late.length) {
        box.replaceChildren(
          el('p', { text: `这笔交易在区块高度 ${fmt(late[0].h)}（${late[0].t.toISOString().slice(0, 19).replace('T', ' ')} UTC）转出了早期群体资产。它发生在详细数据的截止日（${S.manifest.last_complete_day}）之后，这里只有按地址汇总的记录，输入级明细要等下一次全量构建：` }),
          el('div', { class: 'table-wrap' }, table(['地址', '转出笔数', '金额（BTC）', '沉睡时长（年）'], late.map((r) => [el('span', { class: 'mono', text: r.addr || '（无标准地址）' }), fmt(r.n), fmtBTC(r.btc, 8), yearsText(r.yMin, r.yMax).replace(' 年', '')]), { left: [0] })),
          links, verifyButton(txid, late[0].h));
        return;
      }
      box.replaceChildren(el('p', { text: '本数据集的明细里没有这笔交易：它没有在分析窗口内花费早期群体资产（也不是对照组的大额交易）。' }), links, verifyButton(txid, null));
      return;
    }
    const ym = code.slice(1);
    if (!S.shards[ym]) S.shards[ym] = await getJSON(`tx/${ym}.json`);
    const sh = S.shards[ym], rec = sh.txs.find((t) => t.tx === txid), dorm = (sh.dormant || []).find((t) => t.tx === txid);
    const out = [];
    const any = rec || dorm;
    out.push(el('dl', { class: 'kv' }, [
      el('dt', { text: '交易哈希' }), el('dd', { class: 'mono', text: txid }),
      el('dt', { text: '花费区块高度' }), el('dd', { text: fmt(any.height) }),
      el('dt', { text: '花费时间（UTC）' }), el('dd', { text: any.ts.replace('T', ' ').replace('Z', '') }),
      ...(rec ? [el('dt', { text: '花费的早期群体资产' }), el('dd', { text: `${fmt(rec.n)} 个输入，合计 ${fmtBTC(rec.sat / 1e8, 8)} BTC` })] : []),
      ...(dorm ? [el('dt', { text: '花费的沉睡满期资产（非早期群体）' }), el('dd', { text: `${fmt(dorm.n)} 个输入，合计 ${fmtBTC(dorm.sat / 1e8, 8)} BTC，创建于 ${dorm.created_min} ~ ${dorm.created_max}（高度 ${fmt(dorm.created_height_min)} – ${fmt(dorm.created_height_max)}）` })] : []),
    ]));
    out.push(links);
    if (rec) {
      const spent = Date.parse(rec.ts);
      const header = ['#', '资产创建交易 : 输出序号', '创建高度', '创建时间（UTC）', '花费时间（UTC）', '沉睡时长（年）', '金额（BTC）', '锁定脚本', '来自 coinbase'];
      const rows = rec.inputs.map((i, n) => [n + 1, el('span', { class: 'mono', text: `${i[0]}:${i[1]}` }), fmt(i[2]), i[3].replace('T', ' ').replace('Z', ''),
        rec.ts.replace('T', ' ').replace('Z', ''), ((spent - Date.parse(i[3])) / (365.25 * 86400000)).toFixed(2), fmtBTC(i[4] / 1e8, 8), i[5].toUpperCase(), i[6] ? '是' : '否']);
      out.push(el('div', { class: 'card-tools left' }, [el('button', { class: 'ghost', text: '导出该交易的输入明细 CSV', onclick: () => downloadCSV(`tx_${txid.slice(0, 12)}_inputs.csv`,
        ['spent_tx', 'spent_height', 'spent_time_utc', 'created_tx', 'created_vout', 'created_height', 'asset_created_time_utc', 'value_sat', 'script_class', 'created_coinbase'],
        rec.inputs.map((i) => [txid, rec.height, rec.ts, i[0], i[1], i[2], i[3], i[4], i[5], i[6]])) })]));
      out.push(el('div', { class: 'table-wrap' }, table(header, rows, { left: [1], cap: 2000 })));
      out.push(el('p', { class: 'muted small', text: '以上只列出该交易中属于早期群体的输入；交易可能还有其他输入。' }));
    }
    out.push(verifyButton(txid, any.height));
    box.replaceChildren(...out);
  }
  function verifyButton(txid, localHeight) {
    const wrap = el('div', { class: 'card-tools left' });
    const res = el('span', { class: 'muted small' });
    wrap.append(el('button', { class: 'ghost', text: '向 mempool.space 实时核对（第三方，非本项目数据）', onclick: async () => {
      res.textContent = '查询中……';
      try {
        const r = await fetch(`https://mempool.space/api/tx/${txid}`);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const j = await r.json(), h = j.status && j.status.block_height;
        const when = j.status && j.status.block_time ? new Date(j.status.block_time * 1000).toISOString().replace('T', ' ').slice(0, 19) : '未确认';
        res.textContent = `mempool.space：区块高度 ${h ?? '未确认'}，区块时间 ${when} UTC，共 ${j.vin.length} 个输入。` +
          (localHeight === null ? '' : (h === localHeight ? ' 区块高度与本数据集一致 ✓' : ' ⚠ 区块高度与本数据集不一致，请进一步核查。'));
      } catch (e) { res.textContent = `第三方查询失败（${e.message}）。可直接打开上方浏览器链接核对。`; }
    } }), res);
    return wrap;
  }

  // ---------- 复现信息 ----------
  function renderRepro() {
    const m = S.manifest, p = m.params, box = $('#repro'); box.replaceChildren();
    const bi = m.build_info || {}, v = m.verify || {};
    box.append(el('dl', { class: 'kv' }, [
      el('dt', { text: '管线版本' }), el('dd', { text: m.pipeline_version }),
      el('dt', { text: '口径参数' }), el('dd', { class: 'mono', text: JSON.stringify(p) }),
      el('dt', { text: '状态表' }), el('dd', { text: `${fmt(bi.state_rows)} 行${bi.state_table ? '（' + bi.state_table + '）' : ''}，构建于 ${bi.built_at || '–'}` }),
      ...(v.tx_tip_ts ? [el('dt', { text: '数据集核实' }), el('dd', { text: `交易表最新区块 ${fmt(v.tx_tip_height)}（${v.tx_tip_ts}），共 ${fmt(v.n_transactions)} 笔交易，核实于 ${v.checked_at}` })] : []),
      ...((bi.jobs || []).length ? [el('dt', { text: 'BigQuery 作业' }), el('dd', {}, el('ul', { class: 'plain' }, bi.jobs.map((j) => el('li', { class: 'mono', text: `${j.step}: ${j.job_id ? 'job_id=' + j.job_id + ' ' : ''}计费扫描 ${(j.bytes_billed / 1e9).toFixed(1)} GB` }))))] : []),
    ]));
    box.append(el('h3', { text: '数据自检' }));
    box.append(el('ul', { class: 'plain' }, m.checks.map((c) => el('li', { class: c.pass === true ? 'ok' : c.pass === false ? 'bad' : 'na',
      text: c.name + (c.pass === true ? '' : `（期望 ${JSON.stringify(c.expected)}，实际 ${JSON.stringify(c.actual)}）`) + (c.note ? ' ' + c.note : '') }))));
    box.append(el('h3', { text: '完整数据下载（CSV）' }));
    const files = [['monthly.csv', '月度：存量、花费、消耗率、独立交易数（全部群体与脚本类型）'], ['daily.csv', '逐日花费'], ['anomaly_windows.csv', '7 / 30 / 90 天异常程度'],
      ['events.csv', '逐日异常事件'], ['event_transactions.csv', '异常日的全部花费明细（输入级：交易哈希、区块高度、创建与花费时间）'],
      ['cohort_spends_window.csv', '分析窗口内早期群体的全部花费明细（输入级）'], ['cohort_composition.csv', '早期群体构成与未花费存量'],
      ...(S.activity ? [['activations.csv', '激活记录：每笔交易里每个地址转出的早期资产（含地址、沉睡年数）']] : [])];
    const omitted = (m.public && m.public.omitted) || [];
    box.append(el('ul', { class: 'plain' }, files.map(([f, d]) => el('li', {}, omitted.includes('csv/' + f)
      ? [f + ' — ' + d + '（文件较大，未随公开页面发布；可用管线重新生成）']
      : [el('a', { href: `${DATA}/csv/${f}`, download: f, text: f }), ' — ' + d]))));
    box.append(el('h3', { text: '复现方法' }));
    box.append(el('p', { class: 'muted', text: `在 config.toml 中设置 as_of = "${p.as_of}"，运行 python -m btcew all --source ${m.source}，即可用同样的查询脚本重跑并逐项比对。查询脚本指纹（SHA-256）：` }));
    const det = el('details', {}, [el('summary', { text: `${Object.keys(m.sql_fingerprints).length} 个 SQL 文件` })]);
    det.append(el('ul', { class: 'plain' }, Object.entries(m.sql_fingerprints).map(([k, h]) => el('li', { class: 'mono', text: `${h.slice(0, 16)}…  sql/${k}` }))));
    box.append(det);
  }


  // ---------- 概览视图：用大白话讲「老币什么时候被动用了」 ----------
  const YEAR_MS = 365.25 * 86400000;
  const pad = (n) => String(n).padStart(2, '0');
  const lday = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const ltime = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const dayName = (key) => { const [y, m, d] = key.split('-').map(Number); return (y === new Date().getFullYear() ? '' : `${y}年`) + `${m}月${d}日`; };
  const shiftDay = (key, n) => { const [y, m, d] = key.split('-').map(Number); return lday(new Date(y, m - 1, d + n)); };
  const btcText = (v) => fmt(v, v >= 100 ? 0 : v >= 1 ? 2 : 4);
  const yearsText = (a, b) => (b - a > 0.15 ? `${a.toFixed(1)}–${b.toFixed(1)}` : b.toFixed(1)) + ' 年';
  const shortAddr = (a) => a.length > 20 ? a.slice(0, 8) + '…' + a.slice(-6) : a;
  const ext = (href, text, cls = '') => el('a', { href, target: '_blank', rel: 'noopener noreferrer', class: cls, text });

  function prepActivity() {
    const A = S.activity, V = S.v = { span: 90, min: 0, shown: 20, topSpan: '365', topSort: 'tx' };
    V.recs = A.recent.map((r) => {
      const t = new Date(r[0]);
      return { t, day: lday(t), h: r[1], tx: r[2], addr: r[3], key: r[3] || 'tx:' + r[2], n: r[4], btc: r[5] / 1e8,
               yMin: (t - Date.parse(r[7] + 'T00:00:00Z')) / YEAR_MS, yMax: (t - Date.parse(r[6] + 'T00:00:00Z')) / YEAR_MS,
               mined: r[9] === r[4], someMined: r[9] > 0 };
    });
    V.through = new Date(A.through.ts);
    V.lastDay = lday(V.through);
    V.days = {};
    V.recs.forEach((r) => { const d = V.days[r.day] || (V.days[r.day] = { addrs: new Set(), txs: new Set(), btc: 0, recs: [] }); d.addrs.add(r.key); d.txs.add(r.tx); d.btc += r.btc; d.recs.push(r); });
  }
  const dayStat = (key) => { const d = S.v.days[key]; return d ? { addr: d.addrs.size, tx: d.txs.size, btc: d.btc } : { addr: 0, tx: 0, btc: 0 }; };
  function spanStat(nDays) {
    const lo = shiftDay(S.v.lastDay, -(nDays - 1)), addrs = new Set(), txs = new Set(); let btc = 0;
    S.v.recs.forEach((r) => { if (r.day >= lo) { addrs.add(r.key); txs.add(r.tx); btc += r.btc; } });
    return { addr: addrs.size, tx: txs.size, btc };
  }

  function renderHero() {
    const V = S.v, A = S.activity, box = $('#hero'), today = lday(new Date()), isToday = V.lastDay === today;
    const st = dayStat(V.lastDay), d = V.days[V.lastDay];
    const mins = Math.max(0, Math.round((Date.now() - V.through) / 60000));
    const ago = mins < 60 ? `${mins} 分钟前` : mins < 48 * 60 ? `${Math.round(mins / 60)} 小时前` : `${Math.round(mins / 1440)} 天前`;
    const ub = $('#updated'); ub.hidden = false;
    ub.replaceChildren(el('span', { class: 'dot' + (mins > 36 * 60 ? ' stale' : '') }), el('b', { text: `数据更新到 ${dayName(V.lastDay)} ${ltime(V.through)}` }),
      el('span', { class: 'ago', text: `（${ago}）` }),
      el('span', { class: 'more', text: `区块高度 ${fmt(A.through.height)} · 时区 ${Intl.DateTimeFormat().resolvedOptions().timeZone || '本地'}` }));
    const kids = [el('div', { class: 'day', text: isToday ? `今天 · ${dayName(V.lastDay)} · 截至 ${ltime(V.through)}` : `${dayName(V.lastDay)}（最新一天的数据，截至 ${ltime(V.through)}）` })];
    if (!st.addr) {
      kids.push(el('div', { class: 'big', text: '还没有老地址被激活' }));
    } else {
      kids.push(el('div', { class: 'big' }, [el('b', { text: fmt(st.addr) }), ' 个老地址被激活，共 ', el('b', { text: btcText(st.btc) }), ' BTC']));
      // 像快讯那样归并：金额相同、沉睡年数相近的地址合成一句
      const groups = {};
      d.recs.forEach((r) => { const k = `${Math.round(r.btc * 100)}|${Math.round((r.yMin + r.yMax) / 2)}`; const g = groups[k] || (groups[k] = { addrs: new Set(), btc: 0, each: r.btc, yMin: r.yMin, yMax: r.yMax, mined: true });
        g.addrs.add(r.key); g.btc += r.btc; g.yMin = Math.min(g.yMin, r.yMin); g.yMax = Math.max(g.yMax, r.yMax); g.mined = g.mined && r.mined; });
      const list = Object.values(groups).sort((a, b) => b.btc - a.btc), show = list.slice(0, 4), rest = list.slice(4);
      const ul = el('ul');
      show.forEach((g) => { const n = g.addrs.size;
        ul.append(el('li', {}, [el('b', { text: `${n} 个地址` }), ` · ${n > 1 ? '各 ' : ''}${btcText(g.each)} BTC · 沉睡${n > 1 ? '约 ' + Math.round((g.yMin + g.yMax) / 2) + ' 年' : ' ' + yearsText(g.yMin, g.yMax)}` + (g.mined ? ' · 早期挖矿所得' : '')])); });
      if (rest.length) { const addrs = new Set(); let btc = 0; rest.forEach((g) => { g.addrs.forEach((a) => addrs.add(a)); btc += g.btc; });
        ul.append(el('li', { class: 'muted', text: `另有 ${addrs.size} 个地址，共 ${btcText(btc)} BTC` })); }
      kids.push(ul);
    }
    // 放进过去一年里比一比（只陈述排位，不解释原因）
    const lo = shiftDay(V.lastDay, -364); let best = null, more = 0, active = 0;
    Object.entries(V.days).forEach(([k, v]) => { if (k < lo || k === V.lastDay) return; active++; if (v.addrs.size > st.addr) more++; if (!best || v.addrs.size > best[1]) best = [k, v.addrs.size]; });
    if (best) kids.push(el('div', { class: 'ctx', text: (st.addr ? `按被激活的地址数算，这一天在过去一年里排第 ${more + 1}。` : '') + `过去一年单日最多的是 ${dayName(best[0])}：${fmt(best[1])} 个地址。` + (isToday ? '今天还没过完，数字会继续变。' : '') }));
    box.replaceChildren(...kids);

    const tiles = $('#s-tiles'); tiles.replaceChildren();
    [[7, '近 7 天'], [30, '近 30 天'], [365, '近 1 年']].forEach(([n, label]) => { const x = spanStat(n);
      tiles.append(el('div', { class: 'tile' }, [el('div', { class: 'label', text: label }),
        el('div', { class: 'value' }, [fmt(x.addr), el('small', { text: ' 个老地址被激活' })]),
        el('div', { class: 'note', text: `共 ${btcText(x.btc)} BTC · ${fmt(x.tx)} 笔交易` })])); });
  }

  function renderSimpleChart() {
    // 用户要求把两个指标合在一张图里：柱子 = 地址数（左轴），折线 = BTC 数量（右轴）
    const V = S.v, c = colors(), keys = [];
    for (let i = V.span - 1; i >= 0; i--) keys.push(shiftDay(V.lastDay, -i));
    const last = keys.length - 1, cBar = c.s.p2pk, cLine = c.s.p2pkh;
    const o = baseOption(keys.map((k) => k.slice(5)));
    const axis = o.yAxis;
    o.yAxis = [
      { ...axis, name: '地址数（个）', nameTextStyle: { color: c.text2, align: 'left' }, minInterval: 1 },
      { ...axis, name: 'BTC', nameTextStyle: { color: c.text2, align: 'right' }, alignTicks: true, splitLine: { show: false },
        axisLabel: { color: c.text2, formatter: (v) => compact(v) } },
    ];
    const bars = bar('被激活的老地址', keys.map((k, i) => { const v = dayStat(k).addr; return i === last ? { value: v, itemStyle: { opacity: 0.45 } } : v; }), cBar);
    const ln = line('被动用的老币', keys.map((k) => Math.round(dayStat(k).btc * 1e4) / 1e4), cLine);
    ln.yAxisIndex = 1; ln.showSymbol = keys.length <= 31; ln.symbolSize = 5;
    o.series = [bars, ln];
    o.tooltip.axisPointer = { type: 'shadow' }; o.dataZoom = []; o.grid.bottom = 8; o.grid.top = 34; o.grid.right = 8;
    o.tooltip.formatter = (ps) => {
      const i = ps[0].dataIndex, st = dayStat(keys[i]);
      const row = (color, txt, name) => `<div><span style="display:inline-block;width:12px;border-top:2px solid ${color};vertical-align:middle;margin-right:6px"></span><b>${txt}</b> <span style="color:${c.text2}">${name}</span></div>`;
      return `<div style="color:${c.text2};margin-bottom:4px">${dayName(keys[i])}${i === last ? '（当天未结束）' : ''}</div>` +
        row(cBar, `${fmt(st.addr)} 个`, '被激活的老地址') + row(cLine, `${btcText(st.btc)} BTC`, '被动用的老币');
    };
    $('#s-chart-sub').textContent = '柱子是地址个数（看左边刻度），折线是 BTC 数量（看右边刻度）· 最右边浅色的一根是最新一天，还没过完';
    $('#s-legend').replaceChildren(legendKey(cBar, '被激活的老地址（个）'), legendKey(cLine, '被动用的老币（BTC）', 'ln'));
    draw('s-chart', o);
  }

  function renderRecords() {
    const V = S.v, box = $('#s-records'), list = V.recs.filter((r) => r.btc >= V.min), frag = [];
    $('#s-rec-sub').textContent = `一条记录 = 一个老地址在一笔交易里被转出的币。近 ${S.activity.recent_days} 天共 ${fmt(list.length)} 条，最新的在前。`;
    let cur = null, ul = null;
    list.slice(0, V.shown).forEach((r) => {
      if (r.day !== cur) { cur = r.day; const st = dayStat(cur);
        frag.push(el('div', { class: 'acts-day', text: `${dayName(cur)} · 当天共 ${fmt(st.addr)} 个地址 · ${btcText(st.btc)} BTC` })); ul = el('ul', { class: 'acts' }); frag.push(ul); }
      ul.append(el('li', {}, [
        el('span', { class: 't', text: ltime(r.t) }),
        el('div', {}, [
          r.addr ? ext(`https://mempool.space/address/${r.addr.split(',')[0]}`, shortAddr(r.addr), 'addr') : el('span', { class: 'addr muted', text: '（非标准脚本，没有地址）' }),
          el('div', { class: 'meta' }, [`沉睡 ${yearsText(r.yMin, r.yMax)}` + (r.mined ? ' · 早期挖矿所得' : '') + (r.n > 1 ? ` · ${r.n} 笔老币一起转出` : '') + ' · ', ext(`https://mempool.space/tx/${r.tx}`, '查看交易')]),
        ]),
        el('span', { class: 'amt' }, [btcText(r.btc), el('small', { text: ' BTC' })]),
      ]));
    });
    box.replaceChildren(...(frag.length ? frag : [el('p', { class: 'muted', text: '这段时间没有符合条件的记录。' })]));
    const more = $('#s-more'); more.hidden = list.length <= V.shown; more.textContent = `显示更多（还有 ${fmt(list.length - V.shown)} 条）`;
  }

  function renderTop() {
    const V = S.v, A = S.activity;
    if (!A.has_address) { $('#s-top-card').hidden = true; return; }
    const rows = (A.top[V.topSpan] || []).slice().sort((a, b) => V.topSort === 'tx' ? (b.tx - a.tx || b.btc - a.btc) : (b.btc - a.btc || b.tx - a.tx)).slice(0, 30);
    const yr = (t) => t.created_min.slice(0, 4) === t.created_max.slice(0, 4) ? t.created_min.slice(0, 4) + ' 年' : `${t.created_min.slice(0, 4)}–${t.created_max.slice(0, 4)} 年`;
    $('#s-top').replaceChildren(rows.length ? table(['#', '地址', '转出次数', '转出的老币（BTC）', '最近一次', '这些币的年代'],
      rows.map((t, i) => [i + 1, ext(`https://mempool.space/address/${t.address.split(',')[0]}`, shortAddr(t.address), 'mono'), fmt(t.tx), btcText(t.btc), dayName(lday(new Date(t.last))), yr(t)]), { left: [1] })
      : el('p', { class: 'muted', text: '这段时间没有老地址被激活。' }));
  }

  function renderYears() {
    const A = S.activity, ys = A.yearly.slice().reverse(), first = S.manifest.params.window_start.slice(0, 7), lastY = +A.through.ts.slice(0, 4);
    $('#s-year-sub').textContent = `按 UTC 年份统计，从 ${first} 开始；${lastY} 年还没过完。`;
    $('#s-years').replaceChildren(table(['年份', '被激活的老地址', '交易笔数', '转出的老币（BTC）'],
      ys.map((y) => [y.year + (y.year === lastY ? '（至今）' : y.year === +first.slice(0, 4) && first.slice(5) !== '01' ? `（${+first.slice(5)} 月起）` : ''), fmt(y.addresses), fmt(y.tx), btcText(y.btc)])));
  }

  function renderSimple() { renderHero(); renderSimpleChart(); renderRecords(); renderTop(); renderYears(); }

  function bindSimple() {
    const seg = (sel, attr, apply) => $$(`${sel} button`).forEach((b) => b.addEventListener('click', () => { $$(`${sel} button`).forEach((x) => x.classList.toggle('on', x === b)); apply(b.dataset[attr]); }));
    seg('#s-span', 'd', (v) => { S.v.span = +v; renderSimpleChart(); });
    seg('#s-min', 'min', (v) => { S.v.min = +v; S.v.shown = 20; renderRecords(); });
    seg('#s-top-span', 'p', (v) => { S.v.topSpan = v; renderTop(); });
    seg('#s-top-sort', 's', (v) => { S.v.topSort = v; renderTop(); });
    $('#s-more').addEventListener('click', () => { S.v.shown += 50; renderRecords(); });
    $('#s-rec-csv').addEventListener('click', () => { const a = el('a', { href: `${DATA}/csv/activations.csv`, download: 'activations.csv' }); document.body.append(a); a.click(); a.remove(); });
  }

  function setView(v) {
    S.view = v;
    $('#view-simple').hidden = v !== 'simple'; $('#view-detail').hidden = v !== 'detail';
    $$('#views button').forEach((b) => b.classList.toggle('on', b.dataset.view === v));
    if (v === 'detail') renderAll(); else renderSimple();
    Object.values(S.charts).forEach((c) => c.resize());
  }

  // ---------- 交互 ----------
  function renderAll() {
    renderTiles(); renderC1(); renderC2(); renderC3(); renderAnomaly(); renderEvents();
    $$('#range-presets button').forEach((b) => { const n = +b.dataset.range, len = S.series.months.length; b.classList.toggle('on', S.f.i1 === len - 1 && S.f.i0 === (n ? Math.max(0, len - n) : 0)); });
    $$('#win-presets button').forEach((b) => b.classList.toggle('on', +b.dataset.win === S.f.win));
    $('#range-from').value = S.series.months[S.f.i0].slice(0, 7);
    $('#range-to').value = S.series.months[S.f.i1].slice(0, 7);
    $$('.table-wrap[id$="-table"]').forEach((w) => { const id = w.id.replace('-table', ''); if (!w.hidden && S.tables[id] && id.startsWith('c')) showTable(id); });
  }
  function showTable(id) {
    const t = S.tables[id], w = document.getElementById(id + '-table');
    w.replaceChildren(table(t.header, t.rows.map((r) => r.map((v) => typeof v === 'number' ? (Number.isInteger(v) ? fmt(v) : (Math.abs(v) < 1 ? v.toPrecision(4) : fmt(v, 4))) : v))));
  }
  function bind() {
    const ms = S.series.months, idx = (ym) => ms.findIndex((m) => m.slice(0, 7) === ym);
    $$('#range-presets button').forEach((b) => b.addEventListener('click', () => { const n = +b.dataset.range; S.f.i1 = ms.length - 1; S.f.i0 = n ? Math.max(0, ms.length - n) : 0; renderAll(); }));
    $$('#win-presets button').forEach((b) => b.addEventListener('click', () => { S.f.win = +b.dataset.win; renderAll(); }));
    const from = $('#range-from'), to = $('#range-to');
    from.min = to.min = ms[0].slice(0, 7); from.max = to.max = ms[ms.length - 1].slice(0, 7);
    from.addEventListener('change', () => { const i = idx(from.value); if (i >= 0) { S.f.i0 = Math.min(i, S.f.i1); renderAll(); } });
    to.addEventListener('change', () => { const i = idx(to.value); if (i >= 0) { S.f.i1 = Math.max(i, S.f.i0); renderAll(); } });
    $('#f-cls').addEventListener('change', (e) => { S.f.cls = e.target.value; renderAll(); });
    $('#f-metric').addEventListener('change', (e) => { S.f.metric = e.target.value; renderAll(); });
    $$('[data-table]').forEach((b) => b.addEventListener('click', () => { const w = document.getElementById(b.dataset.table + '-table'); w.hidden = !w.hidden; if (!w.hidden) showTable(b.dataset.table); }));
    $$('[data-csv]').forEach((b) => b.addEventListener('click', () => { const t = S.tables[b.dataset.csv]; if (t) downloadCSV(`${t.name}_${S.manifest.params.as_of}.csv`, t.header, t.rows); }));
    $$('[data-reset]').forEach((b) => b.addEventListener('click', () => Object.entries(S.charts).forEach(([id, ch]) => { if (id.startsWith(b.dataset.reset)) ch.dispatchAction({ type: 'dataZoom', start: 0, end: 100 }); })));
    $$('#ev-tabs button').forEach((b) => b.addEventListener('click', () => { S.evTab = b.dataset.tab; $$('#ev-tabs button').forEach((x) => x.classList.toggle('on', x === b)); renderEvents(); }));
    $('#tx-form').addEventListener('submit', (e) => { e.preventDefault(); lookup($('#tx-input').value); });
    window.addEventListener('resize', () => Object.values(S.charts).forEach((c) => c.resize()));
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => setView(S.view));
    $$('#views button').forEach((b) => b.addEventListener('click', () => { history.replaceState(null, '', b.dataset.view === 'detail' ? '#detail' : location.pathname + location.search); setView(b.dataset.view); }));
  }

  async function init() {
    try {
      [S.manifest, S.series, S.anomaly, S.events] = await Promise.all(['manifest.json', 'series.json', 'anomaly.json', 'events.json'].map(getJSON));
    } catch (e) {
      $('#empty').hidden = false;
      $('#empty-reason').textContent = `未能读取 ${DATA}/manifest.json 等数据文件（${e.message}）。如果是直接双击打开的 HTML，请改用 python -m btcew serve 通过本地服务访问。`;
      return;
    }
    // 概览数据（激活记录）是后来加的；旧数据目录里没有时，只显示详细数据
    S.activity = await getJSON('activity.json').catch(() => null);
    S.f.i1 = S.series.months.length - 1;
    $('#app').hidden = false;
    renderProvenance(); renderBanners(); renderRepro(); bind();
    if (S.activity) { prepActivity(); bindSimple(); $('#views').hidden = false; }
    setView(!S.activity || qs.get('tx') || location.hash === '#detail' ? 'detail' : 'simple');
    if (qs.get('tx')) lookup(qs.get('tx'));
  }
  init();
})();
