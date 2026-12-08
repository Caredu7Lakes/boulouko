import Phaser from 'phaser';
import type { Pt } from '../core/geometry';
import { aim, dist } from '../core/geometry';
import { Chinelo } from './Chinelo';
import { Invader } from './Invader';

export interface DefenderConfig {
  texture: string;
  damage: number;
  projectileSpeed: number;
  cooldownMs: number;
  detectRange: number; // usado pelos ajudantes (auto-mira)
}

// Defensor: o jogador (arremesso mirado pelo toque) e os ajudantes (auto).
export class Defender extends Phaser.Physics.Arcade.Sprite {
  private readonly cfg: DefenderConfig;
  private cooldown = 0;

  constructor(scene: Phaser.Scene, x: number, y: number, cfg: DefenderConfig) {
    super(scene, x, y, cfg.texture);
    this.cfg = cfg;
    scene.add.existing(this);
    scene.physics.add.existing(this);
    (this.body as Phaser.Physics.Arcade.Body).setImmovable(true);
  }

  tick(deltaMs: number): void {
    this.cooldown = Math.max(0, this.cooldown - deltaMs);
  }

  // Jogador: arremessa em direcao a um ponto (toque/clique). Respeita o cooldown.
  throwAt(group: Phaser.Physics.Arcade.Group, to: Pt): boolean {
    if (this.cooldown > 0) return false;
    this.cooldown = this.cfg.cooldownMs;
    this.launch(group, to);
    return true;
  }

  // Ajudante: a cada frame tenta mirar no invasor mais proximo no alcance.
  autoThrow(group: Phaser.Physics.Arcade.Group, invaders: Invader[], deltaMs: number): void {
    this.cooldown = Math.max(0, this.cooldown - deltaMs);
    if (this.cooldown > 0) return;
    const target = this.nearest(invaders);
    if (!target) return;
    this.cooldown = this.cfg.cooldownMs;
    this.launch(group, { x: target.x, y: target.y });
  }

  private launch(group: Phaser.Physics.Arcade.Group, to: Pt): void {
    const v = aim({ x: this.x, y: this.y }, to, this.cfg.projectileSpeed);
    this.setFlipX(to.x < this.x);
    this.scene.tweens.add({ targets: this, angle: this.flipX ? -14 : 14, yoyo: true, duration: 90 });
    const ch = new Chinelo(this.scene, this.x, this.y - 6, this.cfg.damage);
    group.add(ch);
    ch.fire(v.x, v.y);
  }

  private nearest(invaders: Invader[]): Invader | null {
    let best: Invader | null = null;
    let bestD = this.cfg.detectRange;
    for (const inv of invaders) {
      if (!inv.active) continue;
      const d = dist({ x: this.x, y: this.y }, { x: inv.x, y: inv.y });
      if (d <= bestD) { bestD = d; best = inv; }
    }
    return best;
  }
}