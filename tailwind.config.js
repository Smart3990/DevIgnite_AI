module.exports = {
  darkMode: 'class', // Enable dark mode via class
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Replit exact color scheme (dark mode)
        'replit-bg': '#0E1525',
        'replit-sidebar': '#1C2333',
        'replit-hover': '#242B3D',
        'replit-border': '#2B3245',
        'replit-text': '#F5F9FC',
        'replit-text-dim': '#9DA2A6',
        'replit-accent': '#0099FF',
        'replit-accent-hover': '#0D7FCC',
        'replit-green': '#4CAF50',
        'replit-red': '#F44336',
        'replit-yellow': '#FFC107'
      },
      fontFamily: {
        'mono': ['IBM Plex Mono', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
        'sans': ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif']
      }
    }
  },
  plugins: []
};
