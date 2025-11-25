import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { TrendingUp, Activity, PieChart } from 'lucide-react';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function Analytics() {
  const [timeRange, setTimeRange] = useState(7);
  const [moodTrends, setMoodTrends] = useState(null);
  const [activityBreakdown, setActivityBreakdown] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const [moodRes, activityRes] = await Promise.all([
        axios.get(`/api/analytics/mood-trends?days=${timeRange}`),
        axios.get(`/api/analytics/activity-breakdown?days=${timeRange}`)
      ]);

      setMoodTrends(moodRes.data);
      setActivityBreakdown(activityRes.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  // Mood Trends Line Chart
  const moodChartData = moodTrends ? {
    labels: moodTrends.map(d => new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })).reverse(),
    datasets: [
      {
        label: 'Average Mood',
        data: moodTrends.map(d => d.avg_mood).reverse(),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      }
    ]
  } : null;

  const moodChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      title: {
        display: true,
        text: 'Mood Trends Over Time',
        font: {
          size: 16,
          weight: 'bold'
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `Mood: ${context.parsed.y.toFixed(1)}/10`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10,
        ticks: {
          stepSize: 1
        },
        title: {
          display: true,
          text: 'Mood Level'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Date'
        }
      }
    }
  };

  // Activity Breakdown Doughnut Chart
  const activityChartData = activityBreakdown ? {
    labels: activityBreakdown.map(a => a.category),
    datasets: [
      {
        label: 'Time (minutes)',
        data: activityBreakdown.map(a => a.total_minutes),
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(249, 115, 22, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(234, 179, 8, 0.8)',
          'rgba(6, 182, 212, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(107, 114, 128, 0.8)',
          'rgba(34, 197, 94, 0.8)',
        ],
        borderColor: '#fff',
        borderWidth: 2,
      }
    ]
  } : null;

  const activityChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'right',
      },
      title: {
        display: true,
        text: 'Activity Time Distribution',
        font: {
          size: 16,
          weight: 'bold'
        }
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const minutes = context.parsed;
            const hours = Math.floor(minutes / 60);
            const mins = minutes % 60;
            const timeStr = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
            return `${context.label}: ${timeStr}`;
          }
        }
      }
    }
  };

  // Activity Count Bar Chart
  const activityCountData = activityBreakdown ? {
    labels: activityBreakdown.map(a => a.category),
    datasets: [
      {
        label: 'Number of Activities',
        data: activityBreakdown.map(a => a.activity_count),
        backgroundColor: 'rgba(139, 92, 246, 0.8)',
        borderColor: 'rgba(139, 92, 246, 1)',
        borderWidth: 2,
        borderRadius: 8,
      }
    ]
  } : null;

  const activityCountOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Activity Frequency',
        font: {
          size: 16,
          weight: 'bold'
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        },
        title: {
          display: true,
          text: 'Count'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Category'
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 flex items-center">
            <TrendingUp className="w-8 h-8 mr-3 text-primary-600" />
            Analytics
          </h2>
          <p className="text-gray-600 mt-1">Visualize your mental health journey</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-gray-700">Time Range:</label>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(parseInt(e.target.value))}
            className="input-field w-auto"
          >
            <option value={7}>Last 7 days</option>
            <option value={14}>Last 14 days</option>
            <option value={30}>Last 30 days</option>
            <option value={90}>Last 90 days</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="card text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="text-gray-500 mt-4">Loading analytics...</p>
        </div>
      ) : (
        <>
          {/* Mood Trends */}
          <div className="card">
            <div className="flex items-center mb-4">
              <TrendingUp className="w-6 h-6 mr-2 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-900">Mood Trends</h3>
            </div>
            {moodChartData && moodTrends.length > 0 ? (
              <div style={{ height: '300px' }}>
                <Line data={moodChartData} options={moodChartOptions} />
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                No mood data available for this time period
              </div>
            )}
          </div>

          {/* Activity Analytics Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Activity Time Distribution */}
            <div className="card">
              <div className="flex items-center mb-4">
                <PieChart className="w-6 h-6 mr-2 text-purple-600" />
                <h3 className="text-xl font-bold text-gray-900">Time Distribution</h3>
              </div>
              {activityChartData && activityBreakdown.length > 0 ? (
                <div style={{ height: '300px' }}>
                  <Doughnut data={activityChartData} options={activityChartOptions} />
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  No activity data available for this time period
                </div>
              )}
            </div>

            {/* Activity Frequency */}
            <div className="card">
              <div className="flex items-center mb-4">
                <Activity className="w-6 h-6 mr-2 text-green-600" />
                <h3 className="text-xl font-bold text-gray-900">Activity Frequency</h3>
              </div>
              {activityCountData && activityBreakdown.length > 0 ? (
                <div style={{ height: '300px' }}>
                  <Bar data={activityCountData} options={activityCountOptions} />
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  No activity data available for this time period
                </div>
              )}
            </div>
          </div>

          {/* Summary Stats */}
          {activityBreakdown && activityBreakdown.length > 0 && (
            <div className="card bg-gradient-to-r from-blue-50 to-purple-50">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary-600">
                    {activityBreakdown.reduce((sum, a) => sum + a.total_minutes, 0)}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Total Minutes</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-600">
                    {activityBreakdown.reduce((sum, a) => sum + a.activity_count, 0)}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Total Activities</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-purple-600">
                    {activityBreakdown.length}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Categories</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-orange-600">
                    {Math.round(activityBreakdown.reduce((sum, a) => sum + a.total_minutes, 0) / 60)}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">Total Hours</p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Analytics;
