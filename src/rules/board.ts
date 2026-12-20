import type { Color, Piece, Position, Square } from './types';

export const boardSize = 8;

export const squareAt = (file: number, rank: number): Square => rank * boardSize + file;
export const fileOf = (square: Square) => square % boardSize;
export const rankOf = (square: Square) => Math.floor(square / boardSize);
export const isDarkSquare = (square: Square) => (fileOf(square) + rankOf(square)) % 2 === 0;
export const opponentOf = (color: Color): Color => (color === 'red' ? 'blue' : 'red');
export const forwardOf = (color: Color) => (color === 'red' ? 1 : -1);
export const lastRankOf = (color: Color) => (color === 'red' ? boardSize - 1 : 0);

export function parseSquare(name: string): Square {
  const match = /^([a-h])([1-8])$/.exec(name);
  if (!match) throw new Error(`Casa inválida: ${name}`);
  return squareAt(match[1]!.charCodeAt(0) - 'a'.charCodeAt(0), Number(match[2]) - 1);
}

export const squareName = (square: Square) =>
  `${String.fromCharCode('a'.charCodeAt(0) + fileOf(square))}${rankOf(square) + 1}`;

export interface Setup {
  turn?: Color;
  red?: readonly string[];
  blue?: readonly string[];
  redKings?: readonly string[];
  blueKings?: readonly string[];
}

export function createPosition({ turn = 'red', red = [], blue = [], redKings = [], blueKings = [] }: Setup): Position {
  const board: (Piece | null)[] = Array(boardSize * boardSize).fill(null);
  const place = (names: readonly string[], color: Color, king: boolean) => {
    for (const name of names) {
      const square = parseSquare(name);
      if (!isDarkSquare(square) || board[square]) throw new Error(`Peça mal colocada em ${name}`);
      board[square] = { color, king };
    }
  };

  place(red, 'red', false);
  place(blue, 'blue', false);
  place(redKings, 'red', true);
  place(blueKings, 'blue', true);
  return { board, turn };
}

export const initialPosition = () =>
  createPosition({
    red: ['a1', 'c1', 'e1', 'g1', 'b2', 'd2', 'f2', 'h2', 'a3', 'c3', 'e3', 'g3'],
    blue: ['b6', 'd6', 'f6', 'h6', 'a7', 'c7', 'e7', 'g7', 'b8', 'd8', 'f8', 'h8'],
  });

export const positionKey = ({ board, turn }: Position) =>
  turn + board.map((piece) => (piece ? (piece.king ? piece.color[0]!.toUpperCase() : piece.color[0]) : '.')).join('');
