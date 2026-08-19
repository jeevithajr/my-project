// Geometry utilities for distance and collision calculations

export function distance(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
}

export function distanceSquared(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return dx * dx + dy * dy;
}

export function isPointInCircle(px, py, cx, cy, radius) {
  return distance(px, py, cx, cy) < radius;
}

export function circleIntersect(x1, y1, r1, x2, y2, r2) {
  return distance(x1, y1, x2, y2) < r1 + r2;
}

export function angle(x1, y1, x2, y2) {
  return Math.atan2(y2 - y1, x2 - x1);
}

export function normalize(dx, dy) {
  const length = Math.sqrt(dx * dx + dy * dy);
  if (length === 0) return { dx: 0, dy: 0 };
  return { dx: dx / length, dy: dy / length };
}
