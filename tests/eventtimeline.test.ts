import { describe, it, expect } from 'vitest';
import { EventTimeline } from '../src/core/EventTimeline';

describe('EventTimeline', () => {
  it('dispara cada marco uma vez ao ser cruzado', () => {
    const t = new EventTimeline([1000, 2000]);
    expect(t.due(500)).toEqual([]);
    expect(t.due(1000)).toEqual([1000]);
    expect(t.due(1500)).toEqual([]);
    expect(t.due(5000)).toEqual([2000]);
    expect(t.due(9000)).toEqual([]);
    expect(t.remaining).toBe(0);
  });

  it('dispara multiplos marcos no mesmo salto, em ordem', () => {
    const t = new EventTimeline([2000, 1000]);
    expect(t.due(3000)).toEqual([1000, 2000]);
  });
});
