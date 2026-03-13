import React from 'react'
import { motion } from 'framer-motion'
import { CalendarIcon, ClockIcon, UserIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

const UserSession = () => {
  return (
    <div className="min-h-screen pt-20 pb-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-display font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-4">
            My Sessions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Track your mentoring sessions, upcoming meetings, and learning progress
          </p>
        </motion.div>

        {/* Upcoming Sessions */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Upcoming Sessions</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              { 
                type: 'Mentoring', 
                topic: 'React Hooks Deep Dive', 
                with: 'Sarah Chen', 
                time: 'Today, 3:00 PM',
                duration: '60 min',
                color: 'from-blue-500 to-indigo-500'
              },
              { 
                type: 'Learning', 
                topic: 'Advanced TypeScript', 
                with: 'Mike Johnson', 
                time: 'Tomorrow, 10:00 AM',
                duration: '90 min',
                color: 'from-green-500 to-emerald-500'
              }
            ].map((session, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-morphism rounded-2xl p-6 floating-card"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 bg-gradient-to-r ${session.color} rounded-xl flex items-center justify-center text-white text-sm font-bold`}>
                      {session.type[0]}
                    </div>
                    <div>
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full mb-2">
                        {session.type}
                      </span>
                      <h3 className="font-bold text-lg text-gray-900">{session.topic}</h3>
                      <p className="text-sm text-gray-600">with {session.with}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <CalendarIcon className="w-4 h-4" />
                    <span>{session.time}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ClockIcon className="w-4 h-4" />
                    <span>{session.duration}</span>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary flex-1"
                  >
                    Join Session
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-secondary px-4"
                  >
                    Reschedule
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Recent Sessions */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Sessions</h2>
          <div className="space-y-4">
            {[
              { 
                topic: 'JavaScript Fundamentals', 
                with: 'Alex Rodriguez', 
                date: 'Yesterday',
                status: 'Completed',
                rating: 5,
                type: 'Mentoring'
              },
              { 
                topic: 'Node.js Best Practices', 
                with: 'Emma Davis', 
                date: '2 days ago',
                status: 'Completed',
                rating: 4,
                type: 'Learning'
              },
              { 
                topic: 'Database Design', 
                with: 'James Wilson', 
                date: '1 week ago',
                status: 'Completed',
                rating: 5,
                type: 'Mentoring'
              }
            ].map((session, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-morphism rounded-xl p-4 floating-card"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-600 rounded-lg flex items-center justify-center">
                      <CheckCircleIcon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{session.topic}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>with {session.with}</span>
                        <span>•</span>
                        <span>{session.date}</span>
                        <span>•</span>
                        <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                          {session.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-4 h-4 ${i < session.rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-secondary text-sm px-4 py-2"
                    >
                      View Details
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default UserSession