import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
// IMPORTANT: Replace these values with your actual Firebase project config
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyD0wzm5HrzjjE_LDwESAsYvoJEcT8ILcbY",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "mentora-ai-24d95.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "mentora-ai-24d95",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "mentora-ai-24d95.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "421433080491",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:421433080491:web:8c427502c8aef0cc13d5ee"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
