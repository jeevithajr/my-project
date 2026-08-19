import { GAME_CONFIG } from '../constants.js';

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = canvas.width;
    this.height = canvas.height;
  }

  draw(game) {
    this.clear();
    this.drawBackground();
    this.drawGameWorld(game);
    this.drawHUD(game);
  }

  clear() {
    this.ctx.fillStyle = GAME_CONFIG.COLORS.BACKGROUND;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  drawBackground() {
    const gridSize = 50;
    this.ctx.strokeStyle = '#1a1f3a';
    this.ctx.lineWidth = 1;

    for (let x = 0; x <= this.width; x += gridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.height);
      this.ctx.stroke();
    }

    for (let y = 0; y <= this.height; y += gridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.width, y);
      this.ctx.stroke();
    }
  }

  drawGameWorld(game) {
    // Draw shadows first (back layer)
    this.drawShadows(game);

    // Draw tower spots
    for (const spot of game.towerSpots) {
      this.drawTowerSpot(spot);
    }

    // Draw enemies
    for (const enemy of game.enemies) {
      enemy.draw(this.ctx);
    }

    // Draw projectiles
    for (const projectile of game.projectiles) {
      projectile.draw(this.ctx);
    }

    // Draw gold pickups
    for (const pickup of game.goldPickups) {
      pickup.draw(this.ctx);
    }

    // Draw core
    game.core.draw(this.ctx);

    // Draw player
    game.player.draw(this.ctx);

    // Draw forge
    this.drawForge(game.forge);

    // Draw upgrade prompts on hover
    this.drawUpgradePrompts(game);
  }

  drawShadows(game) {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';

    // Player shadow
    this.ctx.beginPath();
    this.ctx.ellipse(game.player.x, game.player.y + game.player.radius + 4, game.player.radius * 1.2, game.player.radius * 0.35, 0, 0, Math.PI * 2);
    this.ctx.fill();

    // Enemy shadows
    for (const enemy of game.enemies) {
      this.ctx.beginPath();
      this.ctx.ellipse(enemy.x, enemy.y + enemy.radius + 3, enemy.radius * 1.2, enemy.radius * 0.35, 0, 0, Math.PI * 2);
      this.ctx.fill();
    }

    // Projectile shadows
    for (const projectile of game.projectiles) {
      this.ctx.beginPath();
      this.ctx.ellipse(projectile.x, projectile.y + projectile.radius + 2, projectile.radius * 1.2, projectile.radius * 0.35, 0, 0, Math.PI * 2);
      this.ctx.fill();
    }

    // Gold shadows
    for (const pickup of game.goldPickups) {
      this.ctx.beginPath();
      this.ctx.ellipse(pickup.x, pickup.y + pickup.radius + 2, pickup.radius * 1.2, pickup.radius * 0.35, 0, 0, Math.PI * 2);
      this.ctx.fill();
    }

    // Core shadow
    this.ctx.beginPath();
    this.ctx.ellipse(game.core.x, game.core.y + game.core.radius + 5, game.core.radius * 1.2, game.core.radius * 0.35, 0, 0, Math.PI * 2);
    this.ctx.fill();

    // Tower shadows
    for (const spot of game.towerSpots) {
      if (spot.tower) {
        this.ctx.beginPath();
        this.ctx.ellipse(spot.tower.x, spot.tower.y + spot.tower.radius + 3, spot.tower.radius * 1.2, spot.tower.radius * 0.35, 0, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }
  }

  drawTowerSpot(spot) {
    if (spot.tower) {
      this.drawTower(spot.tower);
    } else {
      this.ctx.fillStyle = GAME_CONFIG.COLORS.TOWER_SPOT;
      this.ctx.beginPath();
      this.ctx.arc(spot.x, spot.y, GAME_CONFIG.TOWER_SPOT_RADIUS, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.strokeStyle = GAME_CONFIG.COLORS.TOWER;
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.arc(spot.x, spot.y, GAME_CONFIG.TOWER_SPOT_RADIUS, 0, Math.PI * 2);
      this.ctx.stroke();
    }
  }

  drawTower(tower) {
    this.ctx.fillStyle = GAME_CONFIG.COLORS.TOWER;
    this.ctx.beginPath();
    this.ctx.arc(tower.x, tower.y, GAME_CONFIG.TOWER_RADIUS, 0, Math.PI * 2);
    this.ctx.fill();

    // Outline
    this.ctx.strokeStyle = '#ffffff';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.arc(tower.x, tower.y, GAME_CONFIG.TOWER_RADIUS, 0, Math.PI * 2);
    this.ctx.stroke();

    // Draw level indicator
    this.ctx.fillStyle = GAME_CONFIG.COLORS.TEXT;
    this.ctx.font = 'bold 12px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(tower.level, tower.x, tower.y);
  }

  drawForge(forge) {
    this.ctx.fillStyle = '#ff6600';
    this.ctx.beginPath();
    this.ctx.arc(forge.x, forge.y, 10, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.strokeStyle = '#ffffff';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.arc(forge.x, forge.y, 10, 0, Math.PI * 2);
    this.ctx.stroke();

    // Forge symbol (hammer-like)
    this.ctx.fillStyle = '#ffff99';
    this.ctx.font = 'bold 12px Arial';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText('⚒', forge.x, forge.y);
  }

  drawUpgradePrompts(game) {
    // Check hover on tower spots
    for (const spot of game.towerSpots) {
      const dist = Math.sqrt((game.input.mouseX - spot.x) ** 2 + (game.input.mouseY - spot.y) ** 2);
      if (dist < 30) {
        // Draw glow effect
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.arc(spot.x, spot.y, GAME_CONFIG.TOWER_SPOT_RADIUS + 5, 0, Math.PI * 2);
        this.ctx.stroke();

        // Draw text with background
        if (spot.tower) {
          if (spot.tower.level < GAME_CONFIG.TOWER_MAX_LEVEL) {
            const cost = GAME_CONFIG.TOWER_UPGRADE_BASE_COST * spot.tower.level;
            this.drawPromptBox(spot.x, spot.y - 25, `Upgrade: ${cost}g`);
          } else {
            this.drawPromptBox(spot.x, spot.y - 25, 'MAX LEVEL');
          }
        } else {
          this.drawPromptBox(spot.x, spot.y - 25, `Build: ${GAME_CONFIG.TOWER_BUILD_COST}g`);
        }
      }
    }

    // Check hover on core
    const coreDistX = game.input.mouseX - game.core.x;
    const coreDistY = game.input.mouseY - game.core.y;
    const coreDist = Math.sqrt(coreDistX * coreDistX + coreDistY * coreDistY);
    if (coreDist < 40 && game.core.health < game.core.maxHealth) {
      // Draw glow
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      this.ctx.lineWidth = 3;
      this.ctx.beginPath();
      this.ctx.arc(game.core.x, game.core.y, game.core.radius + 5, 0, Math.PI * 2);
      this.ctx.stroke();

      this.drawPromptBox(game.core.x, game.core.y - 35, `Repair: ${GAME_CONFIG.CORE_REPAIR_COST}g`);
    }

    // Check hover on forge
    const forgeDistX = game.input.mouseX - game.forge.x;
    const forgeDistY = game.input.mouseY - game.forge.y;
    const forgeDist = Math.sqrt(forgeDistX * forgeDistX + forgeDistY * forgeDistY);
    if (forgeDist < 30) {
      // Draw glow
      this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      this.ctx.lineWidth = 3;
      this.ctx.beginPath();
      this.ctx.arc(game.forge.x, game.forge.y, 15, 0, Math.PI * 2);
      this.ctx.stroke();

      this.drawPromptBox(game.forge.x - 18, game.forge.y - 25, `DMG: ${GAME_CONFIG.DAMAGE_UPGRADE_COST}g`, 11);
      this.drawPromptBox(game.forge.x + 18, game.forge.y - 25, `FIRE: ${GAME_CONFIG.FIRE_RATE_UPGRADE_COST}g`, 11);
    }
  }

  drawPromptBox(x, y, text, fontSize = 12) {
    this.ctx.font = `bold ${fontSize}px Arial`;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'bottom';

    // Measure text
    const metrics = this.ctx.measureText(text);
    const textWidth = metrics.width;
    const textHeight = fontSize + 4;
    const padding = 6;

    // Draw background
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    this.ctx.fillRect(x - textWidth / 2 - padding, y - textHeight - padding, textWidth + padding * 2, textHeight + padding);

    // Draw border
    this.ctx.strokeStyle = GAME_CONFIG.COLORS.TEXT;
    this.ctx.lineWidth = 1.5;
    this.ctx.strokeRect(x - textWidth / 2 - padding, y - textHeight - padding, textWidth + padding * 2, textHeight + padding);

    // Draw text
    this.ctx.fillStyle = GAME_CONFIG.COLORS.TEXT;
    this.ctx.fillText(text, x, y);
  }

  drawHUD(game) {
    const padding = 12;
    const panelWidth = 180;
    const panelHeight = 105;

    // HUD Background Panel
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(padding - 2, padding - 2, panelWidth, panelHeight);
    this.ctx.strokeStyle = GAME_CONFIG.COLORS.TEXT;
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(padding - 2, padding - 2, panelWidth, panelHeight);

    // Text styling
    this.ctx.fillStyle = GAME_CONFIG.COLORS.TEXT;
    this.ctx.textAlign = 'left';
    this.ctx.textBaseline = 'top';

    // Time (larger)
    const timeElapsed = Math.floor(game.elapsedTime);
    const timeRemaining = Math.max(0, GAME_CONFIG.WIN_TIME - timeElapsed);
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    this.ctx.font = 'bold 16px Arial';
    this.ctx.fillText(`⏱ ${minutes}:${seconds.toString().padStart(2, '0')}`, padding + 5, padding + 3);

    // Gold
    this.ctx.font = '14px Arial';
    this.ctx.fillText(`💰 ${game.gold}`, padding + 5, padding + 26);

    // Core Health
    const healthPercent = Math.max(0, Math.round((game.core.health / game.core.maxHealth) * 100));
    this.ctx.fillText(`❤ Core: ${healthPercent}%`, padding + 5, padding + 46);

    // Player damage and fire rate
    this.ctx.font = '12px Arial';
    this.ctx.fillText(`⚔ DMG: ${game.player.damage}`, padding + 5, padding + 65);
    this.ctx.fillText(`🔥 FIRE: ${game.player.fireRate.toFixed(1)}/s`, padding + 5, padding + 82);

    // Game state messages
    if (game.gameState === 'WON') {
      this.drawGameOverScreen('VICTORY!', 'You survived 10 minutes!');
    } else if (game.gameState === 'LOST') {
      this.drawGameOverScreen('DEFEAT', 'The core has fallen...');
    }
  }

  drawGameOverScreen(title, message) {
    // Dark overlay
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(0, 0, this.width, this.height);

    // Title
    this.ctx.font = 'bold 48px Arial';
    this.ctx.fillStyle = GAME_CONFIG.COLORS.TEXT;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.fillText(title, this.width / 2, this.height / 2 - 40);

    // Message
    this.ctx.font = '24px Arial';
    this.ctx.fillText(message, this.width / 2, this.height / 2 + 20);

    // Restart instruction
    this.ctx.font = '16px Arial';
    this.ctx.fillText('Refresh to play again', this.width / 2, this.height / 2 + 70);
  }
}
