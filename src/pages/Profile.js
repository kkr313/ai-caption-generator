import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FaInstagram, FaTiktok, FaYoutube, FaFacebook } from 'react-icons/fa';

const Profile = () => {
  const { currentUser, logOut } = useAuth();
  const [connectedAccounts, setConnectedAccounts] = useState({
    instagram: false,
    tiktok: false,
    youtube: false,
    facebook: false
  });

  const connectAccount = (platform) => {
    // In a real application, this would open OAuth flow for the platform
    // For demo purposes, we'll just toggle the state
    setConnectedAccounts({
      ...connectedAccounts,
      [platform]: !connectedAccounts[platform]
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-dark">Profile</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-col items-center">
              {currentUser?.photoURL ? (
                <img 
                  src={currentUser.photoURL} 
                  alt="Profile" 
                  className="w-24 h-24 rounded-full mb-4"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold mb-4">
                  {currentUser?.displayName?.charAt(0) || 'U'}
                </div>
              )}
              
              <h2 className="text-xl font-semibold text-dark">{currentUser?.displayName || 'User'}</h2>
              <p className="text-gray-500 text-sm mt-1">{currentUser?.email}</p>
              
              <button 
                onClick={logOut}
                className="mt-6 text-red-500 hover:text-red-700 text-sm font-medium"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
        
        <div className="md:col-span-2">
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-xl font-semibold mb-4 text-dark">Connected Social Media Accounts</h2>
            <p className="text-gray-600 mb-6">
              Connect your social media accounts to post captions and songs directly from the app.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
                <div className="flex items-center">
                  <FaInstagram className="text-pink-500 text-2xl mr-3" />
                  <div>
                    <h3 className="font-medium text-dark">Instagram</h3>
                    <p className="text-sm text-gray-500">{connectedAccounts.instagram ? 'Connected' : 'Not connected'}</p>
                  </div>
                </div>
                <button 
                  onClick={() => connectAccount('instagram')}
                  className={`px-4 py-2 rounded-md text-sm font-medium ${connectedAccounts.instagram ? 'bg-gray-200 text-gray-700' : 'bg-primary text-white'}`}
                >
                  {connectedAccounts.instagram ? 'Disconnect' : 'Connect'}
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
                <div className="flex items-center">
                  <FaTiktok className="text-black text-2xl mr-3" />
                  <div>
                    <h3 className="font-medium text-dark">TikTok</h3>
                    <p className="text-sm text-gray-500">{connectedAccounts.tiktok ? 'Connected' : 'Not connected'}</p>
                  </div>
                </div>
                <button 
                  onClick={() => connectAccount('tiktok')}
                  className={`px-4 py-2 rounded-md text-sm font-medium ${connectedAccounts.tiktok ? 'bg-gray-200 text-gray-700' : 'bg-primary text-white'}`}
                >
                  {connectedAccounts.tiktok ? 'Disconnect' : 'Connect'}
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
                <div className="flex items-center">
                  <FaYoutube className="text-red-600 text-2xl mr-3" />
                  <div>
                    <h3 className="font-medium text-dark">YouTube</h3>
                    <p className="text-sm text-gray-500">{connectedAccounts.youtube ? 'Connected' : 'Not connected'}</p>
                  </div>
                </div>
                <button 
                  onClick={() => connectAccount('youtube')}
                  className={`px-4 py-2 rounded-md text-sm font-medium ${connectedAccounts.youtube ? 'bg-gray-200 text-gray-700' : 'bg-primary text-white'}`}
                >
                  {connectedAccounts.youtube ? 'Disconnect' : 'Connect'}
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-md">
                <div className="flex items-center">
                  <FaFacebook className="text-blue-600 text-2xl mr-3" />
                  <div>
                    <h3 className="font-medium text-dark">Facebook</h3>
                    <p className="text-sm text-gray-500">{connectedAccounts.facebook ? 'Connected' : 'Not connected'}</p>
                  </div>
                </div>
                <button 
                  onClick={() => connectAccount('facebook')}
                  className={`px-4 py-2 rounded-md text-sm font-medium ${connectedAccounts.facebook ? 'bg-gray-200 text-gray-700' : 'bg-primary text-white'}`}
                >
                  {connectedAccounts.facebook ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-dark">Preferences</h2>
            
            <div className="space-y-4">
              <div>
                <label className="flex items-center">
                  <input type="checkbox" className="form-checkbox h-5 w-5 text-primary" />
                  <span className="ml-2 text-gray-700">Email notifications for new features</span>
                </label>
              </div>
              
              <div>
                <label className="flex items-center">
                  <input type="checkbox" className="form-checkbox h-5 w-5 text-primary" />
                  <span className="ml-2 text-gray-700">Save caption and song history</span>
                </label>
              </div>
              
              <div>
                <label className="flex items-center">
                  <input type="checkbox" className="form-checkbox h-5 w-5 text-primary" />
                  <span className="ml-2 text-gray-700">Dark mode (coming soon)</span>
                </label>
              </div>
            </div>
            
            <button className="mt-6 bg-primary text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition-colors">
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;