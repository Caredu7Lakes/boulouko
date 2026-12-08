import Phaser from 'phaser';
import { TEX } from '../textures';

// Chinelo arremessado: projetil com dano. A velocidade e aplicada em fire(),
// DEPOIS de entrar no grupo de fisica (evita o grupo zerar a velocidade).
export class Chinelo extends Phaser.Physics.Arcade.Image {
  readonly damage: number;

  constructor(scene: Phaser.Scene, x: number, y: number, damage: number) {
    super(scene, x, y, TEX.chinelo);
    this.damage = damage;
    scene.add.existing(this);
    scene.physics.add.existing(this);
    (this.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);
    scene.time.delayedCall(1800, () => { if (this.active) this.destroy(); });
  }

  fire(vx: number, vy: number): void {
    (this.body as Phaser.Physics.Arcade.Body).setVelocity(vx, vy);
    this.setRotation(Math.atan2(vy, vx));
  }
}