import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header>
      <div className="header-container">
        <Link to="/" className="logo">ServiceMarket</Link>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            {user ? (
              <>
                {user.role === 'customer' && <li><Link to="/customer">Dashboard</Link></li>}
                {user.role === 'technician' && <li><Link to="/technician">Dashboard</Link></li>}
                {user.role === 'admin' && <li><Link to="/admin">Admin</Link></li>}
                <li><button onClick={handleLogout}>Logout</button></li>
              </>
            ) : (
              <>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/signup">Sign Up</Link></li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;