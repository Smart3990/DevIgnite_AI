import { motion } from 'framer-motion'
import { FiCheck, FiLoader } from 'react-icons/fi'

export default function ProgressTracker({ progress = [], currentPhase }) {
  const phases = [
    { id: 'planning', name: 'Planning Architecture', icon: '🎯' },
    { id: 'generating', name: 'Generating Code', icon: '⚡' },
    { id: 'validating', name: 'Validating Quality', icon: '✅' },
    { id: 'complete', name: 'Complete', icon: '🎉' }
  ]

  const getPhaseStatus = (phaseId) => {
    if (!currentPhase) return 'pending'
    
    const phaseIndex = phases.findIndex(p => p.id === phaseId)
    const currentIndex = phases.findIndex(p => p.id === currentPhase)
    
    if (phaseIndex < currentIndex) return 'completed'
    if (phaseIndex === currentIndex) return 'active'
    return 'pending'
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
      <h3 className="text-lg font-semibold text-white mb-4">
        Multi-AI Generation Progress
      </h3>
      
      {/* Phase Steps */}
      <div className="space-y-4">
        {phases.map((phase, index) => {
          const status = getPhaseStatus(phase.id)
          
          return (
            <div key={phase.id} className="flex items-center gap-4">
              {/* Step Indicator */}
              <div className="relative">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: status === 'active' ? 1.1 : 1 }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                    status === 'completed' 
                      ? 'bg-green-500/20 text-green-400 border-2 border-green-500'
                      : status === 'active'
                      ? 'bg-cyan-500/20 text-cyan-400 border-2 border-cyan-500'
                      : 'bg-gray-700 text-gray-500 border-2 border-gray-600'
                  }`}
                >
                  {status === 'completed' ? (
                    <FiCheck className="w-5 h-5" />
                  ) : status === 'active' ? (
                    <FiLoader className="w-5 h-5 animate-spin" />
                  ) : (
                    phase.icon
                  )}
                </motion.div>
                
                {/* Connector Line */}
                {index < phases.length - 1 && (
                  <div 
                    className={`absolute top-10 left-1/2 w-0.5 h-8 -ml-px ${
                      status === 'completed' ? 'bg-green-500' : 'bg-gray-600'
                    }`}
                  />
                )}
              </div>

              {/* Step Info */}
              <div className="flex-1">
                <div className={`font-semibold ${
                  status === 'active' ? 'text-cyan-400' : 
                  status === 'completed' ? 'text-green-400' : 
                  'text-gray-400'
                }`}>
                  {phase.name}
                </div>
                
                {/* Show latest progress message for active phase */}
                {status === 'active' && progress.length > 0 && (
                  <div className="text-sm text-gray-400 mt-1">
                    {progress[progress.length - 1]?.message}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Progress Log */}
      {progress.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-700">
          <h4 className="text-sm font-semibold text-gray-400 mb-2">Activity Log</h4>
          <div className="space-y-1 max-h-40 overflow-y-auto">
            {progress.slice(-5).map((item, index) => (
              <div key={index} className="text-xs text-gray-500">
                {item.message}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
