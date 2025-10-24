import axios from 'axios'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { prompt } = req.body
  const apiKey = process.env.OPENROUTER_API_KEY

  if (!apiKey) {
    return res.status(500).json({ 
      error: 'OPENROUTER_API_KEY not configured',
      message: 'Please add your OpenRouter API key to environment variables'
    })
  }

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'meta-llama/llama-3.3-70b-instruct:free',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful coding assistant. Generate clean, working React component code based on user requests. Return only the code without explanations.'
          },
          {
            role: 'user',
            content: `Create a React component that: ${prompt}\n\nReturn only the component code starting with "export default function App()"`
          }
        ]
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:5000',
          'X-Title': 'DevIgnite AI'
        }
      }
    )

    const generatedCode = response.data.choices[0]?.message?.content || ''
    
    const codeMatch = generatedCode.match(/```(?:jsx?|javascript)?\n([\s\S]*?)```/) || 
                      generatedCode.match(/export default function[\s\S]*/)
    
    const cleanCode = codeMatch ? (codeMatch[1] || codeMatch[0]) : generatedCode

    res.status(200).json({ code: cleanCode.trim() })
  } catch (error) {
    console.error('OpenRouter API error:', error.response?.data || error.message)
    res.status(500).json({ 
      error: 'Failed to generate code',
      details: error.response?.data?.error || error.message
    })
  }
}
