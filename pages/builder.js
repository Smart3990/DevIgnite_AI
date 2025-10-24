import { useState } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import Link from 'next/link'

const CodeEditor = dynamic(() => import('../components/CodeEditor'), { ssr: false })
const PreviewPane = dynamic(() => import('../components/PreviewPane'), { ssr: false })

export default function Builder() {
  const [code, setCode] = useState(`export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui' }}>
      <h1>Hello DevIgnite!</h1>
      <p>Start building your app here...</p>
    </div>
  )
}`)
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [saveStatus, setSaveStatus] = useState('')

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    
    setLoading(true)
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })
      
      const data = await response.json()
      if (data.code) {
        setCode(data.code)
      }
    } catch (error) {
      console.error('Generation error:', error)
      alert('Failed to generate code. Please check your API key configuration.')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      const response = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: 'My Project',
          code 
        })
      })
      
      const data = await response.json()
      setSaveStatus(data.success ? 'Saved successfully!' : 'Failed to save')
      setTimeout(() => setSaveStatus(''), 3000)
    } catch (error) {
      console.error('Save error:', error)
      setSaveStatus('Failed to save')
      setTimeout(() => setSaveStatus(''), 3000)
    }
  }

  return (
    <div className="min-h-screen bg-darkBg flex flex-col">
      <header className="bg-gray-900/50 border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-neonBlue to-neonPurple bg-clip-text text-transparent cursor-pointer">
              DevIgnite AI
            </h1>
          </Link>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            className="px-6 py-2 bg-neonCyan text-darkBg rounded-lg font-semibold hover:shadow-lg hover:shadow-neonCyan/50 transition-all"
          >
            {saveStatus || 'Save Project'}
          </motion.button>
        </div>
      </header>

      <div className="flex-1 flex flex-col p-4 gap-4">
        <div className="flex gap-4">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe what you want to build..."
            className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neonBlue"
            onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleGenerate}
            disabled={loading}
            className="px-8 py-3 bg-gradient-to-r from-neonBlue to-neonPurple rounded-lg font-semibold text-white disabled:opacity-50 hover:shadow-lg hover:shadow-neonPurple/50 transition-all"
          >
            {loading ? 'Generating...' : 'Generate'}
          </motion.button>
        </div>

        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-0">
          <div className="bg-gray-900/50 rounded-lg border border-gray-700 overflow-hidden">
            <div className="bg-gray-800 px-4 py-2 border-b border-gray-700">
              <span className="text-sm font-semibold text-neonBlue">Code Editor</span>
            </div>
            <CodeEditor code={code} onChange={setCode} />
          </div>

          <div className="bg-gray-900/50 rounded-lg border border-gray-700 overflow-hidden">
            <div className="bg-gray-800 px-4 py-2 border-b border-gray-700">
              <span className="text-sm font-semibold text-neonPurple">Live Preview</span>
            </div>
            <PreviewPane code={code} />
          </div>
        </div>
      </div>
    </div>
  )
}
