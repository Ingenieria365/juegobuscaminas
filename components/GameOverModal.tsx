
import React from 'react';
import { GameState } from '../types';

interface GameOverModalProps {
  gameState: 'won' | 'lost';
  onReset: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ gameState, onReset }) => {
  const message = gameState === 'won' ? "YOU WON" : "YOU DIED";
  const messageColor = gameState === 'won' ? "text-green-400" : "text-red-500";
  
  return (
    <div className="absolute inset-0 bg-black bg-opacity-75 flex flex-col items-center justify-center rounded-md z-10">
      <h2 className={`text-6xl font-black mb-4 ${messageColor} tracking-widest`}>{message}</h2>
      <button
        onClick={onReset}
        className="px-8 py-3 bg-slate-600 text-white font-bold rounded-lg hover:bg-slate-500 transition-colors text-xl shadow-lg"
      >
        Play Again
      </button>
    </div>
  );
};

export default GameOverModal;
