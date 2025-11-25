import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, Plus, Trash2, Calendar } from 'lucide-react';

function TimeTracker() {
  const [timeLogs, setTimeLogs] = useState([]);
  const [formData, setFormData] = useState({
    activity_name: '',
    duration_minutes: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });
  const [showForm, setShowForm] = useState(false);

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
    fetchTimeLogs();
  }, []);

  const fetchTimeLogs = async () => {
    try {
      const response = await axios.get('/api/time-logs');
      setTimeLogs(response.data);
    } catch (error) {
      console.error('Error fetching time logs:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/time-logs', {
        ...formData,
        duration_minutes: parseInt(formData.duration_minutes)
      });
      setFormData({
        activity_name: '',
        duration_minutes: '',
        category: '',
        date: new Date().toISOString().split('T')[0],
        notes: ''
      });
      setShowForm(false);
      fetchTimeLogs();
    } catch (error) {
      console.error('Error creating time log:', error);
      alert('Failed to log time. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this time log?')) {
      try {
        await axios.delete(`/api/time-logs/${id}`);
        fetchTimeLogs();
      } catch (error) {
        console.error('Error deleting time log:', error);
      }
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Exercise': 'bg-green-100 text-green-700 border-green-300',
      'Sleep': 'bg-indigo-100 text-indigo-700 border-indigo-300',
      'Study': 'bg-blue-100 text-blue-700 border-blue-300',
      'Work': 'bg-gray-100 text-gray-700 border-gray-300',
      'Meditation': 'bg-purple-100 text-purple-700 border-purple-300',
      'Social': 'bg-pink-100 text-pink-700 border-pink-300',
      'Hobbies': 'bg-yellow-100 text-yellow-700 border-yellow-300',
      'Self-care': 'bg-rose-100 text-rose-700 border-rose-300',
      'Therapy': 'bg-teal-100 text-teal-700 border-teal-300',
      'Other': 'bg-orange-100 text-orange-700 border-orange-300'
    };
    return colors[category] || 'bg-gray-100 text-gray-700 border-gray-300';
  };

  const formatDuration = (minutes) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 flex items-center">
            <Clock className="w-8 h-8 mr-3 text-primary-600" />
            Time Tracker
          </h2>
          <p className="text-gray-600 mt-1">Log and monitor your daily activities</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-5 h-5" />
          <span>Log Time</span>
        </button>
      </div>

      {/* Time Entry Form */}
      {showForm && (
        <div className="card bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Log Your Time</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Activity Name *
                </label>
                <input
                  type="text"
                  value={formData.activity_name}
                  onChange={(e) => setFormData({ ...formData, activity_name: e.target.value })}
                  className="input-field"
                  placeholder="e.g., Morning Jog"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration (minutes) *
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.duration_minutes}
                  onChange={(e) => setFormData({ ...formData, duration_minutes: e.target.value })}
                  className="input-field"
                  placeholder="30"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="">Select category...</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes (optional)
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="input-field"
                rows="2"
                placeholder="Add any additional details..."
              />
            </div>

            <div className="flex space-x-3">
              <button type="submit" className="btn-primary flex-1">
                Save Time Log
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

      {/* Time Logs History */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Activity History</h3>
        <div className="space-y-3">
          {timeLogs.length > 0 ? (
            timeLogs.map((log) => (
              <div
                key={log.id}
                className={`p-4 rounded-lg border-2 ${getCategoryColor(log.category)}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-bold text-lg">{log.activity_name}</h4>
                      <span className="px-3 py-1 bg-white rounded-full text-sm font-bold">
                        {formatDuration(log.duration_minutes)}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm mb-2">
                      <span className="px-2 py-1 bg-white rounded-full font-medium">
                        {log.category}
                      </span>
                      <div className="flex items-center text-gray-600">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>{new Date(log.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    {log.notes && (
                      <p className="text-sm text-gray-700 mt-2 italic">"{log.notes}"</p>
                    )}
                  </div>
                  
                  <button
                    onClick={() => handleDelete(log.id)}
                    className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <Clock className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">No time logs yet. Start tracking your activities!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TimeTracker;
