import { Entity } from './entity.js';
import { GAME_CONFIG } from '../constants.js';
import { getDistance, moveTowards } from '../utils/math.js';

export class GoldPickup extends Entity {
  constructor(x, y, amount) {
    super(x, y, 'gold', GAME_CONFIG.GOLD_PICKUP_RADIUS);
    this.amount = amount;
    this.floatTimer = 0;
    this.collected = false;

    // Start floating upward
    this.vy = -GAME_CONFIG.GOLD_FLOAT_SPEED;
  }

  update(deltaTime, player) {
    // Float upward
    this.floatTimer += deltaTime;
    if (this.floatTimer < GAME_CONFIG.GOLD_FLOAT_DURATION) {
      super.update(deltaTime);
      this.vy -= 10 * deltaTime; // Gravity
    } else {
      // Move toward player if close
      const dist = getDistance(this.x, this.y, player.x, player.y);
      if (dist < GAME_CONFIG.GOLD_MOVE_TO_PLAYER_RADIUS) {
        const result = moveTowards(
          this.x, this.y,
          player.x, player.y,
          GAME_CONFIG.GOLD_MOVE_SPEED,
          deltaTime
        );
        this.x = result.x;
        this.y = result.y;
      }

      // Check if collected
      if (dist < GAME_CONFIG.PLAYER_RADIUS + GAME_CONFIG.GOLD_PICKUP_RADIUS) {
        this.collected = true;
      }
    }
  }

  draw(ctx) {
    ctx.fillStyle = GAME_CONFIG.COLORS.GOLD;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    // Outline
    ctx.strokeStyle = '#ffff99';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();

    // Small shine
    ctx.fillStyle = '#ffff99';
    ctx.beginPath();
    ctx.arc(this.x - 2, this.y - 2, 1, 0, Math.PI * 2);
    ctx.fill();
  }
}
