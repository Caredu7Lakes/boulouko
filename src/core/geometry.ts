export interface Pt {
  x: number;
  y: number;
}

export function dist(a: Pt, b: Pt): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

// Vetor de velocidade para ir de `from` a `to` na `speed` dada.
// Vetor zero quando os pontos coincidem.
export function aim(from: Pt, to: Pt, speed: number): Pt {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const d = Math.hypot(dx, dy);
  if (d === 0) return { x: 0, y: 0 };
  return { x: (dx / d) * speed, y: (dy / d) * speed };
}