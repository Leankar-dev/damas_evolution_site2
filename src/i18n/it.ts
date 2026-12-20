import type { Dictionary } from './pt-br';

export const it: Dictionary = {
  meta: {
    home: {
      title: 'Damas Evolution: la dama brasiliana sul telefono',
      description: 'Dama brasiliana per Android, gratis: sfida l’IA su tre livelli o giocate in due sullo stesso dispositivo. Allenati con le regole sul sito.',
    },
    rules: {
      title: 'Regole della dama brasiliana | Damas Evolution',
      description: 'Come si gioca a dama brasiliana: movimento, presa obbligatoria, legge della maggioranza, promozione, dama volante, vittoria e pareggio.',
    },
    faq: {
      title: 'Domande frequenti | Damas Evolution',
      description: 'Risposte su Damas Evolution: requisiti, regole, livelli dell’IA, scacchiera 2D e 3D, statistiche, lingue, annunci e privacy.',
    },
    support: {
      title: 'Assistenza | Damas Evolution',
      description: 'Scrivi all’assistenza di Damas Evolution. Indica il dispositivo, la versione di Android, la versione dell’app e cosa è successo.',
    },
  },
  a11y: {
    skipToContent: 'Vai al contenuto',
    appHome: 'Damas Evolution, pagina iniziale',
    openMenu: 'Apri il menu',
    closeMenu: 'Chiudi il menu',
    mainNav: 'Navigazione principale',
    footerNav: 'Link a piè di pagina',
    opensInNewTab: 'si apre in una nuova scheda',
  },
  nav: {
    rules: 'Regole',
    trainer: 'Esercizi',
    faq: 'FAQ',
    support: 'Assistenza',
    privacy: 'Informativa sulla privacy',
  },
  header: {
    download: 'Scarica',
    languageButton: 'IT, lingua: italiano',
    themeCurrent: 'Tema: {choice}',
    themeAuto: 'Automatico',
    themeLight: 'Chiaro',
    themeDark: 'Scuro',
  },
  footer: {
    language: 'Lingua',
    contact: 'E-mail di assistenza:',
    madeWith: 'Fatto con {heart} e Flutter',
    heartLabel: 'amore',
    trademark: 'Google Play e il logo di Google Play sono marchi di Google LLC.',
  },
  common: {
    badgeAlt: 'Disponibile su Google Play',
    figure: 'Figura',
    diagram: 'Diagramma',
    screensInPortuguese: 'Le schermate e il video sono in portoghese.',
    ctaTitle: 'Scarica l’app',
    ctaText: 'Gratis, con annunci, per Android 7.0 o successivo.',
    index: 'Indice',
  },
  hero: {
    title: 'La dama brasiliana sul tuo telefono',
    lead: 'Contro l’IA su tre livelli, o in due sullo stesso dispositivo.',
    tryRules: 'Prova le regole',
  },
  trainer: {
    title: 'Allenati con le regole',
    intro: 'Sei posizioni brevi. In ognuna, fai la mossa che le regole permettono.',
    steps: 'Posizioni',
    stepLabel: 'Posizione {number} di {total}',
    board: 'Scacchiera di allenamento',
    turn: 'Tocca alle rosse. Fai la tua mossa.',
    hint: 'Suggerimento',
    restart: 'Ricomincia',
    next: 'Successiva',
    hintPieces: 'Le pedine con l’anello tratteggiato devono prendere.',
    hintQuiet: 'Non ci sono prese: va bene qualsiasi pedina che possa muovere.',
    hintTargets: 'Le caselle con un piccolo anello sono le destinazioni.',
    continueTitle: 'La presa continua',
    continueText: 'Continua con la stessa pedina. Le pedine catturate escono alla fine della mossa.',
    rejected: {
      captureRequired: {
        title: 'C’è una presa obbligatoria',
        text: 'Se si può prendere, si deve prendere.',
      },
      longerCaptureExists: {
        title: 'Un altro percorso prende più pedine',
        text: 'Bisogna scegliere il percorso che prende di più.',
      },
      backwardMove: {
        title: 'La pedina non muove all’indietro',
        text: 'Va indietro solo per prendere.',
      },
      unreachable: {
        title: 'La pedina non arriva in quella casella',
        text: 'Scegli una casella libera in diagonale.',
      },
    },
    scenes: {
      step: {
        title: 'Muovere',
        answer: 'La pedina avanza di una casella in diagonale: c3 va in b4 o d4, g3 in f4 o h4.',
      },
      capture: {
        title: 'Presa obbligatoria',
        answer: 'c3 prende d4 e arriva in e5. Se c’è una presa, non c’è mossa semplice.',
      },
      chain: {
        title: 'Presa multipla e all’indietro',
        answer: 'Da c3 a e5 e poi a g3. Il secondo salto è andato all’indietro, e le due pedine escono alla fine della mossa.',
      },
      majority: {
        title: 'Legge della maggioranza',
        answer: 'c3, e5, c7 prende due pedine. L’altro percorso ne prenderebbe solo una.',
      },
      promotion: {
        title: 'Promozione',
        answer: 'c7 va in b8 o d8 e diventa dama: la pedina che termina la mossa sull’ultima riga viene promossa.',
      },
      flyingKing: {
        title: 'Dama volante',
        answer: 'La dama in a1 prende d4 a distanza e si ferma in e5, f6, g7 o h8.',
      },
    },
    right: 'Mossa corretta',
    finishedTitle: 'Le hai risolte tutte e sei',
    finishedText: 'Ora gioca una partita nell’app.',
    seeRule: 'Vedi la regola',
  },
  board: {
    squareEmpty: '{square}, vuota',
    redMan: '{square}, pedina rossa',
    blueMan: '{square}, pedina blu',
    redKing: '{square}, dama rossa',
    blueKing: '{square}, dama blu',
    selected: 'selezionata',
    mustCapture: 'deve prendere',
    target: 'destinazione',
    taken: 'catturata',
    refused: 'mossa rifiutata',
    hop: 'salto {number}',
    king: 'dama',
    position: 'Rosse in {red}. Blu in {blue}.',
  },
  features: {
    title: 'Il gioco',
    aiTitle: 'Contro l’IA, su tre livelli',
    aiText: 'Scegli Facile, Medio o Difficile prima di ogni partita. Cominci tu, con le pedine rosse.',
    twoTitle: 'In due sullo stesso dispositivo',
    twoText: 'Si gioca a turno sullo stesso schermo. Il gioco non richiede internet.',
    viewsTitle: '2D o 3D',
    viewsText: 'La scacchiera parte in 2D. Nelle Impostazioni puoi passare al 3D.',
    statsTitle: 'Statistiche',
    statsText: 'Partite, vittorie, serie e cronologia recente. La percentuale di vittorie e le serie contano le partite contro l’IA.',
  },
  rules: {
    title: 'Le regole in breve',
    capture: 'Prendere è obbligatorio.',
    backward: 'La pedina prende anche all’indietro.',
    majority: 'Se ci sono più percorsi, vale quello che prende più pedine.',
    king: 'La dama muove e prende a distanza, in diagonale.',
    caption: 'Muovono le rosse. Il percorso c3, e5, c7 prende due pedine; l’altro, una sola.',
    more: 'Leggi tutte le regole',
    pageTitle: 'Regole della dama brasiliana',
    intro: 'Ecco come si gioca in Damas Evolution. I diagrammi sono controllati da un motore con le stesse regole dell’app.',
    practice: 'Allenarsi con le regole',
    sections: {
      board: {
        title: 'Scacchiera, pedine e chi comincia',
        text: [
          'La scacchiera ha 8×8 caselle e si usano solo quelle scure. La casella in basso a sinistra è scura.',
          'Ogni parte comincia con 12 pedine. Cominciano le rosse.',
          'Nella barra del turno, l’app chiama le parti “Chiare” (rosse) e “Scure” (blu). Nel risultato, “rosse” e “blu”.',
        ],
        caption: 'Posizione iniziale.',
      },
      movement: {
        title: 'Movimento',
        text: [
          'La pedina muove di una casella in diagonale, sempre in avanti, su una casella libera.',
        ],
        caption: 'La pedina in c3 può andare in b4 o d4.',
      },
      capture: {
        title: 'Presa',
        text: [
          'Prendere è obbligatorio: se c’è una presa, non c’è mossa semplice.',
          'La pedina salta la pedina avversaria vicina e si ferma nella casella libera subito dopo, in avanti o all’indietro.',
          'Se la stessa pedina può prendere ancora dopo il salto, la mossa continua. Le pedine catturate escono solo alla fine, e nessuna viene saltata due volte.',
        ],
        caption: 'c3 salta d4, arriva in e5 e salta f4 all’indietro fino a g3.',
      },
      majority: {
        title: 'Legge della maggioranza',
        text: [
          'Se ci sono più percorsi, vale quello che prende più pedine.',
          'Conta solo il numero: la dama non vale più della pedina. A parità, scegli tu.',
        ],
      },
      promotion: {
        title: 'Promozione',
        text: [
          'La pedina che termina la mossa sull’ultima riga diventa dama.',
          'Se passa soltanto da quella riga durante una presa multipla, resta pedina.',
        ],
        caption: 'b6 salta c7, passa da d8 e salta e7 fino a f6. Non diventa dama.',
      },
      flyingKing: {
        title: 'Dama volante',
        text: [
          'La dama muove di quante caselle libere vuole, sulle quattro diagonali.',
          'Prende a distanza e si ferma in qualsiasi casella libera oltre la pedina catturata, purché così prenda il massimo.',
        ],
        caption: 'La dama in a1 prende d4 e può fermarsi in e5, f6, g7 o h8.',
      },
      win: {
        title: 'Vittoria',
        text: [
          'Vince chi lascia l’avversario senza mosse: senza pedine o con tutte bloccate.',
        ],
        caption: 'Tocca alle blu. La pedina in h8 non ha dove andare: vincono le rosse.',
      },
      draws: {
        title: 'Pareggio',
        text: [
          'Il pareggio è automatico; non si può proporre. I casi sono tre.',
        ],
        caption: 'Dama contro dama: pareggio se nessuno vince entro 2 mosse di ciascun giocatore.',
      },
    },
    cases: [
      'Senza progressi: 20 mosse di ciascun giocatore senza prese e senza muovere pedine.',
      'Ripetizione: la stessa posizione, con lo stesso giocatore al tratto, per la terza volta. Non serve che sia di seguito.',
      'Finale breve: uno dei finali della tabella che non si decide entro il limite.',
    ],
    tableEnding: 'Finale',
    tableLimit: 'Limite, in mosse di ciascun giocatore',
    endings: [
      'Dama contro dama',
      '2 dame contro 1 dama',
      'Dama e pedina contro dama',
      'Dama e pedina contro dama e pedina',
      '2 dame contro 2 dame',
      '3 pezzi, di cui almeno 1 dama, contro una dama sola sulla grande diagonale',
    ],
    endingsNote: 'Il conteggio parte quando compare il finale e ricomincia se il tipo di finale cambia, per esempio quando la dama sola lascia la grande diagonale.',
  },
  privacy: {
    title: 'Privacy nell’app',
    account: 'Non serve registrarsi.',
    history: 'La cronologia resta sul dispositivo; il backup di Android può includerla.',
    ads: 'Gli annunci compaiono solo se li accetti, e puoi cambiare in Impostazioni > Annunci.',
    internet: 'Il gioco non richiede internet; la usano gli annunci.',
    link: 'Leggi l’informativa sulla privacy',
  },
  gallery: {
    title: 'Schermate dell’app',
    region: 'Galleria delle schermate, scorri di lato',
    screens: {
      home: {
        alt: 'Menu iniziale dell’app con i pulsanti Giocatore contro Giocatore e Giocatore contro IA.',
        caption: 'Menu iniziale.',
      },
      difficulty: {
        alt: 'Schermata di difficoltà con le opzioni Facile, Medio e Difficile.',
        caption: 'Scelta del livello.',
      },
      game2d: {
        alt: 'Partita sulla scacchiera 2D, con una pedina rossa selezionata e la destinazione segnata.',
        caption: 'Partita in 2D.',
      },
      game3d: {
        alt: 'Partita sulla scacchiera 3D in prospettiva, su uno sfondo di stelle.',
        caption: 'Partita in 3D.',
      },
      twoPlayers: {
        alt: 'Partita tra due persone sulla scacchiera 2D, con due destinazioni segnate.',
        caption: 'Giocatore contro giocatore.',
      },
      twoPlayers3d: {
        alt: 'Partita tra due persone sulla scacchiera 3D.',
        caption: 'In due, in 3D.',
      },
      victory: {
        alt: 'Schermata di fine partita con il messaggio di vittoria e il numero di mosse.',
        caption: 'Fine della partita.',
      },
      statistics: {
        alt: 'Schermata delle statistiche con partite, percentuale di vittorie, vittorie e serie.',
        caption: 'Statistiche.',
      },
      history: {
        alt: 'Risultati per difficoltà, partite recenti e pulsante per cancellare la cronologia.',
        caption: 'Cronologia.',
      },
      settings: {
        alt: 'Impostazioni con lingua, audio, scacchiera 3D e annunci.',
        caption: 'Impostazioni.',
      },
      language: {
        alt: 'Scelta della lingua tra portoghese, inglese, spagnolo, francese e italiano.',
        caption: 'Lingue.',
      },
    },
  },
  video: {
    title: 'Video',
    name: 'Damas Evolution: video di presentazione',
    description: 'Video di 74 secondi sulle modalità di gioco, le regole, la scacchiera 3D e le statistiche.',
    transcript: 'Leggi la trascrizione',
    note: 'Senza voce narrante: solo musica ed effetti. Ecco cosa compare sullo schermo.',
    download: 'Scarica il video',
    lines: [
      'Una mossa. Tre prese.',
      'Damas Evolution. Sfida la tua strategia.',
      'Giocatore contro IA. Scegli la tua sfida: Facile, Medio, Difficile.',
      'Giocatore contro Giocatore. Sfida un amico: due giocatori sullo stesso dispositivo.',
      'Regole brasiliane. Presa obbligatoria: la pedina che può prendere deve prendere. Prese multiple: più pedine in una sola mossa, e la pedina diventa dama. Dame volanti: attraversano la scacchiera e prendono a distanza.',
      'Scacchiera 3D. Dal 2D al 3D con un tocco. Prova la partita in 3D.',
      'Batti l’IA. Pensa. Cattura. Vinci.',
      'Statistiche. Segui i tuoi progressi: vittorie, serie e la cronologia delle partite.',
      '5 lingue. Gioca nella tua lingua: Português, English, Español, Français, Italiano.',
      'Installa ora. Disponibile su Google Play. Cerca “Damas Evolution”. leankar.dev',
    ],
  },
  requirements: {
    title: 'Requisiti',
    android: {
      term: 'Android',
      value: '7.0 o successivo',
    },
    price: {
      term: 'Prezzo',
      value: 'gratis, con annunci; senza acquisti in-app',
    },
    languages: {
      term: 'Lingue',
      value: 'portoghese, inglese, spagnolo, francese e italiano',
    },
    internet: {
      term: 'Internet',
      value: 'non serve per giocare',
    },
    permissions: {
      term: 'Autorizzazioni',
      value: 'nessuna richiede il tuo consenso',
    },
  },
  about: {
    title: 'Chi lo fa',
    story: 'Sono Leankar.dev, sviluppatore mobile. Creo app Android con Flutter e le pubblico su Google Play. In Damas Evolution l’idea è aprire, scegliere contro chi giocare e cominciare.',
    invite: 'Hai trovato un errore, hai un’idea o vuoi parlare di dama? Scrivimi.',
  },
  faq: {
    title: 'Domande frequenti',
    quickTitle: 'Domande veloci',
    more: 'Vedi tutte le domande',
    categories: {
      install: {
        title: 'Installazione',
        items: {
          android: {
            question: 'Quale Android serve?',
            answer: 'Android 7.0 o successivo.',
          },
          price: {
            question: 'È gratis?',
            answer: 'Sì. È gratis e senza acquisti in-app. Ci sono annunci se li accetti.',
          },
          internet: {
            question: 'Serve internet?',
            answer: 'Il gioco no. La connessione serve agli annunci.',
          },
        },
      },
      gameRules: {
        title: 'Regole',
        items: {
          mandatory: {
            question: 'La presa è obbligatoria?',
            answer: 'Sì. Se c’è una presa, non c’è mossa semplice.',
          },
          paths: {
            question: 'Con due percorsi di presa, quale scelgo?',
            answer: 'Quello che prende più pedine. A parità, scegli tu.',
          },
          backward: {
            question: 'La pedina prende all’indietro?',
            answer: 'Sì. Muove solo in avanti, ma prende sulle quattro diagonali.',
          },
          king: {
            question: 'Quando la pedina diventa dama?',
            answer: 'Quando la mossa termina sull’ultima riga.',
          },
          draw: {
            question: 'Quando si pareggia?',
            answer: 'Dopo 20 mosse di ciascun giocatore senza prese né mosse di pedina, alla terza ripetizione della posizione o in un finale breve che supera il limite.',
          },
        },
      },
      modes: {
        title: 'Modalità e IA',
        items: {
          two: {
            question: 'Si può giocare in due?',
            answer: 'Sì, in due sullo stesso dispositivo.',
          },
          levels: {
            question: 'Quali sono i livelli?',
            answer: 'Facile, Medio e Difficile, da scegliere prima della partita.',
          },
          first: {
            question: 'Chi comincia?',
            answer: 'Le rosse. Contro l’IA, giochi con le rosse.',
          },
          abandoned: {
            question: 'Una partita abbandonata viene salvata?',
            answer: 'No. Viene scartata.',
          },
        },
      },
      views: {
        title: 'Scacchiera',
        items: {
          switch: {
            question: 'Come passo dal 2D al 3D?',
            answer: 'In Impostazioni, attiva o disattiva “Scacchiera 3D”.',
          },
        },
      },
      stats: {
        title: 'Statistiche',
        items: {
          recorded: {
            question: 'Che cosa viene registrato?',
            answer: 'Partite, vittorie, percentuale di vittorie, media delle mosse, serie attuale e migliore, dati per modalità e difficoltà e le ultime 10 partite.',
          },
          twoPlayers: {
            question: 'Le partite in due contano nella percentuale di vittorie?',
            answer: 'No. Vittorie, percentuale e serie contano solo le partite contro l’IA.',
          },
          clear: {
            question: 'Come cancello la cronologia?',
            answer: 'In Statistiche, tocca “Cancella cronologia”. Non si può annullare.',
          },
        },
      },
      languages: {
        title: 'Lingue',
        items: {
          available: {
            question: 'In quali lingue è l’app?',
            answer: 'Portoghese, inglese, spagnolo, francese e italiano.',
          },
          change: {
            question: 'Come cambio lingua?',
            answer: 'In Impostazioni > Lingua. Di norma l’app segue la lingua del dispositivo.',
          },
        },
      },
      ads: {
        title: 'Annunci e privacy',
        items: {
          has: {
            question: 'Ci sono annunci?',
            answer: 'Solo se li accetti. Puoi cambiare in Impostazioni > Annunci.',
          },
          where: {
            question: 'Dove compaiono gli annunci?',
            answer: 'Nel menu iniziale, nelle statistiche e uscendo dalla schermata del risultato. Nessuno compare durante la partita.',
          },
          refuse: {
            question: 'Posso rifiutare gli annunci?',
            answer: 'Sì. Se rifiuti, l’app non avvia il servizio di annunci e il gioco funziona normalmente.',
          },
          change: {
            question: 'Come cambio la scelta sugli annunci?',
            answer: 'In Impostazioni, alla voce Annunci.',
          },
          account: {
            question: 'Serve un account?',
            answer: 'No. L’app non prevede registrazione né accesso.',
          },
        },
      },
      help: {
        title: 'Assistenza',
        items: {
          report: {
            question: 'Come segnalo un problema?',
            answer: 'Scrivi all’assistenza con il modello del dispositivo, la versione di Android, la versione dell’app e cosa è successo.',
          },
          version: {
            question: 'Dove vedo la versione dell’app?',
            answer: 'In Impostazioni, nella sezione Informazioni.',
          },
        },
      },
    },
  },
  support: {
    title: 'Assistenza',
    intro: 'Prima di scrivere, controlla se la risposta è già nelle domande frequenti.',
    faqLink: 'Vedi le domande frequenti',
    includeTitle: 'Da includere nel messaggio',
    include: [
      'Il modello del dispositivo.',
      'La versione di Android.',
      'La versione dell’app (Impostazioni > Informazioni).',
      'Cosa hai fatto e cosa è successo.',
    ],
    button: 'Scrivi all’assistenza',
    subject: 'Assistenza Damas Evolution',
  },
  notFound: {
    title: 'Pagina non trovata',
    home: 'Pagina iniziale',
    faq: 'Domande',
  },
};
