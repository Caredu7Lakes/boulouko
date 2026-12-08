import Phaser from 'phaser';
import { Invader } from './Invader';

export interface FighterConfig {
  texture: string;
  damage: number;
  range: number;
  cooldownMs: number;
}

// Defensor: o jogador (golpe manual) e os ajudantes (combate automatico).
export class Fighter extends Phaser.Physics.Arcade.Sprite {
  private readonly cfg: FighterConfig;
  private cooldown = 0;

  constructor(scene: Phaser.Scene, x: number, y: number, cfg: FighterConfig) {
    super(scene, x, y, cfg.texture);
    this.cfg = cfg;
    scene.add.existing(this);
    scene.physics.add.existing(this);
    (this.body as Phaser.Physics.Arcade.Body).setImmovable(true);
  }

  // Golpe manual (jogador): atinge o invasor mais proximo dentro do alcance.
  strike(invaders: Invader[]): Invader | null {
    const target = this.nearest(invaders);
    if (!target) return null;
    this.swing(target);
    target.takeDamage(this.cfg.damage);
    return target;
  }

  // Combate automatico (ajudante), limitado pelo cooldown.
  autoFight(invaders: Invader[], deltaMs: number): void {
    this.cooldown = Math.max(0, this.cooldown - deltaMs);
    if (this.cooldown > 0) return;
    const target = this.nearest(invaders);
    if (!target) return;
    this.cooldown = this.cfg.cooldownMs;
    this.swing(target);
    target.takeDamage(this.cfg.damage);
  }

  private nearest(invaders: Invader[]): Invader | null {
    let best: Invader | null = null;
    let bestD = this.cfg.range;
    for (const inv of invaders) {
      if (!inv.active) continue;
      const d = Phaser.Math.Distance.Between(this.x, this.y, inv.x, inv.y);
      if (d <= bestD) { bestD = d; best = inv; }
    }
    return best;
  }

  private swing(target: Invader): void {
    this.setFlipX(target.x < this.x);
    this.scene.tweens.add({ targets: this, angle: this.flipX ? -12 : 12, yoyo: true, duration: 80 });
  }
}
