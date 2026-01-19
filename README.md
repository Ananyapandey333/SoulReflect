# Gita Reflections – A Quiet Space Within

Gita Reflections is a small, calm, single‑page web application inspired by the Bhagavad Gita.  
It offers mood‑based verses and gentle reflection prompts to support self‑introspection without judgment or pressure.

The tone is intentionally soft, non‑preachy, and universal. This is not a productivity tool; it is a quiet emotional space.

## Features

- **Mood‑based entry**: Choose from moods like *Happy, Sad, Angry, Anxious, Lazy, Confused, Grateful*.
- **Aligned Gita verses**: Each mood maps to at least five Bhagavad Gita verses (English translations) with short, gentle interpretations.
- **Reflection prompts**: After each quote, the app offers a simple introspective question tailored to the selected mood.
- **Writing space**: A minimal textarea invites you to write freely; writing is optional and private.
- **Local reflections (optional)**: If allowed by the browser, reflections are saved **locally** in `localStorage`, per mood.
- **Soft, spiritual UI**: Minimal, responsive layout; earth‑tone palette; smooth, subtle UI states.

## Tech Stack

- **HTML**
- **CSS**
- **Vanilla JavaScript**

No backend or build tools are required.

## Running the App Locally

1. **Download or clone** this project folder to your machine.
2. Open the folder and locate the `index.html` file.
3. **Double‑click** `index.html` or open it directly in your preferred browser (Chrome, Edge, Firefox, etc.).
4. The app will load as a static page; no server is necessary.

If your browser has strict local file restrictions and something doesn’t load correctly, you can optionally:

- Run a very simple static server (for example, using `npx serve` or `python -m http.server`) in the project directory, and open the shown URL in your browser.

## File Overview

- `index.html` – The main page, structure of the app.
- `style.css` – All visual design: layout, color palette, typography, spacing, and subtle interactions.
- `quotes.js` – Structured data for Bhagavad Gita verses and mood‑specific reflection questions.
- `script.js` – Core app logic (mood selection, random quote selection, reflection behavior, and `localStorage` helpers).
- `README.md` – This document.

## Design & Interaction Notes

- **No analytics or accounts**: All behavior is client‑side only. Reflections are saved, if at all, only in your browser’s `localStorage`.
- **Non‑judgmental language**: Copy avoids telling users what they “should” feel; it simply invites them to notice and listen.
- **Random quote logic**: Verses are chosen at random per mood, with a small guard so the exact same verse is not immediately repeated.
- **Edge handling**:
  - If no mood is selected and the user requests a new verse or to save, the app gently asks them to choose a mood first.
  - If data is missing or `localStorage` is unavailable, the app falls back to safe defaults and never crashes.

## Spiritual & Emotional Intention

This application is meant to resemble **“a quiet space where one sits with oneself and listens.”**

It does not diagnose, fix, or promise outcomes.  
It simply offers verses, questions, and space — trusting your own inner wisdom to meet you where you are.


