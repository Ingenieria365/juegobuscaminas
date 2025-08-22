
import React from 'react';
import { CellState } from '../types';

interface CellProps {
  cell: CellState;
  onClick: () => void;
  onRightClick: (e: React.MouseEvent) => void;
}

const Cell: React.FC<CellProps> = ({ cell, onClick, onRightClick }) => {
  const getCellContent = () => {
    if (cell.state === 'flagged') {
      return '🚩';
    }
    if (cell.state === 'revealed') {
      if (cell.value === 'fuck') {
        return 'FUCK';
      }
      if (cell.value > 0) {
        return cell.value;
      }
    }
    return null;
  };

  const numberColors: { [key: number]: string } = {
    1: 'text-blue-400',
    2: 'text-green-400',
    3: 'text-red-400',
    4: 'text-purple-400',
    5: 'text-orange-400',
    6: 'text-cyan-400',
    7: 'text-pink-400',
    8: 'text-yellow-400',
  };

  const getCellClassName = () => {
    let base = 'w-8 h-8 md:w-10 md:h-10 flex items-center justify-center font-bold text-lg select-none transition-colors duration-150';

    if (cell.state === 'hidden' || cell.state === 'flagged') {
      return `${base} bg-slate-600 hover:bg-slate-500 border-2 border-slate-500 rounded-sm cursor-pointer`;
    }
    
    if (cell.state === 'revealed') {
      if (cell.value === 'fuck') {
        return `${base} bg-red-800 border-2 border-red-700 rounded-sm text-white text-xs`;
      }
      base += ' bg-slate-800 border-2 border-slate-700 rounded-sm';
      if (typeof cell.value === 'number' && cell.value > 0) {
        return `${base} ${numberColors[cell.value]}`;
      }
      return base;
    }
    return base;
  };

  return (
    <div
      className={getCellClassName()}
      onClick={onClick}
      onContextMenu={onRightClick}
    >
      {getCellContent()}
    </div>
  );
};

export default Cell;
