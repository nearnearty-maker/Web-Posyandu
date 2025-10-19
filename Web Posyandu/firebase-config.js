// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBDvND7Kl6xoOnPwQ17R86MttsYKOudeGI",
  authDomain: "posyandu-7c0ea.firebaseapp.com",
  projectId: "posyandu-7c0ea",
  storageBucket: "posyandu-7c0ea.firebasestorage.app",
  messagingSenderId: "912982506016",
  appId: "1:912982506016:web:6c978c69954a2b51401a45",
  measurementId: "G-M2L7X5PWF5"
};

// Init Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
