
import { initializeApp } from "firebase/app";
import { getDatabase } from 'firebase/database';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDB-h7VJYY9Rp74S5QPrJ4BhJnFtZkahTE",
  authDomain: "citiesdata-d32f7.firebaseapp.com",
  projectId: "citiesdata-d32f7",
  storageBucket: "citiesdata-d32f7.firebasestorage.app",
  messagingSenderId: "374316287904",
  appId: "1:374316287904:web:f37602cbdecb42b01346c5",
  measurementId: "G-8SFPXG4S0G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);