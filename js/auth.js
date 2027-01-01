// Firebase Authentication. The SDK is downloaded only when it is first needed.
import { firebaseConfig, isFirebaseConfigured } from './firebase-config.js';

const SDK_URL = 'https://www.gstatic.com/firebasejs/11.10.0';
let auth = null;
let sdk = null;

// Returns false when Firebase is not configured; throws if the SDK cannot load
export async function loadFirebase() {
  if (!isFirebaseConfigured) return false;
  if (auth) return true;

  const appSdk = await import(`${SDK_URL}/firebase-app.js`);
  sdk = await import(`${SDK_URL}/firebase-auth.js`);
  auth = sdk.getAuth(appSdk.initializeApp(firebaseConfig));
  return true;
}

export const emailSignUp = (email, password) => sdk.createUserWithEmailAndPassword(auth, email, password);
export const emailSignIn = (email, password) => sdk.signInWithEmailAndPassword(auth, email, password);
export const googleSignIn = () => sdk.signInWithPopup(auth, new sdk.GoogleAuthProvider());
export const guestSignIn = () => sdk.signInAnonymously(auth);

export function firebaseSignOut() {
  if (auth) sdk.signOut(auth).catch(() => {});
}

// Turns Firebase error codes into messages a visitor can understand
export function readableError(code = '') {
  const messages = {
    'auth/email-already-in-use': 'That email already has an account. Try signing in.',
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/weak-password': 'Please choose a stronger password.',
    'auth/popup-closed-by-user': 'The Google sign-in window was closed.',
    'auth/operation-not-allowed': 'This sign-in method is not enabled in Firebase yet.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/network-request-failed': 'Network problem. Please try again.',
  };
  return messages[code] || 'Something went wrong. Please try again.';
}
