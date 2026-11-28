/* Interactive visualizations for the MICCAI 2026 SpikeMamba project page.
   All quantitative figures are transcribed verbatim from Tables 1, 2, and 3 of the
   MICCAI 2026 camera-ready paper.
   Strictly uses DOM / SVG namespace creation (no innerHTML or inline style attributes). */
'use strict';

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}, text = null) {
  const node = document.createElementNS(SVG_NS, tag);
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

function htmlEl(tag, className = null, text = null) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== null) node.textContent = text;
  return node;
}

/* Complete benchmark results from Tables 2 & 3 of the MICCAI 2026 camera-ready paper */
const BENCHMARKS = {
  ptb: {
    name: 'PTB',
    modality: 'ECG',
    task: '2-class diagnostic ECG classification (12 leads, 500 Hz, 14,552 samples)',
    protocol: 'Subject-independent split (Medformer protocol · 10-run bootstrap)',
    tableRef: 'Table 2',
    hasSensitivity: false,
    defaultModel: 'SpikeMamba-L',
    models: [
      { name: 'SpikeMamba-L', spike: true, params: '8.63M', acc: 91.72, prec: 93.23, rec: 94.78, f1: 94.00, auroc: 94.92, energy: 322.91 },
      { name: 'SpikeMamba-M', spike: true, params: '1.11M', acc: 89.00, prec: 88.83, rec: 95.98, f1: 92.27, auroc: 92.73, energy: 46.78 },
      { name: 'SpikeMamba-T', spike: true, params: '75.3K', acc: 80.34, prec: 80.61, rec: 93.84, f1: 86.72, auroc: 84.35, energy: 4.69 },
      { name: 'Medformer', spike: false, params: '6.00M', acc: 83.50, prec: 85.19, rec: 77.11, f1: 79.18, auroc: 92.81, energy: 7564.93 },
      { name: 'iTransformer', spike: false, params: '1.08M', acc: 83.89, prec: 88.25, rec: 76.39, f1: 79.06, auroc: 91.18, energy: 51.51 },
      { name: 'Reformer', spike: false, params: '778K', acc: 77.96, prec: 81.72, rec: 68.20, f1: 69.65, auroc: 91.13, energy: 3866.06 },
      { name: 'MTST', spike: false, params: '2.60M', acc: 76.59, prec: 79.88, rec: 66.31, f1: 67.38, auroc: 86.86, energy: 8803.84 }
    ]
  },
  ptbxl: {
    name: 'PTB-XL',
    modality: 'ECG',
    task: '5-class ECG superclass classification (12 leads, 500 Hz, 21,799 samples)',
    protocol: 'Subject-independent split (Medformer protocol · 10-run bootstrap)',
    tableRef: 'Table 2',
    hasSensitivity: false,
    defaultModel: 'SpikeMamba-M',
    models: [
      { name: 'SpikeMamba-L', spike: true, params: '8.63M', acc: 74.16, prec: 68.42, rec: 59.79, f1: 60.91, auroc: 90.19, energy: 260.41 },
      { name: 'SpikeMamba-M', spike: true, params: '1.11M', acc: 74.13, prec: 67.10, rec: 60.70, f1: 62.50, auroc: 90.30, energy: 37.09 },
      { name: 'SpikeMamba-T', spike: true, params: '75.2K', acc: 72.93, prec: 64.92, rec: 59.51, f1: 61.27, auroc: 89.26, energy: 3.97 },
      { name: 'Medformer', spike: false, params: '7.67M', acc: 72.87, prec: 64.14, rec: 60.60, f1: 62.02, auroc: 89.66, energy: 8225.97 },
      { name: 'MTST', spike: false, params: '2.73M', acc: 72.14, prec: 63.84, rec: 60.01, f1: 61.43, auroc: 88.97, energy: 8807.42 },
      { name: 'Reformer', spike: false, params: '860K', acc: 71.72, prec: 63.12, rec: 59.20, f1: 60.69, auroc: 88.80, energy: 3867.83 },
      { name: 'iTransformer', spike: false, params: '835K', acc: 69.28, prec: 59.59, rec: 54.62, f1: 56.20, auroc: 86.71, energy: 51.53 }
    ]
  },
  adftd: {
    name: 'ADFTD',
    modality: 'EEG',
    task: '3-class Alzheimer’s / Frontotemporal Dementia EEG (19 channels, 256 Hz)',
    protocol: 'Subject-independent split (Medformer protocol · 10-run bootstrap)',
    tableRef: 'Table 2',
    hasSensitivity: false,
    defaultModel: 'SpikeMamba-L',
    models: [
      { name: 'SpikeMamba-L', spike: true, params: '8.63M', acc: 53.62, prec: 50.04, rec: 47.33, f1: 46.58, auroc: 70.04, energy: 262.53 },
      { name: 'SpikeMamba-M', spike: true, params: '1.11M', acc: 52.02, prec: 63.55, rec: 44.98, f1: 40.01, auroc: 66.73, energy: 41.74 },
      { name: 'SpikeMamba-T', spike: true, params: '75.5K', acc: 52.28, prec: 34.58, rec: 43.26, f1: 38.16, auroc: 62.44, energy: 4.08 },
      { name: 'Medformer', spike: false, params: '7.98M', acc: 53.27, prec: 51.02, rec: 50.71, f1: 50.65, auroc: 70.93, energy: 11589.69 },
      { name: 'iTransformer', spike: false, params: '835K', acc: 52.60, prec: 46.79, rec: 47.28, f1: 46.79, auroc: 67.26, energy: 104.32 },
      { name: 'Reformer', spike: false, params: '801K', acc: 50.78, prec: 49.64, rec: 49.89, f1: 47.94, auroc: 69.17, energy: 4974.18 },
      { name: 'MTST', spike: false, params: '2.73M', acc: 45.60, prec: 44.70, rec: 45.05, f1: 43.31, auroc: 62.50, energy: 22551.78 }
    ]
  },
  chbmit: {
    name: 'CHB-MIT',
    modality: 'EEG',
    task: '2-class seizure prediction across 969 hours of scalp EEG (24 subjects, 198 seizures)',
    protocol: 'Segment-level random 6:2:2 split · 10-run bootstrap',
    tableRef: 'Table 3',
    hasSensitivity: true,
    defaultModel: 'SpikeMamba-M',
    models: [
      { name: 'SpikeMamba-L', spike: true, params: '8.63M', sens: 89.15, acc: 80.48, prec: 60.49, rec: 89.15, f1: 72.01, auroc: 91.59, energy: 320.07 },
      { name: 'SpikeMamba-M', spike: true, params: '1.11M', sens: 81.34, acc: 88.57, prec: 78.92, rec: 81.34, f1: 80.02, auroc: 94.48, energy: 56.86 },
      { name: 'SpikeMamba-T', spike: true, params: '75.4K', sens: 76.73, acc: 84.49, prec: 70.89, rec: 76.73, f1: 73.61, auroc: 91.35, energy: 6.63 },
      { name: 'Medformer', spike: false, params: '7.30M', sens: 59.95, acc: 83.79, prec: 81.42, rec: 76.52, f1: 78.35, auroc: 88.96, energy: 3914.08 }
    ]
  },
  mitbih: {
    name: 'MIT-BIH',
    modality: 'ECG',
    task: '5-class ECG heartbeat arrhythmia classification (N, S, V, F, Q)',
    protocol: 'Segment-level random 6:2:2 split · 10-run bootstrap',
    tableRef: 'Table 3',
    hasSensitivity: false,
    defaultModel: 'SpikeMamba-M',
    models: [
      { name: 'SpikeMamba-L', spike: true, params: '8.63M', acc: 97.05, prec: 82.61, rec: 94.18, f1: 86.37, auroc: 99.44, energy: 366.54 },
      { name: 'SpikeMamba-M', spike: true, params: '1.11M', acc: 98.87, prec: 93.14, rec: 97.01, f1: 94.81, auroc: 99.79, energy: 48.19 },
      { name: 'SpikeMamba-T', spike: true, params: '74.5K', acc: 86.84, prec: 58.73, rec: 82.56, f1: 64.86, auroc: 95.94, energy: 4.23 },
      { name: 'Medformer', spike: false, params: '16.16M', acc: 98.99, prec: 95.43, rec: 95.14, f1: 95.28, auroc: 99.76, energy: 2147.43 }
    ]
  }
};

/* Table 1 operation breakdown & empirical spike firing rate (SFR) */
const SPARSITY_DATA = [
  { dataset: 'ADFTD (EEG)', model: 'SpikeMamba-L', sfr: 12.37, macM: 38.8, spikeM: 10821.3, totalM: 10860.1, macPct: 0.36, spikePct: 99.64, energy: 262.53 },
  { dataset: 'ADFTD (EEG)', model: 'SpikeMamba-M', sfr: 13.67, macM: 14.1, spikeM: 1363.1, totalM: 1377.3, macPct: 1.03, spikePct: 98.97, energy: 41.74 },
  { dataset: 'ADFTD (EEG)', model: 'SpikeMamba-T', sfr: 12.71, macM: 3.5, spikeM: 89.1, totalM: 92.7, macPct: 3.81, spikePct: 96.19, energy: 4.08 },
  { dataset: 'PTB (ECG)', model: 'SpikeMamba-L', sfr: 13.16, macM: 24.7, spikeM: 8454.1, totalM: 8478.9, macPct: 0.29, spikePct: 99.71, energy: 322.91 },
  { dataset: 'PTB (ECG)', model: 'SpikeMamba-M', sfr: 13.41, macM: 8.2, spikeM: 1065.0, totalM: 1073.2, macPct: 0.77, spikePct: 99.23, energy: 46.78 },
  { dataset: 'PTB (ECG)', model: 'SpikeMamba-T', sfr: 14.09, macM: 2.1, spikeM: 69.6, totalM: 71.7, macPct: 2.87, spikePct: 97.13, energy: 4.69 },
  { dataset: 'PTB-XL (ECG)', model: 'SpikeMamba-L', sfr: 12.81, macM: 24.7, spikeM: 8454.1, totalM: 8478.9, macPct: 0.29, spikePct: 99.71, energy: 260.41 },
  { dataset: 'PTB-XL (ECG)', model: 'SpikeMamba-M', sfr: 12.98, macM: 8.2, spikeM: 1065.0, totalM: 1073.2, macPct: 0.77, spikePct: 99.23, energy: 37.09 },
  { dataset: 'PTB-XL (ECG)', model: 'SpikeMamba-T', sfr: 15.89, macM: 2.1, spikeM: 69.6, totalM: 71.7, macPct: 2.87, spikePct: 97.13, energy: 3.97 }
];

const METRIC_META = {
  acc: { label: 'Accuracy (%)', short: 'Accuracy' },
  f1: { label: 'F1 Score (%)', short: 'F1 Score' },
  auroc: { label: 'AUROC (%)', short: 'AUROC' },
  sens: { label: 'Seizure Sensitivity (%)', short: 'Sensitivity' }
};

const MODEL_COLORS = {
  'SpikeMamba-L': '#0B5345',
  'SpikeMamba-M': '#0F766E',
  'SpikeMamba-T': '#0D9488',
  Baseline: '#64748B',
  Medformer: '#991B1B'
};

let activeDatasetKey = 'ptb';
let activeMetricKey = 'acc';
let activeModelName = BENCHMARKS.ptb.defaultModel;

const paretoContainer = document.getElementById('pareto-chart');
const resultsTableHead = document.getElementById('results-thead');
const resultsTableBody = document.getElementById('results-tbody');
const modelPillsWrap = document.getElementById('model-pills');
const sensTabBtn = document.querySelector('[data-metric="sens"]');

function getMetricColor(model) {
  if (model.spike) return MODEL_COLORS[model.name] || '#0F766E';
  if (model.name === 'Medformer') return MODEL_COLORS.Medformer;
  return MODEL_COLORS.Baseline;
}

function boxesOverlap(a, b, margin = 4) {
  return !(
    a.x2 + margin < b.x1 ||
    a.x1 - margin > b.x2 ||
    a.y2 + margin < b.y1 ||
    a.y1 - margin > b.y2
  );
}

function isCompactContainer(el) {
  if (el && el.clientWidth > 0) {
    return el.clientWidth < 500;
  }
  return typeof window !== 'undefined' && window.innerWidth <= 760;
}

function computeLabelPlacements(points, bounds, compact = false) {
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
    let label = pt.model.spike ? pt.model.name.replace('SpikeMamba-', 'SM-') : pt.model.name;
    if (compact && label === 'iTransformer') label = 'iTrans.';
    const charW = compact ? (pt.model.spike ? 7.0 : 6.2) : (pt.model.spike ? 8.2 : 7.3);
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

      let penalty = cand.bias + (pt.model.spike ? 0 : (cand.dy < 0 ? 1 : 0));
      const edgePad = compact ? 2 : 4;
      if (box.x1 < bounds.left + edgePad || box.x2 > bounds.right - edgePad || box.y1 < bounds.top + edgePad || box.y2 > bounds.bottom - edgePad) {
        penalty += 5000;
      }
      pointBoxes.forEach(pb => {
        if (boxesOverlap(box, pb, compact ? 1.5 : 2)) penalty += 1200;
      });
      placedBoxes.forEach(lb => {
        if (boxesOverlap(box, lb, compact ? 3.5 : 5)) penalty += 2000;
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

function selectModel(modelName) {
  activeModelName = modelName;
  renderParetoChart();
  renderInspector();
  updateTableSelection();
  updatePillSelection();
}

function renderParetoChart() {
  if (!paretoContainer) return;
  const compact = isCompactContainer(paretoContainer);
  const ds = BENCHMARKS[activeDatasetKey];
  const metricInfo = METRIC_META[activeMetricKey];
  const width = compact ? 430 : 680;
  const height = compact ? 316 : 404;
  const pad = compact
    ? { left: 40, right: 18, top: 34, bottom: 48 }
    : { left: 60, right: 36, top: 38, bottom: 58 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  // Inner vertical inset keeps 99%-100% points (e.g., MIT-BIH) comfortably inside the plot area
  const innerTop = pad.top + (compact ? 17 : 18);
  const innerBottom = height - pad.bottom - 10;
  const innerH = innerBottom - innerTop;

  const vals = ds.models.map(m => m[activeMetricKey]);
  const minVal = Math.max(0, Math.floor((Math.min(...vals) - 4) / 5) * 5);
  const maxVal = Math.min(100, Math.ceil((Math.max(...vals) + 2) / 5) * 5);

  const logMin = 0; // 1 mJ
  const logMax = 4.55; // ~35,480 mJ
  const xPos = energy => pad.left + ((Math.log10(energy) - logMin) / (logMax - logMin)) * plotW;
  const yPos = v => innerTop + ((maxVal - v) / Math.max(1, maxVal - minVal)) * innerH;

  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': `${ds.name} ${metricInfo.label} versus estimated energy chart`
  });

  const defs = svgEl('defs');
  const grad = svgEl('linearGradient', { id: 'pareto-tint', x1: '0', y1: '0', x2: '1', y2: '1' });
  grad.appendChild(svgEl('stop', { offset: '0%', 'stop-color': '#ECFDF5', 'stop-opacity': '0.75' }));
  grad.appendChild(svgEl('stop', { offset: '60%', 'stop-color': '#FFFFFF', 'stop-opacity': '0' }));
  defs.appendChild(grad);
  svg.appendChild(defs);

  svg.appendChild(svgEl('rect', {
    x: pad.left,
    y: pad.top,
    width: plotW,
    height: plotH,
    fill: 'url(#pareto-tint)',
    stroke: '#E2E8F0',
    'stroke-width': '1',
    rx: 6
  }));

  const yTicks = compact ? 4 : 5;
  const tickFont = compact ? '11.5' : '13';
  for (let i = 0; i <= yTicks; i += 1) {
    const val = minVal + ((maxVal - minVal) * i) / yTicks;
    const yy = yPos(val);
    svg.appendChild(svgEl('line', {
      x1: pad.left,
      y1: yy,
      x2: width - pad.right,
      y2: yy,
      stroke: '#E2E8F0',
      'stroke-width': '1',
      'stroke-dasharray': '4 4'
    }));
    svg.appendChild(svgEl('text', {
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
    svg.appendChild(svgEl('line', {
      x1: xx,
      y1: pad.top,
      x2: xx,
      y2: height - pad.bottom,
      stroke: '#E2E8F0',
      'stroke-width': '1'
    }));
    const labelStr = tickVal >= 1000 ? `${tickVal / 1000}k` : String(tickVal);
    svg.appendChild(svgEl('text', {
      x: xx,
      y: height - pad.bottom + (compact ? 18 : 22),
      'text-anchor': 'middle',
      'font-size': tickFont,
      'font-weight': '500',
      fill: '#475569'
    }, compact ? labelStr : `${labelStr} mJ`));
  });

  svg.appendChild(svgEl('text', {
    x: pad.left,
    y: compact ? 20 : 22,
    'font-size': compact ? '12' : '13.5',
    'font-weight': '700',
    fill: '#1E293B'
  }, `↑ ${metricInfo.label}`));

  svg.appendChild(svgEl('text', {
    x: width - pad.right,
    y: height - (compact ? 8 : 10),
    'text-anchor': 'end',
    'font-size': compact ? '11.5' : '13.5',
    'font-weight': '600',
    fill: '#475569'
  }, compact ? 'Estimated Energy (mJ, log₁₀ scale) →' : 'Estimated Energy per Inference (mJ, log₁₀ scale) →'));

  const spikeModels = ds.models
    .filter(m => m.spike)
    .slice()
    .sort((a, b) => a.energy - b.energy);

  if (spikeModels.length >= 2) {
    const polyPts = spikeModels
      .map(m => `${xPos(m.energy).toFixed(1)},${yPos(m[activeMetricKey]).toFixed(1)}`)
      .join(' ');
    svg.appendChild(svgEl('polyline', {
      points: polyPts,
      fill: 'none',
      stroke: '#0F766E',
      'stroke-width': compact ? '2.1' : '2.4',
      opacity: '0.78',
      class: 'pareto-trajectory-anim'
    }));
  }

  const points = ds.models.map(m => ({
    model: m,
    x: xPos(m.energy),
    y: yPos(m[activeMetricKey])
  }));

  const placements = computeLabelPlacements(points, {
    left: pad.left,
    top: pad.top,
    right: width - pad.right,
    bottom: height - pad.bottom
  }, compact);

  points.forEach((pt, idx) => {
    const m = pt.model;
    const lbl = placements[idx];
    const isSelected = m.name === activeModelName;
    const color = getMetricColor(m);
    const group = svgEl('g', {
      class: 'pareto-point-group',
      role: 'button',
      tabindex: '0',
      'aria-label': `Select ${m.name}: ${m[activeMetricKey].toFixed(2)}% ${metricInfo.short}, ${m.energy.toFixed(2)} mJ`
    });
    group.appendChild(svgEl('title', {}, `${m.name} (${m.params}): ${m[activeMetricKey].toFixed(2)}% ${metricInfo.short} · ${m.energy.toFixed(2)} mJ`));

    if (isSelected) {
      group.appendChild(svgEl('circle', {
        cx: pt.x.toFixed(1),
        cy: pt.y.toFixed(1),
        r: compact ? '12.5' : '15',
        fill: color,
        'fill-opacity': '0.18',
        stroke: color,
        'stroke-width': '1.6',
        class: 'pareto-halo-pulse'
      }));
    }

    group.appendChild(svgEl('circle', {
      cx: pt.x.toFixed(1),
      cy: pt.y.toFixed(1),
      r: compact ? (m.spike ? '6.5' : '5.2') : (m.spike ? '7.5' : '6'),
      fill: color,
      stroke: '#FFFFFF',
      'stroke-width': '2',
      class: 'pareto-point-dot'
    }));

    group.appendChild(svgEl('text', {
      x: lbl.x.toFixed(1),
      y: lbl.y.toFixed(1),
      'text-anchor': lbl.anchor,
      'font-size': compact ? (m.spike ? '11.5' : '10.8') : (m.spike ? '13.5' : '12.5'),
      'font-weight': m.spike || isSelected ? '700' : '600',
      fill: color
    }, lbl.label));

    group.addEventListener('click', () => selectModel(m.name));
    group.addEventListener('keydown', ev => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        selectModel(m.name);
      }
    });

    svg.appendChild(group);
  });

  paretoContainer.replaceChildren(svg);
}

function renderInspector() {
  const ds = BENCHMARKS[activeDatasetKey];
  const m = ds.models.find(item => item.name === activeModelName) || ds.models[0];
  const medformer = ds.models.find(item => item.name === 'Medformer');
  const metricInfo = METRIC_META[activeMetricKey];

  document.getElementById('inspector-title').textContent = `${ds.name} · ${m.name}`;
  document.getElementById('inspector-big-value').textContent = `${m[activeMetricKey].toFixed(2)}%`;
  document.getElementById('inspector-metric-name').textContent = `${metricInfo.label} · ${m.params} parameters`;

  document.getElementById('inspector-f1').textContent = `${m.f1.toFixed(2)}%`;
  document.getElementById('inspector-auroc').textContent = `${m.auroc.toFixed(2)}%`;
  document.getElementById('inspector-prec-rec').textContent = `${m.prec.toFixed(1)} / ${m.rec.toFixed(1)}%`;
  document.getElementById('inspector-energy').textContent = `${m.energy.toFixed(2)} mJ`;

  const callout = document.getElementById('inspector-comparison');
  if (m.name === 'Medformer') {
    callout.textContent = 'Reference dense multi-granularity patching Transformer baseline (NeurIPS 2024) used for energy and accuracy comparison.';
  } else if (medformer) {
    const energyRatio = medformer.energy / m.energy;
    const metricDelta = m[activeMetricKey] - medformer[activeMetricKey];
    const ratioStr = energyRatio >= 1
      ? `${energyRatio.toFixed(1)}× lower energy`
      : `${(1 / energyRatio).toFixed(1)}× higher energy`;
    const deltaStr = `${metricDelta >= 0 ? '+' : '−'}${Math.abs(metricDelta).toFixed(2)} pp in ${metricInfo.short}`;
    callout.textContent = `Compared with Medformer: ${ratioStr} (${m.energy.toFixed(2)} vs. ${medformer.energy.toFixed(2)} mJ) with ${deltaStr}.`;
  }
}

function renderTable() {
  if (!resultsTableHead || !resultsTableBody) return;
  const ds = BENCHMARKS[activeDatasetKey];
  const medformer = ds.models.find(item => item.name === 'Medformer');

  document.getElementById('table-title').textContent = `${ds.name} Quantitative Results (${ds.tableRef})`;
  document.getElementById('table-protocol').textContent = `${ds.task} · ${ds.protocol}`;

  const headRow = htmlEl('tr');
  const cols = [
    { key: 'name', label: 'Model' },
    { key: 'params', label: 'Params' }
  ];
  if (ds.hasSensitivity) {
    cols.push({ key: 'sens', label: 'Sens (%)' });
  }
  cols.push(
    { key: 'acc', label: 'Acc (%)' },
    { key: 'prec', label: 'Prec (%)' },
    { key: 'rec', label: 'Recall (%)' },
    { key: 'f1', label: 'F1 (%)' },
    { key: 'auroc', label: 'AUROC (%)' },
    { key: 'energy', label: 'Energy (mJ)' },
    { key: 'saving', label: 'vs. Medformer' }
  );

  cols.forEach(c => {
    const th = htmlEl('th', null, c.label);
    th.setAttribute('scope', 'col');
    headRow.appendChild(th);
  });
  resultsTableHead.replaceChildren(headRow);

  const maxKeys = ['acc', 'prec', 'rec', 'f1', 'auroc'];
  if (ds.hasSensitivity) maxKeys.push('sens');
  const bestMax = {};
  maxKeys.forEach(k => {
    bestMax[k] = Math.max(...ds.models.map(m => m[k]));
  });
  const minEnergy = Math.min(...ds.models.map(m => m.energy));

  const bodyFrag = document.createDocumentFragment();
  ds.models.forEach(m => {
    const tr = htmlEl('tr', m.spike ? 'spike-row' : '');
    tr.dataset.modelRow = m.name;
    if (m.name === activeModelName) tr.classList.add('selected-row');

    const th = htmlEl('th', m.spike ? 'best-val' : null, m.name);
    th.setAttribute('scope', 'row');
    tr.appendChild(th);

    tr.appendChild(htmlEl('td', null, m.params));

    if (ds.hasSensitivity) {
      const tdSens = htmlEl('td', m.sens === bestMax.sens ? 'best-val' : null, m.sens.toFixed(2));
      tr.appendChild(tdSens);
    }

    ['acc', 'prec', 'rec', 'f1', 'auroc'].forEach(k => {
      const isBest = Math.abs(m[k] - bestMax[k]) < 1e-6;
      tr.appendChild(htmlEl('td', isBest ? 'best-val' : null, m[k].toFixed(2)));
    });

    const isLowestE = Math.abs(m.energy - minEnergy) < 1e-6;
    tr.appendChild(htmlEl('td', isLowestE ? 'best-val' : null, m.energy.toFixed(2)));

    let ratioText = '1.0× (Ref)';
    if (medformer && m.name !== 'Medformer') {
      const r = medformer.energy / m.energy;
      ratioText = r >= 1 ? `${r.toFixed(1)}× lower` : `${(1 / r).toFixed(1)}× higher`;
    }
    tr.appendChild(htmlEl('td', m.spike ? 'best-val' : null, ratioText));

    tr.addEventListener('click', () => selectModel(m.name));
    bodyFrag.appendChild(tr);
  });

  resultsTableBody.replaceChildren(bodyFrag);
}

function updateTableSelection() {
  if (!resultsTableBody) return;
  resultsTableBody.querySelectorAll('tr').forEach(tr => {
    tr.classList.toggle('selected-row', tr.dataset.modelRow === activeModelName);
  });
}

function renderModelPills() {
  if (!modelPillsWrap) return;
  const ds = BENCHMARKS[activeDatasetKey];
  const frag = document.createDocumentFragment();
  ds.models.forEach(m => {
    const btn = htmlEl('button', 'model-pill-btn', m.name);
    btn.type = 'button';
    btn.dataset.model = m.name;
    const isSelected = m.name === activeModelName;
    btn.classList.toggle('active', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
    btn.addEventListener('click', () => selectModel(m.name));
    frag.appendChild(btn);
  });
  modelPillsWrap.replaceChildren(frag);
}

function updatePillSelection() {
  if (!modelPillsWrap) return;
  modelPillsWrap.querySelectorAll('[data-model]').forEach(btn => {
    const active = btn.dataset.model === activeModelName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function switchDataset(datasetKey) {
  if (!BENCHMARKS[datasetKey]) return;
  activeDatasetKey = datasetKey;
  const ds = BENCHMARKS[datasetKey];
  activeModelName = ds.defaultModel;

  if (sensTabBtn) {
    sensTabBtn.hidden = !ds.hasSensitivity;
  }
  if (!ds.hasSensitivity && activeMetricKey === 'sens') {
    activeMetricKey = 'acc';
  }

  document.querySelectorAll('[data-dataset]').forEach(btn => {
    const isActive = btn.dataset.dataset === datasetKey;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  document.querySelectorAll('[data-metric]').forEach(btn => {
    const isActive = btn.dataset.metric === activeMetricKey;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  renderModelPills();
  renderParetoChart();
  renderInspector();
  renderTable();
}

function switchMetric(metricKey) {
  const ds = BENCHMARKS[activeDatasetKey];
  if (metricKey === 'sens' && !ds.hasSensitivity) return;
  activeMetricKey = metricKey;
  document.querySelectorAll('[data-metric]').forEach(btn => {
    const isActive = btn.dataset.metric === metricKey;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
  renderParetoChart();
  renderInspector();
}

/* Render SVG Horizontal Bar Chart for Table 1 Spike Firing Rate & Operation Sparsity */
function renderSparsityChart() {
  const host = document.getElementById('sparsity-svg-host');
  if (!host) return;
  const compact = isCompactContainer(host);

  const width = compact ? 400 : 610;
  const height = compact ? 372 : 400;
  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': 'Measured Spike Firing Rate (12.4% to 15.9%) and Spike AC Operation Share (96.2% to 99.7%) across ADFTD, PTB, and PTB-XL'
  });

  svg.appendChild(svgEl('text', {
    x: '0',
    y: compact ? '16' : '18',
    'font-size': compact ? '12' : '14',
    'font-weight': '700',
    fill: '#0F172A'
  }, compact ? 'Measured Firing Rate (Active Spikes vs. Skipped)' : 'Measured Firing Rate (Active Spikes vs. Zero-Skipped Steps)'));

  const barLeft = compact ? 86 : 128;
  const barWidth = compact ? 182 : 282; // compact barRight = 268; desktop barRight = 410

  [0, 15, 50, 100].forEach(pct => {
    const xx = barLeft + (pct / 100) * barWidth;
    svg.appendChild(svgEl('line', {
      x1: xx,
      y1: compact ? 32 : 36,
      x2: xx,
      y2: height - (compact ? 24 : 28),
      stroke: pct === 15 ? '#0F766E' : '#E2E8F0',
      'stroke-width': pct === 15 ? '1.3' : '1',
      'stroke-dasharray': pct === 15 ? '3 3' : 'none'
    }));
    svg.appendChild(svgEl('text', {
      x: xx,
      y: height - (compact ? 6 : 8),
      'text-anchor': 'middle',
      'font-size': compact ? '11' : '12',
      'font-weight': pct === 15 ? '700' : '500',
      fill: pct === 15 ? '#0F766E' : '#64748B'
    }, `${pct}%`));
  });

  SPARSITY_DATA.forEach((row, idx) => {
    const groupOffset = Math.floor(idx / 3) * (compact ? 12 : 14);
    const yy = (compact ? 38 : 44) + idx * (compact ? 31 : 33) + groupOffset;
    const shortDataset = row.dataset.split(' ')[0];
    const shortScale = row.model.replace('SpikeMamba-', '');

    svg.appendChild(svgEl('text', {
      x: '0',
      y: yy + (compact ? 12.5 : 13.5),
      'font-size': compact ? '11.5' : '13',
      'font-weight': '600',
      fill: '#334155'
    }, `${shortDataset} · ${shortScale}`));

    svg.appendChild(svgEl('rect', {
      x: barLeft,
      y: yy,
      width: barWidth,
      height: compact ? 16 : 18,
      rx: 4,
      fill: '#F1F5F9',
      stroke: '#CBD5E1',
      'stroke-width': '1'
    }));

    const activeW = (row.sfr / 100) * barWidth;
    svg.appendChild(svgEl('rect', {
      x: barLeft,
      y: yy,
      width: activeW.toFixed(1),
      height: compact ? 16 : 18,
      rx: 4,
      fill: '#0F766E',
      class: 'sfr-bar-grow'
    }));

    svg.appendChild(svgEl('text', {
      x: width - 2,
      y: yy + (compact ? 12.5 : 13.5),
      'text-anchor': 'end',
      'font-size': compact ? '11' : '12.5',
      'font-weight': '600',
      fill: '#0F172A'
    }, compact ? `${row.sfr.toFixed(1)}% · ${row.spikePct.toFixed(1)}% AC` : `${row.sfr.toFixed(2)}% SFR · ${row.spikePct.toFixed(1)}% AC`));
  });

  host.replaceChildren(svg);
}

document.querySelectorAll('[data-dataset]').forEach(btn => {
  btn.addEventListener('click', () => switchDataset(btn.dataset.dataset));
});

document.querySelectorAll('[data-metric]').forEach(btn => {
  btn.addEventListener('click', () => switchMetric(btn.dataset.metric));
});

let lastCompactState = isCompactContainer(paretoContainer);
function syncResponsiveCharts() {
  const nextCompact = isCompactContainer(paretoContainer);
  if (nextCompact !== lastCompactState) {
    lastCompactState = nextCompact;
    renderParetoChart();
    renderSparsityChart();
  }
}

if ('ResizeObserver' in window && paretoContainer) {
  const chartRo = new ResizeObserver(syncResponsiveCharts);
  chartRo.observe(paretoContainer);
} else {
  window.addEventListener('resize', syncResponsiveCharts, { passive: true });
}

renderSparsityChart();
switchDataset('ptb');
