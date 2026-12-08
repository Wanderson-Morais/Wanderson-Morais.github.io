// Navegação: rolagem suave com inércia, saltos animados para as regiões e o pergaminho de habilidades.

import { SKILLS } from './data.js';

const NAV_OFFSET = 90;

export function initSmoothScroll() {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  const doc = () => document.scrollingElement || document.documentElement;
  const maxY = () => Math.max(0, doc().scrollHeight - window.innerHeight);
  const go = (y) => window.scrollTo({ top: y, behavior: 'instant' });

  let running = false;
  let current = 0;
  let target = 0;
  let tween = null;

  function step(now) {
    if (!running) return;
    if (tween) {
      const t = Math.min(1, (now - tween.start) / tween.dur);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      current = tween.from + (tween.to - tween.from) * e;
      go(current);
      if (t >= 1) { tween = null; target = current; running = false; return; }
    } else {
      const diff = target - current;
      if (Math.abs(diff) < 0.4) { current = target; go(current); running = false; return; }
      current += diff * 0.075;
      go(current);
    }
    requestAnimationFrame(step);
  }

  function start() {
    if (!running) { running = true; requestAnimationFrame(step); }
  }

  // roda do mouse e touchpad: deslizar com inércia
  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.defaultPrevented) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (maxY() < 2) return;
    e.preventDefault();
    let d = e.deltaY;
    if (e.deltaMode === 1) d *= 34;
    else if (e.deltaMode === 2) d *= window.innerHeight * 0.9;
    if (!running || tween) { tween = null; current = window.scrollY; target = window.scrollY; }
    target = Math.max(0, Math.min(maxY(), target + d));
    start();
  }, { passive: false });

  // links internos (menu, ícones e botões): viagem animada até a região
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const el = id ? document.getElementById(id) : null;
    if (!el) return;
    e.preventDefault();
    const to = Math.max(0, Math.min(maxY(), el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET));
    const from = window.scrollY;
    current = from;
    tween = { from, to, start: performance.now(), dur: Math.max(700, Math.min(2800, 500 + Math.abs(to - from) * 0.45)) };
    start();
    history.replaceState(null, '', `#${id}`);
    el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  });
}

export function initSkills() {
  const root = document.getElementById('skillCats');
  const name = document.getElementById('skillName');
  const desc = document.getElementById('skillDesc');
  const proj = document.getElementById('skillProj');
  if (!root) return;

  const buttons = [];
  function select(item, button) {
    buttons.forEach((b) => {
      const on = b === button;
      b.classList.toggle('is-sel', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    name.textContent = item.name;
    desc.textContent = item.desc;
    proj.textContent = item.proj;
  }

  SKILLS.forEach((cat) => {
    const box = document.createElement('div');
    box.className = 'cat';
    const h = document.createElement('h3');
    h.textContent = cat.title;
    const chips = document.createElement('div');
    chips.className = 'chips';
    cat.items.forEach((item) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = item.name;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => select(item, b));
      buttons.push(b);
      chips.appendChild(b);
    });
    box.append(h, chips);
    root.appendChild(box);
  });

  select(SKILLS[0].items[0], buttons[0]);
}
