import { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom'; // Add useLocation
import { searchContent, clearSearch, setSearching } from '../store/slices/searchSlice';
import './SearchBar.css';

function SearchBar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation(); // Add this
  const { query, loading } = useSelector(state => state.search);
  const [localQuery, setLocalQuery] = useState(query);
  const [isFocused, setIsFocused] = useState(false);
  const searchRef = useRef(null);

  // Clear search when we're on the browse page
  useEffect(() => {
    if (location.pathname === '/browse' && localQuery) {
      setLocalQuery('');
      dispatch(clearSearch());
    }
  }, [location.pathname, dispatch]);

  // Debounced search - only navigate if we're not already on search page
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localQuery.trim()) {
        dispatch(searchContent(localQuery));
        // Only navigate if we're not already on the search page
        if (location.pathname !== '/search') {
          navigate('/search');
        }
      } else {
        dispatch(clearSearch());
        // If on search page and query is empty, go back to browse
        if (location.pathname === '/search') {
          navigate('/browse');
        }
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [localQuery, dispatch, navigate, location.pathname]); // Add location.pathname

  const handleInputChange = (e) => {
    setLocalQuery(e.target.value);
  };

  const handleClear = () => {
    setLocalQuery('');
    dispatch(clearSearch());
    setIsFocused(false);
    // Navigate back to browse when clearing search
    if (location.pathname === '/search') {
      navigate('/browse');
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
    dispatch(setSearching(true));
  };

  const handleBlur = () => {
    setTimeout(() => setIsFocused(false), 200);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && localQuery.trim()) {
      dispatch(searchContent(localQuery));
      if (location.pathname !== '/search') {
        navigate('/search');
      }
    }
  };

  return (
    <div className="search-bar" ref={searchRef}>
      <div className={`search-bar__container ${isFocused ? 'search-bar__container--focused' : ''}`}>
        <i className="bi bi-search search-bar__icon"></i>
        <input
          type="text"
          className="search-bar__input"
          placeholder="Titles, people, genres"
          value={localQuery}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyPress={handleKeyPress}
        />
        {localQuery && (
          <button 
            className="search-bar__clear"
            onClick={handleClear}
            type="button"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        )}
        {loading && (
          <div className="search-bar__loading">
            <i className="bi bi-arrow-repeat"></i>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchBar;