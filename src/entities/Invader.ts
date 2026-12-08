import Phaser from 'phaser';
import { Health } from '../core/Health';
import { TEX } from '../textures';

// Invasor faminto: avanca em direcao ao bolo; morre ao zerar a vida.
export class Invader extends Phaser.Physics.Arcade.Sprite {
  readonly health: Health;
  readonly cakeDamage: number;

  constructor(scene: Phaser.Scene, x: number, y: number, hp: number, cakeDamage: number) {
    super(scene, x, y, TEX.invader);
    this.health = new Health(hp);
    this.cakeDamage = cakeDamage;
    scene.add.existing(this);
    scene.physics.add.existing(this);
  }

  moveToward(x: number, y: number, speed: number): void {
    this.scene.physics.moveTo(this, x, y, speed);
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
