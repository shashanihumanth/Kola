const SERIF = "'Instrument Serif', Georgia, serif";
const SANS = "'Inter', Arial, sans-serif";
const MONO = "'JetBrains Mono', monospace";

const INK = '#141413';
const VERM = '#D94B2B';
const COBALT = '#1F4E79';

export const PROCESS_PLATES = [
  { key: 'C', label: 'Cyan', color: '#00AEEF' },
  { key: 'M', label: 'Magenta', color: '#EC008C' },
  { key: 'Y', label: 'Yellow', color: '#FFF200' },
  { key: 'K', label: 'Key', color: '#141413' },
];

export const STOCK_TONES = {
  'cotton-rag': '#F7F2E8',
  'uncoated-natural': '#EFE6D4',
  'recycled-kraft': '#D6C3A1',
  'newsprint': '#E9E3D3',
};

export const POSTERS = [
  {
    id: 'form-function',
    title: 'Form / Function',
    category: 'Exhibition',
    stock: 'Cotton Rag 320gsm',
    stockId: 'cotton-rag',
    tone: STOCK_TONES['cotton-rag'],
    inkPasses: 4,
    finish: 'Deckled edge',
    turnaround: '5 working days',
    blurb: 'A geometric exhibition study in circle, square and rule, printed across four ink passes.',
  },
  {
    id: 'herbarium',
    title: 'Herbarium',
    category: 'Botanical',
    stock: 'Cotton Rag 320gsm',
    stockId: 'cotton-rag',
    tone: STOCK_TONES['cotton-rag'],
    inkPasses: 3,
    finish: 'Deckled edge',
    turnaround: '4 working days',
    blurb: 'A single stem catalogued leaf by leaf, with berries held in vermilion.',
  },
  {
    id: 'pavilion-03',
    title: 'Pavilion 03',
    category: 'Architectural',
    stock: 'Uncoated Natural 250gsm',
    stockId: 'uncoated-natural',
    tone: STOCK_TONES['uncoated-natural'],
    inkPasses: 2,
    finish: 'Trimmed',
    turnaround: '3 working days',
    blurb: 'An axonometric pavilion drawn from one ink line and one cobalt plane.',
  },
  {
    id: 'make-it-loud',
    title: 'Make It Loud',
    category: 'Typographic',
    stock: 'Recycled Kraft 300gsm',
    stockId: 'recycled-kraft',
    tone: STOCK_TONES['recycled-kraft'],
    inkPasses: 3,
    finish: 'Uncoated',
    turnaround: '4 working days',
    blurb: 'Oversized serif letterforms set tight and stacked on kraft stock.',
  },
  {
    id: 'resonance',
    title: 'Resonance',
    category: 'Concert',
    stock: 'Newsprint 90gsm',
    stockId: 'newsprint',
    tone: STOCK_TONES['newsprint'],
    inkPasses: 2,
    finish: 'Folded',
    turnaround: '2 working days',
    blurb: 'Concentric rings and crossing waves for a concert series, printed in two passes.',
  },
  {
    id: 'contour-07',
    title: 'Contour 07',
    category: 'Cartographic',
    stock: 'Uncoated Natural 250gsm',
    stockId: 'uncoated-natural',
    tone: STOCK_TONES['uncoated-natural'],
    inkPasses: 4,
    finish: 'Trimmed',
    turnaround: '5 working days',
    blurb: 'Two hills surveyed in contour lines, with a vermilion route cutting across.',
  },
];

const svgOpen = () =>
  '<svg viewBox="0 0 500 707" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">';

const svgWrap = (markup) => `${svgOpen()}${markup}</svg>`;

function text(x, y, size, content, options = {}) {
  const {
    family = SERIF,
    fill = INK,
    anchor = 'start',
    spacing = 0,
    weight = 400,
    opacity = 1,
  } = options;
  const attrs = [
    `x="${x}"`,
    `y="${y}"`,
    `font-family="${family}"`,
    `font-size="${size}"`,
    `fill="${fill}"`,
    weight !== 400 ? `font-weight="${weight}"` : '',
    anchor !== 'start' ? `text-anchor="${anchor}"` : '',
    spacing ? `letter-spacing="${spacing}"` : '',
    opacity !== 1 ? `fill-opacity="${opacity}"` : '',
  ]
    .filter(Boolean)
    .join(' ');
  return `<text ${attrs}>${content}</text>`;
}

function regMark(x, y, r, color = INK, opacity = 1) {
  return `<g transform="translate(${x} ${y})" stroke="${color}" stroke-width="1.2" fill="none" opacity="${opacity}"><circle r="${r}"/><path d="M0 ${-r - 5}V${r + 5}M${-r - 5} 0H${r + 5}"/></g><circle cx="${x}" cy="${y}" r="1.4" fill="${color}" opacity="${opacity}"/>`;
}

/* ------------------------------------------------------------------ */
/* Form / Function                                                     */
/* ------------------------------------------------------------------ */

function formFunctionLayer(role, color) {
  if (role === 'Y') {
    return [
      `<rect x="56" y="420" width="388" height="134" fill="${color}"/>`,
      `<circle cx="372" cy="330" r="64" fill="${color}"/>`,
    ].join('');
  }
  if (role === 'C') {
    return [
      `<circle cx="152" cy="452" r="84" fill="${color}"/>`,
      `<rect x="396" y="300" width="14" height="190" fill="${color}"/>`,
    ].join('');
  }
  if (role === 'M') {
    return [
      `<g transform="rotate(18 300 400)"><rect x="208" y="315" width="184" height="170" fill="${color}"/></g>`,
      `<rect x="56" y="300" width="110" height="12" fill="${color}"/>`,
    ].join('');
  }
  return [
    text(36, 56, 11, 'Geometric exhibition', { family: MONO, fill: color }),
    text(464, 56, 11, 'Specimen 01', { family: MONO, fill: color, anchor: 'end' }),
    text(32, 172, 112, 'Form /', { fill: color, spacing: -3 }),
    text(32, 272, 104, 'Function', { fill: color, spacing: -3 }),
    `<line x1="36" y1="292" x2="464" y2="292" stroke="${color}" stroke-width="1.5"/>`,
    `<line x1="36" y1="596" x2="464" y2="596" stroke="${color}" stroke-width="1.5"/>`,
    text(36, 648, 40, 'Press', { fill: color }),
    text(464, 638, 10, 'Exhibition', { family: MONO, fill: color, anchor: 'end' }),
    text(464, 656, 10, 'Cotton Rag 320gsm', { family: MONO, fill: color, anchor: 'end' }),
    regMark(444, 88, 11, color),
  ].join('');
}

export function formFunctionPlates() {
  return PROCESS_PLATES.map((plate) => ({
    ...plate,
    svg: svgWrap(formFunctionLayer(plate.key, plate.color)),
  }));
}

export function formFunctionRegisteredSvg() {
  const order = ['Y', 'C', 'M', 'K'];
  return svgWrap(order.map((role) => formFunctionLayer(role, PROCESS_PLATES.find((p) => p.key === role).color)).join(''));
}

/* ------------------------------------------------------------------ */
/* Herbarium                                                           */
/* ------------------------------------------------------------------ */

function leaf(x, y, deg, scale, color) {
  return `<g transform="translate(${x} ${y}) rotate(${deg}) scale(${scale})">` +
    `<path d="M0 0 C 22 -20 56 -20 78 -2 C 56 18 22 20 0 0 Z" fill="${color}"/>` +
    `<path d="M6 0 H 68" stroke="${INK}" stroke-opacity="0.32" stroke-width="1.2"/>` +
    '</g>';
}

function berry(x, y, r, color) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>` +
    `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-opacity="0.25" stroke-width="1"/>`;
}

function herbariumPoster() {
  const leaves = [
    [249, 556, -154, 1.04],
    [255, 516, -34, 0.94],
    [257, 470, -150, 0.88],
    [252, 426, -38, 0.8],
    [247, 384, -148, 0.72],
    [246, 342, -42, 0.64],
    [250, 302, -142, 0.56],
    [254, 266, -48, 0.48],
    [260, 232, -134, 0.4],
  ]
    .map(([x, y, deg, scale], index) => leaf(x, y, deg, scale, index === 3 ? VERM : COBALT))
    .join('');

  const sideLeaves = [
    [322, 536, -58, 0.58],
    [336, 486, -18, 0.52],
    [350, 438, -52, 0.44],
    [200, 572, -132, 0.5],
    [184, 522, -166, 0.42],
  ]
    .map(([x, y, deg, scale], index) => leaf(x, y, deg, scale, index === 2 ? VERM : COBALT))
    .join('');

  const berries = [
    [264, 190, 9],
    [247, 204, 8],
    [280, 202, 8],
    [265, 216, 7],
    [252, 222, 6],
    [286, 218, 5],
    [360, 380, 7],
    [371, 392, 6],
    [350, 392, 5],
  ]
    .map(([x, y, r]) => berry(x, y, r, VERM))
    .join('');

  return [
    text(36, 52, 11, 'Botanical study', { family: MONO }),
    text(464, 52, 11, 'Specimen 02', { family: MONO, anchor: 'end' }),
    text(32, 140, 86, 'Herbarium', { spacing: -2.5 }),
    `<line x1="36" y1="164" x2="464" y2="164" stroke="${INK}" stroke-width="1.5"/>`,
    `<path d="M202 614 C 188 552 180 496 170 436" fill="none" stroke="${INK}" stroke-width="1.5"/>`,
    `<path d="M302 614 C 322 536 332 456 360 380" fill="none" stroke="${INK}" stroke-width="1.5"/>`,
    `<path d="M252 618 C 244 540 268 462 252 386 C 240 330 242 268 264 208" fill="none" stroke="${INK}" stroke-width="2.5"/>`,
    sideLeaves,
    leaves,
    berries,
    `<line x1="36" y1="612" x2="464" y2="612" stroke="${INK}" stroke-width="1.5"/>`,
    text(36, 660, 36, 'Press'),
    text(464, 646, 10, 'Botanical', { family: MONO, anchor: 'end' }),
    text(464, 660, 10, 'Cotton Rag 320gsm', { family: MONO, anchor: 'end' }),
    regMark(450, 104, 11, INK, 0.7),
  ].join('');
}

/* ------------------------------------------------------------------ */
/* Pavilion 03                                                         */
/* ------------------------------------------------------------------ */

function pavilionPoster() {
  return [
    text(36, 52, 11, 'Architectural study', { family: MONO }),
    text(464, 52, 11, 'Specimen 03', { family: MONO, anchor: 'end' }),
    text(32, 142, 78, 'Pavilion 03', { spacing: -2.5 }),
    `<line x1="36" y1="168" x2="464" y2="168" stroke="${INK}" stroke-width="1.5"/>`,
    `<circle cx="384" cy="248" r="38" fill="${COBALT}"/>`,
    // ground plane and roof plane
    `<polygon points="70,500 250,420 430,500 250,580" fill="${COBALT}" fill-opacity="0.08" stroke="${INK}" stroke-width="1.5"/>`,
    `<polygon points="70,400 250,320 430,400 250,480" fill="${COBALT}" fill-opacity="0.16" stroke="${INK}" stroke-width="1.5"/>`,
    // right face
    `<polygon points="430,500 430,400 250,480 250,580" fill="${COBALT}" fill-opacity="0.24" stroke="${INK}" stroke-width="1.5"/>`,
    // columns
    `<path d="M70 500V400M250 420V320M430 500V400M250 580V480M160 460V360M340 460V360" fill="none" stroke="${INK}" stroke-width="2"/>`,
    // floor slats
    `<path d="M112 500L292 420M154 500L334 420M196 500L376 420M238 500L418 420" fill="none" stroke="${COBALT}" stroke-width="1.2" stroke-opacity="0.75"/>`,
    // dimension line
    `<path d="M70 602H430M70 596V608M430 596V608" fill="none" stroke="${INK}" stroke-width="1.2"/>`,
    text(250, 622, 10, '9.0 m', { family: MONO, anchor: 'middle' }),
    `<line x1="36" y1="636" x2="464" y2="636" stroke="${INK}" stroke-width="1.5"/>`,
    text(36, 678, 34, 'Press'),
    text(464, 662, 10, 'Architectural', { family: MONO, anchor: 'end' }),
    text(464, 676, 10, 'Uncoated Natural 250gsm', { family: MONO, anchor: 'end' }),
    regMark(450, 96, 11, INK, 0.7),
  ].join('');
}

/* ------------------------------------------------------------------ */
/* Make It Loud                                                        */
/* ------------------------------------------------------------------ */

function makeItLoudPoster() {
  return [
    text(36, 52, 11, 'Typographic specimen', { family: MONO }),
    text(464, 52, 11, 'Specimen 04', { family: MONO, anchor: 'end' }),
    `<circle cx="358" cy="222" r="104" fill="${VERM}"/>`,
    text(24, 214, 136, 'Make', { spacing: -4 }),
    text(40, 372, 136, 'it', { fill: VERM, spacing: -4 }),
    text(12, 552, 178, 'loud', { spacing: -5 }),
    `<rect x="12" y="574" width="345" height="12" fill="${COBALT}"/>`,
    `<line x1="36" y1="612" x2="464" y2="612" stroke="${INK}" stroke-width="1.5"/>`,
    text(36, 662, 36, 'Press'),
    text(464, 644, 10, 'Typographic', { family: MONO, anchor: 'end' }),
    text(464, 658, 10, 'Recycled Kraft 300gsm', { family: MONO, anchor: 'end' }),
    regMark(452, 92, 11, INK, 0.8),
  ].join('');
}

/* ------------------------------------------------------------------ */
/* Resonance                                                           */
/* ------------------------------------------------------------------ */

function sinePath(y, amplitude, phase, phaseStep) {
  let d = `M60 ${(y + Math.sin(phase) * amplitude).toFixed(1)}`;
  for (let x = 70; x <= 440; x += 10) {
    const py = y + Math.sin(x / 34 + phase + x * phaseStep * 0.001) * amplitude;
    d += ` L${x} ${py.toFixed(1)}`;
  }
  return d;
}

function resonancePoster() {
  const rings = [];
  for (let i = 0; i < 9; i += 1) {
    const r = 28 + i * 23;
    const color = i % 2 === 0 ? INK : VERM;
    const dash = i % 4 === 3 ? 'stroke-dasharray="6 7"' : '';
    rings.push(`<circle cx="250" cy="372" r="${r}" fill="none" stroke="${color}" stroke-width="${i % 4 === 0 ? 2 : 1.3}" stroke-opacity="0.85" ${dash}/>`);
  }
  const waves = [
    sinePath(372, 34, 0.2, 2.2),
    sinePath(372, 44, 1.7, 1.4),
    sinePath(372, 24, 3.1, 2.8),
  ]
    .map((d, index) => `<path d="${d}" fill="none" stroke="${index === 1 ? VERM : INK}" stroke-width="1.2" stroke-opacity="0.55"/>`)
    .join('');

  return [
    text(36, 52, 11, 'Concert series', { family: MONO }),
    text(464, 52, 11, 'Specimen 05', { family: MONO, anchor: 'end' }),
    text(30, 138, 80, 'Resonance', { spacing: -2.5 }),
    `<line x1="30" y1="372" x2="470" y2="372" stroke="${INK}" stroke-width="1" stroke-opacity="0.14"/>`,
    `<line x1="250" y1="160" x2="250" y2="592" stroke="${INK}" stroke-width="1" stroke-opacity="0.14"/>`,
    rings.join(''),
    waves,
    `<circle cx="250" cy="372" r="7" fill="${VERM}"/>`,
    `<line x1="36" y1="612" x2="464" y2="612" stroke="${INK}" stroke-width="1.5"/>`,
    text(36, 662, 36, 'Press'),
    text(464, 644, 10, 'Concert', { family: MONO, anchor: 'end' }),
    text(464, 658, 10, 'Newsprint 90gsm', { family: MONO, anchor: 'end' }),
    regMark(450, 100, 11, INK, 0.7),
  ].join('');
}

/* ------------------------------------------------------------------ */
/* Contour 07                                                          */
/* ------------------------------------------------------------------ */

function smoothClosedPath(points) {
  const n = points.length;
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(points[n - 1], points[0]);
  let d = `M${start[0].toFixed(1)} ${start[1].toFixed(1)}`;
  for (let i = 0; i < n; i += 1) {
    const p = points[i];
    const m = mid(p, points[(i + 1) % n]);
    d += ` Q ${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  return `${d} Z`;
}

function blobPath(cx, cy, radius, seed, wobble = 0.14) {
  const points = [];
  const count = 12;
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2;
    const k = 1 + wobble * Math.sin(angle * 3 + seed) + wobble * 0.6 * Math.cos(angle * 2 - seed * 1.3);
    points.push([
      cx + Math.cos(angle) * radius * k,
      cy + Math.sin(angle) * radius * k * 0.72,
    ]);
  }
  return smoothClosedPath(points);
}

function contourPoster() {
  const grid = [];
  for (let x = 60; x <= 460; x += 40) {
    grid.push(`<line x1="${x}" y1="180" x2="${x}" y2="590" stroke="${INK}" stroke-opacity="0.13" stroke-width="0.8"/>`);
  }
  for (let y = 190; y <= 590; y += 40) {
    grid.push(`<line x1="30" y1="${y}" x2="470" y2="${y}" stroke="${INK}" stroke-opacity="0.13" stroke-width="0.8"/>`);
  }

  const hills = [
    { cx: 185, cy: 390, seed: 0.7, palette: [COBALT, INK] },
    { cx: 320, cy: 445, seed: 2.4, palette: [INK, COBALT] },
  ];
  const contours = hills
    .map((hill) =>
      Array.from({ length: 9 }, (_, index) => {
        const r = 20 + index * 14;
        const color = hill.palette[index % 2];
        const width = index % 3 === 0 ? 1.9 : 1.1;
        return `<path d="${blobPath(hill.cx, hill.cy, r, hill.seed + index * 0.12)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-opacity="0.8"/>`;
      }).join('')
    )
    .join('');

  return [
    text(36, 52, 11, 'Cartographic survey', { family: MONO }),
    text(464, 52, 11, 'Specimen 06', { family: MONO, anchor: 'end' }),
    text(30, 142, 82, 'Contour 07', { spacing: -2.5 }),
    grid.join(''),
    contours,
    `<path d="M84 548 C 150 486 190 426 250 452 S 366 448 424 330" fill="none" stroke="${VERM}" stroke-width="2.5"/>`,
    `<circle cx="84" cy="548" r="5" fill="${VERM}"/>`,
    `<circle cx="250" cy="452" r="4" fill="${VERM}"/>`,
    `<circle cx="424" cy="330" r="5" fill="${VERM}"/>`,
    text(76, 572, 10, 'A', { family: MONO, fill: VERM }),
    text(432, 322, 10, 'B', { family: MONO, fill: VERM }),
    // north arrow
    `<path d="M444 244V196M437 208L444 196L451 208" fill="none" stroke="${INK}" stroke-width="1.4"/>`,
    text(444, 184, 9, 'N', { family: MONO, anchor: 'middle' }),
    // scale bar
    `<path d="M60 600H220M60 594V606M100 594V606M180 594V606M220 594V606" fill="none" stroke="${INK}" stroke-width="1.2"/>`,
    text(60, 618, 9, '0', { family: MONO }),
    text(140, 618, 9, '5', { family: MONO, anchor: 'middle' }),
    text(220, 618, 9, '10 km', { family: MONO, anchor: 'middle' }),
    `<line x1="36" y1="636" x2="464" y2="636" stroke="${INK}" stroke-width="1.5"/>`,
    text(36, 678, 34, 'Press'),
    text(464, 662, 10, 'Cartographic', { family: MONO, anchor: 'end' }),
    text(464, 676, 10, 'Uncoated Natural 250gsm', { family: MONO, anchor: 'end' }),
    regMark(450, 100, 11, INK, 0.7),
  ].join('');
}

const ART = {
  'form-function': () =>
    svgWrap([
      `<g opacity="0.16">${formFunctionLayer('Y', INK)}</g>`,
      formFunctionLayer('C', COBALT),
      formFunctionLayer('M', VERM),
      formFunctionLayer('K', INK),
    ].join('')),
  herbarium: () => svgWrap(herbariumPoster()),
  'pavilion-03': () => svgWrap(pavilionPoster()),
  'make-it-loud': () => svgWrap(makeItLoudPoster()),
  resonance: () => svgWrap(resonancePoster()),
  'contour-07': () => svgWrap(contourPoster()),
};

export function posterSvg(id) {
  const build = ART[id];
  return build ? build() : '';
}

export function getPoster(id) {
  return POSTERS.find((poster) => poster.id === id) || null;
}
