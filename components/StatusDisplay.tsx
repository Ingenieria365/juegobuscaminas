
import React from 'react';
import { GameState } from '../types';

interface StatusDisplayProps {
  timeLeft: number;
  flags: number;
  gameState: GameState;
  onReset: () => void;
}

const StatusDisplay: React.FC<StatusDisplayProps> = ({ timeLeft, flags, gameState, onReset }) => {
  const getFaceEmoji = () => {
    switch (gameState) {
      case 'playing':
        return '🤔';
      case 'won':
        return '😎';
      case 'lost':
        return '💀';
      case 'ready':
      default:
        return '🙂';
    }
  };

  return (
    <div className="flex justify-between items-center bg-slate-900 p-3 mb-4 rounded-lg border-2 border-slate-700">
      <div className="bg-black text-red-500 font-bold text-3xl p-2 rounded-md w-24 text-center tracking-widest">
        {timeLeft.toString().padStart(3, '0')}
      </div>
      <button 
        onClick={onReset}
        className="text-4xl transform hover:scale-110 transition-transform duration-200"
      >
        {getFaceEmoji()}
      </button>
      <div className="bg-black text-red-500 font-bold text-3xl p-2 rounded-md w-24 text-center tracking-widest">
        {flags.toString().padStart(3, '0')}
      </div>
    </div>
  );
};

export default StatusDisplay;
