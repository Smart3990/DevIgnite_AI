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
    <div className="h-full flex flex-col bg-gray-900">
      {/* Replit-style Browser Chrome */}
      <div className="bg-gray-800 border-b border-gray-700">
        {/* Top Bar with Window Controls */}
        <div className="flex items-center justify-between px-3 py-2">
          <div className="flex items-center gap-2">
            {/* Window Control Dots */}
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 cursor-pointer transition-colors"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 cursor-pointer transition-colors"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 cursor-pointer transition-colors"></div>
            </div>
          </div>
          
          {/* Browser Controls */}
          <div className="flex items-center gap-2">
            <button 
              onClick={handleRefresh}
              className="p-1.5 hover:bg-gray-700 rounded transition-colors"
              title="Reload preview"
            >
              <HiRefresh className="w-4 h-4 text-gray-400 hover:text-gray-200 transition-colors" />
            </button>
            <button 
              onClick={handleOpenInNewTab}
              className="p-1.5 hover:bg-gray-700 rounded transition-colors"
              title="Open in new tab"
            >
              <FiExternalLink className="w-4 h-4 text-gray-400 hover:text-gray-200 transition-colors" />
            </button>
          </div>
        </div>
        
        {/* Address Bar */}
        <div className="px-3 pb-2">
          <div className="flex items-center bg-gray-900 rounded px-3 py-1.5 text-sm">
            <span className="text-gray-500 mr-2">🔒</span>
            <span className="text-gray-400 font-mono text-xs">
              https://localhost:5000/preview
            </span>
          </div>
        </div>
      </div>

      {/* Sandpack Preview Only */}
      <div className="flex-1 overflow-hidden bg-white" key={refreshKey}>
        <SandpackProvider
          template="react"
          files={{
            '/App.js': code,
          }}
          theme="light"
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
