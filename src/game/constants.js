export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

export const SOFT_DROP_INTERVAL_MS = 50;

// Base scoring for line clears
export const BASE_POINTS = {
  1: 100,  // Single
  2: 300,  // Double
  3: 500,  // Triple
  4: 800,  // Tetris
};

// Level curve thresholds
export const SCORE_PER_LEVEL = 5000;

export const calculateDropInterval = (level) => {
  return Math.max(120, Math.round(1000 * Math.pow(0.88, level - 1)));
};

export const calculateLevel = (score) => {
  return Math.floor(score / SCORE_PER_LEVEL) + 1;
};
