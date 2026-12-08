import { describe, it, expect } from 'vitest';
import { spawnIntervalMs, SpawnAccumulator } from '../src/core/WavePlan';
import type { SpawnConfig } from '../src/config';

const cfg: SpawnConfig = {
  baseIntervalMs: 2000,
  minIntervalMs: 500,
  rampDurationS: 100,
  invaderSpeed: 50,
  invaderHp: 50,
  invaderDamage: 10,
};

describe('spawnIntervalMs', () => {
  it('parte do base e decai ate o minimo', () => {
    expect(spawnIntervalMs(0, cfg)).toBe(2000);
    expect(spawnIntervalMs(50, cfg)).toBe(1250);
    expect(spawnIntervalMs(100, cfg)).toBe(500);
    expect(spawnIntervalMs(999, cfg)).toBe(500);
  });
});

describe('SpawnAccumulator', () => {
  it('conta spawns vencidos e guarda o resto', () => {
    const a = new SpawnAccumulator();
    expect(a.update(500, 1000)).toBe(0);
    expect(a.update(700, 1000)).toBe(1);
    expect(a.update(1900, 1000)).toBe(2);
  });

  it('rejeita intervalo invalido', () => {
    expect(() => new SpawnAccumulator().update(100, 0)).toThrow();
  });
});
