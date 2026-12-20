import { judge, movesAlong, type Rejection } from '@/rules/judge';
import { applyMove, hop, legalMoves } from '@/rules/moves';
import type { Board, Move, Position, Square } from '@/rules/types';

export interface TrainerState {
  position: Position;
  path: readonly Square[];
  hint: 0 | 1 | 2;
  solution: Move | null;
  rejected: { square: Square; reason: Rejection } | null;
}

export type Marker = 'selected' | 'mustCapture' | 'target' | 'taken' | 'rejected';

export interface SquareView {
  markers: Marker[];
  hop: number | null;
}

export function start(position: Position): TrainerState {
  return { position, path: [], hint: 0, solution: null, rejected: null };
}

export function press(state: TrainerState, square: Square): TrainerState {
  const { position, path, solution } = state;
  if (solution) return state;

  const choosing = path.length < 2;
  if (choosing && position.board[square]?.color === position.turn) {
    return { ...state, path: path[0] === square ? [] : [square], rejected: null };
  }
  if (path.length === 0) return state;

  const verdict = judge(position, path, square);
  if (verdict.kind === 'partial') return { ...state, path: [...path, square], rejected: null };
  if (verdict.kind === 'complete') {
    return { ...state, position: applyMove(position, verdict.move), path: [], solution: verdict.move, rejected: null };
  }
  return { ...state, path: choosing ? [] : path, rejected: { square, reason: verdict.reason } };
}

export function cancel(state: TrainerState): TrainerState {
  return state.path.length === 1 ? { ...state, path: [] } : state;
}

export function askHint(state: TrainerState): TrainerState {
  return state.solution ? state : { ...state, hint: state.hint === 0 ? 1 : 2, rejected: null };
}

export function boardOf({ position, path }: TrainerState): Board {
  return path.slice(1).reduce((board, square, index) => hop(board, path[index]!, square), position.board);
}

export function viewOf(state: TrainerState): Map<Square, SquareView> {
  const { position, path, hint, solution, rejected } = state;
  const view = new Map<Square, SquareView>();
  const at = (square: Square) => {
    const current = view.get(square) ?? { markers: [], hop: null };
    view.set(square, current);
    return current;
  };
  const mark = (square: Square, marker: Marker) => {
    const { markers } = at(square);
    if (!markers.includes(marker)) markers.push(marker);
  };

  if (solution) {
    [solution.from, ...solution.path.slice(0, -1)].forEach((square, index) => (at(square).hop = index + 1));
    mark(solution.path.at(-1)!, 'selected');
    return view;
  }

  const current = path.at(-1);
  if (current !== undefined) mark(current, 'selected');
  path.slice(0, -1).forEach((square, index) => (at(square).hop = index + 1));
  if (path.length > 1) {
    const taken = movesAlong(position, path)[0]!.captured.slice(0, path.length - 1);
    taken.forEach((square) => mark(square, 'taken'));
  }

  if (hint > 0) {
    const moves = path.length ? movesAlong(position, path) : legalMoves(position);
    if (path.length < 2) {
      legalMoves(position)
        .filter((move) => move.captured.length > 0 && move.from !== current)
        .forEach((move) => mark(move.from, 'mustCapture'));
    }
    if (hint === 2) moves.forEach((move) => mark(move.path[Math.max(path.length - 1, 0)]!, 'target'));
  }

  if (rejected) mark(rejected.square, 'rejected');
  return view;
}
