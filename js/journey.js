// Jornada controlada pela rolagem: trilha, aventureiro, névoa, regiões descobertas e bússola.

import { REGIONS } from './data.js';
import { Trail } from './map.js';

const MAP_HEIGHT = 5900;

export function initJourney() {
  const page = document.getElementById('page');
  const map = document.getElementById('map');
  const pathEl = document.getElementById('trailPath');
  if (!page || !map || !pathEl) return;

  const trail = new Trail(pathEl, REGIONS.map((r) => r.point));
  const els = {
    adventurer: document.getElementById('adventurer'),
    face: document.getElementById('advFace'),
    body: document.getElementById('advBody'),
    fog: document.getElementById('fogEdge'),
    needle: document.getElementById('needle'),
    curName: document.getElementById('curName'),
    curStep: document.getElementById('curStep'),
    pct: document.getElementById('pct'),
    fill: document.getElementById('cfill'),
    sections: REGIONS.map((r) => document.getElementById(r.id)),
    pois: REGIONS.map((r) => document.querySelector(`.poi[data-region="${r.id}"]`)),
    panels: REGIONS.map((r) => document.querySelector(`.panel[data-region="${r.id}"]`)),
    nav: REGIONS.map((r) => document.querySelector(`.nav-link[data-region="${r.id}"]`))
  };

  const state = { frac: -1, cur: -1, max: -1, face: 1, walking: false };
  let walkTimer = 0;
  let raf = 0;

  page.classList.add('anim');

  function setWalking(on) {
    if (state.walking === on) return;
    state.walking = on;
    els.body.classList.toggle('walking', on);
  }

  function renderRegions(cur, max) {
    REGIONS.forEach((_, i) => {
      const poi = els.pois[i];
      if (poi) {
        poi.classList.toggle('is-current', i === cur);
        poi.classList.toggle('is-found', i <= max);
        poi.classList.toggle('is-hidden', i > max);
      }
      const panel = els.panels[i];
      if (panel) panel.classList.toggle('is-revealed', i <= max);
      const link = els.nav[i];
      if (link) {
        link.classList.toggle('is-current', i === cur);
        if (i === cur) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    });
    els.curName.textContent = REGIONS[cur].name;
    els.curStep.textContent = String(cur + 1);
  }

  function measure() {
    raf = 0;
    const rect = map.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const line = vh * 0.62;

    let cur = 0;
    els.sections.forEach((el, i) => {
      if (el && el.getBoundingClientRect().top < line) cur = i;
    });
    const max = state.max < 0 ? cur : Math.max(state.max, cur);

    let frac = Math.max(0, Math.min(1, (line - rect.top) / (rect.height || 1)));
    let tip = { x: 768, y: 5400 };
    if (trail.ready) {
      frac = trail.hold(trail.fractionAtY(((line - rect.top) * MAP_HEIGHT) / (rect.height || 1)));
      tip = trail.pointAt(frac);
    }

    if (state.frac >= 0 && Math.abs(frac - state.frac) > 0.0004) {
      const dir = frac > state.frac ? 1 : -1;
      const a = trail.pointAt(Math.max(0, frac - 0.004));
      const b = trail.pointAt(Math.min(1, frac + 0.004));
      const dx = (b.x - a.x) * dir;
      if (Math.abs(dx) > 0.3) state.face = dx > 0 ? 1 : -1;
      setWalking(true);
      clearTimeout(walkTimer);
      walkTimer = setTimeout(() => setWalking(false), 260);
    }

    if (frac !== state.frac) {
      state.frac = frac;
      pathEl.setAttribute('stroke-dashoffset', String(Math.round(1000 * (1 - frac))));
      els.adventurer.setAttribute('transform', `translate(${tip.x.toFixed(1)} ${tip.y.toFixed(1)})`);
      els.face.setAttribute('transform', `scale(${state.face} 1)`);
      els.fog.setAttribute('transform', `translate(0 ${Math.round(tip.y + 230)})`);
      const pct = Math.round(frac * 100);
      els.pct.textContent = String(pct);
      els.fill.style.width = `${pct}%`;
      els.needle.style.transform = `rotate(${Math.round(-45 + frac * 270)}deg)`;
    }

    if (cur !== state.cur || max !== state.max) {
      state.cur = cur;
      state.max = max;
      renderRegions(cur, max);
    }
  }

  const schedule = () => { if (!raf) raf = requestAnimationFrame(measure); };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  measure();
}
