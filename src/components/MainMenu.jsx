import React from 'react';
import LiveBackground from './LiveBackground';

const MainMenu = ({ onStart, onLeaderboards }) => {
  const handleExit = () => {
    if (window.appAPI && window.appAPI.quit) {
      window.appAPI.quit();
    }
  };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      width: '100%', height: '100%', position: 'relative'
    }}>
      <LiveBackground activeGameplay={false} />
      
      <h1 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'var(--text-title)',
        color: 'var(--color-bone)',
        textShadow: '0 0 20px var(--color-signal)',
        marginBottom: '60px',
        textAlign: 'center'
      }}>
        TETRIS
      </h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: '200px' }}>
        <button onClick={onStart}>▶ START</button>
        {/* INJECTION: Added leaderboard button */}
        <button onClick={onLeaderboards}>LEADERBOARDS</button>
        <button onClick={handleExit}>✕ EXIT</button>
      </div>

      <div style={{
        position: 'absolute', bottom: '20px',
        fontFamily: 'var(--font-body)', fontSize: 'var(--text-body)',
        color: 'var(--color-mist)', textAlign: 'center'
      }}>
        Made by Privek Creations
      </div>
    </div>
  );
};

export default MainMenu;
