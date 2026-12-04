(() => {
  "use strict";

  const QUESTION_DURATION_MS = 15000;
  const BASE_POINTS = 100;
  const STREAK_BONUS = 20;

  const UI_TEXT = {
    es: {
      topBarAria: "Barra superior",
      langSwitchAria: "Selector de idioma",
      soundOnLabel: "Sonido: ON",
      soundOffLabel: "Sonido: OFF",
      soundMuteAria: "Desactivar efectos de sonido",
      soundUnmuteAria: "Activar efectos de sonido",
      soundTitle: "Encender o apagar efectos de sonido",
      heroBadge: "High School · Idioms & Vocabulario Académico",
      heroSubtitle:
        "Pon a prueba tu dominio bilingüe con 12 desafíos cronometrados de expresiones idiomáticas y vocabulario académico avanzado.",
      rulesAria: "Reglas del juego",
      chipQuestions: "🎯 12 preguntas",
      chipTimer: "⏱️ 15 segundos por pregunta",
      chipStreak: "🔥 Contador de rachas",
      modeSectionLabel: "Selecciona la dirección del reto",
      modeEnTitle: "Inglés a Español",
      modeEnDesc:
        "Analiza idioms y términos académicos en inglés y elige su equivalente preciso en español.",
      modeEsTitle: "Español a Inglés",
      modeEsDesc:
        "Interpreta expresiones y vocabulario formal en español para seleccionar su versión exacta en inglés.",
      modeCta: "Comenzar reto →",
      kbPrefix: "Atajos de teclado:",
      kbMiddle: "para elegir opción ·",
      kbSuffix: "para continuar",
      quizAria: "Arena de preguntas",
      streakLabel: "Racha:",
      scoreLabel: "Puntaje:",
      abortTitle: "Volver al menú inicial",
      timerLabel: "Tiempo",
      timerAria: "Temporizador de pregunta",
      optionsAria: "Opciones de respuesta",
      catIdiom: "Idiom",
      catVocab: "Vocabulario Académico",
      hintToEs: "Traduce al español",
      hintToEn: "Traduce al inglés",
      nextQuestion: "Siguiente pregunta →",
      seeFinalScore: "Ver puntaje final →",
      correctFeedback: (pts) => `✓ ¡Correcto! +${pts} pts`,
      wrongFeedback: (ans) => `✕ Incorrecto · Respuesta: ${ans}`,
      timeoutFeedback: (ans) => `⏱️ ¡Tiempo agotado! · Respuesta: ${ans}`,
      resultsHeading: "¡Arena completada!",
      modePlayedEnToEs: "Modo jugado: Inglés → Español",
      modePlayedEsToEn: "Modo jugado: Español → Inglés",
      statAccuracy: "Aciertos",
      statPercent: (pct) => `${pct}% de precisión`,
      statScore: "Puntaje final",
      statScoreSub: "Incluye bonus por racha",
      statBestStreak: "Mejor racha",
      statStreakSub: "Respuestas seguidas",
      restartBtn: "↻ Reiniciar juego",
      changeModeBtn: "⇄ Cambiar dirección"
    },
    en: {
      topBarAria: "Top bar",
      langSwitchAria: "Language selector",
      soundOnLabel: "Sound: ON",
      soundOffLabel: "Sound: OFF",
      soundMuteAria: "Mute sound effects",
      soundUnmuteAria: "Enable sound effects",
      soundTitle: "Toggle sound effects on or off",
      heroBadge: "High School · Idioms & Academic Vocabulary",
      heroSubtitle:
        "Test your bilingual mastery with 12 timed challenges featuring idiomatic expressions and advanced academic vocabulary.",
      rulesAria: "Game rules",
      chipQuestions: "🎯 12 questions",
      chipTimer: "⏱️ 15 seconds per question",
      chipStreak: "🔥 Streak counter",
      modeSectionLabel: "Select challenge direction",
      modeEnTitle: "English to Spanish",
      modeEnDesc:
        "Analyze English idioms and academic terms and choose their accurate Spanish equivalent.",
      modeEsTitle: "Spanish to English",
      modeEsDesc:
        "Interpret Spanish expressions and formal vocabulary to pick their exact English counterpart.",
      modeCta: "Start challenge →",
      kbPrefix: "Keyboard shortcuts:",
      kbMiddle: "to select an option ·",
      kbSuffix: "to continue",
      quizAria: "Quiz arena",
      streakLabel: "Streak:",
      scoreLabel: "Score:",
      abortTitle: "Return to start menu",
      timerLabel: "Time",
      timerAria: "Question timer",
      optionsAria: "Answer options",
      catIdiom: "Idiom",
      catVocab: "Academic Vocabulary",
      hintToEs: "Translate to Spanish",
      hintToEn: "Translate to English",
      nextQuestion: "Next question →",
      seeFinalScore: "See final score →",
      correctFeedback: (pts) => `✓ Correct! +${pts} pts`,
      wrongFeedback: (ans) => `✕ Incorrect · Answer: ${ans}`,
      timeoutFeedback: (ans) => `⏱️ Time's up! · Answer: ${ans}`,
      resultsHeading: "Arena Complete!",
      modePlayedEnToEs: "Mode played: English → Spanish",
      modePlayedEsToEn: "Mode played: Spanish → English",
      statAccuracy: "Accuracy",
      statPercent: (pct) => `${pct}% accuracy`,
      statScore: "Final Score",
      statScoreSub: "Includes streak bonus",
      statBestStreak: "Best Streak",
      statStreakSub: "Consecutive answers",
      restartBtn: "↻ Play again",
      changeModeBtn: "⇄ Switch direction"
    }
  };

  /**
   * 12 curated High School questions:
   * 6 idioms + 6 advanced academic vocabulary items,
   * each authored specifically for both EN -> ES and ES -> EN modes.
   */
  const QUESTIONS = [
    {
      id: 1,
      category: "Idiom",
      enToEs: {
        prompt: "Break the ice",
        context: "Context: \"Our debate coach told a quick joke to break the ice before the tournament.\"",
        options: [
          "Romper el hielo",
          "Echar leña al fuego",
          "Tirar la toalla",
          "Dar en el clavo"
        ],
        correct: "Romper el hielo",
        explanation: "\"Break the ice\" significa iniciar una conversación o aliviar la tensión inicial en un grupo.",
        explanationEn: "\"Break the ice\" means starting a conversation or easing initial tension in a group."
      },
      esToEn: {
        prompt: "Romper el hielo",
        context: "Contexto: \"El profesor propuso una dinámica breve para romper el hielo el primer día de clase.\"",
        options: [
          "Break the ice",
          "Bite the bullet",
          "Burn the midnight oil",
          "Miss the boat"
        ],
        correct: "Break the ice",
        explanation: "\"Break the ice\" es el idiom exacto para describir cómo se supera la timidez o tensión inicial.",
        explanationEn: "\"Break the ice\" is the exact idiom for overcoming initial awkwardness or tension."
      }
    },
    {
      id: 2,
      category: "Idiom",
      enToEs: {
        prompt: "Hit the nail on the head",
        context: "Context: \"Maya hit the nail on the head when she identified the thesis flaw in the essay.\"",
        options: [
          "Dar en el clavo",
          "Andarse por las ramas",
          "Costar un ojo de la cara",
          "Llover sobre mojado"
        ],
        correct: "Dar en el clavo",
        explanation: "\"Hit the nail on the head\" equivale a acertar exactamente con el punto clave o la solución.",
        explanationEn: "\"Hit the nail on the head\" means identifying the exact key point or solution."
      },
      esToEn: {
        prompt: "Dar en el clavo",
        context: "Contexto: \"Con esa hipótesis científica, diste en el clavo.\"",
        options: [
          "Hit the nail on the head",
          "Let the cat out of the bag",
          "Beat around the bush",
          "Cut corners"
        ],
        correct: "Hit the nail on the head",
        explanation: "\"Hit the nail on the head\" expresa acertar con total precisión en una observación o diagnóstico.",
        explanationEn: "\"Hit the nail on the head\" expresses being completely accurate about an observation or diagnosis."
      }
    },
    {
      id: 3,
      category: "Idiom",
      enToEs: {
        prompt: "Once in a blue moon",
        context: "Context: \"We get a snow day in this city once in a blue moon.\"",
        options: [
          "Muy rara vez",
          "Todos los días sin falta",
          "De la noche a la mañana",
          "A primera vista"
        ],
        correct: "Muy rara vez",
        explanation: "\"Once in a blue moon\" describe algo que ocurre muy de vez en cuando o casi nunca.",
        explanationEn: "\"Once in a blue moon\" describes something that happens very rarely or almost never."
      },
      esToEn: {
        prompt: "Muy rara vez (de pascuas a ramos)",
        context: "Contexto: \"Ese eclipse tan nítido se observa muy rara vez desde nuestra región.\"",
        options: [
          "Once in a blue moon",
          "Under the weather",
          "Piece of cake",
          "On the same page"
        ],
        correct: "Once in a blue moon",
        explanation: "\"Once in a blue moon\" es la expresión idiomática estándar para eventos muy poco frecuentes.",
        explanationEn: "\"Once in a blue moon\" is the standard idiom for very infrequent events."
      }
    },
    {
      id: 4,
      category: "Idiom",
      enToEs: {
        prompt: "Burn the midnight oil",
        context: "Context: \"Students often burn the midnight oil before AP final exams.\"",
        options: [
          "Trasnochar estudiando o trabajando",
          "Gastar dinero innecesariamente",
          "Posponer una tarea difícil",
          "Perder la paciencia rápido"
        ],
        correct: "Trasnochar estudiando o trabajando",
        explanation: "\"Burn the midnight oil\" alude a quedarse despierto hasta tarde estudiando o trabajando con esfuerzo.",
        explanationEn: "\"Burn the midnight oil\" refers to staying up late at night studying or working hard."
      },
      esToEn: {
        prompt: "Trasnochar trabajando o estudiando",
        context: "Contexto: \"El equipo de robótica tuvo que trasnochar trabajando para terminar el prototipo.\"",
        options: [
          "Burn the midnight oil",
          "Jump on the bandwagon",
          "Spill the beans",
          "Pull someone's leg"
        ],
        correct: "Burn the midnight oil",
        explanation: "\"Burn the midnight oil\" viene de usar lámparas de aceite hasta medianoche para seguir trabajando.",
        explanationEn: "\"Burn the midnight oil\" originates from burning oil lamps late into the night to keep working."
      }
    },
    {
      id: 5,
      category: "Idiom",
      enToEs: {
        prompt: "Bite the bullet",
        context: "Context: \"Even though public speaking scares him, he decided to bite the bullet and present.\"",
        options: [
          "Afrontar una situación difícil con valentía",
          "Evitar un conflicto a toda costa",
          "Revelar un secreto por accidente",
          "Cambiar de opinión repentinamente"
        ],
        correct: "Afrontar una situación difícil con valentía",
        explanation: "\"Bite the bullet\" significa armarse de valor y enfrentar algo inevitable o incómodo.",
        explanationEn: "\"Bite the bullet\" means summoning courage to face something difficult or unavoidable."
      },
      esToEn: {
        prompt: "Hacer de tripas corazón / Afrontar lo difícil",
        context: "Contexto: \"No queda otra opción: hay que afrontar el examen oral con determinación.\"",
        options: [
          "Bite the bullet",
          "Call it a day",
          "Sit on the fence",
          "Break a leg"
        ],
        correct: "Bite the bullet",
        explanation: "\"Bite the bullet\" transmite aceptar y encarar con entereza una tarea difícil o desagradable.",
        explanationEn: "\"Bite the bullet\" conveys accepting and facing an unpleasant or tough task with resolve."
      }
    },
    {
      id: 6,
      category: "Idiom",
      enToEs: {
        prompt: "The ball is in your court",
        context: "Context: \"I've sent my section of the lab report; now the ball is in your court.\"",
        options: [
          "Ahora te toca actuar o decidir",
          "El proyecto quedó cancelado",
          "Todo salió según lo planeado",
          "Nadie asumió la responsabilidad"
        ],
        correct: "Ahora te toca actuar o decidir",
        explanation: "\"The ball is in your court\" indica que el siguiente paso o decisión depende de la otra persona.",
        explanationEn: "\"The ball is in your court\" means the next move or decision is up to the other person."
      },
      esToEn: {
        prompt: "La pelota está en tu tejado (es tu turno)",
        context: "Contexto: \"Ya enviamos la propuesta al comité; ahora la pelota está en su tejado.\"",
        options: [
          "The ball is in your court",
          "A blessing in disguise",
          "Get out of hand",
          "Hit the sack"
        ],
        correct: "The ball is in your court",
        explanation: "\"The ball is in your court\" proviene del tenis y señala quién debe responder o tomar la iniciativa.",
        explanationEn: "\"The ball is in your court\" comes from tennis and indicates whose turn it is to respond or act."
      }
    },
    {
      id: 7,
      category: "Vocabulario Académico",
      enToEs: {
        prompt: "Ubiquitous",
        context: "Context: \"Smartphones have become ubiquitous in modern high school classrooms.\"",
        options: [
          "Omnipresente / Ubicuo",
          "Obsoleto / Anticuado",
          "Imperceptible / Oculto",
          "Contradictorio / Opuesto"
        ],
        correct: "Omnipresente / Ubicuo",
        explanation: "\"Ubiquitous\" describe algo que parece estar presente en todas partes al mismo tiempo.",
        explanationEn: "\"Ubiquitous\" describes something that seems to be present everywhere at the same time."
      },
      esToEn: {
        prompt: "Omnipresente / Ubicuo",
        context: "Contexto: \"El uso de algoritmos de recomendación es omnipresente en las plataformas digitales.\"",
        options: [
          "Ubiquitous",
          "Ephemeral",
          "Clandestine",
          "Redundant"
        ],
        correct: "Ubiquitous",
        explanation: "\"Ubiquitous\" es el adjetivo académico preciso para algo presente en todo lugar simultáneamente.",
        explanationEn: "\"Ubiquitous\" is the precise academic adjective for something present everywhere simultaneously."
      }
    },
    {
      id: 8,
      category: "Vocabulario Académico",
      enToEs: {
        prompt: "Ephemeral",
        context: "Context: \"Social media trends are often ephemeral, fading within a few days.\"",
        options: [
          "Efímero / De corta duración",
          "Perpetuo / Duradero",
          "Riguroso / Estricto",
          "Indispensable / Esencial"
        ],
        correct: "Efímero / De corta duración",
        explanation: "\"Ephemeral\" se refiere a aquello que dura muy poco tiempo y desaparece pronto.",
        explanationEn: "\"Ephemeral\" refers to things that last for a very short time before fading away."
      },
      esToEn: {
        prompt: "Efímero / Pasajero",
        context: "Contexto: \"El éxito de esa moda fue efímero y no sobrevivió al trimestre.\"",
        options: [
          "Ephemeral",
          "Perpetual",
          "Inevitable",
          "Plausible"
        ],
        correct: "Ephemeral",
        explanation: "\"Ephemeral\" describe fenómenos breves o transitorios en ensayos literarios y científicos.",
        explanationEn: "\"Ephemeral\" describes brief or short-lived phenomena in literary and scientific essays."
      }
    },
    {
      id: 9,
      category: "Vocabulario Académico",
      enToEs: {
        prompt: "Mitigate",
        context: "Context: \"Urban trees help mitigate the impact of extreme summer heat.\"",
        options: [
          "Mitigar / Atenuar",
          "Agravar / Empeorar",
          "Fabricar / Inventar",
          "Aplazar / Postergar"
        ],
        correct: "Mitigar / Atenuar",
        explanation: "\"Mitigate\" significa hacer que algo dañino, severo o doloroso sea menos intenso.",
        explanationEn: "\"Mitigate\" means making something harmful, severe, or painful less intense."
      },
      esToEn: {
        prompt: "Mitigar / Atenuar",
        context: "Contexto: \"Las energías renovables ayudan a mitigar las emisiones de carbono.\"",
        options: [
          "Mitigate",
          "Exacerbate",
          "Disseminate",
          "Speculate"
        ],
        correct: "Mitigate",
        explanation: "\"Mitigate\" significa reducir la gravedad o el impacto negativo de un problema.",
        explanationEn: "\"Mitigate\" means reducing the severity or negative impact of a problem."
      }
    },
    {
      id: 10,
      category: "Vocabulario Académico",
      enToEs: {
        prompt: "Corroborate",
        context: "Context: \"New archaeological evidence helped corroborate the historian's claim.\"",
        options: [
          "Corroborar / Confirmar con pruebas",
          "Refutar / Contradecir",
          "Omitir / Pasar por alto",
          "Exagerar / Amplificar"
        ],
        correct: "Corroborar / Confirmar con pruebas",
        explanation: "\"Corroborate\" es respaldar o confirmar una afirmación mediante evidencia independiente.",
        explanationEn: "\"Corroborate\" means supporting or confirming a claim with independent evidence."
      },
      esToEn: {
        prompt: "Corroborar / Confirmar con evidencia",
        context: "Contexto: \"Tres experimentos independientes lograron corroborar los resultados iniciales.\"",
        options: [
          "Corroborate",
          "Refute",
          "Fabricate",
          "Undermine"
        ],
        correct: "Corroborate",
        explanation: "\"Corroborate\" es el verbo académico formal para validar una hipótesis o testimonio con datos.",
        explanationEn: "\"Corroborate\" is the formal academic verb for validating a hypothesis or account with data."
      }
    },
    {
      id: 11,
      category: "Vocabulario Académico",
      enToEs: {
        prompt: "Ambiguous",
        context: "Context: \"The essay prompt was ambiguous, leaving students unsure of the required format.\"",
        options: [
          "Ambiguo / Con múltiples interpretaciones",
          "Explícito / Totalmente claro",
          "Irrefutable / Indiscutible",
          "Sincrónico / Simultáneo"
        ],
        correct: "Ambiguo / Con múltiples interpretaciones",
        explanation: "\"Ambiguous\" indica falta de claridad porque una frase o dato puede entenderse de varias formas.",
        explanationEn: "\"Ambiguous\" indicates a lack of clarity because a phrase or statement can be interpreted in multiple ways."
      },
      esToEn: {
        prompt: "Ambiguo / Poco claro",
        context: "Contexto: \"Una redacción ambigua debilita la solidez de cualquier argumento jurídico.\"",
        options: [
          "Ambiguous",
          "Unanimous",
          "Coherent",
          "Empirical"
        ],
        correct: "Ambiguous",
        explanation: "\"Ambiguous\" señala que un enunciado admite más de una interpretación posible.",
        explanationEn: "\"Ambiguous\" signals that a statement allows more than one possible interpretation."
      }
    },
    {
      id: 12,
      category: "Vocabulario Académico",
      enToEs: {
        prompt: "Pragmatic",
        context: "Context: \"Facing a tight deadline, the team adopted a pragmatic approach to testing.\"",
        options: [
          "Pragmático / Práctico y realista",
          "Utópico / Puramente idealista",
          "Dogmático / Inflexible",
          "Arbitrario / Caprichoso"
        ],
        correct: "Pragmático / Práctico y realista",
        explanation: "\"Pragmatic\" describe un enfoque centrado en resultados reales y viables más que en teorías abstractas.",
        explanationEn: "\"Pragmatic\" describes an approach focused on realistic, practical results rather than abstract theories."
      },
      esToEn: {
        prompt: "Pragmático / Realista y práctico",
        context: "Contexto: \"Necesitamos una solución pragmática que funcione con el presupuesto escolar actual.\"",
        options: [
          "Pragmatic",
          "Abstract",
          "Dogmatic",
          "Volatile"
        ],
        correct: "Pragmatic",
        explanation: "\"Pragmatic\" califica decisiones basadas en la utilidad práctica y la viabilidad concreta.",
        explanationEn: "\"Pragmatic\" describes decisions grounded in practical usefulness and real-world feasibility."
      }
    }
  ];

  function shuffleArray(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function createGameState() {
    return {
      uiLang: "es",
      mode: "en-to-es",
      deck: [],
      currentIndex: 0,
      score: 0,
      correctCount: 0,
      streak: 0,
      bestStreak: 0,
      isLocked: false,
      lastOutcome: null,
      soundEnabled: true,
      timerId: null,
      deadline: 0
    };
  }

  function getQuestionPayload(question, mode) {
    return mode === "es-to-en" ? question.esToEn : question.enToEs;
  }

  function getExplanation(payload, uiLang) {
    return uiLang === "en" && payload.explanationEn ? payload.explanationEn : payload.explanation;
  }

  function getPerformanceTier(correctCount, total, uiLang = "es") {
    const ratio = total > 0 ? correctCount / total : 0;
    const isEn = uiLang === "en";
    if (ratio >= 0.9) {
      return {
        tier: isEn ? "Bilingual Master 🏆" : "Maestro Bilingüe 🏆",
        message: isEn
          ? "Outstanding command of idioms and academic vocabulary across both languages."
          : "Dominio sobresaliente de idioms y vocabulario académico en ambos idiomas."
      };
    }
    if (ratio >= 0.7) {
      return {
        tier: isEn ? "Advanced Strategist ⚡" : "Estratega Avanzado ⚡",
        message: isEn
          ? "Strong bilingual proficiency. A little more practice with nuanced idioms will take you to the top."
          : "Gran nivel bilingüe. Un poco más de práctica con las expresiones más sutiles y alcanzarás la cima."
      };
    }
    if (ratio >= 0.5) {
      return {
        tier: isEn ? "Rising Contender 🚀" : "Competidor en Ascenso 🚀",
        message: isEn
          ? "Solid starting point. Review each round's explanation to build longer streaks."
          : "Buen punto de partida. Repasa las explicaciones de cada turno para fortalecer tus rachas."
      };
    }
    return {
      tier: isEn ? "Bilingual Explorer 🌱" : "Explorador Bilingüe 🌱",
      message: isEn
        ? "Every round builds new vocabulary. Try again to beat your personal best!"
        : "Cada intento suma vocabulario nuevo. ¡Vuelve a intentarlo para superar tu marca!"
    };
  }

  // Expose testable helpers when running in non-DOM test environments (e.g., jsc)
  const exportedApi = {
    UI_TEXT,
    QUESTIONS,
    QUESTION_DURATION_MS,
    BASE_POINTS,
    STREAK_BONUS,
    shuffleArray,
    createGameState,
    getQuestionPayload,
    getExplanation,
    getPerformanceTier
  };

  if (typeof globalThis !== "undefined") {
    globalThis.BolivarArenaCore = exportedApi;
  }

  if (typeof document === "undefined") {
    return;
  }

  const state = createGameState();

  const els = {
    topBar: document.getElementById("top-bar"),
    langSwitch: document.getElementById("lang-switch"),
    langButtons: document.querySelectorAll(".lang-btn"),
    startScreen: document.getElementById("start-screen"),
    quizScreen: document.getElementById("quiz-screen"),
    resultsScreen: document.getElementById("results-screen"),
    heroBadge: document.getElementById("hero-badge"),
    heroSubtitle: document.getElementById("hero-subtitle"),
    featureChips: document.getElementById("feature-chips"),
    chipQuestions: document.getElementById("chip-questions"),
    chipTimer: document.getElementById("chip-timer"),
    chipStreak: document.getElementById("chip-streak"),
    modeSectionLabel: document.getElementById("mode-section-label"),
    modeEnTitle: document.getElementById("mode-en-title"),
    modeEnDesc: document.getElementById("mode-en-desc"),
    modeEnCta: document.getElementById("mode-en-cta"),
    modeEsTitle: document.getElementById("mode-es-title"),
    modeEsDesc: document.getElementById("mode-es-desc"),
    modeEsCta: document.getElementById("mode-es-cta"),
    kbPrefix: document.getElementById("kb-prefix"),
    kbMiddle: document.getElementById("kb-middle"),
    kbSuffix: document.getElementById("kb-suffix"),
    modeButtons: document.querySelectorAll(".mode-card"),
    hudMode: document.getElementById("hud-mode"),
    hudProgress: document.getElementById("hud-progress"),
    hudStreakBox: document.getElementById("hud-streak-box"),
    hudStreakLabel: document.getElementById("hud-streak-label"),
    hudStreak: document.getElementById("hud-streak"),
    hudScoreLabel: document.getElementById("hud-score-label"),
    hudScore: document.getElementById("hud-score"),
    soundToggle: document.getElementById("sound-toggle"),
    soundLabel: document.getElementById("sound-label"),
    abortBtn: document.getElementById("abort-btn"),
    timerWrap: document.getElementById("timer-wrap"),
    timerLabel: document.getElementById("timer-label"),
    timerFill: document.getElementById("timer-fill"),
    timerText: document.getElementById("timer-text"),
    questionCategory: document.getElementById("question-category"),
    questionDirectionHint: document.getElementById("question-direction-hint"),
    questionPrompt: document.getElementById("question-prompt"),
    questionContext: document.getElementById("question-context"),
    optionsGrid: document.getElementById("options-grid"),
    feedbackBox: document.getElementById("feedback-box"),
    feedbackTitle: document.getElementById("feedback-title"),
    feedbackExplanation: document.getElementById("feedback-explanation"),
    nextBtn: document.getElementById("next-btn"),
    resultsHeading: document.getElementById("results-heading"),
    resultTier: document.getElementById("result-tier"),
    resultMode: document.getElementById("result-mode"),
    statLabelAccuracy: document.getElementById("stat-label-accuracy"),
    resultAccuracy: document.getElementById("result-accuracy"),
    resultPercent: document.getElementById("result-percent"),
    statLabelScore: document.getElementById("stat-label-score"),
    resultScore: document.getElementById("result-score"),
    statSubScore: document.getElementById("stat-sub-score"),
    statLabelStreak: document.getElementById("stat-label-streak"),
    resultBestStreak: document.getElementById("result-best-streak"),
    statSubStreak: document.getElementById("stat-sub-streak"),
    resultMessage: document.getElementById("result-message"),
    restartSameBtn: document.getElementById("restart-same-btn"),
    changeModeBtn: document.getElementById("change-mode-btn")
  };

  let audioCtx = null;

  function getAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function scheduleNote(ctx, { freq, endFreq, type = "sine", startOffset = 0, duration = 0.16, peakGain = 0.08 }) {
    const startTime = ctx.currentTime + startOffset;
    const endTime = startTime + duration;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, endTime);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, endTime);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(endTime + 0.01);
  }

  function playTone(type, streakLevel = 1) {
    if (!state.soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      if (type === "correct") {
        const streakLift = Math.min(Math.max(streakLevel - 1, 0), 6) * 28;
        scheduleNote(ctx, {
          freq: 523.25 + streakLift,
          endFreq: 659.25 + streakLift,
          type: "sine",
          startOffset: 0,
          duration: 0.11,
          peakGain: 0.08
        });
        scheduleNote(ctx, {
          freq: 783.99 + streakLift,
          endFreq: 987.77 + streakLift,
          type: "triangle",
          startOffset: 0.09,
          duration: 0.18,
          peakGain: 0.075
        });
        return;
      }

      if (type === "wrong") {
        scheduleNote(ctx, {
          freq: 260,
          endFreq: 195,
          type: "sawtooth",
          startOffset: 0,
          duration: 0.13,
          peakGain: 0.06
        });
        scheduleNote(ctx, {
          freq: 185,
          endFreq: 125,
          type: "triangle",
          startOffset: 0.12,
          duration: 0.2,
          peakGain: 0.08
        });
        return;
      }

      if (type === "timeout") {
        scheduleNote(ctx, {
          freq: 660,
          endFreq: 620,
          type: "square",
          startOffset: 0,
          duration: 0.08,
          peakGain: 0.045
        });
        scheduleNote(ctx, {
          freq: 520,
          endFreq: 480,
          type: "square",
          startOffset: 0.1,
          duration: 0.08,
          peakGain: 0.045
        });
        scheduleNote(ctx, {
          freq: 350,
          endFreq: 180,
          type: "sawtooth",
          startOffset: 0.21,
          duration: 0.24,
          peakGain: 0.065
        });
        return;
      }

      if (type === "victory") {
        const notes = [
          { freq: 523.25, startOffset: 0, duration: 0.12 },
          { freq: 659.25, startOffset: 0.1, duration: 0.12 },
          { freq: 783.99, startOffset: 0.2, duration: 0.13 },
          { freq: 1046.5, startOffset: 0.31, duration: 0.36 }
        ];
        notes.forEach((n, idx) => {
          scheduleNote(ctx, {
            freq: n.freq,
            type: idx === notes.length - 1 ? "triangle" : "sine",
            startOffset: n.startOffset,
            duration: n.duration,
            peakGain: idx === notes.length - 1 ? 0.095 : 0.075
          });
        });
        return;
      }

      if (type === "finish") {
        scheduleNote(ctx, { freq: 392, startOffset: 0, duration: 0.14, peakGain: 0.06 });
        scheduleNote(ctx, { freq: 440, startOffset: 0.13, duration: 0.2, peakGain: 0.06 });
        return;
      }

      if (type === "toggleOn") {
        scheduleNote(ctx, { freq: 660, endFreq: 880, type: "sine", startOffset: 0, duration: 0.09, peakGain: 0.05 });
      }
    } catch (_err) {
      // Ignore audio restrictions silently
    }
  }

  function showScreen(target) {
    [els.startScreen, els.quizScreen, els.resultsScreen].forEach((screen) => {
      const isTarget = screen === target;
      screen.hidden = !isTarget;
      screen.classList.toggle("is-active", isTarget);
    });
  }

  function syncSoundButtonUI() {
    const t = UI_TEXT[state.uiLang];
    els.soundToggle.setAttribute("aria-pressed", String(state.soundEnabled));
    els.soundToggle.setAttribute("aria-label", state.soundEnabled ? t.soundMuteAria : t.soundUnmuteAria);
    els.soundToggle.title = t.soundTitle;
    els.soundToggle.classList.toggle("is-muted", !state.soundEnabled);
    if (els.soundLabel) {
      els.soundLabel.textContent = state.soundEnabled ? t.soundOnLabel : t.soundOffLabel;
    }
  }

  function syncQuestionTextUI() {
    if (!state.deck.length || state.currentIndex >= state.deck.length) return;
    const t = UI_TEXT[state.uiLang];
    const item = state.deck[state.currentIndex];
    const payload = getQuestionPayload(item, state.mode);

    els.questionCategory.textContent = item.category === "Idiom" ? t.catIdiom : t.catVocab;
    els.questionCategory.classList.toggle("is-vocab", item.category !== "Idiom");
    els.questionDirectionHint.textContent = state.mode === "es-to-en" ? t.hintToEn : t.hintToEs;

    const isLast = state.currentIndex === state.deck.length - 1;
    els.nextBtn.textContent = isLast ? t.seeFinalScore : t.nextQuestion;

    if (state.isLocked && state.lastOutcome) {
      let titleText = "";
      if (state.lastOutcome.status === "correct") {
        titleText = t.correctFeedback(state.lastOutcome.earned);
      } else if (state.lastOutcome.status === "timeout") {
        titleText = t.timeoutFeedback(state.lastOutcome.correct);
      } else {
        titleText = t.wrongFeedback(state.lastOutcome.correct);
      }
      els.feedbackTitle.textContent = titleText;
      els.feedbackExplanation.textContent = getExplanation(payload, state.uiLang);
    }
  }

  function syncResultsTextUI() {
    if (!state.deck.length) return;
    const t = UI_TEXT[state.uiLang];
    const total = state.deck.length;
    const percent = Math.round((state.correctCount / total) * 100);
    const summary = getPerformanceTier(state.correctCount, total, state.uiLang);

    els.resultsHeading.textContent = t.resultsHeading;
    els.resultTier.textContent = summary.tier;
    els.resultMode.textContent = state.mode === "es-to-en" ? t.modePlayedEsToEn : t.modePlayedEnToEs;
    els.statLabelAccuracy.textContent = t.statAccuracy;
    els.resultAccuracy.textContent = `${state.correctCount} / ${total}`;
    els.resultPercent.textContent = t.statPercent(percent);
    els.statLabelScore.textContent = t.statScore;
    els.resultScore.textContent = String(state.score);
    els.statSubScore.textContent = t.statScoreSub;
    els.statLabelStreak.textContent = t.statBestStreak;
    els.resultBestStreak.textContent = String(state.bestStreak);
    els.statSubStreak.textContent = t.statStreakSub;
    els.resultMessage.textContent = summary.message;
    els.restartSameBtn.textContent = t.restartBtn;
    els.changeModeBtn.textContent = t.changeModeBtn;
  }

  function translateUI() {
    const t = UI_TEXT[state.uiLang];
    document.documentElement.lang = state.uiLang;

    els.langButtons.forEach((btn) => {
      const isSelected = btn.dataset.lang === state.uiLang;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    if (els.topBar) els.topBar.setAttribute("aria-label", t.topBarAria);
    if (els.langSwitch) els.langSwitch.setAttribute("aria-label", t.langSwitchAria);
    syncSoundButtonUI();

    // Start menu
    els.heroBadge.textContent = t.heroBadge;
    els.heroSubtitle.textContent = t.heroSubtitle;
    els.featureChips.setAttribute("aria-label", t.rulesAria);
    els.chipQuestions.textContent = t.chipQuestions;
    els.chipTimer.textContent = t.chipTimer;
    els.chipStreak.textContent = t.chipStreak;
    els.modeSectionLabel.textContent = t.modeSectionLabel;
    els.modeEnTitle.textContent = t.modeEnTitle;
    els.modeEnDesc.textContent = t.modeEnDesc;
    els.modeEnCta.textContent = t.modeCta;
    els.modeEsTitle.textContent = t.modeEsTitle;
    els.modeEsDesc.textContent = t.modeEsDesc;
    els.modeEsCta.textContent = t.modeCta;
    els.kbPrefix.textContent = t.kbPrefix;
    els.kbMiddle.textContent = t.kbMiddle;
    els.kbSuffix.textContent = t.kbSuffix;

    // Quiz HUD & timer
    els.quizScreen.setAttribute("aria-label", t.quizAria);
    els.hudStreakLabel.textContent = t.streakLabel;
    els.hudScoreLabel.textContent = t.scoreLabel;
    els.abortBtn.title = t.abortTitle;
    els.abortBtn.setAttribute("aria-label", t.abortTitle);
    els.timerWrap.setAttribute("aria-label", t.timerAria);
    els.timerLabel.textContent = t.timerLabel;
    els.optionsGrid.setAttribute("aria-label", t.optionsAria);

    // Preserve active question/feedback/results without altering progress
    syncQuestionTextUI();
    if (!els.resultsScreen.hidden) {
      syncResultsTextUI();
    }
  }

  function setUiLanguage(lang) {
    if (lang !== "es" && lang !== "en") return;
    state.uiLang = lang;
    translateUI();
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerUI(remainingMs) {
    const clampedMs = Math.max(0, remainingMs);
    const pct = (clampedMs / QUESTION_DURATION_MS) * 100;
    const seconds = Math.ceil(clampedMs / 1000);

    els.timerFill.style.width = `${pct}%`;
    els.timerText.textContent = `${seconds}s`;

    const isWarning = seconds <= 6 && seconds > 3;
    const isDanger = seconds <= 3;

    els.timerFill.classList.toggle("is-warning", isWarning);
    els.timerFill.classList.toggle("is-danger", isDanger);
    els.timerText.classList.toggle("is-warning", isWarning);
    els.timerText.classList.toggle("is-danger", isDanger);
  }

  function startTimer() {
    stopTimer();
    state.deadline = Date.now() + QUESTION_DURATION_MS;
    updateTimerUI(QUESTION_DURATION_MS);

    state.timerId = setInterval(() => {
      const remaining = state.deadline - Date.now();
      if (remaining <= 0) {
        updateTimerUI(0);
        stopTimer();
        handleTimeout();
        return;
      }
      updateTimerUI(remaining);
    }, 100);
  }

  function updateHud() {
    const modeLabel = state.mode === "es-to-en" ? "ES → EN" : "EN → ES";
    els.hudMode.textContent = modeLabel;
    els.hudProgress.textContent = `${state.currentIndex + 1} / ${state.deck.length}`;
    els.hudStreak.textContent = String(state.streak);
    els.hudScore.textContent = String(state.score);

    els.hudStreakBox.classList.remove("is-hot");
    if (state.streak >= 2) {
      void els.hudStreakBox.offsetWidth;
      els.hudStreakBox.classList.add("is-hot");
    }
  }

  function renderQuestion() {
    state.isLocked = false;
    state.lastOutcome = null;
    const item = state.deck[state.currentIndex];
    const payload = getQuestionPayload(item, state.mode);
    const shuffledOptions = shuffleArray(payload.options);

    updateHud();

    els.questionPrompt.textContent = payload.prompt;
    els.questionContext.textContent = payload.context;

    els.feedbackBox.classList.add("is-hidden");
    els.feedbackBox.classList.remove("is-correct", "is-wrong");

    els.optionsGrid.innerHTML = "";
    shuffledOptions.forEach((optionText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.option = optionText;

      const keySpan = document.createElement("span");
      keySpan.className = "option-key";
      keySpan.textContent = String(idx + 1);

      const textSpan = document.createElement("span");
      textSpan.className = "option-label";
      textSpan.textContent = optionText;

      btn.append(keySpan, textSpan);
      btn.addEventListener("click", () => handleAnswer(optionText, btn));
      els.optionsGrid.appendChild(btn);
    });

    syncQuestionTextUI();
    startTimer();
  }

  function revealOptions(correctAnswer, chosenBtn) {
    const buttons = els.optionsGrid.querySelectorAll(".option-btn");
    buttons.forEach((btn) => {
      btn.disabled = true;
      const isCorrectOpt = btn.dataset.option === correctAnswer;
      if (isCorrectOpt) {
        btn.classList.add("is-correct");
      } else if (btn === chosenBtn) {
        btn.classList.add("is-wrong");
      } else {
        btn.classList.add("is-dimmed");
      }
    });
  }

  function showFeedback(isCorrect, title, explanation) {
    els.feedbackBox.classList.remove("is-hidden", "is-correct", "is-wrong");
    els.feedbackBox.classList.add(isCorrect ? "is-correct" : "is-wrong");
    els.feedbackTitle.textContent = title;
    els.feedbackExplanation.textContent = explanation;
  }

  function handleAnswer(selectedText, chosenBtn) {
    if (state.isLocked) return;
    state.isLocked = true;
    stopTimer();

    const t = UI_TEXT[state.uiLang];
    const item = state.deck[state.currentIndex];
    const payload = getQuestionPayload(item, state.mode);
    const isCorrect = selectedText === payload.correct;
    const explanation = getExplanation(payload, state.uiLang);

    revealOptions(payload.correct, chosenBtn);

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      const earned = BASE_POINTS + (state.streak - 1) * STREAK_BONUS;
      state.score += earned;
      state.lastOutcome = { status: "correct", earned, correct: payload.correct };
      updateHud();
      playTone("correct", state.streak);
      showFeedback(true, t.correctFeedback(earned), explanation);
    } else {
      state.streak = 0;
      state.lastOutcome = { status: "wrong", earned: 0, correct: payload.correct };
      updateHud();
      playTone("wrong");
      showFeedback(false, t.wrongFeedback(payload.correct), explanation);
    }
  }

  function handleTimeout() {
    if (state.isLocked) return;
    state.isLocked = true;
    state.streak = 0;

    const t = UI_TEXT[state.uiLang];
    const item = state.deck[state.currentIndex];
    const payload = getQuestionPayload(item, state.mode);
    state.lastOutcome = { status: "timeout", earned: 0, correct: payload.correct };

    revealOptions(payload.correct, null);
    updateHud();
    playTone("timeout");
    showFeedback(false, t.timeoutFeedback(payload.correct), getExplanation(payload, state.uiLang));
  }

  function renderResults() {
    stopTimer();
    const total = state.deck.length;
    syncResultsTextUI();
    showScreen(els.resultsScreen);
    playTone(state.correctCount >= Math.ceil(total / 2) ? "victory" : "finish");
  }

  function nextQuestion() {
    if (!state.isLocked) return;
    if (state.currentIndex + 1 < state.deck.length) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      renderResults();
    }
  }

  function startGame(selectedMode) {
    stopTimer();
    state.mode = selectedMode;
    state.deck = shuffleArray(QUESTIONS);
    state.currentIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.isLocked = false;
    state.lastOutcome = null;

    showScreen(els.quizScreen);
    renderQuestion();
  }

  function returnToMenu() {
    stopTimer();
    state.isLocked = false;
    state.lastOutcome = null;
    showScreen(els.startScreen);
  }

  // Event listeners
  els.langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setUiLanguage(btn.dataset.lang);
    });
  });

  els.modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      startGame(btn.dataset.mode);
    });
  });

  els.nextBtn.addEventListener("click", nextQuestion);
  els.restartSameBtn.addEventListener("click", () => startGame(state.mode));
  els.changeModeBtn.addEventListener("click", returnToMenu);
  els.abortBtn.addEventListener("click", returnToMenu);

  els.soundToggle.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    syncSoundButtonUI();
    if (state.soundEnabled) {
      playTone("toggleOn");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (els.quizScreen.hidden) return;

    if (!state.isLocked && ["1", "2", "3", "4"].includes(event.key)) {
      const idx = Number(event.key) - 1;
      const buttons = els.optionsGrid.querySelectorAll(".option-btn");
      if (buttons[idx]) {
        event.preventDefault();
        buttons[idx].click();
      }
      return;
    }

    if (state.isLocked && event.key === "Enter") {
      event.preventDefault();
      nextQuestion();
    }
  });

  // Initialize UI strings cleanly
  translateUI();
})();
