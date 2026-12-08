import Phaser from 'phaser';
import type { MatchConfig } from '../config';
import { MatchClock } from '../core/MatchClock';
import { SpawnAccumulator, spawnIntervalMs } from '../core/WavePlan';
import { EventTimeline } from '../core/EventTimeline';
import type { GameSession } from '../core/session';
import { getCharacter, characterTextureKey } from '../data/characters';
import { pickInvaderType, invaderTextureKey } from '../data/invaders';
import { TEX } from '../textures';
import { Cake } from '../entities/Cake';
import { Invader } from '../entities/Invader';
import { Fighter } from '../entities/Fighter';

// Loop nuclear: defender o bolo ate o tempo zerar, com o personagem escolhido
// e ondas de invasores de tipos liberados conforme o progresso da partida.
export class ArenaScene extends Phaser.Scene {
  private cfg!: MatchConfig;
  private clock!: MatchClock;
  private readonly spawner = new SpawnAccumulator();
  private timeline!: EventTimeline;
  private cake!: Cake;
  private player!: Fighter;
  private invaders!: Phaser.Physics.Arcade.Group;
  private readonly allies: Fighter[] = [];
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

    const w = this.scale.width;
    const h = this.scale.height;

    const sessionMs = session ? Math.max(1000, session.expiresAt - Date.now()) : this.cfg.durationS * 1000;
    this.clock = new MatchClock(Math.min(this.cfg.durationS * 1000, sessionMs));
    this.timeline = new EventTimeline(this.cfg.helperMarksS.map((s) => s * 1000));

    this.add.tileSprite(0, 0, w, h, TEX.floor).setOrigin(0, 0).setDepth(-10);

    this.cake = new Cake(this, w - 70, h / 2, this.cfg.cakeMaxHp);
    this.player = new Fighter(this, w - 150, h / 2, {
      texture: characterTextureKey(character.id),
      damage: character.damage,
      range: character.range,
      cooldownMs: 0,
    });

    this.invaders = this.physics.add.group();

    this.physics.add.overlap(this.invaders, this.cake, (obj1) => {
      const invader = obj1 as unknown as Invader;
      if (!invader.active) return;
      this.cake.takeDamage(invader.cakeDamage);
      invader.destroy();
    });

    this.input.on('pointerdown', () => {
      this.player.strike(this.activeInvaders());
    });

    this.hudText = this.add
      .text(12, 12, '', { fontFamily: 'monospace', fontSize: '18px', color: '#ffffff' })
      .setScrollFactor(0)
      .setDepth(1000);

    this.updateHud();
  }

  override update(_time: number, delta: number): void {
    if (this.ended) return;

    this.clock.advance(delta);

    const interval = spawnIntervalMs(this.clock.elapsedS, this.cfg.spawn);
    const toSpawn = this.spawner.update(delta, interval);
    for (let i = 0; i < toSpawn; i++) this.spawnInvader();

    const dueCount = this.timeline.due(this.clock.elapsedMs).length;
    for (let i = 0; i < dueCount; i++) this.spawnAlly();

    const alive = this.activeInvaders();
    for (const ally of this.allies) ally.autoFight(alive, delta);
    for (const inv of alive) inv.moveToward(this.cake.x, this.cake.y);

    this.updateHud();

    if (this.cake.health.isDead) { this.finish(false); return; }
    if (this.clock.isComplete) this.finish(true);
  }

  private activeInvaders(): Invader[] {
    return (this.invaders.getChildren() as Invader[]).filter((inv) => inv.active);
  }

  private spawnInvader(): void {
    const def = pickInvaderType(this.clock.progress, Math.random);
    const y = Phaser.Math.Between(60, this.scale.height - 40);
    const inv = new Invader(this, -30, y, {
      texture: invaderTextureKey(def.id),
      hp: def.hp,
      speed: def.speed,
      cakeDamage: def.cakeDamage,
    });
    inv.setScale(def.scale);
    this.invaders.add(inv);
  }

  private spawnAlly(): void {
    const isFirst = this.allies.length === 0;
    const tex = isFirst ? TEX.allyBoy : TEX.allyGirl;
    const y = this.scale.height / 2 + (isFirst ? -60 : 60);
    const ally = new Fighter(this, this.scale.width - 220, y, {
      texture: tex,
      damage: this.cfg.allyDamage,
      range: this.cfg.allyAttackRange,
      cooldownMs: this.cfg.allyAttackCooldownMs,
    });
    ally.setScale(0.85);
    this.allies.push(ally);
    this.cameras.main.flash(250, 120, 220, 160);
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