import { POSTERS, posterSvg } from './posters.js';
import { initPosterDialog } from './dialog.js';

const FORMATS = {
  A3: { width: 297, height: 420 },
  A2: { width: 420, height: 594 },
  B1: { width: 707, height: 1000 },
};

const MIN_MM = 100;
const MAX_MM = 2000;
const CUSTOM_DEFAULT = { width: 500, height: 700 };

export function initShowcase() {
  const section = document.querySelector('.showcase');
  const grid = document.querySelector('[data-poster-grid]');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const formatInputs = [...document.querySelectorAll('input[name="format"]')];
  const readout = document.querySelector('[data-dimension-readout]');
  const customDims = document.querySelector('[data-custom-dims]');
  const widthInput = document.querySelector('[data-width]');
  const heightInput = document.querySelector('[data-height]');
  const status = document.querySelector('[data-filter-status]');

  grid.innerHTML = POSTERS.map(
    (poster) =>
      `<li class="poster-card" data-category="${poster.category}" data-poster-id="${poster.id}">` +
      `<button type="button" class="poster-open" data-poster="${poster.id}" aria-haspopup="dialog">` +
      `<span class="poster-sheet" style="--stock-tone: ${poster.tone}">` +
      `<span class="poster-art">${posterSvg(poster.id)}</span>` +
      '</span>' +
      '<span class="poster-caption">' +
      `<span class="poster-title">${poster.title}</span>` +
      `<span class="poster-category mono">${poster.category}</span>` +
      '</span>' +
      `<span class="poster-meta mono">${poster.stock} · ${poster.inkPasses} ink passes</span>` +
      '</button>' +
      '</li>'
  ).join('');
  const cards = [...grid.querySelectorAll('.poster-card')];

  let customWidth = CUSTOM_DEFAULT.width;
  let customHeight = CUSTOM_DEFAULT.height;
  let current = { value: 'A3', width: FORMATS.A3.width, height: FORMATS.A3.height, custom: false };

  const formatLabel = () =>
    current.custom
      ? `Custom — ${current.width} × ${current.height} mm`
      : `${current.value} — ${current.width} × ${current.height} mm`;

  const getFormat = () => ({
    value: current.value,
    width: current.width,
    height: current.height,
    custom: current.custom,
    label: formatLabel(),
  });

  const applyFormat = () => {
    if (section) {
      section.style.setProperty('--sheet-aspect', `${current.width} / ${current.height}`);
      section.dataset.format = current.custom ? 'custom' : 'standard';
    }
    if (readout) readout.textContent = formatLabel();
    if (customDims) customDims.hidden = !current.custom;
    document.dispatchEvent(new CustomEvent('press:format-change', { detail: getFormat() }));
  };

  const parseMm = (input) => {
    if (!input) return NaN;
    return Number.parseInt(input.value, 10);
  };

  const isMm = (value) => Number.isFinite(value) && value >= MIN_MM && value <= MAX_MM;

  const clampValue = (value, fallback) => {
    if (!Number.isFinite(value)) return fallback;
    return Math.min(MAX_MM, Math.max(MIN_MM, value));
  };

  const readCustomInputs = () => ({
    width: parseMm(widthInput),
    height: parseMm(heightInput),
  });

  const applyCustomDimensions = (width, height) => {
    customWidth = width;
    customHeight = height;
    current = { value: 'Custom', width, height, custom: true };
    applyFormat();
  };

  const normalizeCustomInputs = () => {
    const raw = readCustomInputs();
    const width = clampValue(raw.width, customWidth);
    const height = clampValue(raw.height, customHeight);
    if (widthInput) {
      widthInput.value = String(width);
      widthInput.removeAttribute('aria-invalid');
    }
    if (heightInput) {
      heightInput.value = String(height);
      heightInput.removeAttribute('aria-invalid');
    }
    applyCustomDimensions(width, height);
  };

  const handleCustomInput = () => {
    if (!current.custom) return;
    const raw = readCustomInputs();
    const widthOk = isMm(raw.width);
    const heightOk = isMm(raw.height);
    if (widthInput) widthInput.setAttribute('aria-invalid', String(!widthOk));
    if (heightInput) heightInput.setAttribute('aria-invalid', String(!heightOk));
    if (!widthOk && !heightOk) return;
    applyCustomDimensions(
      widthOk ? raw.width : customWidth,
      heightOk ? raw.height : customHeight
    );
  };

  const selectFormat = (value) => {
    if (value === 'Custom') {
      normalizeCustomInputs();
      return;
    }
    const format = FORMATS[value] || FORMATS.A3;
    current = { value, width: format.width, height: format.height, custom: false };
    applyFormat();
  };

  for (const input of formatInputs) {
    input.addEventListener('change', () => {
      if (input.checked) selectFormat(input.value);
    });
  }

  for (const input of [widthInput, heightInput]) {
    if (!input) continue;
    input.addEventListener('input', handleCustomInput);
    input.addEventListener('change', normalizeCustomInputs);
    input.addEventListener('blur', normalizeCustomInputs);
  }

  initPosterDialog({ grid, getFormat });

  const applyFilter = (filter) => {
    for (const button of filterButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    }
    let visibleCount = 0;
    let visibleTitle = '';
    for (const card of cards) {
      const show = filter === 'All' || card.dataset.category === filter;
      card.hidden = !show;
      if (show) {
        visibleCount += 1;
        visibleTitle = card.querySelector('.poster-title').textContent.trim();
      }
    }
    if (status) {
      status.textContent =
        filter === 'All'
          ? `${visibleCount} posters`
          : `${visibleCount} ${visibleCount === 1 ? 'poster' : 'posters'} — ${visibleTitle}`;
    }
  };

  for (const button of filterButtons) {
    button.addEventListener('click', () => applyFilter(button.dataset.filter));
  }

  applyFilter('All');
  applyFormat();

  return { getFormat };
}
