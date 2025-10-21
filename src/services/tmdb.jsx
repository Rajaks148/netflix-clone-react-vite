const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL;
const IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL;

const tmdb = {
  getImageUrl(path, size = 'w500') {
    if (!path) return '/placeholder-poster.jpg'; // Fallback image
    return `${IMAGE_BASE_URL}/${size}${path}`;
  },

  async makeRequest(endpoint, params = {}) {
    try {
      const queryParams = new URLSearchParams({
        api_key: API_KEY,
        ...params
      }).toString();
      
      const response = await fetch(`${BASE_URL}${endpoint}?${queryParams}`);
      if (!response.ok) {
        throw new Error(`TMDB API error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('TMDB API request failed:', error);
      throw error;
    }
  },

  getMovieVideos(movieId) {
    return this.makeRequest(`/movie/${movieId}/videos`);
    },

    getTVVideos(tvId) {
    return this.makeRequest(`/tv/${tvId}/videos`);
    },

    // Search functionality

    searchAll(query) {
      return this.makeRequest('/search/multi', { query });
    },
    searchMovies(query) {
    return this.makeRequest('/search/movie', { query });
    },

    searchTVShows(query) {
    return this.makeRequest('/search/tv', { query });
    },


  getTrendingMovies() {
    return this.makeRequest('/trending/movie/week');
  },

  getNetflixOriginals() {
    return this.makeRequest('/discover/tv', { with_networks: 213 });
  },

  getTopRatedMovies() {
    return this.makeRequest('/movie/top_rated');
  },

  getActionMovies() {
    return this.makeRequest('/discover/movie', { with_genres: 28 });
  },

  getComedyMovies() {
    return this.makeRequest('/discover/movie', { with_genres: 35 });
  },

  getHorrorMovies() {
    return this.makeRequest('/discover/movie', { with_genres: 27 });
  },

  getRomanceMovies() {
    return this.makeRequest('/discover/movie', { with_genres: 10749 });
  },

  getDocumentaries() {
    return this.makeRequest('/discover/movie', { with_genres: 99 });
  },

  getMovieById(id) {
    return this.makeRequest(`/movie/${id}`);
  },

};

export default tmdb;