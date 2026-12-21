import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "automate-ai-cfcb7.firebaseapp.com",
  projectId: "automate-ai-cfcb7",
  storageBucket: "automate-ai-cfcb7.firebasestorage.app",
  messagingSenderId: "820543487945",
  appId: "1:820543487945:web:776cbeda67b1540c377218"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()