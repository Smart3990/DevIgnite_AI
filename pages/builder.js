import { useState } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { FiGrid, FiSave, FiDownload } from 'react-icons/fi'

const CodeEditor = dynamic(() => import('../components/CodeEditor'), { ssr: false })
const PreviewPane = dynamic(() => import('../components/PreviewPane'), { ssr: false })
const FileExplorer = dynamic(() => import('../components/FileExplorer'), { ssr: false })
const TemplateSelector = dynamic(() => import('../components/TemplateSelector'), { ssr: false })
const ConsolePanel = dynamic(() => import('../components/ConsolePanel'), { ssr: false })
const ProgressTracker = dynamic(() => import('../components/ProgressTracker'), { ssr: false })

export default function Builder() {
  const [files, setFiles] = useState([
    {
      path: 'App.js',
      content: `export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'system-ui' }}>
      <h1>Hello DevIgnite!</h1>
      <p>Start building your app here...</p>
    </div>
  )
}`,
      type: 'react-component'
    }
  ])
  const [selectedFile, setSelectedFile] = useState(files[0])
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [saveStatus, setSaveStatus] = useState('')
  const [showTemplates, setShowTemplates] = useState(false)
  const [consoleLogs, setConsoleLogs] = useState([])
  const [projectName, setProjectName] = useState('My Project')
  const [showProgress, setShowProgress] = useState(false)
  const [progress, setProgress] = useState([])
  const [currentPhase, setCurrentPhase] = useState(null)

  const addLog = (message, type = 'info') => {
    setConsoleLogs(prev => [...prev, {
      message,
      type,
      timestamp: new Date().toISOString()
    }])
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    
    setLoading(true)
    addLog('Starting code generation...', 'info')
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })
      
      const data = await response.json()
      if (data.code) {
        const newFile = {
          path: 'App.js',
          content: data.code,
          type: 'react-component'
        }
        setFiles([newFile])
        setSelectedFile(newFile)
        addLog('Code generated successfully!', 'success')
      }
    } catch (error) {
      console.error('Generation error:', error)
      addLog('Failed to generate code. Check your API key.', 'error')
      alert('Failed to generate code. Please check your API key configuration.')
    } finally {
      setLoading(false)
    }
  }

  const handleFullStackGenerate = async () => {
    if (!prompt.trim()) return
    
    setLoading(true)
    setShowProgress(true)
    setProgress([])
    setCurrentPhase('planning')
    addLog('Starting multi-AI full-stack generation...', 'info')
    
    try {
      const response = await fetch('/api/generate-fullstack', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })
      
      const data = await response.json()
      if (data.success && data.project) {
        setProgress(data.progress || [])
        setCurrentPhase('complete')
        setFiles(data.project.files)
        setSelectedFile(data.project.files[0])
        setProjectName(data.project.name)
        
        addLog(`✨ Full-stack project generated: ${data.project.name}`, 'success')
        addLog(`📁 Files: ${data.project.files.length}`, 'info')
        addLog(`🤖 AI Models: ${data.aiModelsUsed?.join(', ')}`, 'info')
        addLog(`🛠️ Tools: ${data.toolsUsed?.join(', ')}`, 'info')
        
        if (data.project.dependencies?.length > 0) {
          addLog(`📦 Dependencies: ${data.project.dependencies.join(', ')}`, 'info')
        }
      } else {
        addLog(data.error || 'Failed to generate full-stack project', 'error')
        setCurrentPhase(null)
      }
    } catch (error) {
      console.error('Full-stack generation error:', error)
      addLog('Failed to generate full-stack project', 'error')
      setCurrentPhase(null)
    } finally {
      setLoading(false)
      setTimeout(() => setShowProgress(false), 3000)
    }
  }

  const handleGenerateProject = async (template) => {
    setLoading(true)
    addLog(`Generating project from template: ${template.name}`, 'info')
    
    try {
      const response = await fetch('/api/generate-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          templateId: template.id,
          projectName 
        })
      })
      
      const data = await response.json()
      if (data.success && data.project) {
        setFiles(data.project.files)
        setSelectedFile(data.project.files[0])
        setProjectName(data.project.name)
        addLog(`Project "${data.project.name}" generated with ${data.project.files.length} files!`, 'success')
        
        if (data.project.allDependencies?.length > 0) {
          addLog(`Dependencies: ${data.project.allDependencies.join(', ')}`, 'info')
        }
      } else {
        addLog(data.error || 'Failed to generate project', 'error')
      }
    } catch (error) {
      console.error('Project generation error:', error)
      addLog('Failed to generate project', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    addLog('Saving project...', 'info')
    try {
      const response = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: projectName,
          code: JSON.stringify(files)
        })
      })
      
      const data = await response.json()
      if (data.success) {
        setSaveStatus('Saved!')
        addLog('Project saved to Supabase', 'success')
      } else {
        setSaveStatus('Failed')
        addLog('Failed to save project', 'error')
      }
      setTimeout(() => setSaveStatus(''), 3000)
    } catch (error) {
      console.error('Save error:', error)
      setSaveStatus('Failed')
      addLog('Error saving project', 'error')
      setTimeout(() => setSaveStatus(''), 3000)
    }
  }

  const handleExport = () => {
    addLog('Exporting project...', 'info')
    const projectData = {
      name: projectName,
      files: files,
      timestamp: new Date().toISOString()
    }
    
    const blob = new Blob([JSON.stringify(projectData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${projectName.replace(/\s+/g, '-').toLowerCase()}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    addLog('Project exported successfully!', 'success')
  }

  const handleFileSelect = (file) => {
    setSelectedFile(file)
    addLog(`Opened file: ${file.path}`, 'info')
  }

  const handleCodeChange = (newCode) => {
    const updatedFiles = files.map(f => 
      f.path === selectedFile.path ? { ...f, content: newCode } : f
    )
    setFiles(updatedFiles)
    setSelectedFile({ ...selectedFile, content: newCode })
  }

  return (
    <div className="min-h-screen bg-darkBg flex flex-col">
      {/* Header */}
      <header className="bg-gray-900/50 border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-neonBlue to-neonPurple bg-clip-text text-transparent cursor-pointer">
              DevIgnite AI
            </h1>
          </Link>
          
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="px-3 py-1.5 bg-gray-800 border border-gray-700 rounded text-white text-sm focus:outline-none focus:border-neonBlue"
              placeholder="Project name"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowTemplates(true)}
              className="px-4 py-2 bg-gray-800 border border-gray-700 text-white rounded-lg font-semibold hover:border-neonPurple transition-all flex items-center gap-2"
            >
              <FiGrid className="w-4 h-4" />
              Templates
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExport}
              className="px-4 py-2 bg-gray-800 border border-gray-700 text-white rounded-lg font-semibold hover:border-neonBlue transition-all flex items-center gap-2"
            >
              <FiDownload className="w-4 h-4" />
              Export
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className="px-4 py-2 bg-neonCyan text-darkBg rounded-lg font-semibold hover:shadow-lg hover:shadow-neonCyan/50 transition-all flex items-center gap-2"
            >
              <FiSave className="w-4 h-4" />
              {saveStatus || 'Save'}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Prompt Bar */}
      <div className="p-4 bg-gray-900/30 border-b border-gray-700">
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
            className="px-6 py-3 bg-gradient-to-r from-neonBlue to-neonPurple rounded-lg font-semibold text-white disabled:opacity-50 hover:shadow-lg hover:shadow-neonPurple/50 transition-all"
          >
            {loading ? 'Generating...' : 'Quick Generate'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleFullStackGenerate}
            disabled={loading}
            className="px-6 py-3 bg-gradient-to-r from-green-400 to-cyan-500 rounded-lg font-semibold text-white disabled:opacity-50 hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
          >
            {loading ? 'Generating...' : '🚀 Full-Stack AI'}
          </motion.button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex min-h-0">
        {/* File Explorer Sidebar */}
        <div className="w-64 border-r border-gray-700 bg-gray-900">
          <FileExplorer 
            files={files} 
            onFileSelect={handleFileSelect}
            selectedFile={selectedFile}
          />
        </div>

        {/* Editor and Preview */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-0">
            {/* Code Editor */}
            <div className="bg-gray-900/50 border-r border-gray-700 overflow-hidden flex flex-col">
              <div className="bg-gray-800 px-4 py-2 border-b border-gray-700 flex items-center justify-between">
                <span className="text-sm font-semibold text-neonBlue">
                  {selectedFile?.path || 'No file selected'}
                </span>
                <span className="text-xs text-gray-500">
                  {selectedFile?.type}
                </span>
              </div>
              <div className="flex-1 min-h-0">
                <CodeEditor 
                  code={selectedFile?.content || ''} 
                  onChange={handleCodeChange} 
                />
              </div>
            </div>

            {/* Preview */}
            <div className="overflow-hidden">
              <PreviewPane code={selectedFile?.content || ''} />
            </div>
          </div>

          {/* Console Panel */}
          <ConsolePanel logs={consoleLogs} />
        </div>
      </div>

      {/* Template Selector Modal */}
      <TemplateSelector
        isOpen={showTemplates}
        onClose={() => setShowTemplates(false)}
        onSelectTemplate={handleGenerateProject}
      />

      {/* Progress Tracker Modal */}
      {showProgress && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-900 rounded-lg max-w-2xl w-full border border-gray-700"
          >
            <div className="p-6">
              <ProgressTracker progress={progress} currentPhase={currentPhase} />
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
