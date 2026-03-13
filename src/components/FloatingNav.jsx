import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HomeIcon, PlusCircleIcon, UserIcon } from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'

const FloatingNav = () => {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: HomeIcon, label: 'Feed' },
    { path: '/create', icon: PlusCircleIcon, label: 'Create Post' },
    { path: '/profile', icon: UserIcon, label: 'Profile' }
  ]

  return (
    <motion.nav 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
    >
      <div className="glass-morphism rounded-2xl px-2 py-2 shadow-premium">
        <div className="flex items-center space-x-2">
          {navItems.map((item, index) => {
            const isActive = location.pathname === item.path
            const Icon = item.icon
            
            return (
              <motion.div
                key={item.path}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {item.path === '/create' ? (
                  <button
                    className={`
                      relative flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200
                      ${isActive 
                        ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg' 
                        : 'text-gray-600 hover:text-primary-600 hover:bg-white/50'
                      }
                    `}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="text-xs font-medium mt-1">{item.label}</span>
                    
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full"
                      />
                    )}
                  </button>
                ) : (
                  <Link
                    to={item.path}
                    className={`
                      relative flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200
                      ${isActive 
                        ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg' 
                        : 'text-gray-600 hover:text-primary-600 hover:bg-white/50'
                      }
                    `}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="text-xs font-medium mt-1">{item.label}</span>
                    
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rounded-full"
                      />
                    )}
                  </Link>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </motion.nav>
  )
}

export default FloatingNav