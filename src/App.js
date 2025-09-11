import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';

// Layout Components
import Navbar from './components/layout/Navbar';

// Pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import CaptionGenerator from './pages/CaptionGenerator';
import SongSuggestion from './pages/SongSuggestion';
import Profile from './pages/Profile';

// No authentication required

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-dark">
      <Navbar />
      <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />

              <Route 
                path="/dashboard" 
                element={<Dashboard />} 
              />
              <Route 
                path="/caption-generator" 
                element={<CaptionGenerator />} 
              />
              <Route 
                path="/song-suggestion" 
                element={<SongSuggestion />} 
              />
              <Route 
                path="/profile" 
                element={<Profile />} 
              />
            </Routes>
      </main>
    </div>
  );
}

export default App;
