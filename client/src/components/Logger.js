import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Heart, Clock, Plus, Trash2 } from 'lucide-react';

function Logger() {
  const [moods, setMoods] = useState([]);
  const [timeLogs, setTimeLogs] = useState([]);
  const [activeView, setActiveView] = useState('mood');
  const [showForm, setShowForm] = useState(false);
  
  const [moodForm, setMoodForm] = useState({
    mood_level: 5,
    mood_type: '',
    notes: '',
    activities: ''
  });
  
  const [timeForm, setTimeForm] = useState({
    activity_name: '',
    duration_minutes: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const moodTypes = ['Happy', 'Sad', 'Anxious', 'Calm', 'Excited', 'Stressed', 'Content', 'Frustrated', 'Energetic', 'Tired'];
  const categories = ['Exercise', 'Sleep', 'Study', 'Work', 'Meditation', 'Social', 'Hobbies', 'Self-care', 'Therapy', 'Other'];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [moodsRes, timeRes] = await Promise.all([
        axios.get('/api/mood-logs'),
        axios.get('/api/time-logs')
      ]);
      setMoods(moodsRes.data);
      setTimeLogs(timeRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleMoodSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/mood-logs', moodForm);
      setMoodForm({ mood_level: 5, mood_type: '', notes: '', activities: '' });
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert('Failed to log mood. Please try again.');
    }
  };

  const handleTimeSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/time-logs', { ...timeForm, duration_minutes: parseInt(timeForm.duration_minutes) });
      setTimeForm({ activity_name: '', duration_minutes: '', category: '', date: new Date().toISOString().split('T')[0], notes: '' });
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert('Failed to log time. Please try again.');
    }
  };

  const deleteItem = async (id, type) => {
    if (!window.confirm(`Delete this ${type} log?`)) return;
    try {
      await axios.delete(`/api/${type}-logs/${id}`);
      fetchData();
    } catch (error) {
      console.error('Error deleting:', error);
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
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Health Logger</h2>
        
        <div className="flex space-x-2 mb-6">
          <button
            onClick={() => setActiveView('mood')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeView === 'mood' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Heart className="w-5 h-5" />
            <span>Mood Log</span>
          </button>
          <button
            onClick={() => setActiveView('time')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
              activeView === 'time' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Clock className="w-5 h-5" />
            <span>Time Tracker</span>
          </button>
        </div>

        {activeView === 'mood' ? (
          <MoodView 
            moods={moods} 
            moodForm={moodForm} 
            setMoodForm={setMoodForm}
            showForm={showForm}
            setShowForm={setShowForm}
            moodTypes={moodTypes}
            onSubmit={handleMoodSubmit}
            onDelete={(id) => deleteItem(id, 'mood')}
          />
        ) : (
          <TimeView 
            timeLogs={timeLogs} 
            timeForm={timeForm} 
            setTimeForm={setTimeForm}
            showForm={showForm}
            setShowForm={setShowForm}
            categories={categories}
            onSubmit={handleTimeSubmit}
            onDelete={(id) => deleteItem(id, 'time')}
          />
        )}
      </div>
    </div>
  );
}

function MoodView({ moods, moodForm, setMoodForm, showForm, setShowForm, moodTypes, onSubmit, onDelete }) {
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
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">Mood Entries</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
        >
          <Plus className="w-5 h-5" />
          <span>Log Mood</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={onSubmit} className="bg-gray-50 rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mood Level: {moodForm.mood_level} {getMoodEmoji(moodForm.mood_level)}
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={moodForm.mood_level}
              onChange={(e) => setMoodForm({...moodForm, mood_level: parseInt(e.target.value)})}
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
              value={moodForm.mood_type}
              onChange={(e) => setMoodForm({...moodForm, mood_type: e.target.value})}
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
              value={moodForm.activities}
              onChange={(e) => setMoodForm({...moodForm, activities: e.target.value})}
              placeholder="What were you doing?"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
            <textarea
              value={moodForm.notes}
              onChange={(e) => setMoodForm({...moodForm, notes: e.target.value})}
              placeholder="How are you feeling?"
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="flex space-x-3">
            <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
              Save Mood Log
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400">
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
            <div key={mood.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100">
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
                    <p className="text-sm text-gray-600 mb-1"><strong>Activities:</strong> {mood.activities}</p>
                  )}
                  {mood.notes && <p className="text-sm text-gray-600">{mood.notes}</p>}
                </div>
                <button onClick={() => onDelete(mood.id)} className="text-red-500 hover:text-red-700">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function TimeView({ timeLogs, timeForm, setTimeForm, showForm, setShowForm, categories, onSubmit, onDelete }) {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">Time Entries</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
        >
          <Plus className="w-5 h-5" />
          <span>Log Time</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={onSubmit} className="bg-gray-50 rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Activity Name</label>
            <input
              type="text"
              value={timeForm.activity_name}
              onChange={(e) => setTimeForm({...timeForm, activity_name: e.target.value})}
              placeholder="What did you do?"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Duration (minutes)</label>
            <input
              type="number"
              value={timeForm.duration_minutes}
              onChange={(e) => setTimeForm({...timeForm, duration_minutes: e.target.value})}
              placeholder="How long?"
              min="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={timeForm.category}
              onChange={(e) => setTimeForm({...timeForm, category: e.target.value})}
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
              value={timeForm.date}
              onChange={(e) => setTimeForm({...timeForm, date: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
            <textarea
              value={timeForm.notes}
              onChange={(e) => setTimeForm({...timeForm, notes: e.target.value})}
              placeholder="Any notes about this activity?"
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <div className="flex space-x-3">
            <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
              Save Time Log
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400">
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
            <div key={log.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="font-medium text-gray-900">{log.activity_name}</span>
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {log.category}
                    </span>
                    <span className="text-sm text-gray-500">{log.duration_minutes} minutes</span>
                    <span className="text-sm text-gray-500">
                      {new Date(log.date).toLocaleDateString()}
                    </span>
                  </div>
                  {log.notes && <p className="text-sm text-gray-600">{log.notes}</p>}
                </div>
                <button onClick={() => onDelete(log.id)} className="text-red-500 hover:text-red-700">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Logger;
