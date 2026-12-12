
import { db, doc, getDoc, updateDoc, increment } from './fir
// firebase.js - FARMCHAIN V2 CLEAN + PUB BOSS - CORRIGÉ BOSS
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, onSnapshot, doc, setDoc, getDoc, updateDoc, deleteDoc, serverTimestamp, where, limit, increment, arrayUnion, arrayRemove } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyABZxbjq1HXEJq7PoKpXvUKBQFjrDZBJrQ",
  authDomain: "farmchain-tg.firebaseapp.com",
  projectId: "farmchain-tg",
  storageBucket: "farmchain-tg.firebasestorage.app",
  messagingSenderId: "602624234480",
  appId: "1:602624234480:web:536e4d61780d13bd630335"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut, collection, addDoc, getDocs, query, orderBy, onSnapshot, doc, setDoc, getDoc, updateDoc, deleteDoc, serverTimestamp, where, limit, increment, arrayUnion, arrayRemove };
