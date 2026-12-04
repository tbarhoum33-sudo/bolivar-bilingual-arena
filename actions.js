(() => {
  "use strict";

  const QUESTION_DURATION_MS = 15000;
  const BASE_POINTS = 100;
  const STREAK_BONUS = 20;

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
        explanation: "\"Break the ice\" significa iniciar una conversación o aliviar la tensión inicial en un grupo."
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
        explanation: "\"Break the ice\" es el idiom exacto para describir cómo se supera la timidez o tensión inicial."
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
        explanation: "\"Hit the nail on the head\" equivale a acertar exactamente con el punto clave o la solución."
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
        explanation: "\"Hit the nail on the head\" expresa acertar con total precisión en una observación o diagnóstico."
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
        explanation: "\"Once in a blue moon\" describe algo que ocurre muy de vez en cuando o casi nunca."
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
        explanation: "\"Once in a blue moon\" es la expresión idiomática estándar para eventos muy poco frecuentes."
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
        explanation: "\"Burn the midnight oil\" alude a quedarse despierto hasta tarde estudiando o trabajando con esfuerzo."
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
        explanation: "\"Burn the midnight oil\" viene de usar lámparas de aceite hasta medianoche para seguir trabajando."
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
        explanation: "\"Bite the bullet\" significa armarse de valor y enfrentar algo inevitable o incómodo."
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
        explanation: "\"Bite the bullet\" transmite aceptar y encarar con entereza una tarea difícil o desagradable."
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
        explanation: "\"The ball is in your court\" indica que el siguiente paso o decisión depende de la otra persona."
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
        explanation: "\"The ball is in your court\" proviene del tenis y señala quién debe responder o tomar la iniciativa."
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
        explanation: "\"Ubiquitous\" describe algo que parece estar presente en todas partes al mismo tiempo."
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
        explanation: "\"Ubiquitous\" es el adjetivo académico preciso para algo presente en todo lugar simultáneamente."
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
        explanation: "\"Ephemeral\" se refiere a aquello que dura muy poco tiempo y desaparece pronto."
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
        explanation: "\"Ephemeral\" describe fenómenos breves o transitorios en ensayos literarios y científicos."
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
        explanation: "\"Mitigate\" significa hacer que algo dañino, severo o doloroso sea menos intenso."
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
        explanation: "\"Mitigate\" significa reducir la gravedad o el impacto negativo de un problema."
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
        explanation: "\"Corroborate\" es respaldar o confirmar una afirmación mediante evidencia independiente."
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
        explanation: "\"Corroborate\" es el verbo académico formal para validar una hipótesis o testimonio con datos."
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
        explanation: "\"Ambiguous\" indica falta de claridad porque una frase o dato puede entenderse de varias formas."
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
        explanation: "\"Ambiguous\" señala que un enunciado admite más de una interpretación posible."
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
        explanation: "\"Pragmatic\" describe un enfoque centrado en resultados reales y viables más que en teorías abstractas."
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
        explanation: "\"Pragmatic\" califica decisiones basadas en la utilidad práctica y la viabilidad concreta."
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
      mode: "en-to-es",
      deck: [],
      currentIndex: 0,
      score: 0,
      correctCount: 0,
      streak: 0,
      bestStreak: 0,
      isLocked: false,
      soundEnabled: true,
      timerId: null,
      deadline: 0
    };
  }

  function getQuestionPayload(question, mode) {
    return mode === "es-to-en" ? question.esToEn : question.enToEs;
  }

  function getPerformanceTier(correctCount, total) {
    const ratio = total > 0 ? correctCount / total : 0;
    if (ratio >= 0.9) {
      return {
        tier: "Maestro Bilingüe 🏆",
        message: "Dominio sobresaliente de idioms y vocabulario académico en ambos idiomas."
      };
    }
    if (ratio >= 0.7) {
      return {
        tier: "Estratega Avanzado ⚡",
        message: "Gran nivel bilingüe. Un poco más de práctica con las expresiones más sutiles y alcanzarás la cima."
      };
    }
    if (ratio >= 0.5) {
      return {
        tier: "Competidor en Ascenso 🚀",
        message: "Buen punto de partida. Repasa las explicaciones de cada turno para fortalecer tus rachas."
      };
    }
    return {
      tier: "Explorador Bilingüe 🌱",
      message: "Cada intento suma vocabulario nuevo. ¡Vuelve a intentarlo para superar tu marca!"
    };
  }

  // Expose testable helpers when running in non-DOM test environments (e.g., jsc)
  const exportedApi = {
    QUESTIONS,
    QUESTION_DURATION_MS,
    BASE_POINTS,
    STREAK_BONUS,
    shuffleArray,
    createGameState,
    getQuestionPayload,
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
    startScreen: document.getElementById("start-screen"),
    quizScreen: document.getElementById("quiz-screen"),
    resultsScreen: document.getElementById("results-screen"),
    modeButtons: document.querySelectorAll(".mode-card"),
    hudMode: document.getElementById("hud-mode"),
    hudProgress: document.getElementById("hud-progress"),
    hudStreakBox: document.getElementById("hud-streak-box"),
    hudStreak: document.getElementById("hud-streak"),
    hudScore: document.getElementById("hud-score"),
    soundToggle: document.getElementById("sound-toggle"),
    soundLabel: document.getElementById("sound-label"),
    abortBtn: document.getElementById("abort-btn"),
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
    resultTier: document.getElementById("result-tier"),
    resultMode: document.getElementById("result-mode"),
    resultAccuracy: document.getElementById("result-accuracy"),
    resultPercent: document.getElementById("result-percent"),
    resultScore: document.getElementById("result-score"),
    resultBestStreak: document.getElementById("result-best-streak"),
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
        // Dynamic pitch scales up gently with active streak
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
        // Distinct 3-pulse urgent clock-out tone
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
        // Celebratory C-major arpeggio fanfare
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
    const item = state.deck[state.currentIndex];
    const payload = getQuestionPayload(item, state.mode);
    const shuffledOptions = shuffleArray(payload.options);

    updateHud();

    els.questionCategory.textContent = item.category;
    els.questionCategory.classList.toggle("is-vocab", item.category !== "Idiom");
    els.questionDirectionHint.textContent =
      state.mode === "es-to-en" ? "Traduce al inglés" : "Traduce al español";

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

    const isLast = state.currentIndex === state.deck.length - 1;
    els.nextBtn.textContent = isLast ? "Ver puntaje final →" : "Siguiente pregunta →";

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

    const item = state.deck[state.currentIndex];
    const payload = getQuestionPayload(item, state.mode);
    const isCorrect = selectedText === payload.correct;

    revealOptions(payload.correct, chosenBtn);

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      const earned = BASE_POINTS + (state.streak - 1) * STREAK_BONUS;
      state.score += earned;
      updateHud();
      playTone("correct", state.streak);
      showFeedback(
        true,
        `✓ ¡Correcto! +${earned} pts`,
        payload.explanation
      );
    } else {
      state.streak = 0;
      updateHud();
      playTone("wrong");
      showFeedback(
        false,
        `✕ Incorrecto · Respuesta: ${payload.correct}`,
        payload.explanation
      );
    }
  }

  function handleTimeout() {
    if (state.isLocked) return;
    state.isLocked = true;
    state.streak = 0;

    const item = state.deck[state.currentIndex];
    const payload = getQuestionPayload(item, state.mode);

    revealOptions(payload.correct, null);
    updateHud();
    playTone("timeout");
    showFeedback(
      false,
      `⏱️ ¡Tiempo agotado! · Respuesta: ${payload.correct}`,
      payload.explanation
    );
  }

  function renderResults() {
    stopTimer();
    const total = state.deck.length;
    const percent = Math.round((state.correctCount / total) * 100);
    const summary = getPerformanceTier(state.correctCount, total);

    els.resultTier.textContent = summary.tier;
    els.resultMode.textContent =
      state.mode === "es-to-en"
        ? "Modo jugado: Español → Inglés"
        : "Modo jugado: Inglés → Español";
    els.resultAccuracy.textContent = `${state.correctCount} / ${total}`;
    els.resultPercent.textContent = `${percent}% de precisión`;
    els.resultScore.textContent = String(state.score);
    els.resultBestStreak.textContent = String(state.bestStreak);
    els.resultMessage.textContent = summary.message;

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

    showScreen(els.quizScreen);
    renderQuestion();
  }

  function returnToMenu() {
    stopTimer();
    state.isLocked = false;
    showScreen(els.startScreen);
  }

  // Event listeners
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
    els.soundToggle.setAttribute("aria-pressed", String(state.soundEnabled));
    els.soundToggle.setAttribute(
      "aria-label",
      state.soundEnabled ? "Desactivar efectos de sonido" : "Activar efectos de sonido"
    );
    els.soundToggle.classList.toggle("is-muted", !state.soundEnabled);
    if (els.soundLabel) {
      els.soundLabel.textContent = state.soundEnabled ? "Sonido: ON" : "Sonido: OFF";
    }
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
})();
