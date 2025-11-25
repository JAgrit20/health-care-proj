import React, { useState } from 'react';
import { 
  Heart, 
  Clock, 
  TrendingUp, 
  BookOpen, 
  Users, 
  Menu,
  X
} from 'lucide-react';
import Logger from './components/Logger';
import Analytics from './components/Analytics';
import Resources from './components/Resources';
import PeerSupport from './components/PeerSupport';

function App() {
  const [activeTab, setActiveTab] = useState('logger');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const tabs = [
    { id: 'logger', name: 'Health Logger', icon: Heart },
    { id: 'analytics', name: 'Analytics', icon: TrendingUp },
    { id: 'resources', name: 'Resources', icon: BookOpen },
    { id: 'support', name: 'Peer Support', icon: Users },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'logger':
        return <Logger />;
      case 'analytics':
        return <Analytics />;
      case 'resources':
        return <Resources />;
      case 'support':
        return <PeerSupport />;
      default:
        return <Logger />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Heart className="w-8 h-8 text-primary-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">MindCare</h1>
                <p className="text-sm text-gray-500">Mental Health Tracker</p>
              </div>
            </div>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary-600 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Mobile Navigation */}
          {sidebarOpen && (
            <nav className="lg:hidden mt-4 pb-4 space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary-600 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

     
    </div>
  );
}

export default App;
