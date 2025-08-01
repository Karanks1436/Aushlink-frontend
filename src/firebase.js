// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA-t8e10dKuFbmYl1hrKpmwLx7_3IIHgV8",
  authDomain: "aushlink.firebaseapp.com",
  projectId: "aushlink",
  storageBucket: "aushlink.firebasestorage.app",
  messagingSenderId: "577517167717",
  appId: "1:577517167717:web:898c902303d6993bba928c",
  measurementId: "G-S9R1EZ5W7V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);