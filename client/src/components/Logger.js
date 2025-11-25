import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Heart, Clock, Plus, Trash2, Calendar } from 'lucide-react';

function Logger() {
  const [moods, setMoods] = useState([]);
  const [timeLogs, setTimeLogs] = useState([]);
  const [activeView, setActiveView] = useState('mood');
  
  const [moodFormData, setMoodFormData] = useState({
    mood_level: 5,
    mood_type: '',
    notes: '',
    activities: ''
  });
  
  const [timeFormData, setTimeFormData] = useState({
    activity_name: '',
    duration_minutes: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });
  
  const [showMoodForm, setShowMoodForm] = useState(false);
  const [showTimeForm, setShowTimeForm] = useState(false);

  const moodTypes = [
    'Happy', 'Sad', 'Anxious', 'Calm', 'Excited', 
    'Stressed', 'Content', 'Frustrated', 'Energetic', 'Tired'
  ];

  const categories = [
    'Exercise',
    'Sleep',
    'Study',
    'Work',
    'Meditation',
    'Social',
    'Hobbies',
    'Self-care',
    'Therapy',
    'Other'
  ];

  useEffect(() => {
    fetchMoods();
    fetchTimeLogs();
  }, []);

  const fetchMoods = async () => {
    try {
      const response = await axios.get('/api/mood-logs');
      setMoods(response.data);
    } catch (error) {
      console.error('Error fetching moods:', error);
    }
  };

  const fetchTimeLogs = async () => {
    try {
      const response = await axios.get('/api/time-logs');
      setTimeLogs(response.data);
    } catch (error) {
      console.error('Error fetching time logs:', error);
    }
  };

  const handleMoodSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/mood-logs', moodFormData);
      setMoodFormData({
        mood_level: 5,
        mood_type: '',
        notes: '',
        activities: ''
      });
      setShowMoodForm(false);
      fetchMoods();
    } catch (error) {
      console.error('Error creating mood log:', error);
      alert('Failed to log mood. Please try again.');
    }
  };

  const handleTimeSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/time-logs', {
        ...timeFormData,
        duration_minutes: parseInt(timeFormData.duration_minutes)
      });
      setTimeFormData({
        activity_name: '',
        duration_minutes: '',
        category: '',
        date: new Date().toISOString().split('T')[0],
        notes: ''
      });
      setShowTimeForm(false);
      fetchTimeLogs();
    } catch (error) {
      console.error('Error creating time log:', error);
      alert('Failed to log time. Please try again.');
    }
  };

  const deleteMood = async (id) => {
    if (window.confirm('Are you sure you want to delete this mood log?')) {
      try {
        await axios.delete(`/api/mood-logs/${id}`);
        fetchMoods();
      } catch (error) {
        console.error('Error deleting mood log:', error);
      }
    }
  };

  const deleteTimeLog = async (id) => {
    if (window.confirm('Are you sure you want to delete this time log?')) {
      try {
        await axios.delete(`/api/time-logs/${id}`);
        fetchTimeLogs();
      } catch (error) {
        console.error('Error deleting time log:', error);
      }
    }
  };

  const getMoodColor = (level) => {
    if (level <= 3) return 'text-red-600 bg-red-100';
    if (level <= 6) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  const getMoodEmoji = (level) => {
    if (level <= 2) return '😢';
    if (level <= 4) return '😕';
    if (level <= 6) return '😐';
    if (level <= 8) return '😊';
    return '😄';
  };

  return (
    <div className="space-y-6">
      {/* Header with View Toggle */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Health Logger</h2>
        
        {/* View Toggle Buttons */}
        <div className="flex space-x-2 mb-6">
          <button
            onClick={() => setActiveView('mood')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeView === 'mood'
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Heart className="w-5 h-5" />
            <span>Mood Log</span>
          </button>
          <button
            onClick={() => setActiveView('time')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeView === 'time'
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Clock className="w-5 h-5" />
            <span>Time Tracker</span>
          </button>
        </div>

        {/* Mood Log View */}
        {activeView === 'mood' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">Mood Entries</h3>
              <button
                onClick={() => setShowMoodForm(!showMoodForm)}
                className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>Log Mood</span>
              </button>
            </div>

            {showMoodForm && (
              <form onSubmit={handleMoodSubmit} className="bg-gray-50 rounded-lg p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mood Level: {moodFormData.mood_level} {getMoodEmoji(moodFormData.mood_level)}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={moodFormData.mood_level}
                    onChange={(e) => setMoodFormData({...moodFormData, mood_level: parseInt(e.target.value)})}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1 (Very Low)</span>
                    <span>10 (Very High)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mood Type</label>
                  <select
                    value={moodFormData.mood_type}
                    onChange={(e) => setMoodFormData({...moodFormData, mood_type: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Select mood type...</option>
                    {moodTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Activities</label>
                  <input
                    type="text"
                    value={moodFormData.activities}
                    onChange={(e) => setMoodFormData({...moodFormData, activities: e.target.value})}
                    placeholder="What were you doing?"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={moodFormData.notes}
                    onChange={(e) => setMoodFormData({...moodFormData, notes: e.target.value})}
                    placeholder="How are you feeling?"
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div className="flex space-x-3">
                  <button
                    type="submit"
                    className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Save Mood Log
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowMoodForm(false)}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {moods.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No mood logs yet. Click "Log Mood" to get started!</p>
              ) : (
                moods.map((mood) => (
                  <div key={mood.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getMoodColor(mood.mood_level)}`}>
                            {mood.mood_level}/10 {getMoodEmoji(mood.mood_level)}
                          </span>
                          <span className="font-medium text-gray-900">{mood.mood_type}</span>
                          <span className="text-sm text-gray-500">
                            {new Date(mood.created_at).toLocaleDateString()}
                          </span>
                        </div>
                        {mood.activities && (
                          <p className="text-sm text-gray-600 mb-1">
                            <strong>Activities:</strong> {mood.activities}
                          </p>
                        )}
                        {mood.notes && (
                          <p className="text-sm text-gray-600">{mood.notes}</p>
                        )}
                      </div>
                      <button
                        onClick={() => deleteMood(mood.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Time Tracker View */}
        {activeView === 'time' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800">Time Entries</h3>
              <button
                onClick={() => setShowTimeForm(!showTimeForm)}
                className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>Log Time</span>
              </button>
            </div>

            {showTimeForm && (
              <form onSubmit={handleTimeSubmit} className="bg-gray-50 rounded-lg p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Activity Name</label>
                  <input
                    type="text"
                    value={timeFormData.activity_name}
                    onChange={(e) => setTimeFormData({...timeFormData, activity_name: e.target.value})}
                    placeholder="What did you do?"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes)</label>
                  <input
                    type="number"
                    value={timeFormData.duration_minutes}
                    onChange={(e) => setTimeFormData({...timeFormData, duration_minutes: e.target.value})}
                    placeholder="How long?"
                    min="1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={timeFormData.category}
                    onChange={(e) => setTimeFormData({...timeFormData, category: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Select category...</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={timeFormData.date}
                    onChange={(e) => setTimeFormData({...timeFormData, date: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={timeFormData.notes}
                    onChange={(e) => setTimeFormData({...timeFormData, notes: e.target.value})}
                    placeholder="Any notes about this activity?"
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>

                <div className="flex space-x-3">
                  <button
                    type="submit"
                    className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Save Time Log
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTimeForm(false)}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {timeLogs.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No time logs yet. Click "Log Time" to get started!</p>
              ) : (
                timeLogs.map((log) => (
                  <div key={log.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="font-medium text-gray-900">{log.activity_name}</span>
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            {log.category}
                          </span>
                          <span className="text-sm text-gray-500">
                            {log.duration_minutes} minutes
                          </span>
                          <span className="text-sm text-gray-500">
                            {new Date(log.date).toLocaleDateString()}
                          </span>
                        </div>
                        {log.notes && (
                          <p className="text-sm text-gray-600">{log.notes}</p>
                        )}
                      </div>
                      <button
                        onClick={() => deleteTimeLog(log.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Logger;
