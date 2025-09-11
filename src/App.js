import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Context
import { useAuth } from './context/AuthContext';

// Layout Components
import Navbar from './components/layout/Navbar';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CaptionGenerator from './pages/CaptionGenerator';
import SongSuggestion from './pages/SongSuggestion';
import Profile from './pages/Profile';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  
  if (!currentUser) {
    return <Navigate to="/login" />;
  }
  
  return children;
};

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-dark">
      <Navbar />
      <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/caption-generator" 
                element={
                  <ProtectedRoute>
                    <CaptionGenerator />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/song-suggestion" 
                element={
                  <ProtectedRoute>
                    <SongSuggestion />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile" 
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                } 
              />
            </Routes>
      </main>
    </div>
  );
}

export default App;
