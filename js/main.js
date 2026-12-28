import { initHero } from './hero.js';
import { initAnatomy } from './anatomy.js';
import { initShowcase } from './showcase.js';
import { initStock } from './stock.js';

const header = document.querySelector('#site-header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');

function setMenu(open) {
  if (!header || !menuToggle) return;
  header.classList.toggle('is-menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
}

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuToggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (menuToggle.getAttribute('aria-expanded') !== 'true') return;
    if (header.contains(event.target)) return;
    setMenu(false);
  });
}

const year = document.querySelector('[data-year]');
if (year) year.textContent = String(new Date().getFullYear());

initHero();
initAnatomy();
const showcase = initShowcase();
initStock(showcase?.getFormat);
