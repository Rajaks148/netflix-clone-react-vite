import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import tmdb from '../../services/tmdb';

export const searchContent = createAsyncThunk(
  'search/searchContent',
  async (query) => {
    if (!query.trim()) {
      return { results: [], query: '' };
    }
    const response = await tmdb.searchAll(query);
    return { results: response.results, query };
  }
);

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    results: [],
    query: '',
    loading: false,
    error: null,
    isSearching: false
  },
  reducers: {
    clearSearch: (state) => {
      state.results = [];
      state.query = '';
      state.loading = false;
      state.error = null;
      state.isSearching = false;
    },
    setSearching: (state, action) => {
      state.isSearching = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchContent.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.isSearching = true;
      })
      .addCase(searchContent.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload.results;
        state.query = action.payload.query;
        state.isSearching = !!action.payload.query;
      })
      .addCase(searchContent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.isSearching = false;
      });
  }
});

export const { clearSearch, setSearching } = searchSlice.actions;
export default searchSlice.reducer;