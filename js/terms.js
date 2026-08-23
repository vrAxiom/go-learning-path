const INTRODUCED_TERMS_KEY = "go-learning-introduced-terms";

function loadIntroducedTerms() {
  try {
    const raw = localStorage.getItem(INTRODUCED_TERMS_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function saveIntroducedTerms(set) {
  localStorage.setItem(INTRODUCED_TERMS_KEY, JSON.stringify([...set]));
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Mark first-time concepts in lesson prose (not inside code fences).
 * Returns { text, introduced: string[] }
 */
function annotateLessonText(text, chapterId, introduced) {
  const terms = getTermsForChapter(chapterId);
  const newlyIntroduced = [];
  const parts = text.split(/(```[\s\S]*?```)/g);

  for (let pi = 0; pi < parts.length; pi++) {
    if (parts[pi].startsWith("```")) continue;

    for (const term of terms) {
      if (introduced.has(term.id)) continue;

      let matched = false;
      for (const pattern of term.patterns) {
        const re = new RegExp(escapeRegExp(pattern), "i");
        if (!re.test(parts[pi])) continue;

        parts[pi] = parts[pi].replace(re, (match) => `⟦TERM:${term.id}:${match}⟧`);
        introduced.add(term.id);
        newlyIntroduced.push(term.id);
        matched = true;
        break;
      }
      if (matched) break;
    }
  }

  return { text: parts.join(""), introduced: newlyIntroduced };
}

function termMarkersToHtml(html) {
  return html.replace(/⟦TERM:([a-z0-9-]+):([^⟧]+)⟧/g, (_, id, label) => {
    const entry = GLOSSARY[id];
    if (!entry) return label;
    return (
      `<span class="term-learn" tabindex="0" data-term="${id}" ` +
      `aria-label="${escapeHtml(entry.title)} — hover for explanation">` +
      `${escapeHtml(label)}<span class="term-dot" aria-hidden="true"></span></span>`
    );
  });
}

function ensureTermPopover() {
  let el = document.getElementById("term-popover");
  if (el) return el;
  el = document.createElement("div");
  el.id = "term-popover";
  el.className = "term-popover hidden";
  el.setAttribute("role", "tooltip");
  el.innerHTML = `
    <div class="term-popover-inner">
      <div class="term-popover-head">
        <span class="term-popover-badge">New concept</span>
        <strong class="term-popover-title"></strong>
      </div>
      <p class="term-popover-summary"></p>
      <pre class="term-popover-diagram hidden"></pre>
      <div class="term-popover-links"></div>
    </div>`;
  document.body.appendChild(el);
  return el;
}

function renderTermPopoverContent(entry) {
  const pop = ensureTermPopover();
  pop.querySelector(".term-popover-title").textContent = entry.title;
  pop.querySelector(".term-popover-summary").textContent = entry.summary || "";

  const diagram = pop.querySelector(".term-popover-diagram");
  if (entry.diagram) {
    diagram.textContent = entry.diagram;
    diagram.classList.remove("hidden");
  } else {
    diagram.classList.add("hidden");
  }

  const links = pop.querySelector(".term-popover-links");
  const parts = [];
  if (entry.docs) {
    parts.push(`<a href="${entry.docs}" target="_blank" rel="noopener noreferrer">Official docs ↗</a>`);
  }
  if (entry.video) {
    parts.push(`<a href="${entry.video}" target="_blank" rel="noopener noreferrer">Learn more (video/tour) ↗</a>`);
  }
  links.innerHTML = parts.join("");
  return pop;
}

function positionTermPopover(pop, anchor) {
  const rect = anchor.getBoundingClientRect();
  const margin = 10;
  pop.classList.remove("hidden");
  pop.style.visibility = "hidden";
  pop.style.left = "0px";
  pop.style.top = "0px";

  const pw = pop.offsetWidth;
  const ph = pop.offsetHeight;
  let left = rect.left + rect.width / 2 - pw / 2;
  let top = rect.bottom + margin;

  left = Math.max(margin, Math.min(left, window.innerWidth - pw - margin));
  if (top + ph > window.innerHeight - margin) {
    top = rect.top - ph - margin;
  }
  if (top < margin) top = margin;

  pop.style.left = `${left + window.scrollX}px`;
  pop.style.top = `${top + window.scrollY}px`;
  pop.style.visibility = "visible";
}

let activeTermAnchor = null;
let termHideTimer = null;

function showTermPopover(anchor) {
  const id = anchor.dataset.term;
  const entry = GLOSSARY[id];
  if (!entry) return;
  clearTimeout(termHideTimer);
  activeTermAnchor = anchor;
  const pop = renderTermPopoverContent(entry);
  positionTermPopover(pop, anchor);
  pop.classList.remove("hidden");
}

function hideTermPopover(delay = 120) {
  clearTimeout(termHideTimer);
  termHideTimer = setTimeout(() => {
    const pop = document.getElementById("term-popover");
    if (pop) pop.classList.add("hidden");
    activeTermAnchor = null;
  }, delay);
}

function initTermPopovers(root) {
  ensureTermPopover();
  const container = root || document;

  container.querySelectorAll(".term-learn").forEach((el) => {
    if (el.dataset.termBound) return;
    el.dataset.termBound = "1";

    el.addEventListener("mouseenter", () => showTermPopover(el));
    el.addEventListener("mouseleave", () => hideTermPopover());
    el.addEventListener("focus", () => showTermPopover(el));
    el.addEventListener("blur", () => hideTermPopover(0));

    el.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hideTermPopover(0);
    });
  });

  const pop = document.getElementById("term-popover");
  if (pop && !pop.dataset.bound) {
    pop.dataset.bound = "1";
    pop.addEventListener("mouseenter", () => clearTimeout(termHideTimer));
    pop.addEventListener("mouseleave", () => hideTermPopover());
  }
}

function bindLessonTermAnnotation(chapterId) {
  const introduced = loadIntroducedTerms();
  const before = introduced.size;

  window._annotateLesson = (text) => {
    const result = annotateLessonText(text, chapterId, introduced);
    if (result.introduced.length) saveIntroducedTerms(introduced);
    return result.text;
  };

  return introduced.size - before;
}

window.addEventListener(
  "scroll",
  () => {
    if (activeTermAnchor) showTermPopover(activeTermAnchor);
  },
  { passive: true }
);

window.addEventListener("resize", () => {
  if (activeTermAnchor) showTermPopover(activeTermAnchor);
});
