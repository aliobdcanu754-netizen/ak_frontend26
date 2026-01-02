import { UserContext } from '../UserContext';
import React, { useContext } from 'react';

import { Link, useNavigate } from 'react-router-dom';


const Navbar = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/register');
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          📈 AK Trading
        </Link>
      </div>
      
      <div className="nav-links">
        <Link to="/"><button>Home</button></Link>
        

        <Link to="/news"><button>News & Signals</button></Link>
        

        {!user && <Link to="/register"><button>Register/Login</button></Link>}
        
        <Link to="/about"><button>About Us</button></Link>
        
     
        {user && (
          <div className="user-controls">
            <span className="user-greeting">● {user}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;