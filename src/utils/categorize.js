export const CATEGORIES = ['All Projects','Data Analytics','Data Science','Machine Learning','Artificial Intelligence','n8n Automation','Full Stack Development','Software Testing','Other']

const RULES = [
  ['n8n Automation', /n8n|workflow|automation/],
  ['Machine Learning', /machine.?learning|\bml\b|sklearn|scikit|model|classif/],
  ['Artificial Intelligence', /\bai\b|llm|gemini|openai|ocr|nlp/],
  ['Data Science', /data.?science/],
  ['Data Analytics', /analytics|dashboard|power.?bi|excel|pivot|sql|analysis/],
  ['Software Testing', /selenium|testng|testing|pytest|junit/],
  ['Full Stack Development', /full.?stack|react|node|express|html|css|javascript|calculator|flask|django/],
]
// Auto-guess a category from repo metadata when no curated entry exists.
export function guessCategories(repo) {
  const text = [repo.name, repo.description, repo.language, ...(repo.topics || [])].join(' ').toLowerCase()
  const found = RULES.filter(([, re]) => re.test(text)).map(([c]) => c)
  return found.length ? found.slice(0, 2) : ['Other']
}
export const formatDate = (iso) => (iso ? new Date(iso).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : '')
