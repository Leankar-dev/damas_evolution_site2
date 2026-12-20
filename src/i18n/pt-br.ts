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
  common: {
    badgeAlt: 'Disponível no Google Play',
    figure: 'Figura',
    diagram: 'Diagrama',
    screensInPortuguese: 'As telas e o vídeo estão em português.',
    ctaTitle: 'Baixe o app',
    ctaText: 'Gratuito, com anúncios, para Android 7.0 ou superior.',
  },
  hero: {
    title: 'Damas brasileiras no seu celular',
    lead: 'Contra a IA em três níveis ou com outra pessoa no mesmo aparelho.',
    tryRules: 'Testar as regras',
  },
  trainer: {
    title: 'Treine as regras',
    intro: 'Seis posições curtas. Em cada uma, faça o lance que as regras permitem.',
    steps: 'Posições',
    stepLabel: 'Posição {number} de {total}',
    board: 'Tabuleiro do treino',
    turn: 'Vez das vermelhas. Faça o lance.',
    hint: 'Dica',
    restart: 'Recomeçar',
    next: 'Próxima',
    hintPieces: 'As peças com anel tracejado têm de capturar.',
    hintQuiet: 'Não há captura: qualquer peça que possa andar serve.',
    hintTargets: 'As casas com um anel pequeno são os destinos.',
    continueTitle: 'A captura continua',
    continueText: 'Siga com a mesma peça. As capturadas saem no fim do lance.',
    rejected: {
      captureRequired: {
        title: 'Há uma captura obrigatória',
        text: 'Quem pode capturar tem de capturar.',
      },
      longerCaptureExists: {
        title: 'Outro caminho captura mais peças',
        text: 'Vale sempre o caminho que captura mais.',
      },
      backwardMove: {
        title: 'Peça comum não anda para trás',
        text: 'Para trás, só capturando.',
      },
      unreachable: {
        title: 'A peça não chega nessa casa',
        text: 'Escolha uma casa livre na diagonal.',
      },
    },
    scenes: {
      step: {
        title: 'Andar',
        answer: 'A peça anda uma casa na diagonal, para a frente: c3 vai a b4 ou d4, g3 vai a f4 ou h4.',
      },
      capture: {
        title: 'Captura obrigatória',
        answer: 'c3 captura d4 e chega a e5. Havendo captura, não há lance simples.',
      },
      chain: {
        title: 'Sequência e captura para trás',
        answer: 'De c3 a e5 e depois a g3. O segundo salto foi para trás, e as duas peças saem no fim do lance.',
      },
      majority: {
        title: 'Lei da maioria',
        answer: 'c3, e5, c7 captura duas peças. O outro caminho capturaria só uma.',
      },
      promotion: {
        title: 'Promoção',
        answer: 'c7 vai a b8 ou d8 e vira dama: a peça que termina o lance na última linha é promovida.',
      },
      flyingKing: {
        title: 'Dama voadora',
        answer: 'A dama em a1 captura d4 de longe e pousa em e5, f6, g7 ou h8.',
      },
    },
    right: 'Lance certo',
    finishedTitle: 'Você fez as seis',
    finishedText: 'Agora jogue uma partida no app.',
  },
  board: {
    squareEmpty: '{square}, vazia',
    redMan: '{square}, peça vermelha',
    blueMan: '{square}, peça azul',
    redKing: '{square}, dama vermelha',
    blueKing: '{square}, dama azul',
    selected: 'selecionada',
    mustCapture: 'deve capturar',
    target: 'destino',
    taken: 'capturada',
    refused: 'lance recusado',
    hop: 'salto {number}',
    king: 'dama',
    position: 'Vermelhas em {red}. Azuis em {blue}.',
  },
  features: {
    title: 'O jogo',
    aiTitle: 'Contra a IA, em três níveis',
    aiText: 'Escolha Fácil, Médio ou Difícil antes de cada partida. Você começa, com as peças vermelhas.',
    twoTitle: 'A dois, no mesmo aparelho',
    twoText: 'As duas pessoas se revezam na mesma tela. O jogo não precisa de internet.',
    viewsTitle: '2D ou 3D',
    viewsText: 'O tabuleiro começa em 2D. Nas Configurações dá para trocar para o 3D.',
    statsTitle: 'Estatísticas',
    statsText: 'Partidas, vitórias, sequências e o histórico recente. A taxa de vitória e as sequências contam as partidas contra a IA.',
  },
  rules: {
    title: 'Regras em resumo',
    capture: 'Capturar é obrigatório.',
    backward: 'A peça comum também captura para trás.',
    majority: 'Havendo mais de um caminho, vale o que captura mais peças.',
    king: 'A dama anda e captura de longe, na diagonal.',
    caption: 'Vermelhas jogam. O caminho c3, e5, c7 captura duas peças; o outro, só uma.',
    more: 'Ver todas as regras',
  },
  privacy: {
    title: 'Privacidade no app',
    account: 'Não precisa de cadastro.',
    history: 'O histórico fica no aparelho; o backup do Android pode incluí-lo.',
    ads: 'Há anúncios só se você aceitar, e dá para mudar em Configurações > Anúncios.',
    internet: 'O jogo não precisa de internet; a internet é usada pelos anúncios.',
    link: 'Ler a política de privacidade',
  },
  gallery: {
    title: 'Telas do app',
    region: 'Galeria de telas, role para os lados',
    screens: {
      home: {
        alt: 'Menu inicial do app com os botões Jogador vs Jogador e Jogador vs IA.',
        caption: 'Menu inicial.',
      },
      difficulty: {
        alt: 'Tela de dificuldade com as opções Fácil, Médio e Difícil.',
        caption: 'Escolha do nível.',
      },
      game2d: {
        alt: 'Partida no tabuleiro 2D, com uma peça vermelha selecionada e o destino marcado.',
        caption: 'Partida em 2D.',
      },
      game3d: {
        alt: 'Partida no tabuleiro 3D em perspectiva, sobre um fundo de estrelas.',
        caption: 'Partida em 3D.',
      },
      twoPlayers: {
        alt: 'Partida entre duas pessoas no tabuleiro 2D, com dois destinos marcados.',
        caption: 'Jogador contra jogador.',
      },
      twoPlayers3d: {
        alt: 'Partida entre duas pessoas no tabuleiro 3D.',
        caption: 'A dois, em 3D.',
      },
      victory: {
        alt: 'Tela de fim de jogo com a mensagem de vitória e o total de movimentos.',
        caption: 'Fim de jogo.',
      },
      statistics: {
        alt: 'Tela de estatísticas com partidas, taxa de vitória, vitórias e sequências.',
        caption: 'Estatísticas.',
      },
      history: {
        alt: 'Desempenho por dificuldade, partidas recentes e o botão de limpar o histórico.',
        caption: 'Histórico.',
      },
      settings: {
        alt: 'Configurações com idioma, som, tabuleiro 3D e anúncios.',
        caption: 'Configurações.',
      },
      language: {
        alt: 'Escolha do idioma entre português, inglês, espanhol, francês e italiano.',
        caption: 'Idiomas.',
      },
    },
  },
  video: {
    title: 'Vídeo',
    name: 'Damas Evolution: vídeo de apresentação',
    description: 'Vídeo de 74 segundos sobre os modos de jogo, as regras, o tabuleiro 3D e as estatísticas.',
    transcript: 'Ler a transcrição',
    note: 'Sem narração: só música e efeitos. Abaixo está o que aparece na tela.',
    download: 'Baixar o vídeo',
    lines: [
      'Uma jogada. Três capturas.',
      'Damas Evolution. Desafie sua estratégia.',
      'Jogador vs IA. Escolha o seu desafio: Fácil, Médio, Difícil.',
      'Jogador vs Jogador. Desafie um amigo: dois jogadores no mesmo aparelho.',
      'Regras brasileiras. Captura obrigatória: a peça que pode capturar tem de capturar. Capturas em cadeia: várias peças numa só jogada, e a pedra vira dama. Damas voadoras: atravessam o tabuleiro e capturam à distância.',
      'Tabuleiro 3D. Do 2D ao 3D num toque. Experimente a partida em 3D.',
      'Vença a IA. Pense. Capture. Vença.',
      'Estatísticas. Acompanhe sua evolução: vitórias, sequências e o histórico das suas partidas.',
      '5 idiomas. Jogue no seu idioma: Português, English, Español, Français, Italiano.',
      'Instale agora. Disponível na Google Play. Procure por “Damas Evolution”. leankar.dev',
    ],
  },
  requirements: {
    title: 'Requisitos',
    android: {
      term: 'Android',
      value: '7.0 ou superior',
    },
    price: {
      term: 'Preço',
      value: 'gratuito, com anúncios; sem compras no app',
    },
    languages: {
      term: 'Idiomas',
      value: 'português, inglês, espanhol, francês e italiano',
    },
    internet: {
      term: 'Internet',
      value: 'não é necessária para jogar',
    },
    permissions: {
      term: 'Permissões',
      value: 'nenhuma pede autorização',
    },
  },
  about: {
    title: 'Quem faz',
    story: 'Sou o Leankar.dev, desenvolvedor mobile. Faço apps Android com Flutter e publico na Google Play. No Damas Evolution, a ideia é abrir, escolher contra quem jogar e começar.',
    invite: 'Achou um erro, tem uma ideia ou quer falar de damas? Escreva para mim.',
  },
  faq: {
    title: 'Perguntas rápidas',
    internetQuestion: 'Precisa de internet?',
    internetAnswer: 'O jogo não precisa. A internet é usada pelos anúncios.',
    adsQuestion: 'Tem anúncios?',
    adsAnswer: 'Só se você aceitar. Dá para mudar em Configurações > Anúncios.',
    captureQuestion: 'A captura é obrigatória?',
    captureAnswer: 'Sim. Havendo captura, não há lance simples.',
    more: 'Ver todas as perguntas',
  },
};

type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof ptBr>;
