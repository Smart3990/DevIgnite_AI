import axios from 'axios'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { prompt } = req.body

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' })
  }

  try {
    // Use Pollinations.ai - completely free, no API key needed
    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&nologo=true`
    
    // Alternative: Generate via OpenRouter if user has key
    const apiKey = process.env.OPENROUTER_API_KEY
    
    if (apiKey && false) { // Disabled for now, use Pollinations instead
      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: 'black-forest-labs/flux-schnell:free',
          messages: [
            {
              role: 'user',
              content: `Generate an image: ${prompt}`
            }
          ]
        },
        {
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          }
        }
      )
      
      return res.status(200).json({
        success: true,
        imageUrl: response.data.choices[0].message.content
      })
    }
    
    // Use Pollinations.ai (100% free, no key needed)
    return res.status(200).json({
      success: true,
      imageUrl,
      prompt
    })

  } catch (error) {
    console.error('Image generation error:', error.response?.data || error.message)
    return res.status(500).json({ 
      error: 'Failed to generate image',
      details: error.response?.data || error.message
    })
  }
}
