import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-darkBg flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-neonBlue via-neonPurple to-neonCyan bg-clip-text text-transparent">
          DevIgnite AI
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          Powered by KiyuHub - Build Full-Stack Apps with AI
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link href="/builder">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-neonBlue to-neonPurple rounded-lg font-semibold text-white shadow-lg hover:shadow-neonBlue/50 transition-all"
            >
              Launch Builder
            </motion.button>
          </Link>
          
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-neonCyan rounded-lg font-semibold text-neonCyan hover:bg-neonCyan/10 transition-all"
          >
            View Docs
          </motion.a>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
          <motion.div
            whileHover={{ y: -5 }}
            className="p-6 bg-gray-800/50 rounded-lg border border-neonBlue/30"
          >
            <h3 className="text-xl font-bold text-neonBlue mb-2">AI-Powered</h3>
            <p className="text-gray-400">Generate code with advanced AI models via OpenRouter</p>
          </motion.div>
          
          <motion.div
            whileHover={{ y: -5 }}
            className="p-6 bg-gray-800/50 rounded-lg border border-neonPurple/30"
          >
            <h3 className="text-xl font-bold text-neonPurple mb-2">Live Preview</h3>
            <p className="text-gray-400">See your changes instantly with Sandpack integration</p>
          </motion.div>
          
          <motion.div
            whileHover={{ y: -5 }}
            className="p-6 bg-gray-800/50 rounded-lg border border-neonCyan/30"
          >
            <h3 className="text-xl font-bold text-neonCyan mb-2">Cloud Storage</h3>
            <p className="text-gray-400">Save your projects securely with Supabase</p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
