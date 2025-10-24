import axios from 'axios'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { prompt, model = 'deepseek/deepseek-chat-v3-0324:free' } = req.body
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
        model: model,
        messages: [
          {
            role: 'system',
            content: `You are a highly creative UI developer specializing in stunning, modern interfaces. Generate beautiful React components with NEON/CYBERPUNK styling.

STYLE REQUIREMENTS:
- Use dark backgrounds (#0a0e27, #050816, #0d1117)
- Add vibrant neon colors: cyan (#00f0ff), magenta (#ff00ff), purple (#9d4edd), electric blue (#0066ff)
- Include glowing effects with box-shadow (0 0 20px rgba(0,240,255,0.5))
- Use gradient backgrounds
- Add hover effects with glow intensification
- Make buttons and cards pop with neon borders
- Use modern fonts and spacing
- Add smooth transitions and animations

ALWAYS import React and hooks at the top. Return only the code.`
          },
          {
            role: 'user',
            content: `Create a visually STUNNING React component with NEON/CYBERPUNK styling that: ${prompt}

REQUIREMENTS:
1. Start with: import React, { useState } from 'react';
2. Use dark background (#0a0e27 or similar)
3. Add GLOWING neon effects to all interactive elements
4. Use vibrant colors: cyan, magenta, purple, electric blue
5. Include box-shadow glows: 0 0 20px rgba(0,240,255,0.5)
6. Add gradient backgrounds where appropriate
7. Make it look POWERFUL and FUTURISTIC
8. Use inline styles for maximum visual impact
9. Add smooth hover effects

Make it look absolutely AMAZING!`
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
    
    // Handle rate limiting specifically
    if (error.response?.data?.error?.code === 429) {
      return res.status(429).json({ 
        error: 'AI model temporarily busy',
        message: 'Free AI models are experiencing high demand. Please wait 30 seconds and try again.',
        retryAfter: 30
      })
    }
    
    // Handle moderation/permission errors
    if (error.response?.data?.error?.code === 403) {
      return res.status(403).json({ 
        error: 'Content moderation issue',
        message: 'Your prompt was flagged. Please try a different request.',
      })
    }
    
    res.status(500).json({ 
      error: 'Failed to generate code',
      details: error.response?.data?.error?.message || error.message
    })
  }
}
