import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCbmDArtSVQ7LRR-FJ0CR8bsX5RitQaGDk",
  authDomain: "campuslostandfound-c856c.firebaseapp.com",
  projectId: "campuslostandfound-c856c",
  storageBucket: "campuslostandfound-c856c.firebasestorage.app",
  messagingSenderId: "486159409103",
  appId: "1:486159409103:web:9282fa4d84d9d6d5b7fcba"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
