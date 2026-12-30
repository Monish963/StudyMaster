
// Firebase App SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

// Firestore SDK
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


// Firebase Configuration

const firebaseConfig = {
  apiKey: "AIzaSyBerFh41aYN2ohCSjC3Qs0fhA0FlN7fRzk",
  authDomain: "studymaster-5e30b.firebaseapp.com",
  projectId: "studymaster-5e30b",
  storageBucket: "studymaster-5e30b.firebasestorage.app",
  messagingSenderId: "1098672328197",
  appId: "1:1098672328197:web:bc8d54ab2e5ed4991fd66c",
  measurementId: "G-ZZ92QEKK3P"
};


// Initialize Firebase

const app = initializeApp(firebaseConfig);


// Firestore Database

const db = getFirestore(app);


// Export Database

export { db };
