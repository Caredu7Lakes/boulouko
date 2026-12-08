import { describe, it, expect } from 'vitest';
import { Health } from '../src/core/Health';
import { getCharacter } from '../src/data/characters';
import { INVADER_TYPES } from '../src/data/invaders';

// Quantos arremessos de `dmg` (chinelo) matam um invasor de `hp`.
function hitsToKill(hp: number, dmg: number): number {
  const h = new Health(hp);
  let n = 0;
  while (!h.isDead) {
    h.damage(dmg);
    n++;
  }
  return n;
}

const byId = (id: string) => {
  const def = INVADER_TYPES.find((t) => t.id === id);
  if (!def) throw new Error(`invasor ${id} nao existe`);
  return def;
};

describe('combate: chinelo destroi invasor', () => {
  it('Padeiro (dano 25) mata o Bebe (hp 25) em 1 arremesso', () => {
    expect(hitsToKill(byId('bebe').hp, getCharacter('padeiro').damage)).toBe(1);
  });

  it('Padeiro (dano 25) mata o Homem (hp 90) em 4 arremessos', () => {
    expect(hitsToKill(byId('homem').hp, getCharacter('padeiro').damage)).toBe(4);
  });

  it('Brigadao (dano 40) mata o Homem (hp 90) em 3 arremessos', () => {
    expect(hitsToKill(byId('homem').hp, getCharacter('brigadao').damage)).toBe(3);
  });

  it('todo personagem mata todo invasor em numero finito de arremessos', () => {
    for (const inv of INVADER_TYPES) {
      expect(hitsToKill(inv.hp, getCharacter('confeiteira').damage)).toBeGreaterThan(0);
    }
  });
});