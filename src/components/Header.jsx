import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSelector, useDispatch } from 'react-redux';
import SearchBar from './SearchBar';
import './Header.css';
import { clearSearch } from '../store/slices/searchSlice'

function Header() {
  const { currentUser, logout } = useAuth();
  const { isSearching } = useSelector(state => state.search);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  async function handleLogout() {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  }

  // const handleHomeClick = () => {
  //   dispatch(clearSearch());
  //   navigate('/browse');
  // };

  return (
    <nav className={`navbar ${isSearching ? 'navbar--searching' : ''}`}>
      <div className="container-fluid">
        <Link to="/browse" className="navbar-brand">
          NETFLIX
        </Link>
        
        <div className="d-flex align-items-center">
          {/* Search Bar */}
          <SearchBar />
          
          {/* User Menu */}
          {currentUser && (
            <div className="d-flex align-items-center">
              <div className="header__user-info me-3">
                <span className="text-white">Welcome, {currentUser.email}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-danger">
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;