import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import FloatingNav from './components/FloatingNav'
import Feed from './pages/Feed'
import Leaderboard from './pages/Leaderboard'
import Profile from './pages/Profile'
import ChallengeSession from './pages/ChallengeSession'
import UserSession from './pages/UserSession'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <Routes>
        <Route path="/" element={<Feed />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/challenge-session" element={<ChallengeSession />} />
        <Route path="/user-session" element={<UserSession />} />
      </Routes>
      
      <FloatingNav />
    </div>
  )
}

export default App