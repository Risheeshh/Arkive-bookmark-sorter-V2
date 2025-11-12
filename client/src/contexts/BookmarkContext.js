import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const BookmarkContext = createContext();

// Create axios instance with correct base URL
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

const initialState = {
  bookmarks: [],
  filteredBookmarks: [],
  stats: null,
  loading: false,
  currentGenre: 'all',
  currentTag: 'all',
  searchQuery: '',
  sortBy: 'createdAt',
  sortOrder: 'desc',
  tags: [],
  tagsLoading: false,
};

const bookmarkReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_TAGS_LOADING':
      return { ...state, tagsLoading: action.payload };
    case 'SET_BOOKMARKS':
      return { ...state, bookmarks: action.payload, filteredBookmarks: action.payload };
    case 'SET_TAGS':
      return { ...state, tags: action.payload };
    case 'ADD_BOOKMARK':
      return {
        ...state,
        bookmarks: [action.payload, ...state.bookmarks],
        filteredBookmarks: [action.payload, ...state.filteredBookmarks],
      };
    case 'UPDATE_BOOKMARK':
      return {
        ...state,
        bookmarks: state.bookmarks.map(b => b._id === action.payload._id ? action.payload : b),
        filteredBookmarks: state.filteredBookmarks.map(b => b._id === action.payload._id ? action.payload : b),
      };
    case 'DELETE_BOOKMARK':
      return {
        ...state,
        bookmarks: state.bookmarks.filter(b => b._id !== action.payload),
        filteredBookmarks: state.filteredBookmarks.filter(b => b._id !== action.payload),
      };
    case 'SET_STATS':
      return { ...state, stats: action.payload };
    case 'SET_GENRE_FILTER':
      return { ...state, currentGenre: action.payload, currentTag: 'all' };
    case 'SET_TAG_FILTER':
      return { ...state, currentTag: action.payload, currentGenre: 'all' };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_SORT':
      return { ...state, sortBy: action.payload.sortBy, sortOrder: action.payload.sortOrder };
    case 'FILTER_BOOKMARKS':
      return { ...state, filteredBookmarks: action.payload };
    default:
      return state;
  }
};

export const BookmarkProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bookmarkReducer, initialState);
  const { token, user } = useAuth();

  // Set auth token header whenever token changes
  useEffect(() => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common['Authorization'];
    }
  }, [token]);

  // Filter and sort bookmarks
  const filterAndSortBookmarks = (bookmarks, genre, tag, search, sortBy, sortOrder) => {
    let filtered = [...bookmarks];

    // Filter by genre
    if (genre && genre !== 'all') {
      filtered = filtered.filter(bookmark => bookmark.genre === genre);
    }

    // Filter by tag
    if (tag && tag !== 'all') {
      filtered = filtered.filter(bookmark => bookmark.tags && bookmark.tags.includes(tag));
    }

    // Filter by search query
    if (search) {
      const query = search.toLowerCase();
      filtered = filtered.filter(bookmark =>
        bookmark.title.toLowerCase().includes(query) ||
        bookmark.description?.toLowerCase().includes(query) ||
        bookmark.domain.toLowerCase().includes(query) ||
        (bookmark.tags && bookmark.tags.some(tag => tag.toLowerCase().includes(query)))
      );
    }

    // Sort bookmarks
    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === 'title' || sortBy === 'description' || sortBy === 'domain') {
        aValue = aValue?.toLowerCase() || '';
        bValue = bValue?.toLowerCase() || '';
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  };

  // Load all bookmarks
  const loadBookmarks = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await api.get('/api/bookmarks');
      dispatch({ type: 'SET_BOOKMARKS', payload: res.data });
    } catch (error) {
      console.error('Error loading bookmarks:', error);
      toast.error('Failed to load bookmarks');
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Load all tags
  const [tags, setTags] = useState([]);
  const loadTags = async () => {
      try {
    dispatch({ type: 'SET_TAGS_LOADING', payload: true });
    // Get all bookmarks and extract unique genres
    const response = await api.get('/api/bookmarks');
    const uniqueGenres = [...new Set(response.data.map(bookmark => bookmark.genre))];
    dispatch({ type: 'SET_TAGS', payload: uniqueGenres });
  } catch (error) {
    console.error('Error loading tags:', error);
    toast.error('Failed to load tags');
  } finally {
    dispatch({ type: 'SET_TAGS_LOADING', payload: false });
  }
  };
  useEffect(() => {
  if(user){
    loadTags();
  }
}, [user]);
  // Get bookmarks by tag
  const getBookmarksByTag = async (tag) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const response = await api.get(`/api/bookmarks/genre/${tag}`);
      dispatch({ type: 'SET_FILTERED_BOOKMARKS', payload: response.data });
    } catch (error) {
      console.error('Error getting bookmarks by tag:', error);
      toast.error('Failed to get bookmarks');
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const updateBookmarkGenre = async (bookmarkId, newGenre) => {
  try {
    const response = await api.patch(`/api/bookmarks/${bookmarkId}`, { genre: newGenre });
    dispatch({ type: 'UPDATE_BOOKMARK', payload: response.data });
    toast.success('Genre updated successfully');
    // Reload tags to update the tag/genre list
    loadTags();
  } catch (error) {
    console.error('Error updating genre:', error);
    toast.error('Failed to update genre');
  }
};
  // Add new bookmark
  const addBookmark = async (url) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // First, analyze the URL with AI
      const analysisRes = await api.post('/api/ai/analyze', { url });
      const analysis = analysisRes.data;

      // Create bookmark with analyzed data
      const bookmarkData = {
        url,
        title: analysis.title,
        description: analysis.description,
        genre: analysis.genre,
        favicon: analysis.favicon,
        image: analysis.image,
        domain: analysis.domain,
        tags: analysis.tags || [], // Include AI-suggested tags
      };

      const res = await api.post('/api/bookmarks', bookmarkData);
      dispatch({ type: 'ADD_BOOKMARK', payload: res.data });
      
      toast.success(`Bookmark added to ${analysis.genre}! 🎯`);
      return { success: true, bookmark: res.data };
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to add bookmark';
      toast.error(message);
      return { success: false, error: message };
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Update bookmark
  const updateBookmark = async (id, updates) => {
    try {
      const res = await api.put(`/api/bookmarks/${id}`, updates);
      dispatch({ type: 'UPDATE_BOOKMARK', payload: res.data });
      toast.success('Bookmark updated! ✨');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to update bookmark';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  // Delete bookmark
  const deleteBookmark = async (id) => {
    try {
      await api.delete(`/api/bookmarks/${id}`);
      dispatch({ type: 'DELETE_BOOKMARK', payload: id });
      toast.success('Bookmark deleted! 🗑️');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to delete bookmark';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  // Toggle favorite
  const toggleFavorite = async (id) => {
    try {
      const res = await api.patch(`/api/bookmarks/${id}/favorite`);
      dispatch({ type: 'UPDATE_BOOKMARK', payload: res.data });
      const message = res.data.stats.isFavorite ? 'Added to favorites! ❤️' : 'Removed from favorites';
      toast.success(message);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to update favorite status';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  // Increment visit count
  const incrementVisit = async (id) => {
    try {
      const res = await api.patch(`/api/bookmarks/${id}/visit`);
      dispatch({ type: 'UPDATE_BOOKMARK', payload: res.data });
      return { success: true };
    } catch (error) {
      console.error('Error incrementing visit:', error);
      return { success: false, error: 'Failed to update visit count' };
    }
  };

  // Load bookmark statistics
  const loadStats = async () => {
    try {
      const res = await api.get('/api/bookmarks/stats/overview');
      dispatch({ type: 'SET_STATS', payload: res.data });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  // Get bookmarks by genre
  const getBookmarksByGenre = async (genre) => {
    try {
      const res = await api.get(`/api/bookmarks/genre/${genre}`);
      return res.data;
    } catch (error) {
      console.error('Error loading bookmarks by genre:', error);
      return [];
    }
  };

  // Get favorite bookmarks
  const getFavoriteBookmarks = async () => {
    try {
      const res = await api.get('/api/bookmarks/favorites');
      return res.data;
    } catch (error) {
      console.error('Error loading favorite bookmarks:', error);
      return [];
    }
  };

  // Get most visited bookmarks
  const getMostVisitedBookmarks = async (limit = 10) => {
    try {
      const res = await api.get(`/api/bookmarks/most-visited?limit=${limit}`);
      return res.data;
    } catch (error) {
      console.error('Error loading most visited bookmarks:', error);
      return [];
    }
  };

  // Set genre filter
  const setGenreFilter = (genre) => {
    dispatch({ type: 'SET_GENRE_FILTER', payload: genre });
  };

  // Set tag filter
  const setTagFilter = (tag) => {
    dispatch({ type: 'SET_TAG_FILTER', payload: tag });
  };

  // Set search query
  const setSearchQuery = (query) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  };

  // Set sort options
  const setSort = (sortBy, sortOrder) => {
    dispatch({ type: 'SET_SORT', payload: { sortBy, sortOrder } });
  };

  // Apply filters and sorting
  useEffect(() => {
    const filtered = filterAndSortBookmarks(
      state.bookmarks,
      state.currentGenre,
      state.currentTag,
      state.searchQuery,
      state.sortBy,
      state.sortOrder
    );
    dispatch({ type: 'FILTER_BOOKMARKS', payload: filtered });
  }, [state.bookmarks, state.currentGenre, state.currentTag, state.searchQuery, state.sortBy, state.sortOrder]);

  // Update bookmark tags
  const updateBookmarkTags = async (id, tags) => {
    try {
      const res = await api.patch(`/api/bookmarks/${id}/tags`, { tags });
      dispatch({ type: 'UPDATE_BOOKMARK', payload: res.data });
      toast.success('Tags updated! 🏷️');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.error || 'Failed to update tags';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const value = {
    ...state,
    bookmarks: state.bookmarks,
    filteredBookmarks: state.filteredBookmarks,
    stats: state.stats,
    loading: state.loading,
    currentGenre: state.currentGenre,
    currentTag: state.currentTag,
    searchQuery: state.searchQuery,
    sortBy: state.sortBy,
    sortOrder: state.sortOrder,
    tags: state.tags,
    tagsLoading: state.tagsLoading,
    loadBookmarks,
    addBookmark,
    updateBookmark,
    deleteBookmark,
    toggleFavorite,
    incrementVisit,
    loadStats,
    getBookmarksByGenre,
    getFavoriteBookmarks,
    getMostVisitedBookmarks,
    setGenreFilter,
    setTagFilter,
    setSearchQuery,
    setSort,
    loadTags,
    getBookmarksByTag,
    updateBookmarkGenre,
    updateBookmarkTags,
  };

  return <BookmarkContext.Provider value={value}>{children}</BookmarkContext.Provider>;
};

export const useBookmarks = () => {
  const context = useContext(BookmarkContext);
  if (!context) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
}; 