// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";

import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyC5Q-66lWOj5kZCl1q7KvYD9ZO9pecFHkw",
  authDomain: "test-d3894.firebaseapp.com",
  databaseURL: "https://test-d3894-default-rtdb.firebaseio.com",
  projectId: "test-d3894",
  storageBucket: "test-d3894.firebasestorage.app",
  messagingSenderId: "154625590550",
  appId: "1:154625590550:web:76b15b53cdcc1cac80fc37",
  measurementId: "G-RL6508EXQ8"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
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

// Listen to solar sensor data
export function listenToSolarData(callback) {
  const sensorRef = ref(db, "solar_sensor");
  onValue(sensorRef, (snapshot) => {
    callback(snapshot.val());
  });

