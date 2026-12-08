import type { Pt } from './geometry';
import { dist } from './geometry';

// Caminho por waypoints: avanca para o proximo ao chegar perto do atual.
export class Waypath {
  private i = 0;

  constructor(
    private readonly points: Pt[],
    private readonly reachRadius = 14,
  ) {
    if (points.length === 0) throw new Error('Waypath precisa de ao menos 1 ponto');
  }

  // Ponto-alvo atual dada a posicao; consome os waypoints ja alcancados.
  target(pos: Pt): Pt {
    while (this.i < this.points.length - 1 && dist(pos, this.points[this.i]) <= this.reachRadius) {
      this.i++;
    }
    return this.points[this.i];
  }

  get index(): number { return this.i; }
  get finished(): boolean { return this.i >= this.points.length - 1; }
}