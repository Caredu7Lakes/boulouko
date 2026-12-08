import type { SpawnConfig } from '../config';

// Intervalo entre spawns decai linearmente de base->min ao longo de rampDurationS.
export function spawnIntervalMs(elapsedS: number, cfg: SpawnConfig): number {
  if (elapsedS <= 0) return cfg.baseIntervalMs;
  const t = Math.min(elapsedS / cfg.rampDurationS, 1);
  return Math.round(cfg.baseIntervalMs + (cfg.minIntervalMs - cfg.baseIntervalMs) * t);
}

// Acumula o tempo decorrido e devolve quantos spawns venceram no frame.
export class SpawnAccumulator {
  private _acc = 0;

  update(deltaMs: number, currentIntervalMs: number): number {
    if (currentIntervalMs <= 0) throw new Error('intervalo deve ser > 0');
    this._acc += deltaMs;
    let count = 0;
    while (this._acc >= currentIntervalMs) {
      this._acc -= currentIntervalMs;
      count++;
    }
    return count;
  }
}
