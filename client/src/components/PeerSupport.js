import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Send, ThumbsUp, Heart, MessageCircle } from 'lucide-react';

function PeerSupport() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);

  useEffect(() => {
    fetchMessages();
    // Poll for new messages every 10 seconds
    const interval = setInterval(fetchMessages, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchMessages = async () => {
    try {
      const response = await axios.get('/api/support-messages');
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      await axios.post('/api/support-messages', {
        message: newMessage,
        is_anonymous: isAnonymous
      });
      setNewMessage('');
      fetchMessages();
    } catch (error) {
      console.error('Error posting message:', error);
      alert('Failed to post message. Please try again.');
    }
  };

  const handleLike = async (id) => {
    try {
      await axios.post(`/api/support-messages/${id}/like`);
      fetchMessages();
    } catch (error) {
      console.error('Error liking message:', error);
    }
  };

  const formatTimeAgo = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 flex items-center">
          <Users className="w-8 h-8 mr-3 text-primary-600" />
          Peer Support
        </h2>
        <p className="text-gray-600 mt-1">Share and receive anonymous support from the community</p>
      </div>

      {/* Guidelines Card */}
      <div className="card bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200">
        <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
          <Heart className="w-5 h-5 mr-2 text-pink-600" />
          Community Guidelines
        </h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start">
            <span className="text-primary-600 mr-2">•</span>
            <span>Be kind, supportive, and respectful to everyone</span>
          </li>
          <li className="flex items-start">
            <span className="text-primary-600 mr-2">•</span>
            <span>Share your experiences to help others feel less alone</span>
          </li>
          <li className="flex items-start">
            <span className="text-primary-600 mr-2">•</span>
            <span>If you're in crisis, please contact a mental health professional or emergency services</span>
          </li>
          <li className="flex items-start">
            <span className="text-primary-600 mr-2">•</span>
            <span>Respect privacy - all messages are anonymous by default</span>
          </li>
        </ul>
      </div>

      {/* Post Message Form */}
      <div className="card bg-white border-2 border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
          <MessageCircle className="w-5 h-5 mr-2 text-primary-600" />
          Share Your Thoughts
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="input-field"
              rows="4"
              placeholder="Share how you're feeling, ask for support, or offer encouragement..."
              maxLength="500"
            />
            <div className="flex justify-between items-center mt-2 text-sm text-gray-500">
              <span>{newMessage.length}/500 characters</span>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span>Post anonymously</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
            <span>Post Message</span>
          </button>
        </form>
      </div>

      {/* Messages Feed */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-900">Community Messages</h3>
        {messages.length > 0 ? (
          messages.map((msg) => (
            <div
              key={msg.id}
              className="card hover:shadow-md transition-shadow duration-200 border-l-4 border-primary-400"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-purple-500 flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      {msg.is_anonymous ? 'Anonymous User' : 'Community Member'}
                    </p>
                    <p className="text-xs text-gray-500">{formatTimeAgo(msg.created_at)}</p>
                  </div>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed mb-4 pl-12">
                {msg.message}
              </p>

              <div className="flex items-center space-x-4 pl-12">
                <button
                  onClick={() => handleLike(msg.id)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gray-50 hover:bg-primary-50 text-gray-700 hover:text-primary-700 transition-colors"
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-sm font-medium">{msg.likes}</span>
                </button>
                <span className="text-xs text-gray-500">Show support</span>
              </div>
            </div>
          ))
        ) : (
          <div className="card text-center py-12">
            <MessageCircle className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 mb-2">No messages yet</p>
            <p className="text-sm text-gray-400">Be the first to share your thoughts!</p>
          </div>
        )}
      </div>

      {/* Crisis Resources */}
      <div className="card bg-red-50 border-2 border-red-200">
        <h3 className="text-lg font-bold text-red-900 mb-3">Crisis Resources</h3>
        <div className="space-y-2 text-sm">
          <p className="text-red-800">
            <strong>National Suicide Prevention Lifeline:</strong> 988 (call or text)
          </p>
          <p className="text-red-800">
            <strong>Crisis Text Line:</strong> Text "HELLO" to 741741
          </p>
          <p className="text-red-800">
            <strong>SAMHSA National Helpline:</strong> 1-800-662-4357
          </p>
          <p className="text-gray-600 mt-3 italic">
            If you're experiencing a mental health emergency, please reach out to these resources or call 911.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PeerSupport;
