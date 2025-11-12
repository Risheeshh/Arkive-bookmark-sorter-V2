import React from 'react';
import { motion } from 'framer-motion';
import BookmarkCard from './BookmarkCard';

const GenreSection = ({ genre, bookmarks, color, viewMode }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Section Header */}
      <motion.div
        variants={itemVariants}
        className="flex items-center justify-between"
      >
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 bg-gradient-to-r ${color} rounded-2xl flex items-center justify-center`}>
            <span className="text-white font-bold text-lg">
              {genre.charAt(0)}
            </span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{genre}</h2>
            <p className="text-white/60">
              {bookmarks.length} bookmark{bookmarks.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Bookmarks Grid/List */}
      {viewMode === 'list' ? (
        <motion.div
          variants={itemVariants}
          className="space-y-4"
        >
          {bookmarks.map((bookmark) => (
            <BookmarkCard
              key={bookmark._id}
              bookmark={bookmark}
              viewMode="list"
            />
          ))}
        </motion.div>
      ) : (
        <motion.div
          variants={itemVariants}
          className={`grid gap-6 ${
            bookmarks.length === 1 ? 'grid-cols-1' :
            bookmarks.length === 2 ? 'grid-cols-1 md:grid-cols-2' :
            'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          }`}
        >
          {bookmarks.map((bookmark) => (
            <BookmarkCard
              key={bookmark._id}
              bookmark={bookmark}
              viewMode="grid"
            />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default GenreSection; 