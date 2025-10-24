import { useState } from 'react'
import { FiImage, FiLoader, FiDownload, FiCopy, FiCheck } from 'react-icons/fi'
import { motion } from 'framer-motion'

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [imageUrl, setImageUrl] = useState(null)
  const [copied, setCopied] = useState(false)

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return

    setLoading(true)
    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })

      const data = await response.json()
      if (data.success) {
        setImageUrl(data.imageUrl)
      } else {
        alert('Failed to generate image')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error generating image')
    } finally {
      setLoading(false)
    }
  }

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(imageUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = async () => {
    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${prompt.substring(0, 30).replace(/[^a-z0-9]/gi, '-')}.png`
      a.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Download error:', error)
    }
  }

  return (
    <div className="h-full flex flex-col bg-replit-bg p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-replit-text mb-2 flex items-center gap-2">
          <FiImage className="text-purple-400" />
          AI Image Generator
        </h2>
        <p className="text-sm text-replit-text-dim">
          Generate images using free AI • Powered by Pollinations.ai
        </p>
      </div>

      {/* Input */}
      <div className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            placeholder="Describe the image you want to generate..."
            disabled={loading}
            className="flex-1 bg-replit-sidebar border border-replit-border rounded-lg px-4 py-3 text-replit-text placeholder-replit-text-dim focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 disabled:opacity-50"
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? (
              <>
                <FiLoader className="animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <FiImage />
                Generate
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Image */}
      {imageUrl && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex flex-col bg-replit-sidebar rounded-lg border border-replit-border overflow-hidden"
        >
          {/* Image Preview */}
          <div className="flex-1 relative overflow-hidden bg-black/20">
            <img
              src={imageUrl}
              alt={prompt}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Actions */}
          <div className="p-4 border-t border-replit-border flex items-center justify-between">
            <div className="text-sm text-replit-text-dim truncate mr-4">
              {prompt}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyUrl}
                className="p-2 hover:bg-replit-hover rounded transition-colors text-replit-text-dim hover:text-replit-text"
                title="Copy URL"
              >
                {copied ? <FiCheck className="w-4 h-4 text-green-400" /> : <FiCopy className="w-4 h-4" />}
              </button>
              <button
                onClick={handleDownload}
                className="p-2 hover:bg-replit-hover rounded transition-colors text-replit-text-dim hover:text-replit-text"
                title="Download image"
              >
                <FiDownload className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {!imageUrl && !loading && (
        <div className="flex-1 flex items-center justify-center text-replit-text-dim">
          <div className="text-center">
            <FiImage className="w-16 h-16 mx-auto mb-4 opacity-30" />
            <p className="text-sm">Your generated image will appear here</p>
          </div>
        </div>
      )}

      {loading && (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <FiLoader className="w-12 h-12 mx-auto mb-4 text-purple-400 animate-spin" />
            <p className="text-sm text-replit-text-dim">Generating your image...</p>
          </div>
        </div>
      )}
    </div>
  )
}
