import { STOCK_TONES } from './posters.js';

const INK = '#141413';

function hashSeed(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function swatchSvg(id) {
  const tone = STOCK_TONES[id] || '#F7F2E8';
  const random = mulberry32(hashSeed(id));
  const darkFibers = [];
  const lightFibers = [];
  const specks = [];

  for (let i = 0; i < 14; i += 1) {
    const x = random() * 84;
    const y = random() * 48;
    const length = 4 + random() * 16;
    const bend = (random() - 0.5) * 6;
    darkFibers.push(
      `M${x.toFixed(1)} ${y.toFixed(1)} q ${(length / 2).toFixed(1)} ${bend.toFixed(1)} ${length.toFixed(1)} 0`
    );
  }
  for (let i = 0; i < 10; i += 1) {
    const x = random() * 84;
    const y = random() * 48;
    const length = 3 + random() * 12;
    const bend = (random() - 0.5) * 4;
    lightFibers.push(
      `M${x.toFixed(1)} ${y.toFixed(1)} q ${(length / 2).toFixed(1)} ${bend.toFixed(1)} ${length.toFixed(1)} 0`
    );
  }
  for (let i = 0; i < 14; i += 1) {
    specks.push(
      `<circle cx="${(random() * 84).toFixed(1)}" cy="${(random() * 48).toFixed(1)}" r="${(0.4 + random() * 0.7).toFixed(2)}"/>`
    );
  }

  return (
    '<svg viewBox="0 0 84 48" preserveAspectRatio="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">' +
    `<rect width="84" height="48" fill="${tone}"/>` +
    `<path d="${darkFibers.join(' ')}" fill="none" stroke="${INK}" stroke-opacity="0.16" stroke-width="0.7" stroke-linecap="round"/>` +
    `<path d="${lightFibers.join(' ')}" fill="none" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="0.7" stroke-linecap="round"/>` +
    `<g fill="${INK}" fill-opacity="0.2">${specks.join('')}</g>` +
    `<rect x="0.5" y="0.5" width="83" height="47" fill="none" stroke="${INK}" stroke-opacity="0.18"/>` +
    '</svg>'
  );
}

function buildMailto(subject, lines) {
  return `mailto:hello@press.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export function initStock(getFormat) {
  for (const host of document.querySelectorAll('[data-swatch]')) {
    host.innerHTML = swatchSvg(host.dataset.swatch);
  }

  const currentFormat = () => (typeof getFormat === 'function' ? getFormat() : null);

  const updateLinks = () => {
    const format = currentFormat();
    const formatLine = format ? format.label : 'A3 — 297 × 420 mm';

    const stockLink = document.querySelector('[data-stock-inquire]');
    if (stockLink) {
      stockLink.href = buildMailto('Stock inquiry', [
        'Hello Press,',
        '',
        'I have a question about stock for a run.',
        `Format: ${formatLine}`,
        'Stock: ',
        'Finish: ',
        '',
        'Thank you.',
      ]);
    }

    const commissionLink = document.querySelector('[data-commission-inquire]');
    if (commissionLink) {
      commissionLink.href = buildMailto('Commission inquiry', [
        'Hello Press,',
        '',
        "I'd like to commission a run.",
        `Format: ${formatLine}`,
        'Stock: ',
        'Finish: ',
        '',
        'Thank you.',
      ]);
    }
  };

  document.addEventListener('press:format-change', updateLinks);
  updateLinks();
}
