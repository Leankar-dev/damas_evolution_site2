import type { Dictionary } from './pt-br';

export const fr: Dictionary = {
  meta: {
    home: {
      title: 'Damas Evolution\u00a0: les dames brésiliennes sur mobile',
      description: 'Les dames brésiliennes sur Android, gratuitement\u00a0: affrontez l’IA sur trois niveaux ou jouez à deux sur le même appareil. Testez les règles ici.',
    },
    rules: {
      title: 'Règles des dames brésiliennes | Damas Evolution',
      description: 'Comment jouer aux dames brésiliennes\u00a0: déplacement, prise obligatoire et majoritaire, promotion, dame volante, victoire et égalité.',
    },
    faq: {
      title: 'Questions fréquentes | Damas Evolution',
      description: 'Réponses sur Damas Evolution\u00a0: configuration, règles, niveaux de l’IA, plateau 2D et 3D, statistiques, langues, publicités et confidentialité.',
    },
    support: {
      title: 'Assistance | Damas Evolution',
      description: 'Contactez l’assistance de Damas Evolution par e-mail. Indiquez l’appareil, la version d’Android, celle de l’application et ce qui s’est passé.',
    },
  },
  a11y: {
    skipToContent: 'Aller au contenu',
    appHome: 'Damas Evolution, accueil',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    mainNav: 'Navigation principale',
    footerNav: 'Liens de pied de page',
    opensInNewTab: 'ouvre un nouvel onglet',
  },
  nav: {
    rules: 'Règles',
    trainer: 'Entraînement',
    faq: 'FAQ',
    support: 'Assistance',
    privacy: 'Politique de confidentialité',
  },
  header: {
    download: 'Télécharger',
    languageButton: 'FR, langue\u00a0: français',
    themeCurrent: 'Thème\u00a0: {choice}',
    themeAuto: 'Automatique',
    themeLight: 'Clair',
    themeDark: 'Sombre',
  },
  footer: {
    language: 'Langue',
    contact: 'E-mail d’assistance\u00a0:',
    madeWith: 'Fait avec {heart} et Flutter',
    heartLabel: 'amour',
    trademark: 'Google Play et le logo Google Play sont des marques de Google LLC.',
  },
  common: {
    badgeAlt: 'Disponible sur Google Play',
    figure: 'Figure',
    diagram: 'Diagramme',
    screensInPortuguese: 'Les écrans et la vidéo sont en portugais.',
    ctaTitle: 'Téléchargez l’application',
    ctaText: 'Gratuite, avec publicités, pour Android 7.0 ou version ultérieure.',
    index: 'Sommaire',
  },
  hero: {
    title: 'Les dames brésiliennes sur votre téléphone',
    lead: 'Contre l’IA à trois niveaux, ou à deux sur le même appareil.',
    tryRules: 'Essayez les règles',
  },
  trainer: {
    title: 'Entraînez-vous aux règles',
    intro: 'Six positions courtes. Dans chacune, jouez le coup que les règles autorisent.',
    steps: 'Positions',
    stepLabel: 'Position {number} sur {total}',
    board: 'Plateau d’entraînement',
    turn: 'Aux rouges de jouer. Jouez votre coup.',
    hint: 'Indice',
    restart: 'Recommencer',
    next: 'Suivante',
    hintPieces: 'Les pions entourés de pointillés doivent prendre.',
    hintQuiet: 'Aucune prise possible\u00a0: tout pion qui peut avancer convient.',
    hintTargets: 'Les cases marquées d’un petit anneau sont les destinations.',
    continueTitle: 'La prise continue',
    continueText: 'Continuez avec le même pion. Les pièces prises sont retirées à la fin du coup.',
    rejected: {
      captureRequired: {
        title: 'Une prise est obligatoire',
        text: 'Quand on peut prendre, il faut prendre.',
      },
      longerCaptureExists: {
        title: 'Un autre chemin prend plus de pièces',
        text: 'Il faut choisir le chemin qui prend le plus.',
      },
      backwardMove: {
        title: 'Un pion ne recule pas',
        text: 'Il ne va en arrière que pour prendre.',
      },
      unreachable: {
        title: 'La pièce ne peut pas aller sur cette case',
        text: 'Choisissez une case libre en diagonale.',
      },
    },
    scenes: {
      step: {
        title: 'Avancer',
        answer: 'Le pion avance d’une case en diagonale\u00a0: c3 va en b4 ou d4, g3 en f4 ou h4.',
      },
      capture: {
        title: 'Prise obligatoire',
        answer: 'c3 prend d4 et arrive en e5. Quand il y a une prise, pas de déplacement simple.',
      },
      chain: {
        title: 'Rafle et prise en arrière',
        answer: 'De c3 à e5, puis à g3. Le deuxième saut est allé en arrière, et les deux pions sont retirés à la fin du coup.',
      },
      majority: {
        title: 'Prise majoritaire',
        answer: 'c3, e5, c7 prend deux pions. L’autre chemin n’en prendrait qu’un.',
      },
      promotion: {
        title: 'Promotion en dame',
        answer: 'c7 va en b8 ou d8 et devient dame\u00a0: le pion qui termine son coup sur la dernière rangée est promu.',
      },
      flyingKing: {
        title: 'Dame volante',
        answer: 'La dame en a1 prend d4 à distance et se pose en e5, f6, g7 ou h8.',
      },
    },
    right: 'Coup juste',
    finishedTitle: 'Vous avez réussi les six',
    finishedText: 'Jouez maintenant une partie dans l’application.',
    seeRule: 'Voir la règle',
  },
  board: {
    squareEmpty: '{square}, vide',
    redMan: '{square}, pion rouge',
    blueMan: '{square}, pion bleu',
    redKing: '{square}, dame rouge',
    blueKing: '{square}, dame bleue',
    selected: 'sélectionnée',
    mustCapture: 'doit prendre',
    target: 'destination',
    taken: 'prise',
    refused: 'coup refusé',
    hop: 'saut {number}',
    king: 'dame',
    position: 'Rouges en {red}. Bleus en {blue}.',
  },
  features: {
    title: 'Le jeu',
    aiTitle: 'Contre l’IA, à trois niveaux',
    aiText: 'Choisissez Facile, Moyen ou Difficile avant chaque partie. Vous commencez, avec les pions rouges.',
    twoTitle: 'À deux sur le même appareil',
    twoText: 'Vous jouez à tour de rôle sur le même écran. Le jeu n’a pas besoin d’internet.',
    viewsTitle: '2D ou 3D',
    viewsText: 'Le plateau est d’abord en 2D. Vous pouvez passer à la 3D dans les Paramètres.',
    statsTitle: 'Statistiques',
    statsText: 'Parties, victoires, séries et historique récent. Le taux de victoire et les séries comptent les parties contre l’IA.',
  },
  rules: {
    title: 'Les règles en bref',
    capture: 'La prise est obligatoire.',
    backward: 'Le pion prend aussi en arrière.',
    majority: 'S’il y a plusieurs chemins, il faut choisir celui qui prend le plus.',
    king: 'La dame se déplace et prend à distance, en diagonale.',
    caption: 'Aux rouges de jouer. Le chemin c3, e5, c7 prend deux pions\u00a0; l’autre, un seul.',
    more: 'Voir toutes les règles',
    pageTitle: 'Règles des dames brésiliennes',
    intro: 'Voici comment Damas Evolution se joue. Les diagrammes sont vérifiés par un moteur qui suit les mêmes règles que l’application.',
    practice: 'S’entraîner aux règles',
    sections: {
      board: {
        title: 'Plateau, pions et premier joueur',
        text: [
          'Le plateau compte 8×8 cases et seules les cases foncées sont utilisées. La case en bas à gauche est foncée.',
          'Chaque camp commence avec 12 pions. Les rouges commencent.',
          'Dans la barre de tour, l’application appelle les camps «\u00a0Claires\u00a0» (rouges) et «\u00a0Foncées\u00a0» (bleus). Au résultat, «\u00a0rouges\u00a0» et «\u00a0bleus\u00a0».',
        ],
        caption: 'Position de départ.',
      },
      movement: {
        title: 'Déplacement',
        text: [
          'Le pion avance d’une case en diagonale, toujours vers l’avant, sur une case libre.',
        ],
        caption: 'Le pion en c3 peut aller en b4 ou d4.',
      },
      capture: {
        title: 'Prise',
        text: [
          'La prise est obligatoire\u00a0: quand il y en a une, pas de déplacement simple.',
          'Le pion saute le pion adverse voisin et se pose sur la case libre juste derrière, en avant ou en arrière.',
          'Si le même pion peut prendre à nouveau après le saut, le coup continue. Les pièces prises sont retirées à la fin du coup, et aucune n’est sautée deux fois.',
        ],
        caption: 'c3 saute d4, arrive en e5 et saute f4 en arrière jusqu’à g3.',
      },
      majority: {
        title: 'Prise majoritaire',
        text: [
          'S’il y a plusieurs chemins, il faut choisir celui qui prend le plus de pièces.',
          'Seul le nombre compte\u00a0: une dame ne vaut pas plus qu’un pion. À nombre égal, vous choisissez.',
        ],
      },
      promotion: {
        title: 'Promotion en dame',
        text: [
          'Le pion qui termine son coup sur la dernière rangée devient dame.',
          'S’il ne fait que passer par cette rangée au milieu d’une rafle, il reste pion.',
        ],
        caption: 'b6 saute c7, passe par d8 et saute e7 jusqu’à f6. Il n’est pas promu.',
      },
      flyingKing: {
        title: 'Dame volante',
        text: [
          'La dame se déplace d’autant de cases libres qu’elle veut, sur les quatre diagonales.',
          'Elle prend à distance et se pose sur n’importe quelle case libre derrière la pièce prise, à condition de prendre le maximum.',
        ],
        caption: 'La dame en a1 prend d4 et peut se poser en e5, f6, g7 ou h8.',
      },
      win: {
        title: 'Victoire',
        text: [
          'On gagne quand l’adversaire ne peut plus jouer\u00a0: plus de pions, ou tous bloqués.',
        ],
        caption: 'Aux bleus de jouer. Le pion en h8 n’a nulle part où aller\u00a0: les rouges gagnent.',
      },
      draws: {
        title: 'Égalité',
        text: [
          'L’égalité est automatique\u00a0; on ne peut pas la proposer. Il y a trois cas.',
        ],
        caption: 'Dame contre dame\u00a0: égalité si personne ne gagne en 2 coups de chaque joueur.',
      },
    },
    cases: [
      'Sans progrès\u00a0: 20 coups de chaque joueur sans prise et sans déplacer de pion.',
      'Répétition\u00a0: la même position, avec le même joueur au trait, pour la troisième fois. Pas forcément de suite.',
      'Finale courte\u00a0: l’une des finales du tableau qui n’est pas tranchée à temps.',
    ],
    tableEnding: 'Finale',
    tableLimit: 'Limite, en coups de chaque joueur',
    endings: [
      'Dame contre dame',
      '2 dames contre 1 dame',
      'Dame et pion contre dame',
      'Dame et pion contre dame et pion',
      '2 dames contre 2 dames',
      '3 pièces, dont au moins 1 dame, contre une dame seule sur la grande diagonale',
    ],
    endingsNote: 'Le décompte commence à l’apparition de la finale et repart si le type de finale change, par exemple quand la dame seule quitte la grande diagonale.',
  },
  privacy: {
    title: 'Confidentialité dans l’application',
    account: 'Aucun compte nécessaire.',
    history: 'L’historique reste sur l’appareil\u00a0; la sauvegarde Android peut l’inclure.',
    ads: 'Les publicités n’apparaissent que si vous les acceptez. Vous pouvez changer d’avis dans Paramètres > Publicités.',
    internet: 'Le jeu n’a pas besoin d’internet\u00a0; ce sont les publicités qui l’utilisent.',
    link: 'Lire la politique de confidentialité',
  },
  gallery: {
    title: 'Écrans de l’application',
    region: 'Galerie d’écrans, faites défiler latéralement',
    screens: {
      home: {
        alt: 'Menu d’accueil de l’application avec les boutons Joueur contre Joueur et Joueur contre IA.',
        caption: 'Menu d’accueil.',
      },
      difficulty: {
        alt: 'Écran de difficulté avec les options Facile, Moyen et Difficile.',
        caption: 'Choix du niveau.',
      },
      game2d: {
        alt: 'Partie sur le plateau 2D, avec un pion rouge sélectionné et sa destination marquée.',
        caption: 'Partie en 2D.',
      },
      game3d: {
        alt: 'Partie sur le plateau 3D en perspective, sur un fond étoilé.',
        caption: 'Partie en 3D.',
      },
      twoPlayers: {
        alt: 'Partie à deux sur le plateau 2D, avec deux destinations marquées.',
        caption: 'Joueur contre joueur.',
      },
      twoPlayers3d: {
        alt: 'Partie à deux sur le plateau 3D.',
        caption: 'À deux, en 3D.',
      },
      victory: {
        alt: 'Écran de fin de partie avec le message de victoire et le nombre de coups.',
        caption: 'Fin de partie.',
      },
      statistics: {
        alt: 'Écran des statistiques avec les parties, le taux de victoire, les victoires et les séries.',
        caption: 'Statistiques.',
      },
      history: {
        alt: 'Résultats par difficulté, parties récentes et bouton pour effacer l’historique.',
        caption: 'Historique.',
      },
      settings: {
        alt: 'Paramètres avec la langue, le son, le plateau 3D et les publicités.',
        caption: 'Paramètres.',
      },
      language: {
        alt: 'Choix de la langue entre portugais, anglais, espagnol, français et italien.',
        caption: 'Langues.',
      },
    },
  },
  video: {
    title: 'Vidéo',
    name: 'Damas Evolution\u00a0: vidéo de présentation',
    description: 'Vidéo de 74 secondes sur les modes de jeu, les règles, le plateau 3D et les statistiques.',
    transcript: 'Lire la transcription',
    note: 'Sans narration\u00a0: seulement de la musique et des effets. Voici ce qui apparaît à l’écran.',
    download: 'Télécharger la vidéo',
    lines: [
      'Un coup. Trois prises.',
      'Damas Evolution. Défiez votre stratégie.',
      'Joueur contre IA. Choisissez votre défi\u00a0: Facile, Moyen, Difficile.',
      'Joueur contre Joueur. Défiez un ami\u00a0: deux joueurs sur le même appareil.',
      'Règles brésiliennes. Prise obligatoire\u00a0: le pion qui peut prendre doit prendre. Rafles\u00a0: plusieurs pièces en un seul coup, et le pion devient dame. Dames volantes\u00a0: elles traversent le plateau et prennent à distance.',
      'Plateau 3D. De la 2D à la 3D en un geste. Essayez une partie en 3D.',
      'Battez l’IA. Réfléchissez. Prenez. Gagnez.',
      'Statistiques. Suivez vos progrès\u00a0: victoires, séries et historique de vos parties.',
      '5 langues. Jouez dans votre langue\u00a0: Português, English, Español, Français, Italiano.',
      'Installez maintenant. Disponible sur Google Play. Cherchez «\u00a0Damas Evolution\u00a0». leankar.dev',
    ],
  },
  requirements: {
    title: 'Configuration requise',
    android: {
      term: 'Android',
      value: '7.0 ou version ultérieure',
    },
    price: {
      term: 'Prix',
      value: 'gratuite, avec publicités\u00a0; sans achats intégrés',
    },
    languages: {
      term: 'Langues',
      value: 'portugais, anglais, espagnol, français et italien',
    },
    internet: {
      term: 'Internet',
      value: 'pas nécessaire pour jouer',
    },
    permissions: {
      term: 'Autorisations',
      value: 'aucune ne demande votre accord',
    },
  },
  about: {
    title: 'Qui le développe',
    story: 'Je suis Leankar.dev, développeur mobile. Je crée des applications Android avec Flutter et je les publie sur Google Play. Avec Damas Evolution, l’idée est d’ouvrir, de choisir son adversaire et de commencer.',
    invite: 'Une erreur, une idée ou envie de parler de dames\u00a0? Écrivez-moi.',
  },
  faq: {
    title: 'Questions fréquentes',
    quickTitle: 'Questions rapides',
    more: 'Voir toutes les questions',
    categories: {
      install: {
        title: 'Installation',
        items: {
          android: {
            question: 'Quelle version d’Android faut-il\u00a0?',
            answer: 'Android 7.0 ou version ultérieure.',
          },
          price: {
            question: 'Est-ce gratuit\u00a0?',
            answer: 'Oui. L’application est gratuite et sans achats intégrés. Il y a des publicités si vous les acceptez.',
          },
          internet: {
            question: 'Faut-il internet\u00a0?',
            answer: 'Pas pour jouer. La connexion sert aux publicités.',
          },
        },
      },
      gameRules: {
        title: 'Règles',
        items: {
          mandatory: {
            question: 'La prise est-elle obligatoire\u00a0?',
            answer: 'Oui. Quand il y a une prise, pas de déplacement simple.',
          },
          paths: {
            question: 'Avec deux chemins de prise, lequel choisir\u00a0?',
            answer: 'Celui qui prend le plus de pièces. À nombre égal, vous choisissez.',
          },
          backward: {
            question: 'Le pion prend-il en arrière\u00a0?',
            answer: 'Oui. Il n’avance que vers l’avant, mais prend sur les quatre diagonales.',
          },
          king: {
            question: 'Quand le pion devient-il dame\u00a0?',
            answer: 'Quand le coup se termine sur la dernière rangée.',
          },
          draw: {
            question: 'Quand y a-t-il égalité\u00a0?',
            answer: 'Après 20 coups de chaque joueur sans prise ni déplacement de pion, à la troisième répétition d’une position, ou dans une finale courte qui dépasse sa limite.',
          },
        },
      },
      modes: {
        title: 'Modes et IA',
        items: {
          two: {
            question: 'Peut-on jouer à deux\u00a0?',
            answer: 'Oui, à deux sur le même appareil.',
          },
          levels: {
            question: 'Quels sont les niveaux\u00a0?',
            answer: 'Facile, Moyen et Difficile, à choisir avant la partie.',
          },
          first: {
            question: 'Qui commence\u00a0?',
            answer: 'Les rouges. Contre l’IA, vous jouez les rouges.',
          },
          abandoned: {
            question: 'Une partie abandonnée est-elle enregistrée\u00a0?',
            answer: 'Non. Elle est supprimée.',
          },
        },
      },
      views: {
        title: 'Plateau',
        items: {
          switch: {
            question: 'Comment passer de la 2D à la 3D\u00a0?',
            answer: 'Dans Paramètres, activez ou désactivez «\u00a0Plateau 3D\u00a0».',
          },
        },
      },
      stats: {
        title: 'Statistiques',
        items: {
          recorded: {
            question: 'Qu’est-ce qui est enregistré\u00a0?',
            answer: 'Parties, victoires, taux de victoire, moyenne de coups, série actuelle et meilleure série, chiffres par mode et par difficulté, et les 10 dernières parties.',
          },
          twoPlayers: {
            question: 'Les parties à deux comptent-elles dans le taux de victoire\u00a0?',
            answer: 'Non. Les victoires, le taux et les séries ne comptent que les parties contre l’IA.',
          },
          clear: {
            question: 'Comment effacer l’historique\u00a0?',
            answer: 'Dans Statistiques, touchez «\u00a0Effacer l’historique\u00a0». C’est irréversible.',
          },
        },
      },
      languages: {
        title: 'Langues',
        items: {
          available: {
            question: 'Quelles langues l’application propose-t-elle\u00a0?',
            answer: 'Portugais, anglais, espagnol, français et italien.',
          },
          change: {
            question: 'Comment changer de langue\u00a0?',
            answer: 'Dans Paramètres > Langue. Par défaut, l’application suit la langue de l’appareil.',
          },
        },
      },
      ads: {
        title: 'Publicités et confidentialité',
        items: {
          has: {
            question: 'Y a-t-il des publicités\u00a0?',
            answer: 'Seulement si vous les acceptez. Vous pouvez changer d’avis dans Paramètres > Publicités.',
          },
          where: {
            question: 'Où apparaissent les publicités\u00a0?',
            answer: 'Sur le menu d’accueil, sur l’écran des statistiques et en quittant l’écran de résultat. Aucune n’apparaît pendant la partie.',
          },
          refuse: {
            question: 'Puis-je refuser les publicités\u00a0?',
            answer: 'Oui. Si vous refusez, l’application ne démarre pas le service publicitaire et le jeu fonctionne normalement.',
          },
          change: {
            question: 'Comment changer mon choix sur les publicités\u00a0?',
            answer: 'Dans Paramètres, à l’option Publicités.',
          },
          account: {
            question: 'Faut-il créer un compte\u00a0?',
            answer: 'Non. L’application n’a ni inscription ni connexion.',
          },
        },
      },
      help: {
        title: 'Assistance',
        items: {
          report: {
            question: 'Comment signaler un problème\u00a0?',
            answer: 'Écrivez à l’assistance avec le modèle de l’appareil, la version d’Android, la version de l’application et ce qui s’est passé.',
          },
          version: {
            question: 'Où voir la version de l’application\u00a0?',
            answer: 'Dans Paramètres, à la section À propos.',
          },
        },
      },
    },
  },
  support: {
    title: 'Assistance',
    intro: 'Avant d’écrire, regardez si la réponse figure déjà dans les questions fréquentes.',
    faqLink: 'Voir les questions fréquentes',
    includeTitle: 'À indiquer dans votre message',
    include: [
      'Le modèle de votre appareil.',
      'La version d’Android.',
      'La version de l’application (Paramètres > À propos).',
      'Ce que vous avez fait et ce qui s’est passé.',
    ],
    button: 'Écrire à l’assistance',
    subject: 'Assistance Damas Evolution',
  },
  notFound: {
    title: 'Page introuvable',
    home: 'Accueil',
    faq: 'Questions',
  },
};
