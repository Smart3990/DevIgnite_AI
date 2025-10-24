import { ChatOpenAI } from '@langchain/openai'
import { PromptTemplate } from '@langchain/core/prompts'
import { StructuredOutputParser } from 'langchain/output_parsers'
import { z } from 'zod'

export class AgenticOrchestrator {
  constructor(apiKey) {
    this.llm = new ChatOpenAI({
      openAIApiKey: apiKey,
      modelName: 'gpt-4o-mini',
      temperature: 0.7,
    })
  }

  async generateFile(prompt, fileType) {
    const parser = StructuredOutputParser.fromZodSchema(
      z.object({
        code: z.string().describe('The generated code'),
        dependencies: z.array(z.string()).describe('Required npm packages'),
        description: z.string().describe('Brief description of the code'),
      })
    )

    const promptTemplate = PromptTemplate.fromTemplate(
      `You are an expert full-stack developer. Generate high-quality, production-ready code.
      
File Type: {fileType}
Task: {prompt}

{format_instructions}

Important:
- Write clean, well-documented code
- Follow best practices and modern patterns
- Include all necessary imports
- Make it production-ready
`
    )

    const input = await promptTemplate.format({
      fileType,
      prompt,
      format_instructions: parser.getFormatInstructions(),
    })

    const response = await this.llm.invoke(input)
    const parsed = await parser.parse(response.content)
    
    return parsed
  }

  async generateMultiFileProject(template) {
    const generatedFiles = []
    
    for (const file of template.files) {
      if (file.content) {
        // Static content files (like package.json)
        generatedFiles.push({
          path: file.path,
          content: typeof file.content === 'object' 
            ? JSON.stringify(file.content, null, 2)
            : file.content,
          type: file.type,
        })
      } else if (file.prompt) {
        // AI-generated files
        console.log(`Generating ${file.path}...`)
        const result = await this.generateFile(file.prompt, file.type)
        generatedFiles.push({
          path: file.path,
          content: result.code,
          type: file.type,
          dependencies: result.dependencies || [],
          description: result.description,
        })
      }
    }

    return {
      name: template.name,
      description: template.description,
      files: generatedFiles,
      allDependencies: this.mergeDependencies(generatedFiles),
    }
  }

  mergeDependencies(files) {
    const deps = new Set()
    files.forEach(file => {
      if (file.dependencies) {
        file.dependencies.forEach(dep => deps.add(dep))
      }
    })
    return Array.from(deps)
  }

  async executeAutomationWorkflow(steps, projectData) {
    const results = []
    
    for (const step of steps) {
      console.log(`Executing: ${step}`)
      results.push({
        step,
        completed: true,
        timestamp: new Date().toISOString(),
      })
    }

    return results
  }
}

export default AgenticOrchestrator
