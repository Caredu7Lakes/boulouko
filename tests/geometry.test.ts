import { describe, it, expect } from 'vitest';
import { dist, aim } from '../src/core/geometry';

describe('geometry', () => {
  it('dist calcula distancia euclidiana', () => {
    expect(dist({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);
  });

  it('aim aponta ao alvo na velocidade pedida', () => {
    const v = aim({ x: 0, y: 0 }, { x: 0, y: 10 }, 200);
    expect(v.x).toBe(0);
    expect(v.y).toBe(200);
  });

  it('aim normaliza na diagonal', () => {
    const v = aim({ x: 0, y: 0 }, { x: 3, y: 4 }, 10);
    expect(v.x).toBeCloseTo(6);
    expect(v.y).toBeCloseTo(8);
  });

  it('aim com origem = alvo retorna vetor zero', () => {
    expect(aim({ x: 5, y: 5 }, { x: 5, y: 5 }, 100)).toEqual({ x: 0, y: 0 });
  });
});