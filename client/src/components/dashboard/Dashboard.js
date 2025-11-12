import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookmarks } from '../../contexts/BookmarkContext';
import { useAuth } from '../../contexts/AuthContext';
import AddBookmarkModal from './AddBookmarkModal';
import BookmarkCard from './BookmarkCard';
import GenreSection from './GenreSection';
import TagSection from './TagSection';
import SearchBar from './SearchBar';
import { 
  Plus, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  Heart,
  Filter,
  Grid,
  List,
  Bookmark,
  Folder,
  Tag
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const { 
    bookmarks, 
    filteredBookmarks, 
    loading, 
    loadBookmarks, 
    currentGenre, 
    currentTag,
    setGenreFilter,
    setTagFilter,
    searchQuery,
    setSearchQuery,
    sortBy,
    sortOrder,
    setSort
  } = useBookmarks();
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [showFilters, setShowFilters] = useState(false);
  const [viewType, setViewType] = useState('genre'); // 'genre' or 'tags'

  // Load bookmarks once when component mounts
  useEffect(() => {
    if (user) {
      loadBookmarks();
    }
  }, []);

  const genres = [
    'Tech', 'Design', 'News', 'Tools', 'Education', 
    'Social', 'Entertainment', 'Business', 'Health', 
    'Science', 'Sports', 'Travel', 'Food', 'Other'
  ];

  const genreColors = {
    Tech: 'from-blue-500 to-cyan-500',
    Design: 'from-purple-500 to-pink-500',
    News: 'from-red-500 to-orange-500',
    Tools: 'from-green-500 to-emerald-500',
    Education: 'from-indigo-500 to-purple-500',
    Social: 'from-pink-500 to-rose-500',
    Entertainment: 'from-yellow-500 to-orange-500',
    Business: 'from-gray-500 to-slate-500',
    Health: 'from-green-500 to-teal-500',
    Science: 'from-blue-500 to-indigo-500',
    Sports: 'from-orange-500 to-red-500',
    Travel: 'from-cyan-500 to-blue-500',
    Food: 'from-orange-500 to-yellow-500',
    Other: 'from-gray-500 to-slate-500'
  };

  const getBookmarksByGenre = (genre) => {
    return filteredBookmarks.filter(bookmark => bookmark.genre === genre);
  };

  const getRecentBookmarks = () => {
    return filteredBookmarks.slice(0, 5);
  };

  const getFavoriteBookmarks = () => {
    return filteredBookmarks.filter(bookmark => bookmark.stats.isFavorite);
  };

  const getMostVisitedBookmarks = () => {
    return [...filteredBookmarks]
      .sort((a, b) => b.stats.visits - a.stats.visits)
      .slice(0, 5);
  };

  const handleViewTypeChange = (type) => {
    setViewType(type);
    if (type === 'genre') {
      setTagFilter('all');
    } else {
      setGenreFilter('all');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-900 via-dark-900 to-secondary-900 pt-20">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                Welcome back, {user?.displayName || user?.username}! 👋
              </h1>
              <p className="text-xl text-white/70">
                You have {bookmarks.length} bookmarks organized with AI
              </p>
            </div>
            
            <motion.button
              onClick={() => setIsAddModalOpen(true)}
              className="btn-primary flex items-center space-x-3 px-6 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-5 h-5" />
              <span>Add Bookmark</span>
              <Sparkles className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <SearchBar 
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search your bookmarks..."
            />
            
            <div className="flex items-center space-x-4">
              {/* View type toggle */}
              <div className="flex items-center bg-white/10 rounded-xl p-1">
                <button
                  onClick={() => handleViewTypeChange('genre')}
                  className={`p-2 rounded-lg transition-all flex items-center space-x-2 ${
                    viewType === 'genre' 
                      ? 'bg-white/20 text-white' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Folder className="w-4 h-4" />
                  <span className="text-sm">Genres</span>
                </button>
                <button
                  onClick={() => handleViewTypeChange('tags')}
                  className={`p-2 rounded-lg transition-all flex items-center space-x-2 ${
                    viewType === 'tags' 
                      ? 'bg-white/20 text-white' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Tag className="w-4 h-4" />
                  <span className="text-sm">Tags</span>
                </button>
              </div>

              {/* View mode toggle */}
              <div className="flex items-center bg-white/10 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === 'grid' 
                      ? 'bg-white/20 text-white' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-all ${
                    viewMode === 'list' 
                      ? 'bg-white/20 text-white' 
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              {/* Sort options */}
              <select
                value={`${sortBy}-${sortOrder}`}
                onChange={(e) => {
                  const [newSortBy, newSortOrder] = e.target.value.split('-');
                  setSort(newSortBy, newSortOrder);
                }}
                className="input-primary bg-black/20 border-white/20 text-white"
              >
                <option value="createdAt-desc">Newest First</option>
                <option value="createdAt-asc">Oldest First</option>
                <option value="title-asc">A-Z</option>
                <option value="title-desc">Z-A</option>
                <option value="stats.visits-desc">Most Visited</option>
              </select>

              {/* Filter toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`p-3 rounded-xl transition-all ${
                  showFilters 
                    ? 'bg-primary-500 text-white' 
                    : 'bg-white/10 text-white/70 hover:text-white'
                }`}
              >
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Genre filters */}
          <AnimatePresence>
            {showFilters && viewType === 'genre' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4"
              >
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setGenreFilter('all')}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      currentGenre === 'all'
                        ? 'bg-primary-500 text-white'
                        : 'bg-white/10 text-white/70 hover:text-white hover:bg-white/20'
                    }`}
                  >
                    All
                  </button>
                  {genres.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => setGenreFilter(genre)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        currentGenre === genre
                          ? 'bg-primary-500 text-white'
                          : 'bg-white/10 text-white/70 hover:text-white hover:bg-white/20'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <div className="card p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Recent</p>
                <p className="text-2xl font-bold text-white">{getRecentBookmarks().length}</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Favorites</p>
                <p className="text-2xl font-bold text-white">{getFavoriteBookmarks().length}</p>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Most Visited</p>
                <p className="text-2xl font-bold text-white">{getMostVisitedBookmarks().length}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {loading ? (
          <div className="text-center py-20">
            <div className="spinner w-12 h-12 mx-auto mb-4"></div>
            <p className="text-white/70">Loading your bookmarks...</p>
          </div>
        ) : filteredBookmarks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Bookmark className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">No bookmarks found</h3>
            <p className="text-white/70 mb-8">
              {searchQuery || currentGenre !== 'all' || currentTag !== 'all'
                ? 'Try adjusting your search or filters'
                : 'Start by adding your first bookmark!'
              }
            </p>
            {!searchQuery && currentGenre === 'all' && currentTag === 'all' && (
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="btn-primary"
              >
                Add Your First Bookmark
              </button>
            )}
          </motion.div>
        ) : (
          <div className="space-y-12">
            {/* Tag-based view */}
            {viewType === 'tags' ? (
              <TagSection />
            ) : (
              /* Genre-based sections */
              currentGenre === 'all' ? (
                genres.map((genre) => {
                  const genreBookmarks = getBookmarksByGenre(genre);
                  if (genreBookmarks.length === 0) return null;
                  
                  return (
                    <GenreSection
                      key={genre}
                      genre={genre}
                      bookmarks={genreBookmarks}
                      color={genreColors[genre]}
                      viewMode={viewMode}
                    />
                  );
                })
              ) : (
                <GenreSection
                  genre={currentGenre}
                  bookmarks={filteredBookmarks}
                  color={genreColors[currentGenre]}
                  viewMode={viewMode}
                />
              )
            )}
          </div>
        )}
      </div>

      {/* Add Bookmark Modal */}
      <AddBookmarkModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard; 