// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC3zGHBZio6JrKV3ico26dmxVDtglh9WP4",
  authDomain: "bwchess.firebaseapp.com",
  projectId: "bwchess",
  storageBucket: "bwchess.firebasestorage.app",
  messagingSenderId: "801344362107",
  appId: "1:801344362107:web:b35b87f5465a4efc5974de",
  databaseURL: "https://bwchess-default-rtdb.asia-southeast1.firebasedatabase.app"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);