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
  guards: [
    {
      name: "Fern Warden",
      theme: "fern",
      patrolWaypoints: [
        { col: 7, row: 0, pauseMs: 420 },
        { col: 7, row: 4, pauseMs: 480 },
        { col: 13, row: 4 },
        { col: 13, row: 1, pauseMs: 320 },
        { col: 19, row: 1 },
        { col: 19, row: 6, pauseMs: 540 },
        { col: 27, row: 6 },
        { col: 27, row: 10, pauseMs: 300 },
        { col: 21, row: 10 },
        { col: 21, row: 14, pauseMs: 500 },
        { col: 28, row: 14 },
        { col: 28, row: 17, pauseMs: 360 },
        { col: 22, row: 17 },
        { col: 22, row: 15, pauseMs: 300 },
        { col: 15, row: 15 },
        { col: 15, row: 17, pauseMs: 460 },
        { col: 7, row: 17 },
        { col: 7, row: 12, pauseMs: 520 },
        { col: 1, row: 12 },
        { col: 1, row: 6, pauseMs: 340 },
        { col: 7, row: 6 },
      ],
      patrolStepDurationMs: 470,
      idlePhase: 0,
      appearance: {
        body: "#774b2b",
        bodyHighlight: "#b47a3f",
        hat: "#397d4f",
        hatHighlight: "#79bd69",
        accent: "#d7bc72",
        eyes: "#f4e4b7",
      },
    },
    {
      name: "Camellia Keeper",
      theme: "camellia",
      patrolWaypoints: [
        { col: 22, row: 17, pauseMs: 380 },
        { col: 22, row: 13, pauseMs: 400 },
        { col: 17, row: 13 },
        { col: 17, row: 9, pauseMs: 560 },
        { col: 11, row: 9 },
        { col: 11, row: 5, pauseMs: 320 },
        { col: 17, row: 5 },
        { col: 17, row: 2, pauseMs: 500 },
        { col: 23, row: 2 },
        { col: 23, row: 7, pauseMs: 360 },
        { col: 28, row: 7 },
        { col: 28, row: 11, pauseMs: 520 },
        { col: 23, row: 11 },
        { col: 23, row: 15, pauseMs: 300 },
        { col: 28, row: 15 },
        { col: 28, row: 17, pauseMs: 440 },
      ],
      patrolStepDurationMs: 530,
      idlePhase: Math.PI,
      appearance: {
        body: "#4b536e",
        bodyHighlight: "#858eb0",
        hat: "#a84d69",
        hatHighlight: "#e49aa4",
        accent: "#f1d59a",
        eyes: "#fff0de",
      },
    },
  ],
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

const LEVEL_CONFIG = [
  {
    id: "sunrise-garden",
    name: "LEVEL 1 - SUNRISE GARDEN",
    description: "A peaceful first survey: reclaim 20% of the garden and learn the paths.",
    territoryTarget: 20,
    guardSpeedMultiplier: 0.68,
  },
  {
    id: "enchanted-garden",
    name: "LEVEL 2 - ENCHANTED GARDEN",
    description: "Gather enchanted blooms, weave around root stones, and claim 30% of the garden.",
    territoryTarget: 30,
    guardSpeedMultiplier: 0.78,
    theme: "enchanted",
  },
  {
    id: "lost-tree-spirits",
    name: "LEVEL 3 - THE LOST TREE SPIRITS",
    description: "Find three magical seeds and press E beside each ancient tree to restore the forest.",
    territoryTarget: 100,
    guardSpeedMultiplier: 0.88,
    theme: "autumn",
  },
  {
    id: "lost-water-kingdom",
    name: "LEVEL 4 - THE LOST WATER KINGDOM",
    description: "Explore a tropical island, recover four water crystals, and restore three ancient gates.",
    territoryTarget: 100,
    guardSpeedMultiplier: 0.98,
    theme: "island",
  },
  {
    id: "eternal-botanical-kingdom",
    name: "LEVEL 5 - THE SECRET GARDEN MYSTERY",
    description: "Find three hidden keys, remember the flower song, and restore the secret garden fountain.",
    territoryTarget: 100,
    guardSpeedMultiplier: 0.72,
    theme: "eternal",
  },
];

const PROGRESS_STORAGE_KEY = "herbariumPlanimeter.progress.v1";
const WORLD_MAP_LEVELS = [
  { id: "sunrise-garden", title: "SUNRISE GARDEN", symbol: "☼", region: "The Dawn Meadow" },
  { id: "enchanted-garden", title: "ENCHANTED GARDEN", symbol: "✧", region: "Moonbloom Hollow" },
  { id: "lost-tree-spirits", title: "LOST TREE SPIRITS", symbol: "♧", region: "Amberwood Forest" },
  { id: "lost-water-kingdom", title: "LOST WATER KINGDOM", symbol: "≈", region: "Tideglass Isles" },
  { id: "eternal-botanical-kingdom", title: "THE SECRET GARDEN MYSTERY", symbol: "✿", region: "The Hidden Conservatory" },
];

const ETERNAL_FLOWER_COLORS = [
  { petals: "#c89089", center: "#d8c29a" },
  { petals: "#d4b8aa", center: "#b69b70" },
  { petals: "#a9b49a", center: "#d1bd8e" },
  { petals: "#c6ad7d", center: "#827857" },
];

const ETERNAL_LEAF_COLORS = ["#536b4d", "#71805d", "#899174", "#65745a"];
const SECRET_GARDEN_KEYS = [
  { col: 6, row: 3, name: "Rose Key" },
  { col: 25, row: 3, name: "Willow Key" },
  { col: 4, row: 13, name: "Sage Key" },
];
const SECRET_GARDEN_PUZZLE = {
  station: { col: 14, row: 8 },
  flowers: [
    { col: 12, row: 7, color: "#c88f91" },
    { col: 13, row: 7, color: "#d5b68f" },
    { col: 14, row: 7, color: "#9daa87" },
    { col: 15, row: 7, color: "#d9cdb2" },
  ],
  sequence: [0, 2, 1, 3],
};
const SECRET_GARDEN_FOUNTAIN = { col: 26, row: 9 };
const SECRET_GARDEN_MAZE_TILES = new Set([
  "23,9", "23,10", "23,11", "23,13", "23,14",
  "24,11", "25,11", "27,11",
  "26,13", "26,14",
]);

const FLOWER_LOCATIONS = [
  { col: 4, row: 3, name: "Primrose", magicalName: "Moonbloom", points: 100 },
  { col: 10, row: 7, name: "Bluebell", magicalName: "Starpetal", points: 100 },
  { col: 14, row: 11, name: "Camellia", magicalName: "Wispflower", points: 100 },
  { col: 25, row: 4, name: "Marigold", magicalName: "Dreamblossom", points: 100 },
  { col: 25, row: 9, name: "Iris", magicalName: "Moonbloom", points: 100 },
  { col: 3, row: 15, name: "Daisy", magicalName: "Starpetal", points: 100 },
  { col: 4, row: 2, name: "Camellia", magicalName: "Wispflower", points: 100 },
  { col: 27, row: 13, name: "Primrose", magicalName: "Dreamblossom", points: 100 },
];

const ENCHANTED_OBSTACLE_TILES = new Set([
  "4,8",
  "14,7",
  "4,10",
  "9,14",
]);

const FOREST_SEED_LOCATIONS = [
  { col: 3, row: 12, name: "Amber Seed" },
  { col: 26, row: 12, name: "Sunseed" },
  { col: 15, row: 2, name: "Spirit Seed" },
];

const FOREST_TREES = [
  { col: 5, row: 4, name: "The Emberheart", restored: false, restoredAtMs: null },
  { col: 23, row: 4, name: "The Golden Bough", restored: false, restoredAtMs: null },
  { col: 15, row: 13, name: "The Hollow Elder", restored: false, restoredAtMs: null },
];

const FOREST_BRIDGES = [6, 15, 24];
const FOREST_RIVER_HALF_WIDTH = 21;
const FOREST_BRIDGE_WIDTH = 30;
const FOREST_BRIDGE_HEIGHT = 70;
const FOREST_DECORATIVE_TREES = [
  { col: 2, row: 3, shade: "#a84d35" },
  { col: 11, row: 5, shade: "#d18c43" },
  { col: 27, row: 3, shade: "#b65a3b" },
  { col: 3, row: 6, shade: "#c89d50" },
  { col: 10, row: 16, shade: "#9b6438" },
  { col: 27, row: 16, shade: "#cf9148" },
];
const FOREST_OBSTACLE_TILES = new Set([
  "2,7",
  "11,2",
  "27,6",
  "26,14",
  "8,5",
  "9,5",
  "19,4",
  "20,4",
  "8,13",
  "9,13",
  "21,14",
  "22,14",
  ...FOREST_DECORATIVE_TREES.map(({ col, row }) => `${col},${row}`),
  ...FOREST_TREES.map(({ col, row }) => `${col},${row}`),
]);

const FOREST_CREATURE_ROUTES = [
  [
    { col: 10, row: 14 },
    { col: 11, row: 14 },
    { col: 11, row: 15 },
    { col: 10, row: 15 },
  ],
  [
    { col: 24, row: 5 },
    { col: 25, row: 5 },
    { col: 25, row: 6 },
    { col: 24, row: 6 },
  ],
];

const ISLAND_CRYSTAL_LOCATIONS = [
  { col: 3, row: 3, name: "Sunstone Crystal", color: "#ffd86d" },
  { col: 26, row: 3, name: "Tideglass Crystal", color: "#79f2e3" },
  { col: 3, row: 14, name: "Coralheart Crystal", color: "#ff9d8b" },
  { col: 26, row: 14, name: "Moonwater Crystal", color: "#a7d8ff" },
];

const ISLAND_GATE_CONFIG = [
  { name: "Coral Gate", col: 10, consoleCol: 10, consoleRow: 7 },
  { name: "Tide Gate", col: 15, consoleCol: 15, consoleRow: 7 },
  { name: "Pearl Gate", col: 20, consoleCol: 20, consoleRow: 7 },
];

const ISLAND_FIXED_BRIDGES = [5, 25];
const ISLAND_RIVER_HALF_WIDTH = 21;
const ISLAND_BRIDGE_WIDTH = 30;
const ISLAND_BRIDGE_HEIGHT = 70;
const ISLAND_PONDS = [
  { col: 8, row: 4, radiusX: 1.7, radiusY: 1.05, stones: [7, 8, 9] },
  { col: 22, row: 13, radiusX: 1.7, radiusY: 1.05, stones: [21, 22, 23] },
];
const ISLAND_STEPPING_STONES = new Set([
  ...ISLAND_PONDS.flatMap((pond) => pond.stones.map((col) => `${col},${pond.row}`)),
]);
const ISLAND_PALMS = [
  { col: 7, row: 2, frond: "#49b985" },
  { col: 8, row: 2, frond: "#65c98f" },
  { col: 22, row: 2, frond: "#47a77d" },
  { col: 23, row: 2, frond: "#73c17e" },
  { col: 7, row: 6, frond: "#59b77e" },
  { col: 24, row: 6, frond: "#4ca982" },
  { col: 8, row: 12, frond: "#58b683" },
  { col: 21, row: 12, frond: "#6ac391" },
  { col: 6, row: 15, frond: "#49a878" },
  { col: 23, row: 15, frond: "#70bf7d" },
];
const ISLAND_RUINS = [
  { col: 3, row: 7 },
  { col: 27, row: 7 },
  { col: 4, row: 12 },
  { col: 25, row: 12 },
];
const ISLAND_SCENERY_OBSTACLES = new Set([
  ...ISLAND_PALMS.map(({ col, row }) => `${col},${row}`),
  ...ISLAND_RUINS.map(({ col, row }) => `${col},${row}`),
  "13,4",
  "14,4",
  "15,4",
  "16,4",
  "17,4",
  "13,5",
  "14,5",
  "15,5",
  "16,5",
  "17,5",
]);
const ISLAND_CREATURE_ROUTES = [
  [
    { col: 8, row: 11 },
    { col: 9, row: 11 },
    { col: 9, row: 12 },
    { col: 8, row: 12 },
  ],
  [
    { col: 20, row: 3 },
    { col: 21, row: 3 },
    { col: 21, row: 4 },
    { col: 20, row: 4 },
  ],
];
const ISLAND_GUARD_ROUTES = [
  [
    { col: 9, row: 2, pauseMs: 260 },
    { col: 12, row: 2 },
    { col: 12, row: 6, pauseMs: 320 },
    { col: 9, row: 6 },
  ],
  [
    { col: 16, row: 12, pauseMs: 260 },
    { col: 19, row: 12 },
    { col: 19, row: 16, pauseMs: 320 },
    { col: 16, row: 16 },
  ],
];

const TOTAL_CAPTURABLE_TILES =
  (GAME_CONFIG.grid.cols - 2) * (GAME_CONFIG.grid.rows - 2);

function getTerritoryTargetCount() {
  const level = LEVEL_CONFIG[gameState.currentLevel - 1];
  return Math.ceil((TOTAL_CAPTURABLE_TILES * level.territoryTarget) / 100);
}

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
  isGameStarted: false,
  isGameOver: false,
  isLevelComplete: false,
  currentLevel: 1,
  progress: {
    unlockedLevel: 1,
    completedLevelIds: [],
    hasProgress: false,
    mapReturnToGame: false,
    confirmationReturnToMap: false,
    confirmationReturnToGame: false,
  },
  gridBounds: {
    offsetX: 0,
    offsetY: 0,
    width: 0,
    height: 0,
  },
  gardenGrid: [],
  guards: [],
  flowers: [],
  flowerCollection: {
    collectedCount: 0,
    effects: [],
    notice: null,
    announcementElement: null,
  },
  forestAdventure: {
    seeds: [],
    seedsCollected: 0,
    seedsAvailable: 0,
    trees: [],
    creatures: [],
    effects: [],
    prompt: null,
    announcementElement: null,
    notice: null,
  },
  islandAdventure: {
    crystals: [],
    crystalsCollected: 0,
    gates: [],
    creatures: [],
    effects: [],
    notice: null,
    announcementElement: null,
    activeGateIndex: null,
    selectedPipeIndex: 0,
    templeRestorationStartedAtMs: null,
    templeRestored: false,
  },
  secretGarden: {
    keys: [],
    keysCollected: 0,
    puzzle: {
      active: false,
      solved: false,
      failed: false,
      isPlaying: false,
      acceptingInput: false,
      sequenceIndex: 0,
      flashIndex: null,
      nextFlashAtMs: 0,
      input: [],
    },
    fountainRestorationStartedAtMs: null,
    fountainRestored: false,
    fountainRestoredAtMs: null,
    effects: [],
    notice: null,
    announcementElement: null,
  },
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
    territoryProgress: null,
    territoryProgressFill: null,
    territoryProgressValue: null,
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

function isEnchantedGarden() {
  return LEVEL_CONFIG[gameState.currentLevel - 1].theme === "enchanted";
}

function isAutumnForest() {
  return LEVEL_CONFIG[gameState.currentLevel - 1].theme === "autumn";
}

function isIslandAdventure() {
  return LEVEL_CONFIG[gameState.currentLevel - 1].theme === "island";
}

function isEternalKingdom() {
  return LEVEL_CONFIG[gameState.currentLevel - 1].theme === "eternal";
}

function isSecretGarden() {
  return gameState.currentLevel === 5;
}

function getLevelId(levelNumber) {
  return LEVEL_CONFIG[levelNumber - 1]?.id ?? null;
}

function getSavedProgress() {
  try {
    const saved = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (saved === null) {
      return false;
    }

    const data = JSON.parse(saved);
    const validIds = new Set(LEVEL_CONFIG.map((level) => level.id));
    if (
      !data ||
      data.version !== 1 ||
      !Number.isInteger(data.unlockedLevel) ||
      data.unlockedLevel < 1 ||
      data.unlockedLevel > LEVEL_CONFIG.length ||
      !Number.isFinite(data.score) ||
      data.score < 0 ||
      !Array.isArray(data.completedLevelIds) ||
      data.completedLevelIds.some((id) => !validIds.has(id))
    ) {
      console.warn("Saved game progress is invalid; starting with safe default progress.");
      return false;
    }

    const impliedUnlockedLevel = data.completedLevelIds.reduce(
      (highest, id) =>
        Math.max(highest, LEVEL_CONFIG.findIndex((level) => level.id === id) + 2),
      1
    );
    gameState.progress.unlockedLevel = Math.max(
      data.unlockedLevel,
      Math.min(LEVEL_CONFIG.length, impliedUnlockedLevel)
    );
    gameState.progress.completedLevelIds = [...new Set(data.completedLevelIds)];
    gameState.progress.hasProgress = true;
    gameState.territory.score = Math.floor(data.score);
    gameState.currentLevel = getContinueLevel();
    return true;
  } catch (error) {
    console.error("Could not read saved game progress.", error);
    return false;
  }
}

function saveProgress(score = gameState.territory.score) {
  try {
    window.localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify({
        version: 1,
        unlockedLevel: gameState.progress.unlockedLevel,
        completedLevelIds: gameState.progress.completedLevelIds,
        score: Math.max(0, Math.floor(score)),
      })
    );
    gameState.progress.hasProgress = true;
    updateContinueButton();
    return true;
  } catch (error) {
    console.error("Could not save game progress.", error);
    return false;
  }
}

function getContinueLevel() {
  for (let levelNumber = 1; levelNumber <= gameState.progress.unlockedLevel; levelNumber += 1) {
    if (!gameState.progress.completedLevelIds.includes(getLevelId(levelNumber))) {
      return levelNumber;
    }
  }
  return Math.min(gameState.progress.unlockedLevel, LEVEL_CONFIG.length);
}

function updateContinueButton() {
  const button = document.getElementById("menuContinueBtn");
  if (button) {
    button.disabled = !gameState.progress.hasProgress;
  }
}

function showMainMenu() {
  gameState.isGameStarted = false;
  gameState.progress.mapReturnToGame = false;
  hideWorldMap();
  hideNewGameConfirmation();
  hideLevelIntroOverlay();
  hideLevelCompleteOverlay();
  hideGameOverOverlay();
  const menu = document.getElementById("mainMenuOverlay");
  if (!menu) {
    console.error("Main menu display failed: #mainMenuOverlay element not found.");
    return;
  }
  updateContinueButton();
  menu.hidden = false;
  document.getElementById("menuPlayBtn")?.focus();
}

function showWorldMap(returnToGame = false) {
  const map = document.getElementById("worldMapOverlay");
  if (!map) {
    console.error("World map display failed: #worldMapOverlay element not found.");
    return;
  }
  gameState.progress.mapReturnToGame =
    returnToGame && gameState.isGameStarted && !gameState.isLevelComplete && !gameState.isGameOver;
  if (gameState.progress.mapReturnToGame) {
    gameState.isGameStarted = false;
  }
  hideMainMenu();
  hideNewGameConfirmation();
  hideLevelIntroOverlay();
  hideLevelCompleteOverlay();
  hideGameOverOverlay();
  updateWorldMap();
  const returnButton = document.getElementById("mapReturnBtn");
  if (returnButton) {
    returnButton.hidden = !gameState.progress.mapReturnToGame;
  }
  map.hidden = false;
  document.getElementById("mapReturnBtn")?.focus();
}

function updateWorldMap() {
  const map = document.getElementById("worldMapLocations");
  if (!map) {
    console.error("World map update failed: #worldMapLocations element not found.");
    return;
  }

  map.querySelectorAll("[data-level-id]").forEach((button) => {
    const levelNumber = LEVEL_CONFIG.findIndex((level) => level.id === button.dataset.levelId) + 1;
    const completed = gameState.progress.completedLevelIds.includes(button.dataset.levelId);
    const unlocked = levelNumber > 0 && levelNumber <= gameState.progress.unlockedLevel;
    const state = completed ? "completed" : unlocked ? "unlocked" : "locked";
    button.dataset.state = state;
    button.dataset.current = String(levelNumber === gameState.currentLevel);
    button.disabled = !unlocked;
    const status = button.querySelector(".map-location-status");
    const action = button.querySelector(".map-location-action");
    if (status) {
      status.textContent = completed ? "★" : unlocked ? "OPEN" : "🔒";
    }
    if (action) {
      action.textContent = completed ? "REPLAY" : unlocked ? "EXPLORE" : "LOCKED";
    }
    button.setAttribute(
      "aria-label",
      `${WORLD_MAP_LEVELS[levelNumber - 1]?.title || "Unknown region"}, ${state}`
    );
  });

  const continueButton = document.getElementById("mapContinueBtn");
  if (continueButton) {
    continueButton.hidden = !gameState.progress.hasProgress;
    continueButton.textContent = `CONTINUE · LEVEL ${getContinueLevel()}`;
  }
  const score = document.getElementById("worldMapScore");
  if (score) {
    score.textContent = String(gameState.territory.score);
  }
  updateContinueButton();
}

function startSelectedLevel(levelNumber) {
  const levelId = getLevelId(levelNumber);
  if (
    !levelId ||
    (levelNumber > gameState.progress.unlockedLevel &&
      !gameState.progress.completedLevelIds.includes(levelId))
  ) {
    return false;
  }

  gameState.currentLevel = levelNumber;
  gameState.isGameStarted = false;
  gameState.isGameOver = false;
  gameState.isLevelComplete = false;
  gameState.progress.mapReturnToGame = false;
  hideMainMenu();
  hideWorldMap();
  hideNewGameConfirmation();
  restartCurrentLevel(true);
  saveProgress();
  showLevelIntroOverlay();
  return true;
}

function continueAdventure() {
  startSelectedLevel(getContinueLevel());
}

function hideMainMenu() {
  const menu = document.getElementById("mainMenuOverlay");
  if (menu) {
    menu.hidden = true;
  }
}

function hideWorldMap() {
  const map = document.getElementById("worldMapOverlay");
  if (map) {
    map.hidden = true;
  }
}

function showNewGameConfirmation() {
  const confirmation = document.getElementById("newGameConfirmOverlay");
  if (!confirmation) {
    console.error("New game confirmation failed: #newGameConfirmOverlay element not found.");
    return;
  }
  const message = document.getElementById("newGameConfirmMessage");
  if (message) {
    message.textContent = gameState.progress.hasProgress
      ? "Starting over will clear your completed gardens, unlocks, and saved score."
      : "Begin a new botanical adventure from the Sunrise Garden?";
  }
  gameState.progress.confirmationReturnToMap =
    !document.getElementById("worldMapOverlay")?.hidden;
  gameState.progress.confirmationReturnToGame = gameState.progress.mapReturnToGame;
  hideMainMenu();
  hideWorldMap();
  confirmation.hidden = false;
  document.getElementById("confirmNewGameBtn")?.focus();
}

function hideNewGameConfirmation() {
  const confirmation = document.getElementById("newGameConfirmOverlay");
  if (confirmation) {
    confirmation.hidden = true;
  }
}

function cancelNewGameConfirmation() {
  const returnToMap = gameState.progress.confirmationReturnToMap;
  const returnToGame = gameState.progress.confirmationReturnToGame;
  gameState.progress.confirmationReturnToMap = false;
  gameState.progress.confirmationReturnToGame = false;
  hideNewGameConfirmation();
  if (returnToMap) {
    showWorldMap();
    gameState.progress.mapReturnToGame = returnToGame;
    const returnButton = document.getElementById("mapReturnBtn");
    if (returnButton) {
      returnButton.hidden = !returnToGame;
    }
  } else {
    showMainMenu();
  }
}

function returnFromWorldMap() {
  if (gameState.progress.mapReturnToGame) {
    gameState.progress.mapReturnToGame = false;
    gameState.isGameStarted = true;
    hideWorldMap();
    renderScene();
    gameState.canvas.focus();
    return;
  }
  showMainMenu();
}

function updateLevelTheme() {
  const viewport = document.querySelector(".game-viewport");
  if (!viewport) {
    console.error("Level theme update failed: .game-viewport element not found.");
    return;
  }
  viewport.dataset.theme = isIslandAdventure()
    ? "island"
    : isAutumnForest()
      ? "autumn"
      : isEnchantedGarden()
        ? "enchanted"
        : isEternalKingdom()
          ? "eternal"
          : "conservatory";
}

function getForestRiverCenterY(x) {
  const { offsetX, offsetY } = gameState.gridBounds;
  const { tileSize } = GAME_CONFIG.grid;
  const baseY = offsetY + 9 * tileSize + tileSize / 2;
  return baseY + Math.sin((x - offsetX) / 91 + 0.4) * 10 + Math.sin(x / 57) * 3;
}

function isForestObstacle(col, row) {
  if (FOREST_OBSTACLE_TILES.has(`${col},${row}`)) {
    return true;
  }

  const { offsetX, offsetY } = gameState.gridBounds;
  const { tileSize } = GAME_CONFIG.grid;
  const centerX = offsetX + col * tileSize + tileSize / 2;
  const centerY = offsetY + row * tileSize + tileSize / 2;
  const onBridge = FOREST_BRIDGES.some((bridgeCol) => {
    const bridgeX = offsetX + bridgeCol * tileSize + tileSize / 2;
    return (
      Math.abs(centerX - bridgeX) <= FOREST_BRIDGE_WIDTH / 2 &&
      Math.abs(centerY - getForestRiverCenterY(bridgeX)) <= FOREST_BRIDGE_HEIGHT / 2
    );
  });

  return (
    Math.abs(centerY - getForestRiverCenterY(centerX)) <=
      FOREST_RIVER_HALF_WIDTH &&
    !onBridge
  );
}

function getIslandRiverCenterY(x) {
  const { offsetX, offsetY } = gameState.gridBounds;
  const { tileSize } = GAME_CONFIG.grid;
  const baseY = offsetY + 9 * tileSize + tileSize / 2;
  return baseY + Math.sin((x - offsetX) / 103 + 0.75) * 9 + Math.sin(x / 63) * 3;
}

function isIslandObstacle(col, row) {
  if (col === 15 && row === 6 && !isIslandTempleUnlocked()) {
    return true;
  }
  if (ISLAND_SCENERY_OBSTACLES.has(`${col},${row}`)) {
    return true;
  }

  const { offsetX, offsetY } = gameState.gridBounds;
  const { tileSize } = GAME_CONFIG.grid;
  const centerX = offsetX + col * tileSize + tileSize / 2;
  const centerY = offsetY + row * tileSize + tileSize / 2;
  const onStone = ISLAND_STEPPING_STONES.has(`${col},${row}`);
  const inPond = ISLAND_PONDS.some((pond) => {
    const pondX = offsetX + pond.col * tileSize + tileSize / 2;
    const pondY = offsetY + pond.row * tileSize + tileSize / 2;
    const distanceX = (centerX - pondX) / (pond.radiusX * tileSize);
    const distanceY = (centerY - pondY) / (pond.radiusY * tileSize);
    return distanceX * distanceX + distanceY * distanceY <= 1;
  });
  if (inPond && !onStone) {
    return true;
  }

  const onBridge = [
    ...ISLAND_FIXED_BRIDGES,
    ...gameState.islandAdventure.gates
      .filter((gate) => gate.activated)
      .map((gate) => gate.col),
  ].some((bridgeCol) => {
    const bridgeX = offsetX + bridgeCol * tileSize + tileSize / 2;
    return (
      Math.abs(centerX - bridgeX) <= ISLAND_BRIDGE_WIDTH / 2 &&
      Math.abs(centerY - getIslandRiverCenterY(bridgeX)) <= ISLAND_BRIDGE_HEIGHT / 2
    );
  });

  return (
    Math.abs(centerY - getIslandRiverCenterY(centerX)) <= ISLAND_RIVER_HALF_WIDTH &&
    !onBridge
  );
}

function isIslandTempleUnlocked() {
  return (
    gameState.islandAdventure.crystalsCollected === ISLAND_CRYSTAL_LOCATIONS.length &&
    gameState.islandAdventure.gates.length === ISLAND_GATE_CONFIG.length &&
    gameState.islandAdventure.gates.every((gate) => gate.activated)
  );
}

function refreshIslandObstacleGrid() {
  if (!isIslandAdventure()) {
    return;
  }
  for (const row of gameState.gardenGrid) {
    for (const tile of row) {
      tile.isObstacle = isIslandObstacle(tile.col, tile.row);
    }
  }
}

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
  if (roll < (isEternalKingdom() ? 0.65 : 0.44)) {
    return null;
  }

  const subRoll = seededValue(seedBase + 13);
  const offsetX = (seededValue(seedBase + 21) - 0.5) * 8;
  const offsetY = (seededValue(seedBase + 29) - 0.5) * 8;
  const rotation = (seededValue(seedBase + 37) - 0.5) * 0.9;
  const scale = 0.85 + seededValue(seedBase + 43) * 0.32;

  if (isEternalKingdom()) {
    if (subRoll < 0.2) {
      return {
        kind: "bush",
        shade: seededValue(seedBase + 49),
        offsetX,
        offsetY,
        rotation: rotation * 0.35,
        scale: scale * 1.05,
      };
    }
    if (subRoll < 0.31) {
      return {
        kind: "tree",
        shade: seededValue(seedBase + 50),
        offsetX,
        offsetY,
        rotation: rotation * 0.2,
        scale: scale * 0.95,
      };
    }
    if (subRoll < 0.43) {
      return {
        kind: "rock",
        shade: seededValue(seedBase + 48),
        offsetX,
        offsetY,
        rotation: rotation * 0.25,
        scale,
      };
    }
    if (subRoll < 0.57 && tileType === "moss") {
      const flower = ETERNAL_FLOWER_COLORS[
        Math.floor(seededValue(seedBase + 51) * ETERNAL_FLOWER_COLORS.length)
      ];
      return {
        kind: "flower",
        ...flower,
        offsetX,
        offsetY,
        rotation,
        scale,
      };
    }
    if (subRoll < 0.67) {
      return {
        kind: "mushroom",
        cap: "#98736b",
        offsetX,
        offsetY,
        rotation: rotation * 0.35,
        scale,
      };
    }
    return {
      kind: subRoll < 0.84 ? "leaf" : "mossTuft",
      color: ETERNAL_LEAF_COLORS[
        Math.floor(seededValue(seedBase + 59) * ETERNAL_LEAF_COLORS.length)
      ],
      offsetX,
      offsetY,
      rotation,
      scale,
    };
  }

  if (isEnchantedGarden()) {
    if (subRoll < 0.22) {
      return {
        kind: "glowFlower",
        petals: ["#9af6f0", "#d9a8ff", "#82caff", "#f3a9dc"][
          Math.floor(seededValue(seedBase + 51) * 4)
        ],
        center: "#f6e69b",
        offsetX,
        offsetY,
        rotation,
        scale,
      };
    }
    if (subRoll < 0.36) {
      return {
        kind: "glowMushroom",
        cap: ["#8b6aff", "#38d5ca", "#ed78ca"][
          Math.floor(seededValue(seedBase + 53) * 3)
        ],
        offsetX,
        offsetY,
        rotation: rotation * 0.35,
        scale,
      };
    }
    if (subRoll < 0.48) {
      return {
        kind: "crystal",
        shade: seededValue(seedBase + 55),
        offsetX,
        offsetY,
        rotation,
        scale,
      };
    }
    if (subRoll < 0.58) {
      return {
        kind: "ancientTree",
        shade: seededValue(seedBase + 57),
        offsetX,
        offsetY,
        rotation: rotation * 0.2,
        scale: scale * 1.15,
      };
    }
    if (subRoll < 0.72) {
      return {
        kind: "luminousBush",
        shade: seededValue(seedBase + 59),
        offsetX,
        offsetY,
        rotation: rotation * 0.35,
        scale,
      };
    }
    if (subRoll < 0.82) {
      return {
        kind: "rock",
        shade: seededValue(seedBase + 63),
        offsetX,
        offsetY,
        rotation: rotation * 0.25,
        scale,
      };
    }
    return {
      kind: "starBloom",
      petals: ["#c2a0ff", "#83e6f4", "#f5a9df"][
        Math.floor(seededValue(seedBase + 61) * 3)
      ],
      center: "#fff1a8",
      offsetX,
      offsetY,
      rotation,
      scale,
    };
  }

  if (subRoll < 0.13) {
    return {
      kind: "mushroom",
      cap: seededValue(seedBase + 47) > 0.5 ? "#c86b55" : "#c99b54",
      offsetX,
      offsetY,
      rotation: rotation * 0.35,
      scale,
    };
  }

  if (subRoll < 0.27) {
    return {
      kind: "rock",
      shade: seededValue(seedBase + 48),
      offsetX,
      offsetY,
      rotation: rotation * 0.25,
      scale,
    };
  }

  if (subRoll < 0.43) {
    return {
      kind: "bush",
      shade: seededValue(seedBase + 49),
      offsetX,
      offsetY,
      rotation: rotation * 0.35,
      scale,
    };
  }

  if (subRoll < 0.52) {
    return {
      kind: "tree",
      shade: seededValue(seedBase + 50),
      offsetX,
      offsetY,
      rotation: rotation * 0.2,
      scale: scale * 0.9,
    };
  }

  if (tileType === "moss" && subRoll > 0.68) {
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
        isObstacle:
          (isEnchantedGarden() &&
            ENCHANTED_OBSTACLE_TILES.has(`${col},${row}`)) ||
          (isAutumnForest() && isForestObstacle(col, row)) ||
          (isIslandAdventure() && isIslandObstacle(col, row)) ||
          (isSecretGarden() && SECRET_GARDEN_MAZE_TILES.has(`${col},${row}`)),
        isSafe:
          row === 0 ||
          row === rows - 1 ||
          col === 0 ||
          col === cols - 1 ||
          (col === safeStartCol && row === safeStartRow),
        decor:
          (isEnchantedGarden() &&
            ENCHANTED_OBSTACLE_TILES.has(`${col},${row}`)) ||
          (isSecretGarden() && SECRET_GARDEN_MAZE_TILES.has(`${col},${row}`))
            ? {
                kind: isSecretGarden() ? "hedgeBarrier" : "rootBarrier",
                offsetX: 0,
                offsetY: 0,
                rotation: seededValue(row * 71 + col * 37),
                scale: 1,
              }
            : createTileDecoration(row, col, tileType),
      });
    }

    grid.push(rowTiles);
  }

  gameState.gardenGrid = grid;
}

/**
 * Places the level's touch-collectible blooms and resets their counter.
 */
function initializeFlowers() {
  gameState.flowers = (isAutumnForest() || isSecretGarden() ? [] : FLOWER_LOCATIONS).map((location, index) => ({
    ...location,
    id: `${gameState.currentLevel}-${index}`,
    collected: false,
    petals: isEternalKingdom()
      ? ETERNAL_FLOWER_COLORS[index % ETERNAL_FLOWER_COLORS.length].petals
      : isEnchantedGarden()
      ? ["#a6f5f2", "#d9a8ff", "#83caff", "#f3a9dc"][index % 4]
      : GAME_CONFIG.palette.flowerColors[index % GAME_CONFIG.palette.flowerColors.length]
          .petals,
    center: isEternalKingdom()
      ? ETERNAL_FLOWER_COLORS[index % ETERNAL_FLOWER_COLORS.length].center
      : isEnchantedGarden()
        ? "#fff0a8"
        : "#f2c75b",
  }));
  gameState.flowerCollection.collectedCount = 0;
  gameState.flowerCollection.effects = [];
  gameState.flowerCollection.notice = null;
  gameState.flowerCollection.announcementElement =
    document.getElementById("flowerCollectionMessage");
  if (!gameState.flowerCollection.announcementElement) {
    console.error("Flower collection display failed: #flowerCollectionMessage element not found.");
  } else {
    gameState.flowerCollection.announcementElement.textContent = "";
  }
  updateFlowerCollectionHud();
}

/**
 * Synchronizes the collected-flower count in the HUD.
 * @returns {boolean} Whether the collection counter was updated.
 */
function updateFlowerCollectionHud() {
  const flowerElement = document.getElementById("flowerValue");
  if (!flowerElement) {
    console.error("Flower collection HUD update failed: #flowerValue element not found.");
    return false;
  }

  flowerElement.textContent =
    `${gameState.flowerCollection.collectedCount} / ${gameState.flowers.length}`;
  flowerElement.setAttribute(
    "aria-label",
    `${gameState.flowerCollection.collectedCount} of ${gameState.flowers.length} flowers collected`
  );
  return true;
}

/**
 * Resets the seed, tree, and optional forest-creature state for the active level.
 */
function initializeForestAdventure() {
  const forest = gameState.forestAdventure;
  forest.seeds = isAutumnForest()
    ? FOREST_SEED_LOCATIONS.map((seed, index) => ({
        ...seed,
        id: `forest-seed-${index}`,
        collected: false,
      }))
    : [];
  forest.seedsCollected = 0;
  forest.seedsAvailable = 0;
  forest.trees = isAutumnForest()
    ? FOREST_TREES.map((tree) => ({
        ...tree,
        restored: false,
        restoredAtMs: null,
      }))
    : [];
  forest.creatures = isAutumnForest()
    ? FOREST_CREATURE_ROUTES.map((route, index) => ({
        route,
        routeIndex: 0,
        col: route[0].col,
        row: route[0].row,
        visualCol: route[0].col,
        visualRow: route[0].row,
        moveElapsedMs: 0,
        stepDurationMs: 650 + index * 130,
        phase: index * Math.PI,
      }))
    : [];
  forest.effects = [];
  forest.prompt = null;
  forest.notice = null;
  forest.announcementElement =
    document.getElementById("forestAnnouncement");
  if (!forest.announcementElement) {
    console.error("Forest announcement display failed: #forestAnnouncement element not found.");
  } else {
    forest.announcementElement.textContent = "";
  }
  updateForestObjectiveHud();
}

function initializeIslandAdventure() {
  const island = gameState.islandAdventure;
  island.crystals = isIslandAdventure()
    ? ISLAND_CRYSTAL_LOCATIONS.map((crystal, index) => ({
        ...crystal,
        id: `water-crystal-${index}`,
        collected: false,
      }))
    : [];
  island.crystalsCollected = 0;
  island.gates = isIslandAdventure()
    ? ISLAND_GATE_CONFIG.map((gate) => ({
        ...gate,
        activated: false,
        rotations: [0, 0, 0],
      }))
    : [];
  island.creatures = isIslandAdventure()
    ? ISLAND_CREATURE_ROUTES.map((route, index) => ({
        route,
        routeIndex: 0,
        col: route[0].col,
        row: route[0].row,
        visualCol: route[0].col,
        visualRow: route[0].row,
        moveElapsedMs: 0,
        stepDurationMs: 780 + index * 150,
        phase: index * Math.PI,
      }))
    : [];
  island.effects = [];
  island.notice = null;
  island.activeGateIndex = null;
  island.selectedPipeIndex = 0;
  island.templeRestorationStartedAtMs = null;
  island.templeRestored = false;
  island.announcementElement = document.getElementById("forestAnnouncement");
  if (!island.announcementElement) {
    console.error("Island announcement display failed: #forestAnnouncement element not found.");
  } else {
    island.announcementElement.textContent = "";
  }
  if (isIslandAdventure()) {
    updateIslandAdventureHud();
  }
}

function updateIslandAdventureHud() {
  const crystalValue = document.getElementById("seedValue");
  const gateValue = document.getElementById("treeValue");
  const crystalLabel = document.getElementById("seedLabel");
  const gateLabel = document.getElementById("treeLabel");
  if (!crystalValue || !gateValue) {
    console.error("Island objective HUD update failed: crystal or gate counter not found.");
    return false;
  }

  const gateCount = gameState.islandAdventure.gates.filter((gate) => gate.activated).length;
  const crystalText = `${gameState.islandAdventure.crystalsCollected} / ${ISLAND_CRYSTAL_LOCATIONS.length}`;
  const gateText = `${gateCount} / ${ISLAND_GATE_CONFIG.length}`;
  if (crystalLabel) {
    crystalLabel.textContent = "Water crystals:";
  }
  if (gateLabel) {
    gateLabel.textContent = "Water gates:";
  }
  crystalValue.textContent = crystalText;
  crystalValue.setAttribute("aria-label", `${crystalText} water crystals collected`);
  gateValue.textContent = gateText;
  gateValue.setAttribute("aria-label", `${gateText} ancient water gates activated`);

  const heading = document.getElementById("territoryProgressLabel");
  const progressValue = document.getElementById("territoryProgressValue");
  if (heading) {
    heading.textContent = "Water kingdom restoration";
  }
  if (progressValue) {
    progressValue.textContent =
      `${crystalText} crystals · ${gateText} water gates`;
  }
  const objectiveCount =
    gameState.islandAdventure.crystalsCollected + gateCount;
  updateTerritoryProgressBar(
    (objectiveCount /
      (ISLAND_CRYSTAL_LOCATIONS.length + ISLAND_GATE_CONFIG.length)) *
      100
  );
  return true;
}

function initializeSecretGardenAdventure() {
  const garden = gameState.secretGarden;
  garden.keys = SECRET_GARDEN_KEYS.map((key, index) => ({
    ...key,
    id: `secret-garden-key-${index}`,
    collected: false,
  }));
  garden.keysCollected = 0;
  garden.puzzle = {
    active: false,
    solved: false,
    failed: false,
    isPlaying: false,
    acceptingInput: false,
    sequenceIndex: 0,
    flashIndex: null,
    nextFlashAtMs: 0,
    input: [],
  };
  garden.fountainRestorationStartedAtMs = null;
  garden.fountainRestored = false;
  garden.fountainRestoredAtMs = null;
  garden.effects = [];
  garden.notice = null;
  garden.announcementElement = document.getElementById("forestAnnouncement");
  if (!garden.announcementElement) {
    console.error("Secret Garden announcement failed: #forestAnnouncement element not found.");
  } else {
    garden.announcementElement.textContent = "";
  }
  updateSecretGardenHud();
}

function updateSecretGardenHud() {
  const keysValue = document.getElementById("seedValue");
  const puzzleValue = document.getElementById("treeValue");
  const keysLabel = document.getElementById("seedLabel");
  const puzzleLabel = document.getElementById("treeLabel");
  if (!keysValue || !puzzleValue) {
    console.error("Secret Garden HUD update failed: key or puzzle counter not found.");
    return false;
  }

  if (keysLabel) {
    keysLabel.textContent = "Garden keys:";
  }
  if (puzzleLabel) {
    puzzleLabel.textContent = "Flower puzzle:";
  }
  const keyText = `${gameState.secretGarden.keysCollected} / ${SECRET_GARDEN_KEYS.length}`;
  const puzzleText = gameState.secretGarden.puzzle.solved
    ? "Solved"
    : gameState.secretGarden.puzzle.failed
      ? "Retry"
      : gameState.secretGarden.puzzle.isPlaying
        ? "Watch"
      : gameState.secretGarden.puzzle.acceptingInput
          ? `${gameState.secretGarden.puzzle.input.length} / ${SECRET_GARDEN_PUZZLE.sequence.length}`
          : "Unsolved";
  keysValue.textContent = keyText;
  keysValue.setAttribute("aria-label", `${keyText} garden keys collected`);
  puzzleValue.textContent = puzzleText;
  puzzleValue.setAttribute("aria-label", `Flower sequence puzzle: ${puzzleText}`);

  if (isSecretGarden()) {
    const heading = document.getElementById("territoryProgressLabel");
    const progressValue = document.getElementById("territoryProgressValue");
    if (heading) {
      heading.textContent = "Secret garden mystery";
    }
    if (progressValue) {
      progressValue.textContent = `${keyText} keys · Flower puzzle ${puzzleText.toLowerCase()}`;
    }
    updateTerritoryProgressBar(getSecretGardenProgressPercentage());
  }
  return true;
}

function getSecretGardenProgressPercentage() {
  const completedSteps =
    gameState.secretGarden.keysCollected +
    (gameState.secretGarden.puzzle.solved ? 1 : 0) +
    (gameState.secretGarden.fountainRestored ? 1 : 0);
  return (completedSteps / (SECRET_GARDEN_KEYS.length + 2)) * 100;
}

function getSecretGardenNearbyKey() {
  const { player } = gameState;
  return gameState.secretGarden.keys.find(
    (key) =>
      !key.collected &&
      Math.abs(key.col - player.col) + Math.abs(key.row - player.row) <= 3
  ) || null;
}

function isNearSecretGardenPuzzle() {
  const { station } = SECRET_GARDEN_PUZZLE;
  return (
    Math.abs(station.col - gameState.player.col) +
      Math.abs(station.row - gameState.player.row) <=
    1
  );
}

function isNearSecretGardenFountain() {
  return (
    Math.abs(SECRET_GARDEN_FOUNTAIN.col - gameState.player.col) +
      Math.abs(SECRET_GARDEN_FOUNTAIN.row - gameState.player.row) <=
    1
  );
}

function updateSecretGardenInteractionPrompt() {
  if (!isSecretGarden()) {
    return;
  }
  const prompt = document.getElementById("forestInteractionPrompt");
  const interactButton = document.getElementById("islandInteractBtn");
  const retryButton = document.getElementById("secretPuzzleRetryBtn");
  if (!prompt) {
    console.error("Secret Garden interaction prompt failed: #forestInteractionPrompt not found.");
    return;
  }

  const garden = gameState.secretGarden;
  const puzzle = garden.puzzle;
  const nearbyKey = getSecretGardenNearbyKey();
  let message = "Explore the garden for three hidden keys. Follow the hedge openings to the fountain.";
  if (puzzle.active && puzzle.isPlaying) {
    message = "Watch the four flowers light up. Remember their order.";
  } else if (puzzle.active && puzzle.failed) {
    message = "That was not quite right. Choose RETRY SEQUENCE to watch again.";
  } else if (puzzle.active && puzzle.acceptingInput) {
    message = `Repeat the flower song: press 1–4 · ${puzzle.input.length}/${SECRET_GARDEN_PUZZLE.sequence.length}`;
  } else if (isNearSecretGardenPuzzle() && !puzzle.solved) {
    message = "PRESS E OR INTERACT TO BEGIN THE FLOWER SEQUENCE";
  } else if (nearbyKey) {
    message = `A soft golden glint is nearby — look around for the ${nearbyKey.name.toLowerCase()}.`;
  } else if (isNearSecretGardenFountain()) {
    message =
      garden.keysCollected === SECRET_GARDEN_KEYS.length && puzzle.solved
        ? "PRESS E OR INTERACT TO RESTORE THE MAGIC FOUNTAIN"
        : "The fountain needs all 3 keys and the solved flower sequence.";
  } else if (garden.keysCollected === SECRET_GARDEN_KEYS.length && !puzzle.solved) {
    message = "All keys found. Visit the four flowers and remember their sequence.";
  } else if (garden.keysCollected === SECRET_GARDEN_KEYS.length && puzzle.solved) {
    message = "The keys and flower song are ready. Follow the hedge maze to the fountain.";
  }

  prompt.hidden = false;
  if (prompt.textContent !== message) {
    prompt.textContent = message;
  }
  if (interactButton) {
    interactButton.hidden = !(
      (isNearSecretGardenPuzzle() && !puzzle.solved) ||
      (isNearSecretGardenFountain() &&
        garden.keysCollected === SECRET_GARDEN_KEYS.length &&
        puzzle.solved &&
        garden.fountainRestorationStartedAtMs === null &&
        !garden.fountainRestored)
    );
    interactButton.textContent = "INTERACT";
  }
  if (retryButton) {
    retryButton.hidden = !(puzzle.active && puzzle.failed);
  }
}

function playSecretFlowerSequence() {
  const puzzle = gameState.secretGarden.puzzle;
  if (puzzle.solved) {
    return false;
  }
  puzzle.active = true;
  puzzle.failed = false;
  puzzle.isPlaying = true;
  puzzle.acceptingInput = false;
  puzzle.sequenceIndex = 0;
  puzzle.flashIndex = null;
  puzzle.nextFlashAtMs = gameState.loop.lastTimestamp + 300;
  puzzle.input = [];
  gameState.input.heldDirections = [];
  gameState.input.queuedDirection = null;
  updateSecretGardenHud();
  updateSecretGardenInteractionPrompt();
  return true;
}

function handleSecretGardenInteraction() {
  const garden = gameState.secretGarden;
  if (gameState.player.isMoving) {
    return false;
  }
  if (isNearSecretGardenPuzzle() && !garden.puzzle.solved) {
    return playSecretFlowerSequence();
  }
  if (isNearSecretGardenFountain()) {
    if (
      garden.keysCollected !== SECRET_GARDEN_KEYS.length ||
      !garden.puzzle.solved
    ) {
      updateSecretGardenInteractionPrompt();
      return false;
    }
    if (
      garden.fountainRestorationStartedAtMs !== null ||
      garden.fountainRestored
    ) {
      return false;
    }
    garden.fountainRestorationStartedAtMs = gameState.loop.lastTimestamp;
    gameState.input.heldDirections = [];
    gameState.input.queuedDirection = null;
    if (garden.announcementElement) {
      garden.announcementElement.textContent =
        "The three keys turn. The secret fountain begins to flow!";
    }
    updateSecretGardenInteractionPrompt();
    return true;
  }
  updateSecretGardenInteractionPrompt();
  return false;
}

function handleSecretGardenPuzzleKey(event) {
  const puzzle = gameState.secretGarden.puzzle;
  if (!puzzle.active) {
    return false;
  }
  const key = event.key.toLowerCase();
  if (key === "escape") {
    puzzle.active = false;
    puzzle.isPlaying = false;
    puzzle.acceptingInput = false;
    puzzle.flashIndex = null;
    updateSecretGardenHud();
    updateSecretGardenInteractionPrompt();
    event.preventDefault();
    return true;
  }
  if (event.code === "KeyE" || key === "e") {
    event.preventDefault();
    if (!event.repeat) {
      playSecretFlowerSequence();
    }
    return true;
  }
  if (!puzzle.acceptingInput || puzzle.isPlaying) {
    return true;
  }

  const flowerIndex = /^[1-4]$/.test(key) ? Number(key) - 1 : -1;
  if (flowerIndex < 0) {
    return true;
  }
  event.preventDefault();
  puzzle.input.push(flowerIndex);
  const expected = SECRET_GARDEN_PUZZLE.sequence[puzzle.input.length - 1];
  if (flowerIndex !== expected) {
    puzzle.failed = true;
    puzzle.acceptingInput = false;
    puzzle.input = [];
    if (gameState.secretGarden.announcementElement) {
      gameState.secretGarden.announcementElement.textContent =
        "The flower song faded. Retry the sequence whenever you are ready.";
    }
  } else if (puzzle.input.length === SECRET_GARDEN_PUZZLE.sequence.length) {
    puzzle.solved = true;
    puzzle.active = false;
    puzzle.acceptingInput = false;
    const score = gameState.territory.score + 300;
    if (updateTerritoryHud(gameState.territory.capturedTileCount, score)) {
      gameState.territory.score = score;
      if (gameState.secretGarden.announcementElement) {
        gameState.secretGarden.announcementElement.textContent =
          "The flower sequence is solved! +300";
      }
    }
  }
  updateSecretGardenHud();
  updateSecretGardenInteractionPrompt();
  return true;
}

function collectSecretGardenKeyAtTile(col, row) {
  const key = gameState.secretGarden.keys.find(
    (item) => !item.collected && item.col === col && item.row === row
  );
  if (!key) {
    return false;
  }
  const score = gameState.territory.score + 150;
  if (!updateTerritoryHud(gameState.territory.capturedTileCount, score)) {
    return false;
  }
  key.collected = true;
  gameState.secretGarden.keysCollected += 1;
  gameState.territory.score = score;
  const x = gameState.gridBounds.offsetX + (col + 0.5) * GAME_CONFIG.grid.tileSize;
  const y = gameState.gridBounds.offsetY + (row + 0.5) * GAME_CONFIG.grid.tileSize;
  gameState.secretGarden.notice = {
    x,
    y,
    text: `${key.name} found! +150`,
    startedAtMs: gameState.loop.lastTimestamp,
  };
  gameState.secretGarden.effects.push(
    ...Array.from({ length: 10 }, (_, index) => {
      const angle = (Math.PI * 2 * index) / 10;
      return {
        x,
        y,
        vx: Math.cos(angle) * 13,
        vy: Math.sin(angle) * 13 - 5,
        startedAtMs: gameState.loop.lastTimestamp,
      };
    })
  );
  if (gameState.secretGarden.announcementElement) {
    gameState.secretGarden.announcementElement.textContent =
      `${key.name} collected. ${gameState.secretGarden.keysCollected} of 3 keys found.`;
  }
  updateSecretGardenHud();
  updateSecretGardenInteractionPrompt();
  return true;
}

function updateSecretGardenAdventure(timestamp) {
  const garden = gameState.secretGarden;
  garden.effects = garden.effects.filter(
    (effect) => timestamp - effect.startedAtMs < 1050
  );
  if (garden.notice && timestamp - garden.notice.startedAtMs >= 1400) {
    garden.notice = null;
  }
  if (garden.puzzle.isPlaying && timestamp >= garden.puzzle.nextFlashAtMs) {
    if (garden.puzzle.flashIndex !== null) {
      garden.puzzle.flashIndex = null;
      garden.puzzle.nextFlashAtMs = timestamp + 180;
    } else if (garden.puzzle.sequenceIndex < SECRET_GARDEN_PUZZLE.sequence.length) {
      garden.puzzle.flashIndex =
        SECRET_GARDEN_PUZZLE.sequence[garden.puzzle.sequenceIndex];
      garden.puzzle.sequenceIndex += 1;
      garden.puzzle.nextFlashAtMs = timestamp + 430;
    } else {
      garden.puzzle.isPlaying = false;
      garden.puzzle.acceptingInput = true;
      garden.puzzle.input = [];
      updateSecretGardenHud();
      updateSecretGardenInteractionPrompt();
    }
  }
  if (
    garden.fountainRestorationStartedAtMs !== null &&
    !garden.fountainRestored &&
    timestamp - garden.fountainRestorationStartedAtMs >= 1800
  ) {
    garden.fountainRestored = true;
    garden.fountainRestorationStartedAtMs = null;
    garden.fountainRestoredAtMs = timestamp;
    const score = gameState.territory.score + 500;
    if (!updateTerritoryHud(gameState.territory.capturedTileCount, score)) {
      garden.fountainRestored = false;
      return;
    }
    gameState.territory.score = score;
    if (garden.announcementElement) {
      garden.announcementElement.textContent =
        "The magic fountain flows again. The whole garden blooms!";
    }
    updateSecretGardenHud();
    completeLevel();
  }
}

/**
 * Refreshes the Level 3 seed/tree counters and restoration progress bar.
 * @returns {boolean} Whether both objective counters were updated.
 */
function updateForestObjectiveHud() {
  const seeds = document.getElementById("seedValue");
  const trees = document.getElementById("treeValue");
  if (!seeds || !trees) {
    console.error("Forest objective HUD update failed: seed or tree counter not found.");
    return false;
  }

  const seedLabel = document.getElementById("seedLabel");
  const treeLabel = document.getElementById("treeLabel");
  if (seedLabel) {
    seedLabel.textContent = "Magical seeds:";
  }
  if (treeLabel) {
    treeLabel.textContent = "Trees restored:";
  }

  const seedText = `${gameState.forestAdventure.seedsCollected} / ${FOREST_SEED_LOCATIONS.length}`;
  const treeCount = gameState.forestAdventure.trees.filter(
    (tree) => tree.restored
  ).length;
  const treeText = `${treeCount} / ${FOREST_TREES.length}`;
  seeds.textContent = seedText;
  trees.textContent = treeText;
  seeds.setAttribute("aria-label", `${seedText} magical seeds collected`);
  trees.setAttribute("aria-label", `${treeText} ancient trees restored`);

  if (isAutumnForest()) {
    const heading = document.getElementById("territoryProgressLabel");
    const progressValue = document.getElementById("territoryProgressValue");
    if (heading) {
      heading.textContent = "Forest restoration";
    }
    if (progressValue) {
      progressValue.textContent =
        `${treeCount} / ${FOREST_TREES.length} trees restored · ${seedText} seeds`;
    }
    updateTerritoryProgressBar((treeCount / FOREST_TREES.length) * 100);
  }
  return true;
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

  if (isAutumnForest()) {
    drawAutumnForestBackdrop();
    return;
  }

  if (isIslandAdventure()) {
    const crystals = gameState.islandAdventure.crystalsCollected;
    const gates = gameState.islandAdventure.gates.filter((gate) => gate.activated).length;
    const total = ISLAND_CRYSTAL_LOCATIONS.length + ISLAND_GATE_CONFIG.length;
    const complete = crystals + gates;
    territoryProgressFill.style.width = `${(complete / total) * 100}%`;
    territoryProgress.setAttribute("aria-valuemax", String(total));
    territoryProgress.setAttribute("aria-valuenow", String(complete));
    territoryProgress.setAttribute(
      "aria-valuetext",
      `${crystals} of ${ISLAND_CRYSTAL_LOCATIONS.length} crystals collected; ${gates} of ${ISLAND_GATE_CONFIG.length} gates activated`
    );
    territoryProgressValue.textContent =
      `${crystals} / ${ISLAND_CRYSTAL_LOCATIONS.length} crystals · ` +
      `${gates} / ${ISLAND_GATE_CONFIG.length} water gates`;
    return;
  }

  if (isEnchantedGarden()) {
    drawEnchantedBackdrop();
    return;
  }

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

function drawEnchantedBackdrop() {
  const { ctx, gridBounds } = gameState;
  const { canvasWidth: width, canvasHeight: height } = GAME_CONFIG;
  const floor = ctx.createLinearGradient(0, 0, width * 0.8, height);
  floor.addColorStop(0, "#102238");
  floor.addColorStop(0.48, "#071923");
  floor.addColorStop(1, "#100f26");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 0, width, height);

  const moonGlow = ctx.createRadialGradient(width * 0.51, 24, 2, width * 0.51, 24, 190);
  moonGlow.addColorStop(0, "rgba(162, 202, 255, 0.38)");
  moonGlow.addColorStop(0.28, "rgba(120, 115, 238, 0.16)");
  moonGlow.addColorStop(1, "rgba(38, 99, 145, 0)");
  ctx.fillStyle = moonGlow;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.strokeStyle = "rgba(130, 193, 224, 0.12)";
  ctx.lineWidth = 1;
  for (let arch = 0; arch < 5; arch++) {
    const inset = 24 + arch * 13;
    ctx.beginPath();
    ctx.ellipse(width / 2, height * 0.91, width * 0.54 - inset, height * 1.12 - inset, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  for (let x = 70; x < width; x += 150) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(width / 2 + (x - width / 2) * 0.62, height);
    ctx.stroke();
  }
  ctx.restore();

  const floorGlow = ctx.createLinearGradient(0, height * 0.72, 0, height);
  floorGlow.addColorStop(0, "rgba(75, 159, 146, 0)");
  floorGlow.addColorStop(1, "rgba(25, 117, 111, 0.18)");
  ctx.fillStyle = floorGlow;
  ctx.fillRect(0, height * 0.72, width, height * 0.28);

  const pad = 7;
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.72)";
  ctx.shadowBlur = 22;
  ctx.fillStyle = "#091821";
  ctx.fillRect(
    gridBounds.offsetX - pad,
    gridBounds.offsetY - pad,
    gridBounds.width + pad * 2,
    gridBounds.height + pad * 2
  );
  ctx.restore();
  ctx.strokeStyle = "rgba(143, 226, 218, 0.5)";
  ctx.lineWidth = 1.5;
  ctx.shadowColor = "rgba(114, 193, 255, 0.78)";
  ctx.shadowBlur = 13;
  ctx.strokeRect(
    gridBounds.offsetX - pad + 0.5,
    gridBounds.offsetY - pad + 0.5,
    gridBounds.width + pad * 2 - 1,
    gridBounds.height + pad * 2 - 1
  );
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(186, 139, 255, 0.32)";
  ctx.lineWidth = 1;
  ctx.strokeRect(
    gridBounds.offsetX - pad + 4.5,
    gridBounds.offsetY - pad + 4.5,
    gridBounds.width + pad * 2 - 9,
    gridBounds.height + pad * 2 - 9
  );
}

/**
 * Returns the base fill color for a given tile's type and shade variant.
 * @param {object} tile
 * @returns {string}
 */
function getTileBaseColor(tile) {
  const { palette } = GAME_CONFIG;
  if (isEternalKingdom()) {
    const eternalPalette = {
      soil: ["#303a2e", "#313b2f", "#323c30"],
      grass: ["#313b2e", "#323c2f", "#333d30"],
      moss: ["#343e30", "#353f31", "#364032"],
    };
    const tileColors = eternalPalette[tile.tileType] || eternalPalette.grass;
    return tileColors[tile.variant % tileColors.length];
  }
  if (isEnchantedGarden()) {
    const enchantedPalette = {
      soil: ["#101b2c", "#142238", "#17263a"],
      grass: ["#102d35", "#12343a", "#153a3c"],
      moss: ["#174744", "#1a514b", "#205b50"],
    };
    const tileColors = enchantedPalette[tile.tileType] || enchantedPalette.grass;
    return tileColors[tile.variant % tileColors.length];
  }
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
  if (isAutumnForest()) {
    return;
  }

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
      if (!isEternalKingdom() && (row + col) % 2 === 0) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.022)";
        ctx.fillRect(x, y, tileSize, tileSize);
      }

      // Soft top-edge highlight on each garden bed tile
      if (!isEternalKingdom()) {
        ctx.fillStyle = isEnchantedGarden()
          ? "rgba(182, 206, 255, 0.045)"
          : "rgba(180, 248, 206, 0.035)";
        ctx.fillRect(x + 1, y + 1, tileSize - 2, 2);
      }

      const textureSeed = row * 73 + col * 29;
      if (tile.tileType === "soil") {
        ctx.fillStyle = "rgba(6, 16, 10, 0.48)";
        for (let pebble = 0; pebble < 3; pebble++) {
          const pebbleSeed = textureSeed + pebble * 13;
          const pebbleX = x + 5 + seededValue(pebbleSeed + 3) * (tileSize - 10);
          const pebbleY = y + 5 + seededValue(pebbleSeed + 7) * (tileSize - 10);
          ctx.beginPath();
          ctx.ellipse(
            pebbleX,
            pebbleY,
            1 + seededValue(pebbleSeed + 11) * 1.4,
            0.7 + seededValue(pebbleSeed + 17) * 0.8,
            seededValue(pebbleSeed + 19),
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      } else if (seededValue(textureSeed) > 0.18) {
        const tuftCount = 1 + Math.floor(seededValue(textureSeed + 2) * 3);
        for (let tuft = 0; tuft < tuftCount; tuft++) {
          const tuftSeed = textureSeed + tuft * 17;
          const tuftX = x + 4 + seededValue(tuftSeed + 3) * (tileSize - 8);
          const tuftY = y + 8 + seededValue(tuftSeed + 7) * (tileSize - 12);
          ctx.strokeStyle = isEternalKingdom()
            ? "rgba(177, 186, 142, 0.2)"
            : isEnchantedGarden()
              ? "rgba(134, 219, 211, 0.31)"
              : tile.tileType === "moss"
                ? "rgba(116, 218, 125, 0.3)"
                : "rgba(129, 224, 139, 0.24)";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(tuftX - 2.5, tuftY + 2);
          ctx.quadraticCurveTo(tuftX - 2, tuftY - 1, tuftX - 3.2, tuftY - 3);
          ctx.moveTo(tuftX, tuftY + 2.5);
          ctx.lineTo(tuftX, tuftY - 3.5);
          ctx.moveTo(tuftX + 2.5, tuftY + 2);
          ctx.quadraticCurveTo(tuftX + 2, tuftY - 1, tuftX + 3.2, tuftY - 3);
          ctx.stroke();
        }
      }

      // Fine organic highlights keep the soil and grass from looking flat.
      const speckSeed = row * 73 + col * 29;
      if (seededValue(speckSeed) > 0.55) {
        const sx = x + 6 + seededValue(speckSeed + 3) * (tileSize - 12);
        const sy = y + 6 + seededValue(speckSeed + 7) * (tileSize - 12);
        ctx.fillStyle = isEternalKingdom()
          ? tile.tileType === "soil"
            ? "rgba(16, 17, 13, 0.22)"
            : "rgba(190, 187, 146, 0.07)"
          : tile.tileType === "soil"
            ? "rgba(8, 22, 15, 0.45)"
            : "rgba(140, 235, 178, 0.08)";
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (tile.isCaptured) {
        ctx.fillStyle = isEternalKingdom()
          ? "rgba(145, 165, 126, 0.16)"
          : isEnchantedGarden()
            ? "rgba(93, 171, 224, 0.23)"
            : "rgba(49, 194, 113, 0.24)";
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
            ctx.shadowColor = isEternalKingdom()
              ? "rgba(181, 190, 149, 0.32)"
              : isEnchantedGarden()
                ? "rgba(132, 166, 255, 0.96)"
                : "rgba(70, 255, 158, 0.9)";
            ctx.shadowBlur = isEternalKingdom() ? 2 + pulse * 2 : 7 + pulse * 15;
            ctx.fillStyle = isEternalKingdom()
              ? `rgba(174, 183, 142, ${0.035 + pulse * 0.07})`
              : isEnchantedGarden()
                ? `rgba(139, 190, 255, ${0.09 + pulse * 0.3})`
                : `rgba(94, 255, 163, ${0.08 + pulse * 0.26})`;
            ctx.fillRect(x + 3, y + 3, tileSize - 6, tileSize - 6);
            ctx.strokeStyle = isEternalKingdom()
              ? `rgba(195, 199, 161, ${0.24 + pulse * 0.22})`
              : isEnchantedGarden()
                ? `rgba(211, 190, 255, ${0.48 + pulse * 0.48})`
                : `rgba(164, 255, 198, ${0.45 + pulse * 0.5})`;
            ctx.lineWidth = isEternalKingdom() ? 0.8 + pulse * 0.4 : 1 + pulse * 1.5;
            ctx.strokeRect(x + 3.5, y + 3.5, tileSize - 7, tileSize - 7);
            ctx.restore();
          }
        }
      }
    }
  }
}

/**
 * Draws a continuous, softly lit forest floor without the garden's square tiles.
 */
function drawAutumnForestBackdrop() {
  const { ctx, gridBounds } = gameState;
  const { canvasWidth: width, canvasHeight: height } = GAME_CONFIG;

  const ground = ctx.createLinearGradient(0, 0, width * 0.9, height);
  ground.addColorStop(0, "#654a32");
  ground.addColorStop(0.42, "#80603b");
  ground.addColorStop(1, "#3d4930");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, width, height);

  const canopyLight = ctx.createRadialGradient(
    width * 0.5,
    height * 0.1,
    8,
    width * 0.5,
    height * 0.1,
    width * 0.78
  );
  canopyLight.addColorStop(0, "rgba(255, 213, 132, 0.25)");
  canopyLight.addColorStop(0.55, "rgba(212, 151, 78, 0.09)");
  canopyLight.addColorStop(1, "rgba(20, 25, 17, 0.26)");
  ctx.fillStyle = canopyLight;
  ctx.fillRect(0, 0, width, height);

  const leafColors = [
    "rgba(226, 151, 68, 0.22)",
    "rgba(241, 195, 101, 0.18)",
    "rgba(151, 91, 48, 0.21)",
    "rgba(121, 127, 65, 0.2)",
  ];
  for (let index = 0; index < 230; index++) {
    const seed = index * 23.7 + 4;
    const x = gridBounds.offsetX + 8 + seededValue(seed) * (gridBounds.width - 16);
    const y = gridBounds.offsetY + 8 + seededValue(seed + 11) * (gridBounds.height - 16);
    const size = 1.4 + seededValue(seed + 17) * 2.5;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(seededValue(seed + 29) * Math.PI);
    ctx.fillStyle = leafColors[index % leafColors.length];
    ctx.beginPath();
    ctx.ellipse(0, 0, size, size * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.strokeStyle = "rgba(255, 216, 145, 0.48)";
  ctx.shadowColor = "rgba(244, 179, 97, 0.35)";
  ctx.shadowBlur = 12;
  ctx.lineWidth = 2;
  ctx.strokeRect(
    gridBounds.offsetX - 3,
    gridBounds.offsetY - 3,
    gridBounds.width + 6,
    gridBounds.height + 6
  );
  ctx.restore();
}

/**
 * Draws the winding stream, three timber bridges, and leaf-strewn forest paths.
 */
function drawAutumnForestLandscape() {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const left = gridBounds.offsetX;
  const right = left + gridBounds.width;
  const time = gameState.loop.lastTimestamp * 0.001;
  const riverY = getForestRiverCenterY;

  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(left - 8, riverY(left) - FOREST_RIVER_HALF_WIDTH - 4);
  for (let x = left; x <= right + 8; x += 8) {
    ctx.lineTo(x, riverY(x) - FOREST_RIVER_HALF_WIDTH - 4);
  }
  for (let x = right + 8; x >= left - 8; x -= 8) {
    ctx.lineTo(x, riverY(x) + FOREST_RIVER_HALF_WIDTH + 4);
  }
  ctx.closePath();
  ctx.fillStyle = "rgba(42, 27, 21, 0.72)";
  ctx.shadowColor = "rgba(28, 22, 16, 0.5)";
  ctx.shadowBlur = 12;
  ctx.fill();
  ctx.shadowBlur = 0;

  const traceWater = (offset) => {
    ctx.beginPath();
    ctx.moveTo(left - 8, riverY(left) + offset);
    for (let x = left; x <= right + 8; x += 8) {
      ctx.lineTo(x, riverY(x) + offset);
    }
  };
  traceWater(-FOREST_RIVER_HALF_WIDTH);
  for (let x = right + 8; x >= left - 8; x -= 8) {
    ctx.lineTo(x, riverY(x) + FOREST_RIVER_HALF_WIDTH);
  }
  ctx.closePath();
  const waterCenterY = riverY((left + right) / 2);
  const water = ctx.createLinearGradient(0, waterCenterY - 24, 0, waterCenterY + 24);
  water.addColorStop(0, "#796b4d");
  water.addColorStop(0.28, "#56736a");
  water.addColorStop(0.55, "#70816d");
  water.addColorStop(1, "#465e55");
  ctx.fillStyle = water;
  ctx.fill();

  ctx.strokeStyle = "rgba(227, 203, 146, 0.53)";
  ctx.lineWidth = 1.2;
  traceWater(-17 + Math.sin(time * 1.6) * 1.3);
  ctx.stroke();
  ctx.strokeStyle = "rgba(217, 234, 187, 0.36)";
  ctx.lineWidth = 1;
  traceWater(9 + Math.cos(time * 1.2) * 1.6);
  ctx.stroke();

  for (let ripple = 0; ripple < 11; ripple++) {
    const x = left + 36 + ((ripple * 71 + time * 12) % (gridBounds.width - 72));
    const y = riverY(x) + Math.sin(time * 1.3 + ripple) * 7;
    ctx.strokeStyle = `rgba(242, 228, 180, ${0.16 + (Math.sin(time * 2 + ripple) + 1) * 0.09})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - 5, y);
    ctx.quadraticCurveTo(x, y - 2, x + 5, y);
    ctx.stroke();
  }

  ctx.restore();

  const pathSegments = [
    [
      [0, 13],
      [4, 12],
      [8, 13],
      [11, 12],
    ],
    [
      [0, 3],
      [3, 5],
      [2, 7],
      [5, 8],
    ],
    [
      [17, 3],
      [20, 2],
      [26, 3],
      [29, 2],
    ],
    [
      [18, 14],
      [22, 15],
      [26, 14],
      [29, 16],
    ],
  ];
  for (const [index, points] of pathSegments.entries()) {
    ctx.save();
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.beginPath();
    points.forEach(([col, row], pointIndex) => {
      const x = left + col * tileSize + tileSize / 2;
      const y = gridBounds.offsetY + row * tileSize + tileSize / 2;
      if (pointIndex === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.quadraticCurveTo(
          (x + left + points[pointIndex - 1][0] * tileSize + tileSize / 2) / 2,
          y + (index % 2 === 0 ? 6 : -6),
          x,
          y
        );
      }
    });
    ctx.strokeStyle = "rgba(48, 37, 26, 0.48)";
    ctx.lineWidth = index < 2 ? 18 : 14;
    ctx.stroke();
    ctx.strokeStyle = index < 2 ? "rgba(187, 151, 103, 0.6)" : "rgba(158, 133, 92, 0.5)";
    ctx.lineWidth = index < 2 ? 12 : 9;
    ctx.stroke();
    ctx.restore();
  }

  for (const bridgeCol of FOREST_BRIDGES) {
    const x = left + bridgeCol * tileSize + tileSize / 2;
    const y = riverY(x);
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(31, 24, 17, 0.58)";
    ctx.beginPath();
    ctx.roundRect(
      -FOREST_BRIDGE_WIDTH / 2,
      -FOREST_BRIDGE_HEIGHT / 2,
      FOREST_BRIDGE_WIDTH,
      FOREST_BRIDGE_HEIGHT,
      5
    );
    ctx.fill();
    for (let plank = -2; plank <= 2; plank++) {
      const plankY = plank * 11;
      ctx.fillStyle = plank % 2 === 0 ? "#9a7148" : "#805b3b";
      ctx.strokeStyle = "rgba(48, 36, 24, 0.8)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(-12, plankY - 4.5, 24, 9, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#d7b27c";
      ctx.beginPath();
      ctx.arc(-8, plankY, 0.8, 0, Math.PI * 2);
      ctx.arc(8, plankY, 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawIslandBackdrop() {
  const { ctx, gridBounds } = gameState;
  const { canvasWidth, canvasHeight } = GAME_CONFIG;
  const ground = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
  ground.addColorStop(0, "#1c715c");
  ground.addColorStop(0.42, "#17634f");
  ground.addColorStop(1, "#0b3e3b");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  const sunlight = ctx.createRadialGradient(
    canvasWidth * 0.48,
    canvasHeight * 0.32,
    12,
    canvasWidth * 0.48,
    canvasHeight * 0.32,
    canvasWidth * 0.72
  );
  sunlight.addColorStop(0, "rgba(255, 222, 143, 0.3)");
  sunlight.addColorStop(0.55, "rgba(123, 225, 175, 0.1)");
  sunlight.addColorStop(1, "rgba(1, 23, 28, 0.34)");
  ctx.fillStyle = sunlight;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  for (let index = 0; index < 280; index++) {
    const seed = index * 19.17 + 3;
    const x = gridBounds.offsetX + seededValue(seed) * gridBounds.width;
    const y = gridBounds.offsetY + seededValue(seed + 11) * gridBounds.height;
    const size = 1 + seededValue(seed + 23) * 2.8;
    ctx.fillStyle = index % 4 === 0
      ? "rgba(255, 210, 117, 0.22)"
      : index % 3 === 0
        ? "rgba(136, 220, 159, 0.19)"
        : "rgba(10, 52, 43, 0.18)";
    ctx.beginPath();
    ctx.ellipse(x, y, size * 1.7, size * 0.7, seededValue(seed + 31), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  ctx.strokeStyle = "rgba(248, 214, 137, 0.62)";
  ctx.lineWidth = 9;
  ctx.strokeRect(
    gridBounds.offsetX + 4,
    gridBounds.offsetY + 4,
    gridBounds.width - 8,
    gridBounds.height - 8
  );
  ctx.strokeStyle = "rgba(251, 240, 199, 0.16)";
  ctx.lineWidth = 2;
  ctx.strokeRect(
    gridBounds.offsetX + 10,
    gridBounds.offsetY + 10,
    gridBounds.width - 20,
    gridBounds.height - 20
  );
  ctx.restore();
}

function drawIslandLandscape() {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const left = gridBounds.offsetX;
  const right = left + gridBounds.width;
  const time = gameState.loop.lastTimestamp * 0.001;

  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(left - 8, getIslandRiverCenterY(left) - ISLAND_RIVER_HALF_WIDTH - 7);
  for (let x = left; x <= right + 8; x += 8) {
    ctx.lineTo(x, getIslandRiverCenterY(x) - ISLAND_RIVER_HALF_WIDTH - 7);
  }
  for (let x = right + 8; x >= left - 8; x -= 8) {
    ctx.lineTo(x, getIslandRiverCenterY(x) + ISLAND_RIVER_HALF_WIDTH + 7);
  }
  ctx.closePath();
  ctx.fillStyle = "rgba(14, 50, 42, 0.78)";
  ctx.shadowColor = "rgba(0, 24, 30, 0.64)";
  ctx.shadowBlur = 12;
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.beginPath();
  ctx.moveTo(left - 8, getIslandRiverCenterY(left) - ISLAND_RIVER_HALF_WIDTH);
  for (let x = left; x <= right + 8; x += 8) {
    ctx.lineTo(x, getIslandRiverCenterY(x) - ISLAND_RIVER_HALF_WIDTH);
  }
  for (let x = right + 8; x >= left - 8; x -= 8) {
    ctx.lineTo(x, getIslandRiverCenterY(x) + ISLAND_RIVER_HALF_WIDTH);
  }
  ctx.closePath();
  const water = ctx.createLinearGradient(0, gridBounds.offsetY + 220, 0, gridBounds.offsetY + 330);
  water.addColorStop(0, "#3ab9aa");
  water.addColorStop(0.38, "#25a9a9");
  water.addColorStop(0.72, "#178c9c");
  water.addColorStop(1, "#116c7d");
  ctx.fillStyle = water;
  ctx.fill();

  for (let ripple = 0; ripple < 18; ripple++) {
    const x = left + 24 + ((ripple * 43 + time * 18) % (gridBounds.width - 48));
    const y = getIslandRiverCenterY(x) + Math.sin(time * 1.3 + ripple) * 10;
    ctx.globalAlpha = 0.24 + (Math.sin(time * 1.9 + ripple) + 1) * 0.12;
    ctx.strokeStyle = ripple % 3 === 0 ? "#fff2bc" : "#b7f7e8";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x - 7, y);
    ctx.quadraticCurveTo(x, y - 3, x + 8, y - 1);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  for (const pond of ISLAND_PONDS) {
    const x = left + pond.col * tileSize + tileSize / 2;
    const y = gridBounds.offsetY + pond.row * tileSize + tileSize / 2;
    const radiusX = pond.radiusX * tileSize;
    const radiusY = pond.radiusY * tileSize;
    ctx.save();
    ctx.fillStyle = "rgba(7, 42, 37, 0.42)";
    ctx.beginPath();
    ctx.ellipse(x, y + 4, radiusX + 3, radiusY + 4, 0, 0, Math.PI * 2);
    ctx.fill();
    const pondWater = ctx.createLinearGradient(x, y - radiusY, x, y + radiusY);
    pondWater.addColorStop(0, "#69e0c3");
    pondWater.addColorStop(0.48, "#24abb2");
    pondWater.addColorStop(1, "#147c8b");
    ctx.fillStyle = pondWater;
    ctx.beginPath();
    ctx.ellipse(x, y, radiusX, radiusY, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let ripple = 0; ripple < 3; ripple++) {
      ctx.globalAlpha = 0.35 + Math.sin(time * 2 + ripple) * 0.12;
      ctx.strokeStyle = "#d1fff0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(
        x + Math.sin(time + ripple) * 4,
        y + Math.cos(time * 1.2 + ripple) * 2,
        7 + ripple * 4,
        2 + ripple,
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    for (const stoneCol of pond.stones) {
      const stoneX = left + stoneCol * tileSize + tileSize / 2;
      ctx.fillStyle = "rgba(21, 47, 42, 0.48)";
      ctx.beginPath();
      ctx.ellipse(stoneX, y + 3, 10, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c8b787";
      ctx.strokeStyle = "rgba(255, 236, 186, 0.58)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(stoneX, y, 8, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  const bridgeCols = [
    ...ISLAND_FIXED_BRIDGES,
    ...gameState.islandAdventure.gates
      .filter((gate) => gate.activated)
      .map((gate) => gate.col),
  ];
  for (const bridgeCol of bridgeCols) {
    const x = left + bridgeCol * tileSize + tileSize / 2;
    const y = getIslandRiverCenterY(x);
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(10, 43, 39, 0.56)";
    ctx.beginPath();
    ctx.roundRect(
      -ISLAND_BRIDGE_WIDTH / 2,
      -ISLAND_BRIDGE_HEIGHT / 2,
      ISLAND_BRIDGE_WIDTH,
      ISLAND_BRIDGE_HEIGHT,
      6
    );
    ctx.fill();
    for (let plank = -2; plank <= 2; plank++) {
      const plankY = plank * 11;
      ctx.fillStyle = plank % 2 === 0 ? "#bd8d56" : "#947048";
      ctx.strokeStyle = "rgba(61, 43, 27, 0.82)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(-12, plankY - 4.5, 24, 9, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#f4d293";
      ctx.beginPath();
      ctx.arc(-8, plankY, 1, 0, Math.PI * 2);
      ctx.arc(8, plankY, 1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawIslandPalm(palm, index) {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const x = gridBounds.offsetX + palm.col * tileSize + tileSize / 2;
  const y = gridBounds.offsetY + palm.row * tileSize + tileSize / 2;
  const sway = Math.sin(gameState.loop.lastTimestamp * 0.0012 + index) * 2.4;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(3, 31, 26, 0.42)";
  ctx.beginPath();
  ctx.ellipse(2, 8, 18, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#8c5c37";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.quadraticCurveTo(3, -5, sway, -19);
  ctx.stroke();
  ctx.strokeStyle = "#d5a261";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(2, 0);
  ctx.lineTo(sway, -19);
  ctx.stroke();

  for (let frond = 0; frond < 7; frond++) {
    const angle = -Math.PI * 0.92 + (Math.PI * 1.84 * frond) / 6;
    const endX = Math.cos(angle) * 21 + sway;
    const endY = -19 + Math.sin(angle) * 15;
    ctx.strokeStyle = frond % 2 === 0 ? palm.frond : "#368c67";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sway, -19);
    ctx.quadraticCurveTo(endX * 0.45, endY - 3, endX, endY);
    ctx.stroke();
    ctx.strokeStyle = "rgba(222, 240, 164, 0.55)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(sway, -19);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  }
  ctx.restore();
}

function drawIslandRuins() {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  for (const [index, ruin] of ISLAND_RUINS.entries()) {
    const x = gridBounds.offsetX + ruin.col * tileSize + tileSize / 2;
    const y = gridBounds.offsetY + ruin.row * tileSize + tileSize / 2;
    ctx.save();
    ctx.fillStyle = "rgba(5, 37, 34, 0.42)";
    ctx.beginPath();
    ctx.ellipse(x, y + 7, 15, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = index % 2 === 0 ? "#9b906e" : "#877f64";
    ctx.strokeStyle = "rgba(230, 215, 164, 0.68)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - 12, y + 5);
    ctx.lineTo(x - 10, y - 7);
    ctx.lineTo(x - 5, y - 11);
    ctx.lineTo(x - 1, y - 7);
    ctx.lineTo(x + 4, y - 10);
    ctx.lineTo(x + 11, y - 5);
    ctx.lineTo(x + 12, y + 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(65, 77, 61, 0.72)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x - 4, y - 6);
    ctx.lineTo(x - 2, y + 3);
    ctx.moveTo(x + 5, y - 3);
    ctx.lineTo(x + 7, y + 4);
    ctx.stroke();
    ctx.restore();
  }
}

function drawIslandFlowerPatches() {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const patches = [
    { col: 5, row: 3 },
    { col: 11, row: 3 },
    { col: 18, row: 3 },
    { col: 25, row: 5 },
    { col: 11, row: 12 },
    { col: 17, row: 14 },
    { col: 2, row: 10 },
    { col: 28, row: 11 },
  ];
  const petalColors = ["#ff8e88", "#ffd877", "#d9a5f2", "#fff1bd"];
  for (const [patchIndex, patch] of patches.entries()) {
    const x = gridBounds.offsetX + patch.col * tileSize + tileSize / 2;
    const y = gridBounds.offsetY + patch.row * tileSize + tileSize / 2;
    const sway = Math.sin(gameState.loop.lastTimestamp * 0.0014 + patchIndex) * 1.1;
    for (let bloom = 0; bloom < 3; bloom++) {
      const bloomX = x + (bloom - 1) * 7;
      const bloomY = y + Math.sin(bloom * 2 + patchIndex) * 3 + sway;
      ctx.save();
      ctx.strokeStyle = "#84b974";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(bloomX, bloomY + 2);
      ctx.lineTo(bloomX, bloomY + 9);
      ctx.stroke();
      ctx.fillStyle = petalColors[(patchIndex + bloom) % petalColors.length];
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 4;
      for (let petal = 0; petal < 5; petal++) {
        const angle = (Math.PI * 2 * petal) / 5;
        ctx.beginPath();
        ctx.arc(
          bloomX + Math.cos(angle) * 2.4,
          bloomY + Math.sin(angle) * 2.4,
          1.8,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.fillStyle = "#f5d774";
      ctx.beginPath();
      ctx.arc(bloomX, bloomY, 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

function drawIslandWorldObjects() {
  for (const [index, palm] of ISLAND_PALMS.entries()) {
    drawIslandPalm(palm, index);
  }
  drawIslandRuins();
  drawIslandFlowerPatches();
  drawIslandTemple();
  drawIslandGates();
  drawIslandCrystals();
  drawIslandCreatures();
}

function drawIslandTemple() {
  const { ctx, gridBounds, islandAdventure } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const x = gridBounds.offsetX + 15.5 * tileSize;
  const y = gridBounds.offsetY + 5.2 * tileSize;
  const restoring = islandAdventure.templeRestorationStartedAtMs !== null;
  const restoreProgress = restoring
    ? Math.min(
        1,
        Math.max(0, (gameState.loop.lastTimestamp - islandAdventure.templeRestorationStartedAtMs) / 1800)
      )
    : islandAdventure.templeRestored
      ? 1
      : 0;
  const glow = Math.sin(gameState.loop.lastTimestamp * 0.003) * 0.5 + 0.5;

  ctx.save();
  ctx.fillStyle = "rgba(2, 35, 32, 0.48)";
  ctx.beginPath();
  ctx.ellipse(x, y + 16, 85, 23, 0, 0, Math.PI * 2);
  ctx.fill();
  if (restoreProgress > 0) {
    ctx.shadowColor = "#ffe58d";
    ctx.shadowBlur = 16 + glow * 22;
    ctx.fillStyle = `rgba(255, 214, 113, ${0.1 + restoreProgress * 0.2})`;
    ctx.beginPath();
    ctx.ellipse(x, y - 9, 73, 66, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#817457";
  ctx.strokeStyle = "rgba(232, 214, 164, 0.62)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x - 65, y - 8);
  ctx.lineTo(x - 58, y - 53);
  ctx.lineTo(x - 44, y - 62);
  ctx.lineTo(x - 44, y - 48);
  ctx.lineTo(x - 26, y - 68);
  ctx.lineTo(x, y - 78);
  ctx.lineTo(x + 26, y - 68);
  ctx.lineTo(x + 44, y - 48);
  ctx.lineTo(x + 44, y - 62);
  ctx.lineTo(x + 58, y - 53);
  ctx.lineTo(x + 65, y - 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#b69a62";
  ctx.fillRect(x - 55, y - 11, 110, 11);

  for (const pillarX of [-43, -22, 22, 43]) {
    ctx.fillStyle = "#b7a16d";
    ctx.fillRect(x + pillarX - 5, y - 44, 10, 34);
    ctx.fillStyle = "#d8c28a";
    ctx.fillRect(x + pillarX - 7, y - 47, 14, 4);
    ctx.strokeStyle = "rgba(67, 63, 43, 0.72)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + pillarX, y - 40);
    ctx.lineTo(x + pillarX, y - 14);
    ctx.stroke();
  }

  ctx.fillStyle = islandAdventure.templeRestored ? "#ffd873" : "#164d49";
  ctx.shadowColor = islandAdventure.templeRestored ? "#fff0a3" : "#5fe1d0";
  ctx.shadowBlur = islandAdventure.templeRestored ? 18 : 6 + glow * 5;
  ctx.beginPath();
  ctx.arc(x, y - 30, 12 + restoreProgress * 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(244, 224, 161, 0.72)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y - 30, 19, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawIslandCrystals() {
  const { ctx, gridBounds, islandAdventure } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const time = gameState.loop.lastTimestamp * 0.001;
  for (const [index, crystal] of islandAdventure.crystals.entries()) {
    if (crystal.collected) {
      continue;
    }
    const x = gridBounds.offsetX + crystal.col * tileSize + tileSize / 2;
    const y =
      gridBounds.offsetY +
      crystal.row * tileSize +
      tileSize / 2 +
      Math.sin(time * 2.1 + index) * 2;
    ctx.save();
    ctx.fillStyle = "rgba(3, 30, 31, 0.4)";
    ctx.beginPath();
    ctx.ellipse(x, y + 9, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = crystal.color;
    ctx.shadowBlur = 10 + Math.sin(time * 3 + index) * 3;
    ctx.fillStyle = crystal.color;
    ctx.strokeStyle = "rgba(255, 255, 230, 0.92)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y - 11);
    ctx.lineTo(x + 7, y - 2);
    ctx.lineTo(x + 4, y + 9);
    ctx.lineTo(x, y + 13);
    ctx.lineTo(x - 4, y + 9);
    ctx.lineTo(x - 7, y - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
    ctx.beginPath();
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x + 2, y + 1);
    ctx.lineTo(x, y + 7);
    ctx.lineTo(x - 2, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawIslandGates() {
  const { ctx, gridBounds, islandAdventure } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const time = gameState.loop.lastTimestamp * 0.001;
  for (const [index, gate] of islandAdventure.gates.entries()) {
    const x = gridBounds.offsetX + gate.col * tileSize + tileSize / 2;
    const y = getIslandRiverCenterY(x);
    const consoleX =
      gridBounds.offsetX + gate.consoleCol * tileSize + tileSize / 2;
    const consoleY =
      gridBounds.offsetY + gate.consoleRow * tileSize + tileSize / 2;

    ctx.save();
    ctx.strokeStyle = gate.activated ? "#f8dc82" : "#9c8760";
    ctx.shadowColor = gate.activated ? "#f5d878" : "rgba(34, 218, 198, 0.34)";
    ctx.shadowBlur = gate.activated ? 11 : 4;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - 12, y + 22);
    ctx.lineTo(x - 12, y - 15);
    ctx.quadraticCurveTo(x - 12, y - 34, x, y - 34);
    ctx.quadraticCurveTo(x + 12, y - 34, x + 12, y - 15);
    ctx.lineTo(x + 12, y + 22);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = gate.activated ? "#ffe28a" : "#8a594e";
    ctx.beginPath();
    ctx.arc(x, y - 17, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(8, 42, 43, 0.86)";
    ctx.strokeStyle = gate.activated
      ? "rgba(255, 224, 139, 0.88)"
      : "rgba(112, 220, 205, 0.62)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(consoleX - 15, consoleY - 10, 30, 20, 5);
    ctx.fill();
    ctx.stroke();
    for (let pipeIndex = 0; pipeIndex < 3; pipeIndex++) {
      const isConnected = gate.rotations[pipeIndex] % 2 === 1;
      ctx.strokeStyle = gate.activated || isConnected ? "#75f0d7" : "#a59165";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      if (isConnected) {
        ctx.moveTo(consoleX - 10 + pipeIndex * 10, consoleY);
        ctx.lineTo(consoleX - 4 + pipeIndex * 10, consoleY);
      } else {
        ctx.moveTo(consoleX - 7 + pipeIndex * 10, consoleY - 4);
        ctx.lineTo(consoleX - 7 + pipeIndex * 10, consoleY + 4);
      }
      ctx.stroke();
    }
    ctx.fillStyle = gate.activated ? "#ffe5a0" : "#e4d3a6";
    ctx.font = "700 9px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(gate.activated ? "FLOWING" : `GATE ${index + 1}`, consoleX, consoleY - 12);
    if (!gate.activated) {
      ctx.globalAlpha = 0.45 + (Math.sin(time * 2 + index) + 1) * 0.18;
      ctx.fillStyle = "#bff7e7";
      ctx.beginPath();
      ctx.arc(consoleX + 11, consoleY - 8, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawIslandCreatures() {
  const { ctx, gridBounds, islandAdventure } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  for (const [index, creature] of islandAdventure.creatures.entries()) {
    const x = gridBounds.offsetX + creature.visualCol * tileSize + tileSize / 2;
    const y =
      gridBounds.offsetY +
      creature.visualRow * tileSize +
      tileSize / 2 +
      Math.sin(creature.phase) * 1.4;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(0, 29, 34, 0.42)";
    ctx.beginPath();
    ctx.ellipse(0, 6, 9, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = index === 0 ? "#3bd3c4" : "#f08c76";
    ctx.strokeStyle = "rgba(233, 255, 225, 0.84)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, 7.8, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = index === 0 ? "#b3fff0" : "#ffd0a2";
    ctx.beginPath();
    ctx.arc(5, -2, 3.5, 0, Math.PI * 2);
    ctx.arc(-5, -2, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#103d42";
    ctx.beginPath();
    ctx.arc(6, -2, 0.8, 0, Math.PI * 2);
    ctx.arc(-6, -2, 0.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawIslandPipePuzzle() {
  const { ctx, islandAdventure } = gameState;
  if (islandAdventure.activeGateIndex === null) {
    return;
  }
  const gate = islandAdventure.gates[islandAdventure.activeGateIndex];
  if (!gate) {
    return;
  }

  const centerX = GAME_CONFIG.canvasWidth / 2;
  const centerY = GAME_CONFIG.canvasHeight / 2;
  ctx.save();
  ctx.fillStyle = "rgba(2, 21, 25, 0.84)";
  ctx.fillRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.canvasHeight);
  ctx.fillStyle = "rgba(14, 70, 67, 0.96)";
  ctx.strokeStyle = "rgba(255, 219, 132, 0.86)";
  ctx.lineWidth = 2;
  ctx.shadowColor = "rgba(76, 230, 205, 0.44)";
  ctx.shadowBlur = 22;
  ctx.beginPath();
  ctx.roundRect(centerX - 222, centerY - 116, 444, 232, 20);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff0b2";
  ctx.font = "700 23px Georgia, serif";
  ctx.fillText(gate.name.toUpperCase(), centerX, centerY - 78);
  ctx.fillStyle = "#c6f5e8";
  ctx.font = "15px Georgia, serif";
  ctx.fillText("Rotate every pipe horizontally to carry water to the gate", centerX, centerY - 48);

  const pipeY = centerY + 2;
  const pipeXs = [centerX - 102, centerX, centerX + 102];
  ctx.strokeStyle = "#64ead4";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(centerX - 174, pipeY);
  ctx.lineTo(centerX - 144, pipeY);
  ctx.stroke();
  ctx.fillStyle = "#9cf5db";
  ctx.font = "700 11px Georgia, serif";
  ctx.fillText("SOURCE", centerX - 161, pipeY - 24);
  ctx.fillStyle = "#f3d37e";
  ctx.fillText("GATE", centerX + 171, pipeY - 24);

  for (let index = 0; index < gate.rotations.length; index++) {
    const x = pipeXs[index];
    const horizontal = gate.rotations[index] % 2 === 1;
    const connected = gate.rotations
      .slice(0, index + 1)
      .every((rotation) => rotation % 2 === 1);
    ctx.fillStyle = index === islandAdventure.selectedPipeIndex
      ? "rgba(255, 221, 130, 0.17)"
      : "rgba(1, 28, 32, 0.78)";
    ctx.strokeStyle = index === islandAdventure.selectedPipeIndex
      ? "#ffe18a"
      : "rgba(180, 236, 218, 0.62)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x - 35, pipeY - 33, 70, 66, 10);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = connected ? "#68f0d8" : "#8c9f8c";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    if (horizontal) {
      ctx.moveTo(x - 22, pipeY);
      ctx.lineTo(x + 22, pipeY);
    } else {
      ctx.moveTo(x, pipeY - 22);
      ctx.lineTo(x, pipeY + 22);
    }
    ctx.stroke();
    ctx.fillStyle = "#fff0b2";
    ctx.font = "700 11px Georgia, serif";
    ctx.fillText(`PIPE ${index + 1}`, x, pipeY + 49);
  }

  ctx.strokeStyle = gate.rotations.every((rotation) => rotation % 2 === 1)
    ? "#68f0d8"
    : "rgba(117, 160, 145, 0.5)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(centerX + 144, pipeY);
  ctx.lineTo(centerX + 174, pipeY);
  ctx.stroke();
  ctx.fillStyle = "#d9eee1";
  ctx.font = "14px Georgia, serif";
  ctx.fillText("← / → select pipe     ↑ / ↓ or E rotate     ESC close", centerX, centerY + 87);
  ctx.restore();
}

function drawIslandAtmosphere() {
  const { ctx, gridBounds, islandAdventure } = gameState;
  const time = gameState.loop.lastTimestamp * 0.001;
  for (let index = 0; index < 26; index++) {
    const seed = index * 31.7 + 5;
    const phase = time * (0.25 + seededValue(seed) * 0.2) + seededValue(seed + 13) * Math.PI * 2;
    const x =
      gridBounds.offsetX +
      seededValue(seed + 23) * gridBounds.width +
      Math.sin(phase) * 8;
    const y =
      gridBounds.offsetY +
      seededValue(seed + 37) * gridBounds.height +
      Math.cos(phase * 0.8) * 5;
    ctx.save();
    ctx.globalAlpha = 0.3 + (Math.sin(time * 2.5 + seed) + 1) * 0.23;
    ctx.fillStyle = index % 3 === 0 ? "#fff0a3" : "#8df5dc";
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(x, y, 1.2 + seededValue(seed + 41) * 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (const effect of islandAdventure.effects) {
    const progress = Math.min(1, (gameState.loop.lastTimestamp - effect.startedAtMs) / effect.durationMs);
    const fade = 1 - progress;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.fillStyle = effect.color;
    ctx.shadowColor = effect.color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(
      effect.x + effect.vx * progress,
      effect.y + effect.vy * progress + 12 * progress * progress,
      1.7 + fade * 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.restore();
  }

  if (islandAdventure.notice) {
    const age = gameState.loop.lastTimestamp - islandAdventure.notice.startedAtMs;
    const progress = Math.min(1, age / 1300);
    ctx.save();
    ctx.globalAlpha = 1 - progress;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 17px Georgia, serif";
    ctx.fillStyle = "#fff0b2";
    ctx.shadowColor = "#32e3cf";
    ctx.shadowBlur = 12;
    ctx.fillText(
      islandAdventure.notice.text,
      islandAdventure.notice.x,
      islandAdventure.notice.y - 20 - progress * 18
    );
    ctx.restore();
  }
}

function drawEternalGardenBackdrop() {
  const { ctx, gridBounds } = gameState;
  const { canvasWidth, canvasHeight } = GAME_CONFIG;
  const ground = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
  ground.addColorStop(0, "#26392d");
  ground.addColorStop(0.52, "#17271f");
  ground.addColorStop(1, "#101b16");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  const skylight = ctx.createRadialGradient(
    canvasWidth * 0.5,
    canvasHeight * 0.2,
    12,
    canvasWidth * 0.5,
    canvasHeight * 0.34,
    canvasWidth * 0.7
  );
  skylight.addColorStop(0, "rgba(197, 184, 137, 0.12)");
  skylight.addColorStop(0.58, "rgba(139, 158, 119, 0.045)");
  skylight.addColorStop(1, "rgba(12, 21, 16, 0.22)");
  ctx.fillStyle = skylight;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  ctx.fillStyle = "#1b2b21";
  ctx.fillRect(
    gridBounds.offsetX - 7,
    gridBounds.offsetY - 7,
    gridBounds.width + 14,
    gridBounds.height + 14
  );
  ctx.strokeStyle = "rgba(183, 166, 125, 0.44)";
  ctx.lineWidth = 2;
  ctx.strokeRect(
    gridBounds.offsetX - 6.5,
    gridBounds.offsetY - 6.5,
    gridBounds.width + 13,
    gridBounds.height + 13
  );
  ctx.strokeStyle = "rgba(202, 190, 155, 0.12)";
  ctx.lineWidth = 1;
  ctx.strokeRect(
    gridBounds.offsetX - 2.5,
    gridBounds.offsetY - 2.5,
    gridBounds.width + 5,
    gridBounds.height + 5
  );
}

function drawEternalGardenLandscape() {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const center = (col, row) => ({
    x: gridBounds.offsetX + col * tileSize + tileSize / 2,
    y: gridBounds.offsetY + row * tileSize + tileSize / 2,
  });
  const paths = [
    [center(15, 17), center(14, 14), center(15, 11), center(15, 8), center(15, 4), center(15, 0)],
    [center(0, 8), center(4, 8), center(8, 7), center(11, 8), center(15, 8)],
    [center(29, 9), center(25, 9), center(22, 8), center(19, 8), center(15, 8)],
    [center(6, 0), center(7, 3), center(9, 4), center(11, 5)],
    [center(24, 17), center(23, 14), center(21, 13), center(19, 11)],
  ];

  for (const [pathIndex, points] of paths.entries()) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let index = 1; index < points.length; index++) {
      const previous = points[index - 1];
      const current = points[index];
      ctx.quadraticCurveTo(
        (previous.x + current.x) / 2 + (pathIndex % 2 ? 4 : -4),
        (previous.y + current.y) / 2,
        current.x,
        current.y
      );
    }
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(16, 20, 15, 0.42)";
    ctx.lineWidth = pathIndex < 3 ? 23 : 15;
    ctx.stroke();
    ctx.strokeStyle = pathIndex < 3
      ? "rgba(159, 146, 115, 0.38)"
      : "rgba(139, 130, 103, 0.28)";
    ctx.lineWidth = pathIndex < 3 ? 17 : 10;
    ctx.stroke();
    ctx.strokeStyle = "rgba(220, 207, 173, 0.12)";
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 7]);
    ctx.stroke();
    ctx.restore();

    for (let step = 0; step < (pathIndex < 3 ? 18 : 10); step++) {
      const progress = (step + 0.5) / (pathIndex < 3 ? 18 : 10);
      const segment = Math.min(
        points.length - 2,
        Math.floor(progress * (points.length - 1))
      );
      const fraction = progress * (points.length - 1) - segment;
      const start = points[segment];
      const end = points[segment + 1];
      const stoneX = start.x + (end.x - start.x) * fraction;
      const stoneY = start.y + (end.y - start.y) * fraction;
      const stoneSeed = step + pathIndex * 31;
      ctx.fillStyle = step % 2 === 0
        ? "rgba(207, 192, 154, 0.34)"
        : "rgba(135, 132, 105, 0.32)";
      ctx.beginPath();
      ctx.ellipse(
        stoneX,
        stoneY,
        3.2 + seededValue(stoneSeed + 7) * 1.8,
        2 + seededValue(stoneSeed + 11),
        seededValue(stoneSeed + 13) * 0.6,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }
}

function drawEternalGardenLandmarks() {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const center = (col, row) => ({
    x: gridBounds.offsetX + col * tileSize + tileSize / 2,
    y: gridBounds.offsetY + row * tileSize + tileSize / 2,
  });
  const time = gameState.loop.lastTimestamp * 0.001;

  const palace = center(15, 1);
  ctx.save();
  ctx.translate(palace.x, palace.y);
  ctx.fillStyle = "rgba(15, 21, 16, 0.25)";
  ctx.beginPath();
  ctx.ellipse(0, 13, 54, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(123, 116, 94, 0.24)";
  ctx.beginPath();
  ctx.moveTo(-48, 16);
  ctx.lineTo(-48, -12);
  ctx.quadraticCurveTo(-43, -42, 0, -43);
  ctx.quadraticCurveTo(43, -42, 48, -12);
  ctx.lineTo(48, 16);
  ctx.lineTo(36, 16);
  ctx.lineTo(36, -12);
  ctx.quadraticCurveTo(32, -31, 0, -32);
  ctx.quadraticCurveTo(-32, -31, -36, -12);
  ctx.lineTo(-36, 16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(165, 181, 145, 0.12)";
  ctx.beginPath();
  ctx.moveTo(-31, 12);
  ctx.lineTo(-31, -12);
  ctx.quadraticCurveTo(-26, -30, 0, -31);
  ctx.quadraticCurveTo(26, -30, 31, -12);
  ctx.lineTo(31, 12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(198, 185, 151, 0.38)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.strokeStyle = "rgba(205, 211, 176, 0.22)";
  ctx.lineWidth = 0.8;
  for (const paneX of [-20, 0, 20]) {
    ctx.beginPath();
    ctx.moveTo(paneX, -29);
    ctx.lineTo(paneX, 12);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(-31, -10);
  ctx.quadraticCurveTo(0, -14, 31, -10);
  ctx.stroke();
  ctx.fillStyle = "#8c8269";
  for (const columnX of [-44, -31, 31, 44]) {
    ctx.fillRect(columnX - 2, -11, 4, 25);
    ctx.fillRect(columnX - 4, 13, 8, 2);
    ctx.fillRect(columnX - 3, -13, 6, 2);
  }
  ctx.restore();

  drawEternalFountain(ctx, center(6, 4), time, 0.4);
  drawEternalFountain(ctx, center(24, 13), time, 2.1);

  const tree = center(15, 8);
  ctx.save();
  ctx.translate(tree.x, tree.y);
  ctx.fillStyle = "rgba(11, 19, 14, 0.38)";
  ctx.beginPath();
  ctx.ellipse(0, 8, 23, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  const trunk = ctx.createLinearGradient(-7, 0, 8, 0);
  trunk.addColorStop(0, "#5a4935");
  trunk.addColorStop(0.5, "#887052");
  trunk.addColorStop(1, "#574832");
  ctx.fillStyle = trunk;
  ctx.beginPath();
  ctx.moveTo(-5, 9);
  ctx.lineTo(-4, -15);
  ctx.lineTo(-10, -24);
  ctx.lineTo(-7, -27);
  ctx.lineTo(0, -18);
  ctx.lineTo(8, -27);
  ctx.lineTo(11, -24);
  ctx.lineTo(4, -14);
  ctx.lineTo(5, 9);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(203, 181, 139, 0.26)";
  ctx.lineWidth = 0.8;
  ctx.stroke();

  const canopy = [
    { x: -15, y: -26, rx: 15, ry: 12, color: "#536b4d" },
    { x: 0, y: -38, rx: 17, ry: 14, color: "#617753" },
    { x: 16, y: -26, rx: 15, ry: 12, color: "#53674b" },
    { x: 0, y: -18, rx: 18, ry: 13, color: "#71805d" },
  ];
  for (const [index, lobe] of canopy.entries()) {
    const sway = Math.sin(time * 0.42 + index * 1.3) * 0.7;
    ctx.fillStyle = lobe.color;
    ctx.beginPath();
    ctx.ellipse(lobe.x + sway, lobe.y, lobe.rx, lobe.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(188, 193, 148, 0.18)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.strokeStyle = "rgba(188, 193, 148, 0.2)";
    ctx.beginPath();
    ctx.moveTo(lobe.x + sway, lobe.y + lobe.ry * 0.55);
    ctx.lineTo(lobe.x + sway, lobe.y - lobe.ry * 0.45);
    ctx.stroke();
  }
  ctx.restore();
}

function drawEternalFountain(ctx, position, time, phase) {
  const { x, y } = position;
  const ripple = Math.sin(time * 0.7 + phase) * 0.7;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "rgba(12, 18, 14, 0.34)";
  ctx.beginPath();
  ctx.ellipse(0, 8, 19, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#817a66";
  ctx.strokeStyle = "rgba(211, 199, 164, 0.55)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(0, 2, 18, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#596c58";
  ctx.beginPath();
  ctx.ellipse(0, 1, 13, 5.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(184, 193, 158, 0.36)";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.ellipse(0, 1, 7.5, 2.8, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#9a9074";
  ctx.beginPath();
  ctx.moveTo(-5, 1);
  ctx.lineTo(-3, -9);
  ctx.lineTo(3, -9);
  ctx.lineTo(5, 1);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#b0a384";
  ctx.beginPath();
  ctx.ellipse(0, -9, 5.5, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(211, 199, 164, 0.48)";
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.quadraticCurveTo(-1.5, -12, ripple * 0.5, -15);
  ctx.stroke();
  ctx.fillStyle = "rgba(167, 181, 147, 0.42)";
  ctx.beginPath();
  ctx.ellipse(-4 + ripple, -4, 2.8, 1, -0.3, 0, Math.PI * 2);
  ctx.ellipse(4 - ripple, -4, 2.8, 1, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawEternalGardenAtmosphere() {
  const { ctx, gridBounds, loop } = gameState;
  const time = loop.lastTimestamp * 0.001;
  const leafColors = ["#9a8060", "#a68d68", "#9d7773", "#7d8864"];

  for (let index = 0; index < 9; index++) {
    const seed = index * 43.7 + 11;
    const drift = time * (5 + (index % 3) * 1.2);
    const x = gridBounds.offsetX + 20 +
      ((seededValue(seed) * gridBounds.width + drift * (index % 2 ? 1 : -1)) %
        gridBounds.width + gridBounds.width) % gridBounds.width;
    const y = gridBounds.offsetY +
      ((seededValue(seed + 9) * gridBounds.height + drift * 0.42) %
        gridBounds.height);
    ctx.save();
    ctx.globalAlpha = 0.32 + seededValue(seed + 15) * 0.2;
    ctx.translate(x, y);
    ctx.rotate(time * (index % 2 ? 0.22 : -0.18) + seededValue(seed + 21) * 3);
    ctx.fillStyle = leafColors[index % leafColors.length];
    ctx.beginPath();
    ctx.ellipse(0, 0, 3.1, 1.35, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(221, 204, 165, 0.3)";
    ctx.lineWidth = 0.45;
    ctx.beginPath();
    ctx.moveTo(-2.2, 0);
    ctx.lineTo(2.2, 0);
    ctx.stroke();
    ctx.restore();
  }

  for (let index = 0; index < 3; index++) {
    const phase = time * 0.18 + index * 2.1;
    const x = gridBounds.offsetX + gridBounds.width * (0.25 + index * 0.24) +
      Math.sin(phase) * 18;
    const y = gridBounds.offsetY + gridBounds.height * (0.28 + (index % 2) * 0.34) +
      Math.cos(phase * 0.8) * 12;
    const wing = 2.1 + (Math.sin(time * 2 + index) + 1) * 0.45;
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = 0.56;
    ctx.fillStyle = index === 1 ? "#c39a91" : "#c4b998";
    ctx.beginPath();
    ctx.ellipse(-2, -0.6, wing, 1.7, -0.35, 0, Math.PI * 2);
    ctx.ellipse(2, -0.6, wing, 1.7, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(44, 58, 43, 0.72)";
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(0, -1.5);
    ctx.lineTo(0, 1.6);
    ctx.stroke();
    ctx.restore();
  }
}

function drawSecretGardenPonds() {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const time = gameState.loop.lastTimestamp * 0.001;
  const ponds = [
    { col: 9, row: 4, rx: 30, ry: 16 },
    { col: 19, row: 14, rx: 34, ry: 17 },
  ];
  for (const pond of ponds) {
    const x = gridBounds.offsetX + (pond.col + 0.5) * tileSize;
    const y = gridBounds.offsetY + (pond.row + 0.5) * tileSize;
    ctx.save();
    ctx.fillStyle = "rgba(12, 19, 14, 0.28)";
    ctx.beginPath();
    ctx.ellipse(x, y + 3, pond.rx + 3, pond.ry + 2, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#526650";
    ctx.beginPath();
    ctx.ellipse(x, y, pond.rx, pond.ry, -0.08, 0, Math.PI * 2);
    ctx.fill();
    const water = ctx.createLinearGradient(x - pond.rx, y - pond.ry, x + pond.rx, y + pond.ry);
    water.addColorStop(0, "#526d61");
    water.addColorStop(0.55, "#718a78");
    water.addColorStop(1, "#40594d");
    ctx.fillStyle = water;
    ctx.beginPath();
    ctx.ellipse(x, y - 1, pond.rx - 3, pond.ry - 3, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(217, 218, 183, 0.34)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(
      x - 5 + Math.sin(time * 0.45 + pond.col) * 2,
      y - 4,
      pond.rx * 0.43,
      pond.ry * 0.32,
      -0.08,
      0.1,
      2.5
    );
    ctx.stroke();
    ctx.restore();
  }
}

function drawSecretGardenMaze() {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const path = [
    [20, 14], [21, 14], [22, 14], [22, 13], [22, 12], [23, 12],
    [24, 12], [25, 12], [26, 12], [26, 11], [26, 10], [26, 9],
  ];
  for (const [col, row] of path) {
    const x = gridBounds.offsetX + (col + 0.5) * tileSize;
    const y = gridBounds.offsetY + (row + 0.5) * tileSize;
    ctx.fillStyle = "rgba(181, 169, 137, 0.4)";
    ctx.beginPath();
    ctx.roundRect(x - 6, y - 3, 12, 6, 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(221, 211, 183, 0.24)";
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }
  for (const tileKey of SECRET_GARDEN_MAZE_TILES) {
    const [col, row] = tileKey.split(",").map(Number);
    const x = gridBounds.offsetX + col * tileSize;
    const y = gridBounds.offsetY + row * tileSize;
    const hedge = ctx.createLinearGradient(x, y + 3, x, y + tileSize - 2);
    hedge.addColorStop(0, "#607456");
    hedge.addColorStop(0.55, "#4a6047");
    hedge.addColorStop(1, "#344835");
    ctx.save();
    ctx.fillStyle = "rgba(10, 17, 12, 0.3)";
    ctx.beginPath();
    ctx.roundRect(x + 2, y + 5, tileSize - 4, tileSize - 4, 7);
    ctx.fill();
    ctx.fillStyle = hedge;
    ctx.strokeStyle = "rgba(183, 190, 151, 0.32)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.roundRect(x + 2, y + 1, tileSize - 4, tileSize - 5, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(188, 195, 154, 0.28)";
    ctx.beginPath();
    ctx.ellipse(x + 9, y + 8, 3.2, 1.8, -0.5, 0, Math.PI * 2);
    ctx.ellipse(x + 18, y + 12, 3.4, 1.9, 0.55, 0, Math.PI * 2);
    ctx.ellipse(x + 12, y + 20, 2.8, 1.6, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawSecretGardenKey(key, time) {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const x = gridBounds.offsetX + (key.col + 0.5) * tileSize;
  const y = gridBounds.offsetY + (key.row + 0.5) * tileSize;
  const nearby =
    Math.abs(key.col - gameState.player.visualCol) +
      Math.abs(key.row - gameState.player.visualRow) <=
    3.5;
  if (!nearby) {
    return;
  }
  const shimmer = (Math.sin(time * 2.1 + key.col) + 1) * 0.5;
  ctx.save();
  ctx.translate(x, y + Math.sin(time * 1.8 + key.row) * 1.5);
  ctx.globalAlpha = 0.5 + shimmer * 0.28;
  ctx.shadowColor = "#d9c99c";
  ctx.shadowBlur = 3 + shimmer * 4;
  ctx.strokeStyle = "#d8c69b";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(-2, -3, 4, 0, Math.PI * 2);
  ctx.moveTo(1, -1);
  ctx.lineTo(5, 3);
  ctx.lineTo(3, 5);
  ctx.moveTo(4, 2);
  ctx.lineTo(7, -1);
  ctx.stroke();
  ctx.fillStyle = "rgba(230, 215, 173, 0.38)";
  ctx.beginPath();
  ctx.arc(0, -11, 1.1 + shimmer * 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSecretGardenObjects() {
  const { ctx, gridBounds, secretGarden } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const time = gameState.loop.lastTimestamp * 0.001;
  const center = (col, row) => ({
    x: gridBounds.offsetX + (col + 0.5) * tileSize,
    y: gridBounds.offsetY + (row + 0.5) * tileSize,
  });

  const flowerBeds = [
    { col: 3, row: 8, color: ETERNAL_FLOWER_COLORS[0].petals },
    { col: 9, row: 15, color: ETERNAL_FLOWER_COLORS[1].petals },
    { col: 18, row: 3, color: ETERNAL_FLOWER_COLORS[2].petals },
    { col: 27, row: 5, color: ETERNAL_FLOWER_COLORS[3].petals },
  ];
  for (const [bedIndex, bed] of flowerBeds.entries()) {
    const position = center(bed.col, bed.row);
    ctx.save();
    ctx.fillStyle = "rgba(37, 45, 31, 0.62)";
    ctx.beginPath();
    ctx.ellipse(position.x, position.y + 3, 12, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let bloom = 0; bloom < 5; bloom += 1) {
      ctx.save();
      ctx.translate(
        position.x + (bloom - 2) * 4.2,
        position.y + (bloom % 2 ? 1 : -1)
      );
      ctx.scale(0.8, 0.8);
      drawFlowerPatch(ctx, bed.color, "#d5c493");
      ctx.restore();
    }
    ctx.restore();
  }

  for (const key of secretGarden.keys) {
    if (!key.collected) {
      drawSecretGardenKey(key, time);
    }
  }

  const station = center(
    SECRET_GARDEN_PUZZLE.station.col,
    SECRET_GARDEN_PUZZLE.station.row
  );
  ctx.save();
  ctx.fillStyle = "rgba(26, 34, 26, 0.74)";
  ctx.strokeStyle = "rgba(192, 170, 144, 0.4)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(station.x - 39, station.y - 17, 78, 35, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#d2c7a8";
  ctx.font = "600 7px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("FLOWER SONG", station.x, station.y + 11);
  for (const [index, flower] of SECRET_GARDEN_PUZZLE.flowers.entries()) {
    const position = center(flower.col, flower.row);
    const isLit = secretGarden.puzzle.flashIndex === index;
    const isEntered =
      secretGarden.puzzle.active &&
      secretGarden.puzzle.acceptingInput &&
      secretGarden.puzzle.input.includes(index);
    ctx.save();
    ctx.translate(position.x, position.y);
    if (isLit) {
      ctx.fillStyle = "rgba(225, 214, 174, 0.22)";
      ctx.shadowColor = "#e3d3a9";
      ctx.shadowBlur = 11;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
    } else if (isEntered) {
      ctx.fillStyle = "rgba(158, 177, 139, 0.2)";
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    drawFlowerPatch(ctx, flower.color, "#d5c493");
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#d7ceb3";
    ctx.font = "600 7px system-ui, sans-serif";
    ctx.fillText(String(index + 1), 0, 10);
    ctx.restore();
  }
  ctx.restore();

  const fountainPosition = center(
    SECRET_GARDEN_FOUNTAIN.col,
    SECRET_GARDEN_FOUNTAIN.row
  );
  drawEternalFountain(ctx, fountainPosition, time, 1.3);
  const restorationProgress = secretGarden.fountainRestorationStartedAtMs === null
    ? (secretGarden.fountainRestored ? 1 : 0)
    : Math.min(
        1,
        Math.max(
          0,
          (gameState.loop.lastTimestamp -
            secretGarden.fountainRestorationStartedAtMs) /
            1800
        )
      );
  if (restorationProgress > 0) {
    ctx.save();
    ctx.globalAlpha = 0.25 + restorationProgress * 0.55;
    ctx.fillStyle = "#9eafa0";
    ctx.beginPath();
    ctx.ellipse(
      fountainPosition.x,
      fountainPosition.y + 1,
      11 + restorationProgress * 4,
      4 + restorationProgress * 2,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.strokeStyle = "rgba(220, 226, 200, 0.58)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(
      fountainPosition.x,
      fountainPosition.y + 1,
      14 + Math.sin(time * 1.2) * 1.5,
      6 + Math.sin(time * 1.2) * 0.6,
      0,
      0,
      Math.PI * 2
    );
    ctx.stroke();
    ctx.restore();
  }
  if (secretGarden.fountainRestored) {
    const bloomLocations = [
      [24, 8], [25, 7], [27, 8], [28, 10], [25, 11], [27, 12],
      [23, 10], [24, 12], [27, 6], [22, 8], [28, 13], [24, 6],
    ];
    const bloomProgress = Math.min(
      1,
      Math.max(
        0,
        (gameState.loop.lastTimestamp - secretGarden.fountainRestoredAtMs) / 1200
      )
    );
    for (const [index, [col, row]] of bloomLocations.entries()) {
      const position = center(col, row);
      ctx.save();
      ctx.globalAlpha = bloomProgress * 0.78;
      ctx.translate(position.x, position.y);
      ctx.scale(0.35 + bloomProgress * 0.65, 0.35 + bloomProgress * 0.65);
      ctx.translate(-position.x, -position.y);
      drawFlowerPatch(ctx, ETERNAL_FLOWER_COLORS[index % ETERNAL_FLOWER_COLORS.length].petals, "#d5c493");
      ctx.restore();
    }
  }

  for (const effect of secretGarden.effects) {
    const progress = Math.min(
      1,
      (gameState.loop.lastTimestamp - effect.startedAtMs) / 1050
    );
    ctx.save();
    ctx.globalAlpha = 1 - progress;
    ctx.fillStyle = "#d4c49e";
    ctx.beginPath();
    ctx.arc(
      effect.x + effect.vx * progress,
      effect.y + effect.vy * progress + 10 * progress * progress,
      1.5 + (1 - progress) * 1.4,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.restore();
  }
  if (secretGarden.notice) {
    const progress = Math.min(
      1,
      (gameState.loop.lastTimestamp - secretGarden.notice.startedAtMs) / 1400
    );
    ctx.save();
    ctx.globalAlpha = 1 - progress;
    ctx.fillStyle = "#e2d7bd";
    ctx.font = "700 11px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(
      secretGarden.notice.text,
      secretGarden.notice.x,
      secretGarden.notice.y - 15 - progress * 16
    );
    ctx.restore();
  }
}

/**
 * Draws inset ponds and worn stone walks beneath the readable grid lines.
 */
function drawGardenLandscape() {
  if (isAutumnForest()) {
    drawAutumnForestLandscape();
    return;
  }

  if (isEnchantedGarden()) {
    drawEnchantedGardenLandscape();
    return;
  }

  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const center = (col, row) => ({
    x: gridBounds.offsetX + col * tileSize + tileSize / 2,
    y: gridBounds.offsetY + row * tileSize + tileSize / 2,
  });

  const ponds = [
    { ...center(4, 3), rx: 34, ry: 23, phase: 0.2 },
    { ...center(25, 13), rx: 36, ry: 22, phase: 2.4 },
  ];
  for (const pond of ponds) {
    ctx.save();
    ctx.translate(pond.x, pond.y);
    ctx.rotate(-0.12);
    ctx.fillStyle = "rgba(2, 12, 8, 0.58)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.72)";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.ellipse(0, 3, pond.rx + 4, pond.ry + 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = "#596f48";
    ctx.beginPath();
    ctx.ellipse(0, 0, pond.rx + 3, pond.ry + 2, 0, 0, Math.PI * 2);
    ctx.fill();

    const water = ctx.createLinearGradient(-pond.rx, -pond.ry, pond.rx, pond.ry);
    water.addColorStop(0, "#184e42");
    water.addColorStop(0.45, "#247d68");
    water.addColorStop(1, "#123a38");
    ctx.fillStyle = water;
    ctx.beginPath();
    ctx.ellipse(0, -1, pond.rx, pond.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(171, 235, 182, 0.48)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, -1, pond.rx - 2, pond.ry - 2, 0, Math.PI * 1.08, Math.PI * 1.84);
    ctx.stroke();

    const shimmer = Math.sin(gameState.loop.lastTimestamp * 0.002 + pond.phase);
    ctx.strokeStyle = `rgba(199, 244, 194, ${0.22 + (shimmer + 1) * 0.08})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-pond.rx * 0.42, -4 + shimmer);
    ctx.quadraticCurveTo(-pond.rx * 0.12, -8 + shimmer, pond.rx * 0.12, -5 + shimmer);
    ctx.moveTo(pond.rx * 0.22, 6 - shimmer);
    ctx.quadraticCurveTo(pond.rx * 0.42, 3 - shimmer, pond.rx * 0.62, 5 - shimmer);
    ctx.stroke();

    ctx.fillStyle = "rgba(129, 201, 111, 0.86)";
    ctx.beginPath();
    ctx.ellipse(-pond.rx * 0.42, 4, 7, 3.1, -0.3, 0, Math.PI * 2);
    ctx.ellipse(pond.rx * 0.4, -8, 5.5, 2.6, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(220, 247, 176, 0.68)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-pond.rx * 0.48, 4);
    ctx.lineTo(-pond.rx * 0.36, 4);
    ctx.moveTo(pond.rx * 0.34, -8);
    ctx.lineTo(pond.rx * 0.46, -8);
    ctx.stroke();
    ctx.restore();

    for (let stone = 0; stone < 10; stone++) {
      const angle = (stone / 10) * Math.PI * 2;
      const wobble = seededValue(stone + pond.phase * 30) * 4 - 2;
      const stoneX = pond.x + Math.cos(angle) * (pond.rx + wobble);
      const stoneY = pond.y + Math.sin(angle) * (pond.ry + wobble);
      ctx.fillStyle = stone % 2 === 0 ? "#8c956d" : "#6f7d5d";
      ctx.beginPath();
      ctx.ellipse(stoneX, stoneY, 3.1, 2.2, angle, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(218, 218, 164, 0.38)";
      ctx.lineWidth = 0.55;
      ctx.stroke();
    }
  }

  const mainWalk = [
    center(0, 9),
    center(4, 9),
    center(7, 10),
    center(9, 12),
    center(13, 12),
  ];
  const sideWalk = [center(29, 5), center(26, 6), center(24, 8), center(23, 10)];
  for (const [index, points] of [mainWalk, sideWalk].entries()) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let point = 1; point < points.length; point++) {
      ctx.lineTo(points[point].x, points[point].y);
    }
    ctx.strokeStyle = "rgba(1, 9, 5, 0.52)";
    ctx.lineWidth = index === 0 ? 20 : 17;
    ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
    ctx.shadowBlur = 6;
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = index === 0 ? "#65704e" : "#606c4d";
    ctx.lineWidth = index === 0 ? 16 : 13;
    ctx.stroke();
    ctx.strokeStyle = "rgba(198, 185, 133, 0.36)";
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 4]);
    ctx.stroke();
    ctx.restore();

    const steps = index === 0 ? 17 : 10;
    for (let step = 0; step < steps; step++) {
      const pointIndex = Math.min(points.length - 2, Math.floor((step / steps) * (points.length - 1)));
      const segmentProgress = (step / steps) * (points.length - 1) - pointIndex;
      const start = points[pointIndex];
      const end = points[pointIndex + 1];
      const stoneX = start.x + (end.x - start.x) * segmentProgress;
      const stoneY = start.y + (end.y - start.y) * segmentProgress;
      const stoneSeed = step + index * 29;
      ctx.fillStyle = step % 2 === 0 ? "rgba(177, 166, 119, 0.78)" : "rgba(130, 137, 100, 0.82)";
      ctx.beginPath();
      ctx.ellipse(
        stoneX + seededValue(stoneSeed + 1) * 3 - 1.5,
        stoneY + seededValue(stoneSeed + 4) * 3 - 1.5,
        3.4 + seededValue(stoneSeed + 7) * 1.5,
        2.1 + seededValue(stoneSeed + 11),
        seededValue(stoneSeed + 13) * 0.6,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }
}

function drawEnchantedGardenLandscape() {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const center = (col, row) => ({
    x: gridBounds.offsetX + col * tileSize + tileSize / 2,
    y: gridBounds.offsetY + row * tileSize + tileSize / 2,
  });
  const time = gameState.loop.lastTimestamp * 0.001;

  const gate = center(15, 2);
  ctx.save();
  ctx.translate(gate.x, gate.y);
  ctx.fillStyle = "rgba(3, 10, 22, 0.56)";
  ctx.beginPath();
  ctx.ellipse(0, 15, 39, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  const stone = ctx.createLinearGradient(-34, 0, 34, 0);
  stone.addColorStop(0, "#39485d");
  stone.addColorStop(0.5, "#8691a9");
  stone.addColorStop(1, "#35455b");
  ctx.fillStyle = stone;
  ctx.fillRect(-32, -20, 8, 34);
  ctx.fillRect(24, -20, 8, 34);
  ctx.beginPath();
  ctx.moveTo(-34, -18);
  ctx.quadraticCurveTo(-31, -42, 0, -42);
  ctx.quadraticCurveTo(31, -42, 34, -18);
  ctx.lineTo(26, -18);
  ctx.quadraticCurveTo(23, -34, 0, -34);
  ctx.quadraticCurveTo(-23, -34, -26, -18);
  ctx.closePath();
  ctx.fill();

  const portal = ctx.createRadialGradient(0, -11, 1, 0, -11, 27);
  portal.addColorStop(0, "rgba(110, 229, 243, 0.68)");
  portal.addColorStop(0.48, "rgba(135, 115, 238, 0.42)");
  portal.addColorStop(1, "rgba(121, 104, 221, 0)");
  ctx.fillStyle = portal;
  ctx.beginPath();
  ctx.ellipse(0, -11, 24, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(179, 213, 255, 0.74)";
  ctx.shadowColor = "rgba(136, 179, 255, 0.8)";
  ctx.shadowBlur = 12;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, -15, 27, Math.PI, Math.PI * 2);
  ctx.stroke();
  for (let rune = 0; rune < 5; rune++) {
    const angle = Math.PI + ((rune + 0.5) / 5) * Math.PI;
    const runeX = Math.cos(angle) * 29;
    const runeY = -15 + Math.sin(angle) * 29;
    ctx.fillStyle = rune % 2 === 0 ? "#a5f8ee" : "#dfb5ff";
    ctx.beginPath();
    ctx.arc(runeX, runeY, 1.5 + (Math.sin(time * 2 + rune) + 1) * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const tree = center(8, 8);
  ctx.save();
  ctx.translate(tree.x, tree.y);
  ctx.fillStyle = "rgba(1, 9, 16, 0.48)";
  ctx.beginPath();
  ctx.ellipse(0, 14, 35, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  const trunk = ctx.createLinearGradient(-10, 0, 11, 0);
  trunk.addColorStop(0, "#332b48");
  trunk.addColorStop(0.48, "#80607e");
  trunk.addColorStop(1, "#282943");
  ctx.fillStyle = trunk;
  ctx.beginPath();
  ctx.moveTo(-9, 13);
  ctx.lineTo(-7, -21);
  ctx.lineTo(-2, -28);
  ctx.lineTo(5, -24);
  ctx.lineTo(9, 13);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(173, 132, 204, 0.5)";
  ctx.lineWidth = 1;
  ctx.stroke();
  const canopy = [
    { x: -18, y: -25, r: 19, color: "#245e61" },
    { x: 0, y: -36, r: 24, color: "#246d69" },
    { x: 19, y: -25, r: 19, color: "#27596c" },
    { x: 1, y: -16, r: 19, color: "#315f68" },
  ];
  for (const lobe of canopy) {
    ctx.fillStyle = lobe.color;
    ctx.shadowColor = "rgba(87, 234, 224, 0.3)";
    ctx.shadowBlur = 9;
    ctx.beginPath();
    ctx.arc(lobe.x, lobe.y + Math.sin(time + lobe.x) * 1.2, lobe.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(149, 242, 224, 0.22)";
    ctx.stroke();
  }
  ctx.fillStyle = "#b8a5ff";
  for (const bloom of [{ x: -15, y: -29 }, { x: 3, y: -46 }, { x: 17, y: -22 }]) {
    ctx.shadowColor = "rgba(181, 139, 255, 0.9)";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(bloom.x, bloom.y, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const pond = center(20, 11);
  ctx.save();
  ctx.translate(pond.x, pond.y);
  ctx.rotate(0.08);
  ctx.fillStyle = "rgba(1, 8, 15, 0.62)";
  ctx.shadowColor = "rgba(24, 12, 49, 0.8)";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.ellipse(0, 4, 62, 33, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#384b63";
  ctx.beginPath();
  ctx.ellipse(0, 0, 60, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  const water = ctx.createLinearGradient(-54, -28, 54, 28);
  water.addColorStop(0, "#176f78");
  water.addColorStop(0.45, "#265c83");
  water.addColorStop(1, "#342c66");
  ctx.fillStyle = water;
  ctx.beginPath();
  ctx.ellipse(0, -2, 55, 27, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(117, 230, 235, 0.72)";
  ctx.shadowColor = "rgba(80, 225, 245, 0.75)";
  ctx.shadowBlur = 9;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(0, -2, 51, 24, 0, Math.PI * 1.04, Math.PI * 1.92);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = "rgba(172, 246, 230, 0.8)";
  ctx.beginPath();
  ctx.ellipse(-18, -6, 8, 3.2, -0.3, 0, Math.PI * 2);
  ctx.ellipse(22, 8, 6, 2.8, 0.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(225, 255, 238, 0.86)";
  ctx.beginPath();
  ctx.moveTo(-22, -6);
  ctx.lineTo(-13, -6);
  ctx.moveTo(19, 8);
  ctx.lineTo(25, 8);
  ctx.stroke();
  for (let sparkle = 0; sparkle < 5; sparkle++) {
    const sparkleX = Math.sin(time * 0.7 + sparkle * 2) * 37;
    const sparkleY = Math.cos(time * 0.85 + sparkle * 1.7) * 15;
    const sparkleSize = 1 + (Math.sin(time * 2 + sparkle) + 1) * 0.8;
    ctx.fillStyle = "rgba(210, 253, 255, 0.92)";
    ctx.shadowColor = "rgba(98, 229, 255, 0.95)";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(sparkleX, sparkleY, sparkleSize, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const paths = [
    [center(0, 13), center(5, 12), center(9, 10), center(13, 10), center(17, 12)],
    [center(29, 4), center(26, 6), center(23, 7), center(21, 9)],
  ];
  for (const [pathIndex, points] of paths.entries()) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let index = 1; index < points.length; index++) {
      ctx.lineTo(points[index].x, points[index].y);
    }
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(1, 9, 18, 0.65)";
    ctx.lineWidth = pathIndex === 0 ? 20 : 16;
    ctx.stroke();
    ctx.strokeStyle = pathIndex === 0 ? "#415365" : "#4b536b";
    ctx.lineWidth = pathIndex === 0 ? 15 : 12;
    ctx.stroke();
    ctx.strokeStyle = "rgba(158, 207, 220, 0.38)";
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 5]);
    ctx.stroke();
    ctx.restore();
    const stones = pathIndex === 0 ? 19 : 10;
    for (let index = 0; index < stones; index++) {
      const progress = index / stones;
      const segment = Math.min(points.length - 2, Math.floor(progress * (points.length - 1)));
      const fraction = progress * (points.length - 1) - segment;
      const start = points[segment];
      const end = points[segment + 1];
      const x = start.x + (end.x - start.x) * fraction;
      const y = start.y + (end.y - start.y) * fraction;
      ctx.fillStyle = index % 2 === 0 ? "#9ba6ac" : "#707c92";
      ctx.beginPath();
      ctx.ellipse(x, y, 3.5 + seededValue(index + 12) * 1.2, 2.1, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(197, 230, 240, 0.42)";
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }
  }

  for (const crystal of [
    { position: center(2, 4), size: 12, color: "#67d9e7" },
    { position: center(27, 9), size: 15, color: "#ae85ef" },
    { position: center(13, 14), size: 9, color: "#9ce8d5" },
  ]) {
    const { x, y } = crystal.position;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(2, 10, 18, 0.46)";
    ctx.beginPath();
    ctx.ellipse(0, crystal.size * 0.75, crystal.size * 0.72, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = crystal.color;
    ctx.shadowColor = crystal.color;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(0, -crystal.size);
    ctx.lineTo(crystal.size * 0.44, -2);
    ctx.lineTo(crystal.size * 0.24, crystal.size * 0.72);
    ctx.lineTo(-crystal.size * 0.34, crystal.size * 0.55);
    ctx.lineTo(-crystal.size * 0.54, -2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(222, 255, 255, 0.72)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }
}

/**
 * Draws gently drifting fireflies across the enchanted garden.
 */
function drawEnchantedFireflies() {
  const { ctx } = gameState;
  const time = gameState.loop.lastTimestamp * 0.001;
  for (let index = 0; index < 22; index++) {
    const seed = index * 19.7;
    const baseX = 44 + seededValue(seed + 3) * 812;
    const baseY = 38 + seededValue(seed + 8) * 484;
    const phase = seededValue(seed + 11) * Math.PI * 2;
    const x = baseX + Math.sin(time * 0.34 + phase) * (8 + seededValue(seed + 14) * 14);
    const y = baseY + Math.cos(time * 0.28 + phase) * (6 + seededValue(seed + 16) * 10);
    const pulse = (Math.sin(time * 1.8 + phase) + 1) * 0.5;
    const radius = 1.2 + pulse * 1.3;
    const color = index % 3 === 0 ? "#d9b2ff" : index % 3 === 1 ? "#83f4e3" : "#a9d8ff";
    const glow = ctx.createRadialGradient(x, y, 0, x, y, 8 + pulse * 5);
    glow.addColorStop(0, color);
    glow.addColorStop(0.22, `${color}bb`);
    glow.addColorStop(1, `${color}00`);
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 8 + pulse * 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.52 + pulse * 0.48;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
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
  ctx.shadowColor = isEternalKingdom()
    ? "rgba(164, 179, 137, 0.22)"
    : isEnchantedGarden()
      ? "rgba(117, 184, 255, 0.68)"
      : "rgba(76, 227, 150, 0.5)";
  ctx.shadowBlur = isEternalKingdom() ? 2 : 9;
  ctx.fillStyle = isEternalKingdom()
    ? "rgba(143, 166, 126, 0.1)"
    : isEnchantedGarden()
      ? "rgba(73, 158, 197, 0.16)"
      : "rgba(52, 190, 118, 0.12)";
  ctx.fillRect(x + 3, y + 3, tileSize - 6, tileSize - 6);
  ctx.strokeStyle = isEternalKingdom()
    ? "rgba(186, 195, 154, 0.56)"
    : isEnchantedGarden()
      ? "rgba(141, 207, 255, 0.82)"
      : "rgba(113, 244, 174, 0.62)";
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
  ctx.strokeStyle = isEternalKingdom()
    ? "rgba(205, 194, 162, 0.68)"
    : "rgba(169, 255, 207, 0.88)";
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

  ctx.shadowColor = isEternalKingdom()
    ? "rgba(161, 181, 139, 0.28)"
    : isEnchantedGarden()
      ? "rgba(141, 126, 255, 0.96)"
      : "rgba(63, 255, 151, 0.9)";
  ctx.shadowBlur = isEternalKingdom() ? 1 : 11 + pulse * 7;
  ctx.strokeStyle = isEternalKingdom()
    ? `rgba(152, 177, 132, ${0.38 + pulse * 0.08})`
    : isEnchantedGarden()
      ? `rgba(125, 221, 255, ${0.48 + pulse * 0.22})`
      : `rgba(51, 238, 131, ${0.42 + pulse * 0.18})`;
  ctx.lineWidth = 7;
  ctx.stroke();

  ctx.shadowBlur = isEternalKingdom() ? 0 : 5 + pulse * 4;
  ctx.strokeStyle = isEternalKingdom()
    ? `rgba(207, 194, 159, ${0.58 + pulse * 0.08})`
    : isEnchantedGarden()
      ? `rgba(226, 192, 255, ${0.78 + pulse * 0.18})`
      : `rgba(117, 255, 176, ${0.78 + pulse * 0.18})`;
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
  ctx.shadowColor = isEternalKingdom()
    ? "rgba(170, 182, 146, 0.36)"
    : isEnchantedGarden()
      ? "rgba(132, 154, 255, 0.98)"
      : "rgba(92, 255, 165, 0.95)";
  ctx.shadowBlur = isEternalKingdom() ? 1 : isEnchantedGarden() ? 26 : 22;
  ctx.strokeStyle = isEternalKingdom()
    ? "rgba(193, 196, 159, 0.64)"
    : isEnchantedGarden()
      ? "rgba(184, 222, 255, 0.98)"
      : "rgba(157, 255, 194, 0.95)";
  ctx.lineWidth = isEternalKingdom() ? 2 : 4;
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
  closureGlow.addColorStop(
    0,
    isEternalKingdom() ? "rgba(214, 205, 171, 0.32)" : "rgba(198, 255, 216, 0.9)"
  );
  closureGlow.addColorStop(
    0.35,
    isEternalKingdom() ? "rgba(154, 177, 134, 0.22)" : "rgba(96, 255, 163, 0.52)"
  );
  closureGlow.addColorStop(
    1,
    isEternalKingdom() ? "rgba(145, 161, 122, 0)" : "rgba(76, 227, 150, 0)"
  );
  ctx.fillStyle = closureGlow;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
  ctx.fill();

  if (isEnchantedGarden()) {
    ctx.globalCompositeOperation = "lighter";
    for (let particle = 0; particle < 14; particle++) {
      const angle = (particle / 14) * Math.PI * 2 + progress * 2.8;
      const distance = 7 + progress * 27 + (particle % 3) * 2;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;
      const particleRadius = (1 - progress) * (1.2 + (particle % 2) * 0.7);
      ctx.fillStyle = particle % 2 === 0
        ? `rgba(177, 235, 255, ${fade})`
        : `rgba(222, 175, 255, ${fade})`;
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 7;
      ctx.beginPath();
      ctx.arc(x, y, particleRadius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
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
  ctx.strokeStyle = isEternalKingdom()
    ? "rgba(191, 184, 151, 0.085)"
    : isEnchantedGarden()
      ? "rgba(159, 211, 227, 0.17)"
      : GAME_CONFIG.palette.gridLineLight;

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
  const borderPulse = isEternalKingdom()
    ? 0
    : 0.55 + (Math.sin(gameState.loop.lastTimestamp * 0.0017) + 1) * 0.18;
  ctx.shadowColor = isEternalKingdom()
    ? "rgba(177, 164, 129, 0.28)"
    : isEnchantedGarden()
      ? `rgba(125, 205, 255, ${borderPulse})`
      : `rgba(238, 209, 122, ${borderPulse})`;
  ctx.shadowBlur = isEternalKingdom() ? 0 : 7 + borderPulse * 9;
  ctx.strokeStyle = isEternalKingdom()
    ? "rgba(190, 177, 140, 0.5)"
    : isEnchantedGarden()
      ? `rgba(174, 221, 255, ${0.44 + borderPulse * 0.44})`
      : `rgba(255, 224, 139, ${0.42 + borderPulse * 0.42})`;
  ctx.lineWidth = 2;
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
  ctx.strokeStyle = isEternalKingdom()
    ? "rgba(203, 199, 168, 0.24)"
    : "rgba(220, 255, 232, 0.35)";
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
  ctx.strokeStyle = isEternalKingdom() ? "#748365" : "#3aa86b";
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
  ctx.fillStyle = isEternalKingdom() ? "#687759" : "#2b8050";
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
 * Draws a tiny pair of forest mushrooms with a warm, softly lit cap.
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} capColor
 */
function drawMushrooms(ctx, capColor) {
  ctx.fillStyle = "rgba(4, 14, 8, 0.52)";
  ctx.beginPath();
  ctx.ellipse(0, 5, 7, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = isEternalKingdom() ? "#c7b99b" : "#e7d8b2";
  ctx.beginPath();
  ctx.roundRect(-3.2, -1, 2.4, 5, 1);
  ctx.roundRect(2, 0, 2, 4, 1);
  ctx.fill();

  ctx.fillStyle = capColor;
  ctx.shadowColor = isEternalKingdom()
    ? "rgba(174, 151, 129, 0.12)"
    : "rgba(238, 209, 122, 0.42)";
  ctx.shadowBlur = isEternalKingdom() ? 0 : 4;
  ctx.beginPath();
  ctx.ellipse(-2, -1.5, 4.5, 2.8, -0.08, Math.PI, Math.PI * 2);
  ctx.ellipse(3, -0.5, 3.2, 2.1, 0.08, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.fillStyle = isEternalKingdom()
    ? "rgba(219, 204, 174, 0.48)"
    : "rgba(255, 246, 218, 0.85)";
  ctx.beginPath();
  ctx.arc(-3.5, -2.2, 0.7, 0, Math.PI * 2);
  ctx.arc(2.5, -1.2, 0.55, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draws a small layered canopy tree with a shaded trunk.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} shade
 */
function drawMiniTree(ctx, shade) {
  const canopy = isEternalKingdom()
    ? shade > 0.5
      ? ["#647b58", "#53694e", "#82906a"]
      : ["#596f50", "#4b6147", "#778764"]
    : shade > 0.5
      ? ["#3c9b57", "#267744", "#72b94f"]
      : ["#347f4c", "#1f603a", "#5aa04b"];
  ctx.fillStyle = "rgba(2, 10, 6, 0.38)";
  ctx.beginPath();
  ctx.ellipse(0, 7, 9.5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();

  const trunk = ctx.createLinearGradient(-2, 0, 3, 0);
  trunk.addColorStop(0, isEternalKingdom() ? "#5d513d" : "#66492c");
  trunk.addColorStop(0.55, isEternalKingdom() ? "#8b7655" : "#a57443");
  trunk.addColorStop(1, isEternalKingdom() ? "#514834" : "#57391f");
  ctx.fillStyle = trunk;
  ctx.beginPath();
  ctx.moveTo(-2, 7);
  ctx.lineTo(-1.5, -4);
  ctx.lineTo(1.5, -6);
  ctx.lineTo(3, 7);
  ctx.closePath();
  ctx.fill();

  const lobes = [
    { x: -5, y: -5, radius: 5.3, color: canopy[1] },
    { x: 1, y: -8, radius: 6.4, color: canopy[0] },
    { x: 6, y: -4, radius: 4.7, color: canopy[2] },
    { x: 0, y: -2, radius: 5.5, color: canopy[1] },
  ];
  for (const lobe of lobes) {
    ctx.fillStyle = lobe.color;
    ctx.beginPath();
    ctx.arc(lobe.x, lobe.y, lobe.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isEternalKingdom()
      ? "rgba(190, 196, 158, 0.2)"
      : "rgba(183, 243, 145, 0.25)";
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }

  ctx.fillStyle = isEternalKingdom()
    ? "rgba(192, 198, 155, 0.3)"
    : "rgba(205, 255, 164, 0.48)";
  ctx.beginPath();
  ctx.arc(-1.4, -10.3, 1.1, 0, Math.PI * 2);
  ctx.arc(5, -5.7, 0.8, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draws a compact, multi-tone garden shrub.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} shade
 */
function drawBush(ctx, shade) {
  const baseColor = isEternalKingdom()
    ? shade > 0.5
      ? "#617454"
      : "#4d6549"
    : shade > 0.5
      ? "#3d9650"
      : "#286d40";
  ctx.fillStyle = "rgba(2, 10, 6, 0.38)";
  ctx.beginPath();
  ctx.ellipse(0, 5, 9, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.arc(-5, 1, 4.8, 0, Math.PI * 2);
  ctx.arc(0, -1.5, 6.3, 0, Math.PI * 2);
  ctx.arc(5, 1, 4.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = isEternalKingdom()
    ? "rgba(164, 176, 132, 0.3)"
    : "rgba(153, 226, 112, 0.62)";
  ctx.beginPath();
  ctx.ellipse(-1.5, -4.1, 2.8, 1.2, -0.5, 0, Math.PI * 2);
  ctx.ellipse(4.2, -1.3, 2.2, 1, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = isEternalKingdom()
    ? "rgba(190, 169, 132, 0.48)"
    : "rgba(238, 209, 122, 0.82)";
  ctx.beginPath();
  ctx.arc(-4.7, 0, 0.8, 0, Math.PI * 2);
  ctx.arc(3.2, 2, 0.75, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draws a small cluster of polished river stones.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} shade
 */
function drawRockCluster(ctx, shade) {
  const colors = isEnchantedGarden()
    ? shade > 0.5
      ? ["#556a8b", "#8096bb", "#484d7c"]
      : ["#42677a", "#6592a4", "#404c73"]
    : shade > 0.5
      ? ["#84947b", "#a9ad8b", "#5e735f"]
      : ["#687d70", "#929c80", "#51695e"];
  ctx.fillStyle = isEnchantedGarden()
    ? "rgba(1, 6, 18, 0.52)"
    : "rgba(1, 8, 5, 0.45)";
  ctx.beginPath();
  ctx.ellipse(0, 4, 9, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();

  const stones = [
    { x: -4.5, y: 1, rx: 4.2, ry: 2.7, color: colors[0] },
    { x: 1.5, y: 0, rx: 5, ry: 3.5, color: colors[1] },
    { x: 6, y: 2, rx: 3.3, ry: 2.2, color: colors[2] },
  ];
  for (const stone of stones) {
    ctx.fillStyle = stone.color;
    ctx.beginPath();
    ctx.ellipse(stone.x, stone.y, stone.rx, stone.ry, -0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isEnchantedGarden()
      ? "rgba(183, 213, 255, 0.46)"
      : "rgba(221, 231, 189, 0.34)";
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.fillStyle = isEnchantedGarden()
      ? "rgba(187, 241, 255, 0.46)"
      : "rgba(244, 246, 211, 0.42)";
    ctx.beginPath();
    ctx.ellipse(stone.x - 1, stone.y - 1.2, stone.rx * 0.42, 0.7, -0.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCrystalCluster(ctx, shade) {
  const colors = shade > 0.5
    ? ["#8b70e8", "#b39cff", "#5b9ee6"]
    : ["#43c7c2", "#99f2e7", "#5687d7"];
  ctx.fillStyle = "rgba(1, 8, 18, 0.48)";
  ctx.beginPath();
  ctx.ellipse(0, 5, 8, 2.7, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let point = 0; point < 3; point++) {
    const height = 7 + point * 2;
    const x = (point - 1) * 4.4;
    ctx.fillStyle = colors[point];
    ctx.shadowColor = colors[point];
    ctx.shadowBlur = 7;
    ctx.beginPath();
    ctx.moveTo(x, -height);
    ctx.lineTo(x + 2.5, 0);
    ctx.lineTo(x + 1.5, 4);
    ctx.lineTo(x - 2, 4);
    ctx.lineTo(x - 2.8, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(229, 255, 255, 0.62)";
    ctx.lineWidth = 0.65;
    ctx.stroke();
  }
  ctx.shadowBlur = 0;
}

function drawAncientTree(ctx, shade, time) {
  ctx.fillStyle = "rgba(2, 8, 18, 0.4)";
  ctx.beginPath();
  ctx.ellipse(0, 7, 10, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  const trunk = ctx.createLinearGradient(-3, 0, 3, 0);
  trunk.addColorStop(0, "#35304e");
  trunk.addColorStop(0.5, "#a17b8a");
  trunk.addColorStop(1, "#3b354c");
  ctx.fillStyle = trunk;
  ctx.beginPath();
  ctx.moveTo(-2.6, 6);
  ctx.lineTo(-2, -4);
  ctx.lineTo(0, -7);
  ctx.lineTo(2.2, -4);
  ctx.lineTo(3, 6);
  ctx.closePath();
  ctx.fill();
  const greens = shade > 0.5
    ? ["#386c79", "#4b8e82", "#657cbb"]
    : ["#286c67", "#367d77", "#4e73a5"];
  const leaves = [
    { x: -5, y: -4, r: 4.1 },
    { x: 0, y: -8, r: 5.2 },
    { x: 5, y: -4, r: 4.3 },
    { x: 0, y: -2, r: 4.3 },
  ];
  leaves.forEach((leaf, index) => {
    ctx.fillStyle = greens[index % greens.length];
    ctx.shadowColor = "rgba(102, 236, 220, 0.58)";
    ctx.shadowBlur = 5 + (Math.sin(time * 2 + index) + 1) * 2;
    ctx.beginPath();
    ctx.arc(leaf.x, leaf.y + Math.sin(time + index) * 0.45, leaf.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.shadowBlur = 0;
}

/**
 * Draws a botanical guard with a theme-specific cap and uniform.
 * @param {object} guard
 */
function drawGuard(guard) {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const colors = isEternalKingdom()
    ? {
        ...guard.appearance,
        body: "#594f40",
        bodyHighlight: "#897a60",
        hat: guard.theme === "fern" ? "#52674d" : "#795e5b",
        hatHighlight: guard.theme === "fern" ? "#81906b" : "#ad847a",
        accent: "#c5b18a",
        eyes: "#e5d7b6",
      }
    : guard.appearance;
  const centerX = gridBounds.offsetX + guard.visualCol * tileSize + tileSize / 2;
  const centerY = gridBounds.offsetY + guard.visualRow * tileSize + tileSize / 2;
  const bob = Math.sin(guard.idlePhase) * 1.1;
  const breathing = 1 + Math.sin(guard.idlePhase * 0.7) * 0.035;

  ctx.save();
  ctx.translate(centerX, centerY + bob);

  ctx.fillStyle = "rgba(2, 10, 6, 0.58)";
  ctx.beginPath();
  ctx.ellipse(0, 7, 8, 3.4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.scale(1, breathing);
  ctx.fillStyle = colors.body;
  ctx.beginPath();
  ctx.ellipse(0, 3, 7.7, 6.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = colors.bodyHighlight;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = colors.accent;
  ctx.fillRect(-1, 2, 2, 5);

  ctx.fillStyle = "#e7c89d";
  ctx.beginPath();
  ctx.ellipse(0, -2, 5.5, 4.7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(48, 36, 27, 0.72)";
  ctx.lineWidth = 0.8;
  ctx.stroke();

  ctx.fillStyle = colors.hat;
  ctx.beginPath();
  ctx.ellipse(0, -5, 9.2, 2.7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-6.5, -5);
  ctx.quadraticCurveTo(-5.4, -12, 0, -11.5);
  ctx.quadraticCurveTo(5.4, -12, 6.5, -5);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = colors.hatHighlight;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = colors.eyes;
  ctx.beginPath();
  ctx.arc(guard.facingX > 0 ? 2 : -2, -2, 0.85, 0, Math.PI * 2);
  ctx.fill();

  if (guard.theme === "fern") {
    ctx.save();
    ctx.translate(0, -11);
    ctx.rotate(-0.2);
    drawLeafCluster(ctx, colors.hatHighlight);
    ctx.restore();
  } else {
    ctx.save();
    ctx.translate(0, -11);
    drawFlowerPatch(ctx, colors.hatHighlight, colors.accent);
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Draws all greenhouse guards above the garden decorations.
 */
function drawGuards() {
  for (const guard of gameState.guards) {
    drawGuard(guard);
  }
}

/**
 * Draws all botanical decorations stored in the gardenGrid tiles.
 */
function drawGardenDecorations() {
  const { ctx, gardenGrid, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const animationTime = gameState.loop.lastTimestamp * 0.001;

  for (let row = 0; row < gardenGrid.length; row++) {
    for (let col = 0; col < gardenGrid[row].length; col++) {
      const { decor } = gardenGrid[row][col];
      if (!decor) {
        continue;
      }

      const centerX = gridBounds.offsetX + col * tileSize + tileSize / 2 + decor.offsetX;
      const centerY = gridBounds.offsetY + row * tileSize + tileSize / 2 + decor.offsetY;
      const sway = Math.sin(animationTime * 1.2 + col * 0.73 + row * 0.41) * 0.035;
      const enchantedPlant =
        decor.kind === "glowFlower" ||
        decor.kind === "glowMushroom" ||
        decor.kind === "crystal" ||
        decor.kind === "ancientTree" ||
        decor.kind === "luminousBush" ||
        decor.kind === "starBloom";

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(decor.rotation + sway);
      const bloom = enchantedPlant
        ? 1 + Math.sin(animationTime * 1.7 + row * 0.8 + col * 0.6) * 0.045
        : 1;
      ctx.scale(decor.scale * bloom, decor.scale * bloom);

      if (decor.kind === "flower") {
        ctx.shadowColor = isEternalKingdom()
          ? "rgba(189, 154, 145, 0.16)"
          : "rgba(238, 209, 122, 0.48)";
        ctx.shadowBlur = isEternalKingdom()
          ? 0
          : 2 + (Math.sin(animationTime * 2 + row + col) + 1) * 1.5;
        drawFlowerPatch(ctx, decor.petals, decor.center);
      } else if (decor.kind === "glowFlower" || decor.kind === "starBloom") {
        const shimmer = (Math.sin(animationTime * 2.2 + row + col) + 1) * 0.5;
        ctx.shadowColor = decor.kind === "starBloom"
          ? "rgba(190, 132, 255, 0.95)"
          : "rgba(99, 231, 244, 0.95)";
        ctx.shadowBlur = 6 + shimmer * 8;
        drawFlowerPatch(ctx, decor.petals, decor.center);
        if (decor.kind === "starBloom") {
          ctx.fillStyle = "rgba(231, 218, 255, 0.9)";
          ctx.beginPath();
          ctx.arc(0, -1, 0.7 + shimmer * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (decor.kind === "leaf") {
        drawLeafCluster(ctx, decor.color);
      } else if (decor.kind === "sprout") {
        drawSprout(ctx, decor.color);
      } else if (decor.kind === "mossTuft") {
        drawMossTuft(ctx, decor.color);
      } else if (decor.kind === "mushroom") {
        drawMushrooms(ctx, decor.cap);
      } else if (decor.kind === "rock") {
        drawRockCluster(ctx, decor.shade);
      } else if (decor.kind === "bush") {
        drawBush(ctx, decor.shade);
      } else if (decor.kind === "tree") {
        drawMiniTree(ctx, decor.shade);
      } else if (decor.kind === "glowMushroom") {
        ctx.shadowColor = decor.cap;
        ctx.shadowBlur = 5 + (Math.sin(animationTime * 2 + row + col) + 1) * 3;
        drawMushrooms(ctx, decor.cap);
      } else if (decor.kind === "crystal") {
        drawCrystalCluster(ctx, decor.shade);
      } else if (decor.kind === "ancientTree") {
        drawAncientTree(ctx, decor.shade, animationTime);
      } else if (decor.kind === "luminousBush") {
        ctx.shadowColor = decor.shade > 0.5 ? "#aa83fa" : "#71e5d2";
        ctx.shadowBlur = 4 + (Math.sin(animationTime * 1.5 + row + col) + 1) * 3;
        drawBush(ctx, decor.shade);
      } else if (decor.kind === "rootBarrier") {
        drawGardenObstacle(ctx, decor.rotation, animationTime);
      }

      ctx.restore();
    }
  }
}

/**
 * Draws a compact, clearly impassable cluster of enchanted roots and stones.
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} rotation
 * @param {number} time
 */
function drawGardenObstacle(ctx, rotation, time) {
  ctx.save();
  ctx.rotate(rotation * 0.45);
  ctx.fillStyle = "rgba(2, 8, 18, 0.58)";
  ctx.beginPath();
  ctx.ellipse(0, 5, 10.5, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#65738a";
  ctx.strokeStyle = "rgba(188, 219, 255, 0.58)";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(-9, 3);
  ctx.lineTo(-7, -3);
  ctx.lineTo(-2, -6);
  ctx.lineTo(1, -3);
  ctx.lineTo(5, -7);
  ctx.lineTo(9, -2);
  ctx.lineTo(8, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = "rgba(166, 142, 235, 0.9)";
  ctx.shadowColor = "rgba(152, 126, 255, 0.82)";
  ctx.shadowBlur = 3 + (Math.sin(time * 2.2 + rotation) + 1) * 2;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-8, 2);
  ctx.quadraticCurveTo(-3, -1, 0, 3);
  ctx.quadraticCurveTo(4, 6, 8, 1);
  ctx.moveTo(-3, 0);
  ctx.lineTo(-5, -5);
  ctx.moveTo(3, 2);
  ctx.lineTo(5, -5);
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws the forest's ancient spirits, seed motes, and woodland obstacles.
 */
function drawAutumnForestObjects() {
  drawDecorativeForestTrees();
  drawAutumnForestTrees();
  drawAutumnForestRocksAndLogs();
  drawForestSeeds();
  drawForestCreatures();
}

function drawDecorativeForestTrees() {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const foliage = ["#a84d35", "#d18c43", "#b65a3b", "#c89d50", "#9b6438", "#cf9148"];

  for (const [index, tree] of FOREST_DECORATIVE_TREES.entries()) {
    const x = gridBounds.offsetX + tree.col * tileSize + tileSize / 2;
    const y = gridBounds.offsetY + tree.row * tileSize + tileSize / 2;
    const sway = Math.sin(gameState.loop.lastTimestamp * 0.0007 + index) * 1.2;

    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(35, 24, 16, 0.35)";
    ctx.beginPath();
    ctx.ellipse(0, 7, 17, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#735036";
    ctx.beginPath();
    ctx.moveTo(-4, 8);
    ctx.lineTo(-3, -9);
    ctx.lineTo(-10, -16);
    ctx.lineTo(-7, -18);
    ctx.lineTo(0, -11);
    ctx.lineTo(7, -19);
    ctx.lineTo(10, -16);
    ctx.lineTo(4, -8);
    ctx.lineTo(5, 8);
    ctx.closePath();
    ctx.fill();

    for (const [lobeIndex, lobe] of [
      { x: -9, y: -15, r: 10 },
      { x: 0, y: -22, r: 12 },
      { x: 10, y: -15, r: 10 },
      { x: 0, y: -11, r: 9 },
    ].entries()) {
      ctx.fillStyle = lobeIndex === 1 ? tree.shade : foliage[(index + lobeIndex) % foliage.length];
      ctx.shadowColor = tree.shade;
      ctx.shadowBlur = 4;
      ctx.beginPath();
      ctx.arc(lobe.x + sway, lobe.y, lobe.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(255, 207, 123, 0.55)";
    ctx.beginPath();
    ctx.arc(-4 + sway, -21, 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Draws each ancient tree's dormant form or softly growing restored canopy.
 */
function drawAutumnForestTrees() {
  const { ctx, forestAdventure, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const timeMs = gameState.loop.lastTimestamp;

  for (const [index, tree] of forestAdventure.trees.entries()) {
    const x = gridBounds.offsetX + tree.col * tileSize + tileSize / 2;
    const y = gridBounds.offsetY + tree.row * tileSize + tileSize / 2;
    const grow = tree.restored
      ? Math.min(1, Math.max(0, (timeMs - tree.restoredAtMs) / 2100))
      : 0;
    const growth = 0.6 + 0.4 * (1 - (1 - grow) ** 3);

    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(35, 24, 16, 0.38)";
    ctx.beginPath();
    ctx.ellipse(0, 7, 23 * growth, 8 * growth, 0, 0, Math.PI * 2);
    ctx.fill();

    const trunk = ctx.createLinearGradient(-7, 0, 8, 0);
    trunk.addColorStop(0, tree.restored ? "#68472b" : "#513a2b");
    trunk.addColorStop(0.5, tree.restored ? "#bb8350" : "#8a6040");
    trunk.addColorStop(1, tree.restored ? "#58402d" : "#51382b");
    ctx.fillStyle = trunk;
    ctx.strokeStyle = "rgba(255, 215, 151, 0.3)";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-7, 10);
    ctx.lineTo(-5, -12);
    ctx.lineTo(-13, -23);
    ctx.lineTo(-12, -30);
    ctx.lineTo(-3, -18);
    ctx.lineTo(1, -29);
    ctx.lineTo(4, -31);
    ctx.lineTo(3, -16);
    ctx.lineTo(14, -25);
    ctx.lineTo(15, -20);
    ctx.lineTo(5, -9);
    ctx.lineTo(7, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (tree.restored) {
      ctx.scale(growth, growth);
      const aura = ctx.createRadialGradient(0, -22, 3, 0, -22, 42);
      aura.addColorStop(0, `rgba(255, 218, 125, ${0.22 * (1 - grow * 0.45)})`);
      aura.addColorStop(1, "rgba(255, 184, 98, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -22, 42, 0, Math.PI * 2);
      ctx.fill();

      const canopy = [
        { x: -18, y: -27, r: 15, color: "#b65f35" },
        { x: -7, y: -37, r: 16, color: "#d8873d" },
        { x: 9, y: -38, r: 18, color: "#e9ae4e" },
        { x: 22, y: -27, r: 14, color: "#a84d32" },
        { x: 1, y: -22, r: 17, color: "#c87839" },
      ];
      for (const [lobeIndex, lobe] of canopy.entries()) {
        const sway = Math.sin(timeMs * 0.0012 + index + lobeIndex) * 1.2;
        ctx.fillStyle = lobe.color;
        ctx.shadowColor = lobe.color;
        ctx.shadowBlur = 7 + Math.sin(timeMs * 0.002 + lobeIndex) * 2;
        ctx.beginPath();
        ctx.arc(lobe.x + sway, lobe.y, lobe.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      for (let bloom = 0; bloom < 5; bloom++) {
        const angle = timeMs * 0.0007 + (Math.PI * 2 * bloom) / 5;
        const bloomX = Math.cos(angle) * (26 + Math.sin(timeMs * 0.002 + bloom) * 2);
        const bloomY = -26 + Math.sin(angle) * 22;
        ctx.fillStyle = bloom % 2 === 0 ? "#f8dfa0" : "#f2ae9a";
        ctx.shadowColor = "#ffda8b";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(bloomX, bloomY, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const bloom of [
        { x: -17, y: 7, color: "#f4d184" },
        { x: 0, y: 10, color: "#f4b7a2" },
        { x: 18, y: 7, color: "#f4d184" },
      ]) {
        ctx.fillStyle = bloom.color;
        ctx.shadowColor = bloom.color;
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(bloom.x, bloom.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.strokeStyle = "rgba(225, 175, 106, 0.7)";
      ctx.shadowColor = "rgba(255, 182, 91, 0.5)";
      ctx.shadowBlur = 5;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-3, -18);
      ctx.bezierCurveTo(5, -25, -5, -31, 4, -36);
      ctx.stroke();
      ctx.fillStyle = "rgba(181, 108, 61, 0.42)";
      ctx.beginPath();
      ctx.arc(-19, -25, 7, 0, Math.PI * 2);
      ctx.arc(20, -27, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowColor = "rgba(255, 211, 131, 0.8)";
      ctx.shadowBlur = 8;
      ctx.strokeStyle = "rgba(255, 216, 144, 0.85)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, -45, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#f4d184";
      ctx.font = "700 9px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(index + 1), 0, -45);
      ctx.shadowBlur = 0;
    }
    ctx.restore();
  }
}

/**
 * Draws the scattered river rocks and fallen timber that block individual cells.
 */
function drawAutumnForestRocksAndLogs() {
  const { ctx, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const logs = [
    { col: 8, row: 5, angle: -0.12 },
    { col: 9, row: 5, angle: -0.12 },
    { col: 19, row: 4, angle: 0.2 },
    { col: 20, row: 4, angle: 0.2 },
    { col: 8, row: 13, angle: 0.1 },
    { col: 9, row: 13, angle: 0.1 },
    { col: 21, row: 14, angle: -0.16 },
    { col: 22, row: 14, angle: -0.16 },
  ];

  for (const log of logs) {
    const x = gridBounds.offsetX + log.col * tileSize + tileSize / 2;
    const y = gridBounds.offsetY + log.row * tileSize + tileSize / 2;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(log.angle);
    ctx.fillStyle = "rgba(41, 28, 18, 0.5)";
    ctx.beginPath();
    ctx.ellipse(0, 4, 17, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    const bark = ctx.createLinearGradient(-14, -3, 14, 4);
    bark.addColorStop(0, "#70452c");
    bark.addColorStop(0.5, "#a87545");
    bark.addColorStop(1, "#573925");
    ctx.fillStyle = bark;
    ctx.strokeStyle = "rgba(226, 177, 115, 0.58)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(-15, -4.5, 30, 9, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#d4a675";
    ctx.beginPath();
    ctx.ellipse(13, 0, 3.2, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#805635";
    ctx.beginPath();
    ctx.ellipse(13, 0, 1.6, 2.2, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  for (const [index, rock] of [
    { col: 2, row: 7 },
    { col: 11, row: 2 },
    { col: 27, row: 6 },
    { col: 26, row: 14 },
  ].entries()) {
    const x = gridBounds.offsetX + rock.col * tileSize + tileSize / 2;
    const y = gridBounds.offsetY + rock.row * tileSize + tileSize / 2;
    ctx.fillStyle = "rgba(37, 28, 20, 0.42)";
    ctx.beginPath();
    ctx.ellipse(x, y + 5, 11, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = index % 2 === 0 ? "#777761" : "#89806a";
    ctx.strokeStyle = "rgba(223, 201, 160, 0.54)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - 10, y + 3);
    ctx.lineTo(x - 8, y - 5);
    ctx.lineTo(x - 2, y - 10);
    ctx.lineTo(x + 4, y - 7);
    ctx.lineTo(x + 10, y - 2);
    ctx.lineTo(x + 7, y + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(245, 220, 174, 0.48)";
    ctx.beginPath();
    ctx.moveTo(x - 3, y - 5);
    ctx.lineTo(x + 1, y - 7);
    ctx.stroke();
  }
}

/**
 * Draws the three collectible seed motes until the player reaches their tiles.
 */
function drawForestSeeds() {
  const { ctx, forestAdventure, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const time = gameState.loop.lastTimestamp * 0.001;

  for (const [index, seed] of forestAdventure.seeds.entries()) {
    if (seed.collected) {
      continue;
    }
    const x = gridBounds.offsetX + seed.col * tileSize + tileSize / 2;
    const y =
      gridBounds.offsetY +
      seed.row * tileSize +
      tileSize / 2 +
      Math.sin(time * 2.1 + index) * 2;
    const pulse = (Math.sin(time * 2.4 + index * 1.7) + 1) * 0.5;

    ctx.save();
    ctx.fillStyle = "rgba(249, 191, 97, 0.16)";
    ctx.shadowColor = "rgba(255, 205, 112, 0.9)";
    ctx.shadowBlur = 10 + pulse * 10;
    ctx.beginPath();
    ctx.arc(x, y, 9 + pulse * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(x, y);
    ctx.rotate(Math.sin(time * 1.4 + index) * 0.2 - 0.5);
    ctx.fillStyle = "#ffd77e";
    ctx.strokeStyle = "#fff0bc";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, 4.1, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(104, 78, 42, 0.72)";
    ctx.beginPath();
    ctx.moveTo(-1, 4);
    ctx.quadraticCurveTo(0, 0, 2, -4);
    ctx.stroke();
    ctx.restore();
  }
}

/**
 * Advances each gentle forest creature along a short, safe grid loop.
 * @param {number} deltaMs
 */
function updateForestCreatures(deltaMs) {
  for (const creature of gameState.forestAdventure.creatures) {
    creature.phase += deltaMs * 0.004;
    creature.moveElapsedMs += deltaMs;
    const progress = Math.min(1, creature.moveElapsedMs / creature.stepDurationMs);
    const eased = progress * progress * (3 - 2 * progress);
    const current = creature.route[creature.routeIndex];
    const next = creature.route[(creature.routeIndex + 1) % creature.route.length];
    creature.visualCol = current.col + (next.col - current.col) * eased;
    creature.visualRow = current.row + (next.row - current.row) * eased;

    if (progress >= 1) {
      creature.routeIndex = (creature.routeIndex + 1) % creature.route.length;
      const destination = creature.route[creature.routeIndex];
      creature.col = destination.col;
      creature.row = destination.row;
      creature.visualCol = destination.col;
      creature.visualRow = destination.row;
      creature.moveElapsedMs = 0;
    }
  }
}

/**
 * Draws small wandering woodland creatures as harmless, avoidable blockers.
 */
function drawForestCreatures() {
  const { ctx, forestAdventure, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;

  for (const [index, creature] of forestAdventure.creatures.entries()) {
    const x = gridBounds.offsetX + creature.visualCol * tileSize + tileSize / 2;
    const y =
      gridBounds.offsetY +
      creature.visualRow * tileSize +
      tileSize / 2 +
      Math.abs(Math.sin(creature.phase)) * 1.3;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(35, 25, 16, 0.38)";
    ctx.beginPath();
    ctx.ellipse(0, 5, 8, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = index === 0 ? "#ad6c40" : "#a39a78";
    ctx.strokeStyle = "rgba(248, 215, 159, 0.75)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(0, 0, 7.3, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = index === 0 ? "#d28c55" : "#d0bd93";
    ctx.beginPath();
    ctx.arc(5, -2, 3.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4, -6, 1.5, 0, Math.PI * 2);
    ctx.arc(7, -5, 1.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#291d16";
    ctx.beginPath();
    ctx.arc(6.6, -2.7, 0.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Draws drifting leaves, fresh blooms, and particles left by forest restoration.
 */
function drawForestAtmosphere() {
  const { ctx, gridBounds, forestAdventure } = gameState;
  const timeMs = gameState.loop.lastTimestamp;
  const time = timeMs * 0.001;
  const leafColors = ["#d77b3f", "#e7b44f", "#a94e37", "#d7c36e"];

  for (let index = 0; index < 34; index++) {
    const seed = index * 27.1 + 8;
    const duration = 6.5 + seededValue(seed + 13) * 6;
    const phase = ((time + seededValue(seed + 21) * duration) % duration) / duration;
    const startX = gridBounds.offsetX + seededValue(seed) * gridBounds.width;
    const startY = gridBounds.offsetY - 12 + seededValue(seed + 17) * 72;
    const x =
      startX +
      Math.sin(time * 1.3 + seed) * 15 +
      Math.cos(phase * Math.PI * 2) * 6;
    const y = startY + phase * (gridBounds.height + 28);
    const flutter = Math.sin(time * 3 + seed);
    ctx.save();
    ctx.globalAlpha = 0.48 + (Math.sin(time * 2 + seed) + 1) * 0.18;
    ctx.translate(x, y);
    ctx.rotate(flutter * 1.1 + phase * Math.PI * 2);
    ctx.fillStyle = leafColors[index % leafColors.length];
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.quadraticCurveTo(5, -2, 3, 2);
    ctx.quadraticCurveTo(1, 5, -2, 3);
    ctx.quadraticCurveTo(-5, 1, 0, -4);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 230, 172, 0.55)";
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(0, -3);
    ctx.lineTo(-1, 3);
    ctx.stroke();
    ctx.restore();
  }

  for (const effect of forestAdventure.effects) {
    const progress = Math.min(1, (timeMs - effect.startedAtMs) / effect.durationMs);
    const fade = 1 - progress;
    const x = effect.x + effect.vx * progress;
    const y = effect.y + effect.vy * progress + 12 * progress * progress;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.fillStyle = effect.color;
    ctx.shadowColor = effect.color;
    ctx.shadowBlur = 9;
    ctx.beginPath();
    ctx.arc(x, y, 1.6 + fade * 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const notice = forestAdventure.notice;
  if (notice) {
    const progress = Math.min(1, (timeMs - notice.startedAtMs) / 1400);
    ctx.save();
    ctx.globalAlpha = 1 - progress;
    ctx.font = "700 12px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "#ffd77e";
    ctx.shadowBlur = 10;
    ctx.fillStyle = "#fff0cb";
    ctx.fillText(notice.text, notice.x, notice.y - progress * 18);
    ctx.restore();
  }
}

/**
 * Draws the touch-collectible flowers above garden decoration.
 */
function drawCollectibleFlowers() {
  const { ctx, flowers, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const time = gameState.loop.lastTimestamp * 0.001;

  for (const flower of flowers) {
    if (flower.collected) {
      continue;
    }

    const x = gridBounds.offsetX + flower.col * tileSize + tileSize / 2;
    const y =
      gridBounds.offsetY +
      flower.row * tileSize +
      tileSize / 2 +
      Math.sin(time * 2.4 + flower.col) * 1.3;
    const pulse = (Math.sin(time * 3 + flower.row * 0.7) + 1) * 0.5;
    const glowColor = isEternalKingdom()
      ? "rgba(201, 168, 157, 0.34)"
      : isEnchantedGarden()
        ? "rgba(159, 185, 255, 0.82)"
        : "rgba(255, 219, 118, 0.68)";

    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = isEternalKingdom()
      ? "rgba(190, 160, 146, 0.055)"
      : isEnchantedGarden()
        ? "rgba(142, 172, 255, 0.18)"
        : "rgba(255, 222, 130, 0.14)";
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = isEternalKingdom() ? 1 : 8 + pulse * 8;
    ctx.beginPath();
    ctx.arc(0, 0, 8 + pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = glowColor;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(0, 0, 9.5 + pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.scale(0.9, 0.9);
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = isEternalKingdom() ? 0 : 5 + pulse * 5;
    drawFlowerPatch(ctx, flower.petals, flower.center);
    ctx.restore();
  }
}

/**
 * Awards a flower bonus when the player reaches its tile.
 * @param {number} col
 * @param {number} row
 * @returns {boolean} Whether a flower was collected.
 */
function collectFlowerAtTile(col, row) {
  const flower = gameState.flowers.find(
    (item) => !item.collected && item.col === col && item.row === row
  );
  if (!flower) {
    return false;
  }

  const collectedCount = gameState.flowerCollection.collectedCount + 1;
  const score = gameState.territory.score + flower.points;
  if (!updateTerritoryHud(gameState.territory.capturedTileCount, score)) {
    return false;
  }

  flower.collected = true;
  gameState.flowerCollection.collectedCount = collectedCount;
  gameState.territory.score = score;
  updateFlowerCollectionHud();

  const centerX =
    gameState.gridBounds.offsetX + col * GAME_CONFIG.grid.tileSize +
    GAME_CONFIG.grid.tileSize / 2;
  const centerY =
    gameState.gridBounds.offsetY + row * GAME_CONFIG.grid.tileSize +
    GAME_CONFIG.grid.tileSize / 2;
  const name = isEnchantedGarden() ? flower.magicalName : flower.name;
  const startedAtMs = gameState.loop.lastTimestamp;
  const colors = isEternalKingdom()
    ? ETERNAL_FLOWER_COLORS.map((flowerColor) => flowerColor.petals)
    : isEnchantedGarden()
      ? ["#a6f5f2", "#d9a8ff", "#83caff", "#fff0a8"]
      : ["#f5e6a8", "#f7c7d4", "#d7e8ff", "#ffd99c"];
  const particleCount = isEternalKingdom() ? 5 : 10;

  gameState.flowerCollection.effects.push(
    ...Array.from({ length: particleCount }, (_, index) => {
      const angle = (Math.PI * 2 * index) / particleCount;
      return {
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * (12 + (index % 3) * 4),
        vy: Math.sin(angle) * (12 + (index % 3) * 4) - 7,
        color: colors[index % colors.length],
        startedAtMs,
      };
    })
  );
  gameState.flowerCollection.notice = {
    x: centerX,
    y: centerY - 13,
    text: `${name} +${flower.points}`,
    startedAtMs,
  };
  if (gameState.flowerCollection.announcementElement) {
    gameState.flowerCollection.announcementElement.textContent =
      `Collected ${name}, bonus ${flower.points} points.`;
  }
  return true;
}

/**
 * Removes expired flower effects and collection messages.
 * @param {number} timestamp
 */
function updateFlowerCollectionEffects(timestamp) {
  const collection = gameState.flowerCollection;
  collection.effects = collection.effects.filter(
    (effect) => timestamp - effect.startedAtMs < 700
  );
  if (
    collection.notice &&
    timestamp - collection.notice.startedAtMs >= 1150
  ) {
    collection.notice = null;
  }
}

/**
 * Draws the short particle burst and floating bonus text after collection.
 */
function drawFlowerCollectionEffects() {
  const { ctx, flowerCollection } = gameState;

  for (const particle of flowerCollection.effects) {
    const progress = Math.min(
      1,
      Math.max(0, (gameState.loop.lastTimestamp - particle.startedAtMs) / 700)
    );
    const fade = 1 - progress;
    const x = particle.x + particle.vx * progress;
    const y = particle.y + particle.vy * progress + 12 * progress * progress;
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.fillStyle = particle.color;
    ctx.shadowColor = particle.color;
    ctx.shadowBlur = isEternalKingdom() ? 0 : 7;
    ctx.beginPath();
    ctx.arc(x, y, 1.2 + fade * 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const notice = flowerCollection.notice;
  if (!notice) {
    return;
  }

  const progress = Math.min(
    1,
    Math.max(0, (gameState.loop.lastTimestamp - notice.startedAtMs) / 1150)
  );
  const y = notice.y - progress * 18;
  ctx.save();
  ctx.globalAlpha = 1 - progress;
  ctx.font = "700 12px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const width = ctx.measureText(notice.text).width + 18;
  ctx.fillStyle = isEternalKingdom()
    ? "rgba(29, 39, 31, 0.92)"
    : "rgba(7, 24, 25, 0.9)";
  ctx.strokeStyle = isEternalKingdom()
    ? "rgba(190, 166, 147, 0.55)"
    : isEnchantedGarden()
      ? "rgba(164, 191, 255, 0.85)"
      : "rgba(255, 220, 130, 0.82)";
  ctx.shadowColor = ctx.strokeStyle;
  ctx.shadowBlur = isEternalKingdom() ? 0 : 9;
  ctx.beginPath();
  ctx.roundRect(notice.x - width / 2, y - 11, width, 22, 8);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.fillStyle = isEternalKingdom() ? "#ded2b7" : "#fff4d1";
  ctx.fillText(notice.text, notice.x, y);
  ctx.restore();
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
  vignette.addColorStop(1, isEnchantedGarden()
    ? "rgba(4, 8, 24, 0.48)"
    : "rgba(2, 10, 6, 0.42)");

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
 * Expands grid waypoints into a loop of adjacent, axis-aligned patrol steps.
 * Alternating the axis order creates diagonal-looking sweeps without diagonal steps.
 * @param {Array<{col: number, row: number, pauseMs?: number}>} waypoints
 * @returns {Array<{col: number, row: number, pauseMs: number}>}
 */
function createGuardPatrolRoute(waypoints) {
  if (
    waypoints.length < 2 ||
    waypoints.some(({ col, row }) => !isWithinGrid(col, row))
  ) {
    console.error("Guard patrol configuration contains an invalid waypoint.");
    return [];
  }

  const patrol = [{ ...waypoints[0], pauseMs: waypoints[0].pauseMs || 0 }];

  for (let index = 0; index < waypoints.length; index++) {
    const start = waypoints[index];
    const target = waypoints[(index + 1) % waypoints.length];
    let col = start.col;
    let row = start.row;
    const isClosingSegment = index === waypoints.length - 1;
    const axisOrder = index % 2 === 0 ? ["horizontal", "vertical"] : ["vertical", "horizontal"];

    for (const axis of axisOrder) {
      while (
        axis === "horizontal"
          ? col !== target.col
          : row !== target.row
      ) {
        if (axis === "horizontal") {
          col += Math.sign(target.col - col);
        } else {
          row += Math.sign(target.row - row);
        }

        const reachesTarget = col === target.col && row === target.row;
        if (isClosingSegment && reachesTarget) {
          patrol[0].pauseMs = target.pauseMs || 0;
          continue;
        }

        patrol.push({
          col,
          row,
          pauseMs: reachesTarget ? target.pauseMs || 0 : 0,
        });
      }
    }
  }

  return patrol;
}

/**
 * Places themed guards on their distinct, full-garden patrol routes.
 */
function initGuards() {
  const level = LEVEL_CONFIG[gameState.currentLevel - 1];
  const guardConfigs = isIslandAdventure()
    ? GAME_CONFIG.guards.map((config, index) => ({
        ...config,
        patrolWaypoints: ISLAND_GUARD_ROUTES[index],
      }))
    : GAME_CONFIG.guards;
  gameState.guards = guardConfigs.flatMap((config) => {
    const patrol = createGuardPatrolRoute(config.patrolWaypoints).map((step) => ({
      ...step,
      pauseMs: Math.round((step.pauseMs || 0) / level.guardSpeedMultiplier),
    }));
    if (patrol.length < 2) {
      console.error(`Guard patrol for "${config.name}" has fewer than two steps.`);
      return [];
    }

    const start = patrol[0];
    const next = patrol[1];
    return [{
      name: config.name,
      theme: config.theme,
      appearance: isIslandAdventure()
        ? config.theme === "fern"
          ? {
              body: "#246d63",
              bodyHighlight: "#65c8a9",
              hat: "#e1a55d",
              hatHighlight: "#f7d27c",
              accent: "#9df1db",
              eyes: "#f6fff0",
            }
          : {
              body: "#43516e",
              bodyHighlight: "#7f9ec2",
              hat: "#e07d68",
              hatHighlight: "#ffb997",
              accent: "#ffe2a0",
              eyes: "#fff2dd",
            }
        : isEnchantedGarden()
        ? config.theme === "fern"
          ? {
              body: "#334e77",
              bodyHighlight: "#81b3ee",
              hat: "#3d8d85",
              hatHighlight: "#94eee0",
              accent: "#d8c6ff",
              eyes: "#e5fbff",
            }
          : {
              body: "#55436f",
              bodyHighlight: "#bd8be8",
              hat: "#326d78",
              hatHighlight: "#72e0d5",
              accent: "#f0d7ff",
              eyes: "#fff0ff",
            }
        : config.appearance,
      patrol,
      patrolIndex: 0,
      col: start.col,
      row: start.row,
      visualCol: start.col,
      visualRow: start.row,
      moveElapsedMs: 0,
      pauseRemainingMs: start.pauseMs,
      stepDurationMs: config.patrolStepDurationMs / level.guardSpeedMultiplier,
      idlePhase: config.idlePhase,
      facingX: Math.sign(next.col - start.col),
      facingY: Math.sign(next.row - start.row),
    }];
  });
}

/**
 * Smoothly advances guards between patrol tiles and pauses at selected waypoints.
 * @param {number} deltaMs
 */
function updateGuards(deltaMs) {
  for (const guard of gameState.guards) {
    guard.idlePhase += deltaMs * 0.0045;
    let remainingMs = deltaMs;

    while (remainingMs > 0) {
      if (guard.pauseRemainingMs > 0) {
        const pausedMs = Math.min(remainingMs, guard.pauseRemainingMs);
        guard.pauseRemainingMs -= pausedMs;
        remainingMs -= pausedMs;
        continue;
      }

      const current = guard.patrol[guard.patrolIndex];
      const nextIndex = (guard.patrolIndex + 1) % guard.patrol.length;
      const next = guard.patrol[nextIndex];
      guard.facingX = Math.sign(next.col - current.col);
      guard.facingY = Math.sign(next.row - current.row);

      const stepRemainingMs = guard.stepDurationMs - guard.moveElapsedMs;
      const stepMs = Math.min(remainingMs, stepRemainingMs);
      guard.moveElapsedMs += stepMs;
      remainingMs -= stepMs;

      const progress = guard.moveElapsedMs / guard.stepDurationMs;
      const easedProgress = progress * progress * (3 - 2 * progress);
      guard.visualCol = current.col + (next.col - current.col) * easedProgress;
      guard.visualRow = current.row + (next.row - current.row) * easedProgress;

      if (progress >= 1) {
        guard.patrolIndex = nextIndex;
        guard.col = next.col;
        guard.row = next.row;
        guard.visualCol = next.col;
        guard.visualRow = next.row;
        guard.moveElapsedMs = 0;
        guard.pauseRemainingMs = next.pauseMs;
      }
    }
  }
}

/**
 * Detects whether the player sprite overlaps any guard sprite.
 * @returns {boolean}
 */
function hasGuardCollision() {
  const { player } = gameState;
  const { tileSize } = GAME_CONFIG.grid;

  return gameState.guards.some((guard) => {
    const horizontalDistance = Math.abs(player.visualCol - guard.visualCol) * tileSize;
    const verticalDistance = Math.abs(player.visualRow - guard.visualRow) * tileSize;
    return horizontalDistance <= 18 && verticalDistance <= 21;
  });
}

/**
 * Freezes gameplay and displays the game-over status.
 */
function triggerGameOver() {
  if (!gameState.isGameStarted || gameState.isGameOver || gameState.isLevelComplete) {
    return;
  }

  gameState.isGameOver = true;
  gameState.isLevelComplete = false;
  gameState.input.heldDirections = [];
  gameState.input.queuedDirection = null;
  clearCapturePath();

  const statusElement = document.getElementById("statusValue");
  if (statusElement) {
    statusElement.textContent = "Game Over";
  }

  const restartButton = document.getElementById("restartBtn");
  if (restartButton) {
    restartButton.textContent = "RESTART";
    restartButton.setAttribute("aria-label", "Restart Level");
  }
  const gameOverOverlay = document.getElementById("gameOverOverlay");
  if (!gameOverOverlay) {
    console.error("Game over display failed: #gameOverOverlay element not found.");
  } else {
    gameOverOverlay.dataset.theme = isIslandAdventure()
      ? "island"
      : isAutumnForest()
        ? "autumn"
        : isEnchantedGarden()
          ? "enchanted"
          : isEternalKingdom()
            ? "eternal"
            : "conservatory";
    gameOverOverlay.hidden = false;
    const retryButton = document.getElementById("gameOverRetryBtn");
    if (retryButton) {
      retryButton.focus();
    }
  }
}

/**
 * Resets the current level without starting another animation loop or listeners.
 * @param {boolean} preserveScore
 */
function restartCurrentLevel(preserveScore = true) {
  gameState.isGameOver = false;
  gameState.isLevelComplete = false;
  gameState.input.heldDirections = [];
  gameState.input.queuedDirection = null;
  initializeIslandAdventure();
  initializeSecretGardenAdventure();
  createGardenGrid();
  initializeFlowers();
  initializeForestAdventure();
  initGuards();
  clearCapturePath();
  gameState.territory.capturedTileCount = 0;
  if (!preserveScore) {
    gameState.territory.score = 0;
  }
  gameState.hud.territoryAnimation = {
    from: 0,
    to: 0,
    startedAtMs: gameState.loop.lastTimestamp,
    durationMs: gameState.hud.territoryAnimation.durationMs,
  };
  gameState.captureEffects.startedAtMs = null;
  gameState.captureEffects.path = [];
  if (gameState.hud.scoreAnimation) {
    gameState.hud.scoreAnimation.cancel();
    gameState.hud.scoreAnimation = null;
  }
  initPlayer();
  updateLevelHud();
  updateTerritoryHud(0, gameState.territory.score);
  updateLevelButton();
  hideLevelCompleteOverlay();
  hideGameOverOverlay();

  const statusElement = document.getElementById("statusValue");
  if (statusElement) {
    statusElement.textContent = "Ready";
  }

  const restartButton = document.getElementById("restartBtn");
  if (restartButton) {
    restartButton.textContent = "Restart";
    restartButton.setAttribute("aria-label", "Restart Level");
  }

  renderScene();
}

/**
 * Starts a new game from Level 1 and resets the cumulative score.
 */
function startNewGame() {
  gameState.progress.unlockedLevel = 1;
  gameState.progress.completedLevelIds = [];
  gameState.progress.hasProgress = false;
  gameState.currentLevel = 1;
  gameState.territory.score = 0;
  gameState.progress.confirmationReturnToMap = false;
  gameState.progress.confirmationReturnToGame = false;
  startSelectedLevel(1);
}

function replayCurrentLevel() {
  startSelectedLevel(gameState.currentLevel);
}

/**
 * Marks the current level complete and exposes progression when another level remains.
 */
function completeLevel() {
  if (gameState.isGameOver || gameState.isLevelComplete) {
    return;
  }

  const objectiveComplete = isIslandAdventure()
    ? gameState.islandAdventure.templeRestored
    : isAutumnForest()
      ? gameState.forestAdventure.trees.length === FOREST_TREES.length &&
        gameState.forestAdventure.trees.every((tree) => tree.restored)
      : isSecretGarden()
        ? gameState.secretGarden.fountainRestored &&
          gameState.secretGarden.keysCollected === SECRET_GARDEN_KEYS.length &&
          gameState.secretGarden.puzzle.solved
      : gameState.territory.capturedTileCount >= getTerritoryTargetCount();
  if (!objectiveComplete) {
    return;
  }

  const completedId = getLevelId(gameState.currentLevel);
  if (!gameState.progress.completedLevelIds.includes(completedId)) {
    gameState.progress.completedLevelIds.push(completedId);
  }
  gameState.progress.unlockedLevel = Math.max(
    gameState.progress.unlockedLevel,
    Math.min(LEVEL_CONFIG.length, gameState.currentLevel + 1)
  );
  saveProgress();
  updateWorldMap();

  gameState.isLevelComplete = true;
  gameState.input.heldDirections = [];
  gameState.input.queuedDirection = null;

  const statusElement = document.getElementById("statusValue");
  if (statusElement) {
    statusElement.textContent =
      gameState.currentLevel === LEVEL_CONFIG.length
        ? "All Levels Complete"
        : "Level Complete";
  }

  updateLevelButton();
  showLevelCompleteOverlay();
}

/**
 * Resets the garden for the next level while retaining the cumulative score.
 */
function advanceToNextLevel() {
  if (
    !gameState.isLevelComplete ||
    gameState.isGameOver ||
    gameState.currentLevel >= LEVEL_CONFIG.length
  ) {
    return;
  }
  startSelectedLevel(gameState.currentLevel + 1);
}

/**
 * Updates the existing level briefing and progress indicator.
 */
function updateLevelHud() {
  const level = LEVEL_CONFIG[gameState.currentLevel - 1];
  const forest = isAutumnForest();
  const island = isIslandAdventure();
  const eternal = isEternalKingdom();
  const secretGarden = isSecretGarden();
  const hudPanel = document.querySelector(".hud-panel");
  const territoryProgress = document.querySelector(".territory-progress");
  const sectionLabel = document.getElementById("levelSectionLabel");
  const targetLabel = document.getElementById("levelTargetLabel");
  const guardsLabel = document.getElementById("levelGuardsLabel");
  const objectiveInstructions = document.getElementById("forestObjectiveInstructions");
  const interactionPrompt = document.getElementById("forestInteractionPrompt");
  const islandInteractButton = document.getElementById("islandInteractBtn");
  const instructions = [
    document.getElementById("instructionOne"),
    document.getElementById("instructionTwo"),
    document.getElementById("instructionThree"),
    document.getElementById("instructionFour"),
    document.getElementById("instructionFive"),
  ];
  const controlsText = document.getElementById("controlsText");
  updateLevelTheme();
  if (hudPanel) {
    hudPanel.dataset.mode = island
      ? "island"
      : forest
        ? "forest"
        : secretGarden
          ? "secret"
          : eternal
            ? "eternal"
          : "garden";
  }
  if (territoryProgress) {
    territoryProgress.dataset.mode = island
      ? "island"
      : forest
        ? "forest"
        : secretGarden
          ? "secret"
          : eternal
            ? "eternal"
          : "garden";
  }
  if (sectionLabel) {
    sectionLabel.textContent = island
      ? "Tropical Island"
      : forest
        ? "Forest"
        : secretGarden
          ? "Hidden Greenhouse"
        : eternal
          ? "Palace Garden"
          : "Conservatory Wing";
  }
  if (targetLabel) {
    targetLabel.textContent = island
      ? "Water Kingdom Objective"
      : forest
        ? "Restoration Objective"
        : secretGarden
          ? "Garden Mystery"
        : "Capture Target";
  }
  if (guardsLabel) {
    guardsLabel.textContent = island
      ? "Island Guardians"
      : forest
        ? "Forest Guardians"
        : secretGarden
          ? "Garden Keepers"
        : "Patrol Threat";
  }
  if (objectiveInstructions) {
    objectiveInstructions.hidden = !forest && !island && !secretGarden;
    objectiveInstructions.textContent = island
      ? "Collect four water crystals, solve the three pipe gates, then enter the restored temple."
      : secretGarden
        ? "Find all 3 hidden keys, remember the 4-flower sequence, then use the keys to restore the fountain. Press E or INTERACT nearby."
        : "Find the three golden seeds, then press E beside each ancient tree to bring it back to life.";
  }
  if (interactionPrompt && !forest && !island && !secretGarden) {
    interactionPrompt.hidden = true;
  }
  if (islandInteractButton && !island && !secretGarden) {
    islandInteractButton.hidden = true;
  }
  const puzzleRetryButton = document.getElementById("secretPuzzleRetryBtn");
  if (puzzleRetryButton && !secretGarden) {
    puzzleRetryButton.hidden = true;
  }
  const gardenInstructions = [
    "Trace safe paths from the conservatory border to enclose and claim glowing botanical territory.",
    "Complete closed loops cleanly without letting guards cross your active trail.",
    "Touch glowing flowers for bonus points; enchanted root stones block your path.",
    "Watch your movement noise—sound-sensitive guards react to footsteps and nearby disturbances.",
    "Reach the target territory percentage to unlock the next greenhouse wing.",
  ];
  const forestInstructions = [
    "Explore the autumn forest and gather all three magical seeds.",
    "Approach an ancient tree with a seed and press E to restore it.",
    "Avoid the forest guardians, moving woodland creatures, rocks, and fallen logs.",
    "Cross the flowing stream using one of its three wooden bridges.",
    "Restore all three ancient trees to complete the forest adventure.",
  ];
  const islandInstructions = [
    "Explore the island and collect all four ancient water crystals.",
    "Stand beside each water gate and press E to open its pipe puzzle.",
    "Select pipes with left/right and rotate them with up/down or E until the flow connects.",
    "Cross turquoise water only on the wooden bridges or stepping stones.",
    "Activate all three gates, then press E beside the central temple entrance.",
  ];
  const eternalInstructions = [
    "Follow the stone walks and draw safe paths through the palace garden.",
    "Return to a safe tile to claim the garden beds enclosed by your trail.",
    "Gather the garden's muted blooms for bonus points.",
    "Watch both wardens while choosing a path across the grounds.",
    "Restore the full garden to complete the Eternal Botanical Kingdom.",
  ];
  const secretGardenInstructions = [
    "Explore the flower beds and look for a soft golden glint to find each hidden key.",
    "Visit the four-flower station and press E or INTERACT to watch its short sequence.",
    "Repeat the sequence with keys 1, 2, 3, and 4; use RETRY SEQUENCE if you miss.",
    "Follow the hedge openings through the small maze to reach the fountain.",
    "Bring all three keys and the solved flower sequence to the fountain, then press E.",
  ];
  instructions.forEach((instruction, index) => {
    if (instruction) {
      instruction.textContent = forest
        ? forestInstructions[index]
        : island
          ? islandInstructions[index]
          : secretGarden
            ? secretGardenInstructions[index]
          : eternal
            ? eternalInstructions[index]
          : gardenInstructions[index];
    }
  });
  if (controlsText) {
    controlsText.textContent = forest
      ? "Move with Arrow Keys or WASD. Collect the three glowing seeds, then press E beside each ancient tree to restore it."
      : island
        ? "Explore with Arrow Keys or WASD. Press E at water gates; use left/right to select pipes and up/down or E to rotate them."
        : secretGarden
          ? "Move with Arrow Keys or WASD. Press E or INTERACT near the flower station and fountain; repeat the sequence with keys 1-4."
        : eternal
          ? "Move with Arrow Keys or WASD. Explore the quiet palace garden and gather its muted blooms."
        : "Move with Arrow Keys or WASD. Enclose garden beds to capture territory and move quietly around sound-sensitive guards.";
  }
  const levelValue = document.getElementById("levelValue");
  const nameElement = document.getElementById("levelNameValue");
  const targetElement = document.getElementById("levelTargetValue");
  const guardsElement = document.getElementById("levelGuardsValue");
  const descriptionElement = document.getElementById("levelDescription");
  const progressElement = document.getElementById("territoryProgress");
  const progressFill = document.getElementById("territoryProgressFill");
  const progressValue = document.getElementById("territoryProgressValue");

  if (
    !levelValue ||
    !nameElement ||
    !targetElement ||
    !guardsElement ||
    !descriptionElement ||
    !progressElement ||
    !progressFill ||
    !progressValue
  ) {
    console.error("Level HUD update failed: one or more level elements were not found.");
    return false;
  }

  gameState.hud.territoryProgress = progressElement;
  gameState.hud.territoryProgressFill = progressFill;
  gameState.hud.territoryProgressValue = progressValue;
  levelValue.textContent = forest
    ? `LEVEL ${gameState.currentLevel}`
    : island
      ? `LEVEL ${gameState.currentLevel}`
      : secretGarden
        ? `LEVEL ${gameState.currentLevel}`
      : `${gameState.currentLevel} / ${LEVEL_CONFIG.length}`;
  nameElement.textContent = level.name;
  targetElement.textContent = forest
    ? "Restore all 3 ancient trees"
    : island
      ? "Collect 4 crystals, activate 3 gates, enter temple"
      : secretGarden
        ? "Find 3 keys, solve the flower sequence, restore fountain"
      : `${level.territoryTarget}% Territory`;
  guardsElement.textContent = forest
    ? "2 Forest Guardians · watch the paths"
    : island
      ? "2 Island Guardians · watch the currents"
      : secretGarden
        ? "2 Garden Keepers · gentle patrols"
      : `2 Guards · ${Math.round(level.guardSpeedMultiplier * 100)}% patrol speed`;
  descriptionElement.textContent = level.description;
  progressElement.style.setProperty(
    "--territory-target",
    forest || island || secretGarden ? "100%" : `${level.territoryTarget}%`
  );
  const progressHeading = document.getElementById("territoryProgressLabel");
  if (progressHeading) {
    progressHeading.textContent = island
      ? "Water kingdom restoration"
      : forest
        ? "Forest restoration"
        : secretGarden
          ? "Secret garden mystery"
        : eternal
          ? "Quiet garden exploration"
          : "Garden restoration";
  }
  progressValue.textContent = forest
    ? `0 / ${FOREST_TREES.length} trees restored · 0 / ${FOREST_SEED_LOCATIONS.length} seeds`
    : island
      ? `0 / ${ISLAND_CRYSTAL_LOCATIONS.length} crystals · 0 / ${ISLAND_GATE_CONFIG.length} water gates`
      : secretGarden
        ? `0 / ${SECRET_GARDEN_KEYS.length} keys · Flower puzzle unsolved`
      : `0% of ${level.territoryTarget}%`;
  if (forest) {
    updateForestObjectiveHud();
    updateForestInteractionPrompt();
  }
  if (island) {
    updateIslandAdventureHud();
    updateIslandInteractionPrompt();
  }
  if (secretGarden) {
    updateSecretGardenHud();
    updateSecretGardenInteractionPrompt();
  }
  return true;
}

/**
 * Shows the frozen-level celebration with final score and captured territory.
 */
function showLevelCompleteOverlay() {
  const overlay = document.getElementById("levelCompleteOverlay");
  const title = document.getElementById("levelCompleteTitle");
  const eyebrow = document.getElementById("levelCompleteEyebrow");
  const message = document.getElementById("levelCompleteMessage");
  const score = document.getElementById("completionScore");
  const territory = document.getElementById("completionTerritory");
  const territoryLabel = document.getElementById("completionTerritoryLabel");
  const nextButton = document.getElementById("completionNextBtn");
  const mapButton = document.getElementById("completionMapBtn");
  const finalLevel = gameState.currentLevel === LEVEL_CONFIG.length;

  if (!overlay || !title || !eyebrow || !message || !score || !territory || !territoryLabel || !nextButton) {
    console.error("Level completion display failed: one or more overlay elements were not found.");
    return;
  }

  title.textContent = isSecretGarden()
    ? "SECRET GARDEN RESTORED!"
    : finalLevel
    ? "ALL LEVELS COMPLETED"
    : gameState.currentLevel === 2
      ? "ENCHANTED GARDEN COMPLETED!"
      : gameState.currentLevel === 3
        ? "FOREST RESTORED!"
        : gameState.currentLevel === 4
          ? "THE WATER KINGDOM RESTORED!"
          : `LEVEL ${gameState.currentLevel} COMPLETE`;
  eyebrow.textContent = isSecretGarden()
    ? "YOU COMPLETED HERBARIUM PLANIMETER!"
    : finalLevel
    ? "THE CONSERVATORY FLOURISHES"
    : gameState.currentLevel === 2
      ? "THE MOONBLOOM SANCTUARY IS RESTORED"
      : gameState.currentLevel === 3
        ? "THE LOST TREE SPIRITS HAVE AWAKENED"
        : gameState.currentLevel === 4
          ? "THE ISLAND WATERS FLOW AGAIN"
          : "A GARDEN RESTORED";
  message.textContent = isSecretGarden()
    ? "The hidden keys and flower song have restored the fountain. The secret garden blooms again."
    : gameState.currentLevel === 1
      ? "Your careful survey has helped the Beginner Garden flourish."
      : gameState.currentLevel === 3
        ? "The three ancient trees bloom again, and the autumn forest is full of life."
        : gameState.currentLevel === 4
          ? "Four water crystals and three restored gates have awakened the ancient temple."
          : `${LEVEL_CONFIG[gameState.currentLevel - 1].name} has been restored.`;
  score.textContent = String(gameState.territory.score);
  territoryLabel.textContent = isSecretGarden()
    ? "MYSTERY SOLVED"
    : gameState.currentLevel === 4
    ? "KINGDOM OBJECTIVES"
    : gameState.currentLevel === 3
      ? "TREES RESTORED"
    : "TERRITORY CAPTURED";
  territory.textContent = isSecretGarden()
    ? `${SECRET_GARDEN_KEYS.length} KEYS · FLOWER PUZZLE · FOUNTAIN`
    : gameState.currentLevel === 4
    ? `${ISLAND_CRYSTAL_LOCATIONS.length} CRYSTALS · ${ISLAND_GATE_CONFIG.length} GATES`
    : gameState.currentLevel === 3
      ? `${FOREST_TREES.length} / ${FOREST_TREES.length}`
      : formatTerritoryPercentage(
          (gameState.territory.capturedTileCount / TOTAL_CAPTURABLE_TILES) * 100
        );
  nextButton.textContent = finalLevel ? "ALL LEVELS COMPLETED" : "NEXT LEVEL";
  nextButton.disabled = finalLevel;
  if (mapButton) {
    mapButton.hidden = false;
  }
  overlay.dataset.theme = isIslandAdventure()
    ? "island"
    : isAutumnForest()
      ? "autumn"
      : isEnchantedGarden()
        ? "enchanted"
        : isEternalKingdom()
          ? "eternal"
          : "conservatory";
  overlay.hidden = false;
  hideGameOverOverlay();
  nextButton.focus();
}

/**
 * Hides the level-complete dialog before starting or restarting a level.
 */
function hideLevelCompleteOverlay() {
  const overlay = document.getElementById("levelCompleteOverlay");
  if (overlay) {
    overlay.hidden = true;
  }
}

function hideLevelIntroOverlay() {
  const overlay = document.getElementById("levelIntroOverlay");
  if (overlay) {
    overlay.hidden = true;
  }
}

function hideGameOverOverlay() {
  const overlay = document.getElementById("gameOverOverlay");
  if (overlay) {
    overlay.hidden = true;
  }
}

/**
 * Reveals the active level briefing until the player chooses to begin.
 */
function showLevelIntroOverlay() {
  const overlay = document.getElementById("levelIntroOverlay");
  if (!overlay) {
    console.error("Level introduction failed: #levelIntroOverlay element not found.");
    return;
  }
  const title = document.getElementById("levelIntroTitle");
  const subtitle = document.getElementById("levelIntroSubtitle");
  const message = document.getElementById("levelIntroMessage");
  const eyebrow = document.getElementById("levelIntroEyebrow");
  const target = document.getElementById("introTargetValue");
  const patrol = document.getElementById("introPatrolValue");
  const targetLabel = document.getElementById("introTargetLabel");
  const patrolLabel = document.getElementById("introPatrolLabel");
  const controls = document.getElementById("introControls");
  const beginButton = document.getElementById("beginLevelBtn");
  const level = LEVEL_CONFIG[gameState.currentLevel - 1];
  const mapLevel = WORLD_MAP_LEVELS[gameState.currentLevel - 1];
  const enchanted = isEnchantedGarden();
  const forest = isAutumnForest();
  const island = isIslandAdventure();
  const eternal = isEternalKingdom();
  const secretGarden = isSecretGarden();
  updateLevelTheme();
  overlay.dataset.theme = island
    ? "island"
    : forest
      ? "autumn"
      : enchanted
        ? "enchanted"
        : eternal
          ? "eternal"
          : "conservatory";
  if (title) {
    title.textContent = forest
      ? "LEVEL 3 - THE LOST TREE SPIRITS"
      : island
        ? "LEVEL 4 - THE LOST WATER KINGDOM"
        : enchanted
          ? "LEVEL 2 - ENCHANTED GARDEN"
          : eternal
            ? "LEVEL 5 - THE SECRET GARDEN MYSTERY"
          : "LEVEL 1 - SUNRISE GARDEN";
  }
  if (subtitle) {
    subtitle.textContent = forest
      ? "THE MAGICAL AUTUMN FOREST"
      : island
        ? "A MAGICAL TROPICAL ISLAND ADVENTURE"
        : enchanted
          ? "Enter the magical world of glowing plants"
          : eternal
            ? "A HIDDEN GREENHOUSE FULL OF GENTLE MYSTERIES"
          : mapLevel.title;
  }
  if (message) {
    message.textContent = level.description;
  }
  if (eyebrow) {
    eyebrow.textContent = forest
      ? "THE LOST TREE SPIRITS ARE WAITING"
      : island
        ? "THE WATER KINGDOM NEEDS YOU"
        : enchanted
          ? "A MOONLIT SANCTUARY AWAITS"
          : eternal
            ? "THREE KEYS. ONE FLOWER SONG. A FOUNTAIN TO RESTORE."
            : "YOUR BOTANICAL ADVENTURE BEGINS";
  }
  if (target) {
    target.textContent = island
      ? `${ISLAND_CRYSTAL_LOCATIONS.length}`
      : forest
        ? `${FOREST_SEED_LOCATIONS.length}`
        : secretGarden
          ? `${SECRET_GARDEN_KEYS.length}`
        : `${level.territoryTarget}%`;
  }
  if (patrol) {
    patrol.textContent = island
      ? `${ISLAND_GATE_CONFIG.length}`
      : forest
        ? `${FOREST_TREES.length}`
        : secretGarden
          ? `${SECRET_GARDEN_PUZZLE.sequence.length}`
        : `${Math.round(level.guardSpeedMultiplier * 100)}%`;
  }
  if (targetLabel) {
    targetLabel.textContent = island
      ? "WATER CRYSTALS"
      : forest
        ? "MAGICAL SEEDS"
        : secretGarden
          ? "HIDDEN KEYS"
        : "GARDEN TARGET";
  }
  if (patrolLabel) {
    patrolLabel.textContent = island
      ? "ANCIENT GATES"
      : forest
        ? "TREES TO RESTORE"
        : secretGarden
          ? "FLOWER SEQUENCE"
        : "GUARD PATROLS";
  }
  if (controls) {
    controls.innerHTML = island
      ? "Explore with <kbd>ARROWS</kbd> or <kbd>WASD</kbd> · tune pipes with <kbd>E</kbd>"
      : forest
        ? "Move with <kbd>ARROWS</kbd> or <kbd>WASD</kbd> · restore trees with <kbd>E</kbd>"
        : secretGarden
          ? "Move with <kbd>ARROWS</kbd> or <kbd>WASD</kbd> · interact with <kbd>E</kbd> · repeat flowers with <kbd>1</kbd>–<kbd>4</kbd>"
        : "Move with <kbd>ARROWS</kbd> or <kbd>WASD</kbd>";
  }
  if (beginButton) {
    beginButton.textContent = forest
      ? "ENTER THE FOREST"
      : island
        ? "SAIL TO THE ISLAND"
        : enchanted
          ? "START LEVEL"
          : eternal
            ? "ENTER THE SECRET GARDEN"
          : "ENTER THE GARDEN";
  }
  overlay.hidden = false;
  if (beginButton) {
    beginButton.focus();
  }
}

/**
 * Starts the current level after the introductory briefing.
 */
function beginCurrentLevel() {
  if (gameState.isGameStarted) {
    return;
  }
  gameState.isGameStarted = true;
  hideLevelIntroOverlay();
  const statusElement = document.getElementById("statusValue");
  if (statusElement) {
    statusElement.textContent = "Ready";
  }
  gameState.canvas.focus();
}

/**
 * Updates the existing Start Game control for new games and progression.
 */
function updateLevelButton() {
  const startButton = document.getElementById("startBtn");
  if (!startButton) {
    console.error("Level progression failed: #startBtn element not found.");
    return;
  }

  startButton.textContent = "WORLD MAP";
  startButton.setAttribute("aria-label", "Open the world map");
  startButton.disabled = false;
}

/**
 * Opens the level map without resetting the current level or saved progress.
 */
function handleStartButtonClick() {
  showWorldMap(true);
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
      newlyCapturedTiles.set(`${col},${row}`, { col, row, tile });
    }
  }

  if (newlyCapturedTiles.size === 0) {
    return false;
  }

  const newlyCapturedCount = newlyCapturedTiles.size;
  const newlyCapturedAreaCount = [...newlyCapturedTiles.values()].filter(
    ({ col, row }) =>
      col > 0 &&
      col < GAME_CONFIG.grid.cols - 1 &&
      row > 0 &&
      row < GAME_CONFIG.grid.rows - 1
  ).length;
  const capturedTileCount =
    gameState.territory.capturedTileCount + newlyCapturedAreaCount;
  const score = gameState.territory.score + newlyCapturedCount;
  if (!updateTerritoryHud(capturedTileCount, score)) {
    return false;
  }

  const capturedAtMs = gameState.loop.lastTimestamp;
  for (const { tile } of newlyCapturedTiles.values()) {
    tile.isCaptured = true;
    tile.isSafe = true;
    tile.capturedAtMs = capturedAtMs;
  }

  gameState.territory.capturedTileCount = capturedTileCount;
  gameState.territory.score = score;
  gameState.captureEffects.startedAtMs = capturedAtMs;
  gameState.captureEffects.path = route;
  if (capturedTileCount >= getTerritoryTargetCount()) {
    completeLevel();
  }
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
  if (
    !scoreElement ||
    !territoryElement ||
    !gameState.hud.territoryProgress ||
    !gameState.hud.territoryProgressFill ||
    !gameState.hud.territoryProgressValue
  ) {
    console.error("Territory HUD update failed: one or more HUD elements were not found.");
    return false;
  }

  const percentage = Math.min(
    100,
    (capturedTileCount / TOTAL_CAPTURABLE_TILES) * 100
  );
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
  updateTerritoryProgressBar(
    isSecretGarden()
      ? getSecretGardenProgressPercentage()
      : isIslandAdventure()
      ? ((gameState.islandAdventure.crystalsCollected +
          gameState.islandAdventure.gates.filter((gate) => gate.activated).length) /
          (ISLAND_CRYSTAL_LOCATIONS.length + ISLAND_GATE_CONFIG.length)) *
        100
      : isAutumnForest()
        ? (gameState.forestAdventure.trees.filter((tree) => tree.restored).length /
            FOREST_TREES.length) * 100
        : percentage
  );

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
  if (score !== previousScore) {
    saveProgress(score);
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

  if (isAutumnForest() || isIslandAdventure() || isSecretGarden()) {
    territoryElement.textContent = "—";
    return;
  }

  const percentage = getAnimatedTerritoryPercentage(timestamp);
  territoryElement.textContent = formatTerritoryPercentage(percentage);
  updateTerritoryProgressBar(percentage);
}

/**
 * Synchronizes the visual and accessible territory progress indicator.
 * @param {number} percentage
 */
function updateTerritoryProgressBar(percentage) {
  const { territoryProgress, territoryProgressFill, territoryProgressValue } =
    gameState.hud;
  if (!territoryProgress || !territoryProgressFill || !territoryProgressValue) {
    return;
  }

  const boundedPercentage = Math.min(100, Math.max(0, percentage));
  const formattedPercentage = formatTerritoryPercentage(boundedPercentage);
  if (isAutumnForest()) {
    const restoredCount = gameState.forestAdventure.trees.filter(
      (tree) => tree.restored
    ).length;
    territoryProgressFill.style.width = `${(restoredCount / FOREST_TREES.length) * 100}%`;
    territoryProgress.setAttribute("aria-valuemax", String(FOREST_TREES.length));
    territoryProgress.setAttribute("aria-valuenow", String(restoredCount));
    territoryProgress.setAttribute(
      "aria-valuetext",
      `${restoredCount} of ${FOREST_TREES.length} ancient trees restored`
    );
    if (territoryProgressValue) {
      territoryProgressValue.textContent =
        `${restoredCount} / ${FOREST_TREES.length} trees restored · ` +
        `${gameState.forestAdventure.seedsCollected} / ${FOREST_SEED_LOCATIONS.length} seeds`;
    }
    return;
  }

  if (isIslandAdventure()) {
    const crystalsCollected = gameState.islandAdventure.crystalsCollected;
    const gatesActivated = gameState.islandAdventure.gates.filter(
      (gate) => gate.activated
    ).length;
    const totalObjectives =
      ISLAND_CRYSTAL_LOCATIONS.length + ISLAND_GATE_CONFIG.length;
    const completedObjectives = crystalsCollected + gatesActivated;
    territoryProgressFill.style.width =
      `${(completedObjectives / totalObjectives) * 100}%`;
    territoryProgress.setAttribute("aria-valuemax", String(totalObjectives));
    territoryProgress.setAttribute("aria-valuenow", String(completedObjectives));
    territoryProgress.setAttribute(
      "aria-valuetext",
      `${crystalsCollected} of ${ISLAND_CRYSTAL_LOCATIONS.length} crystals collected; ` +
        `${gatesActivated} of ${ISLAND_GATE_CONFIG.length} water gates activated`
    );
    territoryProgressValue.textContent =
      `${crystalsCollected} / ${ISLAND_CRYSTAL_LOCATIONS.length} crystals · ` +
      `${gatesActivated} / ${ISLAND_GATE_CONFIG.length} water gates`;
    return;
  }

  if (isSecretGarden()) {
    const keys = gameState.secretGarden.keysCollected;
    const puzzleSolved = gameState.secretGarden.puzzle.solved;
    const fountainRestored = gameState.secretGarden.fountainRestored;
    const completedSteps = keys + Number(puzzleSolved) + Number(fountainRestored);
    const totalSteps = SECRET_GARDEN_KEYS.length + 2;
    territoryProgressFill.style.width = `${(completedSteps / totalSteps) * 100}%`;
    territoryProgress.setAttribute("aria-valuemax", String(totalSteps));
    territoryProgress.setAttribute("aria-valuenow", String(completedSteps));
    territoryProgress.setAttribute(
      "aria-valuetext",
      `${keys} of ${SECRET_GARDEN_KEYS.length} keys collected; flower sequence ` +
        `${puzzleSolved ? "solved" : "unsolved"}; fountain ` +
        `${fountainRestored ? "restored" : "not restored"}`
    );
    territoryProgressValue.textContent =
      `${keys} / ${SECRET_GARDEN_KEYS.length} keys · Flower puzzle ` +
      `${puzzleSolved ? "solved" : "unsolved"}`;
    return;
  }

  territoryProgress.setAttribute("aria-valuemax", "100");
  const targetPercentage = LEVEL_CONFIG[gameState.currentLevel - 1].territoryTarget;
  territoryProgressFill.style.width = `${boundedPercentage}%`;
  territoryProgress.setAttribute("aria-valuenow", String(Math.round(boundedPercentage)));
  territoryProgress.setAttribute(
    "aria-valuetext",
    `${formattedPercentage} captured; ${targetPercentage}% target`
  );
  territoryProgressValue.textContent =
    `${formattedPercentage} of ${targetPercentage}%`;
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
  if (isAutumnForest() || isIslandAdventure()) {
    return;
  }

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
 * Returns the nearest unrestored tree the player can reach from an adjacent tile.
 * @returns {object|null}
 */
function getNearbyForestTree() {
  const { player } = gameState;
  return gameState.forestAdventure.trees.find(
    (tree) =>
      !tree.restored &&
      Math.abs(tree.col - player.col) <= 1 &&
      Math.abs(tree.row - player.row) <= 1
  ) || null;
}

/**
 * Updates the contextual woodland prompt and keeps the HUD's objective hint current.
 */
function updateForestInteractionPrompt() {
  const prompt = document.getElementById("forestInteractionPrompt");
  if (!prompt) {
    return;
  }
  if (!isAutumnForest()) {
    prompt.hidden = true;
    return;
  }

  const tree = getNearbyForestTree();
  let message = "";
  if (tree && gameState.forestAdventure.seedsAvailable > 0) {
    message = `PRESS E TO RESTORE — ${tree.name}`;
  } else if (tree) {
    message = `Find a magical seed to restore ${tree.name}.`;
  } else if (gameState.forestAdventure.seedsAvailable > 0) {
    message = "Find an ancient tree, then press E to plant a seed.";
  } else if (
    gameState.forestAdventure.seedsCollected <
    FOREST_SEED_LOCATIONS.length
  ) {
    message = "Explore the forest and collect the glowing magical seeds.";
  } else {
    message = "All seeds found. Visit the ancient trees and press E to restore them.";
  }

  prompt.hidden = false;
  if (prompt.textContent !== message) {
    prompt.textContent = message;
  }
}

function getNearbyIslandGate() {
  const { player } = gameState;
  return gameState.islandAdventure.gates.find(
    (gate) =>
      !gate.activated &&
      Math.abs(gate.consoleCol - player.col) +
        Math.abs(gate.consoleRow - player.row) <=
        1
  ) || null;
}

function isNearIslandTemple() {
  const { player } = gameState;
  return Math.abs(15 - player.col) + Math.abs(6 - player.row) <= 1;
}

function updateIslandInteractionPrompt() {
  const prompt = document.getElementById("forestInteractionPrompt");
  const interactButton = document.getElementById("islandInteractBtn");
  if (!prompt) {
    return;
  }
  if (!isIslandAdventure()) {
    if (!isAutumnForest()) {
      prompt.hidden = true;
    }
    if (interactButton) {
      interactButton.hidden = true;
    }
    return;
  }

  const island = gameState.islandAdventure;
  const nearTemple = isNearIslandTemple();
  const templeUnlocked = isIslandTempleUnlocked();
  let message;
  if (island.activeGateIndex !== null) {
    message = "← / → SELECT PIPE · ↑ / ↓ OR E ROTATE · ESC CLOSE";
  } else if (island.templeRestored) {
    message = "THE ANCIENT TEMPLE IS RESTORED";
  } else if (island.templeRestorationStartedAtMs !== null) {
    message = "THE TEMPLE IS AWAKENING...";
  } else if (nearTemple) {
    message = templeUnlocked
      ? "PRESS E TO ENTER THE ANCIENT TEMPLE"
      : "The temple needs all 4 crystals and all 3 water gates.";
  } else {
    const gate = getNearbyIslandGate();
    if (gate) {
      message = `PRESS E TO TUNE THE ${gate.name.toUpperCase()}`;
    } else if (island.crystalsCollected < ISLAND_CRYSTAL_LOCATIONS.length) {
      message = `Explore the island for water crystals · ${island.crystalsCollected}/${ISLAND_CRYSTAL_LOCATIONS.length} found.`;
    } else {
      const gates = island.gates.filter((item) => item.activated).length;
      message = gates < ISLAND_GATE_CONFIG.length
        ? `All crystals found. Activate the remaining ${ISLAND_GATE_CONFIG.length - gates} water gate${ISLAND_GATE_CONFIG.length - gates === 1 ? "" : "s"}.`
        : "All gates flow. Return to the central temple.";
    }
  }

  prompt.hidden = false;
  if (prompt.textContent !== message) {
    prompt.textContent = message;
  }
  if (interactButton) {
    interactButton.hidden = !(
      nearTemple &&
      templeUnlocked &&
      island.templeRestorationStartedAtMs === null &&
      !island.templeRestored &&
      gameState.isGameStarted &&
      !gameState.isGameOver &&
      !gameState.isLevelComplete
    );
  }
}

function handleIslandInteraction() {
  const island = gameState.islandAdventure;
  if (island.activeGateIndex !== null) {
    return rotateSelectedIslandPipe();
  }

  const gate = getNearbyIslandGate();
  if (gate) {
    island.activeGateIndex = island.gates.indexOf(gate);
    island.selectedPipeIndex = 0;
    island.announcementElement.textContent =
      `${gate.name}: line up all three pipes horizontally to connect the source.`;
    updateIslandInteractionPrompt();
    renderScene();
    return true;
  }

  if (isNearIslandTemple()) {
    if (!isIslandTempleUnlocked()) {
      island.notice = {
        x: gameState.gridBounds.offsetX + 15.5 * GAME_CONFIG.grid.tileSize,
        y: gameState.gridBounds.offsetY + 5.2 * GAME_CONFIG.grid.tileSize,
        text: "The temple needs 4 crystals and 3 flowing gates",
        startedAtMs: gameState.loop.lastTimestamp,
      };
      return true;
    }

    const dx = 15 - gameState.player.col;
    const dy = 6 - gameState.player.row;
    if (dx === 0 && dy === 0) {
      return startIslandTempleRestoration();
    }
    const direction = dx !== 0
      ? { dx: Math.sign(dx), dy: 0, name: dx > 0 ? "right" : "left" }
      : { dx: 0, dy: Math.sign(dy), name: dy > 0 ? "down" : "up" };
    return tryStartPlayerStep(direction);
  }
  updateIslandInteractionPrompt();
  return false;
}

function handleIslandPuzzleKey(event) {
  const island = gameState.islandAdventure;
  if (island.activeGateIndex === null) {
    return false;
  }
  const key = event.key.toLowerCase();
  if (key === "escape") {
    island.activeGateIndex = null;
    gameState.input.heldDirections = [];
    gameState.input.queuedDirection = null;
    updateIslandInteractionPrompt();
    renderScene();
    event.preventDefault();
    return true;
  }

  const gate = island.gates[island.activeGateIndex];
  if (!gate) {
    island.activeGateIndex = null;
    updateIslandInteractionPrompt();
    return true;
  }
  if (key === "arrowleft" || key === "a") {
    island.selectedPipeIndex =
      (island.selectedPipeIndex + gate.rotations.length - 1) %
      gate.rotations.length;
  } else if (key === "arrowright" || key === "d") {
    island.selectedPipeIndex =
      (island.selectedPipeIndex + 1) % gate.rotations.length;
  } else if (key === "arrowup" || key === "w") {
    rotateSelectedIslandPipe(1);
  } else if (key === "arrowdown" || key === "s") {
    rotateSelectedIslandPipe(-1);
  } else {
    return false;
  }
  event.preventDefault();
  renderScene();
  return true;
}

function spawnIslandParticles(x, y, count, colors) {
  const now = gameState.loop.lastTimestamp;
  gameState.islandAdventure.effects.push(
    ...Array.from({ length: count }, (_, index) => {
      const angle = (Math.PI * 2 * index) / count;
      const speed = 12 + (index % 4) * 4;
      return {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 9,
        color: colors[index % colors.length],
        startedAtMs: now,
        durationMs: 1100 + (index % 3) * 180,
      };
    })
  );
}

function collectIslandCrystalAtTile(col, row) {
  if (!isIslandAdventure()) {
    return false;
  }
  const crystal = gameState.islandAdventure.crystals.find(
    (item) => !item.collected && item.col === col && item.row === row
  );
  if (!crystal) {
    return false;
  }

  const score = gameState.territory.score + 200;
  if (!updateTerritoryHud(gameState.territory.capturedTileCount, score)) {
    return false;
  }
  crystal.collected = true;
  gameState.islandAdventure.crystalsCollected += 1;
  gameState.territory.score = score;
  const x = gameState.gridBounds.offsetX + col * GAME_CONFIG.grid.tileSize +
    GAME_CONFIG.grid.tileSize / 2;
  const y = gameState.gridBounds.offsetY + row * GAME_CONFIG.grid.tileSize +
    GAME_CONFIG.grid.tileSize / 2;
  gameState.islandAdventure.notice = {
    x,
    y,
    text: `${crystal.name} collected! +200`,
    startedAtMs: gameState.loop.lastTimestamp,
  };
  spawnIslandParticles(x, y, 18, [crystal.color, "#fff0a3", "#7ff0db", "#ffe4c1"]);
  gameState.islandAdventure.announcementElement.textContent =
    `${crystal.name} collected. ${gameState.islandAdventure.crystalsCollected} of 4 water crystals found.`;
  updateIslandAdventureHud();
  updateIslandInteractionPrompt();
  return true;
}

function rotateSelectedIslandPipe(amount = 1) {
  const island = gameState.islandAdventure;
  const gate = island.gates[island.activeGateIndex];
  if (!gate) {
    island.activeGateIndex = null;
    updateIslandInteractionPrompt();
    return false;
  }
  const index = island.selectedPipeIndex;
  gate.rotations[index] = (gate.rotations[index] + amount + 4) % 4;
  if (gate.rotations.every((rotation) => rotation % 2 === 1)) {
    const score = gameState.territory.score + 250;
    if (!updateTerritoryHud(gameState.territory.capturedTileCount, score)) {
      return false;
    }
    gate.activated = true;
    island.activeGateIndex = null;
    gameState.territory.score = score;
    refreshIslandObstacleGrid();
    const x = gameState.gridBounds.offsetX + gate.col * GAME_CONFIG.grid.tileSize +
      GAME_CONFIG.grid.tileSize / 2;
    const y = getIslandRiverCenterY(x);
    gameState.islandAdventure.notice = {
      x,
      y,
      text: `${gate.name} restored! +250`,
      startedAtMs: gameState.loop.lastTimestamp,
    };
    spawnIslandParticles(x, y, 24, ["#7df4dc", "#ffe08a", "#f7fff0", "#70d7ef"]);
    island.announcementElement.textContent =
      `${gate.name} activated. ${island.gates.filter((item) => item.activated).length} of 3 water gates now flow.`;
    updateIslandAdventureHud();
  }
  updateIslandInteractionPrompt();
  renderScene();
  return true;
}

function startIslandTempleRestoration() {
  const island = gameState.islandAdventure;
  if (
    !isIslandAdventure() ||
    !gameState.isGameStarted ||
    gameState.isGameOver ||
    gameState.isLevelComplete ||
    island.templeRestorationStartedAtMs !== null ||
    !isIslandTempleUnlocked() ||
    gameState.player.col !== 15 ||
    gameState.player.row !== 6
  ) {
    return false;
  }
  island.templeRestorationStartedAtMs = gameState.loop.lastTimestamp;
  gameState.input.heldDirections = [];
  gameState.input.queuedDirection = null;
  island.announcementElement.textContent =
    "The four crystals awaken the Water Kingdom temple!";
  spawnIslandParticles(
    gameState.gridBounds.offsetX + 15.5 * GAME_CONFIG.grid.tileSize,
    gameState.gridBounds.offsetY + 4.5 * GAME_CONFIG.grid.tileSize,
    36,
    ["#fff0a3", "#48e0d1", "#77d9f4", "#ffae91"]
  );
  updateIslandInteractionPrompt();
  return true;
}

function handleIslandInteractButtonClick() {
  if (
    isSecretGarden() &&
    gameState.isGameStarted &&
    !gameState.isGameOver &&
    !gameState.isLevelComplete &&
    (isNearSecretGardenPuzzle() || isNearSecretGardenFountain())
  ) {
    handleSecretGardenInteraction();
    return;
  }
  if (
    !isIslandAdventure() ||
    !gameState.isGameStarted ||
    gameState.isGameOver ||
    gameState.isLevelComplete ||
    !isNearIslandTemple() ||
    !isIslandTempleUnlocked()
  ) {
    return;
  }

  handleIslandInteraction();
}

function handleSecretPuzzleRetryButtonClick() {
  if (
    !isSecretGarden() ||
    !gameState.isGameStarted ||
    gameState.isGameOver ||
    gameState.isLevelComplete ||
    !gameState.secretGarden.puzzle.failed
  ) {
    return;
  }
  playSecretFlowerSequence();
}

function updateIslandAdventure(timestamp) {
  const island = gameState.islandAdventure;
  island.effects = island.effects.filter(
    (effect) => timestamp - effect.startedAtMs < effect.durationMs
  );
  if (island.notice && timestamp - island.notice.startedAtMs >= 1400) {
    island.notice = null;
  }
  if (
    island.templeRestorationStartedAtMs !== null &&
    !island.templeRestored &&
    timestamp - island.templeRestorationStartedAtMs >= 1800
  ) {
    island.templeRestored = true;
    const score = gameState.territory.score + 500;
    if (!updateTerritoryHud(gameState.territory.capturedTileCount, score)) {
      island.templeRestored = false;
      return;
    }
    gameState.territory.score = score;
    island.announcementElement.textContent =
      "The Water Kingdom has been restored. The island shines with life!";
    spawnIslandParticles(
      gameState.gridBounds.offsetX + 15.5 * GAME_CONFIG.grid.tileSize,
      gameState.gridBounds.offsetY + 4.5 * GAME_CONFIG.grid.tileSize,
      64,
      ["#fff0a3", "#48e0d1", "#77d9f4", "#ffae91"]
    );
    completeLevel();
    updateIslandInteractionPrompt();
  }
}

function updateIslandCreatures(deltaMs) {
  for (const creature of gameState.islandAdventure.creatures) {
    creature.phase += deltaMs * 0.004;
    creature.moveElapsedMs += deltaMs;
    const progress = Math.min(1, creature.moveElapsedMs / creature.stepDurationMs);
    const eased = progress * progress * (3 - 2 * progress);
    const current = creature.route[creature.routeIndex];
    const next = creature.route[(creature.routeIndex + 1) % creature.route.length];
    creature.visualCol = current.col + (next.col - current.col) * eased;
    creature.visualRow = current.row + (next.row - current.row) * eased;
    if (progress >= 1) {
      creature.routeIndex = (creature.routeIndex + 1) % creature.route.length;
      const destination = creature.route[creature.routeIndex];
      creature.col = destination.col;
      creature.row = destination.row;
      creature.visualCol = destination.col;
      creature.visualRow = destination.row;
      creature.moveElapsedMs = 0;
    }
  }
}

function isIslandCreatureAtTile(col, row) {
  return gameState.islandAdventure.creatures.some(
    (creature) =>
      Math.round(creature.visualCol) === col &&
      Math.round(creature.visualRow) === row
  );
}

/**
 * Emits a short warm particle burst at a seed or restored tree.
 * @param {number} x
 * @param {number} y
 * @param {number} count
 * @param {string[]} colors
 */
function spawnForestParticles(x, y, count, colors) {
  const now = gameState.loop.lastTimestamp;
  gameState.forestAdventure.effects.push(
    ...Array.from({ length: count }, (_, index) => {
      const angle = (Math.PI * 2 * index) / count;
      const speed = 10 + (index % 4) * 4;
      return {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 7,
        color: colors[index % colors.length],
        startedAtMs: now,
        durationMs: 1200 + (index % 3) * 150,
      };
    })
  );
}

/**
 * Collects a seed once and awards its score bonus.
 * @param {number} col
 * @param {number} row
 * @returns {boolean} Whether a seed was collected.
 */
function collectForestSeedAtTile(col, row) {
  if (!isAutumnForest()) {
    return false;
  }
  const seed = gameState.forestAdventure.seeds.find(
    (item) => !item.collected && item.col === col && item.row === row
  );
  if (!seed) {
    return false;
  }

  const score = gameState.territory.score + 150;
  if (!updateTerritoryHud(gameState.territory.capturedTileCount, score)) {
    return false;
  }

  seed.collected = true;
  gameState.forestAdventure.seedsCollected += 1;
  gameState.forestAdventure.seedsAvailable += 1;
  gameState.territory.score = score;
  updateForestObjectiveHud();

  const x = gameState.gridBounds.offsetX + col * GAME_CONFIG.grid.tileSize +
    GAME_CONFIG.grid.tileSize / 2;
  const y = gameState.gridBounds.offsetY + row * GAME_CONFIG.grid.tileSize +
    GAME_CONFIG.grid.tileSize / 2;
  gameState.forestAdventure.notice = {
    x,
    y,
    text: `${seed.name} found! +150`,
    startedAtMs: gameState.loop.lastTimestamp,
  };
  spawnForestParticles(x, y, 14, ["#ffe29a", "#e7a24f", "#fff2ca", "#b8ca79"]);
  gameState.forestAdventure.announcementElement.textContent =
    `${seed.name} collected. ${gameState.forestAdventure.seedsCollected} of 3 seeds found.`;
  updateForestInteractionPrompt();
  return true;
}

/**
 * Plants one collected seed beside an ancient tree when the player presses E.
 * @returns {boolean} Whether a tree was restored.
 */
function restoreNearbyForestTree() {
  if (
    !isAutumnForest() ||
    !gameState.isGameStarted ||
    gameState.isGameOver ||
    gameState.isLevelComplete
  ) {
    return false;
  }

  const tree = getNearbyForestTree();
  if (!tree) {
    return false;
  }
  if (gameState.forestAdventure.seedsAvailable < 1) {
    updateForestInteractionPrompt();
    return false;
  }

  const score = gameState.territory.score + 250;
  if (!updateTerritoryHud(gameState.territory.capturedTileCount, score)) {
    return false;
  }

  tree.restored = true;
  tree.restoredAtMs = gameState.loop.lastTimestamp;
  gameState.forestAdventure.seedsAvailable -= 1;
  gameState.territory.score = score;
  updateForestObjectiveHud();

  const x = gameState.gridBounds.offsetX + tree.col * GAME_CONFIG.grid.tileSize +
    GAME_CONFIG.grid.tileSize / 2;
  const y = gameState.gridBounds.offsetY + tree.row * GAME_CONFIG.grid.tileSize +
    GAME_CONFIG.grid.tileSize / 2 - 20;
  spawnForestParticles(
    x,
    y,
    28,
    ["#f3c764", "#dd7747", "#b9d17a", "#f7e7b6", "#9fd29a"]
  );
  gameState.forestAdventure.notice = {
    x,
    y,
    text: `${tree.name} restored! +250`,
    startedAtMs: gameState.loop.lastTimestamp,
  };
  gameState.forestAdventure.announcementElement.textContent =
    `${tree.name} restored. ${gameState.forestAdventure.trees.filter((item) => item.restored).length} of 3 trees restored.`;
  updateForestInteractionPrompt();

  if (
    gameState.forestAdventure.trees.length === FOREST_TREES.length &&
    gameState.forestAdventure.trees.every((item) => item.restored)
  ) {
    completeLevel();
  }
  return true;
}

/**
 * Blocks movement into a woodland creature's current grid cell.
 * @param {number} col
 * @param {number} row
 * @returns {boolean}
 */
function isForestCreatureAtTile(col, row) {
  return gameState.forestAdventure.creatures.some(
    (creature) =>
      Math.round(creature.visualCol) === col &&
      Math.round(creature.visualRow) === row
  );
}

/**
 * Attempts to start a smooth step to an adjacent tile in the given direction.
 * @param {{dx: number, dy: number, name: string}} direction
 * @returns {boolean} True if movement began, false if blocked by grid boundary.
 */
function tryStartPlayerStep(direction) {
  const { player } = gameState;
  if (
    !direction ||
    player.isMoving ||
    (isIslandAdventure() && gameState.islandAdventure.activeGateIndex !== null) ||
    (isSecretGarden() &&
      (gameState.secretGarden.puzzle.active ||
        gameState.secretGarden.fountainRestorationStartedAtMs !== null))
  ) {
    return false;
  }

  player.facingX = direction.dx;
  player.facingY = direction.dy;

  const nextCol = player.col + direction.dx;
  const nextRow = player.row + direction.dy;

  if (!isWithinGrid(nextCol, nextRow)) {
    return false;
  }
  if (gameState.gardenGrid[nextRow][nextCol].isObstacle) {
    return false;
  }
  if (isAutumnForest() && isForestCreatureAtTile(nextCol, nextRow)) {
    return false;
  }
  if (isIslandAdventure() && isIslandCreatureAtTile(nextCol, nextRow)) {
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
    !isAutumnForest() &&
    !isIslandAdventure() &&
    !isSecretGarden() &&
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
      if (isAutumnForest()) {
        collectForestSeedAtTile(player.col, player.row);
      } else if (isIslandAdventure()) {
        collectIslandCrystalAtTile(player.col, player.row);
        if (player.col === 15 && player.row === 6) {
          startIslandTempleRestoration();
        }
      } else if (isSecretGarden()) {
        collectSecretGardenKeyAtTile(player.col, player.row);
      } else {
        collectFlowerAtTile(player.col, player.row);
      }
      if (!isSecretGarden()) {
        recordCapturePathTile(player.col, player.row);
      }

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
  if (
    isIslandAdventure() &&
    gameState.islandAdventure.activeGateIndex !== null &&
    handleIslandPuzzleKey(event)
  ) {
    return;
  }
  if (
    isSecretGarden() &&
    gameState.secretGarden.puzzle.active &&
    handleSecretGardenPuzzleKey(event)
  ) {
    return;
  }

  const isInteractKey =
    event.code === "KeyE" ||
    (typeof event.key === "string" && event.key.toLowerCase() === "e");
  if (isInteractKey) {
    if (typeof event.preventDefault === "function") {
      event.preventDefault();
    }
    if (
      !event.repeat &&
      gameState.isGameStarted &&
      !gameState.isGameOver &&
      !gameState.isLevelComplete
    ) {
      if (isIslandAdventure()) {
        handleIslandInteraction();
      } else if (isSecretGarden()) {
        handleSecretGardenInteraction();
      } else {
        restoreNearbyForestTree();
      }
    }
    return;
  }

  const direction = getDirectionFromEvent(event);
  if (!direction) {
    return;
  }

  if (event.key.startsWith("Arrow") && typeof event.preventDefault === "function") {
    event.preventDefault();
  }

  if (!gameState.isGameStarted || gameState.isGameOver || gameState.isLevelComplete) {
    return;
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
  const restartButton = document.getElementById("restartBtn");
  if (restartButton) {
    restartButton.addEventListener("click", () => restartCurrentLevel(true));
  } else {
    console.error("Input registration failed: #restartBtn element not found.");
  }
  const beginButton = document.getElementById("beginLevelBtn");
  if (beginButton) {
    beginButton.addEventListener("click", beginCurrentLevel);
  } else {
    console.error("Input registration failed: #beginLevelBtn element not found.");
  }
  const startButton = document.getElementById("startBtn");
  if (startButton) {
    startButton.addEventListener("click", handleStartButtonClick);
  } else {
    console.error("Input registration failed: #startBtn element not found.");
  }
  const completionNextButton = document.getElementById("completionNextBtn");
  if (completionNextButton) {
    completionNextButton.addEventListener("click", advanceToNextLevel);
  } else {
    console.error("Input registration failed: #completionNextBtn element not found.");
  }
  const completionReplayButton = document.getElementById("completionReplayBtn");
  if (completionReplayButton) {
    completionReplayButton.addEventListener("click", replayCurrentLevel);
  } else {
    console.error("Input registration failed: #completionReplayBtn element not found.");
  }
  const gameOverRetryButton = document.getElementById("gameOverRetryBtn");
  if (gameOverRetryButton) {
    gameOverRetryButton.addEventListener("click", () => restartCurrentLevel(true));
  } else {
    console.error("Input registration failed: #gameOverRetryBtn element not found.");
  }
  const gameOverMapButton = document.getElementById("gameOverMapBtn");
  if (gameOverMapButton) {
    gameOverMapButton.addEventListener("click", () => showWorldMap());
  } else {
    console.error("Input registration failed: #gameOverMapBtn element not found.");
  }
  const islandInteractButton = document.getElementById("islandInteractBtn");
  if (islandInteractButton) {
    islandInteractButton.addEventListener("click", handleIslandInteractButtonClick);
  } else {
    console.error("Input registration failed: #islandInteractBtn element not found.");
  }
  const secretPuzzleRetryButton = document.getElementById("secretPuzzleRetryBtn");
  if (secretPuzzleRetryButton) {
    secretPuzzleRetryButton.addEventListener("click", handleSecretPuzzleRetryButtonClick);
  } else {
    console.error("Input registration failed: #secretPuzzleRetryBtn element not found.");
  }
  const menuPlayButton = document.getElementById("menuPlayBtn");
  if (menuPlayButton) {
    menuPlayButton.addEventListener("click", showNewGameConfirmation);
  } else {
    console.error("Input registration failed: #menuPlayBtn element not found.");
  }
  const menuContinueButton = document.getElementById("menuContinueBtn");
  if (menuContinueButton) {
    menuContinueButton.addEventListener("click", continueAdventure);
  } else {
    console.error("Input registration failed: #menuContinueBtn element not found.");
  }
  const menuMapButton = document.getElementById("menuMapBtn");
  if (menuMapButton) {
    menuMapButton.addEventListener("click", () => showWorldMap());
  } else {
    console.error("Input registration failed: #menuMapBtn element not found.");
  }
  const mapLocations = document.getElementById("worldMapLocations");
  if (mapLocations) {
    mapLocations.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }
      const location = event.target.closest("[data-level-id]");
      if (!location || location.disabled) {
        return;
      }
      const levelNumber = LEVEL_CONFIG.findIndex(
        (level) => level.id === location.dataset.levelId
      ) + 1;
      startSelectedLevel(levelNumber);
    });
  } else {
    console.error("Input registration failed: #worldMapLocations element not found.");
  }
  const mapContinueButton = document.getElementById("mapContinueBtn");
  if (mapContinueButton) {
    mapContinueButton.addEventListener("click", continueAdventure);
  } else {
    console.error("Input registration failed: #mapContinueBtn element not found.");
  }
  const mapReturnButton = document.getElementById("mapReturnBtn");
  if (mapReturnButton) {
    mapReturnButton.addEventListener("click", returnFromWorldMap);
  } else {
    console.error("Input registration failed: #mapReturnBtn element not found.");
  }
  const mapMenuButton = document.getElementById("mapMenuBtn");
  if (mapMenuButton) {
    mapMenuButton.addEventListener("click", showMainMenu);
  } else {
    console.error("Input registration failed: #mapMenuBtn element not found.");
  }
  const mapNewGameButton = document.getElementById("mapNewGameBtn");
  if (mapNewGameButton) {
    mapNewGameButton.addEventListener("click", showNewGameConfirmation);
  } else {
    console.error("Input registration failed: #mapNewGameBtn element not found.");
  }
  const confirmNewGameButton = document.getElementById("confirmNewGameBtn");
  if (confirmNewGameButton) {
    confirmNewGameButton.addEventListener("click", startNewGame);
  } else {
    console.error("Input registration failed: #confirmNewGameBtn element not found.");
  }
  const cancelNewGameButton = document.getElementById("cancelNewGameBtn");
  if (cancelNewGameButton) {
    cancelNewGameButton.addEventListener("click", cancelNewGameConfirmation);
  } else {
    console.error("Input registration failed: #cancelNewGameBtn element not found.");
  }
  const introMapButton = document.getElementById("introMapBtn");
  if (introMapButton) {
    introMapButton.addEventListener("click", () => showWorldMap());
  } else {
    console.error("Input registration failed: #introMapBtn element not found.");
  }
  const completionMapButton = document.getElementById("completionMapBtn");
  if (completionMapButton) {
    completionMapButton.addEventListener("click", () => showWorldMap());
  } else {
    console.error("Input registration failed: #completionMapBtn element not found.");
  }
  gameState.input.listenersRegistered = true;
}

/**
 * Draws the botanical explorer character centered inside its visual tile position.
 */
function drawPlayer() {
  const { ctx, player, gridBounds } = gameState;
  const { tileSize } = GAME_CONFIG.grid;
  const colors = isEternalKingdom()
    ? {
        ...GAME_CONFIG.palette.player,
        aura: "rgba(142, 165, 126, 0.1)",
        auraBorder: "rgba(192, 183, 151, 0.48)",
        shadow: "rgba(10, 15, 11, 0.5)",
        cloak: "#49614a",
        cloakHighlight: "#859071",
        hatBrim: "#9b8969",
        hatRim: "#6d624e",
        hatBand: "#354538",
        hatCrown: "#bcae89",
        brassAccent: "#c5ae83",
        sprigLeaf: "#899474",
      }
    : isEnchantedGarden()
    ? {
        ...GAME_CONFIG.palette.player,
        aura: "rgba(104, 189, 255, 0.3)",
        auraBorder: "rgba(215, 187, 255, 0.72)",
        cloak: "#3158a0",
        cloakHighlight: "#81caff",
        hatBrim: "#a884dc",
        hatRim: "#dfc8ff",
        hatBand: "#183b53",
        hatCrown: "#b1f3eb",
        brassAccent: "#f3e5a5",
        sprigLeaf: "#8bf5e9",
      }
    : GAME_CONFIG.palette.player;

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
  auraGlow.addColorStop(1, isEternalKingdom() ? "rgba(142, 165, 126, 0)" : "rgba(76, 227, 150, 0)");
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
 * Draws a prominent game-over message over the paused garden.
 */
function drawGameOverOverlay() {
  if (!gameState.isGameOver) {
    return;
  }

  const { ctx } = gameState;
  const centerX = GAME_CONFIG.canvasWidth / 2;
  const centerY = GAME_CONFIG.canvasHeight / 2;

  ctx.save();
  ctx.fillStyle = isEternalKingdom()
    ? "rgba(12, 20, 15, 0.76)"
    : "rgba(3, 12, 8, 0.78)";
  ctx.fillRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.canvasHeight);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = isEternalKingdom()
    ? "rgba(177, 142, 135, 0.18)"
    : "rgba(255, 104, 96, 0.65)";
  ctx.shadowBlur = isEternalKingdom() ? 2 : 18;
  ctx.fillStyle = isEternalKingdom() ? "#e1d5bd" : "#fff2e8";
  ctx.font = "700 48px Georgia, serif";
  ctx.fillText("GAME OVER", centerX, centerY - 12);

  ctx.shadowBlur = 0;
  ctx.fillStyle = isEternalKingdom() ? "#c2c2aa" : "#c8d8ca";
  ctx.font = "16px Georgia, serif";
  ctx.fillText("Press RESTART to try again", centerX, centerY + 31);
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
  if (isIslandAdventure()) {
    drawIslandBackdrop();
    drawIslandLandscape();
    drawIslandWorldObjects();
    drawIslandAtmosphere();
  } else if (isEternalKingdom()) {
    drawEternalGardenBackdrop();
  } else {
    drawConservatoryBackdrop();
    drawGardenLandscape();
  }
  if (isAutumnForest()) {
    drawAutumnForestObjects();
    drawForestAtmosphere();
  } else if (!isIslandAdventure()) {
    drawGardenTiles();
    drawActiveTile();
    if (isEternalKingdom()) {
      drawEternalGardenLandscape();
      if (isSecretGarden()) {
        drawSecretGardenPonds();
      }
      drawGridLines();
      drawGardenDecorations();
      if (isSecretGarden()) {
        drawSecretGardenMaze();
      }
      drawEternalGardenLandmarks();
      drawCollectibleFlowers();
      if (isSecretGarden()) {
        drawSecretGardenObjects();
      }
    } else {
      drawGridLines();
      drawGardenDecorations();
      drawCollectibleFlowers();
      if (isEnchantedGarden()) {
        drawEnchantedFireflies();
      }
    }
  }
  drawGuards();
  if (!isAutumnForest() && !isIslandAdventure()) {
    drawCapturePath();
    drawCaptureCompletionEffect();
    drawHoveredTile();
  }
  drawPlayer();
  if (isAutumnForest()) {
    updateForestInteractionPrompt();
  } else if (isIslandAdventure()) {
    updateIslandInteractionPrompt();
    drawIslandPipePuzzle();
  } else {
    drawFlowerCollectionEffects();
    if (isEternalKingdom()) {
      drawEternalGardenAtmosphere();
      if (isSecretGarden()) {
        updateSecretGardenInteractionPrompt();
      }
    } else {
      drawCornerFoliage();
      drawConservatoryVignette();
    }
  }
  drawGameOverOverlay();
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

  if (gameState.isGameStarted && !gameState.isGameOver && !gameState.isLevelComplete) {
    const secretInteractionPaused =
      isSecretGarden() &&
      (gameState.secretGarden.puzzle.active ||
        gameState.secretGarden.fountainRestorationStartedAtMs !== null);
    if (!secretInteractionPaused) {
      updatePlayer(deltaMs);
    }
    const islandInteractionPaused =
      isIslandAdventure() &&
      (gameState.islandAdventure.activeGateIndex !== null ||
        gameState.islandAdventure.templeRestorationStartedAtMs !== null);
    if (
      !islandInteractionPaused &&
      !secretInteractionPaused &&
      !gameState.isGameOver &&
      !gameState.isLevelComplete
    ) {
      updateGuards(deltaMs);
      if (isAutumnForest()) {
        updateForestCreatures(deltaMs);
      } else if (isIslandAdventure()) {
        updateIslandCreatures(deltaMs);
      }
      if (hasGuardCollision()) {
        triggerGameOver();
      }
    }
  }
  updateTerritoryPercentage(timestamp);
  updateFlowerCollectionEffects(timestamp);
  if (isAutumnForest()) {
    gameState.forestAdventure.effects = gameState.forestAdventure.effects.filter(
      (effect) => timestamp - effect.startedAtMs < effect.durationMs
    );
    if (
      gameState.forestAdventure.notice &&
      timestamp - gameState.forestAdventure.notice.startedAtMs >= 1400
    ) {
      gameState.forestAdventure.notice = null;
    }
  } else if (isIslandAdventure()) {
    updateIslandAdventure(timestamp);
  } else if (isSecretGarden()) {
    updateSecretGardenAdventure(timestamp);
  }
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
  gameState.isGameStarted = false;
  gameState.isGameOver = false;
  gameState.isLevelComplete = false;
  getSavedProgress();

  calculateGridBounds();
  initializeIslandAdventure();
  initializeSecretGardenAdventure();
  createGardenGrid();
  initializeFlowers();
  initializeForestAdventure();
  initGuards();
  clearCapturePath();
  gameState.territory.capturedTileCount = 0;
  gameState.captureEffects.startedAtMs = null;
  gameState.captureEffects.path = [];
  gameState.hud.territoryAnimation = {
    from: 0,
    to: 0,
    startedAtMs: gameState.loop.lastTimestamp,
    durationMs: gameState.hud.territoryAnimation.durationMs,
  };
  updateLevelHud();
  updateTerritoryHud(0, gameState.territory.score);
  updateLevelButton();
  initPlayer();
  registerInputListeners();
  updateWorldMap();
  showMainMenu();
  renderScene();
  startGameLoop();
}

window.addEventListener("DOMContentLoaded", initGame);
