import React from 'react';

const HUD = ({ score, level, combo }) => {
  const blockStyle = {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    padding: '10px', backgroundColor: 'var(--color-panel)',
    border: '1px solid var(--color-grid)', flex: 1
  };

  const labelStyle = {
    fontFamily: 'var(--font-display)', fontSize: 'var(--text-hud-label)',
    color: 'var(--color-mist)', marginBottom: '8px'
  };

  const valueStyle = {
    fontFamily: 'var(--font-body)', fontSize: 'var(--text-hud-value)',
    color: 'var(--color-bone)', fontWeight: 'bold'
  };

  const comboStyle = {
    ...valueStyle,
    color: combo > 1 ? 'var(--color-ember)' : 'var(--color-bone)',
    textShadow: combo > 1 ? '0 0 10px var(--color-ember)' : 'none'
  };

  return (
    <div style={{ display: 'flex', width: '100%', gap: '10px', marginBottom: '10px' }}>
      <div style={blockStyle}>
        <div style={labelStyle}>SCORE</div>
        <div style={valueStyle}>{score.toString().padStart(6, '0')}</div>
      </div>
      <div style={blockStyle}>
        <div style={labelStyle}>LEVEL</div>
        <div style={valueStyle}>{level}</div>
      </div>
      <div style={blockStyle}>
        <div style={labelStyle}>COMBO</div>
        <div style={comboStyle}>x{combo}</div>
      </div>
    </div>
  );
};

export default HUD;
