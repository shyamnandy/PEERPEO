import React from 'react'
import { motion } from 'framer-motion'
import { StarIcon, CheckIcon, XMarkIcon, ClockIcon } from '@heroicons/react/24/outline'

const PostCard = ({ post }) => {
  const handleAccept = () => {
    // Handle accept mentoring logic
    console.log('Accepting mentoring request from', post.user.name)
  }

  const handleDecline = () => {
    // Handle decline mentoring logic
    console.log('Declining mentoring request from', post.user.name)
  }

  return (
    <motion.div 
      className="glass-morphism rounded-2xl p-6 floating-card"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Post Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 ${post.user.avatarColor} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
            {post.user.avatar}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{post.user.name}</h3>
            <div className="flex items-center space-x-2">
              <span className={`
                text-xs px-2 py-1 rounded-full font-medium
                ${post.user.type === 'mentor' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-blue-100 text-blue-800'
                }
              `}>
                {post.user.type === 'mentor' ? '👨‍🏫 Mentor' : '🎓 Learner'}
              </span>
              <div className="flex items-center text-gray-500 text-xs">
                <ClockIcon className="w-3 h-3 mr-1" />
                {post.timeAgo}
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1 rounded-xl font-semibold shadow-md">
          <StarIcon className="w-4 h-4" />
          <span className="text-sm">{post.points} pts</span>
        </div>
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <p className="text-gray-700 leading-relaxed">{post.content}</p>
      </div>

      {/* Skills Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {post.skills.map((skill, index) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gradient-to-r from-primary-50 to-secondary-50 text-primary-700 px-3 py-1 rounded-full text-sm font-medium border border-primary-200 hover:border-primary-300 transition-colors"
          >
            {skill}
          </motion.span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDecline}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-200 flex items-center justify-center space-x-2"
        >
          <XMarkIcon className="w-5 h-5" />
          <span>Decline</span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAccept}
          className="flex-1 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center space-x-2"
        >
          <CheckIcon className="w-5 h-5" />
          <span>Accept & Mentor</span>
        </motion.button>
      </div>
    </motion.div>
  )
}

export default PostCard