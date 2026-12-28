import { formFunctionPlates, formFunctionRegisteredSvg } from './posters.js';

const STAGE_COPY = {
  stock: 'Raw stock feeds in from the pile. Nothing is printed yet.',
  plates: 'The sheet separates into four plates: Cyan, Magenta, Yellow and Key.',
  registration: 'All four plates land on the sheet and snap back into registration.',
};

const PLATE_OFFSETS = [
  { x: -34, y: -30 },
  { x: 36, y: -28 },
  { x: -34, y: 30 },
  { x: 36, y: 30 },
];

export function initAnatomy() {
  const section = document.querySelector('.anatomy');
  const track = document.querySelector('[data-anatomy-track]');
  const pin = document.querySelector('[data-anatomy-pin]');
  const readout = document.querySelector('[data-readout]');
  const note = document.querySelector('[data-stage-note]');
  const stepItems = [...document.querySelectorAll('.stage-list [data-step]')];
  if (!section || !track || !pin) return;

  const plateStack = track.querySelector('[data-plate-stack]');
  const registeredSheet = track.querySelector('[data-registered-sheet]');
  const stockSheet = track.querySelector('[data-stock-sheet]');
  const figures = {
    stock: track.querySelector('[data-stage="stock"]'),
    plates: track.querySelector('[data-stage="plates"]'),
    registered: track.querySelector('[data-stage="registered"]'),
  };

  const platesData = formFunctionPlates();
  const plateLegend = track.querySelector('[data-plate-legend]');
  if (plateStack) {
    plateStack.innerHTML = platesData
      .map(
        (plate) =>
          `<div class="plate plate--${plate.key.toLowerCase()}" data-plate="${plate.key}">` +
          `<div class="plate-art">${plate.svg}</div>` +
          '</div>'
      )
      .join('');
  }
  if (plateLegend) {
    plateLegend.innerHTML = platesData
      .map(
        (plate) =>
          `<li><span class="plate-chip" style="background:${plate.color}"></span>${plate.key} — ${plate.label}</li>`
      )
      .join('');
  }
  if (registeredSheet) registeredSheet.innerHTML = formFunctionRegisteredSvg();
  const plates = [...track.querySelectorAll('.plate')];

  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopQuery = window.matchMedia('(min-width: 768px)');
  const canPin = Boolean(window.gsap && window.ScrollTrigger);
  const { gsap, ScrollTrigger } = window;

  const setStaticCopy = () => {
    if (readout) readout.textContent = '100%';
    if (note) note.textContent = STAGE_COPY.registration;
    for (const item of stepItems) {
      item.classList.toggle('is-active', item.dataset.step === 'registration');
    }
  };

  const setPinnedCopy = (progress) => {
    const percent = Math.round(progress * 100);
    if (readout) readout.textContent = `${String(percent).padStart(3, '0')}%`;
    const stage = progress < 0.3 ? 'stock' : progress < 0.88 ? 'plates' : 'registration';
    if (note && note.textContent !== STAGE_COPY[stage]) note.textContent = STAGE_COPY[stage];
    for (const item of stepItems) {
      item.classList.toggle('is-active', item.dataset.step === stage);
    }
  };

  if (canPin) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.CustomEase) {
      gsap.registerPlugin(window.CustomEase);
      window.CustomEase.create('press', '0.22, 1, 0.36, 1');
    }
    const pressEase = window.CustomEase ? 'press' : 'power2.out';
    const pressSnap = window.CustomEase ? 'press' : 'power4.inOut';
    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      if (!stockSheet || plates.length !== 4) return undefined;
      const { stock, plates: platesFigure, registered } = figures;
      if (!stock || !platesFigure || !registered) return undefined;

      const timeline = gsap.timeline({ defaults: { ease: 'none' } });
      gsap.set([platesFigure, registered], { autoAlpha: 0 });
      gsap.set(stock, { autoAlpha: 1 });
      gsap.set(plates, { x: 0, y: 0, force3D: true });
      gsap.set(stockSheet, { x: 180, force3D: true });

      timeline.to(stockSheet, { x: 0, duration: 0.3, ease: pressEase, force3D: true }, 0);
      timeline.to(stock, { autoAlpha: 0, duration: 0.06 }, 0.27);
      timeline.to(platesFigure, { autoAlpha: 1, duration: 0.06 }, 0.27);

      plates.forEach((plate, index) => {
        const offset = PLATE_OFFSETS[index % PLATE_OFFSETS.length];
        timeline.to(
          plate,
          { x: offset.x, y: offset.y, duration: 0.2, ease: pressEase, force3D: true },
          0.36 + index * 0.02
        );
      });

      timeline.to(plates, { x: 0, y: 0, duration: 0.12, ease: pressSnap, force3D: true }, 0.76);
      timeline.to(platesFigure, { autoAlpha: 0, duration: 0.04 }, 0.88);
      timeline.to(registered, { autoAlpha: 1, duration: 0.04 }, 0.88);
      timeline.to({}, { duration: 0.08 }, 0.92);

      const trigger = ScrollTrigger.create({
        trigger: track,
        start: 'top top',
        end: 'bottom bottom',
        pin,
        pinSpacing: false,
        scrub: true,
        animation: timeline,
        invalidateOnRefresh: true,
        onUpdate: (self) => setPinnedCopy(self.progress),
      });
      section.classList.add('is-pinned');
      setPinnedCopy(trigger.progress || 0);

      return () => {
        section.classList.remove('is-pinned');
      };
    });
  }

  const refreshMode = () => {
    const pinnedMode = desktopQuery.matches && !reduceQuery.matches && canPin;
    const staticMode = reduceQuery.matches || !canPin;
    section.classList.toggle('is-static', staticMode);
    if (staticMode || !pinnedMode) {
      if (!section.classList.contains('is-pinned')) setStaticCopy();
    }
  };

  refreshMode();
  reduceQuery.addEventListener('change', refreshMode);
  desktopQuery.addEventListener('change', refreshMode);
}
