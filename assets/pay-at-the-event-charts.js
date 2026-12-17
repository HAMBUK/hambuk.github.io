/* Interactive visualizations for the ICLR 2027 Pay at the Event project page.
   All quantitative figures are transcribed verbatim from Tables 1, 4, and 6 of the
   camera-ready ICLR 2027 paper.
   Strictly uses DOM / SVG namespace creation (no innerHTML or inline style attributes). */
'use strict';

const PATE_SVG_NS = 'http://www.w3.org/2000/svg';

function pateSvgEl(tag, attrs = {}, text = null) {
  const node = document.createElementNS(PATE_SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (v !== undefined && v !== null) {
      node.setAttribute(k, String(v));
    }
  });
  if (text !== null) {
    node.textContent = text;
  }
  return node;
}

function pateHtmlEl(tag, className = null, text = null) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== null) node.textContent = text;
  return node;
}

/* Complete Table 4 (WikiText-103) and Table 6 (FineWeb-Edu) language-modeling benchmarks */
const PATE_BENCHMARKS = {
  wikitext: {
    name: 'WikiText-103',
    scale: '50.7M params · 236M tokens · 3 seeds',
    protocol: '8 layers, width 512, L = 1024 · Mixer budgets per token and layer',
    tableRef: 'Table 4',
    defaultModel: 'Combined + 2-term APoT (ours)',
    hasExtraction: true,
    models: [
      { name: 'Combined + 2-term APoT (ours)', short: 'Combined APoT', kind: 'ours-apot', ppl: 26.709, energy: 3.25, mac: 0.469, ac: 1.262, state: '131,584', swde: '2.04', squad: '5.30', train: '91.6', plot: true },
      { name: 'Combined FP (ours)', short: 'Combined FP', kind: 'ours-fp', ppl: 26.705, energy: 4.35, mac: 0.865, ac: 0.472, state: '131,584', swde: '2.01', squad: '5.47', train: '91.6', plot: true },
      { name: 'Mamba2', short: 'Mamba2', kind: 'ref', ppl: 26.765, energy: 10.50, mac: 2.310, ac: 0.000, state: '131,200', swde: '1.62', squad: '6.00', train: '108.9', plot: true },
      { name: 'xLSTM adaptation', short: 'xLSTM', kind: 'base', ppl: 26.562, energy: 10.69, mac: 2.372, ac: 0.000, state: '230,660', swde: '1.71', squad: '5.73', train: '55.5', plot: true },
      { name: 'Attention', short: 'Attention', kind: 'base', ppl: 28.823, energy: 8.15, mac: 1.771, ac: 0.000, state: '1,048,576', swde: '2.52', squad: '4.00', train: '108.6', plot: true },
      { name: 'Gated DeltaNet-2', short: 'GDN-2', kind: 'base', ppl: 29.325, energy: 10.50, mac: 2.296, ac: 0.000, state: '65,664', swde: '2.01', squad: '6.03', train: '99.4', plot: true },
      { name: 'Gated DeltaProduct (k=2)', short: 'DeltaProd', kind: 'base', ppl: 29.876, energy: 11.13, mac: 2.433, ac: 0.000, state: '65,664', swde: '2.07', squad: '5.50', train: '104.9', plot: true },
      { name: 'DeltaNet', short: 'DeltaNet', kind: 'base', ppl: 30.726, energy: 6.64, mac: 1.445, ac: 0.000, state: '65,664', swde: '2.25', squad: '5.57', train: '107.9', plot: true },
      { name: 'Diagonal + FLINT (ablation)', short: 'Diag+FLINT', kind: 'ablation', ppl: 36.736, energy: 2.12, mac: 0.461, ac: 0.000, state: '256', swde: '1.92', squad: '1.00', train: '100.6', plot: false }
    ]
  },
  fineweb: {
    name: 'FineWeb-Edu',
    scale: '122.54M params · 1.007B tokens · 3 seeds',
    protocol: '12 layers, width 768, L = 1024 · Mixer budgets per token and layer',
    tableRef: 'Table 6',
    defaultModel: 'Combined + 2-term APoT (ours)',
    hasExtraction: false,
    models: [
      { name: 'Combined + 2-term APoT (ours)', short: 'Combined APoT', kind: 'ours-apot', ppl: 29.366, energy: 6.96, mac: 1.047, ac: 2.451, state: '197,248', train: '51.1', plot: true },
      { name: 'Combined FP (ours)', short: 'Combined FP', kind: 'ours-fp', ppl: 29.355, energy: 9.17, mac: 1.838, ac: 0.872, state: '197,248', train: '51.1', plot: true },
      { name: 'Diagonal + EGAM (no FLINT)', short: 'No FLINT', kind: 'ablation', ppl: 29.616, energy: 6.44, mac: 1.245, ac: 0.872, state: '197,056', train: '60.5', plot: true },
      { name: 'Gated DeltaNet-2', short: 'GDN-2', kind: 'base', ppl: 30.519, energy: 21.89, mac: 4.780, ac: 0.000, state: '98,496', train: '53.4', plot: true },
      { name: 'Mamba2', short: 'Mamba2', kind: 'ref', ppl: 30.786, energy: 21.89, mac: 4.798, ac: 0.000, state: '196,800', train: '61.0', plot: true },
      { name: 'Attention', short: 'Attention', kind: 'base', ppl: 31.214, energy: 16.52, mac: 3.591, ac: 0.000, state: '1,572,864', train: '60.0', plot: true }
    ]
  }
};

/* Table 1 shared-backbone block latency (batch 128, width 128, known-mask rho = 0.1, RTX PRO 6000 Blackwell) */
const PATE_LATENCY = {
  fwd: {
    label: 'Forward Latency at L = 2048 (ms, lower is better)',
    unit: 'ms',
    rows: [
      { label: 'PDiag + FLINT (ours)', value: 1.92, state: '128 elem', note: '1.85× vs. DeltaNet', kind: 'best' },
      { label: 'PDiag + DeltaNet', value: 3.55, state: '8,256 elem', note: 'Baseline', kind: 'base' },
      { label: 'PDiag + Gated DeltaNet', value: 3.68, state: '8,256 elem', note: 'Baseline', kind: 'base' },
      { label: 'PDiag + FLINT + EGAM (ours)', value: 4.48, state: '33,152 elem', note: '1.20× vs. GDN-2', kind: 'par' },
      { label: 'PDiag + Gated DeltaNet-2', value: 5.39, state: '8,256 elem', note: 'Baseline', kind: 'base' },
      { label: 'PDiag + Gated DeltaProduct (k=4)', value: 7.75, state: '8,256 elem', note: 'Baseline', kind: 'prior' }
    ]
  },
  fwdbwd: {
    label: 'Forward + Backward Latency at L = 2048 (ms, lower is better)',
    unit: 'ms',
    rows: [
      { label: 'PDiag + FLINT (ours)', value: 8.50, state: '128 elem', note: '1.44× vs. DeltaNet', kind: 'best' },
      { label: 'PDiag + DeltaNet', value: 12.22, state: '8,256 elem', note: 'Baseline', kind: 'base' },
      { label: 'PDiag + Gated DeltaNet', value: 13.47, state: '8,256 elem', note: 'Baseline', kind: 'base' },
      { label: 'PDiag + FLINT + EGAM (ours)', value: 21.39, state: '33,152 elem', note: '256-slot recall', kind: 'par' },
      { label: 'PDiag + Gated DeltaNet-2', value: 21.54, state: '8,256 elem', note: 'Baseline', kind: 'base' },
      { label: 'PDiag + Gated DeltaProduct (k=4)', value: 25.51, state: '8,256 elem', note: 'Baseline', kind: 'prior' }
    ]
  }
};

const PATE_X_META = {
  energy: { label: 'Est. Mixer Arithmetic Energy (µJ / token / layer)', unit: 'µJ', digits: 2 },
  mac: { label: 'Mixer MACs (M / token / layer)', unit: 'M', digits: 3 }
};

let pateCorpusKey = 'wikitext';
let pateXKey = 'energy';
let pateModelName = PATE_BENCHMARKS.wikitext.defaultModel;
let pateLatKey = 'fwd';

const pateParetoEl = document.getElementById('pate-pareto-chart');
const pateTableHead = document.getElementById('pate-results-thead');
const pateTableBody = document.getElementById('pate-results-tbody');
const patePillsWrap = document.getElementById('pate-model-pills');
const pateLatHost = document.getElementById('pate-latency-svg-host');

function pateGetColor(model) {
  if (model.kind === 'ours-apot') return '#0F6E58';
  if (model.kind === 'ours-fp') return '#1E3A5F';
  if (model.kind === 'ref') return '#991B1B';
  if (model.kind === 'ablation') return '#D97706';
  return '#64748B';
}

function pateBoxesOverlap(a, b, margin = 4) {
  return !(
    a.x2 + margin < b.x1 ||
    a.x1 - margin > b.x2 ||
    a.y2 + margin < b.y1 ||
    a.y1 - margin > b.y2
  );
}

function pateIsCompact(el) {
  if (el && el.clientWidth > 0) return el.clientWidth < 500;
  return typeof window !== 'undefined' && window.innerWidth <= 760;
}

function pateComputeLabels(points, bounds, compact) {
  const placedBoxes = [];
  const rPad = compact ? 9.5 : 11;
  const pointBoxes = points.map(p => ({
    x1: p.x - rPad,
    y1: p.y - rPad,
    x2: p.x + rPad,
    y2: p.y + rPad
  }));

  const candidates = compact
    ? [
        { dx: 0, dy: -12, anchor: 'middle', bias: 0 },
        { dx: 0, dy: 18, anchor: 'middle', bias: 2 },
        { dx: 11, dy: 4, anchor: 'start', bias: 3 },
        { dx: -11, dy: 4, anchor: 'end', bias: 3 },
        { dx: 9, dy: -10, anchor: 'start', bias: 5 },
        { dx: -9, dy: -10, anchor: 'end', bias: 5 },
        { dx: 9, dy: 16, anchor: 'start', bias: 6 },
        { dx: -9, dy: 16, anchor: 'end', bias: 6 }
      ]
    : [
        { dx: 0, dy: -14, anchor: 'middle', bias: 0 },
        { dx: 0, dy: 21, anchor: 'middle', bias: 2 },
        { dx: 13, dy: 4, anchor: 'start', bias: 3 },
        { dx: -13, dy: 4, anchor: 'end', bias: 3 },
        { dx: 11, dy: -11, anchor: 'start', bias: 5 },
        { dx: -11, dy: -11, anchor: 'end', bias: 5 },
        { dx: 11, dy: 18, anchor: 'start', bias: 6 },
        { dx: -11, dy: 18, anchor: 'end', bias: 6 }
      ];

  return points.map(pt => {
    const label = pt.model.short;
    const isOurs = pt.model.kind === 'ours-apot';
    const charW = compact ? (isOurs ? 7.0 : 6.1) : (isOurs ? 8.1 : 7.2);
    const w = label.length * charW + 4;
    const h = compact ? 12 : 14;

    let best = null;
    let bestScore = Infinity;

    candidates.forEach(cand => {
      const tx = pt.x + cand.dx;
      const ty = pt.y + cand.dy;
      let x1 = tx - w / 2;
      if (cand.anchor === 'start') x1 = tx;
      if (cand.anchor === 'end') x1 = tx - w;
      const box = { x1, y1: ty - h + 2, x2: x1 + w, y2: ty + 2 };

      let penalty = cand.bias + (isOurs ? 0 : 1);
      const edgePad = compact ? 2 : 4;
      if (box.x1 < bounds.left + edgePad || box.x2 > bounds.right - edgePad || box.y1 < bounds.top + edgePad || box.y2 > bounds.bottom - edgePad) {
        penalty += 5000;
      }
      pointBoxes.forEach(pb => {
        if (pateBoxesOverlap(box, pb, compact ? 1.5 : 2)) penalty += 1200;
      });
      placedBoxes.forEach(lb => {
        if (pateBoxesOverlap(box, lb, compact ? 3.5 : 5)) penalty += 2000;
      });

      if (penalty < bestScore) {
        bestScore = penalty;
        best = { label, x: tx, y: ty, anchor: cand.anchor, box };
      }
    });

    placedBoxes.push(best.box);
    return best;
  });
}

function pateSelectModel(name) {
  pateModelName = name;
  pateRenderPareto();
  pateRenderInspector();
  pateUpdateTableSelection();
  pateUpdatePillSelection();
}

function pateRenderPareto() {
  if (!pateParetoEl) return;
  const compact = pateIsCompact(pateParetoEl);
  const ds = PATE_BENCHMARKS[pateCorpusKey];
  const xInfo = PATE_X_META[pateXKey];
  const plotted = ds.models.filter(m => m.plot);

  const width = compact ? 430 : 680;
  const height = compact ? 316 : 404;
  const pad = compact
    ? { left: 52, right: 20, top: 34, bottom: 48 }
    : { left: 64, right: 36, top: 38, bottom: 58 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const innerTop = pad.top + 14;
  const innerBottom = height - pad.bottom - 14;
  const innerH = innerBottom - innerTop;
  const innerLeft = pad.left + 16;
  const innerRight = width - pad.right - 16;
  const innerW = innerRight - innerLeft;

  const ppls = plotted.map(m => m.ppl);
  const xs = plotted.map(m => m[pateXKey]);
  const minPpl = Math.floor((Math.min(...ppls) - 0.5) * 2) / 2;
  const maxPpl = Math.ceil((Math.max(...ppls) + 0.5) * 2) / 2;
  const minX = 0;
  const maxX = Math.ceil(Math.max(...xs) * 1.12 * 2) / 2;

  const xPos = v => innerLeft + ((v - minX) / Math.max(0.1, maxX - minX)) * innerW;
  const yPos = ppl => innerTop + ((maxPpl - ppl) / Math.max(0.5, maxPpl - minPpl)) * innerH;

  const svg = pateSvgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': `${ds.name} validation perplexity versus ${xInfo.label} chart`
  });

  const defs = pateSvgEl('defs');
  const grad = pateSvgEl('linearGradient', { id: 'pate-pareto-tint', x1: '0', y1: '1', x2: '1', y2: '0' });
  grad.appendChild(pateSvgEl('stop', { offset: '0%', 'stop-color': '#ECFDF5', 'stop-opacity': '0.85' }));
  grad.appendChild(pateSvgEl('stop', { offset: '55%', 'stop-color': '#FFFFFF', 'stop-opacity': '0' }));
  defs.appendChild(grad);
  svg.appendChild(defs);

  svg.appendChild(pateSvgEl('rect', {
    x: pad.left,
    y: pad.top,
    width: plotW,
    height: plotH,
    fill: 'url(#pate-pareto-tint)',
    stroke: '#E2E8F0',
    'stroke-width': '1',
    rx: 6
  }));

  const tickFont = compact ? '11.5' : '13';
  const ySteps = compact ? 4 : 5;
  for (let i = 0; i <= ySteps; i += 1) {
    const val = minPpl + ((maxPpl - minPpl) * i) / ySteps;
    const yy = yPos(val);
    svg.appendChild(pateSvgEl('line', {
      x1: pad.left, y1: yy, x2: width - pad.right, y2: yy,
      stroke: '#E2E8F0', 'stroke-width': '1', 'stroke-dasharray': '4 4'
    }));
    svg.appendChild(pateSvgEl('text', {
      x: pad.left - (compact ? 8 : 12), y: yy + 4, 'text-anchor': 'end',
      'font-size': tickFont, 'font-weight': '500', fill: '#475569'
    }, val.toFixed(1)));
  }

  const xSteps = compact ? 4 : 5;
  for (let i = 0; i <= xSteps; i += 1) {
    const val = minX + ((maxX - minX) * i) / xSteps;
    const xx = xPos(val);
    svg.appendChild(pateSvgEl('line', {
      x1: xx, y1: pad.top, x2: xx, y2: height - pad.bottom,
      stroke: '#E2E8F0', 'stroke-width': '1', 'stroke-dasharray': '4 4'
    }));
    svg.appendChild(pateSvgEl('text', {
      x: xx, y: height - pad.bottom + (compact ? 18 : 22), 'text-anchor': 'middle',
      'font-size': tickFont, 'font-weight': '500', fill: '#475569'
    }, val.toFixed(pateXKey === 'mac' ? 1 : 0)));
  }

  svg.appendChild(pateSvgEl('text', {
    x: pad.left + plotW / 2, y: height - (compact ? 8 : 12),
    'text-anchor': 'middle', 'font-size': compact ? '11.5' : '13', 'font-weight': '600', fill: '#334155'
  }, xInfo.label));

  svg.appendChild(pateSvgEl('text', {
    x: compact ? 13 : 16, y: pad.top + plotH / 2,
    transform: `rotate(-90 ${compact ? 13 : 16} ${pad.top + plotH / 2})`,
    'text-anchor': 'middle', 'font-size': compact ? '11.5' : '13', 'font-weight': '600', fill: '#334155'
  }, compact ? 'Validation PPL ↓' : 'Validation PPL (lower is better)'));

  svg.appendChild(pateSvgEl('text', {
    x: pad.left + 10, y: height - pad.bottom - 8,
    'font-size': compact ? '10.5' : '11.5', 'font-weight': '700', fill: '#0F6E58'
  }, '↙ Lower PPL & Lower Cost'));

  const points = plotted.map(model => ({
    model,
    x: xPos(model[pateXKey]),
    y: yPos(model.ppl)
  }));

  /* Connect our FP model to our 2-term APoT model with a clean shift arrow */
  const ptFp = points.find(p => p.model.kind === 'ours-fp');
  const ptApot = points.find(p => p.model.kind === 'ours-apot');
  if (ptFp && ptApot) {
    svg.appendChild(pateSvgEl('line', {
      x1: ptFp.x - 8, y1: ptFp.y, x2: ptApot.x + 10, y2: ptApot.y,
      stroke: '#0F6E58', 'stroke-width': '2', 'stroke-dasharray': '4 3', opacity: '0.85'
    }));
  }

  const labelLayouts = pateComputeLabels(points, {
    left: pad.left + 2,
    right: width - pad.right - 2,
    top: pad.top + 4,
    bottom: height - pad.bottom - 18
  }, compact);

  points.forEach((pt, idx) => {
    const isSelected = pt.model.name === pateModelName;
    const isApot = pt.model.kind === 'ours-apot';
    const color = pateGetColor(pt.model);
    const group = pateSvgEl('g', {
      class: 'chart-point',
      tabindex: '0',
      role: 'button',
      'aria-label': `${pt.model.name}: PPL ${pt.model.ppl.toFixed(3)}, ${pt.model[pateXKey]} ${xInfo.unit}`
    });

    if (isSelected || isApot) {
      group.appendChild(pateSvgEl('circle', {
        cx: pt.x, cy: pt.y,
        r: isSelected ? (compact ? 11.5 : 13.5) : (compact ? 9.5 : 11),
        fill: color, opacity: isSelected ? '0.2' : '0.12'
      }));
    }

    const r = isApot ? (compact ? 6.5 : 7.8) : (isSelected ? (compact ? 6.2 : 7.2) : (compact ? 4.8 : 5.6));
    group.appendChild(pateSvgEl('circle', {
      cx: pt.x, cy: pt.y, r,
      fill: color, stroke: '#FFFFFF', 'stroke-width': isSelected ? '2.5' : '1.8'
    }));

    const lbl = labelLayouts[idx];
    group.appendChild(pateSvgEl('text', {
      x: lbl.x, y: lbl.y, 'text-anchor': lbl.anchor,
      'font-size': isApot ? (compact ? '11.5' : '13') : (compact ? '10.8' : '12'),
      'font-weight': (isApot || isSelected) ? '700' : '500',
      fill: isApot ? '#0F6E58' : (isSelected ? '#0F172A' : '#334155')
    }, lbl.label));

    group.addEventListener('click', () => pateSelectModel(pt.model.name));
    group.addEventListener('keydown', ev => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        pateSelectModel(pt.model.name);
      }
    });
    svg.appendChild(group);
  });

  pateParetoEl.replaceChildren(svg);
}

function pateRenderInspector() {
  const ds = PATE_BENCHMARKS[pateCorpusKey];
  const m = ds.models.find(item => item.name === pateModelName) || ds.models[0];
  const mamba = ds.models.find(item => item.name === 'Mamba2');

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText('pate-inspector-title', `${ds.name} · ${m.name}`);
  setText('pate-inspector-big-value', m.ppl.toFixed(3));
  setText('pate-inspector-metric-name', `Validation Perplexity (3-seed mean) · ${ds.scale}`);
  setText('pate-inspector-mac', `${m.mac.toFixed(3)}M`);
  setText('pate-inspector-ac', `${m.ac.toFixed(3)}M`);
  setText('pate-inspector-energy', `${m.energy.toFixed(2)} µJ`);
  setText('pate-inspector-state', `${m.state} elem`);

  if (mamba && m.name !== mamba.name) {
    const macPct = ((1 - m.mac / mamba.mac) * 100).toFixed(1);
    const ePct = ((1 - m.energy / mamba.energy) * 100).toFixed(1);
    const pplDiff = (m.ppl - mamba.ppl);
    const diffStr = `${pplDiff >= 0 ? '+' : ''}${pplDiff.toFixed(3)} PPL`;
    if (m.mac < mamba.mac) {
      setText('pate-inspector-comparison', `Compared with Mamba2: ${macPct}% fewer mixer MACs and ${ePct}% lower estimated mixer energy (${diffStr}).`);
    } else {
      setText('pate-inspector-comparison', `Compared with Mamba2: ${(m.mac / mamba.mac).toFixed(2)}× mixer MACs and ${(m.energy / mamba.energy).toFixed(2)}× estimated energy (${diffStr}).`);
    }
  } else {
    setText('pate-inspector-comparison', `Mamba2 shared-backbone reference on ${ds.name}: ${m.mac.toFixed(3)}M mixer MACs/token/layer at ${m.energy.toFixed(2)} µJ.`);
  }
}

function pateRenderTable() {
  if (!pateTableHead || !pateTableBody) return;
  const ds = PATE_BENCHMARKS[pateCorpusKey];
  const titleEl = document.getElementById('pate-table-title');
  const protoEl = document.getElementById('pate-table-protocol');
  if (titleEl) titleEl.textContent = `${ds.name} Language-Model Results (${ds.tableRef})`;
  if (protoEl) protoEl.textContent = ds.protocol;

  const cols = ds.hasExtraction
    ? ['Mixer Configuration', 'PPL ↓', 'E_arith (µJ) ↓', 'MAC (M)', 'AC (M)', 'Task State', 'SWDE (%)', 'SQuAD (%)', 'Train (k tok/s)']
    : ['Mixer Configuration', 'PPL ↓', 'E_arith (µJ) ↓', 'MAC (M)', 'AC (M)', 'Task State', 'Train (k tok/s)'];

  const headTr = pateHtmlEl('tr');
  cols.forEach(c => {
    const th = pateHtmlEl('th', null, c);
    th.setAttribute('scope', 'col');
    headTr.appendChild(th);
  });
  pateTableHead.replaceChildren(headTr);

  const frag = document.createDocumentFragment();
  const minPpl = Math.min(...ds.models.map(m => m.ppl));
  const minApotMac = Math.min(...ds.models.filter(m => m.plot).map(m => m.mac));
  const minApotE = Math.min(...ds.models.filter(m => m.plot).map(m => m.energy));

  ds.models.forEach(m => {
    const tr = pateHtmlEl('tr');
    if (m.kind === 'ours-apot') tr.classList.add('spike-row');
    if (m.name === pateModelName) tr.classList.add('selected-row');
    tr.dataset.modelName = m.name;

    const th = pateHtmlEl('th', null, m.name);
    th.setAttribute('scope', 'row');
    tr.appendChild(th);

    const addTd = (val, best = false) => {
      const td = pateHtmlEl('td', best ? 'best-val' : null, val);
      tr.appendChild(td);
    };
    addTd(m.ppl.toFixed(3), m.ppl <= minPpl + 0.0005 || m.kind === 'ours-apot');
    addTd(m.energy.toFixed(2), m.energy <= minApotE + 0.005 || m.kind === 'ours-apot');
    addTd(m.mac.toFixed(3), m.mac <= minApotMac + 0.0005 || m.kind === 'ours-apot');
    addTd(m.ac.toFixed(3));
    addTd(m.state);
    if (ds.hasExtraction) {
      addTd(m.swde);
      addTd(m.squad);
    }
    addTd(m.train);

    tr.addEventListener('click', () => pateSelectModel(m.name));
    frag.appendChild(tr);
  });
  pateTableBody.replaceChildren(frag);
}

function pateUpdateTableSelection() {
  if (!pateTableBody) return;
  pateTableBody.querySelectorAll('tr').forEach(tr => {
    tr.classList.toggle('selected-row', tr.dataset.modelName === pateModelName);
  });
}

function pateRenderPills() {
  if (!patePillsWrap) return;
  const ds = PATE_BENCHMARKS[pateCorpusKey];
  const frag = document.createDocumentFragment();
  ds.models.filter(m => m.plot).forEach(m => {
    const btn = pateHtmlEl('button', 'model-pill-btn', m.short);
    btn.type = 'button';
    btn.dataset.modelName = m.name;
    const isActive = m.name === pateModelName;
    if (isActive) btn.classList.add('active');
    btn.setAttribute('aria-pressed', String(isActive));
    btn.addEventListener('click', () => pateSelectModel(m.name));
    frag.appendChild(btn);
  });
  patePillsWrap.replaceChildren(frag);
}

function pateUpdatePillSelection() {
  if (!patePillsWrap) return;
  patePillsWrap.querySelectorAll('.model-pill-btn').forEach(btn => {
    const active = btn.dataset.modelName === pateModelName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function pateRenderLatencyChart() {
  if (!pateLatHost) return;
  const cfg = PATE_LATENCY[pateLatKey];
  const compact = pateIsCompact(pateLatHost);
  const width = compact ? 430 : 860;
  const rowH = compact ? 44 : 42;
  const topPad = 28;
  const height = topPad + cfg.rows.length * rowH + 14;
  const labelW = compact ? 154 : 244;
  const rightPad = compact ? 92 : 220;
  const barMaxW = width - labelW - rightPad;
  const maxVal = Math.max(...cfg.rows.map(r => r.value));

  const svg = pateSvgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': cfg.label
  });

  svg.appendChild(pateSvgEl('text', {
    x: 4, y: 16, 'font-size': compact ? '11.5' : '12.5', 'font-weight': '600', fill: '#475569'
  }, cfg.label));

  const fillMap = {
    best: '#0F6E58',
    par: '#1E3A5F',
    base: '#94A3B8',
    prior: '#CBD5E1'
  };

  cfg.rows.forEach((row, i) => {
    const y = topPad + i * rowH;
    const barW = Math.max(8, (row.value / maxVal) * barMaxW);
    const isOurs = row.kind === 'best' || row.kind === 'par';

    svg.appendChild(pateSvgEl('text', {
      x: 4, y: y + 20, 'font-size': compact ? '11' : '12.5',
      'font-weight': isOurs ? '700' : '500',
      fill: isOurs ? '#0F172A' : '#475569'
    }, compact ? row.label.replace('PDiag + ', '').replace(' (ours)', '') : row.label));

    svg.appendChild(pateSvgEl('rect', {
      x: labelW, y: y + 7, width: barMaxW, height: 18, rx: 4, fill: '#F1F5F9'
    }));

    svg.appendChild(pateSvgEl('rect', {
      x: labelW, y: y + 7, width: barW, height: 18, rx: 4, fill: fillMap[row.kind] || '#94A3B8'
    }));

    const textLabel = compact
      ? `${row.value.toFixed(2)} ms`
      : `${row.value.toFixed(2)} ms · ${row.note}`;
    svg.appendChild(pateSvgEl('text', {
      x: labelW + barMaxW + 10, y: y + 20,
      'font-size': compact ? '11' : '12',
      'font-weight': isOurs ? '700' : '500',
      fill: row.kind === 'best' ? '#0F6E58' : (row.kind === 'par' ? '#1E3A5F' : '#475569')
    }, textLabel));
  });

  pateLatHost.replaceChildren(svg);
}

function pateRenderAll() {
  pateRenderPareto();
  pateRenderInspector();
  pateRenderTable();
  pateRenderPills();
}

document.querySelectorAll('[data-pate-corpus]').forEach(btn => {
  btn.addEventListener('click', () => {
    const next = btn.dataset.pateCorpus;
    if (!PATE_BENCHMARKS[next]) return;
    pateCorpusKey = next;
    pateModelName = PATE_BENCHMARKS[next].defaultModel;
    document.querySelectorAll('[data-pate-corpus]').forEach(b => {
      const on = b.dataset.pateCorpus === next;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    pateRenderAll();
  });
});

document.querySelectorAll('[data-pate-x]').forEach(btn => {
  btn.addEventListener('click', () => {
    const next = btn.dataset.pateX;
    if (!PATE_X_META[next]) return;
    pateXKey = next;
    document.querySelectorAll('[data-pate-x]').forEach(b => {
      const on = b.dataset.pateX === next;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    pateRenderPareto();
  });
});

document.querySelectorAll('[data-pate-lat]').forEach(btn => {
  btn.addEventListener('click', () => {
    const next = btn.dataset.pateLat;
    if (!PATE_LATENCY[next]) return;
    pateLatKey = next;
    document.querySelectorAll('[data-pate-lat]').forEach(b => {
      const on = b.dataset.pateLat === next;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    pateRenderLatencyChart();
  });
});

let pateResizeTimer = null;
window.addEventListener('resize', () => {
  if (pateResizeTimer) clearTimeout(pateResizeTimer);
  pateResizeTimer = setTimeout(() => {
    pateRenderPareto();
    pateRenderLatencyChart();
  }, 140);
}, { passive: true });

if (pateParetoEl) {
  pateRenderAll();
}
if (pateLatHost) {
  pateRenderLatencyChart();
}
