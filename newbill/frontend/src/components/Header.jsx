import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
      setIsAuthenticated(false);
      // ✨ Direct to login page
      navigate('/login');
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold flex items-center">
            <i className="fas fa-tools mr-2"></i>
            SIRAMIK WELDING WORKERS
          </h1>
          <button
            onClick={handleLogout}
            className="btn bg-red-500 hover:bg-red-600 text-white"
          >
            <i className="fas fa-sign-out-alt mr-1"></i>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;