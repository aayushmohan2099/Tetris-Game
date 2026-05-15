import { BOARD_WIDTH, BOARD_HEIGHT } from './constants.js';

export const isCollision = (board, shape, row, col) => {
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c] !== 0) {
        const boardR = row + r;
        const boardC = col + c;
        
        if (boardR < 0 || boardR >= BOARD_HEIGHT || boardC < 0 || boardC >= BOARD_WIDTH) {
          return true;
        }
        
        if (boardR >= 0 && board[boardR][boardC] !== null) {
          return true;
        }
      }
    }
  }
  return false;
};

const SIMPLE_KICKS = [
  { row: 0, col: 0 },
  { row: 0, col: -1 },
  { row: 0, col: 1 },
  { row: -1, col: 0 },
  { row: 0, col: -2 },
  { row: 0, col: 2 },
];

export const getKick = (board, shape, row, col) => {
  for (const kick of SIMPLE_KICKS) {
    const testRow = row + kick.row;
    const testCol = col + kick.col;
    if (!isCollision(board, shape, testRow, testCol)) {
      return { row: testRow, col: testCol, success: true };
    }
  }
  return { row, col, success: false };
};

export const getGhostRow = (board, shape, row, col) => {
  let ghostRow = row;
  while (!isCollision(board, shape, ghostRow + 1, col)) {
    ghostRow++;
  }
  return ghostRow;
};
