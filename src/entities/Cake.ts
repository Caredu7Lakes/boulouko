import Phaser from 'phaser';
import { TEX } from '../textures';

// O bolo defendido: sprite simples que a cena reposiciona (na cozinha quando
// seguro, acompanhando o ladrao quando roubado).
export class Cake extends Phaser.GameObjects.Image {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, TEX.cake);
    scene.add.existing(this);
    this.setDepth(500);
  }
}