const forbiddenPhrases = [
  'Windows', 'iPhone', 'iPad', 'iOS', 'App Store', 'Elo',
  'sem anúncios', 'sem publicidade', 'não mostra anúncios', 'não coleta dados', 'não coletamos', 'nada sai do aparelho',
  'nada sai do seu aparelho', 'sem rastreamento', '100% offline', '40 jogadas', 'regras oficiais', 'em breve',
  'nunca perde', 'animações no 3D',
  'no ads', 'ad-free', 'without ads', 'does not collect', 'we do not collect', 'nothing leaves your device',
  'no tracking', '40 moves', 'official rules', 'coming soon', 'never loses',
  'sin anuncios', 'sin publicidad', 'no recopilamos', 'nada sale de tu dispositivo', 'sin rastreo',
  '100 % sin conexión', '40 jugadas', 'reglas oficiales', 'próximamente', 'nunca pierde',
  'sans publicité', 'sans pub', 'nous ne collectons', 'rien ne quitte votre appareil', 'sans suivi', 'sans traçage',
  '100 % hors ligne', '40 coups', 'règles officielles', 'bientôt', 'ne perd jamais',
  'senza annunci', 'senza pubblicità', 'non raccogliamo', 'niente lascia il dispositivo', 'nessun tracciamento',
  '40 mosse', 'regole ufficiali', 'in arrivo', 'non perde mai',
];

const normalize = (text: string) => text.replace(/\s+/g, ' ').toLocaleLowerCase('pt-BR');

export function findForbidden(text: string, allowedSentences: readonly string[] = []): string[] {
  const checked = allowedSentences.reduce((rest, sentence) => rest.replaceAll(normalize(sentence), ' '), normalize(text));

  return forbiddenPhrases.filter((phrase) =>
    new RegExp(`(?<![\\p{L}\\p{N}])${normalize(phrase)}(?![\\p{L}\\p{N}])`, 'u').test(checked),
  );
}
