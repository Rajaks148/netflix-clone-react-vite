import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import tmdb from '../../services/tmdb';

// Async thunks for fetching movies
export const fetchMoviesByCategory = createAsyncThunk(
  'movies/fetchByCategory',
  async (category) => {
    const response = await tmdb[category]();
    return { category, movies: response.results };
  }
);

export const fetchAllCategories = createAsyncThunk(
  'movies/fetchAllCategories',
  async () => {
    const categories = [
      'getNetflixOriginals',
      'getTrendingMovies', 
      'getTopRatedMovies',
      'getActionMovies',
      'getComedyMovies'
    ];
    
    const promises = categories.map(category => tmdb[category]());
    const results = await Promise.all(promises);
    
    return categories.map((category, index) => ({
      category,
      movies: results[index].results
    }));
  }
);

const movieSlice = createSlice({
  name: 'movies',
  initialState: {
    categories: {},
   loading: false,
    error: null,
    featuredMovie: null
  },
  reducers: {
    setFeaturedMovie: (state, action) => {
      state.featuredMovie = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllCategories.fulfilled, (state, action) => {
        state.loading = false;
        action.payload.forEach(({ category, movies }) => {
          state.categories[category] = movies;
        });
        // Set first movie as featured
        if (action.payload[0]?.movies[0]) {
          state.featuredMovie = action.payload[0].movies[0];
        }
      })
      .addCase(fetchAllCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export const { setFeaturedMovie, clearError } = movieSlice.actions;
export default movieSlice.reducer;