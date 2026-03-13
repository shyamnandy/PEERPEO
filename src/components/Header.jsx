import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { TrophyIcon, StarIcon, GiftIcon, BellIcon } from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'

const Header = () => {
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 glass-morphism border-b border-white/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg">
                <img src="/logo.svg" alt="PeerPro" className="w-8 h-8" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <h1 className="text-2xl font-display font-bold gradient-text">
              PeerPro
            </h1>
          </motion.div>

          {/* Navigation Menu - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/leaderboard"
              className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 font-medium transition-colors duration-200 group"
            >
              <TrophyIcon className="w-5 h-5 group-hover:text-yellow-500 transition-colors" />
              <span>Leaderboard</span>
            </Link>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414-1.414L9 5.586 7.707 4.293a1 1 0 00-1.414 1.414L8.586 8l-2.293 2.293a1 1 0 101.414 1.414L9 10.414l.293.293a1 1 0 001.414-1.414L10.414 9l2.293-2.293z" clipRule="evenodd" />
              </svg>
              <span>Challenges</span>
            </motion.button>
          </nav>

          {/* User Section */}
          <div className="flex items-center space-x-4">
            {/* Points Display */}
            <motion.div 
              className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-4 py-2 rounded-xl font-semibold shadow-lg cursor-pointer hover:shadow-xl transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <StarIcon className="w-5 h-5" />
              <span>1,000 pts</span>
              <GiftIcon className="w-5 h-5" />
            </motion.div>

            {/* Notifications */}
            <motion.button
              className="relative p-2 text-gray-500 hover:text-gray-700 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <BellIcon className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
            </motion.button>

            {/* User Profile */}
            <Link to="/profile">
              <motion.div 
                className="flex items-center space-x-3 cursor-pointer group"
                whileHover={{ scale: 1.05 }}
              >
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold shadow-lg group-hover:shadow-xl transition-all duration-200">
                    J
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>
                </div>
                <div className="hidden lg:block">
                  <p className="text-sm font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    John Doe
                  </p>
                  <p className="text-xs text-gray-500">Pro Member</p>
                </div>
              </motion.div>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden border-t border-white/20 bg-white/50 backdrop-blur-sm">
        <div className="flex justify-around py-2">
          <Link 
            to="/leaderboard"
            className="flex flex-col items-center space-y-1 text-gray-600 hover:text-primary-600 transition-colors p-2"
          >
            <TrophyIcon className="w-5 h-5" />
            <span className="text-xs">Leaderboard</span>
          </Link>
          <button className="flex flex-col items-center space-y-1 text-gray-600 hover:text-purple-600 transition-colors p-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414-1.414L9 5.586 7.707 4.293a1 1 0 00-1.414 1.414L8.586 8l-2.293 2.293a1 1 0 101.414 1.414L9 10.414l.293.293a1 1 0 001.414-1.414L10.414 9l2.293-2.293z" clipRule="evenodd" />
            </svg>
            <span className="text-xs">Challenges</span>
          </button>
        </div>
      </div>
    </motion.header>
  )
}

export default Header