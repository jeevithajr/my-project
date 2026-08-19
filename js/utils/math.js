export function getAngle(x1, y1, x2, y2) {
  return Math.atan2(y2 - y1, x2 - x1);
}

export function getDistance(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
}

export function getVelocity(angle, speed) {
  return {
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
  };
}

export function moveTowards(x, y, targetX, targetY, speed, deltaTime) {
  const angle = getAngle(x, y, targetX, targetY);
  const distance = getDistance(x, y, targetX, targetY);
  const maxMove = speed * deltaTime;

  if (distance <= maxMove) {
    return { x: targetX, y: targetY, reached: true };
  }

  return {
    x: x + Math.cos(angle) * maxMove,
    y: y + Math.sin(angle) * maxMove,
    reached: false,
  };
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}
