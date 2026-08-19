import { GAME_CONFIG } from '../constants.js';
import { FastEnemy, SlowEnemy } from '../entities/enemy.js';
import { Timer } from '../utils/timer.js';

export class EnemySpawner {
  constructor() {
    this.spawnTimer = new Timer(1.0); // Default interval, will be updated
  }

  update(deltaTime, difficulty, game) {
    const spawnRate = difficulty.getSpawnRate();
    this.spawnTimer.setInterval(1.0 / spawnRate);
    this.spawnTimer.update(deltaTime);

    if (this.spawnTimer.tick()) {
      this.spawnEnemy(difficulty, game);
    }
  }

  spawnEnemy(difficulty, game) {
    const location = GAME_CONFIG.SPAWN_LOCATIONS[
      Math.floor(Math.random() * GAME_CONFIG.SPAWN_LOCATIONS.length)
    ];

    // 60% FastEnemy, 40% SlowEnemy
    const isFast = Math.random() < 0.6;
    const enemy = isFast
      ? new FastEnemy(location.x, location.y)
      : new SlowEnemy(location.x, location.y);

    // Apply difficulty scaling
    enemy.health *= difficulty.getEnemyHealthScale();
    enemy.maxHealth = enemy.health;
    enemy.damage *= difficulty.getEnemyDamageScale();

    game.enemies.push(enemy);
  }
}
