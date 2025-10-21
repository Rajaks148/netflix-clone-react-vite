import { useDispatch } from 'react-redux';
import { useMovies } from '../hooks/useMovies';
import { fetchMovieVideos, setShowTrailer } from '../store/slices/movieDetailSlice';
import MovieRow from '../components/MovieRow';
import TrailerModal from '../components/TrailerModal';
import './Browse.css';

function Browse() {
    const dispatch = useDispatch();
    const { featuredMovie, loading, error } = useMovies();

    const handleFeaturedPlay = async () => {
    if (featuredMovie) {
      try {
        await dispatch(fetchMovieVideos(featuredMovie.id)).unwrap();
        dispatch(setShowTrailer(true));
      } catch (e) {
        alert(`No trailer available for ${featuredMovie.title || featuredMovie.name}`);
      }
    }
  };

  const handleFeaturedMoreInfo = () => {
    // We'll implement movie detail modal in next step
    console.log('More info for featured movie:', featuredMovie);
  };

  if (loading && !featuredMovie) {
    return (
      <div className="browse-container">
        <div className="skeleton-banner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="browse-container d-flex justify-content-center align-items-center">
        <div className="text-center">
          <h2 className="text-danger">Error Loading Movies</h2>
          <p className="text-white">{error}</p>
          <button 
            className="btn btn-danger"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="browse-container">
{featuredMovie && (
  <header className="featured-banner">
    <div 
  className="featured-banner__backdrop"
  style={{
    backgroundImage: `linear-gradient(
      to bottom,
      transparent,
      rgba(0, 0, 0, 0.3),
      #141414
    ), url(https://image.tmdb.org/t/p/original${featuredMovie.backdrop_path})`
  }}
>
      <div className="featured-banner__content">
        <h1 className="featured-banner__title">
          {featuredMovie.title || featuredMovie.name}
        </h1>
        <p className="featured-banner__description">
          {featuredMovie.overview?.length > 150 
            ? `${featuredMovie.overview.substring(0, 150)}...` 
            : featuredMovie.overview}
        </p>
        <div className="featured-banner__buttons">
          <button 
            className="btn btn-light featured-banner__button"
            onClick={handleFeaturedPlay}
          >
            <i className="bi bi-play-fill"></i> Play
          </button>
          <button 
            className="btn btn-secondary featured-banner__button"
            onClick={handleFeaturedMoreInfo}
          >
            <i className="bi bi-info-circle"></i> More Info
          </button>
        </div>
      </div>
    </div>
  </header>
)}

      {/* Movie Rows */}
      <section className="movie-rows">
        <div className="container-fluid">
          <MovieRow title="Netflix Originals" category="getNetflixOriginals" isLargeRow />
          <MovieRow title="Trending Now" category="getTrendingMovies" />
          <MovieRow title="Top Rated" category="getTopRatedMovies" isLargeRow />
          <MovieRow title="Action Movies" category="getActionMovies" />
          <MovieRow title="Comedy Movies" category="getComedyMovies" />
          <MovieRow title="Horror Movies" category="getHorrorMovies" />
          <MovieRow title="Romance Movies" category="getRomanceMovies" />
          <MovieRow title="Documentaries" category="getDocumentaries" isLargeRow />
        </div>
      </section>

      {/* Trailer Modal */}
      <TrailerModal />
    </div>
  );
}

export default Browse;