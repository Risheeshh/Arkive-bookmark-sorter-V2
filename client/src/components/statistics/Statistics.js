import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import { useBookmarks } from '../../contexts/BookmarkContext';
import { 
  TrendingUp, 
  Bookmark, 
  Heart, 
  Eye, 
  Calendar,
  BarChart3,
  PieChart as PieChartIcon,
  Activity
} from 'lucide-react';

const Statistics = () => {
  const { bookmarks, stats, loadStats } = useBookmarks();
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('30d');

  useEffect(() => {
    loadStats();
  }, []);

  const COLORS = [
    '#3B82F6', '#8B5CF6', '#EF4444', '#10B981', 
    '#F59E0B', '#EC4899', '#06B6D4', '#84CC16',
    '#F97316', '#6366F1', '#14B8A6', '#F43F5E'
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'genres', label: 'Genres', icon: <PieChartIcon className="w-4 h-4" /> },
    { id: 'trends', label: 'Trends', icon: <Activity className="w-4 h-4" /> },
  ];

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const getTopGenres = () => {
    if (!stats?.genreStats) return [];
    return stats.genreStats.slice(0, 8).map((item, index) => ({
      ...item,
      color: COLORS[index % COLORS.length]
    }));
  };

  const getMonthlyTrends = () => {
    if (!stats?.monthlyTrends) return [];
    return stats.monthlyTrends.map(item => ({
      month: `${item._id.year}-${item._id.month.toString().padStart(2, '0')}`,
      count: item.count
    }));
  };

  const getMostVisited = () => {
    if (!stats?.mostVisited) return [];
    return stats.mostVisited.slice(0, 10).map((bookmark, index) => ({
      name: bookmark.title.length > 20 ? bookmark.title.substring(0, 20) + '...' : bookmark.title,
      visits: bookmark.stats.visits,
      color: COLORS[index % COLORS.length]
    }));
  };

  const StatCard = ({ title, value, icon, color, change }) => (
    <motion.div
      className="card p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/60 text-sm mb-1">{title}</p>
          <p className="text-2xl font-bold text-white">{formatNumber(value)}</p>
          {change && (
            <p className={`text-sm ${change > 0 ? 'text-green-400' : 'text-red-400'}`}>
              {change > 0 ? '+' : ''}{change}% from last month
            </p>
          )}
        </div>
        <div className={`w-12 h-12 bg-gradient-to-r ${color} rounded-xl flex items-center justify-center`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-900 via-dark-900 to-secondary-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Your Bookmark Analytics
          </h1>
          <p className="text-xl text-white/70">
            Discover insights about your browsing habits and bookmark organization
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <StatCard
            title="Total Bookmarks"
            value={stats?.totalBookmarks || 0}
            icon={<Bookmark className="w-6 h-6 text-white" />}
            color="from-blue-500 to-cyan-500"
            change={12}
          />
          <StatCard
            title="Total Visits"
            value={stats?.totalVisits || 0}
            icon={<Eye className="w-6 h-6 text-white" />}
            color="from-green-500 to-emerald-500"
            change={8}
          />
          <StatCard
            title="Favorites"
            value={stats?.favoriteCount || 0}
            icon={<Heart className="w-6 h-6 text-white" />}
            color="from-pink-500 to-rose-500"
            change={15}
          />
          <StatCard
            title="Active Genres"
            value={stats?.genreStats?.length || 0}
            icon={<TrendingUp className="w-6 h-6 text-white" />}
            color="from-purple-500 to-indigo-500"
            change={5}
          />
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex space-x-1 bg-white/10 rounded-xl p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-primary-500 text-white'
                    : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Genre Distribution */}
              <div className="card p-6">
                <h3 className="text-xl font-bold text-white mb-6">Genre Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getTopGenres()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis 
                      dataKey="_id" 
                      stroke="rgba(255,255,255,0.6)"
                      fontSize={12}
                    />
                    <YAxis stroke="rgba(255,255,255,0.6)" fontSize={12} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        color: 'white'
                      }}
                    />
                    <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Most Visited */}
              <div className="card p-6">
                <h3 className="text-xl font-bold text-white mb-6">Most Visited</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getMostVisited()} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis 
                      type="number"
                      stroke="rgba(255,255,255,0.6)"
                      fontSize={12}
                    />
                    <YAxis 
                      dataKey="name" 
                      type="category"
                      stroke="rgba(255,255,255,0.6)"
                      fontSize={12}
                      width={100}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        color: 'white'
                      }}
                    />
                    <Bar dataKey="visits" fill="#10B981" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === 'genres' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Pie Chart */}
              <div className="card p-6">
                <h3 className="text-xl font-bold text-white mb-6">Genre Breakdown</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <PieChart>
                    <Pie
                      data={getTopGenres()}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {getTopGenres().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        color: 'white'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Genre List */}
              <div className="card p-6">
                <h3 className="text-xl font-bold text-white mb-6">Genre Details</h3>
                <div className="space-y-4">
                  {getTopGenres().map((genre, index) => (
                    <motion.div
                      key={genre._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-xl"
                    >
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: genre.color }}
                        />
                        <span className="text-white font-medium">{genre._id}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-bold">{genre.count}</p>
                        <p className="text-white/60 text-sm">
                          {((genre.count / (stats?.totalBookmarks || 1)) * 100).toFixed(1)}%
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'trends' && (
            <div className="space-y-8">
              {/* Monthly Trends */}
              <div className="card p-6">
                <h3 className="text-xl font-bold text-white mb-6">Bookmark Growth</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={getMonthlyTrends()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis 
                      dataKey="month" 
                      stroke="rgba(255,255,255,0.6)"
                      fontSize={12}
                    />
                    <YAxis stroke="rgba(255,255,255,0.6)" fontSize={12} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        color: 'white'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="count" 
                      stroke="#3B82F6" 
                      fill="url(#colorGradient)"
                      strokeWidth={3}
                    />
                    <defs>
                      <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Recent Activity */}
              <div className="card p-6">
                <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {stats?.recentBookmarks?.slice(0, 5).map((bookmark, index) => (
                    <motion.div
                      key={bookmark._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-4 p-4 bg-white/5 rounded-xl"
                    >
                      <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                        <Bookmark className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-medium truncate">{bookmark.title}</p>
                        <p className="text-white/60 text-sm">{bookmark.domain}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white/60 text-sm">
                          {new Date(bookmark.createdAt).toLocaleDateString()}
                        </p>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${
                          bookmark.genre === 'Tech' ? 'from-blue-500 to-cyan-500' :
                          bookmark.genre === 'Design' ? 'from-purple-500 to-pink-500' :
                          'from-gray-500 to-slate-500'
                        } text-white`}>
                          {bookmark.genre}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Statistics; 