// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDAFJCpN0E6xhZqmKmDLHFyqs4CZHlkgwE",
  authDomain: "realtime-dashboard-2-6206f.firebaseapp.com",
  projectId: "realtime-dashboard-2-6206f",
  storageBucket: "realtime-dashboard-2-6206f.firebasestorage.app",
  messagingSenderId: "441136412117",
  appId: "1:441136412117:web:32c8f77449422fca96b95c",
  measurementId: "G-YDB48S4MPT"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export function listenToAuthState(callback) {
  onAuthStateChanged(auth, callback);
}

export async function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signup(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}

export async function logout() {
  return signOut(auth);
}