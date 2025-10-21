import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import tmdb from '../../services/tmdb';

export const fetchMovieVideos = createAsyncThunk(
  'movieDetail/fetchVideos',
  async (movieId) => {
    const response = await tmdb.getMovieVideos(movieId);
    // Find trailer (prefer official trailer)
    const trailer = response.results.find(
      video => video.type === 'Trailer' && video.site === 'YouTube'
    ) || response.results[0];
    return { movieId, trailer };
  }
);

export const fetchMovieDetails = createAsyncThunk(
  'movieDetail/fetchDetails',
  async (movieId) => {
    const response = await tmdb.getMovieById(movieId);
    return response;
  }
);

const movieDetailSlice = createSlice({
  name: 'movieDetail',
  initialState: {
    selectedMovie: null,
    trailer: null,
    loading: false,
    error: null,
    showTrailer: false
  },
  reducers: {
    setSelectedMovie: (state, action) => {
      state.selectedMovie = action.payload;
    },
    clearSelectedMovie: (state) => {
      state.selectedMovie = null;
      state.trailer = null;
    },
    setShowTrailer: (state, action) => {
      state.showTrailer = action.payload;
    },
    clearTrailer: (state) => {
      state.trailer = null;
      state.showTrailer = false;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovieVideos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMovieVideos.fulfilled, (state, action) => {
        state.loading = false;
        state.trailer = action.payload.trailer;
      })
      .addCase(fetchMovieVideos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.selectedMovie = action.payload;
      });
  }
});

export const { 
  setSelectedMovie, 
  clearSelectedMovie, 
  setShowTrailer, 
  clearTrailer 
} = movieDetailSlice.actions;

export default movieDetailSlice.reducer;