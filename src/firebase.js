// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA3e97rNm2O8vem2nrEZTUEp-4Ky1AF3oQ",
  authDomain: "utd-scc.firebaseapp.com",
  projectId: "utd-scc",
  storageBucket: "utd-scc.firebasestorage.app",
  messagingSenderId: "379681146104",
  appId: "1:379681146104:web:a1d0baa3e995e4e285270d",
  measurementId: "G-FJSS58Q54Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);