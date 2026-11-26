import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: "AIzaSyA2fGgLBB1tQB_XTzXXPkxDWMewdnw8oMM",
  authDomain: "chrome-extension-lead-sniper.firebaseapp.com",
  projectId: "chrome-extension-lead-sniper",
  storageBucket: "chrome-extension-lead-sniper.firebasestorage.app",
  messagingSenderId: "536482198134",
  appId: "1:536482198134:web:8a231aca891d0514652557",
  measurementId: "G-T5MHX3WC32"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;
