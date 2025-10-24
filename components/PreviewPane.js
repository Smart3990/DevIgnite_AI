import { useState } from 'react'
import { SandpackProvider, SandpackPreview, SandpackLayout } from '@codesandbox/sandpack-react'
import { HiRefresh } from 'react-icons/hi'
import { FiExternalLink } from 'react-icons/fi'

export default function PreviewPane({ code }) {
  const [refreshKey, setRefreshKey] = useState(0)

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1)
  }

  const handleOpenInNewTab = () => {
    window.open(`data:text/html,${encodeURIComponent(`
      <!DOCTYPE html>
      <html>
        <head>
          <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
          <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
          <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
        </head>
        <body>
          <div id="root"></div>
          <script type="text/babel">
            ${code}
            ReactDOM.createRoot(document.getElementById('root')).render(<App />);
          </script>
        </body>
      </html>
    `)}`, '_blank')
  }

  return (
    <div className="h-full flex flex-col bg-replit-bg">
      {/* Replit-style Browser Chrome */}
      <div className="bg-replit-sidebar border-b border-replit-border">
        {/* Top Bar with Browser Controls */}
        <div className="flex items-center justify-between px-3 py-2.5">
          {/* Left: Navigation Controls */}
          <div className="flex items-center gap-2">
            <button 
              onClick={handleRefresh}
              className="p-1.5 hover:bg-replit-hover rounded transition-colors"
              title="Reload preview"
            >
              <HiRefresh className="w-4 h-4 text-replit-text-dim hover:text-replit-text transition-colors" />
            </button>
          </div>
          
          {/* Center: Address Bar */}
          <div className="flex-1 mx-3">
            <div className="flex items-center bg-replit-bg rounded-lg px-3 py-1.5 border border-replit-border">
              <span className="text-green-400 mr-2">🔒</span>
              <span className="text-replit-text-dim font-mono text-xs">
                devignite-ai.repl.co
              </span>
            </div>
          </div>

          {/* Right: External Link */}
          <div className="flex items-center gap-2">
            <button 
              onClick={handleOpenInNewTab}
              className="p-1.5 hover:bg-replit-hover rounded transition-colors"
              title="Open in new tab"
            >
              <FiExternalLink className="w-4 h-4 text-replit-text-dim hover:text-replit-text transition-colors" />
            </button>
          </div>
        </div>
      </div>

      {/* Sandpack Preview Only */}
      <div className="flex-1 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0a0e27 0%, #050816 100%)' }} key={refreshKey}>
        <SandpackProvider
          template="react"
          files={{
            '/App.js': {
              code: code.includes('import') ? code : `import React, { useState } from 'react';\n\n${code}`
            }
          }}
          theme="light"
          options={{
            autorun: true,
            autoReload: true
          }}
        >
          <SandpackLayout>
            <SandpackPreview
              showNavigator={false}
              showRefreshButton={false}
              showOpenInCodeSandbox={false}
              style={{ height: '100%', width: '100%' }}
            />
          </SandpackLayout>
        </SandpackProvider>
      </div>
    </div>
  )
}
