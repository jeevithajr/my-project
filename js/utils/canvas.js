// Canvas drawing utilities for common patterns

export function drawCircle(ctx, x, y, radius, fillColor, strokeColor = null, lineWidth = 2) {
  if (fillColor) {
    ctx.fillStyle = fillColor;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  if (strokeColor) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
}

export function drawShadow(ctx, x, y, radiusX, radiusY = null, offsetY = 3, opacity = 0.3) {
  const shadowRadiusY = radiusY || radiusY === 0 ? radiusY : radiusX * 0.35;
  ctx.fillStyle = `rgba(0, 0, 0, ${opacity})`;
  ctx.beginPath();
  ctx.ellipse(x, y + radiusX + offsetY, radiusX * 1.2, shadowRadiusY, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawLine(ctx, x1, y1, x2, y2, color, lineWidth = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function drawRectangle(ctx, x, y, width, height, fillColor = null, strokeColor = null, lineWidth = 2) {
  if (fillColor) {
    ctx.fillStyle = fillColor;
    ctx.fillRect(x, y, width, height);
  }

  if (strokeColor) {
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.strokeRect(x, y, width, height);
  }
}

export function drawText(ctx, text, x, y, options = {}) {
  const {
    font = '16px Arial',
    color = '#ffffff',
    align = 'left',
    baseline = 'top',
    maxWidth = null
  } = options;

  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = baseline;

  if (maxWidth) {
    ctx.fillText(text, x, y, maxWidth);
  } else {
    ctx.fillText(text, x, y);
  }
}

export function drawPromptBox(ctx, x, y, text, fontSize = 12, options = {}) {
  const {
    backgroundColor = 'rgba(0, 0, 0, 0.8)',
    borderColor = '#00ffff',
    textColor = '#00ffff',
    borderWidth = 1.5,
    padding = 6
  } = options;

  // Measure text
  ctx.font = `bold ${fontSize}px Arial`;
  const metrics = ctx.measureText(text);
  const textWidth = metrics.width;
  const textHeight = fontSize + 4;

  // Draw background
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(x - textWidth / 2 - padding, y - textHeight - padding, textWidth + padding * 2, textHeight + padding);

  // Draw border
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = borderWidth;
  ctx.strokeRect(x - textWidth / 2 - padding, y - textHeight - padding, textWidth + padding * 2, textHeight + padding);

  // Draw text
  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText(text, x, y);
}

export function clearRect(ctx, x, y, width, height, color = null) {
  if (color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  } else {
    ctx.clearRect(x, y, width, height);
  }
}
