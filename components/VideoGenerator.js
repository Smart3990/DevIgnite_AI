import { useState, useEffect, useRef } from 'react'
import { FiVideo, FiLoader, FiDownload, FiCopy, FiCheck, FiPlay, FiPause } from 'react-icons/fi'

export default function VideoGenerator() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [videoUrl, setVideoUrl] = useState(null)
  const [thumbnailUrl, setThumbnailUrl] = useState(null)
  const [copied, setCopied] = useState(false)
  const [videoData, setVideoData] = useState(null)
  const [frames, setFrames] = useState([])
  const [currentFrame, setCurrentFrame] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [resultType, setResultType] = useState(null)
  const animationRef = useRef(null)

  const generateVideo = async () => {
    if (!prompt.trim()) return

    setLoading(true)
    setVideoUrl(null)
    setThumbnailUrl(null)
    setVideoData(null)
    setFrames([])
    setCurrentFrame(0)
    setResultType(null)

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      })

      const data = await response.json()
      
      if (data.success) {
        setResultType(data.type)
        
        if (data.type === 'video' && data.videoData) {
          // Actual video generated
          setVideoData(data.videoData)
          setVideoUrl(data.videoData)
        } else if (data.type === 'animated-sequence' && data.frames) {
          // Animated frame sequence
          setFrames(data.frames)
          setVideoUrl(data.videoUrl)
          setThumbnailUrl(data.videoUrl)
          // Auto-play animation
          setIsPlaying(true)
        } else {
          // Fallback to single image
          setVideoUrl(data.imageUrl || data.videoUrl)
          setThumbnailUrl(data.imageUrl || data.videoUrl)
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

  // Animation loop for frame sequences
  useEffect(() => {
    if (isPlaying && frames.length > 0) {
      animationRef.current = setInterval(() => {
        setCurrentFrame(prev => (prev + 1) % frames.length)
      }, 100) // 10 fps (100ms per frame)
    } else {
      if (animationRef.current) {
        clearInterval(animationRef.current)
      }
    }

    return () => {
      if (animationRef.current) {
        clearInterval(animationRef.current)
      }
    }
  }, [isPlaying, frames.length])

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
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
          Generate actual animated sequences and videos with AI (100% FREE, no signup)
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
              <p className="text-xs text-purple-300 mb-1 font-medium">✨ How It Works</p>
              <p className="text-xs text-replit-text-dim leading-relaxed">
                <strong>Method 1:</strong> Hugging Face text-to-video (real MP4, add HUGGINGFACE_API_KEY)<br/>
                <strong>Method 2:</strong> 12-frame animated sequence @ 10 FPS (1.2s smooth loop)<br/>
                Get free HF token at <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noopener" className="text-cyan-400 hover:underline">huggingface.co/settings/tokens</a>
              </p>
            </div>
            
            <div className="flex items-center justify-between mt-4">
              <p className="text-xs text-replit-text-dim">
                Animated sequences • 5-10 seconds generation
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

          {/* Generated Video/Animation */}
          {(videoUrl || videoData || frames.length > 0) && !loading && (
            <div className="bg-replit-sidebar border border-replit-border rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-replit-text">
                  {resultType === 'video' ? 'Generated Video (MP4)' : 
                   resultType === 'animated-sequence' ? `Animated Sequence (${frames.length} frames)` : 
                   'Generated Image'}
                </h3>
                <div className="flex items-center gap-2">
                  {frames.length > 0 && (
                    <button
                      onClick={togglePlayPause}
                      className="px-3 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded text-sm flex items-center gap-2 transition-colors"
                    >
                      {isPlaying ? <FiPause /> : <FiPlay />}
                      {isPlaying ? 'Pause' : 'Play'}
                    </button>
                  )}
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

              {/* Video/Animation Preview */}
              <div className="rounded-lg overflow-hidden bg-black relative">
                {resultType === 'video' && videoData ? (
                  <video
                    src={videoData}
                    controls
                    autoPlay
                    loop
                    className="w-full h-auto"
                  />
                ) : frames.length > 0 ? (
                  <div className="relative">
                    <img
                      src={frames[currentFrame]}
                      alt={`Animation frame ${currentFrame + 1}`}
                      className="w-full h-auto"
                    />
                    <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
                      Frame {currentFrame + 1}/{frames.length}
                    </div>
                  </div>
                ) : thumbnailUrl ? (
                  <img
                    src={thumbnailUrl}
                    alt="Generated AI content"
                    className="w-full h-auto"
                  />
                ) : null}
              </div>

              <div className="text-xs text-replit-text-dim space-y-2">
                <p><strong>Prompt:</strong> {prompt}</p>
                <p><strong>Type:</strong> {
                  resultType === 'video' ? 'MP4 Video (Hugging Face)' :
                  resultType === 'animated-sequence' ? `Animated Image Sequence (${(frames.length / 10).toFixed(1)}s loop @ 10 FPS)` :
                  'Static Image'
                }</p>
                <p><strong>Service:</strong> {
                  resultType === 'video' ? 'Hugging Face (100% FREE)' : 
                  'Pollinations.ai (100% FREE, no signup)'
                }</p>
                {frames.length > 0 && (
                  <p className="text-green-400">
                    ✓ Animation playing at 10 FPS • {frames.length} frames • {(frames.length / 10).toFixed(1)}s loop
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
