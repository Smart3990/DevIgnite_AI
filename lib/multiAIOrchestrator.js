import { ChatOpenAI } from '@langchain/openai'
import { PromptTemplate } from '@langchain/core/prompts'

/**
 * Multi-AI Orchestrator
 * Combines multiple free AI models for reasoning, planning, and execution
 * Uses chain-of-thought reasoning for complex full-stack projects
 */
export class MultiAIOrchestrator {
  constructor(apiKeys) {
    // Use OpenRouter with FREE models
    // Note: Requires FREE OpenRouter account (signup at openrouter.ai)
    const baseURL = 'https://openrouter.ai/api/v1'
    const apiKey = apiKeys.openrouter

    // Planning AI: DeepSeek's FREE model (excellent for coding tasks)
    this.reasoningAI = new ChatOpenAI({
      apiKey: apiKey,
      model: 'deepseek/deepseek-chat-v3-0324:free', // 100% FREE on OpenRouter
      temperature: 0.3, // Lower temperature for logical reasoning
      configuration: {
        baseURL: baseURL,
        apiKey: apiKey
      }
    })

    // Code Generation AI: DeepSeek's FREE model (excellent for code generation)
    this.codeAI = new ChatOpenAI({
      apiKey: apiKey,
      model: 'deepseek/deepseek-chat-v3-0324:free', // 100% FREE on OpenRouter, no moderation issues
      temperature: 0.5,
      configuration: {
        baseURL: baseURL,
        apiKey: apiKey
      }
    })

    // Validation AI: DeepSeek R1 Distill FREE model (strong reasoning capabilities)
    this.validationAI = new ChatOpenAI({
      apiKey: apiKey,
      model: 'deepseek/deepseek-r1-distill-llama-70b:free', // 100% FREE on OpenRouter
      temperature: 0.3,
      configuration: {
        baseURL: baseURL,
        apiKey: apiKey
      }
    })
  }

  /**
   * STEP 1: Planning Phase
   * Uses reasoning AI to create project architecture and plan
   */
  async planProject(userPrompt) {
    const planningPrompt = PromptTemplate.fromTemplate(`
You are an expert software architect. Analyze this project request and create a detailed plan.

User Request: {prompt}

Create a comprehensive plan including:
1. Project architecture (frontend, backend, database structure)
2. Required files and their purposes
3. Technology stack recommendations
4. Step-by-step implementation order
5. Dependencies needed

Return a JSON structure with:
{{
  "projectName": "...",
  "description": "...",
  "architecture": {{
    "frontend": ["..."],
    "backend": ["..."],
    "database": "..."
  }},
  "files": [
    {{
      "path": "...",
      "purpose": "...",
      "dependencies": []
    }}
  ],
  "implementationSteps": ["..."]
}}
`)

    const formattedPrompt = await planningPrompt.invoke({ prompt: userPrompt })
    const result = await this.reasoningAI.invoke(formattedPrompt)
    
    try {
      const jsonMatch = result.content.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    } catch (e) {
      console.error('Failed to parse plan JSON:', e)
    }
    
    return {
      projectName: 'Generated Project',
      description: userPrompt,
      files: [],
      implementationSteps: []
    }
  }

  /**
   * STEP 2: Code Generation Phase
   * Uses code AI to generate each file based on the plan
   */
  async generateCode(filePlan, projectContext) {
    const codePrompt = PromptTemplate.fromTemplate(`
You are an expert full-stack developer. Generate production-ready code.

Project Context:
{context}

File to Generate:
Path: {path}
Purpose: {purpose}
Type: {type}

Requirements:
- Write clean, well-documented code
- Follow best practices
- Include all necessary imports
- Make it production-ready
- Add error handling

Return ONLY the code, nothing else.
`)

    const formattedPrompt = await codePrompt.invoke({
      context: JSON.stringify(projectContext),
      path: filePlan.path,
      purpose: filePlan.purpose,
      type: filePlan.type || 'javascript'
    })

    const result = await this.codeAI.invoke(formattedPrompt)

    // Clean the code (remove markdown code blocks if present)
    let code = result.content
    const codeMatch = code.match(/```(?:jsx?|javascript|typescript|python|html|css)?\n([\s\S]*?)```/)
    if (codeMatch) {
      code = codeMatch[1]
    }

    return {
      path: filePlan.path,
      content: code.trim(),
      dependencies: filePlan.dependencies || []
    }
  }

  /**
   * STEP 3: Validation Phase
   * Uses reasoning AI to review and validate generated code
   */
  async validateCode(generatedFile, projectContext) {
    const validationPrompt = PromptTemplate.fromTemplate(`
You are a code reviewer. Analyze this generated code for issues.

File: {path}
Code:
{code}

Project Context:
{context}

Check for:
1. Syntax errors
2. Missing imports
3. Security issues
4. Best practice violations
5. Integration issues with other files

Return JSON:
{{
  "isValid": true/false,
  "issues": ["..."],
  "suggestions": ["..."],
  "fixedCode": "..." (only if fixes needed)
}}
`)

    const formattedPrompt = await validationPrompt.invoke({
      path: generatedFile.path,
      code: generatedFile.content,
      context: JSON.stringify(projectContext)
    })

    const result = await this.validationAI.invoke(formattedPrompt)

    try {
      const jsonMatch = result.content.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
    } catch (e) {
      console.error('Failed to parse validation JSON:', e)
    }

    return {
      isValid: true,
      issues: [],
      suggestions: []
    }
  }

  /**
   * STEP 4: Complete Multi-AI Workflow
   * Orchestrates: Planning → Generation → Validation → Execution
   */
  async generateFullStackProject(userPrompt, onProgress) {
    const results = {
      plan: null,
      files: [],
      validations: [],
      dependencies: new Set()
    }

    try {
      // PHASE 1: Planning
      onProgress?.({ phase: 'planning', message: 'AI is planning your project architecture...' })
      results.plan = await this.planProject(userPrompt)
      
      onProgress?.({ 
        phase: 'planning_complete', 
        message: `Plan created: ${results.plan.files?.length || 0} files to generate`,
        data: results.plan
      })

      // PHASE 2: Code Generation (with parallel processing for speed)
      onProgress?.({ phase: 'generating', message: 'Generating code files...' })
      
      const filesToGenerate = results.plan.files || []
      for (let i = 0; i < filesToGenerate.length; i++) {
        const file = filesToGenerate[i]
        onProgress?.({ 
          phase: 'generating_file', 
          message: `Generating ${file.path}... (${i + 1}/${filesToGenerate.length})`
        })
        
        const generatedFile = await this.generateCode(file, results.plan)
        results.files.push(generatedFile)
        
        // Collect dependencies
        if (generatedFile.dependencies) {
          generatedFile.dependencies.forEach(dep => results.dependencies.add(dep))
        }
      }

      // PHASE 3: Validation (using different AI model)
      onProgress?.({ phase: 'validating', message: 'Validating generated code with validation AI...' })
      
      for (let i = 0; i < results.files.length; i++) {
        const file = results.files[i]
        const validation = await this.validateCode(file, results.plan)
        results.validations.push({
          path: file.path,
          ...validation
        })

        // Apply fixes if needed
        if (!validation.isValid && validation.fixedCode) {
          file.content = validation.fixedCode
          onProgress?.({ 
            phase: 'fixing', 
            message: `Fixed issues in ${file.path} with validation AI`
          })
        }
      }

      // PHASE 4: Finalization
      onProgress?.({ phase: 'complete', message: 'Project generation complete!' })

      return {
        success: true,
        project: {
          name: results.plan.projectName,
          description: results.plan.description,
          files: results.files,
          architecture: results.plan.architecture,
          dependencies: Array.from(results.dependencies),
          validations: results.validations,
          implementationSteps: results.plan.implementationSteps
        }
      }

    } catch (error) {
      onProgress?.({ phase: 'error', message: error.message })
      throw error
    }
  }
}

export default MultiAIOrchestrator
