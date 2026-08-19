import { getDistance } from '../utils/math.js';

export class CollisionSystem {
  checkCollisions(game) {
    this.checkProjectileEnemyCollisions(game);
    this.checkPlayerGoldCollisions(game);
  }

  checkProjectileEnemyCollisions(game) {
    for (let i = game.projectiles.length - 1; i >= 0; i--) {
      const projectile = game.projectiles[i];

      for (let j = game.enemies.length - 1; j >= 0; j--) {
        const enemy = game.enemies[j];
        const dist = getDistance(projectile.x, projectile.y, enemy.x, enemy.y);

        if (dist < projectile.radius + enemy.radius) {
          enemy.takeDamage(projectile.damage);
          projectile.dead = true;
          break;
        }
      }
    }
  }

  checkPlayerGoldCollisions(game) {
    for (let i = game.goldPickups.length - 1; i >= 0; i--) {
      const gold = game.goldPickups[i];
      const dist = getDistance(game.player.x, game.player.y, gold.x, gold.y);

      if (dist < game.player.radius + gold.radius) {
        gold.collected = true;
      }
    }
  }
}
