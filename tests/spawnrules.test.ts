import { describe, it, expect } from 'vitest';
import { canSpawn } from '../src/core/spawnRules';

describe('canSpawn', () => {
  it('permite enquanto abaixo do limite e com tempo', () => {
    expect(canSpawn(3, 6, 100, 6)).toBe(true);
  });
  it('bloqueia ao atingir o limite em tela', () => {
    expect(canSpawn(6, 6, 100, 6)).toBe(false);
    expect(canSpawn(7, 6, 100, 6)).toBe(false);
  });
  it('para de criar quando falta pouco tempo', () => {
    expect(canSpawn(0, 6, 6, 6)).toBe(false);
    expect(canSpawn(0, 6, 5, 6)).toBe(false);
    expect(canSpawn(0, 6, 6.1, 6)).toBe(true);
  });
});