import { Entity } from './entity.js';
import { GAME_CONFIG } from '../constants.js';
import { getAngle } from '../utils/math.js';

export class Enemy extends Entity {
  constructor(x, y, speed, health, damage, radius, color, goldValue) {
    super(x, y, 'enemy', radius);
    this.speed = speed;
    this.health = health;
    this.maxHealth = health;
    this.damage = damage;
    this.color = color;
    this.goldValue = goldValue;
  }

  update(deltaTime, core) {
    // Move toward core
    const angle = getAngle(this.x, this.y, core.x, core.y);
    this.setVelocity(angle, this.speed);
    super.update(deltaTime);

    // Check if reached core
    const dist = Math.sqrt((this.x - core.x) ** 2 + (this.y - core.y) ** 2);
    if (dist < core.radius + this.radius) {
      core.takeDamage(this.damage);
      this.dead = true;
    }
  }

  takeDamage(amount) {
    this.health -= amount;
    if (this.health <= 0) {
      this.dead = true;
    }
  }

  draw(ctx) {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    // Outline
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();

    // Health bar
    const barWidth = this.radius * 2;
    const barHeight = 3;
    ctx.fillStyle = '#333333';
    ctx.fillRect(this.x - barWidth / 2, this.y - this.radius - 8, barWidth, barHeight);

    const healthPercent = this.health / this.maxHealth;
    ctx.fillStyle = healthPercent > 0.5 ? '#00ff00' : healthPercent > 0.25 ? '#ffff00' : '#ff0000';
    ctx.fillRect(this.x - barWidth / 2, this.y - this.radius - 8, barWidth * healthPercent, barHeight);
  }
}

export class FastEnemy extends Enemy {
  constructor(x, y) {
    super(
      x, y,
      GAME_CONFIG.FAST_ENEMY_SPEED,
      GAME_CONFIG.FAST_ENEMY_HEALTH,
      GAME_CONFIG.FAST_ENEMY_DAMAGE,
      GAME_CONFIG.FAST_ENEMY_RADIUS,
      GAME_CONFIG.COLORS.FAST_ENEMY,
      GAME_CONFIG.FAST_ENEMY_GOLD_VALUE
    );
  }
}

export class SlowEnemy extends Enemy {
  constructor(x, y) {
    super(
      x, y,
      GAME_CONFIG.SLOW_ENEMY_SPEED,
      GAME_CONFIG.SLOW_ENEMY_HEALTH,
      GAME_CONFIG.SLOW_ENEMY_DAMAGE,
      GAME_CONFIG.SLOW_ENEMY_RADIUS,
      GAME_CONFIG.COLORS.SLOW_ENEMY,
      GAME_CONFIG.SLOW_ENEMY_GOLD_VALUE
    );
  }
}
