import Phaser from 'phaser';
import { matchConfig } from './config';
import { StubSessionGateway } from './core/session';
import { BootScene } from './scenes/BootScene';
import { CharSelectScene } from './scenes/CharSelectScene';
import { ArenaScene } from './scenes/ArenaScene';
import { EndScene } from './scenes/EndScene';

async function start(): Promise<void> {
  const params = new URLSearchParams(location.search);
  const dev = params.get('dev') === '1';
  const code = params.get('code') ?? 'DEMO-CODE';
  const characterId = params.get('char') ?? '';

  const cfg = matchConfig(dev);

  // Vertical slice: sessao em stub. Troca por HttpSessionGateway (POST /sessions/redeem).
  const gateway = new StubSessionGateway(cfg.durationS * 1000);
  const session = await gateway.redeem(code, characterId);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game',
    backgroundColor: '#1b1033',
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: 960,
      height: 540,
    },
    physics: { default: 'arcade', arcade: { debug: false } },
    scene: [BootScene, CharSelectScene, ArenaScene, EndScene],
  });

  game.registry.set('matchConfig', cfg);
  game.registry.set('session', session);
}

void start();