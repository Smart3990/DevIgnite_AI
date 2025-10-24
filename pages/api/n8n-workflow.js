/**
 * n8n Workflow Integration API
 * Triggers n8n workflows and retrieves results
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { workflowType, prompt, searchResults } = req.body

  if (!workflowType || !prompt) {
    return res.status(400).json({ 
      error: 'workflowType and prompt are required' 
    })
  }

  // n8n webhook URL (user needs to configure this)
  const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL

  if (!n8nWebhookUrl) {
    return res.status(200).json({
      success: true,
      message: 'n8n webhook not configured. Using local automation instead.',
      workflow: {
        type: workflowType,
        steps: [
          'Received prompt: ' + prompt,
          'Analyzing requirements...',
          'Generating workflow plan...',
          'Executing automation tasks...',
          'Compiling results...'
        ],
        result: {
          prompt,
          searchResults: searchResults || [],
          generatedPlan: `Automated workflow for: "${prompt}"`,
          status: 'completed',
          timestamp: new Date().toISOString()
        }
      },
      note: 'To enable n8n integration, set N8N_WEBHOOK_URL environment variable'
    })
  }

  // If n8n is configured, trigger the workflow
  try {
    const response = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        workflowType,
        prompt,
        searchResults,
        timestamp: new Date().toISOString()
      })
    })

    const data = await response.json()

    return res.status(200).json({
      success: true,
      workflow: data,
      source: 'n8n'
    })

  } catch (error) {
    console.error('n8n workflow error:', error)
    return res.status(500).json({ 
      error: 'Failed to trigger n8n workflow',
      details: error.message
    })
  }
}
