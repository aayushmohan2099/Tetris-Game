import React from 'react';
import Cell from './Cell';
import { BOARD_WIDTH, BOARD_HEIGHT } from '../game/constants';
import { getGhostRow } from '../game/collision';

const GameBoard = ({ board, currentPiece }) => {
  const renderBoard = board.map(row => [...row]);
  
  if (currentPiece) {
    const { shape, row, col, color } = currentPiece;
    const ghostRow = getGhostRow(board, shape, row, col);
    
    // Ghost piece
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (shape[r][c] !== 0) {
          const gr = ghostRow + r;
          const gc = col + c;
          if (gr >= 0 && gr < BOARD_HEIGHT && gc >= 0 && gc < BOARD_WIDTH && !renderBoard[gr][gc]) {
            renderBoard[gr][gc] = { color, isGhost: true };
          }
        }
      }
    }

    // Active piece
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (shape[r][c] !== 0) {
          const ar = row + r;
          const ac = col + c;
          if (ar >= 0 && ar < BOARD_HEIGHT && ac >= 0 && ac < BOARD_WIDTH) {
            renderBoard[ar][ac] = { color, isGhost: false };
          }
        }
      }
    }
  }

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: `repeat(${BOARD_WIDTH}, 1fr)`,
    gridTemplateRows: `repeat(${BOARD_HEIGHT}, 1fr)`,
    width: '100%',
    height: '100%',
    backgroundColor: 'var(--color-panel)',
    border: '2px solid var(--color-grid)'
  };

  return (
    <div style={gridStyle}>
      {renderBoard.map((row, rIdx) => 
        row.map((cell, cIdx) => {
          let cellColor = null;
          let isGhost = false;
          if (cell !== null) {
            if (typeof cell === 'object') {
              cellColor = cell.color;
              isGhost = cell.isGhost;
            } else {
              cellColor = cell;
            }
          }
          return (
            <Cell 
              key={`${rIdx}-${cIdx}`} 
              color={cellColor} 
              isGhost={isGhost} 
            />
          );
        })
      )}
    </div>
  );
};

export default GameBoard;
