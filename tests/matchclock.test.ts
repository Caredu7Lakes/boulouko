import { describe, it, expect } from 'vitest';
import { MatchClock } from '../src/core/MatchClock';

describe('MatchClock', () => {
  it('conta e satura na duracao', () => {
    const c = new MatchClock(1000);
    c.advance(400);
    expect(c.elapsedMs).toBe(400);
    expect(c.remainingMs).toBe(600);
    expect(c.isComplete).toBe(false);
    c.advance(900);
    expect(c.elapsedMs).toBe(1000);
    expect(c.remainingMs).toBe(0);
    expect(c.isComplete).toBe(true);
  });

  it('expoe progresso 0..1', () => {
    const c = new MatchClock(1000);
    expect(c.progress).toBe(0);
    c.advance(250);
    expect(c.progress).toBe(0.25);
    c.advance(1000);
    expect(c.progress).toBe(1);
  });

  it('rejeita duracao e delta invalidos', () => {
    expect(() => new MatchClock(0)).toThrow();
    expect(() => new MatchClock(10).advance(-1)).toThrow();
  });
});