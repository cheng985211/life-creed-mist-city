import Phaser from "phaser";
import { applyEventChoice, applyKillReward, applyNodeChoice, applySafehouseChoice, applyShotCost, clamp, getWeapon, updateState } from "./sim";
import type { GameState } from "./state";

interface Enemy {
  body: Phaser.GameObjects.Arc;
  hp: number;
  maxHp: number;
  speed: number;
  radius: number;
  boss: boolean;
  kind: "crawler" | "brute" | "wisp" | "boss";
  touchDamage: number;
  flash: number;
  phase: number;
}

interface Projectile {
  body: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  damage: number;
  life: number;
}

export class PlayScene extends Phaser.Scene {
  private gameState: GameState;
  private stateListener: ((state: GameState) => void) | null = null;
  private player!: Phaser.GameObjects.Arc;
  private enemies: Enemy[] = [];
  private projectiles: Projectile[] = [];
  private keys!: { w: Phaser.Input.Keyboard.Key; a: Phaser.Input.Keyboard.Key; s: Phaser.Input.Keyboard.Key; d: Phaser.Input.Keyboard.Key; space: Phaser.Input.Keyboard.Key };
  private lastShot = 0;
  private lastSpawn = 0;
  private dashCooldown = 0;
  private spawnTimer = 0;
  private fog!: Phaser.GameObjects.Graphics;
  private bossRing!: Phaser.GameObjects.Graphics;
  private halo!: Phaser.GameObjects.Graphics;
  private sceneStartedAt = 0;
  private mobileMoveX = 0;
  private mobileMoveY = 0;
  private mobileAimX = 1;
  private mobileAimY = 0;
  private mobileFiring = false;
  private mobileDashRequested = false;

  constructor(state: GameState) {
    super({ key: "PlayScene" });
    this.gameState = state;
  }

  create(): void {
    this.enemies = [];
    this.projectiles = [];
    this.spawnTimer = 0;
    this.lastShot = 0;
    this.dashCooldown = 0;
    this.mobileMoveX = 0;
    this.mobileMoveY = 0;
    this.mobileAimX = 1;
    this.mobileAimY = 0;
    this.mobileFiring = false;
    this.mobileDashRequested = false;
    this.sceneStartedAt = this.time.now;
    this.cameras.main.setBackgroundColor("#080b10");
    this.drawWorld();
    this.player = this.add.circle(480, 300, 13, 0xd8b06a).setDepth(2);
    this.add.circle(480, 300, 22, 0x6fc8c1, 0.08).setDepth(1);
    this.keys = this.input.keyboard!.addKeys({
      w: Phaser.Input.Keyboard.KeyCodes.W,
      a: Phaser.Input.Keyboard.KeyCodes.A,
      s: Phaser.Input.Keyboard.KeyCodes.S,
      d: Phaser.Input.Keyboard.KeyCodes.D,
      space: Phaser.Input.Keyboard.KeyCodes.SPACE,
    }) as typeof this.keys;
    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      if (pointer.leftButtonDown()) this.shoot(pointer.worldX, pointer.worldY);
    });
    this.fog = this.add.graphics().setDepth(3);
    this.bossRing = this.add.graphics().setDepth(1);
    this.halo = this.add.graphics().setDepth(1);
    this.gameState.mode = this.gameState.creed ? "playing" : "menu";
  }

  update(_: number, delta: number): void {
    const dt = delta / 1000;
    updateState(this.gameState, dt);
    if (this.gameState.mode !== "playing") {
      this.emitState();
      return;
    }
    this.spawnTimer += dt;
    this.dashCooldown = Math.max(0, this.dashCooldown - dt);

    this.movePlayer(dt);
    this.handleAutoEvents();
    if (this.mobileFiring) {
      this.shoot(this.player.x + this.mobileAimX * 100, this.player.y + this.mobileAimY * 100);
    }
    this.updateProjectiles(dt);
    this.updateEnemies(dt);
    this.drawFog();

    if (this.gameState.life <= 0) {
      this.gameState.mode = "defeat";
      this.gameState.status = "你的名字从城市里脱落了";
    }
    this.emitState();
  }

  private drawWorld(): void {
    const bg = this.add.graphics();
    bg.fillStyle(0x0d1218, 1);
    bg.fillRect(0, 0, 960, 540);
    bg.lineStyle(1, 0x3a3e44, 0.8);
    for (let x = 0; x <= 960; x += 48) bg.lineBetween(x, 0, x, 540);
    for (let y = 0; y <= 540; y += 48) bg.lineBetween(0, y, 960, y);

    const structures = this.add.graphics();
    structures.fillStyle(0x1c242a, 1);
    structures.fillRect(40, 60, 210, 125);
    structures.fillRect(710, 58, 190, 150);
    structures.fillRect(50, 380, 260, 115);
    structures.fillStyle(0x30353a, 1);
    structures.fillRect(86, 92, 118, 10);
    structures.fillRect(730, 98, 112, 12);
    structures.fillStyle(0x6c4a2b, 0.9);
    structures.fillRect(347, 70, 54, 120);
    structures.fillRect(416, 70, 54, 120);
    structures.fillRect(486, 70, 54, 120);
    structures.fillRect(556, 70, 54, 120);

    const lamps = this.add.graphics();
    [72, 278, 674, 892].forEach((x) => {
      lamps.fillStyle(0xb77d3d, 0.95);
      lamps.fillCircle(x, 270, 5);
      lamps.fillStyle(0xb77d3d, 0.08);
      lamps.fillCircle(x, 270, 54);
    });

    const water = this.add.graphics();
    water.fillStyle(0x0a1d26, 0.85);
    water.fillRect(0, 0, 960, 30);
    water.lineStyle(1, 0x31515a, 0.65);
    for (let y = 8; y < 28; y += 8) water.lineBetween(0, y, 960, y);
    this.add.text(24, 33, "烟潮码头 / 旧吊机区", { fontFamily: "Georgia", fontSize: "13px", color: "#d7b27a" }).setAlpha(0.75);
  }

  private movePlayer(dt: number): void {
    const speed = 185;
    let dx = 0;
    let dy = 0;
    if (this.keys.w.isDown) dy -= 1;
    if (this.keys.s.isDown) dy += 1;
    if (this.keys.a.isDown) dx -= 1;
    if (this.keys.d.isDown) dx += 1;
    dx += this.mobileMoveX;
    dy += this.mobileMoveY;
    const len = Math.hypot(dx, dy) || 1;
    const isDashing = (this.keys.space.isDown || this.mobileDashRequested) && this.dashCooldown <= 0 && (dx !== 0 || dy !== 0);
    this.mobileDashRequested = false;
    const multiplier = isDashing ? 3.2 : 1;
    if (isDashing) {
      this.dashCooldown = 1.2;
      this.gameState.steam = clamp(this.gameState.steam + 14, 0, 100);
      this.gameState.clarity = clamp(this.gameState.clarity - 2, 0, 100);
    }
    this.player.x = clamp(this.player.x + (dx / len) * speed * multiplier * dt, 18, 942);
    this.player.y = clamp(this.player.y + (dy / len) * speed * multiplier * dt, 48, 522);
    this.player.setScale(isDashing ? 1.25 : 1);
  }

  private shoot(targetX: number, targetY: number): void {
    if (this.gameState.mode !== "playing" || this.time.now - this.lastShot < 180) return;
    this.lastShot = this.time.now;
    applyShotCost(this.gameState);
    const weapon = getWeapon(this.gameState.weaponId);
    const angle = Phaser.Math.Angle.Between(this.player.x, this.player.y, targetX, targetY);
    const speed = this.gameState.weaponId === "echo_carbine" ? 500 : 430;
    const body = this.add.circle(this.player.x, this.player.y, this.gameState.weaponId === "pressure_pistol" ? 5 : 3, this.gameState.weaponId === "pressure_pistol" ? 0xe2c281 : 0x6fc8c1).setDepth(2);
    this.projectiles.push({ body, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, damage: 20 * (this.gameState.creed?.damageMultiplier ?? 1) * weapon.damageMultiplier, life: this.gameState.weaponId === "echo_carbine" ? 1.65 : 1.4 });
  }

  private updateProjectiles(dt: number): void {
    for (const projectile of this.projectiles) {
      projectile.body.x += projectile.vx * dt;
      projectile.body.y += projectile.vy * dt;
      projectile.life -= dt;
      for (const enemy of this.enemies) {
        if (!enemy.body.active) continue;
        if (Phaser.Math.Distance.Between(projectile.body.x, projectile.body.y, enemy.body.x, enemy.body.y) < enemy.radius + 6) {
          enemy.hp -= projectile.damage;
          enemy.flash = 0.12;
          projectile.life = 0;
          if (enemy.hp <= 0) {
            enemy.body.destroy();
            applyKillReward(this.gameState);
            this.spawnImpact(enemy.body.x, enemy.body.y, enemy.boss ? 0xd36b62 : 0xdca85c, enemy.boss ? 36 : 18);
            if (enemy.boss) {
              this.gameState.bossDefeated = true;
              this.gameState.mode = "victory";
              this.gameState.cityMemory = "雾潮看守倒下了。它的影子仍然站在第十三声钟声里。";
            }
          }
          break;
        }
      }
    }
    this.projectiles = this.projectiles.filter((projectile) => {
      const keep = projectile.life > 0 && projectile.body.active;
      if (!keep) projectile.body.destroy();
      return keep;
    });
  }

  private updateEnemies(dt: number): void {
    for (const enemy of this.enemies) {
      if (!enemy.body.active) continue;
      enemy.flash = Math.max(0, enemy.flash - dt);
      enemy.body.setFillStyle(enemy.flash > 0 ? 0xf4d296 : enemy.boss ? 0x9f4a67 : this.enemyColor(enemy.kind));
      enemy.body.setStrokeStyle(enemy.boss ? 2 : 1, enemy.boss ? 0xf2c071 : 0x2a171b, enemy.boss ? 0.9 : 0.7);
      const angle = Phaser.Math.Angle.Between(enemy.body.x, enemy.body.y, this.player.x, this.player.y);
      const speed = enemy.speed * (enemy.boss ? (enemy.phase >= 3 ? 1.22 : enemy.phase >= 2 ? 0.95 : 0.72) : 1);
      enemy.body.x += Math.cos(angle) * speed * dt;
      enemy.body.y += Math.sin(angle) * speed * dt;
      if (Phaser.Math.Distance.Between(enemy.body.x, enemy.body.y, this.player.x, this.player.y) < enemy.radius + 14) {
        this.gameState.life = clamp(this.gameState.life - enemy.touchDamage * dt, 0, 100);
        this.gameState.clarity = clamp(this.gameState.clarity - (enemy.boss ? 1.2 : 0.4) * dt, 0, 100);
      }
      if (enemy.boss) {
        const ratio = enemy.hp / enemy.maxHp;
        if (ratio <= 0.66 && enemy.phase < 2) {
          enemy.phase = 2;
          this.gameState.status = "雾潮看守裂开了第二张脸";
          for (let i = 0; i < 3; i += 1) this.spawnEnemy("wisp");
          this.spawnImpact(enemy.body.x, enemy.body.y, 0x9f4a67, 54);
        } else if (ratio <= 0.34 && enemy.phase < 3) {
          enemy.phase = 3;
          this.gameState.status = "海面下的巨物开始上浮";
          for (let i = 0; i < 2; i += 1) this.spawnEnemy("brute");
          this.spawnImpact(enemy.body.x, enemy.body.y, 0xd36b62, 68);
        }
      }
    }
    if (this.spawnTimer > Math.max(0.95, 2.8 - this.gameState.elapsed * 0.045) && !this.gameState.bossSpawned && this.enemies.filter((enemy) => enemy.body.active).length < 8) {
      this.spawnTimer = 0;
      this.spawnEnemy();
    }
    const boss = this.enemies.find((enemy) => enemy.boss && enemy.body.active);
    this.bossRing.clear();
    if (boss) {
      const pulse = 0.72 + Math.sin(this.time.now / 180) * 0.12;
      this.bossRing.lineStyle(2, 0xc25d6b, pulse);
      this.bossRing.strokeCircle(boss.body.x, boss.body.y, boss.radius + 12 + Math.sin(this.time.now / 220) * 3);
      this.bossRing.lineStyle(1, 0xf0bd72, 0.38);
      this.bossRing.strokeCircle(boss.body.x, boss.body.y, boss.radius + 22 + Math.sin(this.time.now / 260) * 4);
    }
  }

  private spawnEnemy(preferredKind?: "crawler" | "brute" | "wisp"): void {
    const side = Phaser.Math.Between(0, 3);
    const position = [
      { x: Phaser.Math.Between(30, 930), y: 55 },
      { x: Phaser.Math.Between(30, 930), y: 510 },
      { x: 25, y: Phaser.Math.Between(55, 510) },
      { x: 935, y: Phaser.Math.Between(55, 510) },
    ][side];
    const roll = Math.random();
    const kind = preferredKind ?? (this.gameState.elapsed > 18 && roll > 0.78 ? "brute" : this.gameState.elapsed > 8 && roll > 0.58 ? "wisp" : "crawler");
    const profile = {
      crawler: { hp: 45, speed: 34 + Math.random() * 15, radius: 11, touchDamage: 2.2 },
      brute: { hp: 115, speed: 20 + Math.random() * 8, radius: 17, touchDamage: 3.8 },
      wisp: { hp: 30, speed: 60 + Math.random() * 18, radius: 8, touchDamage: 1.8 },
    }[kind];
    const body = this.add.circle(position.x, position.y, profile.radius, this.enemyColor(kind)).setDepth(2);
    this.enemies.push({ body, hp: profile.hp, maxHp: profile.hp, speed: profile.speed, radius: profile.radius, boss: false, kind, touchDamage: profile.touchDamage, flash: 0, phase: 1 });
    this.spawnImpact(position.x, position.y, this.enemyColor(kind), profile.radius + 8);
  }

  private spawnBoss(): void {
    this.gameState.bossSpawned = true;
    const baseHp = this.gameState.eventChoice === "open" ? 930 : this.gameState.eventChoice === "seal" ? 660 : 780;
    const hp = Math.round(baseHp * (this.gameState.bossTrueNameKnown ? 0.72 : 1));
    const body = this.add.circle(480, 120, 31, 0x9f4a67).setDepth(2);
    body.setStrokeStyle(2, 0xf2c071, 0.9);
    this.enemies.push({ body, hp, maxHp: hp, speed: 35, radius: 31, boss: true, kind: "boss", touchDamage: 6, flash: 0, phase: 1 });
    this.spawnImpact(480, 120, 0x9f4a67, 76);
    this.gameState.status = this.gameState.bossTrueNameKnown ? "真名已揭示：雾潮看守的概念阶段出现裂缝" : "雾潮看守已经醒来：先活过它的第一口气";
  }

  private handleAutoEvents(): void {
    if (this.gameState.elapsed > 10 && !this.gameState.eventSeen && this.gameState.mode === "playing") {
      this.gameState.mode = "event";
      this.gameState.status = "异常事件：铁门后的第二个钟声";
      this.emitState();
    }
    if (this.gameState.elapsed > 22 && !this.gameState.bossSpawned && this.gameState.eventSeen) this.spawnBoss();
  }

  private drawFog(): void {
    this.fog.clear();
    const pulse = 0.06 + Math.sin(this.time.now / 850) * 0.02 + (100 - this.gameState.clarity) / 1200;
    this.fog.fillStyle(0x7e9da3, pulse);
    this.fog.fillRect(0, 0, 960, 540);
    this.halo.clear();
    this.halo.fillStyle(0xb9844a, 0.045);
    this.halo.fillCircle(this.player.x, this.player.y, 100);
  }

  private enemyColor(kind: Enemy["kind"]): number {
    if (kind === "brute") return 0x994d4d;
    if (kind === "wisp") return 0x6c718d;
    if (kind === "boss") return 0x9f4a67;
    return 0x7d464d;
  }

  private spawnImpact(x: number, y: number, color: number, radius: number): void {
    const ring = this.add.graphics().setDepth(3);
    ring.lineStyle(2, color, 0.9);
    ring.strokeCircle(x, y, Math.max(6, radius * 0.42));
    this.tweens.add({ targets: ring, alpha: 0, scale: 1.9, duration: 260, ease: "Cubic.easeOut", onComplete: () => ring.destroy() });
  }

  private emitState(): void {
    this.stateListener?.(this.gameState);
    this.events?.emit("state", this.gameState);
  }

  public chooseEvent(choice: string): void {
    applyEventChoice(this.gameState, choice);
    this.gameState.mode = "map";
    this.gameState.status = "节点地图展开：决定用什么方式接近首领";
    this.emitState();
  }

  public chooseNode(nodeId: string): void {
    applyNodeChoice(this.gameState, nodeId);
    this.emitState();
  }

  public chooseSafehouse(choice: string): void {
    applySafehouseChoice(this.gameState, choice);
    this.emitState();
  }

  public setStateListener(listener: (state: GameState) => void): void {
    this.stateListener = listener;
  }

  public setMobileMove(x: number, y: number): void {
    this.mobileMoveX = clamp(x, -1, 1);
    this.mobileMoveY = clamp(y, -1, 1);
  }

  public setMobileAim(x: number, y: number, firing = true): void {
    const length = Math.hypot(x, y);
    if (length > 0.08) {
      this.mobileAimX = x / length;
      this.mobileAimY = y / length;
    }
    this.mobileFiring = firing;
  }

  public stopMobileAim(): void {
    this.mobileFiring = false;
  }

  public mobileDash(): void {
    if (this.gameState.mode !== "playing" || this.dashCooldown > 0) return;
    const x = this.mobileMoveX;
    const y = this.mobileMoveY;
    if (Math.hypot(x, y) < 0.08) return;
    this.mobileDashRequested = true;
  }
}
