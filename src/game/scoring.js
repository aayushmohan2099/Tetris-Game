import { BASE_POINTS } from './constants.js';

export const calculateScore = (linesClearedThisLock, currentCombo) => {
  if (linesClearedThisLock === 0) return { score: 0, newCombo: 0 };
  
  const newCombo = currentCombo + linesClearedThisLock;
  const basePoints = BASE_POINTS[linesClearedThisLock] || 0;
  
  const pointsAwarded = basePoints * newCombo;
  
  return { score: pointsAwarded, newCombo };
};
