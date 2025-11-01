import { useAuthContext } from '../hooks/useAuthContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuthContext();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Gratitude Journal
        </Link>
        
        <div className="nav-links">
          {user ? (
            <>
              <span className="nav-user">Hello, {user.username}</span>
              <button onClick={handleLogout} className="btn btn-secondary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;