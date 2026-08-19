import { Entity } from './entity.js';
import { GAME_CONFIG } from '../constants.js';

export class Projectile extends Entity {
  constructor(x, y, angle, damage, owner) {
    super(x, y, 'projectile', GAME_CONFIG.PROJECTILE_RADIUS);
    this.damage = damage;
    this.owner = owner;
    this.lifetime = GAME_CONFIG.PROJECTILE_LIFETIME;
    this.timeAlive = 0;

    this.setVelocity(angle, GAME_CONFIG.PROJECTILE_SPEED);
  }

  update(deltaTime) {
    super.update(deltaTime);
    this.timeAlive += deltaTime;

    // Check if out of bounds
    if (
      this.x < -50 || this.x > GAME_CONFIG.CANVAS_WIDTH + 50 ||
      this.y < -50 || this.y > GAME_CONFIG.CANVAS_HEIGHT + 50 ||
      this.timeAlive > this.lifetime
    ) {
      this.dead = true;
    }
  }

  draw(ctx) {
    ctx.fillStyle = GAME_CONFIG.COLORS.PROJECTILE;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    // Outline
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();
  }
}
