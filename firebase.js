// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyABZxbjq1HXEJq7PoKpXvUKBQFjrDZBJrQ",
  authDomain: "farmchain-tg.firebaseapp.com",
  databaseURL: "https://farmchain-tg-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "farmchain-tg",
  storageBucket: "farmchain-tg.firebasestorage.app",
  messagingSenderId: "602624234480",
  appId: "1:602624234480:web:536e4d61780d13bd630335"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
