import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/router'
import { FiSend, FiLoader, FiCheck, FiClock, FiCode, FiArrowLeft, FiZap, FiCpu, FiLayers } from 'react-icons/fi'

const PreviewPane = dynamic(() => import('../components/PreviewPane'), { ssr: false })

export default function Builder() {
  const router = useRouter()
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [generatedCode, setGeneratedCode] = useState('')
  const [projectName, setProjectName] = useState('my-project')
  const [aiSteps, setAiSteps] = useState([])
  const [currentStep, setCurrentStep] = useState(null)

  // Auto-generate when coming from landing page
  useEffect(() => {
    const generatingProject = sessionStorage.getItem('generatingProject')
    if (generatingProject) {
      const project = JSON.parse(generatingProject)
      sessionStorage.removeItem('generatingProject')
      setPrompt(project.prompt)
      setTimeout(() => {
        handleGenerate(project.prompt)
      }, 500)
      return
    }

    const storedProject = sessionStorage.getItem('generatedProject')
    if (storedProject) {
      const project = JSON.parse(storedProject)
      const mainFile = project.files.find(f => f.path === 'App.js') || project.files[0]
      setGeneratedCode(mainFile.content)
      setProjectName(project.name.toLowerCase().replace(/\s+/g, '-'))
      addStep('Generated successfully!', 'completed')
      sessionStorage.removeItem('generatedProject')
    } else if (router.query.demo) {
      showDemo()
    }
  }, [router.query])

  const showDemo = () => {
    const demoCode = `import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0e27 0%, #050816 100%)',
      padding: '60px 20px',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ maxWidth: '600px', width: '100%' }}>
        <h1 style={{ 
          fontSize: '48px',
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: '20px',
          background: 'linear-gradient(135deg, #00f0ff, #ff00ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          DevIgnite AI
        </h1>
        <p style={{ 
          textAlign: 'center', 
          color: '#00f0ff', 
          marginBottom: '40px',
          fontSize: '14px',
          textTransform: 'uppercase',
          letterSpacing: '2px'
        }}>
          Neon Counter Demo
        </p>
        
        <div style={{ 
          background: 'rgba(13, 17, 23, 0.8)',
          backdropFilter: 'blur(10px)',
          border: '2px solid rgba(0,240,255,0.3)',
          borderRadius: '24px',
          padding: '50px',
          boxShadow: '0 0 40px rgba(0,240,255,0.2), inset 0 0 30px rgba(0,240,255,0.05)',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '96px',
            fontWeight: 'bold',
            color: '#00f0ff',
            marginBottom: '40px',
            textShadow: '0 0 30px rgba(0,240,255,0.8), 0 0 60px rgba(0,240,255,0.4)',
            letterSpacing: '-2px'
          }}>
            {count}
          </div>
          
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button 
              onClick={() => setCount(count + 1)}
              onMouseEnter={(e) => e.target.style.boxShadow = '0 0 30px rgba(0,240,255,0.8), 0 0 60px rgba(0,240,255,0.4)'}
              onMouseLeave={(e) => e.target.style.boxShadow = '0 0 20px rgba(0,240,255,0.5)'}
              style={{
                background: 'linear-gradient(135deg, rgba(0,240,255,0.1), rgba(0,240,255,0.2))',
                border: '2px solid #00f0ff',
                borderRadius: '12px',
                padding: '14px 32px',
                color: '#00f0ff',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(0,240,255,0.5)',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              + Add
            </button>
            <button 
              onClick={() => setCount(0)}
              onMouseEnter={(e) => e.target.style.boxShadow = '0 0 30px rgba(255,0,255,0.8), 0 0 60px rgba(255,0,255,0.4)'}
              onMouseLeave={(e) => e.target.style.boxShadow = '0 0 20px rgba(255,0,255,0.5)'}
              style={{
                background: 'linear-gradient(135deg, rgba(255,0,255,0.1), rgba(255,0,255,0.2))',
                border: '2px solid #ff00ff',
                borderRadius: '12px',
                padding: '14px 32px',
                color: '#ff00ff',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(255,0,255,0.5)',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              Reset
            </button>
            <button 
              onClick={() => setCount(count - 1)}
              onMouseEnter={(e) => e.target.style.boxShadow = '0 0 30px rgba(157,78,221,0.8), 0 0 60px rgba(157,78,221,0.4)'}
              onMouseLeave={(e) => e.target.style.boxShadow = '0 0 20px rgba(157,78,221,0.5)'}
              style={{
                background: 'linear-gradient(135deg, rgba(157,78,221,0.1), rgba(157,78,221,0.2))',
                border: '2px solid #9d4edd',
                borderRadius: '12px',
                padding: '14px 32px',
                color: '#9d4edd',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(157,78,221,0.5)',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              - Sub
            </button>
          </div>
        </div>
        
        <p style={{ 
          marginTop: '30px', 
          color: 'rgba(255,255,255,0.4)',
          textAlign: 'center',
          fontSize: '14px',
          fontStyle: 'italic'
        }}>
          Powered by AI • Styled with Neon
        </p>
      </div>
    </div>
  );
}`
    setGeneratedCode(demoCode)
    setProjectName('demo-counter')
    addStep('Loaded demo counter app', 'completed')
  }

  const addStep = (text, status = 'pending', details = null) => {
    const step = {
      id: Date.now(),
      text,
      status, // pending, active, completed, error
      details,
      timestamp: new Date()
    }
    setAiSteps(prev => [...prev, step])
    if (status === 'active') {
      setCurrentStep(step)
    }
    return step
  }

  const updateStep = (stepId, updates) => {
    setAiSteps(prev => prev.map(s => 
      s.id === stepId ? { ...s, ...updates } : s
    ))
    if (updates.status === 'completed' || updates.status === 'error') {
      setCurrentStep(null)
    }
  }

  const handleGenerate = async (promptText = null) => {
    const userPrompt = promptText || prompt
    if (!userPrompt.trim()) return

    setLoading(true)
    setAiSteps([])
    setCurrentStep(null)

    try {
      // Step 1: Understanding
      const step1 = addStep('Understanding your request...', 'active', 'Analyzing prompt and requirements')
      await new Promise(resolve => setTimeout(resolve, 800))
      updateStep(step1.id, { status: 'completed', details: 'Prompt analyzed successfully' })

      // Step 2: Planning
      const step2 = addStep('Planning component structure...', 'active', 'Designing UI architecture')
      await new Promise(resolve => setTimeout(resolve, 1000))
      updateStep(step2.id, { status: 'completed', details: 'Structure planned' })

      // Step 3: Generating
      const step3 = addStep('Generating beautiful code...', 'active', 'Using DeepSeek AI model')
      
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userPrompt })
      })

      if (!response.ok) {
        throw new Error(`Generation failed: ${response.statusText}`)
      }

      const data = await response.json()
      updateStep(step3.id, { status: 'completed', details: 'Code generated successfully' })

      // Step 4: Styling
      const step4 = addStep('Applying neon styling...', 'active', 'Adding glowing effects and colors')
      await new Promise(resolve => setTimeout(resolve, 600))
      updateStep(step4.id, { status: 'completed', details: 'Neon effects applied' })

      // Step 5: Finalizing
      const step5 = addStep('Finalizing preview...', 'active', 'Preparing live preview')
      setGeneratedCode(data.code)
      setProjectName(userPrompt.toLowerCase().replace(/[^a-z0-9]+/g, '-').substring(0, 30))
      await new Promise(resolve => setTimeout(resolve, 500))
      updateStep(step5.id, { status: 'completed', details: 'Preview ready!' })

      // Success
      addStep('Done! Your app is ready 🎉', 'completed', 'App generated with neon styling')
      setPrompt('')

    } catch (error) {
      console.error('Generation error:', error)
      addStep(`Error: ${error.message}`, 'error', 'Please try again')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleGenerate()
    }
  }

  const getStepIcon = (status) => {
    switch (status) {
      case 'active': return <FiLoader className="animate-spin" />
      case 'completed': return <FiCheck className="text-green-400" />
      case 'error': return <FiClock className="text-red-400" />
      default: return <FiClock className="text-gray-500" />
    }
  }

  return (
    <div className="h-screen bg-replit-bg flex flex-col">
      {/* Top Bar */}
      <div className="bg-replit-sidebar border-b border-replit-border flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-replit-text-dim hover:text-replit-text transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back</span>
          </button>
          <div className="h-5 w-px bg-replit-border" />
          <h1 className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            DevIgnite AI
          </h1>
        </div>
        <div className="text-sm text-replit-text-dim font-mono">
          {projectName}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - AI Thinking */}
        <div className="w-80 bg-replit-sidebar border-r border-replit-border flex flex-col">
          {/* Sidebar Header */}
          <div className="p-4 border-b border-replit-border">
            <h2 className="text-sm font-semibold text-replit-text mb-2 flex items-center gap-2">
              <FiCpu className="w-4 h-4 text-cyan-400" />
              AI Progress
            </h2>
            <p className="text-xs text-replit-text-dim">
              Watch the AI build your app in real-time
            </p>
          </div>

          {/* Steps List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <AnimatePresence>
              {aiSteps.map((step, index) => (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`rounded-lg p-3 border ${
                    step.status === 'active' 
                      ? 'bg-cyan-500/10 border-cyan-500/30' 
                      : step.status === 'completed'
                      ? 'bg-green-500/5 border-green-500/20'
                      : step.status === 'error'
                      ? 'bg-red-500/10 border-red-500/30'
                      : 'bg-replit-bg border-replit-border'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5">
                      {getStepIcon(step.status)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-sm font-medium ${
                        step.status === 'active' ? 'text-cyan-400' : 
                        step.status === 'completed' ? 'text-green-400' :
                        step.status === 'error' ? 'text-red-400' :
                        'text-replit-text-dim'
                      }`}>
                        {step.text}
                      </div>
                      {step.details && (
                        <div className="text-xs text-replit-text-dim mt-1">
                          {step.details}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {aiSteps.length === 0 && (
              <div className="text-center py-12">
                <FiZap className="w-8 h-8 text-replit-text-dim mx-auto mb-3" />
                <p className="text-sm text-replit-text-dim">
                  Enter a prompt to start generating
                </p>
              </div>
            )}
          </div>

          {/* Example Prompts */}
          {aiSteps.length === 0 && (
            <div className="p-4 border-t border-replit-border space-y-2">
              <p className="text-xs text-replit-text-dim mb-2">Try these:</p>
              <button
                onClick={() => handleGenerate('Build a todo app')}
                className="w-full text-left text-xs p-2 rounded bg-replit-bg hover:bg-replit-hover text-replit-text-dim hover:text-replit-text transition-colors"
              >
                • Build a todo app
              </button>
              <button
                onClick={() => handleGenerate('Create a calculator')}
                className="w-full text-left text-xs p-2 rounded bg-replit-bg hover:bg-replit-hover text-replit-text-dim hover:text-replit-text transition-colors"
              >
                • Create a calculator
              </button>
              <button
                onClick={() => handleGenerate('Make a stopwatch timer')}
                className="w-full text-left text-xs p-2 rounded bg-replit-bg hover:bg-replit-hover text-replit-text-dim hover:text-replit-text transition-colors"
              >
                • Make a stopwatch timer
              </button>
            </div>
          )}
        </div>

        {/* Right Side - Preview */}
        <div className="flex-1 flex flex-col">
          {generatedCode ? (
            <PreviewPane code={generatedCode} />
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-replit-bg to-replit-sidebar">
              <div className="text-center">
                <FiLayers className="w-16 h-16 text-replit-text-dim mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-replit-text mb-2">
                  Your preview will appear here
                </h3>
                <p className="text-sm text-replit-text-dim">
                  Enter a prompt below to generate your app
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Input */}
      <div className="bg-replit-sidebar border-t border-replit-border p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Describe what you want to build..."
              disabled={loading}
              className="flex-1 bg-replit-bg border border-replit-border rounded-lg px-4 py-3 text-replit-text placeholder-replit-text-dim focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 disabled:opacity-50"
            />
            <button
              onClick={() => handleGenerate()}
              disabled={loading || !prompt.trim()}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <FiLoader className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <FiSend />
                  Generate
                </>
              )}
            </button>
          </div>
          <p className="text-xs text-replit-text-dim mt-2 text-center">
            Using multi-AI orchestration with free models • Press Enter to generate
          </p>
        </div>
      </div>
    </div>
  )
}
