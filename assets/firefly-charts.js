/* Interactive visualizations for the AAAI 2027 Firefly project page.
   All quantitative figures are transcribed verbatim from Tables 1, 2, and 3 of the
   AAAI 2027 paper (including camera-ready clarifications).
   Strictly uses DOM / SVG namespace creation (no innerHTML or inline style attributes). */
'use strict';

const FF_SVG_NS = 'http://www.w3.org/2000/svg';

function ffSvgEl(tag, attrs = {}, text = null) {
  const node = document.createElementNS(FF_SVG_NS, tag);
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

function ffHtmlEl(tag, className = null, text = null) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== null) node.textContent = text;
  return node;
}

/* Complete Table 1 benchmark results from the AAAI 2027 Firefly paper */
const FF_BENCHMARKS = {
  ptb: {
    name: 'PTB',
    modality: 'ECG',
    task: '2-class diagnostic ECG classification (15 leads, L = 300, 9,368 test samples)',
    protocol: 'Subject-independent split (Medformer protocol) · 45 nm CMOS op-count energy',
    tableRef: 'Table 1',
    defaultModel: 'Firefly (ours)',
    models: [
      { name: 'Firefly (ours)', firefly: true, snn: true, params: '73.1K', acc: 87.18, prec: 87.79, rec: 82.82, f1: 84.61, auroc: 92.84, energy: 3.13, energyBase: 5.33 },
      { name: 'Prior Spike-SSM', firefly: false, snn: true, params: '75.3K', acc: 80.34, prec: 80.61, rec: 93.84, f1: 86.72, auroc: 84.35, energy: 4.69 },
      { name: 'Mamba (4L-46D)', firefly: false, snn: false, params: '75.6K', acc: 81.90, prec: 86.26, rec: 73.61, f1: 76.06, auroc: 91.22, energy: 125.38 },
      { name: 'iTransformer', firefly: false, snn: false, params: '1.08M', acc: 83.89, prec: 88.25, rec: 76.39, f1: 79.06, auroc: 91.18, energy: 51.51 },
      { name: 'Medformer', firefly: false, snn: false, params: '6.00M', acc: 83.50, prec: 85.19, rec: 77.11, f1: 79.18, auroc: 92.81, energy: 7564.93 },
      { name: 'Reformer', firefly: false, snn: false, params: '778K', acc: 77.96, prec: 81.72, rec: 68.20, f1: 69.65, auroc: 91.13, energy: 3866.06 },
      { name: 'MTST', firefly: false, snn: false, params: '2.60M', acc: 76.59, prec: 79.88, rec: 66.31, f1: 67.38, auroc: 86.86, energy: 8803.84 }
    ]
  },
  adftd: {
    name: 'ADFTD',
    modality: 'EEG',
    task: '3-class Alzheimer’s / FTD / Healthy EEG (19 channels, L = 256, 14,648 test samples)',
    protocol: 'Subject-independent split (Medformer protocol) · 45 nm CMOS op-count energy',
    tableRef: 'Table 1',
    defaultModel: 'Firefly (ours)',
    models: [
      { name: 'Firefly (ours)', firefly: true, snn: true, params: '73.4K', acc: 53.90, prec: 54.28, rec: 45.49, f1: 41.50, auroc: 66.04, energy: 2.81, energyBase: 4.93 },
      { name: 'Prior Spike-SSM', firefly: false, snn: true, params: '75.5K', acc: 52.28, prec: 34.58, rec: 43.26, f1: 38.16, auroc: 62.44, energy: 4.08 },
      { name: 'Mamba (4L-46D)', firefly: false, snn: false, params: '75.8K', acc: 50.45, prec: 48.89, rec: 47.45, f1: 47.87, auroc: 66.19, energy: 107.21 },
      { name: 'Medformer', firefly: false, snn: false, params: '7.98M', acc: 53.27, prec: 51.02, rec: 50.71, f1: 50.65, auroc: 70.93, energy: 11589.69 },
      { name: 'iTransformer', firefly: false, snn: false, params: '835K', acc: 52.60, prec: 46.79, rec: 47.28, f1: 46.79, auroc: 67.26, energy: 104.32 },
      { name: 'Reformer', firefly: false, snn: false, params: '801K', acc: 50.78, prec: 49.64, rec: 49.89, f1: 47.94, auroc: 69.17, energy: 4974.18 },
      { name: 'MTST', firefly: false, snn: false, params: '2.73M', acc: 45.60, prec: 44.70, rec: 45.05, f1: 43.31, auroc: 62.50, energy: 22551.78 }
    ]
  },
  ptbxl: {
    name: 'PTB-XL',
    modality: 'ECG',
    task: '5-class ECG superclass classification (12 leads, L = 250, 39,550 test samples)',
    protocol: 'Subject-independent split (Medformer protocol) · 45 nm CMOS op-count energy',
    tableRef: 'Table 1',
    defaultModel: 'Firefly (ours)',
    models: [
      { name: 'Firefly (ours)', firefly: true, snn: true, params: '73.1K', acc: 73.12, prec: 64.19, rec: 58.97, f1: 60.09, auroc: 88.87, energy: 2.57, energyBase: 4.23 },
      { name: 'Prior Spike-SSM', firefly: false, snn: true, params: '75.2K', acc: 72.93, prec: 64.92, rec: 59.51, f1: 61.27, auroc: 89.26, energy: 3.97 },
      { name: 'Mamba (4L-46D)', firefly: false, snn: false, params: '75.5K', acc: 73.09, prec: 65.58, rec: 58.05, f1: 59.42, auroc: 89.34, energy: 104.32 },
      { name: 'Medformer', firefly: false, snn: false, params: '7.67M', acc: 72.87, prec: 64.14, rec: 60.60, f1: 62.02, auroc: 89.66, energy: 8225.97 },
      { name: 'MTST', firefly: false, snn: false, params: '2.73M', acc: 72.14, prec: 63.84, rec: 60.01, f1: 61.43, auroc: 88.97, energy: 8807.42 },
      { name: 'Reformer', firefly: false, snn: false, params: '860K', acc: 71.72, prec: 63.12, rec: 59.20, f1: 60.69, auroc: 88.80, energy: 3867.83 },
      { name: 'iTransformer', firefly: false, snn: false, params: '835K', acc: 69.28, prec: 59.59, rec: 54.62, f1: 56.20, auroc: 86.71, energy: 51.53 }
    ]
  }
};

/* Table 2 real FPGA-prototyped 3-PE 100 MHz neuromorphic SoC measurements */
const FF_HARDWARE = {
  ptb: {
    label: 'PTB (15 leads, L = 300)',
    rows: [
      { label: 'Prior Spike-SSM (Seq)', latency: 3.57, energy: 389.02, speedup: 1.04, acc: 77.91, kind: 'prior' },
      { label: 'Firefly (Sequential)', latency: 3.70, energy: 421.46, speedup: 1.00, acc: 86.99, kind: 'seq' },
      { label: 'Firefly (Parallel)', latency: 0.65, energy: 89.84, speedup: 5.68, acc: 86.99, kind: 'par' },
      { label: 'Firefly (Par + Mul-Free)', latency: 0.44, energy: 80.70, speedup: 8.38, acc: 87.41, kind: 'best' }
    ]
  },
  adftd: {
    label: 'ADFTD (19 ch, L = 256)',
    rows: [
      { label: 'Prior Spike-SSM (Seq)', latency: 2.98, energy: 324.28, speedup: 1.07, acc: 49.67, kind: 'prior' },
      { label: 'Firefly (Sequential)', latency: 3.18, energy: 346.62, speedup: 1.00, acc: 54.16, kind: 'seq' },
      { label: 'Firefly (Parallel)', latency: 0.56, energy: 81.07, speedup: 5.65, acc: 54.16, kind: 'par' },
      { label: 'Firefly (Par + Mul-Free)', latency: 0.38, energy: 63.20, speedup: 8.30, acc: 54.29, kind: 'best' }
    ]
  },
  ptbxl: {
    label: 'PTB-XL (12 leads, L = 250)',
    rows: [
      { label: 'Prior Spike-SSM (Seq)', latency: 2.97, energy: 323.51, speedup: 1.02, acc: 64.31, kind: 'prior' },
      { label: 'Firefly (Sequential)', latency: 3.02, energy: 328.96, speedup: 1.00, acc: 72.29, kind: 'seq' },
      { label: 'Firefly (Parallel)', latency: 0.54, energy: 66.30, speedup: 5.60, acc: 72.29, kind: 'par' },
      { label: 'Firefly (Par + Mul-Free)', latency: 0.37, energy: 54.02, speedup: 8.16, acc: 72.18, kind: 'best' }
    ]
  }
};

const FF_METRIC_META = {
  acc: { label: 'Accuracy (%)', short: 'Accuracy' },
  f1: { label: 'Macro-F1 (%)', short: 'Macro-F1' },
  auroc: { label: 'AUROC (%)', short: 'AUROC' }
};

let ffDatasetKey = 'ptb';
let ffMetricKey = 'acc';
let ffModelName = FF_BENCHMARKS.ptb.defaultModel;
let ffHwDatasetKey = 'ptb';

const ffParetoEl = document.getElementById('firefly-pareto-chart');
const ffTableHead = document.getElementById('firefly-results-thead');
const ffTableBody = document.getElementById('firefly-results-tbody');
const ffPillsWrap = document.getElementById('firefly-model-pills');
const ffHwHost = document.getElementById('firefly-hw-svg-host');

function ffGetColor(model) {
  if (model.firefly) return '#0F6E58';
  if (model.snn) return '#1E3A5F';
  if (model.name === 'Medformer') return '#991B1B';
  return '#64748B';
}

function ffBoxesOverlap(a, b, margin = 4) {
  return !(
    a.x2 + margin < b.x1 ||
    a.x1 - margin > b.x2 ||
    a.y2 + margin < b.y1 ||
    a.y1 - margin > b.y2
  );
}

function ffIsCompact(el) {
  if (el && el.clientWidth > 0) return el.clientWidth < 500;
  return typeof window !== 'undefined' && window.innerWidth <= 760;
}

function ffComputeLabels(points, bounds, compact) {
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
        { dx: 9, dy: 15, anchor: 'start', bias: 6 },
        { dx: -9, dy: 15, anchor: 'end', bias: 6 }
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
    let label = pt.model.name;
    if (label === 'Firefly (ours)') label = 'Firefly';
    if (label === 'Prior Spike-SSM') label = compact ? 'Prior SSM' : 'Prior Spike-SSM';
    if (label === 'Mamba (4L-46D)') label = compact ? 'Mamba' : 'Mamba (75K)';
    if (compact && label === 'iTransformer') label = 'iTrans.';

    const charW = compact ? (pt.model.firefly ? 7.2 : 6.2) : (pt.model.firefly ? 8.3 : 7.3);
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

      let penalty = cand.bias + (pt.model.firefly ? 0 : (cand.dy < 0 ? 1 : 0));
      const edgePad = compact ? 2 : 4;
      if (box.x1 < bounds.left + edgePad || box.x2 > bounds.right - edgePad || box.y1 < bounds.top + edgePad || box.y2 > bounds.bottom - edgePad) {
        penalty += 5000;
      }
      pointBoxes.forEach(pb => {
        if (ffBoxesOverlap(box, pb, compact ? 1.5 : 2)) penalty += 1200;
      });
      placedBoxes.forEach(lb => {
        if (ffBoxesOverlap(box, lb, compact ? 3.5 : 5)) penalty += 2000;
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

function ffSelectModel(name) {
  ffModelName = name;
  ffRenderPareto();
  ffRenderInspector();
  ffUpdateTableSelection();
  ffUpdatePillSelection();
}

function ffRenderPareto() {
  if (!ffParetoEl) return;
  const compact = ffIsCompact(ffParetoEl);
  const ds = FF_BENCHMARKS[ffDatasetKey];
  const metricInfo = FF_METRIC_META[ffMetricKey];
  const width = compact ? 430 : 680;
  const height = compact ? 316 : 404;
  const pad = compact
    ? { left: 40, right: 18, top: 34, bottom: 48 }
    : { left: 60, right: 36, top: 38, bottom: 58 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const innerTop = pad.top + (compact ? 17 : 18);
  const innerBottom = height - pad.bottom - 10;
  const innerH = innerBottom - innerTop;

  const vals = ds.models.map(m => m[ffMetricKey]);
  const minVal = Math.max(0, Math.floor((Math.min(...vals) - 4) / 5) * 5);
  const maxVal = Math.min(100, Math.ceil((Math.max(...vals) + 2) / 5) * 5);

  const logMin = 0; // 1 mJ
  const logMax = 4.55; // ~35,480 mJ
  const xPos = energy => pad.left + ((Math.log10(energy) - logMin) / (logMax - logMin)) * plotW;
  const yPos = v => innerTop + ((maxVal - v) / Math.max(1, maxVal - minVal)) * innerH;

  const svg = ffSvgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': `${ds.name} ${metricInfo.label} versus estimated op-count energy chart`
  });

  const defs = ffSvgEl('defs');
  const grad = ffSvgEl('linearGradient', { id: 'ff-pareto-tint', x1: '0', y1: '0', x2: '1', y2: '1' });
  grad.appendChild(ffSvgEl('stop', { offset: '0%', 'stop-color': '#ECFDF5', 'stop-opacity': '0.8' }));
  grad.appendChild(ffSvgEl('stop', { offset: '60%', 'stop-color': '#FFFFFF', 'stop-opacity': '0' }));
  defs.appendChild(grad);
  svg.appendChild(defs);

  svg.appendChild(ffSvgEl('rect', {
    x: pad.left,
    y: pad.top,
    width: plotW,
    height: plotH,
    fill: 'url(#ff-pareto-tint)',
    stroke: '#E2E8F0',
    'stroke-width': '1',
    rx: 6
  }));

  const yTicks = compact ? 4 : 5;
  const tickFont = compact ? '11.5' : '13';
  for (let i = 0; i <= yTicks; i += 1) {
    const val = minVal + ((maxVal - minVal) * i) / yTicks;
    const yy = yPos(val);
    svg.appendChild(ffSvgEl('line', {
      x1: pad.left,
      y1: yy,
      x2: width - pad.right,
      y2: yy,
      stroke: '#E2E8F0',
      'stroke-width': '1',
      'stroke-dasharray': '4 4'
    }));
    svg.appendChild(ffSvgEl('text', {
      x: pad.left - (compact ? 8 : 12),
      y: yy + 4,
      'text-anchor': 'end',
      'font-size': tickFont,
      'font-weight': '500',
      fill: '#475569'
    }, val.toFixed(0)));
  }

  [1, 10, 100, 1000, 10000].forEach(tickVal => {
    const xx = xPos(tickVal);
    svg.appendChild(ffSvgEl('line', {
      x1: xx,
      y1: pad.top,
      x2: xx,
      y2: height - pad.bottom,
      stroke: '#E2E8F0',
      'stroke-width': '1'
    }));
    const labelStr = tickVal >= 1000 ? `${tickVal / 1000}k` : String(tickVal);
    svg.appendChild(ffSvgEl('text', {
      x: xx,
      y: height - pad.bottom + (compact ? 18 : 22),
      'text-anchor': 'middle',
      'font-size': tickFont,
      'font-weight': '500',
      fill: '#475569'
    }, compact ? labelStr : `${labelStr} mJ`));
  });

  svg.appendChild(ffSvgEl('text', {
    x: pad.left,
    y: compact ? 20 : 22,
    'font-size': compact ? '12' : '13.5',
    'font-weight': '700',
    fill: '#1E293B'
  }, `↑ ${metricInfo.label}`));

  svg.appendChild(ffSvgEl('text', {
    x: width - pad.right,
    y: height - (compact ? 8 : 10),
    'text-anchor': 'end',
    'font-size': compact ? '11.5' : '13.5',
    'font-weight': '600',
    fill: '#475569'
  }, compact ? 'Estimated Op-Count Energy (mJ, log₁₀) →' : 'Estimated 45 nm Op-Count Energy per Inference (mJ, log₁₀ scale) →'));

  const points = ds.models.map(m => ({
    model: m,
    x: xPos(m.energy),
    y: yPos(m[ffMetricKey])
  }));

  const placements = ffComputeLabels(points, {
    left: pad.left,
    top: pad.top,
    right: width - pad.right,
    bottom: height - pad.bottom
  }, compact);

  points.forEach((pt, idx) => {
    const m = pt.model;
    const lbl = placements[idx];
    const isSelected = m.name === ffModelName;
    const color = ffGetColor(m);
    const group = ffSvgEl('g', {
      class: 'pareto-point-group',
      role: 'button',
      tabindex: '0',
      'aria-label': `Select ${m.name}: ${m[ffMetricKey].toFixed(2)}% ${metricInfo.short}, ${m.energy.toFixed(2)} mJ`
    });
    group.appendChild(ffSvgEl('title', {}, `${m.name} (${m.params}): ${m[ffMetricKey].toFixed(2)}% ${metricInfo.short} · ${m.energy.toFixed(2)} mJ`));

    if (isSelected) {
      group.appendChild(ffSvgEl('circle', {
        cx: pt.x.toFixed(1),
        cy: pt.y.toFixed(1),
        r: compact ? '12.5' : '15',
        fill: color,
        opacity: '0.16'
      }));
    }

    const r = m.firefly ? (isSelected ? (compact ? 7.5 : 8.5) : (compact ? 6.5 : 7.5)) : (isSelected ? (compact ? 6.5 : 7.5) : (compact ? 5.2 : 6));
    group.appendChild(ffSvgEl('circle', {
      cx: pt.x.toFixed(1),
      cy: pt.y.toFixed(1),
      r: String(r),
      fill: color,
      stroke: '#FFFFFF',
      'stroke-width': isSelected ? '2.5' : '2'
    }));

    group.appendChild(ffSvgEl('text', {
      x: lbl.x.toFixed(1),
      y: lbl.y.toFixed(1),
      'text-anchor': lbl.anchor,
      'font-size': compact ? (m.firefly ? '11.2' : '10.5') : (m.firefly ? '13' : '12'),
      'font-weight': m.firefly || isSelected ? '700' : '500',
      fill: m.firefly ? '#064E3B' : '#334155',
      stroke: '#FFFFFF',
      'stroke-width': compact ? '3' : '3.5',
      'paint-order': 'stroke'
    }, lbl.label));

    group.addEventListener('click', () => ffSelectModel(m.name));
    group.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        ffSelectModel(m.name);
      }
    });

    svg.appendChild(group);
  });

  ffParetoEl.replaceChildren(svg);
}

function ffRenderInspector() {
  const ds = FF_BENCHMARKS[ffDatasetKey];
  const m = ds.models.find(x => x.name === ffModelName) || ds.models[0];
  const med = ds.models.find(x => x.name === 'Medformer');
  const metricInfo = FF_METRIC_META[ffMetricKey];

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText('ff-inspector-title', `${ds.name} · ${m.name}`);
  setText('ff-inspector-big-value', `${m[ffMetricKey].toFixed(2)}%`);
  setText('ff-inspector-metric-name', `${metricInfo.label} · ${m.params} parameters`);
  setText('ff-inspector-f1', `${m.f1.toFixed(2)}%`);
  setText('ff-inspector-auroc', `${m.auroc.toFixed(2)}%`);
  setText('ff-inspector-prec-rec', `${m.prec.toFixed(1)} / ${m.rec.toFixed(1)}%`);
  setText(
    'ff-inspector-energy',
    m.energyBase ? `${m.energy.toFixed(2)} mJ (base ${m.energyBase.toFixed(2)})` : `${m.energy.toFixed(2)} mJ`
  );

  if (med && m.name !== 'Medformer') {
    const ratio = med.energy / m.energy;
    const diff = m[ffMetricKey] - med[ffMetricKey];
    const diffStr = `${diff >= 0 ? '+' : ''}${diff.toFixed(2)} pp`;
    const ratioStr = ratio >= 1
      ? `${ratio >= 100 ? Math.round(ratio).toLocaleString() : ratio.toFixed(1)}× lower`
      : `${(1 / ratio).toFixed(1)}× higher`;
    setText(
      'ff-inspector-comparison',
      `Compared with Medformer: ${ratioStr} op-count energy (${m.energy.toFixed(2)} vs. ${med.energy.toFixed(2)} mJ) with ${diffStr} in ${metricInfo.short}.`
    );
  } else {
    setText(
      'ff-inspector-comparison',
      `Reference dense medical Transformer baseline (${m.params} parameters, ${m.energy.toFixed(2)} mJ estimated op-count energy).`
    );
  }
}

function ffRenderTable() {
  if (!ffTableHead || !ffTableBody) return;
  const ds = FF_BENCHMARKS[ffDatasetKey];
  const med = ds.models.find(x => x.name === 'Medformer');

  const titleEl = document.getElementById('ff-table-title');
  const protoEl = document.getElementById('ff-table-protocol');
  if (titleEl) titleEl.textContent = `${ds.name} Quantitative Results (${ds.tableRef})`;
  if (protoEl) protoEl.textContent = ds.task;

  const bestAcc = Math.max(...ds.models.map(m => m.acc));
  const bestPrec = Math.max(...ds.models.map(m => m.prec));
  const bestRec = Math.max(...ds.models.map(m => m.rec));
  const bestF1 = Math.max(...ds.models.map(m => m.f1));
  const bestAur = Math.max(...ds.models.map(m => m.auroc));
  const bestEnergy = Math.min(...ds.models.map(m => m.energy));

  const frag = document.createDocumentFragment();
  ds.models.forEach(m => {
    const tr = ffHtmlEl('tr');
    if (m.firefly) tr.classList.add('spike-row');
    if (m.name === ffModelName) tr.classList.add('selected-row');
    tr.dataset.model = m.name;

    const th = ffHtmlEl('th', null, m.name);
    th.scope = 'row';
    tr.appendChild(th);

    const addTd = (val, isBest = false) => {
      const td = ffHtmlEl('td', isBest ? 'best-val' : null, val);
      tr.appendChild(td);
    };

    addTd(m.snn ? 'Yes' : 'No', false);
    addTd(m.params, m.firefly);
    addTd(m.acc.toFixed(2), m.acc === bestAcc);
    addTd(m.prec.toFixed(2), m.prec === bestPrec);
    addTd(m.rec.toFixed(2), m.rec === bestRec);
    addTd(m.f1.toFixed(2), m.f1 === bestF1);
    addTd(m.auroc.toFixed(2), m.auroc === bestAur);
    addTd(m.energyBase ? `${m.energyBase.toFixed(2)} / ${m.energy.toFixed(2)}` : m.energy.toFixed(2), m.energy === bestEnergy);

    if (med) {
      const ratio = med.energy / m.energy;
      const ratioText = m.name === 'Medformer'
        ? '1.0× (Ref)'
        : (ratio >= 1
          ? `${ratio >= 100 ? Math.round(ratio).toLocaleString() : ratio.toFixed(1)}× lower`
          : `${(1 / ratio).toFixed(1)}× higher`);
      addTd(ratioText, m.energy === bestEnergy);
    }

    tr.addEventListener('click', () => ffSelectModel(m.name));
    frag.appendChild(tr);
  });

  ffTableBody.replaceChildren(frag);
}

function ffUpdateTableSelection() {
  if (!ffTableBody) return;
  ffTableBody.querySelectorAll('tr').forEach(tr => {
    tr.classList.toggle('selected-row', tr.dataset.model === ffModelName);
  });
}

function ffRenderPills() {
  if (!ffPillsWrap) return;
  const ds = FF_BENCHMARKS[ffDatasetKey];
  const frag = document.createDocumentFragment();
  ds.models.forEach(m => {
    const btn = ffHtmlEl('button', 'model-pill', m.name);
    btn.type = 'button';
    btn.dataset.model = m.name;
    if (m.name === ffModelName) {
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
    } else {
      btn.setAttribute('aria-pressed', 'false');
    }
    btn.addEventListener('click', () => ffSelectModel(m.name));
    frag.appendChild(btn);
  });
  ffPillsWrap.replaceChildren(frag);
}

function ffUpdatePillSelection() {
  if (!ffPillsWrap) return;
  ffPillsWrap.querySelectorAll('.model-pill').forEach(btn => {
    const active = btn.dataset.model === ffModelName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function ffSelectDataset(dsKey) {
  ffDatasetKey = dsKey;
  ffModelName = FF_BENCHMARKS[dsKey].defaultModel;
  document.querySelectorAll('[data-ff-dataset]').forEach(btn => {
    const active = btn.dataset.ffDataset === dsKey;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  ffRenderPareto();
  ffRenderInspector();
  ffRenderTable();
  ffRenderPills();
}

function ffSelectMetric(mKey) {
  ffMetricKey = mKey;
  document.querySelectorAll('[data-ff-metric]').forEach(btn => {
    const active = btn.dataset.ffMetric === mKey;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  ffRenderPareto();
  ffRenderInspector();
}

/* Interactive Real-Hardware Latency & Dynamic Energy Bar Chart (Table 2) */
function ffRenderHardwareBars() {
  if (!ffHwHost) return;
  const compact = ffIsCompact(ffHwHost);
  const hw = FF_HARDWARE[ffHwDatasetKey];
  const maxLat = Math.max(...hw.rows.map(r => r.latency));

  const width = compact ? 380 : 540;
  const rowH = compact ? 52 : 48;
  const topPad = 24;
  const height = topPad + hw.rows.length * rowH + 16;
  const labelW = compact ? 136 : 176;
  const rightPad = compact ? 108 : 138;
  const barW = width - labelW - rightPad;

  const svg = ffSvgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': `Measured 100 MHz FPGA hardware latency on ${hw.label}`
  });

  svg.appendChild(ffSvgEl('text', {
    x: 4,
    y: 14,
    'font-size': compact ? '10.5' : '11.5',
    'font-weight': '700',
    fill: '#475569'
  }, `Per-sample latency on 3-PE 100 MHz FPGA · ${hw.label}`));

  const colors = {
    prior: '#94A3B8',
    seq: '#64748B',
    par: '#1E3A5F',
    best: '#0F6E58'
  };

  hw.rows.forEach((row, i) => {
    const y = topPad + i * rowH;
    const fillW = Math.max(8, (row.latency / maxLat) * barW);
    const isBest = row.kind === 'best';

    svg.appendChild(ffSvgEl('text', {
      x: labelW - 10,
      y: y + 22,
      'text-anchor': 'end',
      'font-size': compact ? '11' : '12.5',
      'font-weight': isBest ? '700' : '500',
      fill: isBest ? '#064E3B' : '#334155'
    }, row.label));

    svg.appendChild(ffSvgEl('rect', {
      x: labelW,
      y: y + 8,
      width: barW,
      height: 20,
      rx: 5,
      fill: '#F1F5F9',
      stroke: '#E2E8F0',
      'stroke-width': '1'
    }));

    svg.appendChild(ffSvgEl('rect', {
      x: labelW,
      y: y + 8,
      width: fillW.toFixed(1),
      height: 20,
      rx: 5,
      fill: colors[row.kind]
    }));

    const summary = isBest
      ? `${row.latency.toFixed(2)}s (${row.speedup.toFixed(2)}×)`
      : (row.kind === 'par' ? `${row.latency.toFixed(2)}s (${row.speedup.toFixed(2)}×)` : `${row.latency.toFixed(2)}s`);

    svg.appendChild(ffSvgEl('text', {
      x: labelW + barW + 10,
      y: y + 22,
      'font-size': compact ? '11' : '12.5',
      'font-weight': isBest ? '700' : '600',
      fill: isBest ? '#0F6E58' : '#334155'
    }, summary));

    svg.appendChild(ffSvgEl('text', {
      x: labelW,
      y: y + 41,
      'font-size': compact ? '9.8' : '10.8',
      fill: '#64748B'
    }, `Dynamic energy: ${row.energy.toFixed(1)} mJ · Int8 Acc: ${row.acc.toFixed(2)}%`));
  });

  ffHwHost.replaceChildren(svg);
}

function initFireflyCharts() {
  if (!ffParetoEl && !ffHwHost) return;

  document.querySelectorAll('[data-ff-dataset]').forEach(btn => {
    btn.addEventListener('click', () => ffSelectDataset(btn.dataset.ffDataset));
  });
  document.querySelectorAll('[data-ff-metric]').forEach(btn => {
    btn.addEventListener('click', () => ffSelectMetric(btn.dataset.ffMetric));
  });
  document.querySelectorAll('[data-ff-hw]').forEach(btn => {
    btn.addEventListener('click', () => {
      ffHwDatasetKey = btn.dataset.ffHw;
      document.querySelectorAll('[data-ff-hw]').forEach(b => {
        const active = b.dataset.ffHw === ffHwDatasetKey;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      ffRenderHardwareBars();
    });
  });

  ffSelectDataset('ptb');
  ffRenderHardwareBars();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      ffRenderPareto();
      ffRenderHardwareBars();
    }, 140);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFireflyCharts);
} else {
  initFireflyCharts();
}
