import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllCategories } from '../store/slices/movieSlice';

export function useMovies() {
  const dispatch = useDispatch();
  const { categories, featuredMovie, loading, error } = useSelector(state => state.movies);

  useEffect(() => {
    if (Object.keys(categories).length === 0) {
      dispatch(fetchAllCategories());
    }
  }, [dispatch, categories]);

  return {
    categories,
    featuredMovie,
    loading,
    error
  };
}