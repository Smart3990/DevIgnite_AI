import { useState, useEffect } from 'react'
import { FiCode, FiFileText, FiLayout, FiX } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'

export default function TemplateSelector({ isOpen, onClose, onSelectTemplate }) {
  const [templates, setTemplates] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isOpen) {
      fetchTemplates()
    }
  }, [isOpen])

  const fetchTemplates = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/templates')
      const data = await response.json()
      setTemplates(data.templates || [])
    } catch (error) {
      console.error('Error fetching templates:', error)
    } finally {
      setLoading(false)
    }
  }

  const getIcon = (category) => {
    switch (category) {
      case 'fullstack':
        return <FiCode className="w-6 h-6" />
      case 'template':
        return <FiFileText className="w-6 h-6" />
      case 'marketing':
        return <FiLayout className="w-6 h-6" />
      default:
        return <FiCode className="w-6 h-6" />
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-gray-900 rounded-lg max-w-4xl w-full max-h-[80vh] overflow-hidden border border-gray-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-700">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Choose a Template
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-800 rounded transition-colors"
              >
                <FiX className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(80vh-100px)]">
              {loading ? (
                <div className="text-center text-gray-400 py-12">
                  Loading templates...
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {templates.map((template) => (
                    <motion.div
                      key={template.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-cyan-500 cursor-pointer transition-all"
                      onClick={() => {
                        onSelectTemplate(template)
                        onClose()
                      }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-lg text-cyan-400">
                          {getIcon(template.category)}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-white mb-2">
                            {template.name}
                          </h3>
                          <p className="text-sm text-gray-400 mb-3">
                            {template.description}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <span className="text-xs px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded">
                              {template.files?.length || 0} files
                            </span>
                            <span className="text-xs px-2 py-1 bg-purple-500/20 text-purple-400 rounded capitalize">
                              {template.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
