import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMoviesByCategory } from '../store/slices/movieSlice';
import tmdb from '../services/tmdb';
import { fetchMovieVideos, setShowTrailer } from '../store/slices/movieDetailSlice';
import './MovieRow.css';

function MovieRow({ title, category, isLargeRow = false }) {
  const dispatch = useDispatch();
  const movies = useSelector(state => state.movies.categories[category] || []);
  const loading = useSelector(state => state.movies.loading);

  const handlePlayTrailer = async (movie) => {
    try {
      await dispatch(fetchMovieVideos(movie.id)).unwrap();
      dispatch(setShowTrailer(true));
    } catch (error) {
      console.error('Failed to fetch trailer:', error);
      alert(`No trailer available for ${movie.title || movie.name}`);
    }
  };

  const handleMoreInfo = (movie) => {
    console.log('More info:', movie);
  };

  useEffect(() => {
    if (!movies.length) {
      dispatch(fetchMoviesByCategory(category));
    }
  }, [dispatch, category, movies.length]);

  if (loading && !movies.length) {
  return (
    <div className="movie-row">
      <h2 className="text-white mb-3 fs-4 fw-bold">{title}</h2>
      <div className="movie-row__posters">
        {[...Array(8)].map((_, index) => (
          <div 
            key={index} 
            className={`skeleton-poster ${isLargeRow ? 'skeleton-poster-large' : 'skeleton-poster-small'}`}
          ></div>
        ))}
      </div>
    </div>
  );
}

  return (
    <div className="movie-row">
      <h2 className="text-white mb-3 fs-4 fw-bold">{title}</h2>
      <div className="movie-row__posters">
        {movies.map(movie => (
          <div key={movie.id} className="movie-row__poster-container">
            <img 
  src={tmdb.getImageUrl(
    isLargeRow ? movie.poster_path : movie.backdrop_path
  )} 
  alt={movie.title || movie.name}
  className={`movie-row__poster ${isLargeRow ? 'movie-row__posterLarge' : ''}`}
  onError={(e) => {
    e.target.src = `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDIwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSIzMDAiIGZpbGw9IiMzMzMzMzMiLz48L3N2Zz4=`;
  }}
/>
            <div className="movie-row__overlay">
              <div className="movie-row__overlay-content">
                <h6 className="movie-row__title">{movie.title || movie.name}</h6>
                <p className="movie-row__rating">
                  <i className="bi bi-star-fill text-warning me-1"></i>
                  {movie.vote_average?.toFixed(1)}
                </p>
                <div className="movie-row__buttons mt-2">
                  <button 
                    className="btn btn-sm btn-light me-1"
                    onClick={() => handlePlayTrailer(movie)}
                    title="Play Trailer"
                  >
                    <i className="bi bi-play-fill"></i>
                  </button>
                  <button 
                    className="btn btn-sm btn-secondary"
                    onClick={() => handleMoreInfo(movie)}
                    title="More Info"
                  >
                    <i className="bi bi-info-circle"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieRow;