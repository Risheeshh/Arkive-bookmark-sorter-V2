import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBookmarks } from '../../contexts/BookmarkContext';
import { 
  X, 
  Link as LinkIcon, 
  Sparkles, 
  Loader2, 
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const AddBookmarkModal = ({ isOpen, onClose }) => {
  const [url, setUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState('');
  const { addBookmark } = useBookmarks();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch {
      setError('Please enter a valid URL');
      return;
    }

    setIsAnalyzing(true);
    setError('');
    setAnalysis(null);

    try {
      const result = await addBookmark(url);
      if (result.success) {
        setUrl('');
        setAnalysis(null);
        onClose();
      } else {
        setError(result.error || 'Failed to add bookmark');
      }
    } catch (error) {
      setError('An unexpected error occurred');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClose = () => {
    if (!isAnalyzing) {
      setUrl('');
      setAnalysis(null);
      setError('');
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-md glass rounded-2xl p-8"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              disabled={isAnalyzing}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors disabled:opacity-50"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            {/* Header */}
            <div className="text-center mb-8">
              <motion.div
                className="w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Sparkles className="w-8 h-8 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold gradient-text mb-2">Add Bookmark</h2>
              <p className="text-white/70">AI will automatically categorize your link</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* URL Input */}
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Website URL
                </label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="input-primary pl-10"
                    disabled={isAnalyzing}
                  />
                </div>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 mt-2 text-red-400 text-sm"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </div>

              {/* Analysis Preview */}
              {analysis && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card p-4"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    {analysis.favicon && (
                      <img
                        src={analysis.favicon}
                        alt=""
                        className="w-6 h-6 rounded"
                        onError={(e) => e.target.style.display = 'none'}
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-medium truncate">
                        {analysis.title}
                      </h4>
                      <p className="text-white/60 text-sm truncate">
                        {analysis.domain}
                      </p>
                    </div>
                  </div>
                  {analysis.description && (
                    <p className="text-white/70 text-sm line-clamp-2">
                      {analysis.description}
                    </p>
                  )}
                  <div className="mt-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getGenreColor(analysis.genre)} text-white`}>
                      {analysis.genre}
                    </span>
                  </div>
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isAnalyzing || !url.trim()}
                className="w-full btn-primary py-4 flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Analyzing with AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Add Bookmark</span>
                  </>
                )}
              </motion.button>
            </form>

            {/* Tips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-6 p-4 bg-white/5 rounded-xl"
            >
              <h4 className="text-sm font-medium text-white mb-2">💡 Tips</h4>
              <ul className="text-xs text-white/60 space-y-1">
                <li>• Just paste the URL - AI handles the rest</li>
                <li>• Bookmark will be automatically categorized</li>
                <li>• Favicon and metadata are auto-fetched</li>
              </ul>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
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

export default AddBookmarkModal; 