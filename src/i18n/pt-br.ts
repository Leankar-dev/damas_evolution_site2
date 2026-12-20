export const ptBr = {
  a11y: {
    skipToContent: 'Pular para o conteúdo',
    appHome: 'Damas Evolution, página inicial',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    mainNav: 'Navegação principal',
    footerNav: 'Links do rodapé',
    opensInNewTab: 'abre em nova aba',
  },
  nav: {
    rules: 'Regras',
    trainer: 'Treino',
    faq: 'FAQ',
    support: 'Suporte',
    privacy: 'Política de privacidade',
  },
  header: {
    download: 'Baixar',
    languageButton: 'PT, idioma: português',
    themeCurrent: 'Tema: {choice}',
    themeAuto: 'Automático',
    themeLight: 'Claro',
    themeDark: 'Escuro',
  },
  footer: {
    language: 'Idioma',
    contact: 'E-mail de suporte:',
    madeWith: 'Feito com {heart} e Flutter',
    heartLabel: 'amor',
    trademark: 'Google Play e o logotipo do Google Play são marcas da Google LLC.',
  },
};

type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof ptBr>;
