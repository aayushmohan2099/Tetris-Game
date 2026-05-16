import { useEffect } from 'react';

export const useGameControls = (dispatch, screen) => {
  useEffect(() => {
    // FIX: Listen to controls during playing AND paused states
    if (screen !== 'playing' && screen !== 'paused') return;

    const handleKeyDown = (e) => {
      // FIX: Added resume condition here when paused
      if (screen === 'paused') {
        if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
          dispatch({ type: 'RESUME' });
        }
        return;
      }

      switch (e.key) {
        case 'ArrowLeft':
          dispatch({ type: 'MOVE_LEFT' });
          break;
        case 'ArrowRight':
          dispatch({ type: 'MOVE_RIGHT' });
          break;
        case 'ArrowUp':
          dispatch({ type: 'ROTATE' });
          break;
        case 'ArrowDown':
          dispatch({ type: 'SOFT_DROP_START' });
          break;
        case ' ': // Space
          dispatch({ type: 'HARD_DROP' });
          break;
        case 'p':
        case 'P':
        case 'Escape':
          dispatch({ type: 'PAUSE' });
          break;
        case 'r':
        case 'R':
          // FIX: Added restart support
          dispatch({ type: 'START_GAME' });
          break;
        default:
          break;
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'ArrowDown') {
        dispatch({ type: 'SOFT_DROP_END' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [dispatch, screen]);
};
