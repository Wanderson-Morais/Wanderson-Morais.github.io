// Geometria da trilha: amostragem do caminho SVG, posição por altura e pausas nas regiões.

const SAMPLES = 400;
const HOLD = 0.018; // trecho da rolagem em que o aventureiro fica parado em cada região

export class Trail {
  constructor(pathEl, stopPoints) {
    this.samples = [];
    this.stops = [];
    try {
      const length = pathEl.getTotalLength();
      for (let i = 0; i <= SAMPLES; i++) {
        const p = pathEl.getPointAtLength((length * i) / SAMPLES);
        this.samples.push({ x: p.x, y: p.y, f: i / SAMPLES });
      }
    } catch (err) {
      this.samples = [];
    }
    // fração do caminho mais próxima de cada região
    this.stops = stopPoints.map(([px, py]) => {
      let best = 0;
      let bestDist = Infinity;
      for (const s of this.samples) {
        const d = (s.x - px) ** 2 + (s.y - py) ** 2;
        if (d < bestDist) { bestDist = d; best = s.f; }
      }
      return best;
    });
  }

  get ready() {
    return this.samples.length > 1;
  }

  // fração do caminho correspondente a uma altura do mapa (a trilha sempre desce)
  fractionAtY(y) {
    const s = this.samples;
    if (y <= s[0].y) return s[0].f;
    for (let i = 1; i < s.length; i++) {
      if (s[i].y >= y) {
        const a = s[i - 1];
        const b = s[i];
        const t = (y - a.y) / ((b.y - a.y) || 1);
        return a.f + (b.f - a.f) * t;
      }
    }
    return 1;
  }

  // segura o progresso em cada região por um instante antes de seguir viagem
  hold(f) {
    const F = this.stops;
    if (!F.length) return f;
    if (f <= F[0] + HOLD) return F[0];
    for (let i = 0; i < F.length - 1; i++) {
      const a = F[i] + HOLD;
      const b = F[i + 1] - HOLD;
      if (f < a) return F[i];
      if (f <= b) return F[i] + ((F[i + 1] - F[i]) * (f - a)) / ((b - a) || 1);
    }
    return F[F.length - 1];
  }

  pointAt(f) {
    const s = this.samples;
    const t = Math.max(0, Math.min(1, f)) * (s.length - 1);
    const i = Math.min(s.length - 2, Math.floor(t));
    const k = t - i;
    return { x: s[i].x + (s[i + 1].x - s[i].x) * k, y: s[i].y + (s[i + 1].y - s[i].y) * k };
  }
}
