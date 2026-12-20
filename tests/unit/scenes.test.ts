import { describe, expect, it } from 'vitest';
import { ruleDiagrams, sceneIds, scenes } from '@/config/scenes';
import { createPosition, initialPosition, parseSquare, squareName } from '@/rules/board';
import { applyMove, legalMoves } from '@/rules/moves';
import type { Move } from '@/rules/types';

const notation = (move: Move) => [move.from, ...move.path].map(squareName).join('-');

describe.each(sceneIds)('%s scene', (id) => {
  const position = createPosition(scenes[id].setup);
  const moves = legalMoves(position);

  it('has exactly the answers it claims', () => {
    expect(moves.map(notation).sort()).toEqual(
      [...scenes[id].answers].sort(),
    );
  });
});

describe('scene lessons', () => {
  const movesOf = (id: (typeof sceneIds)[number]) => legalMoves(createPosition(scenes[id].setup));

  it('captures once, twice with a backward jump, and by majority', () => {
    expect(movesOf('capture')[0]!.captured).toHaveLength(1);
    expect(movesOf('chain')[0]!.captured).toEqual([parseSquare('d4'), parseSquare('f4')]);
    expect(movesOf('majority')[0]!.captured).toHaveLength(2);
  });

  it('crowns with either promotion move', () => {
    for (const move of movesOf('promotion')) expect(move.path.at(-1)! >= parseSquare('a8')).toBe(true);
  });
});

describe.each(Object.entries(ruleDiagrams))('%s rule diagram', (_, diagram) => {
  it('allows exactly the moves it claims', () => {
    expect(legalMoves(createPosition(diagram.setup)).map(notation).sort()).toEqual([...diagram.answers].sort());
  });
});

describe('rule diagram captions', () => {
  it('passes through the last row without crowning', () => {
    const position = createPosition(ruleDiagrams.promotion.setup);
    const after = applyMove(position, legalMoves(position)[0]!);

    expect(after.board[parseSquare('f6')]?.king).toBe(false);
  });

  it('shows a king ending where neither side can capture', () => {
    const position = createPosition(ruleDiagrams.draws.setup);

    for (const turn of ['red', 'blue'] as const) {
      expect(legalMoves({ ...position, turn }).every((move) => move.captured.length === 0)).toBe(true);
    }
  });

  it('starts from the initial position of the game', () => {
    expect(legalMoves(initialPosition())).toHaveLength(7);
  });
});
