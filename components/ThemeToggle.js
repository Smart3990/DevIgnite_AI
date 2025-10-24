import { useState, useEffect } from 'react'
import { FiSun, FiMoon } from 'react-icons/fi'

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    // Load saved theme
    const saved = localStorage.getItem('theme')
    if (saved) {
      setIsDark(saved === 'dark')
      applyTheme(saved === 'dark')
    }
  }, [])

  const applyTheme = (dark) => {
    if (dark) {
      document.documentElement.classList.add('dark')
      document.documentElement.style.setProperty('--bg-primary', '#0f172a')
      document.documentElement.style.setProperty('--bg-secondary', '#1e293b')
      document.documentElement.style.setProperty('--text-primary', '#f1f5f9')
      document.documentElement.style.setProperty('--text-secondary', '#94a3b8')
      document.documentElement.style.setProperty('--border-color', '#334155')
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.style.setProperty('--bg-primary', '#ffffff')
      document.documentElement.style.setProperty('--bg-secondary', '#f8fafc')
      document.documentElement.style.setProperty('--text-primary', '#0f172a')
      document.documentElement.style.setProperty('--text-secondary', '#475569')
      document.documentElement.style.setProperty('--border-color', '#e2e8f0')
    }
  }

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    applyTheme(newTheme)
    localStorage.setItem('theme', newTheme ? 'dark' : 'light')
  }

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-24 z-50 p-3 bg-gradient-to-br from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <div className="relative w-6 h-6">
        <FiSun 
          className={`absolute inset-0 w-6 h-6 text-white transition-all duration-300 ${
            isDark ? 'opacity-0 rotate-180 scale-0' : 'opacity-100 rotate-0 scale-100'
          }`}
        />
        <FiMoon 
          className={`absolute inset-0 w-6 h-6 text-white transition-all duration-300 ${
            isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-180 scale-0'
          }`}
        />
      </div>
      <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
    </button>
  )
}
