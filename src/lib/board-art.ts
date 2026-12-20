import { isDarkSquare } from '@/rules/board';
import type { Piece, Square } from '@/rules/types';
import { boardColors } from '@/styles/tokens';
import type { Marker, SquareView } from '@/trainer/state';

export const cellSize = 100;

const { squareLight, squareDark, pieceRed, pieceBlue, pieceRing, king, markerInk } = boardColors;

export const squareFill = (square: Square) => (isDarkSquare(square) ? squareDark : squareLight);

const circle = (radius: number, attributes: string) => `<circle cx="50" cy="50" r="${radius}" ${attributes}/>`;

const line = (path: string, color: string, width: number) =>
  `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;

const twoTone = (path: string) => line(path, markerInk, 14) + line(path, pieceRing, 6);

function pieceArt(piece: Piece): string {
  const color = piece.color === 'red' ? pieceRed : pieceBlue;
  const body =
    circle(36, `fill="${color}" stroke="${pieceRing}" stroke-width="5"`) +
    circle(24, `fill="none" stroke="${pieceRing}" stroke-width="2" opacity="0.6"`);
  const crown = piece.king
    ? `<path d="M31 63L27 37L40 48L50 30L60 48L73 37L69 63Z" fill="${king}" stroke="${markerInk}" stroke-width="3" stroke-linejoin="round"/>`
    : '';
  return body + crown;
}

const markerArt: Record<Marker, string> = {
  selected: circle(45, `fill="none" stroke="${markerInk}" stroke-width="8"`) + circle(45, `fill="none" stroke="${pieceRing}" stroke-width="3"`),
  mustCapture:
    circle(44, `fill="none" stroke="${markerInk}" stroke-width="9" stroke-dasharray="17 12"`) +
    circle(44, `fill="none" stroke="${pieceRing}" stroke-width="4" stroke-dasharray="17 12"`),
  target: circle(13, `fill="none" stroke="${markerInk}" stroke-width="11"`) + circle(13, `fill="none" stroke="${pieceRing}" stroke-width="5"`),
  taken: twoTone('M24 24L76 76M76 24L24 76'),
  rejected: twoTone('M12 12L88 88M88 12L12 88'),
};

const hopArt = (hop: number) =>
  circle(19, `fill="${pieceRing}" stroke="${markerInk}" stroke-width="5"`) +
  `<text x="50" y="59" text-anchor="middle" font-size="27" font-weight="700" font-family="system-ui,sans-serif" fill="${markerInk}">${hop}</text>`;

export function cellArt(piece: Piece | null | undefined, view?: SquareView): string {
  const faded = view?.markers.includes('taken');
  const drawn = piece ? pieceArt(piece) : '';
  return [
    faded ? `<g opacity="0.4">${drawn}</g>` : drawn,
    ...(view?.markers.map((marker) => markerArt[marker]) ?? []),
    view?.hop ? hopArt(view.hop) : '',
  ].join('');
}
