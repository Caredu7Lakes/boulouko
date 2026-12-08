// Contrato de sessao do BolouKO. Em producao, o codigo de uso unico e emitido
// pelo backend do BolouKO (POST /access-codes, chamado pelo Casa de Bolo ao
// confirmar a encomenda) e trocado por um token aqui (POST /sessions/redeem).
// expiresAt e AUTORIDADE do servidor; o client apenas reflete.
export interface GameSession {
  code: string;
  token: string;
  characterId: string;
  expiresAt: number; // epoch ms
}

export interface SessionGateway {
  redeem(code: string, characterId: string): Promise<GameSession>;
}

// Stub da vertical slice: valida formato minimo e abre uma janela local.
// Troca-se por HttpSessionGateway (fetch POST /sessions/redeem) sem tocar no jogo.
export class StubSessionGateway implements SessionGateway {
  constructor(
    private readonly windowMs: number,
    private readonly now: () => number = Date.now,
  ) {}

  async redeem(code: string, characterId: string): Promise<GameSession> {
    const clean = code.trim();
    if (clean.length < 4) throw new Error('Codigo invalido');
    return {
      code: clean,
      token: `stub.${clean}.${this.now()}`,
      characterId,
      expiresAt: this.now() + this.windowMs,
    };
  }
}
