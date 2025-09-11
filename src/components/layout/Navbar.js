import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaBars, FaTimes, FaMagic } from 'react-icons/fa';

const Navbar = () => {
  const { currentUser, logOut } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logOut();
      navigate('/');
      setIsMenuOpen(false);
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-dark shadow-md border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center">
            <FaMagic className="text-accent text-2xl mr-2" />
            <span className="text-2xl font-bold text-textLight">Caption<span className="text-accent">AI</span></span>
          </Link>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden text-textLight focus:outline-none"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
          
          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-6">            
            {currentUser ? (
              <Link 
                to="/dashboard" 
                className="bg-gradient-to-r from-accent to-purple-600 text-white px-6 py-2 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
              >
                Get Started
              </Link>
            ) : (
              <Link 
                to="/login" 
                className="bg-gradient-to-r from-accent to-purple-600 text-white px-6 py-2 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-3">              
              {currentUser ? (
                <Link 
                  to="/dashboard" 
                  className="text-accent font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Started
                </Link>
              ) : (
                <Link 
                  to="/login" 
                  className="text-accent font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Started
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;