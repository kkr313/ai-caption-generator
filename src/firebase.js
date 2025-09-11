import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || 'placeholder_api_key',
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || 'placeholder-project.firebaseapp.com',
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || 'placeholder-project',
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || 'placeholder-project.appspot.com',
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || '123456789012',
  appId: process.env.REACT_APP_FIREBASE_APP_ID || '1:123456789012:web:abcdef1234567890',
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID || 'G-ABCDEFGHIJ'
};

// Check if Firebase config is using placeholder values
const isUsingPlaceholders = firebaseConfig.apiKey === 'placeholder_api_key';

// Initialize Firebase with error handling
let app, auth, db, storage, googleProvider;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
  googleProvider = new GoogleAuthProvider();
  
  if (isUsingPlaceholders) {
    console.warn('Using placeholder Firebase configuration. Please set up your .env file with valid Firebase credentials.');
  }
} catch (error) {
  console.error('Error initializing Firebase:', error);
  // Create mock objects to prevent app from crashing
  auth = { currentUser: null };
  db = {};
  storage = {};
  googleProvider = {};
}

export { auth, db, storage, googleProvider };