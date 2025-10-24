import { useState, useEffect, useRef } from 'react'
import { FiTerminal, FiX, FiChevronUp } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'

export default function ConsolePanel({ logs = [] }) {
  const [isMinimized, setIsMinimized] = useState(false)
  const consoleRef = useRef(null)

  useEffect(() => {
    if (consoleRef.current && !isMinimized) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight
    }
  }, [logs, isMinimized])

  return (
    <div className="bg-gray-900 border-t border-gray-700 flex flex-col">
      {/* Console Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <FiTerminal className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-semibold text-gray-200">Console</span>
          {logs.length > 0 && (
            <span className="text-xs px-2 py-0.5 bg-cyan-500/20 text-cyan-400 rounded">
              {logs.length} logs
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1 hover:bg-gray-700 rounded transition-colors"
            title={isMinimized ? 'Maximize' : 'Minimize'}
          >
            <FiChevronUp className={`w-4 h-4 text-gray-400 transition-transform ${isMinimized ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {/* Console Content */}
      <AnimatePresence>
        {!isMinimized && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: '200px' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div
              ref={consoleRef}
              className="h-[200px] overflow-y-auto p-4 bg-gray-900 font-mono text-sm"
            >
              {logs.length === 0 ? (
                <div className="text-gray-500 italic">No logs yet...</div>
              ) : (
                logs.map((log, index) => (
                  <div
                    key={index}
                    className={`mb-1 ${
                      log.type === 'error' ? 'text-red-400' :
                      log.type === 'success' ? 'text-green-400' :
                      log.type === 'warning' ? 'text-yellow-400' :
                      'text-gray-300'
                    }`}
                  >
                    <span className="text-gray-500 mr-2">
                      [{new Date(log.timestamp).toLocaleTimeString()}]
                    </span>
                    {log.message}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
