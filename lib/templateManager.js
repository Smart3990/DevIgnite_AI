import fs from 'fs'
import path from 'path'

export class TemplateManager {
  constructor(templatesDir = './templates') {
    this.templatesDir = templatesDir
  }

  getAllTemplates() {
    try {
      const files = fs.readdirSync(this.templatesDir)
      const templates = []

      files.forEach(file => {
        if (file.endsWith('.json')) {
          const templatePath = path.join(this.templatesDir, file)
          const templateData = JSON.parse(fs.readFileSync(templatePath, 'utf-8'))
          templates.push({
            id: file.replace('.json', ''),
            ...templateData,
          })
        }
      })

      return templates
    } catch (error) {
      console.error('Error loading templates:', error)
      return []
    }
  }

  getTemplateById(id) {
    try {
      const templatePath = path.join(this.templatesDir, `${id}.json`)
      const templateData = JSON.parse(fs.readFileSync(templatePath, 'utf-8'))
      return {
        id,
        ...templateData,
      }
    } catch (error) {
      console.error(`Error loading template ${id}:`, error)
      return null
    }
  }

  getTemplatesByCategory(category) {
    const allTemplates = this.getAllTemplates()
    return allTemplates.filter(t => t.category === category)
  }
}

export default TemplateManager
