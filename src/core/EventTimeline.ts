// Dispara cada marco (ms) uma unica vez quando o tempo decorrido o cruza.
export class EventTimeline {
  private readonly _marks: number[];
  private _fired = 0;

  constructor(marksMs: number[]) {
    this._marks = [...marksMs].sort((a, b) => a - b);
  }

  // Retorna os marcos recem-vencidos (em ordem), consumindo-os.
  due(elapsedMs: number): number[] {
    const out: number[] = [];
    while (this._fired < this._marks.length && this._marks[this._fired] <= elapsedMs) {
      out.push(this._marks[this._fired]);
      this._fired++;
    }
    return out;
  }

  get remaining(): number { return this._marks.length - this._fired; }
}
