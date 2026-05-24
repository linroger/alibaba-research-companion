/* ============================================================================
   All interactive charts and visualizations.
   Mix of Chart.js (for bar/line/area) and hand-rolled SVG/Canvas (for
   bespoke visualizations like waterfall, heat-map, sensitivity, segment
   playground, DCF simulator).
   ============================================================================ */

(function () {
  'use strict';
  const D = window.BABA;
  const F = window.fmt;

  // ----- Chart.js global defaults ----------------------------------------
  if (window.Chart) {
    Chart.defaults.font.family = "'Inter', -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = '#5a5a62';
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.boxWidth = 8;
    Chart.defaults.plugins.legend.labels.boxHeight = 8;
    Chart.defaults.plugins.legend.labels.padding = 16;
    Chart.defaults.plugins.legend.position = 'bottom';
    Chart.defaults.responsive = true;
    Chart.defaults.maintainAspectRatio = false;
    Chart.defaults.elements.line.tension = 0.3;
    Chart.defaults.elements.line.borderWidth = 2.5;
    Chart.defaults.elements.point.radius = 0;
    Chart.defaults.elements.point.hoverRadius = 5;
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(26, 26, 28, 0.96)';
    Chart.defaults.plugins.tooltip.titleColor = '#fff';
    Chart.defaults.plugins.tooltip.titleFont = { weight: '700', size: 12 };
    Chart.defaults.plugins.tooltip.bodyColor = '#e8e5dd';
    Chart.defaults.plugins.tooltip.bodyFont = { size: 12 };
    Chart.defaults.plugins.tooltip.padding = 12;
    Chart.defaults.plugins.tooltip.cornerRadius = 6;
    Chart.defaults.plugins.tooltip.displayColors = true;
    Chart.defaults.plugins.tooltip.boxPadding = 4;
  }

  // Color palette
  const C = {
    primary: '#1f4e7a',
    accent: '#b8460e',
    accent2: '#7a3013',
    pos: '#2d6a3e',
    neg: '#8b2421',
    neutral: '#4a5c7a',
    c1: '#1f4e7a', c2: '#b8460e', c3: '#2d6a3e', c4: '#7a3a8a',
    c5: '#c89020', c6: '#4a5c7a', c7: '#8b2421', c8: '#5a7858',
    grid: '#e8e5dd',
    gridDark: '#2c2c30',
    ink: '#1a1a1c',
    inkLight: '#e8e5dd',
  };

  // Helper: hex with alpha
  function hexA(hex, a) {
    const r = parseInt(hex.slice(1,3),16), g=parseInt(hex.slice(3,5),16), b=parseInt(hex.slice(5,7),16);
    return `rgba(${r},${g},${b},${a})`;
  }
  // Helper: wrap host
  function mountCanvas(hostId) {
    const host = document.getElementById(hostId);
    if (!host) return null;
    host.innerHTML = '';
    const c = document.createElement('canvas');
    host.appendChild(c);
    return c;
  }
  // Detect dark sections so charts can flip colors
  function isDark(hostId) {
    const el = document.getElementById(hostId);
    if (!el) return false;
    return !!el.closest('.section-dark');
  }

  // ----- CHART 1: Revenue + Margins (line + bar) -------------------------
  let revChart;
  function buildRevChart(mode) {
    const c = mountCanvas('chartRevMargin');
    if (!c) return;
    const dark = isDark('chartRevMargin');
    const ds = [{
      type: 'bar',
      label: 'Revenue (CNY bn)',
      data: D.revenue.map(v => v / 1000),
      backgroundColor: D.years.map(y => y.endsWith('E') ? hexA(C.primary, 0.45) : hexA(C.primary, 0.75)),
      borderColor: C.primary,
      borderWidth: 0,
      yAxisID: 'y',
      borderRadius: 3,
      categoryPercentage: 0.9,
      barPercentage: 0.9,
    }];
    if (mode === 'all' || mode === 'gross') {
      ds.push({
        type: 'line',
        label: 'Gross margin %',
        data: D.grossMargin.map(v => v * 100),
        borderColor: C.c5,
        backgroundColor: hexA(C.c5, 0.05),
        yAxisID: 'y1',
        borderWidth: 2.5,
        pointRadius: 0,
        tension: 0.3,
      });
    }
    if (mode === 'all' || mode === 'ebit') {
      ds.push({
        type: 'line',
        label: 'EBIT margin %',
        data: D.ebitMargin.map(v => v * 100),
        borderColor: C.accent,
        backgroundColor: hexA(C.accent, 0.05),
        yAxisID: 'y1',
        borderWidth: 2.5,
        pointRadius: 0,
        tension: 0.3,
      });
    }
    if (mode === 'all') {
      ds.push({
        type: 'line',
        label: 'Net margin %',
        data: D.netMargin.map(v => v * 100),
        borderColor: C.c3,
        backgroundColor: hexA(C.c3, 0.05),
        yAxisID: 'y1',
        borderWidth: 2.5,
        pointRadius: 0,
        tension: 0.3,
      });
    }

    if (revChart) revChart.destroy();
    revChart = new Chart(c, {
      type: 'bar',
      data: { labels: D.years, datasets: ds },
      options: {
        scales: {
          x: { grid: { display: false }, ticks: { color: dark ? C.inkLight : '#8a8a95', font: { size: 10 } } },
          y: { position: 'left', title: { display: true, text: 'Revenue (CNY bn)', color: dark ? C.inkLight : '#5a5a62' }, grid: { color: dark ? C.gridDark : C.grid, drawBorder: false }, ticks: { color: dark ? C.inkLight : '#5a5a62' } },
          y1: { position: 'right', title: { display: true, text: 'Margin (%)', color: dark ? C.inkLight : '#5a5a62' }, grid: { display: false }, ticks: { color: dark ? C.inkLight : '#5a5a62', callback: v => v.toFixed(0) + '%' } },
        },
        plugins: {
          legend: { labels: { color: dark ? C.inkLight : '#5a5a62' } },
          tooltip: {
            callbacks: {
              label: ctx => {
                const v = ctx.parsed.y;
                if (ctx.dataset.yAxisID === 'y1') return `${ctx.dataset.label}: ${v.toFixed(1)}%`;
                return `${ctx.dataset.label}: ¥${v.toFixed(0)}bn`;
              }
            }
          }
        }
      }
    });
  }
  buildRevChart('all');

  // ----- CHART 2: Income statement waterfall (FY25A) ---------------------
  (function () {
    const c = mountCanvas('chartIncomeWaterfall');
    if (!c) return;
    // Build waterfall: start at revenue, subtract COGS to get GP, subtract opex to get EBIT, etc.
    const steps = [
      { label_en: 'Revenue', label_cn: '收入', val: 996, type: 'start' },
      { label_en: 'Cost of revenue', label_cn: '营业成本', val: -598, type: 'neg' },
      { label_en: 'Gross profit', label_cn: '毛利润', val: 398, type: 'subtotal' },
      { label_en: 'S&M', label_cn: '销售营销', val: -130, type: 'neg' },
      { label_en: 'Product dev', label_cn: '产品开发', val: -55, type: 'neg' },
      { label_en: 'G&A + other', label_cn: '管理 + 其他', val: -35, type: 'neg' },
      { label_en: 'EBIT', label_cn: 'EBIT', val: 179, type: 'subtotal' },
      { label_en: 'Interest & other', label_cn: '利息及其他', val: 38, type: 'pos' },
      { label_en: 'Tax', label_cn: '所得税', val: -47, type: 'neg' },
      { label_en: 'Minority interest', label_cn: '少数股东', val: -3, type: 'neg' },
      { label_en: 'Net income', label_cn: '净利润', val: 130, type: 'total' },
    ];

    let running = 0;
    const floors = []; const tops = []; const colors = []; const labels = [];
    steps.forEach((s, i) => {
      if (s.type === 'start' || s.type === 'subtotal' || s.type === 'total') {
        floors.push([0, s.val]);
        colors.push(s.type === 'total' ? C.ink : (s.type === 'subtotal' ? C.primary : C.primary));
        running = s.val;
      } else if (s.type === 'neg') {
        floors.push([running + s.val, running]);
        colors.push(C.neg);
        running = running + s.val;
      } else {
        floors.push([running, running + s.val]);
        colors.push(C.pos);
        running = running + s.val;
      }
      labels.push(s);
    });

    const ds = [{
      label: 'Income walk',
      data: floors,
      backgroundColor: colors,
      borderColor: colors,
      borderWidth: 0,
      borderRadius: 3,
      barPercentage: 0.65,
    }];

    new Chart(c, {
      type: 'bar',
      data: {
        labels: labels.map(s => s.label_en),
        datasets: ds,
      },
      options: {
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: items => {
                const i = items[0].dataIndex;
                const lang = document.body.getAttribute('data-lang');
                return lang === 'cn' ? labels[i].label_cn : labels[i].label_en;
              },
              label: ctx => {
                const v = labels[ctx.dataIndex].val;
                return (v >= 0 ? '+' : '') + 'CNY ' + v + ' bn';
              }
            }
          }
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a5a62', font: { size: 10 } } },
          y: { grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => '¥' + v + 'bn' } }
        },
        animation: { duration: 600 }
      }
    });

    // Re-render labels on lang change
    window.addEventListener('langChange', e => {
      const ch = Chart.getChart(c);
      if (!ch) return;
      const lang = e.detail.lang;
      ch.data.labels = labels.map(s => lang === 'cn' ? s.label_cn : s.label_en);
      ch.update();
    });
  })();

  // ----- CHART 3: Balance sheet evolution (stacked area) -----------------
  (function () {
    const c = mountCanvas('chartBalance');
    if (!c) return;
    const years = D.years;
    // Cap historical at FY27E for visual clarity
    const lim = years.indexOf('FY27E') + 1;
    const yrs = years.slice(0, lim);
    const datasets = [
      { label: 'Cash & ST investments', data: D.cashEquiv.slice(0, lim).map((v, i) => (v + D.stInvestments[i]) / 1000), backgroundColor: hexA(C.c5, 0.7), borderColor: C.c5, type: 'line', fill: true, stack: 'a' },
      { label: 'Other assets', data: D.totalAssets.slice(0, lim).map((v, i) => (v - D.cashEquiv[i] - D.stInvestments[i]) / 1000), backgroundColor: hexA(C.primary, 0.7), borderColor: C.primary, type: 'line', fill: true, stack: 'a' },
      { label: 'Total debt', data: D.totalDebt.slice(0, lim).map(v => -v / 1000), backgroundColor: hexA(C.neg, 0.7), borderColor: C.neg, type: 'line', fill: true, stack: 'b' },
      { label: 'Other liabilities', data: D.totalAssets.slice(0, lim).map((v, i) => -(v - D.totalDebt[i] - D.totalEquity[i]) / 1000), backgroundColor: hexA(C.c6, 0.7), borderColor: C.c6, type: 'line', fill: true, stack: 'b' },
      { label: 'Equity', data: D.totalEquity.slice(0, lim).map(v => -v / 1000), backgroundColor: hexA(C.c3, 0.7), borderColor: C.c3, type: 'line', fill: true, stack: 'b' },
    ];

    new Chart(c, {
      type: 'line',
      data: { labels: yrs, datasets },
      options: {
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a5a62', font: { size: 10 } } },
          y: { stacked: true, grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => '¥' + Math.abs(v) + 'bn' } },
        },
        plugins: {
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.dataset.label}: ¥${Math.abs(ctx.parsed.y).toFixed(0)}bn`
            }
          }
        }
      }
    });
  })();

  // ----- CHART 4: Cash flow composition (bars + line) ---------------------
  // Shows all three cash flow categories — operating (green), investing (orange),
  // financing (purple) — as grouped bars, with the free cash flow line overlaid.
  (function () {
    const c = mountCanvas('chartCashFlow');
    if (!c) return;
    const start = D.years.indexOf('FY18A');
    const end = D.years.indexOf('FY30E') + 1;
    const yrs = D.years.slice(start, end);
    const purple = '#7c4dff';
    new Chart(c, {
      type: 'bar',
      data: {
        labels: yrs,
        datasets: [
          { label: 'CFO (operating)',  data: D.cfo.slice(start, end).map(v => v / 1000), backgroundColor: hexA(C.c3, 0.82),  borderRadius: 3, categoryPercentage: 0.78, barPercentage: 0.95 },
          { label: 'CFI (investing)',  data: D.cfi.slice(start, end).map(v => v / 1000), backgroundColor: hexA(C.c2, 0.82),  borderRadius: 3, categoryPercentage: 0.78, barPercentage: 0.95 },
          { label: 'CFF (financing)',  data: D.cff.slice(start, end).map(v => v / 1000), backgroundColor: hexA(purple, 0.82), borderRadius: 3, categoryPercentage: 0.78, barPercentage: 0.95 },
          { label: 'Free cash flow',   type: 'line', data: D.fcf.slice(start, end).map(v => v / 1000), borderColor: C.ink, backgroundColor: hexA(C.ink, 0.05), borderWidth: 3, pointRadius: 4, pointBackgroundColor: '#fff', pointBorderColor: C.ink, pointBorderWidth: 2, tension: 0.25 },
        ]
      },
      options: {
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a5a62', font: { size: 10 } } },
          y: { grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => '¥' + v + 'bn' } }
        },
        plugins: {
          legend: { position: 'top', labels: { boxWidth: 12, padding: 10, font: { size: 11 } } },
          tooltip: {
            callbacks: { label: ctx => `${ctx.dataset.label}: ¥${ctx.parsed.y.toFixed(0)}bn` }
          }
        }
      }
    });
  })();

  // ----- CHART 5: Three-statement linkage diagram (custom SVG) -----------
  (function () {
    const host = document.getElementById('linkageDiagram');
    if (!host) return;
    host.innerHTML = '';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 900 360');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    svg.style.width = '100%';
    svg.style.height = '360px';

    const boxes = [
      { x: 60,  y: 70,  w: 220, h: 110, t1: 'Income Statement', t1c: '利润表', t2: 'Revenue → Net Income', t2c: '收入 → 净利润', color: C.primary },
      { x: 60,  y: 220, w: 220, h: 110, t1: 'Cash Flow Stmt', t1c: '现金流量表', t2: 'CFO − Capex = FCF', t2c: 'CFO − 资本开支 = FCF', color: C.c3 },
      { x: 620, y: 145, w: 220, h: 110, t1: 'Balance Sheet', t1c: '资产负债表', t2: 'Assets = Liab + Equity', t2c: '资产 = 负债 + 权益', color: C.accent },
    ];
    // Draw boxes
    boxes.forEach(b => {
      const r = document.createElementNS('http://www.w3.org/2000/svg','rect');
      r.setAttribute('x', b.x); r.setAttribute('y', b.y); r.setAttribute('width', b.w); r.setAttribute('height', b.h);
      r.setAttribute('rx', 10); r.setAttribute('fill', '#fff'); r.setAttribute('stroke', b.color); r.setAttribute('stroke-width', 2);
      svg.appendChild(r);

      const t1 = document.createElementNS('http://www.w3.org/2000/svg','text');
      t1.setAttribute('x', b.x + b.w/2); t1.setAttribute('y', b.y + 35); t1.setAttribute('text-anchor','middle');
      t1.setAttribute('fill', b.color); t1.setAttribute('font-weight', '700'); t1.setAttribute('font-size', '15');
      t1.setAttribute('font-family', 'Inter, sans-serif');
      t1.textContent = b.t1; t1.setAttribute('data-en', b.t1); t1.setAttribute('data-cn', b.t1c);
      svg.appendChild(t1);

      const t2 = document.createElementNS('http://www.w3.org/2000/svg','text');
      t2.setAttribute('x', b.x + b.w/2); t2.setAttribute('y', b.y + 65); t2.setAttribute('text-anchor','middle');
      t2.setAttribute('fill', '#5a5a62'); t2.setAttribute('font-size', '12');
      t2.setAttribute('font-family', 'JetBrains Mono, monospace');
      t2.textContent = b.t2; t2.setAttribute('data-en', b.t2); t2.setAttribute('data-cn', b.t2c);
      svg.appendChild(t2);
    });

    // Arrow defs
    const defs = document.createElementNS('http://www.w3.org/2000/svg','defs');
    ['arrA','arrB','arrC'].forEach((id,i)=>{
      const m = document.createElementNS('http://www.w3.org/2000/svg','marker');
      m.setAttribute('id', id); m.setAttribute('viewBox','0 0 10 10'); m.setAttribute('refX','8'); m.setAttribute('refY','5');
      m.setAttribute('markerWidth','6'); m.setAttribute('markerHeight','6'); m.setAttribute('orient','auto-start-reverse');
      const p = document.createElementNS('http://www.w3.org/2000/svg','path');
      p.setAttribute('d','M 0 0 L 10 5 L 0 10 z'); p.setAttribute('fill', [C.primary, C.c3, C.accent][i]);
      m.appendChild(p); defs.appendChild(m);
    });
    svg.appendChild(defs);

    const links = [
      { from: boxes[0], to: boxes[2], label_en: 'Net income → Retained Earnings', label_cn: '净利润 → 留存收益', color: C.primary, marker: 'arrA' },
      { from: boxes[0], to: boxes[1], label_en: 'Net income → top of CFO', label_cn: '净利润 → CFO 起点', color: C.primary, marker: 'arrA', dir: 'down' },
      { from: boxes[1], to: boxes[2], label_en: 'Δ cash → BS cash line', label_cn: '现金变动 → 资产负债表现金', color: C.c3, marker: 'arrB' },
    ];

    // Link 1: Income → Balance (top)
    const l1 = document.createElementNS('http://www.w3.org/2000/svg','path');
    l1.setAttribute('d', 'M 280 110 Q 450 75 620 165');
    l1.setAttribute('stroke', C.primary); l1.setAttribute('stroke-width', 2); l1.setAttribute('fill','none');
    l1.setAttribute('marker-end','url(#arrA)');
    svg.appendChild(l1);
    const l1lab = document.createElementNS('http://www.w3.org/2000/svg','text');
    l1lab.setAttribute('x',450); l1lab.setAttribute('y',65); l1lab.setAttribute('text-anchor','middle');
    l1lab.setAttribute('fill', C.primary); l1lab.setAttribute('font-size','11'); l1lab.setAttribute('font-weight','600');
    l1lab.textContent = 'Net income → Retained earnings'; l1lab.setAttribute('data-en','Net income → Retained earnings'); l1lab.setAttribute('data-cn','净利润 → 留存收益');
    svg.appendChild(l1lab);

    // Link 2: Income → CashFlow (down)
    const l2 = document.createElementNS('http://www.w3.org/2000/svg','path');
    l2.setAttribute('d', 'M 170 180 L 170 220'); l2.setAttribute('stroke', C.primary); l2.setAttribute('stroke-width', 2);
    l2.setAttribute('fill','none'); l2.setAttribute('marker-end','url(#arrA)');
    svg.appendChild(l2);
    const l2lab = document.createElementNS('http://www.w3.org/2000/svg','text');
    l2lab.setAttribute('x',190); l2lab.setAttribute('y',205); l2lab.setAttribute('fill', C.primary); l2lab.setAttribute('font-size','11'); l2lab.setAttribute('font-weight','600');
    l2lab.textContent = 'NI → CFO top'; l2lab.setAttribute('data-en','NI → CFO top'); l2lab.setAttribute('data-cn','净利润 → CFO');
    svg.appendChild(l2lab);

    // Link 3: CashFlow → Balance (right)
    const l3 = document.createElementNS('http://www.w3.org/2000/svg','path');
    l3.setAttribute('d', 'M 280 275 Q 450 290 620 235');
    l3.setAttribute('stroke', C.c3); l3.setAttribute('stroke-width', 2); l3.setAttribute('fill','none');
    l3.setAttribute('marker-end','url(#arrB)');
    svg.appendChild(l3);
    const l3lab = document.createElementNS('http://www.w3.org/2000/svg','text');
    l3lab.setAttribute('x',450); l3lab.setAttribute('y',300); l3lab.setAttribute('text-anchor','middle');
    l3lab.setAttribute('fill', C.c3); l3lab.setAttribute('font-size','11'); l3lab.setAttribute('font-weight','600');
    l3lab.textContent = 'Δ cash → BS cash line'; l3lab.setAttribute('data-en','Δ cash → BS cash line'); l3lab.setAttribute('data-cn','现金变动 → 资产负债表现金');
    svg.appendChild(l3lab);

    // Link 4: Balance → Income (down right, depreciation)
    const l4 = document.createElementNS('http://www.w3.org/2000/svg','path');
    l4.setAttribute('d', 'M 730 145 Q 770 60 290 90');
    l4.setAttribute('stroke', C.accent); l4.setAttribute('stroke-width', 1.5); l4.setAttribute('fill','none');
    l4.setAttribute('stroke-dasharray','5,4'); l4.setAttribute('marker-end','url(#arrC)');
    svg.appendChild(l4);
    const l4lab = document.createElementNS('http://www.w3.org/2000/svg','text');
    l4lab.setAttribute('x',490); l4lab.setAttribute('y',50); l4lab.setAttribute('text-anchor','middle');
    l4lab.setAttribute('fill', C.accent); l4lab.setAttribute('font-size','11'); l4lab.setAttribute('font-weight','600');
    l4lab.textContent = 'PP&E → Depreciation expense'; l4lab.setAttribute('data-en','PP&E → Depreciation'); l4lab.setAttribute('data-cn','PP&E → 折旧');
    svg.appendChild(l4lab);

    host.appendChild(svg);

    // Language swap
    function applyLang(lang) {
      host.querySelectorAll('[data-en]').forEach(t => {
        t.textContent = (lang === 'cn') ? t.getAttribute('data-cn') : t.getAttribute('data-en');
      });
    }
    window.addEventListener('langChange', e => applyLang(e.detail.lang));
    applyLang(document.body.getAttribute('data-lang') || 'en');
  })();

  // ----- CHART 6: Ratios explorer ----------------------------------------
  let ratiosChart;
  function buildRatiosChart(metric) {
    const c = mountCanvas('chartRatios');
    if (!c) return;
    const dark = isDark('chartRatios');
    let labels, data, format;
    if (metric === 'roe') { labels = D.years; data = D.roe.map(v => v == null ? null : v * 100); format = 'pct'; }
    else if (metric === 'roic') { labels = D.years; data = D.roic.map(v => v == null ? null : v * 100); format = 'pct'; }
    else if (metric === 'roa') { labels = D.years; data = D.roa.map(v => v == null ? null : v * 100); format = 'pct'; }
    else if (metric === 'grossMargin') { labels = D.years; data = D.grossMargin.map(v => v * 100); format = 'pct'; }
    else if (metric === 'ebitMargin') { labels = D.years; data = D.ebitMargin.map(v => v * 100); format = 'pct'; }
    else if (metric === 'netMargin') { labels = D.years; data = D.netMargin.map(v => v * 100); format = 'pct'; }
    else if (metric === 'fcfMargin') { labels = D.years; data = D.fcfMargin.map(v => v * 100); format = 'pct'; }

    if (ratiosChart) ratiosChart.destroy();
    ratiosChart = new Chart(c, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: metric.toUpperCase(),
          data: data,
          borderColor: C.c5,
          backgroundColor: hexA(C.c5, 0.12),
          borderWidth: 3,
          pointRadius: 3,
          pointBackgroundColor: C.c5,
          fill: true,
          tension: 0.3
        }]
      },
      options: {
        scales: {
          x: { grid: { color: hexA(C.inkLight, 0.08) }, ticks: { color: dark ? C.inkLight : '#5a5a62', font: { size: 10 } } },
          y: {
            grid: { color: dark ? hexA(C.inkLight, 0.08) : C.grid },
            ticks: { color: dark ? C.inkLight : '#5a5a62', callback: v => v.toFixed(1) + '%' }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ctx => `${ctx.parsed.y == null ? '—' : ctx.parsed.y.toFixed(1) + '%'}` } }
        }
      }
    });
  }
  buildRatiosChart('roe');

  // ----- CHART 7: DuPont decomposition (lines) ----------------------------
  (function () {
    const c = mountCanvas('chartDupont');
    if (!c) return;
    new Chart(c, {
      type: 'line',
      data: {
        labels: D.years,
        datasets: [
          { label: 'Net margin (NPM)', data: D.dupontNPM.map(v => v == null ? null : v * 100), borderColor: C.accent, backgroundColor: 'transparent', borderWidth: 2.5, pointRadius: 0, yAxisID: 'y' },
          { label: 'Asset turnover (ATO)', data: D.dupontATO.map(v => v == null ? null : v), borderColor: C.c3, backgroundColor: 'transparent', borderWidth: 2.5, pointRadius: 0, yAxisID: 'y1' },
          { label: 'Equity multiplier (EM)', data: D.dupontEM.map(v => v == null ? null : v), borderColor: C.c4, backgroundColor: 'transparent', borderWidth: 2.5, pointRadius: 0, yAxisID: 'y1' },
          { label: 'ROE (= NPM × ATO × EM)', data: D.roe.map(v => v == null ? null : v * 100), borderColor: C.ink, borderWidth: 3, pointRadius: 4, pointBackgroundColor: '#fff', pointBorderColor: C.ink, pointBorderWidth: 2, backgroundColor: 'transparent', yAxisID: 'y' },
        ]
      },
      options: {
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a5a62', font: { size: 10 } } },
          y: { position: 'left', title: { display: true, text: 'Margin / ROE %' }, grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => v.toFixed(0) + '%' } },
          y1: { position: 'right', title: { display: true, text: 'Turnover / Multiplier (×)' }, grid: { display: false }, ticks: { color: '#5a5a62', callback: v => v.toFixed(1) + '×' } }
        }
      }
    });
  })();

  // ----- CHART 8: Segment build playground -------------------------------
  (function () {
    const playground = document.getElementById('segPlayground');
    if (!playground) return;
    // Default segment growth assumptions (FY26-FY27)
    // Per-segment growth ceilings reflect realistic bull-case envelopes:
    //   Cloud +80% (¥380bn AI capex commitment + Tongyi/inference demand)
    //   AIDC  +60% (Lazada re-accel possible but recent prints decelerated to +12%)
    //   LSG/Cainiao +50% (scaling businesses with optionality)
    //   TT/DME/Others +25% (mature segments — anything higher is unrealistic)
    const segs = [
      { key: 'tt', label_en: 'Taobao & Tmall', label_cn: '淘宝天猫', base: 446010, growthDefault: 5, min: -10, max: 25, color: C.primary },
      { key: 'aidc', label_en: 'AIDC', label_cn: 'AIDC', base: 132402, growthDefault: 20, min: -20, max: 60, color: C.accent },
      { key: 'cloud', label_en: 'Cloud Intel', label_cn: '云智能', base: 118152, growthDefault: 20, min: -10, max: 80, color: C.c3 },
      { key: 'cainiao', label_en: 'Cainiao', label_cn: '菜鸟', base: 105796, growthDefault: 12, min: -10, max: 50, color: C.c4 },
      { key: 'lsg', label_en: 'Local Services', label_cn: '本地生活', base: 67806, growthDefault: 18, min: -10, max: 50, color: C.c5 },
      { key: 'dme', label_en: 'DME', label_cn: '数字媒体', base: 21670, growthDefault: 4, min: -20, max: 25, color: C.c6 },
      { key: 'others', label_en: 'Others', label_cn: '其他', base: 104511, growthDefault: 5, min: -20, max: 25, color: C.c7 },
    ];
    const state = {};
    segs.forEach(s => state[s.key] = s.growthDefault);

    const html = `
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.6rem;">
        ${segs.map(s => `
          <div class="chart-controls" style="margin:0; flex-wrap:wrap;">
            <label style="min-width:90px; color:${s.color};">${s.label_en}</label>
            <span class="lang-cn" style="display:none;">${s.label_cn}</span>
            <input type="range" data-seg="${s.key}" min="${s.min}" max="${s.max}" value="${s.growthDefault}" step="0.5" title="${s.label_en}: ${s.min}% to +${s.max}%">
            <span class="val" data-seg-val="${s.key}">+${s.growthDefault}%</span>
          </div>
        `).join('')}
      </div>
      <div class="calc-output" style="margin-top:1rem;">
        <div class="calc-out-cell"><div class="calc-out-label"><span class="lang-en inline">FY26E Revenue</span><span class="lang-cn inline">FY26E 收入</span></div><div class="calc-out-value" id="fy26Rev">CNY 1,071 bn</div></div>
        <div class="calc-out-cell"><div class="calc-out-label"><span class="lang-en inline">YoY %</span><span class="lang-cn inline">同比 %</span></div><div class="calc-out-value accent" id="fy26YoY">+7.5%</div></div>
        <div class="calc-out-cell"><div class="calc-out-label"><span class="lang-en inline">Largest contributor</span><span class="lang-cn inline">最大贡献</span></div><div class="calc-out-value" id="fy26Top" style="font-size:1.4rem;">TT</div></div>
      </div>
    `;
    playground.innerHTML = html;

    // Build chart first so we can hold a direct reference. The previous version
    // tried Chart.getChart('chartSegBuild'), but mountCanvas creates an unnamed
    // <canvas> inside the host div, so that lookup returned undefined and the
    // sliders never updated the chart.
    let segChart = null;
    const c = mountCanvas('chartSegBuild');
    if (c) {
      segChart = new Chart(c, {
        type: 'bar',
        data: {
          labels: segs.map(s => s.label_en),
          datasets: [
            { label: 'FY25A', data: segs.map(s => s.base / 1000), backgroundColor: hexA('#8a8a95', 0.5), borderRadius: 4, borderSkipped: false },
            { label: 'FY26E (your inputs)', data: segs.map(s => s.base * (1 + s.growthDefault / 100) / 1000), backgroundColor: segs.map(s => s.color), borderRadius: 4, borderSkipped: false },
          ]
        },
        options: {
          animation: { duration: 250 },
          scales: {
            x: { grid: { display: false }, ticks: { color: '#5a5a62', font: { size: 10 } } },
            y: { grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => '¥' + v + 'bn' } }
          },
          plugins: {
            tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ¥${ctx.parsed.y.toFixed(0)}bn` } }
          }
        }
      });
    }

    function recompute() {
      const fy25total = segs.reduce((s, x) => s + x.base, 0);
      let fy26total = 0;
      const segVals = segs.map(s => {
        const v = s.base * (1 + state[s.key] / 100);
        fy26total += v;
        return { ...s, fy26: v, delta: v - s.base };
      });
      const yoy = (fy26total / fy25total - 1) * 100;
      const top = segVals.slice().sort((a, b) => b.delta - a.delta)[0];

      document.getElementById('fy26Rev').textContent = 'CNY ' + (fy26total / 1000).toFixed(0) + ' bn';
      const yoyEl = document.getElementById('fy26YoY');
      yoyEl.textContent = (yoy >= 0 ? '+' : '') + yoy.toFixed(1) + '%';
      yoyEl.classList.remove('accent');
      yoyEl.style.color = yoy >= 7 ? '#c89020' : yoy >= 3 ? '#1f7a3a' : '#b03030';
      document.getElementById('fy26Top').textContent = top.label_en + ' (+' + (top.delta/1000).toFixed(0) + ' bn)';

      if (segChart) {
        segChart.data.datasets[0].data = segs.map(s => s.base / 1000);
        segChart.data.datasets[1].data = segVals.map(s => s.fy26 / 1000);
        segChart.update('none');
      }
    }

    // Hook up sliders — both 'input' (live drag) and 'change' (final value)
    playground.querySelectorAll('input[type=range]').forEach(slider => {
      const handler = () => {
        const key = slider.getAttribute('data-seg');
        const val = parseFloat(slider.value);
        state[key] = val;
        const valEl = document.querySelector(`[data-seg-val="${key}"]`);
        if (valEl) valEl.textContent = (val >= 0 ? '+' : '') + val + '%';
        recompute();
      };
      slider.addEventListener('input', handler);
      slider.addEventListener('change', handler);
    });

    recompute();
  })();

  // ----- DCF Calculator (interactive) ------------------------------------
  (function () {
    const host = document.getElementById('dcfCalculator');
    if (!host) return;
    const state = {
      wacc: 11.06,
      g: 2.5,
      revGrowth: 9.5,
      ebitMargin: 21.5,
      capexPctRev: 8.0,
    };

    const html = `
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 0.8rem;">
        <div class="chart-controls" style="background:rgba(255,255,255,0.05);">
          <label>WACC</label>
          <input type="range" id="dcfWacc" min="7" max="14" step="0.1" value="${state.wacc}">
          <span class="val" id="dcfWaccVal">${state.wacc}%</span>
        </div>
        <div class="chart-controls" style="background:rgba(255,255,255,0.05);">
          <label><span class="lang-en inline">Terminal g</span><span class="lang-cn inline">永续 g</span></label>
          <input type="range" id="dcfG" min="0" max="5" step="0.1" value="${state.g}">
          <span class="val" id="dcfGVal">${state.g}%</span>
        </div>
        <div class="chart-controls" style="background:rgba(255,255,255,0.05);">
          <label><span class="lang-en inline">Rev CAGR</span><span class="lang-cn inline">收入复合增长</span></label>
          <input type="range" id="dcfRev" min="3" max="15" step="0.1" value="${state.revGrowth}">
          <span class="val" id="dcfRevVal">${state.revGrowth}%</span>
        </div>
        <div class="chart-controls" style="background:rgba(255,255,255,0.05);">
          <label><span class="lang-en inline">EBIT %</span><span class="lang-cn inline">EBIT 率</span></label>
          <input type="range" id="dcfEbit" min="10" max="30" step="0.5" value="${state.ebitMargin}">
          <span class="val" id="dcfEbitVal">${state.ebitMargin}%</span>
        </div>
        <div class="chart-controls" style="background:rgba(255,255,255,0.05);">
          <label><span class="lang-en inline">Capex/Rev</span><span class="lang-cn inline">资本开支/收入</span></label>
          <input type="range" id="dcfCapex" min="2" max="15" step="0.5" value="${state.capexPctRev}">
          <span class="val" id="dcfCapexVal">${state.capexPctRev}%</span>
        </div>
      </div>
      <div class="calc-output" style="margin-top:1.2rem;">
        <div class="calc-out-cell">
          <div class="calc-out-label"><span class="lang-en inline">Enterprise Value</span><span class="lang-cn inline">企业价值</span></div>
          <div class="calc-out-value" id="dcfEV">¥0 bn</div>
        </div>
        <div class="calc-out-cell">
          <div class="calc-out-label"><span class="lang-en inline">Equity Value</span><span class="lang-cn inline">权益价值</span></div>
          <div class="calc-out-value" id="dcfEqV">¥0 bn</div>
        </div>
        <div class="calc-out-cell">
          <div class="calc-out-label"><span class="lang-en inline">Implied PT (US$/ADR)</span><span class="lang-cn inline">隐含目标价 (美元/股 ADR)</span></div>
          <div class="calc-out-value accent" id="dcfPT">$0</div>
        </div>
        <div class="calc-out-cell">
          <div class="calc-out-label"><span class="lang-en inline">Upside vs $118.50</span><span class="lang-cn inline">相对 $118.50 上行</span></div>
          <div class="calc-out-value" id="dcfUpside">+0%</div>
        </div>
      </div>
    `;
    host.innerHTML = html;

    function recompute() {
      const wacc = state.wacc / 100;
      const g = state.g / 100;
      const gr = state.revGrowth / 100;
      const em = state.ebitMargin / 100;
      const cap = state.capexPctRev / 100;
      const t = 0.215; const da = 0.065; const dw = 0.05;

      // Start from FY25A revenue, grow at gr per year
      const start = 996347; // CNY mn
      const yrs = 5;
      let ev = 0;
      let lastFCF = 0;
      for (let i = 1; i <= yrs; i++) {
        const rev = start * Math.pow(1 + gr, i);
        const ebit = rev * em;
        const nopat = ebit * (1 - t);
        const fcf = nopat + rev * da - rev * cap - (rev - start * Math.pow(1+gr, i-1)) * dw;
        const df = 1 / Math.pow(1 + wacc, i - 0.5);
        ev += fcf * df;
        lastFCF = fcf;
      }
      // Terminal value
      const termFCF = lastFCF * (1 + g);
      const tv = termFCF / (wacc - g);
      const tvPV = tv / Math.pow(1 + wacc, yrs - 0.5);
      ev += tvPV;

      // Equity bridge
      const cash = 428093;
      const equityInv = 350000;
      const debt = 230703;
      const nci = 68535;
      const equityCNY = ev + cash + equityInv - debt - nci;
      const equityUSD = equityCNY / 7.2;
      const ptToday = equityUSD / 2300;
      const pt12M = ptToday * (1 + 0.11675);
      const upside = (pt12M / 118.5 - 1) * 100;

      document.getElementById('dcfEV').textContent = '¥' + (ev/1000).toFixed(0) + ' bn';
      document.getElementById('dcfEqV').textContent = '¥' + (equityCNY/1000).toFixed(0) + ' bn';
      document.getElementById('dcfPT').textContent = '$' + pt12M.toFixed(0);
      const ups = document.getElementById('dcfUpside');
      ups.textContent = (upside >= 0 ? '+' : '') + upside.toFixed(0) + '%';
      ups.style.color = upside >= 50 ? '#c89020' : upside >= 0 ? '#7bcb9c' : '#e58484';
    }

    function bindSlider(id, valId, key, fmt) {
      const s = document.getElementById(id), v = document.getElementById(valId);
      s.addEventListener('input', e => {
        state[key] = parseFloat(s.value);
        v.textContent = state[key].toFixed(1) + '%';
        recompute();
      });
    }
    bindSlider('dcfWacc', 'dcfWaccVal', 'wacc');
    bindSlider('dcfG', 'dcfGVal', 'g');
    bindSlider('dcfRev', 'dcfRevVal', 'revGrowth');
    bindSlider('dcfEbit', 'dcfEbitVal', 'ebitMargin');
    bindSlider('dcfCapex', 'dcfCapexVal', 'capexPctRev');
    recompute();
  })();

  // ----- DCF Sensitivity Heat Map (custom HTML grid) ---------------------
  (function () {
    const host = document.getElementById('chartSensitivity');
    if (!host) return;
    const waccs = [0.085, 0.090, 0.095, 0.100, 0.105, 0.110, 0.115];
    const gs = [0.020, 0.025, 0.028, 0.030, 0.032, 0.035, 0.040];
    // Pre-calculated DCF outputs from the Excel model
    const values = [
      [297.5, 322.3, 339.3, 351.6, 364.9, 386.8, 429.7],
      [276.3, 297.5, 311.9, 322.3, 333.4, 351.6, 386.8],
      [257.8, 276.3, 288.6, 297.5, 307.0, 322.3, 351.6],
      [241.7, 257.8, 268.6, 276.3, 284.4, 297.5, 322.3],
      [227.5, 241.7, 251.1, 257.8, 264.9, 276.3, 297.5],
      [214.9, 227.5, 235.8, 241.7, 247.9, 257.8, 276.3],
      [203.6, 214.9, 222.3, 227.5, 233.0, 241.7, 257.8],
    ];

    // Find min/max for color scaling
    const flat = values.flat();
    const vMin = Math.min(...flat), vMax = Math.max(...flat);
    function colorFor(v) {
      // Diverging: low -> red, mid -> neutral, high -> green
      const t = (v - vMin) / (vMax - vMin);
      // Interpolate from #4a3030 -> #2c2c30 -> #5a7858 (HSL-ish)
      const r = Math.round(74 + t * (90 - 74));
      const g = Math.round(48 + t * (120 - 48));
      const b = Math.round(48 + t * (88 - 48));
      return `rgb(${r}, ${g}, ${b})`;
    }
    function textFor(v) {
      const t = (v - vMin) / (vMax - vMin);
      return t > 0.5 ? '#fff' : '#e8d5c3';
    }

    let html = `
      <div style="overflow-x:auto;">
        <table style="width:100%; border-collapse:separate; border-spacing:2px; font-family:'JetBrains Mono', monospace; font-size:0.85rem;">
          <thead>
            <tr>
              <th style="padding:8px; color:#c89020; text-align:right; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.08em;">WACC ↓ &nbsp;/ g →</th>
              ${gs.map(g => `<th style="padding:8px; color:#c89020; text-align:center; font-weight:600;">${(g*100).toFixed(1)}%</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${waccs.map((w, i) => `
              <tr>
                <th style="padding:8px; color:#c89020; text-align:right; font-weight:600;">${(w*100).toFixed(1)}%</th>
                ${values[i].map((v, j) => `
                  <td style="padding:14px 12px; text-align:center; background:${colorFor(v)}; color:${textFor(v)}; font-weight:600; border-radius:4px;">
                    $${v.toFixed(0)}
                  </td>
                `).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
        <p style="font-family:'Inter', sans-serif; font-size:0.78rem; color:#8a8a95; margin-top:0.8rem; font-style:italic;">
          <span class="lang-en inline">Base case: WACC 11.0% × g 2.5% = <strong style="color:#c89020;">$226</strong>. Highlight the cell that matches your view of risk and growth.</span>
          <span class="lang-cn inline">基准情景：WACC 11.0% × g 2.5% = <strong style="color:#c89020;">$226</strong>。高亮符合您对风险和增长判断的单元格。</span>
        </p>
      </div>
    `;
    host.innerHTML = html;
  })();

  // ----- CHART: SOTP donut + bar -----------------------------------------
  (function () {
    const c = mountCanvas('chartSOTP');
    if (!c) return;
    const sotp = D.sotp;
    new Chart(c, {
      type: 'bar',
      data: {
        labels: sotp.map(s => s.segment_en),
        datasets: [{
          label: 'EV contribution (US$bn)',
          data: sotp.map(s => s.ev_usd),
          backgroundColor: [C.primary, C.accent, C.c3, C.c4, C.c5, C.c6, C.c7],
          borderRadius: 4,
          borderSkipped: false,
        }]
      },
      options: {
        indexAxis: 'y',
        scales: {
          x: { grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => '$' + v + 'bn' } },
          y: { grid: { display: false }, ticks: { color: '#5a5a62' } }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => {
                const i = ctx.dataIndex;
                const s = sotp[i];
                return [
                  `${s.multipleType}: ${s.multiple}×`,
                  `EV: $${s.ev_usd.toFixed(1)}bn (${(s.share*100).toFixed(1)}% of total)`,
                ];
              }
            }
          }
        }
      }
    });

    // language swap
    window.addEventListener('langChange', e => {
      const ch = Chart.getChart(c);
      if (!ch) return;
      ch.data.labels = sotp.map(s => e.detail.lang === 'cn' ? s.segment_cn : s.segment_en);
      ch.update();
    });
  })();

  // ----- CHART: Trading Comps grouped bar --------------------------------
  (function () {
    const c = mountCanvas('chartComps');
    if (!c) return;
    const peers = D.comps;
    new Chart(c, {
      type: 'bar',
      data: {
        labels: peers.map(p => p.name_en),
        datasets: [
          { label: 'P/E FY26E', data: peers.map(p => p.pe), backgroundColor: peers.map(p => p.isBaba ? C.accent : hexA(C.primary, 0.75)), yAxisID: 'y', borderRadius: 3 },
          { label: 'EV/EBITDA FY26E', data: peers.map(p => p.evEbitda), backgroundColor: peers.map(p => p.isBaba ? hexA(C.accent, 0.6) : hexA(C.c3, 0.75)), yAxisID: 'y', borderRadius: 3 },
          { label: 'EV/Rev FY26E', data: peers.map(p => p.evRev), backgroundColor: peers.map(p => p.isBaba ? hexA(C.accent, 0.4) : hexA(C.c4, 0.75)), yAxisID: 'y', borderRadius: 3 },
        ]
      },
      options: {
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a5a62' } },
          y: { grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => v + '×' } },
        },
        plugins: {
          tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${ctx.parsed.y}×` } }
        }
      }
    });

    window.addEventListener('langChange', e => {
      const ch = Chart.getChart(c);
      if (!ch) return;
      ch.data.labels = peers.map(p => e.detail.lang === 'cn' ? p.name_cn : p.name_en);
      ch.update();
    });
  })();

  // ----- CHART: Segments stacked area ------------------------------------
  (function () {
    const c = mountCanvas('chartSegments');
    if (!c) return;
    const s = D.segments;
    const datasets = [
      { label: 'Taobao & Tmall', data: s.tt.map(v => v/1000), backgroundColor: hexA(C.primary, 0.85), borderColor: C.primary },
      { label: 'AIDC', data: s.aidc.map(v => v/1000), backgroundColor: hexA(C.accent, 0.85), borderColor: C.accent },
      { label: 'Cloud Intelligence', data: s.cloud.map(v => v/1000), backgroundColor: hexA(C.c3, 0.85), borderColor: C.c3 },
      { label: 'Cainiao', data: s.cainiao.map(v => v/1000), backgroundColor: hexA(C.c4, 0.85), borderColor: C.c4 },
      { label: 'Local Services', data: s.lsg.map(v => v/1000), backgroundColor: hexA(C.c5, 0.85), borderColor: C.c5 },
      { label: 'DME', data: s.dme.map(v => v/1000), backgroundColor: hexA(C.c6, 0.85), borderColor: C.c6 },
      { label: 'Others', data: s.others.map(v => v/1000), backgroundColor: hexA(C.c7, 0.85), borderColor: C.c7 },
    ];
    new Chart(c, {
      type: 'line',
      data: { labels: s.labels, datasets: datasets.map(d => ({ ...d, fill: true, pointRadius: 0, borderWidth: 1 })) },
      options: {
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a5a62' } },
          y: { stacked: true, grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => '¥' + v + 'bn' } }
        },
        plugins: { tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ¥${ctx.parsed.y.toFixed(0)}bn` } } }
      }
    });
  })();

  // ----- CHART: Segment EBITA bars (FY25A) -------------------------------
  (function () {
    const c = mountCanvas('chartSegEbita');
    if (!c) return;
    const s = D.segments;
    const lastIdx = s.labels.indexOf('FY25A');
    const items = [
      { name_en: 'Taobao & Tmall', name_cn: '淘宝天猫', v: s.ebitaTT[lastIdx] },
      { name_en: 'Cloud Intelligence', name_cn: '云智能', v: s.ebitaCloud[lastIdx] },
      { name_en: 'Cainiao', name_cn: '菜鸟', v: s.ebitaCainiao[lastIdx] },
      { name_en: 'DME', name_cn: '数字媒体', v: s.ebitaDme[lastIdx] },
      { name_en: 'Local Services', name_cn: '本地生活', v: s.ebitaLsg[lastIdx] },
      { name_en: 'AIDC', name_cn: 'AIDC', v: s.ebitaAidc[lastIdx] },
      { name_en: 'Others', name_cn: '其他', v: s.ebitaOther[lastIdx] },
    ];

    new Chart(c, {
      type: 'bar',
      data: {
        labels: items.map(i => i.name_en),
        datasets: [{
          label: 'FY25A EBITA',
          data: items.map(i => i.v / 1000),
          backgroundColor: items.map(i => i.v >= 0 ? C.c3 : C.neg),
          borderRadius: 3,
        }]
      },
      options: {
        indexAxis: 'y',
        scales: {
          x: { grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => '¥' + v + 'bn' } },
          y: { grid: { display: false }, ticks: { color: '#5a5a62' } }
        },
        plugins: { legend: { display: false } }
      }
    });

    window.addEventListener('langChange', e => {
      const ch = Chart.getChart(c);
      if (!ch) return;
      ch.data.labels = items.map(i => e.detail.lang === 'cn' ? i.name_cn : i.name_en);
      ch.update();
    });
  })();

  // ----- CHART: Quarterly trends ----------------------------------------
  (function () {
    const c = mountCanvas('chartQuarterly');
    if (!c) return;
    const q = D.quarterly;
    new Chart(c, {
      type: 'bar',
      data: {
        labels: q.labels,
        datasets: [
          { label: 'Revenue', data: q.revenue, backgroundColor: hexA(C.primary, 0.7), yAxisID: 'y', borderRadius: 3 },
          { label: 'Free cash flow', type: 'line', data: q.fcf, borderColor: C.c3, backgroundColor: hexA(C.c3, 0.1), borderWidth: 3, pointRadius: 4, pointBackgroundColor: '#fff', pointBorderColor: C.c3, pointBorderWidth: 2, yAxisID: 'y1', tension: 0.25 },
        ]
      },
      options: {
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a5a62' } },
          y: { position: 'left', grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => '¥' + v + 'bn' } },
          y1: { position: 'right', grid: { display: false }, ticks: { color: '#5a5a62', callback: v => '¥' + v + 'bn' } }
        }
      }
    });
  })();

  // ----- CHART: Quarterly segment growth ---------------------------------
  let qSegChart;
  function buildQSegChart(seg) {
    const c = mountCanvas('chartQuarterlySeg');
    if (!c) return;
    const q = D.quarterly;
    const series = [];
    if (seg === 'all' || seg === 'tt') {
      series.push({ label: 'TT YoY %', data: q.ttGrowth.map(v => v * 100), borderColor: C.primary, backgroundColor: 'transparent', borderWidth: 3 });
    }
    if (seg === 'all' || seg === 'aidc') {
      series.push({ label: 'AIDC YoY %', data: q.aidcGrowth.map(v => v * 100), borderColor: C.accent, backgroundColor: 'transparent', borderWidth: 3 });
    }
    if (seg === 'all' || seg === 'cloud') {
      series.push({ label: 'Cloud YoY %', data: q.cloudGrowth.map(v => v * 100), borderColor: C.c3, backgroundColor: 'transparent', borderWidth: 3 });
    }

    if (qSegChart) qSegChart.destroy();
    qSegChart = new Chart(c, {
      type: 'line',
      data: { labels: q.labels, datasets: series },
      options: {
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a5a62' } },
          y: { grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => v.toFixed(0) + '%' } }
        }
      }
    });
  }
  buildQSegChart('all');

  // ----- CHART: Macro overlay -------------------------------------------
  let macroChart;
  function buildMacroChart(metric) {
    const c = mountCanvas('chartMacro');
    if (!c) return;
    const m = D.macro;
    let label, data, color, unit;
    if (metric === 'gdp') { label = 'China real GDP growth (% YoY)'; data = m.gdp; color = C.primary; unit = '%'; }
    if (metric === 'cpi') { label = 'CPI (% YoY)'; data = m.cpi; color = C.accent; unit = '%'; }
    if (metric === 'm2') { label = 'M2 money supply (% YoY)'; data = m.m2; color = C.c3; unit = '%'; }
    if (metric === 'pmi') { label = 'NBS Manufacturing PMI'; data = m.pmi; color = C.c4; unit = ''; }
    if (metric === 'fx') { label = 'USD/CNY rate'; data = m.fx; color = C.c5; unit = ''; }

    if (macroChart) macroChart.destroy();
    macroChart = new Chart(c, {
      type: 'line',
      data: {
        labels: m.years,
        datasets: [{
          label, data,
          borderColor: color,
          backgroundColor: hexA(color, 0.1),
          borderWidth: 3,
          fill: true,
          pointRadius: 4,
          pointBackgroundColor: color,
          tension: 0.25
        }]
      },
      options: {
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a5a62' } },
          y: { grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => v + unit } }
        },
        plugins: { legend: { display: true, labels: { color: '#5a5a62' } } }
      }
    });
  }
  buildMacroChart('gdp');

  // ----- CHART: Stock price ---------------------------------------------
  (function () {
    const c = mountCanvas('chartStock');
    if (!c) return;
    const s = D.stock;
    new Chart(c, {
      type: 'line',
      data: {
        labels: s.dates,
        datasets: [{
          label: '9988 HK close (HKD)',
          data: s.close,
          borderColor: C.accent,
          backgroundColor: hexA(C.accent, 0.08),
          borderWidth: 2.5,
          fill: true,
          pointRadius: 0,
          tension: 0.15
        }]
      },
      options: {
        scales: {
          x: {
            grid: { display: false },
            ticks: {
              color: '#5a5a62',
              maxRotation: 0,
              autoSkip: true,
              maxTicksLimit: 12,
              font: { size: 10 }
            }
          },
          y: { grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => 'HK$' + v } }
        },
        plugins: { legend: { display: false } }
      }
    });
  })();

  // ----- CHART: Risk matrix (scatter) -----------------------------------
  (function () {
    const c = mountCanvas('chartRiskMatrix');
    if (!c) return;
    const dark = isDark('chartRiskMatrix');
    const risks = D.risks;
    new Chart(c, {
      type: 'bubble',
      data: {
        datasets: [{
          label: 'Risk · likelihood × impact',
          data: risks.map(r => ({ x: r.likelihood, y: r.impact, r: 12 + r.score, _meta: r })),
          backgroundColor: risks.map(r => r.tier === 'High' ? hexA(C.neg, 0.7) : r.tier === 'Medium' ? hexA(C.c5, 0.7) : hexA(C.c3, 0.7)),
          borderColor: risks.map(r => r.tier === 'High' ? C.neg : r.tier === 'Medium' ? C.c5 : C.c3),
          borderWidth: 2,
        }]
      },
      options: {
        scales: {
          x: { min: 0, max: 6, title: { display: true, text: 'Likelihood (1 = low, 5 = high)', color: dark ? C.inkLight : '#5a5a62' }, grid: { color: dark ? hexA(C.inkLight, 0.08) : C.grid }, ticks: { color: dark ? C.inkLight : '#5a5a62', stepSize: 1 } },
          y: { min: 0, max: 6, title: { display: true, text: 'Impact (1 = low, 5 = high)', color: dark ? C.inkLight : '#5a5a62' }, grid: { color: dark ? hexA(C.inkLight, 0.08) : C.grid }, ticks: { color: dark ? C.inkLight : '#5a5a62', stepSize: 1 } }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: items => {
                const r = items[0].raw._meta;
                const lang = document.body.getAttribute('data-lang');
                return lang === 'cn' ? r.cat_cn : r.cat_en;
              },
              label: ctx => {
                const r = ctx.raw._meta;
                const lang = document.body.getAttribute('data-lang');
                return [
                  `${lang === 'cn' ? r.desc_cn : r.desc_en}`,
                  `Tier: ${r.tier} (score ${r.score})`
                ];
              }
            }
          }
        }
      }
    });
  })();

  // ----- CHART: EPS evolution -------------------------------------------
  (function () {
    const c = mountCanvas('chartEPS');
    if (!c) return;
    new Chart(c, {
      type: 'bar',
      data: {
        labels: D.years.slice(10), // FY22A onwards
        datasets: [
          { label: 'EPS (US$/ADR)', data: D.epsUSD.slice(10), backgroundColor: D.years.slice(10).map(y => y.endsWith('E') ? hexA(C.accent, 0.45) : hexA(C.accent, 0.85)), borderRadius: 3, yAxisID: 'y' },
          { label: 'Diluted shares (mn ADR)', type: 'line', data: D.dilutedShares.slice(10), borderColor: C.primary, backgroundColor: 'transparent', borderWidth: 3, pointRadius: 4, pointBackgroundColor: '#fff', pointBorderColor: C.primary, pointBorderWidth: 2, yAxisID: 'y1', tension: 0.25 },
        ]
      },
      options: {
        scales: {
          x: { grid: { display: false }, ticks: { color: '#5a5a62' } },
          y: { position: 'left', title: { display: true, text: 'EPS US$/ADR' }, grid: { color: C.grid }, ticks: { color: '#5a5a62', callback: v => '$' + v } },
          y1: { position: 'right', title: { display: true, text: 'Share count (mn)' }, grid: { display: false }, ticks: { color: '#5a5a62' } }
        }
      }
    });
  })();

  // ----- Pill change handlers -------------------------------------------
  window.addEventListener('pillChange', e => {
    const { name, val } = e.detail;
    if (name === 'revMetric') buildRevChart(val);
    if (name === 'ratioMetric') buildRatiosChart(val);
    if (name === 'qSeg') buildQSegChart(val);
    if (name === 'macroMetric') buildMacroChart(val);
  });
})();
