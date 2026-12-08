import Phaser from 'phaser';

interface EndData {
  victory: boolean;
}

export class EndScene extends Phaser.Scene {
  constructor() {
    super('End');
  }

  create(data: EndData): void {
    const w = this.scale.width;
    const h = this.scale.height;

    this.add.rectangle(0, 0, w, h, data.victory ? 0x14532d : 0x4a1016).setOrigin(0, 0);
    this.add
      .text(w / 2, h / 2 - 40, data.victory ? 'BOLO SALVO!' : 'ROUBARAM O BOLO!', {
        fontFamily: 'monospace',
        fontSize: '42px',
        color: '#ffffff',
      })
      .setOrigin(0.5);

    const btn = this.add
      .text(w / 2, h / 2 + 40, 'Jogar de novo', {
        fontFamily: 'monospace',
        fontSize: '22px',
        color: '#1b1033',
        backgroundColor: '#ffd54a',
        padding: { x: 16, y: 10 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    btn.on('pointerup', () => this.scene.start('CharSelect'));
  }
}