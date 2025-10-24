import { useState } from 'react'
import { FiVideo, FiLoader, FiDownload, FiCopy, FiCheck } from 'react-icons/fi'

export default function VideoGenerator() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [videoUrl, setVideoUrl] = useState(null)
  const [thumbnailUrl, setThumbnailUrl] = useState(null)
  const [copied, setCopied] = useState(false)

  const generateVideo = async () => {
    if (!prompt.trim()) return

    setLoading(true)
    setVideoUrl(null)
    setThumbnailUrl(null)

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })

      const data = await response.json()
      
      if (data.success) {
        setVideoUrl(data.imageUrl)
        setThumbnailUrl(data.imageUrl)
        
        // Show info about free video services
        if (data.videoNote) {
          console.log('Free Video Services Info:', data.videoNote)
        }
      } else {
        alert('Generation failed: ' + (data.error || 'Unknown error'))
      }
    } catch (error) {
      console.error('Video generation error:', error)
      alert('Failed to generate video')
    } finally {
      setLoading(false)
    }
  }

  const copyUrl = () => {
    if (videoUrl) {
      navigator.clipboard.writeText(videoUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const downloadVideo = () => {
    if (videoUrl) {
      const link = document.createElement('a')
      link.href = videoUrl
      link.download = `devignite-video-${Date.now()}.mp4`
      link.click()
    }
  }

  const examples = [
    'A serene ocean sunset with waves',
    'Futuristic city with flying cars',
    'Abstract neon geometric patterns',
    'Northern lights over mountains',
  ]

  return (
    <div className="h-full flex flex-col bg-replit-bg">
      {/* Header */}
      <div className="bg-replit-sidebar border-b border-replit-border p-4">
        <h2 className="text-lg font-semibold text-replit-text flex items-center gap-2">
          <FiVideo className="w-5 h-5 text-purple-400" />
          AI Video/Animation Generator
        </h2>
        <p className="text-sm text-replit-text-dim mt-1">
          Generate high-quality AI images (no signup) + Instructions for free video services
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Input Section */}
          <div className="bg-replit-sidebar border border-replit-border rounded-lg p-4">
            <label className="block text-sm font-medium text-replit-text mb-2">
              Describe your scene
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., A serene ocean sunset with waves crashing on the shore..."
              disabled={loading}
              className="w-full bg-replit-bg border border-replit-border rounded-lg px-4 py-3 text-replit-text placeholder-replit-text-dim focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-50 min-h-[120px] resize-none"
            />
            
            {/* Info Box */}
            <div className="mt-3 p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
              <p className="text-xs text-purple-300 mb-1 font-medium">ℹ️ About Video Generation</p>
              <p className="text-xs text-replit-text-dim leading-relaxed">
                <strong>Images:</strong> Generated instantly (no signup)<br/>
                <strong>True Videos:</strong> Need free account at BasedLabs.ai, Genmo.ai, or RunwayML<br/>
                All 100% free, no credit card required
              </p>
            </div>
            
            <div className="flex items-center justify-between mt-4">
              <p className="text-xs text-replit-text-dim">
                Instant generation (images) • 3-5 seconds
              </p>
              <button
                onClick={generateVideo}
                disabled={loading || !prompt.trim()}
                className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <FiLoader className="animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <FiVideo />
                    Generate
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Examples */}
          {!videoUrl && (
            <div className="space-y-2">
              <p className="text-sm text-replit-text-dim">Quick examples:</p>
              <div className="grid grid-cols-2 gap-2">
                {examples.map((example, i) => (
                  <button
                    key={i}
                    onClick={() => setPrompt(example)}
                    className="text-left text-sm p-3 rounded-lg bg-replit-sidebar hover:bg-replit-hover border border-replit-border text-replit-text-dim hover:text-replit-text transition-colors"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="bg-replit-sidebar border border-purple-500/30 rounded-lg p-8 text-center">
              <FiLoader className="w-12 h-12 text-purple-400 animate-spin mx-auto mb-4" />
              <p className="text-replit-text font-medium">Generating high-quality AI image...</p>
              <p className="text-sm text-replit-text-dim mt-2">Just a few seconds...</p>
            </div>
          )}

          {/* Generated Image */}
          {videoUrl && !loading && (
            <div className="bg-replit-sidebar border border-replit-border rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-replit-text">Generated Image</h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={copyUrl}
                    className="px-3 py-1.5 bg-replit-bg hover:bg-replit-hover border border-replit-border text-replit-text rounded text-sm flex items-center gap-2 transition-colors"
                  >
                    {copied ? <FiCheck className="text-green-400" /> : <FiCopy />}
                    {copied ? 'Copied!' : 'Copy URL'}
                  </button>
                  <button
                    onClick={downloadVideo}
                    className="px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-400 rounded text-sm flex items-center gap-2 transition-colors"
                  >
                    <FiDownload />
                    Download
                  </button>
                </div>
              </div>

              {/* Image Preview */}
              <div className="rounded-lg overflow-hidden bg-black">
                {thumbnailUrl && (
                  <img
                    src={thumbnailUrl}
                    alt="Generated AI image"
                    className="w-full h-auto"
                  />
                )}
              </div>

              <div className="text-xs text-replit-text-dim space-y-2">
                <p><strong>Prompt:</strong> {prompt}</p>
                <p><strong>Service:</strong> Pollinations.ai (100% FREE, no signup)</p>
                <div className="pt-2 border-t border-replit-border">
                  <p className="text-purple-300 font-medium mb-1">Want actual videos? Try these FREE services:</p>
                  <div className="space-y-1">
                    <a href="https://www.basedlabs.ai/" target="_blank" rel="noopener noreferrer" className="block text-cyan-400 hover:underline">
                      • BasedLabs.ai - Free, no credit card
                    </a>
                    <a href="https://www.genmo.ai/" target="_blank" rel="noopener noreferrer" className="block text-cyan-400 hover:underline">
                      • Genmo.ai - Unlimited 480p clips
                    </a>
                    <a href="https://runwayml.com/" target="_blank" rel="noopener noreferrer" className="block text-cyan-400 hover:underline">
                      • RunwayML - 125 free credits
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
