import type { Dictionary } from './pt-br';

export const en: Dictionary = {
  meta: {
    home: {
      title: 'Damas Evolution: Brazilian checkers on your phone',
      description: 'Free Brazilian checkers for Android: play the AI on three levels or with a friend on one device. Practice the rules right here on the site.',
    },
    rules: {
      title: 'Brazilian checkers rules | Damas Evolution',
      description: 'How to play Brazilian checkers: movement, mandatory capture, majority rule, promotion, flying king, winning and draws, with diagrams.',
    },
    faq: {
      title: 'Frequently asked questions | Damas Evolution',
      description: 'Answers about Damas Evolution: requirements, rules, AI levels, 2D and 3D boards, statistics, languages, ads and privacy.',
    },
    support: {
      title: 'Support | Damas Evolution',
      description: 'Contact Damas Evolution support by email. See what to include: your device, Android version, app version and what happened.',
    },
  },
  a11y: {
    skipToContent: 'Skip to content',
    appHome: 'Damas Evolution, home page',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mainNav: 'Main navigation',
    footerNav: 'Footer links',
    opensInNewTab: 'opens in a new tab',
  },
  nav: {
    rules: 'Rules',
    trainer: 'Practice',
    faq: 'FAQ',
    support: 'Support',
    privacy: 'Privacy policy',
  },
  header: {
    download: 'Download',
    languageButton: 'EN, language: English',
    themeCurrent: 'Theme: {choice}',
    themeAuto: 'Automatic',
    themeLight: 'Light',
    themeDark: 'Dark',
  },
  footer: {
    language: 'Language',
    contact: 'Support email:',
    madeWith: 'Made with {heart} and Flutter',
    heartLabel: 'love',
    trademark: 'Google Play and the Google Play logo are trademarks of Google LLC.',
  },
  common: {
    badgeAlt: 'Get it on Google Play',
    figure: 'Figure',
    diagram: 'Diagram',
    screensInPortuguese: 'The screens and the video are in Portuguese.',
    ctaTitle: 'Get the app',
    ctaText: 'Free, with ads, for Android 7.0 or later.',
    index: 'Contents',
  },
  hero: {
    title: 'Brazilian checkers on your phone',
    lead: 'Play the AI on three levels, or another person on the same device.',
    tryRules: 'Try the rules',
  },
  trainer: {
    title: 'Practice the rules',
    intro: 'Six short positions. In each one, make the move the rules allow.',
    steps: 'Positions',
    stepLabel: 'Position {number} of {total}',
    board: 'Practice board',
    turn: 'Red to move. Make your move.',
    hint: 'Hint',
    restart: 'Start over',
    next: 'Next',
    hintPieces: 'The pieces with a dashed ring must capture.',
    hintQuiet: 'There is no capture: any piece that can move will do.',
    hintTargets: 'The squares with a small ring are the destinations.',
    continueTitle: 'The capture goes on',
    continueText: 'Keep moving the same piece. Captured pieces leave the board at the end of the move.',
    rejected: {
      captureRequired: {
        title: 'A capture is mandatory',
        text: 'If you can capture, you must.',
      },
      longerCaptureExists: {
        title: 'Another path captures more pieces',
        text: 'You must take the path that captures the most.',
      },
      backwardMove: {
        title: 'A piece does not move backward',
        text: 'It goes backward only to capture.',
      },
      unreachable: {
        title: 'The piece cannot reach that square',
        text: 'Choose a free square on a diagonal.',
      },
    },
    scenes: {
      step: {
        title: 'Move',
        answer: 'A piece moves one square diagonally forward: c3 goes to b4 or d4, g3 to f4 or h4.',
      },
      capture: {
        title: 'Mandatory capture',
        answer: 'c3 captures d4 and lands on e5. When there is a capture, there is no simple move.',
      },
      chain: {
        title: 'Sequence and backward capture',
        answer: 'From c3 to e5, then to g3. The second jump went backward, and both pieces leave at the end of the move.',
      },
      majority: {
        title: 'Majority rule',
        answer: 'c3, e5, c7 captures two pieces. The other path would capture only one.',
      },
      promotion: {
        title: 'Promotion',
        answer: 'c7 goes to b8 or d8 and becomes a king: a piece that ends its move on the last row is crowned.',
      },
      flyingKing: {
        title: 'Flying king',
        answer: 'The king on a1 captures d4 from a distance and lands on e5, f6, g7 or h8.',
      },
    },
    right: 'Correct move',
    finishedTitle: 'You solved all six',
    finishedText: 'Now play a game in the app.',
    seeRule: 'See the rule',
  },
  board: {
    squareEmpty: '{square}, empty',
    redMan: '{square}, red piece',
    blueMan: '{square}, blue piece',
    redKing: '{square}, red king',
    blueKing: '{square}, blue king',
    selected: 'selected',
    mustCapture: 'must capture',
    target: 'destination',
    taken: 'captured',
    refused: 'move refused',
    hop: 'jump {number}',
    king: 'king',
    position: 'Red on {red}. Blue on {blue}.',
  },
  features: {
    title: 'The game',
    aiTitle: 'Against the AI, on three levels',
    aiText: 'Pick Easy, Medium or Hard before each game. You start, with the red pieces.',
    twoTitle: 'Two players, one device',
    twoText: 'Take turns on the same screen. The game does not need the internet.',
    viewsTitle: '2D or 3D',
    viewsText: 'The board starts in 2D. You can switch to 3D in Settings.',
    statsTitle: 'Statistics',
    statsText: 'Games, wins, streaks and recent history. Win rate and streaks count games against the AI.',
  },
  rules: {
    title: 'The rules in short',
    capture: 'Capturing is mandatory.',
    backward: 'Ordinary pieces also capture backward.',
    majority: 'With more than one path, you take the one that captures the most.',
    king: 'The king moves and captures from a distance, diagonally.',
    caption: 'Red to move. The path c3, e5, c7 captures two pieces; the other one, only one.',
    more: 'Read all the rules',
    pageTitle: 'Brazilian checkers rules',
    intro: 'This is how Damas Evolution plays. The diagrams are checked by an engine with the same rules as the app. The game is also known as Brazilian draughts.',
    practice: 'Practice the rules',
    sections: {
      board: {
        title: 'Board, pieces and who starts',
        text: [
          'The board has 8×8 squares and only the dark ones are used. The bottom left corner is a dark square.',
          'Each side starts with 12 pieces. Red moves first.',
          'In the turn bar, the app calls the sides “Light” (red) and “Dark” (blue). In the result, “Red” and “Blue”.',
        ],
        caption: 'Starting position.',
      },
      movement: {
        title: 'Movement',
        text: [
          'A piece moves one square diagonally, always forward, to an empty square.',
        ],
        caption: 'The piece on c3 can go to b4 or d4.',
      },
      capture: {
        title: 'Capture',
        text: [
          'Capturing is mandatory: when there is a capture, there is no simple move.',
          'A piece jumps the neighbouring opponent and lands on the empty square just beyond it, forward or backward.',
          'If the same piece can capture again after the jump, the move goes on. Captured pieces leave only at the end of the move, and no piece is jumped twice.',
        ],
        caption: 'c3 jumps d4, lands on e5 and jumps f4 backward to g3.',
      },
      majority: {
        title: 'Majority rule',
        text: [
          'With more than one path, you must take the one that captures the most pieces.',
          'Only the number counts: a king is not worth more than a piece. If two paths capture the same number, you choose.',
        ],
      },
      promotion: {
        title: 'Promotion',
        text: [
          'A piece that ends its move on the last row becomes a king.',
          'If it only passes through that row in the middle of a sequence, it stays an ordinary piece.',
        ],
        caption: 'b6 jumps c7, passes through d8 and jumps e7 to f6. It is not crowned.',
      },
      flyingKing: {
        title: 'Flying king',
        text: [
          'A king moves any number of empty squares along the four diagonals.',
          'It captures from a distance and lands on any empty square beyond the captured piece, as long as that still captures the most.',
        ],
        caption: 'The king on a1 captures d4 and can land on e5, f6, g7 or h8.',
      },
      win: {
        title: 'Winning',
        text: [
          'You win when your opponent has no move: no pieces left, or all of them blocked.',
        ],
        caption: 'Blue to move. The piece on h8 has nowhere to go: red wins.',
      },
      draws: {
        title: 'Draws',
        text: [
          'Draws are automatic; there is no draw offer. There are three cases.',
        ],
        caption: 'King against king: a draw if nobody wins within 2 moves by each player.',
      },
    },
    cases: [
      'No progress: 20 moves by each player with no capture and no ordinary piece moved.',
      'Repetition: the same position, with the same player to move, for the third time. It does not have to be in a row.',
      'Short ending: one of the endings in the table that is not decided in time.',
    ],
    tableEnding: 'Ending',
    tableLimit: 'Limit, in moves by each player',
    endings: [
      'King against king',
      '2 kings against 1 king',
      'King and piece against king',
      'King and piece against king and piece',
      '2 kings against 2 kings',
      '3 pieces, at least 1 of them a king, against a lone king on the long diagonal',
    ],
    endingsNote: 'The count starts when the ending appears and restarts if the type of ending changes, for example when the lone king leaves the long diagonal.',
  },
  privacy: {
    title: 'Privacy in the app',
    account: 'No account needed.',
    history: 'Your history stays on the device; Android backup may include it.',
    ads: 'Ads appear only if you accept them, and you can change that in Settings > Ads.',
    internet: 'The game does not need the internet; ads use it.',
    link: 'Read the privacy policy',
  },
  gallery: {
    title: 'Screens from the app',
    region: 'Screen gallery, scroll sideways',
    screens: {
      home: {
        alt: 'The app home menu with the Player vs Player and Player vs AI buttons.',
        caption: 'Home menu.',
      },
      difficulty: {
        alt: 'Difficulty screen with the Easy, Medium and Hard options.',
        caption: 'Choosing the level.',
      },
      game2d: {
        alt: 'A game on the 2D board, with a red piece selected and its destination marked.',
        caption: 'A game in 2D.',
      },
      game3d: {
        alt: 'A game on the 3D board in perspective, over a starry background.',
        caption: 'A game in 3D.',
      },
      twoPlayers: {
        alt: 'A two-player game on the 2D board, with two destinations marked.',
        caption: 'Player against player.',
      },
      twoPlayers3d: {
        alt: 'A two-player game on the 3D board.',
        caption: 'Two players, in 3D.',
      },
      victory: {
        alt: 'Game over screen with the victory message and the number of moves.',
        caption: 'Game over.',
      },
      statistics: {
        alt: 'Statistics screen with games, win rate, wins and streaks.',
        caption: 'Statistics.',
      },
      history: {
        alt: 'Results by difficulty, recent games and the button to clear the history.',
        caption: 'History.',
      },
      settings: {
        alt: 'Settings with language, sound, 3D board and ads.',
        caption: 'Settings.',
      },
      language: {
        alt: 'Language choice between Portuguese, English, Spanish, French and Italian.',
        caption: 'Languages.',
      },
    },
  },
  video: {
    title: 'Video',
    name: 'Damas Evolution: promo video',
    description: 'A 74-second video about the game modes, the rules, the 3D board and the statistics.',
    transcript: 'Read the transcript',
    note: 'No voice-over: only music and effects. Below is what appears on screen.',
    download: 'Download the video',
    lines: [
      'One move. Three captures.',
      'Damas Evolution. Challenge your strategy.',
      'Player vs AI. Choose your challenge: Easy, Medium, Hard.',
      'Player vs Player. Challenge a friend: two players on the same device.',
      'Brazilian rules. Mandatory capture: a piece that can capture must capture. Chain captures: several pieces in a single move, and the piece becomes a king. Flying kings: they cross the board and capture from a distance.',
      '3D board. From 2D to 3D with one tap. Try a game in 3D.',
      'Beat the AI. Think. Capture. Win.',
      'Statistics. Track your progress: wins, streaks and your game history.',
      '5 languages. Play in your language: Português, English, Español, Français, Italiano.',
      'Install now. Available on Google Play. Search for “Damas Evolution”. leankar.dev',
    ],
  },
  requirements: {
    title: 'Requirements',
    android: {
      term: 'Android',
      value: '7.0 or later',
    },
    price: {
      term: 'Price',
      value: 'free, with ads; no in-app purchases',
    },
    languages: {
      term: 'Languages',
      value: 'Portuguese, English, Spanish, French and Italian',
    },
    internet: {
      term: 'Internet',
      value: 'not needed to play',
    },
    permissions: {
      term: 'Permissions',
      value: 'none asks for your approval',
    },
  },
  about: {
    title: 'Who makes it',
    story: 'I’m Leankar.dev, a mobile developer. I build Android apps with Flutter and publish them on Google Play. With Damas Evolution, the idea is to open it, pick your opponent and start.',
    invite: 'Found a bug, have an idea or want to talk about checkers? Write to me.',
  },
  faq: {
    title: 'Frequently asked questions',
    quickTitle: 'Quick questions',
    more: 'See all questions',
    categories: {
      install: {
        title: 'Installation',
        items: {
          android: {
            question: 'Which Android do I need?',
            answer: 'Android 7.0 or later.',
          },
          price: {
            question: 'Is it free?',
            answer: 'Yes. It is free, with no in-app purchases. There are ads if you accept them.',
          },
          internet: {
            question: 'Do I need the internet?',
            answer: 'The game does not. Ads use the connection.',
          },
        },
      },
      gameRules: {
        title: 'Rules',
        items: {
          mandatory: {
            question: 'Is capturing mandatory?',
            answer: 'Yes. When there is a capture, there is no simple move.',
          },
          paths: {
            question: 'With two capture paths, which one do I take?',
            answer: 'The one that captures the most pieces. If they capture the same number, you choose.',
          },
          backward: {
            question: 'Does an ordinary piece capture backward?',
            answer: 'Yes. It moves only forward, but captures in all four diagonals.',
          },
          king: {
            question: 'When does a piece become a king?',
            answer: 'When the move ends on the last row.',
          },
          draw: {
            question: 'When is a game drawn?',
            answer: 'After 20 moves by each player with no capture and no ordinary piece moved, on the third repetition of a position, or in a short ending that runs out of time.',
          },
        },
      },
      modes: {
        title: 'Modes and AI',
        items: {
          two: {
            question: 'Can two people play?',
            answer: 'Yes, two people on the same device.',
          },
          levels: {
            question: 'What levels are there?',
            answer: 'Easy, Medium and Hard, chosen before the game.',
          },
          first: {
            question: 'Who starts?',
            answer: 'Red. Against the AI, you play red.',
          },
          abandoned: {
            question: 'Is an abandoned game saved?',
            answer: 'No. It is discarded.',
          },
        },
      },
      views: {
        title: 'Board',
        items: {
          switch: {
            question: 'How do I switch between 2D and 3D?',
            answer: 'In Settings, turn “3D Board” on or off.',
          },
        },
      },
      stats: {
        title: 'Statistics',
        items: {
          recorded: {
            question: 'What is recorded?',
            answer: 'Games, wins, win rate, average moves, current and best streak, figures by mode and difficulty, and the 10 latest games.',
          },
          twoPlayers: {
            question: 'Do two-player games count toward the win rate?',
            answer: 'No. Wins, win rate and streaks count only games against the AI.',
          },
          clear: {
            question: 'How do I clear the history?',
            answer: 'In Statistics, tap “Clear history”. It cannot be undone.',
          },
        },
      },
      languages: {
        title: 'Languages',
        items: {
          available: {
            question: 'Which languages does the app have?',
            answer: 'Portuguese, English, Spanish, French and Italian.',
          },
          change: {
            question: 'How do I change the language?',
            answer: 'In Settings > Language. By default, the app follows the device language.',
          },
        },
      },
      ads: {
        title: 'Ads and privacy',
        items: {
          has: {
            question: 'Are there ads?',
            answer: 'Only if you accept them. You can change it in Settings > Ads.',
          },
          where: {
            question: 'Where do the ads appear?',
            answer: 'On the home menu, on the statistics screen and when leaving the result screen. None appear during a game.',
          },
          refuse: {
            question: 'Can I refuse ads?',
            answer: 'Yes. If you refuse, the app does not start the ad service, and the game works as usual.',
          },
          change: {
            question: 'How do I change my ad choice?',
            answer: 'In Settings, under Ads.',
          },
          account: {
            question: 'Do I need an account?',
            answer: 'No. The app has no sign-up or login.',
          },
        },
      },
      help: {
        title: 'Support',
        items: {
          report: {
            question: 'How do I report a problem?',
            answer: 'Write to support with your device model, Android version, app version and what happened.',
          },
          version: {
            question: 'Where do I see the app version?',
            answer: 'In Settings, under About.',
          },
        },
      },
    },
  },
  support: {
    title: 'Support',
    intro: 'Before writing, check whether the answer is already in the frequently asked questions.',
    faqLink: 'See the frequently asked questions',
    includeTitle: 'Include in your message',
    include: [
      'Your device model.',
      'Your Android version.',
      'The app version (Settings > About).',
      'What you did and what happened.',
    ],
    button: 'Write to support',
    subject: 'Damas Evolution support',
  },
  notFound: {
    title: 'Page not found',
    home: 'Home',
    faq: 'Questions',
  },
};
