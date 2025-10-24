import { MultiAIOrchestrator } from '../../lib/multiAIOrchestrator'
import { createClient } from '@supabase/supabase-js'

// Initialize Supabase only if properly configured
let supabase = null
if (process.env.NEXT_PUBLIC_SUPABASE_URL && 
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_URL.startsWith('http')) {
  supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).json({ error: `Method ${req.method} not allowed` })
  }

  const { prompt } = req.body

  if (!prompt) {
    return res.status(400).json({ 
      error: 'Prompt is required' 
    })
  }

  // Check for OpenRouter API key (FREE to sign up at openrouter.ai)
  const openrouterKey = process.env.OPENROUTER_API_KEY

  if (!openrouterKey) {
    return res.status(400).json({
      error: 'OpenRouter API key required',
      message: 'Sign up for FREE at https://openrouter.ai to get your API key',
      details: 'DevIgnite uses 100% FREE AI models (Gemini Flash, Llama 3.2, Gemini 8B) via OpenRouter. No payment required!',
      setup: 'Add your free API key to environment variables as OPENROUTER_API_KEY'
    })
  }

  const apiKeys = {
    openrouter: openrouterKey
  }

  try {
    const orchestrator = new MultiAIOrchestrator(apiKeys)
    
    // Store progress updates
    const progressUpdates = []

    // Generate full-stack project with multi-AI reasoning
    const result = await orchestrator.generateFullStackProject(
      prompt,
      (progress) => {
        progressUpdates.push(progress)
        console.log(`[${progress.phase}] ${progress.message}`)
      }
    )

    // Save to Supabase if configured
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('projects')
          .insert([
            {
              name: result.project.name,
              code: JSON.stringify(result.project.files),
              created_at: new Date().toISOString(),
            },
          ])
          .select()

        if (!error && data) {
          result.project.savedId = data[0]?.id
        }
      } catch (saveError) {
        console.error('Error saving to Supabase:', saveError)
      }
    }

    return res.status(200).json({
      success: true,
      project: result.project,
      progress: progressUpdates,
      aiModelsUsed: [
        'Planning AI: Google Gemini Flash 1.5 (FREE)',
        'Code Generation AI: Meta Llama 3.2 3B (FREE)',
        'Validation AI: Google Gemini 8B (FREE)'
      ],
      toolsUsed: [
        'LangChain (Orchestration)',
        'OpenRouter (FREE AI Models)',
        'Supabase (Database)',
        'Next.js (Framework)'
      ]
    })
  } catch (error) {
    console.error('Full-stack generation error:', error)
    return res.status(500).json({ 
      error: 'Failed to generate full-stack project',
      details: error.message,
    })
  }
}
