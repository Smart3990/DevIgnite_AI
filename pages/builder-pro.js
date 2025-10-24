import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/router'
import { FiSend, FiLoader, FiCheck, FiClock, FiCode, FiArrowLeft, FiZap, FiCpu, FiLayers, FiMonitor, FiImage, FiVideo, FiFolder, FiDownload, FiSettings } from 'react-icons/fi'
import AnimatedBackground from '../components/AnimatedBackground'
import ThemeToggle from '../components/ThemeToggle'

const PreviewPane = dynamic(() => import('../components/PreviewPane'), { ssr: false })
const CodeEditor = dynamic(() => import('../components/CodeEditor'), { ssr: false })
const ImageGenerator = dynamic(() => import('../components/ImageGenerator'), { ssr: false })
const VideoGenerator = dynamic(() => import('../components/VideoGenerator'), { ssr: false })
const AutomationWorkflow = dynamic(() => import('../components/AutomationWorkflow'), { ssr: false })
const FileExplorer = dynamic(() => import('../components/FileExplorer'), { ssr: false })

export default function BuilderPro() {
  const router = useRouter()
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [generatedCode, setGeneratedCode] = useState('')
  const [projectName, setProjectName] = useState('my-project')
  const [aiSteps, setAiSteps] = useState([])
  const [currentStep, setCurrentStep] = useState(null)
  const [activeTab, setActiveTab] = useState('preview') // preview, code, images, video, automation, files
  const [projectFiles, setProjectFiles] = useState([])
  const [selectedFile, setSelectedFile] = useState(null)
  const [aiModel, setAiModel] = useState('deepseek/deepseek-chat-v3-0324:free')

  const availableModels = [
    { id: 'deepseek/deepseek-chat-v3-0324:free', name: 'DeepSeek Chat V3 (Best)', description: 'Excellent for coding tasks' },
    { id: 'deepseek/deepseek-r1-distill-llama-70b:free', name: 'DeepSeek R1 70B', description: 'Strong reasoning model' },
    { id: 'google/gemini-2.0-flash-exp:free', name: 'Gemini 2.0 Flash', description: 'Fast Google model' },
  ]

  useEffect(() => {
    if (router.query.demo) {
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
          DevIgnite AI Pro
        </h1>
        
        <div style={{ 
          background: 'rgba(13, 17, 23, 0.8)',
          backdropFilter: 'blur(10px)',
          border: '2px solid rgba(0,240,255,0.3)',
          borderRadius: '24px',
          padding: '50px',
          boxShadow: '0 0 40px rgba(0,240,255,0.2)',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '96px',
            fontWeight: 'bold',
            color: '#00f0ff',
            marginBottom: '40px',
            textShadow: '0 0 30px rgba(0,240,255,0.8)',
          }}>
            {count}
          </div>
          
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
            <button 
              onClick={() => setCount(count + 1)}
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
              }}
            >
              + ADD
            </button>
            <button 
              onClick={() => setCount(0)}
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
              }}
            >
              RESET
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}`
    setGeneratedCode(demoCode)
    setProjectName('demo-counter')
    setProjectFiles([{ path: 'App.js', content: demoCode, type: 'file' }])
    addStep('Loaded demo app', 'completed')
  }

  const addStep = (text, status = 'pending', details = null) => {
    const step = {
      id: Date.now(),
      text,
      status,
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
      const step1 = addStep('Understanding your request...', 'active', 'Analyzing prompt')
      await new Promise(resolve => setTimeout(resolve, 800))
      updateStep(step1.id, { status: 'completed', details: 'Prompt analyzed' })

      const step2 = addStep('Planning structure...', 'active', 'Designing architecture')
      await new Promise(resolve => setTimeout(resolve, 1000))
      updateStep(step2.id, { status: 'completed', details: 'Structure planned' })

      const step3 = addStep('Generating code...', 'active', `Using ${aiModel}`)
      
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userPrompt, model: aiModel })
      })

      if (!response.ok) {
        throw new Error(`Generation failed: ${response.statusText}`)
      }

      const data = await response.json()
      updateStep(step3.id, { status: 'completed', details: 'Code generated' })

      const step4 = addStep('Applying neon styling...', 'active', 'Adding effects')
      await new Promise(resolve => setTimeout(resolve, 600))
      updateStep(step4.id, { status: 'completed', details: 'Styling applied' })

      setGeneratedCode(data.code)
      setProjectFiles([{ path: 'App.js', content: data.code, type: 'file' }])
      setProjectName(userPrompt.toLowerCase().replace(/[^a-z0-9]+/g, '-').substring(0, 30))
      
      addStep('Done! Your app is ready 🎉', 'completed', 'Ready to preview')
      setPrompt('')
      setActiveTab('preview')

    } catch (error) {
      console.error('Generation error:', error)
      addStep(`Error: ${error.message}`, 'error', 'Please try again')
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadProject = async () => {
    try {
      const response = await fetch('/api/download-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ files: projectFiles, projectName })
      })
      
      const data = await response.json()
      if (data.success) {
        const link = document.createElement('a')
        link.href = `data:application/zip;base64,${data.zipData}`
        link.download = data.fileName
        link.click()
      }
    } catch (error) {
      console.error('Download error:', error)
      alert('Failed to download project')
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

  const tabs = [
    { id: 'preview', label: 'Preview', icon: FiMonitor },
    { id: 'code', label: 'Code', icon: FiCode },
    { id: 'images', label: 'Images', icon: FiImage },
    { id: 'video', label: 'Video', icon: FiVideo },
    { id: 'automation', label: 'Automation', icon: FiZap },
    { id: 'files', label: 'Files', icon: FiFolder },
  ]

  return (
    <div className="h-screen bg-replit-bg flex flex-col relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Theme Toggle */}
      <ThemeToggle />
      
      {/* Top Bar */}
      <div className="bg-replit-sidebar border-b border-replit-border flex items-center justify-between px-4 py-3 relative z-10">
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
            DevIgnite AI Pro
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={aiModel}
            onChange={(e) => setAiModel(e.target.value)}
            className="bg-replit-bg border border-replit-border rounded px-3 py-1.5 text-sm text-replit-text focus:outline-none focus:border-cyan-500"
          >
            {availableModels.map(model => (
              <option key={model.id} value={model.id}>{model.name}</option>
            ))}
          </select>
          {projectFiles.length > 0 && (
            <button
              onClick={handleDownloadProject}
              className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 hover:bg-green-500/20 text-green-400 rounded transition-colors text-sm"
            >
              <FiDownload className="w-4 h-4" />
              Download
            </button>
          )}
          <div className="text-sm text-replit-text-dim font-mono">
            {projectName}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        {/* Left Sidebar - AI Progress */}
        <div className="w-80 bg-replit-sidebar border-r border-replit-border flex flex-col">
          <div className="p-4 border-b border-replit-border">
            <h2 className="text-sm font-semibold text-replit-text mb-2 flex items-center gap-2">
              <FiCpu className="w-4 h-4 text-cyan-400" />
              AI Progress
            </h2>
            <p className="text-xs text-replit-text-dim">
              Real-time AI orchestration
            </p>
          </div>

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
                    <div className="mt-0.5">{getStepIcon(step.status)}</div>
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
                  Enter a prompt to start
                </p>
              </div>
            )}
          </div>

          {aiSteps.length === 0 && (
            <div className="p-4 border-t border-replit-border space-y-2">
              <p className="text-xs text-replit-text-dim mb-2">Quick start:</p>
              <button
                onClick={() => handleGenerate('Build a todo app')}
                className="w-full text-left text-xs p-2 rounded bg-replit-bg hover:bg-replit-hover text-replit-text-dim hover:text-replit-text transition-colors"
              >
                • Todo app
              </button>
              <button
                onClick={() => handleGenerate('Create a calculator')}
                className="w-full text-left text-xs p-2 rounded bg-replit-bg hover:bg-replit-hover text-replit-text-dim hover:text-replit-text transition-colors"
              >
                • Calculator
              </button>
              <button
                onClick={() => handleGenerate('Make a timer')}
                className="w-full text-left text-xs p-2 rounded bg-replit-bg hover:bg-replit-hover text-replit-text-dim hover:text-replit-text transition-colors"
              >
                • Timer
              </button>
            </div>
          )}
        </div>

        {/* Right Side - Tabbed Content */}
        <div className="flex-1 flex flex-col">
          {/* Tabs */}
          <div className="bg-replit-sidebar border-b border-replit-border flex items-center px-4">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-cyan-400 text-cyan-400'
                    : 'border-transparent text-replit-text-dim hover:text-replit-text'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-hidden">
            {activeTab === 'preview' && (
              generatedCode ? (
                <PreviewPane code={generatedCode} />
              ) : (
                <div className="h-full flex items-center justify-center bg-gradient-to-br from-replit-bg to-replit-sidebar">
                  <div className="text-center">
                    <FiMonitor className="w-16 h-16 text-replit-text-dim mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-replit-text mb-2">
                      Preview
                    </h3>
                    <p className="text-sm text-replit-text-dim">
                      Your app will appear here
                    </p>
                  </div>
                </div>
              )
            )}

            {activeTab === 'code' && (
              generatedCode ? (
                <CodeEditor 
                  file={selectedFile || { path: 'App.js', content: generatedCode }}
                  code={selectedFile?.content || generatedCode}
                  onChange={(value) => setGeneratedCode(value)}
                />
              ) : (
                <div className="h-full flex items-center justify-center bg-replit-bg">
                  <div className="text-center">
                    <FiCode className="w-16 h-16 text-replit-text-dim mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-replit-text mb-2">
                      Code Editor
                    </h3>
                    <p className="text-sm text-replit-text-dim">
                      Generate an app to see code
                    </p>
                  </div>
                </div>
              )
            )}

            {activeTab === 'images' && <ImageGenerator />}

            {activeTab === 'video' && <VideoGenerator />}

            {activeTab === 'automation' && <AutomationWorkflow />}

            {activeTab === 'files' && (
              <div className="h-full bg-replit-bg">
                <FileExplorer 
                  files={projectFiles}
                  onFileSelect={setSelectedFile}
                  selectedFile={selectedFile}
                />
              </div>
            )}
          </div>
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
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleGenerate()}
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
            Free AI • Code + Images + Videos + Automation • Press Enter to generate
          </p>
        </div>
      </div>
    </div>
  )
}
