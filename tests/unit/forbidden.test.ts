import { describe, expect, it } from 'vitest';
import { findForbidden } from '../forbidden';

describe('forbidden claims', () => {
  it('finds them whatever the case, spacing or accents around', () => {
    expect(findForbidden('Jogo SEM\u00a0anúncios, em\nbreve no iPhone.')).toEqual(['iPhone', 'sem anúncios', 'em breve']);
    expect(findForbidden('Disponible bientôt : 100 % hors ligne.')).toEqual(['100 % hors ligne', 'bientôt']);
  });

  it('matches whole words only', () => {
    expect(findForbidden('Estúdios, radios e o elogio de um modelo.')).toEqual([]);
  });

  it('accepts an exception only as the whole declared sentence', () => {
    const notice = 'Ao recusar, o app fica sem anúncios.';

    expect(findForbidden(`Aviso: ${notice}`, [notice])).toEqual([]);
    expect(findForbidden('Um app sem anúncios.', [notice])).toEqual(['sem anúncios']);
  });
});
