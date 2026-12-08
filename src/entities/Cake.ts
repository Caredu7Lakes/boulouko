import Phaser from 'phaser';
import { Health } from '../core/Health';
import { TEX } from '../textures';

// O bolo defendido: visual dentro da janela. A colisao usa uma zona separada na cena.
export class Cake extends Phaser.GameObjects.Image {
  readonly health: Health;

  constructor(scene: Phaser.Scene, x: number, y: number, maxHp: number) {
    super(scene, x, y, TEX.cake);
    this.health = new Health(maxHp);
    scene.add.existing(this);
  }

  takeDamage(amount: number): void {
    this.health.damage(amount);
    this.scene.tweens.add({ targets: this, alpha: 0.4, yoyo: true, duration: 90 });
    this.setScale(0.7 + 0.3 * this.health.ratio);
  }
}