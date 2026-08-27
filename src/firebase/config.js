import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBBFM6Q1dEVJ0mqrp7xbMnuzYhX0wNKiHQ",
  authDomain: "crazy-chicken-ea472.firebaseapp.com",
  projectId: "crazy-chicken-ea472",
  storageBucket: "crazy-chicken-ea472.firebasestorage.app",
  messagingSenderId: "600618475112",
  appId: "1:600618475112:web:8392c9db035c87926be5dd",
  measurementId: "G-X2YY32LQ3G",
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firestore
export const db = getFirestore(app);

// Inicializar Authentication
export const auth = getAuth(app);
