
import React, { useState, useEffect, useCallback } from 'react';
import { GameState, CellState } from './types';
import Board from './components/Board';
import StatusDisplay from './components/StatusDisplay';
import GameOverModal from './components/GameOverModal';

// --- Constants ---
const ROWS = 10;
const COLS = 10;
const MINE_COUNT = 15;
const INITIAL_TIME = 20;

const App: React.FC = () => {
  const [board, setBoard] = useState<CellState[][]>([]);
  const [gameState, setGameState] = useState<GameState>('ready');
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [flags, setFlags] = useState(MINE_COUNT);

  const createBoard = useCallback(() => {
    const newBoard: CellState[][] = Array.from({ length: ROWS }, (_, y) =>
      Array.from({ length: COLS }, (_, x) => ({
        x,
        y,
        value: 0,
        state: 'hidden',
      }))
    );

    // Place mines
    let minesPlaced = 0;
    while (minesPlaced < MINE_COUNT) {
      const x = Math.floor(Math.random() * COLS);
      const y = Math.floor(Math.random() * ROWS);
      if (newBoard[y][x].value !== 'fuck') {
        newBoard[y][x].value = 'fuck';
        minesPlaced++;
      }
    }

    // Calculate numbers
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        if (newBoard[y][x].value === 'fuck') continue;
        let mineNeighbors = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const ny = y + dy;
            const nx = x + dx;
            if (ny >= 0 && ny < ROWS && nx >= 0 && nx < COLS && newBoard[ny][nx].value === 'fuck') {
              mineNeighbors++;
            }
          }
        }
        newBoard[y][x].value = mineNeighbors;
      }
    }
    return newBoard;
  }, []);

  const resetGame = useCallback(() => {
    setBoard(createBoard());
    setGameState('ready');
    setTimeLeft(INITIAL_TIME);
    setFlags(MINE_COUNT);
  }, [createBoard]);

  useEffect(() => {
    resetGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (gameState !== 'playing') return;

    if (timeLeft <= 0) {
      setGameState('lost');
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const revealMines = () => {
    setBoard(prevBoard => 
      prevBoard.map(row => 
        row.map(cell => 
          cell.value === 'fuck' ? { ...cell, state: 'revealed' } : cell
        )
      )
    );
  };

  const handleCellClick = (x: number, y: number) => {
    if (gameState === 'lost' || gameState === 'won') return;

    let newBoard = [...board.map(row => [...row])];
    const cell = newBoard[y][x];
    
    if (cell.state === 'revealed' || cell.state === 'flagged') return;

    if (gameState === 'ready') {
      setGameState('playing');
    }

    if (cell.value === 'fuck') {
      setGameState('lost');
      revealMines();
      return;
    }
    
    const reveal = (x: number, y: number) => {
      if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return;
      const currentCell = newBoard[y][x];
      if(currentCell.state === 'revealed') return;
      
      currentCell.state = 'revealed';
      
      if(currentCell.value === 0) {
        for(let dx = -1; dx <= 1; dx++){
          for(let dy = -1; dy <= 1; dy++){
            if(dx !== 0 || dy !== 0) {
              reveal(x + dx, y + dy);
            }
          }
        }
      }
    }

    reveal(x,y);
    setBoard(newBoard);
  };
  
  const handleRightClick = (e: React.MouseEvent, x: number, y: number) => {
    e.preventDefault();
    if (gameState !== 'playing' && gameState !== 'ready') return;
    
    let newBoard = [...board.map(row => [...row])];
    const cell = newBoard[y][x];

    if (cell.state === 'revealed') return;

    if (cell.state === 'hidden') {
      if (flags > 0) {
        cell.state = 'flagged';
        setFlags(f => f - 1);
      }
    } else if (cell.state === 'flagged') {
      cell.state = 'hidden';
      setFlags(f => f + 1);
    }
    setBoard(newBoard);
  };
  
  useEffect(() => {
      if(gameState !== 'playing') return;
      
      const hiddenCells = board.flat().filter(cell => cell.state === 'hidden' || cell.state === 'flagged').length;
      if (hiddenCells === MINE_COUNT) {
          setGameState('won');
          revealMines();
      }
  }, [board, gameState]);


  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 font-mono">
      <div className="w-full max-w-max bg-slate-800 rounded-lg shadow-2xl p-6 border-2 border-slate-700">
        <h1 className="text-4xl font-bold text-center mb-2 text-red-500 tracking-wider">FuckSweeper</h1>
        <p className="text-center text-slate-400 mb-6">You have 20 seconds. Good luck.</p>
        
        <StatusDisplay timeLeft={timeLeft} flags={flags} gameState={gameState} onReset={resetGame} />
        
        <div className="relative">
          <Board board={board} onCellClick={handleCellClick} onRightClick={handleRightClick} />
          {(gameState === 'lost' || gameState === 'won') && (
            <GameOverModal gameState={gameState} onReset={resetGame} />
          )}
        </div>
      </div>
      <footer className="mt-8 text-sm text-slate-500">
        <p>Built by a world-class senior frontend React engineer.</p>
      </footer>
    </div>
  );
};

export default App;
