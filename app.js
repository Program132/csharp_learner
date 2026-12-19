(() => {
  const THEME_KEY = "csharp_theme_v2";
  const LANG_KEY = "csharp_lang_v2";

  const state = {
    lang: localStorage.getItem(LANG_KEY) === "en" ? "en" : "fr",
    lessonId: "intro",
    filter: ""
  };

  const siteTitle = document.getElementById("siteTitle");
  const sidebarHeading = document.getElementById("sidebarHeading");
  const filterInput = document.getElementById("filterInput");
  const lessonNav = document.getElementById("lessonNav");
  const mainContent = document.getElementById("mainContent");
  const langFr = document.getElementById("langFr");
  const langEn = document.getElementById("langEn");
  const themeToggle = document.getElementById("themeToggle");
  const iconSun = document.getElementById("iconSun");
  const iconMoon = document.getElementById("iconMoon");
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function getContent() {
    return window.CSHARP_CONTENT[state.lang] || window.CSHARP_CONTENT.fr;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightCSharp(code) {
    const tokenRegex =
      /(\/\/[^\n]*)|("""[\s\S]*?"""|\$?"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])')|(\b\d+(?:_\d+)*(?:\.\d+)?[mMfFdDlL]?\b)|(@(?:page|rendermode|inject|code|inherits|bind(?::event|-Value)?|onclick|if|foreach|else|Body)\b|\b(?:using|namespace|class|record|struct|interface|enum|public|private|protected|internal|static|readonly|required|sealed|abstract|virtual|override|const|void|var|new|return|if|else|switch|case|default|for|foreach|in|while|do|break|continue|try|catch|finally|throw|async|await|get|set|init|out|ref|params|where|is|or|and|not|event|nameof|true|false|null)\b)|(\b(?:int|long|double|decimal|float|bool|char|string|object|List|Dictionary|HashSet|Task|Guid|Console|Math|File|StreamReader|StringBuilder|HttpClient|JsonSerializer|JsonSerializerOptions|CancellationToken|CancellationTokenSource|TimeSpan|DateTime|Action|Func|Exception|FormatException|ArgumentOutOfRangeException|IComparable|DbContext|DbSet|DbContextOptions|IDbContextFactory|ModelBuilder|NavigationManager|EventCallback|RenderFragment|EditForm|InputText|DataAnnotationsValidator|ValidationMessage|NavLink|NavLinkMatch|LayoutComponentBase|InteractiveServer|WebApplication|Parameter|EditorRequired|Required|StringLength|EmailAddress)\b)|(\b[A-Z][A-Za-z0-9_]*(?=\s*\())/g;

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

  function renderCodeBlock(code, filename, copyLabel) {
    return `
      <div class="code-block">
        <div class="code-head">
          <span class="mono">${escapeHtml(filename)}</span>
          <button class="copy-btn" type="button" data-copy="${encodeURIComponent(code)}">${escapeHtml(copyLabel)}</button>
        </div>
        <pre><code>${highlightCSharp(code)}</code></pre>
      </div>
    `;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    iconSun.classList.toggle("hidden", theme !== "dark");
    iconMoon.classList.toggle("hidden", theme === "dark");
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", theme === "dark" ? "#0b0e14" : "#f7f9fc");
    }
  }

  function openSidebar() {
    sidebar.classList.add("open");
    sidebarOverlay.classList.remove("hidden");
    requestAnimationFrame(() => sidebarOverlay.classList.add("visible"));
    document.body.classList.add("drawer-open");
    menuToggle.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("visible");
    document.body.classList.remove("drawer-open");
    menuToggle.setAttribute("aria-expanded", "false");
    setTimeout(() => {
      if (!sidebar.classList.contains("open")) {
        sidebarOverlay.classList.add("hidden");
      }
    }, 220);
  }

  function padNum(n) {
    return String(n).padStart(2, "0");
  }

  function renderSidebar() {
    const { categories, lessons, ui } = getContent();
    const q = state.filter.trim().toLowerCase();

    const indexMap = new Map(lessons.map((l, i) => [l.id, i + 1]));
    let html = "";
    let visibleCount = 0;

    for (const cat of categories) {
      const items = lessons.filter((l) => {
        if (l.category !== cat.id) return false;
        if (!q) return true;
        return (
          l.title.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q)
        );
      });

      if (items.length === 0) continue;
      visibleCount += items.length;

      html += `
        <div class="nav-group">
          <div class="nav-group-title">${escapeHtml(cat.label)}</div>
          ${items
            .map(
              (l) => `
                <button class="nav-item ${l.id === state.lessonId ? "active" : ""}"
                        type="button"
                        data-lesson="${l.id}">
                  <span class="nav-num">${padNum(indexMap.get(l.id))}</span>
                  <span>${escapeHtml(l.title)}</span>
                </button>
              `
            )
            .join("")}
        </div>
      `;
    }

    lessonNav.innerHTML =
      visibleCount > 0
        ? html
        : `<div class="nav-empty">${escapeHtml(ui.noResults)}</div>`;

    const activeBtn = lessonNav.querySelector(".nav-item.active");
    if (activeBtn) {
      activeBtn.scrollIntoView({ block: "nearest" });
    }
  }

  function renderLesson() {
    const { categories, lessons, ui } = getContent();
    let idx = lessons.findIndex((l) => l.id === state.lessonId);
    if (idx === -1) {
      idx = 0;
      state.lessonId = lessons[0].id;
    }

    const lesson = lessons[idx];
    const cat = categories.find((c) => c.id === lesson.category);
    const prev = lessons[idx - 1];
    const next = lessons[idx + 1];

    document.title = `${lesson.title} — ${ui.siteTitle}`;

    const sectionsHtml = lesson.sections
      .map(
        (sec) => `
          <section class="lesson-section">
            <h2>${escapeHtml(sec.heading)}</h2>
            ${(sec.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
            ${sec.code ? renderCodeBlock(sec.code.content, sec.code.file, ui.copy) : ""}
          </section>
        `
      )
      .join("");

    mainContent.innerHTML = `
      <article class="lesson-article">
        <header class="lesson-header">
          <div class="lesson-meta">
            <span class="lesson-index-pill">${padNum(idx + 1)} / ${padNum(lessons.length)}</span>
            <span>${escapeHtml(cat ? cat.label : "")}</span>
          </div>
          <h1>${escapeHtml(lesson.title)}</h1>
          <p class="lesson-summary">${escapeHtml(lesson.summary)}</p>
        </header>

        ${sectionsHtml}

        <nav class="lesson-pager" aria-label="Pagination">
          ${
            prev
              ? `<button class="pager-btn prev" type="button" data-lesson="${prev.id}">
                   <small>← ${escapeHtml(ui.previous)}</small>
                   <strong>${escapeHtml(prev.title)}</strong>
                 </button>`
              : ""
          }
          ${
            next
              ? `<button class="pager-btn next" type="button" data-lesson="${next.id}">
                   <small>${escapeHtml(ui.next)} →</small>
                   <strong>${escapeHtml(next.title)}</strong>
                 </button>`
              : ""
          }
        </nav>
      </article>
    `;
  }

  function renderAll() {
    const { ui } = getContent();
    document.documentElement.lang = state.lang;
    siteTitle.textContent = ui.siteTitle;
    if (sidebarHeading) {
      sidebarHeading.textContent = state.lang === "en" ? "Lessons" : "Leçons";
    }
    filterInput.placeholder = ui.searchPlaceholder;
    menuToggle.setAttribute("aria-label", ui.menuLabel);
    themeToggle.setAttribute("aria-label", ui.themeLabel);
    langFr.classList.toggle("active", state.lang === "fr");
    langEn.classList.toggle("active", state.lang === "en");
    renderSidebar();
    renderLesson();
  }

  function openLesson(id, updateHash = true) {
    state.lessonId = id;
    if (updateHash) location.hash = `#${id}`;
    renderSidebar();
    renderLesson();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncFromHash() {
    const raw = location.hash.replace(/^#/, "");
    const { lessons } = getContent();
    if (raw && lessons.some((l) => l.id === raw)) {
      state.lessonId = raw;
    } else {
      state.lessonId = lessons[0].id;
    }
    renderAll();
  }

  // Events
  lessonNav.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lesson]");
    if (btn) openLesson(btn.getAttribute("data-lesson"));
  });

  mainContent.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      const text = decodeURIComponent(copyBtn.getAttribute("data-copy"));
      const { ui } = getContent();
      navigator.clipboard?.writeText(text).then(() => {
        copyBtn.textContent = `✓ ${ui.copied}`;
        copyBtn.classList.add("copied");
        setTimeout(() => {
          copyBtn.textContent = ui.copy;
          copyBtn.classList.remove("copied");
        }, 1400);
      });
      return;
    }

    const pagerBtn = e.target.closest("[data-lesson]");
    if (pagerBtn) openLesson(pagerBtn.getAttribute("data-lesson"));
  });

  filterInput.addEventListener("input", () => {
    state.filter = filterInput.value;
    renderSidebar();
  });

  [langFr, langEn].forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang === state.lang) return;
      state.lang = lang;
      localStorage.setItem(LANG_KEY, lang);
      renderAll();
    });
  });

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  menuToggle.addEventListener("click", () => {
    if (sidebar.classList.contains("open")) closeSidebar();
    else openSidebar();
  });
  menuClose.addEventListener("click", closeSidebar);
  sidebarOverlay.addEventListener("click", closeSidebar);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebar.classList.contains("open")) {
      closeSidebar();
      return;
    }
    if (document.activeElement === filterInput) return;

    const { lessons } = getContent();
    const idx = lessons.findIndex((l) => l.id === state.lessonId);
    if (e.key === "ArrowRight" && e.altKey && idx < lessons.length - 1) {
      e.preventDefault();
      openLesson(lessons[idx + 1].id);
    } else if (e.key === "ArrowLeft" && e.altKey && idx > 0) {
      e.preventDefault();
      openLesson(lessons[idx - 1].id);
    }
  });

  window.addEventListener("hashchange", syncFromHash);

  applyTheme(localStorage.getItem(THEME_KEY) || "dark");
  syncFromHash();
})();
