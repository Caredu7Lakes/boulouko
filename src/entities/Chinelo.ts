import Phaser from 'phaser';
import { TEX } from '../textures';

// Chinelo arremessado: projetil com velocidade e dano; some sozinho apos um tempo.
export class Chinelo extends Phaser.Physics.Arcade.Image {
  readonly damage: number;

  constructor(scene: Phaser.Scene, x: number, y: number, vx: number, vy: number, damage: number) {
    super(scene, x, y, TEX.chinelo);
    this.damage = damage;
    scene.add.existing(this);
    scene.physics.add.existing(this);
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setAllowGravity(false);
    body.setVelocity(vx, vy);
    this.setRotation(Math.atan2(vy, vx));
    scene.time.delayedCall(1800, () => { if (this.active) this.destroy(); });
  }
}