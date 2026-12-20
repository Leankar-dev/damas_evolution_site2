import type { Dictionary } from '@/i18n/pt-br';
import { squareName } from '@/rules/board';
import type { Color, Piece, Position, Square } from '@/rules/types';
import type { Marker, SquareView } from '@/trainer/state';

type BoardText = Dictionary['board'];

const markerText: Record<Marker, keyof BoardText> = {
  selected: 'selected',
  mustCapture: 'mustCapture',
  target: 'target',
  taken: 'taken',
  rejected: 'refused',
};

function pieceTemplate(piece: Piece | null | undefined, text: BoardText): string {
  if (!piece) return text.squareEmpty;
  if (piece.color === 'red') return piece.king ? text.redKing : text.redMan;
  return piece.king ? text.blueKing : text.blueMan;
}

export function describeSquare(
  square: Square,
  piece: Piece | null | undefined,
  view: SquareView | undefined,
  text: BoardText,
): string {
  return [
    pieceTemplate(piece, text).replace('{square}', squareName(square)),
    ...(view?.markers.map((marker) => text[markerText[marker]]) ?? []),
    ...(view?.hop ? [text.hop.replace('{number}', String(view.hop))] : []),
  ].join(', ');
}

export function describePosition({ board }: Position, text: BoardText): string {
  const squaresOf = (color: Color) =>
    board
      .flatMap((piece, square) =>
        piece?.color === color ? [piece.king ? `${squareName(square)} (${text.king})` : squareName(square)] : [],
      )
      .join(', ');

  return text.position.replace('{red}', squaresOf('red')).replace('{blue}', squaresOf('blue'));
}

export const boardRows: readonly (readonly Square[])[] = Array.from({ length: 8 }, (_, row) =>
  Array.from({ length: 8 }, (_, file) => (7 - row) * 8 + file),
);
