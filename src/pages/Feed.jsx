import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PlusIcon, StarIcon, UserIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline'
import PostCard from '../components/PostCard'

const Feed = () => {
  const [posts] = useState([
    {
      id: 1,
      user: {
        name: 'Sarah Johnson',
        type: 'learner',
        avatar: 'S',
        avatarColor: 'bg-gradient-to-br from-pink-400 to-red-500'
      },
      content: 'Looking for help with React hooks and state management. I\'m building a todo app and struggling with useEffect dependencies.',
      skills: ['React', 'JavaScript', 'Frontend'],
      points: 150,
      timeAgo: '2 hours ago'
    },
    {
      id: 2,
      user: {
        name: 'Mike Chen',
        type: 'learner',
        avatar: 'M',
        avatarColor: 'bg-gradient-to-br from-blue-400 to-indigo-500'
      },
      content: 'Need guidance on implementing CI/CD pipelines with GitHub Actions. Want to learn best practices for automated testing and deployment.',
      skills: ['DevOps', 'GitHub Actions', 'Node.js'],
      points: 200,
      timeAgo: '4 hours ago'
    },
    {
      id: 3,
      user: {
        name: 'Alex Rodriguez',
        type: 'mentor',
        avatar: 'A',
        avatarColor: 'bg-gradient-to-br from-green-400 to-emerald-500'
      },
      content: 'Offering advanced Python mentorship focusing on machine learning and data analysis. Let\'s dive deep into scikit-learn and pandas!',
      skills: ['Python', 'Machine Learning', 'Data Science'],
      points: 180,
      timeAgo: '6 hours ago'
    }
  ])

  return (
    <div className="min-h-screen pt-20 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-display font-bold gradient-text mb-4">
            Learning Feed
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Discover learning opportunities and help others grow in their tech journey
          </p>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-flex items-center space-x-2"
          >
            <PlusIcon className="w-5 h-5" />
            <span>Create Post</span>
          </motion.button>
        </motion.div>

        {/* Feed Content */}
        <div className="space-y-6">
          <AnimatePresence>
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
              >
                <PostCard post={post} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary inline-flex items-center space-x-2"
          >
            <span>Load More Posts</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default Feed