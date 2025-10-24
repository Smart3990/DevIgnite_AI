import { useState } from 'react'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'
import { FiPaperclip, FiGlobe, FiSend, FiMic, FiCode, FiZap, FiLayers } from 'react-icons/fi'
import AnimatedBackground from '../components/AnimatedBackground'
import ThemeToggle from '../components/ThemeToggle'

export default function Home() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return
    
    setLoading(true)
    
    try {
      // Navigate to builder immediately to show progress
      const project = {
        name: 'Generating...',
        files: [],
        generating: true,
        prompt: prompt
      }
      sessionStorage.setItem('generatingProject', JSON.stringify(project))
      router.push('/builder')
    } catch (error) {
      console.error('Navigation error:', error)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white relative overflow-hidden">
      {/* Animated Background */}
      <AnimatedBackground />
      
      {/* Theme Toggle */}
      <ThemeToggle />
      
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900 bg-opacity-80 backdrop-blur-lg border-b border-gray-800 relative">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <FiZap className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold">DevIgnite</span>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
              <a href="#examples" className="text-gray-300 hover:text-white transition-colors">Examples</a>
              <button 
                onClick={() => router.push('/builder-pro')}
                className="px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-cyan-500/20 transition-all flex items-center gap-1"
              >
                <FiZap className="w-3 h-3" />
                Pro Version
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => router.push('/builder')}
              className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
            >
              Simple Builder
            </button>
            <button 
              onClick={() => router.push('/builder-pro')}
              className="px-4 py-2 text-sm bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-lg font-medium hover:shadow-lg transition-all"
            >
              Launch Pro →
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 bg-opacity-10 border border-blue-500 border-opacity-30 rounded-full text-sm text-blue-400 mb-8"
          >
            <FiLayers className="w-4 h-4" />
            Introducing Multi-AI Full-Stack Builder
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Build something{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Amazing
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto"
          >
            Create apps and websites by chatting with AI. Code + Images + Videos + Automation. All FREE.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="flex items-center justify-center gap-4 mb-12"
          >
            <button
              onClick={() => router.push('/builder-pro')}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/30 transition-all transform hover:scale-105 flex items-center gap-2"
            >
              <FiZap className="w-5 h-5" />
              Try Pro Builder
            </button>
            <button
              onClick={() => router.push('/builder')}
              className="px-8 py-4 bg-gray-800 border border-gray-700 text-white rounded-xl font-semibold text-lg hover:bg-gray-750 transition-all"
            >
              Simple Version
            </button>
          </motion.div>

          {/* Large Prompt Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-gray-800 bg-opacity-50 border border-gray-700 rounded-2xl p-2 backdrop-blur-sm hover:border-gray-600 transition-colors">
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ask DevIgnite to create..."
                    className="w-full bg-transparent text-white placeholder-gray-500 resize-none focus:outline-none px-4 py-3 min-h-[60px] max-h-[200px]"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleGenerate()
                      }
                    }}
                    disabled={loading}
                  />
                  <div className="flex items-center gap-3 px-4 pb-2">
                    <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-300 transition-colors">
                      <FiPaperclip className="w-4 h-4" />
                      Attach
                    </button>
                    <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-300 transition-colors">
                      <FiGlobe className="w-4 h-4" />
                      Public
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button className="p-3 text-gray-400 hover:text-gray-300 transition-colors">
                    <FiMic className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleGenerate}
                    disabled={!prompt.trim() || loading}
                    className="p-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <FiSend className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-3 text-left px-2">
              Using multi-AI orchestration with 3 free models • Press Enter to generate
            </p>
          </motion.div>

          {/* Example Prompts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12 flex flex-wrap justify-center gap-3"
          >
            {[
              'Build a todo app with React',
              'Create a landing page for a SaaS',
              'Make a calculator app',
              'Build a weather dashboard'
            ].map((example, index) => (
              <button
                key={index}
                onClick={() => setPrompt(example)}
                className="px-4 py-2 bg-gray-800 bg-opacity-50 border border-gray-700 rounded-lg text-sm text-gray-300 hover:bg-gray-700 hover:border-gray-600 transition-all"
              >
                {example}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Powered by AI</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-800 bg-opacity-30 border border-gray-700 rounded-xl">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-4">
                <FiZap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Multi-AI Orchestration</h3>
              <p className="text-gray-400">
                3 specialized AI models work together: Planning AI, Code Generation AI, and Validation AI
              </p>
            </div>
            <div className="p-6 bg-gray-800 bg-opacity-30 border border-gray-700 rounded-xl">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4">
                <FiCode className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Production-Ready Code</h3>
              <p className="text-gray-400">
                Generate complete, working applications with clean code and best practices
              </p>
            </div>
            <div className="p-6 bg-gray-800 bg-opacity-30 border border-gray-700 rounded-xl">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mb-4">
                <FiLayers className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">100% Free</h3>
              <p className="text-gray-400">
                All AI models are completely free - no credit card required, ever
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-500 text-sm">
          <p>Built with ❤️ using free AI models • DevIgnite AI 2024</p>
        </div>
      </footer>
    </div>
  )
}
