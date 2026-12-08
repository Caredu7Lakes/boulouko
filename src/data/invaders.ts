// Tipos de invasor. Dados puros + selecao ponderada por progresso da partida.
export interface InvaderDef {
  id: string;
  name: string;
  hp: number;
  speed: number; // px/s
  cakeDamage: number;
  unlockAtFraction: number; // 0..1 do tempo de partida em que o tipo passa a surgir
  weight: number; // peso relativo no sorteio
  scale: number; // escala do sprite
  // visual
  body: number;
  hair: number | null;
  curly: boolean;
}

export const INVADER_TYPES: InvaderDef[] = [
  { id: 'bebe', name: 'Bebe', hp: 25, speed: 80, cakeDamage: 6, unlockAtFraction: 0, weight: 3, scale: 0.7, body: 0xffd166, hair: null, curly: false },
  { id: 'mulher', name: 'Mulher', hp: 50, speed: 60, cakeDamage: 10, unlockAtFraction: 0, weight: 3, scale: 1, body: 0xef476f, hair: 0x3a2a1a, curly: true },
  { id: 'velha', name: 'Velha', hp: 70, speed: 35, cakeDamage: 14, unlockAtFraction: 0.33, weight: 2, scale: 0.95, body: 0x9b5de5, hair: 0xdddddd, curly: true },
  { id: 'homem', name: 'Homem', hp: 90, speed: 45, cakeDamage: 16, unlockAtFraction: 0.5, weight: 2, scale: 1.1, body: 0x073b4c, hair: 0x222222, curly: false },
];

export function invaderTextureKey(id: string): string {
  return `inv-${id}`;
}

export function unlockedTypes(progress: number, types: InvaderDef[] = INVADER_TYPES): InvaderDef[] {
  return types.filter((t) => progress >= t.unlockAtFraction);
}

// Sorteio ponderado entre os tipos ja liberados pelo progresso (0..1).
// rand() deve retornar [0,1). Deterministico para teste via rand injetado.
export function pickInvaderType(
  progress: number,
  rand: () => number,
  types: InvaderDef[] = INVADER_TYPES,
): InvaderDef {
  const pool = unlockedTypes(progress, types);
  const active = pool.length > 0 ? pool : types;
  const total = active.reduce((sum, t) => sum + t.weight, 0);
  let r = rand() * total;
  for (const t of active) {
    r -= t.weight;
    if (r < 0) return t;
  }
  return active[active.length - 1];
}