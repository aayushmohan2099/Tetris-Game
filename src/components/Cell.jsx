import React from 'react';

const Cell = React.memo(({ color, isGhost }) => {
  const style = {
    backgroundColor: color || 'transparent',
    opacity: isGhost ? 0.3 : 1,
    border: color ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid var(--color-grid)',
    boxSizing: 'border-box'
  };

  return <div style={style} />;
});

Cell.displayName = 'Cell';

export default Cell;
