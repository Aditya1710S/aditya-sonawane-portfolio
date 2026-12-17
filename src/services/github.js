import { site } from '../config/site'
// Set VITE_GITHUB_API_URL to your own proxy if you ever need private repos. Never put tokens in frontend code.
const API = import.meta.env.VITE_GITHUB_API_URL || 'https://api.github.com'

export async function fetchRepos() {
  const all = []
  for (let page = 1; page < 20; page++) {
    const res = await fetch(`${API}/users/${site.githubUser}/repos?per_page=100&page=${page}&sort=updated`)
    if (!res.ok) throw new Error(`GitHub API error ${res.status}`)
    const batch = await res.json()
    all.push(...batch)
    if (batch.length < 100) break
  }
  return all.filter((r) => !r.fork)
}

export async function fetchReadme(name) {
  const res = await fetch(`${API}/repos/${site.githubUser}/${name}/readme`, { headers: { Accept: 'application/vnd.github.raw' } })
  if (!res.ok) return ''
  return res.text()
}

export async function fetchLanguages(name) {
  const res = await fetch(`${API}/repos/${site.githubUser}/${name}/languages`)
  return res.ok ? Object.keys(await res.json()) : []
}
