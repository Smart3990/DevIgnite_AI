/**
 * AI Automation Executor
 * Executes workflows based on prompt descriptions with deep search
 */

export class AutomationExecutor {
  constructor() {
    this.workflows = []
    this.executing = false
  }

  /**
   * Execute automation workflow from prompt
   */
  async executeFromPrompt(prompt, onProgress) {
    this.executing = true
    const workflow = {
      id: Date.now(),
      prompt,
      steps: [],
      results: {},
      startTime: new Date()
    }

    try {
      // Step 1: Deep Web Search
      onProgress?.({ phase: 'searching', message: 'Performing deep web search...' })
      const searchResponse = await fetch('/api/deep-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: prompt, maxResults: 10 })
      })
      const searchData = await searchResponse.json()
      workflow.results.search = searchData
      workflow.steps.push({ 
        name: 'Deep Search', 
        status: 'completed',
        results: searchData.results?.length || 0 
      })

      // Step 2: Analyze Search Results
      onProgress?.({ phase: 'analyzing', message: 'Analyzing search results with AI...' })
      const analysis = await this.analyzeSearchResults(searchData.results, prompt)
      workflow.results.analysis = analysis
      workflow.steps.push({ 
        name: 'AI Analysis', 
        status: 'completed',
        insights: analysis.insights 
      })

      // Step 3: Trigger n8n Workflow (if configured)
      onProgress?.({ phase: 'automating', message: 'Executing automation workflow...' })
      const n8nResponse = await fetch('/api/n8n-workflow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workflowType: 'ai-automation',
          prompt,
          searchResults: searchData.results
        })
      })
      const n8nData = await n8nResponse.json()
      workflow.results.automation = n8nData
      workflow.steps.push({ 
        name: 'n8n Workflow', 
        status: 'completed',
        note: n8nData.note || 'Workflow executed'
      })

      // Step 4: Compile Final Results
      onProgress?.({ phase: 'complete', message: 'Automation workflow completed!' })
      workflow.endTime = new Date()
      workflow.duration = workflow.endTime - workflow.startTime
      workflow.status = 'completed'

      return {
        success: true,
        workflow
      }

    } catch (error) {
      console.error('Automation execution error:', error)
      workflow.status = 'failed'
      workflow.error = error.message
      throw error
    } finally {
      this.executing = false
    }
  }

  /**
   * Analyze search results using simple pattern matching
   */
  async analyzeSearchResults(results, prompt) {
    if (!results || results.length === 0) {
      return {
        insights: ['No search results to analyze'],
        summary: 'No relevant information found'
      }
    }

    // Extract key insights from search results
    const insights = []
    const sources = new Set()
    
    results.forEach(result => {
      sources.add(result.source)
      if (result.snippet) {
        // Extract key phrases (simple analysis)
        const words = result.snippet.toLowerCase().split(/\s+/)
        const keyWords = words.filter(w => w.length > 5).slice(0, 3)
        if (keyWords.length > 0) {
          insights.push(`From ${result.source}: ${keyWords.join(', ')}`)
        }
      }
    })

    return {
      insights: insights.slice(0, 5),
      summary: `Analyzed ${results.length} results from ${sources.size} sources`,
      topSources: Array.from(sources),
      relevantResults: results.slice(0, 3).map(r => ({
        title: r.title,
        url: r.url,
        source: r.source
      }))
    }
  }

  /**
   * Get workflow status
   */
  getStatus() {
    return {
      executing: this.executing,
      workflowsExecuted: this.workflows.length
    }
  }
}

export default AutomationExecutor
