import { describe, it, expect } from 'vitest';
import { CHARACTERS, getCharacter, characterTextureKey } from '../src/data/characters';

describe('characters', () => {
  it('tem 5 personagens com ids unicos', () => {
    expect(CHARACTERS).toHaveLength(5);
    expect(new Set(CHARACTERS.map((c) => c.id)).size).toBe(5);
  });

  it('getCharacter acha por id e cai no primeiro se desconhecido', () => {
    expect(getCharacter('brigadao').name).toBe('Brigadao');
    expect(getCharacter('inexistente')).toBe(CHARACTERS[0]);
    expect(getCharacter(undefined)).toBe(CHARACTERS[0]);
  });

  it('chave de textura e derivada do id', () => {
    expect(characterTextureKey('padeiro')).toBe('char-padeiro');
  });
});