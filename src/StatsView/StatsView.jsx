import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const StatsView = () => {
  const navigate = useNavigate();
  const [schedule, setSchedule] = useState(null);

  useEffect(() => {
    const savedSchedule = localStorage.getItem('currentSchedule');
    if (savedSchedule) {
      setSchedule(JSON.parse(savedSchedule));
    }
  }, []);

  if (!schedule) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">📈</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">No Statistics Available</h2>
            <p className="text-gray-600 mb-6">
              Please generate a schedule first to view statistics.
            </p>
            <button
              onClick={() => navigate('/select-algorithm')}
              className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold"
            >
              Select Algorithm
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { algorithm, schedule: tasks, stats, quantum } = schedule;

  // Calculate additional statistics
  const maxWaitingTime = Math.max(...tasks.map(t => t.waitingTime));
  const minWaitingTime = Math.min(...tasks.map(t => t.waitingTime));
  const maxTurnaroundTime = Math.max(...tasks.map(t => t.turnaroundTime));
  const minTurnaroundTime = Math.min(...tasks.map(t => t.turnaroundTime));
  
  // CPU utilization (assuming no idle time)
  const cpuUtilization = 100;
  
  // Throughput (tasks per hour)
  const throughput = (tasks.length / (stats.totalCompletionTime / 60)).toFixed(2);

  // Task completion percentage
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const completionPercentage = ((completedTasks / tasks.length) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📈 Performance Statistics</h1>
          <p className="text-gray-600">
            Detailed analysis for <span className="font-semibold text-indigo-600">{algorithm}</span> scheduling algorithm
            {quantum && <span> (Time Quantum: {quantum} minutes)</span>}
          </p>
        </div>

        {/* Primary Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <div className="text-4xl">📊</div>
              <div className="text-blue-200 text-sm">Total</div>
            </div>
            <div className="text-3xl font-bold mb-1">{stats.tasksCompleted}</div>
            <div className="text-blue-100 text-sm">Tasks Completed</div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <div className="text-4xl">⏱️</div>
              <div className="text-green-200 text-sm">Total</div>
            </div>
            <div className="text-3xl font-bold mb-1">{stats.totalCompletionTime}</div>
            <div className="text-green-100 text-sm">Minutes to Complete</div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <div className="text-4xl">⏳</div>
              <div className="text-orange-200 text-sm">Average</div>
            </div>
            <div className="text-3xl font-bold mb-1">{stats.averageWaitingTime}</div>
            <div className="text-orange-100 text-sm">Avg Waiting Time (min)</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <div className="text-4xl">🔄</div>
              <div className="text-purple-200 text-sm">Average</div>
            </div>
            <div className="text-3xl font-bold mb-1">{stats.averageTurnaroundTime}</div>
            <div className="text-purple-100 text-sm">Avg Turnaround Time (min)</div>
          </div>
        </div>

        {/* Secondary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">CPU Utilization</h3>
              <div className="text-2xl">💻</div>
            </div>
            <div className="text-4xl font-bold text-indigo-600 mb-2">{cpuUtilization}%</div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-indigo-600 h-3 rounded-full" style={{ width: `${cpuUtilization}%` }}></div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Throughput</h3>
              <div className="text-2xl">⚡</div>
            </div>
            <div className="text-4xl font-bold text-green-600 mb-2">{throughput}</div>
            <div className="text-sm text-gray-600">Tasks per hour</div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Efficiency</h3>
              <div className="text-2xl">🎯</div>
            </div>
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {(100 - parseFloat(stats.averageWaitingTime) / stats.totalCompletionTime * 100).toFixed(1)}%
            </div>
            <div className="text-sm text-gray-600">Based on wait time ratio</div>
          </div>
        </div>

        {/* Detailed Statistics Table */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📋 Detailed Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Waiting Time Stats */}
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-700 mb-3 flex items-center">
                <span className="text-orange-500 mr-2">⏳</span>
                Waiting Time Analysis
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Average:</span>
                  <span className="font-semibold text-orange-600">{stats.averageWaitingTime} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Maximum:</span>
                  <span className="font-semibold text-red-600">{maxWaitingTime} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Minimum:</span>
                  <span className="font-semibold text-green-600">{minWaitingTime} min</span>
                </div>
              </div>
            </div>

            {/* Turnaround Time Stats */}
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-700 mb-3 flex items-center">
                <span className="text-blue-500 mr-2">🔄</span>
                Turnaround Time Analysis
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Average:</span>
                  <span className="font-semibold text-blue-600">{stats.averageTurnaroundTime} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Maximum:</span>
                  <span className="font-semibold text-red-600">{maxTurnaroundTime} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Minimum:</span>
                  <span className="font-semibold text-green-600">{minTurnaroundTime} min</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Algorithm Performance Comparison */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">🔍 Algorithm Insights</h2>
          <div className="prose max-w-none">
            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 mb-4">
              <h3 className="text-lg font-semibold text-indigo-900 mb-2">
                {algorithm} Performance Summary
              </h3>
              <div className="text-sm text-gray-700 space-y-2">
                {algorithm === 'SJF' && (
                  <>
                    <p>✓ Optimized for minimum average waiting time</p>
                    <p>✓ Shorter tasks completed first, reducing overall wait</p>
                    <p>⚠ Longer tasks may experience higher waiting times</p>
                  </>
                )}
                {algorithm === 'Priority' && (
                  <>
                    <p>✓ High-priority tasks executed first</p>
                    <p>✓ Important work gets done quickly</p>
                    <p>⚠ Low-priority tasks may wait longer</p>
                  </>
                )}
                {algorithm === 'EDF' && (
                  <>
                    <p>✓ Minimizes deadline violations</p>
                    <p>✓ Time-critical tasks prioritized</p>
                    <p>✓ Good for real-time scheduling</p>
                  </>
                )}
                {algorithm === 'Round Robin' && (
                  <>
                    <p>✓ Fair time sharing among all tasks</p>
                    <p>✓ No task starvation - quantum: {quantum} minutes</p>
                    <p>⚠ Higher turnaround time due to context switching</p>
                  </>
                )}
                {algorithm === 'FCFS' && (
                  <>
                    <p>✓ Simple and fair ordering</p>
                    <p>✓ No priority inversion</p>
                    <p>⚠ May suffer from convoy effect</p>
                  </>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl mb-2">
                  {parseFloat(stats.averageWaitingTime) < 50 ? '🟢' : 
                   parseFloat(stats.averageWaitingTime) < 100 ? '🟡' : '🔴'}
                </div>
                <div className="text-sm font-semibold text-gray-700">Wait Time Rating</div>
                <div className="text-xs text-gray-500 mt-1">
                  {parseFloat(stats.averageWaitingTime) < 50 ? 'Excellent' : 
                   parseFloat(stats.averageWaitingTime) < 100 ? 'Good' : 'Needs Optimization'}
                </div>
              </div>

              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl mb-2">
                  {throughput > 2 ? '🟢' : throughput > 1 ? '🟡' : '🔴'}
                </div>
                <div className="text-sm font-semibold text-gray-700">Throughput Rating</div>
                <div className="text-xs text-gray-500 mt-1">
                  {throughput > 2 ? 'High' : throughput > 1 ? 'Medium' : 'Low'}
                </div>
              </div>

              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl mb-2">
                  {parseFloat(stats.averageTurnaroundTime) / stats.totalCompletionTime < 0.5 ? '🟢' : 
                   parseFloat(stats.averageTurnaroundTime) / stats.totalCompletionTime < 0.7 ? '🟡' : '🔴'}
                </div>
                <div className="text-sm font-semibold text-gray-700">Response Rating</div>
                <div className="text-xs text-gray-500 mt-1">
                  {parseFloat(stats.averageTurnaroundTime) / stats.totalCompletionTime < 0.5 ? 'Excellent' : 
                   parseFloat(stats.averageTurnaroundTime) / stats.totalCompletionTime < 0.7 ? 'Good' : 'Fair'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => navigate('/schedule')}
            className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold"
          >
            ← View Schedule
          </button>
          <button
            onClick={() => navigate('/select-algorithm')}
            className="flex-1 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold"
          >
            Try Another Algorithm
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="flex-1 bg-gray-300 text-gray-700 px-6 py-3 rounded-lg shadow hover:bg-gray-400 transition-colors font-semibold"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatsView;
