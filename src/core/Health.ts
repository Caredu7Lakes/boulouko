export class Health {
  private _current: number;

  constructor(private readonly _max: number) {
    if (_max <= 0) throw new Error('Health max deve ser > 0');
    this._current = _max;
  }

  get current(): number { return this._current; }
  get max(): number { return this._max; }
  get ratio(): number { return this._current / this._max; }
  get isDead(): boolean { return this._current <= 0; }

  // Retorna o dano efetivamente aplicado.
  damage(amount: number): number {
    if (amount < 0) throw new Error('damage nao pode ser negativo');
    const before = this._current;
    this._current = Math.max(0, this._current - amount);
    return before - this._current;
  }

  heal(amount: number): void {
    if (amount < 0) throw new Error('heal nao pode ser negativo');
    this._current = Math.min(this._max, this._current + amount);
  }
}
