import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrophyIcon, CrownIcon, StarIcon, AcademicCapIcon } from '@heroicons/react/24/outline'

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState('mentors')

  const mentors = [
    {
      id: 1,
      name: 'Alex Chen',
      title: 'Senior Full Stack Developer',
      rating: 4.9,
      sessions: 45,
      points: 2450,
      skills: ['React', 'Node.js', 'TypeScript'],
      avatar: 'A',
      avatarColor: 'from-purple-400 to-pink-500',
      rank: 1
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      title: 'UX/UI Design Expert',
      rating: 4.8,
      sessions: 38,
      points: 2280,
      skills: ['Figma', 'Design Systems', 'User Research'],
      avatar: 'S',
      avatarColor: 'from-blue-400 to-cyan-500',
      rank: 2
    },
    {
      id: 3,
      name: 'Mike Rodriguez',
      title: 'Data Science Mentor',
      rating: 4.9,
      sessions: 42,
      points: 2350,
      skills: ['Python', 'ML', 'Analytics'],
      avatar: 'M',
      avatarColor: 'from-green-400 to-emerald-500',
      rank: 3
    }
  ]

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <CrownIcon className="w-6 h-6 text-yellow-500" />
      case 2:
        return <TrophyIcon className="w-6 h-6 text-gray-400" />
      case 3:
        return <TrophyIcon className="w-6 h-6 text-amber-600" />
      default:
        return <div className="w-6 h-6 flex items-center justify-center text-lg font-bold text-gray-500">#{rank}</div>
    }
  }

  const getPodiumHeight = (rank) => {
    switch (rank) {
      case 1: return 'h-32'
      case 2: return 'h-24'
      case 3: return 'h-20'
      default: return 'h-16'
    }
  }

  return (
    <div className="min-h-screen pt-20 pb-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg glow-effect">
              <TrophyIcon className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold gradient-text mb-4">
            Leaderboard
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Celebrating our top mentors and most dedicated learners
          </p>
        </motion.div>

        {/* Podium Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-16"
        >
          <div className="flex justify-center items-end space-x-4 mb-8">
            {mentors.slice(0, 3).sort((a, b) => a.rank - b.rank).map((mentor, index) => (
              <motion.div
                key={mentor.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`relative ${mentor.rank === 1 ? 'order-2' : mentor.rank === 2 ? 'order-1' : 'order-3'}`}
              >
                <div className={`glass-morphism rounded-2xl p-6 text-center ${getPodiumHeight(mentor.rank)} flex flex-col justify-center w-48`}>
                  <div className="relative mb-4">
                    <div className={`w-16 h-16 bg-gradient-to-br ${mentor.avatarColor} rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg mx-auto`}>
                      {mentor.avatar}
                    </div>
                    <div className="absolute -top-2 -right-2">
                      {getRankIcon(mentor.rank)}
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{mentor.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{mentor.title}</p>
                  <div className="flex items-center justify-center space-x-1 text-yellow-500">
                    <StarIcon className="w-4 h-4" />
                    <span className="text-sm font-semibold">{mentor.rating}</span>
                  </div>
                  <p className="text-lg font-bold text-primary-600">{mentor.points} pts</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center mb-8"
        >
          <div className="glass-morphism rounded-2xl p-2 flex space-x-2">
            <button
              onClick={() => setActiveTab('mentors')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                activeTab === 'mentors'
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              Top Mentors
            </button>
            <button
              onClick={() => setActiveTab('learners')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
                activeTab === 'learners'
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              Top Learners
            </button>
          </div>
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'mentors' && (
            <motion.div
              key="mentors"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              <div className="text-center mb-8">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <TrophyIcon className="w-6 h-6 text-primary-600" />
                  <h2 className="text-2xl font-bold text-gray-900">Top Mentors by Points</h2>
                </div>
              </div>

              {mentors.map((mentor, index) => (
                <motion.div
                  key={mentor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-morphism rounded-2xl p-6 floating-card"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl font-bold text-gray-600">
                        #{mentor.rank}
                      </div>
                      <div className={`w-12 h-12 bg-gradient-to-br ${mentor.avatarColor} rounded-xl flex items-center justify-center text-white font-bold shadow-lg`}>
                        {mentor.avatar}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{mentor.name}</h3>
                        <p className="text-gray-600">{mentor.title}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <div className="flex items-center space-x-1">
                            <StarIcon className="w-4 h-4 text-yellow-500" />
                            <span>{mentor.rating}</span>
                          </div>
                          <span>•</span>
                          <span>{mentor.sessions} sessions</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary-600">{mentor.points}</div>
                      <div className="text-sm text-gray-500">points</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'learners' && (
            <motion.div
              key="learners"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="text-center py-16"
            >
              <div className="flex items-center justify-center space-x-2 mb-4">
                <AcademicCapIcon className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold text-gray-900">Top Learners by Progress</h2>
              </div>
              <div className="glass-morphism rounded-2xl p-12 max-w-md mx-auto">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <AcademicCapIcon className="w-8 h-8 text-white" />
                </div>
                <p className="text-gray-600">Learner rankings coming soon!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default Leaderboard