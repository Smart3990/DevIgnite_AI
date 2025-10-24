import { motion, AnimatePresence } from 'framer-motion'
import { FiCheck, FiLoader, FiClock } from 'react-icons/fi'

export default function LiveProgressIndicator({ steps, currentStepIndex }) {
  return (
    <div className="space-y-2">
      <AnimatePresence>
        {steps.map((step, index) => {
          const isCompleted = index < currentStepIndex
          const isCurrent = index === currentStepIndex
          const isPending = index > currentStepIndex

          return (
            <motion.div
              key={step.id || index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                isCurrent ? 'bg-cyan-500/10 border border-cyan-500/30' : 'bg-replit-bg'
              }`}
            >
              <div className="flex-shrink-0">
                {isCompleted && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center"
                  >
                    <FiCheck className="w-3 h-3 text-white" />
                  </motion.div>
                )}
                {isCurrent && (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 text-cyan-400"
                  >
                    <FiLoader className="w-5 h-5" />
                  </motion.div>
                )}
                {isPending && (
                  <div className="w-5 h-5 rounded-full border-2 border-replit-border flex items-center justify-center">
                    <FiClock className="w-3 h-3 text-replit-text-dim" />
                  </div>
                )}
              </div>

              <div className="flex-1">
                <p className={`text-sm ${
                  isCompleted ? 'text-green-400' : 
                  isCurrent ? 'text-cyan-400 font-semibold' : 
                  'text-replit-text-dim'
                }`}>
                  {isCompleted && '✓ '}
                  {isCurrent && '⟳ '}
                  {isPending && '⏳ '}
                  {step.text}
                </p>
                {step.detail && isCurrent && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-replit-text-dim mt-1"
                  >
                    {step.detail}
                  </motion.p>
                )}
              </div>

              {isCurrent && step.progress !== undefined && (
                <div className="w-12 text-right">
                  <span className="text-xs text-cyan-400 font-semibold">
                    {step.progress}%
                  </span>
                </div>
              )}
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
