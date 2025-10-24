import { useState } from 'react'
import Editor from '@monaco-editor/react'
import { FiCopy, FiCheck, FiDownload } from 'react-icons/fi'

export default function CodeEditor({ file, code, onChange }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = file?.name || 'App.js'
    a.click()
    URL.revokeObjectURL(url)
  }

  const getLanguage = (fileName) => {
    if (!fileName) return 'javascript'
    if (fileName.endsWith('.js') || fileName.endsWith('.jsx')) return 'javascript'
    if (fileName.endsWith('.ts') || fileName.endsWith('.tsx')) return 'typescript'
    if (fileName.endsWith('.json')) return 'json'
    if (fileName.endsWith('.html')) return 'html'
    if (fileName.endsWith('.css')) return 'css'
    return 'javascript'
  }

  return (
    <div className="h-full flex flex-col bg-replit-bg">
      {/* Editor Header */}
      <div className="bg-replit-sidebar border-b border-replit-border px-4 py-2 flex items-center justify-between">
        <div className="text-sm font-mono text-replit-text">
          {file?.name || file?.path || 'App.js'}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="p-1.5 hover:bg-replit-hover rounded transition-colors text-replit-text-dim hover:text-replit-text"
            title="Copy code"
          >
            {copied ? <FiCheck className="w-4 h-4 text-green-400" /> : <FiCopy className="w-4 h-4" />}
          </button>
          <button
            onClick={handleDownload}
            className="p-1.5 hover:bg-replit-hover rounded transition-colors text-replit-text-dim hover:text-replit-text"
            title="Download file"
          >
            <FiDownload className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1">
        <Editor
          height="100%"
          language={getLanguage(file?.name || file?.path)}
          value={code}
          onChange={onChange}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "'Fira Code', 'Courier New', monospace",
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: 'on',
          }}
        />
      </div>
    </div>
  )
}
