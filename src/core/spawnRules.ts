// Regra pura de criacao de invasores: respeita o limite em tela e para de
// criar quando falta pouco tempo, para a partida conseguir terminar limpa.
export function canSpawn(
  active: number,
  maxOnScreen: number,
  remainingS: number,
  stopBeforeS: number,
): boolean {
  if (remainingS <= stopBeforeS) return false;
  return active < maxOnScreen;
}