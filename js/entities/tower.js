import { GAME_CONFIG } from '../constants.js';
import { getDistance, getAngle } from '../utils/math.js';
import { Timer } from '../utils/timer.js';
import { Projectile } from './projectile.js';

export class Tower {
  constructor(x, y, level) {
    this.x = x;
    this.y = y;
    this.level = level;
    this.radius = GAME_CONFIG.TOWER_RADIUS;

    this.updateStats();
    this.fireTimer = new Timer(1 / this.fireRate);
  }

  updateStats() {
    this.range = GAME_CONFIG.TOWER_BASE_RANGE + (this.level - 1) * GAME_CONFIG.TOWER_RANGE_PER_LEVEL;
    this.fireRate = GAME_CONFIG.TOWER_BASE_FIRE_RATE;
  }

  update(deltaTime, enemies, game) {
    this.fireTimer.update(deltaTime);

    if (this.fireTimer.tick()) {
      const target = this.findTarget(enemies);
      if (target) {
        this.shoot(target, game);
      }
    }
  }

  findTarget(enemies) {
    let closest = null;
    let closestDist = this.range;

    for (const enemy of enemies) {
      const dist = getDistance(this.x, this.y, enemy.x, enemy.y);
      if (dist < closestDist) {
        closestDist = dist;
        closest = enemy;
      }
    }

    return closest;
  }

  shoot(target, game) {
    const angle = getAngle(this.x, this.y, target.x, target.y);
    const projectile = new Projectile(this.x, this.y, angle, 8, this);
    game.projectiles.push(projectile);
  }
}
