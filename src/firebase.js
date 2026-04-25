import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBBzxGVVE2rQaxdn0bh9ExPZW-DJhP26fs",
  authDomain: "house-app-a60c6.firebaseapp.com",
  projectId: "house-app-a60c6",
  storageBucket: "house-app-a60c6.appspot.com",
  messagingSenderId: "364345873298",
  appId: "1:364345873298:web:459c04faf6667e5cb1e74b",
  measurementId: "G-99X4GP7L02"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
