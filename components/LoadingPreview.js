import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiCode, FiZap, FiCpu } from 'react-icons/fi'

export default function LoadingPreview({ status = 'Initializing...', progress = 0 }) {
  const [dots, setDots] = useState('')

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.')
    }, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            rotate: { duration: 2, repeat: Infinity, ease: "linear" },
            scale: { duration: 1, repeat: Infinity }
          }}
          className="w-24 h-24 mx-auto mb-6 relative"
        >
          <div className="absolute inset-0 rounded-full border-4 border-cyan-500/30"></div>
          <div className="absolute inset-0 rounded-full border-t-4 border-cyan-500"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <FiCode className="w-10 h-10 text-cyan-400" />
          </div>
        </motion.div>

        <motion.h2
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-2xl font-bold text-white mb-2"
        >
          {status}{dots}
        </motion.h2>

        <div className="w-64 h-2 bg-slate-700 rounded-full overflow-hidden mb-4">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
          />
        </div>

        <p className="text-cyan-400 font-semibold mb-6">{progress}% Complete</p>

        <div className="grid grid-cols-3 gap-4 text-sm">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
            className="flex flex-col items-center gap-2"
          >
            <FiCpu className="w-6 h-6 text-purple-400" />
            <span className="text-slate-400">Analyzing</span>
          </motion.div>
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
            className="flex flex-col items-center gap-2"
          >
            <FiZap className="w-6 h-6 text-yellow-400" />
            <span className="text-slate-400">Building</span>
          </motion.div>
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.6 }}
            className="flex flex-col items-center gap-2"
          >
            <FiCode className="w-6 h-6 text-cyan-400" />
            <span className="text-slate-400">Optimizing</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-xs text-slate-500"
        >
          Using advanced AI models to create your application...
        </motion.div>
      </motion.div>
    </div>
  )
}
