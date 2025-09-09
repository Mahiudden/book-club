'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

export default function Leaderboard() {
  const { user, loading, logout } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loadingLeaderboard, setLoadingLeaderboard] = useState(true);
  const [activeTab, setActiveTab] = useState('points');
  const [totalUsers, setTotalUsers] = useState(0);

  const tabs = [
    { value: 'points', label: 'Points', icon: '🏆' },
    { value: 'exchanges', label: 'Exchanges', icon: '📚' },
    { value: 'rating', label: 'Rating', icon: '⭐' }
  ];

  useEffect(() => {
    if (user) {
      fetchLeaderboard();
    }
  }, [user, activeTab]);

  const fetchLeaderboard = async () => {
    try {
      setLoadingLeaderboard(true);
      const response = await fetch(`/api/leaderboard?type=${activeTab}&limit=20`);
      if (response.ok) {
        const data = await response.json();
        setLeaderboard(data.leaderboard);
        setTotalUsers(data.totalUsers);
      }
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoadingLeaderboard(false);
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${rank}`;
    }
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'Bronze': return 'bg-orange-100 text-orange-800';
      case 'Silver': return 'bg-gray-100 text-gray-800';
      case 'Gold': return 'bg-yellow-100 text-yellow-800';
      case 'Platinum': return 'bg-blue-100 text-blue-800';
      case 'Diamond': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getValueDisplay = (user, type) => {
    switch (type) {
      case 'points':
        return `${user.points} pts`;
      case 'exchanges':
        return `${user.totalExchanges} exchanges`;
      case 'rating':
        return user.rating > 0 ? `${user.rating.toFixed(1)} ⭐` : 'No rating';
      default:
        return '';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please log in to view the leaderboard</h1>
          <Link href="/login" className="text-indigo-600 hover:text-indigo-800">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-xl font-bold text-indigo-600">
                Book Trading Club
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="text-gray-700 hover:text-indigo-600">
                Dashboard
              </Link>
              <Link href="/books" className="text-gray-700 hover:text-indigo-600">
                Browse Books
              </Link>
              <Link href="/exchanges" className="text-gray-700 hover:text-indigo-600">
                Exchanges
              </Link>
              <Link href="/forum" className="text-gray-700 hover:text-indigo-600">
                Forum
              </Link>
              <button
                onClick={logout}
                className="text-gray-700 hover:text-indigo-600"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🏆 Leaderboard</h1>
          <p className="text-gray-600">See who&apos;s leading the book trading community</p>
          <p className="text-sm text-gray-500 mt-2">Total members: {totalUsers}</p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow p-1">
            {tabs.map(tab => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.value
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        {loadingLeaderboard ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b">
              <h2 className="text-lg font-semibold text-gray-900">
                Top {tabs.find(tab => tab.value === activeTab)?.label}
              </h2>
            </div>
            
            <div className="divide-y divide-gray-200">
              {leaderboard.map((user, index) => (
                <div
                  key={user._id}
                  className={`px-6 py-4 flex items-center justify-between ${
                    user._id === user._id ? 'bg-indigo-50' : ''
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <span className="text-2xl font-bold text-gray-900">
                        {getRankIcon(user.rank)}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                        {user.profilePicture ? (
                          <img
                            src={user.profilePicture}
                            alt={user.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <span className="text-gray-500">👤</span>
                        )}
                      </div>
                      
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="text-sm font-medium text-gray-900">
                            {user.name}
                          </h3>
                          <span className={`px-2 py-1 text-xs rounded-full ${getLevelColor(user.level)}`}>
                            {user.level}
                          </span>
                        </div>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>📚 {user.totalExchanges} exchanges</span>
                          {user.rating > 0 && (
                            <span>⭐ {user.rating.toFixed(1)}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900">
                      {getValueDisplay(user, activeTab)}
                    </div>
                    {activeTab === 'points' && (
                      <div className="text-xs text-gray-500">
                        {user.points} total points
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* How to Earn Points */}
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">How to Earn Points</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-green-500">+10</span>
                <span className="text-sm text-gray-600">Create a forum post</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-green-500">+5</span>
                <span className="text-sm text-gray-600">Reply to a forum post</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-green-500">+20</span>
                <span className="text-sm text-gray-600">Complete an exchange</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="text-green-500">+15</span>
                <span className="text-sm text-gray-600">Add a book to your collection</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-green-500">+25</span>
                <span className="text-sm text-gray-600">Receive a 5-star rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-green-500">+50</span>
                <span className="text-sm text-gray-600">Reach 10 successful exchanges</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
