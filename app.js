(() => {
  const STORAGE_KEY = "csharp_studio_progress_v1";
  const THEME_KEY = "csharp_studio_theme_v1";

  const state = {
    view: "home", // "home" | "lesson" | "cheatsheet"
    currentLessonId: null,
    completed: new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")),
    quizAnswers: {} // { `${lessonId}-${qIdx}`: chosenIndex }
  };

  // DOM refs
  const mainContent = document.getElementById("mainContent");
  const moduleNav = document.getElementById("moduleNav");
  const completedCount = document.getElementById("completedCount");
  const progressPercent = document.getElementById("progressPercent");
  const progressBarFill = document.getElementById("progressBarFill");
  const themeToggle = document.getElementById("themeToggle");
  const iconSun = document.getElementById("iconSun");
  const iconMoon = document.getElementById("iconMoon");
  const cheatsheetBtn = document.getElementById("cheatsheetBtn");
  const brandHome = document.getElementById("brandHome");
  const resetProgressBtn = document.getElementById("resetProgressBtn");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");

  // Utilities
  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Lightweight, accurate C# syntax highlighter
  function highlightCSharp(code) {
    const tokenRegex =
      /(\/\/[^\n]*)|(\$?"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])')|(\b\d+(?:\.\d+)?[mMfFdDlL]?\b)|(\b(?:using|namespace|class|record|struct|interface|enum|public|private|protected|internal|static|readonly|const|void|var|new|return|if|else|switch|case|default|for|foreach|in|while|do|break|continue|try|catch|finally|throw|async|await|get|set|init|out|ref|or|and|not|true|false|null)\b)|(\b(?:int|double|decimal|float|bool|char|string|object|List|Dictionary|Task|Console|Math|HttpClient|ArgumentException|IEnumerable|IForme|Cercle|Rectangle|CompteBancaire|Etudiant|Produit|Panier)\b)|(\b[A-Z][A-Za-z0-9_]*(?=\s*\())/g;

    let result = "";
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
      if (match.index > lastIndex) {
        result += escapeHtml(code.slice(lastIndex, match.index));
      }
      const [full, comment, str, num, kw, type, fn] = match;
      if (comment) result += `<span class="tok-com">${escapeHtml(full)}</span>`;
      else if (str) result += `<span class="tok-str">${escapeHtml(full)}</span>`;
      else if (num) result += `<span class="tok-num">${escapeHtml(full)}</span>`;
      else if (kw) result += `<span class="tok-kw">${escapeHtml(full)}</span>`;
      else if (type) result += `<span class="tok-type">${escapeHtml(full)}</span>`;
      else if (fn) result += `<span class="tok-fn">${escapeHtml(full)}</span>`;
      else result += escapeHtml(full);

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < code.length) {
      result += escapeHtml(code.slice(lastIndex));
    }
    return result;
  }

  function renderCodeBlock(code, filename = "Program.cs") {
    const encoded = encodeURIComponent(code);
    return `
      <div class="code-block">
        <div class="code-head">
          <span class="mono">${escapeHtml(filename)}</span>
          <button class="copy-btn" type="button" data-copy="${encoded}">Copier</button>
        </div>
        <pre><code>${highlightCSharp(code)}</code></pre>
      </div>
    `;
  }

  // Persistence & Progress
  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.completed]));
    updateProgressUI();
    renderSidebar();
  }

  function updateProgressUI() {
    const total = CSHARP_LESSONS.length;
    const done = state.completed.size;
    const pct = Math.round((done / total) * 100);
    completedCount.textContent = `${done} / ${total}`;
    progressPercent.textContent = `${pct}%`;
    progressBarFill.style.width = `${pct}%`;
  }

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    if (theme === "dark") {
      iconSun.classList.remove("hidden");
      iconMoon.classList.add("hidden");
    } else {
      iconSun.classList.add("hidden");
      iconMoon.classList.remove("hidden");
    }
  }

  // Mobile sidebar helpers
  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.add("hidden");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function openSidebar() {
    sidebar.classList.add("open");
    sidebarOverlay.classList.remove("hidden");
    menuToggle.setAttribute("aria-expanded", "true");
  }

  // Sidebar Rendering
  function renderSidebar() {
    moduleNav.innerHTML = CSHARP_LESSONS.map((lesson) => {
      const isDone = state.completed.has(lesson.id);
      const isActive = state.view === "lesson" && state.currentLessonId === lesson.id;
      return `
        <button class="nav-item ${isActive ? "active" : ""} ${isDone ? "completed" : ""}"
                type="button"
                data-lesson="${lesson.id}">
          <span class="nav-step">${isDone ? "✓" : lesson.number}</span>
          <span class="nav-meta">
            <span class="nav-title">${escapeHtml(lesson.shortTitle)}</span>
            <span class="nav-sub">${escapeHtml(lesson.level)} · ${escapeHtml(lesson.duration)}</span>
          </span>
        </button>
      `;
    }).join("");

    cheatsheetBtn.classList.toggle("active", state.view === "cheatsheet");
  }

  // Home View
  function renderHome() {
    const nextLesson =
      CSHARP_LESSONS.find((l) => !state.completed.has(l.id)) || CSHARP_LESSONS[0];
    const ctaLabel =
      state.completed.size === 0
        ? "Commencer le cours"
        : state.completed.size === CSHARP_LESSONS.length
        ? "Revoir le parcours"
        : `Continuer : Module ${nextLesson.number}`;

    mainContent.innerHTML = `
      <section class="hero">
        <span class="hero-tag">C# 12 · .NET 8 · Cours Interactif</span>
        <h1>Apprenez le C# clairement, de zéro jusqu'à LINQ et Async.</h1>
        <p>
          Un parcours structuré en 6 modules progressifs avec des exemples modernes commentés,
          des défis de code et des quiz corrigés pour maîtriser les fondamentaux du langage C#.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" type="button" data-open-lesson="${nextLesson.id}">
            ${escapeHtml(ctaLabel)} →
          </button>
          <button class="btn btn-secondary" type="button" id="heroCheatBtn">
            Ouvrir l'aide-mémoire
          </button>
        </div>
      </section>

      <div class="section-heading">
        <span>Les 6 modules du parcours</span>
      </div>

      <div class="module-grid">
        ${CSHARP_LESSONS.map((l) => {
          const done = state.completed.has(l.id);
          return `
            <article class="module-card" data-open-lesson="${l.id}" tabindex="0" role="button">
              <div class="card-top">
                <span class="level-pill">Module ${l.number} · ${escapeHtml(l.level)}</span>
                ${done ? '<span class="status-pill">✓ Terminé</span>' : ""}
              </div>
              <h3>${escapeHtml(l.title)}</h3>
              <p>${escapeHtml(l.summary)}</p>
              <div class="card-foot">
                <span>⏱ ${escapeHtml(l.duration)}</span>
                <span>${l.quiz.length} questions · 1 défi</span>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  // Lesson View
  function renderLesson(lessonId) {
    const idx = CSHARP_LESSONS.findIndex((l) => l.id === lessonId);
    const lesson = CSHARP_LESSONS[idx];
    if (!lesson) {
      navigate("home");
      return;
    }

    const prev = CSHARP_LESSONS[idx - 1];
    const next = CSHARP_LESSONS[idx + 1];
    const isDone = state.completed.has(lesson.id);

    const sectionsHtml = lesson.sections
      .map((sec) => {
        const paras = (sec.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("");
        const bullets = sec.bullets
          ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
          : "";
        const code = sec.code ? renderCodeBlock(sec.code.content, sec.code.filename) : "";
        const callout = sec.callout
          ? `<div class="callout ${sec.callout.type === "tip" ? "tip" : ""}">
               <strong>${escapeHtml(sec.callout.title)}</strong>
               <span>${escapeHtml(sec.callout.text)}</span>
             </div>`
          : "";
        return `
          <section class="lesson-section">
            <h2>${escapeHtml(sec.heading)}</h2>
            ${paras}
            ${bullets}
            ${code}
            ${callout}
          </section>
        `;
      })
      .join("");

    const challengeHtml = `
      <section class="interactive-card" id="challengeBox">
        <h3>⚡ Défi rapide</h3>
        <p>${escapeHtml(lesson.challenge.prompt)}</p>
        ${renderCodeBlock(lesson.challenge.snippet, "Exercice.cs")}
        <div class="challenge-input-row">
          <input id="challengeInput" class="challenge-input" type="text" placeholder="${escapeHtml(
            lesson.challenge.placeholder
          )}" autocomplete="off" />
          <button id="checkChallengeBtn" class="btn btn-primary" type="button">Vérifier</button>
          <button id="hintChallengeBtn" class="btn btn-secondary" type="button">Indice</button>
          <button id="solChallengeBtn" class="btn btn-secondary" type="button">Solution</button>
        </div>
        <div id="challengeFeedback" class="feedback hidden"></div>
      </section>
    `;

    const quizHtml = `
      <section class="interactive-card">
        <h3>📝 Quiz de validation</h3>
        ${lesson.quiz
          .map((q, qIdx) => {
            const key = `${lesson.id}-${qIdx}`;
            const chosen = state.quizAnswers[key];
            const answered = chosen !== undefined;
            return `
              <div class="quiz-q" data-qidx="${qIdx}">
                <p class="quiz-q-title">${qIdx + 1}. ${escapeHtml(q.question)}</p>
                <div class="quiz-options">
                  ${q.options
                    .map((opt, oIdx) => {
                      let cls = "quiz-opt";
                      if (answered) {
                        if (oIdx === q.correctIndex) cls += " correct";
                        else if (oIdx === chosen) cls += " wrong";
                      }
                      return `<button class="${cls}" type="button" data-quiz-q="${qIdx}" data-quiz-o="${oIdx}" ${
                        answered ? "disabled" : ""
                      }>${escapeHtml(opt)}</button>`;
                    })
                    .join("")}
                </div>
                ${
                  answered
                    ? `<p class="quiz-exp">${
                        chosen === q.correctIndex ? "✅ Exact ! " : "❌ Pas tout à fait. "
                      }${escapeHtml(q.explanation)}</p>`
                    : ""
                }
              </div>
            `;
          })
          .join("")}
      </section>
    `;

    mainContent.innerHTML = `
      <header class="lesson-header">
        <div class="lesson-kicker">
          <span class="level-pill">Module ${lesson.number} / ${CSHARP_LESSONS.length}</span>
          <span>${escapeHtml(lesson.level)}</span>
          <span>·</span>
          <span>⏱ ${escapeHtml(lesson.duration)}</span>
        </div>
        <h1>${escapeHtml(lesson.title)}</h1>
        <p class="lesson-summary">${escapeHtml(lesson.summary)}</p>
      </header>

      ${sectionsHtml}
      ${challengeHtml}
      ${quizHtml}

      <div class="lesson-footer">
        <div>
          ${
            prev
              ? `<button class="btn btn-secondary" type="button" data-open-lesson="${prev.id}">← Module ${prev.number}</button>`
              : `<button class="btn btn-secondary" type="button" id="backHomeBtn">← Accueil</button>`
          }
        </div>
        <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
          <button id="toggleCompleteBtn" class="btn ${isDone ? "btn-success" : "btn-secondary"}" type="button">
            ${isDone ? "✓ Module terminé" : "Marquer comme terminé"}
          </button>
          ${
            next
              ? `<button class="btn btn-primary" type="button" data-open-lesson="${next.id}">Module suivant →</button>`
              : `<button class="btn btn-primary" type="button" id="finishCourseBtn">Voir l'aide-mémoire →</button>`
          }
        </div>
      </div>
    `;

    // Bind challenge handlers
    const challengeInput = document.getElementById("challengeInput");
    const feedback = document.getElementById("challengeFeedback");

    function checkAnswer() {
      const val = challengeInput.value.trim();
      const accepted = lesson.challenge.answers.map((a) => a.toLowerCase());
      feedback.classList.remove("hidden", "ok", "err", "info");
      if (accepted.includes(val.toLowerCase())) {
        feedback.classList.add("ok");
        feedback.textContent = `Bravo ! Réponse correcte : ${lesson.challenge.solution}`;
      } else {
        feedback.classList.add("err");
        feedback.textContent = "Ce n'est pas encore ça. Essayez encore ou cliquez sur « Indice ».";
      }
    }

    document.getElementById("checkChallengeBtn").addEventListener("click", checkAnswer);
    challengeInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") checkAnswer();
    });
    document.getElementById("hintChallengeBtn").addEventListener("click", () => {
      feedback.classList.remove("hidden", "ok", "err", "info");
      feedback.classList.add("info");
      feedback.textContent = `Indice : ${lesson.challenge.hint}`;
    });
    document.getElementById("solChallengeBtn").addEventListener("click", () => {
      feedback.classList.remove("hidden", "ok", "err", "info");
      feedback.classList.add("info");
      feedback.textContent = `Solution : ${lesson.challenge.solution}`;
      challengeInput.value = lesson.challenge.answers[0];
    });

    // Mark completed toggle
    document.getElementById("toggleCompleteBtn").addEventListener("click", () => {
      if (state.completed.has(lesson.id)) state.completed.delete(lesson.id);
      else state.completed.add(lesson.id);
      saveProgress();
      renderLesson(lesson.id);
    });
  }

  // Cheat Sheet View
  function renderCheatSheet() {
    mainContent.innerHTML = `
      <header class="lesson-header">
        <div class="lesson-kicker">
          <span class="level-pill">Référence rapide</span>
        </div>
        <h1>Aide-mémoire C# (.NET)</h1>
        <p class="lesson-summary">Les syntaxes essentielles à garder sous la main pour coder rapidement en C#.</p>
      </header>

      <div class="cheat-grid">
        ${CSHARP_CHEATSHEET.map(
          (item) => `
            <article class="cheat-card">
              <h3>${escapeHtml(item.title)}</h3>
              ${renderCodeBlock(item.code, "Exemple.cs")}
            </article>
          `
        ).join("")}
      </div>

      <div class="lesson-footer">
        <button class="btn btn-secondary" type="button" id="backHomeBtn">← Retour à l'accueil</button>
      </div>
    `;
  }

  // Navigation & Hash Routing
  function navigate(view, lessonId = null, updateHash = true) {
    state.view = view;
    state.currentLessonId = lessonId;

    if (updateHash) {
      if (view === "home") location.hash = "#accueil";
      else if (view === "cheatsheet") location.hash = "#aide-memoire";
      else if (view === "lesson" && lessonId) location.hash = `#module-${lessonId}`;
    }

    renderSidebar();
    if (view === "home") renderHome();
    else if (view === "cheatsheet") renderCheatSheet();
    else if (view === "lesson") renderLesson(lessonId);

    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleHashChange() {
    const hash = location.hash;
    if (hash === "#aide-memoire") {
      navigate("cheatsheet", null, false);
    } else if (hash.startsWith("#module-")) {
      const id = hash.replace("#module-", "");
      if (CSHARP_LESSONS.some((l) => l.id === id)) {
        navigate("lesson", id, false);
        return;
      }
      navigate("home", null, false);
    } else {
      navigate("home", null, false);
    }
  }

  // Delegated clicks inside mainContent
  mainContent.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      const text = decodeURIComponent(copyBtn.getAttribute("data-copy"));
      navigator.clipboard?.writeText(text).then(() => {
        const orig = copyBtn.textContent;
        copyBtn.textContent = "Copié ✓";
        setTimeout(() => (copyBtn.textContent = orig), 1400);
      });
      return;
    }

    const openLessonEl = e.target.closest("[data-open-lesson]");
    if (openLessonEl) {
      navigate("lesson", openLessonEl.getAttribute("data-open-lesson"));
      return;
    }

    if (e.target.closest("#heroCheatBtn") || e.target.closest("#finishCourseBtn")) {
      navigate("cheatsheet");
      return;
    }

    if (e.target.closest("#backHomeBtn")) {
      navigate("home");
      return;
    }

    const quizBtn = e.target.closest("[data-quiz-q]");
    if (quizBtn && state.currentLessonId) {
      const qIdx = Number(quizBtn.getAttribute("data-quiz-q"));
      const oIdx = Number(quizBtn.getAttribute("data-quiz-o"));
      state.quizAnswers[`${state.currentLessonId}-${qIdx}`] = oIdx;

      // Auto-complete module when all quiz questions answered correctly
      const lesson = CSHARP_LESSONS.find((l) => l.id === state.currentLessonId);
      if (lesson) {
        const allCorrect = lesson.quiz.every(
          (q, idx) => state.quizAnswers[`${lesson.id}-${idx}`] === q.correctIndex
        );
        if (allCorrect && !state.completed.has(lesson.id)) {
          state.completed.add(lesson.id);
          saveProgress();
        }
      }
      renderLesson(state.currentLessonId);
    }
  });

  // Keyboard activation for module cards
  mainContent.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".module-card[data-open-lesson]");
      if (card) {
        e.preventDefault();
        navigate("lesson", card.getAttribute("data-open-lesson"));
      }
    }
  });

  // Sidebar navigation click
  moduleNav.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lesson]");
    if (btn) navigate("lesson", btn.getAttribute("data-lesson"));
  });

  // Topbar & Controls
  brandHome.addEventListener("click", (e) => {
    e.preventDefault();
    navigate("home");
  });

  cheatsheetBtn.addEventListener("click", () => navigate("cheatsheet"));

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  resetProgressBtn.addEventListener("click", () => {
    state.completed.clear();
    state.quizAnswers = {};
    saveProgress();
    if (state.view === "lesson") renderLesson(state.currentLessonId);
    else if (state.view === "home") renderHome();
  });

  menuToggle.addEventListener("click", () => {
    if (sidebar.classList.contains("open")) closeSidebar();
    else openSidebar();
  });
  sidebarOverlay.addEventListener("click", closeSidebar);

  // Search
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.classList.add("hidden");
      searchResults.innerHTML = "";
      return;
    }

    const matches = CSHARP_LESSONS.filter((l) => {
      const haystack = [
        l.title,
        l.summary,
        ...l.sections.map((s) => s.heading),
        ...l.sections.flatMap((s) => s.paragraphs || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="search-item"><small>Aucun résultat pour « ${escapeHtml(q)} »</small></div>`;
    } else {
      searchResults.innerHTML = matches
        .map(
          (m) => `
            <button class="search-item" type="button" data-search-lesson="${m.id}">
              <strong>Module ${m.number} : ${escapeHtml(m.title)}</strong>
              <small>${escapeHtml(m.summary)}</small>
            </button>
          `
        )
        .join("");
    }
    searchResults.classList.remove("hidden");
  });

  searchResults.addEventListener("click", (e) => {
    const item = e.target.closest("[data-search-lesson]");
    if (item) {
      navigate("lesson", item.getAttribute("data-search-lesson"));
      searchInput.value = "";
      searchResults.classList.add("hidden");
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) {
      searchResults.classList.add("hidden");
    }
  });

  window.addEventListener("hashchange", handleHashChange);

  // Init
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  applyTheme(savedTheme);
  updateProgressUI();
  handleHashChange();
})();
