// Firebase settings for ATP DUPR Session (project: ATP Events, shared with the event sites).
// These values are not secret: the Firestore rules decide who can change things.

export const firebaseConfig = {
  apiKey: "AIzaSyAykyvBpr-3H4_gCm--8tDN2IhV-2EFfj0",
  authDomain: "atp-events.firebaseapp.com",
  projectId: "atp-events",
  storageBucket: "atp-events.firebasestorage.app",
  messagingSenderId: "273200954086",
  appId: "1:273200954086:web:5e60331be74192b6741927"
};

// DUPR Session's document in the "sessions" collection.
// Settings live in sessions/dupr-session; each night in sessions/dupr-session/nights/<id>.
export const SESSION_DOC = "dupr-session";
