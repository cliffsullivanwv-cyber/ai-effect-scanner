/* ------------------------------------------------------------------
   Firebase settings for the AI Effect in Education scanner.

   (Filled in.) If this is ever set back to null, the game runs in "same device" mode:
   the scanner and the display page must be open in the same browser
   (for example, a laptop with a webcam that's also on the projector).

   To scan with your phone and show results on the classroom screen,
   follow the steps in README.md, then paste your web app config below.
   ------------------------------------------------------------------ */
window.TRAIL_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCNZsxv-D1LWmAIpWd9fT9RnHmsAdPE3G8",
  authDomain: "ai-effect-scanner.firebaseapp.com",
  databaseURL: "https://ai-effect-scanner-default-rtdb.firebaseio.com",
  projectId: "ai-effect-scanner",
  storageBucket: "ai-effect-scanner.firebasestorage.app",
  messagingSenderId: "302415867463",
  appId: "1:302415867463:web:2ac3e48f231320cd21cb62"
};

/* Example of what it looks like once filled in:

window.TRAIL_FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "ai-trail-effect.firebaseapp.com",
  databaseURL: "https://ai-trail-effect-default-rtdb.firebaseio.com",
  projectId: "ai-trail-effect",
  storageBucket: "ai-trail-effect.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abc123"
};
*/
