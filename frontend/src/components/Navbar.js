import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Quiz App
      </Link>
      
      <ul className="navbar-nav">
        <li><Link to="/quizzes" className="nav-link">Quizzes</Link></li>
        
        {user ? (
          <>
            {user.roles.includes('ROLE_ADMIN') && (
              <li><Link to="/admin" className="nav-link">Admin</Link></li>
            )}
            <li>
              <span className="nav-link">Hello, {user.firstName}</span>
            </li>
            <li>
              <button onClick={logout} className="btn btn-outline">
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li><Link to="/login" className="nav-link">Login</Link></li>
            <li><Link to="/register" className="nav-link">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;