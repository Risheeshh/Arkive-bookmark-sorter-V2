import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useBookmarks } from '../../contexts/BookmarkContext';
import { 
  ExternalLink, 
  Heart, 
  MoreVertical, 
  Trash2, 
  Edit,
  Eye,
  Calendar,
  Tag
} from 'lucide-react';
const BookmarkCard = ({ bookmark, viewMode = 'grid' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [isEditingGenre, setIsEditingGenre] = useState(false);
  const { toggleFavorite, deleteBookmark, incrementVisit, updateBookmark } = useBookmarks();
  
  const genres = [
    'Tech', 'Design', 'News', 'Tools', 'Education', 
    'Social', 'Entertainment', 'Business', 'Health', 
    'Science', 'Sports', 'Travel', 'Food', 'Other'
  ];

  const handleVisit = async (e) => {
    e.stopPropagation();
    await incrementVisit(bookmark._id);
    window.open(bookmark.url, '_blank');
  };

  const handleToggleFavorite = async (e) => {
    e.stopPropagation();
    await toggleFavorite(bookmark._id);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this bookmark?')) {
      await deleteBookmark(bookmark._id);
    }
    setShowMenu(false);
  };

  const handleCardClick = async () => {
    await incrementVisit(bookmark._id);
    window.open(bookmark.url, '_blank');
  };

  const getGenreColor = (genre) => {
    const colors = {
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
    return colors[genre] || colors.Other;
  };

  const getTagColor = (tag, index) => {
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
      'from-emerald-500 to-teal-500'
    ];
    return colors[index % colors.length];
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        className="card p-4 cursor-pointer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -2 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={(e) => {
        if (!e.target.closest('button') && !e.target.closest('select')) {
          handleCardClick();
        }
      }}
      >
        <div className="flex items-center space-x-4">
          {/* Favicon */}
          <div className="flex-shrink-0">
            {bookmark.favicon ? (
              <img
                src={bookmark.favicon}
                alt=""
                className="w-10 h-10 rounded-lg"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
            ) : null}
            <div 
              className="w-10 h-10 rounded-lg bg-gradient-to-r from-gray-500 to-gray-600 flex items-center justify-center text-white font-bold text-sm"
              style={{ display: bookmark.favicon ? 'none' : 'flex' }}
            >
              {bookmark.domain.charAt(0).toUpperCase()}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-white font-medium truncate">
                {bookmark.title}
              </h3>
              <div className="flex items-center space-x-2">
                {isEditingGenre ? (
                  <select
                    value={bookmark.genre}
                    onChange={(e) => {
                      e.stopPropagation();
                      updateBookmark(bookmark._id, { genre: e.target.value });
                      setIsEditingGenre(false);
                    }}
                    className="bg-dark-800 border border-white/20 rounded px-2 py-1 text-xs"
                    autoFocus
                    onBlur={() => setIsEditingGenre(false)}
                  >
                    {genres.map(genre => (
                      <option key={genre} value={genre}>{genre}</option>
                    ))}
                  </select>
                ) : (
                  <div className="flex items-center">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getGenreColor(bookmark.genre)} text-white`}>
                      {bookmark.genre}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsEditingGenre(true);
                      }}
                      className="ml-1 p-1 rounded-lg opacity-50 hover:opacity-100 hover:bg-white/10"
                    >
                      <Edit className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>
            <p className="text-white/60 text-sm truncate mb-1">
              {bookmark.description}
            </p>
            
            {/* Tags */}
            {bookmark.tags && bookmark.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-2">
                {bookmark.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={tag}
                    className={`inline-block px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getTagColor(tag, index)} text-white`}
                  >
                    {tag}
                  </span>
                ))}
                {bookmark.tags.length > 3 && (
                  <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-white/10 text-white/60">
                    +{bookmark.tags.length - 3}
                  </span>
                )}
              </div>
            )}
            {/* Removed duplicate genre edit section */}
            <div className="flex items-center space-x-4 text-xs text-white/50">
              <span className="flex items-center space-x-1">
                <Eye className="w-3 h-3" />
                <span>{bookmark.stats.visits}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>{formatDate(bookmark.createdAt)}</span>
              </span>
              <span className="truncate">{bookmark.domain}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <motion.button
              onClick={handleToggleFavorite}
              className={`p-2 rounded-lg transition-colors ${
                bookmark.stats.isFavorite 
                  ? 'text-red-400 bg-red-400/10' 
                  : 'text-white/40 hover:text-white/60 hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Heart className={`w-4 h-4 ${bookmark.stats.isFavorite ? 'fill-current' : ''}`} />
            </motion.button>
            
            <motion.button
              onClick={handleVisit}
              className="p-2 rounded-lg text-white/40 hover:text-white/60 hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ExternalLink className="w-4 h-4" />
            </motion.button>

            <div className="relative">
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenu(!showMenu);
                }}
                className="p-2 rounded-lg text-white/40 hover:text-white/60 hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <MoreVertical className="w-4 h-4" />
              </motion.button>

              {showMenu && (
                <motion.div
                  className="absolute right-0 top-full mt-2 w-32 glass rounded-xl shadow-2xl border border-white/10 z-10"
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                >
                  <button
                    onClick={handleDelete}
                    className="w-full flex items-center space-x-2 px-3 py-2 text-left text-white/70 hover:text-white hover:bg-white/10 transition-colors rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete</span>
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Grid view
  return (
    <motion.div
      className="card p-6 relative overflow-hidden group cursor-pointer"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClickCapture={(e) => {
        // Prevent navigation if clicking interactive elements
        if (e.target.closest('button') || 
            e.target.closest('select') || 
            e.target.closest('input') ||
            e.target.closest('[role="button"]')) {
          e.stopPropagation();
          return;
        }
        handleCardClick();
      }}
    >
      {/* Genre indicator */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${getGenreColor(bookmark.genre)}`} />

      {/* Background image */}
      {bookmark.image && (
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <img
            src={bookmark.image}
            alt=""
            className="w-full h-full object-cover"
            onError={(e) => e.target.style.display = 'none'}
          />
        </motion.div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {bookmark.favicon ? (
            <img
              src={bookmark.favicon}
              alt=""
              className="w-8 h-8 rounded-lg"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
          ) : null}
          <div 
            className="w-8 h-8 rounded-lg bg-gradient-to-r from-gray-500 to-gray-600 flex items-center justify-center text-white font-bold text-xs"
            style={{ display: bookmark.favicon ? 'none' : 'flex' }}
          >
            {bookmark.domain.charAt(0).toUpperCase()}
          </div>
          <div className="flex items-center">
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getGenreColor(bookmark.genre)} text-white`}>
              {bookmark.genre}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsEditingGenre(true);
              }}
              className="ml-1 p-1 rounded-lg opacity-50 hover:opacity-100 hover:bg-white/10"
            >
              <Edit className="w-3 h-3" />
            </button>
            {isEditingGenre && (
              <select
                value={bookmark.genre}
                onChange={(e) => {
                  e.stopPropagation();
                  updateBookmark(bookmark._id, { genre: e.target.value });
                  setIsEditingGenre(false);
                }}
                className="ml-2 bg-dark-800 border border-white/20 rounded px-2 py-1 text-xs"
                autoFocus
                onBlur={() => setIsEditingGenre(false)}
              >
                {genres.map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-1">
          <motion.button
            onClick={handleToggleFavorite}
            className={`p-2 rounded-lg transition-colors ${
              bookmark.stats.isFavorite 
                ? 'text-red-400 bg-red-400/10' 
                : 'text-white/40 hover:text-white/60 hover:bg-white/10'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Heart className={`w-4 h-4 ${bookmark.stats.isFavorite ? 'fill-current' : ''}`} />
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="mb-4">
        <h3 className="text-white font-semibold mb-2 line-clamp-2">
          {bookmark.title}
        </h3>
        {bookmark.description && (
          <p className="text-white/70 text-sm line-clamp-3 mb-3">
            {bookmark.description}
          </p>
        )}
        
        {/* Tags */}
        {bookmark.tags && bookmark.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {bookmark.tags.slice(0, 2).map((tag, index) => (
              <span
                key={tag}
                className={`inline-block px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getTagColor(tag, index)} text-white`}
              >
                {tag}
              </span>
            ))}
            {bookmark.tags.length > 2 && (
              <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-white/10 text-white/60">
                +{bookmark.tags.length - 2}
              </span>
            )}
          </div>
        )}
        
        <p className="text-white/50 text-xs truncate">
          {bookmark.domain}
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-xs text-white/50">
          <span className="flex items-center space-x-1">
            <Eye className="w-3 h-3" />
            <span>{bookmark.stats.visits}</span>
          </span>
          <span className="flex items-center space-x-1">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(bookmark.createdAt)}</span>
          </span>
        </div>

        <motion.button
          onClick={handleVisit}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white/60 hover:text-white"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ExternalLink className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
      />
    </motion.div>
  );
};

export default BookmarkCard; 