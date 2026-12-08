import Phaser from 'phaser';
import { CHARACTERS, characterTextureKey } from '../data/characters';

// Selecao de 1 entre os 5 personagens. Grava a escolha no registry e entra na arena.
export class CharSelectScene extends Phaser.Scene {
  constructor() {
    super('CharSelect');
  }

  create(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    this.add.rectangle(0, 0, w, h, 0x1b1033).setOrigin(0, 0);
    this.add.text(w / 2, 60, 'Escolha seu defensor', {
      fontFamily: 'monospace', fontSize: '34px', color: '#ffffff',
    }).setOrigin(0.5);
    this.add.text(w / 2, 100, 'Defenda o bolo ate o cliente chegar', {
      fontFamily: 'monospace', fontSize: '16px', color: '#ffd54a',
    }).setOrigin(0.5);

    const gap = w / (CHARACTERS.length + 1);
    CHARACTERS.forEach((c, i) => {
      this.buildCard(gap * (i + 1), h / 2, c.id, c.name, c.damage, c.range);
    });
  }

  private buildCard(x: number, y: number, id: string, name: string, damage: number, range: number): void {
    const card = this.add.rectangle(x, y, 150, 220, 0x2a1b4a).setStrokeStyle(2, 0x4a3a6a);
    card.setInteractive({ useHandCursor: true });

    const sprite = this.add.image(x, y - 30, characterTextureKey(id)).setScale(1.6);
    this.add.text(x, y + 50, name, {
      fontFamily: 'monospace', fontSize: '18px', color: '#ffffff',
    }).setOrigin(0.5);
    this.add.text(x, y + 78, `dano ${damage}  alc ${range}`, {
      fontFamily: 'monospace', fontSize: '12px', color: '#99aadd',
    }).setOrigin(0.5);

    const select = (): void => {
      this.registry.set('characterId', id);
      this.scene.start('Arena');
    };
    card.on('pointerover', () => card.setStrokeStyle(3, 0xffd54a));
    card.on('pointerout', () => card.setStrokeStyle(2, 0x4a3a6a));
    card.on('pointerup', select);
    sprite.setInteractive({ useHandCursor: true }).on('pointerup', select);
  }
}