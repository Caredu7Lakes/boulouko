import { describe, it, expect } from 'vitest';
import { StubSessionGateway } from '../src/core/session';

describe('StubSessionGateway', () => {
  it('abre a janela a partir de agora e devolve token', async () => {
    const now = () => 1_000_000;
    const gw = new StubSessionGateway(54 * 60 * 1000, now);
    const s = await gw.redeem('ABCD-1234', 'hero');
    expect(s.expiresAt).toBe(1_000_000 + 54 * 60 * 1000);
    expect(s.characterId).toBe('hero');
    expect(s.token).toContain('ABCD-1234');
  });

  it('rejeita codigo curto', async () => {
    const gw = new StubSessionGateway(1000);
    await expect(gw.redeem('ab', 'hero')).rejects.toThrow();
  });
});
