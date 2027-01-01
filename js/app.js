// App state, screen rendering and user actions
import { isFirebaseConfigured } from './firebase-config.js';
import { splashMarkup, authMarkup, siteMarkup } from './templates.js';
import * as authService from './auth.js';

const SPLASH_DURATION = 4500; // total time the splash screen shows (ms)
const SPLASH_FADE = 450; // fade-out at the end; matches the .splash transition in CSS

const app = document.querySelector('#app');
const state = {
  stage: 'splash', // 'splash', 'auth' or 'site'
  authMode: 'login', // 'login' or 'signup'
  authBusy: false,
  authError: '',
  currentUser: null,
  menuOpen: false,
};
let lastStage = null;

/* ---------- Rendering ---------- */

function render() {
  // Entrance animations run only when a new screen appears, not on every redraw
  app.classList.toggle('is-entering', state.stage !== lastStage);
  lastStage = state.stage;

  if (state.stage === 'splash') app.innerHTML = splashMarkup();
  else if (state.stage === 'auth') app.innerHTML = authMarkup(state);
  else app.innerHTML = siteMarkup(state);

  bindEvents();
}

function on(selector, event, handler) {
  document.querySelector(selector)?.addEventListener(event, handler);
}

function bindEvents() {
  if (state.stage === 'auth') {
    on('#welcome-link', 'click', (event) => {
      event.preventDefault();
      state.authError = '';
    });
    on('#switch-auth', 'click', switchAuthMode);
    on('#auth-form', 'submit', handleEmailAuth);
    on('#google-button', 'click', handleGoogleAuth);
    on('#guest-button', 'click', handleGuestAccess);
  }

  if (state.stage === 'site') {
    document.querySelectorAll('[data-go]').forEach((button) => {
      button.addEventListener('click', () => goTo(button.dataset.go));
    });
    on('#menu-toggle', 'click', () => setMenu(!state.menuOpen));
    on('#sign-out', 'click', signOut);
  }
}

/* ---------- Navigation ---------- */

// Opens or closes the mobile menu without redrawing the page
function setMenu(open) {
  state.menuOpen = open;
  document.querySelector('#main-nav')?.classList.toggle('nav-open', open);
  const toggle = document.querySelector('#menu-toggle');
  if (toggle) toggle.textContent = open ? '×' : '☰';
}

// Underlines the menu link for the section currently on screen
function updateActiveLink() {
  if (state.stage !== 'site') return;
  const line = window.innerHeight * 0.4;
  let current = 'home';
  for (const id of ['shop', 'story']) {
    if (document.getElementById(id).getBoundingClientRect().top <= line) current = id;
  }
  document.querySelectorAll('#main-nav button').forEach((button) => {
    button.classList.toggle('nav-active', button.dataset.go === current);
  });
}

function goTo(id) {
  setMenu(false);
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function enterSite(user) {
  Object.assign(state, { currentUser: user, stage: 'site', menuOpen: false, authBusy: false });
  render();
  window.scrollTo(0, 0);
}

function signOut() {
  if (!state.currentUser?.demo) authService.firebaseSignOut();
  Object.assign(state, { currentUser: null, stage: 'auth', authError: '' });
  render();
  window.scrollTo(0, 0);
}

/* ---------- Sign-in ---------- */

function showAuthError(message) {
  state.authError = message;
  state.authBusy = false;
  render();
}

function switchAuthMode() {
  state.authMode = state.authMode === 'login' ? 'signup' : 'login';
  state.authError = '';
  render();
}

// Loads Firebase, then runs a sign-in action and opens the site if it works
async function signInWith(action, missingConfigMessage) {
  state.authError = '';

  let ready = false;
  try {
    ready = await authService.loadFirebase();
  } catch (error) {
    console.error('Firebase could not be loaded:', error);
    missingConfigMessage = 'Firebase could not load. Check your internet connection and configuration.';
  }
  if (!ready) return showAuthError(missingConfigMessage);

  state.authBusy = true;
  render();
  try {
    const result = await action();
    enterSite(result.user);
  } catch (error) {
    showAuthError(authService.readableError(error.code));
  }
}

function handleEmailAuth(event) {
  event.preventDefault();
  const email = document.querySelector('#email').value.trim();
  const password = document.querySelector('#password').value;
  const action = state.authMode === 'signup' ? authService.emailSignUp : authService.emailSignIn;

  signInWith(
    () => action(email, password),
    'Add your Firebase configuration in js/firebase-config.js to activate email sign-in. Guest preview is available.',
  );
}

function handleGoogleAuth() {
  signInWith(
    authService.googleSignIn,
    'Add your Firebase configuration in js/firebase-config.js to activate Google sign-in. Guest preview is available.',
  );
}

function handleGuestAccess() {
  // Without Firebase, guests get a local demo preview
  if (!isFirebaseConfigured) return enterSite({ displayName: 'Guest', demo: true });
  signInWith(authService.guestSignIn);
}

/* ---------- Start ---------- */

window.addEventListener('scroll', updateActiveLink, { passive: true });

render();
window.setTimeout(() => {
  document.querySelector('#splash')?.classList.add('splash-leave');
}, SPLASH_DURATION - SPLASH_FADE);
window.setTimeout(() => {
  state.stage = 'auth';
  render();
}, SPLASH_DURATION);
