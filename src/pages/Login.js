import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FcGoogle } from 'react-icons/fc';

// Check if Firebase is properly configured
const isFirebaseConfigured = process.env.REACT_APP_FIREBASE_API_KEY && 
  process.env.REACT_APP_FIREBASE_API_KEY !== 'placeholder_api_key';

const Login = () => {
  const { currentUser, signInWithGoogle } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate('/dashboard');
    }
  }, [currentUser, navigate]);

  const handleGoogleSignIn = async () => {
    try {
      setError('');
      setLoading(true);
      
      if (!isFirebaseConfigured) {
        throw new Error('Firebase is not properly configured. Please set up your .env file with valid Firebase credentials.');
      }
      
      await signInWithGoogle();
      navigate('/dashboard');
    } catch (error) {
      if (error.message.includes('Firebase is not properly configured')) {
        setError('Firebase is not properly configured. Please set up your .env file with valid Firebase credentials.');
      } else {
        setError('Failed to sign in with Google. Please try again.');
      }
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-200px)]">
      <div className="bg-cardBg p-6 sm:p-8 rounded-lg shadow-md w-full max-w-md border border-gray-800">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-textLight">Welcome to Caption<span className="text-accent">AI</span></h2>
        <p className="text-center text-textGray mb-8">
          Sign in to access AI-powered caption and song suggestions for your social media posts.
        </p>
        
        {!isFirebaseConfigured && (
          <div className="bg-yellow-900 border border-yellow-700 text-yellow-200 px-4 py-3 rounded mb-4">
            <p className="font-bold">Development Mode</p>
            <p>Firebase is not configured. Please set up your .env file with valid Firebase credentials to enable authentication.</p>
          </div>
        )}
        
        {error && (
          <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        
        <button
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-dark border border-gray-700 text-textLight py-3 px-4 rounded-md hover:bg-gray-800 transition-all mb-4 hover:scale-105"
        >
          <FcGoogle size={24} />
          <span>Sign in with Google</span>
        </button>
        
        <div className="text-center mt-6">
          <p className="text-textGray text-sm">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;