import { AgenticOrchestrator } from '../../lib/langchainOrchestrator'
import { TemplateManager } from '../../lib/templateManager'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST'])
    return res.status(405).json({ error: `Method ${req.method} not allowed` })
  }

  const { templateId, customPrompt, projectName } = req.body

  if (!templateId && !customPrompt) {
    return res.status(400).json({ 
      error: 'Either templateId or customPrompt is required' 
    })
  }

  const apiKey = process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    return res.status(500).json({ 
      error: 'AI API key not configured. Please add OPENAI_API_KEY or OPENROUTER_API_KEY to your environment variables.' 
    })
  }

  try {
    const orchestrator = new AgenticOrchestrator(apiKey)
    let project

    if (templateId) {
      // Generate from template
      const templateManager = new TemplateManager()
      const template = templateManager.getTemplateById(templateId)
      
      if (!template) {
        return res.status(404).json({ error: 'Template not found' })
      }

      console.log(`Generating project from template: ${template.name}`)
      project = await orchestrator.generateMultiFileProject(template)

      // Execute automation workflow if defined
      if (template.automationSteps) {
        const workflowResults = await orchestrator.executeAutomationWorkflow(
          template.automationSteps,
          project
        )
        project.automationResults = workflowResults
      }
    } else {
      // Generate from custom prompt
      console.log(`Generating custom project: ${customPrompt}`)
      const result = await orchestrator.generateFile(customPrompt, 'react-component')
      project = {
        name: projectName || 'Custom Project',
        description: result.description,
        files: [{
          path: 'App.js',
          content: result.code,
          type: 'react-component',
          dependencies: result.dependencies,
        }],
        allDependencies: result.dependencies || [],
      }
    }

    // Save to Supabase if configured
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      try {
        const { data, error } = await supabase
          .from('projects')
          .insert([
            {
              name: project.name,
              code: JSON.stringify(project.files),
              created_at: new Date().toISOString(),
            },
          ])
          .select()

        if (error) {
          console.error('Supabase save error:', error)
        } else {
          project.savedId = data[0]?.id
        }
      } catch (saveError) {
        console.error('Error saving to Supabase:', saveError)
      }
    }

    return res.status(200).json({
      success: true,
      project,
    })
  } catch (error) {
    console.error('Project generation error:', error)
    return res.status(500).json({ 
      error: 'Failed to generate project',
      details: error.message,
    })
  }
}
