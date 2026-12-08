export class MatchClock {
  private _elapsedMs = 0;

  constructor(private readonly _durationMs: number) {
    if (_durationMs <= 0) throw new Error('durationMs deve ser > 0');
  }

  advance(deltaMs: number): void {
    if (deltaMs < 0) throw new Error('deltaMs nao pode ser negativo');
    this._elapsedMs = Math.min(this._elapsedMs + deltaMs, this._durationMs);
  }

  get elapsedMs(): number { return this._elapsedMs; }
  get elapsedS(): number { return this._elapsedMs / 1000; }
  get remainingMs(): number { return this._durationMs - this._elapsedMs; }
  get remainingS(): number { return this.remainingMs / 1000; }
  get progress(): number { return this._elapsedMs / this._durationMs; }
  get isComplete(): boolean { return this._elapsedMs >= this._durationMs; }
}