// Timer utility for managing recurring events (fire rate, spawn rate, etc.)

export class Timer {
  constructor(interval) {
    this.interval = interval; // Time between events in seconds
    this.elapsed = 0; // Time accumulated since last event
  }

  update(deltaTime) {
    this.elapsed += deltaTime;
  }

  isReady() {
    return this.elapsed >= this.interval;
  }

  tick() {
    if (this.isReady()) {
      this.reset();
      return true;
    }
    return false;
  }

  reset() {
    this.elapsed = 0;
  }

  getProgress() {
    return Math.min(1, this.elapsed / this.interval);
  }

  setInterval(newInterval) {
    this.interval = newInterval;
  }

  getRemainingTime() {
    return Math.max(0, this.interval - this.elapsed);
  }
}
