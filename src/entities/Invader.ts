import Phaser from 'phaser';
import { Health } from '../core/Health';
import type { Pt } from '../core/geometry';
import { Waypath } from '../core/Waypath';

export interface InvaderInit {
  texture: string;
  hp: number;
  speed: number; // px/s
  cakeDamage: number;
}

// Invasor: segue waypoints (passagem -> bolo) na propria velocidade; morre ao zerar a vida.
export class Invader extends Phaser.Physics.Arcade.Sprite {
  readonly health: Health;
  readonly cakeDamage: number;
  readonly speed: number;
  private readonly path: Waypath;

  constructor(scene: Phaser.Scene, x: number, y: number, init: InvaderInit, waypoints: Pt[]) {
    super(scene, x, y, init.texture);
    this.health = new Health(init.hp);
    this.cakeDamage = init.cakeDamage;
    this.speed = init.speed;
    this.path = new Waypath(waypoints);
    scene.add.existing(this);
    scene.physics.add.existing(this);
  }

  steer(): void {
    const t = this.path.target({ x: this.x, y: this.y });
    this.setFlipX(t.x < this.x);
    this.scene.physics.moveTo(this, t.x, t.y, this.speed);
  }

  takeDamage(amount: number): boolean {
    this.health.damage(amount);
    if (this.health.isDead) {
      this.destroy();
      return true;
    }
    this.setTint(0xffffff);
    this.scene.time.delayedCall(60, () => { if (this.active) this.clearTint(); });
    return false;
  }
}