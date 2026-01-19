'use client';

import { useEffect, useState } from 'react';
import { Trophy, TrendingUp, Star, Users, Film, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Result {
  results: string;
}

interface UserStats {
  user_id: number;
  name: string;
  total_ratings: number;
  avg_rating: number;
}

interface MovieStats {
  movie_id: number;
  title: string;
  total_ratings: number;
  avg_rating: number;
  feb_2020_avg: number | null;
}

interface RatingDetail {
  user_name: string;
  movie_title: string;
  rating: number;
  created_at: string;
}

export default function MovieRatingDashboard() {
  const [results, setResults] = useState<Result[]>([]);
  const [userStats, setUserStats] = useState<UserStats[]>([]);
  const [movieStats, setMovieStats] = useState<MovieStats[]>([]);
  const [ratings, setRatings] = useState<RatingDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [resultsRes, usersRes, moviesRes, ratingsRes] = await Promise.all([
          fetch('/api/results'),
          fetch('/api/users'),
          fetch('/api/movies'),
          fetch('/api/ratings'),
        ]);

        const resultsData = await resultsRes.json();
        const usersData = await usersRes.json();
        const moviesData = await moviesRes.json();
        const ratingsData = await ratingsRes.json();

        if (resultsData.success) setResults(resultsData.data);
        if (usersData.success) setUserStats(usersData.data);
        if (moviesData.success) setMovieStats(moviesData.data);
        if (ratingsData.success) setRatings(ratingsData.data);
      } catch (err) {
        setError('Failed to load data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 max-w-md">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      </div>
    );
  }

  const topUser = results[0]?.results;
  const topMovie = results[1]?.results;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
          🎬 Movie Rating Analytics
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          LeetCode Problem #1341 - Full-Stack Implementation
        </p>
        <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-full text-sm text-blue-700 dark:text-blue-300">
          <code className="font-mono">SQL + Next.js + TypeScript + Tailwind</code>
        </div>
      </div>

      {/* LeetCode Results - Highlighted */}
      <div className="mb-12 animate-slide-up">
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Trophy className="w-8 h-8 text-white" />
            <h2 className="text-3xl font-bold text-white">LeetCode Solution</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/95 dark:bg-slate-800/95 rounded-xl p-6 backdrop-blur">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="font-semibold text-slate-700 dark:text-slate-300">Top Reviewer</h3>
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{topUser}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                Most movies rated
              </p>
            </div>

            <div className="bg-white/95 dark:bg-slate-800/95 rounded-xl p-6 backdrop-blur">
              <div className="flex items-center gap-2 mb-3">
                <Film className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                <h3 className="font-semibold text-slate-700 dark:text-slate-300">Top Movie (Feb 2020)</h3>
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{topMovie}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                Highest average rating
              </p>
            </div>
          </div>

          <div className="mt-6 bg-white/90 dark:bg-slate-800/90 rounded-lg p-4 backdrop-blur">
            <p className="text-sm text-slate-600 dark:text-slate-400 font-mono">
              <strong>SQL Query:</strong> UNION ALL of top user by rating count and top movie by average rating in February 2020
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* User Statistics */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">User Statistics</h2>
          </div>
          
          <div className="space-y-4">
            {userStats.map((user, index) => (
              <div
                key={user.user_id}
                className={cn(
                  "p-4 rounded-lg border transition-all hover:shadow-md",
                  index === 0 
                    ? "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800" 
                    : "bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    {index === 0 && <Trophy className="w-4 h-4 text-yellow-500" />}
                    {user.name}
                  </span>
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {user.total_ratings} ratings
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500" fill="currentColor" />
                  <span className="text-sm text-slate-700 dark:text-slate-300">
                    Avg: {user.avg_rating}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Movie Statistics */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 animate-slide-up">
          <div className="flex items-center gap-2 mb-6">
            <Film className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Movie Statistics</h2>
          </div>
          
          <div className="space-y-4">
            {movieStats.map((movie, index) => (
              <div
                key={movie.movie_id}
                className={cn(
                  "p-4 rounded-lg border transition-all hover:shadow-md",
                  movie.title === topMovie
                    ? "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800"
                    : "bg-slate-50 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    {movie.title === topMovie && <Trophy className="w-4 h-4 text-yellow-500" />}
                    {movie.title}
                  </span>
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {movie.total_ratings} ratings
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500" fill="currentColor" />
                    <span className="text-slate-700 dark:text-slate-300">
                      Overall: {movie.avg_rating}
                    </span>
                  </div>
                  {movie.feb_2020_avg && (
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-blue-500" />
                      <span className="text-slate-700 dark:text-slate-300">
                        Feb 2020: {movie.feb_2020_avg}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Ratings */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 animate-slide-up">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">All Ratings</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">User</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Movie</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Rating</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">Date</th>
              </tr>
            </thead>
            <tbody>
              {ratings.map((rating, index) => {
                const isFeb2020 = rating.created_at.startsWith('2020-02');
                return (
                  <tr
                    key={index}
                    className={cn(
                      "border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors",
                      isFeb2020 && "bg-blue-50/50 dark:bg-blue-900/10"
                    )}
                  >
                    <td className="py-3 px-4 text-slate-900 dark:text-white">{rating.user_name}</td>
                    <td className="py-3 px-4 text-slate-900 dark:text-white">{rating.movie_title}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500" fill="currentColor" />
                        <span className="text-slate-900 dark:text-white font-medium">{rating.rating}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                      {rating.created_at}
                      {isFeb2020 && (
                        <span className="ml-2 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">
                          Feb 2020
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-12 text-center text-slate-600 dark:text-slate-400">
        <p className="text-sm">
          Built with Next.js 14, TypeScript, Tailwind CSS, and SQLite
        </p>
        <p className="text-xs mt-2">
          Solving LeetCode problems with production-ready implementations
        </p>
      </div>
    </div>
  );
}
