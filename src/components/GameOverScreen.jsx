import React from 'react';
import NameEntryModal from './NameEntryModal';

const GameOverScreen = ({ score, level, onNameSubmit }) => {
  return <NameEntryModal score={score} level={level} onSubmit={onNameSubmit} />;
};

export default GameOverScreen;
