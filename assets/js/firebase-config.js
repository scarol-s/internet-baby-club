import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC9472X8JiCBTpPnZYwCPSBEu5Ut9dqtRw",
  authDomain: "internet-baby-club.firebaseapp.com",
  projectId: "internet-baby-club",
  storageBucket: "internet-baby-club.firebasestorage.app",
  messagingSenderId: "626961243422",
  appId: "1:626961243422:web:523e08e9dd1134a552bd0f",
  measurementId: "G-RQKZNCB29G"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, db, googleProvider, signInWithPopup };