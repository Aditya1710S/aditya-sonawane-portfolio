import { useEffect, useState } from 'react'
import { fetchRepos } from '../services/github'
import { curated, fallbackRepos } from '../data/projects'
import { guessCategories } from '../utils/categorize'

function toProject(repo) {
  const c = curated[repo.name] || {}
  return {
    id: repo.name,
    name: c.title || repo.name,
    description: c.description || repo.description || 'No description provided yet. See the repository for details.',
    categories: c.categories || guessCategories(repo),
    tech: c.tech || [repo.language, ...(repo.topics || [])].filter(Boolean),
    features: c.features || [],
    featured: !!c.featured,
    url: repo.html_url,
    live: c.live || repo.homepage || '',
    updated: repo.updated_at,
    repoName: repo.name,
  }
}
const sortProjects = (a, b) => b.featured - a.featured || new Date(b.updated || 0) - new Date(a.updated || 0)

export function useGithubProjects() {
  const [state, setState] = useState({ status: 'loading', projects: [], live: false })
  useEffect(() => {
    let cancelled = false
    fetchRepos()
      .then((repos) => !cancelled && setState({ status: 'ready', live: true, projects: repos.map(toProject).sort(sortProjects) }))
      .catch(() => !cancelled && setState({ status: 'fallback', live: false, projects: fallbackRepos.map(toProject).sort(sortProjects) }))
    return () => { cancelled = true }
  }, [])
  return state
}
