import { useState } from 'react'
import { FiFolder, FiFolderOpen, FiFile, FiChevronRight, FiChevronDown } from 'react-icons/fi'

export default function FileExplorer({ files, onFileSelect, selectedFile }) {
  const [expandedFolders, setExpandedFolders] = useState(new Set(['/']))

  const toggleFolder = (path) => {
    const newExpanded = new Set(expandedFolders)
    if (newExpanded.has(path)) {
      newExpanded.delete(path)
    } else {
      newExpanded.add(path)
    }
    setExpandedFolders(newExpanded)
  }

  const buildFileTree = (files) => {
    const tree = {}
    
    files.forEach(file => {
      const parts = file.path.split('/')
      let current = tree
      
      parts.forEach((part, index) => {
        if (index === parts.length - 1) {
          current[part] = { type: 'file', data: file }
        } else {
          if (!current[part]) {
            current[part] = { type: 'folder', children: {} }
          }
          current = current[part].children
        }
      })
    })
    
    return tree
  }

  const renderTree = (tree, path = '') => {
    return Object.entries(tree).map(([name, node]) => {
      const fullPath = path ? `${path}/${name}` : name
      
      if (node.type === 'folder') {
        const isExpanded = expandedFolders.has(fullPath)
        return (
          <div key={fullPath}>
            <div
              className="flex items-center gap-1 px-2 py-1 hover:bg-gray-700 cursor-pointer text-sm"
              onClick={() => toggleFolder(fullPath)}
            >
              {isExpanded ? (
                <FiChevronDown className="w-3 h-3 text-gray-400" />
              ) : (
                <FiChevronRight className="w-3 h-3 text-gray-400" />
              )}
              {isExpanded ? (
                <FiFolderOpen className="w-4 h-4 text-cyan-400" />
              ) : (
                <FiFolder className="w-4 h-4 text-cyan-400" />
              )}
              <span className="text-gray-200">{name}</span>
            </div>
            {isExpanded && (
              <div className="ml-4">
                {renderTree(node.children, fullPath)}
              </div>
            )}
          </div>
        )
      } else {
        const isSelected = selectedFile?.path === node.data.path
        return (
          <div
            key={fullPath}
            className={`flex items-center gap-1 px-2 py-1 ml-4 cursor-pointer text-sm ${
              isSelected ? 'bg-cyan-600/30 border-l-2 border-cyan-400' : 'hover:bg-gray-700'
            }`}
            onClick={() => onFileSelect(node.data)}
          >
            <FiFile className="w-4 h-4 text-gray-400" />
            <span className="text-gray-200">{name}</span>
          </div>
        )
      }
    })
  }

  if (!files || files.length === 0) {
    return (
      <div className="text-gray-500 text-sm p-4">
        No files yet. Generate a project to see files here.
      </div>
    )
  }

  const tree = buildFileTree(files)

  return (
    <div className="h-full overflow-y-auto bg-gray-800 text-white">
      <div className="p-2 border-b border-gray-700">
        <h3 className="text-xs font-semibold text-cyan-400 uppercase tracking-wide">
          Files
        </h3>
      </div>
      <div className="py-2">
        {renderTree(tree)}
      </div>
    </div>
  )
}
