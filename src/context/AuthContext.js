import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

// Flag to check if Firebase is properly configured
const isFirebaseConfigured = process.env.REACT_APP_FIREBASE_API_KEY && 
  process.env.REACT_APP_FIREBASE_API_KEY !== 'placeholder_api_key';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign in with Google
  const signInWithGoogle = async () => {
    try {
      if (!isFirebaseConfigured) {
        console.error('Firebase is not properly configured. Please set up your .env file with valid Firebase credentials.');
        throw new Error('Firebase is not properly configured. Please set up your .env file with valid Firebase credentials.');
      }
      return await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Error signing in with Google:', error);
      throw error;
    }
  };

  // Sign out
  const logOut = async () => {
    try {
      return await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  useEffect(() => {
    let unsubscribe = () => {};
    
    try {
      if (isFirebaseConfigured) {
        unsubscribe = onAuthStateChanged(auth, (user) => {
          setCurrentUser(user);
          setLoading(false);
        });
      } else {
        console.warn('Firebase is not properly configured. Authentication features will not work.');
        setLoading(false);
      }
    } catch (error) {
      console.error('Error setting up auth state listener:', error);
      setLoading(false);
    }

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    signInWithGoogle,
    logOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};