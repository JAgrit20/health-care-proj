import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Heart, Clock, TrendingUp, Activity } from 'lucide-react';

function Dashboard() {
  const [stats, setStats] = useState({
    todayMoodLogs: 0,
    avgMood: 0,
    totalTimeLogged: 0,
    weeklyActivities: 0
  });
  const [recentMoods, setRecentMoods] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [moodRes, timeRes] = await Promise.all([
        axios.get('/api/mood-logs?limit=5'),
        axios.get('/api/time-logs?limit=5')
      ]);

      setRecentMoods(moodRes.data);
      setRecentActivities(timeRes.data);

      // Calculate stats
      const today = new Date().toISOString().split('T')[0];
      const todayMoods = moodRes.data.filter(m => m.created_at.startsWith(today));
      const avgMood = todayMoods.length > 0
        ? todayMoods.reduce((sum, m) => sum + m.mood_level, 0) / todayMoods.length
        : 0;

      const totalTime = timeRes.data.reduce((sum, t) => sum + t.duration_minutes, 0);

      setStats({
        todayMoodLogs: todayMoods.length,
        avgMood: avgMood.toFixed(1),
        totalTimeLogged: totalTime,
        weeklyActivities: timeRes.data.length
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const getMoodEmoji = (level) => {
    if (level >= 8) return '😄';
    if (level >= 6) return '🙂';
    if (level >= 4) return '😐';
    if (level >= 2) return '😔';
    return '😢';
  };

  const getMoodColor = (level) => {
    if (level >= 8) return 'bg-green-100 text-green-700';
    if (level >= 6) return 'bg-blue-100 text-blue-700';
    if (level >= 4) return 'bg-yellow-100 text-yellow-700';
    if (level >= 2) return 'bg-orange-100 text-orange-700';
    return 'bg-red-100 text-red-700';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back!</h2>
        <p className="text-gray-600">Here's your mental health overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Today's Mood Logs</p>
              <p className="text-3xl font-bold mt-2">{stats.todayMoodLogs}</p>
            </div>
            <Heart className="w-12 h-12 opacity-80" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Average Mood</p>
              <p className="text-3xl font-bold mt-2">{stats.avgMood}/10</p>
            </div>
            <TrendingUp className="w-12 h-12 opacity-80" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Time Logged (mins)</p>
              <p className="text-3xl font-bold mt-2">{stats.totalTimeLogged}</p>
            </div>
            <Clock className="w-12 h-12 opacity-80" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-pink-500 to-pink-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-pink-100 text-sm font-medium">Activities</p>
              <p className="text-3xl font-bold mt-2">{stats.weeklyActivities}</p>
            </div>
            <Activity className="w-12 h-12 opacity-80" />
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Moods */}
        <div className="card">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Heart className="w-6 h-6 mr-2 text-primary-600" />
            Recent Mood Logs
          </h3>
          <div className="space-y-3">
            {recentMoods.length > 0 ? (
              recentMoods.map((mood) => (
                <div
                  key={mood.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{getMoodEmoji(mood.mood_level)}</span>
                    <div>
                      <p className="font-medium text-gray-900">{mood.mood_type}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(mood.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getMoodColor(mood.mood_level)}`}>
                    {mood.mood_level}/10
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No mood logs yet</p>
            )}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="card">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Clock className="w-6 h-6 mr-2 text-primary-600" />
            Recent Time Logs
          </h3>
          <div className="space-y-3">
            {recentActivities.length > 0 ? (
              recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{activity.activity_name}</p>
                    <p className="text-sm text-gray-500">{activity.category}</p>
                  </div>
                  <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                    {activity.duration_minutes} min
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No time logs yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="card bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">💡 Daily Wellness Tip</h3>
        <p className="text-gray-700 leading-relaxed">
          Take a few moments today to practice deep breathing. Inhale slowly for 4 counts, 
          hold for 4 counts, and exhale for 4 counts. This simple exercise can help reduce 
          stress and anxiety.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
