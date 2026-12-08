import Phaser from 'phaser';
import { CHARACTERS, characterTextureKey } from './data/characters';
import { INVADER_TYPES, invaderTextureKey } from './data/invaders';

// Sprites procedurais (gerados em runtime). Personagens e invasores saem dos
// dados em ./data; troca-se por um atlas real depois sem mexer na logica.
export const TEX = {
  floor: 'tex-floor',
  cake: 'tex-cake',
  allyBoy: 'tex-ally-boy',
  allyGirl: 'tex-ally-girl',
} as const;

export function buildTextures(scene: Phaser.Scene): void {
  buildFloor(scene);
  buildCake(scene);
  humanoid(scene, TEX.allyBoy, 0x4361ee, 0xffd54a, false, false); // menino loiro
  humanoid(scene, TEX.allyGirl, 0xe07bb3, 0xffd54a, true, false); // menina loira cacheada
  for (const c of CHARACTERS) humanoid(scene, characterTextureKey(c.id), c.body, c.hair, c.curly, false);
  for (const inv of INVADER_TYPES) humanoid(scene, invaderTextureKey(inv.id), inv.body, inv.hair, inv.curly, true);
}

function gfx(scene: Phaser.Scene): Phaser.GameObjects.Graphics {
  return scene.make.graphics();
}

function buildFloor(scene: Phaser.Scene): void {
  const g = gfx(scene);
  g.fillStyle(0x6b4a2b, 1).fillRect(0, 0, 64, 64);
  g.fillStyle(0x5a3e24, 1).fillRect(0, 0, 32, 32).fillRect(32, 32, 32, 32);
  g.generateTexture(TEX.floor, 64, 64);
  g.destroy();
}

function buildCake(scene: Phaser.Scene): void {
  const g = gfx(scene);
  g.fillStyle(0xffffff, 1).fillEllipse(32, 56, 60, 14); // prato
  g.fillStyle(0xd98cb3, 1).fillRoundedRect(8, 30, 48, 24, 6); // base
  g.fillStyle(0xfff0f5, 1).fillRoundedRect(8, 22, 48, 12, 6); // cobertura
  g.fillStyle(0xd62828, 1).fillCircle(32, 18, 6); // cereja
  g.generateTexture(TEX.cake, 64, 64);
  g.destroy();
}

function humanoid(
  scene: Phaser.Scene,
  key: string,
  bodyColor: number,
  hairColor: number | null,
  curly: boolean,
  angry: boolean,
): void {
  const g = gfx(scene);
  g.fillStyle(bodyColor, 1).fillRoundedRect(12, 28, 24, 30, 6); // corpo
  g.fillStyle(0xf1c7a5, 1).fillCircle(24, 18, 12); // cabeca
  if (hairColor !== null) {
    g.fillStyle(hairColor, 1);
    if (curly) {
      g.fillCircle(14, 12, 6).fillCircle(24, 8, 7).fillCircle(34, 12, 6).fillCircle(18, 16, 5).fillCircle(30, 16, 5);
    } else {
      g.fillRoundedRect(12, 4, 24, 12, 6);
    }
  }
  g.fillStyle(0x222222, 1).fillCircle(20, 17, 2).fillCircle(28, 17, 2); // olhos
  g.lineStyle(2, 0x7a2020, 1);
  if (angry) {
    g.beginPath(); g.moveTo(19, 24); g.lineTo(29, 21); g.strokePath();
  } else {
    g.beginPath(); g.arc(24, 21, 5, 0, Math.PI, false); g.strokePath();
  }
  g.generateTexture(key, 48, 64);
  g.destroy();
}