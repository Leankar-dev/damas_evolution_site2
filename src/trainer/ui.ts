import { sceneIds, sceneRules, scenes, type SceneId } from '@/config/scenes';
import type { Dictionary } from '@/i18n/pt-br';
import { cellArt } from '@/lib/board-art';
import { describeSquare } from '@/lib/board-text';
import { createPosition, fileOf, rankOf, squareAt } from '@/rules/board';
import { legalMoves } from '@/rules/moves';
import type { Square } from '@/rules/types';
import { askHint, boardOf, cancel, press, start, viewOf, type TrainerState } from './state';

type TrainerText = Dictionary['trainer'] & { squares: Dictionary['board'] };

interface Feedback {
  tone: 'right' | 'wrong' | 'info';
  title: string;
  text: string;
}

const arrows: Record<string, readonly [file: number, rank: number]> = {
  ArrowUp: [0, 1],
  ArrowDown: [0, -1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
};

function feedbackFor(state: TrainerState, scene: SceneId, text: TrainerText): Feedback | null {
  if (state.rejected) return { tone: 'wrong', ...text.rejected[state.rejected.reason] };
  if (state.solution) return { tone: 'right', title: text.right, text: text.scenes[scene].answer };
  if (state.path.length > 1) return { tone: 'info', title: text.continueTitle, text: text.continueText };
  if (state.hint === 0) return null;

  const mustCapture = legalMoves(state.position).some((move) => move.captured.length > 0);
  const firstHint = mustCapture ? text.hintPieces : text.hintQuiet;
  return { tone: 'info', title: text.hint, text: state.hint === 2 ? text.hintTargets : firstHint };
}

export function mountTrainer(root: HTMLElement): void {
  const text = JSON.parse(root.dataset.text!) as TrainerText;
  const cells = new Map(
    [...root.querySelectorAll<HTMLButtonElement>('[data-square]')].map((cell) => [Number(cell.dataset.square), cell]),
  );
  const steps = [...root.querySelectorAll<HTMLButtonElement>('[data-step]')];
  const action = (name: string) => root.querySelector<HTMLButtonElement>(`[data-action="${name}"]`)!;
  const finished = root.querySelector<HTMLElement>('[data-finished]')!;
  const title = root.querySelector<HTMLElement>('[data-scene-title]')!;
  const rule = root.querySelector<HTMLAnchorElement>('[data-scene-rule]')!;
  let index = 0;
  let state = start(createPosition(scenes[sceneIds[index]!].setup));

  const focusable = (square: Square) => cells.forEach((cell, key) => (cell.tabIndex = key === square ? 0 : -1));

  const render = () => {
    const scene = sceneIds[index]!;
    const board = boardOf(state);
    const view = viewOf(state);

    cells.forEach((cell, square) => {
      const art = cellArt(board[square], view.get(square));
      const drawing = cell.querySelector('svg')!;
      if (drawing.dataset.art !== art) {
        drawing.innerHTML = art;
        drawing.dataset.art = art;
      }
      cell.setAttribute('aria-label', describeSquare(square, board[square], view.get(square), text.squares));
    });

    const feedback = feedbackFor(state, scene, text);
    root.querySelectorAll<HTMLElement>('[data-tone]').forEach((box) => {
      box.hidden = box.dataset.tone !== feedback?.tone;
      if (box.hidden) return;
      box.querySelector('[data-feedback-title]')!.textContent = feedback!.title;
      box.querySelector('[data-feedback-text]')!.textContent = feedback!.text;
    });

    const last = index === sceneIds.length - 1;
    title.textContent = text.scenes[scene].title;
    rule.setAttribute('href', `${rule.pathname}#${sceneRules[scene]}`);
    steps.forEach((step, position) => {
      if (position === index) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    action('hint').disabled = state.solution !== null;
    action('next').disabled = last;
    finished.hidden = !(last && state.solution);
  };

  const update = (next: TrainerState) => {
    state = next;
    render();
  };

  const load = (scene: number) => {
    index = scene;
    const position = createPosition(scenes[sceneIds[index]!].setup);
    focusable(position.board.findIndex((piece) => piece?.color === position.turn));
    update(start(position));
  };

  cells.forEach((cell, square) => {
    cell.addEventListener('click', () => {
      focusable(square);
      update(press(state, square));
    });
    cell.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') update(cancel(state));
      const arrow = arrows[event.key];
      if (!arrow) return;
      event.preventDefault();
      const file = fileOf(square) + arrow[0];
      const rank = rankOf(square) + arrow[1];
      if (file < 0 || file > 7 || rank < 0 || rank > 7) return;
      const next = squareAt(file, rank);
      focusable(next);
      cells.get(next)!.focus();
    });
  });

  steps.forEach((step, position) => step.addEventListener('click', () => load(position)));
  action('hint').addEventListener('click', () => update(askHint(state)));
  action('restart').addEventListener('click', () => load(index));
  action('next').addEventListener('click', () => load(index + 1));
  load(0);
}
