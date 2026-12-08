import Phaser from 'phaser';
import { Health } from '../core/Health';

export interface InvaderInit {
  texture: string;
  hp: number;
  speed: number; // px/s
  cakeDamage: number;
}

// Invasor: avanca em direcao ao bolo na propria velocidade; morre ao zerar a vida.
export class Invader extends Phaser.Physics.Arcade.Sprite {
  readonly health: Health;
  readonly cakeDamage: number;
  readonly speed: number;

  constructor(scene: Phaser.Scene, x: number, y: number, init: InvaderInit) {
    super(scene, x, y, init.texture);
    this.health = new Health(init.hp);
    this.cakeDamage = init.cakeDamage;
    this.speed = init.speed;
    scene.add.existing(this);
    scene.physics.add.existing(this);
  }

  moveToward(x: number, y: number): void {
    this.scene.physics.moveTo(this, x, y, this.speed);
  }

  // Retorna true se o invasor morreu com este golpe.
  takeDamage(amount: number): boolean {
    this.health.damage(amount);
    if (this.health.isDead) {
      this.destroy();
      return true;
    }
    this.setTint(0xffffff);
    this.scene.time.delayedCall(60, () => this.active && this.clearTint());
    return false;
  }
}