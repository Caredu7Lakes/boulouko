import Phaser from 'phaser';
import type { MatchConfig } from '../config';
import type { Pt } from '../core/geometry';
import { MatchClock } from '../core/MatchClock';
import { SpawnAccumulator, spawnIntervalMs } from '../core/WavePlan';
import { EventTimeline } from '../core/EventTimeline';
import type { GameSession } from '../core/session';
import { getCharacter, characterTextureKey } from '../data/characters';
import { pickInvaderType, invaderTextureKey } from '../data/invaders';
import { TEX } from '../textures';
import { Cake } from '../entities/Cake';
import { Invader } from '../entities/Invader';
import { Defender } from '../entities/Defender';

// Layout da confeitaria (espaco de jogo 960x540).
const W = 960;
const H = 540;
const WALL_H = 180;
const WINDOW = { x: 290, y: 20, w: 380, h: 150 };
const CAKE: Pt = { x: 480, y: 150 };
const COUNTER = { left: 170, y: 330, h: 45 };
const PASSAGE: Pt = { x: 85, y: COUNTER.y + COUNTER.h / 2 };
const CAKE_TARGET: Pt = { x: CAKE.x, y: WALL_H + 12 };
const PLAYER: Pt = { x: 480, y: 285 };

export class ArenaScene extends Phaser.Scene {
  private cfg!: MatchConfig;
  private clock!: MatchClock;
  private readonly spawner = new SpawnAccumulator();
  private timeline!: EventTimeline;
  private cake!: Cake;
  private player!: Defender;
  private invaders!: Phaser.Physics.Arcade.Group;
  private chinelos!: Phaser.Physics.Arcade.Group;
  private readonly allies: Defender[] = [];
  private hudText!: Phaser.GameObjects.Text;
  private ended = false;

  constructor() {
    super('Arena');
  }

  create(): void {
    this.ended = false;
    this.allies.length = 0;
    this.cfg = this.registry.get('matchConfig') as MatchConfig;
    const session = this.registry.get('session') as GameSession | undefined;
    const characterId = (this.registry.get('characterId') as string | undefined) ?? session?.characterId;
    const character = getCharacter(characterId);

    const durationMs = session
      ? Math.min(this.cfg.durationS * 1000, Math.max(1000, session.expiresAt - Date.now()))
      : this.cfg.durationS * 1000;
    this.clock = new MatchClock(durationMs);
    this.timeline = new EventTimeline(this.cfg.helperMarksS.map((s) => s * 1000));

    this.drawScene();

    this.cake = new Cake(this, CAKE.x, CAKE.y, this.cfg.cakeMaxHp);

    this.player = new Defender(this, PLAYER.x, PLAYER.y, {
      texture: characterTextureKey(character.id),
      damage: character.damage,
      projectileSpeed: this.cfg.projectileSpeed,
      cooldownMs: this.cfg.playerCooldownMs,
      detectRange: 0,
    });

    this.invaders = this.physics.add.group();
    this.chinelos = this.physics.add.group();

    // zona-alvo do bolo (colisao invisivel na frente da janela)
    const target = this.add.zone(CAKE_TARGET.x, CAKE_TARGET.y, 150, 90);
    this.physics.add.existing(target, true);

    this.physics.add.overlap(this.invaders, target, (obj1) => {
      const inv = obj1 as unknown as Invader;
      if (!inv.active) return;
      this.cake.takeDamage(inv.cakeDamage);
      inv.destroy();
    });

    this.physics.add.overlap(this.chinelos, this.invaders, (obj1, obj2) => {
      const ch = obj1 as unknown as Phaser.Physics.Arcade.Image & { damage: number };
      const inv = obj2 as unknown as Invader;
      if (!ch.active || !inv.active) return;
      inv.takeDamage(ch.damage);
      ch.destroy();
    });

    this.input.on('pointerdown', (p: Phaser.Input.Pointer) => {
      this.player.throwAt(this.chinelos, { x: p.worldX, y: p.worldY });
    });

    this.hudText = this.add
      .text(12, 12, '', { fontFamily: 'monospace', fontSize: '18px', color: '#4a2a33' })
      .setDepth(1000);

    this.updateHud();
  }

  override update(_time: number, delta: number): void {
    if (this.ended) return;

    this.clock.advance(delta);
    this.player.tick(delta);

    const interval = spawnIntervalMs(this.clock.elapsedS, this.cfg.spawn);
    const toSpawn = this.spawner.update(delta, interval);
    for (let i = 0; i < toSpawn; i++) this.spawnInvader();

    const dueCount = this.timeline.due(this.clock.elapsedMs).length;
    for (let i = 0; i < dueCount; i++) this.spawnAlly();

    const alive = this.activeInvaders();
    for (const inv of alive) inv.steer();
    for (const ally of this.allies) ally.autoThrow(this.chinelos, alive, delta);

    this.updateHud();

    if (this.cake.health.isDead) { this.finish(false); return; }
    if (this.clock.isComplete) this.finish(true);
  }

  private activeInvaders(): Invader[] {
    return (this.invaders.getChildren() as Invader[]).filter((inv) => inv.active);
  }

  private spawnInvader(): void {
    const def = pickInvaderType(this.clock.progress, Math.random);
    const y = Phaser.Math.Between(COUNTER.y + COUNTER.h + 25, H - 30);
    const inv = new Invader(
      this,
      W + 20,
      y,
      { texture: invaderTextureKey(def.id), hp: def.hp, speed: def.speed, cakeDamage: def.cakeDamage },
      [PASSAGE, CAKE_TARGET],
    );
    inv.setScale(def.scale);
    this.invaders.add(inv);
  }

  private spawnAlly(): void {
    const isFirst = this.allies.length === 0;
    const tex = isFirst ? TEX.allyBoy : TEX.allyGirl;
    const x = isFirst ? 320 : 640;
    const ally = new Defender(this, x, 250, {
      texture: tex,
      damage: this.cfg.allyDamage,
      projectileSpeed: this.cfg.projectileSpeed,
      cooldownMs: this.cfg.allyAttackCooldownMs,
      detectRange: this.cfg.allyAttackRange,
    });
    ally.setScale(0.85);
    this.allies.push(ally);
    this.cameras.main.flash(250, 120, 220, 160);
  }

  private drawScene(): void {
    this.add.rectangle(0, 0, W, WALL_H, 0xf5d5dc).setOrigin(0, 0).setDepth(-20);
    this.add.tileSprite(0, WALL_H, W, H - WALL_H, TEX.floor).setOrigin(0, 0).setDepth(-20);
    this.add.rectangle(0, WALL_H - 2, W, 4, 0xd9a7b3).setOrigin(0, 0).setDepth(-19);

    // janela com o bolo visivel
    this.add.rectangle(WINDOW.x, WINDOW.y, WINDOW.w, WINDOW.h, 0xffffff).setOrigin(0, 0).setDepth(-18);
    this.add.rectangle(WINDOW.x + 10, WINDOW.y + 10, WINDOW.w - 20, WINDOW.h - 20, 0xdfeae2).setOrigin(0, 0).setDepth(-18);
    this.add.rectangle(WINDOW.x + WINDOW.w / 2 - 3, WINDOW.y + 10, 6, WINDOW.h - 20, 0xffffff).setOrigin(0, 0).setDepth(-17);

    // vao de entrada a esquerda (so batentes, sem porta/macaneta)
    this.add.rectangle(30, 60, 120, 120, 0x5b4a44).setOrigin(0, 0).setDepth(-19);
    this.add.rectangle(24, 54, 132, 10, 0xffffff).setOrigin(0, 0).setDepth(-18);
    this.add.rectangle(24, 54, 10, 126, 0xffffff).setOrigin(0, 0).setDepth(-18);
    this.add.rectangle(146, 54, 10, 126, 0xffffff).setOrigin(0, 0).setDepth(-18);

    // balcao amarelo com passagem lateral (gap a esquerda)
    this.add.rectangle(COUNTER.left, COUNTER.y, W - COUNTER.left, COUNTER.h, 0xf4c430).setOrigin(0, 0).setDepth(-5);
    this.add.rectangle(COUNTER.left, COUNTER.y, W - COUNTER.left, 9, 0xe0ad1f).setOrigin(0, 0).setDepth(-5);
  }

  private updateHud(): void {
    const r = Math.ceil(this.clock.remainingS);
    const mm = String(Math.floor(r / 60)).padStart(2, '0');
    const ss = String(r % 60).padStart(2, '0');
    const hp = Math.ceil(this.cake.health.current);
    this.hudText.setText(
      `Bolo: ${hp}/${this.cfg.cakeMaxHp}   Chega em: ${mm}:${ss}   Invasores: ${this.activeInvaders().length}`,
    );
  }

  private finish(victory: boolean): void {
    this.ended = true;
    this.physics.pause();
    this.input.removeAllListeners();
    this.scene.start('End', { victory });
  }
}