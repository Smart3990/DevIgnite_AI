import axios from 'axios'

/**
 * Deep Search API - Performs comprehensive web search
 * Uses multiple free search engines for best results
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { query, maxResults = 10 } = req.body

  if (!query) {
    return res.status(400).json({ error: 'Search query is required' })
  }

  try {
    const results = []

    // 1. DuckDuckGo Instant Answer API (FREE)
    try {
      const ddgResponse = await axios.get('https://api.duckduckgo.com/', {
        params: {
          q: query,
          format: 'json',
          no_html: 1,
          skip_disambig: 1
        },
        timeout: 5000
      })

      if (ddgResponse.data.AbstractText) {
        results.push({
          source: 'DuckDuckGo',
          title: ddgResponse.data.Heading || query,
          snippet: ddgResponse.data.AbstractText,
          url: ddgResponse.data.AbstractURL,
          relevance: 0.9
        })
      }

      // Add related topics
      if (ddgResponse.data.RelatedTopics) {
        ddgResponse.data.RelatedTopics.slice(0, 3).forEach(topic => {
          if (topic.Text) {
            results.push({
              source: 'DuckDuckGo Related',
              title: topic.Text.substring(0, 100),
              snippet: topic.Text,
              url: topic.FirstURL,
              relevance: 0.7
            })
          }
        })
      }
    } catch (ddgError) {
      console.error('DuckDuckGo API error:', ddgError.message)
    }

    // 2. Wikipedia API (FREE)
    try {
      const wikiResponse = await axios.get('https://en.wikipedia.org/w/api.php', {
        params: {
          action: 'query',
          list: 'search',
          srsearch: query,
          format: 'json',
          srlimit: 3
        },
        timeout: 5000
      })

      if (wikiResponse.data.query?.search) {
        wikiResponse.data.query.search.forEach(result => {
          results.push({
            source: 'Wikipedia',
            title: result.title,
            snippet: result.snippet.replace(/<[^>]*>/g, ''),
            url: `https://en.wikipedia.org/wiki/${encodeURIComponent(result.title)}`,
            relevance: 0.8
          })
        })
      }
    } catch (wikiError) {
      console.error('Wikipedia API error:', wikiError.message)
    }

    // 3. GitHub Code Search (if query looks like code-related)
    const codeKeywords = ['code', 'github', 'library', 'package', 'npm', 'api', 'function', 'class']
    if (codeKeywords.some(keyword => query.toLowerCase().includes(keyword))) {
      try {
        const githubResponse = await axios.get('https://api.github.com/search/repositories', {
          params: {
            q: query,
            sort: 'stars',
            order: 'desc',
            per_page: 3
          },
          headers: {
            'Accept': 'application/vnd.github.v3+json',
            'User-Agent': 'DevIgnite-AI-Builder'
          },
          timeout: 5000
        })

        if (githubResponse.data.items) {
          githubResponse.data.items.forEach(repo => {
            results.push({
              source: 'GitHub',
              title: repo.full_name,
              snippet: repo.description || 'No description',
              url: repo.html_url,
              stars: repo.stargazers_count,
              relevance: 0.85
            })
          })
        }
      } catch (githubError) {
        console.error('GitHub API error:', githubError.message)
      }
    }

    // Rank results by relevance
    results.sort((a, b) => b.relevance - a.relevance)

    // Limit results
    const limitedResults = results.slice(0, maxResults)

    return res.status(200).json({
      success: true,
      query,
      totalResults: limitedResults.length,
      results: limitedResults,
      sources: [...new Set(limitedResults.map(r => r.source))],
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Deep search error:', error)
    return res.status(500).json({ 
      error: 'Failed to perform deep search',
      details: error.message
    })
  }
}
