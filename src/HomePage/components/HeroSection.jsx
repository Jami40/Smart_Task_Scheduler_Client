import React from 'react'
import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Smart Task Scheduling Made Simple
            </h1>
            <p className="text-lg md:text-xl text-blue-100">
              Organize, prioritize, and complete your tasks efficiently with our intelligent scheduling system. 
              Boost your productivity and never miss a deadline again.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/dashboard"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 text-center"
              >
                Get Started
              </Link>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all">
                Learn More
              </button>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold">10K+</p>
                <p className="text-blue-100">Active Users</p>
              </div>
              <div>
                <p className="text-3xl font-bold">50K+</p>
                <p className="text-blue-100">Tasks Completed</p>
              </div>
              <div>
                <p className="text-3xl font-bold">99%</p>
                <p className="text-blue-100">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right Content - Illustration */}
          <div className="relative">
            <div className="relative z-10 bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
              <div className="space-y-4">
                {/* Task Card 1 */}
                <div className="bg-white text-gray-800 rounded-lg p-4 shadow-lg animate-pulse">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded border-2 border-green-500"></div>
                    <div className="flex-1">
                      <p className="font-semibold">Complete Project Proposal</p>
                      <p className="text-sm text-gray-500">Due: Today, 5:00 PM</p>
                    </div>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">High</span>
                  </div>
                </div>
                
                {/* Task Card 2 */}
                <div className="bg-white text-gray-800 rounded-lg p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded border-2 border-blue-500"></div>
                    <div className="flex-1">
                      <p className="font-semibold">Team Meeting</p>
                      <p className="text-sm text-gray-500">Due: Tomorrow, 10:00 AM</p>
                    </div>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Medium</span>
                  </div>
                </div>

                {/* Task Card 3 */}
                <div className="bg-white text-gray-800 rounded-lg p-4 shadow-lg opacity-75">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded border-2 border-gray-300"></div>
                    <div className="flex-1">
                      <p className="font-semibold">Review Code Changes</p>
                      <p className="text-sm text-gray-500">Due: Dec 20, 3:00 PM</p>
                    </div>
                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">Low</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400 rounded-full blur-3xl opacity-30 -z-10"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-400 rounded-full blur-3xl opacity-30 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
