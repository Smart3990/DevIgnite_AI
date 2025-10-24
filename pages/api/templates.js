import { TemplateManager } from '../../lib/templateManager'

export default async function handler(req, res) {
  const templateManager = new TemplateManager()

  if (req.method === 'GET') {
    const { category, id } = req.query

    try {
      if (id) {
        const template = templateManager.getTemplateById(id)
        if (!template) {
          return res.status(404).json({ error: 'Template not found' })
        }
        return res.status(200).json(template)
      }

      if (category) {
        const templates = templateManager.getTemplatesByCategory(category)
        return res.status(200).json({ templates })
      }

      const allTemplates = templateManager.getAllTemplates()
      return res.status(200).json({ templates: allTemplates })
    } catch (error) {
      console.error('Error fetching templates:', error)
      return res.status(500).json({ error: 'Failed to fetch templates' })
    }
  }

  res.setHeader('Allow', ['GET'])
  res.status(405).json({ error: `Method ${req.method} not allowed` })
}
