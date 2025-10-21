import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import tmdb from '../services/tmdb';
import './SearchResults.css';
import { clearSearch } from '../store/slices/searchSlice';

import { useEffect } from 'react';

function SearchResults() {
  const { query, results, loading, error } = useSelector(state => state.search);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleBackToBrowse = () => {
    dispatch(clearSearch());
    navigate('/browse');
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Escape') {
        handleBackToBrowse();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  if (loading) {
    return (
      <div className="search-results">
        <div className="container">
          <div className="search-results__header">
            <button 
              className="search-results__back-btn"
              onClick={handleBackToBrowse}
            >
              <i className="bi bi-arrow-left"></i> Back to Browse
            </button>
          </div>
          <h2 className="search-results__title">Searching for "{query}"...</h2>
          <div className="search-results__loading">
            <i className="bi bi-arrow-repeat"></i>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="search-results">
        <div className="container">
          <div className="search-results__header">
            <button 
              className="search-results__back-btn"
              onClick={handleBackToBrowse}
            >
              <i className="bi bi-arrow-left"></i> Back to Browse
            </button>
          </div>
          <h2 className="search-results__title">Error</h2>
          <p className="search-results__subtitle">{error}</p>
        </div>
      </div>
    );
  }

  if (!query || query.trim() === '') {
    return (
      <div className="search-results">
        <div className="container">
          <div className="search-results__header">
            <button 
              className="search-results__back-btn"
              onClick={handleBackToBrowse}
            >
              <i className="bi bi-arrow-left"></i> Back to Browse
            </button>
          </div>
          <h2 className="search-results__title">Search for movies and TV shows</h2>
          <p className="search-results__subtitle">Find your favorite content</p>
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="search-results">
        <div className="container">
          <div className="search-results__header">
            <button 
              className="search-results__back-btn"
              onClick={handleBackToBrowse}
            >
              <i className="bi bi-arrow-left"></i> Back to Browse
            </button>
          </div>
          <h2 className="search-results__title">No results found for "{query}"</h2>
          <p className="search-results__subtitle">Try different keywords</p>
          <button 
            className="search-results__try-again"
            onClick={handleBackToBrowse}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Filter out items without images and limit to 20 results
  const filteredResults = results
    .filter(item => item.poster_path || item.backdrop_path)
    .slice(0, 20);

  return (
    <div className="search-results">
      <div className="container">
        {/* Back Button Header */}
        <div className="search-results__header">
          <button 
            className="search-results__back-btn"
            onClick={handleBackToBrowse}
          >
            <i className="bi bi-arrow-left"></i> Back to Browse
          </button>
        </div>

        <h2 className="search-results__title">Search Results for "{query}"</h2>
        <p className="search-results__count">{filteredResults.length} results found</p>
        
        <div className="search-results__grid">
          {filteredResults.map(item => (
            <div key={`${item.id}-${item.media_type}`} className="search-result__item">
              <img 
                src={tmdb.getImageUrl(item.poster_path || item.backdrop_path)}
                alt={item.title || item.name}
                className="search-result__image"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgdmlld0JveD0iMCAwIDMwMCA0NTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSI0NTAiIGZpbGw9IiMzMzMiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZG9taW5hbnQtYmFzZWxpbmU9ImNlbnRyYWwiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5OTkiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtZmFtaWx5PSJBcmlhbCI+Tm8gSW1hZ2U8L3RleHQ+PC9zdmc+';
                }}
              />
              <div className="search-result__info">
                <h3 className="search-result__title">{item.title || item.name}</h3>
                <p className="search-result__overview">
                  {item.overview ? (
                    item.overview.length > 150 
                      ? `${item.overview.substring(0, 150)}...` 
                      : item.overview
                  ) : 'No description available.'}
                </p>
                <div className="search-result__details">
                  <span className="search-result__rating">
                    <i className="bi bi-star-fill text-warning me-1"></i>
                    {item.vote_average?.toFixed(1) || 'N/A'}
                  </span>
                  <span className="search-result__type">
                    {item.media_type === 'movie' ? 'Movie' : 'TV Show'}
                  </span>
                  <span className="search-result__year">
                    {item.release_date ? new Date(item.release_date).getFullYear() : 
                     item.first_air_date ? new Date(item.first_air_date).getFullYear() : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchResults;