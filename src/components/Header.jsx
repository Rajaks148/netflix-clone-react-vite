import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSelector } from 'react-redux';

function Header() {
  const { logout } = useAuth();
  const currentUser = useSelector(state => state.auth.user);
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  }

  return (
    <nav className="navbar navbar-dark" style={{ backgroundColor: 'transparent', position: 'absolute', top: 0, width: '100%', zIndex: 1000 }}>
      <div className="container-fluid">
        <Link to="/browse" className="navbar-brand mb-0 h1 text-danger fw-bold fs-1">
          NETFLIX
        </Link>
        {currentUser && (
          <div className="d-flex align-items-center">
            <span className="text-white me-3">Welcome, {currentUser.email}</span>
            <button onClick={handleLogout} className="btn btn-danger">
              Sign Out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Header;