"use strict";

/* ==========================================================================
   Herbarium Planimeter - Core Initialization (Phase 1, Step 1)
   ========================================================================== */

const GAME_CONFIG = {
  title: "HERBARIUM PLANIMETER",
  logicalWidth: 1280,
  logicalHeight: 720,
  colors: {
    backdropCenter: "#123828",
    backdropEdge: "#06130d",
    frameStroke: "rgba(130, 220, 175, 0.25)",
    titleText: "#e8f7ee",
    subtitleText: "#8fd4b0",
  },
};

const appState = {
  canvas: null,
  ctx: null,
  initialized: false,
};

/**
 * Draws a minimal botanical backdrop on the canvas to verify initialization.
 */
function renderInitialCanvas() {
  const { ctx } = appState;
  const { logicalWidth: width, logicalHeight: height, colors } = GAME_CONFIG;

  const gradient = ctx.createRadialGradient(
    width / 2,
    height / 2,
    60,
    width / 2,
    height / 2,
    width * 0.65
  );
  gradient.addColorStop(0, colors.backdropCenter);
  gradient.addColorStop(1, colors.backdropEdge);

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Subtle inner conservatory border
  ctx.strokeStyle = colors.frameStroke;
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, width - 48, height - 48);

  // Minimal initialization title
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = colors.titleText;
  ctx.font = "600 42px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText(GAME_CONFIG.title, width / 2, height / 2 - 18);

  ctx.fillStyle = colors.subtitleText;
  ctx.font = "400 18px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("Project Initialized — Canvas Ready", width / 2, height / 2 + 28);
}

/**
 * Initializes the canvas reference, 2D context, and renders the initial view.
 */
function initProject() {
  const canvas = document.getElementById("gameCanvas");
  if (!canvas) {
    console.error("Initialization failed: #gameCanvas element not found.");
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    console.error("Initialization failed: 2D rendering context unavailable.");
    return;
  }

  canvas.width = GAME_CONFIG.logicalWidth;
  canvas.height = GAME_CONFIG.logicalHeight;

  appState.canvas = canvas;
  appState.ctx = ctx;
  appState.initialized = true;

  renderInitialCanvas();
}

window.addEventListener("DOMContentLoaded", initProject);
