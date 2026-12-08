// Ponto de entrada: inicializa as habilidades, a jornada pelo mapa e a rolagem suave.

import { initSkills, initSmoothScroll } from './navigation.js';
import { initJourney } from './journey.js';

function start() {
  initSkills();
  initJourney();
  initSmoothScroll();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
