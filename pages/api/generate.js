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
        model: 'deepseek/deepseek-chat-v3-0324:free',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful coding assistant. Generate clean, working React component code based on user requests. IMPORTANT: Always import React and hooks at the top. Return only the code without explanations.'
          },
          {
            role: 'user',
            content: `Create a React component that: ${prompt}\n\nIMPORTANT: Start with:\nimport React, { useState } from 'react';\n\nThen write the component code. Use useState directly, not React.useState.`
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
