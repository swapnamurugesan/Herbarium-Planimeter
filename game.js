"use strict";

/* ==========================================================================
   Herbarium Planimeter - Phase 4, Step 2: Player Character & Movement
   ========================================================================== */

/**
 * Core configuration for the 900x560 canvas, 2D garden grid, and player.
 */
const GAME_CONFIG = {
  canvasId: "gameCanvas",
  canvasWidth: 900,
  canvasHeight: 560,
  grid: {
    cols: 30,
    rows: 18,
    tileSize: 28,
  },
  player: {
    startCol: 1,
    startRow: 16,
    stepDurationMs: 135,
  },
  palette: {
    conservatoryTop: "#0a2217",
    conservatoryBottom: "#04100a",
    planterBorder: "rgba(226, 192, 102, 0.36)",
    planterShadow: "rgba(0, 0, 0, 0.55)",
    soilDark: ["#0d2419", "#0f291d", "#112d20"],
    grassNatural: ["#143826", "#173f2b", "#1a4630"],
    mossRich: ["#1d4d34", "#21553a", "#245d3f"],
    gridLineLight: "rgba(155, 232, 188, 0.11)",
    gardenOutline: "rgba(238, 209, 122, 0.35)",
    leafColors: ["#33945d", "#44b575", "#5fd18e", "#2d8052"],
    flowerColors: [
      { petals: "#f5e6a8", center: "#d49b2a" }, // Warm primrose
      { petals: "#f7c7d4", center: "#e3b34c" }, // Conservatory camellia
      { petals: "#d7e8ff", center: "#ebd071" }, // Bluebell mist
      { petals: "#ffd99c", center: "#b86b21" }, // Golden marigold
    ],
    player: {
      aura: "rgba(76, 227, 150, 0.24)",
      auraBorder: "rgba(238, 209, 122, 0.48)",
      shadow: "rgba(2, 10, 6, 0.55)",
      cloak: "#1e7c4b",
      cloakHighlight: "#38c67b",
      hatBrim: "#d8b464",
      hatRim: "#96722b",
      hatBand: "#113823",
      hatCrown: "#edd083",
      brassAccent: "#f5dc84",
      sprigLeaf: "#4ce396",
    },
  },
};

/**
 * Maps Arrow keys and WASD inputs to grid movement vectors.
 */
const DIRECTION_MAP = {
  arrowup: { dx: 0, dy: -1, name: "up" },
  w: { dx: 0, dy: -1, name: "up" },
  arrowdown: { dx: 0, dy: 1, name: "down" },
  s: { dx: 0, dy: 1, name: "down" },
  arrowleft: { dx: -1, dy: 0, name: "left" },
  a: { dx: -1, dy: 0, name: "left" },
  arrowright: { dx: 1, dy: 0, name: "right" },
  d: { dx: 1, dy: 0, name: "right" },
};

/**
 * Holds canvas references, grid geometry, player state, and input state.
 */
const gameState = {
  canvas: null,
  ctx: null,
  initialized: false,
  gridBounds: {
    offsetX: 0,
    offsetY: 0,
    width: 0,
    height: 0,
  },
  gardenGrid: [],
  capturePath: {
    isActive: false,
    isClosed: false,
    points: [],
    visitedTiles: new Set(),
  },
  territory: {
    capturedTileCount: 0,
    score: 0,
  },
  captureEffects: {
    startedAtMs: null,
    durationMs: 1100,
    path: [],
  },
  hud: {
    scoreAnimation: null,
    territoryElement: null,
    territoryAnimation: {
      from: 0,
      to: 0,
      startedAtMs: 0,
      durationMs: 650,
    },
  },
  player: {
    col: GAME_CONFIG.player.startCol,
    row: GAME_CONFIG.player.startRow,
    fromCol: GAME_CONFIG.player.startCol,
    fromRow: GAME_CONFIG.player.startRow,
    visualCol: GAME_CONFIG.player.startCol,
    visualRow: GAME_CONFIG.player.startRow,
    facingX: 0,
    facingY: -1,
    isMoving: false,
    moveElapsedMs: 0,
  },
  hoveredTile: null,
  input: {
    heldDirections: [],
    queuedDirection: null,
    listenersRegistered: false,
  },
  loop: {
    animationFrameId: null,
    lastTimestamp: 0,
  },
};

/**
 * Deterministic pseudo-random helper so botanical details stay consistent across redraws.
 * @param {number} seed - Numeric seed derived from tile coordinates.
 * @returns {number} Value in the range [0, 1).
 */
function seededValue(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Calculates centered pixel bounds for the garden grid inside the 900x560 canvas.
 */
function calculateGridBounds() {
  const { cols, rows, tileSize } = GAME_CONFIG.grid;
  const gridWidth = cols * tileSize;
  const gridHeight = rows * tileSize;

  gameState.gridBounds = {
    offsetX: Math.floor((GAME_CONFIG.canvasWidth - gridWidth) / 2),
    offsetY: Math.floor((GAME_CONFIG.canvasHeight - gridHeight) / 2),
    width: gridWidth,
    height: gridHeight,
  };
}

/**
 * Creates a botanical decoration descriptor for a tile, or null if undecorated.
 * @param {number} row
 * @param {number} col
 * @param {string} tileType
 * @returns {object|null}
 */
function createTileDecoration(row, col, tileType) {
  const seedBase = row * 97 + col * 31 + 7;
  const roll = seededValue(seedBase);

  // Leave most tiles open so the grid remains clean and readable
  if (roll < 0.74) {
    return null;
  }

  const subRoll = seededValue(seedBase + 13);
  const offsetX = (seededValue(seedBase + 21) - 0.5) * 8;
  const offsetY = (seededValue(seedBase + 29) - 0.5) * 8;
  const rotation = (seededValue(seedBase + 37) - 0.5) * 0.9;
  const scale = 0.85 + seededValue(seedBase + 43) * 0.32;

  if (tileType === "moss" && subRoll > 0.52) {
    const flowerPalette = GAME_CONFIG.palette.flowerColors;
    const flowerChoice =
      flowerPalette[Math.floor(seededValue(seedBase + 51) * flowerPalette.length)];
    return {
      kind: "flower",
      petals: flowerChoice.petals,
      center: flowerChoice.center,
      offsetX,
      offsetY,
      rotation,
      scale,
    };
  }

  if (subRoll > 0.58) {
    const leaves = GAME_CONFIG.palette.leafColors;
    return {
      kind: "leaf",
      color: leaves[Math.floor(seededValue(seedBase + 59) * leaves.length)],
      offsetX,
      offsetY,
      rotation,
      scale,
    };
  }

  if (subRoll > 0.28) {
    return {
      kind: "sprout",
      color: "#57cc88",
      offsetX,
      offsetY,
      rotation: rotation * 0.5,
      scale,
    };
  }

  return {
    kind: "mossTuft",
    color: "#2b734b",
    offsetX,
    offsetY,
    rotation,
    scale,
  };
}

/**
 * Populates the 2D gardenGrid array with natural soil, grass, and moss tiles.
 */
function createGardenGrid() {
  const { rows, cols } = GAME_CONFIG.grid;
  const safeStartCol = Math.min(cols - 1, Math.max(0, GAME_CONFIG.player.startCol));
  const safeStartRow = Math.min(rows - 1, Math.max(0, GAME_CONFIG.player.startRow));
  const grid = [];

  for (let row = 0; row < rows; row++) {
    const rowTiles = [];

    for (let col = 0; col < cols; col++) {
      // Smooth organic noise wave + local variation for natural garden patches
      const wave =
        Math.sin(col * 0.35 + row * 0.25) * 0.5 +
        Math.cos(col * 0.2 - row * 0.42) * 0.5;
      const localNoise = seededValue(row * 53 + col * 19);
      const blend = wave * 0.45 + localNoise * 0.55;

      let tileType = "grass";
      if (blend < 0.26) {
        tileType = "soil";
      } else if (blend > 0.62) {
        tileType = "moss";
      }

      const variant = Math.floor(seededValue(row * 101 + col * 41) * 3);

      rowTiles.push({
        row,
        col,
        tileType,
        variant,
        isCaptured: false,
        capturedAtMs: null,
        isSafe:
          row === 0 ||
          row === rows - 1 ||
          col === 0 ||
          col === cols - 1 ||
          (col === safeStartCol && row === safeStartRow),
        decor: createTileDecoration(row, col, tileType),
      });
    }

    grid.push(rowTiles);
  }

  gameState.gardenGrid = grid;
}

/**
 * Clears the full canvas before each draw pass so no trails remain.
 */
function clearCanvas() {
  const { ctx } = gameState;
  ctx.clearRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.canvasHeight);
}

/**
 * Draws the dark botanical conservatory floor, skylight glow, and garden bed frame.
 */
function drawConservatoryBackdrop() {
  const { ctx, gridBounds } = gameState;
  const { canvasWidth: width, canvasHeight: height, palette } = GAME_CONFIG;

  // Deep conservatory floor gradient
  const floorGradient = ctx.createLinearGradient(0, 0, 0, height);
  floorGradient.addColorStop(0, palette.conservatoryTop);
  floorGradient.addColorStop(1, palette.conservatoryBottom);
  ctx.fillStyle = floorGradient;
  ctx.fillRect(0, 0, width, height);

  // Soft sunlit skylight glow from the top center of the greenhouse
  const skylight = ctx.createRadialGradient(
    width / 2,
    height * 0.12,
    30,
    width / 2,
    height * 0.42,
    width * 0.62
  );
  skylight.addColorStop(0, "rgba(116, 232, 168, 0.12)");
  skylight.addColorStop(0.5, "rgba(38, 130, 82, 0.06)");
  skylight.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = skylight;
  ctx.fillRect(0, 0, width, height);

  // Subtle conservatory walkway tile lines around the outer border
  ctx.save();
  ctx.strokeStyle = "rgba(130, 220, 175, 0.05)";
  ctx.lineWidth = 1;
  for (let x = 28; x < width; x += 56) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, height);
    ctx.stroke();
  }
  ctx.restore();

  // Outer planter ledge framing the centered garden grid
  const pad = 7;
  ctx.save();
  ctx.shadowColor = palette.planterShadow;
  ctx.shadowBlur = 18;
  ctx.fillStyle = "#081c12";
  ctx.fillRect(
    gridBounds.offsetX - pad,
    gridBounds.offsetY - pad,
    gridBounds.width + pad * 2,
    gridBounds.height + pad * 2
  );
  ctx.restore();

  ctx.strokeStyle = palette.planterBorder;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(
    gridBounds.offsetX - pad + 0.5,
    gridBounds.offsetY - pad + 0.5,
    gridBounds.width + pad * 2 - 1,
    gridBounds.height + pad * 2 - 1
  );
}

/**
 * Returns the base fill color for a given tile's type and shade variant.
 * @param {object} tile
 * @returns {string}
 */
function getTileBaseColor(tile) {
  const { palette } = GAME_CONFIG;
  if (tile.tileType === "soil") {
    return palette.soilDark[tile.variant % palette.soilDark.length];
  }
  if (tile.tileType === "moss") {
    return palette.mossRich[tile.variant % palette.mossRich.length];
  }
  return palette.grassNatural[tile.variant % palette.grassNatural.length];
}

/**
 * Draws all individual garden tiles inside the centered grid.
 */
function drawGardenTiles() {
  const { ctx, gardenGrid, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;

  for (let row = 0; row < gardenGrid.length; row++) {
    for (let col = 0; col < gardenGrid[row].length; col++) {
      const tile = gardenGrid[row][col];
      const x = gridBounds.offsetX + col * tileSize;
      const y = gridBounds.offsetY + row * tileSize;

      // Base tile color
      ctx.fillStyle = getTileBaseColor(tile);
      ctx.fillRect(x, y, tileSize, tileSize);

      // Subtle checkerboard depth for crisp tile legibility
      if ((row + col) % 2 === 0) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.022)";
        ctx.fillRect(x, y, tileSize, tileSize);
      }

      // Soft top-edge highlight on each garden bed tile
      ctx.fillStyle = "rgba(180, 248, 206, 0.035)";
      ctx.fillRect(x + 1, y + 1, tileSize - 2, 2);

      // Subtle organic soil/grass specks on soil and grass tiles
      const speckSeed = row * 73 + col * 29;
      if (seededValue(speckSeed) > 0.55) {
        const sx = x + 6 + seededValue(speckSeed + 3) * (tileSize - 12);
        const sy = y + 6 + seededValue(speckSeed + 7) * (tileSize - 12);
        ctx.fillStyle =
          tile.tileType === "soil"
            ? "rgba(8, 22, 15, 0.45)"
            : "rgba(140, 235, 178, 0.08)";
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (tile.isCaptured) {
        ctx.fillStyle = "rgba(49, 194, 113, 0.24)";
        ctx.fillRect(x + 1, y + 1, tileSize - 2, tileSize - 2);

        if (tile.capturedAtMs !== null) {
          const age = gameState.loop.lastTimestamp - tile.capturedAtMs;
          const pulseDuration = 1050;
          if (age >= pulseDuration) {
            tile.capturedAtMs = null;
          } else if (age >= 0) {
            const progress = age / pulseDuration;
            const fade = 1 - progress;
            const pulse = Math.sin(progress * Math.PI);
            ctx.save();
            ctx.globalAlpha = fade;
            ctx.shadowColor = "rgba(70, 255, 158, 0.9)";
            ctx.shadowBlur = 7 + pulse * 15;
            ctx.fillStyle = `rgba(94, 255, 163, ${0.08 + pulse * 0.26})`;
            ctx.fillRect(x + 3, y + 3, tileSize - 6, tileSize - 6);
            ctx.strokeStyle = `rgba(164, 255, 198, ${0.45 + pulse * 0.5})`;
            ctx.lineWidth = 1 + pulse * 1.5;
            ctx.strokeRect(x + 3.5, y + 3.5, tileSize - 7, tileSize - 7);
            ctx.restore();
          }
        }
      }
    }
  }
}

/**
 * Draws the active garden tile, cross-fading between tiles during movement.
 * @param {number} col
 * @param {number} row
 * @param {number} opacity
 */
function drawActiveTileHighlight(col, row, opacity) {
  if (!isWithinGrid(col, row) || opacity <= 0) {
    return;
  }

  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const x = gridBounds.offsetX + col * tileSize;
  const y = gridBounds.offsetY + row * tileSize;

  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.shadowColor = "rgba(76, 227, 150, 0.5)";
  ctx.shadowBlur = 9;
  ctx.fillStyle = "rgba(52, 190, 118, 0.12)";
  ctx.fillRect(x + 3, y + 3, tileSize - 6, tileSize - 6);
  ctx.strokeStyle = "rgba(113, 244, 174, 0.62)";
  ctx.lineWidth = 1.4;
  ctx.strokeRect(x + 2.5, y + 2.5, tileSize - 5, tileSize - 5);
  ctx.restore();
}

/**
 * Draws the active tile highlight, fading it from the previous tile to the next.
 */
function drawActiveTile() {
  const { player } = gameState;
  if (!player.isMoving) {
    drawActiveTileHighlight(player.col, player.row, 1);
    return;
  }

  const progress = Math.min(1, player.moveElapsedMs / GAME_CONFIG.player.stepDurationMs);
  const easedProgress = progress * progress * (3 - 2 * progress);
  drawActiveTileHighlight(player.fromCol, player.fromRow, 1 - easedProgress);
  drawActiveTileHighlight(player.col, player.row, easedProgress);
}

/**
 * Draws a fine dashed outline to distinguish the pointer tile from the active tile.
 */
function drawHoveredTile() {
  const { ctx, gridBounds, hoveredTile } = gameState;
  if (!hoveredTile || !isWithinGrid(hoveredTile.col, hoveredTile.row)) {
    return;
  }

  const { tileSize } = GAME_CONFIG.grid;
  const x = gridBounds.offsetX + hoveredTile.col * tileSize;
  const y = gridBounds.offsetY + hoveredTile.row * tileSize;

  ctx.save();
  ctx.strokeStyle = "rgba(169, 255, 207, 0.88)";
  ctx.lineWidth = 1.4;
  ctx.setLineDash([3, 2]);
  ctx.strokeRect(x + 5.5, y + 5.5, tileSize - 11, tileSize - 11);
  ctx.restore();
}

/**
 * Draws the active capture path with a softly pulsing emerald glow.
 */
function drawCapturePath() {
  const { ctx, capturePath, gridBounds, player, loop } = gameState;
  if (
    capturePath.points.length < 2 &&
    !(capturePath.isActive && player.isMoving)
  ) {
    return;
  }

  const { tileSize } = GAME_CONFIG.grid;
  const tileCenter = ({ col, row }) => ({
    x: gridBounds.offsetX + col * tileSize + tileSize / 2,
    y: gridBounds.offsetY + row * tileSize + tileSize / 2,
  });
  const pulse = 0.88 + Math.sin(loop.lastTimestamp * 0.008) * 0.12;

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();

  const start = tileCenter(capturePath.points[0]);
  ctx.moveTo(start.x, start.y);
  for (let index = 1; index < capturePath.points.length; index++) {
    const point = tileCenter(capturePath.points[index]);
    ctx.lineTo(point.x, point.y);
  }

  if (capturePath.isActive && player.isMoving) {
    const playerX = gridBounds.offsetX + player.visualCol * tileSize + tileSize / 2;
    const playerY = gridBounds.offsetY + player.visualRow * tileSize + tileSize / 2;
    ctx.lineTo(playerX, playerY);
  } else if (capturePath.isClosed) {
    const playerX = gridBounds.offsetX + player.col * tileSize + tileSize / 2;
    const playerY = gridBounds.offsetY + player.row * tileSize + tileSize / 2;
    ctx.lineTo(playerX, playerY);
  }

  ctx.shadowColor = "rgba(63, 255, 151, 0.9)";
  ctx.shadowBlur = 11 + pulse * 7;
  ctx.strokeStyle = `rgba(51, 238, 131, ${0.42 + pulse * 0.18})`;
  ctx.lineWidth = 7;
  ctx.stroke();

  ctx.shadowBlur = 5 + pulse * 4;
  ctx.strokeStyle = `rgba(117, 255, 176, ${0.78 + pulse * 0.18})`;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws the brief closing flash after a new capture is committed.
 */
function drawCaptureCompletionEffect() {
  const { ctx, captureEffects, gridBounds } = gameState;
  if (captureEffects.startedAtMs === null || captureEffects.path.length < 2) {
    return;
  }

  const age = gameState.loop.lastTimestamp - captureEffects.startedAtMs;
  if (age >= captureEffects.durationMs) {
    captureEffects.startedAtMs = null;
    captureEffects.path = [];
    return;
  }
  if (age < 0) {
    return;
  }

  const progress = age / captureEffects.durationMs;
  const fade = 1 - progress;
  const { tileSize } = GAME_CONFIG.grid;
  const lastPoint = captureEffects.path[captureEffects.path.length - 1];
  const centerX = gridBounds.offsetX + lastPoint.col * tileSize + tileSize / 2;
  const centerY = gridBounds.offsetY + lastPoint.row * tileSize + tileSize / 2;

  ctx.save();
  ctx.globalAlpha = fade;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  for (let index = 0; index < captureEffects.path.length; index++) {
    const point = captureEffects.path[index];
    const x = gridBounds.offsetX + point.col * tileSize + tileSize / 2;
    const y = gridBounds.offsetY + point.row * tileSize + tileSize / 2;
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.shadowColor = "rgba(92, 255, 165, 0.95)";
  ctx.shadowBlur = 22;
  ctx.strokeStyle = "rgba(157, 255, 194, 0.95)";
  ctx.lineWidth = 4;
  ctx.stroke();

  const radius = 7 + progress * 18;
  const closureGlow = ctx.createRadialGradient(
    centerX,
    centerY,
    1,
    centerX,
    centerY,
    radius
  );
  closureGlow.addColorStop(0, "rgba(198, 255, 216, 0.9)");
  closureGlow.addColorStop(0.35, "rgba(96, 255, 163, 0.52)");
  closureGlow.addColorStop(1, "rgba(76, 227, 150, 0)");
  ctx.fillStyle = closureGlow;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draws clean, subtle 2D grid boundaries over the tiles and an outer border.
 */
function drawGridLines() {
  const { ctx, gridBounds } = gameState;
  const { cols, rows, tileSize } = GAME_CONFIG.grid;
  const { offsetX, offsetY, width, height } = gridBounds;

  ctx.save();
  ctx.lineWidth = 1;
  ctx.strokeStyle = GAME_CONFIG.palette.gridLineLight;

  // Vertical grid lines
  for (let col = 1; col < cols; col++) {
    const x = offsetX + col * tileSize + 0.5;
    ctx.beginPath();
    ctx.moveTo(x, offsetY);
    ctx.lineTo(x, offsetY + height);
    ctx.stroke();
  }

  // Horizontal grid lines
  for (let row = 1; row < rows; row++) {
    const y = offsetY + row * tileSize + 0.5;
    ctx.beginPath();
    ctx.moveTo(offsetX, y);
    ctx.lineTo(offsetX + width, y);
    ctx.stroke();
  }

  // Crisp outer boundary around the playable garden area
  ctx.strokeStyle = GAME_CONFIG.palette.gardenOutline;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(offsetX + 0.5, offsetY + 0.5, width - 1, height - 1);
  ctx.restore();
}

/**
 * Draws a pair of curved botanical leaves with a central vein.
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} color
 */
function drawLeafCluster(ctx, color) {
  ctx.fillStyle = color;

  // Left leaf
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.quadraticCurveTo(-7, 1, -6, -5);
  ctx.quadraticCurveTo(-1, -4, 0, 4);
  ctx.fill();

  // Right leaf
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.quadraticCurveTo(7, 0, 6, -6);
  ctx.quadraticCurveTo(1, -4, 0, 4);
  ctx.fill();

  // Delicate center highlight vein
  ctx.strokeStyle = "rgba(220, 255, 232, 0.35)";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-4, -3);
  ctx.lineTo(0, 4);
  ctx.lineTo(4.5, -4);
  ctx.stroke();
}

/**
 * Draws a small green seedling sprout.
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} color
 */
function drawSprout(ctx, color) {
  ctx.strokeStyle = "#3aa86b";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, 5);
  ctx.quadraticCurveTo(0, 0, 0, -2);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(-3, -2, 3.2, 1.8, -0.5, 0, Math.PI * 2);
  ctx.ellipse(3, -2, 3.2, 1.8, 0.5, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draws a tiny 5-petal botanical blossom with basal leaves.
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} petalColor
 * @param {string} centerColor
 */
function drawFlowerPatch(ctx, petalColor, centerColor) {
  // Small basal foliage beneath the blossom
  ctx.fillStyle = "#2b8050";
  ctx.beginPath();
  ctx.ellipse(-3.5, 3, 3.6, 1.7, -0.45, 0, Math.PI * 2);
  ctx.ellipse(3.5, 3, 3.6, 1.7, 0.45, 0, Math.PI * 2);
  ctx.fill();

  // Five delicate petals
  ctx.fillStyle = petalColor;
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5;
    const px = Math.cos(angle) * 3.1;
    const py = Math.sin(angle) * 3.1 - 1;
    ctx.beginPath();
    ctx.arc(px, py, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Golden center
  ctx.fillStyle = centerColor;
  ctx.beginPath();
  ctx.arc(0, -1, 1.7, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draws a soft rounded moss clump.
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} color
 */
function drawMossTuft(ctx, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(-2.5, 1, 2.6, 0, Math.PI * 2);
  ctx.arc(2.5, 1.2, 2.2, 0, Math.PI * 2);
  ctx.arc(0, -1, 2.8, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draws all botanical decorations stored in the gardenGrid tiles.
 */
function drawGardenDecorations() {
  const { ctx, gardenGrid, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;

  for (let row = 0; row < gardenGrid.length; row++) {
    for (let col = 0; col < gardenGrid[row].length; col++) {
      const { decor } = gardenGrid[row][col];
      if (!decor) {
        continue;
      }

      const centerX = gridBounds.offsetX + col * tileSize + tileSize / 2 + decor.offsetX;
      const centerY = gridBounds.offsetY + row * tileSize + tileSize / 2 + decor.offsetY;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(decor.rotation);
      ctx.scale(decor.scale, decor.scale);

      if (decor.kind === "flower") {
        drawFlowerPatch(ctx, decor.petals, decor.center);
      } else if (decor.kind === "leaf") {
        drawLeafCluster(ctx, decor.color);
      } else if (decor.kind === "sprout") {
        drawSprout(ctx, decor.color);
      } else if (decor.kind === "mossTuft") {
        drawMossTuft(ctx, decor.color);
      }

      ctx.restore();
    }
  }
}

/**
 * Draws subtle decorative corner ferns on the outer conservatory border.
 */
function drawCornerFoliage() {
  const { ctx } = gameState;
  const { canvasWidth: width, canvasHeight: height } = GAME_CONFIG;

  const corners = [
    { x: 14, y: 14, angle: 0.7 },
    { x: width - 14, y: 14, angle: 2.4 },
    { x: width - 14, y: height - 14, angle: -2.4 },
    { x: 14, y: height - 14, angle: -0.7 },
  ];

  for (let i = 0; i < corners.length; i++) {
    const corner = corners[i];
    ctx.save();
    ctx.translate(corner.x, corner.y);
    ctx.rotate(corner.angle);
    ctx.scale(1.4, 1.4);
    drawLeafCluster(ctx, "rgba(68, 181, 117, 0.45)");
    ctx.restore();
  }
}

/**
 * Draws a gentle edge vignette so the centered garden grid stands out cleanly.
 */
function drawConservatoryVignette() {
  const { ctx } = gameState;
  const { canvasWidth: width, canvasHeight: height } = GAME_CONFIG;

  const vignette = ctx.createRadialGradient(
    width / 2,
    height / 2,
    width * 0.34,
    width / 2,
    height / 2,
    width * 0.68
  );
  vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
  vignette.addColorStop(1, "rgba(2, 10, 6, 0.42)");

  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}

/**
 * Resets the botanical explorer at the safe bottom-left starting tile.
 */
function initPlayer() {
  const startCol = Math.min(GAME_CONFIG.grid.cols - 1, Math.max(0, GAME_CONFIG.player.startCol));
  const startRow = Math.min(GAME_CONFIG.grid.rows - 1, Math.max(0, GAME_CONFIG.player.startRow));

  gameState.player = {
    col: startCol,
    row: startRow,
    fromCol: startCol,
    fromRow: startRow,
    visualCol: startCol,
    visualRow: startRow,
    facingX: 0,
    facingY: -1,
    isMoving: false,
    moveElapsedMs: 0,
  };
}

/**
 * Checks whether a tile coordinate lies inside the garden grid bounds.
 * @param {number} col
 * @param {number} row
 * @returns {boolean}
 */
function isWithinGrid(col, row) {
  return (
    col >= 0 &&
    col < GAME_CONFIG.grid.cols &&
    row >= 0 &&
    row < GAME_CONFIG.grid.rows
  );
}

/**
 * Checks whether a garden tile is part of the initial safe area.
 * @param {number} col
 * @param {number} row
 * @returns {boolean}
 */
function isSafeGardenTile(col, row) {
  return isWithinGrid(col, row) && gameState.gardenGrid[row][col].isSafe;
}

/**
 * Starts a fresh capture path from the player's current safe tile.
 * @param {number} col
 * @param {number} row
 */
function startCapturePath(col, row) {
  gameState.capturePath.isActive = true;
  gameState.capturePath.isClosed = false;
  gameState.capturePath.points = [{ col, row }];
  gameState.capturePath.visitedTiles = new Set([`${col},${row}`]);
}

/**
 * Finds unclaimed tiles enclosed by the path using a flood fill from the open interior edge.
 * @param {Set<string>} pathTiles
 * @returns {Array<{col: number, row: number}>}
 */
function findEnclosedTiles(pathTiles) {
  const { cols, rows } = GAME_CONFIG.grid;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const queue = [];
  const addExteriorTile = (col, row) => {
    if (
      col <= 0 ||
      col >= cols - 1 ||
      row <= 0 ||
      row >= rows - 1 ||
      visited[row][col] ||
      isSafeGardenTile(col, row) ||
      pathTiles.has(`${col},${row}`)
    ) {
      return;
    }

    visited[row][col] = true;
    queue.push({ col, row });
  };

  for (let col = 1; col < cols - 1; col++) {
    addExteriorTile(col, 1);
    addExteriorTile(col, rows - 2);
  }
  for (let row = 1; row < rows - 1; row++) {
    addExteriorTile(1, row);
    addExteriorTile(cols - 2, row);
  }

  const directions = [
    { dx: 0, dy: -1 },
    { dx: 1, dy: 0 },
    { dx: 0, dy: 1 },
    { dx: -1, dy: 0 },
  ];
  for (let index = 0; index < queue.length; index++) {
    const tile = queue[index];
    for (const direction of directions) {
      addExteriorTile(tile.col + direction.dx, tile.row + direction.dy);
    }
  }

  const enclosedTiles = [];
  for (let row = 1; row < rows - 1; row++) {
    for (let col = 1; col < cols - 1; col++) {
      if (
        !visited[row][col] &&
        !isSafeGardenTile(col, row) &&
        !pathTiles.has(`${col},${row}`)
      ) {
        enclosedTiles.push({ col, row });
      }
    }
  }

  return enclosedTiles;
}

/**
 * Validates the completed route and captures its trail plus enclosed interior.
 * @param {number} endCol
 * @param {number} endRow
 * @returns {boolean} Whether any new territory was captured.
 */
function completeCapturePath(endCol, endRow) {
  const { capturePath } = gameState;
  const points = capturePath.points;
  if (
    !capturePath.isClosed ||
    points.length < 2 ||
    points.some(
      ({ col, row }) =>
        !isWithinGrid(col, row) ||
        !capturePath.visitedTiles.has(`${col},${row}`)
    ) ||
    !isSafeGardenTile(points[0].col, points[0].row) ||
    !isSafeGardenTile(endCol, endRow) ||
    capturePath.visitedTiles.size !== points.length
  ) {
    return false;
  }

  const route = points.map(({ col, row }) => ({ col, row }));
  const lastPoint = route[route.length - 1];
  if (lastPoint.col !== endCol || lastPoint.row !== endRow) {
    route.push({ col: endCol, row: endRow });
  }

  const routeKeys = route.map(({ col, row }) => `${col},${row}`);
  const uniqueRouteKeys = new Set(routeKeys);
  const closesAtStart =
    route[0].col === endCol && route[0].row === endRow;
  const uniqueRouteLength = closesAtStart ? route.length - 1 : route.length;
  if (
    route.some(({ col, row }) => !isWithinGrid(col, row)) ||
    uniqueRouteKeys.size !== uniqueRouteLength ||
    route.length < 3 ||
    route.slice(1, -1).some(({ col, row }) => isSafeGardenTile(col, row))
  ) {
    return false;
  }

  for (let index = 1; index < route.length; index++) {
    const distance =
      Math.abs(route[index].col - route[index - 1].col) +
      Math.abs(route[index].row - route[index - 1].row);
    if (distance !== 1) {
      return false;
    }
  }

  const pathTiles = new Set(routeKeys);
  const enclosedTiles = findEnclosedTiles(pathTiles);
  if (enclosedTiles.length === 0) {
    return false;
  }

  const newlyCapturedTiles = new Map();
  for (const { col, row } of [...points, ...enclosedTiles]) {
    const tile = gameState.gardenGrid[row][col];
    if (!tile.isCaptured) {
      newlyCapturedTiles.set(`${col},${row}`, tile);
    }
  }

  if (newlyCapturedTiles.size === 0) {
    return false;
  }

  const newlyCapturedCount = newlyCapturedTiles.size;
  const capturedTileCount = gameState.territory.capturedTileCount + newlyCapturedCount;
  const score = gameState.territory.score + newlyCapturedCount;
  if (!updateTerritoryHud(capturedTileCount, score)) {
    return false;
  }

  const capturedAtMs = gameState.loop.lastTimestamp;
  for (const tile of newlyCapturedTiles.values()) {
    tile.isCaptured = true;
    tile.isSafe = true;
    tile.capturedAtMs = capturedAtMs;
  }

  gameState.territory.capturedTileCount = capturedTileCount;
  gameState.territory.score = score;
  gameState.captureEffects.startedAtMs = capturedAtMs;
  gameState.captureEffects.path = route;
  return true;
}

/**
 * Updates the existing score and territory HUD values.
 * @param {number} capturedTileCount
 * @param {number} score
 * @returns {boolean} Whether both HUD values were updated.
 */
function updateTerritoryHud(capturedTileCount, score) {
  const scoreElement = document.getElementById("scoreValue");
  const territoryElement = document.getElementById("territoryValue");
  if (!scoreElement || !territoryElement) {
    console.error("Territory HUD update failed: #scoreValue or #territoryValue not found.");
    return false;
  }

  const totalTiles = GAME_CONFIG.grid.cols * GAME_CONFIG.grid.rows;
  const percentage = (capturedTileCount / totalTiles) * 100;
  const timestamp = gameState.loop.lastTimestamp;
  const currentPercentage = getAnimatedTerritoryPercentage(timestamp);
  const previousScore = gameState.territory.score;
  const scoreText = String(score);
  const currentTerritoryText = formatTerritoryPercentage(currentPercentage);
  scoreElement.textContent = scoreText;
  gameState.hud.territoryElement = territoryElement;
  gameState.hud.territoryAnimation = {
    from: currentPercentage,
    to: percentage,
    startedAtMs: timestamp,
    durationMs: gameState.hud.territoryAnimation.durationMs,
  };
  territoryElement.textContent = currentTerritoryText;

  if (score > previousScore && typeof scoreElement.animate === "function") {
    if (gameState.hud.scoreAnimation) {
      gameState.hud.scoreAnimation.cancel();
    }
    gameState.hud.scoreAnimation = scoreElement.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.3)", offset: 0.45 },
        { transform: "scale(1)" },
      ],
      { duration: 520, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }
    );
  }

  return (
    scoreElement.textContent === scoreText &&
    territoryElement.textContent === currentTerritoryText
  );
}

/**
 * Advances and displays the territory percentage animation.
 * @param {number} timestamp
 */
function updateTerritoryPercentage(timestamp) {
  const { territoryElement } = gameState.hud;
  if (!territoryElement) {
    return;
  }

  const percentage = getAnimatedTerritoryPercentage(timestamp);
  territoryElement.textContent = formatTerritoryPercentage(percentage);
}

/**
 * Returns the eased percentage at a given animation timestamp.
 * @param {number} timestamp
 * @returns {number}
 */
function getAnimatedTerritoryPercentage(timestamp) {
  const animation = gameState.hud.territoryAnimation;
  const progress = Math.min(
    1,
    Math.max(0, (timestamp - animation.startedAtMs) / animation.durationMs)
  );
  const easedProgress = 1 - (1 - progress) ** 3;
  return animation.from + (animation.to - animation.from) * easedProgress;
}

/**
 * Formats the animated territory percentage for the HUD.
 * @param {number} percentage
 * @returns {string}
 */
function formatTerritoryPercentage(percentage) {
  return percentage === 0 ? "0%" : `${percentage.toFixed(1)}%`;
}

/**
 * Clears a finished or invalid capture path so it cannot be resolved twice.
 */
function clearCapturePath() {
  const { capturePath } = gameState;
  capturePath.isActive = false;
  capturePath.isClosed = false;
  capturePath.points = [];
  capturePath.visitedTiles.clear();
}

/**
 * Records a tile reached by the player and closes the path on safe ground.
 * @param {number} col
 * @param {number} row
 */
function recordCapturePathTile(col, row) {
  const { capturePath } = gameState;
  if (!capturePath.isActive) {
    return;
  }

  const tileKey = `${col},${row}`;
  if (!capturePath.visitedTiles.has(tileKey)) {
    const lastPoint = capturePath.points[capturePath.points.length - 1];
    if (!lastPoint || lastPoint.col !== col || lastPoint.row !== row) {
      capturePath.points.push({ col, row });
    }
    capturePath.visitedTiles.add(tileKey);
  }

  if (isSafeGardenTile(col, row)) {
    capturePath.isActive = false;
    capturePath.isClosed = true;
    completeCapturePath(col, row);
    clearCapturePath();
  }
}

/**
 * Attempts to start a smooth step to an adjacent tile in the given direction.
 * @param {{dx: number, dy: number, name: string}} direction
 * @returns {boolean} True if movement began, false if blocked by grid boundary.
 */
function tryStartPlayerStep(direction) {
  const { player } = gameState;
  if (!direction || player.isMoving) {
    return false;
  }

  player.facingX = direction.dx;
  player.facingY = direction.dy;

  const nextCol = player.col + direction.dx;
  const nextRow = player.row + direction.dy;

  if (!isWithinGrid(nextCol, nextRow)) {
    return false;
  }

  const { capturePath } = gameState;
  const destinationIsSafe = isSafeGardenTile(nextCol, nextRow);
  if (
    capturePath.isActive &&
    !destinationIsSafe &&
    capturePath.visitedTiles.has(`${nextCol},${nextRow}`)
  ) {
    return false;
  }

  if (
    !capturePath.isActive &&
    isSafeGardenTile(player.col, player.row) &&
    !destinationIsSafe
  ) {
    startCapturePath(player.col, player.row);
  }

  player.fromCol = player.col;
  player.fromRow = player.row;
  player.col = nextCol;
  player.row = nextRow;
  player.isMoving = true;
  player.moveElapsedMs = 0;

  return true;
}

/**
 * Updates smooth visual interpolation between grid cells and chains held movement.
 * @param {number} deltaMs - Time elapsed since the previous frame in milliseconds.
 */
function updatePlayer(deltaMs) {
  const { player, input } = gameState;
  const stepDuration = GAME_CONFIG.player.stepDurationMs;

  if (player.isMoving) {
    player.moveElapsedMs += deltaMs;
    const progress = Math.min(1, player.moveElapsedMs / stepDuration);

    player.visualCol = player.fromCol + (player.col - player.fromCol) * progress;
    player.visualRow = player.fromRow + (player.row - player.fromRow) * progress;

    if (progress >= 1) {
      player.fromCol = player.col;
      player.fromRow = player.row;
      player.visualCol = player.col;
      player.visualRow = player.row;
      player.isMoving = false;
      player.moveElapsedMs = 0;
      recordCapturePathTile(player.col, player.row);

      if (input.queuedDirection) {
        const nextDir = input.queuedDirection;
        input.queuedDirection = null;
        tryStartPlayerStep(nextDir);
      } else if (input.heldDirections.length > 0) {
        const heldDir = input.heldDirections[input.heldDirections.length - 1];
        tryStartPlayerStep(heldDir);
      }
    }
    return;
  }

  if (input.heldDirections.length > 0) {
    const heldDir = input.heldDirections[input.heldDirections.length - 1];
    tryStartPlayerStep(heldDir);
  }
}

/**
 * Resolves a keyboard event into a movement direction, or null if unrelated.
 * @param {KeyboardEvent} event
 * @returns {{dx: number, dy: number, name: string}|null}
 */
function getDirectionFromEvent(event) {
  if (!event || typeof event.key !== "string") {
    return null;
  }
  const normalizedKey = event.key.toLowerCase();
  return DIRECTION_MAP[normalizedKey] || null;
}

/**
 * Handles keydown events for Arrow Keys and WASD movement.
 * @param {KeyboardEvent} event
 */
function handleKeyDown(event) {
  const direction = getDirectionFromEvent(event);
  if (!direction) {
    return;
  }

  if (event.key.startsWith("Arrow") && typeof event.preventDefault === "function") {
    event.preventDefault();
  }

  const { heldDirections } = gameState.input;
  const alreadyHeld = heldDirections.some((dir) => dir.name === direction.name);
  if (!alreadyHeld) {
    heldDirections.push(direction);
  }

  if (gameState.player.isMoving) {
    gameState.input.queuedDirection = direction;
  } else {
    tryStartPlayerStep(direction);
  }
}

/**
 * Handles keyup events so released keys stop chaining steps.
 * @param {KeyboardEvent} event
 */
function handleKeyUp(event) {
  const direction = getDirectionFromEvent(event);
  if (!direction) {
    return;
  }

  gameState.input.heldDirections = gameState.input.heldDirections.filter(
    (dir) => dir.name !== direction.name
  );
}

/**
 * Clears held input states if the browser window loses focus.
 */
function handleWindowBlur() {
  gameState.input.heldDirections = [];
  gameState.input.queuedDirection = null;
}

/**
 * Updates the hovered garden tile using the canvas's displayed-to-logical scale.
 * @param {PointerEvent} event
 */
function handleCanvasPointerMove(event) {
  const { canvas, gridBounds } = gameState;
  if (!canvas) {
    return;
  }

  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) {
    gameState.hoveredTile = null;
    return;
  }

  const logicalX = (event.clientX - rect.left) * (canvas.width / rect.width);
  const logicalY = (event.clientY - rect.top) * (canvas.height / rect.height);
  const { offsetX, offsetY, width, height } = gridBounds;
  if (
    logicalX < offsetX ||
    logicalX >= offsetX + width ||
    logicalY < offsetY ||
    logicalY >= offsetY + height
  ) {
    gameState.hoveredTile = null;
    return;
  }

  const { tileSize } = GAME_CONFIG.grid;
  const col = Math.floor((logicalX - offsetX) / tileSize);
  const row = Math.floor((logicalY - offsetY) / tileSize);
  gameState.hoveredTile = isWithinGrid(col, row) ? { col, row } : null;
}

/**
 * Removes the pointer highlight when the pointer leaves the canvas.
 */
function handleCanvasPointerLeave() {
  gameState.hoveredTile = null;
}

/**
 * Registers keyboard listeners once, preventing duplicate bindings.
 */
function registerInputListeners() {
  if (gameState.input.listenersRegistered) {
    return;
  }

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
  window.addEventListener("blur", handleWindowBlur);
  gameState.canvas.addEventListener("pointermove", handleCanvasPointerMove);
  gameState.canvas.addEventListener("pointerleave", handleCanvasPointerLeave);
  gameState.input.listenersRegistered = true;
}

/**
 * Draws the botanical explorer character centered inside its visual tile position.
 */
function drawPlayer() {
  const { ctx, player, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const colors = GAME_CONFIG.palette.player;

  const centerX = gridBounds.offsetX + player.visualCol * tileSize + tileSize / 2;
  const centerY = gridBounds.offsetY + player.visualRow * tileSize + tileSize / 2;

  // Gentle vertical step bounce while walking between tiles
  const stepRatio = player.isMoving
    ? Math.min(1, player.moveElapsedMs / GAME_CONFIG.player.stepDurationMs)
    : 0;
  const bobOffset = player.isMoving ? Math.sin(stepRatio * Math.PI) * 2.4 : 0;

  ctx.save();
  ctx.translate(centerX, centerY);

  // Soft emerald aura & gold locator ring centered on the tile
  const auraGlow = ctx.createRadialGradient(0, 0, 3, 0, 0, 14);
  auraGlow.addColorStop(0, colors.aura);
  auraGlow.addColorStop(1, "rgba(76, 227, 150, 0)");
  ctx.fillStyle = auraGlow;
  ctx.beginPath();
  ctx.arc(0, 0, 14, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = colors.auraBorder;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
  ctx.stroke();

  // Ground shadow beneath the explorer
  ctx.fillStyle = colors.shadow;
  ctx.beginPath();
  ctx.ellipse(0, 6.5, 7.2 - bobOffset * 0.35, 3.6 - bobOffset * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Apply walking bob and slight facing shift to character body
  const leanX = player.facingX * 1.4;
  const leanY = player.facingY * 1.2;
  ctx.translate(leanX * 0.5, -bobOffset);

  // Explorer cloak / shoulders
  ctx.fillStyle = colors.cloak;
  ctx.beginPath();
  ctx.ellipse(0, 2.8, 7.6, 5.4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = colors.cloakHighlight;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Brass planimeter compass / lantern facing indicator
  const indicatorX = player.facingX * 6.8;
  const indicatorY = player.facingY * 5.6 + 1;
  ctx.fillStyle = colors.brassAccent;
  ctx.beginPath();
  ctx.arc(indicatorX, indicatorY, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Botanical explorer wide-brimmed hat
  ctx.fillStyle = colors.hatBrim;
  ctx.beginPath();
  ctx.ellipse(0, -1.5, 8.6, 6.6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = colors.hatRim;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Forest-green hatband
  ctx.fillStyle = colors.hatBand;
  ctx.beginPath();
  ctx.ellipse(0, -2, 5.4, 4.1, 0, 0, Math.PI * 2);
  ctx.fill();

  // Woven hat crown
  ctx.fillStyle = colors.hatCrown;
  ctx.beginPath();
  ctx.ellipse(0, -2.5, 4.3, 3.3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Small emerald leaf sprig tucked into the hatband
  ctx.fillStyle = colors.sprigLeaf;
  ctx.beginPath();
  ctx.ellipse(4.4, -4.6, 3.2, 1.5, -0.6, 0, Math.PI * 2);
  ctx.fill();

  // Small directional marker at the edge of the hat brim
  ctx.save();
  ctx.translate(player.facingX * 9, player.facingY * 8.5);
  ctx.rotate(Math.atan2(player.facingY, player.facingX));
  ctx.fillStyle = "rgba(222, 255, 233, 0.92)";
  ctx.strokeStyle = "rgba(8, 45, 27, 0.85)";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(3, 0);
  ctx.lineTo(-2.2, -2.1);
  ctx.lineTo(-2.2, 2.1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

/**
 * Clears and redraws the complete greenhouse garden scene cleanly.
 */
function renderScene() {
  if (!gameState.initialized || !gameState.ctx) {
    return;
  }

  clearCanvas();
  drawConservatoryBackdrop();
  drawGardenTiles();
  drawActiveTile();
  drawGridLines();
  drawGardenDecorations();
  drawCapturePath();
  drawCaptureCompletionEffect();
  drawHoveredTile();
  drawPlayer();
  drawCornerFoliage();
  drawConservatoryVignette();
}

/**
 * Main animation loop updating smooth player movement and redrawing cleanly.
 * @param {number} timestamp
 */
function gameLoop(timestamp) {
  if (!gameState.initialized) {
    return;
  }

  if (gameState.loop.lastTimestamp === 0) {
    gameState.loop.lastTimestamp = timestamp;
  }

  // Clamp delta time so tab-switching never causes huge movement jumps
  const deltaMs = Math.min(50, Math.max(0, timestamp - gameState.loop.lastTimestamp));
  gameState.loop.lastTimestamp = timestamp;

  updatePlayer(deltaMs);
  updateTerritoryPercentage(timestamp);
  renderScene();

  gameState.loop.animationFrameId = window.requestAnimationFrame(gameLoop);
}

/**
 * Starts the requestAnimationFrame loop cleanly without duplicating loops.
 */
function startGameLoop() {
  if (gameState.loop.animationFrameId !== null) {
    window.cancelAnimationFrame(gameState.loop.animationFrameId);
  }
  gameState.loop.lastTimestamp = 0;
  gameState.loop.animationFrameId = window.requestAnimationFrame(gameLoop);
}

/**
 * Initializes the 900x560 canvas, builds the 2D grid, places the player, and starts rendering.
 */
function initGame() {
  const canvas = document.getElementById(GAME_CONFIG.canvasId);
  if (!canvas) {
    console.error("Initialization failed: #gameCanvas element not found.");
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    console.error("Initialization failed: 2D rendering context unavailable.");
    return;
  }

  canvas.width = GAME_CONFIG.canvasWidth;
  canvas.height = GAME_CONFIG.canvasHeight;

  gameState.canvas = canvas;
  gameState.ctx = ctx;
  gameState.initialized = true;

  calculateGridBounds();
  createGardenGrid();
  clearCapturePath();
  gameState.territory.capturedTileCount = 0;
  gameState.territory.score = 0;
  gameState.captureEffects.startedAtMs = null;
  gameState.captureEffects.path = [];
  gameState.hud.territoryAnimation = {
    from: 0,
    to: 0,
    startedAtMs: gameState.loop.lastTimestamp,
    durationMs: gameState.hud.territoryAnimation.durationMs,
  };
  updateTerritoryHud(0, 0);
  initPlayer();
  registerInputListeners();
  renderScene();
  startGameLoop();
}

window.addEventListener("DOMContentLoaded", initGame);
