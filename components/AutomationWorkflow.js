import { useState } from 'react'
import { FiZap, FiLoader, FiCheck, FiCode, FiImage, FiVideo, FiDatabase, FiPlay, FiDownload } from 'react-icons/fi'

export default function AutomationWorkflow() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [automation, setAutomation] = useState(null)
  const [executing, setExecuting] = useState(false)
  const [executedSteps, setExecutedSteps] = useState([])
  const [results, setResults] = useState([])

  const generateWorkflow = async () => {
    if (!prompt.trim()) return

    setLoading(true)
    setAutomation(null)
    setExecutedSteps([])
    setResults([])

    try {
      const response = await fetch('/api/automate-workflow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })

      const data = await response.json()
      
      if (data.success) {
        setAutomation(data.automation)
      } else {
        alert('Workflow generation failed: ' + (data.error || 'Unknown error'))
      }
    } catch (error) {
      console.error('Workflow generation error:', error)
      alert('Failed to generate workflow')
    } finally {
      setLoading(false)
    }
  }

  const executeWorkflow = async () => {
    if (!automation || executing) return

    setExecuting(true)
    setExecutedSteps([])
    setResults([])

    for (let i = 0; i < automation.steps.length; i++) {
      const step = automation.steps[i]
      
      // Mark step as executing
      setExecutedSteps(prev => [...prev, { ...step, status: 'executing', index: i }])

      try {
        let result = null

        // Execute step based on type
        switch (step.type) {
          case 'code':
            const codeRes = await fetch('/api/generate', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ prompt: step.prompt })
            })
            result = await codeRes.json()
            break

          case 'image':
            const imageRes = await fetch('/api/generate-image', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ prompt: step.prompt })
            })
            result = await imageRes.json()
            break

          case 'video':
            const videoRes = await fetch('/api/generate-video', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ prompt: step.prompt })
            })
            result = await videoRes.json()
            break

          default:
            result = { message: 'Step completed' }
        }

        // Update step as completed
        setExecutedSteps(prev => prev.map((s, idx) => 
          idx === i ? { ...s, status: 'completed', result } : s
        ))
        setResults(prev => [...prev, result])

        // Wait a bit between steps
        await new Promise(resolve => setTimeout(resolve, 500))

      } catch (error) {
        setExecutedSteps(prev => prev.map((s, idx) => 
          idx === i ? { ...s, status: 'error', error: error.message } : s
        ))
      }
    }

    setExecuting(false)
  }

  const getStepIcon = (type) => {
    switch (type) {
      case 'code': return <FiCode className="w-4 h-4" />
      case 'image': return <FiImage className="w-4 h-4" />
      case 'video': return <FiVideo className="w-4 h-4" />
      case 'data': return <FiDatabase className="w-4 h-4" />
      default: return <FiZap className="w-4 h-4" />
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'executing': return <FiLoader className="w-4 h-4 animate-spin text-cyan-400" />
      case 'completed': return <FiCheck className="w-4 h-4 text-green-400" />
      case 'error': return <div className="w-4 h-4 text-red-400">✕</div>
      default: return <div className="w-4 h-4 text-gray-500">○</div>
    }
  }

  const examples = [
    'Build a complete e-commerce landing page with product images',
    'Create a portfolio website with hero video and project showcase',
    'Generate a dashboard app with charts and sample data visualization',
    'Make a social media post generator with AI images and captions',
  ]

  return (
    <div className="h-full flex flex-col bg-replit-bg">
      {/* Header */}
      <div className="bg-replit-sidebar border-b border-replit-border p-4">
        <h2 className="text-lg font-semibold text-replit-text flex items-center gap-2">
          <FiZap className="w-5 h-5 text-yellow-400" />
          Full AI Automation
        </h2>
        <p className="text-sm text-replit-text-dim mt-1">
          Describe your project - AI will break it down and execute all steps automatically
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Input Section */}
          <div className="bg-replit-sidebar border border-replit-border rounded-lg p-4">
            <label className="block text-sm font-medium text-replit-text mb-2">
              Describe your complete project
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., Build a complete portfolio website with a hero section featuring a video background, an about section with my photo, a projects gallery, and a contact form..."
              disabled={loading || executing}
              className="w-full bg-replit-bg border border-replit-border rounded-lg px-4 py-3 text-replit-text placeholder-replit-text-dim focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 disabled:opacity-50 min-h-[150px] resize-none"
            />
            
            <div className="flex items-center justify-between mt-4">
              <p className="text-xs text-replit-text-dim">
                AI will analyze and execute all steps
              </p>
              <button
                onClick={generateWorkflow}
                disabled={loading || executing || !prompt.trim()}
                className="px-6 py-2.5 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-yellow-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <FiLoader className="animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <FiZap />
                    Generate Workflow
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Examples */}
          {!automation && (
            <div className="space-y-2">
              <p className="text-sm text-replit-text-dim">Example automations:</p>
              <div className="grid grid-cols-1 gap-2">
                {examples.map((example, i) => (
                  <button
                    key={i}
                    onClick={() => setPrompt(example)}
                    className="text-left text-sm p-3 rounded-lg bg-replit-sidebar hover:bg-replit-hover border border-replit-border text-replit-text-dim hover:text-replit-text transition-colors"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Generated Workflow */}
          {automation && (
            <div className="bg-replit-sidebar border border-yellow-500/30 rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium text-replit-text">{automation.projectName}</h3>
                  <p className="text-xs text-replit-text-dim mt-1">{automation.finalOutput}</p>
                </div>
                {!executing && executedSteps.length === 0 && (
                  <button
                    onClick={executeWorkflow}
                    className="px-4 py-2 bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 text-green-400 rounded-lg text-sm flex items-center gap-2 transition-colors font-medium"
                  >
                    <FiPlay />
                    Execute Workflow
                  </button>
                )}
                {executedSteps.length > 0 && !executing && (
                  <button
                    className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-lg text-sm flex items-center gap-2"
                  >
                    <FiDownload />
                    Download All
                  </button>
                )}
              </div>

              {/* Steps */}
              <div className="space-y-3">
                {automation.steps.map((step, i) => {
                  const executedStep = executedSteps.find(s => s.index === i)
                  const status = executedStep?.status || 'pending'

                  return (
                    <div
                      key={i}
                      className={`p-3 rounded-lg border transition-all ${
                        status === 'executing' ? 'bg-cyan-500/10 border-cyan-500/30' :
                        status === 'completed' ? 'bg-green-500/10 border-green-500/30' :
                        status === 'error' ? 'bg-red-500/10 border-red-500/30' :
                        'bg-replit-bg border-replit-border'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex items-center gap-2 min-w-[80px]">
                          {getStepIcon(step.type)}
                          <span className="text-xs font-medium text-replit-text-dim uppercase">
                            {step.type}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-replit-text font-medium">{step.description}</p>
                          <p className="text-xs text-replit-text-dim mt-1 line-clamp-1">{step.prompt}</p>
                        </div>
                        <div>{getStatusIcon(status)}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Progress */}
          {executing && (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-center">
              <FiLoader className="w-8 h-8 text-yellow-400 animate-spin mx-auto mb-2" />
              <p className="text-sm text-yellow-400 font-medium">Executing automation workflow...</p>
              <p className="text-xs text-replit-text-dim mt-1">
                Step {executedSteps.filter(s => s.status === 'completed').length + 1} of {automation?.steps.length}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
