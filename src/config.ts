export interface SpawnConfig {
  baseIntervalMs: number;
  minIntervalMs: number;
  rampDurationS: number;
  invaderSpeed: number; // px/s
  invaderHp: number;
  invaderDamage: number; // dano ao bolo por invasor que alcanca
}

export interface MatchConfig {
  durationS: number; // 54 min = 3240
  cakeMaxHp: number;
  playerDamage: number;
  playerAttackRange: number;
  helperMarksS: number[]; // [1080, 2160] = 18min, 36min
  allyDamage: number;
  allyAttackCooldownMs: number;
  allyAttackRange: number;
  spawn: SpawnConfig;
}

export const DEFAULT_MATCH: MatchConfig = {
  durationS: 54 * 60,
  cakeMaxHp: 100,
  playerDamage: 25,
  playerAttackRange: 90,
  helperMarksS: [18 * 60, 36 * 60],
  allyDamage: 20,
  allyAttackCooldownMs: 900,
  allyAttackRange: 70,
  spawn: {
    baseIntervalMs: 2600,
    minIntervalMs: 650,
    rampDurationS: 40 * 60,
    invaderSpeed: 55,
    invaderHp: 50,
    invaderDamage: 10,
  },
};

// Compressao para teste local (?dev=1): 1 min de partida, ajudantes aos 20s/40s.
export function matchConfig(dev: boolean): MatchConfig {
  if (!dev) return DEFAULT_MATCH;
  return {
    ...DEFAULT_MATCH,
    durationS: 60,
    helperMarksS: [20, 40],
    spawn: { ...DEFAULT_MATCH.spawn, baseIntervalMs: 1200, minIntervalMs: 450, rampDurationS: 45 },
  };
}
