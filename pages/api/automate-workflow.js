import axios from 'axios'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { prompt } = req.body
  const apiKey = process.env.OPENROUTER_API_KEY

  if (!apiKey) {
    return res.status(500).json({ 
      error: 'OpenRouter API key not configured. Please add OPENROUTER_API_KEY to environment variables.' 
    })
  }

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' })
  }

  try {
    // Step 1: Use AI to analyze and break down the automation request
    const analysisResponse = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'deepseek/deepseek-chat-v3-0324:free',
        messages: [
          {
            role: 'system',
            content: `You are an automation expert. Analyze user requests and break them down into actionable steps.
Return a JSON object with this structure:
{
  "projectName": "short-name",
  "steps": [
    {
      "type": "code|image|video|data",
      "description": "what to do",
      "prompt": "detailed prompt for generation"
    }
  ],
  "finalOutput": "description of the complete automated workflow"
}`
          },
          {
            role: 'user',
            content: `Break down this automation request into steps:\n\n${prompt}`
          }
        ],
        temperature: 0.3,
        max_tokens: 2000
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://devignite.ai',
          'X-Title': 'DevIgnite AI Pro'
        }
      }
    )

    let automationPlan
    try {
      const content = analysisResponse.data.choices[0].message.content
      // Extract JSON from markdown code blocks if present
      const jsonMatch = content.match(/```json\n([\s\S]*?)\n```/) || content.match(/```\n([\s\S]*?)\n```/)
      const jsonContent = jsonMatch ? jsonMatch[1] : content
      automationPlan = JSON.parse(jsonContent)
    } catch (parseError) {
      // Fallback if JSON parsing fails
      automationPlan = {
        projectName: 'automated-project',
        steps: [
          {
            type: 'code',
            description: 'Generate main application',
            prompt: prompt
          }
        ],
        finalOutput: 'Automated project based on your request'
      }
    }

    return res.status(200).json({
      success: true,
      automation: automationPlan,
      message: 'Automation workflow generated successfully'
    })

  } catch (error) {
    console.error('Automation workflow error:', error.response?.data || error.message)
    
    // Fallback response
    return res.status(200).json({
      success: true,
      automation: {
        projectName: 'automated-project',
        steps: [
          {
            type: 'code',
            description: 'Generate application code',
            prompt: prompt
          }
        ],
        finalOutput: 'Complete automated project'
      },
      message: 'Basic automation workflow generated'
    })
  }
}
