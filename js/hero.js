const PASS_MS = 2600;
const FADE_MS = 520;
const SHEET_LOOP_MS = 6400;
// Mid-sheet frame with the vermilion ink pass, used for the reduced-motion still.
const STATIC_FRAME_MS = 2790;

const INKS = [
  { name: 'Key', rgb: [20, 20, 19] },
  { name: 'Vermilion', rgb: [217, 75, 43] },
  { name: 'Cobalt', rgb: [31, 78, 121] },
];

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(value) {
  const c = clamp01(value);
  return c * c * (3 - 2 * c);
}

function mixRgb(from, to, amount) {
  return from.map((channel, index) => Math.round(channel + (to[index] - channel) * amount));
}

function cssRgb(rgb, alpha = 1) {
  if (alpha === 1) return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
}

function inkState(time) {
  const cycle = time / PASS_MS;
  const index = ((Math.floor(cycle) % 3) + 3) % 3;
  const local = cycle - Math.floor(cycle);
  const fadeStart = 1 - FADE_MS / PASS_MS;
  const mix = local > fadeStart ? smoothstep((local - fadeStart) / (1 - fadeStart)) : 0;
  const rgb = mixRgb(INKS[index].rgb, INKS[(index + 1) % 3].rgb, mix);
  return { index, rgb, color: cssRgb(rgb) };
}

export function initHero() {
  const canvas = document.querySelector('#press-canvas');
  const hero = document.querySelector('.hero');
  const inkLabel = document.querySelector('[data-ink-pass]');
  const parallaxEls = [...document.querySelectorAll('[data-parallax]')];
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');

  if (canvas) {
    const ctx = canvas.getContext('2d');
    let cssW = 0;
    let cssH = 0;
    let dpr = 1;
    let running = false;
    let inView = false;
    let frameId = 0;
    let lastT = STATIC_FRAME_MS;

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.round(rect.width * nextDpr);
      const nextH = Math.round(rect.height * nextDpr);
      if (nextW > 0 && nextH > 0) {
        if (canvas.width !== nextW || canvas.height !== nextH) {
          canvas.width = nextW;
          canvas.height = nextH;
        }
        cssW = rect.width;
        cssH = rect.height;
        dpr = nextDpr;
      }
    };

    const drawTarget = (cx, cy, r, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - r - 5, cy);
      ctx.lineTo(cx + r + 5, cy);
      ctx.moveTo(cx, cy - r - 5);
      ctx.lineTo(cx, cy + r + 5);
      ctx.stroke();
    };

    const render = (time) => {
      if (!ctx || !cssW || !cssH) return;
      const ink = inkState(time);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);
      ctx.fillStyle = '#FBFAF6';
      ctx.fillRect(0, 0, cssW, cssH);

      // Cutting-mat grid behind the press.
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(20, 20, 19, 0.05)';
      ctx.beginPath();
      const grid = 44;
      for (let x = grid; x < cssW; x += grid) {
        const gx = Math.round(x) + 0.5;
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, cssH);
      }
      for (let y = grid; y < cssH; y += grid) {
        const gy = Math.round(y) + 0.5;
        ctx.moveTo(0, gy);
        ctx.lineTo(cssW, gy);
      }
      ctx.stroke();

      const scale = Math.min(cssW, cssH) / 600;
      const offsetX = (cssW - 600 * scale) / 2;
      const offsetY = (cssH - 600 * scale) / 2;
      ctx.save();
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * offsetX, dpr * offsetY);
      ctx.lineCap = 'round';

      // Press frame and corner crop brackets.
      ctx.strokeStyle = 'rgba(20, 20, 19, 0.16)';
      ctx.lineWidth = 1.25;
      ctx.strokeRect(30, 30, 540, 540);

      ctx.strokeStyle = 'rgba(20, 20, 19, 0.42)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const bracket = 18;
      for (const [cx, cy, dx, dy] of [
        [30, 30, 1, 1],
        [570, 30, -1, 1],
        [30, 570, 1, -1],
        [570, 570, -1, -1],
      ]) {
        ctx.moveTo(cx, cy + dy * bracket);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + dx * bracket, cy);
      }
      ctx.stroke();

      // Ink fountain bar cycles through the three ink passes.
      ctx.fillStyle = ink.color;
      ctx.fillRect(78, 74, 444, 16);
      ctx.fillStyle = 'rgba(20, 20, 19, 0.22)';
      ctx.fillRect(78, 90, 444, 1.5);

      // Roller train: three rotating drums with registration crosshairs.
      const rollerY = 176;
      const rollers = [
        { cx: 142, r: 56, color: '#141413', speed: 0.0011, phase: 0.2 },
        { cx: 300, r: 56, color: '#D94B2B', speed: -0.0009, phase: 1.4 },
        { cx: 458, r: 56, color: '#1F4E79', speed: 0.0013, phase: 2.3 },
      ];
      for (const roller of rollers) {
        ctx.save();
        ctx.translate(roller.cx, rollerY);
        ctx.beginPath();
        ctx.arc(0, 0, roller.r, 0, Math.PI * 2);
        ctx.fillStyle = roller.color;
        ctx.fill();
        ctx.strokeStyle = 'rgba(20, 20, 19, 0.25)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.rotate(time * roller.speed + roller.phase);
        ctx.strokeStyle = 'rgba(251, 250, 246, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, roller.r - 12, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(251, 250, 246, 0.82)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-(roller.r - 18), 0);
        ctx.lineTo(roller.r - 18, 0);
        ctx.moveTo(0, -(roller.r - 18));
        ctx.lineTo(0, roller.r - 18);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(251, 250, 246, 0.85)';
        ctx.beginPath();
        ctx.arc(0, -(roller.r - 26), 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(251, 250, 246, 0.45)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 12; i += 1) {
          const a = (i * Math.PI) / 6;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * (roller.r - 5), Math.sin(a) * (roller.r - 5));
          ctx.lineTo(Math.cos(a) * (roller.r - 11), Math.sin(a) * (roller.r - 11));
          ctx.stroke();
        }
        ctx.restore();
      }

      // Press bed rails and ruler ticks.
      ctx.strokeStyle = 'rgba(20, 20, 19, 0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(40, 302);
      ctx.lineTo(560, 302);
      ctx.moveTo(40, 542);
      ctx.lineTo(560, 542);
      ctx.stroke();
      ctx.beginPath();
      for (let i = 0; i <= 26; i += 1) {
        const x = 40 + i * 20;
        const len = i % 5 === 0 ? 8 : 4;
        ctx.moveTo(x, 542);
        ctx.lineTo(x, 542 - len);
      }
      ctx.stroke();

      // Travelling sheet, printed in the active ink pass.
      const loop = ((time % SHEET_LOOP_MS) + SHEET_LOOP_MS) % SHEET_LOOP_MS;
      const progress = loop / SHEET_LOOP_MS;
      const sheetW = 154;
      const sheetH = 206;
      const sheetX = -sheetW - 24 + progress * (600 + sheetW * 2 + 48);
      const sheetY = 322;
      if (sheetX > -sheetW - 30 && sheetX < 640) {
        ctx.fillStyle = 'rgba(20, 20, 19, 0.07)';
        ctx.fillRect(sheetX + 8, sheetY + 10, sheetW, sheetH);
        ctx.fillStyle = '#FBFAF6';
        ctx.fillRect(sheetX, sheetY, sheetW, sheetH);
        ctx.strokeStyle = 'rgba(20, 20, 19, 0.28)';
        ctx.lineWidth = 1;
        ctx.strokeRect(sheetX + 0.5, sheetY + 0.5, sheetW, sheetH);

        ctx.save();
        ctx.translate(sheetX, sheetY);

        ctx.strokeStyle = 'rgba(20, 20, 19, 0.45)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        const margin = 10;
        const arm = 9;
        for (const [x, y, dx, dy] of [
          [margin, margin, 1, 1],
          [sheetW - margin, margin, -1, 1],
          [margin, sheetH - margin, 1, -1],
          [sheetW - margin, sheetH - margin, -1, -1],
        ]) {
          ctx.moveTo(x + dx * arm, y);
          ctx.lineTo(x, y);
          ctx.lineTo(x, y + dy * arm);
        }
        ctx.stroke();

        ctx.fillStyle = ink.color;
        ctx.beginPath();
        ctx.arc(60, 72, 31, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(96, 132);
        ctx.lineTo(130, 62);
        ctx.lineTo(140, 134);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(24, 152, 106, 12);

        ctx.strokeStyle = 'rgba(251, 250, 246, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(24, 34);
        ctx.lineTo(126, 34);
        ctx.stroke();

        ctx.strokeStyle = ink.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(124, 42, 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(124, 27);
        ctx.lineTo(124, 57);
        ctx.moveTo(109, 42);
        ctx.lineTo(139, 42);
        ctx.stroke();
        ctx.restore();
      }

      // Fixed registration target and scale rule.
      drawTarget(536, 74, 14, 'rgba(20, 20, 19, 0.55)');
      ctx.strokeStyle = 'rgba(20, 20, 19, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(250, 568);
      ctx.lineTo(520, 568);
      for (let i = 0; i <= 13; i += 1) {
        const x = 250 + i * 20;
        const len = i % 5 === 0 ? 8 : 4;
        ctx.moveTo(x, 568);
        ctx.lineTo(x, 568 - len);
      }
      ctx.stroke();
      ctx.restore();

      if (inkLabel) {
        const label = `Ink pass 0${ink.index + 1} — ${INKS[ink.index].name}`;
        if (inkLabel.textContent !== label) inkLabel.textContent = label;
      }
    };

    const step = (now) => {
      if (!running) return;
      lastT = now;
      render(now);
      frameId = requestAnimationFrame(step);
    };

    const start = () => {
      if (running || reduceQuery.matches) return;
      running = true;
      frameId = requestAnimationFrame(step);
    };

    const stop = () => {
      running = false;
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
    };

    syncSize();
    render(STATIC_FRAME_MS);

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView && !reduceQuery.matches) {
          start();
        } else {
          stop();
          if (reduceQuery.matches) {
            lastT = STATIC_FRAME_MS;
            render(STATIC_FRAME_MS);
          }
        }
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      if (reduceQuery.matches) {
        lastT = STATIC_FRAME_MS;
        render(STATIC_FRAME_MS);
      } else {
        render(running ? performance.now() : lastT);
      }
    });
    resizeObserver.observe(canvas);

    reduceQuery.addEventListener('change', () => {
      if (reduceQuery.matches) {
        stop();
        lastT = STATIC_FRAME_MS;
        render(STATIC_FRAME_MS);
      } else if (inView) {
        start();
      }
    });
  }

  // Pointer parallax on the hero's foreground marks and type layer.
  if (hero && parallaxEls.length > 0) {
    const applyParallax = (nx, ny) => {
      if (reduceQuery.matches) return;
      for (const el of parallaxEls) {
        const depth = Number(el.dataset.parallax || 0);
        if (!depth) continue;
        el.style.transform = `translate3d(${(nx * depth).toFixed(2)}px, ${(ny * depth).toFixed(2)}px, 0)`;
      }
    };

    hero.addEventListener('pointermove', (event) => {
      if (reduceQuery.matches || !finePointer.matches) return;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      applyParallax(nx, ny);
    });

    hero.addEventListener('pointerleave', () => applyParallax(0, 0));

    reduceQuery.addEventListener('change', () => {
      if (reduceQuery.matches) {
        for (const el of parallaxEls) el.style.transform = '';
      }
    });
  }
}
