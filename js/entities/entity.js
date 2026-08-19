export class Entity {
  constructor(x, y, type, radius = 10) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.type = type;
    this.radius = radius;
    this.dead = false;
  }

  update(deltaTime) {
    // Default: move by velocity
    this.x += this.vx * deltaTime;
    this.y += this.vy * deltaTime;
  }

  draw(ctx) {
    // Override in subclass
  }

  getDistance(other) {
    const dx = other.x - this.x;
    const dy = other.y - this.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  setVelocity(angle, speed) {
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
  }
}
