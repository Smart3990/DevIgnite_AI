import { useState } from 'react'
import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  FiPlay, FiFolder, FiFile, FiChevronRight, FiChevronDown, 
  FiSearch, FiSettings, FiDownload, FiX, FiPlus, FiCode
} from 'react-icons/fi'

const CodeEditor = dynamic(() => import('../components/CodeEditor'), { ssr: false })
const PreviewPane = dynamic(() => import('../components/PreviewPane'), { ssr: false })
const TemplateSelector = dynamic(() => import('../components/TemplateSelector'), { ssr: false })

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
  const [openTabs, setOpenTabs] = useState([files[0]])
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)
  const [consoleLogs, setConsoleLogs] = useState([])
  const [projectName, setProjectName] = useState('my-project')
  const [showProgress, setShowProgress] = useState(false)
  const [progress, setProgress] = useState([])
  const [currentPhase, setCurrentPhase] = useState(null)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [consoleCollapsed, setConsoleCollapsed] = useState(false)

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
        setOpenTabs([newFile])
        addLog('Code generated successfully!', 'success')
      }
    } catch (error) {
      console.error('Generation error:', error)
      addLog('Failed to generate code', 'error')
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
        setOpenTabs([data.project.files[0]])
        setProjectName(data.project.name.toLowerCase().replace(/\s+/g, '-'))
        
        addLog(`✨ Full-stack project generated`, 'success')
        addLog(`📁 Files: ${data.project.files.length}`, 'info')
      } else {
        addLog(data.error || data.message || 'Failed to generate', 'error')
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

  const handleFileSelect = (file) => {
    setSelectedFile(file)
    if (!openTabs.find(t => t.path === file.path)) {
      setOpenTabs([...openTabs, file])
    }
    addLog(`Opened: ${file.path}`, 'info')
  }

  const handleTabClose = (file) => {
    const newTabs = openTabs.filter(t => t.path !== file.path)
    setOpenTabs(newTabs)
    if (selectedFile.path === file.path && newTabs.length > 0) {
      setSelectedFile(newTabs[newTabs.length - 1])
    }
  }

  const handleCodeChange = (newCode) => {
    const updatedFiles = files.map(f => 
      f.path === selectedFile.path ? { ...f, content: newCode } : f
    )
    setFiles(updatedFiles)
    setSelectedFile({ ...selectedFile, content: newCode })
  }

  const renderFileTree = (files) => {
    return files.map(file => (
      <div
        key={file.path}
        className={`flex items-center gap-2 px-3 py-1.5 cursor-pointer text-sm hover:bg-replit-hover transition-colors ${
          selectedFile?.path === file.path ? 'bg-replit-hover border-l-2 border-replit-accent' : ''
        }`}
        onClick={() => handleFileSelect(file)}
      >
        <FiFile className="w-4 h-4 text-replit-text-dim" />
        <span className="text-replit-text text-sm">{file.path}</span>
      </div>
    ))
  }

  return (
    <div className="h-screen bg-replit-bg flex flex-col text-replit-text font-sans">
      {/* Top Toolbar - Exact Replit style */}
      <div className="h-12 bg-replit-sidebar border-b border-replit-border flex items-center px-4 gap-4">
        <Link href="/">
          <div className="font-semibold text-replit-accent cursor-pointer">DevIgnite</div>
        </Link>
        
        <div className="flex-1 flex items-center gap-2">
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="bg-replit-bg border border-replit-border rounded px-3 py-1 text-sm text-replit-text focus:outline-none focus:border-replit-accent w-48"
            placeholder="project-name"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowTemplates(true)}
            className="px-3 py-1.5 bg-replit-bg border border-replit-border rounded text-sm hover:bg-replit-hover transition-colors"
          >
            Templates
          </button>
          <button
            onClick={handleFullStackGenerate}
            disabled={loading}
            className="px-4 py-1.5 bg-replit-green text-white rounded text-sm hover:bg-opacity-90 transition-colors disabled:opacity-50 flex items-center gap-2 font-medium"
          >
            <FiPlay className="w-3.5 h-3.5" />
            {loading ? 'Running...' : 'Run'}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex min-h-0">
        {/* Sidebar - Files */}
        {!sidebarCollapsed && (
          <div className="w-56 bg-replit-sidebar border-r border-replit-border flex flex-col">
            <div className="h-10 flex items-center justify-between px-3 border-b border-replit-border">
              <span className="text-xs font-semibold uppercase text-replit-text-dim tracking-wide">Files</span>
              <button className="hover:bg-replit-hover p-1 rounded">
                <FiPlus className="w-4 h-4 text-replit-text-dim" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {renderFileTree(files)}
            </div>
          </div>
        )}

        {/* Editor Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Tab Bar */}
          <div className="h-10 bg-replit-sidebar border-b border-replit-border flex items-center overflow-x-auto">
            {openTabs.map(tab => (
              <div
                key={tab.path}
                className={`flex items-center gap-2 px-4 h-full border-r border-replit-border cursor-pointer group ${
                  selectedFile?.path === tab.path 
                    ? 'bg-replit-bg' 
                    : 'hover:bg-replit-hover'
                }`}
                onClick={() => setSelectedFile(tab)}
              >
                <FiFile className="w-3.5 h-3.5 text-replit-text-dim" />
                <span className="text-sm text-replit-text">{tab.path}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleTabClose(tab)
                  }}
                  className="opacity-0 group-hover:opacity-100 hover:bg-replit-hover p-0.5 rounded"
                >
                  <FiX className="w-3 h-3 text-replit-text-dim" />
                </button>
              </div>
            ))}
          </div>

          {/* Editor/Preview Split */}
          <div className="flex-1 grid grid-cols-2 min-h-0">
            {/* Code Editor */}
            <div className="bg-replit-bg border-r border-replit-border overflow-hidden">
              <CodeEditor 
                code={selectedFile?.content || ''} 
                onChange={handleCodeChange} 
              />
            </div>

            {/* Preview */}
            <div className="bg-white overflow-hidden">
              <PreviewPane code={selectedFile?.content || ''} />
            </div>
          </div>

          {/* Console - Replit style */}
          {!consoleCollapsed && (
            <div className="h-48 bg-replit-sidebar border-t border-replit-border flex flex-col">
              <div className="h-10 flex items-center justify-between px-3 border-b border-replit-border">
                <span className="text-xs font-semibold uppercase text-replit-text-dim tracking-wide">Console</span>
                <button 
                  onClick={() => setConsoleCollapsed(true)}
                  className="hover:bg-replit-hover p-1 rounded"
                >
                  <FiChevronDown className="w-4 h-4 text-replit-text-dim" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-3 font-mono text-xs">
                {consoleLogs.length === 0 ? (
                  <div className="text-replit-text-dim italic">No logs yet...</div>
                ) : (
                  consoleLogs.map((log, index) => (
                    <div
                      key={index}
                      className={`mb-1 ${
                        log.type === 'error' ? 'text-replit-red' :
                        log.type === 'success' ? 'text-replit-green' :
                        log.type === 'warning' ? 'text-replit-yellow' :
                        'text-replit-text-dim'
                      }`}
                    >
                      {log.message}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI Prompt Bar - Bottom */}
      <div className="h-14 bg-replit-sidebar border-t border-replit-border flex items-center px-4 gap-3">
        <FiCode className="w-5 h-5 text-replit-accent" />
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe what you want to build..."
          className="flex-1 bg-replit-bg border border-replit-border rounded px-4 py-2 text-sm text-replit-text placeholder-replit-text-dim focus:outline-none focus:border-replit-accent"
          onKeyPress={(e) => e.key === 'Enter' && handleFullStackGenerate()}
        />
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="px-4 py-2 bg-replit-bg border border-replit-border rounded text-sm hover:bg-replit-hover transition-colors disabled:opacity-50"
        >
          Quick
        </button>
        <button
          onClick={handleFullStackGenerate}
          disabled={loading}
          className="px-4 py-2 bg-replit-accent text-white rounded text-sm hover:bg-replit-accent-hover transition-colors disabled:opacity-50 font-medium"
        >
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </div>

      {/* Template Selector Modal */}
      <TemplateSelector
        isOpen={showTemplates}
        onClose={() => setShowTemplates(false)}
        onSelectTemplate={(template) => {
          setShowTemplates(false)
          setPrompt(`Generate project from template: ${template.name}`)
          handleFullStackGenerate()
        }}
      />
    </div>
  )
}
