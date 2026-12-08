import { describe, it, expect } from 'vitest';
import { INVADER_TYPES, unlockedTypes, pickInvaderType, invaderTextureKey } from '../src/data/invaders';

describe('invaders', () => {
  it('tem 4 tipos com ids unicos', () => {
    expect(INVADER_TYPES).toHaveLength(4);
    expect(new Set(INVADER_TYPES.map((t) => t.id)).size).toBe(4);
  });

  it('libera tipos conforme o progresso', () => {
    expect(unlockedTypes(0).map((t) => t.id).sort()).toEqual(['bebe', 'mulher']);
    expect(unlockedTypes(0.4).map((t) => t.id).sort()).toEqual(['bebe', 'mulher', 'velha']);
    expect(unlockedTypes(1)).toHaveLength(4);
  });

  it('pickInvaderType so sorteia tipos liberados e e deterministico pelo rand', () => {
    expect(pickInvaderType(0, () => 0).id).toBe('bebe');
    expect(pickInvaderType(0, () => 0.9).id).toBe('mulher');
    expect(pickInvaderType(1, () => 0.999).id).toBe('homem');
  });

  it('chave de textura e derivada do id', () => {
    expect(invaderTextureKey('bebe')).toBe('inv-bebe');
  });
});