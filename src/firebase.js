// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// My web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAISy7xnEnsTJOg5sYSxmieZCUBKqa9jm4",
  authDomain: "gatepass-system-3a410.firebaseapp.com",
  projectId: "gatepass-system-3a410",
  storageBucket: "gatepass-system-3a410.firebasestorage.app",
  messagingSenderId: "685278711289",
  appId: "1:685278711289:web:439bb9742b9e1c23ee0128"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services for use in other parts of the app
export const db = getFirestore(app);
export const auth = getAuth(app);