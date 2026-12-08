import Phaser from 'phaser';
import { Health } from '../core/Health';
import type { Pt } from '../core/geometry';
import { Waypath } from '../core/Waypath';

export interface InvaderInit {
  texture: string;
  hp: number;
  speed: number; // px/s
}

export type InvaderPhase = 'in' | 'out';

// Invasor: entra pela passagem/porta ate o bolo (fase 'in'); apos roubar, foge
// pela saida (fase 'out'). Morre ao zerar a vida.
export class Invader extends Phaser.Physics.Arcade.Sprite {
  readonly health: Health;
  readonly speed: number;
  phase: InvaderPhase = 'in';
  private path: Waypath;

  constructor(scene: Phaser.Scene, x: number, y: number, init: InvaderInit, waypoints: Pt[]) {
    super(scene, x, y, init.texture);
    this.health = new Health(init.hp);
    this.speed = init.speed;
    this.path = new Waypath(waypoints);
    scene.add.existing(this);
    scene.physics.add.existing(this);
  }

  setWaypoints(points: Pt[]): void {
    this.path = new Waypath(points);
  }

  get reachedEnd(): boolean {
    return this.path.finished;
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