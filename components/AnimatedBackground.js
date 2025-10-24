import { useEffect, useRef } from 'react'

export default function AnimatedBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrameId
    let time = 0

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Wave parameters
    const waves = [
      { amplitude: 80, frequency: 0.002, speed: 0.01, color: 'rgba(6, 182, 212, 0.15)' },   // cyan
      { amplitude: 60, frequency: 0.003, speed: 0.015, color: 'rgba(168, 85, 247, 0.12)' }, // purple
      { amplitude: 100, frequency: 0.0015, speed: 0.008, color: 'rgba(236, 72, 153, 0.1)' }, // pink
      { amplitude: 70, frequency: 0.0025, speed: 0.012, color: 'rgba(59, 130, 246, 0.08)' }  // blue
    ]

    const drawWave = (wave, offset) => {
      ctx.beginPath()
      ctx.moveTo(0, canvas.height / 2)

      for (let x = 0; x < canvas.width; x++) {
        const y = canvas.height / 2 + 
                  Math.sin(x * wave.frequency + offset) * wave.amplitude +
                  Math.sin(x * wave.frequency * 2 + offset * 1.5) * (wave.amplitude / 3)
        ctx.lineTo(x, y)
      }

      ctx.lineTo(canvas.width, canvas.height)
      ctx.lineTo(0, canvas.height)
      ctx.closePath()

      ctx.fillStyle = wave.color
      ctx.fill()
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Draw gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, 'rgba(6, 182, 212, 0.03)')
      gradient.addColorStop(0.5, 'rgba(168, 85, 247, 0.03)')
      gradient.addColorStop(1, 'rgba(236, 72, 153, 0.03)')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw each wave
      waves.forEach((wave, index) => {
        drawWave(wave, time * wave.speed + index * Math.PI / 2)
      })

      time += 1
      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  )
}
