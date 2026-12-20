import { fileOf, forwardOf, rankOf } from './board';
import { captureSteps, hop, legalMoves } from './moves';
import type { Move, Position, Square } from './types';

export type Rejection = 'captureRequired' | 'longerCaptureExists' | 'backwardMove' | 'unreachable';

export type Verdict =
  | { kind: 'partial' }
  | { kind: 'complete'; move: Move }
  | { kind: 'rejected'; reason: Rejection };

export function movesAlong(position: Position, path: readonly Square[]): Move[] {
  const [from, ...landings] = path;
  return legalMoves(position).filter(
    (move) => move.from === from && landings.every((square, index) => move.path[index] === square),
  );
}

function rejectionFor(position: Position, path: readonly Square[], target: Square): Rejection {
  const from = path.at(-1)!;
  const moves = legalMoves(position);
  const piece = position.board[path[0]!]!;

  if (moves.some((move) => move.captured.length > 0)) {
    const board = path.slice(1).reduce((current, square, index) => hop(current, path[index]!, square), position.board);
    const taken = new Set(movesAlong(position, path)[0]?.captured.slice(0, path.length - 1));
    const captures = captureSteps(board, from, taken).some((jump) => jump.to === target);
    return captures ? 'longerCaptureExists' : 'captureRequired';
  }

  const oneStepBack =
    !piece.king &&
    !position.board[target] &&
    Math.abs(fileOf(target) - fileOf(from)) === 1 &&
    rankOf(target) - rankOf(from) === -forwardOf(piece.color);
  return oneStepBack ? 'backwardMove' : 'unreachable';
}

export function judge(position: Position, path: readonly Square[], target: Square): Verdict {
  const move = movesAlong(position, path).find((candidate) => candidate.path[path.length - 1] === target);
  if (!move) return { kind: 'rejected', reason: rejectionFor(position, path, target) };
  return move.path.length === path.length ? { kind: 'complete', move } : { kind: 'partial' };
}
