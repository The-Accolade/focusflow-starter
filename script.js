// ============================================================
// FOCUSFLOW — STARTER JAVASCRIPT
// The Proxy Academy · Cohort 1
//
// INSTRUCTOR NOTE:
// The dark mode toggle is pre-written so it works from
// Lesson 9 without students needing to understand it fully.
// Brief explanation: "This reads the button click, swaps
// the theme, and remembers the choice. You will write code
// exactly like this yourself in Cohort 2."
//
// The greeting function is also pre-written — gives students
// an early win (dynamic text!) in Lesson 5 without JS theory.
//
// Everything else is empty. Cohort 2 fills it in.
// ============================================================

'use strict';


// ── GREETING ────────────────────────────────────────────────
// Updates the welcome banner based on the time of day.
// Students uncomment this block in Lesson 5.

/*
const greetingEl = document.getElementById('greeting');

if (greetingEl) {
  const hour    = new Date().getHours();
  let greeting  = 'Good evening';

  if (hour >= 5  && hour < 12) greeting = 'Good morning';
  if (hour >= 12 && hour < 18) greeting = 'Good afternoon';

  greetingEl.textContent = greeting + '! 👋';
}
*/


// ── DARK MODE TOGGLE ─────────────────────────────────────────
// Switches between light and dark theme.
// Students uncomment this block in Lesson 9.

/*
const themeToggle = document.getElementById('theme-toggle');
const html        = document.documentElement;

function setTheme(theme) {
  if (theme === 'dark') {
    html.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️ Light Mode';
  } else {
    html.removeAttribute('data-theme');
    themeToggle.textContent = '🌙 Dark Mode';
  }
  localStorage.setItem('focusflow-theme', theme);
}

// Load saved preference when the page opens
const savedTheme = localStorage.getItem('focusflow-theme') || 'light';
setTheme(savedTheme);

// Toggle on button click
themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});
*/


// ============================================================
// COHORT 2 ADDS EVERYTHING BELOW THIS LINE
// Tasks · Habits · Timer · localStorage · Search · API
// ============================================================
