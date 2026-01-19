// script.js
// Core interaction logic for the Gita Reflections app.
// - Handles mood selection
// - Random, non-immediate‑repeat quote selection
// - Reflection questions
// - Optional localStorage saving of reflections

const moodPanel = document.getElementById("mood-panel");
const quotePanel = document.getElementById("quote-panel");
const currentMoodLabelEl = document.getElementById("current-mood-label");
const verseTextEl = document.getElementById("verse-text");
const verseRefEl = document.getElementById("verse-ref");
const verseInterpEl = document.getElementById("verse-interpretation");
const reflectionQuestionEl = document.getElementById("reflection-question");
const reflectionInputEl = document.getElementById("reflection-input");
const saveNoteEl = document.getElementById("save-note");

const changeMoodBtn = document.getElementById("change-mood-btn");
const newQuoteBtn = document.getElementById("new-quote-btn");
const saveReflectionBtn = document.getElementById("save-reflection-btn");

// Track last quote index per mood to avoid immediate repetition.
const lastQuoteIndexByMood = {};

// Simple key for localStorage; reflections are stored per mood.
const STORAGE_KEY = "gita_reflections_by_mood_v1";

/**
 * Safely read stored reflections from localStorage.
 * If unavailable or invalid, returns an empty object.
 */
function readStoredReflections() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

/**
 * Safely write reflections to localStorage.
 */
function writeStoredReflections(reflections) {
  try {
    const serialized = JSON.stringify(reflections);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    return true;
  } catch {
    return false;
  }
}

/**
 * Choose a random index from 0..(length-1), avoiding lastIdx if possible.
 */
function getRandomIndex(length, lastIdx) {
  if (length <= 1) return 0;
  let idx = Math.floor(Math.random() * length);
  if (lastIdx != null && length > 1 && idx === lastIdx) {
    idx = (idx + 1) % length;
  }
  return idx;
}

/**
 * Choose a random quote object for the given mood.
 */
function getRandomQuoteForMood(mood) {
  const list = gitaQuotesByMood[mood];
  if (!Array.isArray(list) || list.length === 0) {
    return null;
  }
  const lastIdx = lastQuoteIndexByMood[mood];
  const idx = getRandomIndex(list.length, lastIdx);
  lastQuoteIndexByMood[mood] = idx;
  return list[idx];
}

/**
 * Choose a random reflection question for the given mood.
 */
function getRandomQuestionForMood(mood) {
  const list = reflectionQuestionsByMood[mood];
  if (!Array.isArray(list) || list.length === 0) {
    return "What is this emotion asking you to notice right now?";
  }
  const idx = Math.floor(Math.random() * list.length);
  return list[idx];
}

/**
 * Render quote and reflection question for a selected mood.
 */
function renderForMood(mood) {
  if (!mood || !gitaQuotesByMood[mood]) {
    return;
  }

  const quote = getRandomQuoteForMood(mood);
  if (!quote) {
    verseTextEl.textContent =
      "A quiet space sometimes holds no words. When no verse appears, you may simply rest with your own breath.";
    verseRefEl.textContent = "";
    verseInterpEl.textContent = "";
  } else {
    verseTextEl.textContent = quote.text;
    verseRefEl.textContent = quote.ref || "";
    verseInterpEl.textContent = quote.interpretation || "";
  }

  reflectionQuestionEl.textContent = getRandomQuestionForMood(mood);

  // Load any existing reflection for this mood from localStorage.
  const stored = readStoredReflections();
  reflectionInputEl.value = stored[mood] || "";

  // Label the current mood softly.
  currentMoodLabelEl.textContent = moodLabelForDisplay(mood);

  // Show quote panel.
  quotePanel.classList.remove("hidden");
  // Ensure the main layout shows quote panel clearly.
  quotePanel.scrollIntoView({ behavior: "smooth", block: "start" });

  // Clear any previous status messages.
  clearSaveNote();
}

/**
 * Convert mood identifier into a soft, descriptive label.
 */
function moodLabelForDisplay(mood) {
  const base = mood.charAt(0).toUpperCase() + mood.slice(1);
  return `${base} — sitting with this feeling`;
}

/**
 * Persist current reflection for the given mood.
 */
function saveReflection(mood) {
  if (!mood) {
    setSaveNote("Please choose a mood before saving a reflection.", true);
    return;
  }
  const text = reflectionInputEl.value || "";
  const reflections = readStoredReflections();
  reflections[mood] = text;
  const ok = writeStoredReflections(reflections);
  if (ok) {
    setSaveNote("Your reflection has been gently saved in this browser.", false);
  } else {
    setSaveNote("Unable to save here, but your reflection still matters.", true);
  }
}

/**
 * Set feedback under the save button.
 */
function setSaveNote(message, isError) {
  saveNoteEl.textContent = message;
  saveNoteEl.classList.remove("save-note--saved", "save-note--error");
  if (isError) {
    saveNoteEl.classList.add("save-note--error");
  } else {
    saveNoteEl.classList.add("save-note--saved");
  }
}

/**
 * Clear feedback message style while leaving the base informational text if needed.
 */
function clearSaveNote() {
  saveNoteEl.textContent =
    "Saved privately in this browser only. You may clear your text at any time.";
  saveNoteEl.classList.remove("save-note--saved", "save-note--error");
}

/**
 * Reset UI back to mood selection focus.
 */
function resetToMoodSelection() {
  quotePanel.classList.add("hidden");
  clearSaveNote();
  reflectionInputEl.value = "";
  // Keep scrolling gentle on reset.
  moodPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Attach event listeners once DOM is ready.
document.addEventListener("DOMContentLoaded", () => {
  const moodButtons = moodPanel.querySelectorAll(".mood-card");
  let currentMood = null;

  moodButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMood = btn.getAttribute("data-mood");
      renderForMood(currentMood);
    });
  });

  changeMoodBtn.addEventListener("click", () => {
    currentMood = null;
    resetToMoodSelection();
  });

  newQuoteBtn.addEventListener("click", () => {
    if (!currentMood) {
      setSaveNote("Please choose a mood first; then you can see verses for it.", true);
      return;
    }
    renderForMood(currentMood);
  });

  saveReflectionBtn.addEventListener("click", () => {
    saveReflection(currentMood);
  });

  // If localStorage already holds reflections, nothing special is required,
  // but this hook ensures we gracefully handle environments without it.
  try {
    window.localStorage;
  } catch {
    setSaveNote(
      "This browser does not allow private saving, but you are still welcome to write.",
      true
    );
  }
});


