import type { Setup } from '@/rules/board';

export const sceneIds = ['step', 'capture', 'chain', 'majority', 'promotion', 'flyingKing'] as const;

export type SceneId = (typeof sceneIds)[number];

export interface Scene {
  setup: Setup;
  answers: readonly string[];
}

export const scenes: Record<SceneId, Scene> = {
  step: {
    setup: { red: ['c3', 'g3'], blue: ['d6', 'f6'] },
    answers: ['c3-b4', 'c3-d4', 'g3-f4', 'g3-h4'],
  },
  capture: {
    setup: { red: ['c3', 'g3', 'a1'], blue: ['d4', 'b6', 'f8'] },
    answers: ['c3-e5'],
  },
  chain: {
    setup: { red: ['c3', 'a1', 'e1'], blue: ['d4', 'f4', 'b8', 'h8'] },
    answers: ['c3-e5-g3'],
  },
  majority: {
    setup: { red: ['c3', 'e1', 'g1'], blue: ['b4', 'd4', 'd6', 'f8', 'h8'] },
    answers: ['c3-e5-c7'],
  },
  promotion: {
    setup: { red: ['c7'], blue: ['a5', 'g7'] },
    answers: ['c7-b8', 'c7-d8'],
  },
  flyingKing: {
    setup: { redKings: ['a1'], red: ['h2'], blue: ['d4', 'b8'] },
    answers: ['a1-e5', 'a1-f6', 'a1-g7', 'a1-h8'],
  },
};
