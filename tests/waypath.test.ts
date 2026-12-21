import { describe, it, expect } from 'vitest';
import { Waypath } from '../src/core/Waypath';

describe('Waypath', () => {
  it('mantem o alvo ate chegar perto, entao avanca', () => {
    const wp = new Waypath([{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 100 }], 10);
    expect(wp.target({ x: 50, y: 0 })).toEqual({ x: 0, y: 0 });
    expect(wp.target({ x: 5, y: 0 })).toEqual({ x: 100, y: 0 });
    expect(wp.finished).toBe(false);
    expect(wp.target({ x: 100, y: 5 })).toEqual({ x: 100, y: 100 });
    expect(wp.finished).toBe(true);
  });

  it('rejeita lista vazia', () => {
    expect(() => new Waypath([])).toThrow();
  });
});