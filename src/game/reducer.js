import { BOARD_WIDTH, BOARD_HEIGHT, calculateLevel } from './constants.js';
import { get7Bag } from './randomizer.js';
import { TETROMINOES, rotateMatrix } from './tetrominoes.js';
import { isCollision, getKick, getGhostRow } from './collision.js';
import { calculateScore } from './scoring.js';

export const createEmptyBoard = () => Array.from({ length: BOARD_HEIGHT }, () => Array(BOARD_WIDTH).fill(null));

export const initialState = {
  screen: 'menu', // 'menu' | 'playing' | 'paused' | 'nameEntry' | 'leaderboard'
  board: createEmptyBoard(),
  currentPiece: null,
  nextPiece: null,
  bag: [],
  score: 0,
  level: 1,
  combo: 0,
  linesClearedTotal: 0,
  isSoftDropping: false,
};

const spawnPiece = (state) => {
  let newBag = [...state.bag];
  if (newBag.length === 0) {
    newBag = get7Bag();
  }
  
  const currentType = state.nextPiece || newBag.pop();
  
  if (newBag.length === 0) {
    newBag = get7Bag();
  }
  const nextType = newBag.pop();

  const pieceDef = TETROMINOES[currentType];
  const spawnCol = Math.floor((BOARD_WIDTH - pieceDef.shape[0].length) / 2);
  const spawnRow = 0;

  const currentPiece = {
    type: currentType,
    shape: pieceDef.shape,
    color: pieceDef.color,
    row: spawnRow,
    col: spawnCol,
  };

  // Top out check
  if (isCollision(state.board, currentPiece.shape, currentPiece.row, currentPiece.col)) {
    return {
      ...state,
      screen: 'nameEntry',
      currentPiece,
    };
  }

  return {
    ...state,
    currentPiece,
    nextPiece: nextType,
    bag: newBag,
  };
};

export const gameReducer = (state, action) => {
  if (state.screen !== 'playing' && action.type !== 'START_GAME' && action.type !== 'RETURN_TO_MENU') {
    // FIX: Allow the screen to transition to leaderboard from name entry
    if (action.type === 'SHOW_LEADERBOARD') {
      return { ...state, screen: 'leaderboard' };
    }
    if (action.type === 'RESUME' && state.screen === 'paused') {
      return { ...state, screen: 'playing' };
    }
    if (action.type === 'QUIT' && state.screen === 'paused') {
      return { ...initialState, screen: 'menu' };
    }
    return state;
  }

  switch (action.type) {
    case 'START_GAME':
      // FIX: Strictly reset board and bag to prevent ghost piece carry-over on restart
      return spawnPiece({
        ...initialState,
        board: createEmptyBoard(),
        bag: [],
        screen: 'playing'
      });
      
    case 'PAUSE':
      return { ...state, screen: 'paused' };
      
    case 'RESUME':
      return { ...state, screen: 'playing' };

    case 'MOVE_LEFT': {
      if (!state.currentPiece) return state;
      const { shape, row, col } = state.currentPiece;
      if (!isCollision(state.board, shape, row, col - 1)) {
        return { ...state, currentPiece: { ...state.currentPiece, col: col - 1 } };
      }
      return state;
    }

    case 'MOVE_RIGHT': {
      if (!state.currentPiece) return state;
      const { shape, row, col } = state.currentPiece;
      if (!isCollision(state.board, shape, row, col + 1)) {
        return { ...state, currentPiece: { ...state.currentPiece, col: col + 1 } };
      }
      return state;
    }

    case 'ROTATE': {
      if (!state.currentPiece) return state;
      const { shape, row, col } = state.currentPiece;
      const rotated = rotateMatrix(shape, 1);
      
      const kick = getKick(state.board, rotated, row, col);
      if (kick.success) {
        return { ...state, currentPiece: { ...state.currentPiece, shape: rotated, row: kick.row, col: kick.col } };
      }
      return state;
    }

    case 'SOFT_DROP_START':
      return { ...state, isSoftDropping: true };

    case 'SOFT_DROP_END':
      return { ...state, isSoftDropping: false };

    case 'HARD_DROP': {
      if (!state.currentPiece) return state;
      const { shape, row, col } = state.currentPiece;
      const ghostRow = getGhostRow(state.board, shape, row, col);
      const cellsDropped = ghostRow - row;
      
      return lockPiece({
        ...state,
        score: state.score + (cellsDropped * 2), // 2 points per cell dropped hard
        currentPiece: { ...state.currentPiece, row: ghostRow }
      });
    }

    case 'TICK': {
      if (!state.currentPiece) return state;
      const { shape, row, col } = state.currentPiece;
      if (!isCollision(state.board, shape, row + 1, col)) {
        return { ...state, currentPiece: { ...state.currentPiece, row: row + 1 } };
      }
      return lockPiece(state);
    }

    case 'GAME_OVER':
      return { ...state, screen: 'nameEntry' };
      
    case 'SHOW_LEADERBOARD':
      return { ...state, screen: 'leaderboard' };
      
    case 'RETURN_TO_MENU':
      return { ...initialState, screen: 'menu' };

    default:
      return state;
  }
};

const lockPiece = (state) => {
  const { board, currentPiece, combo, score, level, linesClearedTotal } = state;
  const { shape, row, col, color } = currentPiece;
  
  // Create new board
  const newBoard = board.map(row => [...row]);
  
  // Write piece to board
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c] !== 0) {
        if (row + r >= 0) {
          newBoard[row + r][col + c] = color;
        }
      }
    }
  }

  // Clear lines
  let linesCleared = 0;
  for (let r = BOARD_HEIGHT - 1; r >= 0; r--) {
    if (newBoard[r].every(cell => cell !== null)) {
      newBoard.splice(r, 1);
      newBoard.unshift(Array(BOARD_WIDTH).fill(null));
      linesCleared++;
      r++; // Check the same row index again as it has new content
    }
  }

  const { score: addedScore, newCombo } = calculateScore(linesCleared, combo);
  const newTotalScore = score + addedScore;
  const newLevel = calculateLevel(newTotalScore);
  const newTotalLines = linesClearedTotal + linesCleared;

  return spawnPiece({
    ...state,
    board: newBoard,
    score: newTotalScore,
    combo: newCombo,
    level: newLevel,
    linesClearedTotal: newTotalLines,
    isSoftDropping: false
  });
};
