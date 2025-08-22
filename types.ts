
export type CellValue = number | 'fuck';

export interface CellState {
  x: number;
  y: number;
  value: CellValue;
  state: 'hidden' | 'revealed' | 'flagged';
}

export type GameState = 'ready' | 'playing' | 'won' | 'lost';
