import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { currentUser } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-dark">Welcome, {currentUser?.displayName || 'User'}!</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-dark">Caption Generator</h2>
          <p className="text-gray-600 mb-4">
            Upload an image or video and get AI-generated caption suggestions for your social media posts.
          </p>
          <Link 
            to="/caption-generator" 
            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition-colors inline-block"
          >
            Generate Captions
          </Link>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-dark">Song Suggestions</h2>
          <p className="text-gray-600 mb-4">
            Get AI-recommended background songs that match the mood and content of your media.
          </p>
          <Link 
            to="/song-suggestion" 
            className="bg-secondary text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition-colors inline-block"
          >
            Find Songs
          </Link>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4 text-dark">Recent Activity</h2>
        {/* This would be populated with actual user activity data */}
        <div className="text-gray-600">
          <p className="italic">No recent activity to display.</p>
        </div>
      </div>
      
      <div className="bg-light p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-dark">Quick Tips</h2>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>Upload high-quality images for better caption suggestions.</li>
          <li>Try different tone options to match your brand voice.</li>
          <li>Connect your social media accounts for direct posting.</li>
          <li>Save your favorite captions and songs for future use.</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;