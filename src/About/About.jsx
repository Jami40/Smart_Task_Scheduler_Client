import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">About Smart Task Scheduler</h1>
            <p className="text-xl text-gray-600">
              Optimize Your Time with Intelligent CPU Scheduling Algorithms
            </p>
          </div>
        </div>

        {/* What is this */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">What is Smart Task Scheduler?</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            Smart Task Scheduler is an innovative web application that brings the power of CPU scheduling algorithms 
            from Operating Systems to everyday task management. Instead of manually organizing your tasks, our system 
            uses proven algorithms to optimize task execution order based on your priorities, deadlines, and durations.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Whether you're a student managing study schedules, a professional juggling multiple projects, or simply 
            someone looking to boost productivity, our intelligent scheduler helps you make the most of your time.
          </p>
        </div>

        {/* Key Features */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="text-4xl">🎯</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">5 Scheduling Algorithms</h3>
                <p className="text-gray-600">
                  Choose from FCFS, SJF, Priority, EDF, and Round Robin algorithms to optimize task execution.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="text-4xl">📊</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Visual Schedule View</h3>
                <p className="text-gray-600">
                  See your optimized task order with detailed execution timings and performance metrics.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="text-4xl">📈</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Performance Analytics</h3>
                <p className="text-gray-600">
                  Track average waiting time, turnaround time, throughput, and efficiency ratings.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="text-4xl">✅</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Task Management</h3>
                <p className="text-gray-600">
                  Easily add, edit, and organize tasks with priorities, deadlines, and categories.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="text-4xl">🔄</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Algorithm Comparison</h3>
                <p className="text-gray-600">
                  Compare different algorithms on the same dataset to find the best approach.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="text-4xl">📱</div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Responsive Design</h3>
                <p className="text-gray-600">
                  Works seamlessly on desktop, tablet, and mobile devices for on-the-go planning.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* The Algorithms */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Scheduling Algorithms Explained</h2>
          <div className="space-y-6">
            <div className="border-l-4 border-blue-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">🔵 First Come First Serve (FCFS)</h3>
              <p className="text-gray-700">
                Tasks are executed in the order they arrive. Simple and fair, perfect for straightforward queue processing.
              </p>
            </div>

            <div className="border-l-4 border-green-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">⚡ Shortest Job First (SJF)</h3>
              <p className="text-gray-700">
                Executes shortest tasks first to minimize average waiting time. Ideal when you want to complete many tasks quickly.
              </p>
            </div>

            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">⭐ Priority Scheduling</h3>
              <p className="text-gray-700">
                High-priority tasks execute first. Best when some tasks are more important than others.
              </p>
            </div>

            <div className="border-l-4 border-orange-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">⏰ Earliest Deadline First (EDF)</h3>
              <p className="text-gray-700">
                Tasks with earliest deadlines execute first. Perfect for time-sensitive work with strict deadlines.
              </p>
            </div>

            <div className="border-l-4 border-pink-500 pl-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">🔄 Round Robin</h3>
              <p className="text-gray-700">
                Fair time-sharing where each task gets equal time slices. Great for multitasking and preventing starvation.
              </p>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Frontend</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">▸</span>
                  React 19 - Modern UI framework
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">▸</span>
                  Tailwind CSS - Utility-first styling
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">▸</span>
                  React Router - Seamless navigation
                </li>
                <li className="flex items-center">
                  <span className="text-blue-500 mr-2">▸</span>
                  Vite - Lightning-fast build tool
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Backend</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">▸</span>
                  Node.js - JavaScript runtime
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">▸</span>
                  Express - Web application framework
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">▸</span>
                  MongoDB - NoSQL database
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-2">▸</span>
                  RESTful API - Clean architecture
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Use Cases */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Who Can Benefit?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-5xl mb-4">🎓</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Students</h3>
              <p className="text-gray-600">
                Optimize study schedules, manage assignments, and balance coursework efficiently.
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">💼</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Professionals</h3>
              <p className="text-gray-600">
                Prioritize projects, meet deadlines, and maximize productivity at work.
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">👨‍💻</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Developers</h3>
              <p className="text-gray-600">
                Learn OS concepts while managing your own development tasks effectively.
              </p>
            </div>
          </div>
        </div>

        {/* Project Info */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Project Background</h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-4">
            This project was developed as part of an Operating Systems course to demonstrate practical applications 
            of CPU scheduling algorithms. By combining theoretical computer science concepts with real-world task 
            management needs, we've created a tool that is both educational and practical.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            The system implements five core scheduling algorithms used in operating systems, adapted for task 
            management. Each algorithm offers unique advantages, allowing users to choose the best approach for 
            their specific needs.
          </p>
        </div>

        {/* Get Started */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Optimize Your Schedule?</h2>
          <p className="text-lg mb-6">
            Start managing your tasks more efficiently with intelligent scheduling algorithms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/dashboard"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 inline-block"
            >
              Go to Dashboard
            </a>
            <a
              href="/select-algorithm"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all inline-block"
            >
              Try Algorithms
            </a>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-gray-600">
          <p className="text-sm">
            © 2025 Smart Task Scheduler. Built with React, Node.js, and MongoDB.
          </p>
          <p className="text-sm mt-2">
            An Operating Systems Project demonstrating CPU Scheduling Algorithms
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
