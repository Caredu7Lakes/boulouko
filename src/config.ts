export interface SpawnConfig {
  baseIntervalMs: number;
  minIntervalMs: number;
  rampDurationS: number;
}

export interface MatchConfig {
  durationS: number; // 54 min = 3240
  helperMarksS: number[]; // [1080, 2160] = 18min, 36min
  projectileSpeed: number; // px/s do chinelo
  playerCooldownMs: number; // cadencia do arremesso do jogador
  allyDamage: number;
  allyAttackCooldownMs: number;
  allyAttackRange: number;
  maxInvadersOnScreen: number;
  spawnStopBeforeS: number; // para de criar quando falta <= isto
  spawn: SpawnConfig;
}

export const DEFAULT_MATCH: MatchConfig = {
  durationS: 54 * 60,
  helperMarksS: [18 * 60, 36 * 60],
  projectileSpeed: 520,
  playerCooldownMs: 220,
  allyDamage: 20,
  allyAttackCooldownMs: 900,
  allyAttackRange: 320,
  maxInvadersOnScreen: 7,
  spawnStopBeforeS: 8,
  spawn: {
    baseIntervalMs: 2600,
    minIntervalMs: 650,
    rampDurationS: 40 * 60,
  },
};

// Compressao para teste local (?dev=1): 1 min de partida, ajudantes aos 20s/40s.
export function matchConfig(dev: boolean): MatchConfig {
  if (!dev) return DEFAULT_MATCH;
  return {
    ...DEFAULT_MATCH,
    durationS: 60,
    helperMarksS: [20, 40],
    spawnStopBeforeS: 6,
    spawn: { baseIntervalMs: 1200, minIntervalMs: 450, rampDurationS: 45 },
  };
}