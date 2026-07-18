import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA7jZsXFn4tWHP2riCWbd5rF8CC22FoKqM",
  authDomain: "student-portal-s2006.firebaseapp.com",
  projectId: "student-portal-s2006",
  storageBucket: "student-portal-s2006.firebasestorage.app",
  messagingSenderId: "134077578109",
  appId: "1:134077578109:web:c5b22776cb46a17f11ea14"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);