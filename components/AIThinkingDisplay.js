import { motion } from 'framer-motion'
import { FiBrain, FiLayers, FiFileText, FiClock } from 'react-icons/fi'

export default function AIThinkingDisplay({ prompt, analysis }) {
  if (!analysis) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-replit-sidebar border border-replit-border rounded-lg p-6 mb-4"
    >
      <div className="flex items-center gap-3 mb-4">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <FiBrain className="w-6 h-6 text-cyan-400" />
        </motion.div>
        <h3 className="text-xl font-bold text-replit-text">🤔 ANALYZING REQUEST</h3>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-replit-text-dim mb-2">Breaking down your request:</p>
          <div className="bg-replit-bg rounded p-3 text-replit-text">
            "{prompt}"
          </div>
        </div>

        {analysis.components && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FiLayers className="text-purple-400" />
              <p className="text-replit-text font-semibold">Components to Build:</p>
            </div>
            <ul className="space-y-1">
              {analysis.components.map((comp, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-2 text-replit-text-dim ml-4"
                >
                  <span className="text-cyan-400">•</span>
                  {comp}
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        {analysis.fileStructure && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FiFileText className="text-green-400" />
              <p className="text-replit-text font-semibold">📁 PLANNED STRUCTURE:</p>
            </div>
            <pre className="bg-replit-bg rounded p-3 text-sm text-replit-text-dim font-mono overflow-x-auto">
              {analysis.fileStructure}
            </pre>
          </div>
        )}

        {analysis.complexity && (
          <div className="flex items-center gap-2">
            <FiClock className="text-yellow-400" />
            <p className="text-replit-text-dim">
              <span className="font-semibold">Complexity:</span> {analysis.complexity}
            </p>
          </div>
        )}
      </div>

      <motion.div
        className="mt-4 pt-4 border-t border-replit-border"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-cyan-400 font-semibold">⚙️ STARTING BUILD...</p>
      </motion.div>
    </motion.div>
  )
}
