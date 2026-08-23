const STORAGE_KEY = "go-learning-progress";

const state = {
  currentChapter: null,
  activeTab: "learn",
  quizAnswers: {},
  quizSubmitted: false,
  progress: loadProgress(),
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { completed: [], quizScores: {} };
  } catch {
    return { completed: [], quizScores: {} };
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
}

function isChapterCompleted(id) {
  return state.progress.completed.includes(id);
}

function getCompletedCount() {
  return state.progress.completed.length;
}

function markChapterComplete(id, score) {
  if (!state.progress.completed.includes(id)) {
    state.progress.completed.push(id);
  }
  state.progress.quizScores[id] = score;
  saveProgress();
  renderSidebar();
}

function resetProgress() {
  state.progress = { completed: [], quizScores: {} };
  saveProgress();
  renderSidebar();
  if (state.currentChapter) renderChapter(state.currentChapter);
  else renderWelcome();
}

function init() {
  renderSidebar();
  renderWelcome();
  bindGlobalEvents();
}

function bindGlobalEvents() {
  document.getElementById("menu-toggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  document.getElementById("reset-progress").addEventListener("click", () => {
    if (confirm("Reset all progress? This cannot be undone.")) {
      resetProgress();
    }
  });
}

function renderSidebar() {
  const nav = document.getElementById("chapter-nav");
  const total = CHAPTERS.length;
  const done = getCompletedCount();
  const pct = Math.round((done / total) * 100);

  document.getElementById("progress-fill").style.width = `${pct}%`;
  document.getElementById("progress-text").textContent = `${done} of ${total} chapters complete`;

  const phaseBlocks = PHASES.map((phase) => {
    const items = CHAPTERS.filter((ch) => ch.phase === phase.id)
      .map((ch) => {
        const completed = isChapterCompleted(ch.id);
        const active = state.currentChapter === ch.id;
        return `
      <li class="chapter-nav-item">
        <button
          class="chapter-link${active ? " active" : ""}${completed ? " completed" : ""}"
          data-chapter="${ch.id}"
          aria-current="${active ? "page" : "false"}"
        >
          <span class="chapter-num">${completed ? "✓" : ch.id}</span>
          <span>${ch.title}</span>
        </button>
      </li>`;
      })
      .join("");
    return `
      <li class="phase-heading">
        <span class="phase-kicker">${phase.label}</span>
        <span class="phase-title">${phase.title}</span>
      </li>
      ${items}`;
  }).join("");

  nav.innerHTML = phaseBlocks;

  nav.querySelectorAll(".chapter-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.chapter, 10);
      navigateToChapter(id);
      document.getElementById("sidebar").classList.remove("open");
    });
  });
}

function renderWelcome() {
  state.currentChapter = null;
  state.activeTab = "learn";
  renderSidebar();

  const main = document.getElementById("main-content");
  main.innerHTML = `
    <div class="welcome">
      <h1>Learn Go, Chapter by Chapter</h1>
      <p>
        Two phases: <strong>Foundations</strong> then <strong>Advanced Topics</strong>.
        Read each chapter, take the quiz, and practice with exercises.
      </p>
      <div class="welcome-features">
        <div class="feature-card">
          <div class="icon">📖</div>
          <h4>Guided Lessons</h4>
          <p>Clear explanations with code examples for every concept.</p>
        </div>
        <div class="feature-card">
          <div class="icon">✅</div>
          <h4>Chapter Quizzes</h4>
          <p>Multiple-choice questions to verify you understood the material.</p>
        </div>
        <div class="feature-card">
          <div class="icon">💻</div>
          <h4>Exercises</h4>
          <p>Hands-on coding challenges with hints and solutions.</p>
        </div>
      </div>
      <button class="btn btn-primary" id="start-btn">Start Chapter 1 →</button>
      <button class="btn btn-secondary" id="start-phase2-btn" style="margin-left:0.5rem">Start Phase 2 →</button>
    </div>`;

  document.getElementById("start-btn").addEventListener("click", () => {
    navigateToChapter(1);
  });
  document.getElementById("start-phase2-btn").addEventListener("click", () => {
    const firstAdvanced = CHAPTERS.find((c) => c.phase === 2);
    if (firstAdvanced) navigateToChapter(firstAdvanced.id);
  });
}

function navigateToChapter(id) {
  state.currentChapter = id;
  state.activeTab = "learn";
  state.quizAnswers = {};
  state.quizSubmitted = false;
  renderSidebar();
  renderChapter(id);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderChapter(id) {
  const chapter = CHAPTERS.find((c) => c.id === id);
  if (!chapter) return;

  const phase = PHASES.find((p) => p.id === chapter.phase) || PHASES[0];
  const main = document.getElementById("main-content");
  const prev = CHAPTERS.find((c) => c.id === id - 1);
  const next = CHAPTERS.find((c) => c.id === id + 1);
  const completed = isChapterCompleted(id);
  const prevScore = state.progress.quizScores[id];

  main.innerHTML = `
    <div class="chapter-header">
      <div class="chapter-eyebrow">${phase.label} · ${phase.title} · Chapter ${chapter.id} of ${CHAPTERS.length}${completed ? " · ✓ Completed" : ""}</div>
      <h1 class="chapter-title">${chapter.title}</h1>
      <p class="chapter-summary">${chapter.summary}</p>
    </div>

    <div class="tab-bar" role="tablist">
      <button class="tab-btn active" data-tab="learn" role="tab" aria-selected="true">📖 Learn</button>
      <button class="tab-btn" data-tab="quiz" role="tab" aria-selected="false">✅ Quiz (${chapter.quiz.length})</button>
      <button class="tab-btn" data-tab="exercises" role="tab" aria-selected="false">💻 Exercises (${chapter.exercises.length})</button>
    </div>

    <div id="tab-learn" class="tab-panel active" role="tabpanel">
      ${renderLearnPanel(chapter)}
    </div>
    <div id="tab-quiz" class="tab-panel" role="tabpanel">
      ${renderQuizPanel(chapter, completed, prevScore)}
    </div>
    <div id="tab-exercises" class="tab-panel" role="tabpanel">
      ${renderExercisesPanel(chapter)}
    </div>

    <div class="chapter-footer">
      ${prev ? `<button class="btn btn-secondary" id="prev-chapter">← ${prev.title}</button>` : "<span></span>"}
      ${next ? `<button class="btn btn-primary" id="next-chapter">${next.title} →</button>` : `<button class="btn btn-primary" id="finish-btn">🎉 Finish Path</button>`}
    </div>`;

  bindChapterEvents(chapter, prev, next);
}

function renderLearnPanel(chapter) {
  return chapter.sections
    .map((sec) => {
      let bodyHtml = formatBody(sec.body);
      if (sec.code) {
        bodyHtml += `<pre><code>${escapeHtml(sec.code)}</code></pre>`;
      }
      return `
        <div class="section">
          <h3>${sec.heading}</h3>
          ${bodyHtml}
        </div>`;
    })
    .join("");
}

function formatBody(text) {
  const paragraphs = text.split("\n\n");
  return paragraphs
    .map((p) => {
      p = p.trim();
      if (p.startsWith("|")) {
        return `<div class="section-table">${markdownTableToHtml(p)}</div>`;
      }
      if (p.startsWith("```")) {
        const code = p.replace(/^```\w*\n?/, "").replace(/```$/, "");
        return `<pre><code>${escapeHtml(code)}</code></pre>`;
      }
      p = p.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      p = p.replace(/`([^`]+)`/g, "<code>$1</code>");
      return `<p>${p.replace(/\n/g, "<br>")}</p>`;
    })
    .join("");
}

function markdownTableToHtml(md) {
  const rows = md.trim().split("\n").filter((r) => !r.match(/^\|[-| ]+\|$/));
  if (rows.length === 0) return "";
  const html = rows
    .map((row, i) => {
      const cells = row.split("|").filter(Boolean).map((c) => c.trim());
      const tag = i === 0 ? "th" : "td";
      return `<tr>${cells.map((c) => `<${tag}>${c.replace(/`/g, "")}</${tag}>`).join("")}</tr>`;
    })
    .join("");
  return `<table style="width:100%;border-collapse:collapse;font-size:0.9rem;margin:0.75rem 0">
    <style>table td,table th{padding:0.5rem 0.75rem;border:1px solid var(--border);text-align:left}table th{background:var(--surface-2)}</style>
    ${html}</table>`;
}

function renderQuizPanel(chapter, completed, prevScore) {
  const threshold = Math.ceil(chapter.quiz.length * PASS_THRESHOLD);
  return `
    <div class="quiz-intro">
      Answer all <strong>${chapter.quiz.length}</strong> questions.
      You need at least <strong>${threshold}</strong> correct (${Math.round(PASS_THRESHOLD * 100)}%) to complete this chapter.
      ${completed && prevScore !== undefined ? `<br>Your best score: <strong>${prevScore.correct}/${prevScore.total}</strong>.` : ""}
    </div>
    <form id="quiz-form">
      ${chapter.quiz
        .map(
          (q, qi) => `
        <div class="quiz-question" id="quiz-q-${qi}" data-correct="${q.answer}">
          <div class="quiz-q-text">${qi + 1}. ${q.question}</div>
          <ul class="quiz-options">
            ${q.options
              .map(
                (opt, oi) => `
              <li>
                <label class="quiz-option" for="q${qi}-o${oi}">
                  <input type="radio" name="q${qi}" id="q${qi}-o${oi}" value="${oi}">
                  ${opt}
                </label>
              </li>`
              )
              .join("")}
          </ul>
        </div>`
        )
        .join("")}
      <div class="quiz-actions">
        <button type="submit" class="btn btn-primary">Submit Answers</button>
        <button type="button" class="btn btn-ghost" id="retry-quiz">Retry</button>
      </div>
      <div id="quiz-result" class="quiz-result hidden"></div>
    </form>`;
}

function renderExercisesPanel(chapter) {
  return chapter.exercises
    .map((ex, i) => {
      const lines = Math.min(24, Math.max(10, ex.starter.split("\n").length + 1));
      return `
    <div class="exercise-card" id="exercise-${i}">
      <div class="exercise-header" data-exercise="${i}">
        <span class="exercise-title">Exercise ${i + 1}: ${ex.title}</span>
        <span class="exercise-chevron">▼</span>
      </div>
      <div class="exercise-body">
        <p class="exercise-prompt">${ex.prompt}</p>
        <div class="exercise-label">Your Code <span class="exercise-label-hint">(editable)</span></div>
        <textarea
          class="exercise-editor"
          id="editor-${i}"
          rows="${lines}"
          spellcheck="false"
          autocomplete="off"
          autocapitalize="off"
          data-exercise="${i}"
          aria-label="Exercise ${i + 1} code editor"
        >${escapeHtml(ex.starter)}</textarea>
        <div class="exercise-toggle-row">
          <button type="button" class="btn btn-primary check-btn" data-exercise="${i}">✓ Check</button>
          <button type="button" class="btn btn-ghost reset-btn" data-exercise="${i}">↺ Reset</button>
          <button type="button" class="btn btn-ghost hint-btn" data-exercise="${i}">💡 Show Hint</button>
          <button type="button" class="btn btn-ghost solution-btn" data-exercise="${i}">👁 Show Solution</button>
        </div>
        <div id="check-${i}" class="exercise-check hidden"></div>
        <div id="hint-${i}" class="hidden">
          <div class="exercise-label">Hint</div>
          <p style="color:var(--warning);font-size:0.9rem">${ex.hint}</p>
        </div>
        <div id="solution-${i}" class="hidden">
          <div class="exercise-label">Solution</div>
          <pre><code>${escapeHtml(ex.solution)}</code></pre>
        </div>
      </div>
    </div>`;
    })
    .join("");
}

function bindChapterEvents(chapter, prev, next) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      state.activeTab = tab;
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.tab === tab);
        b.setAttribute("aria-selected", b.dataset.tab === tab);
      });
      document.querySelectorAll(".tab-panel").forEach((p) => {
        p.classList.toggle("active", p.id === `tab-${tab}`);
      });
    });
  });

  const quizForm = document.getElementById("quiz-form");
  if (quizForm) {
    quizForm.addEventListener("submit", (e) => {
      e.preventDefault();
      submitQuiz(chapter);
    });
    document.getElementById("retry-quiz").addEventListener("click", () => {
      state.quizSubmitted = false;
      quizForm.reset();
      document.getElementById("quiz-result").classList.add("hidden");
      document.querySelectorAll(".quiz-question").forEach((q) => {
        q.classList.remove("answered-correct", "answered-wrong");
      });
    });
  }

  document.querySelectorAll(".exercise-header").forEach((hdr) => {
    hdr.addEventListener("click", () => {
      document.getElementById(`exercise-${hdr.dataset.exercise}`).classList.toggle("open");
    });
  });

  document.querySelectorAll(".hint-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(`hint-${btn.dataset.exercise}`).classList.toggle("hidden");
    });
  });

  document.querySelectorAll(".solution-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(`solution-${btn.dataset.exercise}`).classList.toggle("hidden");
    });
  });

  document.querySelectorAll(".check-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = parseInt(btn.dataset.exercise, 10);
      const editor = document.getElementById(`editor-${i}`);
      const result = checkExercise(editor.value, chapter.exercises[i]);
      showExerciseCheck(i, result);
    });
  });

  document.querySelectorAll(".reset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = parseInt(btn.dataset.exercise, 10);
      document.getElementById(`editor-${i}`).value = chapter.exercises[i].starter;
      const box = document.getElementById(`check-${i}`);
      box.className = "exercise-check hidden";
      box.innerHTML = "";
    });
  });

  document.querySelectorAll(".exercise-editor").forEach((editor) => {
    editor.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      e.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      const pad = "    ";
      editor.value = editor.value.slice(0, start) + pad + editor.value.slice(end);
      editor.selectionStart = editor.selectionEnd = start + pad.length;
    });
  });

  if (prev) {
    document.getElementById("prev-chapter").addEventListener("click", () => navigateToChapter(prev.id));
  }
  if (next) {
    document.getElementById("next-chapter").addEventListener("click", () => navigateToChapter(next.id));
  } else {
    document.getElementById("finish-btn").addEventListener("click", () => {
      renderFinish();
    });
  }
}

function submitQuiz(chapter) {
  let correct = 0;
  const total = chapter.quiz.length;

  chapter.quiz.forEach((q, qi) => {
    const selected = document.querySelector(`input[name="q${qi}"]:checked`);
    const block = document.getElementById(`quiz-q-${qi}`);
    block.classList.remove("answered-correct", "answered-wrong");

    if (!selected) {
      block.classList.add("answered-wrong");
      return;
    }

    const answer = parseInt(selected.value, 10);
    if (answer === q.answer) {
      correct++;
      block.classList.add("answered-correct");
    } else {
      block.classList.add("answered-wrong");
    }
  });

  const passed = correct / total >= PASS_THRESHOLD;
  const resultEl = document.getElementById("quiz-result");
  resultEl.classList.remove("hidden", "pass", "fail");

  if (passed) {
    resultEl.classList.add("pass");
    resultEl.innerHTML = `🎉 Great job! You scored <strong>${correct}/${total}</strong> and completed this chapter.`;
    markChapterComplete(chapter.id, { correct, total });
  } else {
    resultEl.classList.add("fail");
    const needed = Math.ceil(total * PASS_THRESHOLD);
    resultEl.innerHTML = `You scored <strong>${correct}/${total}</strong>. You need at least <strong>${needed}</strong> correct to pass. Review the lesson and try again!`;
  }

  state.quizSubmitted = true;
  resultEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function stripGoComments(src) {
  return String(src || "")
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/\/\/.*$/gm, " ");
}

function extractGoStrings(src) {
  const found = [];
  const re = /"(?:\\.|[^"\\])*"/g;
  let m;
  const text = stripGoComments(src);
  while ((m = re.exec(text))) {
    found.push(m[0].toLowerCase());
  }
  return found;
}

function tokenizeGo(src) {
  const text = stripGoComments(src).toLowerCase();
  return text.match(/[a-z_][a-z0-9_]*|:=|==|!=|<=|>=|&&|\|\|/g) || [];
}

const GO_NOISE = new Set([
  "package",
  "main",
  "import",
  "fmt",
  "func",
  "return",
  "var",
  "const",
  "if",
  "else",
  "for",
  "true",
  "false",
  "nil",
  "int",
  "string",
  "bool",
  "float64",
  "error",
  "print",
  "println",
  "define",
  "here",
  "your",
  "code",
  "write",
  "implement",
]);

function meaningfulTokens(src) {
  return new Set(tokenizeGo(src).filter((t) => t.length > 1 && !GO_NOISE.has(t)));
}

function jaccard(a, b) {
  const union = new Set([...a, ...b]);
  if (union.size === 0) return 1;
  let inter = 0;
  a.forEach((x) => {
    if (b.has(x)) inter++;
  });
  return inter / union.size;
}

function checkExercise(userCode, exercise) {
  const user = userCode || "";
  const solution = exercise.solution || "";
  const starter = exercise.starter || "";
  const compact = stripGoComments(user).replace(/\s+/g, "");

  if (compact.length < 40) {
    return {
      ok: false,
      score: 0,
      message: "Write your solution in the editor first — there is not enough code to check.",
      missing: [],
    };
  }

  const userTokens = meaningfulTokens(user);
  const solTokens = meaningfulTokens(solution);
  const startTokens = meaningfulTokens(starter);
  const required = [...solTokens].filter((t) => !startTokens.has(t));
  const targets = required.length ? required : [...solTokens];
  const hits = targets.filter((t) => userTokens.has(t));
  const coverage = targets.length ? hits.length / targets.length : 1;

  const userStrings = new Set(extractGoStrings(user));
  const solStrings = extractGoStrings(solution).filter((s) => !extractGoStrings(starter).includes(s) && s.length > 2);
  const stringHits = solStrings.filter((s) => userStrings.has(s));
  const stringCoverage = solStrings.length ? stringHits.length / solStrings.length : 1;

  const added = [...userTokens].filter((t) => !startTokens.has(t));
  const sim = jaccard(userTokens, solTokens);
  const stillStarter = added.length === 0 && required.length > 0;

  const leftover = /your code here|implement here|write .+ here/i.test(user);
  const score = Math.round((coverage * 0.65 + stringCoverage * 0.2 + sim * 0.15) * 100);

  let ok = !stillStarter && coverage >= 0.55 && stringCoverage >= 0.4 && score >= 55;
  if (leftover && coverage < 0.8) ok = false;

  const missing = targets.filter((t) => !userTokens.has(t)).slice(0, 6);
  const missingStrings = solStrings.filter((s) => !userStrings.has(s)).slice(0, 3);

  if (ok) {
    return {
      ok: true,
      score,
      message: `Looks good — this is close enough to the intended solution (about ${score}% similar). Naming and extra details can differ.`,
      missing: [],
    };
  }

  const hints = [];
  if (stillStarter) hints.push("You still have the starter skeleton — add the missing types, functions, or logic.");
  if (missing.length) hints.push("Concepts still missing: " + missing.map((t) => `<code>${escapeHtml(t)}</code>`).join(", "));
  if (missingStrings.length) {
    hints.push("Expected output/text not found: " + missingStrings.map((s) => `<code>${escapeHtml(s)}</code>`).join(", "));
  }
  if (!hints.length) hints.push("The structure does not match the lesson closely enough. Compare with the hint or solution.");

  return {
    ok: false,
    score,
    message: `Not quite yet (about ${score}% similar). This check looks for the same ideas, not an exact character match.`,
    missing: hints,
  };
}

function showExerciseCheck(index, result) {
  const box = document.getElementById(`check-${index}`);
  box.classList.remove("hidden", "pass", "fail");
  box.classList.add(result.ok ? "pass" : "fail");
  const extra = result.missing && result.missing.length ? `<ul class="exercise-check-list">${result.missing.map((m) => `<li>${m}</li>`).join("")}</ul>` : "";
  box.innerHTML = `<strong>${result.ok ? "Correct" : "Keep going"}</strong> — ${result.message}${extra}`;
}

function renderFinish() {
  const done = getCompletedCount();
  const total = CHAPTERS.length;
  const main = document.getElementById("main-content");

  main.innerHTML = `
    <div class="welcome">
      <h1>${done === total ? "🎉 Congratulations!" : "Keep Going!"}</h1>
      <p>
        ${done === total
          ? "You've completed the entire Go learning path. You now have a solid foundation in Go programming!"
          : `You've completed ${done} of ${total} chapters. Finish the remaining chapters to complete the path.`}
      </p>
      <button class="btn btn-primary" id="back-home">Back to Start</button>
    </div>`;

  document.getElementById("back-home").addEventListener("click", renderWelcome);
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.addEventListener("DOMContentLoaded", init);
