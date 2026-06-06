import React, { useMemo } from 'react';

const COLORS = [
  'var(--piece-i)', 'var(--piece-o)', 'var(--piece-t)',
  'var(--piece-s)', 'var(--piece-z)', 'var(--piece-j)', 'var(--piece-l)'
];

const LiveBackground = ({ activeGameplay = false }) => {
  const pieces = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDuration: `${15 + Math.random() * 20}s`,
      animationDelay: `-${Math.random() * 20}s`,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: `${20 + Math.random() * 30}px`,
      opacity: activeGameplay ? (0.05 + Math.random() * 0.03) : (0.12 + Math.random() * 0.06),
    }));
  }, [activeGameplay]);

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      overflow: 'hidden', pointerEvents: 'none', zIndex: -1
    }}>
      {pieces.map(p => (
        <div key={p.id} style={{
          position: 'absolute',
          left: p.left,
          width: p.size,
          height: p.size,
          backgroundColor: p.color,
          opacity: p.opacity,
          animation: `driftDown ${p.animationDuration} linear infinite`,
          animationDelay: p.animationDelay,
          boxShadow: `0 0 10px ${p.color}`
        }} />
      ))}
    </div>
  );
};

export default LiveBackground;
