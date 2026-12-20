import { boardSize, fileOf, forwardOf, lastRankOf, opponentOf, rankOf, squareAt } from './board';
import type { Board, Move, Piece, Position, Square } from './types';

type Direction = readonly [file: number, rank: number];

export interface Jump {
  to: Square;
  captured: Square;
}

const directions: readonly Direction[] = [
  [-1, 1],
  [1, 1],
  [-1, -1],
  [1, -1],
];

function walk(from: Square, [fileStep, rankStep]: Direction, distance: number): Square | null {
  const file = fileOf(from) + fileStep * distance;
  const rank = rankOf(from) + rankStep * distance;
  return file >= 0 && file < boardSize && rank >= 0 && rank < boardSize ? squareAt(file, rank) : null;
}

function emptyRun(board: Board, from: Square, direction: Direction, limit: number): Square[] {
  const squares: Square[] = [];
  for (let distance = 1; distance <= limit; distance++) {
    const square = walk(from, direction, distance);
    if (square === null || board[square]) break;
    squares.push(square);
  }
  return squares;
}

const reachOf = (piece: Piece) => (piece.king ? boardSize - 1 : 1);

export function captureSteps(board: Board, from: Square, captured: ReadonlySet<Square>): Jump[] {
  const piece = board[from];
  if (!piece) return [];

  return directions.flatMap((direction) => {
    const gap = piece.king ? emptyRun(board, from, direction, reachOf(piece)).length : 0;
    const victim = walk(from, direction, gap + 1);
    if (victim === null || board[victim]?.color !== opponentOf(piece.color) || captured.has(victim)) return [];
    return emptyRun(board, victim, direction, reachOf(piece)).map((to) => ({ to, captured: victim }));
  });
}

export function hop(board: Board, from: Square, to: Square): Board {
  const next = [...board];
  next[to] = next[from]!;
  next[from] = null;
  return next;
}

function captureSequences(board: Board, from: Square, captured: ReadonlySet<Square>): Omit<Move, 'from'>[] {
  const jumps = captureSteps(board, from, captured);
  if (jumps.length === 0) return [{ path: [], captured: [] }];

  return jumps.flatMap((jump) =>
    captureSequences(hop(board, from, jump.to), jump.to, new Set([...captured, jump.captured])).map((rest) => ({
      path: [jump.to, ...rest.path],
      captured: [jump.captured, ...rest.captured],
    })),
  );
}

function simpleMoves(board: Board, from: Square): Move[] {
  const piece = board[from]!;
  return directions
    .filter(([, rankStep]) => piece.king || rankStep === forwardOf(piece.color))
    .flatMap((direction) => emptyRun(board, from, direction, reachOf(piece)))
    .map((to) => ({ from, path: [to], captured: [] }));
}

export function legalMoves({ board, turn }: Position): Move[] {
  const own = board.flatMap((piece, square) => (piece?.color === turn ? [square] : []));
  const captures = own.flatMap((from) =>
    captureSequences(board, from, new Set())
      .filter((sequence) => sequence.path.length > 0)
      .map((sequence) => ({ from, ...sequence })),
  );
  if (captures.length === 0) return own.flatMap((from) => simpleMoves(board, from));

  const most = Math.max(...captures.map((move) => move.captured.length));
  return captures.filter((move) => move.captured.length === most);
}

export function applyMove({ board, turn }: Position, move: Move): Position {
  const next = [...board];
  const piece = next[move.from]!;
  const to = move.path.at(-1)!;
  next[move.from] = null;
  for (const square of move.captured) next[square] = null;
  next[to] = { ...piece, king: piece.king || rankOf(to) === lastRankOf(piece.color) };
  return { board: next, turn: opponentOf(turn) };
}
