import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import movieReducer from './slices/movieSlice';
import movieDetailReducer from './slices/movieDetailSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    movies: movieReducer,
    movieDetail: movieDetailReducer,
  },
});