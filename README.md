# Vinay Malakar – Portfolio (React + Vite + Tailwind)

Stack: React 18, Vite 5, Tailwind CSS 3, Framer Motion.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # preview the build
```

## Where to edit

| What | File |
| --- | --- |
| Name, email, phone, links, typing roles, About text, stats | `src/data/profile.js` |
| Experience and education timeline | `src/data/experience.js` |
| Projects (add your **Live** / **GitHub** URLs here) | `src/data/projects.js` |
| Orbit chips and Stack tiles | `src/data/skills.js` |
| Accent color and dark/light tokens | `src/index.css` (`--accent`) |

A project's Live or GitHub link is hidden while its value is `null`.

## Deploy

Push to GitHub and import the repo in Vercel or Netlify. Build command `npm run build`, output directory `dist`.

## Structure

```
src/
  components/  Navbar, Hero, Orbit, About, Timeline, Projects, ProjectCard,
               Stack, Contact, StarField, SparkleCursor, ThemeToggle, Section
  data/        profile, experience, projects, skills
  hooks/       useTheme, useTypewriter
```
