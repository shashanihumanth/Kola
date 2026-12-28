import { posterSvg, getPoster } from './posters.js';
import { buildMailto } from './inquiry.js';

export function initPosterDialog({ grid, getFormat }) {
  const dialog = document.querySelector('[data-poster-dialog]');
  if (!dialog || !grid) return;

  const title = dialog.querySelector('[data-dialog-title]');
  const category = dialog.querySelector('[data-dialog-category]');
  const specs = dialog.querySelector('[data-dialog-specs]');
  const sheet = dialog.querySelector('[data-dialog-sheet]');
  const inquire = dialog.querySelector('[data-dialog-inquire]');
  const closeButton = dialog.querySelector('[data-dialog-close]');
  let lastTrigger = null;

  const renderDialog = (poster) => {
    const format = getFormat();
    title.textContent = poster.title;
    category.textContent = poster.category;
    specs.innerHTML = [
      ['Stock', poster.stock],
      ['Ink passes', String(poster.inkPasses)],
      ['Finish', poster.finish],
      ['Turnaround', poster.turnaround],
      ['Format', format.label],
    ]
      .map(([label, value]) => `<dt>${label}</dt><dd>${value}</dd>`)
      .join('');
    sheet.innerHTML = `<div class="dialog-art">${posterSvg(poster.id)}</div>`;
    sheet.style.setProperty('--stock-tone', poster.tone);
    sheet.style.setProperty('--sheet-aspect', `${format.width} / ${format.height}`);
    dialog.dataset.format = format.custom ? 'custom' : 'standard';
    inquire.href = buildMailto(`Inquiry: ${poster.title}`, [
      'Hello Press,',
      '',
      `I'd like to commission ${poster.title} (${poster.category}).`,
      `Stock: ${poster.stock}`,
      `Ink passes: ${poster.inkPasses}`,
      `Finish: ${poster.finish}`,
      `Format: ${format.label}`,
      '',
      'Thank you.',
    ]);
  };

  const onClosed = () => {
    document.documentElement.classList.remove('is-dialog-open');
    document.body.classList.remove('is-dialog-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    lastTrigger = null;
  };

  const openPoster = (id, trigger) => {
    const poster = getPoster(id);
    if (!poster) return;
    lastTrigger = trigger || null;
    renderDialog(poster);
    dialog.showModal();
    document.documentElement.classList.add('is-dialog-open');
    document.body.classList.add('is-dialog-open');
    closeButton.focus();
  };

  const closeDialog = () => {
    if (dialog.open) dialog.close();
  };

  closeButton.addEventListener('click', closeDialog);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog.addEventListener('close', onClosed);
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusable = [
      ...dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
    ].filter((el) => !el.disabled && el.getClientRects().length > 0);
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

  grid.addEventListener('click', (event) => {
    const trigger = event.target.closest('.poster-open');
    if (!trigger) return;
    openPoster(trigger.dataset.poster, trigger);
  });
}
