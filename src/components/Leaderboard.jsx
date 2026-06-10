import React, { useEffect, useState } from 'react';

const Leaderboard = ({ onMenu }) => {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScores = async () => {
      if (window.scoresAPI && window.scoresAPI.getScores) {
        const data = await window.scoresAPI.getScores();
        setScores(data);
      }
      setLoading(false);
    };
    fetchScores();
  }, []);

  // INJECTION: Handler to clear scores
  const handleClear = async () => {
    if (window.scoresAPI && window.scoresAPI.clearScores) {
      await window.scoresAPI.clearScores();
      setScores([]);
    }
  };

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      width: '100%', height: '100%', padding: '20px', backgroundColor: 'var(--color-void)'
    }}>
      <h2 style={{
        fontFamily: 'var(--font-display)', color: 'var(--color-signal)',
        fontSize: 'clamp(20px, 5vw, 32px)', marginBottom: '30px'
      }}>LEADERBOARD</h2>

      <div style={{
        width: '100%', maxWidth: '400px', backgroundColor: 'var(--color-panel)',
        border: '2px solid var(--color-grid)', padding: '20px',
        maxHeight: '50vh', overflowY: 'auto', marginBottom: '30px'
      }}>
        {loading ? (
          <div style={{ color: 'var(--color-mist)', textAlign: 'center' }}>Loading...</div>
        ) : scores.length === 0 ? (
          <div style={{ color: 'var(--color-mist)', textAlign: 'center' }}>No scores yet!</div>
        ) : (
          scores.map((entry, i) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', padding: '10px 0',
              borderBottom: i < scores.length - 1 ? '1px solid var(--color-grid)' : 'none',
              color: 'var(--color-bone)', fontSize: 'var(--text-body)'
            }}>
              <span style={{ fontWeight: 'bold' }}>{i + 1}. {entry.name}</span>
              <span style={{ color: 'var(--color-signal)' }}>{entry.score} (Lvl {entry.level})</span>
            </div>
          ))
        )}
      </div>

      {/* INJECTION: Added action button group */}
      <div style={{ display: 'flex', gap: '20px' }}>
        <button onClick={onMenu}>MAIN MENU</button>
        {/* INJECTION: Added clear leaderboard button */}
        <button 
          onClick={handleClear} 
          style={{ borderColor: 'var(--color-ember)', color: 'var(--color-ember)' }}
        >
          CLEAR
        </button>
      </div>

      <div style={{ marginTop: '20px', color: 'var(--color-mist)', fontSize: 'var(--text-body)' }}>
        Made by Privek Creations
      </div>
    </div>
  );
};

export default Leaderboard;
