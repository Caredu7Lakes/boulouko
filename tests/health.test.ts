import { describe, it, expect } from 'vitest';
import { Health } from '../src/core/Health';

describe('Health', () => {
  it('comeca cheio', () => {
    const h = new Health(100);
    expect(h.current).toBe(100);
    expect(h.ratio).toBe(1);
    expect(h.isDead).toBe(false);
  });

  it('aplica dano e satura em zero, devolvendo o dano efetivo', () => {
    const h = new Health(30);
    expect(h.damage(50)).toBe(30);
    expect(h.current).toBe(0);
    expect(h.isDead).toBe(true);
  });

  it('cura sem passar do maximo', () => {
    const h = new Health(40);
    h.damage(30);
    h.heal(100);
    expect(h.current).toBe(40);
  });

  it('rejeita max invalido e valores negativos', () => {
    expect(() => new Health(0)).toThrow();
    const h = new Health(10);
    expect(() => h.damage(-1)).toThrow();
    expect(() => h.heal(-1)).toThrow();
  });
});
