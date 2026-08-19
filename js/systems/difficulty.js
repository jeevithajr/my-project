import { GAME_CONFIG } from '../constants.js';

export class DifficultyManager {
  constructor() {
    this.elapsedTime = 0;
  }

  update(elapsedTime) {
    this.elapsedTime = elapsedTime;
  }

  getDifficultyFactor() {
    // Linear scale: 1.0 at 0s, ~2.5 at 600s (10 min)
    return 1.0 + (this.elapsedTime / GAME_CONFIG.WIN_TIME) * 1.5;
  }

  getSpawnRate() {
    // Scale from MIN to MAX spawn rate
    const factor = this.getDifficultyFactor();
    const normalized = (this.elapsedTime / GAME_CONFIG.WIN_TIME);
    return GAME_CONFIG.MIN_SPAWN_RATE + (GAME_CONFIG.MAX_SPAWN_RATE - GAME_CONFIG.MIN_SPAWN_RATE) * normalized;
  }

  getEnemyHealthScale() {
    // Enemy health multiplier: 1.0 → 2.0 over 10 min
    const normalized = (this.elapsedTime / GAME_CONFIG.WIN_TIME);
    return 1.0 + normalized * 1.0;
  }

  getEnemyDamageScale() {
    // Enemy damage multiplier: 1.0 → 1.8 over 10 min
    const normalized = (this.elapsedTime / GAME_CONFIG.WIN_TIME);
    return 1.0 + normalized * 0.8;
  }
}
