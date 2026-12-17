# Aditya Sonawane – Portfolio
https://aditya-sonawane-portfolio.onrender.com
React + Vite + Tailwind CSS + Framer Motion + Lucide icons.

## Install and run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview
```

## What to update (no component edits needed)
| What | File |
|---|---|
| Name, contact, links, about text, photo and resume paths | `src/config/site.js` |
| **ML internship details** (set `placeholder: false`) and Data Analyst internship | `src/data/experience.js` |
| Education and certifications (add `link:` for credentials) | `src/data/experience.js` |
| Skills (including the n8n group) | `src/data/skills.js` |
| Project descriptions, categories, tech, featured flag, live URLs | `src/data/projects.js` (key = exact repo name) |
| Photo / resume | replace `public/profile.jpg` and `public/Aditya_Sonawane_Resume.pdf` |

Repos are fetched automatically from GitHub with pagination. Repos not in `projects.js` still appear, with categories guessed from name, description, language and topics. If the API is unreachable (rate limit), a saved list is shown.

## Project structure
```
src/
  components/   UI sections (Hero, Skills, Projects, Contact, ...)
  config/       site.js (personal info)
  data/         skills, experience, projects (content)
  hooks/        useTheme, useGithubProjects
  services/     github.js (REST API calls with pagination)
  utils/        categorize.js (filters, auto-categories, date format)
public/         profile.jpg, resume PDF
```

## Environment variables
Copy `.env.example` to `.env`.
- `VITE_FORMSPREE_ID`: optional. Create a form at formspree.io and paste its id to send messages. Without it, the contact form opens the visitor's email app.
- `VITE_GITHUB_API_URL`: optional. Only for private repos: point it to your own small backend proxy that holds the token. **Never put a GitHub token in frontend code.**

## Deploy
- **Vercel:** push to GitHub, import the repo at vercel.com (framework: Vite). Add env vars in project settings.
- **Netlify:** import the repo, build command `npm run build`, publish directory `dist`. Add env vars in site settings.

## Notes
- Unauthenticated GitHub API calls are limited to 60/hour per visitor IP; the fallback list covers that case.
- Placeholder in the ML internship card is intentional: add only verified details.
