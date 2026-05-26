import React from 'react';
import Cell from './Cell';
import { TETROMINOES } from '../game/tetrominoes';

const NextPiecePreview = ({ nextPieceType }) => {
  const pieceDef = nextPieceType ? TETROMINOES[nextPieceType] : null;
  const shape = pieceDef ? pieceDef.shape : Array.from({ length: 4 }, () => Array(4).fill(0));
  const color = pieceDef ? pieceDef.color : null;

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: `repeat(${shape[0].length}, 20px)`,
    gridTemplateRows: `repeat(${shape.length}, 20px)`,
    gap: '1px',
    justifyContent: 'center',
    alignContent: 'center',
    backgroundColor: 'var(--color-panel)',
    padding: '10px',
    border: '1px solid var(--color-grid)'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ 
        color: 'var(--color-bone)', 
        fontFamily: 'var(--font-display)', 
        fontSize: 'var(--text-hud-label)', 
        marginBottom: '8px' 
      }}>
        NEXT
      </div>
      <div style={gridStyle}>
        {shape.map((row, r) => 
          row.map((cell, c) => (
            <Cell key={`${r}-${c}`} color={cell ? color : null} isGhost={false} />
          ))
        )}
      </div>
    </div>
  );
};

export default NextPiecePreview;
