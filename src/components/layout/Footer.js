import React from 'react';
import { Link } from 'react-router-dom';
import { FaMagic, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-textLight">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between">
          {/* Logo and description */}
          <div className="mb-8 md:mb-0 md:w-1/3">
            <Link to="/" className="text-2xl font-bold mb-4 flex items-center">
              <FaMagic className="mr-2 text-accent" />
              <span className="text-accent">Caption</span>
              <span className="text-purple-400">AI</span>
            </Link>
            <p className="text-gray-400 mb-4">Upload your image or video, and let AI generate perfect captions and song suggestions for your social media posts.</p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <FaTiktok size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-600 transition-colors">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick links */}
          <div className="mb-8 md:mb-0 md:w-1/4">
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/dashboard" className="text-gray-400 hover:text-accent transition-colors">Dashboard</Link></li>
              <li><Link to="/login" className="text-gray-400 hover:text-accent transition-colors">Get Started</Link></li>
            </ul>
          </div>
          
          {/* Support */}
          <div className="md:w-1/4">
            <h3 className="text-lg font-bold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-accent transition-colors">Help Center</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-accent transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} CaptionAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;