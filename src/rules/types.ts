export type Color = 'red' | 'blue';

export interface Piece {
  color: Color;
  king: boolean;
}

export type Square = number;

export type Board = ReadonlyArray<Piece | null>;

export interface Position {
  board: Board;
  turn: Color;
}

export interface Move {
  from: Square;
  path: Square[];
  captured: Square[];
}
