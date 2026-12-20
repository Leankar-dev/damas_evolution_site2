import { describe, expect, it } from 'vitest';
import { createPosition, initialPosition, parseSquare, positionKey, squareName } from '@/rules/board';
import { judge } from '@/rules/judge';
import { applyMove, legalMoves } from '@/rules/moves';
import type { Move, Position } from '@/rules/types';

const notation = (move: Move) => [move.from, ...move.path].map(squareName).join('-');
const movesOf = (position: Position) => legalMoves(position).map(notation).sort();
const squares = (...names: string[]) => names.map(parseSquare);

function perft(plies: number) {
  let frontier = new Map([[positionKey(initialPosition()), { position: initialPosition(), paths: 1 }]]);
  const levels: { paths: number; positions: number }[] = [];

  for (let ply = 0; ply < plies; ply++) {
    const next: typeof frontier = new Map();
    let total = 0;
    for (const { position, paths } of frontier.values()) {
      for (const move of legalMoves(position)) {
        const result = applyMove(position, move);
        const key = positionKey(result);
        next.set(key, { position: result, paths: (next.get(key)?.paths ?? 0) + paths });
        total += paths;
      }
    }
    levels.push({ paths: total, positions: next.size });
    frontier = next;
  }
  return levels;
}

describe('parity with the app engine', () => {
  it('counts the same moves and positions from the start, up to the sixth ply', () => {
    expect(perft(6)).toEqual([
      { paths: 7, positions: 7 },
      { paths: 49, positions: 49 },
      { paths: 302, positions: 216 },
      { paths: 1469, positions: 805 },
      { paths: 7473, positions: 2801 },
      { paths: 37628, positions: 9520 },
    ]);
  });
});

describe('men', () => {
  it('step one square forward only', () => {
    expect(movesOf(createPosition({ red: ['c3'] }))).toEqual(['c3-b4', 'c3-d4']);
    expect(movesOf(createPosition({ turn: 'blue', blue: ['d6'] }))).toEqual(['d6-c5', 'd6-e5']);
  });

  it('must capture, also backward', () => {
    expect(movesOf(createPosition({ red: ['e5', 'a1'], blue: ['d4'] }))).toEqual(['e5-c3']);
  });

  it('are promoted only when the move ends on the last row', () => {
    const passing = createPosition({ red: ['b6'], blue: ['c7', 'e7'] });
    const [move] = legalMoves(passing);

    expect(notation(move!)).toBe('b6-d8-f6');
    expect(applyMove(passing, move!).board[parseSquare('f6')]).toEqual({ color: 'red', king: false });

    const ending = createPosition({ red: ['c7'] });
    expect(applyMove(ending, legalMoves(ending)[0]!).board[parseSquare('b8')]).toEqual({ color: 'red', king: true });
  });
});

describe('majority rule', () => {
  it('keeps only the longest captures, without preferring kings', () => {
    expect(movesOf(createPosition({ red: ['c3'], blue: ['b4', 'd4', 'd6'] }))).toEqual(['c3-e5-c7']);
    expect(movesOf(createPosition({ red: ['c3'], blue: ['d4'], blueKings: ['b4'] }))).toEqual(['c3-a5', 'c3-e5']);
  });
});

describe('flying king', () => {
  it('moves any distance in the four diagonals', () => {
    expect(movesOf(createPosition({ redKings: ['c3'], red: ['b2', 'd2'] }))).toEqual(
      expect.arrayContaining(['c3-a5', 'c3-h8', 'c3-d4']),
    );
  });

  it('captures from afar and chooses any empty square beyond the piece', () => {
    expect(movesOf(createPosition({ redKings: ['a1'], blue: ['d4'] }))).toEqual(
      ['a1-e5', 'a1-f6', 'a1-g7', 'a1-h8'],
    );
  });

  it('lands only where the capture can continue', () => {
    expect(movesOf(createPosition({ redKings: ['a1'], blue: ['c3', 'e7'] }))).toEqual(['a1-f6-d8']);
  });

  it('cannot jump the same piece twice nor pass over it', () => {
    const moves = legalMoves(createPosition({ redKings: ['a1'], blue: ['c3', 'e3', 'e5'] }));

    for (const move of moves) expect(new Set(move.captured).size).toBe(move.captured.length);
  });
});

describe('judge', () => {
  const majority = createPosition({ red: ['c3', 'g1'], blue: ['b4', 'd4', 'd6'] });

  it('accepts a sequence square by square', () => {
    expect(judge(majority, squares('c3'), parseSquare('e5'))).toEqual({ kind: 'partial' });
    expect(judge(majority, squares('c3', 'e5'), parseSquare('c7'))).toMatchObject({ kind: 'complete' });
  });

  it.each([
    [['c3'], 'a5', 'longerCaptureExists'],
    [['g1'], 'h2', 'captureRequired'],
    [['c3'], 'd2', 'captureRequired'],
  ] as const)('rejects %s to %s as %s', (path, target, reason) => {
    expect(judge(majority, squares(...path), parseSquare(target))).toEqual({ kind: 'rejected', reason });
  });

  it('explains a backward step without capture', () => {
    const quiet = createPosition({ red: ['c3'] });

    expect(judge(quiet, squares('c3'), parseSquare('b2'))).toEqual({ kind: 'rejected', reason: 'backwardMove' });
    expect(judge(quiet, squares('c3'), parseSquare('c5'))).toEqual({ kind: 'rejected', reason: 'unreachable' });
  });
});
