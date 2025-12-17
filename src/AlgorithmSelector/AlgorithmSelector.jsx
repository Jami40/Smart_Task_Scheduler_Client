import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AlgorithmSelector = () => {
  const navigate = useNavigate();
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Load previously selected algorithm from localStorage
    const saved = localStorage.getItem('selectedAlgorithm');
    if (saved) {
      setSelectedAlgorithm(saved);
    }
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:3000/tasks');
      if (!response.ok) throw new Error('Failed to fetch tasks');
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
    }
  };

  const algorithms = [
    {
      id: 'FCFS',
      name: 'First Come First Serve',
      icon: '🔵',
      description: 'Tasks are executed in the order they arrive (based on creation time)',
      pros: ['Simple to implement', 'Fair ordering'],
      cons: ['May cause long waiting times', 'Convoy effect'],
      bestFor: 'Simple task queues where order matters'
    },
    {
      id: 'SJF',
      name: 'Shortest Job First',
      icon: '⚡',
      description: 'Tasks with shortest duration are executed first',
      pros: ['Minimizes average waiting time', 'Efficient for short tasks'],
      cons: ['Starvation for long tasks', 'Requires knowing task duration'],
      bestFor: 'When you want to complete more tasks quickly'
    },
    {
      id: 'PRIORITY',
      name: 'Priority Scheduling',
      icon: '⭐',
      description: 'Tasks with highest priority are executed first',
      pros: ['Important tasks done first', 'Flexible prioritization'],
      cons: ['Low priority tasks may starve', 'Priority assignment complexity'],
      bestFor: 'When some tasks are more important than others'
    },
    {
      id: 'EDF',
      name: 'Earliest Deadline First',
      icon: '⏰',
      description: 'Tasks with earliest deadlines are executed first',
      pros: ['Minimizes missed deadlines', 'Good for time-critical tasks'],
      cons: ['May ignore task priority', 'Deadline-dependent'],
      bestFor: 'Time-sensitive tasks with strict deadlines'
    },
    {
      id: 'RR',
      name: 'Round Robin',
      icon: '🔄',
      description: 'Each task gets equal time slices in rotation (quantum = 15 min)',
      pros: ['Fair time sharing', 'No starvation', 'Good responsiveness'],
      cons: ['Higher context switching', 'May increase turnaround time'],
      bestFor: 'When you want to work on multiple tasks in parallel'
    }
  ];

  const handleSelect = (algorithmId) => {
    setSelectedAlgorithm(algorithmId);
    localStorage.setItem('selectedAlgorithm', algorithmId);
  };

  const handleGenerateSchedule = async () => {
    if (!selectedAlgorithm) {
      setError('Please select an algorithm first');
      return;
    }

    if (tasks.length === 0) {
      setError('No tasks available. Please add tasks first.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:3000/schedule', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tasks: tasks,
          algorithm: selectedAlgorithm
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate schedule');
      }

      const schedule = await response.json();
      localStorage.setItem('currentSchedule', JSON.stringify(schedule));
      navigate('/schedule');
    } catch (err) {
      setError('Error generating schedule: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🔧 Select Scheduling Algorithm</h1>
          <p className="text-gray-600">
            Choose a CPU scheduling algorithm to optimize your task execution
          </p>
          <div className="mt-4 flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Total Tasks:</span>
            <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full font-semibold">
              {tasks.length}
            </span>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Algorithm Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {algorithms.map((algo) => (
            <div
              key={algo.id}
              onClick={() => handleSelect(algo.id)}
              className={`bg-white rounded-lg shadow-lg p-6 cursor-pointer transition-all duration-200 transform hover:scale-105 ${
                selectedAlgorithm === algo.id
                  ? 'ring-4 ring-indigo-500 shadow-xl'
                  : 'hover:shadow-xl'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{algo.icon}</span>
                {selectedAlgorithm === algo.id && (
                  <span className="bg-indigo-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    ✓ Selected
                  </span>
                )}
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2">{algo.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{algo.description}</p>
              
              <div className="mb-3">
                <h4 className="text-xs font-semibold text-green-700 mb-1">✓ Advantages:</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  {algo.pros.map((pro, idx) => (
                    <li key={idx}>• {pro}</li>
                  ))}
                </ul>
              </div>
              
              <div className="mb-3">
                <h4 className="text-xs font-semibold text-red-700 mb-1">✗ Disadvantages:</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  {algo.cons.map((con, idx) => (
                    <li key={idx}>• {con}</li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-3 border-t border-gray-200">
                <p className="text-xs font-medium text-indigo-600">
                  Best for: {algo.bestFor}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <button
              onClick={handleGenerateSchedule}
              disabled={!selectedAlgorithm || loading || tasks.length === 0}
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Generating Schedule...
                </span>
              ) : (
                '🚀 Generate Schedule'
              )}
            </button>
            
            <button
              onClick={() => navigate('/dashboard')}
              className="flex-1 bg-gray-300 text-gray-700 px-8 py-4 rounded-lg shadow hover:bg-gray-400 transition-colors font-semibold text-lg"
            >
              ← Back to Dashboard
            </button>
          </div>

          {selectedAlgorithm && (
            <div className="mt-4 p-4 bg-indigo-50 rounded-lg">
              <p className="text-sm text-indigo-800">
                <strong>Selected:</strong> {algorithms.find(a => a.id === selectedAlgorithm)?.name}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlgorithmSelector;
