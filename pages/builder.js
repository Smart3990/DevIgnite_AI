import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/router'
import { FiSend, FiLoader, FiCheck, FiAlertCircle, FiCode, FiArrowLeft } from 'react-icons/fi'

const PreviewPane = dynamic(() => import('../components/PreviewPane'), { ssr: false })

export default function Builder() {
  const router = useRouter()
  const [messages, setMessages] = useState([])
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [generatedCode, setGeneratedCode] = useState('')
  const [projectName, setProjectName] = useState('my-project')

  // Load project from sessionStorage if it exists
  useEffect(() => {
    const storedProject = sessionStorage.getItem('generatedProject')
    if (storedProject) {
      const project = JSON.parse(storedProject)
      const mainFile = project.files.find(f => f.path === 'App.js') || project.files[0]
      setGeneratedCode(mainFile.content)
      setProjectName(project.name.toLowerCase().replace(/\s+/g, '-'))
      addMessage(`✨ Generated ${project.files.length} files successfully!`, 'ai', 'success')
      addMessage(`Created: ${project.files.map(f => f.path).join(', ')}`, 'ai', 'info')
      sessionStorage.removeItem('generatedProject')
    }
  }, [])

  const addMessage = (content, type = 'user', status = null) => {
    setMessages(prev => [...prev, {
      content,
      type,
      status,
      timestamp: new Date().toISOString()
    }])
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    
    const userPrompt = prompt
    setPrompt('')
    addMessage(userPrompt, 'user')
    setLoading(true)
    
    // Add AI thinking message
    addMessage('Generating your project...', 'ai', 'loading')
    
    try {
      const response = await fetch('/api/generate-fullstack', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userPrompt })
      })
      
      const data = await response.json()
      
      if (data.success && data.project) {
        // Update last message to success
        setMessages(prev => {
          const newMessages = [...prev]
          newMessages[newMessages.length - 1] = {
            ...newMessages[newMessages.length - 1],
            status: 'success',
            content: `✨ Generated ${data.project.files.length} files successfully!`
          }
          return newMessages
        })
        
        // Set the generated code for preview
        const mainFile = data.project.files.find(f => f.path === 'App.js') || data.project.files[0]
        setGeneratedCode(mainFile.content)
        setProjectName(data.project.name.toLowerCase().replace(/\s+/g, '-'))
        
        // Add file details
        addMessage(
          `Created: ${data.project.files.map(f => f.path).join(', ')}`,
          'ai',
          'info'
        )
      } else {
        setMessages(prev => {
          const newMessages = [...prev]
          newMessages[newMessages.length - 1] = {
            ...newMessages[newMessages.length - 1],
            status: 'error',
            content: data.error || 'Failed to generate project. Please try again.'
          }
          return newMessages
        })
      }
    } catch (error) {
      console.error('Generation error:', error)
      setMessages(prev => {
        const newMessages = [...prev]
        newMessages[newMessages.length - 1] = {
          ...newMessages[newMessages.length - 1],
          status: 'error',
          content: 'An error occurred. Please try again.'
        }
        return newMessages
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-screen bg-replit-bg flex flex-col text-replit-text font-sans">
      {/* Simple Top Bar */}
      <div className="h-12 bg-replit-sidebar border-b border-replit-border flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/')}
            className="flex items-center gap-2 text-replit-text-dim hover:text-replit-text transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div className="font-bold text-lg text-replit-accent">DevIgnite AI</div>
          <span className="text-sm text-replit-text-dim">Builder</span>
        </div>
        
        <div className="text-sm text-replit-text-dim">
          {projectName}
        </div>
      </div>

      {/* Main Content - Chat + Preview Side by Side */}
      <div className="flex-1 flex min-h-0">
        {/* Left Side - AI Chat Interface */}
        <div className="w-1/2 flex flex-col bg-replit-bg border-r border-replit-border">
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center px-8">
                <div className="w-16 h-16 rounded-full bg-replit-accent bg-opacity-10 flex items-center justify-center mb-4">
                  <FiCode className="w-8 h-8 text-replit-accent" />
                </div>
                <h2 className="text-xl font-semibold text-replit-text mb-2">
                  What would you like to build?
                </h2>
                <p className="text-replit-text-dim text-sm max-w-md">
                  Describe your project and I'll generate a complete, production-ready application using multiple AI models.
                </p>
                <div className="mt-8 space-y-2 w-full max-w-md">
                  <button
                    onClick={() => setPrompt('Build a todo app with React')}
                    className="w-full text-left px-4 py-3 bg-replit-sidebar hover:bg-replit-hover border border-replit-border rounded-lg transition-colors text-sm"
                  >
                    Build a todo app with React
                  </button>
                  <button
                    onClick={() => setPrompt('Create a landing page for a SaaS product')}
                    className="w-full text-left px-4 py-3 bg-replit-sidebar hover:bg-replit-hover border border-replit-border rounded-lg transition-colors text-sm"
                  >
                    Create a landing page for a SaaS product
                  </button>
                  <button
                    onClick={() => setPrompt('Build a calculator app')}
                    className="w-full text-left px-4 py-3 bg-replit-sidebar hover:bg-replit-hover border border-replit-border rounded-lg transition-colors text-sm"
                  >
                    Build a calculator app
                  </button>
                </div>
              </div>
            ) : (
              <AnimatePresence>
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.type === 'ai' && (
                      <div className="w-8 h-8 rounded-full bg-replit-accent bg-opacity-20 flex items-center justify-center flex-shrink-0">
                        {message.status === 'loading' && <FiLoader className="w-4 h-4 text-replit-accent animate-spin" />}
                        {message.status === 'success' && <FiCheck className="w-4 h-4 text-replit-green" />}
                        {message.status === 'error' && <FiAlertCircle className="w-4 h-4 text-replit-red" />}
                        {message.status === 'info' && <FiCode className="w-4 h-4 text-replit-accent" />}
                        {!message.status && <FiCode className="w-4 h-4 text-replit-accent" />}
                      </div>
                    )}
                    
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-2.5 ${
                        message.type === 'user'
                          ? 'bg-replit-accent text-white'
                          : message.status === 'error'
                          ? 'bg-replit-red bg-opacity-10 text-replit-red border border-replit-red border-opacity-20'
                          : message.status === 'success'
                          ? 'bg-replit-green bg-opacity-10 text-replit-green border border-replit-green border-opacity-20'
                          : 'bg-replit-sidebar text-replit-text border border-replit-border'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    </div>

                    {message.type === 'user' && (
                      <div className="w-8 h-8 rounded-full bg-replit-text bg-opacity-10 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-semibold">You</span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>

          {/* Prompt Input */}
          <div className="p-4 border-t border-replit-border">
            <div className="flex gap-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe what you want to build..."
                className="flex-1 bg-replit-sidebar border border-replit-border rounded-lg px-4 py-3 text-sm text-replit-text placeholder-replit-text-dim focus:outline-none focus:border-replit-accent transition-colors"
                onKeyPress={(e) => e.key === 'Enter' && !loading && handleGenerate()}
                disabled={loading}
              />
              <button
                onClick={handleGenerate}
                disabled={loading || !prompt.trim()}
                className="px-6 py-3 bg-replit-accent text-white rounded-lg text-sm font-medium hover:bg-replit-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <FiLoader className="w-4 h-4 animate-spin" />
                    Building...
                  </>
                ) : (
                  <>
                    <FiSend className="w-4 h-4" />
                    Generate
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-replit-text-dim mt-2 px-1">
              Using multi-AI orchestration with 3 free models • Press Enter to generate
            </p>
          </div>
        </div>

        {/* Right Side - Live Preview */}
        <div className="w-1/2 bg-white flex flex-col">
          {generatedCode ? (
            <PreviewPane code={generatedCode} />
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                  <FiCode className="w-10 h-10 text-gray-300" />
                </div>
                <p className="text-lg font-medium text-gray-500">Preview</p>
                <p className="text-sm text-gray-400 mt-1">Your generated app will appear here</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
