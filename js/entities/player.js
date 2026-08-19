import { Entity } from './entity.js';
import { Projectile } from './projectile.js';
import { Timer } from '../utils/timer.js';
import { GAME_CONFIG } from '../constants.js';
import { getAngle, getDistance } from '../utils/math.js';

export class Player extends Entity {
  constructor(x, y) {
    super(x, y, 'player', GAME_CONFIG.PLAYER_RADIUS);
    this.health = 100;
    this.maxHealth = 100;
    this.damage = GAME_CONFIG.PLAYER_START_DAMAGE;
    this.fireRate = GAME_CONFIG.PLAYER_START_FIRE_RATE;
    this.direction = 0;
    this.fireTimer = new Timer(1 / this.fireRate);
  }

  update(deltaTime, input) {
    // Movement
    const movement = input.getMovementDirection();
    if (movement.dx !== 0 || movement.dy !== 0) {
      const length = Math.sqrt(movement.dx * movement.dx + movement.dy * movement.dy);
      this.vx = (movement.dx / length) * GAME_CONFIG.PLAYER_SPEED;
      this.vy = (movement.dy / length) * GAME_CONFIG.PLAYER_SPEED;
    } else {
      this.vx = 0;
      this.vy = 0;
    }

    // Update position
    super.update(deltaTime);

    // Keep player on screen
    const margin = this.radius;
    if (this.x < margin) this.x = margin;
    if (this.x > GAME_CONFIG.CANVAS_WIDTH - margin) this.x = GAME_CONFIG.CANVAS_WIDTH - margin;
    if (this.y < margin) this.y = margin;
    if (this.y > GAME_CONFIG.CANVAS_HEIGHT - margin) this.y = GAME_CONFIG.CANVAS_HEIGHT - margin;

    // Aim toward mouse
    this.direction = getAngle(this.x, this.y, input.mouseX, input.mouseY);

    // Update fire timer
    this.fireTimer.update(deltaTime);
  }

  shoot(game) {
    if (this.fireTimer.tick()) {
      const projectile = new Projectile(
        this.x,
        this.y,
        this.direction,
        this.damage,
        this
      );
      game.projectiles.push(projectile);
      this.fireTimer.setInterval(1 / this.fireRate);
    }
  }

  canShoot() {
    return this.fireTimer.isReady();
  }

  draw(ctx) {
    // Body
    ctx.fillStyle = GAME_CONFIG.COLORS.PLAYER;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    // Outline
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();

    // Direction indicator
    const endX = this.x + Math.cos(this.direction) * (this.radius + 5);
    const endY = this.y + Math.sin(this.direction) * (this.radius + 5);
    ctx.strokeStyle = GAME_CONFIG.COLORS.PLAYER;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  }
}
