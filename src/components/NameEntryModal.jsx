import React, { useState } from 'react';

const NameEntryModal = ({ score, level, onSubmit }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalName = name.trim().slice(0, 15) || 'Player';
    onSubmit(finalName);
  };

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(11, 14, 26, 0.9)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      zIndex: 10
    }}>
      <h2 style={{
        fontFamily: 'var(--font-display)', color: 'var(--color-ember)',
        fontSize: 'clamp(20px, 5vw, 36px)', marginBottom: '30px', textAlign: 'center'
      }}>GAME OVER</h2>
      
      <div style={{
        backgroundColor: 'var(--color-panel)', padding: '30px',
        border: '2px solid var(--color-grid)', display: 'flex', flexDirection: 'column', gap: '20px',
        width: '80%', maxWidth: '400px'
      }}>
        <div style={{ textAlign: 'center', color: 'var(--color-bone)', fontSize: 'var(--text-body)' }}>
          Final Score: <span style={{ color: 'var(--color-signal)' }}>{score}</span><br/>
          Level Reached: <span style={{ color: 'var(--color-signal)' }}>{level}</span>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input 
            type="text" 
            placeholder="Enter your name..." 
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={15}
            autoFocus
            style={{
              padding: '12px', fontFamily: 'var(--font-body)', fontSize: 'var(--text-body)',
              backgroundColor: 'var(--color-void)', color: 'var(--color-bone)',
              border: '1px solid var(--color-mist)', outline: 'none'
            }}
          />
          <button type="submit">SUBMIT</button>
        </form>
      </div>

      <div style={{ marginTop: '40px', color: 'var(--color-mist)', fontSize: 'var(--text-body)' }}>
        Made by Privek Creations
      </div>
    </div>
  );
};

export default NameEntryModal;
