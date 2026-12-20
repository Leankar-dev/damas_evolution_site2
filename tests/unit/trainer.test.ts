import { describe, expect, it } from 'vitest';
import { scenes, type SceneId } from '@/config/scenes';
import { createPosition, parseSquare } from '@/rules/board';
import { askHint, boardOf, cancel, press, start, viewOf, type TrainerState } from '@/trainer/state';

const open = (id: SceneId) => start(createPosition(scenes[id].setup));
const play = (state: TrainerState, ...names: string[]) =>
  names.reduce((current, name) => press(current, parseSquare(name)), state);
const marked = (state: TrainerState, marker: string) =>
  [...viewOf(state)].filter(([, { markers }]) => markers.includes(marker as never)).map(([square]) => square);
const squares = (...names: string[]) => names.map(parseSquare);

describe('trainer', () => {
  it('selects, switches and deselects a piece', () => {
    expect(play(open('step'), 'c3').path).toEqual(squares('c3'));
    expect(play(open('step'), 'c3', 'g3').path).toEqual(squares('g3'));
    expect(play(open('step'), 'c3', 'c3').path).toEqual([]);
    expect(cancel(play(open('step'), 'c3')).path).toEqual([]);
    expect(play(open('step'), 'd6').path).toEqual([]);
  });

  it('returns the piece and explains a refused move', () => {
    const state = play(open('capture'), 'g3', 'f4');

    expect(state.path).toEqual([]);
    expect(state.rejected).toEqual({ square: parseSquare('f4'), reason: 'captureRequired' });
  });

  it('keeps the same piece in the middle of a sequence', () => {
    const middle = play(open('chain'), 'c3', 'e5');

    expect(middle.path).toEqual(squares('c3', 'e5'));
    expect(boardOf(middle)[parseSquare('e5')]).toEqual({ color: 'red', king: false });
    expect(marked(middle, 'taken')).toEqual(squares('d4'));
    expect(cancel(middle)).toBe(middle);
    expect(play(middle, 'a1').path).toEqual(squares('c3', 'e5'));
  });

  it('solves the sequence and removes the captured pieces only at the end', () => {
    const solved = play(open('chain'), 'c3', 'e5', 'g3');

    expect(solved.solution?.captured).toEqual(squares('d4', 'f4'));
    expect(solved.position.board[parseSquare('d4')]).toBeNull();
    expect(viewOf(solved).get(parseSquare('e5'))?.hop).toBe(2);
    expect(play(solved, 'a1')).toBe(solved);
  });

  it('shows the pieces that must capture first, and the destinations only after that', () => {
    const first = askHint(open('majority'));

    expect(marked(first, 'mustCapture')).toEqual(squares('c3'));
    expect(marked(first, 'target')).toEqual([]);
    expect(marked(askHint(first), 'target')).toEqual(squares('e5'));
  });

  it('never suggests a capture where there is none', () => {
    expect(marked(askHint(open('step')), 'mustCapture')).toEqual([]);
  });
});
