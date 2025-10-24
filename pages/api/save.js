import { createClient } from '@supabase/supabase-js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).json({ 
      error: 'Supabase not configured',
      message: 'Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to environment variables'
    })
  }

  const supabase = createClient(supabaseUrl, supabaseKey)
  const { name, code } = req.body

  try {
    const { data, error } = await supabase
      .from('projects')
      .insert([
        { 
          name: name || 'Untitled Project', 
          code,
          created_at: new Date().toISOString()
        }
      ])
      .select()

    if (error) {
      console.error('Supabase error:', error)
      return res.status(500).json({ 
        error: 'Failed to save project',
        details: error.message,
        hint: 'Make sure the "projects" table exists in your Supabase database'
      })
    }

    res.status(200).json({ success: true, data })
  } catch (error) {
    console.error('Save error:', error)
    res.status(500).json({ 
      error: 'Failed to save project',
      details: error.message
    })
  }
}
