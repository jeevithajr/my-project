import { GAME_CONFIG } from '../constants.js';

export class GameCore {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = GAME_CONFIG.CORE_RADIUS;
    this.health = GAME_CONFIG.CORE_MAX_HEALTH;
    this.maxHealth = GAME_CONFIG.CORE_MAX_HEALTH;
  }

  takeDamage(amount) {
    this.health = Math.max(0, this.health - amount);
  }

  heal(amount) {
    this.health = Math.min(this.maxHealth, this.health + amount);
  }

  draw(ctx) {
    // Get health color
    const healthPercent = this.health / this.maxHealth;
    let color = GAME_CONFIG.COLORS.CORE;
    if (healthPercent < 0.5) {
      color = '#ff9900';
    }
    if (healthPercent < 0.25) {
      color = '#ff0000';
    }

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    // Outer ring
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();

    // Inner ring
    ctx.strokeStyle = GAME_CONFIG.COLORS.TOWER;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius - 3, 0, Math.PI * 2);
    ctx.stroke();

    // Health number
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(Math.max(0, Math.round(this.health)), this.x, this.y);
  }
}
