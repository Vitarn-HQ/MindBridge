import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, Heart, Activity, Play, Pause, RotateCcw, TrendingUp, Calendar, User, AlertCircle, CheckCircle, Zap } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isSessionActive, setIsSessionActive] = useState(false)
  const [vitals, setVitals] = useState([])
  const [sessions, setSessions] = useState([])

  useEffect(() => {
    const generateVitals = () => {
      const data = []
      for (let i = 0; i < 30; i++) {
        data.push({
          time: `${i}s`,
          heartRate: Math.floor(Math.random() * 30 + 70),
          stressLevel: Math.floor(Math.random() * 40 + 30),
          anxiety: Math.floor(Math.random() * 50 + 20)
        })
      }
      setVitals(data)
    }

    const generateSessions = () => {
      const sessionData = [
        { id: 1, type: 'Height Exposure', date: '2024-01-15', duration: '25 min', peakAnxiety: 78, finalAnxiety: 32, status: 'completed' },
        { id: 2, type: 'Crowd Simulation', date: '2024-01-18', duration: '30 min', peakAnxiety: 85, finalAnxiety: 45, status: 'completed' },
        { id: 3, type: 'Public Speaking', date: '2024-01-22', duration: '20 min', peakAnxiety: 92, finalAnxiety: 38, status: 'completed' },
        { id: 4, type: 'Enclosed Spaces', date: '2024-01-25', duration: '35 min', peakAnxiety: 88, finalAnxiety: 28, status: 'in_progress' }
      ]
      setSessions(sessionData)
    }

    generateVitals()
    generateSessions()
  }, [])

  const glassCard = {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px'
  }

  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                MindBridge
              </h1>
              <p className="text-gray-400 text-sm">Virtual Reality Exposure Therapy Dashboard</p>
            </div>
          </div>
          <div className="flex gap-2">
            {['dashboard', 'sessions', 'analytics'].map(tab => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: 'Heart Rate', value: '72 BPM', icon: Heart, color: 'pink' },
                  { label: 'Stress Level', value: '34%', icon: Activity, color: 'purple' },
                  { label: 'Sessions Completed', value: '12', icon: CheckCircle, color: 'green' },
                  { label: 'Anxiety Reduction', value: '-45%', icon: TrendingUp, color: 'blue' }
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05 }}
                    style={glassCard}
                    className="p-6"
                  >
                    <stat.icon className={`w-6 h-6 text-${stat.color}-400 mb-3`} />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <div style={glassCard} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-400" />
                    Live Session Monitor
                  </h2>
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsSessionActive(!isSessionActive)}
                      className={`p-3 rounded-xl transition-all ${
                        isSessionActive
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                      }`}
                    >
                      {isSessionActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>
                
                <div className="aspect-video bg-black/30 rounded-xl flex items-center justify-center relative overflow-hidden mb-6">
                  <AnimatePresence>
                    {isSessionActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute top-4 right-4 flex items-center gap-2 bg-red-500/20 px-3 py-1 rounded-full"
                      >
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                        <span className="text-red-400 text-sm">Live Session</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="text-center">
                    <Brain className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-500">
                      {isSessionActive ? 'VR environment active...' : 'Start a therapy session'}
                    </p>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={vitals}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="time" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip
                      contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                    />
                    <Area type="monotone" dataKey="heartRate" stroke="#ec4899" fill="#ec4899" fillOpacity={0.3} name="Heart Rate" />
                    <Area type="monotone" dataKey="stressLevel" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} name="Stress Level" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div style={glassCard} className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-400" />
                  Upcoming Sessions
                </h2>
                <div className="space-y-3">
                  {[
                    { title: 'Height Exposure - Level 3', date: 'Tomorrow, 2:00 PM', duration: '30 min', type: 'Acrophobia' },
                    { title: 'Crowd Simulation - Level 2', date: 'Wednesday, 4:00 PM', duration: '25 min', type: 'Agoraphobia' },
                    { title: 'Public Speaking - Level 4', date: 'Friday, 10:00 AM', duration: '35 min', type: 'Social Anxiety' }
                  ].map((session, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-purple-500/20">
                          <Zap className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                          <p className="font-semibold">{session.title}</p>
                          <p className="text-gray-400 text-sm">{session.date} • {session.duration}</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm">
                        {session.type}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'sessions' && (
            <motion.div
              key="sessions"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-400" />
                Therapy Sessions History
              </h2>
              <div className="space-y-3">
                {sessions.map((session, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <User className="w-5 h-5 text-purple-400" />
                        <span className="font-semibold">{session.type}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        session.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {session.status === 'completed' ? 'Completed' : 'In Progress'}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-400">Date</p>
                        <p className="font-medium">{session.date}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Duration</p>
                        <p className="font-medium">{session.duration}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Peak Anxiety</p>
                        <p className="font-medium text-red-400">{session.peakAnxiety}%</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Final Anxiety</p>
                        <p className="font-medium text-green-400">{session.finalAnxiety}%</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-400" />
                Progress Analytics
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Anxiety Reduction Over Time</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={sessions}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="date" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Line type="monotone" dataKey="peakAnxiety" stroke="#ef4444" strokeWidth={2} name="Peak Anxiety" />
                      <Line type="monotone" dataKey="finalAnxiety" stroke="#22c55e" strokeWidth={2} name="Final Anxiety" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-4">Session Duration Trend</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={sessions}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="type" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Bar dataKey="peakAnxiety" fill="#8b5cf6" name="Anxiety Level" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Sessions', value: '12' },
                  { label: 'Avg Duration', value: '28 min' },
                  { label: 'Success Rate', value: '92%' },
                  { label: 'Improvement', value: '+45%' }
                ].map((metric, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
                    <p className="text-2xl font-bold text-purple-400">{metric.value}</p>
                    <p className="text-gray-400 text-sm">{metric.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default App
