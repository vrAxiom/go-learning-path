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

function patternRegex(pattern, useWord) {
  const core = escapeRegExp(pattern);
  if (!useWord || !/^[A-Za-z]/.test(pattern)) {
    return new RegExp(core, "i");
  }
  return new RegExp("(?:^|[^A-Za-z0-9_])(" + core + ")(?![A-Za-z0-9_])", "i");
}

function firstMatchIndex(text, pattern, useWord) {
  const re = patternRegex(pattern, useWord);
  const m = re.exec(text);
  if (!m) return null;
  if (m.length > 1 && m[1] !== undefined) {
    const inner = m[1];
    const start = m.index + m[0].indexOf(inner);
    return { start, end: start + inner.length, text: text.slice(start, start + inner.length) };
  }
  return { start: m.index, end: m.index + m[0].length, text: m[0] };
}

function rangesOverlap(a, b) {
  return a.start < b.end && b.start < a.end;
}

/**
 * Highlight every eligible glossary term the first time it appears in this
 * chapter view (Learn, quiz, exercises). Skips fenced code blocks.
 */
function annotateLessonText(text, chapterId, introduced) {
  const terms = getEligibleTerms(chapterId);
  const chunks = String(text || "").split(/(```[\s\S]*?```)/g);
  const newly = [];

  for (let i = 0; i < chunks.length; i++) {
    if (chunks[i].startsWith("```")) continue;

    const hits = [];
    for (const term of terms) {
      if (introduced.has(term.id)) continue;
      let best = null;
      for (const pattern of term.patterns) {
        const hit = firstMatchIndex(chunks[i], pattern, !!term.word);
        if (!hit) continue;
        if (!best || hit.start < best.start || (hit.start === best.start && hit.end - hit.start > best.end - best.start)) {
          best = hit;
        }
      }
      if (best) hits.push({ id: term.id, ...best });
    }

    hits.sort((a, b) => a.start - b.start || b.end - a.end - (a.end - a.start));
    const chosen = [];
    for (const hit of hits) {
      if (introduced.has(hit.id)) continue;
      if (chosen.some((c) => rangesOverlap(c, hit))) continue;
      chosen.push(hit);
      introduced.add(hit.id);
      newly.push(hit.id);
    }
    chosen.sort((a, b) => b.start - a.start);
    let out = chunks[i];
    for (const hit of chosen) {
      out = out.slice(0, hit.start) + "⟦TERM:" + hit.id + ":" + hit.text + "⟧" + out.slice(hit.end);
    }
    chunks[i] = out;
  }

  return { text: chunks.join(""), introduced: newly };
}

function annotatePlainHtml(text, chapterId) {
  if (typeof window._annotateLesson !== "function") return escapeHtml(text || "");
  return termMarkersToHtml(escapeHtml(window._annotateLesson(text || "")));
}

function termMarkersToHtml(html) {
  return html.replace(/⟦TERM:([a-z0-9-]+):([^⟧]+)⟧/g, (_, id, label) => {
    const entry = GLOSSARY[id];
    if (!entry) return label;
    return (
      `<span class="term-learn" tabindex="0" data-term="${id}" ` +
      `aria-describedby="term-popover" ` +
      `aria-label="${escapeHtml(entry.title)}. New concept. Hover or focus for explanation.">` +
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

function youtubeIdFromUrl(url) {
  const m = String(url || "").match(/(?:v=|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : "";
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
    const yt = youtubeIdFromUrl(entry.video);
    const label = yt ? "YouTube video ↗" : "Interactive tour ↗";
    parts.push(`<a href="${entry.video}" target="_blank" rel="noopener noreferrer">${label}</a>`);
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
}

function hideTermPopover(delay = 160) {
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
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showTermPopover(el);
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
  window._annotateLesson = (text) => {
    const result = annotateLessonText(text, chapterId, introduced);
    if (result.introduced.length) saveIntroducedTerms(introduced);
    return result.text;
  };
}

function renderChapterTermStrip(chapter) {
  const terms = getTermsIntroducedIn(chapter.id);
  if (!terms.length) return "";
  const chips = terms
    .map(
      (t) =>
        `<button type="button" class="term-chip term-learn" data-term="${t.id}">${escapeHtml(t.title)}</button>`
    )
    .join("");
  return `<div class="term-strip" role="note">
      <span class="term-strip-label">New this chapter — hover a term</span>
      <div class="term-strip-chips">${chips}</div>
    </div>`;
}

if (typeof window !== "undefined") {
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
}
