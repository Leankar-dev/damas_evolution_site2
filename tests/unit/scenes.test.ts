import { describe, expect, it } from 'vitest';
import { sceneIds, scenes } from '@/config/scenes';
import { createPosition, parseSquare, squareName } from '@/rules/board';
import { legalMoves } from '@/rules/moves';

describe.each(sceneIds)('%s scene', (id) => {
  const position = createPosition(scenes[id].setup);
  const moves = legalMoves(position);

  it('has exactly the answers it claims', () => {
    expect(moves.map((move) => [move.from, ...move.path].map(squareName).join('-')).sort()).toEqual(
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
