import { GAME_CONFIG } from './constants.js';
import { Player } from './entities/player.js';
import { Input } from './systems/input.js';
import { Renderer } from './systems/renderer.js';
import { EnemySpawner } from './systems/spawner.js';
import { DifficultyManager } from './systems/difficulty.js';
import { CollisionSystem } from './systems/collision.js';
import { GameCore } from './entities/core.js';
import { Tower } from './entities/tower.js';
import { Projectile } from './entities/projectile.js';
import { GoldPickup } from './entities/goldpickup.js';
import { distance } from './utils/geometry.js';
import { removeDeadEntities, updateAndClean } from './utils/array.js';

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.input = new Input(canvas);
    this.renderer = new Renderer(canvas);
    this.collisionSystem = new CollisionSystem();
    this.spawner = new EnemySpawner();
    this.difficulty = new DifficultyManager();

    this.gameState = 'INITIALIZING';
    this.elapsedTime = 0;
    this.gold = 100;
    this.lastFrameTime = Date.now();

    this.player = new Player(
      GAME_CONFIG.CORE_X,
      GAME_CONFIG.CORE_Y + 80
    );

    this.core = new GameCore(
      GAME_CONFIG.CORE_X,
      GAME_CONFIG.CORE_Y
    );

    this.forge = {
      x: GAME_CONFIG.FORGE_X,
      y: GAME_CONFIG.FORGE_Y,
    };

    this.enemies = [];
    this.projectiles = [];
    this.goldPickups = [];
    this.towerSpots = GAME_CONFIG.TOWER_SPOTS.map(spot => ({
      ...spot,
      tower: null,
    }));

    this.gameState = 'PLAYING';
  }

  update() {
    const now = Date.now();
    let deltaTime = (now - this.lastFrameTime) / 1000;
    this.lastFrameTime = now;

    // Cap deltaTime to prevent huge jumps
    deltaTime = Math.min(deltaTime, 0.016 * 2);

    if (this.gameState === 'PLAYING') {
      this.elapsedTime += deltaTime;

      // Check win condition
      if (this.elapsedTime >= GAME_CONFIG.WIN_TIME) {
        this.gameState = 'WON';
      }

      // Check loss condition
      if (this.core.health <= 0) {
        this.gameState = 'LOST';
      }
    }

    // Update systems
    this.difficulty.update(this.elapsedTime);

    // Update player
    this.player.update(deltaTime, this.input);

    // Player shooting
    if (this.input.isMouseDown()) {
      this.player.shoot(this);
    }

    // Spawn enemies
    this.spawner.update(deltaTime, this.difficulty, this);

    // Update enemies
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      this.enemies[i].update(deltaTime, this.core);
      if (this.enemies[i].dead) {
        const enemy = this.enemies[i];
        // Drop gold
        this.spawnGoldPickup(enemy.x, enemy.y, enemy.goldValue);
        this.enemies.splice(i, 1);
      }
    }

    // Update towers
    for (const spot of this.towerSpots) {
      if (spot.tower) {
        spot.tower.update(deltaTime, this.enemies, this);
      }
    }

    // Update projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      this.projectiles[i].update(deltaTime);
      if (this.projectiles[i].dead) {
        this.projectiles.splice(i, 1);
      }
    }

    // Update gold pickups
    for (let i = this.goldPickups.length - 1; i >= 0; i--) {
      this.goldPickups[i].update(deltaTime, this.player);
      if (this.goldPickups[i].collected) {
        this.gold += this.goldPickups[i].amount;
        this.goldPickups.splice(i, 1);
      }
    }

    // Handle collisions
    this.collisionSystem.checkCollisions(this);

    // Handle clicks
    while (this.input.hasClicks()) {
      const click = this.input.popClick();
      this.handleClick(click.x, click.y);
    }
  }

  handleClick(x, y) {
    if (this.gameState !== 'PLAYING') return;

    // Check tower spots
    for (const spot of this.towerSpots) {
      if (distance(x, y, spot.x, spot.y) < 25) {
        if (spot.tower) {
          // Upgrade tower
          this.upgradeTower(spot);
        } else {
          // Build tower
          this.buildTower(spot);
        }
        return;
      }
    }

    // Check core
    if (distance(x, y, this.core.x, this.core.y) < 35) {
      this.repairCore();
      return;
    }

    // Check forge
    if (distance(x, y, this.forge.x, this.forge.y) < 25) {
      // Check if click is on left or right half of forge
      if (x < this.forge.x) {
        this.upgradeDamage();
      } else {
        this.upgradeFireRate();
      }
      return;
    }
  }

  buildTower(spot) {
    if (this.gold >= GAME_CONFIG.TOWER_BUILD_COST) {
      this.gold -= GAME_CONFIG.TOWER_BUILD_COST;
      spot.tower = new Tower(spot.x, spot.y, 1);
    }
  }

  upgradeTower(spot) {
    if (spot.tower.level < GAME_CONFIG.TOWER_MAX_LEVEL) {
      const cost = GAME_CONFIG.TOWER_UPGRADE_BASE_COST * spot.tower.level;
      if (this.gold >= cost) {
        this.gold -= cost;
        spot.tower.level++;
        spot.tower.updateStats();
      }
    }
  }

  repairCore() {
    if (this.core.health < this.core.maxHealth) {
      if (this.gold >= GAME_CONFIG.CORE_REPAIR_COST) {
        this.gold -= GAME_CONFIG.CORE_REPAIR_COST;
        this.core.heal(GAME_CONFIG.CORE_REPAIR_AMOUNT);
      }
    }
  }

  upgradeDamage() {
    if (this.gold >= GAME_CONFIG.DAMAGE_UPGRADE_COST) {
      this.gold -= GAME_CONFIG.DAMAGE_UPGRADE_COST;
      this.player.damage += GAME_CONFIG.DAMAGE_UPGRADE_AMOUNT;
    }
  }

  upgradeFireRate() {
    if (this.gold >= GAME_CONFIG.FIRE_RATE_UPGRADE_COST) {
      this.gold -= GAME_CONFIG.FIRE_RATE_UPGRADE_COST;
      this.player.fireRate += GAME_CONFIG.FIRE_RATE_UPGRADE_AMOUNT;
    }
  }

  spawnGoldPickup(x, y, amount) {
    this.goldPickups.push(new GoldPickup(x, y, amount));
  }

  render() {
    this.renderer.draw(this);
  }

  run() {
    const gameLoop = () => {
      this.update();
      this.render();
      requestAnimationFrame(gameLoop);
    };
    requestAnimationFrame(gameLoop);
  }
}
