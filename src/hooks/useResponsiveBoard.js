import { useState, useEffect } from 'react';

export const useResponsiveBoard = (containerRef, cols = 10, rows = 20) => {
  const [cellSize, setCellSize] = useState(24);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      // Calculate pixel-perfect cell size to fit the container precisely
      const size = Math.floor(Math.min(width / cols, height / rows));
      setCellSize(size);
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [containerRef, cols, rows]);

  return cellSize;
};
