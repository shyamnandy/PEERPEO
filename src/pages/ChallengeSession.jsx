import React from 'react'
import { motion } from 'framer-motion'
import { ClockIcon, UserIcon, StarIcon, TrophyIcon } from '@heroicons/react/24/outline'

const ChallengeSession = () => {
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
            Challenge Sessions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Put your skills to the test in competitive coding challenges and earn points by solving problems
          </p>
        </motion.div>

        {/* Active Challenges */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Active Challenges</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[1, 2].map((challenge, index) => (
              <motion.div
                key={challenge}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-morphism rounded-2xl p-6 floating-card"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold">
                      #{challenge}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">Algorithm Challenge {challenge}</h3>
                      <p className="text-sm text-gray-600">Difficulty: Medium</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-orange-600">
                    <ClockIcon className="w-5 h-5" />
                    <span className="font-medium">30 min left</span>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-4">
                  Solve a complex sorting algorithm problem with optimal time complexity
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 text-green-600">
                      <TrophyIcon className="w-4 h-4" />
                      <span className="text-sm font-medium">250 Points</span>
                    </div>
                    <div className="flex items-center space-x-1 text-blue-600">
                      <UserIcon className="w-4 h-4" />
                      <span className="text-sm">12 participants</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary"
                  >
                    Continue
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Available Challenges */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Challenges</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((challenge, index) => (
              <motion.div
                key={challenge}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-morphism rounded-2xl p-6 floating-card group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    C{challenge}
                  </div>
                  <div className="flex items-center space-x-1">
                    <StarIcon className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm text-gray-600">4.{challenge}</span>
                  </div>
                </div>
                
                <h3 className="font-bold text-gray-900 mb-2">Data Structures Challenge</h3>
                <p className="text-sm text-gray-600 mb-3">
                  Implement efficient data structures and optimize performance
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <span>⏱️ 45 min</span>
                  <span>🏆 300 pts</span>
                  <span>👥 8 joined</span>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-secondary group-hover:btn-primary transition-all duration-300"
                >
                  Join Challenge
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default ChallengeSession