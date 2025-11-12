import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookmarks } from '../../contexts/BookmarkContext';
import { 
  Folder, 
  Plus, 
  X, 
  Edit3, 
  Check,
  Loader2
} from 'lucide-react';


const GenreSection = () => {
  const { 
    bookmarks,
    currentGenre,
    setGenreFilter,
    loadBookmarks,
    updateBookmarkGenre,
    filterBookmarksByGenre
  } = useBookmarks();

  const [genres, setGenres] = useState([
    'Tech', 'Design', 'News', 'Tools', 'Education', 
    'Social', 'Entertainment', 'Business', 'Health', 
    'Science', 'Sports', 'Travel', 'Food', 'Other'
  ]);
  
  const toast = {
    info: (msg) => console.log(msg)
  };
  
  const [editingGenre, setEditingGenre] = useState(null);
  const [newGenreName, setNewGenreName] = useState('');
  const [showAddGenre, setShowAddGenre] = useState(false);

  useEffect(() => {
    // Initial load of bookmarks
    if (!bookmarks.length) {
      loadBookmarks();
    }
  }, []);

  const handleGenreClick = async (genre) => {
    if (currentGenre === genre) {
      setGenreFilter('all');
      filterBookmarksByGenre('all');
    } else {
      setGenreFilter(genre);
      filterBookmarksByGenre(genre);
    }
  };

  const handleAddGenre = () => {
    toast.info('Genres are automatically created when adding bookmarks');
    setShowAddGenre(false);
  };

  const handleEditGenre = (genre) => {
    setEditingGenre(genre);
    setNewGenreName(genre);
  };

  const handleSaveEdit = async () => {
    if (newGenreName.trim() && newGenreName !== editingGenre) {
      // Update all bookmarks with this genre
      const bookmarksToUpdate = bookmarks.filter(b => b.genre === editingGenre);
      for (let bookmark of bookmarksToUpdate) {
        await updateBookmarkGenre(bookmark._id, newGenreName);
      }
      setGenres(genres.map(g => g === editingGenre ? newGenreName : g));
      setEditingGenre(null);
      setNewGenreName('');
      loadBookmarks();
    }
  };

  const handleCancelEdit = () => {
    setEditingGenre(null);
    setNewGenreName('');
  };

  // Generate creative colors for tags
  const getGenreColor = (genre, index) => {
    const colors = [
      'from-purple-500 to-pink-500',
      'from-blue-500 to-cyan-500',
      'from-green-500 to-emerald-500',
      'from-orange-500 to-red-500',
      'from-indigo-500 to-purple-500',
      'from-teal-500 to-blue-500',
      'from-yellow-500 to-orange-500',
      'from-pink-500 to-rose-500',
      'from-cyan-500 to-blue-500',
      'from-emerald-500 to-teal-500',
      'from-violet-500 to-purple-500',
      'from-amber-500 to-orange-500',
      'from-lime-500 to-green-500',
      'from-rose-500 to-pink-500',
      'from-sky-500 to-blue-500'
    ];
    
    return colors[index % colors.length];
  };

  const getGenreIcon = (genre) => {
    const icons = [
      '🚀', '💡', '🎨', '📚', '🔧', '🎮', '📱', '💻', 
      '🎵', '🎬', '🏃', '🍕', '🌍', '💊', '🔬', '💰'
    ];
    
    const index = genre.charCodeAt(0) % icons.length;
    return icons[index];
  };

  if (!bookmarks) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-6 h-6 animate-spin text-primary-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold gradient-text">Genre Folders</h2>
        <motion.button
          onClick={() => setShowAddGenre(true)}
          className="btn-secondary flex items-center space-x-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus className="w-4 h-4" />
          <span>New Genre</span>
        </motion.button>
      </div>

      {/* Add Genre Modal */}
      <AnimatePresence>
        {showAddGenre && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddGenre(false)}
            />
            
            <motion.div
              className="relative glass rounded-2xl p-6 w-full max-w-md"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
            >
              <h3 className="text-xl font-bold mb-4">Create New Genre</h3>
              <input
                type="text"
                value={newGenreName}
                onChange={(e) => setNewGenreName(e.target.value)}
                placeholder="Enter genre name..."
                className="input-primary w-full mb-4"
                onKeyPress={(e) => e.key === 'Enter' && handleAddGenre()}
              />
              <div className="flex space-x-3">
                <button
                  onClick={handleAddGenre}
                  className="btn-primary flex-1"
                >
                  Create
                </button>
                <button
                  onClick={() => setShowAddGenre(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Genres Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {/* All Bookmarks */}
        <motion.div
          onClick={() => handleGenreClick('all')}
          className={`relative group cursor-pointer rounded-2xl p-6 transition-all duration-300 ${
            currentGenre === 'all' 
              ? 'bg-gradient-to-br from-primary-500 to-secondary-500 shadow-lg shadow-primary-500/25' 
              : 'bg-white/5 hover:bg-white/10 backdrop-blur-sm'
          }`}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl flex items-center justify-center">
              <Folder className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white">All Bookmarks</h3>
              <p className="text-white/60 text-sm">View all</p>
            </div>
          </div>
        </motion.div>

        {/* Genre Folders */}
        <AnimatePresence>
          {genres.map((genre, index) => (
            <motion.div
              key={genre}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handleGenreClick(genre)}
              className={`relative group cursor-pointer rounded-2xl p-6 transition-all duration-300 ${
                currentGenre === genre 
                  ? 'bg-gradient-to-br from-primary-500 to-secondary-500 shadow-lg shadow-primary-500/25' 
                  : 'bg-white/5 hover:bg-white/10 backdrop-blur-sm'
              }`}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${getGenreColor(genre, index)} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 bg-gradient-to-br ${getGenreColor(genre, index)} rounded-xl flex items-center justify-center text-white text-xl`}>
                    {getGenreIcon(genre)}
                  </div>
                  <div>
                    {editingGenre === genre ? (
                      <input
                        type="text"
                        value={newGenreName}
                        onChange={(e) => setNewGenreName(e.target.value)}
                        className="bg-transparent border-b border-white/30 text-white font-semibold focus:outline-none focus:border-white/60"
                        onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit()}
                        onClick={(e) => e.stopPropagation()}
                        autoFocus
                      />
                    ) : (
                      <h3 className="font-semibold text-white truncate">{genre}</h3>
                    )}
                    <p className="text-white/60 text-sm">
                      {bookmarks.filter(b => b.genre === genre).length} bookmarks
                    </p>
                  </div>
                </div>
                
                {/* Edit button */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {editingGenre === genre ? (
                    <div className="flex space-x-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSaveEdit();
                        }}
                        className="p-1 rounded-lg bg-green-500/20 hover:bg-green-500/30 transition-colors"
                      >
                        <Check className="w-4 h-4 text-green-400" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCancelEdit();
                        }}
                        className="p-1 rounded-lg bg-red-500/20 hover:bg-red-500/30 transition-colors"
                      >
                        <X className="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditGenre(genre);
                      }}
                      className="p-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <Edit3 className="w-4 h-4 text-white/60" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      {genres.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-gray-500 to-gray-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Folder className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">No Genres Yet</h3>
          <p className="text-white/60 mb-4">Create your first genre to organize bookmarks</p>
          <button
            onClick={() => setShowAddGenre(true)}
            className="btn-primary"
          >
            Create First Genre
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default GenreSection; 