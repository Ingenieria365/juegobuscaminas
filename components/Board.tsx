
import React from 'react';
import { CellState } from '../types';
import Cell from './Cell';

interface BoardProps {
  board: CellState[][];
  onCellClick: (x: number, y: number) => void;
  onRightClick: (e: React.MouseEvent, x: number, y: number) => void;
}

const Board: React.FC<BoardProps> = ({ board, onCellClick, onRightClick }) => {
  return (
    <div className="bg-slate-900 p-2 rounded-md border-2 border-slate-700" style={{ display: 'grid', gridTemplateColumns: `repeat(${board[0]?.length || 10}, 1fr)` }}>
      {board.map((row, y) =>
        row.map((cell, x) => (
          <Cell
            key={`${x}-${y}`}
            cell={cell}
            onClick={() => onCellClick(x, y)}
            onRightClick={(e) => onRightClick(e, x, y)}
          />
        ))
      )}
    </div>
  );
};

export default Board;
