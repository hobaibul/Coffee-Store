// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCYJFHsuwISXSDzFJiPAG3RC6As-kB2bl4",
  authDomain: "coffee-store-app-f085c.firebaseapp.com",
  projectId: "coffee-store-app-f085c",
  storageBucket: "coffee-store-app-f085c.firebasestorage.app",
  messagingSenderId: "192656601533",
  appId: "1:192656601533:web:a623bcd29afe6e74eba2d4"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);