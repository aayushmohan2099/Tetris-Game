import React, { useReducer, useRef, useEffect } from 'react';
import { gameReducer, initialState } from './game/reducer';
import { useGameControls } from './hooks/useGameControls';
import { useResponsiveBoard } from './hooks/useResponsiveBoard';
import MainMenu from './components/MainMenu';
import GameBoard from './components/GameBoard';
import HUD from './components/HUD';
import NextPiecePreview from './components/NextPiecePreview';
import GameOverScreen from './components/GameOverScreen';
import Leaderboard from './components/Leaderboard';
import LiveBackground from './components/LiveBackground';
import { calculateDropInterval, SOFT_DROP_INTERVAL_MS, BOARD_WIDTH, BOARD_HEIGHT } from './game/constants';

function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const boardContainerRef = useRef(null);
  const cellSize = useResponsiveBoard(boardContainerRef, BOARD_WIDTH, BOARD_HEIGHT);
  
  // Game Loop
  useEffect(() => {
    if (state.screen !== 'playing' || state.isSoftDropping) return;
    
    const intervalMs = calculateDropInterval(state.level);
    const interval = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, intervalMs);
    
    return () => clearInterval(interval);
  }, [state.screen, state.level, state.isSoftDropping]);

  // Soft Drop Loop
  useEffect(() => {
    if (state.screen !== 'playing' || !state.isSoftDropping) return;
    
    const interval = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, SOFT_DROP_INTERVAL_MS);
    
    return () => clearInterval(interval);
  }, [state.screen, state.isSoftDropping]);

  // FIX: Pass the actual screen state to the hook instead of a boolean
  useGameControls(dispatch, state.screen);

  const handleNameSubmit = async (name) => {
    if (window.scoresAPI && window.scoresAPI.saveScore) {
      await window.scoresAPI.saveScore({ name, score: state.score, level: state.level });
    }
    dispatch({ type: 'SHOW_LEADERBOARD' });
  };

  if (state.screen === 'menu') {
    return <MainMenu 
      onStart={() => dispatch({ type: 'START_GAME' })} 
      // INJECTION: Added leaderboard handler
      onLeaderboards={() => dispatch({ type: 'SHOW_LEADERBOARD' })}
    />;
  }

  if (state.screen === 'leaderboard') {
    return <Leaderboard onMenu={() => dispatch({ type: 'RETURN_TO_MENU' })} />;
  }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', height: '100%', width: '100%', padding: '10px',
      position: 'relative'
    }}>
      <LiveBackground activeGameplay={true} />
      
      <div style={{
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        padding: '5px', fontSize: 'var(--text-body)', color: 'var(--color-mist)',
        borderBottom: '1px solid var(--color-grid)', marginBottom: '10px'
      }}>
        Tetris — Privek Creations
      </div>

      <HUD score={state.score} level={state.level} combo={state.combo} />

      <div style={{ display: 'flex', flex: 1, gap: '15px', minHeight: 0 }}>
        {/* Game Board Container */}
        <div ref={boardContainerRef} style={{
          flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center',
          minWidth: 0, minHeight: 0
        }}>
          {/* Constrain GameBoard to exactly the computed cell size */}
          <div style={{ 
            width: `${cellSize * BOARD_WIDTH}px`, 
            height: `${cellSize * BOARD_HEIGHT}px` 
          }}>
            <GameBoard board={state.board} currentPiece={state.currentPiece} />
          </div>
        </div>

        {/* Right Panel */}
        <div style={{ width: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <NextPiecePreview nextPieceType={state.nextPiece} />
        </div>
      </div>

      {(state.screen === 'nameEntry' || state.screen === 'gameOver') && (
        <GameOverScreen score={state.score} level={state.level} onNameSubmit={handleNameSubmit} />
      )}
      
      {state.screen === 'paused' && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center', zIndex: 5
        }}>
          <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--color-bone)' }}>PAUSED</h2>
          <div style={{ marginTop: '20px', color: 'var(--color-mist)', fontSize: 'var(--text-body)' }}>
            Made by Privek Creations
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
