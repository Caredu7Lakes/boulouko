import Phaser from 'phaser';
import { Health } from '../core/Health';
import { TEX } from '../textures';

// O bolo defendido: imagem com corpo estatico e barra de vida propria.
export class Cake extends Phaser.Physics.Arcade.Image {
  readonly health: Health;

  constructor(scene: Phaser.Scene, x: number, y: number, maxHp: number) {
    super(scene, x, y, TEX.cake);
    this.health = new Health(maxHp);
    scene.add.existing(this);
    scene.physics.add.existing(this, true);
  }

  takeDamage(amount: number): void {
    this.health.damage(amount);
    this.scene.tweens.add({ targets: this, alpha: 0.4, yoyo: true, duration: 90 });
  }
}
