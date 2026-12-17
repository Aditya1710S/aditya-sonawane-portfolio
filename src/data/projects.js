// Curated details for repos. The key must match the GitHub repo name exactly.
// Repos not listed here are still discovered automatically from GitHub.
export const curated = {
  InvoiceFlow: {
    title: 'InvoiceFlow', featured: true, categories: ['Artificial Intelligence', 'n8n Automation'],
    description: 'AI-powered invoice processing: a Flask dashboard uploads invoices, n8n orchestrates the workflow, Gemini AI extracts fields, data is validated, duplicates are detected via a SQLite registry, and records are written to Excel.',
    tech: ['Flask', 'n8n', 'Gemini AI', 'Python', 'Excel', 'SQLite'],
    features: ['Invoice upload dashboard', 'AI field extraction', 'Validation and duplicate detection', 'Excel record generation', 'Automated n8n workflow'],
  },
  'invoice-data-extraction-validation': {
    title: 'Invoice Data Extraction & Validation', featured: true, categories: ['Artificial Intelligence', 'Data Analytics'],
    description: 'Extracts structured data from PDF and image invoices using OCR / Google Document AI, validates line items, subtotal, GST and totals, flags duplicates and invalid documents, and stores results in MySQL with human review for low-confidence cases.',
    tech: ['OCR', 'Google Document AI', 'MySQL'],
    features: ['PDF/image upload', 'Calculation and GST validation', 'Duplicate and missing-field detection', 'Monitoring dashboard with search', 'Invoice report generation'],
  },
  'PhishGuard-AIML': {
    title: 'PhishGuard AI', featured: true, categories: ['Machine Learning', 'Artificial Intelligence'],
    description: 'Backend and ML core for phishing detection: a Flask REST API serving two trained models (websites and emails), with JWT authentication, scan history and risk bucketing.',
    tech: ['Flask', 'REST API', 'JWT', 'SQLAlchemy', 'Machine Learning'],
    features: ['URL and email scan endpoints', 'Retrainable model scripts', 'Low/Medium/High risk levels', 'Scan history and analytics'],
  },
  'ForenSight-Digital-Forensics': {
    title: 'ForenSight', featured: true, categories: ['Other'],
    description: 'Local web application for digital image and video forensics: case management, evidence ingestion, SHA-256 integrity verification, metadata extraction, a hash-linked audit log and PDF/JSON reports.',
    tech: ['SHA-256', 'Web application', 'Audit logging'],
    features: ['MATCH / MISMATCH integrity checks', 'EXIF and container metadata', 'Append-only audit trail', 'PDF and JSON reports'],
  },
  'syntific-calculator': {
    title: 'Scientific Calculator', categories: ['Full Stack Development'],
    description: 'Scientific calculator built with HTML, CSS and JavaScript.', tech: ['HTML', 'CSS', 'JavaScript'],
  },
}
// Shown if GitHub can't be reached. Only repos verified from the public profile.
export const fallbackRepos = [
  { name: 'InvoiceFlow' }, { name: 'invoice-data-extraction-validation' }, { name: 'PhishGuard-AIML' },
  { name: 'ForenSight-Digital-Forensics' }, { name: 'hospital-management-system', description: 'Hospital management project.' },
  { name: 'expense-tracker' }, { name: 'syntific-calculator' },
].map((r) => ({ ...r, html_url: `https://github.com/Aditya1710S/${r.name}`, homepage: '', language: null, topics: [], updated_at: null }))
