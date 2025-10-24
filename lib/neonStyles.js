// Neon/Cyberpunk style utilities for generated apps

export const neonColors = {
  cyan: '#00f0ff',
  magenta: '#ff00ff',
  purple: '#9d4edd',
  electricBlue: '#0066ff',
  neonPink: '#ff006e',
  neonGreen: '#39ff14',
  darkBg: '#0a0e27',
  darkerBg: '#050816',
}

export const neonGlow = (color = neonColors.cyan, intensity = 20) => ({
  boxShadow: `0 0 ${intensity}px ${color}, 0 0 ${intensity * 2}px ${color}40`,
})

export const neonButton = {
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  border: '2px solid #00f0ff',
  borderRadius: '12px',
  padding: '12px 32px',
  color: '#fff',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  boxShadow: '0 0 20px rgba(0,240,255,0.5), 0 0 40px rgba(0,240,255,0.2)',
}

export const neonCard = {
  background: 'rgba(13, 17, 23, 0.8)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(0,240,255,0.3)',
  borderRadius: '20px',
  padding: '30px',
  boxShadow: '0 0 30px rgba(0,240,255,0.2), inset 0 0 20px rgba(0,240,255,0.05)',
}

export const neonText = {
  background: 'linear-gradient(135deg, #00f0ff, #ff00ff)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  fontWeight: 'bold',
}

export const neonInput = {
  background: 'rgba(10, 14, 39, 0.5)',
  border: '2px solid rgba(0,240,255,0.3)',
  borderRadius: '10px',
  padding: '12px 20px',
  color: '#fff',
  fontSize: '16px',
  outline: 'none',
  transition: 'all 0.3s ease',
}
