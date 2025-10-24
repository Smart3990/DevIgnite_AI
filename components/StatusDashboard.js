import { motion } from 'framer-motion'
import { FiActivity, FiFileText, FiPackage, FiZap, FiClock } from 'react-icons/fi'

export default function StatusDashboard({ 
  currentTask = 'Idle',
  filesModified = [],
  dependencies = [],
  optimizations = [],
  estimatedTime = null
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-replit-sidebar border-t border-replit-border p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <FiActivity className="w-4 h-4 text-cyan-400" />
        <h3 className="text-sm font-semibold text-replit-text">Live Status Dashboard</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-replit-text-dim">
            <FiZap className="w-3 h-3" />
            <span>Current Task</span>
          </div>
          <p className="text-sm text-cyan-400 font-medium">{currentTask}</p>
        </div>

        {filesModified.length > 0 && (
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-replit-text-dim">
              <FiFileText className="w-3 h-3" />
              <span>Files Modified</span>
            </div>
            <div className="text-sm text-replit-text">
              {filesModified.slice(0, 2).map((file, i) => (
                <div key={i} className="truncate">{file}</div>
              ))}
              {filesModified.length > 2 && (
                <div className="text-replit-text-dim">
                  +{filesModified.length - 2} more
                </div>
              )}
            </div>
          </div>
        )}

        {dependencies.length > 0 && (
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-replit-text-dim">
              <FiPackage className="w-3 h-3" />
              <span>Dependencies</span>
            </div>
            <div className="text-sm text-green-400">
              {dependencies.slice(0, 2).join(', ')}
              {dependencies.length > 2 && ` +${dependencies.length - 2}`}
            </div>
          </div>
        )}

        {estimatedTime && (
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-replit-text-dim">
              <FiClock className="w-3 h-3" />
              <span>Est. Time Remaining</span>
            </div>
            <p className="text-sm text-yellow-400 font-medium">{estimatedTime}</p>
          </div>
        )}
      </div>

      {optimizations.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-3 pt-3 border-t border-replit-border"
        >
          <p className="text-xs text-replit-text-dim mb-2">Optimizations Applied:</p>
          <div className="flex flex-wrap gap-2">
            {optimizations.map((opt, i) => (
              <span
                key={i}
                className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded"
              >
                {opt}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
