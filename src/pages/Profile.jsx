import React from 'react'
import { motion } from 'framer-motion'
import { UserIcon, StarIcon, TrophyIcon, AcademicCapIcon, DownloadIcon } from '@heroicons/react/24/outline'

const Profile = () => {
  const downloadCertificate = () => {
    // Create canvas element
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    
    // Set canvas dimensions
    canvas.width = 800
    canvas.height = 600
    
    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, '#3b82f6')
    gradient.addColorStop(0.5, '#8b5cf6')
    gradient.addColorStop(1, '#f97316')
    
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    
    // Add border
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 8
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40)
    
    // Add title
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 48px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('Certificate of Achievement', canvas.width / 2, 120)
    
    // Add subtitle
    ctx.font = '24px Arial'
    ctx.fillText('This is to certify that', canvas.width / 2, 180)
    
    // Add name
    ctx.font = 'bold 36px Arial'
    ctx.fillText('John Doe', canvas.width / 2, 240)
    
    // Add description
    ctx.font = '20px Arial'
    ctx.fillText('has successfully completed mentoring sessions', canvas.width / 2, 300)
    ctx.fillText('and demonstrated excellence in peer learning', canvas.width / 2, 330)
    ctx.fillText('on the PeerPro platform', canvas.width / 2, 360)
    
    // Add stats
    ctx.font = 'bold 18px Arial'
    ctx.fillText('Total Points: 2,450 | Sessions Completed: 20 | Rating: 4.7/5', canvas.width / 2, 420)
    
    // Add date
    ctx.font = '16px Arial'
    const currentDate = new Date().toLocaleDateString()
    ctx.fillText(`Awarded on ${currentDate}`, canvas.width / 2, 480)
    
    // Add PeerPro signature
    ctx.font = 'italic 20px Arial'
    ctx.fillText('PeerPro Learning Platform', canvas.width / 2, 530)
    
    // Convert to blob and download
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'PeerPro-Certificate-John-Doe.png'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    })
  }

  return (
    <div className="min-h-screen pt-20 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-morphism rounded-2xl p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                J
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-400 border-4 border-white rounded-full"></div>
            </div>
            
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl font-display font-bold text-gray-900 mb-2">John Doe</h1>
              <p className="text-lg text-gray-600 mb-4">Full Stack Developer & Mentor</p>
              <p className="text-gray-700 mb-6 max-w-2xl">
                Passionate about helping developers grow their skills in modern web technologies. 
                Specialized in React, Node.js, and cloud architecture.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-secondary flex items-center justify-center space-x-2"
                >
                  <UserIcon className="w-5 h-5" />
                  <span>Edit Profile</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={downloadCertificate}
                  className="btn-primary flex items-center justify-center space-x-2"
                >
                  <DownloadIcon className="w-5 h-5" />
                  <span>Download Certificate</span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { icon: StarIcon, label: 'Current Points', value: '1,000', color: 'from-yellow-400 to-orange-500' },
            { icon: TrophyIcon, label: 'Total Earned', value: '2,450', color: 'from-green-400 to-emerald-500' },
            { icon: StarIcon, label: 'Average Rating', value: '4.7', color: 'from-purple-400 to-pink-500' },
            { icon: AcademicCapIcon, label: 'Sessions', value: '20', color: 'from-blue-400 to-indigo-500' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-morphism rounded-2xl p-6 text-center floating-card"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Skills Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-morphism rounded-2xl p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Skills & Expertise</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {['React', 'Node.js', 'TypeScript', 'Python', 'AWS', 'Docker', 'MongoDB', 'GraphQL'].map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-r from-primary-50 to-secondary-50 text-primary-700 p-4 rounded-xl text-center font-medium border border-primary-200 hover:border-primary-300 transition-colors floating-card"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Profile