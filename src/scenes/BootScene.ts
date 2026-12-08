import Phaser from 'phaser';
import { buildTextures } from '../textures';

// Sem assets externos: gera as texturas procedurais e vai para a selecao.
export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create(): void {
    buildTextures(this);
    this.scene.start('CharSelect');
  }
}