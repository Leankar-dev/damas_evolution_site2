export const ptBr = {
  meta: {
    home: {
      title: 'Damas Evolution: damas brasileiras no celular',
      description: 'Damas brasileiras para Android, de graça: jogue contra a IA em três níveis ou a dois no mesmo aparelho. Treine as regras aqui no site.',
    },
    rules: {
      title: 'Regras das damas brasileiras | Damas Evolution',
      description: 'Como jogar damas brasileiras: movimento, captura obrigatória, lei da maioria, promoção, dama voadora, vitória e empate, com diagramas.',
    },
    faq: {
      title: 'Perguntas frequentes | Damas Evolution',
      description: 'Respostas sobre o Damas Evolution: requisitos, regras, níveis da IA, tabuleiro 2D e 3D, estatísticas, idiomas, anúncios e privacidade.',
    },
    support: {
      title: 'Suporte | Damas Evolution',
      description: 'Fale com o suporte do Damas Evolution por e-mail. Veja o que informar: aparelho, versão do Android, versão do app e o que aconteceu.',
    },
  },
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
    index: 'Índice',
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
    seeRule: 'Ver a regra',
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
    pageTitle: 'Regras das damas brasileiras',
    intro: 'É assim que o Damas Evolution joga. Os diagramas são conferidos por um motor com as mesmas regras do app.',
    practice: 'Treinar as regras',
    sections: {
      board: {
        title: 'Tabuleiro, peças e quem começa',
        text: [
          'O tabuleiro tem 8×8 casas e o jogo usa só as escuras. A casa do canto inferior esquerdo é escura.',
          'Cada lado começa com 12 peças. As vermelhas começam.',
          'Na barra de turno, o app chama os lados de “Claras” (vermelhas) e “Escuras” (azuis). No resultado, de “Vermelhas” e “Azuis”.',
        ],
        caption: 'Posição inicial.',
      },
      movement: {
        title: 'Movimento',
        text: [
          'A peça comum anda uma casa na diagonal, sempre para a frente, para uma casa livre.',
        ],
        caption: 'A peça em c3 pode ir a b4 ou d4.',
      },
      capture: {
        title: 'Captura',
        text: [
          'Capturar é obrigatório: havendo captura, não há lance simples.',
          'A peça comum salta a peça adversária vizinha e pousa na casa livre logo depois, para a frente ou para trás.',
          'Se, depois do salto, a mesma peça puder capturar de novo, o lance continua. As capturadas saem só no fim do lance, e a mesma peça não é saltada duas vezes.',
        ],
        caption: 'c3 salta d4, chega a e5 e salta f4 para trás, até g3.',
      },
      majority: {
        title: 'Lei da maioria',
        text: [
          'Havendo mais de um caminho, vale o que captura mais peças.',
          'Conta a quantidade: a dama não vale mais que a peça. Se dois caminhos capturam o mesmo número, você escolhe.',
        ],
      },
      promotion: {
        title: 'Promoção',
        text: [
          'A peça que termina o lance na última linha vira dama.',
          'Se ela só passa por essa linha no meio de uma sequência, continua peça comum.',
        ],
        caption: 'b6 salta c7, passa por d8 e salta e7 até f6. Não vira dama.',
      },
      flyingKing: {
        title: 'Dama voadora',
        text: [
          'A dama anda quantas casas livres quiser, nas quatro diagonais.',
          'Ela captura de longe e pousa em qualquer casa livre depois da peça capturada, desde que assim capture o máximo.',
        ],
        caption: 'A dama em a1 captura d4 e pode pousar em e5, f6, g7 ou h8.',
      },
      win: {
        title: 'Vitória',
        text: [
          'Vence quem deixa o adversário sem lance: sem peças ou com todas bloqueadas.',
        ],
        caption: 'Vez das azuis. A peça em h8 não tem para onde ir: as vermelhas vencem.',
      },
      draws: {
        title: 'Empate',
        text: [
          'O empate é automático; não existe proposta de empate. Há três casos.',
        ],
        caption: 'Dama contra dama: empate se ninguém vencer em 2 lances de cada jogador.',
      },
    },
    cases: [
      'Sem progresso: 20 lances de cada jogador sem captura e sem mover peça comum.',
      'Repetição: a mesma posição, com o mesmo jogador a jogar, pela terceira vez. Não precisa ser em sequência.',
      'Final curto: um dos finais da tabela que não se decide no prazo.',
    ],
    tableEnding: 'Final',
    tableLimit: 'Prazo, em lances de cada jogador',
    endings: [
      'Dama contra dama',
      '2 damas contra 1 dama',
      'Dama e peça contra dama',
      'Dama e peça contra dama e peça',
      '2 damas contra 2 damas',
      '3 peças, com pelo menos 1 dama, contra uma dama sozinha na grande diagonal',
    ],
    endingsNote: 'A contagem começa quando o final aparece e recomeça se o tipo de final mudar, por exemplo quando a dama sozinha sai da grande diagonal.',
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
    title: 'Perguntas frequentes',
    quickTitle: 'Perguntas rápidas',
    more: 'Ver todas as perguntas',
    categories: {
      install: {
        title: 'Instalação',
        items: {
          android: {
            question: 'Qual Android preciso ter?',
            answer: 'Android 7.0 ou superior.',
          },
          price: {
            question: 'É de graça?',
            answer: 'Sim. É gratuito e não tem compras no app. Há anúncios se você aceitar.',
          },
          internet: {
            question: 'Precisa de internet?',
            answer: 'O jogo não precisa. A internet é usada pelos anúncios.',
          },
        },
      },
      gameRules: {
        title: 'Regras',
        items: {
          mandatory: {
            question: 'A captura é obrigatória?',
            answer: 'Sim. Havendo captura, não há lance simples.',
          },
          paths: {
            question: 'Com dois caminhos de captura, qual escolho?',
            answer: 'O que captura mais peças. Se capturarem o mesmo número, você escolhe.',
          },
          backward: {
            question: 'A peça comum captura para trás?',
            answer: 'Sim. Para andar, só para a frente; para capturar, nas quatro diagonais.',
          },
          king: {
            question: 'Quando a peça vira dama?',
            answer: 'Quando o lance termina na última linha.',
          },
          draw: {
            question: 'Quando a partida empata?',
            answer: 'Após 20 lances de cada jogador sem captura nem movimento de peça comum, na terceira repetição da posição ou num final curto que passa do prazo.',
          },
        },
      },
      modes: {
        title: 'Modos e IA',
        items: {
          two: {
            question: 'Dá para jogar a dois?',
            answer: 'Sim, duas pessoas no mesmo aparelho.',
          },
          levels: {
            question: 'Quais são os níveis?',
            answer: 'Fácil, Médio e Difícil, escolhidos antes da partida.',
          },
          first: {
            question: 'Quem começa?',
            answer: 'As vermelhas. Contra a IA, você joga com as vermelhas.',
          },
          abandoned: {
            question: 'Partida abandonada entra no histórico?',
            answer: 'Não. Ela é descartada.',
          },
        },
      },
      views: {
        title: 'Tabuleiro',
        items: {
          switch: {
            question: 'Como troco entre 2D e 3D?',
            answer: 'Em Configurações, ligue ou desligue “Tabuleiro 3D”.',
          },
        },
      },
      stats: {
        title: 'Estatísticas',
        items: {
          recorded: {
            question: 'O que é registrado?',
            answer: 'Partidas, vitórias, taxa de vitória, média de jogadas, sequência atual e melhor, números por modo e por dificuldade e as 10 partidas recentes.',
          },
          twoPlayers: {
            question: 'Partidas a dois contam na taxa de vitória?',
            answer: 'Não. Vitórias, taxa e sequências contam só as partidas contra a IA.',
          },
          clear: {
            question: 'Como apago o histórico?',
            answer: 'Em Estatísticas, toque em “Limpar histórico”. Não dá para desfazer.',
          },
        },
      },
      languages: {
        title: 'Idiomas',
        items: {
          available: {
            question: 'Em quais idiomas está o app?',
            answer: 'Português, inglês, espanhol, francês e italiano.',
          },
          change: {
            question: 'Como troco o idioma?',
            answer: 'Em Configurações > Idioma. Por padrão, o app segue o idioma do aparelho.',
          },
        },
      },
      ads: {
        title: 'Anúncios e privacidade',
        items: {
          has: {
            question: 'Tem anúncios?',
            answer: 'Só se você aceitar. Dá para mudar em Configurações > Anúncios.',
          },
          where: {
            question: 'Onde aparecem os anúncios?',
            answer: 'No menu inicial, nas estatísticas e ao sair da tela de resultado. Nenhum aparece durante a partida.',
          },
          refuse: {
            question: 'Posso recusar os anúncios?',
            answer: 'Sim. Recusando, o app não inicia o serviço de anúncios, e o jogo funciona normalmente.',
          },
          change: {
            question: 'Como mudo a escolha sobre anúncios?',
            answer: 'Em Configurações, na opção Anúncios.',
          },
          account: {
            question: 'Preciso criar uma conta?',
            answer: 'Não. O app não tem cadastro nem login.',
          },
        },
      },
      help: {
        title: 'Suporte',
        items: {
          report: {
            question: 'Como relato um problema?',
            answer: 'Escreva para o suporte com o modelo do aparelho, a versão do Android, a versão do app e o que aconteceu.',
          },
          version: {
            question: 'Onde vejo a versão do app?',
            answer: 'Em Configurações, na seção Sobre.',
          },
        },
      },
    },
  },
  support: {
    title: 'Suporte',
    intro: 'Antes de escrever, veja se a resposta já está nas perguntas frequentes.',
    faqLink: 'Ver as perguntas frequentes',
    includeTitle: 'Inclua na mensagem',
    include: [
      'O modelo do aparelho.',
      'A versão do Android.',
      'A versão do app (Configurações > Sobre).',
      'O que você fez e o que aconteceu.',
    ],
    button: 'Escrever para o suporte',
    subject: 'Suporte do Damas Evolution',
  },
  notFound: {
    title: 'Página não encontrada',
    home: 'Início',
    faq: 'Perguntas',
  },
};

type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof ptBr>;
