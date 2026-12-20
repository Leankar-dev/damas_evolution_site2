import type { Dictionary } from './pt-br';

export const es: Dictionary = {
  meta: {
    home: {
      title: 'Damas Evolution: damas brasileñas en tu móvil',
      description: 'Damas brasileñas para Android, gratis: juega contra la IA en tres niveles o entre dos en el mismo dispositivo. Practica las reglas en la web.',
    },
    rules: {
      title: 'Reglas de las damas brasileñas | Damas Evolution',
      description: 'Cómo se juega a las damas brasileñas: movimiento, captura obligatoria, ley de la mayoría, coronación, dama voladora, victoria y empate.',
    },
    faq: {
      title: 'Preguntas frecuentes | Damas Evolution',
      description: 'Respuestas sobre Damas Evolution: requisitos, reglas, niveles de la IA, tablero 2D y 3D, estadísticas, idiomas, anuncios y privacidad.',
    },
    support: {
      title: 'Soporte | Damas Evolution',
      description: 'Escribe por correo al soporte de Damas Evolution. Incluye el dispositivo, la versión de Android, la versión de la app y lo que pasó.',
    },
  },
  a11y: {
    skipToContent: 'Saltar al contenido',
    appHome: 'Damas Evolution, página de inicio',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    mainNav: 'Navegación principal',
    footerNav: 'Enlaces del pie de página',
    opensInNewTab: 'se abre en una pestaña nueva',
  },
  nav: {
    rules: 'Reglas',
    trainer: 'Práctica',
    faq: 'FAQ',
    support: 'Soporte',
    privacy: 'Política de privacidad',
  },
  header: {
    download: 'Descargar',
    languageButton: 'ES, idioma: español',
    themeCurrent: 'Tema: {choice}',
    themeAuto: 'Automático',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
  },
  footer: {
    language: 'Idioma',
    contact: 'Correo de soporte:',
    madeWith: 'Hecho con {heart} y Flutter',
    heartLabel: 'amor',
    trademark: 'Google Play y el logotipo de Google Play son marcas de Google LLC.',
  },
  common: {
    badgeAlt: 'Disponible en Google Play',
    figure: 'Figura',
    diagram: 'Diagrama',
    screensInPortuguese: 'Las pantallas y el vídeo están en portugués.',
    ctaTitle: 'Descarga la app',
    ctaText: 'Gratis, con anuncios, para Android 7.0 o posterior.',
    index: 'Índice',
  },
  hero: {
    title: 'Damas brasileñas en tu móvil',
    lead: 'Contra la IA en tres niveles o contra otra persona en el mismo dispositivo.',
    tryRules: 'Prueba las reglas',
  },
  trainer: {
    title: 'Practica las reglas',
    intro: 'Seis posiciones cortas. En cada una, haz la jugada que permiten las reglas.',
    steps: 'Posiciones',
    stepLabel: 'Posición {number} de {total}',
    board: 'Tablero de práctica',
    turn: 'Juegan las rojas. Haz tu jugada.',
    hint: 'Pista',
    restart: 'Reiniciar',
    next: 'Siguiente',
    hintPieces: 'Las fichas con anillo discontinuo tienen que capturar.',
    hintQuiet: 'No hay captura: sirve cualquier ficha que pueda moverse.',
    hintTargets: 'Las casillas con un anillo pequeño son los destinos.',
    continueTitle: 'La captura continúa',
    continueText: 'Sigue con la misma ficha. Las capturadas salen al final de la jugada.',
    rejected: {
      captureRequired: {
        title: 'Hay una captura obligatoria',
        text: 'Si se puede capturar, hay que capturar.',
      },
      longerCaptureExists: {
        title: 'Otro camino captura más fichas',
        text: 'Hay que elegir el camino que captura más.',
      },
      backwardMove: {
        title: 'La ficha no retrocede',
        text: 'Hacia atrás, solo capturando.',
      },
      unreachable: {
        title: 'La ficha no llega a esa casilla',
        text: 'Elige una casilla libre en diagonal.',
      },
    },
    scenes: {
      step: {
        title: 'Avanzar',
        answer: 'La ficha avanza una casilla en diagonal: c3 va a b4 o d4, g3 va a f4 o h4.',
      },
      capture: {
        title: 'Captura obligatoria',
        answer: 'c3 captura d4 y llega a e5. Si hay captura, no hay jugada simple.',
      },
      chain: {
        title: 'Cadena y captura hacia atrás',
        answer: 'De c3 a e5 y después a g3. El segundo salto fue hacia atrás, y las dos fichas salen al final de la jugada.',
      },
      majority: {
        title: 'Ley de la mayoría',
        answer: 'c3, e5, c7 captura dos fichas. El otro camino capturaría solo una.',
      },
      promotion: {
        title: 'Coronación',
        answer: 'c7 va a b8 o d8 y se convierte en dama: la ficha que termina la jugada en la última fila se corona.',
      },
      flyingKing: {
        title: 'Dama voladora',
        answer: 'La dama de a1 captura d4 a distancia y cae en e5, f6, g7 o h8.',
      },
    },
    right: 'Jugada correcta',
    finishedTitle: 'Has resuelto las seis',
    finishedText: 'Ahora juega una partida en la app.',
    seeRule: 'Ver la regla',
  },
  board: {
    squareEmpty: '{square}, vacía',
    redMan: '{square}, ficha roja',
    blueMan: '{square}, ficha azul',
    redKing: '{square}, dama roja',
    blueKing: '{square}, dama azul',
    selected: 'seleccionada',
    mustCapture: 'debe capturar',
    target: 'destino',
    taken: 'capturada',
    refused: 'jugada rechazada',
    hop: 'salto {number}',
    king: 'dama',
    position: 'Rojas en {red}. Azules en {blue}.',
  },
  features: {
    title: 'El juego',
    aiTitle: 'Contra la IA, en tres niveles',
    aiText: 'Elige Fácil, Medio o Difícil antes de cada partida. Empiezas tú, con las fichas rojas.',
    twoTitle: 'Dos jugadores, un dispositivo',
    twoText: 'Las dos personas se turnan en la misma pantalla. El juego no necesita internet.',
    viewsTitle: '2D o 3D',
    viewsText: 'El tablero empieza en 2D. En Configuración puedes cambiar al 3D.',
    statsTitle: 'Estadísticas',
    statsText: 'Partidas, victorias, rachas y el historial reciente. El porcentaje de victorias y las rachas cuentan las partidas contra la IA.',
  },
  rules: {
    title: 'Las reglas en resumen',
    capture: 'Capturar es obligatorio.',
    backward: 'La ficha también captura hacia atrás.',
    majority: 'Si hay varios caminos, vale el que captura más fichas.',
    king: 'La dama avanza y captura a distancia, en diagonal.',
    caption: 'Juegan las rojas. El camino c3, e5, c7 captura dos fichas; el otro, solo una.',
    more: 'Ver todas las reglas',
    pageTitle: 'Reglas de las damas brasileñas',
    intro: 'Así se juega en Damas Evolution. Los diagramas se comprueban con un motor que tiene las mismas reglas que la app.',
    practice: 'Practicar las reglas',
    sections: {
      board: {
        title: 'Tablero, fichas y quién empieza',
        text: [
          'El tablero tiene 8×8 casillas y solo se usan las oscuras. La casilla de la esquina inferior izquierda es oscura.',
          'Cada bando empieza con 12 fichas. Empiezan las rojas.',
          'En la barra de turno, la app llama a los bandos “Claras” (rojas) y “Oscuras” (azules). En el resultado, “rojas” y “azules”.',
        ],
        caption: 'Posición inicial.',
      },
      movement: {
        title: 'Movimiento',
        text: [
          'La ficha avanza una casilla en diagonal, siempre hacia delante, a una casilla libre.',
        ],
        caption: 'La ficha de c3 puede ir a b4 o d4.',
      },
      capture: {
        title: 'Captura',
        text: [
          'Capturar es obligatorio: si hay captura, no hay jugada simple.',
          'La ficha salta la ficha rival vecina y cae en la casilla libre que hay justo detrás, hacia delante o hacia atrás.',
          'Si la misma ficha puede capturar otra vez tras el salto, la jugada continúa. Las capturadas salen al final de la jugada, y ninguna se salta dos veces.',
        ],
        caption: 'c3 salta d4, llega a e5 y salta f4 hacia atrás, hasta g3.',
      },
      majority: {
        title: 'Ley de la mayoría',
        text: [
          'Si hay varios caminos, vale el que captura más fichas.',
          'Cuenta la cantidad: la dama no vale más que la ficha. Si dos caminos capturan lo mismo, tú eliges.',
        ],
      },
      promotion: {
        title: 'Coronación',
        text: [
          'La ficha que termina la jugada en la última fila se convierte en dama.',
          'Si solo pasa por esa fila en mitad de una cadena, sigue siendo ficha.',
        ],
        caption: 'b6 salta c7, pasa por d8 y salta e7 hasta f6. No se corona.',
      },
      flyingKing: {
        title: 'Dama voladora',
        text: [
          'La dama avanza todas las casillas libres que quiera, en las cuatro diagonales.',
          'Captura a distancia y cae en cualquier casilla libre detrás de la ficha capturada, siempre que así capture el máximo.',
        ],
        caption: 'La dama de a1 captura d4 y puede caer en e5, f6, g7 o h8.',
      },
      win: {
        title: 'Victoria',
        text: [
          'Gana quien deja al rival sin jugada: sin fichas o con todas bloqueadas.',
        ],
        caption: 'Juegan las azules. La ficha de h8 no tiene adónde ir: ganan las rojas.',
      },
      draws: {
        title: 'Empate',
        text: [
          'El empate es automático; no se puede proponer. Hay tres casos.',
        ],
        caption: 'Dama contra dama: empate si nadie gana en 2 jugadas de cada jugador.',
      },
    },
    cases: [
      'Sin avance: 20 jugadas de cada jugador sin capturas y sin mover ninguna ficha.',
      'Repetición: la misma posición, con el mismo jugador al turno, por tercera vez. No tiene que ser seguida.',
      'Final corto: uno de los finales de la tabla que no se decide en el plazo.',
    ],
    tableEnding: 'Final',
    tableLimit: 'Plazo, en jugadas de cada jugador',
    endings: [
      'Dama contra dama',
      '2 damas contra 1 dama',
      'Dama y ficha contra dama',
      'Dama y ficha contra dama y ficha',
      '2 damas contra 2 damas',
      '3 fichas, con al menos 1 dama, contra una dama sola en la gran diagonal',
    ],
    endingsNote: 'La cuenta empieza cuando aparece el final y se reinicia si cambia el tipo de final, por ejemplo cuando la dama sola sale de la gran diagonal.',
  },
  privacy: {
    title: 'Privacidad en la app',
    account: 'No hace falta registrarse.',
    history: 'El historial se queda en el dispositivo; la copia de seguridad de Android puede incluirlo.',
    ads: 'Solo hay anuncios si los aceptas, y puedes cambiarlo en Configuración > Anuncios.',
    internet: 'El juego no necesita internet; la usan los anuncios.',
    link: 'Leer la política de privacidad',
  },
  gallery: {
    title: 'Pantallas de la app',
    region: 'Galería de pantallas, desliza hacia los lados',
    screens: {
      home: {
        alt: 'Menú inicial de la app con los botones Jugador vs Jugador y Jugador vs IA.',
        caption: 'Menú inicial.',
      },
      difficulty: {
        alt: 'Pantalla de dificultad con las opciones Fácil, Medio y Difícil.',
        caption: 'Elección del nivel.',
      },
      game2d: {
        alt: 'Partida en el tablero 2D, con una ficha roja seleccionada y el destino marcado.',
        caption: 'Partida en 2D.',
      },
      game3d: {
        alt: 'Partida en el tablero 3D en perspectiva, sobre un fondo de estrellas.',
        caption: 'Partida en 3D.',
      },
      twoPlayers: {
        alt: 'Partida entre dos personas en el tablero 2D, con dos destinos marcados.',
        caption: 'Jugador contra jugador.',
      },
      twoPlayers3d: {
        alt: 'Partida entre dos personas en el tablero 3D.',
        caption: 'Dos jugadores, en 3D.',
      },
      victory: {
        alt: 'Pantalla de fin de partida con el mensaje de victoria y el total de movimientos.',
        caption: 'Fin de la partida.',
      },
      statistics: {
        alt: 'Pantalla de estadísticas con partidas, porcentaje de victorias, victorias y rachas.',
        caption: 'Estadísticas.',
      },
      history: {
        alt: 'Resultados por dificultad, partidas recientes y el botón para borrar el historial.',
        caption: 'Historial.',
      },
      settings: {
        alt: 'Configuración con idioma, sonido, tablero 3D y anuncios.',
        caption: 'Configuración.',
      },
      language: {
        alt: 'Elección del idioma entre portugués, inglés, español, francés e italiano.',
        caption: 'Idiomas.',
      },
    },
  },
  video: {
    title: 'Vídeo',
    name: 'Damas Evolution: vídeo de presentación',
    description: 'Vídeo de 74 segundos sobre los modos de juego, las reglas, el tablero 3D y las estadísticas.',
    transcript: 'Leer la transcripción',
    note: 'Sin narración: solo música y efectos. Abajo está lo que aparece en pantalla.',
    download: 'Descargar el vídeo',
    lines: [
      'Una jugada. Tres capturas.',
      'Damas Evolution. Desafía tu estrategia.',
      'Jugador vs IA. Elige tu reto: Fácil, Medio, Difícil.',
      'Jugador vs Jugador. Reta a un amigo: dos jugadores en el mismo dispositivo.',
      'Reglas brasileñas. Captura obligatoria: la ficha que puede capturar tiene que capturar. Capturas en cadena: varias fichas en una sola jugada, y la ficha se corona. Damas voladoras: cruzan el tablero y capturan a distancia.',
      'Tablero 3D. De 2D a 3D con un toque. Prueba la partida en 3D.',
      'Vence a la IA. Piensa. Captura. Gana.',
      'Estadísticas. Sigue tu evolución: victorias, rachas y el historial de tus partidas.',
      '5 idiomas. Juega en tu idioma: Português, English, Español, Français, Italiano.',
      'Instala ahora. Disponible en Google Play. Busca “Damas Evolution”. leankar.dev',
    ],
  },
  requirements: {
    title: 'Requisitos',
    android: {
      term: 'Android',
      value: '7.0 o posterior',
    },
    price: {
      term: 'Precio',
      value: 'gratis, con anuncios; sin compras en la app',
    },
    languages: {
      term: 'Idiomas',
      value: 'portugués, inglés, español, francés e italiano',
    },
    internet: {
      term: 'Internet',
      value: 'no hace falta para jugar',
    },
    permissions: {
      term: 'Permisos',
      value: 'ninguno pide autorización',
    },
  },
  about: {
    title: 'Quién lo hace',
    story: 'Soy Leankar.dev, desarrollador móvil. Hago apps para Android con Flutter y las publico en Google Play. En Damas Evolution, la idea es abrir, elegir contra quién jugar y empezar.',
    invite: '¿Has visto un error, tienes una idea o quieres hablar de damas? Escríbeme.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    quickTitle: 'Preguntas rápidas',
    more: 'Ver todas las preguntas',
    categories: {
      install: {
        title: 'Instalación',
        items: {
          android: {
            question: '¿Qué Android necesito?',
            answer: 'Android 7.0 o posterior.',
          },
          price: {
            question: '¿Es gratis?',
            answer: 'Sí. Es gratis y no tiene compras en la app. Hay anuncios si los aceptas.',
          },
          internet: {
            question: '¿Necesita internet?',
            answer: 'El juego no. La conexión la usan los anuncios.',
          },
        },
      },
      gameRules: {
        title: 'Reglas',
        items: {
          mandatory: {
            question: '¿La captura es obligatoria?',
            answer: 'Sí. Si hay captura, no hay jugada simple.',
          },
          paths: {
            question: 'Con dos caminos de captura, ¿cuál elijo?',
            answer: 'El que captura más fichas. Si capturan lo mismo, tú eliges.',
          },
          backward: {
            question: '¿La ficha captura hacia atrás?',
            answer: 'Sí. Para avanzar, solo hacia delante; para capturar, en las cuatro diagonales.',
          },
          king: {
            question: '¿Cuándo se corona la ficha?',
            answer: 'Cuando la jugada termina en la última fila.',
          },
          draw: {
            question: '¿Cuándo hay empate?',
            answer: 'Tras 20 jugadas de cada jugador sin capturas ni mover fichas, a la tercera repetición de la posición o en un final corto que supera el plazo.',
          },
        },
      },
      modes: {
        title: 'Modos e IA',
        items: {
          two: {
            question: '¿Pueden jugar dos personas?',
            answer: 'Sí, dos personas en el mismo dispositivo.',
          },
          levels: {
            question: '¿Qué niveles hay?',
            answer: 'Fácil, Medio y Difícil, que se eligen antes de la partida.',
          },
          first: {
            question: '¿Quién empieza?',
            answer: 'Las rojas. Contra la IA, juegas con las rojas.',
          },
          abandoned: {
            question: '¿Se guarda una partida abandonada?',
            answer: 'No. Se descarta.',
          },
        },
      },
      views: {
        title: 'Tablero',
        items: {
          switch: {
            question: '¿Cómo cambio entre 2D y 3D?',
            answer: 'En Configuración, activa o desactiva “Tablero 3D”.',
          },
        },
      },
      stats: {
        title: 'Estadísticas',
        items: {
          recorded: {
            question: '¿Qué se registra?',
            answer: 'Partidas, victorias, tasa de victorias, promedio de jugadas, racha actual y mejor, cifras por modo y dificultad y las 10 partidas recientes.',
          },
          twoPlayers: {
            question: '¿Las partidas entre dos cuentan en la tasa de victorias?',
            answer: 'No. Las victorias, la tasa y las rachas cuentan solo las partidas contra la IA.',
          },
          clear: {
            question: '¿Cómo borro el historial?',
            answer: 'En Estadísticas, toca “Borrar historial”. No se puede deshacer.',
          },
        },
      },
      languages: {
        title: 'Idiomas',
        items: {
          available: {
            question: '¿En qué idiomas está la app?',
            answer: 'Portugués, inglés, español, francés e italiano.',
          },
          change: {
            question: '¿Cómo cambio el idioma?',
            answer: 'En Configuración > Idioma. Por defecto, la app sigue el idioma del dispositivo.',
          },
        },
      },
      ads: {
        title: 'Anuncios y privacidad',
        items: {
          has: {
            question: '¿Tiene anuncios?',
            answer: 'Solo si los aceptas. Puedes cambiarlo en Configuración > Anuncios.',
          },
          where: {
            question: '¿Dónde aparecen los anuncios?',
            answer: 'En el menú inicial, en las estadísticas y al salir de la pantalla de resultado. Ninguno aparece durante la partida.',
          },
          refuse: {
            question: '¿Puedo rechazar los anuncios?',
            answer: 'Sí. Si los rechazas, la app no inicia el servicio de anuncios y el juego funciona con normalidad.',
          },
          change: {
            question: '¿Cómo cambio mi elección sobre los anuncios?',
            answer: 'En Configuración, en la opción Anuncios.',
          },
          account: {
            question: '¿Necesito una cuenta?',
            answer: 'No. La app no tiene registro ni inicio de sesión.',
          },
        },
      },
      help: {
        title: 'Soporte',
        items: {
          report: {
            question: '¿Cómo informo de un problema?',
            answer: 'Escribe a soporte con el modelo del dispositivo, la versión de Android, la versión de la app y lo que pasó.',
          },
          version: {
            question: '¿Dónde veo la versión de la app?',
            answer: 'En Configuración, en la sección Acerca de.',
          },
        },
      },
    },
  },
  support: {
    title: 'Soporte',
    intro: 'Antes de escribir, mira si la respuesta ya está en las preguntas frecuentes.',
    faqLink: 'Ver las preguntas frecuentes',
    includeTitle: 'Incluye en el mensaje',
    include: [
      'El modelo del dispositivo.',
      'La versión de Android.',
      'La versión de la app (Configuración > Acerca de).',
      'Qué hiciste y qué pasó.',
    ],
    button: 'Escribir a soporte',
    subject: 'Soporte de Damas Evolution',
  },
  notFound: {
    title: 'Página no encontrada',
    home: 'Inicio',
    faq: 'Preguntas',
  },
};
