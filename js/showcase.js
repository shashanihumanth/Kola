import { POSTERS, posterSvg, getPoster } from './posters.js';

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

  if (!grid) {
    return { getFormat: () => ({ value: 'A3', width: 297, height: 420, custom: false, label: 'A3 — 297 × 420 mm' }) };
  }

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
  const dialog = document.querySelector('[data-poster-dialog]');
  const dialogTitle = dialog?.querySelector('[data-dialog-title]');
  const dialogCategory = dialog?.querySelector('[data-dialog-category]');
  const dialogSpecs = dialog?.querySelector('[data-dialog-specs]');
  const dialogSheet = dialog?.querySelector('[data-dialog-sheet]');
  const dialogInquire = dialog?.querySelector('[data-dialog-inquire]');
  const dialogClose = dialog?.querySelector('[data-dialog-close]');
  let lastTrigger = null;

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

  const syncCustom = (normalize) => {
    if (!current.custom) return;
    let width = parseMm(widthInput);
    let height = parseMm(heightInput);
    const widthOk = isMm(width);
    const heightOk = isMm(height);

    if (normalize) {
      width = clampValue(width, customWidth);
      height = clampValue(height, customHeight);
      if (widthInput) widthInput.value = String(width);
      if (heightInput) heightInput.value = String(height);
      if (widthInput) widthInput.removeAttribute('aria-invalid');
      if (heightInput) heightInput.removeAttribute('aria-invalid');
      customWidth = width;
      customHeight = height;
      current.width = width;
      current.height = height;
      applyFormat();
      return;
    }

    if (widthInput) widthInput.setAttribute('aria-invalid', String(!widthOk));
    if (heightInput) heightInput.setAttribute('aria-invalid', String(!heightOk));
    if (widthOk) {
      customWidth = width;
      current.width = width;
    }
    if (heightOk) {
      customHeight = height;
      current.height = height;
    }
    if (widthOk || heightOk) applyFormat();
  };

  const selectFormat = (value) => {
    if (value === 'Custom') {
      customWidth = clampValue(parseMm(widthInput), customWidth || CUSTOM_DEFAULT.width);
      customHeight = clampValue(parseMm(heightInput), customHeight || CUSTOM_DEFAULT.height);
      if (widthInput) widthInput.value = String(customWidth);
      if (heightInput) heightInput.value = String(customHeight);
      if (widthInput) widthInput.removeAttribute('aria-invalid');
      if (heightInput) heightInput.removeAttribute('aria-invalid');
      current = { value: 'Custom', width: customWidth, height: customHeight, custom: true };
    } else {
      const format = FORMATS[value] || FORMATS.A3;
      current = { value, width: format.width, height: format.height, custom: false };
    }
    applyFormat();
  };

  for (const input of formatInputs) {
    input.addEventListener('change', () => {
      if (input.checked) selectFormat(input.value);
    });
  }

  if (widthInput) {
    widthInput.addEventListener('input', () => syncCustom(false));
    widthInput.addEventListener('change', () => syncCustom(true));
    widthInput.addEventListener('blur', () => syncCustom(true));
  }
  if (heightInput) {
    heightInput.addEventListener('input', () => syncCustom(false));
    heightInput.addEventListener('change', () => syncCustom(true));
    heightInput.addEventListener('blur', () => syncCustom(true));
  }

  const renderDialog = (poster) => {
    if (!dialog) return;
    if (dialogTitle) dialogTitle.textContent = poster.title;
    if (dialogCategory) dialogCategory.textContent = poster.category;
    if (dialogSpecs) {
      dialogSpecs.innerHTML = [
        ['Stock', poster.stock],
        ['Ink passes', String(poster.inkPasses)],
        ['Finish', poster.finish],
        ['Turnaround', poster.turnaround],
        ['Format', formatLabel()],
      ]
        .map(([label, value]) => `<dt>${label}</dt><dd>${value}</dd>`)
        .join('');
    }
    if (dialogSheet) {
      dialogSheet.innerHTML = `<div class="dialog-art">${posterSvg(poster.id)}</div>`;
      dialogSheet.style.setProperty('--stock-tone', poster.tone);
      dialogSheet.style.setProperty('--sheet-aspect', `${current.width} / ${current.height}`);
    }
    dialog.dataset.format = current.custom ? 'custom' : 'standard';
    if (dialogInquire) {
      const subject = `Inquiry: ${poster.title}`;
      const body = [
        'Hello Press,',
        '',
        `I'd like to commission ${poster.title} (${poster.category}).`,
        `Stock: ${poster.stock}`,
        `Ink passes: ${poster.inkPasses}`,
        `Finish: ${poster.finish}`,
        `Format: ${formatLabel()}`,
        '',
        'Thank you.',
      ].join('\n');
      dialogInquire.href = `mailto:hello@press.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  };

  const onClosed = () => {
    document.documentElement.classList.remove('is-dialog-open');
    document.body.classList.remove('is-dialog-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    lastTrigger = null;
  };

  const closeDialog = () => {
    if (!dialog || !dialog.open) return;
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
      onClosed();
    }
  };

  const openPoster = (id, trigger) => {
    if (!dialog) return;
    const poster = getPoster(id);
    if (!poster) return;
    lastTrigger = trigger || null;
    renderDialog(poster);
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    document.documentElement.classList.add('is-dialog-open');
    document.body.classList.add('is-dialog-open');
    if (dialogClose) dialogClose.focus();
  };

  if (dialog) {
    if (dialogClose) dialogClose.addEventListener('click', closeDialog);
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener('close', onClosed);
    dialog.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      const focusable = [...dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(
        (el) => !el.disabled && el.getClientRects().length > 0
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  grid.addEventListener('click', (event) => {
    const trigger = event.target.closest('.poster-open');
    if (!trigger) return;
    openPoster(trigger.dataset.poster, trigger);
  });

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
