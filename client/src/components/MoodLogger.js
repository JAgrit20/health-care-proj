import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Heart, Plus, Trash2, Calendar } from 'lucide-react';

function MoodLogger() {
  const [moods, setMoods] = useState([]);
  const [formData, setFormData] = useState({
    mood_level: 5,
    mood_type: '',
    notes: '',
    activities: ''
  });
  const [showForm, setShowForm] = useState(false);

  const moodTypes = [
    'Happy', 'Sad', 'Anxious', 'Calm', 'Excited', 
    'Stressed', 'Content', 'Frustrated', 'Energetic', 'Tired'
  ];

  useEffect(() => {
    fetchMoods();
  }, []);

  const fetchMoods = async () => {
    try {
      const response = await axios.get('/api/mood-logs');
      setMoods(response.data);
    } catch (error) {
      console.error('Error fetching moods:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/mood-logs', formData);
      setFormData({
        mood_level: 5,
        mood_type: '',
        notes: '',
        activities: ''
      });
      setShowForm(false);
      fetchMoods();
    } catch (error) {
      console.error('Error creating mood log:', error);
      alert('Failed to log mood. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this mood log?')) {
      try {
        await axios.delete(`/api/mood-logs/${id}`);
        fetchMoods();
      } catch (error) {
        console.error('Error deleting mood log:', error);
      }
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
    if (level >= 8) return 'bg-green-100 border-green-300 text-green-800';
    if (level >= 6) return 'bg-blue-100 border-blue-300 text-blue-800';
    if (level >= 4) return 'bg-yellow-100 border-yellow-300 text-yellow-800';
    if (level >= 2) return 'bg-orange-100 border-orange-300 text-orange-800';
    return 'bg-red-100 border-red-300 text-red-800';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 flex items-center">
            <Heart className="w-8 h-8 mr-3 text-primary-600" />
            Mood Logger
          </h2>
          <p className="text-gray-600 mt-1">Track your emotional well-being</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Log Mood</span>
        </button>
      </div>

      {/* Mood Entry Form */}
      {showForm && (
        <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-primary-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">How are you feeling?</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mood Level: {formData.mood_level}/10 {getMoodEmoji(formData.mood_level)}
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={formData.mood_level}
                onChange={(e) => setFormData({ ...formData, mood_level: parseInt(e.target.value) })}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Very Low</span>
                <span>Excellent</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mood Type
              </label>
              <select
                value={formData.mood_type}
                onChange={(e) => setFormData({ ...formData, mood_type: e.target.value })}
                className="input-field"
                required
              >
                <option value="">Select a mood...</option>
                {moodTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Activities (comma-separated)
              </label>
              <input
                type="text"
                value={formData.activities}
                onChange={(e) => setFormData({ ...formData, activities: e.target.value })}
                className="input-field"
                placeholder="e.g., Exercise, Reading, Meditation"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes (optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="input-field"
                rows="3"
                placeholder="What's on your mind?"
              />
            </div>

            <div className="flex space-x-3">
              <button type="submit" className="btn-primary flex-1">
                Save Mood Log
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Mood History */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Mood History</h3>
        <div className="space-y-3">
          {moods.length > 0 ? (
            moods.map((mood) => (
              <div
                key={mood.id}
                className={`p-4 rounded-lg border-2 ${getMoodColor(mood.mood_level)}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-3xl">{getMoodEmoji(mood.mood_level)}</span>
                      <div>
                        <h4 className="font-bold text-lg">{mood.mood_type}</h4>
                        <div className="flex items-center text-sm text-gray-600 space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(mood.created_at).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    {mood.activities && (
                      <div className="mb-2">
                        <p className="text-sm font-medium text-gray-700">Activities:</p>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {mood.activities.split(',').map((activity, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-white rounded-full text-xs font-medium"
                            >
                              {activity.trim()}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {mood.notes && (
                      <p className="text-sm text-gray-700 mt-2 italic">"{mood.notes}"</p>
                    )}
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2">
                    <span className="px-3 py-1 bg-white rounded-full text-sm font-bold">
                      {mood.mood_level}/10
                    </span>
                    <button
                      onClick={() => handleDelete(mood.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">No mood logs yet. Start tracking your emotions!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MoodLogger;
